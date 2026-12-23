export default {
  id: "evaluating-learning-interventions",
  version: 1,
  status: "published",
  title: "Evaluating Learning Interventions",
  subtitle: "Design, measure and judge whether teaching changes really work",
  summary: "Learn to ask sharp evaluation questions, choose designs that support causal claims, measure outcomes well, compute and interpret effect sizes with their uncertainty, read research critically, and turn a small evaluation into a decision.",
  description: `Schools, colleges and training teams try new things all the time: a tutoring scheme, a quizzing routine, a new reading programme, a coaching model. Afterwards someone asks "did it work?", and the honest answer is usually "we're not sure". The scores went up, but would they have gone up anyway? The learners liked it, but did they learn more? The effect looked large, but compared with what?

This course teaches you to answer those questions properly. You start with what evaluation is for: framing questions about whether something works, for whom and at what cost, and mapping how an intervention is meant to cause change. You then learn the designs that support causal claims, from randomised trials to quasi-experiments, and how to choose and judge outcome measures.

The middle of the course is quantitative. You compute standardised effect sizes in JavaScript, interpret them against realistic benchmarks rather than rules of thumb, and work out why small samples give such uncertain answers. You then read research critically, including meta-analyses and evidence summaries, and look at implementation, cost and scaling.

The final modules are practical. You design a small evaluation for your own setting, handle ethics and consent, analyse fictional data and reach a decision under uncertainty. Every teaching lesson labels its claims as **Established**, **Contested** or **Unsupported**. All numerical examples in the course are fictional and are labelled as such. The capstone asks you to write an evaluation plan and analyse a provided synthetic dataset in a decision-oriented report.`,
  school: "education",
  code: "DFA-0759",
  track: "Learning Science",
  level: "advanced",
  audience: "Teachers, school and college leaders, learning and development professionals and researchers who need to judge whether a learning intervention works and decide what to do next.",
  updated: "2026-12",
  tags: [
    "learning science",
    "evaluation",
    "effect size",
    "randomised controlled trial",
    "quasi-experiment",
    "logic model",
    "statistical power",
    "meta-analysis",
    "validity",
    "evidence-informed practice",
    "cost-effectiveness",
    "tutoring",
  ],
  skills: [
    "Frame evaluation questions and logic models for learning interventions",
    "Choose research designs that support causal claims",
    "Select and judge outcome measures for reliability and validity",
    "Compute and interpret standardised effect sizes with their uncertainty",
    "Estimate sample sizes and recognise underpowered studies",
    "Critically appraise trials, meta-analyses and evidence summaries",
    "Weigh implementation, cost and scalability alongside impact",
    "Plan, analyse and report a small, ethical evaluation",
  ],
  objectives: [
    "Design a logic model and a set of evaluation questions that cover impact, variation and cost",
    "Evaluate whether a study's design supports a causal claim, naming its counterfactual and main threats to validity",
    "Diagnose problems with outcome measures, including weak reliability, poor alignment and regression to the mean",
    "Calculate Cohen's d, Hedges' g, an approximate confidence interval and a required sample size from summary data",
    "Evaluate an effect size against realistic benchmarks, cost and outcome type rather than fixed rules of thumb",
    "Plan an ethical small-scale evaluation and write a decision-oriented report with honest limitations",
  ],
  prerequisites: {
    courses: ["memory-and-retrieval-basics"],
    knowledge: [
      "Means and standard deviations: what they are and roughly how they are calculated",
      "Reading simple charts and tables of results",
      "For the three coding exercises (effect sizes, sample size and analysis): writing short JavaScript functions with loops, arrays and Math functions, as taught in Programming Fundamentals. If you don't code, use the hints and the Show a solution button, and work through the same formulas by hand or in a spreadsheet",
    ],
  },
  resources: [
    {
      title: "Kraft (2020), Interpreting effect sizes of education interventions",
      url: "https://doi.org/10.3102/0013189X20912798",
      note: "Realistic benchmarks for effect sizes in causal education studies, and why cost and scalability matter too",
    },
    {
      title: "Cheung & Slavin (2016), How methodological features affect effect sizes in education",
      url: "https://doi.org/10.3102/0013189X16656615",
      note: "Shows how publication type, sample size, measure type and design shape the effect sizes that studies report",
    },
    {
      title: "Simpson (2017), The misdirection of public policy: comparing and combining standardised effect sizes",
      url: "https://doi.org/10.1080/02680939.2017.1280183",
      note: "A sharp argument for why effect sizes from different studies cannot simply be ranked or averaged",
    },
    {
      title: "Hedges & Hedberg (2007), Intraclass correlation values for planning group-randomized trials in education",
      url: "https://doi.org/10.3102/0162373707299706",
      note: "A source of ICC values for achievement outcomes when you plan a trial that allocates whole schools",
    },
    {
      title: "Lortie-Forgues & Inglis (2019), Rigorous large-scale educational RCTs are often uninformative",
      url: "https://doi.org/10.3102/0013189X19832850",
      note: "Why many large, well-run trials end with small effects and wide confidence intervals",
    },
    {
      title: "Cohen (1992), A power primer",
      url: "https://doi.org/10.1037/0033-2909.112.1.155",
      note: "The source of the familiar small, medium and large conventions, which Cohen meant only as rough defaults",
    },
    {
      title: "EEF Teaching and Learning Toolkit",
      url: "https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit",
      note: "An evidence summary that reports cost, evidence strength and estimated impact for many approaches",
    },
    {
      title: "What Works Clearinghouse",
      url: "https://ies.ed.gov/ncee/wwc/",
      note: "Intervention reports and practice guides that apply explicit evidence standards to studies",
    },
  ],
  glossary: [
    {
      term: "Intervention",
      definition: "A deliberate change to teaching, support or learning conditions whose effect you want to evaluate.",
    },
    {
      term: "Counterfactual",
      definition: "What would have happened to the same learners without the intervention; it can never be observed directly, only estimated.",
    },
    {
      term: "Logic model",
      definition: "A diagram or table linking an intervention's inputs and activities to its outputs and intended outcomes.",
    },
    {
      term: "Theory of change",
      definition: "An explicit account of why and how an intervention is expected to cause its outcomes, including the assumptions in each step.",
    },
    {
      term: "Randomised controlled trial (RCT)",
      definition: "A study in which units are allocated to conditions by chance, so that groups differ only by chance apart from the intervention.",
    },
    {
      term: "Quasi-experimental design",
      definition: "A design that estimates a causal effect without random allocation, for example by matching, comparing changes over time or using a cut-off.",
    },
    {
      term: "Internal validity",
      definition: "The extent to which a study's design rules out explanations other than the intervention for the observed difference.",
    },
    {
      term: "External validity",
      definition: "The extent to which a study's result is likely to hold for other learners, settings or ways of delivering the intervention.",
    },
    {
      term: "Reliability",
      definition: "How consistent a measure is: whether it would give similar results if the measurement were repeated under similar conditions.",
    },
    {
      term: "Validity (of a measure)",
      definition: "Whether the interpretations you make from a measure's scores are justified for your purpose.",
    },
    {
      term: "Regression to the mean",
      definition: "The tendency for extreme scores on one occasion to be followed by less extreme scores on the next, even with no intervention.",
    },
    {
      term: "Standardised mean difference",
      definition: "The difference between two group means divided by a standard deviation, such as Cohen's d or Hedges' g.",
    },
    {
      term: "Hedges' g",
      definition: "Cohen's d multiplied by a small-sample correction factor that removes its slight upward bias.",
    },
    {
      term: "Confidence interval",
      definition: "A range of values, computed from the data, that indicates how precisely an effect has been estimated.",
    },
    {
      term: "Statistical power",
      definition: "The probability that a study will detect an effect of a given size, if that effect is real, at a chosen significance level.",
    },
    {
      term: "Attrition",
      definition: "Loss of participants from a study after allocation, which can bias results if those who leave differ between groups.",
    },
    {
      term: "Fidelity",
      definition: "The extent to which an intervention is delivered as its designers intended.",
    },
    {
      term: "Publication bias",
      definition: "The tendency for studies with positive or significant results to be published more often than studies with null results.",
    },
    {
      term: "Cost-effectiveness",
      definition: "The amount of outcome gained per unit of cost, used to compare interventions that achieve different effects at different prices.",
    },
  ],
  modules: [
    {
      id: "what-evaluation-is",
      title: "What evaluation is",
      summary: "Framing evaluation questions about impact, variation and cost, mapping how an intervention is meant to work, and choosing which level of outcome to measure.",
      lessons: [
        {
          id: "evaluation-questions",
          title: "Evaluation questions: does it work, for whom, at what cost?",
          objectives: [
            "Explain the difference between monitoring, description and impact evaluation",
            "Design evaluation questions that cover impact, variation, implementation and cost",
            "Diagnose vague or unanswerable evaluation questions and rewrite them",
          ],
          body: `A head of English launches a new reading programme in September. By July, average reading scores have risen and staff say they like it. The governors ask a simple question: "Did it work?" Nobody can answer, because nobody decided at the start what "work" would mean, compared with what, or for whom.

Evaluation starts long before any data is collected. It starts with the questions.

## What evaluation is for

An **evaluation** is a systematic attempt to judge the value of an intervention so that someone can make a decision. An **intervention** is any deliberate change: a tutoring scheme, a feedback policy, an online course, a coaching model. "Systematic" means you plan what to collect and how to interpret it before you see the results. The decision might be to continue, stop, adapt or scale up.

It helps to separate three kinds of work that are often confused:

- **Monitoring** tracks what is happening: how many sessions ran, who attended, what scores were recorded.
- **Descriptive evaluation** describes how the intervention was delivered and experienced, often to improve it.
- **Impact evaluation** asks whether the intervention *caused* a change in outcomes, compared with what would have happened without it.

All three are useful. Problems start when monitoring data are presented as if they answered an impact question. "Scores rose by eight points" is monitoring. "Scores rose by eight points more than they would have without the programme" is an impact claim, and it needs a comparison.

## Four families of question

Good evaluation questions usually fall into four families.

1. **Impact: does it work?** Did the intervention change the outcome you care about, and by how much, compared with a realistic alternative?
2. **Variation: for whom and under what conditions?** Did it work better for some learners, teachers or settings than others?
3. **Implementation: was it delivered as intended?** If it failed, was the idea wrong or was it never really tried?
4. **Cost: was it worth it?** What did it cost in money and time, and how does that compare with other ways of getting the same gain?

A useful question is specific about the **population** (which learners), the **intervention** (what exactly they received), the **comparison** (what the alternative was), the **outcome** (what was measured, and when) and the **decision** it will inform.

## Worked example

Imagine Ms Okafor, deputy head of a secondary school. She wants to evaluate a new peer-tutoring scheme in which Year 10 pupils tutor Year 7 pupils in fractions twice a week for a term. Her first draft question is:

> "Is peer tutoring good for our school?"

She checks it against the five elements. It names no population, no comparison, no outcome and no timescale. "Good" could mean almost anything. She rewrites it as a small set of questions:

1. **Impact.** Do Year 7 pupils who receive twice-weekly peer tutoring for one term score higher on an end-of-term fractions test than similar Year 7 pupils who continue with usual lessons?
2. **Variation.** Is any difference larger or smaller for pupils who started the year below the expected level?
3. **Implementation.** What proportion of planned sessions took place, and did tutors follow the session guide?
4. **Cost.** How much staff time and how many lesson periods did the scheme use per tutored pupil?

She also writes down the decision: "If the scheme shows a meaningful gain at modest cost, we extend it to Year 8 next year. If not, we redesign or stop."

Each question can now be answered with data she can plan to collect, and committing in advance to the decision makes it harder to reinterpret disappointing results afterwards.

## Real-world applications

- **School leadership:** Before buying a commercial programme, a senior team writes its impact and cost questions first, then asks the provider what evidence speaks to them.
- **Workplace training:** An L&D team replaces "Did people enjoy the course?" with "Do new managers who took the course handle the first three performance reviews differently from those who have not yet taken it?"

## Common misconceptions

- **"Evaluation means proving it works."** Evaluation aims to find out *whether* it works. If you set out to prove success, you will choose measures and comparisons that flatter the intervention. Write questions that a disappointing answer could settle.
- **"A rise in scores answers the impact question."** Scores often rise anyway, through ordinary teaching, maturation or a change in the test. Impact always means "compared with something".
- **"One question is enough."** An impact estimate without implementation and cost data is hard to act on. A null result could mean a bad idea or a good idea poorly delivered.

## How strong is the evidence?

- An impact claim requires a comparison with what would otherwise have happened. This is a logical requirement of causal reasoning rather than an empirical finding, and it underpins every design in this course.
- Deciding questions, outcomes and decision rules before seeing the data reduces the room for biased interpretation. This is reasoned design advice, the same reasoning that lies behind preregistration in research, rather than a tested finding for small local evaluations.
- **Contested**: How much weight to give cost and implementation relative to impact. Practitioners and researchers disagree, and the right balance depends on the decision you face.`,
          keyTerms: [
            {
              term: "Impact evaluation",
              definition: "Evaluation that asks whether an intervention caused a change in outcomes compared with what would otherwise have happened.",
            },
            {
              term: "Monitoring",
              definition: "Routine tracking of activity and results, such as attendance or scores, without a causal comparison.",
            },
            {
              term: "Evaluation question",
              definition: "A specific, answerable question naming the population, intervention, comparison, outcome and the decision it informs.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which family does each question belong to?",
            prompt: "Sort each evaluation question into the family it mainly belongs to.",
            categories: ["Impact", "Variation", "Implementation", "Cost"],
            items: [
              {
                text: "Did pupils in the quizzing classes score higher on the end-of-year exam than pupils in similar classes without quizzing?",
                category: "Impact",
              },
              {
                text: "Was the gain from the coaching programme larger for teachers in their first two years?",
                category: "Variation",
              },
              {
                text: "How many of the 30 planned tutoring sessions did each pupil actually attend?",
                category: "Implementation",
              },
              {
                text: "How many teacher hours per pupil did the reading scheme use, compared with small-group catch-up?",
                category: "Cost",
              },
              {
                text: "Did online learners who used the new practice quizzes complete more units than those who did not have access?",
                category: "Impact",
              },
              {
                text: "Did tutors follow the session guide, or did they drift into homework help?",
                category: "Implementation",
              },
              {
                text: "Did the effect differ between learners who began below and above the expected level?",
                category: "Variation",
              },
              {
                text: "What was the cost of licences, training and cover per tutored pupil?",
                category: "Cost",
              },
            ],
            explain: "Impact questions compare outcomes with an alternative. Variation questions ask whether the effect differs between groups or settings. Implementation questions ask what was actually delivered. Cost questions count money and time, ideally against another way of reaching the same goal.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A training manager reports: \"After our new safety course, the number of reported incidents fell from 40 last year to 31 this year. The course works.\"",
              prompt: "What is the most important gap in this claim?",
              options: [
                "There is no comparison showing what incidents would have been without the course",
                "The manager should have reported the fall as a percentage, which would show the scale of the change",
                "The course should first have been evaluated with a satisfaction survey to check staff found it useful",
                "Incident numbers are not a learning outcome, so they can never be used",
              ],
              answer: 0,
              feedback: [
                "Correct: incident numbers vary from year to year for many reasons. Without a comparison, a fall of nine is monitoring data, not evidence of impact.",
                "A percentage would present the same number differently. It would not address whether the course caused the change.",
                "A satisfaction survey would tell you whether staff liked the course, not whether it reduced incidents.",
                "Incident numbers can be a valid outcome for a safety course. The problem is the missing comparison, not the choice of outcome.",
              ],
              explain: "An impact claim needs a counterfactual: what would have happened anyway. Incidents might have fallen because of new equipment, a quieter year or a change in reporting.",
            },
            {
              type: "single",
              prompt: "A tutoring scheme shows no difference in outcomes between tutored and untutored pupils. Which additional question would most help you decide what to do next?",
              options: [
                "How many planned sessions actually took place, and were they delivered as designed?",
                "Would a different statistical test, run on the same data, have found a significant difference?",
                "Did the tutored pupils enjoy the sessions and want them to continue?",
                "How many other schools use the same scheme?",
              ],
              answer: 0,
              feedback: [
                "Correct: implementation data tell you whether the null result reflects a weak idea or an idea that was never properly delivered.",
                "Searching for a test that gives a different answer is a route to false positives, not a better decision.",
                "Enjoyment can matter for take-up, but it doesn't tell you why outcomes didn't differ.",
                "Popularity elsewhere is not evidence about your result or what caused it.",
              ],
              explain: "Implementation questions sit alongside impact questions so that you can interpret a disappointing result. A scheme that ran for a third of its planned sessions has not really been tested.",
            },
          ],
          takeaways: [
            "Evaluation is systematic judgement in the service of a decision, planned before the data arrive.",
            "Good questions cover impact, variation, implementation and cost, and name the population, comparison, outcome and decision.",
            "A rise in scores is monitoring; an impact claim always needs a comparison with what would otherwise have happened.",
          ],
        },
        {
          id: "logic-models-and-theory-of-change",
          title: "Logic models and theory of change",
          objectives: [
            "Design a logic model linking inputs, activities, outputs and outcomes",
            "Explain how a theory of change exposes the assumptions behind each link",
            "Use a logic model to decide what to measure and where an intervention might fail",
          ],
          body: `Every intervention carries a hidden story about how it is supposed to work. "If teachers give more feedback, pupils will improve." Spelled out, that story has many links, and any one of them can break. A **logic model** makes the story visible so that you can test it.

## The parts of a logic model

A **logic model** is a diagram or table that links what you put in to what you hope to change. A common version has five columns:

| Inputs | Activities | Outputs | Short-term outcomes | Long-term outcomes |
|---|---|---|---|---|
| Resources you invest | What is done with them | Countable products of the activities | First changes in learners or staff | The goal you ultimately care about |

**Outputs** and **outcomes** are the pair most often confused. Outputs count delivery: 40 sessions run, 120 quizzes set, 15 teachers trained. Outcomes describe change in people: pupils recall more, teachers give more specific feedback, exam results rise. An evaluation that reports only outputs has shown that something happened, not that it helped.

## From logic model to theory of change

A logic model shows the boxes. A **theory of change** explains the arrows. For each link it states *why* one step should lead to the next and what must be true for that to happen. Those conditions are **assumptions**, and they are where interventions usually fail.

Take the link "teachers attend a training day" → "teachers use retrieval practice in lessons". The assumptions might include: the training was clear enough to act on, teachers believe it will help, and they have time in the timetable to do it. If any of these is false, the arrow breaks, and no later outcome can follow.

Writing assumptions down has three practical benefits:

1. It tells you **what to measure** at each stage, not just at the end.
2. It tells you **where to look** if the final outcome doesn't move.
3. It forces you to check whether the **mechanism** is plausible at all, given what is known about learning.

The [Logic model](https://en.wikipedia.org/wiki/Logic_model) article on Wikipedia gives an overview of the common formats.

## Worked example

Imagine a science department at a fictional school, Northfield Academy, planning weekly low-stakes retrieval quizzes for Year 9. The department draws this logic model:

| Stage | Content |
|---|---|
| Inputs | Two hours of department training; a bank of 300 quiz questions; 10 minutes of lesson time per week |
| Activities | Teachers open one lesson a week with a 10-question quiz on material from two to six weeks earlier; pupils self-mark and correct errors |
| Outputs | Number of quizzes run per class; proportion of pupils completing them |
| Short-term outcomes | Higher scores on delayed recall of earlier topics |
| Long-term outcomes | Higher end-of-year exam scores in science |

Next, the head of department writes the theory of change, one arrow at a time:

- **Training → quizzes run.** Assumes teachers find the question bank usable and protect the 10 minutes. *Measure:* quizzes run per class per half-term.
- **Quizzes run → better delayed recall.** Assumes quizzes cover older material and pupils actually attempt recall rather than copying answers. This link draws on well-established retrieval practice research. *Measure:* a short delayed-recall check each half-term.
- **Better recall → higher exam scores.** Assumes the exam rewards recall of the quizzed content. If the exam mainly tests extended reasoning, this link may be weak. *Measure:* the exam, plus a note on how well its content overlaps the quiz bank.

Halfway through the year, output data show that only half the classes are running quizzes weekly. The model tells the department exactly where the chain is breaking, months before exam results would.

## Real-world applications

- **Professional development:** A coaching programme maps training → changed classroom practice → pupil outcomes, and plans lesson observations to test the middle link.
- **Workplace learning:** A compliance course team realises its logic model has no link from "completed the module" to "behaves differently at work", and adds a follow-up check.
- **Grant applications:** Funders often ask for a logic model, and a well-reasoned theory of change makes a stronger case than a list of activities.

## Common misconceptions

- **"Outputs are outcomes."** Running 40 sessions is delivery, not impact. Ask what changed in people.
- **"The logic model is paperwork for funders."** Used well, it is your measurement plan and your diagnostic tool. Its assumptions tell you where to look when things go wrong.
- **"If the final outcome improves, the theory is confirmed."** Scores can rise for other reasons. Checking the intermediate links, such as whether quizzes actually ran, makes the causal story far more credible.

## How strong is the evidence?

- Separating outputs from outcomes and measuring intermediate steps helps interpret results. This is standard practice in programme evaluation, grounded in the logic of causal chains rather than a tested finding.
- **Established**: Retrieval practice improves delayed recall, so the middle link in the worked example rests on firm ground. Whether a given school's quizzes produce that effect still depends on implementation.
- Whether formal logic models improve the interventions themselves, as opposed to their evaluation, has not been well tested. A poorly reasoned model can give false confidence.`,
          keyTerms: [
            {
              term: "Logic model",
              definition: "A diagram or table linking inputs, activities, outputs and intended outcomes.",
            },
            {
              term: "Theory of change",
              definition: "An explanation of why each step in a logic model should lead to the next, including its assumptions.",
            },
            {
              term: "Output",
              definition: "A countable product of an intervention's activities, such as sessions delivered.",
            },
            {
              term: "Outcome",
              definition: "A change in learners, staff or organisations that the intervention aims to bring about.",
            },
          ],
          exercise: {
            type: "order",
            title: "Build the chain",
            prompt: "A fictional college introduces a study-skills workshop for first-year students. Put the elements of its logic model in order, from inputs to the long-term outcome.",
            items: [
              "A study-skills tutor and two hours of timetabled time per group",
              "Students attend two workshops on planning spaced retrieval sessions",
              "85% of first-year students attend both workshops",
              "Students schedule and complete more spaced retrieval sessions before mid-term tests",
              "Higher first-year pass rates in end-of-year exams",
            ],
            explain: "Inputs (tutor and time) enable activities (workshops), which produce outputs (attendance). The short-term outcome is a change in behaviour (spaced retrieval sessions), and the long-term outcome is the goal (pass rates). Attendance is an output, not an outcome: it shows delivery, not change.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A fictional school's mentoring programme reports: \"This year we held 220 mentoring meetings with 55 pupils, and 96% of pupils said the meetings were useful.\"",
              prompt: "What does this report show, in logic-model terms?",
              options: [
                "Outputs and a reaction measure, but no evidence about outcomes",
                "Long-term outcomes, because 220 meetings show the programme was fully delivered",
                "Short-term outcomes, because pupils found the meetings useful",
                "A complete theory of change, since it links activity to how pupils felt",
              ],
              answer: 0,
              feedback: [
                "Correct: meetings held are outputs and the survey is a reaction. Neither shows a change in pupils' attendance, behaviour or attainment.",
                "Meetings happening is delivery. A long-term outcome would be something like improved attainment or attendance.",
                "Finding meetings useful is a reaction, not a change in learning or behaviour.",
                "A theory of change explains why each step leads to the next. This report lists activity and opinion.",
              ],
              explain: "Counting meetings shows delivery, and opinion shows reaction. Outcome evidence would need a measure of change in pupils, ideally against a comparison.",
            },
            {
              type: "single",
              prompt: "A department's quizzing programme did not improve exam results. Its logic model shows that quizzes ran weekly and delayed recall improved. Where should the department look first?",
              options: [
                "The quiz bank, because poorly written questions would explain why recall did not improve",
                "The link from better recall to exam scores, such as whether the exam tests the quizzed content",
                "Nowhere: a null exam result proves that retrieval practice does not work for these pupils",
                "The training day, because weak training is the usual reason such programmes fail",
              ],
              answer: 1,
              feedback: [
                "Recall did improve, so the quiz bank did its job for that outcome.",
                "Correct: the earlier links held, so the break is most likely in the last arrow, such as a mismatch between quiz content and what the exam rewards.",
                "Intermediate outcomes improved. The result points to a broken final link, not a failed mechanism.",
                "The data show quizzes ran weekly, so training was enough to get delivery going.",
              ],
              explain: "Measuring each link lets you locate the failure. Here the chain held until the final step, so the alignment between quizzes and exam is the first suspect.",
            },
          ],
          takeaways: [
            "A logic model links inputs, activities, outputs and outcomes; outputs count delivery, outcomes describe change.",
            "A theory of change states the assumptions behind each arrow, which is where interventions usually fail.",
            "Measuring intermediate links tells you where a chain breaks long before final results arrive.",
          ],
        },
        {
          id: "levels-of-outcome",
          title: "Levels of outcome: from satisfaction to results",
          objectives: [
            "Explain the four levels of outcome in Kirkpatrick's model and what each can and cannot show",
            "Evaluate why learner satisfaction is a poor proxy for learning",
            "Plan which outcome levels to measure for a given intervention and decision",
          ],
          body: `At the end of most training days, participants fill in a form: "How useful was today?" The scores are usually high, the form is filed, and the session is declared a success. But a happy room is not evidence that anyone learned anything, let alone that anything changed afterwards.

## Four levels of outcome

A widely used framework in workplace training comes from Donald Kirkpatrick, who proposed four levels at which training can be evaluated. The [Donald Kirkpatrick](https://en.wikipedia.org/wiki/Donald_Kirkpatrick) article on Wikipedia summarises it.

1. **Reaction**: how participants felt about the training. Did they find it relevant, engaging and useful?
2. **Learning**: what knowledge or skill they gained, shown by a test, task or demonstration.
3. **Behaviour**: whether they apply what they learned in their real work or study.
4. **Results**: whether that changed behaviour improves the outcomes the organisation cares about, such as pupil attainment, error rates or sales.

Each level is harder and slower to measure than the one before, and each is closer to what actually matters. Most evaluations stop at level 1 because it is cheap and immediate.

The model has been criticised, and you should hold it loosely. The levels are not a guaranteed causal chain: people can learn without enjoying the session, and they can learn without changing behaviour if the workplace doesn't support it. Treat the levels as a checklist of *different kinds of evidence*, not a ladder where each rung proves the next.

## Why satisfaction is not learning

There are good reasons to distrust reaction data as a measure of learning. Learners' sense of how well they are learning is often wrong. Bjork, Dunlosky and Kornell (2013) reviewed evidence that learners misread fluency during study as learning, and that "desirable difficulties" such as spacing and retrieval feel harder but produce more durable learning.

Two studies show this directly. In Roediger and Karpicke (2006), students who restudied a passage were more confident than students who practised recall, yet the recall group did better a week later. In Kornell and Bjork (2008), interleaving paintings by different artists improved learners' ability to classify new paintings, yet most participants believed blocking had helped more.

The implication is uncomfortable. A session built on effective but effortful methods may score *lower* on satisfaction than a fluent, entertaining one that teaches less. If you judge by reaction alone, you can systematically reward the wrong design.

## The special case of teacher development

Professional development for teachers adds a further twist. Guskey (2002) argued that teachers' beliefs and attitudes often change *after* they see improved outcomes in their own pupils, not before. That reverses the usual assumption that you must win hearts first and results will follow.

For evaluation, this has a clear consequence. Measuring teachers' enthusiasm at the end of a training day tells you little about whether practice will change. The more informative evidence comes later, from changes in classroom practice and in pupil outcomes, which are what in turn may shift teachers' beliefs.

## Worked example

Imagine Dev, a learning designer at a fictional logistics company. He is asked to evaluate a new half-day course on spotting errors in shipping documents. The previous course was evaluated with a reaction form only. He plans one measure at each level:

| Level | Measure | When |
|---|---|---|
| Reaction | Short form: relevance and clarity | End of session |
| Learning | 15 realistic documents with planted errors; score = errors found | End of session and four weeks later |
| Behaviour | Audit of 50 real documents each trainee checked | Weeks 4 to 8 |
| Results | Shipping errors per 1,000 consignments | Quarter before and quarter after |

He also decides how to read them. The four-week learning test matters more than the same-day one, because immediate scores can flatter fluent teaching. The results measure needs a comparison, such as teams not yet trained, because error rates move for many reasons.

## Real-world applications

- **Schools:** A trust evaluating a feedback training day collects reaction forms but also samples pupils' books six weeks later to see whether feedback practice changed.
- **Higher education:** A lecturer who introduced retrieval quizzes notices lower module ratings, and checks exam performance before abandoning the change.
- **Corporate training:** A sales course reports reaction, a role-play assessment and, for one region, deal conversion compared with an untrained region.

## Common misconceptions

- **"High satisfaction means the training worked."** Satisfaction and learning can diverge, especially when effective methods feel effortful.
- **"Each level proves the next."** Learning doesn't guarantee behaviour change, and behaviour change doesn't guarantee better results. Each level needs its own evidence.
- **"Level 4 is always the right target."** Results-level measures are slow, noisy and influenced by many factors. Sometimes a well-designed learning or behaviour measure answers your decision better.

## How strong is the evidence?

- **Established**: Learners' confidence and sense of fluency are unreliable guides to how much they have learned (Roediger & Karpicke, 2006; Kornell & Bjork, 2008; Bjork, Dunlosky & Kornell, 2013).
- **Contested**: Kirkpatrick's four levels as a causal hierarchy. As a list of evidence types the framework is useful. The claim that each level reliably leads to the next is not well supported.
- **Contested**: Guskey's (2002) argument that teacher belief change tends to follow improved pupil outcomes. It is influential and plausible, but the sequence probably varies between teachers and contexts.`,
          keyTerms: [
            {
              term: "Reaction",
              definition: "Participants' feelings about a learning experience, such as relevance or enjoyment; Kirkpatrick's first level.",
            },
            {
              term: "Behaviour (transfer)",
              definition: "Whether learners apply what they learned in real work or study; Kirkpatrick's third level.",
            },
            {
              term: "Fluency illusion",
              definition: "Mistaking the ease of processing material for evidence that it has been learned.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the measure to the level",
            prompt: "Match each fictional measure to the Kirkpatrick level it provides evidence for.",
            pairs: [
              ["Teachers rate a training day 4.6 out of 5 for usefulness", "Reaction"],
              [
                "Nurses score higher on a dosage-calculation test four weeks after a course",
                "Learning",
              ],
              [
                "Observers record that trained teachers now ask more open questions in lessons",
                "Behaviour",
              ],
              [
                "Medication errors on the trained wards fall compared with untrained wards",
                "Results",
              ],
            ],
            explain: "Ratings capture reaction. A test captures learning. Observation of real practice captures behaviour. Organisational outcomes, compared with a group that was not trained, capture results. Each level needs its own evidence.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Two versions of a revision course are trialled with fictional groups of similar students. Version A uses re-reading and summaries; Version B uses retrieval quizzes. Version A gets higher satisfaction ratings. On a test three weeks later, Version B's students score higher.",
              prompt: "What is the best interpretation?",
              options: [
                "The two results contradict each other, so neither version can be judged on this evidence",
                "Version B's delayed test must have been easier than the one Version A's students sat",
                "Version A is better, because students are the best judges of how well they are learning",
                "Version B produced more durable learning, and effortful methods can feel less effective",
              ],
              answer: 3,
              feedback: [
                "They measure different things. Satisfaction is reaction; the delayed test is learning. Divergence is informative, not contradictory.",
                "Nothing in the scenario suggests different tests. The design compares the same delayed test.",
                "Learners' judgements of their own learning are often wrong, especially when fluency is involved.",
                "Correct: this is the pattern in Roediger and Karpicke (2006) and Bjork, Dunlosky and Kornell (2013). Feeling of learning and actual learning can diverge.",
              ],
              explain: "Reaction and learning are different levels. When they conflict, the delayed learning measure is far stronger evidence of what was learned.",
            },
            {
              type: "single",
              prompt: "A school wants to know whether a coaching programme will change teachers' classroom practice. Following Guskey (2002), why is an end-of-session attitude survey a weak indicator?",
              options: [
                "Attitude surveys take too long to administer and analyse to be worth running at the end of a session",
                "Teachers tend to give the answers they think trainers want, so early ratings mostly reflect politeness",
                "Attitudes settle during initial training, so a single session is unlikely to move them much later",
                "Beliefs often shift after teachers see pupils improve, so early attitudes may not predict practice",
              ],
              answer: 3,
              feedback: [
                "Surveys are quick to run. Their weakness is what they can tell you, not how long they take.",
                "Politeness can colour ratings, but Guskey's point is about timing: beliefs often change only after teachers see pupils improve.",
                "Guskey's point is that beliefs do change, but often after outcomes improve.",
                "Correct: Guskey argued belief change often follows seeing improved pupil results, so early enthusiasm or scepticism is a poor guide to later change.",
              ],
              explain: "If belief change tends to come after results, the more useful evidence is later: observed practice and pupil outcomes.",
            },
          ],
          takeaways: [
            "Kirkpatrick's levels (reaction, learning, behaviour, results) are best used as distinct kinds of evidence, not a proven causal ladder.",
            "Satisfaction is a poor proxy for learning: effective methods can feel harder and be rated lower.",
            "For teacher development, later evidence of practice and pupil outcomes says more than end-of-session attitudes.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A fictional college board asks: \"Is the new maths support programme worth keeping?\" The programme gives struggling first-year students two extra hours of small-group teaching per week.",
            prompt: "Which rewritten question is the most useful impact question?",
            options: [
              "Do the first-year students who attend the extra small-group hours say they like them and would recommend them?",
              "Is the maths support programme that gives struggling first-year students two extra hours a week a good programme overall?",
              "How many small-group sessions ran this year, and how many students attended each one on average?",
              "Do students given the extra hours pass the first-year maths exam at a higher rate than similar students without them?",
            ],
            answer: 3,
            feedback: [
              "This is a reaction question. It may matter for take-up but does not address impact.",
              "This is as vague as the original. It names no comparison or outcome.",
              "This is monitoring of outputs. It shows delivery, not effect.",
              "Correct: it names the population, the intervention, a comparison and a specific outcome.",
            ],
            explain: "A useful impact question specifies who, what, compared with what, and which outcome. Only the question about pass rates compared with similar students does all four.",
          },
          {
            type: "multi",
            prompt: "Which of these are outcomes rather than outputs? Select all that apply.",
            options: [
              "Thirty coaching sessions are delivered",
              "Fewer pupils need re-teaching of fractions in Year 8",
              "Teachers ask more open questions in observed lessons",
              "Ninety per cent of staff attend the training day",
              "Pupils' delayed-recall scores rise",
            ],
            answers: [1, 2, 4],
            feedback: [
              "Output: this counts delivery, not change in people.",
              "Outcome: a change in what pupils know, inferred from later need.",
              "Outcome: a change in teachers' behaviour.",
              "Output: attendance shows delivery, not change.",
              "Outcome: a change in pupils' learning.",
            ],
            explain: "Outputs count what was delivered. Outcomes describe change in learners or staff.",
          },
          {
            type: "order",
            prompt: "Put Kirkpatrick's four levels in order, from the first and easiest to measure to the last and hardest.",
            items: ["Reaction", "Learning", "Behaviour", "Results"],
            explain: "Reaction is measured at the end of a session; learning by a test or task; behaviour by observing real practice; results by organisational outcomes. Each is slower and harder to measure than the one before.",
          },
          {
            type: "single",
            prompt: "A trainer switches from lecture-and-summary to retrieval-based activities. Satisfaction ratings fall slightly. What should she do next?",
            options: [
              "Make the retrieval activities easier until ratings recover, so participants stay engaged with the new approach",
              "Keep the change and stop collecting ratings, since participants are poor judges of their own learning",
              "Check a delayed learning measure before deciding, since effortful methods can feel less effective",
              "Switch back immediately, because satisfaction is the best indicator of learning",
            ],
            answer: 2,
            feedback: [
              "Making retrieval too easy can remove the desirable difficulty that makes it effective.",
              "Reaction data still matter, for example for engagement and take-up. They just should not stand in for learning.",
              "Correct: reaction and learning can diverge. A delayed learning measure tells her whether the change helped.",
              "Satisfaction is a weak proxy for learning, as studies of fluency and confidence show.",
            ],
            explain: "Lower ratings for effortful methods are a known pattern. Decide on learning evidence, not on reaction alone.",
          },
          {
            type: "fill",
            prompt: "The part of a theory of change that states what must be true for one step to lead to the next is called an ____.",
            accept: ["assumption", "assumptions"],
            explain: "Assumptions are the conditions behind each arrow. Writing them down tells you what to measure and where a chain is likely to break.",
          },
          {
            type: "scenario",
            scenario: "A fictional tutoring scheme produced no improvement in reading scores. Records show tutors completed only 9 of 30 planned sessions per pupil.",
            prompt: "What is the most defensible conclusion?",
            options: [
              "The scheme worked, because nine sessions per pupil were delivered and attended",
              "The scheme was not adequately tested, so the result says little about the tutoring model",
              "The reading test was not sensitive enough to pick up the gains tutoring produces",
              "The tutoring model is weak, because pupils who had nine sessions should still show some gain",
            ],
            answer: 1,
            feedback: [
              "Delivering sessions is an output. It does not show an effect on reading.",
              "Correct: with under a third of sessions delivered, the null result reflects poor implementation as much as the idea.",
              "Nothing in the scenario points to the test. The obvious problem is delivery.",
              "That generalises far beyond this poorly delivered scheme.",
            ],
            explain: "Implementation data change how you read an impact result. A scheme that was barely delivered has not been fairly tested.",
          },
        ],
      },
    },
    {
      id: "designs-for-causal-claims",
      title: "Designs for causal claims",
      summary: "Why every impact claim rests on a counterfactual, how randomisation builds a fair one, and how quasi-experimental designs approximate it when randomising is not possible.",
      lessons: [
        {
          id: "counterfactuals-and-causal-inference",
          title: "Counterfactuals and causal inference",
          objectives: [
            "Explain what a counterfactual is and why it can never be observed directly",
            "Diagnose rival explanations such as maturation, history and selection in a before-and-after claim",
            "Evaluate how well a proposed comparison group stands in for the counterfactual",
          ],
          body: `Suppose a pupil called Sam attends a summer reading club, and his reading age rises by a year. Did the club cause that? To know for certain, you would need to see what Sam's reading would have been *if he had not attended*: the same Sam, the same summer, no club. That version of events never happens. This is the central problem of causal inference.

## The counterfactual

The **counterfactual** is what would have happened to the same learners without the intervention. The effect of the intervention is the difference between what actually happened and the counterfactual. Because you can only ever observe one of the two for any individual, every impact evaluation is an attempt to *estimate* the missing one.

You do this by finding something that behaves like the counterfactual. Usually that is a **comparison group**: other learners who did not receive the intervention but who are otherwise as similar as possible. The whole craft of evaluation design is about making that comparison group credible.

## Rival explanations

A simple before-and-after comparison treats "before" as the counterfactual for "after". That assumes nothing else would have changed, which is rarely true in education. Common rival explanations include:

- **Maturation.** Learners develop anyway. Children's reading improves over a year with or without a new programme.
- **History.** Something else happened at the same time: a new head teacher, a change in the curriculum, a disrupted term.
- **Selection.** The people who received the intervention differ from those who didn't. Volunteers are often more motivated; pupils chosen for support are often those with the lowest scores.
- **Testing.** Taking a test once can improve scores on the next, through familiarity alone.
- **Regression to the mean.** Groups selected because of extreme scores tend to drift back towards average next time. Module 3 covers this in detail.

A **confounder** is any factor that affects both who gets the intervention and the outcome. Motivation is the classic example in education: motivated learners are more likely to volunteer *and* more likely to improve. If you compare volunteers with non-volunteers, part of the difference is motivation, not the intervention.

## How good is the comparison?

Comparison groups vary in credibility. From weakest to strongest, roughly:

1. No comparison (before and after only).
2. A convenient group that differs in obvious ways, such as last year's cohort or a different school.
3. A group matched on prior attainment and background.
4. A group created by chance, through random allocation.

Only random allocation balances all unmeasured confounders, such as motivation, on average. Matched and convenience comparisons rely on the assumption that the factors you didn't measure don't matter much. Some quasi-experimental designs, covered later in this module, deal with unmeasured factors in other ways, each under an assumption of its own.

## Worked example

Imagine a fictional primary school, Elm Park. It offers an after-school maths club to Year 5 pupils, and 24 sign up. The head reports that club members scored, on average, 9 points higher than non-members on the end-of-year maths test. Here is how to examine the claim.

1. **What is the comparison?** Non-members in the same year group.
2. **What could differ apart from the club?** Club members chose to attend. They may be more motivated, have more support at home, or already like maths.
3. **Is there a pre-test?** The school checks the autumn test and finds club members were already 6 points ahead before the club started.
4. **Revised estimate.** Of the 9-point gap, 6 points existed beforehand. Looking at change instead of final scores, club members gained 3 points more than non-members over the year.
5. **What remains uncertain?** Even the 3-point difference in gains may reflect motivation, because motivated pupils might gain more anyway. The evidence is suggestive, not conclusive.

Moving from 9 to 3 points didn't come from new data. It came from asking what the comparison group represented.

## Real-world applications

- **School leadership:** Before crediting a new behaviour policy for fewer exclusions, a leadership team checks exclusion trends in similar local schools over the same period.
- **Workplace training:** An analyst notices that the staff who chose an optional course were already the highest performers, and stops reporting their later performance as an effect of the course.
- **Online learning:** A platform team finds that learners who used a new feature completed more modules, but also that those learners were already more active before the feature launched.

## Common misconceptions

- **"Before and after is good enough if the change is big."** Large changes can come from maturation, history or regression to the mean. Size doesn't tell you the cause.
- **"Controlling for a few variables removes selection bias."** It removes bias from the variables you measured. Unmeasured differences, like motivation, can remain.
- **"Correlation is never useful."** Correlations can suggest hypotheses and rule some ideas out. They just can't, on their own, establish that the intervention caused the outcome.

## How strong is the evidence?

- The effect of an intervention is defined against a counterfactual that cannot be observed, so it must be estimated from a comparison. This is a definition, and the foundation of causal inference in every field.
- **Established**: Self-selected groups commonly differ from others in ways that affect outcomes, which can bias naive comparisons. This is why random allocation is valued.
- **Contested**: How much bias remains after careful matching in a particular setting. It depends on whether the important confounders were measured, which you can rarely check directly.`,
          keyTerms: [
            {
              term: "Counterfactual",
              definition: "What would have happened to the same learners without the intervention.",
            },
            {
              term: "Confounder",
              definition: "A factor that influences both who receives an intervention and the outcome, distorting a naive comparison.",
            },
            {
              term: "Selection bias",
              definition: "Bias that arises when those who receive an intervention differ systematically from those who do not.",
            },
            {
              term: "Maturation",
              definition: "Change that happens naturally over time as learners develop, regardless of any intervention.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Name the rival explanation",
            prompt: "Each fictional claim has a rival explanation. Classify the main threat in each.",
            categories: ["Maturation", "History", "Selection"],
            items: [
              {
                text: "Reception children's letter knowledge rose from September to July after a phonics app was introduced",
                category: "Maturation",
              },
              {
                text: "Attendance improved the term a new attendance app launched, which was also the term a free breakfast club began",
                category: "History",
              },
              {
                text: "Teachers who volunteered for coaching had better observation grades than those who did not",
                category: "Selection",
              },
              {
                text: "Year 11 exam results rose the year the exam board changed its grade boundaries",
                category: "History",
              },
              {
                text: "Students who opted into an optional revision course scored higher than those who did not",
                category: "Selection",
              },
              {
                text: "Apprentices' error rates fell over their first six months after a one-off induction video",
                category: "Maturation",
              },
            ],
            explain: "Maturation is change that would happen anyway with time and development. History is another event at the same time. Selection is a difference between who did and did not receive the intervention. A credible comparison group addresses all three.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A fictional sixth-form college reports that students who used its new online revision platform scored on average half a grade higher than students who did not. Use was optional.",
              prompt: "What is the strongest reason to doubt that the platform caused the difference?",
              options: [
                "One end-of-year exam is too distant from revision activity to show what the platform changed",
                "Usage logs were not checked, so users may not have spent enough time on it for any effect to appear",
                "Half a grade is too small a difference to matter for students' futures",
                "Students who chose to use it may have been more motivated or higher-attaining already",
              ],
              answer: 3,
              feedback: [
                "The exam is not the problem. The comparison group is.",
                "Dose is worth recording, but even heavy use would not show what these students would have scored without the platform.",
                "Half a grade could matter a great deal. The issue is whether the platform caused it.",
                "Correct: optional use invites selection bias. Motivation or prior attainment could explain the gap even if the platform did nothing.",
              ],
              explain: "When use is optional, users and non-users differ in ways that also affect results. The comparison does not stand in for the counterfactual.",
            },
            {
              type: "single",
              prompt: "Why does random allocation give a more credible counterfactual than matching on prior attainment?",
              options: [
                "It tends to produce larger effects, because chance allocation removes noise that hides benefits",
                "It balances unmeasured factors, such as motivation, on average, as well as measured ones",
                "It removes the need for a pre-test, since the groups start out equal by design",
                "It makes the two groups match on each characteristic, so later differences must be causal",
              ],
              answer: 1,
              feedback: [
                "Randomised designs often produce smaller effects, because they remove biases that inflate estimates.",
                "Correct: chance allocation means that any factor, measured or not, is expected to be balanced between groups.",
                "Pre-tests still help, for example to increase precision and check balance.",
                "Randomisation balances groups on average. In any single small trial, chance differences can still occur.",
              ],
              explain: "Matching can only balance what you measured. Randomisation balances everything in expectation, which is why it is the benchmark design for causal claims.",
            },
          ],
          takeaways: [
            "The counterfactual, what would have happened without the intervention, can never be observed and must be estimated.",
            "Maturation, history, selection, testing and regression to the mean all compete with the intervention as explanations.",
            "The credibility of an impact claim depends on how well the comparison group stands in for the counterfactual.",
          ],
        },
        {
          id: "randomised-controlled-trials",
          title: "Randomised controlled trials",
          objectives: [
            "Explain why random allocation supports causal claims",
            "Choose an appropriate unit of randomisation and recognise when clustering matters",
            "Diagnose common problems in educational trials, including attrition, contamination and non-compliance",
          ],
          body: `In a **randomised controlled trial (RCT)**, chance decides who receives the intervention. That one design choice does something no amount of careful matching can: it makes the groups comparable on everything, measured or not, apart from the intervention itself and the play of chance. The [Randomized controlled trial](https://en.wikipedia.org/wiki/Randomized_controlled_trial) article on Wikipedia gives a general overview.

## Why randomisation works

If you toss a coin to decide which pupils join a tutoring group, motivation, home support, prior attainment and every other characteristic are spread across both groups by chance. On average, the groups start the same. Any systematic difference afterwards can then be attributed to the intervention, plus random noise that statistics can estimate.

Two points are often misunderstood. First, randomisation balances groups *on average*, not exactly. In a small trial, chance alone can leave one group noticeably ahead at the start. A pre-test lets you check this and, in the analysis, adjust for it. Second, randomisation protects only the comparison at the moment of allocation. Things that happen afterwards, such as pupils dropping out, can reintroduce bias.

## Choosing the unit of randomisation

You can randomise individual learners, classes, teachers or whole schools. Each has trade-offs.

- **Individual randomisation** gives the most precise estimate for a given number of learners. It works when learners can receive different treatments without affecting each other, as with one-to-one tutoring withdrawn from class.
- **Cluster randomisation** allocates whole groups, such as classes or schools. It is needed when the intervention is delivered to a whole group, like a new teaching method, or when individual allocation would cause **contamination**: control learners picking up the intervention from treated peers or teachers.

Clustering has a cost. Learners in the same class share a teacher and a timetable, so their outcomes are correlated. In effect, 20 classes of 30 pupils give you much less independent information than 600 separately randomised pupils. A cluster trial needs more learners, and its analysis must account for the clustering.

## What goes wrong in practice

- **Attrition.** Learners leave the study or miss the post-test. If more weaker pupils drop out of one group, the remaining groups are no longer comparable.
- **Non-compliance.** Some allocated pupils never attend; some control pupils find a way in. The usual remedy is **intention-to-treat** analysis: analyse everyone in the group they were allocated to, regardless of what they actually received. This keeps the protection of randomisation and estimates the effect of *offering* the intervention.
- **Contamination.** Control teachers borrow the new materials. This shrinks the difference between groups and makes the intervention look weaker than it is.
- **Blinding.** In medicine, patients may not know which treatment they get. In education this is rarely possible, so expectations can affect behaviour. Module 5 returns to this.

## Worked example

Imagine a fictional trust with 16 primary schools testing a structured oral-language programme for Reception classes. The programme is delivered by class teachers to whole classes.

1. **Unit.** Randomising children within a class would be unworkable, because the teacher delivers to everyone. Randomising classes within schools risks contamination, because teachers share planning. The trust randomises **schools**: 8 to the programme, 8 to continue as usual.
2. **Pre-test.** All children take a short language assessment in September, before any school knows its group.
3. **Allocation.** The 16 schools are paired by size and prior results, then one school in each pair is chosen by coin toss. Pairing reduces chance imbalance with so few clusters.
4. **Delivery and monitoring.** Programme schools record sessions delivered. Control schools are asked not to use the materials, and are offered them the following year as a **waitlist** control.
5. **Post-test.** In July, assessors who don't know which schools had the programme give the same type of assessment.
6. **Analysis.** All children are analysed in their allocated group (intention-to-treat). The analysis accounts for children being clustered in schools and adjusts for the September scores.

With only 16 schools, the trust also accepts that the estimate will be imprecise, a point Module 4 makes concrete.

## Real-world applications

- **Large-scale evaluations:** Research funders commission school-randomised trials of programmes before recommending them widely.
- **Universities:** A department randomises tutorial groups to two versions of a feedback policy, analysing by group.
- **Online courses:** A platform randomises individual learners to see a new practice feature or not, which is cheap and avoids contamination because learners rarely see each other's screens.

## Common misconceptions

- **"Randomisation guarantees identical groups."** It balances groups on average. Small trials can be unbalanced by chance, which is why pre-tests and adequate samples matter.
- **"Drop the pupils who didn't attend; they didn't get the intervention."** Removing non-attenders breaks the randomised comparison, because attenders and non-attenders differ. Intention-to-treat keeps it intact.
- **"An RCT's result applies everywhere."** A trial tells you about the effect in its own setting and population. Whether it transfers is a separate question about external validity.

## How strong is the evidence?

- Random allocation balances measured and unmeasured characteristics in expectation, which is why well-run RCTs give the most credible estimates of causal effects. This is a property of the design.
- Clustering, attrition and contamination can undermine trials and must be planned for in design and analysis. This is methodological advice.
- **Contested**: Whether RCTs should be the main source of evidence for educational decisions. Critics argue that trials estimate average effects in particular settings and say little about why or for whom an intervention works.`,
          keyTerms: [
            {
              term: "Cluster randomisation",
              definition: "Allocating whole groups, such as classes or schools, rather than individuals, to conditions.",
            },
            {
              term: "Intention-to-treat",
              definition: "Analysing every participant in the group they were allocated to, whether or not they received the intervention.",
            },
            {
              term: "Contamination",
              definition: "When the control group is exposed to some of the intervention, shrinking the measured difference.",
            },
            {
              term: "Waitlist control",
              definition: "A control group that receives the intervention after the trial ends.",
            },
          ],
          exercise: {
            type: "order",
            title: "Sequence a school trial",
            prompt: "Put the steps of a fictional cluster-randomised trial in a sensible order.",
            items: [
              "Recruit schools and agree that each will accept either condition",
              "Collect pre-test data from all pupils",
              "Randomly allocate schools to the programme or the waitlist control",
              "Deliver the programme and record how many sessions take place",
              "Give the post-test, ideally using assessors who do not know each school's group",
              "Analyse all pupils in their allocated group, accounting for clustering",
            ],
            explain: "Schools agree to accept either condition before allocation, so nobody can opt out after learning their group. The pre-test comes before allocation so it cannot be influenced by knowing the group. Delivery is monitored, the post-test is ideally blind, and the analysis keeps everyone in their allocated group.",
          },
          check: [
            {
              type: "scenario",
              scenario: "In a fictional trial, 100 pupils are randomly allocated to tutoring or usual teaching. Twenty tutored pupils attend fewer than half their sessions. The evaluator proposes to drop them and compare the 30 regular attenders with all 50 control pupils.",
              prompt: "What is the main problem with this plan?",
              options: [
                "Thirty pupils is too few for a mean to be calculated for the tutored group",
                "Dropping non-attenders is fair, because pupils who missed sessions never received the tutoring",
                "Regular attenders are self-selected, so the comparison is no longer protected by randomisation",
                "Control pupils should also be dropped at random to make the groups equal in size",
              ],
              answer: 2,
              feedback: [
                "A mean can be calculated from thirty pupils. The issue is bias, not arithmetic.",
                "It sounds fair, but it keeps only the keener tutored pupils while the control group keeps everyone.",
                "Correct: pupils who attend regularly probably differ in motivation or circumstances, so comparing them with the whole control group is biased.",
                "Dropping control pupils at random would not fix the problem, because the treated subgroup is still self-selected.",
              ],
              explain: "Intention-to-treat analysis keeps all 50 tutored pupils in the tutoring group. It estimates the effect of offering tutoring, which is also the decision a school actually makes.",
            },
            {
              type: "single",
              prompt: "A new whole-class questioning technique is to be trialled. Why would randomising individual pupils within classes be a poor choice?",
              options: [
                "Randomising individual pupils makes a post-test unnecessary, because allocation alone shows the effect",
                "Randomising pupils within one class is ethically harder to justify than randomising whole classes",
                "Individual randomisation always needs more pupils than cluster randomisation",
                "The technique is used with the whole class, so the pupils in both groups would experience it",
              ],
              answer: 3,
              feedback: [
                "Every design still needs an outcome measure.",
                "Individual randomisation can be ethical. The problem here is practical contamination.",
                "The reverse is usually true. Cluster trials need more pupils for the same precision.",
                "Correct: a whole-class technique cannot be withheld from some pupils in the same lesson, so the control group would be contaminated.",
              ],
              explain: "When an intervention is delivered to a group, randomise groups. Classes or schools would be the natural units here.",
            },
          ],
          takeaways: [
            "Randomisation balances measured and unmeasured factors on average, giving a credible counterfactual.",
            "Randomise at the level the intervention is delivered, and remember that cluster trials need more learners.",
            "Attrition, non-compliance and contamination can undo randomisation; intention-to-treat analysis protects the comparison.",
          ],
        },
        {
          id: "quasi-experimental-designs",
          title: "Quasi-experimental designs",
          objectives: [
            "Explain how matched comparison, difference-in-differences and regression discontinuity designs estimate a counterfactual",
            "Identify the key assumption each design depends on",
            "Calculate a simple difference-in-differences estimate and judge whether its assumption is plausible",
          ],
          body: `Randomisation is not always possible. A school may already have started a programme. A policy may apply to everyone above a certain score. Leaders may refuse to withhold support from anyone. **Quasi-experimental designs** try to estimate the counterfactual without random allocation. They can be strong or weak, and the difference lies in how believable their central assumption is. The [Quasi-experiment](https://en.wikipedia.org/wiki/Quasi-experiment) article on Wikipedia gives an overview.

## Matched comparison

In a **matched comparison design**, you find learners or schools that did not receive the intervention but resemble those who did on characteristics you can measure: prior attainment, age, disadvantage, attendance. You then compare outcomes.

**Key assumption:** after matching, the groups do not differ in any unmeasured way that affects the outcome. Matching on a good pre-test helps a great deal, because prior attainment captures many influences at once. It cannot balance motivation to take part, which is often exactly what distinguishes volunteers.

## Difference-in-differences

**Difference-in-differences** compares the *change* over time in the intervention group with the change over the same period in a comparison group. The comparison group's change stands in for what would have happened anyway, absorbing maturation and shared events. The [Difference in differences](https://en.wikipedia.org/wiki/Difference_in_differences) article describes the method.

The estimate is:

\`effect = (treated after − treated before) − (comparison after − comparison before)\`

**Key assumption: parallel trends.** Without the intervention, both groups would have changed by the same amount. The two groups may start at different levels; what matters is that they would have moved in parallel. You can partly check this by looking at several years *before* the intervention. If the groups were already diverging, the assumption is doubtful.

## Regression discontinuity

Many educational decisions use a cut-off. Pupils scoring below 85 on a screening test get extra support; those at 85 or above do not. A **regression discontinuity design** compares learners just below the cut-off with those just above. Pupils who scored 84 and 86 are very similar, so a jump in later outcomes right at the threshold is good evidence of an effect. The [Regression discontinuity design](https://en.wikipedia.org/wiki/Regression_discontinuity_design) article explains the idea.

**Key assumptions:** nobody can precisely manipulate which side of the cut-off they land on, and nothing else changes at the same threshold. A further limit: the estimate applies to learners near the cut-off, not necessarily to those far from it.

## Worked example

Imagine a fictional town where Riverside School introduced a daily 15-minute reading routine in September 2025. Two similar local schools did not. The routine was not randomised, so the local authority analyst uses difference-in-differences on the schools' average reading scores (fictional data).

| | 2023 | 2024 | 2025 |
|---|---|---|---|
| Riverside (routine from 2025) | 58 | 61 | 68 |
| Comparison schools (average) | 57 | 60 | 64 |

1. **Check pre-trends.** From 2023 to 2024, both rose by 3 points. The trends were parallel before the routine began, which supports the key assumption.
2. **Compute changes for 2024 to 2025.** Riverside rose 68 − 61 = 7 points. The comparison schools rose 64 − 60 = 4 points.
3. **Difference-in-differences.** 7 − 4 = **3 points**. That is the estimated effect of the routine.
4. **Compare with the naive estimate.** A simple before-and-after comparison at Riverside would credit the routine with all 7 points, more than double the better estimate.
5. **Remaining doubts.** Did anything else change at Riverside in 2025, such as a new head or a different intake? With only one treated school, any school-specific event is confounded with the routine.

## Real-world applications

- **Policy evaluation:** An analyst uses regression discontinuity to estimate the effect of a catch-up programme allocated by a test-score cut-off.
- **Multi-academy trusts:** A trust compares the change in results at schools that adopted a curriculum with the change at its other schools over the same years.
- **Workplace learning:** A company rolls out training region by region and compares changes in error rates in early and late regions.

## Common misconceptions

- **"Quasi-experimental means weak."** A well-designed regression discontinuity or difference-in-differences study with strong pre-trend data can be highly credible. A poorly matched comparison of volunteers can be very weak. Judge the assumption, not the label.
- **"Difference-in-differences needs groups with the same starting level."** It needs parallel *trends*, not equal levels.
- **"Matching on many variables removes all bias."** Matching balances only what you measured. Unmeasured motivation or support can still differ.

## How strong is the evidence?

- Each quasi-experimental design rests on a specific, statable assumption: no unmeasured confounding, parallel trends or no manipulation at the cut-off. This is methodology: the credibility of each estimate depends on its assumption.
- **Established**: Quasi-experimental designs are associated with larger reported effect sizes than randomised designs in education (Cheung & Slavin, 2016), which suggests some residual bias on average.
- **Contested**: How closely a particular quasi-experiment approximates a randomised trial. Some carefully designed studies come close; others do not, and you often cannot tell which from a single study.`,
          keyTerms: [
            {
              term: "Difference-in-differences",
              definition: "A design comparing the change over time in a treated group with the change in a comparison group.",
            },
            {
              term: "Parallel trends",
              definition: "The assumption that, without the intervention, treated and comparison groups would have changed by the same amount.",
            },
            {
              term: "Regression discontinuity design",
              definition: "A design comparing learners just either side of a cut-off that determines who receives an intervention.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Compute a difference-in-differences estimate",
            language: "javascript",
            prompt: "This fictional example gives average scores for a treated school and a comparison school before and after an intervention. What does the code print?",
            code: `const treated = { before: 45, after: 54 };
const comparison = { before: 47, after: 52 };

const treatedChange = treated.after - treated.before;
const comparisonChange = comparison.after - comparison.before;
console.log(treatedChange - comparisonChange);`,
            accept: ["4"],
            explain: "The treated school rose by 54 − 45 = 9 points. The comparison school rose by 52 − 47 = 5 points. The difference-in-differences estimate is 9 − 5 = 4 points. The comparison school's starting level was higher, but that doesn't matter; what matters is whether the two would have changed in parallel.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A fictional analysis uses difference-in-differences to evaluate a maths scheme. Over the three years before the scheme, the treated schools' scores rose by 2 points a year while the comparison schools' scores were flat. In the scheme year, treated schools rose 5 points and comparison schools rose 1 point.",
              prompt: "How should you read the difference-in-differences estimate of 4 points?",
              options: [
                "As a clean estimate, because difference-in-differences removes all bias between the two groups",
                "With caution: the treated schools were already rising faster, so part of the 4 points is that trend",
                "As meaningless, because the treated and comparison schools started at different score levels",
                "As an underestimate, because the comparison schools' 1-point rise hides part of the effect",
              ],
              answer: 1,
              feedback: [
                "Difference-in-differences removes bias only when trends would otherwise be parallel. Here they were not.",
                "Correct: parallel trends failed before the scheme. If the treated schools would have risen about 2 points anyway, a fairer estimate might be nearer 2 than 4.",
                "Different starting levels are fine. Different trends are the problem.",
                "The comparison change is already subtracted. The problem is the different pre-existing trend.",
              ],
              explain: "Pre-intervention trends are the main check on the parallel-trends assumption. Diverging trends mean the comparison group is a poor stand-in for the counterfactual.",
            },
            {
              type: "single",
              prompt: "A support programme goes to all pupils scoring below 40 on a screening test. Why does comparing pupils who scored 38 or 39 with those who scored 40 or 41 give a credible estimate?",
              options: [
                "The screening test assigns support by a fixed rule, so the estimate applies to pupils at any score",
                "Pupils near the cut-off are the ones who benefit most from any programme, so effects are easy to see",
                "Pupils just either side of the cut-off are very similar, so allocation there is close to random",
                "It avoids the need to measure outcomes later, because the screening test has already sorted the pupils",
              ],
              answer: 2,
              feedback: [
                "It deliberately uses only pupils near the cut-off, which is also its main limitation.",
                "The design does not assume they benefit most. It estimates the effect for pupils near the threshold.",
                "Correct: a one- or two-point difference on a noisy test barely distinguishes pupils, so a jump in outcomes at the threshold is likely due to the programme.",
                "You still need later outcome data to see whether there is a jump at the threshold.",
              ],
              explain: "Regression discontinuity relies on near-random allocation around a cut-off. Its estimate applies to pupils close to the threshold.",
            },
          ],
          takeaways: [
            "Quasi-experiments estimate a counterfactual without randomisation, and each rests on one key assumption.",
            "Difference-in-differences needs parallel trends; check them with data from before the intervention.",
            "Regression discontinuity compares learners just either side of a cut-off and gives estimates that apply near it.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What is the counterfactual in an evaluation of a reading intervention?",
            options: [
              "The same pupils' reading scores, measured in the weeks before the intervention began",
              "The reading outcomes of pupils in another country taught over the same period",
              "The target score the school hoped its pupils would reach by the end of the year",
              "The reading outcomes the same pupils would have had without the intervention",
            ],
            answer: 3,
            feedback: [
              "Pre-test scores ignore maturation and other changes, so they are a weak stand-in.",
              "Pupils elsewhere may be a comparison group, but they are only a stand-in, and a poor one here.",
              "A target is an aspiration, not an estimate of what would have happened.",
              "Correct: the counterfactual is the unobservable alternative outcome for the same learners.",
            ],
            explain: "Every design is a way of estimating the counterfactual. It can never be observed directly.",
          },
          {
            type: "scenario",
            scenario: "A fictional college offers an optional study-skills course. Students who took it had higher first-year grades than those who did not. The college proposes to make it compulsory on this basis.",
            prompt: "Which design change would most strengthen the evidence before deciding?",
            options: [
              "Compare this year's course takers with last year's takers, to check the result is stable",
              "Report the grade difference to two decimal places so the board sees its exact size",
              "Survey students who took the course about how useful they found it for their grades",
              "Randomly offer places to half of the students who apply, and compare the two halves",
            ],
            answer: 3,
            feedback: [
              "Comparing two groups of self-selected takers does not address selection bias.",
              "Precision of reporting does not fix a biased comparison.",
              "A survey measures reaction, not causal effect.",
              "Correct: randomising among applicants removes the motivation-based selection that undermines the current comparison.",
            ],
            explain: "Randomising among volunteers keeps the motivation of both groups similar, so the difference can be attributed to the course.",
          },
          {
            type: "multi",
            prompt: "Which problems can reintroduce bias into a randomised trial after allocation? Select all that apply.",
            options: [
              "Differential attrition, where more low scorers drop out of one group",
              "Contamination, where control teachers use the new materials",
              "Analysing only the pupils who attended most sessions",
              "Pre-testing every pupil before allocation",
              "Allocating whole classes rather than individual pupils",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Correct: if dropouts differ between groups, the remaining groups are no longer comparable.",
              "Correct: contamination shrinks the difference between groups, biasing the estimate towards zero.",
              "Correct: selecting on attendance replaces a randomised comparison with a self-selected one.",
              "A pre-test before allocation is good practice. It helps check balance and improves precision.",
              "Cluster randomisation is a legitimate design. It costs precision, so the analysis must account for clustering, but it does not bias the comparison.",
            ],
            explain: "Randomisation protects the comparison at allocation. Attrition, contamination and per-protocol selection can each undo that protection. Pre-testing and cluster allocation are design choices, not sources of bias.",
          },
          {
            type: "fill",
            prompt: "Difference-in-differences relies on the assumption of parallel ____: without the intervention, both groups would have changed by the same amount.",
            accept: ["trends", "trend"],
            explain: "Parallel trends is the key assumption. Data from several years before the intervention are the main way to check it.",
          },
          {
            type: "scenario",
            scenario: "A fictional trust's evaluation shows Year 7 pupils in schools that adopted a new curriculum rose 6 points on a reading test between autumn and summer. Comparison schools rose 4 points over the same period. Both groups had risen by 2 points per year in the previous two years.",
            prompt: "What is the difference-in-differences estimate, and how credible is it?",
            options: [
              "2 points, and fairly credible because pre-trends were parallel",
              "10 points, the sum of the two changes",
              "6 points, because that is how much the adopting schools improved",
              "2 points, but not credible because the groups started at different levels",
            ],
            answer: 0,
            feedback: [
              "Correct: 6 − 4 = 2 points, and the parallel pre-trends support the key assumption.",
              "Adding the changes has no meaning here. You subtract the comparison change.",
              "That is the naive before-and-after change, which ignores what would have happened anyway.",
              "Different starting levels do not matter for difference-in-differences. Parallel trends do, and here they held.",
            ],
            explain: "Subtract the comparison group's change from the treated group's change. Parallel pre-trends make the estimate more believable.",
          },
          {
            type: "short",
            prompt: "A school wants to evaluate a whole-class feedback technique taught to some teachers but not others. Explain which unit you would randomise and one consequence of that choice for the study's size.",
            modelAnswer: "Randomise teachers or classes, not individual pupils, because the technique is delivered to the whole class and pupils in the same class would otherwise receive both conditions. Because pupils within a class share a teacher and their outcomes are correlated, a cluster design gives less independent information per pupil, so the study needs more classes and pupils to reach the same precision, and the analysis must account for clustering.",
            keyPoints: [
              "Randomise at the class or teacher level because the technique is delivered to whole classes",
              "Individual randomisation would cause contamination",
              "Clustering means outcomes within a class are correlated",
              "A cluster design needs more pupils or classes for the same precision and a clustered analysis",
            ],
          },
        ],
      },
    },
    {
      id: "measuring-outcomes",
      title: "Measuring outcomes",
      summary: "Choosing outcome measures that match your question, judging their reliability and validity, and avoiding the traps of simple pre/post gains and regression to the mean.",
      lessons: [
        {
          id: "choosing-outcome-measures",
          title: "Choosing outcome measures",
          objectives: [
            "Distinguish proximal from distal outcomes and researcher-made from standardised measures",
            "Explain why measure choice changes the size of reported effects",
            "Plan a set of outcome measures that fits an evaluation question",
          ],
          body: `Two evaluations of the same vocabulary programme can reach very different conclusions. One finds a large effect; the other finds almost nothing. Often the difference isn't the programme at all. It's what each one measured.

## Proximal and distal outcomes

A **proximal outcome** is close to what the intervention directly teaches. If a programme teaches 200 science words, a test of those 200 words is proximal. A **distal outcome** is further away: general reading comprehension, or a national science exam that samples the whole curriculum.

Proximal measures are sensitive. They pick up change quickly, because they test exactly what was taught. But they can overstate how much an intervention matters, since learners might improve on the taught items without any broader benefit. Distal measures are closer to what most decision-makers care about, but they are noisy and slow to move, because they are influenced by everything else that happens to a learner.

Neither is right in general. The choice depends on the question. If you want to know whether a programme does what it claims, a proximal measure is fair. If you want to know whether it improves outcomes that matter for a pupil's future, you need a distal one.

## Researcher-made and standardised measures

A **researcher-made measure** is designed by the people evaluating the intervention, often to match its content closely. A **standardised measure** is developed independently, with established procedures and norms, and was not designed around any one programme.

Cheung and Slavin (2016) examined how features of studies relate to the effect sizes they report. They found that researcher-made measures, along with small samples, quasi-experimental designs and publication in journals, are associated with larger reported effect sizes. Researcher-made tests are not dishonest; they are often closely aligned to what was taught, and they may also be designed, consciously or not, around the intervention's strengths.

The practical lesson is to read the outcome measure before you read the effect size. A big effect on a test the programme developers wrote is not the same claim as a big effect on an independent standardised test.

## Other measurement choices

- **Timing.** A test the day after teaching measures short-term performance. A test weeks later says more about durable learning. Fluent, massed practice can look good immediately and fade fast.
- **Floors and ceilings.** If most learners score near zero or near full marks, the test cannot register change. A **ceiling effect** hides improvement among high attainers.
- **Fairness between groups.** If only the treated group practised the test format, their advantage may reflect familiarity rather than learning.

## Worked example

Imagine a fictional trust trialling a 12-week fractions programme in Year 6. The evaluator, Ana, drafts three candidate outcomes:

| Measure | Type | Pros | Cons |
|---|---|---|---|
| 20-item quiz written by the programme team | Proximal, researcher-made | Sensitive to what was taught | May overstate wider benefit; aligned to the programme |
| Fractions section of an independent maths test | Proximal-to-distal, standardised | Independent, covers fractions | Only 12 items, so less reliable |
| End-of-year national maths assessment | Distal, standardised | Matters for pupils and schools | Fractions are a small part, so effects will be diluted |

Ana's evaluation question is: "Does the programme improve pupils' understanding of fractions in a way that shows up beyond the programme's own materials?" That points to the independent fractions section as the **primary outcome**, decided in advance. She keeps the programme quiz as a **secondary outcome** to check that the content was learned at all, and reports the national assessment as exploratory.

She also schedules the independent test six weeks after the programme ends, to capture durable learning rather than immediate recall.

## Real-world applications

- **Reading for policy:** When a programme brochure reports a large effect, a governor checks whether the outcome was the publisher's own test.
- **Workplace training:** A team measures both a course quiz (proximal) and a real-task audit (closer to what matters) so that a high quiz score is not mistaken for changed practice.
- **University teaching:** A lecturer trialling a new problem class uses a question set written by a colleague who has not seen the materials, to reduce alignment bias.

## Common misconceptions

- **"A bigger effect on our own test proves the programme is better."** Effects on closely aligned researcher-made tests tend to be larger, so they aren't comparable with effects on standardised tests.
- **"Distal outcomes are always the honest choice."** A distal measure can miss real learning, because many other factors swamp it. Match the measure to the question.
- **"We can choose the primary outcome after seeing the results."** Picking whichever outcome looks best inflates false positives. Name one primary outcome in advance.

## How strong is the evidence?

- **Established**: Researcher-made measures are associated with larger reported effect sizes than standardised measures in education research (Cheung & Slavin, 2016).
- Proximal measures are more sensitive to an intervention than distal ones, because distal outcomes are influenced by many other factors. This is reasoning from what each kind of measure captures.
- **Contested**: How much of the larger effect on researcher-made measures reflects genuine, narrowly targeted learning rather than bias. Both probably contribute, in proportions that differ between studies.`,
          keyTerms: [
            {
              term: "Proximal outcome",
              definition: "An outcome closely tied to what the intervention directly teaches.",
            },
            {
              term: "Distal outcome",
              definition: "A broader outcome further from the intervention's content, such as a general attainment test.",
            },
            {
              term: "Researcher-made measure",
              definition: "A test or instrument designed by the evaluators, often aligned to the intervention's content.",
            },
            {
              term: "Primary outcome",
              definition: "The single outcome named in advance as the main test of whether the intervention worked.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Proximal or distal?",
            prompt: "A fictional programme teaches Year 8 pupils 150 subject-specific words for science, using retrieval quizzes. Classify each outcome measure.",
            categories: ["Proximal", "Distal"],
            items: [
              {
                text: "A test of the 150 taught words",
                category: "Proximal",
              },
              {
                text: "Pupils' end-of-year science exam grade",
                category: "Distal",
              },
              {
                text: "Recall of the taught words on the programme's weekly quizzes",
                category: "Proximal",
              },
              {
                text: "A standardised reading comprehension test",
                category: "Distal",
              },
              {
                text: "Correct use of the taught words in a short written explanation of photosynthesis",
                category: "Proximal",
              },
              {
                text: "GCSE science results two years later",
                category: "Distal",
              },
            ],
            explain: "Proximal measures test the taught content directly, so they are sensitive but narrow. Distal measures reflect broader learning influenced by many other factors, so they matter more for decisions but move less. A strong evaluation often uses one of each, with a primary outcome named in advance.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Programme A reports an effect of 0.6 standard deviations on a test written by its developers. Programme B reports 0.15 standard deviations on an independent standardised reading test. Both are fictional.",
              prompt: "What is the most reasonable conclusion?",
              options: [
                "Programme A is four times as effective as B, because its effect is four times larger",
                "Programme A's result must be fraudulent, because 0.6 is far too large to be real",
                "Programme B must have been badly delivered, since its effect is so much smaller",
                "The effects are not directly comparable, because the outcome measures differ in kind",
              ],
              answer: 3,
              feedback: [
                "Dividing the effects assumes they measure the same thing on the same scale, which they do not.",
                "Larger effects on aligned tests are expected, not evidence of fraud.",
                "A modest effect on a distal standardised test can reflect good delivery. Nothing suggests poor implementation.",
                "Correct: researcher-made measures tend to produce larger effects, so the two numbers are not on the same footing.",
              ],
              explain: "Cheung and Slavin (2016) found researcher-made measures are associated with larger effects. Compare effect sizes only when the outcomes are of the same kind.",
            },
            {
              type: "single",
              prompt: "An evaluator collects five outcome measures and reports the one with the largest effect as \"the main result\". What is the problem?",
              options: [
                "Five measures are too few for a proper evaluation, which should cover every possible outcome",
                "Choosing the outcome after seeing results inflates the chance of a spurious positive finding",
                "An evaluation should have a single outcome, so the other four should not have been collected",
                "The measure with the largest effect is the one most sensitive to learning, so it should lead",
              ],
              answer: 1,
              feedback: [
                "The number of measures is not the problem. Choosing among them after the fact is.",
                "Correct: with several outcomes, one will look best by chance. Naming the primary outcome in advance guards against this.",
                "Secondary outcomes are fine, as long as the primary one was set in advance and all are reported.",
                "The largest effect is often on the most narrowly aligned or noisiest measure, not the most valid one.",
              ],
              explain: "Pre-specifying one primary outcome is a simple, powerful protection against reporting a chance result as the main finding.",
            },
          ],
          takeaways: [
            "Proximal measures are sensitive but narrow; distal measures matter more but move less.",
            "Researcher-made measures are associated with larger effects than standardised ones, so compare like with like.",
            "Name one primary outcome in advance, and think about timing, floors and ceilings.",
          ],
        },
        {
          id: "reliability-and-validity",
          title: "Reliability and validity",
          objectives: [
            "Explain reliability and validity and how they differ",
            "Diagnose sources of measurement error in tests, rubrics and observations",
            "Evaluate how an unreliable measure affects an evaluation's results",
          ],
          body: `A bathroom scale that shows a different weight each time you step on it is unreliable. A scale that shows the same weight every time, but always two kilograms light, is reliable but wrong. Educational measures fail in both ways, and an evaluation is only as good as its measures.

## Reliability: consistency

**Reliability** is how consistent a measure is. If you measured the same learners again under similar conditions, would you get similar results? Several kinds matter in evaluation:

- **Test-retest reliability:** do learners get similar scores on two occasions close together, before anything has changed?
- **Internal consistency:** do the items on a test hang together, measuring the same thing?
- **Inter-rater reliability:** do two markers or observers give the same score to the same piece of work or lesson?

Every score contains some **measurement error**: random variation from guessing, a bad day, an ambiguous question or a lenient marker. Reliability describes how much of the variation in scores reflects real differences between learners rather than this noise.

## Why reliability matters for evaluation

Unreliable measures make real effects harder to see. Random error spreads scores out. That makes the standard deviation larger, so a real difference between groups looks smaller when you standardise it, and the estimate is less precise. A study with a noisy outcome needs more participants to detect the same effect.

Short tests are a common culprit. A 10-item quiz is usually less reliable than a 40-item test, because each item's quirks matter more. Subjective marking without a clear rubric is another.

## Validity: are your interpretations justified?

**Validity** asks whether the interpretations you draw from scores are justified for your purpose. It is not a fixed property of a test. A spelling test may support valid conclusions about spelling and invalid ones about writing quality.

When you judge validity, ask questions like these:

- **Content:** does the measure cover what the intervention aims to change, in the right balance?
- **Response processes:** are learners using the skill you think, or a shortcut, such as recognising question formats?
- **Relations with other measures:** do scores agree with other evidence of the same skill?
- **Consequences:** does using the measure distort teaching, for example by narrowing it to the test?

Reliability is necessary but not sufficient for validity. A test can be perfectly consistent while measuring the wrong thing.

## Worked example

Imagine a fictional secondary school evaluating a new approach to teaching persuasive writing. The outcome is an essay marked out of 20. The evaluator, Mr Chen, runs a check before the main study.

1. **Double marking.** Two teachers independently mark the same 40 essays. They give exactly the same mark on 22 of them, or 55%. On several essays, their marks differ by four or more points.
2. **Diagnosis.** Comparing notes, they find the mark scheme says "uses persuasive devices effectively" with no description of what effective looks like. One teacher rewards quantity of devices; the other rewards impact.
3. **Fix.** They rewrite the rubric with descriptors and three annotated exemplar essays at each band, then hold a moderation meeting.
4. **Re-check.** On a fresh set of 40 essays, they now agree exactly on 32, or 80%, and never differ by more than two points.
5. **Validity check.** Mr Chen also notices the rubric gives a third of the marks to spelling and punctuation, which the intervention doesn't target. He reports a separate sub-score for argument quality as the primary outcome, because that is what the intervention aims to change.

Without these steps, marker disagreement would have added noise that could hide a real effect, and the spelling marks would have diluted it.

## Real-world applications

- **Lesson observation:** Before using observation scores as an outcome, a trust trains observers on video clips until they agree, then double-observes a sample.
- **Online assessment:** A course team checks that a 10-question quiz agrees reasonably with a longer test before using it as an outcome.
- **Workplace assessment:** Assessors of a practical skill use a checklist with observable criteria rather than a single overall impression.

## Common misconceptions

- **"A reliable test is a valid test."** Consistency doesn't mean you are measuring the right thing.
- **"Validity belongs to the test."** Validity belongs to the interpretation. The same test can support some conclusions and not others.
- **"Measurement error only matters for individuals."** It also weakens group comparisons, making real effects harder to detect.

## How strong is the evidence?

- Random measurement error reduces the precision of estimates and makes standardised effects smaller and harder to detect. This follows from measurement theory rather than from any single study.
- Clear criteria, exemplars and moderation are standard ways to improve agreement between markers. This is established assessment practice and reasoned advice; how much it helps varies with the task.
- **Contested**: How to weigh the different kinds of validity evidence, and how much the consequences of testing belong in a judgement of validity. Measurement specialists continue to debate this.`,
          keyTerms: [
            {
              term: "Reliability",
              definition: "The consistency of a measure across occasions, items or raters.",
            },
            {
              term: "Measurement error",
              definition: "Random variation in scores that does not reflect real differences in what is being measured.",
            },
            {
              term: "Inter-rater reliability",
              definition: "The extent to which different markers or observers give the same score to the same performance.",
            },
            {
              term: "Validity",
              definition: "Whether the interpretations drawn from scores are justified for a given purpose.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the check to the concept",
            prompt: "Match each fictional quality check to what it mainly provides evidence about.",
            pairs: [
              [
                "Two observers score the same 20 lesson videos and compare scores",
                "Inter-rater reliability",
              ],
              [
                "Learners take the same quiz twice, a week apart, with no teaching in between",
                "Test-retest reliability",
              ],
              [
                "A panel checks whether a test's items cover the skills the programme teaches",
                "Content validity",
              ],
              [
                "Pupils think aloud while answering, revealing they use a guessing shortcut",
                "Response-process validity",
              ],
            ],
            explain: "Agreement between raters and stability over time are kinds of reliability. Whether the items cover the intended content, and whether learners use the intended skill to answer, are kinds of validity evidence.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A fictional evaluation uses a 6-item quiz as its outcome. The intervention group scores slightly higher, but the difference is very uncertain. A colleague suggests a 30-item test covering the same content.",
              prompt: "Why might the longer test help?",
              options: [
                "Longer tests produce larger raw gains, which in turn give the intervention a larger effect size",
                "A longer test covers more material, so it is a more valid measure of what was taught",
                "The intervention group will try harder on a longer test, making its advantage clearer",
                "More items reduce the influence of each item's random error, so the scores are more reliable",
              ],
              answer: 3,
              feedback: [
                "More items raise the raw points and the SD together, so a bigger raw gain does not mean a bigger effect size. A longer test helps by reducing random error.",
                "Length improves reliability, but validity depends on whether the content suits the purpose.",
                "Nothing suggests different effort between groups.",
                "Correct: with more items, random quirks average out, reducing noise and improving precision.",
              ],
              explain: "Reliability rises with more good items. Less noise means smaller standard errors and a better chance of detecting a real effect.",
            },
            {
              type: "single",
              prompt: "A writing rubric gives highly consistent marks between teachers, but most marks reward handwriting neatness. The intervention aims to improve argument quality. What is the main problem?",
              options: [
                "The scores are valid for argument quality but not reliable between markers",
                "There is no problem, because consistent marking is all that matters",
                "The rubric is neither reliable nor valid for anything",
                "The scores are reliable but not valid for judging argument quality",
              ],
              answer: 3,
              feedback: [
                "The problem is the reverse: consistency is fine, but the interpretation doesn't fit.",
                "Reliability is necessary but not sufficient. The rubric must also measure what the intervention targets.",
                "It may be a valid measure of neatness. The issue is the mismatch with the intended outcome.",
                "Correct: markers agree, so the rubric is reliable, but it mostly measures neatness, so conclusions about argument quality aren't justified.",
              ],
              explain: "Validity is about the fit between the measure and the interpretation. A consistent measure of the wrong thing cannot answer the evaluation question.",
            },
          ],
          takeaways: [
            "Reliability is consistency; validity is whether your interpretations of the scores are justified.",
            "Measurement error spreads scores out, shrinking standardised effects and widening uncertainty.",
            "Clear rubrics, exemplars, moderation and longer tests improve reliability; alignment with the intended outcome supports validity.",
          ],
        },
        {
          id: "gain-scores-and-regression-to-the-mean",
          title: "Gain scores, pre/post designs and regression to the mean",
          objectives: [
            "Explain why a one-group pre/post gain is not an estimate of impact",
            "Explain regression to the mean and predict when it will distort results",
            "Design a comparison that separates an intervention's effect from regression to the mean",
          ],
          body: `"Our catch-up group's scores went up by eight points." It is the most common sentence in school evaluation reports, and on its own it tells you almost nothing about whether the catch-up worked.

## Gain scores and one-group pre/post designs

A **gain score** is a learner's post-test score minus their pre-test score. Averaging gains for one group gives a **one-group pre/post design**: test, intervene, test again.

The trouble is that the gain bundles together everything that happened between the two tests. Learners mature, receive ordinary teaching, get used to the test format, and have good or bad days. A gain of eight points could be all intervention, no intervention, or anything in between. Without a comparison group, you cannot separate them.

Gain scores are useful *within* a comparative design. In a trial, comparing the average gain in each group is one sensible analysis, and adjusting post-test scores for the pre-test is often better still, because it uses the pre-test information more efficiently. The problem is never the gain itself; it is treating a single group's gain as the effect.

## Regression to the mean

**Regression to the mean** is the tendency for extreme scores on one occasion to be followed by less extreme scores on the next. It happens because every score contains some random error. A pupil who scores very low on one day probably had genuinely weak skills *and* some bad luck. Next time, the bad luck is unlikely to repeat, so their score tends to rise even if nothing else changes. The same happens in reverse at the top. The [Regression toward the mean](https://en.wikipedia.org/wiki/Regression_toward_the_mean) article on Wikipedia explains the statistics.

This matters enormously in education, because so many interventions are aimed at learners *selected for low scores*. Catch-up groups, intervention lists and support programmes all pick the bottom of a distribution. That group's average will tend to rise on retest regardless of what you do. Any one-group evaluation of such a programme will make it look effective.

Regression to the mean is stronger when:

- the selection is more extreme, such as the bottom 5% rather than the bottom half;
- the measure is less reliable, so luck plays a bigger part;
- selection and outcome are only weakly correlated, for example when the outcome is a different test from the one used to select learners.

To guard against it, give a separate baseline test *after* selection and measure progress from that, or use a comparison group selected in the same way.

## Worked example

Imagine a fictional primary school, Hillside, with 150 pupils in Years 4 and 5. They take a standardised reading test in the autumn, where the national average is 100. The 60 lowest-scoring pupils average 82.

The school wants to evaluate a new small-group reading intervention, but only has staff for 30 pupils this term. The deputy head, Ms Ruiz, randomly allocates 30 of the 60 to start now and 30 to start next term (a **waitlist** comparison). Both groups average 82 in the autumn.

In the spring, both groups are retested:

| Group | Autumn mean | Spring mean | Gain |
|---|---|---|---|
| Intervention (30 pupils) | 82 | 90 | +8 |
| Waitlist, not yet started (30 pupils) | 82 | 87 | +5 |

The waitlist group rose 5 points with no intervention at all. That rise reflects regression to the mean, plus maturation and ordinary teaching. The intervention's estimated effect is the difference in gains: 8 − 5 = **3 points**.

If Ms Ruiz had tested only the intervention group, she would have reported +8 and credited the intervention with more than two and a half times its estimated effect. The waitlist design cost nothing extra in staffing, because every pupil still received the intervention eventually.

## Real-world applications

- **Behaviour support:** A pastoral team notices that pupils referred after their worst week usually improve the following week whatever happens, and starts comparing with similar pupils who are not yet referred.
- **Sports and coaching:** Players praised after an exceptional game often do worse next time, and those criticised after a terrible game often do better. Regression to the mean, not the praise or criticism, explains much of the pattern.
- **Staff development:** Teachers flagged for support after one weak observation tend to score higher on the next, so a single follow-up observation is weak evidence that the support helped.

## Common misconceptions

- **"Regression to the mean only happens with bad tests."** It happens with any measure that contains error, which is every measure. Less reliable tests make it larger.
- **"If the group improved a lot, the effect must be real."** Large gains are exactly what regression to the mean produces in groups selected for extreme scores.
- **"Using a different test for the post-test fixes it."** It doesn't. A post-test that is less correlated with the selection test produces *more* regression, not less. The remedies are a fresh baseline test given after selection, or a comparison group selected in the same way.

## How strong is the evidence?

- Regression to the mean affects any group selected for extreme scores on a measure with error. This is a statistical consequence of measurement error, not a hypothesis to be tested.
- A one-group pre/post gain does not separate an intervention's effect from maturation, ordinary teaching and regression to the mean. This is design logic.
- **Contested**: Whether to analyse trials using gain scores or post-test scores adjusted for the pre-test. Adjusting for the pre-test is generally more precise in randomised trials, but the best choice can depend on the design.`,
          keyTerms: [
            {
              term: "Gain score",
              definition: "A learner's post-test score minus their pre-test score.",
            },
            {
              term: "Regression to the mean",
              definition: "The tendency for extreme scores to be followed by less extreme ones on remeasurement, even without intervention.",
            },
            {
              term: "One-group pre/post design",
              definition: "Testing a single group before and after an intervention, with no comparison group.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Audit a pre/post claim",
            prompt: "Think of an intervention in your own setting, or a realistic one, that was judged by a one-group before-and-after comparison, for example a catch-up group, a support programme or a training course. Describe how learners were selected, what was measured and when, and what was concluded. Then explain which rival explanations, especially regression to the mean, could account for the change, and redesign the evaluation so that it separates the intervention's effect from them.",
            guidance: `A strong answer:

- Describes the selection rule precisely, such as "the 20 lowest scorers on the autumn test", and notes whether selection and outcome used the same or similar measures.
- Names regression to the mean explicitly and explains why it would raise the group's average on retest.
- Adds at least one other rival explanation, such as maturation, ordinary teaching or test familiarity.
- Proposes a comparison group selected in the same way, ideally by randomly splitting eligible learners into an immediate group and a waitlist group.
- States the effect estimate as a difference in gains, or as a difference in post-test scores adjusted for the pre-test.
- Notes any practical or ethical constraint, such as staff capacity, and shows how a waitlist design can respect it.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A fictional college selects the 40 students with the lowest scores on a September diagnostic maths test for a support class. In December, the same 40 students average 12 points higher on a parallel version of the test. The college reports that the support class raised scores by 12 points.",
              prompt: "What is the most important flaw?",
              options: [
                "The college should have selected the highest scorers instead, because their gains are easier to measure",
                "Twelve points is too large a gain to be believable after only one term of support",
                "A parallel version was used in December, so the two scores cannot be compared for the same students",
                "Students picked for very low scores tend to score higher on retest anyway: regression to the mean",
              ],
              answer: 3,
              feedback: [
                "Selecting high scorers would create the same problem in reverse.",
                "Large gains are entirely possible. The question is how much the support class caused.",
                "Parallel versions are often sensible, to avoid practice on identical items. They do not remove regression to the mean.",
                "Correct: selection on low scores makes a rise on retest likely even with no support. Without a comparison group selected the same way, the 12 points probably overstate the effect.",
              ],
              explain: "Regression to the mean inflates one-group evaluations of programmes for low scorers. Randomly splitting eligible students into immediate and waitlist groups would separate the effect from the regression.",
            },
            {
              type: "single",
              prompt: "In which situation would you expect regression to the mean to be largest?",
              options: [
                "Selecting the youngest pupils in the year group by date of birth and retesting them a term later",
                "Selecting the bottom 5% of pupils on a short, unreliable quiz and retesting them on the same quiz",
                "Selecting the bottom half of pupils on a long, highly reliable test and retesting them on it",
                "Testing a randomly chosen group of pupils twice, a term apart, on the same short quiz",
              ],
              answer: 1,
              feedback: [
                "Date of birth is unrelated to test error, so it does not create regression to the mean in scores.",
                "Correct: extreme selection plus a noisy measure means much of the low scores reflect bad luck, which will not repeat.",
                "Milder selection and a reliable test both reduce regression to the mean.",
                "A random group was not selected for extreme scores, so its average should not regress systematically.",
              ],
              explain: "Regression to the mean grows with the extremity of selection and the amount of random error in the measure.",
            },
          ],
          takeaways: [
            "A single group's gain mixes the intervention with maturation, ordinary teaching, test familiarity and chance.",
            "Groups selected for extreme scores regress towards the mean on retest, inflating one-group evaluations of catch-up programmes.",
            "A comparison group selected the same way, such as a randomised waitlist, separates the effect from regression to the mean.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A fictional phonics programme reports a large effect on a word-reading test designed by the programme's authors, using the programme's own word lists. An independent standardised reading test showed a small effect.",
            prompt: "Which interpretation is most defensible?",
            options: [
              "Pupils learned the taught words; reading gains are small, as the independent test shows",
              "The programme has a large effect on reading in general, as its authors' test shows",
              "Both results are meaningless, because two tests of the same programme should not disagree",
              "The standardised test must be faulty, because it missed the gains the programme's own test found",
            ],
            answer: 0,
            feedback: [
              "Correct: the researcher-made, proximal test shows taught content was learned; the distal standardised test is the better guide to broader reading.",
              "The large effect is on a narrowly aligned measure and does not show general improvement.",
              "They measure different things. Read together, they are informative.",
              "A small effect on a distal test is normal and does not imply a faulty test.",
            ],
            explain: "Researcher-made and proximal measures tend to show larger effects (Cheung & Slavin, 2016). Distal standardised measures say more about broad impact.",
          },
          {
            type: "multi",
            prompt: "Which changes would usually make an outcome measure more reliable? Select all that apply.",
            options: [
              "Training and moderating markers before the main marking",
              "Letting each marker interpret the criteria in their own way",
              "Adding more good-quality items that measure the same skill",
              "Using a rubric with clear descriptors and exemplars",
              "Cutting the test to a few items so pupils stay focused",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: moderation aligns markers' judgements.",
              "Individual interpretation increases disagreement and so lowers reliability.",
              "Correct: more items reduce the influence of any one item's random error.",
              "Correct: clear criteria reduce disagreement between markers.",
              "Fewer items usually lower reliability, because each item's random error carries more weight. Fatigue is better handled by splitting the sitting.",
            ],
            explain: "Reliability improves when random error shrinks: more items, clearer criteria and consistent marking all help. Cutting items or leaving criteria to each marker adds noise.",
          },
          {
            type: "single",
            prompt: "Which statement about reliability and validity is correct?",
            options: [
              "Reliability and validity are the same thing, since both describe how trustworthy a test is",
              "A measure can be highly reliable but give invalid conclusions for a particular purpose",
              "A valid measure can be completely unreliable, because validity depends only on content",
              "Validity is a fixed property of a test itself, regardless of how its scores are used",
            ],
            answer: 1,
            feedback: [
              "Reliability is consistency; validity is the justification of interpretations.",
              "Correct: consistency does not guarantee you are measuring the right thing for your purpose.",
              "If scores are mostly random error, they cannot support valid conclusions. Reliability is necessary for validity.",
              "Validity belongs to the interpretation and use, not to the test alone.",
            ],
            explain: "Reliability is necessary but not sufficient for validity.",
          },
          {
            type: "scenario",
            scenario: "In a fictional school, the 50 pupils with the lowest autumn spelling scores were randomly split into two groups of 25. One group received a spelling intervention, and its spring scores were 9 points higher. The other, a waitlist group not yet treated, rose 6 points.",
            prompt: "What is the best estimate of the intervention's effect?",
            options: ["15 points", "3 points", "6 points", "9 points"],
            answer: 1,
            feedback: [
              "Adding the gains has no meaning here.",
              "Correct: 9 − 6 = 3 points. The waitlist rise captures regression to the mean and other changes.",
              "That is the waitlist group's rise, which happened without the intervention.",
              "That is the naive one-group gain, which includes regression to the mean.",
            ],
            explain: "Subtract the comparison group's gain from the intervention group's gain. Both groups came from the same 50 low scorers split at random, so regression to the mean affects both equally.",
          },
          {
            type: "fill",
            prompt: "The tendency for groups selected for extreme scores to score less extremely when retested is called regression to the ____.",
            accept: ["mean", "average"],
            explain: "Regression to the mean arises because extreme scores contain extreme random error, which is unlikely to repeat.",
          },
          {
            type: "order",
            prompt: "Order these fictional selection rules from the one likely to produce the most regression to the mean to the one likely to produce the least.",
            items: [
              "Bottom 5% on a short, unreliable quiz, retested on the same quiz",
              "Bottom 5% on a long, reliable test, retested on the same test",
              "Bottom half on a long, reliable test",
              "A random sample of the whole year group",
            ],
            explain: "Regression to the mean grows with more extreme selection and with more measurement error. A random sample is not selected on scores at all, so it shows no systematic regression.",
          },
        ],
      },
    },
    {
      id: "effect-sizes",
      title: "Effect sizes",
      summary: "Computing standardised mean differences, interpreting them against realistic benchmarks, and understanding the uncertainty, power and sample sizes behind them.",
      lessons: [
        {
          id: "standardised-mean-differences",
          title: "Standardised mean differences: Cohen's d and Hedges' g",
          objectives: [
            "Explain why effects are standardised and what a standardised mean difference means",
            "Calculate a pooled standard deviation, Cohen's d and Hedges' g from summary statistics",
            "Explain how the choice of standard deviation changes the result",
          ],
          body: `A fictional quizzing programme raises average test scores by 2.8 marks. Is that a lot? It depends entirely on the test. On a 100-mark exam where pupils' scores vary by 20 marks, 2.8 is modest. On a 30-mark quiz where scores vary by 3 marks, it is enormous. Raw differences can't be compared across tests, so evaluators often **standardise** them.

## The idea of standardising

A **standardised mean difference** divides the difference between two group means by a standard deviation:

\`effect = (mean of intervention group − mean of comparison group) / standard deviation\`

The result is in **standard deviation units**. An effect of 0.5 means the intervention group's average was half a standard deviation above the comparison group's. The [Effect size](https://en.wikipedia.org/wiki/Effect_size) article on Wikipedia surveys the main types.

Recall that the **standard deviation (SD)** describes how spread out scores are around their mean. If scores are roughly bell-shaped, about two-thirds lie within one SD of the mean.

## Cohen's d with a pooled standard deviation

**Cohen's d** uses a **pooled standard deviation**: a weighted average of the two groups' spreads, giving more weight to the larger group. With group sizes n₁ and n₂ and standard deviations s₁ and s₂:

\`pooled SD = √( ((n₁ − 1)·s₁² + (n₂ − 1)·s₂²) / (n₁ + n₂ − 2) )\`

\`d = (mean₁ − mean₂) / pooled SD\`

Pooling uses information from both groups, so the result is more stable than using either group's SD alone.

## Hedges' g: a small-sample correction

In small samples, d tends to slightly overestimate the true effect. **Hedges' g** multiplies d by a correction factor, often called J:

\`J = 1 − 3 / (4·(n₁ + n₂) − 9)\`

\`g = d × J\`

With 20 learners in total, J is about 0.96, so g is about 4% smaller than d. With 200 in total, J is about 0.996, and the difference is negligible. Many meta-analyses report g for this reason.

## Worked example

Imagine a fictional trial of weekly retrieval quizzes in Year 9 history. The end-of-term test is out of 50.

| Group | n | Mean | SD |
|---|---|---|---|
| Quizzing | 25 | 31.2 | 6.0 |
| Usual practice | 24 | 28.4 | 6.8 |

1. **Raw difference:** 31.2 − 28.4 = 2.8 marks.
2. **Pooled SD:** ((24 × 6.0²) + (23 × 6.8²)) / (25 + 24 − 2) = (864 + 1063.52) / 47 = 41.01. Its square root is **6.40**.
3. **Cohen's d:** 2.8 / 6.40 = **0.44**.
4. **Correction factor:** J = 1 − 3 / (4 × 49 − 9) = 1 − 3/187 = 0.984.
5. **Hedges' g:** 0.44 × 0.984 = **0.43**.

So the quizzing group scored about 0.43 standard deviations higher. Module 4's next two lessons ask what that means and how certain it is. With only 49 pupils, the answer to the second question is "not very".

## Which standard deviation?

The choice of SD matters more than most readers realise. The same raw difference gives different standardised effects depending on whether you divide by:

- the pooled post-test SD, as above;
- the comparison group's SD alone, sometimes called Glass's delta;
- the SD of gain scores, which is usually much smaller than the SD of the scores themselves and so produces much larger effects;
- a national SD for the test, which may be larger than the SD in a narrow sample.

A sample of similar learners, such as one selected for low attainment, has a smaller SD than the whole population. Dividing by it inflates the effect. This is one reason effect sizes from different studies are hard to compare, a point Module 4's next lesson develops.

## Real-world applications

- **Reading research:** When a report says "an effect of 0.2", you now check which SD it used before comparing it with other studies.
- **School data:** A trust standardises the difference between two cohorts' results so that it can compare change across subjects marked on different scales.
- **Evaluation reports:** An evaluator reports raw scores, the SD used and the standardised effect, so readers can recompute it.

## Common misconceptions

- **"Effect sizes are on a universal scale."** They depend on the SD chosen and on how varied the sample is. The same programme can show different effect sizes in different populations.
- **"Hedges' g and Cohen's d are different kinds of effect."** They are the same idea; g corrects a small upward bias in d.
- **"Larger is always more impressive."** A large effect on a narrow, researcher-made test or with a small SD may mean less than a small effect on a broad, standardised outcome.

## How strong is the evidence?

- Cohen's d and Hedges' g are standard ways to express a difference in SD units, and g corrects a known small-sample bias in d. These are statistical definitions, not empirical findings.
- **Established**: Standardised effects depend on the SD used, so different choices can change the result substantially. One consequence is that effects from different samples, measures and designs are not directly comparable (Simpson, 2017).
- **Contested**: Which SD is best for comparing studies. Methodologists disagree, and the right choice depends on the comparison you want to make.`,
          keyTerms: [
            {
              term: "Standardised mean difference",
              definition: "A difference between group means divided by a standard deviation.",
            },
            {
              term: "Pooled standard deviation",
              definition: "A weighted combination of two groups' standard deviations, weighted by their sample sizes.",
            },
            {
              term: "Cohen's d",
              definition: "The difference between two means divided by their pooled standard deviation.",
            },
            {
              term: "Hedges' g",
              definition: "Cohen's d multiplied by a correction factor that removes its small-sample bias.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Compute Cohen's d and Hedges' g",
            prompt: `Write three functions using these formulas.

- \`pooledSD(s1, n1, s2, n2)\` returns \`√( ((n1 − 1)·s1² + (n2 − 1)·s2²) / (n1 + n2 − 2) )\`.
- \`cohensD(m1, s1, n1, m2, s2, n2)\` returns \`(m1 − m2) / pooledSD(s1, n1, s2, n2)\`.
- \`hedgesG(m1, s1, n1, m2, s2, n2)\` returns \`cohensD(...) × J\`, where \`J = 1 − 3 / (4·(n1 + n2) − 9)\`.

Group 1 is the intervention group and group 2 is the comparison group, so a negative result means the intervention group scored lower. Don't round inside your functions; the tests allow for small rounding differences. All the data in the tests are fictional.`,
            starter: `function pooledSD(s1, n1, s2, n2) {
  // weighted combination of the two standard deviations
  return undefined;
}

function cohensD(m1, s1, n1, m2, s2, n2) {
  return undefined;
}

function hedgesG(m1, s1, n1, m2, s2, n2) {
  return undefined;
}
`,
            solution: `function pooledSD(s1, n1, s2, n2) {
  return Math.sqrt(((n1 - 1) * s1 * s1 + (n2 - 1) * s2 * s2) / (n1 + n2 - 2));
}

function cohensD(m1, s1, n1, m2, s2, n2) {
  return (m1 - m2) / pooledSD(s1, n1, s2, n2);
}

function hedgesG(m1, s1, n1, m2, s2, n2) {
  const j = 1 - 3 / (4 * (n1 + n2) - 9);
  return cohensD(m1, s1, n1, m2, s2, n2) * j;
}
`,
            tests: [
              {
                name: "very unequal groups: pooledSD(4, 5, 12, 40) is about 11.493",
                check: "Math.abs(pooledSD(4, 5, 12, 40) - 11.4932) < 0.001",
              },
              {
                name: "cohensD for means 78 vs 72 (SDs 10 and 12, n = 30 each) is about 0.543",
                check: "Math.abs(cohensD(78, 10, 30, 72, 12, 30) - 0.5432) < 0.001",
              },
              {
                name: "hedgesG for the same data is about 0.536",
                check: "Math.abs(hedgesG(78, 10, 30, 72, 12, 30) - 0.5362) < 0.001",
              },
              {
                name: "very unequal groups: hedgesG(20, 4, 5, 15, 12, 40) is about 0.427",
                check: "Math.abs(hedgesG(20, 4, 5, 15, 12, 40) - 0.4274) < 0.001",
              },
              {
                name: "a lower intervention mean gives a negative d: cohensD(50, 10, 20, 55, 10, 20) is -0.5",
                check: "Math.abs(cohensD(50, 10, 20, 55, 10, 20) - (-0.5)) < 0.001",
              },
            ],
            hints: [
              "Use Math.sqrt for the square root, and multiply s1 * s1 to square it.",
              "cohensD can call pooledSD, and hedgesG can call cohensD.",
              "Check the correction: with n1 + n2 = 60, J = 1 − 3/231, which is about 0.987.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Two fictional studies report the same raw gain of 4 marks on the same test. Study A's sample is a whole year group, with an SD of 12. Study B's sample is pupils selected for low attainment, with an SD of 6.",
              prompt: "What happens to their standardised effect sizes?",
              options: [
                "Study A's effect is larger, because a whole year group gives a bigger and more trustworthy sample",
                "Study B's effect is twice as large, 0.67 versus 0.33, purely because its sample is less varied",
                "They are identical, because the raw gain of 4 marks on the same test is exactly the same in both",
                "Neither can be standardised, because the two samples differ too much in attainment",
              ],
              answer: 1,
              feedback: [
                "Sample size does not enter the effect size formula directly. The SD does.",
                "Correct: 4/6 ≈ 0.67 and 4/12 ≈ 0.33. A narrower sample has a smaller SD, which inflates the standardised effect.",
                "Standardisation divides by the SD, so different SDs give different effects for the same raw gain.",
                "Both can be standardised. The point is that the results are not directly comparable.",
              ],
              explain: "Standardised effects depend on how spread out the sample is. This is a central reason effect sizes from different populations are hard to compare (Simpson, 2017).",
            },
            {
              type: "single",
              prompt: "A study with 10 learners in each group reports d = 0.60. Roughly what is Hedges' g?",
              options: ["About 0.57", "About 0.30", "About 0.70", "About 0.60"],
              answer: 0,
              feedback: [
                "Correct: J = 1 − 3/(4 × 20 − 9) = 1 − 3/71 ≈ 0.958, so g ≈ 0.60 × 0.958 ≈ 0.57.",
                "The correction is small. It does not halve the effect.",
                "The correction always shrinks d; it never increases it.",
                "With only 20 learners, the correction is about 4%, so g is noticeably smaller than d.",
              ],
              explain: "Hedges' correction matters most in small samples. Here it reduces 0.60 to about 0.57.",
            },
          ],
          takeaways: [
            "A standardised mean difference expresses a raw difference in standard deviation units.",
            "Cohen's d divides by the pooled SD; Hedges' g multiplies d by a small-sample correction.",
            "The SD you divide by, and how varied the sample is, can change the effect size a great deal.",
          ],
        },
        {
          id: "interpreting-effect-sizes",
          title: "Interpreting effect sizes",
          objectives: [
            "Explain where Cohen's small, medium and large conventions come from and why they mislead in education",
            "Evaluate an effect size against Kraft's benchmarks for causal education studies, alongside cost and outcome type",
            "Explain why standardised effects from different studies cannot simply be ranked or averaged",
          ],
          body: `You have computed an effect size of 0.15. A colleague says, "That's small, Cohen says 0.2 is small." Another says, "That's a good result for a school trial." Both are using a benchmark. Only one benchmark fits the situation.

## Cohen's conventions and their limits

Cohen (1992) offered conventional values for a standardised mean difference: 0.2 as "small", 0.5 as "medium" and 0.8 as "large". He meant them as rough defaults for researchers planning studies when they had nothing better to go on, not as universal standards for judging results.

In education, these labels mislead. They were not derived from education research. Causal studies of real interventions measured on broad, standardised achievement tests rarely produce effects anywhere near 0.8. If you judge every result against Cohen's labels, almost every well-run school trial looks "small", and you will undervalue interventions that are genuinely worthwhile.

## Benchmarks for education interventions

Kraft (2020) proposed benchmarks based on what causal education studies actually find. For **causal studies with standardised achievement outcomes**, he suggested treating effects of roughly:

| Effect size | Kraft's label |
|---|---|
| Under 0.05 SD | Small |
| 0.05 to under 0.20 SD | Medium |
| 0.20 SD or more | Large |

Notice the scope. These benchmarks apply to well-designed causal studies, such as randomised trials, using standardised achievement tests. They do not apply to a quasi-experiment with a researcher-made quiz, where much larger effects are common for the reasons Cheung and Slavin (2016) identified.

Kraft also argued that size is only one consideration. You should weigh it alongside **cost** (a 0.05 effect that costs almost nothing may beat a 0.25 effect that costs a fortune), **scalability** (can it be delivered well in many schools?) and the **type of outcome** (a broad achievement test is harder to move than a narrow, proximal one).

## Why effects can't simply be ranked

Simpson (2017) argued that standardised effect sizes from different studies are not directly comparable, so ranking interventions by their average effect size can mislead policy. Two studies of equally effective interventions can report very different effect sizes if they differ in:

- **The sample:** a narrow sample has a smaller SD, inflating d.
- **The measure:** researcher-made and proximal tests produce larger effects than standardised, distal ones.
- **The comparison:** "versus doing nothing" gives a larger effect than "versus a good alternative".
- **The design:** quasi-experiments tend to report larger effects than randomised trials.

An effect size is a property of a *study*, not just of an intervention.

## A useful translation

If scores are roughly normally distributed, an effect of d means the average learner in the intervention group scored higher than a certain percentage of the comparison group. An effect of 0.2 puts the average treated learner at about the 58th percentile of the comparison group; 0.5 puts them at about the 69th. This can help non-specialists, but it carries all the same caveats about samples and measures.

## Worked example

Imagine Priya, who chairs a fictional trust's curriculum committee. She is shown three results, all fictional:

| Programme | Design | Outcome | Effect | Cost per pupil |
|---|---|---|---|---|
| A: vocabulary app | Randomised, 40 schools | Standardised reading test | 0.08 | £6 |
| B: intensive tutoring | Randomised, 30 schools | Standardised maths test | 0.24 | £600 |
| C: memory strategy course | Matched comparison, 2 schools | Course team's own quiz | 0.85 | £40 |

1. **C first.** Its 0.85 is the largest, but it comes from a weak design and a researcher-made measure. Kraft's benchmarks don't apply, and the effect is not comparable with A or B.
2. **A and B.** Both are randomised with standardised outcomes, so Kraft's benchmarks apply. A is "medium" (0.05 to under 0.20) and B is "large" (0.20 or more).
3. **Cost.** B costs 100 times as much per pupil as A. Even if both effects were exactly right, B's gain per pound is far lower.
4. **Decision framing.** Priya asks which outcome matters more to the trust, how many pupils each could reach within budget, and whether C could be tested properly before anyone relies on it.

## Real-world applications

- **Procurement:** A school business manager asks suppliers for effect sizes *and* the design, outcome measure and comparison behind them.
- **Policy briefings:** An analyst presents trial effects with Kraft's benchmarks and cost per pupil side by side.
- **Teacher research:** A teacher who finds d = 0.9 on her own end-of-unit quiz reports it as promising but not comparable with published trials.

## Common misconceptions

- **"Below 0.2 means it doesn't work."** For causal studies with standardised outcomes, effects from 0.05 to just under 0.20 are typical of worthwhile interventions.
- **"A league table of effect sizes tells you what works best."** Effects depend on samples, measures and comparisons, so ranking them can mislead.
- **"Bigger effects are always better buys."** Cost and scalability can reverse the ranking.

## How strong is the evidence?

- **Established**: Cohen's (1992) conventions were offered as rough defaults, not universal benchmarks.
- **Established**: Effects in causal education studies with standardised achievement outcomes are typically much smaller than Cohen's labels imply, which motivates Kraft's (2020) benchmarks.
- **Contested**: Exactly where to draw benchmark lines, and whether any single set suits all outcomes and ages. Kraft presents his as rough guides that should be weighed with cost and context.
- **Established**: Standardised effects from different samples, measures and designs are not directly comparable (Simpson, 2017).`,
          keyTerms: [
            {
              term: "Benchmark",
              definition: "A reference value used to judge whether an effect size is small, medium or large in a given context.",
            },
            {
              term: "Comparison condition",
              definition: "What the intervention is compared with, such as usual practice or no teaching, which affects the size of the effect.",
            },
            {
              term: "Scalability",
              definition: "Whether an intervention can be delivered at larger scale with similar quality and cost.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Apply the right benchmark",
            prompt: "Classify each fictional result using Kraft's (2020) benchmarks for causal studies with standardised achievement outcomes. If the benchmarks do not apply, choose that category.",
            categories: [
              "Small (under 0.05)",
              "Medium (0.05 to under 0.20)",
              "Large (0.20 or more)",
              "Benchmarks do not apply",
            ],
            items: [
              {
                text: "School-randomised trial, national reading test, effect 0.12",
                category: "Medium (0.05 to under 0.20)",
              },
              {
                text: "Pupil-randomised trial, standardised maths test, effect 0.31",
                category: "Large (0.20 or more)",
              },
              {
                text: "Large randomised trial, standardised science test, effect 0.02",
                category: "Small (under 0.05)",
              },
              {
                text: "Two-class comparison, teacher-written end-of-unit quiz, effect 0.70",
                category: "Benchmarks do not apply",
              },
              {
                text: "Randomised trial, standardised writing assessment, effect 0.07",
                category: "Medium (0.05 to under 0.20)",
              },
              {
                text: "Before-and-after study with no comparison group, programme's own test, effect 1.1",
                category: "Benchmarks do not apply",
              },
            ],
            explain: "Kraft's benchmarks are for causal studies with standardised achievement outcomes. Within that scope, under 0.05 is small, 0.05 to under 0.20 is medium and 0.20 or more is large. Results from weak designs or researcher-made tests fall outside that scope and cannot be judged against it.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A fictional randomised trial in 60 schools finds an effect of 0.10 on a standardised reading test. The programme costs £8 per pupil. A board member says it failed because Cohen calls anything under 0.2 trivial.",
              prompt: "What is the best response?",
              options: [
                "The board member is right: effects under 0.2 are too small to justify any spending",
                "The effect is large, because finding it across 60 schools makes it more impressive",
                "By Kraft's benchmarks for causal studies, 0.10 is a medium effect, and at £8 may be good value",
                "An effect of 0.10 is small on Cohen's scale, so it only matters if later trials find it larger",
              ],
              answer: 2,
              feedback: [
                "Cohen did not intend his labels as universal standards, and they set an unrealistic bar for school trials.",
                "The number of schools affects precision, not the size of the effect.",
                "Correct: Cohen's conventions were rough defaults, and Kraft's benchmarks are designed for exactly this kind of study. Cost strengthens the case.",
                "A single well-designed trial can be interpreted against suitable benchmarks.",
              ],
              explain: "Match the benchmark to the study type, and consider cost and scalability alongside size (Kraft, 2020).",
            },
            {
              type: "single",
              prompt: "Why might ranking interventions by their average effect size across many studies mislead?",
              options: [
                "Effect sizes depend on samples, measures, comparisons and designs, which differ between studies",
                "Each average pools different schools and classes, so sampling error alone can reorder the table",
                "Larger effects are always found in older studies, so newer interventions look weaker than they are",
                "Each meta-analysis uses its own formula, so converting them all to Hedges' g would fix the ranking",
              ],
              answer: 0,
              feedback: [
                "Correct: this is Simpson's (2017) argument. Differences in study features, not just in interventions, drive effect sizes.",
                "Averages can be useful with care. The issue is averaging unlike quantities.",
                "Nothing in the lesson supports this claim.",
                "A common formula does not make different samples, measures or comparisons alike.",
              ],
              explain: "An effect size describes a study as much as an intervention, so cross-study rankings need great caution.",
            },
          ],
          takeaways: [
            "Cohen's 0.2, 0.5 and 0.8 were rough defaults, not standards for judging education interventions.",
            "For causal studies with standardised achievement outcomes, Kraft treats under 0.05 as small, 0.05 to under 0.20 as medium and 0.20 or more as large, always weighed with cost and scalability.",
            "Effect sizes from different samples, measures and designs are not directly comparable.",
          ],
        },
        {
          id: "uncertainty-power-and-sample-size",
          title: "Uncertainty, power and sample size",
          objectives: [
            "Explain why every effect size estimate has sampling uncertainty, and interpret a confidence interval",
            "Calculate an approximate confidence interval for d and an approximate sample size per group",
            "Diagnose an underpowered evaluation and explain what its results can and cannot show",
          ],
          body: `The fictional quizzing trial in this module's first lesson found d = 0.44 with 49 pupils. If you ran the same trial again with 49 different pupils, you would not get 0.44 again. You might get 0.15, or 0.70. Any single estimate is one draw from a range of possible results, and with small samples that range is wide.

## Sampling uncertainty and confidence intervals

The **standard error** (SE) of an effect size describes how much it would vary from sample to sample. For d, with group sizes n₁ and n₂, a common approximation is:

\`SE ≈ √( (n₁ + n₂) / (n₁ × n₂) + d² / (2 × (n₁ + n₂)) )\`

A **95% confidence interval** is then roughly d ± 1.96 × SE. Informally, it gives a range of effect sizes compatible with the data. If the interval runs from −0.13 to 1.00, the data are consistent with a harmful effect, no effect or a very large one. That isn't a failure of arithmetic; it is an honest statement that the study was too small to pin the effect down.

The width of the interval depends mostly on sample size. For a fictional effect of 0.30 with equal groups:

| Learners per group | Approximate 95% CI |
|---|---|
| 30 | −0.21 to 0.81 |
| 100 | 0.02 to 0.58 |
| 300 | 0.14 to 0.46 |
| 1,000 | 0.21 to 0.39 |

To halve the width of the interval, you need roughly four times as many learners.

## Power

**Statistical power** is the probability that a study will detect an effect of a given size, if that effect is real, using a chosen threshold for statistical significance. By convention, studies aim for 80% power with a 5% two-sided significance level. The [Statistical power](https://en.wikipedia.org/wiki/Statistical_power) article on Wikipedia explains the concepts.

For two equal groups and individual randomisation, a standard approximation for the number needed **per group** is:

\`n ≈ 2 × ((z₍α/2₎ + z₍β₎) / d)²\`

Here z₍α/2₎ = 1.96 for 5% two-sided significance and z₍β₎ = 0.84 for 80% power. You round up to the next whole learner. The formula gives approximately:

| Effect to detect (d) | Learners per group |
|---|---|
| 0.50 | 63 |
| 0.20 | 392 |
| 0.10 | 1,568 |
| 0.05 | 6,272 |

For cluster designs, multiply by the **design effect**, \`1 + (m − 1) × ICC\`. Here m is the number of learners per cluster, and ICC (intraclass correlation) is the share of outcome variance that lies between clusters. With m = 25 and ICC = 0.15 (illustrative), the design effect is 4.6, so 392 per group becomes about 1,804. Take the ICC for your own study from published values for a similar outcome and setting. Hedges and Hedberg (2007), listed in this course's resources, compiled ICCs of academic achievement for planning trials that allocate whole schools.

Recall from the previous lesson that well-run school trials with standardised outcomes often find effects between 0.05 and 0.20. Detecting effects of that size reliably takes hundreds to thousands of learners per group, *before* allowing for clustering, which raises the numbers considerably. Lortie-Forgues and Inglis (2019) found that many large, rigorous educational trials produced small effects with wide confidence intervals, so they could not tell whether the interventions worked. Module 6 returns to why.

## Worked example

Imagine Tom, a head of maths at a fictional school, who plans to trial a homework-feedback routine. He has two Year 8 classes, 56 pupils in all, for a term. Because the routine is set as individual homework, he randomly allocates pupils *within* each class, so that 28 pupils receive the routine and 28 continue as usual. Giving each class a different condition would confound the method with the class.

1. **What could he detect?** With 28 per group, rearranging the formula gives d ≈ 2.8 × √(2/28) ≈ 0.75. So the study has 80% power only for an effect of about 0.75, far larger than most realistic effects.
2. **What will the interval look like?** If he finds d = 0.25, the SE is about √(56/784 + 0.0625/112) ≈ 0.27, so the 95% CI is roughly −0.28 to 0.78.
3. **What does this mean?** A "non-significant" result will be almost guaranteed even if the routine works modestly. That would be **absence of evidence**, not evidence of absence.
4. **What he does.** He reframes the study as a **pilot**: checking whether the routine can be delivered, whether the outcome measure works and what attrition looks like. He reports the effect with its interval, notes the risk of contamination within classes, and does not claim the routine works or fails. He also asks two partner schools to join a larger trial next year.

## Real-world applications

- **Planning:** A research team uses the formula, plus a correction for clustering, to decide how many schools to recruit before applying for funding.
- **Reading reports:** A governor notices that a "no effect" finding came from 40 pupils and asks for the confidence interval before concluding the programme failed.

## Common misconceptions

- **"Not statistically significant means no effect."** In a small study, it usually means the effect is uncertain. Look at the confidence interval.
- **"A significant result in a small study is especially impressive."** Small studies that reach significance tend to overestimate effects, because only large chance results cross the threshold.
- **"Power can be calculated after the study from the observed effect."** This "post hoc power" adds nothing beyond the confidence interval.

## How strong is the evidence?

- Precision increases with sample size; halving a confidence interval's width needs roughly four times as many participants. This is a mathematical property of sampling, not an empirical finding.
- **Established**: Many rigorous large-scale educational trials have produced small effects with wide confidence intervals that could not distinguish working from non-working interventions (Lortie-Forgues & Inglis, 2019).
- The approximate sample size formula in this lesson is a standard approximation for individually randomised two-group comparisons. It underestimates the samples needed when learners are clustered in classes or schools.
- **Contested**: The conventions of 5% significance and 80% power. They are widely used defaults, but some methodologists argue for focusing on estimation and intervals instead.`,
          keyTerms: [
            {
              term: "Standard error",
              definition: "An estimate of how much a statistic, such as an effect size, would vary from sample to sample.",
            },
            {
              term: "Confidence interval",
              definition: "A range, computed from the data, indicating how precisely an effect has been estimated.",
            },
            {
              term: "Statistical power",
              definition: "The probability of detecting an effect of a given size, if it is real, at a chosen significance level.",
            },
            {
              term: "Pilot study",
              definition: "A small study that tests whether an intervention and evaluation can be delivered, rather than estimating impact precisely.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "How many learners do you need?",
            prompt: `Write three functions. All numbers in the tests are fictional planning values.

1. \`nPerGroup(d)\` returns the approximate number of learners needed **per group** to detect an effect of size \`d\` with 80% power at 5% two-sided significance:

   \`n = 2 × ((Z_ALPHA + Z_BETA) / d)²\`

   Use the constants \`Z_ALPHA = 1.96\` and \`Z_BETA = 0.84\` from the starter. If \`d\` is negative, use its absolute value. **Round up** to the next whole number with \`Math.ceil\`, because you cannot recruit part of a learner.

2. \`withAttrition(n, rate)\` returns how many learners to recruit per group if a proportion \`rate\` (for example 0.15 for 15%) is expected to leave before the post-test: \`n / (1 − rate)\`, rounded up with \`Math.ceil\`.

3. \`withClustering(n, m, icc)\` returns how many learners are needed per group if whole classes or schools are allocated, with \`m\` learners in each: \`n × (1 + (m − 1) × icc)\`, rounded up with \`Math.ceil\`.`,
            starter: `const Z_ALPHA = 1.96; // 5% two-sided significance
const Z_BETA = 0.84;  // 80% power

function nPerGroup(d) {
  return undefined;
}

function withAttrition(n, rate) {
  return undefined;
}

function withClustering(n, m, icc) {
  return undefined;
}
`,
            solution: `const Z_ALPHA = 1.96; // 5% two-sided significance
const Z_BETA = 0.84;  // 80% power

function nPerGroup(d) {
  const effect = Math.abs(d);
  return Math.ceil(2 * Math.pow((Z_ALPHA + Z_BETA) / effect, 2));
}

function withAttrition(n, rate) {
  return Math.ceil(n / (1 - rate));
}

function withClustering(n, m, icc) {
  return Math.ceil(n * (1 + (m - 1) * icc));
}
`,
            tests: [
              {
                name: "d = 0.5 needs 63 per group",
                check: "nPerGroup(0.5) === 63",
              },
              {
                name: "d = 0.3 needs 175 per group",
                check: "nPerGroup(0.3) === 175",
              },
              {
                name: "d = 0.8 needs 25 per group (24.5 rounded up)",
                check: "nPerGroup(0.8) === 25",
              },
              {
                name: "a negative d uses its absolute value: nPerGroup(-0.25) is 251",
                check: "nPerGroup(-0.25) === 251",
              },
              {
                name: "63 per group with 15% expected attrition means recruiting 75",
                check: "withAttrition(63, 0.15) === 75",
              },
              {
                name: "392 per group in classes of 25 with ICC 0.15 becomes 1,804",
                check: "withClustering(392, 25, 0.15) === 1804",
              },
              {
                name: "63 per group in classes of 20 with ICC 0.10 becomes 183",
                check: "withClustering(63, 20, 0.10) === 183",
              },
            ],
            hints: [
              "Math.pow(x, 2) or x * x squares a number.",
              "For d = 0.5: (1.96 + 0.84) / 0.5 = 5.6, 5.6² = 31.36, × 2 = 62.72, rounded up to 63.",
              "For attrition: 63 / 0.85 ≈ 74.1, rounded up to 75.",
              "For clustering, work out the design effect first. With m = 20 and ICC = 0.10 it is 1 + 19 × 0.10 = 2.9.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A fictional trial with 20 pupils per group finds d = 0.30, with a 95% confidence interval from about −0.32 to 0.92. The report concludes: \"The intervention had no effect.\"",
              prompt: "What is wrong with the conclusion?",
              options: [
                "The interval fits no effect and a large benefit, so the study is inconclusive, not negative",
                "The interval reaches below zero, so the programme is as likely to harm learners as to help them",
                "The effect of 0.30 proves the intervention worked, because it is above zero",
                "Nothing is wrong: a non-significant result proves the intervention did not work",
              ],
              answer: 0,
              feedback: [
                "Correct: the study was too small to distinguish no effect from a sizeable one. That is absence of evidence, not evidence of absence.",
                "Harm remains possible, but most of the interval is positive, so the two are not equally supported.",
                "The point estimate alone ignores the very wide uncertainty.",
                "Non-significance in an underpowered study does not show that there is no effect.",
              ],
              explain: "Always read the interval. A wide interval that spans zero means the study cannot tell whether the intervention helps.",
            },
            {
              type: "single",
              prompt: "Using n ≈ 2 × ((1.96 + 0.84) / d)², roughly how many learners per group would you need to detect d = 0.20 with 80% power?",
              options: ["About 390", "About 40", "About 63", "About 6,300"],
              answer: 0,
              feedback: [
                "Correct: 2.8 / 0.2 = 14, 14² = 196, × 2 = 392.",
                "That would only detect a very large effect.",
                "That is the number for d = 0.50.",
                "That is roughly the number for d = 0.05.",
              ],
              explain: "Halving the effect to detect quadruples the sample. Detecting realistic effects in education takes large samples.",
            },
          ],
          takeaways: [
            "Every effect size has sampling uncertainty; read the confidence interval, not just the point estimate.",
            "Sample size per group for 80% power is roughly 2 × ((1.96 + 0.84)/d)², so small effects need very large samples. For cluster designs, multiply by the design effect.",
            "An underpowered study's null result is absence of evidence, not evidence of absence.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A fictional study reports an intervention mean of 54, a comparison mean of 50 and a pooled SD of 8. What is Cohen's d?",
            options: ["0.50", "4.00", "2.00", "0.08"],
            answer: 0,
            feedback: [
              "Correct: (54 − 50) / 8 = 0.50.",
              "That is the raw difference in marks, not standardised.",
              "That divides the difference by 2 instead of by the SD.",
              "That divides the SD by the means, which has no meaning here.",
            ],
            explain: "d is the difference in means divided by the pooled standard deviation: 4 / 8 = 0.50.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the Hedges' correction factor J, where n is the total number of learners in both groups.",
            code: "const J = 1 - 3 / (____ * n - 9);",
            accept: ["4"],
            explain: "J = 1 − 3 / (4n − 9), with n = n₁ + n₂. It shrinks d slightly, most noticeably in small samples.",
          },
          {
            type: "scenario",
            scenario: "A fictional school-randomised trial with a national maths test as its outcome finds an effect of 0.14 for a programme costing £15 per pupil.",
            prompt: "How would Kraft (2020) suggest you describe this result?",
            options: [
              "Uninterpretable until it has been compared with the effects found in other countries",
              "A medium effect for this kind of study, and potentially good value given the low cost",
              "A large effect, because any positive result in a randomised trial of this size counts as large",
              "A trivial effect, because it falls below Cohen's threshold of 0.2 for a small effect size",
            ],
            answer: 1,
            feedback: [
              "The result can be interpreted against benchmarks for this kind of study.",
              "Correct: 0.05 to under 0.20 is medium on Kraft's benchmarks, and cost should be weighed alongside size.",
              "Kraft's large category starts at 0.20.",
              "Cohen's labels were rough defaults and set an unrealistic bar for school trials.",
            ],
            explain: "Kraft's benchmarks suit causal studies with standardised achievement outcomes, and he stresses cost and scalability as well as size.",
          },
          {
            type: "multi",
            prompt: "Which features would make two studies' effect sizes hard to compare directly? Select all that apply.",
            options: [
              "One sampled only low attainers, the other a whole year group",
              "One used a researcher-made test and the other a standardised test",
              "Both studies reported Hedges' g, to two decimals, with intervals",
              "One compared with no teaching, the other with a strong alternative",
              "Both studies had about 120 learners in each of their two groups",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: a narrower sample has a smaller SD, inflating the standardised effect.",
              "Correct: measure type strongly affects effect size (Cheung & Slavin, 2016).",
              "Reporting the same statistic in the same way helps comparability; it doesn't harm it.",
              "Correct: the comparison condition changes what the difference means.",
              "Similar sample sizes give similar precision, which makes comparison easier.",
            ],
            explain: "Simpson (2017) argues that differences in samples, measures and comparisons make standardised effects from different studies hard to compare.",
          },
          {
            type: "scenario",
            scenario: "A fictional pilot with 15 pupils per group finds d = 0.40, with a 95% confidence interval of roughly −0.32 to 1.12.",
            prompt: "Which conclusion fits the evidence?",
            options: [
              "The intervention does not work, because the interval includes zero",
              "The intervention is harmful, because the interval extends well into the negative values",
              "The intervention works, because d = 0.40 is positive and moderately large",
              "The result is inconclusive: the data fit no effect, a small harm or a large benefit",
            ],
            answer: 3,
            feedback: [
              "Including zero means the study cannot rule out no effect, not that there is none.",
              "The interval also includes large positive values. It does not show harm.",
              "A positive point estimate with this much uncertainty is weak evidence.",
              "Correct: a pilot this small cannot pin the effect down, so the honest conclusion is uncertainty.",
            ],
            explain: "Read the whole interval. A wide interval spanning zero signals an underpowered study, not a verdict.",
          },
          {
            type: "fill",
            prompt: "Using n ≈ 2 × ((1.96 + 0.84) / d)², rounded up, the number of learners needed per group to detect d = 0.5 is ____.",
            accept: ["63"],
            explain: "2.8 / 0.5 = 5.6; 5.6² = 31.36; × 2 = 62.72, which rounds up to 63.",
          },
        ],
      },
    },
    {
      id: "reading-research-critically",
      title: "Reading research critically",
      summary: "Spotting threats to validity in individual studies, understanding how meta-analyses can mislead, and using evidence summaries for what they are good at.",
      lessons: [
        {
          id: "threats-to-validity",
          title: "Threats to validity",
          objectives: [
            "Distinguish internal from external validity",
            "Diagnose selection, attrition, contamination and expectancy effects in a study description",
            "Evaluate how seriously each threat undermines a study's conclusion",
          ],
          body: `Reading a study critically is not about finding *a* flaw. Every study has flaws. It is about asking which flaws could plausibly explain the result, and how much they would change it.

## Two kinds of validity

**Internal validity** is the extent to which a study's design rules out explanations other than the intervention for the observed difference. It answers: "Did the intervention cause this result, *here*?" The [Internal validity](https://en.wikipedia.org/wiki/Internal_validity) article on Wikipedia lists the classic threats.

**External validity** is the extent to which the result is likely to hold elsewhere: with other learners, teachers, settings or ways of delivering the intervention. It answers: "Would this happen *for us*?"

The two can pull against each other. A tightly controlled lab study with volunteer students may have high internal validity but say little about a busy secondary classroom. A study in ordinary schools may be more relevant but harder to control.

## Four threats to look for

**Selection.** Were the groups comparable at the start? Look for how learners were allocated. Volunteers, chosen schools and intact classes taught by different teachers all invite selection bias. Check whether baseline scores are reported and similar.

**Attrition.** Who was lost between allocation and the post-test? Overall attrition reduces precision. **Differential attrition**, where groups lose different numbers or different kinds of learners, can bias the result. If the weakest pupils drop out of the intervention group because sessions were demanding, the remaining group looks stronger than it really is.

**Contamination.** Did the comparison group receive some of the intervention? Teachers share resources; pupils talk. Contamination usually biases results towards zero, so a contaminated study can underestimate a real effect.

**Novelty and expectancy effects.** Learners and teachers may respond to something new, or to being studied, rather than to the intervention's active ingredient. A **novelty effect** is a boost from newness that fades as the intervention becomes routine. The **Hawthorne effect** is the idea that people change their behaviour because they know they are being observed. The original Hawthorne studies have been reanalysed and their interpretation disputed, and the effect's size and generality are uncertain. The [Hawthorne effect](https://en.wikipedia.org/wiki/Hawthorne_effect) article on Wikipedia describes the debate. The safer, practical point is that a short study with enthusiastic participants and no "business as usual" comparison can't separate the intervention from the excitement around it.

## Worked example

Imagine you are reading a fictional report on a tablet-based maths app in eight primary classes. Four classes used the app for six weeks; four did not. The report finds an effect of 0.45 on a test written by the app's developers. Here is how to appraise it.

1. **Allocation.** Head teachers chose which classes used the app. *Selection threat:* they may have picked classes with confident teachers.
2. **Baseline.** Pre-test means are reported and similar. *Partly reassuring,* though teacher quality is not measured.
3. **Attrition.** 6 of 100 pupils were lost from the app group and 2 of 100 from the comparison. The report doesn't say who left. *Moderate concern.*
4. **Contamination.** Comparison classes were in the same schools. Two teachers report borrowing app worksheets. *Small bias, probably towards zero.*
5. **Novelty.** Six weeks of shiny new tablets, with a researcher visiting weekly. *Real concern:* no follow-up shows whether the effect persists.
6. **Measure.** Developer-written test. *Inflation risk* (Cheung & Slavin, 2016).
7. **Overall.** The biggest threats are selection, novelty and the measure. Each would push the estimate upwards. You would treat 0.45 as likely an overestimate of the effect, and look for an independent test with longer follow-up.

## Real-world applications

- **Procurement:** A school leader asks a supplier how classes were allocated in its evaluation, and how many pupils were missing at the post-test in each group.
- **Peer review in a trust:** A research lead uses a short checklist covering selection, attrition, contamination and novelty for every internal evaluation report.
- **Your own evaluations:** A teacher planning a trial runs it for a full term and includes a delayed post-test, to reduce novelty concerns.

## Common misconceptions

- **"One flaw invalidates a study."** Most studies have flaws. Ask which direction each flaw pushes the estimate and how big it might be.
- **"Contamination makes interventions look better."** It usually makes them look worse, by shrinking the difference between groups.
- **"The Hawthorne effect proves that any attention improves performance."** The original studies are disputed and the effect's size is uncertain. Treat expectancy as a possible threat to check, not a law.

## How strong is the evidence?

- Selection, differential attrition and contamination can bias estimates of an intervention's effect, and the direction of bias can often be reasoned about from the design. This is design logic rather than a single finding.
- **Established**: Studies with quasi-experimental designs, small samples and researcher-made measures tend to report larger effects, as do published articles (Cheung & Slavin, 2016).
- **Contested**: The Hawthorne effect. Reanalyses of the original studies dispute the classic interpretation, and evidence on how large and general such effects are is mixed.
- How large and common novelty effects are in educational interventions is not well established. The concern is reasonable, but its size in any particular study is usually unknown, which is why longer follow-up matters.`,
          keyTerms: [
            {
              term: "Internal validity",
              definition: "The extent to which a design rules out explanations other than the intervention for the result.",
            },
            {
              term: "External validity",
              definition: "The extent to which a result is likely to hold for other learners, settings or ways of delivery.",
            },
            {
              term: "Differential attrition",
              definition: "Loss of participants that differs between groups in number or characteristics, which can bias results.",
            },
            {
              term: "Novelty effect",
              definition: "A temporary boost in performance caused by the newness of an intervention rather than its active ingredients.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Spot the threat",
            prompt: "Each sentence comes from a fictional study report. Classify the main threat to validity it reveals.",
            categories: ["Selection", "Attrition", "Contamination", "Novelty or expectancy"],
            items: [
              {
                text: "Schools that applied to join the programme were compared with schools that did not apply",
                category: "Selection",
              },
              {
                text: "Twenty per cent of intervention pupils missed the post-test, compared with five per cent of comparison pupils",
                category: "Attrition",
              },
              {
                text: "Comparison teachers attended the same staff meetings where the new strategy was demonstrated",
                category: "Contamination",
              },
              {
                text: "The study lasted two weeks, and pupils were told they had been chosen for a special new programme",
                category: "Novelty or expectancy",
              },
              {
                text: "Teachers chose which of their pupils would receive the extra sessions",
                category: "Selection",
              },
              {
                text: "Pupils who found the sessions difficult were allowed to stop attending and were excluded from the analysis",
                category: "Attrition",
              },
              {
                text: "Pupils in both groups shared the same online class group, where intervention pupils posted the new worksheets",
                category: "Contamination",
              },
              {
                text: "Results came from the first fortnight of a new app, with no follow-up once the novelty wore off",
                category: "Novelty or expectancy",
              },
            ],
            explain: "Selection concerns who ended up in each group. Attrition concerns who was lost and whether losses differed. Contamination concerns comparison learners receiving the intervention. Novelty and expectancy concern responses to newness or attention rather than to the intervention itself.",
          },
          check: [
            {
              type: "scenario",
              scenario: "In a fictional tutoring trial, 30% of tutored pupils and 10% of control pupils are missing at the post-test. The report notes that missing tutored pupils had lower pre-test scores on average.",
              prompt: "How is this likely to affect the estimated effect?",
              options: [
                "It has no effect on the estimate, because the trial was randomised at the start",
                "It probably inflates the effect, because weaker tutored pupils are missing from the comparison",
                "It probably shrinks the effect, because far fewer tutored than control pupils were tested",
                "It makes the effect exactly zero, because the missing pupils cancel out the gains",
              ],
              answer: 1,
              feedback: [
                "Randomisation protects the comparison at allocation, not after differential losses.",
                "Correct: removing weaker pupils from one group only makes that group's remaining average look better than it should.",
                "Fewer pupils reduces precision, but the bias comes from who was lost, and that points upwards.",
                "There is no reason for attrition to force the effect to zero.",
              ],
              explain: "Differential attrition can reintroduce selection bias after randomisation. Here it most likely inflates the effect.",
            },
            {
              type: "single",
              prompt: "Which design feature best addresses the concern that an effect is due to novelty?",
              options: [
                "Reporting the effect to more decimal places so that small changes over time show up",
                "Using a much larger sample over the same two weeks, so that chance differences between groups shrink",
                "Asking participants afterwards whether they found the intervention new and exciting",
                "Running the intervention over a longer period and testing again some weeks after it ends",
              ],
              answer: 3,
              feedback: [
                "Precision of reporting does not address the threat.",
                "A larger sample improves precision but does not separate novelty from the intervention.",
                "Self-reports of novelty would not show whether the effect depends on it.",
                "Correct: novelty fades with time, so a longer intervention and delayed follow-up show whether the effect persists.",
              ],
              explain: "Duration and delayed testing are the main defences against novelty effects.",
            },
          ],
          takeaways: [
            "Internal validity asks whether the intervention caused the result here; external validity asks whether it would happen elsewhere.",
            "Check selection, attrition, contamination and novelty, and reason about which way each would push the estimate.",
            "The Hawthorne effect is contested; treat expectancy as a threat to check, especially in short studies with no follow-up.",
          ],
        },
        {
          id: "meta-analysis-pitfalls",
          title: "Meta-analysis pitfalls",
          objectives: [
            "Explain what a meta-analysis does and why its pooled estimate can mislead",
            "Diagnose publication bias, mixing of unlike studies and combining of unlike effect sizes",
            "Evaluate a meta-analytic claim by examining the studies behind its average",
          ],
          body: `A single study is one sample from one setting. A **meta-analysis** statistically combines the results of many studies of a similar question, usually by averaging their effect sizes with more weight on larger, more precise studies. Done well, it is one of the most valuable tools in research. Done carelessly, it produces a confident-looking number that means very little. The [Meta-analysis](https://en.wikipedia.org/wiki/Meta-analysis) article on Wikipedia describes the method.

## Pitfall 1: apples and oranges

A meta-analysis is only as coherent as the studies it combines. "Feedback" might include written comments on essays, instant correctness signals in software, praise, grades and peer review. Averaging them gives a number for a category so broad that no school could implement it. This is the **apples and oranges** problem.

Good meta-analyses address it by defining the intervention tightly, or by examining **moderators**: features of studies, such as age group or type of feedback, that change the size of the effect. When studies vary widely in their effects, called **heterogeneity**, the average may describe almost none of them.

## Pitfall 2: publication bias

Studies with positive, statistically significant results are more likely to be written up, submitted and published than studies finding nothing. This is **publication bias**, sometimes called the "file drawer" problem. A meta-analysis of published studies then over-represents the lucky positive results and overestimates the true effect. The [Publication bias](https://en.wikipedia.org/wiki/Publication_bias) article on Wikipedia explains it.

A warning sign is a pattern where small studies report much larger effects than large ones. Small studies are noisy, so their results scatter widely. If only the high scatter gets published, small studies look systematically more impressive.

A related question is whether published findings replicate. The Open Science Collaboration (2015) attempted to replicate published psychology studies and found weaker effects on average, with fewer than half reaching statistical significance. The [Replication crisis](https://en.wikipedia.org/wiki/Replication_crisis) article on Wikipedia gives the background. One remedy is **preregistration**: publicly recording a study's plan and primary outcome before collecting data.

## Pitfall 3: combining unlike effect sizes

Even when interventions are similar, effect sizes may not be. As the previous module showed, effects depend on the SD used, the breadth of the sample, the type of measure and the comparison condition. Simpson (2017) argued that averaging standardised effects across studies that differ in these ways produces numbers that are not meaningful comparisons, and that ranking interventions by them can misdirect policy. Cheung and Slavin (2016) showed that study features such as small samples and researcher-made measures are associated with larger effects, so a meta-analysis dominated by such studies will report a large average.

## Pitfall 4: quality in, quality out

Averaging many weak studies doesn't produce a strong estimate. If most included studies lack a credible comparison group, the pooled result inherits their bias.

## Worked example

Imagine a fictional meta-analysis of a "peer explanation" strategy with six studies:

| Study | Total n | Design | Outcome | Effect (g) |
|---|---|---|---|---|
| 1 | 40 | Quasi-experimental | Researcher-made | 0.85 |
| 2 | 60 | Quasi-experimental | Researcher-made | 0.70 |
| 3 | 80 | Randomised | Researcher-made | 0.45 |
| 4 | 120 | Randomised | Standardised | 0.20 |
| 5 | 600 | Randomised | Standardised | 0.08 |
| 6 | 1,200 | Randomised | Standardised | 0.05 |

1. **Simple average:** (0.85 + 0.70 + 0.45 + 0.20 + 0.08 + 0.05) / 6 ≈ **0.39**. A press release might call this a "medium-to-large" effect.
2. **Weighting by size:** weighting each study by its number of learners gives about **0.12**, because the two largest studies dominate. Real meta-analyses weight by precision, which has a similar effect.
3. **Pattern check:** effects shrink steadily as studies get larger and more rigorous. This is consistent with publication bias, small-study bias and measure inflation all at once.
4. **Restricting to stronger studies:** the three randomised studies with standardised outcomes average 0.11 unweighted, or about 0.07 weighted by size.
5. **Judgement:** the best evidence suggests a modest effect, perhaps around 0.05 to 0.10 on standardised outcomes, not the 0.39 headline.

## Real-world applications

- **Reading headlines:** When a strategy is described as having "an effect of 0.6 across hundreds of studies", you ask what kinds of studies and outcomes were averaged.
- **School research leads:** A research lead checks whether a meta-analysis reports effects separately for randomised studies and standardised outcomes.
- **Your own reviews:** When collecting studies for a staff briefing, a teacher includes unpublished evaluation reports to reduce the file-drawer problem.

## Common misconceptions

- **"More studies means more certainty."** If the studies share the same biases, adding more of them makes the bias more precise, not smaller.
- **"A meta-analysis is the top of the evidence hierarchy, so its number is reliable."** Its reliability depends on what went in and how unlike studies were handled.
- **"Heterogeneity is just noise."** Large differences between studies are often the most informative part, showing for whom and under what conditions an intervention works.

## How strong is the evidence?

- **Established**: Replications of published psychology studies found weaker effects on average than the original studies (Open Science Collaboration, 2015).
- Publication bias and selective reporting push published effects upwards: if null results stay unpublished, the visible studies over-represent lucky large effects. This is reasoning about how the literature is filtered; the [Publication bias](https://en.wikipedia.org/wiki/Publication_bias) article on Wikipedia gives an orientation.
- **Established**: Study features such as small samples, researcher-made measures and quasi-experimental designs are associated with larger reported effects in education (Cheung & Slavin, 2016).
- **Contested**: Whether standardised effects from different studies can be meaningfully averaged and ranked. Simpson (2017) argues strongly that they often cannot; others defend careful meta-analysis with moderator analysis.`,
          keyTerms: [
            {
              term: "Meta-analysis",
              definition: "A statistical method for combining effect sizes from multiple studies of a similar question.",
            },
            {
              term: "Publication bias",
              definition: "The over-representation of positive or significant results in the published literature.",
            },
            {
              term: "Heterogeneity",
              definition: "Variation in effect sizes between studies beyond what chance alone would produce.",
            },
            {
              term: "Moderator",
              definition: "A study feature, such as age group or outcome type, that is associated with the size of the effect.",
            },
          ],
          exercise: {
            type: "match",
            title: "Name the pitfall",
            prompt: "Match each fictional description to the meta-analysis pitfall it illustrates.",
            pairs: [
              [
                "A review of \"technology in education\" averages studies of calculators, tablets, online tutors and interactive whiteboards",
                "Apples and oranges",
              ],
              [
                "Small studies in a review report effects around 0.8; the largest studies report effects near 0.05",
                "Possible publication bias",
              ],
              [
                "Effects measured against gain-score SDs are averaged with effects measured against national test SDs",
                "Combining unlike effect sizes",
              ],
              [
                "Nineteen of twenty included studies compare volunteers with non-volunteers",
                "Quality in, quality out",
              ],
            ],
            explain: "Averaging very different interventions is the apples-and-oranges problem. Large effects concentrated in small studies suggest publication bias. Mixing effect sizes with different standardisers combines unlike quantities. Averaging many studies with the same weak design carries their bias into the pooled result.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A fictional meta-analysis of a reading strategy reports an average effect of 0.55 from 40 studies. Most studies have fewer than 60 pupils and use researcher-made tests. The few large randomised studies with standardised tests show effects near 0.10.",
              prompt: "What is the best reading of the 0.55?",
              options: [
                "It is reliable, because averaging 40 studies cancels out the weaknesses of any single small study",
                "The large studies must have been poorly implemented, which explains why their effects are so much smaller",
                "The true effect is exactly halfway between 0.10 and 0.55, balancing both kinds of study",
                "Small studies and researcher-made tests probably inflate it; the large studies are a better guide",
              ],
              answer: 3,
              feedback: [
                "The number of studies does not cancel shared biases.",
                "Nothing suggests poor implementation. Smaller effects in larger, more rigorous studies are a common pattern.",
                "There is no basis for splitting the difference.",
                "Correct: study features associated with larger effects dominate this review, so the average overstates likely impact on broad outcomes.",
              ],
              explain: "Look behind the average at which studies drive it. Cheung and Slavin (2016) found small samples and researcher-made measures are associated with larger effects.",
            },
            {
              type: "single",
              prompt: "Why does publication bias tend to inflate the average effect in a meta-analysis?",
              options: [
                "Journals routinely ask authors to inflate their effect sizes before they will accept a paper",
                "Meta-analyses weight each study equally, so small studies with large effects are counted twice",
                "Published studies always use larger samples than unpublished ones, which produces larger effects",
                "Positive, significant results are more likely to be published, which means lucky large effects are over-represented",
              ],
              answer: 3,
              feedback: [
                "There is no such practice. The bias comes from which studies are published, not from altering numbers.",
                "Meta-analyses usually give larger studies more weight. The concern here is which studies are available to include.",
                "Small published studies are common, and they are where the bias shows most.",
                "Correct: if null and negative results stay in the file drawer, the visible evidence is skewed upwards.",
              ],
              explain: "Publication bias is a selection effect on the evidence base itself.",
            },
          ],
          takeaways: [
            "A meta-analysis is only as good as the studies it combines and how it handles their differences.",
            "Watch for apples and oranges, publication bias, unlike effect sizes and weak included studies.",
            "When small studies show much larger effects than large ones, trust the large, rigorous studies more.",
          ],
        },
        {
          id: "evidence-summaries-uses-and-limits",
          title: "Evidence summaries: uses and limits",
          objectives: [
            "Explain what evidence summaries such as the EEF Toolkit and What Works Clearinghouse provide",
            "Evaluate the limits of approach-level averages for decisions in a specific setting",
            "Plan how to move from an evidence summary to a local decision and evaluation",
          ],
          body: `Few teachers or leaders have time to read dozens of trials before every decision. **Evidence summaries** exist to help: they gather research on many approaches and present it in a form busy people can use. Used well, they raise the quality of decisions. Used as league tables, they can mislead.

## Two well-known summaries

The **EEF Teaching and Learning Toolkit**, from the Education Endowment Foundation in England, summarises evidence across many teaching approaches, such as feedback, metacognition, homework and one-to-one tuition. For each approach it gives an estimate of **cost**, a rating of the **strength of the evidence** and an estimate of **impact**. It is a practical starting point for leaders choosing where to focus.

The **What Works Clearinghouse** (WWC), from the U.S. Institute of Education Sciences, publishes **intervention reports** on specific programmes and **practice guides** that turn research into recommendations. It applies explicit **evidence standards** to judge whether individual studies are designed well enough to support causal conclusions, so that weak studies don't count as strong evidence.

These two do different jobs. The Toolkit works at the level of broad approaches. Intervention reports work at the level of named programmes. Practice guides sit between, distilling recommendations from a body of studies.

## What summaries are good for

- **Shortlisting.** They help you see which approaches have a track record and which rest on thin evidence.
- **Calibrating expectations.** They remind you that most approaches produce modest effects and that cost varies enormously.
- **Asking better questions.** Their ratings prompt you to ask about evidence strength, not just headline impact.
- **Avoiding fads.** An approach with weak or no evidence is flagged as such, however popular it is.

## Where they fall short

**Averages hide context.** An approach-level estimate averages across many programmes, ages, subjects and settings. As Simpson (2017) argued, combining standardised effects from different samples, measures and designs can produce figures that are not directly comparable. A high average for "feedback" doesn't tell you which kind of feedback, delivered how, works for your Year 10 science classes.

**Approaches are not programmes.** You can't implement "metacognition" in general. You implement a particular programme or practice, and its quality and fit matter as much as the category.

**Implementation is missing.** A summary can't tell you whether your staff have the time, training and resources to deliver an approach with the fidelity of the studies behind it.

**Your outcome may differ.** Summaries often focus on attainment. If your goal is attendance, wellbeing or vocational skill, the relevant evidence may be thin.

## Worked example

Imagine Mr Adeyemi, head of a fictional primary school, with a small budget to improve reading for pupils who are behind. He uses evidence summaries in four steps.

1. **Shortlist with the Toolkit.** He reads the Toolkit's pages on approaches that might fit, such as small-group tuition and reading comprehension strategies, noting cost, evidence strength and estimated impact for each. He treats the impact estimates as rough signals, not precise forecasts.
2. **Move to specific programmes.** For the approach he favours, he looks for programme-level evidence, including What Works Clearinghouse intervention reports where available, checking whether the studies met evidence standards and what outcomes and age groups they covered.
3. **Check fit and feasibility.** He asks what the programme needs: staff time, training, materials, timetable slots. He compares that with his school's capacity and the needs of his pupils.
4. **Plan a local evaluation.** Because summaries can't tell him the effect in *his* school, he plans to deliver the programme to half of the eligible pupils this term and the rest next term, comparing reading progress between the two groups.

The summaries made his shortlist better. They didn't make the decision for him.

## Real-world applications

- **Strategic planning:** A trust leadership team uses the Toolkit to choose two priority areas, then commissions a review of specific programmes within each.
- **Professional development:** A practice guide becomes the basis for a term of teacher discussion, with staff adapting its recommendations to their subject.
- **Business cases:** An L&D team uses evidence summaries to justify piloting an approach, and builds an evaluation into the pilot from the start.

## Common misconceptions

- **"The approach with the highest impact estimate is the best choice."** Cost, evidence strength, fit and implementation all matter, and averages are not comparable across very different studies.
- **"If it's in the Toolkit, it will work here."** Summaries describe average effects elsewhere. Local effects can be larger, smaller or zero.
- **"Evidence summaries replace professional judgement."** They inform judgement. Deciding what fits your learners and how to implement it is still your job.

## How strong is the evidence?

- **Established**: Evidence summaries such as the EEF Toolkit and What Works Clearinghouse make research more accessible and apply explicit criteria to the evidence they summarise.
- **Established**: Approach-level averages combine studies that differ in samples, measures and designs, so they hide important variation and are not precise forecasts for a particular setting (Simpson, 2017).
- **Contested**: How much weight practitioners should place on summary impact estimates when choosing between approaches. Supporters see them as a reasonable starting point; critics argue the numbers carry more precision than they deserve.`,
          keyTerms: [
            {
              term: "Evidence summary",
              definition: "A resource that collects and rates research on many approaches or programmes for practitioners.",
            },
            {
              term: "Evidence standards",
              definition: "Explicit criteria for judging whether a study's design can support a causal conclusion.",
            },
            {
              term: "Practice guide",
              definition: "A document that turns a body of research into recommendations for practitioners.",
            },
          ],
          exercise: {
            type: "order",
            title: "From summary to decision",
            prompt: "Put these steps for using evidence summaries responsibly in a sensible order.",
            items: [
              "Define the problem and the outcome you want to improve for specific learners",
              "Use an approach-level summary to shortlist approaches with reasonable evidence and cost",
              "Look for evidence on specific programmes within the shortlisted approach, checking design quality and outcomes",
              "Check fit and feasibility: staff time, training, resources and learners' needs",
              "Implement with a planned local evaluation, including a comparison group where possible",
            ],
            explain: "Start with the problem, not the league table. Summaries help shortlist approaches; programme-level evidence and feasibility checks narrow the choice; and a local evaluation tests whether the chosen programme works in your setting.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A fictional head reads that an approach has a high average impact estimate in an evidence summary and plans to buy the first commercial programme she finds that claims to use that approach.",
              prompt: "What is the main weakness in this plan?",
              options: [
                "A commercial programme usually beats the average for its approach, because it is better resourced",
                "Evidence summaries are never useful for decisions, because their averages come from other people's schools",
                "An approach-level average does not show that a given programme works, or will work in her school",
                "She should choose the approach with the lowest cost regardless of evidence",
              ],
              answer: 2,
              feedback: [
                "Some commercial programmes have good evidence. Each needs checking.",
                "Summaries are useful for shortlisting. The issue is treating them as programme recommendations.",
                "Correct: averages across many programmes and settings hide variation. She needs programme-level evidence and a check on fit.",
                "Cost matters, but alongside evidence and fit, not instead of them.",
              ],
              explain: "Move from approach to programme to local context. The summary is a starting point.",
            },
            {
              type: "single",
              prompt: "What does the What Works Clearinghouse add when it applies evidence standards to studies?",
              options: [
                "It converts every study's effect into months of progress so that schools can compare them",
                "It ranks programmes by their largest reported effect, so the strongest results come first",
                "It checks whether each study's design can support a causal conclusion before counting it",
                "It replaces the need for local evaluation, because its reviews already cover every setting",
              ],
              answer: 2,
              feedback: [
                "That is not what evidence standards do.",
                "The largest reported effect often comes from a small or weak study, so it is a poor basis for ranking.",
                "Correct: evidence standards filter out studies whose designs cannot support causal claims.",
                "Local evaluation still tells you what happens in your context.",
              ],
              explain: "Evidence standards are about study quality. They make the evidence base stronger but cannot tell you the effect in your own school.",
            },
          ],
          takeaways: [
            "The EEF Toolkit summarises approaches by cost, evidence strength and impact; the What Works Clearinghouse reviews programmes against evidence standards.",
            "Approach-level averages hide variation in samples, measures and settings, so they are rough signals rather than forecasts.",
            "Use summaries to shortlist, then check programme evidence, feasibility and fit, and evaluate locally.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A fictional study compares six classes whose teachers volunteered for a new questioning technique with six classes whose teachers did not. The study lasts three weeks, and the outcome is a quiz written by the technique's designers.",
            prompt: "Which combination of threats is most serious here?",
            options: [
              "Contamination only, because volunteer teachers might share the technique with colleagues",
              "None, because the study compares six classes with six and does not mention pre-test scores",
              "Attrition only, because three weeks is too long for whole classes to stay intact and sit the quiz",
              "Selection, novelty and a researcher-made measure, all of which would tend to inflate the effect",
            ],
            answer: 3,
            feedback: [
              "Contamination is possible but is not the main concern given the volunteer design and the short duration.",
              "Missing information is itself a concern, and the described design has clear threats.",
              "Three weeks is short, not long, and nothing is said about attrition.",
              "Correct: volunteer teachers, a short study and a designer-written quiz each push the estimate upwards.",
            ],
            explain: "Reason about direction: volunteer selection, novelty and aligned measures all tend to inflate effects.",
          },
          {
            type: "single",
            prompt: "Contamination of the control group usually has what effect on an estimated intervention effect?",
            options: [
              "It has no effect in randomised trials, because allocation was fair at the start",
              "It roughly doubles the estimate, because both groups now receive the intervention",
              "It always reverses the sign of the effect, so a benefit looks like harm",
              "It biases the estimate towards zero, making the intervention look weaker",
            ],
            answer: 3,
            feedback: [
              "Randomisation does not prevent contamination after allocation.",
              "There is no reason for contamination to inflate the effect.",
              "It shrinks the difference rather than reversing it.",
              "Correct: if control learners receive part of the intervention, the groups become more similar and the difference shrinks.",
            ],
            explain: "Contamination reduces the contrast between conditions, so it typically leads to underestimation.",
          },
          {
            type: "multi",
            prompt: "Which are warning signs that a meta-analytic average may overstate an intervention's likely impact? Select all that apply.",
            options: [
              "Most included studies use researcher-made outcome measures",
              "Small studies report much larger effects than large studies",
              "Effects are reported separately for the randomised studies",
              "Studies of very different interventions are averaged together",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: researcher-made measures are associated with larger effects (Cheung & Slavin, 2016).",
              "Correct: this pattern is consistent with publication bias and small-study bias.",
              "Reporting effects separately for stronger studies is good practice that helps you judge likely impact.",
              "Correct: an apples-and-oranges average may describe no real intervention.",
            ],
            explain: "Look behind the average at study size, measures and how similar the interventions were.",
          },
          {
            type: "fill",
            prompt: "The tendency for studies with positive, significant results to be published more often than null results is called ____ bias.",
            accept: ["publication"],
            explain: "Publication bias skews the visible evidence towards larger effects, inflating meta-analytic averages.",
          },
          {
            type: "scenario",
            scenario: "A fictional trust board is shown an evidence summary listing ten approaches with impact estimates. A governor proposes adopting the three with the highest estimates across all schools next term.",
            prompt: "What is the best advice?",
            options: [
              "Adopt only the approach with the single highest estimate, to focus the schools' effort",
              "Use it to shortlist, then check programme evidence, cost and fit and evaluate locally",
              "Adopt the approach with the best average per pound, using the summary's cost ratings",
              "Ignore the summary and pick approaches teachers enjoy",
            ],
            answer: 1,
            feedback: [
              "Ranking by average impact can mislead because the averages are not directly comparable (Simpson, 2017).",
              "Correct: approach-level averages are a starting point; decisions need programme evidence, cost and local fit.",
              "Cost helps with shortlisting, but an average cannot tell you how a particular programme will do in your schools.",
              "Teacher enjoyment matters for take-up, but discarding evidence loses valuable information.",
            ],
            explain: "Evidence summaries inform decisions; they do not make them.",
          },
          {
            type: "short",
            prompt: "The Hawthorne effect is labelled Contested in this course. Explain why, and say what practical step an evaluator can take regardless of the debate.",
            modelAnswer: "The classic interpretation, that people improve simply because they are observed, comes from the original Hawthorne studies, which have since been reanalysed and disputed, and evidence on how large and general such effects are is mixed. Regardless, an evaluator can reduce the risk that expectancy or novelty explains a result by using a business-as-usual comparison group that is studied in the same way, running the intervention long enough for novelty to fade, and including a delayed follow-up test.",
            keyPoints: [
              "The original studies have been reanalysed and their interpretation disputed",
              "The size and generality of the effect are uncertain",
              "Use a comparison group that receives similar attention or measurement",
              "Use longer duration and delayed follow-up to address novelty",
            ],
          },
        ],
      },
    },
    {
      id: "implementation",
      title: "Implementation, cost and scale",
      summary: "Measuring whether an intervention was delivered as intended, counting its full costs, and understanding why effects often shrink and vary as programmes scale, with tutoring as a case.",
      lessons: [
        {
          id: "fidelity-and-adaptation",
          title: "Fidelity and adaptation",
          objectives: [
            "Explain the main dimensions of implementation fidelity",
            "Distinguish adaptations that preserve an intervention's core components from drift that removes them",
            "Plan simple fidelity measures for an evaluation",
          ],
          body: `A programme can fail for two very different reasons: the idea doesn't work, or the idea was never really delivered. Without implementation data you can't tell which. **Fidelity** is the extent to which an intervention is delivered as its designers intended, and measuring it is what lets you interpret an impact result.

## Dimensions of fidelity

Fidelity is not one thing. Evaluators commonly look at several dimensions:

- **Adherence:** were the intended activities carried out? For example, did tutors use the structured reading sequence, or improvise?
- **Dose:** how much did learners receive? Sessions attended, minutes per session, weeks of delivery.
- **Quality of delivery:** how skilfully was it done? A session can follow the script and still be delivered poorly.
- **Participant responsiveness:** how engaged were learners? Attending is not the same as taking part.

Dose is usually the easiest to measure and the most revealing. A programme designed for 30 sessions that delivers 12 has not been tested at its intended strength.

## Core components and adaptation

Strict fidelity to every detail is neither possible nor always desirable. Teachers adapt to their learners, timetables and resources. The key distinction is between:

- **Core components:** the active ingredients the theory of change says produce the effect. For retrieval quizzes, these might be recall without notes, coverage of older material and feedback on errors.
- **Flexible features:** surface details that can vary without breaking the mechanism, such as the quiz format, the day of the week or the subject examples.

**Adaptation** changes flexible features to fit the context and can improve take-up. **Drift** removes or weakens core components, often gradually and with good intentions. Letting pupils check their notes during a "retrieval quiz" turns it into a copying exercise; the activity looks the same from outside, but the mechanism has gone.

A good logic model, from Module 1, is what tells you which components are core.

## Worked example

Imagine a fictional reading programme in which teaching assistants deliver three 30-minute small-group sessions a week for 10 weeks, 30 sessions in total. Each session follows a sequence: review of previous words, new phonics content, guided reading and a short comprehension check. The evaluator, Grace, plans fidelity measures:

| Dimension | Measure |
|---|---|
| Dose | Session log: date, duration, pupils present |
| Adherence | Checklist of the four session parts, completed by the TA |
| Quality | One observed session per TA per half-term, using a short rubric |
| Responsiveness | Observer's rating of pupils' engagement in the observed session |

At the end of the programme, the logs show a median of 21 sessions per pupil, or 70% of the planned dose. Average session length was 22 minutes, not 30. The checklists show the comprehension check was skipped in about half of sessions, usually because time ran out.

Grace reports the impact estimate alongside these findings. If the effect is small, the fidelity data suggest one reason: pupils received roughly half the intended teaching time, about 21 × 22 = 462 minutes against a planned 30 × 30 = 900, and one core component was often missing. That points to a fix, protecting the timetable slot, rather than abandoning the programme.

She also notes that TAs had sensibly adapted the reading books to pupils' interests, a flexible feature, which may have helped engagement.

## Real-world applications

- **Coaching programmes:** A trust records how many coaching cycles each teacher completed, so it can see whether outcomes differ between full and partial participation, while remembering that this comparison is not randomised.
- **Online learning:** A platform logs time on task and completion of practice items, giving dose data automatically.
- **Workplace training:** A course team observes a sample of sessions run by different trainers to check that the core practice activity is not being cut for time.

## Common misconceptions

- **"Fidelity means following the script word for word."** It means preserving the core components. Adapting flexible features can help.
- **"High attendance shows high fidelity."** Attendance is dose. Adherence and quality can still be low.
- **"We can estimate the true effect by comparing high-fidelity and low-fidelity sites."** Sites that deliver well probably differ in other ways, such as leadership or staffing, so that comparison is not causal. It is useful for generating hypotheses.

## How strong is the evidence?

- Without implementation data, a null result cannot distinguish an ineffective idea from an idea that was poorly delivered. This follows from the logic of evaluation.
- **Contested**: How much adaptation helps or harms. Some argue strict fidelity is essential; others that local adaptation improves fit and ownership. The answer probably depends on whether core components are preserved.
- Comparisons between high- and low-fidelity groups within a study are correlational, because fidelity is not randomly assigned. This is a point of design logic.`,
          keyTerms: [
            {
              term: "Fidelity",
              definition: "The extent to which an intervention is delivered as intended.",
            },
            {
              term: "Dose",
              definition: "The amount of an intervention learners actually receive, such as sessions or minutes.",
            },
            {
              term: "Core component",
              definition: "An active ingredient that the theory of change says produces the effect.",
            },
            {
              term: "Drift",
              definition: "Gradual change in delivery that weakens or removes core components.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Adaptation or drift?",
            prompt: "A fictional retrieval-quiz programme has three core components: recall without notes, questions on material from weeks earlier, and feedback on errors. Classify each change teachers made.",
            categories: ["Adaptation (core kept)", "Drift (core weakened)"],
            items: [
              {
                text: "Using mini-whiteboards instead of paper for the quiz",
                category: "Adaptation (core kept)",
              },
              {
                text: "Letting pupils look at their exercise books while answering",
                category: "Drift (core weakened)",
              },
              {
                text: "Moving the quiz from Monday to Wednesday to fit the timetable",
                category: "Adaptation (core kept)",
              },
              {
                text: "Only asking about content taught earlier the same lesson",
                category: "Drift (core weakened)",
              },
              {
                text: "Rewriting questions to use local place names",
                category: "Adaptation (core kept)",
              },
              {
                text: "Collecting answers but never going over mistakes",
                category: "Drift (core weakened)",
              },
            ],
            explain: "Changes to format, timing and examples keep the mechanism intact. Allowing notes removes retrieval, testing only same-lesson content removes the delay that makes retrieval effortful, and skipping error correction removes feedback. Those are drift, even though the activity looks similar.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A fictional tutoring programme planned 24 sessions per pupil. Logs show a median of 9. The impact evaluation finds no significant difference between tutored and untutored pupils.",
              prompt: "What is the most defensible conclusion?",
              options: [
                "Tutoring is ineffective, because pupils who received it did no better than those who did not",
                "The session logs must be wrong, because randomisation ensures that the programme is delivered as planned",
                "The programme should be scaled up, because sessions did take place and pupils attended",
                "The programme was delivered at well under its intended dose, so the trial says little about the model",
              ],
              answer: 3,
              feedback: [
                "That generalises from a poorly delivered version to tutoring in general.",
                "Randomisation does not guarantee delivery. Logs are exactly how you find this out.",
                "Delivery of some sessions is an output, not evidence of benefit.",
                "Correct: pupils received well under half the planned sessions, so the idea was not tested at full strength.",
              ],
              explain: "Dose data change the interpretation of a null result. The next step is to fix delivery, then evaluate again.",
            },
            {
              type: "single",
              prompt: "Why can't you estimate the programme's true effect by comparing outcomes in schools that delivered it with high fidelity against schools with low fidelity?",
              options: [
                "High-fidelity schools probably differ in other ways, such as leadership, that also affect outcomes",
                "High-fidelity schools always have worse outcomes, because rigid delivery leaves teachers no room to adapt",
                "Fidelity cannot be measured reliably enough to sort schools fairly into high- and low-fidelity groups",
                "The comparison would need exactly equal numbers of high- and low-fidelity schools to be a fair test",
              ],
              answer: 0,
              feedback: [
                "Correct: fidelity is not randomly assigned, so the comparison is confounded.",
                "There is no reason to expect this.",
                "Fidelity can be measured well enough to group schools, as the lesson shows, and even a perfect measure would not remove the confounding.",
                "Equal numbers would not remove confounding.",
              ],
              explain: "Within-study fidelity comparisons are correlational. They can suggest hypotheses but cannot establish the effect of full delivery.",
            },
          ],
          takeaways: [
            "Fidelity covers adherence, dose, quality and responsiveness; dose is often the most revealing.",
            "Adaptation of flexible features can help; drift that removes core components breaks the mechanism.",
            "Fidelity data let you interpret null results, but comparisons by fidelity level are not causal.",
          ],
        },
        {
          id: "cost-and-cost-effectiveness",
          title: "Cost and cost-effectiveness",
          objectives: [
            "Explain the ingredients approach to costing an intervention, including staff time",
            "Calculate cost per pupil and a simple cost-effectiveness ratio",
            "Evaluate interventions on value for money rather than effect size alone",
          ],
          body: `Two interventions both "work". One raises attainment by a little and costs almost nothing. The other raises it by more and costs a great deal. Which should a school with a fixed budget choose? Effect size alone can't answer that. You need cost.

## Counting costs properly: the ingredients approach

The most common mistake in costing is counting only the money that changes hands, such as the licence fee, and ignoring everything else. The **ingredients approach** lists every resource the intervention uses and puts a value on each, whether or not it appears on an invoice:

- **Staff time:** teachers, teaching assistants, leaders and administrators. Usually the largest cost in education, and the one most often left out.
- **Training:** trainer fees, plus the time of staff being trained and any cover.
- **Materials and technology:** books, licences, devices, printing.
- **Facilities:** rooms and timetable slots that could have been used for something else.
- **Learners' time:** if pupils are withdrawn from lessons, they miss what those lessons would have taught.

That last point is the idea of **opportunity cost**: the value of the best alternative use of a resource. A teaching assistant's hour spent on tutoring is an hour not spent supporting a class. It still counts as a cost even though no extra money is spent, because something else is given up.

Divide the total by the number of learners served to get **cost per pupil**.

## Cost-effectiveness

A **cost-effectiveness ratio** relates cost to effect. One simple form is the cost per pupil of achieving a tenth of a standard deviation (0.1 SD) gain:

\`cost per 0.1 SD = cost per pupil / (effect size × 10)\`

Another is its inverse: the effect gained per £1,000 spent per pupil. Either way, the comparison is only fair when the effects are measured in comparable ways, on similar outcomes, in similar designs. Kraft (2020) argued that cost and scalability should be weighed alongside effect size when interpreting education interventions.

## Worked example

Imagine a fictional trust comparing three options for pupils who are behind in maths. All figures, including the effect sizes, are fictional and assume comparable randomised designs with standardised outcomes.

**Option A: weekly retrieval quizzes, whole class.** Training costs £1,200 to reach 300 pupils, which is £4 per pupil, plus £2 per pupil for printing. Total: **£6 per pupil**. Effect: 0.06.

**Option B: small-group tuition by teaching assistants.** Groups of four meet three times a week for 30 minutes over 12 weeks, which is 18 hours per group or 4.5 hours of TA time per pupil. At £18 an hour, that is £81. Training costs £600 for TAs serving 64 pupils, about £9.38 per pupil, and materials cost £12. Total: about **£102 per pupil**. Effect: 0.20.

**Option C: one-to-one tutoring by teachers.** Two 30-minute sessions a week for 12 weeks is 12 hours per pupil. At £40 an hour, that is £480, plus £20 of materials. Total: **£500 per pupil**. Effect: 0.30.

| Option | Cost per pupil | Effect | Cost per 0.1 SD |
|---|---|---|---|
| A | £6 | 0.06 | £10 |
| B | £102 | 0.20 | £51 |
| C | £500 | 0.30 | £167 |

Option C has the largest effect but costs about 17 times as much as A per 0.1 SD. The decision still needs judgement. Option A is whole-class and may not reach the pupils furthest behind. A gain of 0.06 for everyone is a different outcome from 0.30 for the 20 pupils a £10,000 budget could tutor one-to-one. The analysis doesn't make the choice; it makes the trade-off visible.

## Real-world applications

- **Budget setting:** A school business manager adds staff time to every intervention costing, revealing that a "free" programme costs more than a paid one.
- **Grant reporting:** A charity reports cost per pupil alongside impact so that funders can compare it with alternatives.
- **Workplace learning:** An L&D team counts employees' time away from work as the main cost of a training day, and compares it with a shorter online module.

## Common misconceptions

- **"If we don't pay extra for it, it's free."** Staff and learner time have opportunity costs. Ignoring them makes labour-intensive interventions look cheap.
- **"The biggest effect is the best investment."** With a fixed budget, a cheaper intervention with a smaller effect can produce more total benefit.
- **"Cost-effectiveness ratios can compare anything."** They inherit all the comparability problems of effect sizes. Compare like with like.

## How strong is the evidence?

- Staff time is a major cost of most educational interventions and is easily left out of costings. Counting every ingredient is standard practice in economic evaluation, stated here as method rather than as a research finding.
- **Established**: Cost, scalability and outcome type should be considered alongside effect size when interpreting education interventions (Kraft, 2020).
- **Contested**: How to value some ingredients, such as pupils' time withdrawn from lessons or volunteers' time. Different reasonable choices can change the ranking of options.`,
          keyTerms: [
            {
              term: "Ingredients approach",
              definition: "Costing an intervention by listing and valuing every resource it uses, including staff time.",
            },
            {
              term: "Opportunity cost",
              definition: "The value of the best alternative use of a resource, such as staff time.",
            },
            {
              term: "Cost-effectiveness ratio",
              definition: "A measure relating cost to effect, such as cost per pupil for a 0.1 SD gain.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Cost per 0.1 SD",
            language: "javascript",
            prompt: "This code computes a cost-effectiveness ratio for a fictional peer-tutoring scheme. What does it print?",
            code: `const cost = 90;      // pounds per pupil
const effect = 0.15;  // effect size in SD units

const costPerTenth = cost / (effect * 10);
console.log(costPerTenth);`,
            accept: ["60"],
            explain: "An effect of 0.15 is 1.5 tenths of a standard deviation. Dividing £90 by 1.5 gives £60 per pupil for each 0.1 SD of gain. This lets you compare the scheme with options that have different costs and effects, as long as the effects were measured in comparable ways.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A fictional school calls its mentoring scheme \"free\" because volunteers from the staff run it. Each of 12 staff spends one hour a week for 30 weeks mentoring 2 pupils each.",
              prompt: "What is wrong with calling it free?",
              options: [
                "The scheme should be costed only by the number of pupils, which is 24 in this case",
                "Only extra spending counts, so the cost is whatever the school paid for training and materials",
                "Nothing: no money changes hands, so the cost of the scheme really is zero",
                "The 360 staff hours have an opportunity cost: they could have gone on planning or marking",
              ],
              answer: 3,
              feedback: [
                "Cost per pupil comes after you count all ingredients, not instead of it.",
                "A cash budget misses staff time, which the school could have used for something else.",
                "Unpaid time is still a cost because something else is given up.",
                "Correct: 12 × 30 = 360 hours of staff time is a real resource, even if it isn't invoiced.",
              ],
              explain: "The ingredients approach values staff time whether or not it involves extra payment. Here that is 360 hours for 24 pupils, or 15 hours per pupil.",
            },
            {
              type: "single",
              prompt: "Programme X costs £20 per pupil with an effect of 0.10. Programme Y costs £200 per pupil with an effect of 0.25. Both are fictional and measured comparably. Which statement is correct?",
              options: [
                "They are equally cost-effective, as Y's extra cost buys a proportionally larger effect",
                "Y is more cost-effective because its effect is two and a half times larger",
                "Cost-effectiveness cannot be calculated from single studies without a meta-analysis",
                "X costs £20 and Y £80 per 0.1 SD, which means X is more cost-effective despite Y's larger effect",
              ],
              answer: 3,
              feedback: [
                "The ratios differ by a factor of four.",
                "A larger effect at ten times the cost can still be worse value.",
                "A ratio can be calculated from cost and effect for each programme.",
                "Correct: £20 / 1 = £20 and £200 / 2.5 = £80.",
              ],
              explain: "Divide cost per pupil by the number of tenths of an SD gained. Value for money and effect size can rank options differently.",
            },
          ],
          takeaways: [
            "Count every ingredient, especially staff and learner time, not just the invoice.",
            "Cost per 0.1 SD, or effect per £1,000, makes trade-offs between options visible.",
            "With fixed budgets, cheaper interventions with smaller effects can deliver more total benefit; compare like with like.",
          ],
        },
        {
          id: "scaling-and-heterogeneity",
          title: "Scaling, heterogeneity and the tutoring case",
          objectives: [
            "Explain why effects found in small pilots often shrink when interventions scale",
            "Explain why large, rigorous trials often report small effects with wide confidence intervals",
            "Evaluate the evidence on tutoring and what it implies for scaling it well",
          ],
          body: `A promising pilot in four schools shows a large effect. The programme is rolled out to 40 schools and evaluated in a large randomised trial. The effect shrinks to a fraction of its former size, and the confidence interval includes zero. This pattern is so common in education that you should expect it rather than be surprised by it.

## Why effects shrink at scale

Several forces push in the same direction:

- **Design and measures change.** Pilots often use small samples, quasi-experimental comparisons and researcher-made measures, all associated with larger effects (Cheung & Slavin, 2016). Scale-up trials usually use randomisation and standardised tests.
- **Delivery gets harder.** A pilot is often run by enthusiasts with close support from the designers. At scale, delivery depends on staff with less training, time and commitment, so fidelity falls.
- **The comparison gets stronger.** "Business as usual" in many schools may already include good practice similar to the intervention, shrinking the contrast.
- **Selection of pilots.** Programmes that look best in pilots are the ones chosen for scale-up. Some of that early success was luck, which will not repeat, a version of regression to the mean.

## Why big trials are often uninformative

Lortie-Forgues and Inglis (2019) examined large, rigorous educational randomised trials and found that many produced small effects with wide confidence intervals, so the trials could not tell whether the interventions worked. Even large trials can be imprecise when they randomise whole schools, because clustering reduces the effective sample size, as Module 2 explained. Module 4 showed that detecting effects of 0.05 to 0.20 needs very large samples.

A trial whose interval runs from slightly negative to moderately positive hasn't shown the intervention doesn't work. It has shown that any effect is probably modest, and that this trial alone can't pin it down.

## Heterogeneity: the average hides variation

Even a precise average effect can hide wide **heterogeneity**: the intervention may help a lot in some schools, little in others and not at all in a few. An average of 0.10 might mean every school gained a little, or a third gained a lot and the rest gained nothing, which imply very different decisions about where to scale.

Exploring heterogeneity is useful but risky. Searching across many subgroups will turn up some differences by chance, so pre-specify a few subgroup questions that your theory of change gives you reason to expect.

## The tutoring case

Tutoring is one of the best-studied interventions in education. Cohen, Kulik and Kulik (1982) found in a meta-analysis that tutoring programmes had positive effects on tutees' achievement, and that tutors benefited too. Nickow, Oreopoulos and Quan (2020) reviewed tutoring for children from pre-school to the end of secondary school and found that tutoring programmes consistently produced positive, often large, effects, especially programmes delivered by teachers or paraprofessionals during the school day.

That last point matters for scaling. The evidence suggests *how* tutoring is delivered shapes its effect: who tutors, when sessions happen and how they are structured. Scaling tutoring therefore means scaling those conditions: recruiting and training enough tutors, protecting time in the school day and maintaining structure, not just buying sessions.

## Worked example

Imagine a fictional tutoring programme. A pilot in four schools, run by the designers' own trained tutors and evaluated with a matched comparison group and the programme's own reading test, reports an effect of 0.35. A trust funds a scale-up to 40 schools, randomised by school, with a standardised reading test. The result is 0.08, with a 95% confidence interval from −0.02 to 0.18.

1. **Was the pilot wrong?** Not necessarily. Its design and measure would be expected to produce a larger estimate.
2. **Did the scale-up fail?** The interval includes zero but sits mostly in the range Kraft (2020) would call medium for this kind of study. The honest summary is "probably a modest positive effect, not precisely estimated".
3. **What do the implementation data show?** Sessions in schools with timetabled slots ran far more often than in schools that fitted them in after lessons.
4. **What next?** The trust decides to continue in schools that can protect timetabled slots, to monitor dose closely, and to plan a follow-up analysis of whether schools with higher dose saw larger gains, remembering that this comparison is not randomised.

## Real-world applications

- **Funding decisions:** A funder expects scale-up effects to be smaller than pilot effects and sets success criteria accordingly.
- **Reading trial reports:** A research lead checks the confidence interval and the implementation findings before calling a large trial a "failure".

## Common misconceptions

- **"If it worked in the pilot, it will work at scale."** Pilot conditions are rarely reproduced at scale, and pilot designs tend to inflate effects.
- **"A large trial with a null result proves the intervention doesn't work."** Many large trials are still too imprecise to distinguish a small effect from none.
- **"Tutoring works, so any tutoring will do."** The evidence highlights delivery conditions, such as who tutors and when.

## How strong is the evidence?

- **Established**: Tutoring programmes have consistently produced positive effects on learners' achievement (Cohen, Kulik & Kulik, 1982; Nickow, Oreopoulos & Quan, 2020), with especially strong results for teacher or paraprofessional tutoring in school time.
- **Established**: Many large, rigorous educational trials report small effects with wide confidence intervals (Lortie-Forgues & Inglis, 2019).
- **Contested**: Which explanation for shrinking effects at scale matters most in a given case. Design, measures, fidelity and stronger comparisons all contribute, and their relative weight varies.`,
          keyTerms: [
            {
              term: "Scale-up",
              definition: "Extending an intervention from a small pilot to many more learners, schools or settings.",
            },
            {
              term: "Heterogeneity of effects",
              definition: "Variation in an intervention's effect across learners, deliverers or settings.",
            },
            {
              term: "Business as usual",
              definition: "The teaching or support the comparison group receives, which may already include good practice.",
            },
          ],
          exercise: {
            type: "match",
            title: "Why did the effect shrink?",
            prompt: "Match each fictional observation from a scale-up trial to the explanation it best illustrates.",
            pairs: [
              [
                "The pilot used the designers' own quiz; the scale-up used a national reading test",
                "Change in outcome measure",
              ],
              [
                "Pilot tutors were trained by the designers; scale-up tutors had a two-hour online module",
                "Lower fidelity of delivery",
              ],
              [
                "Many comparison schools already ran small-group catch-up sessions",
                "Stronger comparison condition",
              ],
              [
                "The programme was chosen for scale-up because its pilot had the best result of ten",
                "Selection of a lucky pilot",
              ],
            ],
            explain: "Effects shrink for several reasons at once: broader, standardised measures; weaker delivery; comparison groups that already receive something similar; and the selection of pilots whose early success was partly chance.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A fictional school-randomised trial of a writing programme in 50 schools reports an effect of 0.06, with a 95% confidence interval from −0.06 to 0.18. A newspaper headline reads: \"Writing programme doesn't work\".",
              prompt: "What is the most accurate summary?",
              options: [
                "The programme has a large effect, because the upper limit of 0.18 is its most likely true value",
                "The trial was badly designed, because a well-run trial of 50 schools would have found a clear effect",
                "The headline is right: a 50-school trial that misses significance shows the programme does not work",
                "The trial could not tell no effect from a modest benefit, so it is inconclusive, not negative",
              ],
              answer: 3,
              feedback: [
                "The upper limit is one end of the plausible range, not the estimate.",
                "Small effects are common in rigorous trials. The design isn't necessarily at fault.",
                "An inconclusive interval is not evidence of no effect.",
                "Correct: this is the pattern Lortie-Forgues and Inglis (2019) describe. The interval spans zero and modest benefits.",
              ],
              explain: "Read the interval. Wide intervals that span zero signal imprecision, not proof of failure.",
            },
            {
              type: "single",
              prompt: "According to Nickow, Oreopoulos and Quan (2020), which feature was associated with especially strong tutoring effects?",
              options: [
                "Tutoring delivered entirely by adaptive software, with no human tutor involved",
                "Tutoring offered as optional after-school homework clubs that pupils chose to attend",
                "Tutoring delivered by trained parent volunteers at home at weekends",
                "Tutoring delivered by teachers or paraprofessionals during the school day",
              ],
              answer: 3,
              feedback: [
                "The review did not highlight software-only delivery; it highlighted particular tutors and timing.",
                "Optional after-school clubs were not the model associated with the strongest effects.",
                "That was not the delivery model the review highlighted.",
                "Correct: their review highlighted programmes delivered by teachers or paraprofessionals in school time.",
              ],
              explain: "How tutoring is delivered matters, which is why scaling it means scaling the delivery conditions.",
            },
          ],
          takeaways: [
            "Effects often shrink at scale because of stronger designs, broader measures, weaker delivery, better comparisons and lucky pilots.",
            "Many large trials give small effects with wide intervals; read them as imprecise, not as proof of failure.",
            "Tutoring has strong, consistent evidence, especially when teachers or paraprofessionals tutor in school time, so scaling must preserve those conditions.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "multi",
            prompt: "Which of these are dimensions of implementation fidelity? Select all that apply.",
            options: [
              "Quality of delivery: how skilfully sessions were run",
              "Adherence: whether the intended activities were carried out",
              "Dose: how many sessions learners actually received",
              "Effect size: how much learners' outcomes improved",
              "Responsiveness: how far learners engaged with sessions",
            ],
            answers: [0, 1, 2, 4],
            feedback: [
              "Correct: a session can follow the plan and still be delivered poorly.",
              "Correct: adherence checks whether core activities happened.",
              "Correct: dose is often the most revealing fidelity measure.",
              "Effect size is an outcome, not a dimension of fidelity.",
              "Correct: a session can be delivered as planned and still fail to engage the learners.",
            ],
            explain: "Fidelity describes delivery: adherence, dose, quality and participant responsiveness. Outcomes are measured separately.",
          },
          {
            type: "scenario",
            scenario: "In a fictional spaced-retrieval programme, teachers start giving the weekly quiz immediately after teaching the content, rather than on material from previous weeks, because it fits their lesson plans better.",
            prompt: "How should an evaluator classify this change?",
            options: [
              "Irrelevant to the evaluation, because the outcome measure has not changed",
              "Drift, because it removes the delay that is a core component of the programme's mechanism",
              "Improved fidelity, because the quizzes are now more closely linked to what was just taught",
              "Harmless adaptation, because the quiz still happens every week as the programme requires",
            ],
            answer: 1,
            feedback: [
              "Drift changes what was actually tested, so the evaluation must record it.",
              "Correct: retrieving older material is a core component; testing only just-taught content weakens the mechanism.",
              "Fidelity is about preserving the intended mechanism, not linking quizzes to the latest lesson.",
              "The activity looks similar, but the active ingredient has been removed.",
            ],
            explain: "Distinguish flexible features from core components. Removing spacing removes part of what the theory of change says produces the effect.",
          },
          {
            type: "single",
            prompt: "A fictional programme costs £150 per pupil and has an effect of 0.25. What is its cost per 0.1 SD?",
            options: ["£37.50", "£60", "£600", "£150"],
            answer: 1,
            feedback: [
              "That divides by 4 rather than 2.5.",
              "Correct: 0.25 is 2.5 tenths of an SD, and £150 / 2.5 = £60.",
              "That multiplies instead of dividing.",
              "That is the cost per pupil, not per 0.1 SD.",
            ],
            explain: "Cost per 0.1 SD = cost per pupil / (effect × 10) = 150 / 2.5 = £60.",
          },
          {
            type: "fill",
            prompt: "The value of the best alternative use of a resource, such as a teaching assistant's time, is called its ____ cost.",
            accept: ["opportunity"],
            explain: "Opportunity cost explains why unpaid staff time still counts in the ingredients approach.",
          },
          {
            type: "scenario",
            scenario: "A fictional pilot in three schools, using the designers' own test, reports an effect of 0.40. The scale-up, randomised across 45 schools with a standardised test, reports 0.07 with a confidence interval from −0.03 to 0.17.",
            prompt: "Which reading is most defensible?",
            options: [
              "The scale-up is the better guide; design, measure and delivery explain much of the gap",
              "The scale-up proves the programme does not work, since its interval reaches below zero",
              "The pilot proves the programme works; the scale-up must have been badly run in many schools",
              "The true effect is the average of the two results, about 0.24, since both are valid studies",
            ],
            answer: 0,
            feedback: [
              "Correct: pilot designs and researcher-made tests tend to inflate effects, and scale-up delivery is harder.",
              "An interval spanning zero and modest benefits is inconclusive, not proof of no effect.",
              "Nothing shows poor running; shrinking at scale is the usual pattern.",
              "Averaging a weak and a strong design has no justification.",
            ],
            explain: "Expect effects to shrink at scale, and read large trials' intervals as statements of imprecision (Lortie-Forgues & Inglis, 2019).",
          },
          {
            type: "order",
            prompt: "Order these fictional options from most to least cost-effective, using cost per 0.1 SD.",
            items: [
              "£10 per pupil, effect 0.05",
              "£90 per pupil, effect 0.15",
              "£300 per pupil, effect 0.30",
              "£400 per pupil, effect 0.20",
            ],
            explain: "Divide cost per pupil by the number of tenths of an SD gained: 10 / 0.5 = £20, 90 / 1.5 = £60, 300 / 3 = £100 and 400 / 2 = £200 per 0.1 SD. The cheapest option is most cost-effective despite the smallest effect, and the largest effect is not the best value.",
          },
        ],
      },
    },
    {
      id: "running-an-evaluation",
      title: "Running an evaluation",
      summary: "Designing a small evaluation that fits your setting, handling ethics, consent and data responsibly, and analysing and reporting results honestly.",
      lessons: [
        {
          id: "designing-a-small-scale-evaluation",
          title: "Designing a small-scale evaluation in your setting",
          objectives: [
            "Plan a small evaluation from question to analysis, choosing the strongest feasible design",
            "Explain how waitlist and phased designs make randomisation fairer and more practical",
            "Evaluate what a small study can and cannot conclude, and frame it honestly",
          ],
          body: `Most evaluations in schools, colleges and training teams are small: a few classes, a cohort, one programme. That doesn't make them worthless. It makes them different. A small evaluation can rarely settle whether an intervention works in general, but it can tell you whether it can be delivered, whether your measures behave and whether results look promising enough to continue.

## A planning sequence

A practical sequence draws together the earlier modules:

1. **Question and decision.** Write the impact, implementation and cost questions, and the decision each will inform (Module 1).
2. **Logic model.** Sketch inputs, activities, outputs and outcomes, and mark the core components (Modules 1 and 6).
3. **Design.** Choose the strongest comparison you can manage (Module 2).
4. **Measures.** Name one primary outcome, decided in advance, plus secondary and fidelity measures (Modules 3 and 6).
5. **Size and precision.** Work out what effect your sample could detect, and frame the study accordingly (Module 4).
6. **Analysis plan.** Write down how you will compute the effect, handle missing data and decide, before seeing results.
7. **Ethics and data.** Plan consent, data handling and fairness (next lesson).

## Designs that fit real constraints

Randomisation often seems impossible in practice. Two designs make it far more acceptable.

- **Waitlist design.** Eligible learners are randomly split into "now" and "later" groups. Everyone gets the intervention; only the timing is random. Module 3 showed how this also handles regression to the mean.
- **Phased (stepped) roll-out.** If an intervention must reach all classes over a year, the *order* in which classes start can be randomised. Classes that haven't started yet act as the comparison.

When randomising is genuinely impossible, use the best quasi-experimental option: a comparison group matched on a pre-test, or a difference-in-differences comparison using earlier years' data. State the key assumption and how you checked it.

## Honest framing

With small numbers, be explicit about what you can detect. Using Module 4's formula, about 30 learners per group gives 80% power only for effects around 0.7 or larger. That is much larger than most real effects. So the honest framing is often a **pilot**: "Can we deliver this as intended? Do our measures work? Is the direction and rough size of the effect encouraging enough to justify a larger trial?"

## Worked example

Imagine Lena, an English lecturer at a fictional further education college. She wants to evaluate a weekly online homework routine combining worked examples with retrieval questions for students resitting an English qualification. She teaches four groups with about 60 students in total.

1. **Question.** "Do students who receive the worked-example-and-retrieval homework score higher on the January mock exam than students who receive the usual homework?" Implementation question: "What proportion of homework tasks do students complete?" Decision: "If results are encouraging and completion is above 60%, extend to all groups and evaluate with partner colleges."
2. **Design options.** Randomising the four groups gives only two per condition, so chance differences between groups and tutors would swamp any effect. Because homework is completed individually online, she randomises **students within groups**: about 30 per condition. She notes the contamination risk, since students may share answers, and asks students not to share.
3. **Fairness.** Students in the usual-homework condition get access to the new materials after the mock exam, which is a waitlist arrangement.
4. **Primary outcome.** The January mock, marked by a colleague who doesn't know which students had which homework. The September diagnostic serves as the pre-test.
5. **Precision.** With 30 per group, the minimum detectable effect is about 0.72. She frames the study as a pilot and commits to reporting the effect with its confidence interval, whatever it shows.
6. **Analysis plan.** Compare mock scores between conditions, also adjusting for the diagnostic score; analyse all students in their allocated condition; report how many in each condition missed the mock.

## Real-world applications

- **Primary schools:** A school gives a new phonics catch-up to a random half of eligible pupils this term and the rest next term.
- **Trusts:** A trust randomises the order in which schools adopt a new curriculum over two years and compares early and late adopters.
- **Workplace learning:** A company assigns new starters to a new or old induction by start date in alternating months, noting that this is not true randomisation and checking for seasonal differences.

## Common misconceptions

- **"A small study is pointless."** It can answer feasibility questions and estimate rough effects for planning a larger study, as long as it is framed honestly.
- **"Randomisation means some learners never get the intervention."** Waitlist and phased designs randomise timing, not access.
- **"We can decide how to analyse it once we see the data."** Deciding afterwards invites choosing the flattering analysis. Write the plan first.

## How strong is the evidence?

- Waitlist and phased designs allow random allocation while ensuring all eligible learners eventually receive the intervention. This is a property of the designs.
- Small samples can detect only large effects with reasonable power, so small studies are best framed as pilots. This follows from the sample size calculations in Module 4.
- **Contested**: How much weight local small-scale evaluations should carry in decisions, relative to larger external studies. Local evidence is more relevant to your setting but much less precise.`,
          keyTerms: [
            {
              term: "Phased (stepped) roll-out",
              definition: "A design in which the order in which groups start an intervention is randomised, so later starters act as a comparison.",
            },
            {
              term: "Analysis plan",
              definition: "A written statement, made before seeing results, of how data will be analysed and interpreted.",
            },
            {
              term: "Minimum detectable effect",
              definition: "The smallest effect a study has a reasonable chance of detecting, given its sample size.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Draft your evaluation plan",
            prompt: "Choose a real or realistic intervention in your own setting. Draft a one-page evaluation plan covering: the impact question and the decision it informs; the comparison you will use and why it is the strongest feasible option; the primary outcome and when it will be measured; your sample size and roughly what effect it could detect; and how you will analyse the data, including missing data.",
            guidance: `A strong plan:

- States a specific impact question naming population, intervention, comparison and outcome, plus the decision it will inform.
- Chooses a design deliberately, explaining why stronger options were or were not feasible, and considers a waitlist or phased design before settling for a non-random comparison.
- Names one primary outcome in advance, explains whether it is proximal or distal and researcher-made or standardised, and schedules it to capture durable learning.
- Uses n ≈ 2 × ((1.96 + 0.84)/d)² or its rearrangement to state roughly what effect the sample could detect, and frames the study as a pilot if that effect is unrealistically large.
- Describes the analysis: which effect size, adjustment for the pre-test, intention-to-treat, and how missing post-tests will be reported.
- Mentions at least one implementation measure, such as dose, and one ethical consideration.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A fictional primary school can only staff a reading intervention for 20 of its 40 eligible pupils this term, but plans to support all 40 by the summer.",
              prompt: "Which design best combines fairness and a credible comparison?",
              options: [
                "Give it to all 40 at once in larger groups, and test everyone before and after the term",
                "Give the intervention to the 20 lowest scorers first, as they need it most, and compare them with the other 20",
                "Randomly allocate 20 pupils to start this term and 20 next term, comparing the groups at the end of this term",
                "Give it to the 20 pupils whose parents ask first, as they are most likely to support it at home",
              ],
              answer: 2,
              feedback: [
                "This changes the intervention's group size and leaves no comparison group.",
                "The two groups would differ in prior attainment, and regression to the mean would distort the comparison.",
                "Correct: a randomised waitlist gives a fair comparison and everyone still receives the intervention.",
                "Parents who ask first differ from others, which creates selection bias.",
              ],
              explain: "When capacity is limited anyway, randomising who goes first is both fair and the strongest design available.",
            },
            {
              type: "single",
              prompt: "A teacher has 25 learners per group. Roughly what effect size could the study detect with 80% power, using d ≈ 2.8 × √(2/n)?",
              options: ["About 0.2", "About 0.8", "About 2.8", "About 0.05"],
              answer: 1,
              feedback: [
                "Detecting 0.2 would need about 392 per group.",
                "Correct: 2.8 × √(2/25) = 2.8 × 0.283 ≈ 0.79.",
                "That forgets to multiply by √(2/n).",
                "Detecting 0.05 would need thousands per group.",
              ],
              explain: "Small groups can only reliably detect large effects, so a study of this size is best framed as a pilot.",
            },
          ],
          takeaways: [
            "Plan the question, logic model, design, measures, precision, analysis and ethics before collecting data.",
            "Waitlist and phased designs make randomisation fair and practical, because they randomise timing, not access.",
            "Small studies can detect only large effects, so frame them honestly as pilots and report intervals.",
          ],
        },
        {
          id: "ethics-and-consent",
          title: "Ethics and consent in educational evaluation",
          objectives: [
            "Explain the core ethical principles in educational evaluation: consent, fairness, minimising harm and honest reporting",
            "Diagnose ethical problems in an evaluation plan, including power imbalances and data risks",
            "Plan consent, data handling and fair allocation for a small evaluation",
          ],
          body: `Evaluations involve real learners, often children, whose time, data and education are at stake. Ethics is not a form to complete after the design is settled. It shapes the design itself: who is asked, what they are told, who gets the intervention first and what happens to their data.

## Core principles

**Respect and informed consent.** People should understand what is being done and why, and have a genuine choice where the evaluation goes beyond ordinary teaching. For children, that usually means information for parents or carers and age-appropriate information for the pupils themselves, so they can agree, or assent, too. Your organisation's policies and any external research ethics process set the specific requirements.

**Fairness in allocation.** Withholding an intervention from a comparison group is acceptable when there is genuine uncertainty about whether it helps, sometimes called **equipoise**, and when the comparison group receives at least what it would have received anyway. Waitlist and phased designs strengthen fairness, because everyone eventually gets the intervention.

**Minimising harm and burden.** Extra testing takes time from learning. Withdrawing pupils from lessons has an opportunity cost. Collect only what you need.

**Honest reporting.** Report what you planned, what happened and what you found, including null or disappointing results. Hiding them misleads colleagues and wastes the effort of the learners who took part.

## Power and voluntariness

In educational settings, the evaluator is often the learners' own teacher or manager. Pupils may feel unable to say no to their teacher; employees may worry about their appraisal. Consent given under that pressure is not fully free. Practical safeguards include having someone other than the teacher handle consent and withdrawal, making clear that declining has no effect on grades or treatment, and keeping participation in the *evaluation* separate from participation in normal lessons.

## Data protection

Evaluation data are personal data. Follow your organisation's data protection policy and the law where you work. Good practice includes:

- **Minimisation:** collect only variables you will use.
- **Pseudonymisation:** replace names with codes in analysis files and keep the key separately and securely.
- **Security:** store data on approved, access-controlled systems, not personal devices or email attachments.
- **Retention:** decide in advance how long you will keep the data and delete it afterwards.
- **Small numbers:** in reports, avoid tables where a group is so small that individuals could be identified.

## Worked example

Imagine Mr Patel, a fictional Year 8 maths teacher, who plans to compare two homework-feedback methods across his four classes and present the results at a regional teachers' conference. His first draft plan, and how he revises it:

1. **Draft:** "I'll randomise my classes and use their test scores." **Issue:** presenting outside the school makes this research, not just routine practice, so school approval and information for families are needed. **Revision:** he seeks approval from the head and sends an information letter to parents with a clear way to opt their child's data out of the analysis.
2. **Draft:** "I'll ask pupils in class if they mind." **Issue:** pupils may not feel free to refuse their own teacher. **Revision:** the school's research lead handles opt-out requests, and pupils are told it won't affect their marks.
3. **Draft:** "The comparison classes keep the old method all year." **Issue:** if the new method helps, they miss out. **Revision:** after the spring test, all classes switch to whichever method looked better.
4. **Draft:** "I'll keep the spreadsheet on my laptop with names." **Revision:** pupil numbers replace names in the analysis file, the file is kept on the school's secure drive, and it is deleted after the conference.
5. **Draft:** "I'll present it if it works." **Revision:** he commits to presenting the result whatever it shows.

## Real-world applications

- **Workplace evaluation:** An L&D team aggregates results so that no manager can see an individual's test score, protecting staff who took part.
- **Further education:** A college research group gives adult learners a clear information sheet and an easy way to withdraw their data from the analysis.
- **Online learning:** A platform team checks that an experiment comparing two versions of a feature doesn't deny any learner access to content they need.

## Common misconceptions

- **"Randomising is unethical because the control group misses out."** If it is genuinely uncertain whether the intervention helps, and the control group receives normal provision, randomisation is a fair way to allocate a scarce resource. Waitlists make it fairer still.
- **"It's just my classes, so ethics doesn't apply."** Routine teaching and evaluation for sharing or publication are different. Once you use data beyond ordinary practice, consent, approval and data protection matter.
- **"Only positive results are worth reporting."** Suppressing null results distorts the evidence base, a local version of publication bias.

## How strong is the evidence?

- Informed consent, fair allocation, minimising harm, data protection and honest reporting are widely accepted principles in educational research ethics. They are ethical principles, not empirical findings.
- **Established**: Selective reporting of positive results distorts the evidence base, as the publication bias discussion in Module 5 showed.
- **Contested**: Where routine evaluation of practice ends and research requiring formal consent begins. Organisations draw the line differently, so check your own institution's policy.`,
          keyTerms: [
            {
              term: "Informed consent",
              definition: "Agreement to take part, given freely by someone who understands what is involved.",
            },
            {
              term: "Equipoise",
              definition: "Genuine uncertainty about whether an intervention is better than the alternative, which justifies comparing them.",
            },
            {
              term: "Pseudonymisation",
              definition: "Replacing identifying details with codes, keeping the key separately and securely.",
            },
            {
              term: "Data minimisation",
              definition: "Collecting only the personal data needed for the stated purpose.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Acceptable or needs changing?",
            prompt: "Classify each fictional element of an evaluation plan.",
            categories: ["Acceptable as planned", "Needs changing"],
            items: [
              {
                text: "Eligible pupils are randomly split into an autumn group and a spring group, so all receive the tutoring",
                category: "Acceptable as planned",
              },
              {
                text: "The class teacher personally asks each pupil, in front of the class, whether they agree to take part",
                category: "Needs changing",
              },
              {
                text: "The analysis file uses pupil codes, and the key linking codes to names is stored separately on the school's secure system",
                category: "Acceptable as planned",
              },
              {
                text: "Results will be shared with colleagues only if the effect turns out to be positive",
                category: "Needs changing",
              },
              {
                text: "The evaluation collects home postcode and date of birth \"in case they are useful later\"",
                category: "Needs changing",
              },
              {
                text: "Parents receive an information letter describing the study and how to withdraw their child's data",
                category: "Acceptable as planned",
              },
            ],
            explain: "Waitlist allocation, pseudonymised data and clear information with a way to withdraw are good practice. Asking pupils publicly undermines voluntary consent, reporting only positive results distorts the evidence, and collecting data without a planned use breaks data minimisation.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A fictional college lecturer plans to evaluate a new feedback method with her own students and publish the results. She proposes to collect consent herself during a tutorial.",
              prompt: "What is the main ethical concern, and the best fix?",
              options: [
                "Consent is covered by enrolment, because evaluating her own teaching is a normal part of her job",
                "The main concern is low take-up; she should offer extra marks to students who agree to take part",
                "Students may not feel free to refuse her; an independent colleague should collect consent",
                "There is no concern, because students are adults who can decide for themselves and say no to staff",
              ],
              answer: 2,
              feedback: [
                "Publishing results goes beyond routine teaching, so consent and approval matter.",
                "Take-up is not the main concern, and rewards tied to marks would add pressure and create unfairness.",
                "Correct: the power relationship can undermine voluntary consent; an independent route and clear assurances help.",
                "Adults can still feel pressure when the person asking also grades their work.",
              ],
              explain: "Voluntariness is weakest when the evaluator has power over participants. Separate the roles where you can.",
            },
            {
              type: "single",
              prompt: "When is it most justifiable to randomly withhold an intervention from some learners for a term?",
              options: [
                "When the benefit is genuinely uncertain and the comparison group keeps normal provision until its turn",
                "When the intervention is already known to be highly effective for these learners, so the trial will confirm it",
                "Whenever the evaluator wants a cleaner comparison than matching or a before-and-after design could ever give",
                "Never, because randomly withholding any intervention from some learners is always unfair to those learners",
              ],
              answer: 0,
              feedback: [
                "Correct: equipoise plus normal provision plus later access makes the design fair.",
                "If effectiveness is already established for these learners, withholding it is hard to justify.",
                "Design convenience alone does not justify withholding a potential benefit.",
                "Fair randomisation is widely accepted when there is genuine uncertainty.",
              ],
              explain: "Equipoise and waitlist designs together make random allocation both fair and informative.",
            },
          ],
          takeaways: [
            "Ethics shapes design: consent, fair allocation, minimal burden, data protection and honest reporting.",
            "Power relationships between teachers and learners can undermine consent; separate the roles where you can.",
            "Randomisation is fair under genuine uncertainty, especially with waitlist or phased designs; report results whatever they show.",
          ],
        },
        {
          id: "analysis-and-reporting",
          title: "Analysis and reporting",
          objectives: [
            "Calculate group means, sample standard deviations and Cohen's d from raw scores",
            "Plan a short evaluation report that shows participant flow, effect, uncertainty, implementation and limitations",
            "Evaluate a draft report for overclaiming and missing information",
          ],
          body: `Analysis in a small evaluation is usually simple arithmetic. The hard part is reporting it honestly: showing who was included, how uncertain the result is, what was actually delivered and what the result does and doesn't justify.

## From raw scores to an effect size

The core calculations are the ones from Module 4, starting from individual scores:

1. **Mean** for each group: the sum of scores divided by the number of learners.
2. **Sample standard deviation** for each group: square each score's difference from the group mean, add them up, divide by **n − 1**, then take the square root. Dividing by n − 1 rather than n corrects for estimating the mean from the same data; it is the usual choice for a sample.
3. **Pooled SD** and **Cohen's d**, as in Module 4, then Hedges' g for small groups.
4. **Standard error and confidence interval** for d, using the approximation from Module 4.

Where you have a pre-test, also report each group's pre-test mean, so readers can see whether the groups started similarly. More advanced analyses adjust the post-test for the pre-test, which usually improves precision.

## What a good report contains

A short evaluation report should let a reader check your reasoning. A useful structure:

- **Question and decision:** what you asked and what the answer was meant to inform.
- **Intervention and comparison:** what each group actually received.
- **Design and allocation:** how learners were assigned, and why.
- **Participant flow:** how many were allocated, how many were analysed in each group, and why any were missing.
- **Outcome measure:** what it was, who marked it and whether markers knew group membership.
- **Results:** means, SDs and n for each group; the effect size with its confidence interval.
- **Implementation:** dose and adherence data.
- **Cost:** the main ingredients and cost per learner.
- **Limitations:** the main threats to validity and which way they might push the estimate.
- **Decision:** what you will do next, and why, given the uncertainty.

## Worked example

Recall Mr Patel's fictional homework-feedback study from the previous lesson. He randomised classes, not pupils. For his first pair of classes, two small sets of 10 pupils each, a coin toss gave one set the new method and the other the usual method, so the **class** is the unit of allocation. Two pupils in the new-method set and one in the usual-method set missed the spring test. The analysed scores, out of 30, are:

- **New method (8 pupils):** 22, 25, 19, 28, 24, 21, 26, 23
- **Usual method (9 pupils):** 20, 24, 18, 25, 22, 21, 23, 19, 21

1. **Means:** 188 / 8 = **23.50** and 193 / 9 = **21.44**.
2. **Sample SDs:** **2.88** and **2.30**.
3. **Pooled SD:** about **2.58**. **Cohen's d:** (23.50 − 21.44) / 2.58 ≈ **0.80**. **Hedges' g:** about **0.75**.
4. **95% CI for d:** roughly **−0.19 to 1.78**, computed as if pupils had been allocated individually. Because whole classes were allocated, one per method, this interval ignores clustering and understates the true uncertainty.

His draft conclusion reads: "The new method raised scores by 0.8 standard deviations, a large effect." He revises it:

> "With 17 pupils analysed, the new-method group scored higher (d = 0.80, 95% CI −0.19 to 1.78). The interval is wide and includes zero, so this pilot cannot establish an effect. Three of 20 pupils were missing from the analysis, two of them from the new-method group. The test was the department's own end-of-unit test, marked by the class teacher, who knew which method each pupil had. These factors could inflate the estimate. Because one whole class received each method, the comparison also cannot separate the method from other differences between the two classes, and the interval, computed as if pupils were allocated individually, understates the uncertainty. Next term, all classes in the department will use the new method in a phased roll-out, with blind marking of a common test."

The revision reports the same numbers but claims only what they support.

## Real-world applications

- **Department meetings:** A head of department presents a one-page report with participant flow, effect and interval, rather than a single headline number.
- **Trust research digests:** A trust publishes every internal evaluation in the same short format, including null results.
- **Workplace learning:** An L&D analyst reports the effect on a skills assessment with its interval, plus completion rates and cost per learner, to support a funding decision.

## Common misconceptions

- **"Report the effect size; the rest is detail."** Without n, participant flow and the interval, readers cannot judge how much to trust it.
- **"Missing pupils can be ignored if there are only a few."** In small studies a few missing learners can change the result, especially if they differ between groups. Report them.
- **"Use n, not n − 1, because you have everyone in the class."** The class is a sample of the learners the decision is about, so the sample SD is the standard choice.

## How strong is the evidence?

- Reporting group sizes, participant flow, effect sizes with confidence intervals and implementation data lets readers judge a study's credibility. These elements are standard in reporting guidelines for trials; this is reporting method, not a tested finding.
- Dividing by n − 1 gives the usual sample estimate of the standard deviation. This is a statistical convention with a clear rationale.
- **Contested**: Whether small local evaluations should report statistical significance at all. Many methodologists prefer effect sizes with intervals, because significance tests in small samples are easily misread.`,
          keyTerms: [
            {
              term: "Sample standard deviation",
              definition: "A measure of spread computed by dividing the sum of squared deviations by n − 1 and taking the square root.",
            },
            {
              term: "Participant flow",
              definition: "A record of how many learners were allocated, received the intervention and were analysed in each group, with reasons for losses.",
            },
            {
              term: "Overclaiming",
              definition: "Stating conclusions that go beyond what the design and data can support.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "From raw scores to Cohen's d",
            prompt: `Write three functions that work on arrays of fictional test scores.

- \`mean(scores)\` returns the average.
- \`sampleSD(scores)\` returns the **sample** standard deviation: square each score's difference from the mean, sum them, divide by \`scores.length - 1\`, then take the square root.
- \`cohensDFromScores(treated, control)\` returns Cohen's d using the pooled SD: \`√( ((n1 − 1)·s1² + (n2 − 1)·s2²) / (n1 + n2 − 2) )\`, where group 1 is \`treated\`.

The tests allow for small rounding differences, so don't round inside your functions.`,
            starter: `function mean(scores) {
  return undefined;
}

function sampleSD(scores) {
  // remember to divide by n - 1
  return undefined;
}

function cohensDFromScores(treated, control) {
  return undefined;
}
`,
            solution: `function mean(scores) {
  let total = 0;
  for (const s of scores) total += s;
  return total / scores.length;
}

function sampleSD(scores) {
  const m = mean(scores);
  let sumSq = 0;
  for (const s of scores) sumSq += (s - m) * (s - m);
  return Math.sqrt(sumSq / (scores.length - 1));
}

function cohensDFromScores(treated, control) {
  const n1 = treated.length;
  const n2 = control.length;
  const s1 = sampleSD(treated);
  const s2 = sampleSD(control);
  const pooled = Math.sqrt(((n1 - 1) * s1 * s1 + (n2 - 1) * s2 * s2) / (n1 + n2 - 2));
  return (mean(treated) - mean(control)) / pooled;
}
`,
            tests: [
              {
                name: "mean of 10 scores is 16",
                check: "Math.abs(mean([14, 17, 12, 19, 15, 16, 13, 18, 20, 16]) - 16) < 0.0001",
              },
              {
                name: "sampleSD([6, 8, 7, 9, 5]) is about 1.581 (divides by n - 1)",
                check: "Math.abs(sampleSD([6, 8, 7, 9, 5]) - 1.5811) < 0.001",
              },
              {
                name: "equal groups: d is about 0.924",
                check: "Math.abs(cohensDFromScores([14, 17, 12, 19, 15, 16, 13, 18, 20, 16], [12, 15, 11, 16, 14, 13, 12, 17, 15, 14]) - 0.9244) < 0.001",
              },
              {
                name: "unequal groups (8 vs 9): d is about 0.795",
                check: "Math.abs(cohensDFromScores([22, 25, 19, 28, 24, 21, 26, 23], [20, 24, 18, 25, 22, 21, 23, 19, 21]) - 0.7952) < 0.001",
              },
              {
                name: "very unequal groups (5 vs 40, SDs about 3.2 and 12.2): d is about 0.517",
                check: "Math.abs(cohensDFromScores([16, 18, 20, 22, 24], Array.from({ length: 40 }, (_, i) => (i % 2 === 0 ? 2 : 26))) - 0.5166) < 0.001",
              },
            ],
            hints: [
              "Loop over the array, or use scores.reduce((a, b) => a + b, 0) to sum it.",
              "For sampleSD, compute the mean first, then sum (score − mean)² for every score.",
              "cohensDFromScores can reuse mean and sampleSD for each group.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A fictional report says: \"Our intervention had an effect of d = 0.65. It works.\" It gives no group sizes, no confidence interval and no information about missing learners.",
              prompt: "What should the reader ask for first?",
              options: [
                "A p-value, so readers can tell whether the difference between the two groups is real",
                "Group sizes, the confidence interval and missing learners in each group",
                "Nothing more: an effect of d = 0.65 is large enough to be convincing on its own",
                "The effect size to three decimal places, so its exact size is clear to readers",
              ],
              answer: 1,
              feedback: [
                "A p-value alone does not show the size of the effect, its precision or who is missing.",
                "Correct: without these, the reader can't judge precision or possible bias.",
                "An effect size alone, without n or an interval, can come from a tiny, biased study.",
                "More decimal places don't help judge credibility.",
              ],
              explain: "Precision and participant flow determine how much an effect size can be trusted.",
            },
            {
              type: "single",
              prompt: "Why do evaluators usually divide by n − 1 rather than n when computing a group's standard deviation?",
              options: [
                "Because the mean comes from the same data, dividing by n would slightly underestimate the spread",
                "Because dividing by n − 1 makes the resulting effect size larger and so easier to detect in a trial",
                "Because dividing by n − 1 always rescales the standard deviation to exactly 1",
                "Because using n − 1 removes the need for a separate comparison group when samples are very small",
              ],
              answer: 0,
              feedback: [
                "Correct: using the sample's own mean makes squared deviations slightly too small, and n − 1 corrects for that.",
                "A larger SD would make d slightly smaller, not larger. The reason is accuracy, not size.",
                "Dividing by n − 1 does not standardise the SD to 1.",
                "The SD formula has nothing to do with the need for a comparison group.",
              ],
              explain: "The n − 1 divisor gives the usual sample estimate of the population standard deviation.",
            },
          ],
          takeaways: [
            "Compute means, sample SDs (dividing by n − 1), pooled SD, d and g, and an approximate interval.",
            "Report participant flow, the measure and who marked it, the effect with its interval, implementation, cost and limitations.",
            "Match claims to the evidence: a wide interval spanning zero means a pilot is inconclusive, however large d looks.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A fictional trust wants every school to adopt a new science curriculum within two years, but can only train six schools at a time. It has 18 schools.",
            prompt: "Which design gives the most credible evaluation while respecting the roll-out plan?",
            options: [
              "Let the most enthusiastic schools start first, as they will implement best, and compare them with the rest",
              "Skip evaluation, because all 18 schools will get the curriculum anyway, so there is nothing to compare",
              "Randomly assign schools to three waves of six, comparing those that have started with those yet to start",
              "Start all 18 at once with less training, and compare results with the previous year",
            ],
            answer: 2,
            feedback: [
              "Enthusiastic schools differ from others, which creates selection bias.",
              "Universal roll-out is exactly when a phased design is cheapest to run.",
              "Correct: a randomised phased roll-out uses the capacity constraint to create a fair, credible comparison.",
              "This changes the intervention and relies on a weak before-and-after comparison.",
            ],
            explain: "When everyone will receive an intervention eventually but not at once, randomising the order is fair and gives a strong comparison.",
          },
          {
            type: "multi",
            prompt: "Which practices protect participants' data in a small evaluation? Select all that apply.",
            options: [
              "Storing the data on the organisation's secure, access-controlled system",
              "Collecting only the variables the analysis will use",
              "Emailing the full spreadsheet with names to colleagues for comment",
              "Replacing names with codes in the analysis file",
              "Keeping a backup of the named data on a personal laptop",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: secure storage is basic good practice.",
              "Correct: data minimisation limits what can go wrong.",
              "Sending identifiable data by email increases the risk of exposure.",
              "Correct: pseudonymisation reduces the risk if the file is exposed.",
              "A personal device sits outside the organisation's access controls. Backups belong on the secure system.",
            ],
            explain: "Pseudonymisation, minimisation and secure storage are core data protection practices.",
          },
          {
            type: "single",
            prompt: "A teacher-researcher's pupils are asked in class by their own teacher whether they want to take part in an evaluation. Why is this a concern?",
            options: [
              "It breaks randomisation, because the teacher learns which pupils will be in each group",
              "Pupils may not feel free to refuse their teacher, so the consent may not be voluntary",
              "It makes the effect size larger, because consent given in class always inflates test scores",
              "Pupils are not allowed to know about evaluations, as knowing would change how they behave",
            ],
            answer: 1,
            feedback: [
              "Asking for consent does not itself affect random allocation.",
              "Correct: the power relationship undermines voluntariness. An independent route for consent helps.",
              "There is no reason consent given in class would raise scores. The concern is ethical: whether consent is truly voluntary.",
              "Pupils should be informed in age-appropriate ways.",
            ],
            explain: "Separate the role of evaluator from the people who handle consent where you can.",
          },
          {
            type: "fill",
            prompt: "When computing a sample standard deviation, you divide the sum of squared deviations by n minus ____ before taking the square root.",
            accept: ["1", "one"],
            explain: "The n − 1 divisor corrects for estimating the mean from the same data.",
          },
          {
            type: "scenario",
            scenario: "A fictional pilot allocated 12 pupils to each group. Four of the 12 intervention pupils missed the post-test; none were missing from the comparison group, so 8 and 12 pupils were analysed. It finds d = 0.55, with a 95% confidence interval from about −0.36 to 1.46.",
            prompt: "Which summary is most honest?",
            options: [
              "The intervention has a medium-to-large effect of 0.55, well above typical school trials",
              "The pilot cannot establish an effect, as the interval includes zero and attrition was uneven",
              "The intervention is harmful, because the interval includes negative values",
              "The missing pupils don't matter, because the effect is positive and the groups were randomised",
            ],
            answer: 1,
            feedback: [
              "This reports the point estimate as if it were certain and ignores the missing data.",
              "Correct: wide uncertainty plus differential attrition means the result is inconclusive.",
              "The interval includes large positive values too; it does not show harm.",
              "Randomisation does not protect against uneven attrition, which can bias the estimate in either direction.",
            ],
            explain: "Report the interval and participant flow, and claim only what they support.",
          },
          {
            type: "order",
            prompt: "Order these sections as they appear in the report structure suggested in the Analysis and reporting lesson.",
            items: [
              "Question and the decision it informs",
              "Design, allocation and participant flow",
              "Results: means, SDs, n and the effect with its confidence interval",
              "Implementation and cost",
              "Limitations and the decision you will take",
            ],
            explain: "Start with the question, explain how the comparison was built and who was analysed, then give results with uncertainty, then implementation and cost, and finish with limitations and the decision.",
          },
        ],
      },
    },
    {
      id: "synthesis",
      title: "Synthesis",
      summary: "Bringing the whole course together in a worked case study with synthetic data, making decisions under uncertainty, and revising the course's big ideas.",
      lessons: [
        {
          id: "case-study-reading-tutoring-pilot",
          title: "Case study: a reading-tutoring pilot (synthetic data)",
          objectives: [
            "Evaluate a complete, fictional evaluation from logic model to results",
            "Calculate and compare effect sizes from summary data using different standardisers",
            "Diagnose the main threats to validity and their likely direction in a realistic pilot",
          ],
          body: `This lesson walks through one evaluation from start to finish, drawing on every module so far. **Everything in it is fictional**: the schools, pupils and numbers are synthetic data created for teaching.

## The setting

Three primary schools in a fictional town, Brookside, pilot a small-group reading tutoring programme for Year 3 pupils who are behind in reading. Trained teaching assistants (TAs) tutor groups of three, in three 20-minute sessions a week for 10 weeks, during the school day. The choice of TA-led tutoring in school time reflects the tutoring evidence: Nickow, Oreopoulos and Quan (2020) found especially strong effects for programmes delivered by teachers or paraprofessionals during school time.

## The plan

**Questions.** Impact: do tutored pupils make more progress on a standardised reading test than similar untutored pupils? Implementation: how many sessions did pupils receive? Cost: what did it cost per pupil?

**Logic model.** TA training and timetabled sessions (inputs) → structured sessions with phonics review, guided reading and comprehension questions (activities) → sessions delivered (outputs) → better decoding and fluency (short-term outcome) → higher reading comprehension (long-term outcome).

**Design.** Staff nominated the 40 pupils to be tutored. Because the schools would not randomise, each was then matched with a pupil from a neighbouring class on autumn reading score, age and disadvantage. This is a **matched comparison**, with a difference-in-differences style analysis of gains.

**Measures.** Primary outcome: a standardised reading test, scored as standard scores where the national average is 100 and the national SD is 15. Secondary outcome: the programme's own phonics check.

## The results

Four tutored and two comparison pupils missed the post-test.

| Group | n analysed | Pre mean (SD) | Post mean (SD) | Gain |
|---|---|---|---|---|
| Tutored | 36 | 86.0 (8.0) | 91.5 (9.0) | +5.5 |
| Comparison | 38 | 86.8 (8.4) | 89.6 (9.4) | +2.8 |

**Implementation.** Logs show a median of 24 of 30 planned sessions (80%), averaging 18 minutes rather than 20.

**Cost.** Each group of three used 3 × 20 minutes × 10 weeks = 10 hours of TA time, or about 3.3 hours per pupil. At £18 an hour that is £60 per pupil, plus £18 per pupil for training and £8 for materials: about **£86 per pupil**.

## Worked example

Here is the analysis, step by step.

1. **Baseline check.** Pre-test means differ by 0.8 points, in the comparison group's favour. Matching worked reasonably on this measure.
2. **Difference in gains.** 5.5 − 2.8 = **2.7 standard-score points**.
3. **Standardise by the pooled pre-test SD.** √((35 × 8.0² + 37 × 8.4²) / 72) ≈ 8.21, so 2.7 / 8.21 ≈ **0.33**. Hedges' correction barely changes this (g ≈ 0.33).
4. **Uncertainty.** With 36 and 38 pupils, the approximate 95% CI is **−0.13 to 0.79**.
5. **Other standardisers.** Post-test only: (91.5 − 89.6) / 9.21 ≈ 0.21, which ignores the baseline gap. Against the national SD of 15: 2.7 / 15 = 0.18. The local sample is less varied than the nation, because it was selected for low attainment, so the local SD inflates the effect.
6. **Secondary outcome.** The programme's own phonics check shows a fictional effect of 0.62, larger, as expected for a proximal, researcher-made measure.
7. **Cost-effectiveness.** Using 0.33: £86 / 3.3 ≈ £26 per pupil per 0.1 SD. Using 0.18, it would be about £48.

## Reading the result critically

- **Selection.** Matching used measured variables only. Staff may have nominated pupils they expected to benefit. Direction: probably upwards.
- **Regression to the mean.** The groups were not selected in the same way: tutored pupils were nominated by staff, while comparison pupils were matched on a single, noisy autumn test. Regression to the mean may therefore affect the two groups differently. This remains a threat whose direction is unclear.
- **Attrition.** Slightly more tutored pupils were missing (4 vs 2). Reasons are unknown. Direction: unclear.
- **Measure.** The primary outcome is standardised and was set in advance, which is a strength.
- **Precision.** The interval includes zero and spans small to large effects.

**Summary.** A promising, imprecise result from a quasi-experimental pilot: an estimated effect of about 0.18 on the national scale (0.33 on the local one), delivered at reasonable cost, with good implementation, but not enough to rule out no effect.

## Real-world applications

- **Trust reporting:** This structure (setting, plan, results, implementation, cost, critique) works as a template for any internal evaluation report.
- **Governor briefings:** Showing several standardisers side by side prevents a single flattering number becoming the headline.
- **Professional learning:** Working through a synthetic case lets staff practise judgement before they face real data.

## Common misconceptions

- **"The effect is 0.33."** It is 0.33 *on one standardiser, in one quasi-experimental sample, with a wide interval*. All three qualifications matter.
- **"The phonics check proves it works."** A large effect on the programme's own proximal measure shows that the taught content was learned, not that reading comprehension improved.
- **"Matching on the pre-test makes this as good as a trial."** Matching cannot balance unmeasured factors such as nomination by staff.

## How strong is the evidence?

- **Established**: Tutoring delivered by paraprofessionals in school time has a strong evidence base (Nickow, Oreopoulos & Quan, 2020), which makes the pilot's logic model plausible.
- **Established**: The choice of standardiser changes the effect size, and selected samples have smaller SDs that inflate local effects. This is one reason effects from different samples are not directly comparable (Simpson, 2017).
- **Contested**: How much weight a small quasi-experimental pilot like this should carry. It is informative for planning but cannot settle whether the programme works.`,
          keyTerms: [
            {
              term: "Synthetic data",
              definition: "Data created for teaching or testing, not collected from real people.",
            },
            {
              term: "Standard score",
              definition: "A score rescaled so that a reference group has a set mean and SD, commonly 100 and 15.",
            },
            {
              term: "Standardiser",
              definition: "The standard deviation used to convert a raw difference into an effect size.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Apply the analysis to a second pilot",
            language: "javascript",
            prompt: "Harbourside, a second fictional pilot, used the same reading test and the same analysis as Brookside. This code uses its synthetic summary data. What does it print?",
            code: `const tutored = { n: 21, preSD: 6.0, gain: 5.0 };
const comparison = { n: 21, preSD: 8.0, gain: 2.0 };

const pooledPreSD = Math.sqrt(
  ((tutored.n - 1) * tutored.preSD ** 2 + (comparison.n - 1) * comparison.preSD ** 2) /
  (tutored.n + comparison.n - 2)
);
const effect = (tutored.gain - comparison.gain) / pooledPreSD;
console.log(effect.toFixed(2));`,
            accept: ["0.42"],
            explain: "With equal groups, the pooled pre-test SD is √((6² + 8²) / 2) ≈ 7.07. The difference in gains is 3 points, so the effect is 3 / 7.07 ≈ 0.42. Remember it is one of several defensible standardisers: dividing by the national SD of 15 gives 0.20.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A governor reads the Brookside case study and says: \"The phonics check shows an effect of 0.62, so we should report that as the headline.\"",
              prompt: "What is the best response?",
              options: [
                "Keep the pre-set standardised test as the headline, since programme-made checks often show larger effects",
                "Report the average of 0.33 and 0.62 as the headline, so that both the reading test and phonics check count",
                "Agree, because the largest effect is the most accurate picture of what the programme achieved",
                "Report neither, because two outcomes that disagree this much cannot both be trusted",
              ],
              answer: 0,
              feedback: [
                "Correct: switching to the most flattering outcome after seeing results is a classic way to overclaim.",
                "Averaging different kinds of outcome produces a meaningless number.",
                "Larger effects on researcher-made measures are expected, not more accurate (Cheung & Slavin, 2016).",
                "They measure different things and both are informative; the pre-set primary outcome leads.",
              ],
              explain: "Keep the pre-specified primary outcome as the headline and report secondary outcomes as supporting evidence.",
            },
            {
              type: "single",
              prompt: "Why is the case-study effect smaller when the difference in gains is divided by the national SD of 15 rather than the local pooled SD of about 8.2?",
              options: [
                "The national SD is always wrong for a local study, because it describes different pupils",
                "Dividing by a larger SD makes the effect larger, so the local SD must be the larger one",
                "The local sample was selected for low attainment, so the scores vary less than nationally",
                "Local tests are always easier than national ones, so local scores cluster together",
              ],
              answer: 2,
              feedback: [
                "The national SD is a legitimate standardiser; it answers a different comparison.",
                "Dividing by a larger SD makes the effect smaller, not larger.",
                "Correct: a selected, narrower sample has a smaller SD, which inflates standardised effects.",
                "Both standardisers use the same test.",
              ],
              explain: "The standardiser matters. Report which you used, and consider showing more than one.",
            },
          ],
          takeaways: [
            "A complete evaluation links questions, logic model, design, measures, implementation, cost and critique.",
            "The same data can give effects of about 0.18 to 0.33 depending on the standardiser; report which you used.",
            "A promising but imprecise quasi-experimental pilot justifies a stronger test, not a confident conclusion.",
          ],
        },
        {
          id: "decisions-under-uncertainty",
          title: "Decisions under uncertainty: what to conclude, what to try next",
          objectives: [
            "Explain why decisions must be made on imperfect evidence, and why 'no decision' is itself a choice",
            "Evaluate options by weighing the plausible range of effects, cost, reversibility and prior evidence",
            "Plan the next step of an evaluation, including decision rules set in advance",
          ],
          body: `Evaluation rarely ends with certainty. The confidence interval is wide, a threat to validity remains, the cost is debatable. Yet a decision must still be made: next year's timetable is being planned now. The skill is not waiting for perfect evidence. It is deciding well with the evidence you have, and arranging to learn more.

## Every option is a decision

The options after an evaluation usually include:

- **Stop** the intervention and redirect the resources.
- **Redesign** it to fix a weakness, then test again.
- **Continue** at the same scale while gathering better evidence.
- **Scale up**, with monitoring.
- **Run a stronger evaluation** before deciding.

Doing nothing, meaning continuing as before, is also a choice with consequences. If you keep an ineffective programme, you pay its costs for no gain. If you drop an effective one, learners lose its benefit.

## What to weigh

**The plausible range, not just the point estimate.** Ask what the decision would be if the true effect were at the bottom of the interval, and at the top. If both ends point the same way, the decision is robust. If they point different ways, more evidence may be worth having.

**Prior evidence.** A local result is not the only evidence. If an approach has a strong external evidence base, as tutoring does (Nickow, Oreopoulos & Quan, 2020), a positive but imprecise local result is more believable than the same result for an approach with no track record.

**Cost and reversibility.** Cheap, easily reversed decisions need less certainty than expensive, hard-to-reverse ones. Signing a three-year licence deserves more evidence than trying a free routine for a term.

**The cost of each kind of error.** Adopting something useless wastes money and time. Abandoning something useful denies learners a benefit. Which error is worse depends on the stakes for learners and on what the resources could do instead.

**The value of learning more.** If a stronger evaluation could be run cheaply, for example as a phased roll-out, gathering more evidence may be the best decision of all.

## Decision rules set in advance

You can protect decisions from wishful thinking by writing **decision rules** before the results arrive. For example: "If the effect on the primary outcome is positive and at least 70% of sessions are delivered, we will extend the programme with a randomised waitlist evaluation. If the effect is near zero with good delivery, we will stop. If delivery is below 50%, we will fix delivery before judging impact."

## Worked example

Return to the fictional Brookside reading-tutoring pilot from the previous lesson. The findings were an effect of about 0.33 on the local standardiser and 0.18 on the national one, a 95% CI of roughly −0.13 to 0.79, 80% of planned sessions delivered, a cost of about £86 per pupil and a quasi-experimental design with a possible selection bias upwards.

The trust's working group reasons as follows:

1. **Robustness.** At the top of the interval, tutoring is clearly worth it. At the bottom, it may do nothing. The decision is not robust, so more evidence has value.
2. **Prior evidence.** Tutoring delivered by paraprofessionals in school time has strong external support, which makes a positive effect plausible.
3. **Cost and reversibility.** £86 per pupil is moderate, and the programme can be stopped at the end of any term.
4. **Errors.** Stopping now risks abandoning a well-supported approach on the basis of an imprecise pilot. Scaling without a better test risks spending on something that may not work as delivered here.
5. **Decision.** Continue and extend to six schools next year, using a **randomised waitlist** among eligible pupils, with the same primary outcome and a pre-written decision rule. The six schools have about 240 eligible pupils between them, so with about 120 pupils per group, the study could detect effects of around 0.36 with 80% power, a little better with pre-test adjustment. The group accepts that this is still imprecise, and plans to judge the result alongside the external tutoring evidence.
6. **Delivery fix.** Because sessions averaged 18 rather than 20 minutes, schools will protect a fixed timetable slot.

The decision is neither "it works" nor "it doesn't". It is "the best available evidence justifies continuing, and the next phase is designed to learn more".

## Real-world applications

- **Senior leadership:** A school sets decision rules for every new initiative before the year starts, so reviews are not swayed by enthusiasm or disappointment.
- **Funders:** A charity funds a second phase only with a stronger design, after an encouraging but imprecise pilot.
- **Workplace learning:** An L&D team keeps a low-cost, well-evidenced practice routine despite an inconclusive local result, but drops an expensive course whose only evidence is satisfaction scores.

## Common misconceptions

- **"If the interval includes zero, we must stop."** An inconclusive result, combined with strong prior evidence and low cost, can justify continuing with a better test.
- **"We should wait until we are certain."** Certainty rarely arrives. Waiting is itself a decision that has costs.
- **"Decision rules make judgement unnecessary."** They protect judgement from bias. Unexpected findings, such as harm to a subgroup, still need thought.

## How strong is the evidence?

- Confidence intervals, prior evidence, cost and reversibility are all relevant to decisions under uncertainty; looking only at whether a result is statistically significant discards useful information. This is reasoned decision advice.
- **Established**: Tutoring has a strong external evidence base (Nickow, Oreopoulos & Quan, 2020; Cohen, Kulik & Kulik, 1982), which legitimately informs how a local result is read.
- **Contested**: How formally to combine local and external evidence. Some favour explicit statistical methods; others rely on structured professional judgement. Both are defensible if the reasoning is transparent.`,
          keyTerms: [
            {
              term: "Decision rule",
              definition: "A pre-specified statement of what will be done for each pattern of results.",
            },
            {
              term: "Reversibility",
              definition: "How easily a decision can be undone if later evidence shows it was wrong.",
            },
            {
              term: "Robust decision",
              definition: "A decision that would be the same across the plausible range of the effect.",
            },
          ],
          exercise: {
            type: "classify",
            title: "What should happen next?",
            prompt: "Classify each fictional evaluation result by the most defensible next step.",
            categories: ["Stop or redesign", "Continue and test more rigorously", "Scale up with monitoring"],
            items: [
              {
                text: "Large randomised trial, effect near zero with a narrow interval, good delivery, high cost",
                category: "Stop or redesign",
              },
              {
                text: "Small pilot, positive but imprecise effect, strong external evidence, low cost",
                category: "Continue and test more rigorously",
              },
              {
                text: "Several large trials in similar settings show consistent medium effects at low cost",
                category: "Scale up with monitoring",
              },
              {
                text: "After delivery problems were fixed, a second, adequately sized evaluation still found an effect close to zero",
                category: "Stop or redesign",
              },
              {
                text: "Quasi-experimental pilot, effect of 0.4 on a researcher-made test, no external evidence",
                category: "Continue and test more rigorously",
              },
              {
                text: "Randomised trials across many schools show a medium effect; your setting is similar and delivery can be supported",
                category: "Scale up with monitoring",
              },
            ],
            explain: "Stop or redesign when good evidence, gathered with adequate delivery, shows little effect. (If delivery failed, fix it first: the idea has not yet been tested.) Continue with a stronger test when evidence is promising but imprecise or weakly designed. Scale with monitoring when strong, consistent evidence applies to your setting and delivery is feasible.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A fictional school's pilot of a free, 10-minute daily retrieval routine finds d = 0.15, with a 95% CI from −0.20 to 0.50. Retrieval practice has strong external evidence. Teachers find the routine easy to run.",
              prompt: "Which decision is most defensible?",
              options: [
                "Continue the cheap, reversible routine, given strong external support, and evaluate it better next year",
                "Stop the routine immediately, because the interval includes zero, so it may well be doing nothing at all",
                "Extend it to each year group now, because the external evidence makes local data unnecessary",
                "Wait several years for certainty before deciding anything about the routine's future",
              ],
              answer: 0,
              feedback: [
                "Correct: low cost, easy reversal and strong prior evidence justify continuing, while a better evaluation reduces uncertainty.",
                "An inconclusive result is not evidence of no effect, especially with a strong prior.",
                "Strong external evidence supports continuing, but it does not show the routine works as delivered here.",
                "Waiting is itself a decision, and certainty may never come.",
              ],
              explain: "Weigh the interval, prior evidence, cost and reversibility together.",
            },
            {
              type: "single",
              prompt: "What is the main purpose of writing decision rules before results arrive?",
              options: [
                "To stop the interpretation of results being shaped by what people hoped to find",
                "To make the required sample size smaller by fixing the whole analysis in advance",
                "To remove the need to report confidence intervals once a success threshold is agreed",
                "To guarantee the intervention works by committing staff to it before results arrive",
              ],
              answer: 0,
              feedback: [
                "Correct: pre-set rules guard against reinterpreting disappointing results or overreading good ones.",
                "Decision rules don't affect the sample size required.",
                "Intervals are still needed to apply the rules sensibly.",
                "Rules cannot change what the intervention does.",
              ],
              explain: "Decision rules play the same role for decisions that preregistration plays for analysis.",
            },
          ],
          takeaways: [
            "Every option, including doing nothing, is a decision with costs.",
            "Weigh the plausible range of effects, prior evidence, cost, reversibility and the cost of each kind of error.",
            "Pre-set decision rules and designs that keep learning, such as randomised waitlists, turn uncertainty into a plan.",
          ],
        },
        {
          id: "course-summary-and-revision",
          title: "Course summary and revision",
          objectives: [
            "Explain how the course's main ideas connect into one evaluation process",
            "Use retrieval prompts and a spaced schedule to revise the course",
            "Plan your next steps in learning science and related tracks",
          ],
          body: `This course has one thread running through it: a claim that something "works" is only as good as the comparison, the measure and the honesty behind it. Here is how the pieces fit together, followed by a revision plan that uses the strategies this track teaches.

## Course summary

**Evaluation starts with questions and a theory.** Good evaluation questions name the population, intervention, comparison, outcome and decision, and cover impact, variation, implementation and cost. A logic model and theory of change make the causal story explicit, so you know what to measure at each link. Satisfaction is a different level of outcome from learning, and the two can diverge.

**Causal claims need a counterfactual.** You can never observe what would have happened without the intervention, so you estimate it with a comparison group. Randomisation gives the most credible comparison because it balances unmeasured factors on average. Quasi-experimental designs can be strong when their key assumption, such as parallel trends, is plausible and checked.

**Measures shape results.** Proximal and researcher-made measures tend to show larger effects than distal, standardised ones. Unreliable measures hide real effects. Groups selected for extreme scores regress towards the mean, which makes one-group pre/post evaluations of catch-up programmes look better than they are.

**Effect sizes need context and uncertainty.** A standardised mean difference depends on the SD used and the sample. Cohen's conventions were rough defaults; Kraft's benchmarks suit causal studies with standardised achievement outcomes; Simpson warns against ranking effects from unlike studies. Small samples give wide intervals, and detecting realistic effects takes large samples.

**Reading research means reasoning about bias.** Selection, attrition, contamination and novelty each push estimates in a predictable direction. Meta-analyses and evidence summaries are valuable starting points whose averages hide variation and can be inflated by publication bias and weak studies.

**Impact is not the whole story.** Fidelity data explain null results. Cost-effectiveness can reverse rankings based on effect size. Effects often shrink at scale, and large trials are often imprecise.

**Running an evaluation is a set of linked choices.** Fair designs such as waitlists, ethical consent and data handling, honest reporting with intervals, and decision rules set in advance turn a small study into a useful step, even when the answer is uncertain.

## Revision guide

Answer each prompt from memory first, then check the relevant lesson. Retrieval with feedback is more effective than rereading.

- **Module 1:** Rewrite "Is our coaching programme good?" as an impact question and an implementation question. What is the difference between an output and an outcome?
- **Module 2:** Explain the counterfactual in one sentence. Name the key assumption of difference-in-differences and how you would check it.
- **Module 3:** Why do researcher-made measures tend to show larger effects? Explain regression to the mean to a colleague with an example.
- **Module 4:** Write the formulas for pooled SD, d and Hedges' g from memory. Roughly how many learners per group are needed to detect d = 0.2?
- **Module 5:** For each of selection, attrition, contamination and novelty, which way does it usually push the estimate? Name three meta-analysis pitfalls.
- **Module 6:** Distinguish adaptation from drift. Compute the cost per 0.1 SD of a £120 programme with an effect of 0.15.
- **Module 7:** Describe a waitlist design and why it is fair. List the sections of a short evaluation report.
- **Module 8:** Why did the Brookside effect differ between standardisers? What decision did the working group take, and why?

**A spaced schedule.** Space your revision rather than cramming it:

| When | What to do |
|---|---|
| 1 day after finishing | Answer the prompts for Modules 1 to 4 without notes |
| 3 days after | Answer the prompts for Modules 5 to 8 |
| 1 week after | Redo the code exercises from blank files |
| 3 weeks after | Answer all prompts, mixed in random order |
| 2 months after | Critique a real evaluation report or study using the course's checklists |

## Recommended next courses

- [Design an Evidence-Informed Lesson](#/course/design-an-evidence-informed-lesson), the final course in this track, applies the evidence-reading skills from this course to planning teaching.
- [Instructional Design track](#/courses?track=Instructional%20Design) for designing courses and materials whose outcomes you can then evaluate.
- [Education & Learning Design](#/courses?school=education) for classroom and workshop practice.
- [Educational Technology](#/courses?track=Educational%20Technology) for digital tools, many of which make phased roll-outs and outcome data easier to collect.
- [Learning Community Leadership](#/courses?track=Learning%20Community%20Leadership) for leading the professional cultures in which evaluation becomes routine.`,
          keyTerms: [
            {
              term: "Counterfactual",
              definition: "What would have happened without the intervention; the reference point for every impact claim.",
            },
            {
              term: "Decision rule",
              definition: "A pre-set statement of what you will do for each pattern of results.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the problem to the tool",
            prompt: "Match each evaluation problem to the course idea that best addresses it.",
            pairs: [
              [
                "Scores rose after the intervention, but they might have risen anyway",
                "A comparison group that estimates the counterfactual",
              ],
              [
                "The catch-up group was chosen for its very low autumn scores",
                "Regression to the mean, handled by a waitlist selected the same way",
              ],
              [
                "Two studies report d = 0.6 and d = 0.1 on very different tests",
                "Effect sizes depend on measures and samples, so they are not directly comparable",
              ],
              [
                "A pilot finds d = 0.4 with 15 pupils per group",
                "A wide confidence interval and the need for a larger study",
              ],
              [
                "The programme seemed not to work, but only a third of sessions ran",
                "Implementation fidelity data",
              ],
            ],
            explain: "Each problem maps to a core idea: a comparison group for counterfactual reasoning, a same-selection comparison for regression to the mean, caution in comparing effect sizes, intervals and power for small samples, and fidelity data for interpreting null results.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A colleague says: \"Our new revision course worked. Satisfaction was 4.7 out of 5, and the 20 students who took it improved their mock grades by a full grade on average.\"",
              prompt: "Which pair of issues from this course matters most here?",
              options: [
                "The satisfaction score is too low to count, and 20 students is too many to track well",
                "Satisfaction is not evidence of learning, and the one-group gain has no comparison group",
                "Mock grades are too close to the course to count, so satisfaction is the fairer outcome",
                "There are no issues: high satisfaction and improvement together prove the course worked",
              ],
              answer: 1,
              feedback: [
                "4.7 is high, and 20 is small, not too many; neither is the core problem.",
                "Correct: reaction and learning are different levels, and a gain without a comparison can reflect maturation, ordinary teaching or regression to the mean.",
                "Mock grades can be a reasonable outcome, and satisfaction often fails to predict learning.",
                "Neither piece of evidence addresses the counterfactual.",
              ],
              explain: "Two of the course's central ideas apply at once: levels of outcome and the counterfactual.",
            },
            {
              type: "single",
              prompt: "Following this course's revision guide, which is the best way to revise the effect size formulas?",
              options: [
                "Copy the formulas out neatly three times in a row, checking each copy against the lesson notes",
                "Highlight the formulas in the lesson and colour-code each part",
                "Reread the whole lesson several times on the same evening until the formulas feel familiar",
                "Write them from memory on a blank page, check against the lesson, and repeat after a few days",
              ],
              answer: 3,
              feedback: [
                "Copying is closer to rereading than to retrieval, and massing it in one sitting reduces its benefit.",
                "Highlighting is passive and does little to test recall.",
                "Massed rereading feels fluent but tends to produce weaker long-term retention.",
                "Correct: retrieval with feedback, spaced over time, produces more durable learning than rereading.",
              ],
              explain: "The revision guide applies retrieval practice and spacing, two of the best-supported strategies in learning science.",
            },
          ],
          takeaways: [
            "Impact claims rest on a credible counterfactual, sound measures and effect sizes read with their uncertainty and context.",
            "Implementation, cost and scale matter alongside impact, and decisions under uncertainty can still be principled.",
            "Revise with spaced retrieval: answer the prompts from memory, check, and return to them over the following weeks.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "In a fictional pilot, tutored pupils gained 6.0 points and matched comparison pupils gained 3.6 points on a standardised test. The pooled pre-test SD was 8.0.",
            prompt: "What is the standardised difference in gains?",
            options: ["0.30", "0.45", "2.4", "0.75"],
            answer: 0,
            feedback: [
              "Correct: (6.0 − 3.6) / 8.0 = 2.4 / 8.0 = 0.30.",
              "That divides the comparison gain by the SD and ignores the tutored group.",
              "That is the raw difference in gains, not standardised.",
              "That divides the tutored gain by the SD and ignores the comparison group.",
            ],
            explain: "Subtract the comparison gain from the tutored gain, then divide by the chosen SD: 2.4 / 8.0 = 0.30.",
          },
          {
            type: "single",
            prompt: "In the Brookside case study, why might matching on autumn reading scores still leave the estimate biased upwards?",
            options: [
              "Matching always biases estimates downwards, so the true effect is probably larger still",
              "The standardised test was written by the programme team, so it favours exactly what the tutors taught",
              "Staff may have picked pupils likely to benefit, an unmeasured difference matching cannot balance",
              "Too many sessions were delivered, giving tutored pupils much more teaching time than had been planned",
            ],
            answer: 2,
            feedback: [
              "Matching does not systematically bias downwards; the concern is residual selection.",
              "The primary outcome was standardised; the programme's own test was secondary.",
              "Correct: selection on unmeasured factors survives matching on measured ones.",
              "Delivery was 80%, not excessive, and dose does not bias the comparison upwards.",
            ],
            explain: "Matching balances only what was measured. Nomination by staff is a plausible unmeasured selection factor.",
          },
          {
            type: "multi",
            prompt: "Which factors should influence a decision after an imprecise but positive pilot? Select all that apply.",
            options: [
              "Whether the point estimate alone is above 0.2",
              "The strength of external evidence for the approach",
              "The full range of the confidence interval",
              "The cost and reversibility of continuing",
            ],
            answers: [1, 2, 3],
            feedback: [
              "A single threshold ignores uncertainty, cost and context.",
              "Correct: strong prior evidence makes a positive local result more credible.",
              "Correct: ask what you would decide at each end of the plausible range.",
              "Correct: cheap, reversible decisions need less certainty.",
            ],
            explain: "Decisions under uncertainty weigh the interval, prior evidence, cost and reversibility together.",
          },
          {
            type: "fill",
            prompt: "A pre-specified statement of what you will do for each pattern of results is called a decision ____.",
            accept: ["rule", "rules"],
            explain: "Decision rules protect the interpretation of results from wishful thinking.",
          },
          {
            type: "scenario",
            scenario: "A fictional programme costs £60 per pupil. A pilot estimates its effect at 0.30 on a local standardiser and 0.15 on the national SD.",
            prompt: "What is the cost per 0.1 SD on each standardiser?",
            options: [
              "£20 on both, because the cost per pupil is the same whichever SD is used",
              "£20 on the local standardiser and £40 on the national one",
              "£180 on the local standardiser and £90 on the national one",
              "£6 on both standardisers, since the £60 cost is the same",
            ],
            answer: 1,
            feedback: [
              "The cost is the same, but the effect differs, so the ratio differs.",
              "Correct: £60 / 3 = £20 and £60 / 1.5 = £40. The standardiser changes the cost-effectiveness too.",
              "Those multiply instead of divide.",
              "That divides by 10 without using the effect size.",
            ],
            explain: "Cost per 0.1 SD = cost / (effect × 10). Because the effect depends on the standardiser, so does the ratio.",
          },
          {
            type: "short",
            prompt: "A colleague says: \"The pilot's confidence interval includes zero, so we should drop the programme.\" Write a short reply using ideas from this course.",
            modelAnswer: "An interval that includes zero means the pilot was too imprecise to rule out no effect, not that the programme has no effect; absence of evidence is not evidence of absence. The interval also includes worthwhile positive effects. Before deciding, weigh the external evidence for the approach, its cost and how easily the decision can be reversed, and consider continuing with a stronger design, such as a randomised waitlist with a pre-set primary outcome and decision rule, so that next year's evidence is clearer.",
            keyPoints: [
              "An interval including zero shows imprecision, not proof of no effect",
              "The interval also includes meaningful positive effects",
              "Weigh prior evidence, cost and reversibility",
              "Propose a stronger next evaluation with pre-set rules",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Evaluation plan and report: from logic model to decision",
    brief: `In this capstone you act as the evaluator for a learning intervention. You will write an evaluation plan for a real or realistic intervention of your choice, then analyse a provided synthetic dataset and write a decision-oriented report on it. The two parts practise the whole course: framing questions, choosing a design, specifying measures, computing effect sizes with their uncertainty and making an honest recommendation.

## Part 1: your own evaluation plan

Choose an intervention you know or can realistically imagine: a tutoring scheme, a feedback routine, a coaching programme, an online practice tool or a workplace course. Write a plan that someone else could carry out. It should include a logic model, evaluation questions, a design with a justified counterfactual, measures with one primary outcome, a sample size estimate, an analysis plan, ethical arrangements and decision rules.

## Part 2: analyse the Northgate numeracy pilot (synthetic data)

**All data below are fictional and were created for this capstone.**

Northgate Community College, a fictional college, runs an evening numeracy course for adults. Its tutor piloted **weekly low-stakes retrieval quizzes with feedback** as homework, compared with the **usual homework**, which was reviewing worked examples from class.

- **Allocation:** the 26 learners in one cohort were **individually randomised**, 13 to each condition, by drawing names. Both groups attended the same weekly class with the same tutor; only the homework differed.
- **Measures:** a pre-test in week 1 and a post-test in week 11. Both are versions of a 40-mark numeracy test **written by the course team**, not a standardised test, and both were marked by the tutor.
- **Attrition:** learner C13 left the course in week 6 and has no post-test.
- **Implementation:** quiz-group learners completed a median of 8 of 10 weekly quizzes.
- **Cost:** the tutor spent 6 hours preparing quizzes and feedback, valued at £30 an hour, plus £26 of printing. That is £206 in total, or about £15.85 per quiz-group learner.
- **Pre-specified primary analysis:** the difference in **post-test** means, standardised by the **pooled post-test SD** of the learners analysed (Cohen's d, with Hedges' g and an approximate 95% confidence interval). The difference in gains standardised by the pooled **pre-test** SD is a pre-specified sensitivity analysis.

| Learner | Group | Pre-test (/40) | Post-test (/40) |
|---|---|---|---|
| T01 | Quizzes | 14 | 20 |
| T02 | Quizzes | 22 | 31 |
| T03 | Quizzes | 17 | 20 |
| T04 | Quizzes | 25 | 33 |
| T05 | Quizzes | 12 | 16 |
| T06 | Quizzes | 19 | 30 |
| T07 | Quizzes | 21 | 23 |
| T08 | Quizzes | 16 | 23 |
| T09 | Quizzes | 23 | 35 |
| T10 | Quizzes | 18 | 23 |
| T11 | Quizzes | 15 | 16 |
| T12 | Quizzes | 20 | 30 |
| T13 | Quizzes | 24 | 30 |
| C01 | Usual homework | 16 | 20 |
| C02 | Usual homework | 23 | 29 |
| C03 | Usual homework | 19 | 19 |
| C04 | Usual homework | 26 | 31 |
| C05 | Usual homework | 13 | 15 |
| C06 | Usual homework | 20 | 27 |
| C07 | Usual homework | 22 | 21 |
| C08 | Usual homework | 18 | 21 |
| C09 | Usual homework | 24 | 32 |
| C10 | Usual homework | 17 | 18 |
| C11 | Usual homework | 21 | 27 |
| C12 | Usual homework | 15 | 19 |
| C13 | Usual homework | 11 | missing |
Analyse the data with the methods from Modules 4 and 7, by hand, in a spreadsheet or with your own JavaScript functions from the code exercises. Handle C13 transparently: report the participant flow and analyse the 25 learners with both scores, noting C13's pre-test score.

Then write a report of about 1,500 to 2,500 words for the college's curriculum committee. It should cover the question and decision, design and participant flow, descriptive statistics, the primary effect with its interval, the sensitivity analysis, implementation and cost, threats to validity with their likely direction, how far benchmarks such as Kraft's (2020) apply given the outcome measure, and a clear recommendation with a next-step evaluation design and decision rules.`,
    requirements: [
      "A logic model for your own intervention with inputs, activities, outputs, short-term and long-term outcomes, and the assumptions behind each link",
      "Evaluation questions covering impact, implementation and cost, each naming population, comparison, outcome and the decision it informs",
      "A design with a justified counterfactual, one pre-specified primary outcome, a sample size estimate using n ≈ 2 × ((1.96 + 0.84)/d)² (for a cluster design, multiplied by the design effect 1 + (m − 1) × ICC, stating the ICC assumed), and an ethics and data plan",
      "Correct descriptive statistics, Cohen's d, Hedges' g and an approximate 95% confidence interval for the Northgate primary analysis, plus the pre-specified sensitivity analysis",
      "A decision-oriented report that states the effect with its uncertainty, reports participant flow, explains threats to validity and their likely direction, and makes a justified recommendation",
    ],
    milestones: [
      {
        id: "logic-model-and-questions",
        title: "Logic model and evaluation questions",
        description: "Choose your intervention and describe it in a paragraph: who it is for, what they receive, how often and from whom. Draw a logic model with inputs, activities, outputs, short-term and long-term outcomes. Write the theory of change for each arrow, naming its assumptions and the core components. Then write evaluation questions for impact, implementation and cost, each with the decision it informs. This takes about 120 minutes.",
        checks: [
          "The logic model separates outputs from outcomes",
          "Each arrow has at least one stated assumption",
          "Each question names population, intervention, comparison, outcome and decision",
        ],
      },
      {
        id: "design-and-counterfactual",
        title: "Design and counterfactual",
        description: "Choose the strongest feasible design for your intervention. Consider individual or cluster randomisation, a waitlist or phased roll-out, and only then quasi-experimental options. Justify your counterfactual, state the key assumption of your design and how you would check it, and list the main threats to validity with the direction each would push the estimate. Write the ethics and data plan: consent, fairness of allocation, power relationships, pseudonymisation, storage and retention. This takes about 120 minutes.",
        checks: [
          "The design is named and the counterfactual is explained in one or two sentences",
          "At least three threats to validity are listed with their likely direction",
          "The ethics plan addresses consent, fair allocation and data protection",
        ],
      },
      {
        id: "measures-and-analysis-plan",
        title: "Measures, sample size and analysis plan",
        description: "Specify one primary outcome and up to two secondary outcomes, saying whether each is proximal or distal and researcher-made or standardised, and when it will be measured. Describe how you will check reliability. Estimate the sample size per group for a realistic effect using n ≈ 2 × ((1.96 + 0.84)/d)², multiply it by the design effect if you allocate whole classes or schools, adjust it for expected attrition, and state whether the study is a pilot or a test of impact. Write the analysis plan and decision rules before looking at any data. This takes about 120 minutes.",
        checks: [
          "Exactly one primary outcome is named in advance",
          "The sample size calculation is shown and rounded up correctly, and a cluster design includes the design effect with the ICC assumed",
          "Decision rules state what will happen for positive, null and poorly implemented results",
        ],
      },
      {
        id: "analyse-northgate-data",
        title: "Analyse the Northgate dataset",
        description: "Record the participant flow for the Northgate pilot, including C13. Compute means, sample SDs (dividing by n − 1) and n for each group at pre-test and post-test, and the mean gain in each group. Compute the primary analysis: pooled post-test SD, Cohen's d, Hedges' g, the standard error and an approximate 95% confidence interval. Check your arithmetic a second way, for example by hand and in code. This takes about 180 minutes.",
        checks: [
          "Participant flow shows 13 allocated to each group and 13 and 12 analysed",
          "Group means and SDs match the test cases to two decimal places",
          "The primary d, g and interval are reported with the SD used",
        ],
      },
      {
        id: "sensitivity-and-uncertainty",
        title: "Sensitivity analysis and uncertainty",
        description: "Compute the pre-specified sensitivity analysis: the difference in mean gains divided by the pooled pre-test SD, with its approximate interval. Explain why it differs from the primary estimate, and why dividing by the SD of gain scores would give a much larger, non-comparable number. Estimate how many learners per group a future trial would need to detect an effect the size of the primary estimate, allowing for attrition like Northgate's. If your trial would allocate whole classes, also multiply by the design effect and state the ICC you assume. Compute the cost per learner and the cost per 0.1 SD, and say why that ratio is fragile here. This takes about 120 minutes.",
        checks: [
          "The sensitivity estimate and its interval are reported",
          "The difference between standardisers is explained with reference to Simpson (2017)",
          "A future sample size is calculated and adjusted for attrition, and for clustering if whole classes would be allocated",
        ],
      },
      {
        id: "decision-report",
        title: "Write the decision-oriented report",
        description: "Write the report for the curriculum committee using the structure from Module 7: question and decision, design and participant flow, results with uncertainty, sensitivity analysis, implementation and cost, threats to validity, and a recommendation. Explain why Kraft's (2020) benchmarks do not straightforwardly apply to a course-team test, and how Cheung and Slavin's (2016) findings affect your reading. End with a next-step design, its decision rules and a short summary a busy reader can trust. Then revise your own plan from Part 1 in light of what the analysis taught you. This takes about 180 minutes.",
        checks: [
          "The headline result is the pre-specified primary analysis with its interval",
          "The recommendation follows from the evidence and does not claim the quizzes work",
          "Limitations include the researcher-made, teacher-marked measure, small sample, attrition and contamination risk",
        ],
      },
    ],
    testCases: [
      {
        name: "Descriptive statistics",
        steps: "Compute post-test means, sample SDs and n for each group, using the 25 learners with both scores.",
        expected: "Quizzes: mean 25.38, SD 6.44, n 13. Usual homework: mean 23.25, SD 5.64, n 12. Pre-test means are 18.92 (SD 4.03) and 19.50 (SD 3.90).",
      },
      {
        name: "Primary effect size and interval",
        steps: "Compute the pooled post-test SD, Cohen's d, Hedges' g and an approximate 95% CI using SE ≈ √((n₁ + n₂)/(n₁n₂) + d²/(2(n₁ + n₂))).",
        expected: "Pooled SD about 6.07; d about 0.35; g about 0.34; SE about 0.40; 95% CI roughly −0.44 to 1.14.",
      },
      {
        name: "Sensitivity analysis",
        steps: "Compute each group's mean gain, the difference in gains and divide by the pooled pre-test SD; compute its approximate interval.",
        expected: "Gains 6.46 and 3.75; difference about 2.71; pooled pre-test SD about 3.97; standardised difference about 0.68 with a 95% CI of roughly −0.12 to 1.49. Dividing by the SD of the gains (pooled gain SD about 3.17) instead gives about 0.85, which is not comparable with effects standardised on score SDs.",
      },
      {
        name: "Participant flow and attrition",
        steps: "Report allocation and analysis numbers and how C13 is handled.",
        expected: "13 allocated to each group; 13 quiz and 12 usual-homework learners analysed; C13 (pre-test 11, the lowest in the cohort) is reported as missing, and the report notes that losing a low scorer from the comparison group could bias the estimate towards zero.",
      },
      {
        name: "Next-step sample size and conclusion",
        steps: "Use n ≈ 2 × ((1.96 + 0.84)/d)² with d = 0.35, adjust for about 1 in 13 learners leaving, and state the conclusion.",
        expected: "About 128 learners per group, or about 139 to allow for attrition, if learners are allocated individually. The conclusion states that the pilot is promising but inconclusive, and recommends a larger randomised evaluation, ideally with an independently written or standardised test and blind marking.",
      },
    ],
    rubric: [
      {
        criterion: "Logic model and evaluation questions",
        levels: {
          excellent: "The logic model is complete, separates outputs from outcomes, names core components and states testable assumptions for every link; questions cover impact, implementation and cost and each is tied to a decision.",
          proficient: "The logic model and questions are clear and mostly complete, with some assumptions or decisions left implicit.",
          developing: "The logic model mixes outputs and outcomes or omits stages; questions are vague or lack a comparison.",
        },
      },
      {
        criterion: "Design and counterfactual",
        levels: {
          excellent: "The design is the strongest feasible option, the counterfactual and key assumption are explicit, threats are listed with their direction, and ethics and data protection are thoroughly planned.",
          proficient: "The design is reasonable and justified, with most threats and ethical issues addressed.",
          developing: "The design lacks a credible comparison, or threats and ethics are largely missing.",
        },
      },
      {
        criterion: "Measurement and analysis plan",
        levels: {
          excellent: "One primary outcome is pre-specified with a clear rationale; reliability, timing and alignment are considered; the sample size calculation and decision rules are correct and honest about power.",
          proficient: "Measures and analysis are sensible, with a primary outcome and a sample size estimate, but some details are thin.",
          developing: "Several outcomes are treated as primary, or the sample size and analysis plan are missing or incorrect.",
        },
      },
      {
        criterion: "Accuracy of the Northgate analysis",
        levels: {
          excellent: "All statistics match the test cases, the standardiser is stated, the interval is reported, the sensitivity analysis is correct and the gain-SD trap is explained.",
          proficient: "The primary analysis is correct with minor slips elsewhere; the interval is reported.",
          developing: "Key statistics are wrong, the interval is missing, or the gain-score SD is used as the headline standardiser.",
        },
      },
      {
        criterion: "Interpretation, limitations and decision",
        levels: {
          excellent: "The report claims only what the evidence supports, explains why Kraft's benchmarks do not straightforwardly apply to a course-team test, weighs attrition, contamination, marking and precision, and makes a well-reasoned recommendation with a next-step design and decision rules.",
          proficient: "The conclusion is appropriately cautious and limitations are discussed, though some threats or the benchmark issue are underdeveloped.",
          developing: "The report overclaims, for example that the quizzes \"work\" or \"have a medium effect\", or ignores uncertainty and limitations.",
        },
      },
    ],
    estimatedMinutes: 840,
    stretch: [
      "Write a JavaScript function that computes the approximate confidence interval for d and use it to reproduce the Northgate primary and sensitivity intervals.",
      "Simulate the effect of C13's missing post-test by imputing a range of plausible scores and showing how much the primary estimate moves.",
      "Draft a one-page summary of your own Part 1 plan for a non-specialist audience, such as governors or a training budget holder.",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A fictional head of sixth form reports: \"Since we introduced mentoring, the pass rate rose from 78% to 85%, and students rated the mentors 4.8 out of 5.\"",
        prompt: "Which two gaps most weaken this as evidence of impact?",
        options: [
          "The pass rate is too distant from mentoring to move, and the ratings came from too few students",
          "The year groups may differ in size, and the ratings were collected before the exam results",
          "The pass rate should have been reported as a decimal, and the rating scale is too short",
          "There is no comparison for what would have happened anyway, and satisfaction is not evidence of learning",
        ],
        answer: 3,
        feedback: [
          "Pass rates and sample size are worth checking, but the claim fails first for lack of a comparison.",
          "These are minor next to the missing comparison, and satisfaction would not show learning whenever it was collected.",
          "Presentation format does not address whether mentoring caused the change.",
          "Correct: the claim lacks a counterfactual and treats reaction as if it were an outcome.",
        ],
        explain: "Modules 1 and 2: impact needs a comparison, and reaction is a different level of outcome from learning or results.",
      },
      {
        type: "single",
        prompt: "A fictional evaluation's outcome is an essay marked by two teachers, who give exactly the same mark on only half of the scripts. The rubric targets argument quality, which is what the intervention aims to improve. What is the main consequence for the evaluation?",
        options: [
          "Marker disagreement adds random error, widening uncertainty and making a real effect harder to detect",
          "Disagreement doesn't matter, because only group means are compared and errors cancel out",
          "The essay measures the wrong construct, so it should be swapped for a multiple-choice test",
          "Random marking error will inflate the effect size, making the intervention look more effective than it is",
        ],
        answer: 0,
        feedback: [
          "Correct: low inter-rater reliability adds noise, spreading scores, shrinking standardised effects and widening intervals. Moderation and a clearer rubric would help.",
          "Noise in individual marks also makes group means less precise.",
          "The rubric targets the right construct; the problem is consistency, which can be improved, not a total loss of validity.",
          "Random error spreads scores out, which tends to make standardised effects smaller, not larger.",
        ],
        explain: "Module 3: reliability limits precision. Unreliable marking makes real effects harder to see.",
      },
      {
        type: "scenario",
        scenario: "Before a new curriculum, a fictional trust's adopting schools had been rising by 3 points a year and its comparison schools by 1 point a year. In the adoption year, adopting schools rose 6 points and comparison schools rose 2.",
        prompt: "If the earlier gap in trends would have continued, what effect is left for the curriculum?",
        options: [
          "About 2 points: the 4-point difference in changes, less the 2-point gap the old trends predict",
          "About 4 points: subtracting the comparison change already removes the difference in earlier trends",
          "About 5 points: the adopting schools' 6-point rise, less the comparison schools' usual 1 point",
          "About 3 points: the adopting schools' 6-point rise, less their own usual 3 points a year",
        ],
        answer: 0,
        feedback: [
          "Correct: 6 − 2 = 4, but the old trends already predict a gap of 3 − 1 = 2, leaving about 2. That rests on an assumption you cannot test.",
          "A simple difference-in-differences assumes parallel trends. Here they were not parallel, so 4 includes part of the old gap.",
          "This uses the comparison schools' past rather than their adoption year, and ignores the adopting schools' faster trend.",
          "This ignores the comparison schools, which rose 1 point more than usual that year, so some change affected everyone.",
        ],
        explain: "Module 2: check pre-trends first. When they diverge, the simple estimate is biased, and any trend adjustment is an assumption to state.",
      },
      {
        type: "scenario",
        scenario: "A fictional trial of a feedback programme found no difference between groups. Logs show pupils received a median of 10 of 30 planned sessions, and observers found that the core step, pupils acting on feedback, was usually skipped.",
        prompt: "What is the most defensible next step?",
        options: [
          "Protect session time and restore the core step, then evaluate again before judging the idea",
          "Compare pupils who attended many sessions with those who attended few to estimate the true effect",
          "Conclude that the programme does not work and stop funding it, as the trial found no difference",
          "Scale the programme up, because sessions did take place and so pupils received some benefit",
        ],
        answer: 0,
        feedback: [
          "Correct: with a third of the dose and a missing core component, the idea has not been fairly tested.",
          "Attendance is not randomly assigned, so that comparison is confounded, for example by motivation.",
          "A null result from such weak delivery says little about the programme as designed.",
          "Delivering some sessions is an output, not evidence of benefit.",
        ],
        explain: "Module 6: fidelity data, especially dose and core components, change how you read a null result.",
      },
      {
        type: "scenario",
        scenario: "A fictional school takes the 30 pupils with the lowest spring writing scores and randomly gives 15 of them a summer booster. In September the booster group averages 10 points higher than in spring, and the other 15 average 7 points higher.",
        prompt: "What is the best estimate of what the booster added?",
        options: [
          "About 10 points, because random allocation means the booster group's whole rise is causal",
          "About 3 points, because the other group shows what such pupils gain without the booster",
          "About 17 points, because both groups were low scorers and their rises should be combined",
          "No estimate is possible, because a rise in both groups means regression to the mean explains all of it",
        ],
        answer: 1,
        feedback: [
          "Randomisation makes the groups comparable. The causal estimate is the difference between them, not one group's rise.",
          "Correct: 10 − 7 = 3. Both groups share regression to the mean and ordinary summer change, so subtracting removes them on average. With 15 per group it is very imprecise.",
          "Adding the rises has no meaning: the second group is the counterfactual and is subtracted.",
          "Both groups can rise for shared reasons while the booster still adds something: the gap between them estimates it.",
        ],
        explain: "Module 3: a comparison group selected the same way shows how much of the rise would have happened anyway.",
      },
      {
        type: "single",
        prompt: "Why are effects measured on researcher-made tests not directly comparable with effects on standardised tests?",
        options: [
          "Researcher-made tests are usually less reliable, and unreliability inflates the effects they show",
          "Standardised tests are too broad to register the effect of any one classroom intervention",
          "Researcher-made tests are scored on their own scales, which cannot be converted to a common unit",
          "Researcher-made tests are usually aligned to the intervention, so they often show larger effects",
        ],
        answer: 3,
        feedback: [
          "They can be reliable, and random error tends to shrink standardised effects. The issue is alignment.",
          "Standardised tests detect effects, though usually smaller ones.",
          "Scale is irrelevant once effects are standardised; the issue is what is measured.",
          "Correct: this is the pattern Cheung and Slavin (2016) report.",
        ],
        explain: "Module 3: measure type shapes effect size, so compare like with like.",
      },
      {
        type: "fill",
        prompt: "A fictional study reports means of 62 and 57 with a pooled SD of 10. Cohen's d is ____ (give two decimal places).",
        accept: ["0.50", "0.5", ".50", ".5"],
        explain: "(62 − 57) / 10 = 0.50.",
      },
      {
        type: "scenario",
        scenario: "A fictional school-randomised trial in 70 schools reports an effect of 0.09 on a standardised maths test, with a 95% CI from 0.01 to 0.17. The programme costs £5 per pupil.",
        prompt: "Which interpretation is best?",
        options: [
          "A medium effect by Kraft's benchmarks, estimated with reasonable precision, at very low cost",
          "An uninterpretable result, because the confidence interval is not exactly symmetrical",
          "A large effect, because the interval excludes zero and the trial included 70 schools",
          "A trivial effect, because it falls below Cohen's 0.2, the usual threshold for a small effect",
        ],
        answer: 0,
        feedback: [
          "Correct: 0.05 to under 0.20 is medium for causal studies with standardised achievement outcomes, and cost strengthens the case.",
          "The interval is fine to interpret.",
          "Excluding zero concerns certainty, not size.",
          "Cohen's labels were rough defaults, not benchmarks for school trials.",
        ],
        explain: "Module 4: use benchmarks that match the study type, alongside precision and cost (Kraft, 2020).",
      },
      {
        type: "scenario",
        scenario: "A fictional internal report says: \"Students who completed the revision programme scored d = 0.62 higher than the comparison group.\" It does not say how many students were allocated to each group, how many were analysed, or why any were missing.",
        prompt: "What should the report add before anyone relies on it?",
        options: [
          "A longer review of the published literature on revision programmes, to set the result in context",
          "The effect size to three decimal places, so readers can see exactly how large it is",
          "Students' satisfaction ratings for the programme, to show that those who completed it valued it",
          "The participant flow: how many were allocated and analysed in each group, and why any were missing",
        ],
        answer: 3,
        feedback: [
          "Background reading doesn't address who was included in this analysis.",
          "Extra decimal places add false precision, not credibility.",
          "Satisfaction is a different level of outcome and says nothing about bias in the comparison.",
          "Correct: \"students who completed\" hints at attrition, and without the flow readers cannot judge bias or precision.",
        ],
        explain: "Module 7: a short report must show participant flow alongside the effect and its interval.",
      },
      {
        type: "scenario",
        scenario: "A fictional meta-analysis of a strategy reports 0.44 overall: 0.55 across 30 studies using researcher-made tests and 0.12 across 10 studies using standardised tests. Your school will judge success by a national exam.",
        prompt: "Which figure is the better starting expectation?",
        options: [
          "About 0.12, because those studies used the kind of outcome your school will judge success by",
          "About 0.44, because the overall figure draws on all 40 studies and so is the most precise guide",
          "About 0.55, because that subgroup has three times as many studies behind it as the other",
          "About 0.34, because the midpoint of the two subgroup figures balances both kinds of test",
        ],
        answer: 0,
        feedback: [
          "Correct: match the evidence to your outcome. Still check the size and quality of those 10 studies.",
          "More studies can narrow the interval around an average that answers a different question.",
          "The number of studies does not make researcher-made tests behave like a national exam.",
          "A midpoint has no basis. It still gives half its weight to an outcome unlike yours.",
        ],
        explain: "Module 5: a pooled average mixes outcome types, so look at the subgroup closest to the decision you face.",
      },
      {
        type: "multi",
        prompt: "Which of these would you expect to inflate an intervention's estimated effect? Select all that apply.",
        options: [
          "The weakest pupils drop out of the comparison group but not the intervention group",
          "A two-week study with an exciting new tool and no follow-up",
          "Comparison teachers borrow the intervention's materials",
          "Teachers who volunteered are compared with teachers who did not",
          "Analysing every pupil in the group they were allocated to",
        ],
        answers: [1, 3],
        feedback: [
          "Losing its weakest pupils flatters the comparison group's average, so the estimate shrinks. It would be inflated if they left the intervention group.",
          "Correct: novelty can boost short-term results.",
          "Contamination usually shrinks the measured difference, so it deflates rather than inflates.",
          "Correct: volunteers often differ in ways that also improve outcomes.",
          "Intention-to-treat analysis keeps the randomised comparison intact. If anything it gives a smaller estimate than analysing only attenders.",
        ],
        explain: "Module 5: reason about the direction of each threat. Novelty and volunteer comparisons flatter the intervention; contamination and intention-to-treat analysis do not. Attrition can push either way, depending on who leaves which group.",
      },
      {
        type: "scenario",
        scenario: "A fictional pilot with low-attaining pupils finds a difference in gains of 3 points. The pooled pre-test SD in this selected sample is 6, the test's national SD is 15, and the SD of the gain scores is 3.",
        prompt: "Which effect size is most defensible for comparison with trials that standardise on the national SD?",
        options: [
          "0.20, using the national SD, because the local sample is narrower and gain-score SDs are not comparable",
          "0.50, using the local SD, because it describes the spread of the pupils who actually took part",
          "1.00, using the gain-score SD, because gains are what the intervention actually changed",
          "0.33, adding the sample and gain-score SDs, because that uses both sources of information",
        ],
        answer: 0,
        feedback: [
          "Correct: 3 / 15 = 0.20 matches the comparison trials' standardiser. The local 0.50 is still worth reporting, clearly labelled.",
          "3 / 6 = 0.50 is a legitimate local figure, but a selected sample's smaller SD makes it larger than a nationally standardised effect.",
          "3 / 3 = 1.00 uses a much smaller SD, so it is inflated and not comparable.",
          "3 / (6 + 3) mixes two standardisers and matches no recognised effect size.",
        ],
        explain: "Module 8: the standardiser changes the effect size, so match it to the comparison you want to make (Simpson, 2017).",
      },
      {
        type: "scenario",
        scenario: "A fictional school has £8,000 to spend. Programme P costs £40 per pupil with an effect of 0.10. Programme Q costs £160 per pupil with an effect of 0.25. Both are fictional, comparably evaluated, and 200 pupils could benefit.",
        prompt: "Which gives the larger total gain (pupils reached × effect), and what else should you weigh?",
        options: [
          "Q, with a total of 25, because each funded pupil gains more; also check how long the gain lasts",
          "Neither, as both total 20, because Q's larger effect offsets its cost; also check staff workload",
          "P, with a total of 20 against 12.5; also ask whether some pupils need the larger gain Q offers",
          "P, with a total of 20 against 5; also ask whether Q's higher price signals better delivery",
        ],
        answer: 2,
        feedback: [
          "£8,000 buys Q for 50 pupils, not 100, so its total is 50 × 0.25 = 12.5.",
          "Q would have to reach 80 pupils to total 20, and £8,000 buys 50 places.",
          "Correct: £40 buys 200 places (200 × 0.10 = 20) and £160 buys 50 (50 × 0.25 = 12.5). Who most needs the gain still matters.",
          "Q reaches 50 pupils, giving 12.5, not 5. Price is not evidence of better delivery.",
        ],
        explain: "Module 6: turn a budget into places, then multiply by the effect. This assumes effects hold at this scale, and it does not settle who should be served.",
      },
      {
        type: "fill",
        prompt: "Analysing every participant in the group they were randomly allocated to, whatever they actually received, is called intention-to-____ analysis.",
        accept: ["treat"],
        explain: "Module 2: intention-to-treat analysis keeps everyone in their allocated group and so preserves the randomised comparison.",
      },
      {
        type: "short",
        prompt: "A college can fund a promising small-group tutoring programme for only half of its 80 eligible students this year, and all of them next year. Describe an evaluation design, an ethical safeguard and a decision rule you would set in advance.",
        modelAnswer: "Use a randomised waitlist: randomly allocate 40 eligible students to tutoring this year and 40 to next year, comparing them on a pre-specified primary outcome, ideally a standardised or independently set test marked without knowledge of group, measured at the end of this year, adjusting for a pre-test and analysing by intention-to-treat. Ethically, everyone receives tutoring by next year, consent and information are handled by someone other than the students' own tutors, and data are pseudonymised and stored securely. A decision rule might be: if the effect is positive and at least 70% of sessions are delivered, continue and extend; if delivery is below 50%, fix delivery before judging impact; if the effect is near zero with good delivery and a reasonably precise estimate, reconsider the programme.",
        keyPoints: [
          "Randomised waitlist allocation of eligible students",
          "A pre-specified primary outcome, ideally independent, with pre-test adjustment and intention-to-treat",
          "Ethical safeguards: everyone eventually receives tutoring, voluntary consent, data protection",
          "A decision rule covering positive, null and poorly implemented results",
        ],
      },
    ],
  },
};
