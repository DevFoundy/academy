export default {
  id: "healthy-participation-metrics",
  version: 1,
  status: "published",
  code: "DFA-0798",
  track: "Learning Community Leadership",
  title: "Healthy Participation Metrics",
  subtitle: "Measure what matters in a learning community, responsibly",
  summary:
    "Judge a learning community by the learning and wellbeing it supports, not by screen time. Choose meaningful indicators, collect data ethically, analyse it soundly, spot unhealthy participation and report honestly to the people it describes.",
  description: `Most community platforms will happily tell you how many messages were posted, how long people stayed and how many logged in yesterday. None of those numbers says whether anyone learned something, felt they belonged, or is quietly burning out. Worse, when activity numbers become targets, communities start optimising for them: more notifications, more streaks, more pressure, and less of the slow, uneven work that learning actually involves.

This course is about measuring a learning community well. You will start with what success means, using logic models and theories of change to connect what you do with the outcomes you hope for. You will look hard at engagement metrics, Goodhart's law and the attention economy, then choose a small, balanced set of indicators covering learning, belonging, progression, newcomer retention, contribution diversity and wellbeing.

The middle of the course is practical and technical. You will plan for consent, data minimisation and small-group suppression; design surveys and interviews that people can answer honestly; and analyse participation data with cohort tables, rates rather than raw counts, and distributions rather than single averages. Six optional JavaScript coding extensions let you build these analyses yourself; each also gives a no-code route with small synthetic data, so you can complete the course without programming. If you take the coding route and your JavaScript is rusty, [JavaScript Fundamentals](#/course/javascript-fundamentals) is good preparation. Illustrative case studies show where Simpson's paradox and survivorship bias catch out careful people.

The last part turns evidence into care and action: recognising burnout, overload and silent drop-off, reporting with honest uncertainty, sharing findings back with the community and running small pilots. The capstone is a measurement framework and pilot analysis for a real community, or a clearly labelled synthetic one, shared back with the people it is about.`,
  school: "education",
  level: "advanced",
  audience:
    "Organisers, community managers, educators, programme leads and open-source maintainers who want to evaluate a learning community by its outcomes, using data ethically and honestly.",
  updated: "2026-12",
  tags: [
    "community analytics",
    "metrics",
    "evaluation",
    "logic model",
    "theory of change",
    "goodhart's law",
    "indicators",
    "data ethics",
    "privacy",
    "survey design",
    "cohort analysis",
    "simpson's paradox",
    "survivorship bias",
    "burnout",
    "sustainable participation",
    "javascript",
    "dfa-0798",
    "learning community leadership",
  ],
  skills: [
    "Define success for a learning community in terms of learning and wellbeing outcomes, using a logic model",
    "Recognise how engagement metrics mislead, and apply Goodhart's law to your own measures",
    "Choose and precisely define a balanced set of participation indicators",
    "Plan consent, data minimisation and small-group suppression before collecting data",
    "Design surveys and interviews and combine them in a mixed-methods approach",
    "Analyse cohorts, rates, distributions and concentration in JavaScript while avoiding Simpson's paradox and survivorship bias",
    "Spot signals of burnout, overload and silent drop-off and respond humanely",
    "Report findings honestly, with uncertainty, and share them back with the community",
  ],
  objectives: [
    "Build a logic model and theory of change that connect a community's activities to the learning and wellbeing outcomes it hopes for",
    "Explain how engagement metrics, Goodhart's law and attention-economy design can distort a learning community, and choose measures that resist this",
    "Write precise indicator definitions, with numerators, denominators, data sources and limits, for a balanced indicator set",
    "Produce a data ethics plan covering consent, data minimisation, anonymity, aggregation thresholds and access",
    "Design a short survey and interview guide, and analyse participation data using cohorts, rates and distributions",
    "Identify signals of unhealthy participation and plan humane, non-surveillant responses",
    "Write an honest report with uncertainty, share it back with the community, and use a small pilot to decide what to change",
  ],
  prerequisites: {
    courses: ["community-challenge-design"],
    knowledge: [
      "Experience of running, organising or helping lead a learning community, club, cohort or project",
      "Only for the six optional coding extensions: JavaScript functions, arrays and objects, map, filter, reduce and some, Set, Object.values, spread syntax and sort with a comparator. Each extension also has a no-code route, so you can complete the course without programming",
      "Comfort with percentages and simple averages; no statistics background is needed",
    ],
  },
  resources: [
    { title: "Goodhart's law (Wikipedia)", url: "https://en.wikipedia.org/wiki/Goodhart%27s_law", note: "The idea that a measure used as a target stops being a good measure, with its history and related laws" },
    { title: "Logic model (Wikipedia)", url: "https://en.wikipedia.org/wiki/Logic_model", note: "Overview of logic models as used in programme planning and evaluation" },
    { title: "Theory of change (Wikipedia)", url: "https://en.wikipedia.org/wiki/Theory_of_change", note: "How theories of change map the causal pathway from activities to long-term goals" },
    { title: "Cohort analysis (Wikipedia)", url: "https://en.wikipedia.org/wiki/Cohort_analysis", note: "Grouping people by a shared starting point to compare how they change over time" },
    { title: "Simpson's paradox (Wikipedia)", url: "https://en.wikipedia.org/wiki/Simpson%27s_paradox", note: "How a trend in every group can reverse when the groups are combined, with classic examples" },
    { title: "Survivorship bias (Wikipedia)", url: "https://en.wikipedia.org/wiki/Survivorship_bias", note: "The error of drawing conclusions only from the people or things that made it through a selection process" },
    { title: "Data minimization (Wikipedia)", url: "https://en.wikipedia.org/wiki/Data_minimization", note: "The principle of collecting and keeping only the personal data you need for a stated purpose" },
    { title: "Informed consent (Wikipedia)", url: "https://en.wikipedia.org/wiki/Informed_consent", note: "Background on what makes consent informed and voluntary, mainly from research and healthcare" },
    { title: "Likert scale (Wikipedia)", url: "https://en.wikipedia.org/wiki/Likert_scale", note: "How Likert items and scales work, and their common pitfalls" },
    { title: "Multimethodology, including mixed methods (Wikipedia)", url: "https://en.wikipedia.org/wiki/Mixed_methods", note: "Combining quantitative and qualitative evidence in one study" },
    { title: "Open Source Metrics (Open Source Guides)", url: "https://opensource.guide/metrics/", note: "Practical advice on what to measure in an open-source project and how to use it" },
    { title: "CHAOSS", url: "https://chaoss.community/", note: "A Linux Foundation project developing open metrics and models for open-source community health" },
    { title: "Occupational burnout (Wikipedia)", url: "https://en.wikipedia.org/wiki/Occupational_burnout", note: "Background on burnout, its common descriptions and how it is recognised" },
  ],
  glossary: [
    { term: "Activity metric", definition: "A count of what people do on a platform or in a community, such as posts, logins, minutes online or attendance." },
    { term: "Output", definition: "Something a community produces or delivers, such as sessions run, guides published or mentoring pairs matched." },
    { term: "Outcome", definition: "A change in people that the community hopes to contribute to, such as new skills, confidence, belonging, progression or wellbeing." },
    { term: "Logic model", definition: "A one-page map linking a programme's inputs and activities to its outputs and its short-, medium- and long-term outcomes." },
    { term: "Theory of change", definition: "An explicit account of how and why a set of activities is expected to lead to a goal, including the preconditions and assumptions along the way." },
    { term: "Indicator", definition: "A specific, defined measure used as evidence about an outcome, with a stated numerator, denominator, data source and time period." },
    { term: "Goodhart's law", definition: "The observation, usually paraphrased as \"when a measure becomes a target, it ceases to be a good measure\", that people adapt to targets in ways that break the link between measure and goal." },
    { term: "Vanity metric", definition: "A number that looks impressive and usually goes up, but does not help you understand outcomes or make decisions." },
    { term: "Informed consent", definition: "Agreement given freely by someone who understands what data will be collected, why, who will see it and how to say no or withdraw." },
    { term: "Data minimisation", definition: "Collecting and keeping only the personal data you genuinely need for a stated purpose, and no more." },
    { term: "Pseudonymisation", definition: "Replacing names or other direct identifiers with codes. The data can still be linked back to people, so it is still personal data." },
    { term: "Aggregation threshold", definition: "A minimum group size below which results are suppressed or combined, so that individuals cannot be identified from published figures." },
    { term: "Likert item", definition: "A survey statement answered on an ordered agreement scale, such as from \"strongly disagree\" to \"strongly agree\"." },
    { term: "Non-response bias", definition: "Distortion that arises when the people who answer a survey differ in important ways from the people who do not." },
    { term: "Mixed methods", definition: "An approach that combines quantitative data, such as counts and survey scales, with qualitative data, such as interviews and open comments." },
    { term: "Cohort", definition: "A group of people who share a starting point, such as everyone who joined in the same month." },
    { term: "Simpson's paradox", definition: "A pattern in which a trend that appears within every group reverses or disappears when the groups are combined." },
    { term: "Survivorship bias", definition: "Drawing conclusions only from the people who stayed or succeeded, while ignoring those who left or failed." },
    { term: "Contribution concentration", definition: "How unevenly contributions are spread across people, for example the share of all contributions made by the most active few." },
    { term: "Burnout", definition: "A state of exhaustion, growing detachment and reduced effectiveness linked to prolonged, unmanaged demands, often seen in heavily relied-on volunteers." },
    { term: "Pilot", definition: "A small, time-limited trial of a change or a data collection method, run to learn before committing to it at full scale." },
  ],
  modules: [
    {
      id: "what-success-means",
      title: "What success means for a learning community",
      summary: "Separate outcomes from activity, map how your community's work is meant to lead to change with a logic model, and surface the assumptions in your theory of change.",
      lessons: [
        {
          id: "outcomes-not-activity",
          title: "Outcomes, not activity",
          objectives: [
            "Distinguish activity metrics, outputs and outcomes in a learning community",
            "Explain why activity is tempting to measure and why it is ambiguous evidence of success",
            "Write outcome statements that describe a change in people",
          ],
          body: `Imagine a dashboard that says your community's chat had far more messages this month than last. Is the community healthier? You cannot tell. The extra messages might be newcomers helping each other, or a confusing change to the course materials that left everyone stuck. They might be one heated argument. A number that goes up is not, by itself, good news.

This course starts from a simple position: a learning community exists to help people learn and to be a good place to do it. Success means changes in people, such as new skills, confidence, belonging, progression and wellbeing, not the volume of clicks those people produce along the way.

## Activity, outputs and outcomes

It helps to separate three kinds of thing you could count.

| Kind | What it describes | Examples in a learning community |
|---|---|---|
| Activity | What people do, often recorded automatically by a platform | Messages posted, logins, minutes online, attendance, reactions |
| Output | What the community produces or delivers | Sessions run, study guides published, mentoring pairs matched, questions answered |
| Outcome | A change in people that you hope to contribute to | A learner can now debug their own code; a newcomer feels they belong; a member goes on to mentor others |

Activities and outputs are about the community's machinery. Outcomes are about its purpose. A study group can run every session on time (a strong output) while its members learn little and feel anxious (weak outcomes). The reverse is also possible: a quiet group with modest numbers can be changing lives.

## Why activity is so tempting

Activity numbers are easy. Platforms collect them for free, they update daily, and they often rise as a community grows, which feels like progress. They are also comparable: "more messages than last month" needs no judgement.

But activity is ambiguous evidence. Long time on a platform can mean deep engagement or being lost. A spike in questions can mean curiosity or bad instructions. Low posting can mean disengagement, or a group of people quietly reading and learning, which the course [Welcoming New Learners](#/course/welcoming-new-learners) treats as a legitimate way to take part. If you cannot say whether a number going up is good or bad without more context, it is not a measure of success.

## What outcomes look like

Outcomes in learning communities usually fall into a few families:

- **Learning.** Members can do things they could not do before, or understand ideas more deeply.
- **Confidence and agency.** Members feel more able to tackle problems and ask for help.
- **Belonging.** Members feel accepted, valued and able to take part as themselves.
- **Progression.** Members move along paths they care about: from newcomer to contributor, from learner to mentor, or on to further study or work.
- **Wellbeing.** Participation is sustainable rather than exhausting, for members and for the volunteers who keep things running.

Notice the word *contribute*. Outcomes belong to people, and people's lives have many influences. Your community rarely causes an outcome alone. Evaluators often describe this as looking for **contribution** rather than **attribution**: asking whether your community plausibly helped, and how, rather than claiming full credit.

## Activity still has a place

None of this means throwing activity data away. Activity is useful context and a diagnostic. Attendance tells you who you reached, which matters because nobody can benefit from a session they never attended. A sudden drop in posts might prompt a useful question. The rule is to treat activity as a *means*, a clue to investigate, and never as the goal you report as success.

:::example Illustrative scenario: Nadia's busy forum
Nadia, a fictional programme lead, runs an online forum for adults retraining as data analysts. Her monthly report to the funder leads with total posts, which have doubled since spring. A volunteer moderator points out that most of the new posts are in one thread, where learners are trying to install the same tool and failing.

Nadia rewrites her report around three outcome statements: learners can clean and summarise a real dataset by week six; learners feel able to ask for help; learners who finish go on to apply for roles or further study. For each one she lists the evidence she has and the evidence she lacks. The post count moves to a short "context" section, alongside a note about the installation problem, which the team fixes.
:::

## Template: outcome statement

\`\`\`text
Outcome statement
Who:            [which members, e.g. "newcomers in their first term"]
Change:         [what will be different for them, e.g. "can explain their code to a peer"]
By when:        [a time frame, e.g. "by the end of week eight"]
Why it matters: [link to the community's purpose]
Evidence we could use:     [e.g. peer explanation in a showcase, self-rating, mentor notes]
Activity that is NOT this outcome: [e.g. "attended six sessions"]
\`\`\`

## Common mistakes

- **Reporting outputs as outcomes.** "We ran twelve workshops" describes what you delivered, not what changed for anyone. Keep it, but label it as an output.
- **Treating all activity growth as good.** Ask what would have to be true for the increase to be good news, and check.
- **Claiming sole credit.** Learners change for many reasons. Describe your community's plausible contribution, not attribution.
- **Writing vague outcomes.** "Learners are engaged" is not a change in people. "Learners can find and fix a bug in a short script" is.

:::key Measure the purpose, not the machinery
A learning community succeeds when people learn and thrive. Count activity as context, report outputs honestly, and define success as outcomes in people.
:::`,
          keyTerms: [
            { term: "Activity metric", definition: "A count of what people do, such as posts, logins, minutes online or attendance." },
            { term: "Output", definition: "Something the community produces or delivers, such as sessions run or guides published." },
            { term: "Outcome", definition: "A change in people, such as new skills, confidence, belonging, progression or wellbeing." },
            { term: "Contribution (not attribution)", definition: "Asking whether and how a community plausibly helped bring about an outcome, rather than claiming it caused the outcome alone." },
          ],
          exercise: {
            type: "classify",
            title: "Activity, output or outcome?",
            prompt: "A community lead has listed things they could report. Sort each one into activity, output or outcome.",
            categories: ["Activity", "Output", "Outcome"],
            items: [
              { text: "Total minutes members spent on the community platform last month", category: "Activity" },
              { text: "Number of reactions and emoji added to posts", category: "Activity" },
              { text: "Attendance at the weekly study session", category: "Activity" },
              { text: "Eight beginner-friendly study guides published this term", category: "Output" },
              { text: "Fifteen mentoring pairs matched in October", category: "Output" },
              { text: "Newcomers can set up their development environment without help by their third week", category: "Outcome" },
              { text: "Members report feeling able to ask a basic question without embarrassment", category: "Outcome" },
              { text: "Former learners go on to run sessions for the next intake", category: "Outcome" },
            ],
            explain:
              "Activities are things members do, often logged automatically. Outputs are things the community delivers. Outcomes are changes in people: skills, confidence, belonging, progression. Attendance is activity, even though it is a useful sign of reach, because it does not tell you whether anything changed for the people who came.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A bootcamp's community channel had twice as many messages in week three as in week two. The organiser wants to report this to the board as evidence that the community is thriving.",
              prompt: "What is the best response?",
              options: [
                "Report the doubling to the board as clear evidence that more learning is happening for more learners",
                "Report it, but first convert the weekly totals into messages per learner",
                "Find out what the messages were about before judging the rise",
                "Drop message counts from all reporting and stop tracking channel activity",
              ],
              answer: 2,
              feedback: [
                "More messages could mean more learning, but it could equally mean confusion or conflict. The count alone cannot tell you.",
                "Per-learner figures are fairer than raw counts, but they are still activity. They don't tell you whether the rise is good news.",
                "Correct: activity is ambiguous. A rise is a clue to investigate, not evidence of success on its own.",
                "Activity is useful context and a diagnostic. The mistake is treating it as the goal, not looking at it at all.",
              ],
              explain: "Activity counts are ambiguous: the same rise can signal learning, confusion or conflict. Investigate before interpreting, and report outcomes as success.",
            },
            {
              type: "single",
              prompt: "Which of these is an outcome statement rather than an activity or output?",
              options: [
                "Members attended an average of three sessions each this term",
                "By the end of term, most newcomers can explain their own project to a peer",
                "The community published twenty new answers in its FAQ",
                "The welcome channel received a message from every newcomer",
              ],
              answer: 1,
              feedback: [
                "Attendance is activity. It shows reach, not change.",
                "Correct: it describes a change in people (they can explain their project) with a time frame.",
                "Publishing FAQ answers is an output: something the community delivered.",
                "Posting a message is activity. It may be a good sign, but it is not a change in the newcomer.",
              ],
              explain: "An outcome describes what will be different for people, ideally with a time frame, rather than what they did or what was delivered.",
            },
          ],
          takeaways: [
            "Activity counts what people do, outputs count what the community delivers, and outcomes describe changes in people.",
            "Activity is ambiguous evidence: the same rise can mean learning, confusion or conflict.",
            "Define success as learning and wellbeing outcomes, and describe your community's contribution rather than claiming sole credit.",
          ],
          resources: [
            { title: "Open Source Metrics (Open Source Guides)", url: "https://opensource.guide/metrics/", note: "Discusses choosing metrics that reflect a project's real goals" },
          ],
        },
        {
          id: "logic-models",
          title: "Logic models: from resources to outcomes",
          objectives: [
            "Describe the parts of a logic model and how they connect",
            "Build a logic model for a learning community by working backwards from outcomes",
            "Use a logic model to decide what is worth measuring",
          ],
          body: `When someone asks "how do you know your community works?", you need more than a list of numbers. You need a picture of how your work is supposed to lead to the changes you care about. A **logic model** is a one-page version of that picture. It is widely used in programme planning and evaluation, and it is just as useful for a volunteer-run study group as for a funded programme.

## The parts of a logic model

A logic model reads from left to right as a chain of "if... then" steps.

| Part | Question it answers | Example for a peer coding circle |
|---|---|---|
| Inputs | What do we have to work with? | Two volunteer organisers, a free room at the library, donated laptops, a chat group |
| Activities | What do we do? | Weekly practice sessions, pairing newcomers with buddies, monthly show-and-tell |
| Outputs | What do we deliver, and to whom? | Forty sessions a year, buddies for every newcomer, ten show-and-tells |
| Short-term outcomes | What changes first? | Newcomers feel welcome; members get unstuck faster |
| Medium-term outcomes | What changes next? | Members complete small projects; members help each other |
| Long-term outcomes | What lasting change do we hope to contribute to? | Members gain confidence and skills to pursue further study, work or their own projects |

Some logic models add **impact** as a final column, meaning wider change in a population. For most learning communities, long-term outcomes for members are ambitious enough.

Two more elements make a logic model honest. **Assumptions** are the beliefs that hold the arrows together, such as "newcomers will attend if sessions are in the evening". **External factors** are things outside your control that affect outcomes, such as exam timetables, job markets or a member's caring responsibilities.

## Work backwards, read forwards

You *read* a logic model from left to right, but you should usually *build* it from right to left. Start by agreeing the long-term outcomes you hope to contribute to. Then ask what would need to change first for those to happen, and what activities would plausibly cause those first changes. Only then list the inputs you need.

Building forwards from what you already do tends to produce a diagram that justifies existing habits. Building backwards forces the question: does this activity actually lead anywhere we care about?

## Why logic models matter for measurement

A logic model tells you **what to measure at each stage**, and it stops you measuring the wrong stage and calling it success.

- At the **output** stage you check delivery: did the sessions happen, and whom did they reach? Attendance counts go here. (Attendance is an activity metric in the sense of the first lesson, but it is not one of the logic model's **Activities**, which are the things *you* do.)
- At the **short-term outcome** stage you look for early changes, such as newcomers saying they feel welcome.
- At the **medium- and long-term** stages you look for the changes that matter most, which are usually slower and harder to observe.

It also shows you where the weakest arrows are. If the link between "monthly show-and-tell" and "members gain confidence" rests on an untested assumption, that link is a good place to gather evidence. This is the bridge to the next lesson on theories of change.

:::example Illustrative scenario: Kwame's library code circle
Kwame, a fictional librarian, runs a free Saturday code circle for adults. The library asks him for a "results report". His first draft lists attendance by month.

He sketches a logic model with two volunteers, working backwards. They agree the long-term outcome they care about is "adults who felt shut out of technology gain the confidence and basic skills to keep learning on their own". Short-term, that needs people to feel welcome and get unstuck. The activities that plausibly cause this are the Saturday sessions and a buddy system. Writing the assumptions down, they notice one they had never checked: "people who come once will come back". They decide that "returned within a month of first visit" is worth measuring, alongside a short end-of-term question about confidence. Attendance stays in the report, labelled as a measure of reach, not of change.
:::

## Template: one-page logic model

\`\`\`text
Logic model: [community name]                Version: [date]
Long-term outcomes (write first):  [...]
Medium-term outcomes:              [...]
Short-term outcomes:               [...]
Outputs (what we deliver, to whom): [...]
Activities (what we do):           [...]
Inputs (what we have):             [...]

Assumptions behind the arrows:
  1. If [activity], then [outcome], because [reason]. Evidence so far: [none / some / strong]
  2. ...
External factors we don't control: [...]
What we will measure at each stage: [output / short / medium / long]
\`\`\`

## Try this

A fictional reading circle's draft logic model lists "twelve weekly sessions run" in its medium-term outcomes column. Where does that item belong, and what could replace it? Keep asking "so what changed for people?" until you reach a change in people.

*Answer:* the sessions are an output. Asking "so what?" gives a short-term outcome, such as members keeping up with a chapter a week, and then a medium-term one, such as members discussing a book's argument with confidence. The link between those two is an assumption to write down and test.

:::key A logic model is a hypothesis you can test
Build it backwards from the outcomes you care about, write down the assumptions behind each arrow, and measure the stage you are actually making claims about.
:::`,
          keyTerms: [
            { term: "Logic model", definition: "A one-page map from inputs and activities through outputs to short-, medium- and long-term outcomes." },
            { term: "Assumption", definition: "A belief that links one stage of a logic model to the next, such as \"people who come once will come back\"." },
            { term: "External factor", definition: "Something outside the community's control that affects outcomes, such as exam timetables or the job market." },
          ],
          exercise: {
            type: "order",
            title: "Read Kwame's logic model from left to right",
            prompt: "Put these elements of the library code circle's logic model in order, from inputs to long-term outcomes.",
            items: [
              "Two volunteers, a free library room and donated laptops",
              "Weekly Saturday sessions and a buddy for each newcomer",
              "Forty sessions a year, with a buddy matched to every newcomer",
              "Newcomers feel welcome and get unstuck faster",
              "Members complete small projects and start helping each other",
              "Adults who felt shut out of technology keep learning on their own",
            ],
            explain:
              "Inputs come first, then activities, then outputs (what is delivered). Short-term outcomes such as feeling welcome come before medium-term outcomes such as completing projects, which come before the long-term change the community hopes to contribute to.",
          },
          check: [
            {
              type: "single",
              prompt: "Why should you usually build a logic model from right to left, starting with outcomes?",
              options: [
                "Because funders and boards expect the outcome columns to be completed before anything else",
                "Because inputs such as volunteer time cannot be estimated until outcomes are agreed",
                "Because it makes you check that each activity leads to an outcome you value",
                "Because outcomes are the easiest part of the model to measure",
              ],
              answer: 2,
              feedback: [
                "Some funders do ask for this, but the reason to work backwards is what it does to your thinking.",
                "Inputs can be estimated at any point. Working backwards just stops you starting from them and justifying whatever you already do.",
                "Correct: starting from outcomes tests whether each activity earns its place, instead of justifying existing habits.",
                "Outcomes are usually the hardest part to measure, not the easiest.",
              ],
              explain: "Working backwards from outcomes makes each activity justify itself, rather than producing a diagram that defends what you already do.",
            },
            {
              type: "scenario",
              scenario:
                "A mentoring club's logic model lists \"120 mentoring sessions held\" in its long-term outcomes column.",
              prompt: "What is the problem, and what would you suggest?",
              options: [
                "Nothing is wrong: holding sessions is the long-term result the club exists to achieve, so it belongs with the other results",
                "It is an output; ask what changed for mentees because of the sessions and put that in the outcomes column",
                "The number is too low; set a more ambitious target",
                "It should be moved to the inputs column",
              ],
              answer: 1,
              feedback: [
                "Sessions held describes delivery, not a change in people.",
                "Correct: sessions held is an output. Ask \"so what changed?\" until you reach an outcome such as mentees completing projects or feeling more confident.",
                "Raising the target would still measure delivery, not change.",
                "Inputs are resources you start with. Sessions held are something the club delivers.",
              ],
              explain: "Delivery counts belong in the outputs column. Outcomes describe what is different for people as a result.",
            },
          ],
          takeaways: [
            "A logic model links inputs, activities and outputs to short-, medium- and long-term outcomes.",
            "Build it backwards from outcomes, and write down the assumptions behind each arrow and the external factors you don't control.",
            "Use it to decide what to measure at each stage, and never report an output as an outcome.",
          ],
          resources: [
            { title: "Logic model (Wikipedia)", url: "https://en.wikipedia.org/wiki/Logic_model", note: "Overview of logic models in programme planning and evaluation" },
          ],
        },
        {
          id: "theory-of-change",
          title: "Theory of change and the assumptions you test",
          objectives: [
            "Explain how a theory of change differs from and complements a logic model",
            "Identify the preconditions and assumptions in a community's pathway to its goals",
            "Prioritise which assumptions to gather evidence about first",
          ],
          body: `A logic model shows the *what*: the boxes and arrows from inputs to outcomes. A **theory of change** focuses on the *why* and the *how*: the reasons you believe each step leads to the next, the conditions that must be in place, and the assumptions that could turn out to be wrong. The two are often used together. A logic model is a summary; a theory of change is the argument behind it.

## How a theory of change is built

Theories of change are usually developed by working backwards from a long-term goal through a chain of **preconditions**: things that must be true before the next step can happen. For each link you ask, "what has to be in place for this to lead to that?" and, crucially, "why do we believe that?"

A simplified pathway for a peer-support community for first-year nursing students might read:

1. **Goal:** students complete their first year with their wellbeing intact.
2. **Precondition:** students who are struggling seek help early.
3. **Precondition:** students feel it is normal and safe to say they are struggling.
4. **Precondition:** students see peers they trust talk openly about difficulty.
5. **Activity:** trained second-year peers run small weekly drop-in circles.

Read upwards, each step is an "if... then". The theory becomes useful when you write down the **assumptions** that hold each link: "students will attend drop-ins run by peers more readily than staff sessions", or "talking about difficulty in a group will feel safe rather than exposing".

## Why assumptions are where measurement belongs

Every theory of change contains assumptions that might be false. Some are well supported by experience or research; others are hopes. A small community cannot measure everything, so the most useful question is: **which assumptions are both important and uncertain?**

| | Low uncertainty | High uncertainty |
|---|---|---|
| **High importance** | Monitor lightly | Gather evidence first |
| **Low importance** | Ignore for now | Note and revisit |

An assumption in the top-right box is one where, if you are wrong, the whole pathway fails, and you genuinely don't know whether you are right. That is where your first indicators, survey questions or interviews should go.

This is also a healthy discipline against measuring what is easy. Attendance is easy, and it tests almost nothing in the pathway above. Whether students who attend feel safer saying they are struggling is harder to find out, and it tests the heart of the theory.

## Holding the theory lightly

A theory of change is not a promise. It is a set of claims to test. When evidence contradicts an assumption, the right response is to revise the theory, not to hunt for a more flattering number. Communities that treat their theory as fixed tend to explain away awkward evidence: "attendance is down because of exams" may be true, or it may be the drop-in format failing.

It also helps to build the theory with members, not just organisers. Members often know which assumptions are shaky, and involving them in deciding what to measure makes later data collection more trusted.

:::example Illustrative scenario: Priya tests the riskiest assumption
Priya, a fictional maintainer of an open-source accessibility library, runs a mentoring scheme for first-time contributors. Her theory of change assumes that "contributors who get a first change accepted will return to make a second". It is central to the whole scheme, and nobody has checked it.

Rather than adding dashboards, she looks at the project's public history for the last two intakes and counts, for each first-time contributor, whether a second contribution followed within three months. Very few did. In short interviews, three former mentees say the same thing: after the first merge, nobody suggested a next task. Priya adds a "your next step" message to every first merge and revises the theory to include a precondition she had missed: "new contributors are offered a clear next task".
:::

## Template: assumption log

\`\`\`text
Assumption log: [community name]        Last reviewed: [date]

#  Link in the pathway                    Assumption                             Importance  Uncertainty  How we'll test it                Owner
1  Drop-ins -> students feel safe         Peers feel safer to talk to than staff  High        High         3 short interviews + 1 survey item  [name]
2  [...]                                  [...]                                   [...]       [...]        [...]                              [...]

Decision rule: test High/High assumptions first. Revisit this log each term.
\`\`\`

## Common mistakes

- **Writing a theory with no assumptions.** If every arrow is "obviously" true, you haven't looked closely enough. Ask "why do we believe this?" at each link.
- **Measuring the easiest link.** Choose the assumptions that are important and uncertain, even if they are harder to test.
- **Defending the theory against evidence.** When an assumption fails, revise the pathway. That is the theory working as intended.
- **Building it alone.** Members see weak links that organisers miss, and their involvement builds trust in later measurement.

:::key Measure the shakiest important link
A theory of change makes your reasoning testable. Write down the assumptions, prioritise the important and uncertain ones, and let evidence revise the theory.
:::`,
          keyTerms: [
            { term: "Theory of change", definition: "An explicit account of how and why activities are expected to lead to a goal, including preconditions and assumptions." },
            { term: "Precondition", definition: "Something that must be true before the next step in a pathway can happen." },
            { term: "Assumption log", definition: "A list of the assumptions in a theory of change, rated by importance and uncertainty, with a plan to test the riskiest." },
          ],
          exercise: {
            type: "reflect",
            title: "Find the riskiest assumption in your community",
            prompt: `Choose a learning community you belong to, help run or know well. If you don't have one, use the nursing peer-support example from this lesson.

1. Write a short pathway of four or five steps, working backwards from one long-term goal to one activity.
2. For each link, write the assumption that holds it together.
3. Rate each assumption for importance and uncertainty, and choose the one you would gather evidence about first.
4. Describe one practical, low-burden way to test it, and what result would make you revise the theory.`,
            guidance: `A strong answer:

- **States a goal in terms of people**, such as "members gain the confidence to keep learning independently", not "the community grows".
- **Includes genuine preconditions**, each one something that must be true before the next step, rather than a list of activities.
- **Names assumptions explicitly**, in a form that could be wrong, such as "newcomers will ask for help in a public channel".
- **Justifies the priority** by explaining both why the chosen assumption matters to the whole pathway and why you are unsure about it.
- **Proposes a proportionate test**, such as a few interviews, one survey item or a look at existing records, rather than a large new data collection.
- **Says in advance what evidence would change your mind**, and how you would revise the pathway if it did.`,
          },
          check: [
            {
              type: "single",
              prompt: "Which assumption should a small community usually gather evidence about first?",
              options: [
                "The one that is easiest to measure with existing platform data",
                "The one that is most important to the pathway and that you are least sure about",
                "The one that most members already agree with",
                "The one closest to the long-term goal, since those links matter most",
              ],
              answer: 1,
              feedback: [
                "Easy measurement is tempting but may test nothing important.",
                "Correct: an important, uncertain assumption is where being wrong would matter most and where you have most to learn.",
                "Agreement is not evidence. Widely shared assumptions can still be wrong.",
                "Position in the pathway matters less than importance and uncertainty together.",
              ],
              explain: "Prioritise assumptions that are both important to the pathway and genuinely uncertain.",
            },
            {
              type: "scenario",
              scenario:
                "A community's theory of change assumes that members who attend a monthly showcase grow in confidence. Interviews suggest that several quieter members find the showcase stressful and have stopped attending.",
              prompt: "What is the most appropriate response?",
              options: [
                "Keep the theory unchanged and run the showcase as before",
                "Drop the showcase at once, since the interviews show the assumption is false",
                "Keep the theory as it is, and add a warm welcome so quieter members feel less stressed",
                "Revise the theory: the link holds for some members but not others, so try other formats and test again",
              ],
              answer: 3,
              feedback: [
                "Running the showcase as before ignores the evidence that the assumption is failing quieter members.",
                "The link may still hold for other members; scrapping the showcase on a few interviews goes too far.",
                "A welcome may help, but the evidence says the assumed link fails for some members. Revise it and test.",
                "Correct: evidence has shown the assumption only partly holds, so the theory should change and the new version should be tested.",
              ],
              explain: "When evidence contradicts an assumption, revise the theory and test the revision, rather than defending the original or forcing behaviour to fit it.",
            },
          ],
          takeaways: [
            "A theory of change explains why and how each step leads to the next, including preconditions and assumptions.",
            "Gather evidence first about assumptions that are both important and uncertain, not those that are easy to measure.",
            "Treat the theory as a set of testable claims, revise it when evidence disagrees, and build it with members.",
          ],
          resources: [
            { title: "Theory of change (Wikipedia)", url: "https://en.wikipedia.org/wiki/Theory_of_change", note: "Background on theories of change, preconditions and backwards mapping" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A university peer-learning scheme reports to its faculty each term. Last term's report listed: sessions run, total attendance, average minutes per session and the number of messages in the scheme's chat.",
            prompt: "What is the most important gap in this report?",
            options: [
              "It reports total attendance but not how many different students came",
              "It says nothing about outcomes, such as what students learned",
              "It should report attendance as a weekly figure instead of a termly total",
              "It does not compare the scheme with similar peer-learning schemes at other universities, so the faculty has no benchmark",
            ],
            answer: 1,
            feedback: [
              "Unique reach is worth adding, but it still shows who came, not what they learned.",
              "Correct: every item is an output or activity. Nothing tells the faculty whether students changed.",
              "Weekly figures might be more useful for planning, but they are still activity.",
              "Comparisons may be interesting, but the report's main gap is that it says nothing about outcomes at all.",
            ],
            explain: "Sessions, attendance, minutes and messages are outputs and activity. A report on success needs evidence about outcomes in people.",
          },
          {
            type: "multi",
            prompt: "Which of these belong in the outcome columns of a logic model? Select all that apply.",
            options: [
              "A buddy matched to every newcomer",
              "Newcomers say they know who to ask when stuck",
              "Members complete a small project of their own",
              "Members go on to mentor the next intake",
              "Volunteers run a weekly drop-in help session",
            ],
            answers: [1, 2, 3],
            feedback: [
              "Matching buddies is an output: something the community delivers.",
              "Yes: a short-term change in how newcomers feel and what they know.",
              "Yes: a medium-term change in what members can do.",
              "Yes: a longer-term change in members' progression.",
              "No: a drop-in session is an activity the community runs, not a change in people.",
            ],
            explain: "Outcomes describe changes in people. Matching a buddy to each newcomer and running a drop-in are outputs and activities, however valuable.",
          },
          {
            type: "single",
            prompt: "In a logic model, what are assumptions?",
            options: [
              "The resources, such as volunteer time and meeting space, that a community starts with",
              "Things outside the community's control that affect outcomes, such as exam timetables or the job market",
              "The beliefs that link one stage to the next, which might turn out to be wrong",
              "The targets the community has agreed to meet for each outcome by the end of the year",
            ],
            answer: 2,
            feedback: [
              "Resources such as time and space are inputs.",
              "Those are external factors.",
              "Correct: assumptions hold the arrows together and are where a theory can fail.",
              "Targets are not part of a logic model's structure, and treating measures as targets has risks you'll meet in module 2.",
            ],
            explain: "Assumptions are the beliefs behind each arrow. Writing them down makes them testable.",
          },
          {
            type: "fill",
            prompt: "Evaluators often look for a community's ____ to an outcome, asking whether and how it plausibly helped, rather than claiming it caused the outcome alone.",
            accept: ["contribution", "contributions", "plausible contribution"],
            explain: "Contribution rather than attribution: people's lives have many influences, so a community describes how it plausibly helped.",
          },
          {
            type: "order",
            prompt: "Put these steps for building a logic model in the recommended order.",
            items: [
              "Agree the long-term outcomes you hope to contribute to",
              "Work out the short- and medium-term outcomes that must come first",
              "Choose activities that plausibly lead to those early outcomes",
              "List the inputs those activities need",
              "Write down the assumptions behind each arrow and the external factors",
            ],
            explain: "Build backwards from outcomes to activities and inputs, then make the reasoning explicit by recording assumptions and external factors.",
          },
          {
            type: "short",
            prompt: "A co-organiser says: \"We don't need a theory of change. We know our sessions work because people keep coming.\" Explain why attendance alone doesn't show the sessions work, and what a theory of change would add.",
            modelAnswer:
              "Attendance shows reach and that some people value the sessions enough to return, but it doesn't show what changed for them. People may come for company, out of habit, or because they are stuck, and the people who stopped coming are invisible in the figure. A theory of change sets out how the sessions are supposed to lead to outcomes such as skills, confidence or belonging, and makes the assumptions along that pathway explicit. That lets us pick the most important and uncertain assumption and gather evidence about it, for example by asking a few members what has changed for them, instead of relying on a number that tests almost nothing.",
            keyPoints: [
              "Attendance is activity or reach, not evidence of outcomes",
              "Returning attenders don't tell you about those who left or why people come",
              "A theory of change makes the pathway and its assumptions explicit",
              "It points measurement at the important, uncertain assumptions",
            ],
          },
        ],
      },
    },
    {
      id: "trouble-with-engagement",
      title: "The trouble with engagement metrics",
      summary: "Why engagement numbers mislead learning communities: Goodhart's law, vanity metrics, the attention economy, and measurement that turns into pressure.",
      lessons: [
        {
          id: "goodharts-law",
          title: "Goodhart's law: when measures become targets",
          objectives: [
            "Explain Goodhart's law and the related idea known as Campbell's law",
            "Describe the main ways targets distort behaviour in a learning community",
            "Use a metric pre-mortem and paired measures to reduce distortion",
          ],
          body: `In 1975 the economist Charles Goodhart observed that statistical relationships used to steer monetary policy tended to break down once they were used for control. His point has since been generalised far beyond economics, most often in a phrasing popularised by the anthropologist Marilyn Strathern: **when a measure becomes a target, it ceases to be a good measure.** The social scientist Donald Campbell made a related argument about social indicators: the more a number is used to make decisions about people, the more pressure there is to corrupt it, and the more it distorts the activity it was meant to describe. These ideas are usually called Goodhart's law and Campbell's law.

Neither is a law of nature. They are observations about people, and they apply with special force to communities, where members are thoughtful, adaptive and often keen to please.

## Why measures stop working

A measure is useful because it is *correlated* with something you care about. Answers posted in a help channel are loosely related to members getting help. The trouble starts when people are rewarded, ranked or praised for the number itself. They then find the cheapest ways to move the number, and the cheapest ways rarely involve the goal.

Three mechanisms show up again and again:

1. **Gaming.** People raise the number without serving the goal. If "questions answered" earns recognition, quick one-line answers multiply, and some of them are wrong.
2. **Narrowing.** People focus on what is counted and neglect what isn't. If session attendance is the target, organisers may stop running the small, unglamorous one-to-one support that never shows up in attendance.
3. **Crowding out.** External rewards can reduce the motivation that was there already. Self-determination theory describes how people's sense of autonomy and their own reasons for learning can be undermined when activity starts to feel controlled. The course [Community Challenge Design](#/course/community-challenge-design) explores this in depth.

None of this requires bad intentions. Most gaming in learning communities is people doing what the community has signalled it values.

## Examples in learning communities

| Target | What it can produce |
|---|---|
| Posts per member | Short, low-value posts; pressure on quiet members |
| Daily logins or streaks | Logging in to protect the streak rather than to learn |
| Contributions merged | Many trivial changes; reviewers rushing |
| Sessions attended | People joining with camera and attention elsewhere |
| Survey satisfaction score | Surveys sent only after the best sessions |

## Defences that help

You cannot remove Goodhart effects entirely, but you can reduce them.

- **Keep measures as diagnostics, not targets.** Look at a number to ask a better question, not to rank people or set quotas.
- **Pair measures that pull in different directions.** If you track answers posted, also look at whether askers say they got unstuck. Quantity paired with quality is harder to game.
- **Measure closer to the outcome.** "Newcomers can set up their environment by week three" is harder to game than "messages in the setup channel".
- **Mix in qualitative evidence.** Conversations reveal gaming that numbers hide.
- **Review and retire.** Revisit each measure regularly, and drop it if it has started to drive behaviour you don't want.
- **Aggregate rather than rank.** Group-level figures inform decisions without turning individuals into competitors.

:::example Illustrative scenario: Sofía's helper leaderboard
Sofía, a fictional volunteer, coordinates a homework-help forum for secondary-school maths learners, run by a charity. To thank volunteers, she adds a monthly leaderboard of "most answers posted". Within weeks, answer counts rise sharply. Then a teacher points out that several popular answers simply give the final number with no working, and learners are copying them.

Sofía removes the leaderboard. She replaces it with a monthly thank-you note that describes specific helpful explanations, chosen with input from learners, and starts tracking a paired measure: the share of help threads where the learner replies that they understood. She keeps the answer count only as a private signal of volunteer workload.
:::

## Template: metric pre-mortem

\`\`\`text
Metric pre-mortem: [metric name]
Goal it is meant to reflect:    [...]
1. How could someone raise this number WITHOUT serving the goal?   [...]
2. What valuable work might be neglected because it isn't counted?  [...]
3. Whose motivation could this crowd out, and how?                 [...]
4. Who might feel watched or pressured by it?                      [...]
5. Paired measure that would reveal gaming:                         [...]
6. Will this be a target, a diagnostic, or private context only?    [...]
7. Review date, and the sign that we should retire it:              [...]
\`\`\`

## Common mistakes

- **"Our members wouldn't game a metric."** Gaming is rarely cheating. It is people responding sensibly to what you reward. Plan for it.
- **Fixing distortion with a more complicated target.** Adding rules to a target invites more creative gaming. Reduce the pressure on the number instead.
- **Ranking individuals by activity.** Individual rankings are the strongest form of target. Use aggregate figures for decisions.
- **Never retiring a measure.** A metric that once helped can start to harm. Review it.

:::key Look at numbers; don't chase them
Any number rewarded for its own sake will drift away from what it measured. Use measures as diagnostics, pair them, keep them close to outcomes, and retire them when they start steering behaviour.
:::`,
          keyTerms: [
            { term: "Goodhart's law", definition: "The observation that when a measure becomes a target, people adapt to it in ways that break its link with the goal." },
            { term: "Campbell's law", definition: "Donald Campbell's argument that the more a social indicator is used for decisions, the more it is subject to corruption and distorts what it measures." },
            { term: "Paired measures", definition: "Two measures tracked together that pull in different directions, such as quantity and quality, so that gaming one shows up in the other." },
          ],
          exercise: {
            type: "match",
            title: "Predict how each target could be gamed",
            prompt: "A community is considering turning each of these measures into a target. Match each target to the distortion it is most likely to produce.",
            pairs: [
              ["Answers posted per volunteer", "Fast, shallow answers that give the result without an explanation"],
              ["Consecutive days with a login", "Members opening the app briefly just to protect their streak"],
              ["Pull requests merged per month", "Many trivial changes split up to raise the count, and rushed reviews"],
              ["Average satisfaction score after sessions", "Feedback forms sent only after the sessions that went best"],
              ["Number of members who posted this week", "Quiet members pressured to post something, anything, to be counted"],
            ],
            explain:
              "Each target rewards the number rather than the goal, so the cheapest way to raise it wins. Spotting the likely distortion in advance is the point of a metric pre-mortem, and a paired measure, such as whether askers understood the answer, makes the gaming visible.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "An open-source project starts publicly thanking the top five contributors by number of merged changes each month. Soon, some contributors begin splitting single fixes into several tiny changes.",
              prompt: "Which explanation fits best?",
              options: [
                "Those contributors are acting in bad faith and should be banned from the project",
                "The count has become a target, so people are raising it in the cheapest way available",
                "Small changes are easier to review, so the leaderboard has nudged the project towards better habits",
                "The leaderboard needs a more detailed rulebook that defines exactly what counts as one change",
              ],
              answer: 1,
              feedback: [
                "Most gaming is a sensible response to what is rewarded, not malice. Banning people would punish a problem the project created.",
                "Correct: this is Goodhart's law in action. The measure became a target and drifted away from the goal.",
                "Genuinely small, focused changes can be easier to review, but splitting one fix artificially adds review work without improving anything.",
                "More rules usually invite more creative gaming. Reducing the pressure on the number works better.",
              ],
              explain: "Once a count is rewarded, people find the cheapest way to raise it. The fix is to stop treating it as a target, not to blame individuals or add rules.",
            },
            {
              type: "single",
              prompt: "Which change most reduces the risk that a help forum's \"answers posted\" measure distorts behaviour?",
              options: [
                "Showing each volunteer's running answer count on their public profile page",
                "Raising the monthly answer target for every volunteer by a quarter",
                "Tracking it privately, paired with whether askers say they understood",
                "Counting only answers longer than fifty words towards the monthly total",
              ],
              answer: 2,
              feedback: [
                "Public counts turn the measure into a competition, which increases pressure to game it.",
                "A higher target increases the pressure that causes gaming.",
                "Correct: keeping it as a private diagnostic and pairing it with a quality measure reduces both pressure and gaming.",
                "A length rule is easy to game with padding, and it rewards length rather than clarity.",
              ],
              explain: "Lower the stakes on the number and pair it with a measure that reflects quality, so gaming one shows up in the other.",
            },
          ],
          takeaways: [
            "When a measure becomes a target, people adapt to it, and it stops reflecting the goal (Goodhart's law).",
            "Targets distort through gaming, narrowing and crowding out motivation, usually without bad intentions.",
            "Use measures as diagnostics, pair them, keep them close to outcomes, aggregate rather than rank, and retire them when they distort.",
          ],
          resources: [
            { title: "Strathern (1997), 'Improving ratings': audit in the British University system", url: "https://doi.org/10.1002/(SICI)1234-981X(199707)5:3<305::AID-EURO184>3.0.CO;2-4", note: "European Review 5(3), 305-321. Source of the common 'when a measure becomes a target' phrasing" },
            { title: "Campbell (1979), Assessing the impact of planned social change", url: "https://doi.org/10.1016/0149-7189(79)90048-X", note: "Evaluation and Program Planning 2(1), 67-90. The argument now called Campbell's law" },
            { title: "Goodhart's law (Wikipedia)", url: "https://en.wikipedia.org/wiki/Goodhart%27s_law", note: "History of the idea and related laws, including Campbell's law" },
            { title: "Self-determination theory (Wikipedia)", url: "https://en.wikipedia.org/wiki/Self-determination_theory", note: "Background on autonomy, competence and relatedness, and how external control can affect motivation" },
          ],
        },
        {
          id: "vanity-metrics",
          title: "Vanity metrics and the attention economy",
          objectives: [
            "Recognise vanity metrics and explain why they mislead",
            "Explain how attention-economy business models shaped common engagement metrics",
            "Test whether a metric is decision-useful for a learning community",
          ],
          body: `Some numbers exist mainly to make us feel good. Total members since launch. Total messages ever posted. Followers. Page views. They look impressive in a slide, they usually rise, and they rarely change what anyone does. The term **vanity metric**, popularised in start-up writing, describes numbers like these: they flatter rather than inform.

## How to spot a vanity metric

A metric is probably vanity if several of these are true:

- **It is cumulative.** Totals since the beginning can only go up, so they hide decline. A community can be shrinking every month while "total members" climbs.
- **It has no denominator.** "500 posts" means something very different in a community of 20 than in one of 2,000.
- **It is not tied to a decision.** Ask: "If this number doubled or halved, what would we do differently?" If the answer is "nothing", it is decoration.
- **It cannot distinguish good from bad.** More messages could mean more learning or more confusion.
- **It is chosen because it looks good.** If a number is reported mainly when it is high, it is serving reputation, not understanding.

A **decision-useful** metric is the opposite: it is a rate or a comparison, it can go down, it relates to an outcome or an assumption you care about, and a change in it would prompt a specific action.

## Where engagement metrics come from

Many of the numbers platforms offer by default were designed for a different purpose. In what is often called the **attention economy**, services funded by advertising earn more when people spend more time and return more often, because attention is what they sell. Metrics such as daily active users, time on site, session length and notification click-through were built to measure and grow that attention. The economist Herbert Simon pointed out decades ago that an abundance of information makes attention scarce; the attention economy is the business of competing for it.

These metrics make sense for an attention business. They make much less sense for a learning community, whose purpose is different. Learning often needs focus *away* from the platform: practising, reading, building, resting. The best outcome of a help thread may be that the learner closes the app and gets on with their project. A community that optimises for time on platform can end up rewarding distraction and penalising the very independence it exists to build.

## Choosing better defaults

When you inherit a dashboard full of platform defaults, you do not need to delete it. You need to stop reading it as a scorecard. Practical steps:

1. **Replace totals with rates and periods.** "Share of this month's newcomers who returned within four weeks" instead of "total members".
2. **Add denominators.** Per active member, per newcomer, per session.
3. **Tie each number to a decision or assumption** from your logic model or theory of change.
4. **Treat time-based engagement with suspicion.** Longer is not better in a learning space. Short, effective help is a success.
5. **Prefer a few honest numbers to many flattering ones.**

None of this means activity data are worthless. A falling count of the distinct people who answer help requests, for example, is a genuine early warning that the work is concentrating on fewer shoulders, a signal module 7 returns to. The question is always what a number helps you decide.

:::example Illustrative scenario: Hamid's language exchange server
Hamid, a fictional volunteer, helps run an online server where people practise Persian and English with each other. The server's bot posts a weekly celebration: total members and total messages, both at record highs.

When Hamid asks "what would we do if these halved?", nobody has an answer. He tries a different view: of the people who joined in each month, what share had at least one conversation with a partner in their first two weeks? The figure is low and has been falling, even as totals rise, because many newcomers never find a partner. The team sets up a weekly matching thread. The bot still posts its celebration, but the organisers now look at the matching figure when they plan.
:::

## Template: metric triage card

\`\`\`text
Metric triage: [metric name]
Cumulative total or rate for a period?        [total / rate]
Denominator (per what?):                       [...]
Linked outcome or assumption:                  [...]
If it doubled we would:                        [...]
If it halved we would:                         [...]
Can it distinguish good from bad change?       [yes / no / with context]
Verdict: [keep as decision metric / keep as context / retire]
\`\`\`

:::key Ask what you would do differently
A metric earns its place by changing decisions. Replace flattering totals with rates tied to outcomes, and remember that a learning community's purpose is not to hold attention.
:::`,
          keyTerms: [
            { term: "Vanity metric", definition: "A number that looks impressive and usually rises but does not inform decisions or reflect outcomes." },
            { term: "Attention economy", definition: "The idea that human attention is scarce and that many digital services compete for it, often because attention is what they sell to advertisers." },
            { term: "Decision-useful metric", definition: "A measure, usually a rate or comparison, that can go down, relates to an outcome or assumption and would prompt a specific action if it changed." },
          ],
          exercise: {
            type: "classify",
            title: "Vanity or decision-useful?",
            prompt: "Sort each measure a community lead could report into vanity metric or decision-useful metric for a learning community.",
            categories: ["Vanity metric", "Decision-useful metric"],
            items: [
              { text: "Total members since the community was founded", category: "Vanity metric" },
              { text: "Total messages ever posted in the community", category: "Vanity metric" },
              { text: "Average minutes per visit to the community platform", category: "Vanity metric" },
              { text: "Number of followers on the community's social media account", category: "Vanity metric" },
              { text: "Share of this term's newcomers who returned within four weeks of joining", category: "Decision-useful metric" },
              { text: "Share of help requests this month where the asker said they got unstuck", category: "Decision-useful metric" },
              { text: "Share of end-of-term survey respondents who agree they can ask for help without embarrassment", category: "Decision-useful metric" },
              { text: "Number of people who answered at least one help request this month, compared with last month", category: "Decision-useful metric" },
            ],
            explain:
              "Vanity metrics are cumulative, lack a denominator, measure attention or reach for its own sake, or cannot tell good change from bad. Decision-useful metrics are rates or comparisons for a period, linked to outcomes such as getting unstuck or belonging, and would prompt action if they changed. The count of distinct helpers is decision-useful because a falling number warns that the load is concentrating on fewer people.",
          },
          check: [
            {
              type: "single",
              prompt: "A community's \"total members\" has risen every month for a year. Why might this be misleading?",
              options: [
                "Because member counts are inflated by spam and duplicate accounts that platforms fail to remove",
                "Because a cumulative total can only rise, so it can hide a community that is shrinking in active participation",
                "Because member counts should be reported weekly rather than monthly to be accurate",
                "Because the figure means nothing until it is compared with similar communities",
              ],
              answer: 1,
              feedback: [
                "Spam accounts can inflate counts, but the deeper problem is that a total since launch can never fall.",
                "Correct: totals since launch never go down, so they hide falling activity or retention.",
                "Reporting more often doesn't fix a cumulative measure; it would still only rise.",
                "Benchmarks can help, but a cumulative total would still hide decline in any comparison.",
              ],
              explain: "Cumulative totals only go up. Report figures for a period, ideally as rates, so that decline is visible.",
            },
            {
              type: "scenario",
              scenario:
                "A coding community's platform offers a dashboard showing average session length. The organisers are pleased that it has grown from 12 to 25 minutes.",
              prompt: "What is the most sensible interpretation?",
              options: [
                "The rise shows that members are learning more than they were before",
                "The rise must come from a few very long sessions rather than from most members",
                "It is ambiguous: members may be more engaged or more stuck",
                "Average session length is a reliable measure of belonging and should become a target",
              ],
              answer: 2,
              feedback: [
                "The rise doesn't show more learning: longer time can mean deeper work, but in a learning space it can also mean confusion or distraction.",
                "A few long sessions could be the cause, but nothing here shows it, and the figure would be ambiguous either way.",
                "Correct: time-based engagement is ambiguous in a learning community. Look for what caused the change before celebrating.",
                "Time on platform doesn't measure belonging, and making it a target would invite Goodhart effects.",
              ],
              explain: "Time on platform comes from attention-economy thinking. In a learning community it is ambiguous, so investigate before interpreting.",
            },
          ],
          takeaways: [
            "Vanity metrics are cumulative, lack denominators, are not tied to decisions, or cannot tell good change from bad.",
            "Many engagement metrics were built for attention-funded businesses; a learning community's purpose is different.",
            "Ask what you would do if a number doubled or halved, and prefer rates tied to outcomes.",
          ],
          resources: [
            { title: "Attention economy (Wikipedia)", url: "https://en.wikipedia.org/wiki/Attention_economy", note: "Background on attention as a scarce resource and the business models built around it" },
          ],
        },
        {
          id: "measurement-dark-patterns",
          title: "When measurement turns into pressure",
          objectives: [
            "Recognise when metrics are fed back to members as pressure, including dark patterns",
            "Explain how being observed can change behaviour and chill participation",
            "Audit a community's measurement practices for pressure and surveillance",
          ],
          body: `Measurement does not only happen behind the scenes. Many platforms turn metrics straight back into the member experience: streak counters, "you haven't posted in 10 days" emails, public activity badges, rankings and red notification dots. At that point a metric is no longer just describing behaviour. It is shaping it, and sometimes against members' own interests.

## Dark patterns in learning spaces

The designer Harry Brignull coined the term **dark pattern** for interface designs that push people into actions they did not intend or would not choose on reflection. Classic examples include hard-to-find cancel buttons and guilt-laden opt-outs. In learning communities, the more common versions are quieter:

- **Streak pressure.** A visible count of consecutive active days makes rest feel like failure. Breaking a long streak can feel bad enough that some people stop altogether.
- **Guilt nudges.** Messages such as "Your group misses you! You've fallen behind" frame absence as letting others down.
- **Public rankings.** Leaderboards reward a few and quietly tell everyone else they are losing.
- **Endless prompts.** Notifications timed to pull people back, whatever they were doing.
- **Visible inactivity.** Profiles that show "last active 23 days ago" to everyone.

Each of these may raise an activity number in the short term. None of them is designed around learning or wellbeing, and they can harm both. The course [Community Challenge Design](#/course/community-challenge-design) covers how to design challenge mechanics without these traps; here the focus is on what your *measurement* feeds back to people.

## Being watched changes behaviour

People behave differently when they know they are observed. The **Hawthorne effect** is the name usually given to this, after studies at a factory in the 1920s and 1930s; the original studies have been heavily debated, and the effect is best treated as a reminder rather than a precise law. The practical point holds: when members can see that their activity is counted and displayed, some will perform for the count, and others will withdraw.

Withdrawal is the less visible harm. If members feel their every message is logged and judged, they may stop asking naive questions, stop admitting confusion, and stop experimenting in public, which is precisely the behaviour learning needs. A sense of surveillance can chill participation even when nobody intends to judge anyone.

## Principles for pressure-free measurement

1. **Measure at group level by default.** Most decisions need aggregate figures, not individual tracking.
2. **Don't display individual activity publicly** unless members have chosen it, for a purpose they value.
3. **Make rest legitimate.** If you use streaks or goals at all, build in rest days and avoid "reset to zero" penalties.
4. **No guilt.** Reminders, if any, should be informative and easy to switch off: "Next session is Thursday" rather than "You're falling behind".
5. **Design for enough, not more.** Ask what a healthy amount of participation looks like, and stop nudging once people reach it.
6. **Tell members what is measured and why**, which module 4 develops into a full data ethics plan.
7. **Ask members how it feels.** Every so often, ask whether any feature makes them feel watched or pressured. Members notice pressure long before it shows up in a graph.

:::example Illustrative scenario: the streak that broke
The Riverside Reading Circle, a fictional book club for adults improving their English, adds a daily reading streak to its app to encourage habit-building. At first the activity graph rises. In the third month, organiser Mei notices several long-standing members have gone quiet. When she asks, two say the same thing: they missed a few days during a family emergency, saw their streak reset to zero and felt too embarrassed to come back.

The circle removes the public streak, keeps a private, optional reading log with no reset, and adds a line to its welcome note: "Life happens. Coming back after a gap is always welcome." Mei stops reporting daily activity and starts asking, once a term, whether members feel reading in English has become easier.
:::

## Template: measurement pressure audit

\`\`\`text
Measurement pressure audit: [community / platform]        Date: [...]
For each metric that members can SEE:
  Metric: [...]   Who sees it: [self / group / public]   Opt-in? [y/n]
  Does it reset or punish rest?             [...]
  Does any message use guilt or urgency?    [...]
  Does it rank people against each other?   [...]
  Could it make someone hesitate to ask a basic question?  [...]
  Keep / change / remove:                   [...]
Notifications: list each one, its trigger, and how to switch it off.
\`\`\`

## Common mistakes

- **"It works, activity is up."** Short-term activity can rise while belonging and wellbeing fall. Check the outcome, not the activity.
- **Assuming visibility is harmless.** Being watched changes behaviour, often by silencing the people who most need to ask.
- **Copying consumer-app tricks.** Mechanics designed to maximise attention don't serve a learning purpose.
- **Making rest a failure.** Sustainable participation includes gaps. Design so that coming back is easy and shame-free.

:::key Don't turn metrics into pressure
What members see about their own activity shapes how they feel and act. Measure at group level, keep individual data private and optional, and make rest and return easy.
:::`,
          keyTerms: [
            { term: "Dark pattern", definition: "A design that pushes people into actions they did not intend or would not choose on reflection." },
            { term: "Hawthorne effect", definition: "The idea that people change their behaviour when they know they are being observed; the original studies are debated, but the caution is useful." },
            { term: "Chilling effect", definition: "When people hold back from taking part, asking or experimenting because they feel watched or judged." },
          ],
          exercise: {
            type: "reflect",
            title: "Audit what your community feeds back to members",
            prompt: `Choose a learning community or learning app you use or help run.

1. Use the measurement pressure audit template to list every metric or nudge that members can see about themselves or others.
2. For each one, note who sees it, whether it punishes rest, whether it uses guilt or urgency, and whether it ranks people.
3. Pick the item you think most harms learning or wellbeing, and describe how you would change or remove it.
4. Describe what you would look at to check whether the change helped, without tracking individuals.`,
            guidance: `A strong answer:

- **Lists concrete, observable items**, such as "red dot showing unread count", "streak counter that resets to zero" or "weekly email saying 'you've fallen behind'", rather than general impressions.
- **Identifies who sees each item** and distinguishes private feedback that a member chose from public display.
- **Explains the mechanism of harm**, such as shame after a broken streak, pressure on quiet members, or hesitation to ask basic questions.
- **Proposes a proportionate change**, such as making a counter private and optional, removing a reset, or rewriting a reminder as plain information.
- **Plans to check the change at group level**, for example by asking members in a short survey or conversation whether participation feels more comfortable, not by monitoring individuals.
- **Acknowledges trade-offs**, for example that some members valued a feature, and suggests making it opt-in rather than removing it for everyone.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A study app shows each member's daily streak publicly in the group. Several members who broke long streaks have stopped opening the app.",
              prompt: "Which change best fits this lesson?",
              options: [
                "Add a streak-repair feature that members can unlock by posting extra messages over the following week",
                "Send members who broke their streak a reminder that the group is counting on them",
                "Make streaks private and optional, remove the reset-to-zero penalty, and make returning after a gap explicitly welcome",
                "Keep the public streaks as they are, because they clearly motivated these members during all the months their streaks were unbroken",
              ],
              answer: 2,
              feedback: [
                "Repair features keep the pressure and add more activity demands, which doesn't address the shame of breaking.",
                "Guilt nudges frame absence as letting others down, which is a dark pattern.",
                "Correct: this removes public pressure and the shame of resetting, and treats rest and return as normal.",
                "Short-term motivation for some members doesn't justify driving others away.",
              ],
              explain: "Public streaks with resets turn rest into failure. Making them private, optional and penalty-free, and welcoming returns, protects learning and wellbeing.",
            },
            {
              type: "single",
              prompt: "Why can visible activity tracking reduce the very behaviour a learning community needs?",
              options: [
                "Because members who feel watched may stop asking basic questions or admitting confusion in public",
                "Because tracking scripts slow the platform down for members on weaker connections",
                "Because the Hawthorne effect shows that observed people perform worse than others",
                "Because tracking activity breaks data protection law and exposes the community to fines",
              ],
              answer: 0,
              feedback: [
                "Correct: a sense of surveillance can chill the risk-taking learning depends on.",
                "Performance is not the main concern; the effect on how people behave is.",
                "The Hawthorne studies are debated and don't show that observed people do worse; the useful point is that observation changes behaviour.",
                "Data protection law can apply to tracking without banning it, and this course doesn't give legal advice. The point here is behavioural.",
              ],
              explain: "When people feel watched and judged, they may withdraw from the open, imperfect participation that learning needs.",
            },
          ],
          takeaways: [
            "Metrics fed back to members, such as streaks, guilt nudges and rankings, can become dark patterns.",
            "Being observed changes behaviour, and a sense of surveillance can silence the questions learning depends on.",
            "Measure at group level, keep individual data private and optional, make rest legitimate and avoid guilt.",
          ],
          resources: [
            { title: "McCambridge, Witton and Elbourne (2014), Systematic review of the Hawthorne effect", url: "https://doi.org/10.1016/j.jclinepi.2013.08.015", note: "Journal of Clinical Epidemiology 67(3). Why the effect is debated and what the evidence does and doesn't show" },
            { title: "Dark pattern (Wikipedia)", url: "https://en.wikipedia.org/wiki/Dark_pattern", note: "Definition, history and common types of dark patterns" },
            { title: "Hawthorne effect (Wikipedia)", url: "https://en.wikipedia.org/wiki/Hawthorne_effect", note: "The original studies and the debate about how to interpret them" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A study-group network sets each group a target of \"80% of members posting every week\". Within a month most groups hit the target, but organisers notice many posts are just \"checking in!\" with nothing else.",
            prompt: "What has most likely happened?",
            options: [
              "The target worked: members are now far more engaged with each other",
              "The measure became a target, and members raised it in the cheapest way available",
              "The target was sound, and a minimum word count on posts would fix the problem",
              "The rule was explained badly, so groups did not know what counts as taking part",
            ],
            answer: 1,
            feedback: [
              "Posting rose, but the posts carry no learning. The number moved without the goal.",
              "Correct: this is Goodhart's law. The cheapest way to hit the target was a token post.",
              "A word count is easy to meet without saying anything useful, so the same problem returns.",
              "The groups understood the rule well enough to meet it; the problem is what it rewards.",
            ],
            explain: "Targets invite the cheapest route to the number. Remove the target and look at outcomes and quality instead.",
          },
          {
            type: "multi",
            prompt: "Which features suggest a metric is a vanity metric? Select all that apply.",
            options: [
              "It is a cumulative total since the community began",
              "It is reported for a specific period as a rate with a clear denominator",
              "Nobody can say what they would do differently if it halved",
              "It moves up and down a lot from one month to the next",
              "It is calculated automatically by the community platform",
            ],
            answers: [0, 2],
            feedback: [
              "Yes: cumulative totals only go up and hide decline.",
              "No: a rate for a period with a denominator is a feature of a decision-useful metric.",
              "Yes: a metric that informs no decision is decoration.",
              "No: volatility doesn't make a metric vanity. A decision-useful rate can swing, especially in a small community; the question is whether it can show decline and inform a decision.",
              "No: how a figure is collected doesn't decide whether it is vanity; what matters is whether it informs a decision and can show decline.",
            ],
            explain: "Vanity metrics are cumulative or decision-free, so they can't show decline or guide action. Month-to-month swings and automatic collection don't make a metric vanity on their own.",
          },
          {
            type: "single",
            prompt: "Why are metrics such as time on site a poor fit for judging a learning community?",
            options: [
              "Because they are technically difficult to collect reliably on most community platforms",
              "Because they vary with device and connection, so groups cannot be compared fairly",
              "Because they measure captured attention, and learning often happens elsewhere",
              "Because time on site is personal data, which a learning community may not collect without consent",
            ],
            answer: 2,
            feedback: [
              "Platforms usually collect them automatically; ease is not the issue.",
              "That is a real measurement issue, but even a perfectly accurate figure would say little about learning.",
              "Correct: these metrics come from attention-funded business models, and a learning community's success often involves less time on the platform.",
              "Usage data can be personal data and needs care, but the lawful basis isn't always consent, and the main problem is that the measure doesn't fit the purpose.",
            ],
            explain: "Attention metrics fit businesses that sell attention. In learning, efficient help and time away to practise can be signs of success.",
          },
          {
            type: "fill",
            prompt: "The observation that \"when a measure becomes a target, it ceases to be a good measure\" is known as ____'s law.",
            accept: ["Goodhart", "Goodhart's", "Goodharts", "Goodheart"],
            explain: "Goodhart's law, named after the economist Charles Goodhart; the common phrasing is Marilyn Strathern's.",
          },
          {
            type: "order",
            prompt: "Put these steps of a metric pre-mortem in a sensible order.",
            items: [
              "State the goal the metric is meant to reflect",
              "Ask how someone could raise the number without serving the goal",
              "Identify valuable work that might be neglected because it isn't counted",
              "Choose a paired measure that would reveal gaming",
              "Decide whether it will be a target, a diagnostic or private context, and set a review date",
            ],
            explain: "Start from the goal, anticipate gaming and narrowing, add a paired measure, then decide how much pressure the metric will carry and when to review it.",
          },
          {
            type: "short",
            prompt: "A platform vendor offers your community a feature that emails members \"You've fallen behind your group! Log in now to catch up.\" Explain whether you would switch it on, using ideas from this module.",
            modelAnswer:
              "I would not switch it on. The message uses guilt and urgency to pull people back, which is a dark pattern: it pushes behaviour that serves an activity number rather than the member. Framing absence as falling behind can shame people who are resting or dealing with life, and some may stop coming back altogether rather than return feeling behind. It also turns a comparison with the group into pressure. If reminders are useful, I would send plain, optional information, such as the next session time, make them easy to switch off, and judge success by learning and wellbeing outcomes rather than logins.",
            keyPoints: [
              "Guilt or urgency nudges are a form of dark pattern",
              "They serve activity numbers, not learning or wellbeing",
              "They can shame or drive away members who are resting",
              "A better alternative is plain, optional, easy-to-switch-off information",
            ],
          },
        ],
      },
    },
    {
      id: "meaningful-indicators",
      title: "Choosing meaningful indicators",
      summary: "Build a small, balanced indicator set across learning, belonging, progression, newcomer retention, contribution diversity and wellbeing, define each one precisely, and mix leading, lagging and qualitative evidence.",
      lessons: [
        {
          id: "balanced-indicator-set",
          title: "A balanced indicator set",
          objectives: [
            "Name six families of indicators that reflect a healthy learning community",
            "Explain why a balanced set protects against distortion better than one headline number",
            "Choose a small indicator set linked to a logic model",
          ],
          body: `Once you know what success means, you need evidence about it. An **indicator** is a specific, defined measure that you use as evidence about an outcome. No single indicator captures a community's health, so the aim is a small, **balanced set**: enough to see the important outcomes from different angles, few enough that someone will actually collect and discuss them.

## Six families worth covering

Most healthy learning communities care about some version of the following. You don't need an indicator for every family, but leaving one out should be a deliberate choice.

| Family | What it captures | Example indicator | Watch out for |
|---|---|---|---|
| Learning outcomes | Whether people can do or understand more | Share of members who complete an end-of-term project that meets the community's own rubric | Only measuring the people who finish |
| Belonging | Whether people feel accepted and able to take part | Share of survey respondents who agree "I can ask a basic question here without embarrassment" | Low response from the people who feel least welcome |
| Progression | Whether people move along paths they care about | Number of former newcomers who take on a role, such as running a session, this term | Treating one path as the only valid one |
| Newcomer retention | Whether newcomers find their feet | Share of each month's newcomers who return within four weeks | Pressuring people to stay rather than helping them belong |
| Contribution diversity | Whether participation and the load are shared | Number of distinct people who answered a help request this month, and the share of answers by the busiest few | Reading a small, close group as a problem by default |
| Wellbeing | Whether participation is sustainable | Share of volunteers who say their workload is manageable | Asking only once, or only the people who are coping |

Some communities add a seventh family, **reach and access**: who is taking part compared with who you hope to serve. That is often where questions of inclusion first become visible.

## Why balance matters

A single headline number is easy to communicate and easy to distort. If newcomer retention is the only thing anyone looks at, the temptation is to keep people by any means, including guilt nudges and endless reminders. If wellbeing sits alongside it, that pressure shows up as a fall in wellbeing, and the set as a whole stays honest.

This is the same idea as paired measures from module 2, applied across the whole set. Good sets contain indicators that would move in opposite directions if someone gamed one of them: activity and wellbeing, quantity of help and quality of help, retention and belonging.

## Keep it small and linked

Each indicator costs effort: someone must define it, collect it, check it and explain it. A set of five to eight indicators is usually plenty for a volunteer-run community, and fewer is fine. To choose:

1. **Start from your logic model.** For each outcome you make claims about, ask what evidence would convince a sceptical but fair member.
2. **Cover the riskiest assumptions** from your theory of change.
3. **Prefer data you already have or can collect lightly.** A single well-chosen survey item can be worth more than a new tracking system.
4. **Check the set for balance.** For each indicator, ask which other indicator would reveal it being gamed.
5. **Name an owner** for each indicator.

Open-source communities have a useful public resource here: the CHAOSS project publishes openly developed definitions of community health metrics, which can help you borrow carefully defined indicators instead of inventing them.

:::example Illustrative scenario: Joon-ho trims the dashboard
Joon-ho, a fictional coordinator of a bootcamp's alumni community, inherits a dashboard with twenty-three charts. Nobody reads it. With two alumni volunteers, he maps the community's logic model and picks six indicators: whether new alumni get a reply to their first post within two days, the share of each intake still taking part after two months, a termly belonging item, the number of alumni who mentored a current student, the share of help answers given by the five busiest members, and a volunteer workload question.

They check the set for balance: if anyone pushed retention, the workload item and the belonging item would catch the cost. The twenty-three charts stay available, labelled as background, but the termly report discusses only the six.
:::

## Template: indicator set overview

\`\`\`text
Indicator set: [community name]                 Version: [date]
#  Family                   Indicator (short name)          Linked outcome / assumption   Owner    Pairs with
1  Learning outcomes        [...]                           [...]                         [...]    [#]
2  Belonging                [...]                           [...]                         [...]    [#]
3  Progression              [...]                           [...]                         [...]    [#]
4  Newcomer retention       [...]                           [...]                         [...]    [#]
5  Contribution diversity   [...]                           [...]                         [...]    [#]
6  Wellbeing                [...]                           [...]                         [...]    [#]
Families deliberately left out, and why: [...]
\`\`\`

## Common mistakes

- **One headline number.** A single indicator is fragile and easy to game. Use a small, balanced set.
- **Measuring everything.** Large dashboards go unread and drain volunteer time. Choose what you will actually discuss.
- **Leaving out wellbeing.** Without it, pressure to raise activity or retention has no visible cost.
- **Inventing definitions from scratch.** Borrow and adapt carefully defined indicators where they exist.

:::key A few honest angles beat one shiny number
Choose a small set of indicators that covers learning, belonging, progression, newcomer retention, contribution diversity and wellbeing, and make sure they would reveal each other being gamed.
:::`,
          keyTerms: [
            { term: "Indicator", definition: "A specific, defined measure used as evidence about an outcome." },
            { term: "Balanced indicator set", definition: "A small group of indicators covering different outcomes, chosen so that gaming one would show up in another." },
            { term: "Contribution diversity", definition: "How widely participation and work are shared across members, rather than concentrated in a few people." },
          ],
          exercise: {
            type: "match",
            title: "Match each indicator to its family",
            prompt: "A study network has drafted six indicators. Match each one to the family of outcomes it mainly provides evidence about.",
            pairs: [
              ["Share of members whose end-of-term project meets the group's rubric", "Learning outcomes"],
              ["Share of respondents who agree \"People here would notice if I stopped coming\"", "Belonging"],
              ["Number of former newcomers who ran a session this term", "Progression"],
              ["Share of each month's newcomers who return within four weeks", "Newcomer retention"],
              ["Share of all help answers given by the five busiest members", "Contribution diversity"],
              ["Share of volunteers who describe their workload as manageable", "Wellbeing"],
            ],
            explain:
              "Each family looks at the community from a different angle. Notice how they balance each other: retention could be pushed up with pressure, but belonging and wellbeing would reveal the cost; heavy reliance on a few helpers shows up in contribution diversity before it shows up as burnout.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A community decides to judge itself only by newcomer retention. Soon after, organisers start sending frequent reminder messages to newcomers who miss a session.",
              prompt: "Which addition to the indicator set would best reveal whether this is causing harm?",
              options: [
                "A belonging measure, such as whether newcomers feel welcome rather than pressured",
                "A second retention measure covering a longer period, such as twelve weeks instead of four",
                "A count of the total number of reminder messages sent to newcomers each month by organisers",
                "The total number of members since the community was founded, to show the board how much it has grown overall",
              ],
              answer: 0,
              feedback: [
                "Correct: a belonging or wellbeing measure pulls in a different direction, so pressure that raises retention would show up as a cost.",
                "Another retention measure shares the same blind spot; it cannot show whether people stay because they want to.",
                "Counting reminders shows effort, not whether newcomers experience them as welcome or pressure.",
                "A cumulative total is a vanity metric and says nothing about harm.",
              ],
              explain: "Balance the set with indicators that would move the other way if one were gamed, here belonging or wellbeing alongside retention.",
            },
            {
              type: "single",
              prompt: "What is the main reason to keep an indicator set small?",
              options: [
                "Because analysis tools struggle when many indicators are combined in one analysis",
                "Because every indicator costs effort to define, collect, check and discuss, and large sets go unread",
                "Because funders are not interested in more than three numbers from any community",
                "Because each extra indicator makes the other indicators less reliable",
              ],
              answer: 1,
              feedback: [
                "Tools are not the constraint; human time and attention are.",
                "Correct: a small set that people actually discuss is worth more than a large dashboard nobody reads.",
                "Funders vary, and the reason for a small set is about your own use, not theirs.",
                "Adding a measure doesn't change how reliable the others are; the cost is time and attention.",
              ],
              explain: "Indicators have real costs in volunteer time and data collection. A small set gets used; a large one gets ignored.",
            },
          ],
          takeaways: [
            "Cover learning outcomes, belonging, progression, newcomer retention, contribution diversity and wellbeing, or leave one out deliberately.",
            "Balance the set so that gaming one indicator would show up in another.",
            "Keep the set small, link each indicator to your logic model, borrow good definitions and name an owner.",
          ],
          resources: [
            { title: "CHAOSS", url: "https://chaoss.community/", note: "Openly developed definitions of community health metrics for open-source projects" },
            { title: "Sense of community (Wikipedia)", url: "https://en.wikipedia.org/wiki/Sense_of_community", note: "Background on belonging and the elements of a sense of community" },
          ],
        },
        {
          id: "defining-indicators",
          title: "Defining an indicator precisely",
          objectives: [
            "Write an indicator definition with a clear numerator, denominator, time window and data source",
            "Recognise how vague definitions create false trends and disagreements",
            "Handle edge cases such as empty groups and people who have not had time to be observed",
          ],
          body: `"Newcomer retention is 70%." Is that good? You can't say until you know what it means. Retention of whom, over what period, measured how? Two careful organisers can compute "retention" from the same data and get answers that differ wildly, simply because they defined it differently. A precise definition is what turns a phrase into an indicator.

## The parts of a definition

A usable indicator definition answers these questions:

- **Numerator:** who or what is counted as meeting the condition? For example, newcomers who attended at least one session in the four weeks after the week they joined.
- **Denominator:** out of whom? For example, all newcomers who joined between two dates.
- **Inclusion and exclusion rules:** are test accounts, staff or returning former members counted?
- **Time window:** over what period, and measured from what starting point?
- **Data source:** where does each number come from, such as a sign-in sheet, a platform export or a survey?
- **Disaggregation:** which groups will you break it down by, if any, and the minimum group size for doing so (module 4)?
- **Limitations and gaming risks:** what the indicator cannot tell you, and how it could be distorted.

Writing the numerator and denominator in plain words, before any calculation, catches most problems.

## Why vagueness creates false trends

If the definition changes, the number changes, even when nothing in the community has. Suppose last term "retention" meant "still in the chat group after a month" and this term it means "attended a session in their first month". The figure might fall sharply, not because fewer people stayed but because the second definition is stricter. Comparisons across time are only meaningful when the definition is stable, and when you do change it, you should say so and, ideally, recalculate the old figures the new way.

## Edge cases that matter

Precise definitions also force you to decide what happens at the edges.

1. **Empty denominators.** If nobody joined in a period, the rate is undefined, not zero. Report "no newcomers" rather than "0% retention".
2. **Not enough time to observe.** Someone who joined last week cannot yet have returned within four weeks. If you include them, your rate is dragged down by people whose outcome is simply unknown. Statisticians call this **censoring**. The usual fix is to include only people who have had the full window.
3. **The starting event.** Does attending in the same week you joined count as returning? Usually not, because joining and attending once is one event, not a return.
4. **Duplicates and identity.** If someone rejoins with a new account, are they a newcomer? Decide, and write it down.

## Turning a definition into code

Once the definition is precise, a calculation can follow it exactly, and anyone can check it. In this lesson's exercise you will implement a "first-month return" indicator in JavaScript. Pay attention to the order of operations: decide **who is in the denominator** first, then count **who meets the condition** among them.

:::example Illustrative scenario: two retention figures
Aisha and Tomás, two fictional co-organisers of a weekend data-science study group, each prepare a "retention" figure for their committee from the same attendance spreadsheet. Aisha reports a high figure; Tomás reports one less than half as large. The committee assumes one of them made a mistake.

Neither did. Aisha counted everyone who had *ever* attended twice, across all time. Tomás counted only people who joined in the last term and returned within a month, and he included people who had joined the week before, who had had no chance to return yet. They agree a written definition together: newcomers who joined in the term, excluding anyone who joined less than four weeks before the data were exported, counting a return as any attendance in the four weeks after the joining week. Both recalculate, and the committee gets one number it can trust and compare next term.
:::

## Template: indicator definition card

\`\`\`text
Indicator: [short name]                      Version: [n]   Owner: [name]
Outcome / assumption it informs:  [...]
Numerator (plain words):          [...]
Denominator (plain words):        [...]
Included / excluded:              [...]
Time window and start point:      [...]
Data source and export steps:     [...]
Calculated by / how often:        [...]
Breakdowns and minimum group size: [...]
Known limitations:                [...]
How it could be gamed:            [...]
Change log:                       [date, what changed, old figures recalculated? y/n]
\`\`\`

## Worked misconception

*The wrong analysis:* 30 newcomers joined this term. Six joined in the four weeks before the export, and none of them has returned yet. Of the other 24, twelve returned within four weeks. The organiser reports first-month return as 12 out of 30, or 40%.

*The corrected analysis:* the six recent joiners haven't had the full four weeks, so their outcome is unknown, not a failure. They are censored and leave the denominator until next period. The indicator is 12 out of 24, which is 50%, reported as "12 of 24 (50%)" with a note that six newer members will be counted next time.

:::key If you can't write the denominator, you don't have an indicator yet
Define who is counted, out of whom, over what window and from which source, decide the edge cases in advance, and keep the definition stable.
:::`,
          keyTerms: [
            { term: "Numerator", definition: "The count of people or events that meet an indicator's condition." },
            { term: "Denominator", definition: "The group the numerator is taken out of, which determines what the rate means." },
            { term: "Censoring", definition: "When someone's outcome is not yet known because they have not been observed for the full time window." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Implement the first-month return indicator",
            prompt: `**Optional coding extension.** You can complete the course without writing code. **No-code route:** copy the six sample newcomers below into a spreadsheet or onto paper and apply the definition by hand for weeks 1 to 6, with data up to week 10. Check yourself: the denominator is 5 (newcomer e joined outside the period), the numerator is 3 (a, d and f returned in the four weeks after joining; b attended only in its joining week), so the result is 3 out of 5, or 60%.

A fictional study group defines **first-month return** like this:

- **Denominator:** newcomers who joined between \`fromWeek\` and \`toWeek\` (inclusive), **excluding** anyone who has not yet had a full four weeks after joining, that is, anyone where \`joinedWeek + 4 > lastWeek\`.
- **Numerator:** those newcomers who attended at least one session in the four weeks **after** the week they joined (\`joinedWeek + 1\` to \`joinedWeek + 4\`). Attending in the joining week itself does not count.

Write \`firstMonthReturn(newcomers, fromWeek, toWeek, lastWeek)\`. Each newcomer looks like \`{ id: "a", joinedWeek: 3, attendedWeeks: [3, 5] }\`. Return an object \`{ numerator, denominator, percent }\`, where \`percent\` is rounded to a whole number, or \`null\` when the denominator is 0.

The starter counts everyone who ever attended, out of everyone. Run it against the sample data to see how far off that is. All data here is synthetic.`,
            starter: `// Synthetic sample data for experimenting
const sample = [
  { id: "a", joinedWeek: 1, attendedWeeks: [1, 2, 3] },
  { id: "b", joinedWeek: 2, attendedWeeks: [2] },
  { id: "c", joinedWeek: 3, attendedWeeks: [9] },
  { id: "d", joinedWeek: 4, attendedWeeks: [8] },
  { id: "e", joinedWeek: 9, attendedWeeks: [10] },
  { id: "f", joinedWeek: 6, attendedWeeks: [7] },
];

function firstMonthReturn(newcomers, fromWeek, toWeek, lastWeek) {
  const returned = newcomers.filter((n) => n.attendedWeeks.length > 0);
  return {
    numerator: returned.length,
    denominator: newcomers.length,
    percent: Math.round((100 * returned.length) / newcomers.length),
  };
}

console.log(firstMonthReturn(sample, 1, 6, 8));
`,
            solution: `const sample = [
  { id: "a", joinedWeek: 1, attendedWeeks: [1, 2, 3] },
  { id: "b", joinedWeek: 2, attendedWeeks: [2] },
  { id: "c", joinedWeek: 3, attendedWeeks: [9] },
  { id: "d", joinedWeek: 4, attendedWeeks: [8] },
  { id: "e", joinedWeek: 9, attendedWeeks: [10] },
  { id: "f", joinedWeek: 6, attendedWeeks: [7] },
];

function firstMonthReturn(newcomers, fromWeek, toWeek, lastWeek) {
  // 1. Decide who is in the denominator.
  const eligible = newcomers.filter(
    (n) => n.joinedWeek >= fromWeek && n.joinedWeek <= toWeek && n.joinedWeek + 4 <= lastWeek
  );
  // 2. Count who meets the condition among them.
  const returned = eligible.filter((n) =>
    n.attendedWeeks.some((w) => w > n.joinedWeek && w <= n.joinedWeek + 4)
  );
  const denominator = eligible.length;
  return {
    numerator: returned.length,
    denominator,
    percent: denominator === 0 ? null : Math.round((100 * returned.length) / denominator),
  };
}

console.log(firstMonthReturn(sample, 1, 6, 8));
`,
            tests: [
              { name: "sample data, weeks 1 to 6, data up to week 8: 2 of 4", check: "(() => { const r = firstMonthReturn([{id:'a',joinedWeek:1,attendedWeeks:[1,2,3]},{id:'b',joinedWeek:2,attendedWeeks:[2]},{id:'c',joinedWeek:3,attendedWeeks:[9]},{id:'d',joinedWeek:4,attendedWeeks:[8]},{id:'e',joinedWeek:9,attendedWeeks:[10]},{id:'f',joinedWeek:6,attendedWeeks:[7]}], 1, 6, 8); return r.numerator === 2 && r.denominator === 4 && r.percent === 50; })()" },
              { name: "with data up to week 12, newcomer f now counts: 3 of 5", check: "(() => { const r = firstMonthReturn([{id:'a',joinedWeek:1,attendedWeeks:[1,2,3]},{id:'b',joinedWeek:2,attendedWeeks:[2]},{id:'c',joinedWeek:3,attendedWeeks:[9]},{id:'d',joinedWeek:4,attendedWeeks:[8]},{id:'e',joinedWeek:9,attendedWeeks:[10]},{id:'f',joinedWeek:6,attendedWeeks:[7]}], 1, 6, 12); return r.numerator === 3 && r.denominator === 5 && r.percent === 60; })()" },
              { name: "attending only in the joining week is not a return", check: "firstMonthReturn([{id:'x',joinedWeek:5,attendedWeeks:[5]}], 1, 10, 20).numerator === 0" },
              { name: "attending in week joinedWeek + 4 still counts", check: "firstMonthReturn([{id:'x',joinedWeek:5,attendedWeeks:[9]}], 1, 10, 20).numerator === 1" },
              { name: "nobody eligible gives percent null, not 0", check: "(() => { const r = firstMonthReturn([{id:'x',joinedWeek:20,attendedWeeks:[21]}], 1, 10, 30); return r.denominator === 0 && r.percent === null; })()" },
              { name: "empty input gives 0 of 0 with percent null", check: "(() => { const r = firstMonthReturn([], 1, 10, 30); return r.numerator === 0 && r.denominator === 0 && r.percent === null; })()" },
            ],
            hints: [
              "Filter for the denominator first: joined within the range AND joinedWeek + 4 <= lastWeek.",
              "For the numerator, use attendedWeeks.some(...) with w > joinedWeek && w <= joinedWeek + 4.",
              "Check for a zero denominator before dividing, and return null for percent in that case.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A newcomer joined three days before you exported the data for a \"returned within four weeks\" indicator. What should you do with them?",
              options: [
                "Count them as not returned, because they have not attended again yet",
                "Count them as returned, to be generous to people who only just joined",
                "Exclude them from the denominator until they have had the full four weeks",
                "Count them in the numerator and the denominator so that the figures balance out",
              ],
              answer: 2,
              feedback: [
                "Their outcome isn't known yet. Counting them as not returned biases the rate downwards.",
                "Guessing generously biases the rate upwards; their outcome is simply unknown.",
                "Correct: they haven't had the chance to meet the condition, so they belong in a later calculation.",
                "Putting them in the numerator claims an outcome that hasn't happened.",
              ],
              explain: "People observed for less than the full window are censored. Include them once they have had the whole window.",
            },
            {
              type: "scenario",
              scenario:
                "Last term your group's newcomer retention was reported as 72%. This term it is 41%. You discover the definition changed between terms from \"still in the chat group\" to \"attended a session within a month\".",
              prompt: "What is the most honest way to report this?",
              options: [
                "Report that retention has collapsed and propose an urgent recovery plan",
                "Report this term's figure alone and leave the old one out to avoid any confusion",
                "Switch back to the old definition this term so the comparison continues to look favourable",
                "Explain that the definition changed, recalculate last term with the new definition if possible, and compare like with like",
              ],
              answer: 3,
              feedback: [
                "The fall may be entirely due to the stricter definition, so claiming a collapse would mislead.",
                "Dropping the comparison hides the change rather than explaining it.",
                "Choosing a definition because it flatters the result undermines trust in every figure.",
                "Correct: a stable definition is what makes comparisons meaningful, and transparency about changes keeps trust.",
              ],
              explain: "If a definition changes, say so and recalculate earlier figures the new way so that you compare like with like.",
            },
          ],
          takeaways: [
            "An indicator needs a plain-words numerator and denominator, inclusion rules, a time window and a data source.",
            "Changing a definition creates false trends; record changes and recalculate old figures.",
            "Decide edge cases in advance: empty denominators are undefined, and people without the full window are censored.",
          ],
        },
        {
          id: "leading-lagging-qualitative",
          title: "Leading signals, lagging outcomes and qualitative evidence",
          objectives: [
            "Distinguish leading and lagging indicators and explain the trade-off between them",
            "Explain why leading indicators rest on assumptions that need checking",
            "Plan qualitative evidence, such as stories and interviews, alongside numbers",
          ],
          body: `The outcomes that matter most in a learning community are often slow. Whether members progress into further study, work or leadership may take a year or more to see. If you wait for those outcomes before acting, you will be too late to help anyone they describe. You need earlier signals, and you need to understand what numbers alone will never tell you.

## Lagging and leading indicators

A **lagging indicator** measures an outcome after it has happened: the share of a cohort that completed the programme, or the number of former learners who are now mentors. Lagging indicators are close to what you care about, but they arrive late.

A **leading indicator** measures something earlier that you believe predicts the outcome: a newcomer getting a friendly reply within two days, completing a first small contribution within three weeks, or saying they know who to ask for help. Leading indicators arrive in time to act on, but they are only as good as the belief that connects them to the outcome.

| | Leading | Lagging |
|---|---|---|
| Timing | Early, during the experience | Late, after the outcome |
| Closeness to purpose | Indirect | Direct |
| Main risk | The assumed link may be false | Too late to help this cohort |
| Typical use | Steering and early support | Judging and learning for next time |

## Leading indicators are assumptions in disguise

Every leading indicator carries a hidden claim from your theory of change: "people who get a quick reply are more likely to stay", or "people who make a small contribution early are more likely to progress". These claims are plausible, but they are not guaranteed, and they can stop being true when circumstances change.

So check them. When your lagging data eventually arrive, look back: did the people who had the leading experience actually do better? If not, the leading indicator was steering you towards the wrong thing. Treat leading indicators as hypotheses you keep testing, not as truths.

Also remember Goodhart's law. Leading indicators are especially tempting to turn into targets because they move quickly. "Reply to every newcomer within two days" is a fine service standard; "maximise the share of newcomers who post in week one" invites pressure.

## What numbers miss

Numbers tell you *how many* and *how often*. They rarely tell you *why*, *how it felt* or *what changed* in a person's life. **Qualitative evidence**, such as interviews, open comments and stories, fills that gap. It can reveal outcomes you didn't think to measure, explain a surprising trend and show what a number means to the people behind it.

Qualitative evidence is not anecdote when it is gathered with care: a clear question, a sensible selection of people (including those who left, not just the enthusiasts), notes made at the time and an honest summary that includes disagreement. One established approach in evaluation, known as the **most significant change** technique, asks participants to describe the most important change they have experienced and why, and then has a group discuss and select stories. It works well in communities because it puts members' own judgement of what matters at the centre.

## Putting the timescales together

For each important outcome, aim for three kinds of evidence: a leading signal you can act on this term, a lagging measure you can judge by later, and a qualitative source that explains both.

:::example Illustrative scenario: Grace's workplace learning circles
Grace, a fictional learning lead at a mid-sized logistics company, runs voluntary learning circles where staff teach each other spreadsheet and data skills. Her lagging outcome is that staff apply new skills in their jobs, which only becomes clear months later. Her leading indicator is whether circle members complete the first shared exercise by week two.

After two rounds, Grace compares the two. Completing the first exercise turns out to be only loosely linked to later use at work. In ten short conversations, staff explain why: what mattered was whether their manager gave them a real task to try the skill on. Grace adds a new leading signal, "has a real work task lined up by week three", and starts inviting managers to the first session.
:::

## Template: evidence timeline for one outcome

\`\`\`text
Outcome: [...]
Leading signal (act on it this term):    [indicator]   Assumed link: [...]   Check link when: [...]
Lagging measure (judge by it later):     [indicator]   Available from: [date]
Qualitative source (explain both):       [interviews / open comments / stories]
                                          Who we will ask, including people who left: [...]
What would make us drop the leading signal: [...]
\`\`\`

## Worked misconception

*The wrong analysis:* a study group starts watching "newcomers who get a reply within 24 hours". Volunteers work hard at it, the figure rises from 60% to 90%, and the organiser reports that belonging has improved.

*The corrected analysis:* a leading indicator is a prediction, not the outcome. Once people push it up, it may stop predicting anything: a quick but curt reply counts as much as a welcoming one. Check it against the lagging measure when it arrives, such as end-of-term agreement with "I feel I belong here", and read a sample of the replies themselves.

:::key Act early, judge later, and ask why
Use leading signals to act in time, lagging measures to judge what worked, and qualitative evidence to understand both. Keep checking that the leading signals still predict what you care about.
:::`,
          keyTerms: [
            { term: "Leading indicator", definition: "An early measure believed to predict a later outcome, useful for acting in time." },
            { term: "Lagging indicator", definition: "A measure of an outcome after it has happened, close to the purpose but late." },
            { term: "Most significant change", definition: "An evaluation technique in which participants describe the most important change they have experienced, and a group discusses and selects stories." },
          ],
          exercise: {
            type: "reflect",
            title: "Plan an evidence timeline for one outcome",
            prompt: `Choose one important outcome for a learning community you know, for example "members gain confidence to keep learning on their own" or "newcomers come to feel they belong".

1. Name one lagging indicator for it and say when the data would first be available.
2. Name one leading indicator you could act on this term, and write down the assumption that links it to the outcome.
3. Describe how and when you would check that assumption.
4. Plan one qualitative source: what you would ask, whom you would ask (including people who left), and how you would record and summarise it fairly.`,
            guidance: `A strong answer:

- **Keeps the outcome about people**, and makes sure the lagging indicator measures that change rather than activity.
- **Chooses a leading indicator that is realistic to collect** and plausibly early enough to act on, such as a reply time or an early self-report.
- **States the assumed link explicitly** and plans to compare leading and lagging data for the same people or cohort later.
- **Protects the leading indicator from becoming a target**, for example by using it to trigger support rather than to rank anyone.
- **Plans qualitative evidence carefully**: an open, non-leading question, a selection that includes people who drifted away, notes taken at the time, and a summary that reports disagreement.
- **Says what would make you change course**, such as dropping a leading signal that turns out not to predict anything.`,
          },
          check: [
            {
              type: "single",
              prompt: "What is the main risk of relying on a leading indicator?",
              options: [
                "The assumed link between the leading indicator and the outcome you care about may not hold",
                "Leading indicators arrive too late to help the current cohort of members",
                "Leading indicators need expensive specialist software to measure",
                "Leading indicators measure outcomes directly, so they are too slow to act on",
              ],
              answer: 0,
              feedback: [
                "Correct: a leading indicator is only as good as its link to the outcome, which needs checking.",
                "Arriving late describes lagging indicators, not leading ones.",
                "Many leading indicators come from simple records or a single survey item.",
                "Leading indicators are indirect and early; lagging indicators are direct and late.",
              ],
              explain: "Leading indicators embed an assumption from your theory of change. Check it against lagging outcomes when they arrive.",
            },
            {
              type: "scenario",
              scenario:
                "A community plans to interview members about what they have gained. The organiser proposes inviting the ten most active members because \"they'll have the most to say\".",
              prompt: "What is the main problem with this plan?",
              options: [
                "Ten interviews are far too many for a small community to analyse properly",
                "Active members are likely to exaggerate, so their answers cannot be trusted at all",
                "Interviews are anecdotes; decisions about a community need survey numbers from a large sample",
                "It misses members who drifted away, who may tell a different story",
              ],
              answer: 3,
              feedback: [
                "Ten short interviews are manageable for many communities; the issue is who is selected.",
                "Active members' views are valuable; the problem is that they are not the whole picture.",
                "Qualitative evidence gathered with care is valuable, and it explains what numbers cannot.",
                "Correct: selecting only enthusiasts hears from people the community is working for. It is a form of survivorship bias; people who left test the theory hardest.",
              ],
              explain: "Qualitative evidence needs a sensible selection, including people who drifted away, or it will flatter the community.",
            },
          ],
          takeaways: [
            "Lagging indicators are close to the outcome but late; leading indicators are early but rest on an assumed link.",
            "Check leading indicators against lagging outcomes, and avoid turning them into targets.",
            "Plan qualitative evidence with care, including people who left, to explain what the numbers mean.",
          ],
          resources: [
            { title: "Multimethodology, including mixed methods (Wikipedia)", url: "https://en.wikipedia.org/wiki/Mixed_methods", note: "Combining quantitative and qualitative evidence" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A coding club proposes one headline indicator: \"posts per member per week\". The committee wants to raise it by 50% this year.",
            prompt: "What is the best advice?",
            options: [
              "Replace it with a small balanced set of outcome-linked indicators, used as diagnostics",
              "Keep it as the headline, but count only posts over fifty words to filter out padding",
              "Keep it, but add reactions per member so that quieter participation is counted too",
              "Keep it, but report the median per member so that heavy posters do not distort it",
            ],
            answer: 0,
            feedback: [
              "Correct: a balanced set of outcome-linked indicators, used diagnostically, avoids the distortion a single activity target invites.",
              "Longer posts are easy to produce too, and length still isn't an outcome.",
              "That adds a second activity count; neither shows whether members learn or belong.",
              "The median is a better summary, but it still summarises posting, not outcomes.",
            ],
            explain: "One activity target is fragile and easy to game. A small, balanced set linked to outcomes gives a truer picture.",
          },
          {
            type: "multi",
            prompt: "Which of these does a precise indicator definition need? Select all that apply.",
            options: [
              "A target value the community must reach by the end of the year",
              "The numerator, described in plain words",
              "The denominator, described in plain words",
              "The time window and data source",
              "A comparison with the same figure from another community",
              "Inclusion and exclusion rules, such as whether staff accounts count",
            ],
            answers: [1, 2, 3, 5],
            feedback: [
              "No: a definition describes what is measured; a target is a separate decision, and often a risky one.",
              "Yes: who or what is counted as meeting the condition.",
              "Yes: out of whom, which determines what the rate means.",
              "Yes: without these, two people can compute different figures from the same data.",
              "No: a benchmark may be useful context later, but it isn't part of defining what you measure.",
              "Yes: without inclusion rules, test accounts, staff or returning members can quietly change the figure.",
            ],
            explain: "A definition needs numerator, denominator, inclusion rules, time window and source. Targets and benchmarks are separate decisions, not part of the definition.",
          },
          {
            type: "single",
            prompt: "Nobody joined your community last month. What should your \"newcomer return rate\" for that month show?",
            options: [
              "That there were no newcomers, so the rate is not applicable for the month",
              "0%, because nobody returned during the month",
              "100%, because nobody failed to return during the month",
              "Last month's figure carried forward, so that the chart has no gap in it for that month",
            ],
            answer: 0,
            feedback: [
              "Correct: with an empty denominator the rate is undefined; say there were no newcomers.",
              "0% suggests every newcomer left, which is false.",
              "100% suggests every newcomer returned, which is equally false.",
              "Carrying forward invents data and hides what happened.",
            ],
            explain: "An empty denominator means the rate is undefined. Report \"no newcomers\" rather than a misleading percentage.",
          },
          {
            type: "fill",
            prompt: "An early measure believed to predict a later outcome, such as getting a reply within two days, is called a ____ indicator.",
            accept: ["leading", "lead"],
            explain: "Leading indicators come early and help you act in time, but rest on an assumed link to the outcome.",
          },
          {
            type: "order",
            prompt: "Put these steps for calculating a \"returned within four weeks\" indicator in the correct order.",
            items: [
              "Write the definition in plain words, including the time window",
              "Build the denominator: newcomers who joined in the period and have had the full four weeks",
              "Count how many of those newcomers returned within four weeks",
              "Divide the count by the denominator, or record \"nothing to report\" if the denominator is empty",
              "Report the result as \"x out of y\" with the percentage",
            ],
            explain: "Define first. The denominator comes next, because the count is taken among those newcomers (the period and full-window conditions are one filter, as in the lesson's solution). You can only divide once you have both parts, guarding against an empty denominator, and then you report both parts.",
          },
          {
            type: "short",
            prompt: "Explain why a learning community should combine leading, lagging and qualitative evidence for an important outcome, rather than relying on one of them.",
            modelAnswer:
              "Lagging indicators measure the outcome itself, but they arrive too late to help the people they describe. Leading indicators arrive in time to act, but they rest on an assumption that they predict the outcome, which can be wrong or stop being true, and they are easy to turn into targets. Qualitative evidence, such as interviews that include people who left, explains why the numbers look as they do and can reveal outcomes or problems nobody thought to measure. Together they let you act early, check later whether your early signals were right, and understand what the figures mean to members.",
            keyPoints: [
              "Lagging measures are direct but late",
              "Leading measures are early but rest on an assumed link that must be checked",
              "Qualitative evidence explains why and reveals what numbers miss",
              "Combining them lets you act early and verify later",
            ],
          },
        ],
      },
    },
    {
      id: "ethics-and-privacy",
      title: "Ethics and privacy",
      summary: "Plan consent and transparency, collect only what you need, understand anonymity and re-identification, suppress small groups and decide who sees what, before any data is collected.",
      lessons: [
        {
          id: "consent-and-transparency",
          title: "Consent and transparency",
          objectives: [
            "Describe what makes consent informed, voluntary and specific",
            "Recognise how power relationships in learning communities affect consent",
            "Write a plain-language data notice that passes the \"no surprises\" test",
          ],
          body: `Every number in this course is about people. Before you collect any of it, the people it describes deserve to know what you are doing and, wherever you rely on their agreement, a real choice about whether to take part. Getting this right is not a formality. It is what makes members willing to answer honestly, and it is part of what makes a community a safe place to learn.

This lesson is about good practice, not law. Data protection law in many places, such as the EU's General Data Protection Regulation, sets out rules about personal data, including legal bases other than consent and rights that people have over their data. Rules vary by country and by organisation, so follow your organisation's policies and get proper advice where you need it. Nothing here is legal advice.

## What makes consent meaningful

The idea of **informed consent** comes mainly from research and healthcare ethics. In a community setting, meaningful consent has several features:

- **Informed.** People know what will be collected, why, who will see it, how long it will be kept and what will be published.
- **Voluntary.** Saying no carries no penalty, spoken or unspoken. People can still take part in the community fully if they decline.
- **Specific.** Agreement to one use is not agreement to every use. Agreeing to a feedback survey is not agreeing to have survey answers linked to attendance records.
- **Withdrawable.** People can change their minds, and you have a practical way to act on it.
- **Appropriate to the person.** Some members may not be able to consent for themselves. If your community includes children or young people, follow your organisation's safeguarding policy and local law, which may require a parent's or carer's agreement as well as the young person's own.

## Power changes the meaning of "yes"

Learning communities are full of power relationships: teachers and students, mentors and mentees, employers and staff, maintainers and new contributors. When the person asking holds power over the person answering, "yes" may not be fully free, and answers may be shaped to please.

Practical ways to reduce this:

1. **Separate the asker from the decision-maker.** If a tutor wants feedback on their own sessions, have someone else collect it.
2. **Make anonymity real**, so nobody can tell who declined or what anyone said.
3. **Time it well.** Don't survey people just before assessments, appraisals or selection decisions.
4. **Say explicitly that declining has no consequences**, and make sure that is true.

Even with these steps, some people will still prefer not to answer. That is a valid choice, and their silence is itself a reason to read results with care, a theme module 5 returns to when it looks at non-response.

## Transparency even without consent

Not all data rests on consent. Platforms log activity automatically, and some records, such as attendance for safety purposes, may be necessary to run the community at all. Even then, members should not be surprised. A useful test is the **"no surprises" test**: if a member learned exactly what you collect and how you use it, would any part of it surprise or upset them? If so, either change the practice or tell people clearly before you rely on it.

:::example Illustrative scenario: Chidi's tutorial feedback
Chidi, a fictional university tutor, wants to know whether his first-year tutorial groups help students feel able to ask questions. His first plan is to hand out a named feedback form at the end of a tutorial.

A colleague points out the problem: the students know Chidi will mark their coursework. He changes the plan. A colleague from another department collects the responses through an anonymous form, after marks are released, with a short notice explaining the purpose, that nobody will be identified, that only grouped results will be shared and that taking part is optional. Chidi receives only the grouped summary. The responses are noticeably more candid than in previous years' named forms, including several requests he can act on.
:::

## Template: plain-language data notice

\`\`\`text
About this [survey / data collection]
Why:          We want to understand [purpose, linked to an outcome].
What:         We will ask about [topics]. We will NOT ask for [e.g. names, contact details].
Who sees it:  Raw answers: [named role(s) only]. Everyone else sees grouped results only.
Small groups: We will not report any group smaller than [threshold].
How long:     Raw answers are deleted by [date]. Grouped results may be kept.
Your choice:  Taking part is optional. Saying no changes nothing about your place here.
              You can skip any question. [How to withdraw, if responses are identifiable.]
Questions:    Contact [name / role].
\`\`\`

## Try this

A sign-up form has a single box: "I agree to the community's use of my data". It covers the newsletter, attendance analysis and linking survey answers to activity logs. Would you treat a tick here as meaningful consent to the linking? Decide before reading on.

*Answer:* no. The uses are bundled, so a member who wants the newsletter has no way to refuse the linking, which is the use most people would not expect. Ask separately for separate purposes, explain the linking in plain words, and make refusing it free of consequences.

:::key No surprises, no pressure
Tell people plainly what you collect, why and who sees it; make declining genuinely free; and take extra care when the person asking holds power over the person answering.
:::`,
          keyTerms: [
            { term: "Informed consent", definition: "Agreement given freely by someone who understands what will be collected, why, who will see it, and how to decline or withdraw." },
            { term: "Power imbalance", definition: "A relationship in which one person can affect another's outcomes, such as marks or selection, which can make agreement less than free." },
            { term: "\"No surprises\" test", definition: "Checking whether a member who learned exactly what is collected and how it is used would be surprised or upset." },
          ],
          exercise: {
            type: "classify",
            title: "Meaningful consent or not?",
            prompt: "Sort each practice into whether it supports meaningful, voluntary consent or falls short of it.",
            categories: ["Supports meaningful consent", "Falls short"],
            items: [
              { text: "An anonymous survey collected by someone with no say over participants' marks, with a notice explaining purpose and use", category: "Supports meaningful consent" },
              { text: "Separate questions asking whether people agree to the survey and, separately, to linking it with attendance records", category: "Supports meaningful consent" },
              { text: "A notice saying taking part is optional and that skipping questions is fine, with a named contact for questions", category: "Supports meaningful consent" },
              { text: "A clear route for people to withdraw identifiable responses before a stated date", category: "Supports meaningful consent" },
              { text: "A manager asks their own team to complete a named survey about the manager's training sessions", category: "Falls short" },
              { text: "A sign-up page where agreeing to research use is pre-ticked and hidden under \"more options\"", category: "Falls short" },
              { text: "Survey answers collected for feedback are later linked to members' activity logs without telling them", category: "Falls short" },
              { text: "A form that must be completed before members can access the next session's materials", category: "Falls short" },
            ],
            explain:
              "Meaningful consent is informed, voluntary, specific and withdrawable. Power over the respondent, pre-ticked boxes, hidden uses and making participation a condition of access all undermine it.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A mentoring scheme's coordinator wants mentees' views on their mentors. Mentors are also the people who write mentees' references for future applications.",
              prompt: "Which plan best protects voluntary, honest responses?",
              options: [
                "Ask mentors to collect feedback from their own mentees at the end of each session",
                "Use a named form so that the coordinator can follow up any problems with each mentee personally",
                "Make completing the form a condition of receiving a reference, so every mentee responds",
                "Have the coordinator collect anonymous responses, share only grouped results and state that declining has no effect",
              ],
              answer: 3,
              feedback: [
                "Mentors hold power over references, so mentees may not feel free to be honest.",
                "Named forms make candour risky when references are at stake. Problems can be raised through a separate, confidential route.",
                "Making it a condition removes the choice entirely.",
                "Correct: separating the asker from the person with power, ensuring anonymity and stating that declining is free all protect voluntary, honest answers.",
              ],
              explain: "When the person asking holds power, separate collection from that person, make anonymity real and make declining genuinely free.",
            },
            {
              type: "single",
              prompt: "Your platform automatically logs when members view each page. Members never agreed to this specifically. What does this lesson suggest?",
              options: [
                "Explain plainly what is logged and why, and stop uses that would surprise members",
                "Nothing, as long as the logs are stored securely and kept private",
                "Pause the logging until every member has given explicit consent for it to be collected",
                "Use the logs freely for any purpose, because members accepted the platform's terms of service when they signed up",
              ],
              answer: 0,
              feedback: [
                "Correct: even where consent isn't the basis, transparency and the \"no surprises\" test still apply.",
                "Security matters, but members can still be surprised by what is logged and how it is used. Telling them is the point.",
                "Consent is one possible basis but not the only one, and some logging may be necessary. This lesson asks for transparency and restraint.",
                "Long terms that nobody reads don't make every use unsurprising or appropriate.",
              ],
              explain: "Apply the \"no surprises\" test to automatic data: tell members what is collected and avoid uses they would not expect.",
            },
          ],
          takeaways: [
            "Meaningful consent is informed, voluntary, specific, withdrawable and appropriate to the person.",
            "Power relationships change the meaning of \"yes\"; separate the asker from people with power and make anonymity real.",
            "Apply the \"no surprises\" test to all data, including automatic logs, and follow your organisation's policies and local law.",
          ],
          resources: [
            { title: "Informed consent (Wikipedia)", url: "https://en.wikipedia.org/wiki/Informed_consent", note: "Background on the elements of informed consent" },
            { title: "Personal data (Wikipedia)", url: "https://en.wikipedia.org/wiki/Personal_data", note: "What counts as personal data and how it is treated in different legal frameworks" },
          ],
        },
        {
          id: "minimisation-and-anonymity",
          title: "Data minimisation and anonymity",
          objectives: [
            "Apply data minimisation to a planned data collection",
            "Distinguish anonymisation from pseudonymisation and explain why the difference matters",
            "Recognise how small communities make re-identification easy, and reduce the risk",
          ],
          body: `The safest data is data you never collected. **Data minimisation** means collecting and keeping only the personal data you genuinely need for a stated purpose, and no more. It is a principle in many data protection frameworks, but it is also simple good sense: every extra field is something that can leak, be misused or make a respondent hesitate.

## Minimising in practice

Before collecting anything, go through each item and ask:

1. **What decision or indicator needs this?** If you can't name one, drop it.
2. **Can a less precise version do the job?** An age band instead of a date of birth; a region instead of a city; "less than a year / one to three years / more" instead of exact experience.
3. **Do we need it linked to a person?** Many questions can be asked anonymously.
4. **How long do we need it?** Set a deletion date for raw data when you plan the collection, not later.
5. **Who needs to see it?** Usually far fewer people than would like to.

Minimisation also applies to **free text**. Open comments are valuable, but people often identify themselves or others in them. Plan to read and redact before sharing quotes.

## Personal data, pseudonymised data and anonymous data

**Personal data** is information that relates to an identifiable person, directly or indirectly. A name or email address identifies someone directly. A combination of details, such as role, time zone and years of experience, can identify someone indirectly.

**Pseudonymisation** replaces direct identifiers with codes, for example "Member 017", while a key somewhere links the codes back to people. It reduces risk, and it is useful when you need to follow the same person over time. But pseudonymised data can still be linked back, so it should still be treated as personal data.

**Anonymisation** means the data can no longer reasonably be linked back to anyone, by you or by anyone else. True anonymisation is harder than it sounds, especially in small groups.

## Why small communities re-identify easily

In a national survey, "female, aged 30 to 39, in Nairobi" describes a great many people. In a forty-person study group, it may describe one. Details that seem harmless on their own, called **quasi-identifiers**, become identifying in combination. Everyone in the group may know who the only member in a particular time zone is, or who the only person with more than ten years' experience is.

A useful idea from privacy research is **k-anonymity**: every combination of quasi-identifiers in a released data set should be shared by at least *k* people, so that no answer can be narrowed down to fewer than *k* individuals. You don't need to compute it formally to use the idea. Ask: "for any row, how many members could this be?" If the answer is one or two, coarsen or remove details.

:::note Illustrative case study: the helpful extra questions
A fictional open-source project of about sixty regular contributors runs a contributor-experience survey. To "understand diversity", the draft includes country, employer, exact years of experience and primary programming language. Before sending it, a maintainer tries a simple exercise: using only public information, can she guess who wrote each of five test responses written by volunteers? She identifies four of the five, mainly from the employer and country combination.

The team removes employer, turns country into a broad region and experience into three bands, and moves language into an optional question that is reported only for groups above a minimum size. They also add a line to the notice explaining what was removed and why, which several contributors later mention as a reason they felt safe answering honestly.
:::

:::example Illustrative scenario: Leila's form review
Leila, a fictional volunteer at a community maker space that runs evening electronics classes, is asked to "add a few demographic questions" to the end-of-course survey. She lists every proposed field with the decision it would inform. Date of birth, home postcode and phone number have no decision attached, so she drops them. Age becomes an optional band, used only to check whether evening timing suits all age groups, and reported only if each band has enough responses. She schedules raw responses for deletion two months after the course ends.
:::

## Template: data inventory

\`\`\`text
Data inventory: [collection name]        Owner: [name]   Raw data deleted by: [date]
Field             Needed for (indicator/decision)   Precision needed     Linked to person?   Who sees raw   Keep?
[e.g. age]        [timing decision]                 [band: <25/25-44/45+] [no]                [owner only]   [yes]
[e.g. employer]   [none]                            [-]                  [-]                 [-]            [no]
Free text:  redact names and identifying details before any quote is shared.
Quasi-identifier check: could any row describe only one or two members?  [y/n, action]
\`\`\`

## Common mistakes

- **"We might need it later."** Collecting just in case is the opposite of minimisation. Collect for a named purpose.
- **Calling pseudonymised data anonymous.** If a key exists, it can be linked back. Treat it as personal data.
- **Forgetting combinations.** Each detail may be harmless; together they can single someone out.
- **Sharing raw comments.** Free text often identifies people. Redact before quoting.

:::key Collect less, coarsen more, and ask "how many people could this be?"
Minimise what you collect, keep it for as short a time as you can, treat pseudonymised data as personal, and remember that in small communities a few details can identify anyone.
:::`,
          keyTerms: [
            { term: "Data minimisation", definition: "Collecting and keeping only the personal data you genuinely need for a stated purpose." },
            { term: "Pseudonymisation", definition: "Replacing direct identifiers with codes while a key can still link them back; the data remains personal data." },
            { term: "Quasi-identifier", definition: "A detail, such as region or role, that is not identifying alone but can identify someone in combination with others." },
            { term: "k-anonymity", definition: "A privacy idea in which each combination of quasi-identifiers in released data is shared by at least k people." },
          ],
          exercise: {
            type: "reflect",
            title: "Check a breakdown for re-identification and coarsen it",
            prompt: `A fictional 30-member community wants to publish survey results broken down by region and years of experience. Its data ethics plan says every published combination must describe at least **k = 3** people. The synthetic counts of respondents are:

| Region | Under 1 year | 1 to 5 years | Over 5 years |
|---|---|---|---|
| North | 4 | 3 | 1 |
| South | 5 | 4 | 2 |
| East | 2 | 3 | 1 |
| West | 3 | 1 | 1 |

1. List every cell that breaks the k = 3 rule. How many are there?
2. Propose a coarsened breakdown in which every cell describes at least 3 people, and show the new counts.
3. Say what your coarsening loses, and how you would decide whether the breakdown is still worth publishing.`,
            guidance: `Check your answer:

- **Six cells break the rule:** North over 5 years (1), South over 5 years (2), East under 1 year (2), East over 5 years (1), West 1 to 5 years (1) and West over 5 years (1).
- **Merging experience into two bands is not enough on its own.** "Under 1 year" and "1 year or more" gives North 4 and 4, South 5 and 6, East 2 and 4, West 3 and 2, so East and West still each have a cell of 2.
- **Workable options include:**
  - experience alone: 14, 11 and 5;
  - region alone: 8, 11, 6 and 5;
  - two regions by two bands. North and East together give 6 and 8; South and West together give 8 and 8.

A strong answer:

- **Justifies the choice by purpose.** If the question is about newcomers, experience alone keeps the comparison that matters.
- **Names what is lost**, such as regional differences, and says so in the method note.
- **Treats k = 3 as a floor, not a target.** In a group this small, fewer breakdowns is often the honest choice.`,
          },
          check: [
            {
              type: "single",
              prompt: "A survey file replaces names with codes such as \"M-014\", and a separate spreadsheet links each code to a name. How should the survey file be treated?",
              options: [
                "As anonymous data, because no names or email addresses appear anywhere in the survey file itself",
                "As public data, because the codes are meaningless to anyone outside the community",
                "As personal data, because it is pseudonymised and can be linked back",
                "As deleted data, because the original names have been removed from the file",
              ],
              answer: 2,
              feedback: [
                "While a key exists, the data can be linked back, so it isn't anonymous.",
                "Codes don't make data public; anyone with the key, or enough context, can link them back.",
                "Correct: pseudonymised data is still personal data and needs the same care.",
                "The data still exists and is still linkable; nothing has been deleted.",
              ],
              explain: "Pseudonymisation reduces risk but doesn't anonymise. If a key exists, treat the data as personal data.",
            },
            {
              type: "scenario",
              scenario:
                "A twenty-member online study group plans to publish survey results broken down by time zone and years of experience. Only one member lives in a particular time zone.",
              prompt: "What is the main risk, and the best response?",
              options: [
                "There is no identification risk in results that contain no names",
                "That member's answers can be identified; combine or remove the breakdown so no group describes one or two people",
                "The risk is low and the breakdown can be published unchanged",
                "The breakdown is fine as long as the raw data is deleted after the results are published",
              ],
              answer: 1,
              feedback: [
                "Leaving out names isn't enough; the time zone alone points to one person.",
                "Correct: in a small group, a single quasi-identifier can identify someone. Coarsen or remove it.",
                "The risk is high, not low: anyone who reads the results can identify the member from the time zone.",
                "Deleting raw data later doesn't undo what the published breakdown reveals.",
              ],
              explain: "In small communities, quasi-identifiers can single people out. Coarsen or remove breakdowns so each group contains several people.",
            },
          ],
          takeaways: [
            "Collect only what a named purpose needs, at the lowest precision that works, and set deletion dates in advance.",
            "Pseudonymised data can be linked back and is still personal data; true anonymisation is hard.",
            "In small communities, combinations of quasi-identifiers can identify anyone, so ask how many people each row could describe.",
          ],
          resources: [
            { title: "Sweeney (2002), k-anonymity: a model for protecting privacy", url: "https://doi.org/10.1142/S0218488502001648", note: "International Journal of Uncertainty, Fuzziness and Knowledge-Based Systems 10(5), 557-570. The original k-anonymity paper" },
            { title: "Data minimization (Wikipedia)", url: "https://en.wikipedia.org/wiki/Data_minimization", note: "The principle and how it appears in data protection frameworks" },
            { title: "Personal data (Wikipedia)", url: "https://en.wikipedia.org/wiki/Personal_data", note: "Direct and indirect identification, and pseudonymous data" },
          ],
        },
        {
          id: "aggregation-thresholds",
          title: "Aggregation thresholds and who sees what",
          objectives: [
            "Explain why small groups must be suppressed or combined in published results",
            "Apply a threshold with complementary suppression in JavaScript",
            "Design access tiers so that each person sees only the level of data they need",
          ],
          body: `Imagine a community report that says: "Belonging scores were high overall, but among members over sixty, average agreement was low." If the community has two members over sixty, everyone now knows roughly how those two people answered. Nobody's name was published, yet two people's private views have been exposed. This is why responsible reporting uses an **aggregation threshold**: a minimum group size below which results are not shown.

## Choosing and applying a threshold

A threshold says: "We will not report any figure based on fewer than *n* people." Thresholds such as five or ten are common choices, but the right number depends on how small your community is and how sensitive the question is. A question about stress or safety deserves a higher threshold than one about preferred meeting times.

Three rules make thresholds work:

1. **Decide in advance.** Write the threshold in your data ethics plan and data notice before you see the results, so that it can't be bent to show or hide a convenient finding.
2. **Apply it to every breakdown**, including charts, quotes and tables in appendices.
3. **Prefer combining to hiding** where you can. Merging two small groups into a larger "other" or a broader band often keeps useful information while protecting individuals.

Apply the threshold to the number of people a figure is based on, not only to the number giving a particular answer. "0% of the three respondents in this group agreed" tells readers exactly how all three answered.

## The subtraction problem

Hiding one small group is not always enough. If you publish a total and every group except one, anyone can work out the hidden group by subtraction. Suppose 40 members answered, and you publish groups of 22, 9 and 6, with one group marked "fewer than 5". Readers can calculate that the hidden group has 3 members, and if you also publish the overall average, they may be able to estimate those three people's answers.

The standard response is **complementary suppression**: when only one group falls below the threshold, also hide the next smallest group, so that neither can be recovered by subtraction.

Hiding two or more small groups is not automatically safe either. Suppose 32 members answered and you publish 20 and 9, hiding two groups of 1 and 2. Readers can subtract to learn that the hidden groups total 3 people, which is itself below the threshold. So the complete rule is: **keep hiding the next smallest group until at least two groups are hidden and the hidden groups together reach the threshold**, or combine the small groups into an "other" group that does. If your report has a two-way table (for example year of study by format), the same subtraction works along every row and every column, so check both directions. Statistical agencies use far more sophisticated disclosure-control methods, but this rule catches the most common leaks in small community reports. In the exercise you will implement it.

## Who sees what

Not everyone needs the same level of detail. A simple set of **access tiers** keeps exposure low:

| Tier | What it contains | Who sees it |
|---|---|---|
| Raw data | Individual responses, possibly with identifiers or a pseudonym key | One or two named people, for a limited time |
| Working data | Pseudonymised or de-identified records used for analysis | The small analysis team |
| Published results | Aggregated figures that meet the threshold, redacted quotes | The community and anyone it chooses to share with |

Good habits follow from the tiers: raw exports are never pasted into group chats, analysis happens on the working data, and only published results leave the team. Write the tiers down so that a new volunteer doesn't have to guess.

Organisers sometimes ask to see raw answers so that they can follow up a worrying response. If you want to be able to respond to individual concerns, design a separate, optional and named route for it, such as a "please contact me" choice or a link to your usual support or safeguarding contact, rather than unmasking anonymous answers after the fact.

:::example Illustrative scenario: Ama's student society report
Ama, a fictional committee member of a university computing society, prepares a belonging report broken down by year of study. Most years have between twelve and thirty respondents, but only three postgraduates responded. The society's agreed threshold is five.

Ama suppresses the postgraduate figure. Because the report also shows a total, she checks the subtraction problem: with only one group hidden, its count could be recovered. She combines postgraduates with final-year students into "final year and postgraduate", which is above the threshold, and adds a footnote: "Groups with fewer than five respondents are combined or not shown." She shares the raw responses with nobody, and deletes them on the date stated in the survey notice.
:::

## Template: release rules

\`\`\`text
Release rules: [collection name]
Threshold: no figure, chart or quote based on fewer than [n] people.
If any group is below threshold: combine small groups, or keep hiding the next smallest until 2+ groups are hidden and they total at least [n].
Totals: check every published total for subtraction leaks.
Quotes: redact names and details; never quote from a group below threshold.
Access tiers:  Raw: [names], until [date].  Working: [names].  Published: [audience].
Never: share raw exports in chat, email attachments or public drives.
\`\`\`

## Common mistakes

- **Choosing the threshold after seeing results.** Decide it in advance and publish it.
- **Hiding one cell but publishing the total.** Check for subtraction leaks and use complementary suppression or combining.
- **Forgetting quotes and charts.** A quote from "our only postgraduate respondent" breaks the threshold as surely as a table does.
- **Everyone having the raw data.** Use access tiers so that raw data stays with very few people.

:::key Small groups need protecting, even without names
Set a threshold in advance, combine or suppress small groups, watch for subtraction leaks, and give each person only the level of data they need.
:::`,
          keyTerms: [
            { term: "Aggregation threshold", definition: "A minimum group size below which results are suppressed or combined." },
            { term: "Complementary suppression", definition: "Hiding extra groups so that no suppressed group, or sum of suppressed groups below the threshold, can be worked out by subtracting the others from a total." },
            { term: "Access tiers", definition: "Levels of data access, such as raw, working and published, each limited to the people who need it." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Suppress small groups safely",
            prompt: `**Optional coding extension.** You can complete the course without writing code. **No-code route:** apply the rules below by hand to Year 1: 12, Year 2: 3, Year 3: 9, Year 4: 6 with a threshold of 5. Check yourself: Year 2 is hidden by rule 1; one hidden group is not enough, so the next-smallest, Year 4, is hidden too; the hidden counts total 9, which meets the threshold, so Year 1 and Year 3 are published.

Write \`suppressSmallGroups(groups, threshold)\`. It receives an array such as \`[{ label: "Year 1", count: 12 }, ...]\` and returns a **new** array, in the **same order**, where each item is \`{ label, count }\` and \`count\` is replaced by \`null\` for suppressed groups.

Rules:

1. Suppress every group whose \`count\` is below \`threshold\`. A count equal to the threshold is kept.
2. **Complementary suppression:** if any group was suppressed by rule 1, keep suppressing the smallest remaining group until **at least two** groups are suppressed **and** the suppressed counts add up to at least \`threshold\` (or no groups remain). Otherwise a hidden group, or the combined size of the hidden groups, could be recovered by subtraction from a total.
3. Do not change the input array or its objects.

The starter simply drops small groups, which both hides that they exist and leaves the subtraction leak open. All data here is synthetic.`,
            starter: `function suppressSmallGroups(groups, threshold) {
  return groups.filter((g) => g.count >= threshold);
}

console.log(suppressSmallGroups([
  { label: "Year 1", count: 12 },
  { label: "Year 2", count: 3 },
  { label: "Year 3", count: 7 },
  { label: "Postgraduate", count: 9 },
], 5));
`,
            solution: `function suppressSmallGroups(groups, threshold) {
  const hidden = new Set(groups.filter((g) => g.count < threshold).map((g) => g.label));
  if (hidden.size > 0) {
    const remaining = groups
      .filter((g) => !hidden.has(g.label))
      .sort((a, b) => a.count - b.count);
    const hiddenTotal = () => groups.filter((g) => hidden.has(g.label)).reduce((sum, g) => sum + g.count, 0);
    while ((hidden.size < 2 || hiddenTotal() < threshold) && remaining.length > 0) {
      hidden.add(remaining.shift().label);
    }
  }
  return groups.map((g) => ({ label: g.label, count: hidden.has(g.label) ? null : g.count }));
}

console.log(suppressSmallGroups([
  { label: "Year 1", count: 12 },
  { label: "Year 2", count: 3 },
  { label: "Year 3", count: 7 },
  { label: "Postgraduate", count: 9 },
], 5));
`,
            tests: [
              { name: "two small groups are both hidden; others kept in order", check: "JSON.stringify(suppressSmallGroups([{label:'A',count:12},{label:'B',count:3},{label:'C',count:7},{label:'D',count:2}], 5)) === JSON.stringify([{label:'A',count:12},{label:'B',count:null},{label:'C',count:7},{label:'D',count:null}])" },
              { name: "one small group also hides the next smallest", check: "JSON.stringify(suppressSmallGroups([{label:'A',count:12},{label:'B',count:3},{label:'C',count:7},{label:'D',count:9}], 5)) === JSON.stringify([{label:'A',count:12},{label:'B',count:null},{label:'C',count:null},{label:'D',count:9}])" },
              { name: "two tiny groups that together stay below the threshold also hide the next smallest", check: "JSON.stringify(suppressSmallGroups([{label:'A',count:20},{label:'B',count:1},{label:'C',count:2},{label:'D',count:9}], 5)) === JSON.stringify([{label:'A',count:20},{label:'B',count:null},{label:'C',count:null},{label:'D',count:null}])" },
              { name: "no published total can reveal a hidden group or a hidden sum below the threshold", check: "(() => { const g=[{label:'A',count:20},{label:'B',count:1},{label:'C',count:2}]; const r=suppressSmallGroups(g,5); const hid=g.filter((x,i)=>r[i].count===null); return hid.length>=2 && hid.reduce((s,x)=>s+x.count,0)>=5; })()" },
              { name: "no small groups leaves everything visible", check: "JSON.stringify(suppressSmallGroups([{label:'A',count:12},{label:'B',count:8}], 5)) === JSON.stringify([{label:'A',count:12},{label:'B',count:8}])" },
              { name: "a count equal to the threshold is kept", check: "JSON.stringify(suppressSmallGroups([{label:'A',count:5},{label:'B',count:6}], 5)) === JSON.stringify([{label:'A',count:5},{label:'B',count:6}])" },
              { name: "uses the threshold it is given", check: "JSON.stringify(suppressSmallGroups([{label:'A',count:8},{label:'B',count:30},{label:'C',count:9}], 10)) === JSON.stringify([{label:'A',count:null},{label:'B',count:30},{label:'C',count:null}])" },
              { name: "does not change the input", check: "(() => { const g = [{label:'A',count:2},{label:'B',count:9},{label:'C',count:6}]; suppressSmallGroups(g, 5); return g.length === 3 && g[0].count === 2 && g[1].count === 9 && g[2].count === 6 && g[0].label === 'A'; })()" },
            ],
            hints: [
              "First collect the labels of groups below the threshold, for example in a Set.",
              "If any label was collected, sort a copy of the other groups by count, then keep adding the smallest one's label while fewer than two are hidden or the hidden counts add up to less than the threshold.",
              "Build the result with groups.map(...) so the order is kept and the input objects are not changed.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A report shows 30 respondents in total and lists four groups: 14, 8, 5 and one marked \"fewer than 5\". The threshold is 5.",
              prompt: "What is the problem?",
              options: [
                "Subtraction reveals the hidden group, so hide a second group or combine groups",
                "Nothing; the small group is hidden as the threshold requires",
                "The threshold should be lowered to 3 after all, so that every group can be shown in full",
                "The total should be rounded to the nearest ten so that readers can no longer subtract",
              ],
              answer: 0,
              feedback: [
                "Correct: 30 minus 14, 8 and 5 reveals the hidden group has 3 respondents. Hiding the next-smallest group too (3 + 5 = 8, at least the threshold) or combining groups closes the leak.",
                "One cell was hidden, but the total makes it recoverable by subtraction.",
                "Changing the threshold after seeing results defeats its purpose.",
                "Rounding is one disclosure-control technique, but it doesn't fit this report well and wasn't planned in advance; combining or complementary suppression is simpler.",
              ],
              explain: "If only one group is hidden and a total is published, subtraction reveals it. Hide a second group or combine groups.",
            },
            {
              type: "single",
              prompt: "Who should normally have access to raw, individual survey responses in a community?",
              options: [
                "All organisers and moderators, so that anyone can follow up a concerning answer",
                "Any member who asks, in the interest of full transparency about the community",
                "One or two named people, for a limited time stated in the data notice",
                "Nobody; responses should be aggregated automatically before anyone sees them",
              ],
              answer: 2,
              feedback: [
                "Wide access increases exposure. Concerns can be handled through a defined route by the named people.",
                "Transparency means publishing aggregated results and explaining methods, not sharing individual answers.",
                "Correct: raw data stays with very few named people, for a limited time.",
                "Someone usually has to handle raw data briefly to check and analyse it; the aim is to limit who and for how long.",
              ],
              explain: "Use access tiers: raw data with one or two named people for a limited time, working data with the analysis team, published results for everyone.",
            },
          ],
          takeaways: [
            "Set an aggregation threshold in advance and apply it to every table, chart and quote.",
            "Hiding one small group isn't enough when totals are published; use complementary suppression or combine groups.",
            "Use access tiers so raw data stays with very few people, and only aggregated results are shared.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A bootcamp instructor plans to ask her current students, by name, how inclusive they find her sessions, the week before final grades are decided.",
            prompt: "What is the most important change to make?",
            options: [
              "Keep names, but promise in writing that answers will not affect anyone's grade",
              "Collect responses anonymously through someone without grading power, after grades are released",
              "Ask the same questions face to face in one-to-one meetings during the final week instead",
              "Make it anonymous, but have her collect it in class that week before grading",
            ],
            answer: 1,
            feedback: [
              "A promise can't remove the pressure when the person who grades still reads named answers.",
              "Correct: separating collection from the person with grading power, making it anonymous and timing it after grades all protect voluntary, honest answers.",
              "Face-to-face questioning by the person who grades makes candour even harder.",
              "Anonymity helps, but the timing and her presence still put pressure on students.",
            ],
            explain: "When the asker holds power, separate collection from them, make responses anonymous and avoid sensitive timing.",
          },
          {
            type: "multi",
            prompt: "In a thirty-member community, which published details could identify an individual? Select all that apply.",
            options: [
              "Results for \"members in the Pacific time zone\" when only one member lives there",
              "An unattributed quote about a theme that nine members raised in interviews",
              "The overall share of respondents who agreed with a belonging statement",
              "Average scores for \"members with over ten years' experience\" when two such members responded",
              "Results for \"members who joined this year\" when twelve such members responded",
            ],
            answers: [0, 3],
            feedback: [
              "Yes: a group of one is that person.",
              "No: a quote with no identifying description, on a theme many people raised, doesn't point to one person. Check the wording itself for identifying details before publishing.",
              "No: an overall figure across all respondents doesn't single anyone out, assuming the group is above threshold.",
              "Yes: a group of two below a sensible threshold exposes both people's answers.",
              "No: a group of twelve is above a sensible threshold, so on its own it doesn't single anyone out.",
            ],
            explain: "In small communities, groups of one or two can identify people. Apply a threshold to every breakdown, and check quotes for identifying descriptions as well as names.",
          },
          {
            type: "single",
            prompt: "Which is the best example of data minimisation for a survey that only needs to check whether session times suit people of different ages?",
            options: [
              "Collect an optional age band and report only groups above the threshold",
              "Collect exact dates of birth so that the age analysis is as precise as possible",
              "Collect dates of birth and home postcodes in case a future analysis needs them",
              "Collect full names and ages so that organisers can follow up with individuals",
            ],
            answer: 0,
            feedback: [
              "Correct: an optional band is enough for the decision, and reporting rules protect small groups.",
              "Exact dates of birth are more precise than the decision needs.",
              "Collecting \"in case\" is the opposite of minimisation.",
              "Names aren't needed for a timing decision and make the data identifiable.",
            ],
            explain: "Minimisation means the least data, at the lowest precision, that serves the stated purpose.",
          },
          {
            type: "fill",
            prompt: "Replacing names with codes, while a separate key can still link the codes back to people, is called ____.",
            accept: ["pseudonymisation", "pseudonymization", "pseudonymising", "pseudonymizing"],
            explain: "Pseudonymisation reduces risk but the data can still be linked back, so it remains personal data.",
          },
          {
            type: "order",
            prompt: "Put these steps for releasing a breakdown of survey results safely in order.",
            items: [
              "Write the threshold into the data ethics plan before collecting data",
              "Calculate results for each group from the working data",
              "Combine or suppress any group below the threshold",
              "Check totals for subtraction leaks and hide or combine more groups until the hidden ones reach the threshold",
              "Publish the aggregated results with a note explaining the threshold",
            ],
            explain: "Decide the rule in advance, calculate, apply the threshold, close subtraction leaks, then publish with a transparent note.",
          },
          {
            type: "short",
            prompt: "A colleague says: \"Our survey is anonymous, so it's fine to publish results for every group, however small.\" Explain why you disagree, and what you would do instead.",
            modelAnswer:
              "Removing names doesn't make small groups safe. In a small community, a group with one or two people in it, such as the only member in a time zone, effectively identifies those people, so publishing their group's result reveals their answers. Totals can also let readers work out a hidden group by subtraction. I would set a minimum group size in advance, combine or suppress any group below it, hide or combine further groups whenever a total would let readers recover a hidden group or a hidden sum below the threshold, apply the same rule to charts and quotes, and explain the rule in the report.",
            keyPoints: [
              "Anonymous responses can still be identified through small groups or combinations of details",
              "A threshold should be set in advance and applied to every breakdown",
              "Totals can reveal a hidden group, or the combined size of hidden groups, by subtraction, so use complementary suppression or combining",
              "The rule should cover quotes and charts and be explained in the report",
            ],
          },
        ],
      },
    },
    {
      id: "collecting-data-well",
      title: "Collecting data well",
      summary: "Design short surveys with well-written Likert and open items, understand response rates and the biases that distort answers, and use interviews and mixed methods to explain what the numbers show.",
      lessons: [
        {
          id: "survey-design",
          title: "Designing surveys people can answer honestly",
          objectives: [
            "Write survey items that map to indicators and avoid common wording flaws",
            "Use Likert items appropriately, including scale labels and midpoints",
            "Pre-test a survey with a small think-aloud check before sending it",
          ],
          body: `A survey is often the only way to learn about outcomes such as belonging, confidence and wellbeing, which no platform log can show. It is also easy to get wrong. A badly worded question produces numbers that look precise and mean very little. Good survey design is mostly about respect: asking people only what you need, in words they can answer honestly, in as little of their time as possible.

## Start from your indicators

Every item in a survey should earn its place. Before writing any questions, list the indicators from your indicator set that need survey evidence. Then write the fewest items that provide it. A short survey that people finish is worth far more than a long one they abandon halfway. As a rough guide, if a survey takes more than about five to ten minutes, look hard at what can be cut.

## Kinds of item

- **Closed questions** offer fixed answers, such as yes/no or a list of options. They are quick to answer and analyse.
- **Likert items** present a statement and an ordered agreement scale. The format is named after the psychologist Rensis Likert. Strictly, a *Likert scale* is the combination of several related items; a single statement with an agreement scale is a *Likert item*.
- **Open questions** invite free text. They take longer to answer and analyse, but they capture what you didn't think to ask.

## Writing good Likert items

1. **One idea per statement.** "The sessions are useful and well organised" asks two things. Split it.
2. **Plain, specific wording.** "I know who to ask when I'm stuck" beats "Support structures are adequate".
3. **Label every point** on the scale, not just the ends, so everyone reads it the same way.
4. **Decide on a midpoint deliberately.** A neutral "neither agree nor disagree" lets people who genuinely feel neutral say so; removing it forces a lean. Either can be defended, but be consistent.
5. **Treat the answers as ordered categories.** The gap between "agree" and "strongly agree" is not necessarily the same as between "neutral" and "agree". Reporting the share who agree, or the full distribution, is usually safer than reporting an average score.

## Common wording flaws

| Flaw | Example | Better |
|---|---|---|
| Double-barrelled | "Mentors are friendly and knowledgeable" | Two separate items |
| Leading | "How much did you enjoy our excellent sessions?" | "How useful were the sessions for you?" |
| Absolute | "I always feel welcome" | "I feel welcome here" (or ask how often, with a frequency scale) |
| Double negative | "I don't feel unable to ask questions" | "I feel able to ask questions" |
| Vague time frame | "Do you attend regularly?" | "How many sessions did you attend this month?" |
| Jargon | "Rate the efficacy of the onboarding pathway" | "How easy was it to get started?" |

Make sensitive questions optional, offer "prefer not to say", and avoid questions whose answers you have no plan to use.

## Pre-test before you send

Even experienced survey writers are surprised by how others read their questions. Before sending, ask two or three people similar to your members to complete the survey while thinking aloud, explaining what each question means to them and how they chose an answer. This is sometimes called a **cognitive interview**. It reliably reveals ambiguous words, missing options and questions that feel intrusive.

A note on one popular question: the **Net Promoter Score** asks how likely people are to recommend something, on a scale from 0 to 10. It is widely used in business, and its usefulness is debated even there. For a learning community, it measures willingness to recommend, not learning, belonging or wellbeing, so treat it with caution if you use it at all.

:::example Illustrative scenario: Ngozi's first draft
Ngozi, a fictional organiser of a weekend coding club for teenagers run with a local charity, drafts an end-of-term survey with twenty-four questions. She maps each one to the club's indicator set and finds that only nine relate to any indicator. She cuts the rest.

Two members of the youth panel test the remaining items aloud, with the charity's agreement and following its safeguarding and consent procedures. One stumbles on "Mentors are patient and clear": her mentor was patient but not always clear, and she didn't know how to answer. Another reads "I always feel welcome" and says, "Nobody *always* feels welcome." Ngozi splits the first item, rewrites the second as "I feel welcome here", adds "prefer not to say" to the question about home access to a computer, and moves it to the end.
:::

## Template: survey item bank

\`\`\`text
Survey item bank: [survey name]                       Target time: [minutes]
#  Item wording                                   Type        Scale / options                        Indicator it serves   Optional?
1  "I know who to ask when I'm stuck."            Likert      Strongly disagree ... Strongly agree   Belonging             No
2  "My workload as a volunteer is manageable."    Likert      (same five labelled points)            Wellbeing             No
3  "What is one thing that would make it easier   Open        free text                              Belonging (explain)   Yes
    to take part?"
Checks: one idea per item / no leading words / every point labelled / sensitive items optional
Pre-tested with: [n people, date, changes made]
\`\`\`

## Common mistakes

- **Asking everything you are curious about.** Every unused question costs respondents' time and trust.
- **Double-barrelled items.** If someone agrees with half the statement, their answer is meaningless.
- **Averaging agreement scales without thought.** Report shares and distributions; be cautious about averages of ordered categories.
- **Skipping the pre-test.** A short think-aloud with two or three people catches problems you can't see yourself.

:::key Short, plain and pre-tested
Ask only what serves an indicator, write one clear idea per item, label every scale point, and test the survey aloud with a few people before sending it.
:::`,
          keyTerms: [
            { term: "Likert item", definition: "A statement answered on an ordered agreement scale, such as from \"strongly disagree\" to \"strongly agree\"." },
            { term: "Double-barrelled question", definition: "A question that asks about two things at once, so a single answer cannot be interpreted." },
            { term: "Cognitive interview", definition: "A pre-test in which someone answers survey questions while thinking aloud, to reveal how they interpret them." },
          ],
          exercise: {
            type: "classify",
            title: "Clear item or flawed item?",
            prompt: "Sort these draft survey items for a learning community into clear items and flawed items.",
            categories: ["Clear item", "Flawed item"],
            items: [
              { text: "\"I know who to ask when I'm stuck.\" (strongly disagree to strongly agree)", category: "Clear item" },
              { text: "\"How many sessions did you attend this month?\" (0, 1, 2, 3, 4 or more)", category: "Clear item" },
              { text: "\"What is one thing that would make it easier for you to take part?\" (optional, free text)", category: "Clear item" },
              { text: "\"My volunteer workload is manageable.\" (five labelled points)", category: "Clear item" },
              { text: "\"The mentors are friendly and knowledgeable.\"", category: "Flawed item" },
              { text: "\"How much did you love our brilliant new study guides?\"", category: "Flawed item" },
              { text: "\"I never feel unable to contribute in sessions.\"", category: "Flawed item" },
              { text: "\"Rate the efficacy of the community's engagement architecture.\"", category: "Flawed item" },
            ],
            explain:
              "Clear items ask one thing, in plain words, with specific time frames or labelled scales. The flawed items are double-barrelled (friendly and knowledgeable), leading (love, brilliant), double negative and absolute (never, unable), or full of jargon.",
          },
          check: [
            {
              type: "single",
              prompt: "Why is \"The sessions are useful and well organised\" a weak survey item?",
              options: [
                "Because it is far too short for respondents to understand what it means",
                "Because organisation is not something members are able to judge fairly",
                "Because it should be an open question rather than a Likert item",
                "Because it asks about two things at once, so an answer can't be interpreted",
              ],
              answer: 3,
              feedback: [
                "Length isn't the problem; short items are often good.",
                "Members can judge organisation; the problem is combining it with usefulness.",
                "Likert items can work well for both ideas, as long as each is asked separately.",
                "Correct: it is double-barrelled. Someone who finds the sessions useful but chaotic can't answer accurately.",
              ],
              explain: "Each item should contain one idea. Split double-barrelled items into separate statements.",
            },
            {
              type: "scenario",
              scenario:
                "Your survey asks members to rate \"I feel I belong here\" on a five-point scale from strongly disagree to strongly agree. A colleague wants to report the result as \"average belonging score: 3.7\".",
              prompt: "What is a better way to report it?",
              options: [
                "Report the average to two decimal places, such as 3.74, so that the figure is more precise",
                "Report the share who agree or strongly agree, and show the full distribution",
                "Convert the average score into a percentage of the maximum possible, then report that figure",
                "Report only the most common answer, since that best represents what most members think",
              ],
              answer: 1,
              feedback: [
                "More decimal places add false precision to a figure that is already hard to interpret.",
                "Correct: shares and distributions respect that the answers are ordered categories and are easier to understand.",
                "A percentage of the maximum is still an average of ordered categories in disguise.",
                "The most common answer hides the spread, including any members who strongly disagree.",
              ],
              explain: "Likert answers are ordered categories. Shares and full distributions are usually clearer and safer than averages.",
            },
          ],
          takeaways: [
            "Every item should serve an indicator; keep surveys short enough that people finish them.",
            "Write one plain idea per item, avoid leading, absolute and double-negative wording, and label every scale point.",
            "Report Likert results as shares and distributions, and pre-test with a short think-aloud.",
          ],
          resources: [
            { title: "Likert scale (Wikipedia)", url: "https://en.wikipedia.org/wiki/Likert_scale", note: "Likert items and scales, midpoints, and debates about analysing them" },
            { title: "Net promoter score (Wikipedia)", url: "https://en.wikipedia.org/wiki/Net_promoter_score", note: "How the score works and the criticisms made of it" },
          ],
        },
        {
          id: "bias-and-response-rates",
          title: "Bias, response rates and who is missing",
          objectives: [
            "Calculate a response rate and explain why non-response bias matters more than the rate alone",
            "Recognise common response biases in community surveys",
            "Improve response humanely and check how representative respondents are",
          ],
          body: `A survey only hears from the people who answer it. If they differ from the people who don't, in ways that matter for your questions, your results can be badly misleading however carefully the items were written. In learning communities this is not a minor technicality. The people you most need to hear from, those who are struggling, drifting away or feeling excluded, are often the least likely to respond.

## Response rate and non-response bias

The **response rate** is the number of people who responded divided by the number invited. It is worth reporting, but it doesn't settle the question that matters: are the respondents different from the non-respondents in ways that affect the answers? That difference is **non-response bias**.

A low response rate does not automatically mean bias, and a high one does not guarantee its absence. What helps is to compare respondents with the whole group on things you already know without the survey, such as when people joined, which cohort they belong to, or whether they are still attending. If respondents are mostly long-standing, regular attenders, a high belonging score may simply reflect who answered.

## Biases in the answers themselves

Even among respondents, answers can be distorted:

- **Social desirability bias.** People give the answer they think is acceptable or expected, especially to people they know.
- **Acquiescence bias.** Some respondents tend to agree with statements regardless of content. Mixing in some items worded in the opposite direction can help reveal it, though it can also confuse, so pre-test.
- **Recall bias.** People remember recent or vivid events more than typical ones. Ask about specific, recent periods.
- **Order effects.** Earlier questions can colour later ones. Put general questions before specific ones, and sensitive questions later.
- **Survey fatigue.** Too many surveys, or too long a survey, produce rushed answers or none at all.

## Improving response without pressure

You want more people, and more kinds of people, to respond. You do not want to coerce them, which would undermine both ethics and honesty.

1. **Keep it short** and say how long it takes.
2. **Explain the purpose** and what will happen with the results.
3. **Close the loop.** Members respond more readily when they have seen earlier feedback lead to changes.
4. **Time it well**, avoiding busy periods, and keep it open long enough for people with irregular schedules.
5. **Make it accessible**: works on a phone, plain language, screen-reader friendly, and other formats on request.
6. **Send one friendly reminder**, not a stream of them.
7. **Reach people who left.** A short, optional exit question, or a gentle message to people who stopped coming, can capture the views a current-member survey never will.

:::note Illustrative case study: the satisfied survivors
A fictional online maths tutoring community surveys its members at the end of each term and reports consistently high satisfaction. A new volunteer notices that the survey is only sent to people still registered at the end of term. Anyone who dropped out during the term never receives it.

The team adds a two-question optional message for people who leave: "What was the main reason you stopped?" and "What, if anything, could we have done differently?" Over the following term, a cluster of answers points to the same problem: sessions moved to a time that clashed with school pick-up. The end-of-term survey had shown nothing, because the people affected were no longer there to be asked. This is the problem of survivorship bias, which module 6 examines in detail.
:::

:::example Illustrative scenario: Rahul's representativeness check
Rahul, a fictional coordinator of an open-source project's mentoring programme, gets responses from about two-fifths of the people invited. Before reporting, he compares respondents with everyone invited, using information the project already holds: the term each person joined and whether they made a contribution after their first. Respondents are skewed towards people who made a second contribution. Rahul reports the results with a clear note that they mainly reflect people who stayed active, and plans short interviews with people who did not.
:::

## Template: response and representativeness log

\`\`\`text
Survey: [name]     Invited: [n]     Responded: [n]     Response rate: [%]
Known characteristic     Share among all invited     Share among respondents     Gap?
[e.g. joined this term]  [...]                       [...]                       [...]
[e.g. still attending]   [...]                       [...]                       [...]
Groups under-represented:            [...]
How the report will acknowledge it:  [...]
Plan to hear from missing voices:    [exit question / interviews / other format]
Reminders sent: [number, dates]  (limit: one)
\`\`\`

## Worked misconception

*The wrong analysis:* at the end of a session, the organiser asks each person face to face whether they enjoyed it. Nineteen of twenty say yes, and the report says satisfaction is 95%.

*The corrected analysis:* people answering someone they like, in front of others, give kinder answers than they feel. This is social desirability, and the 95% says little. Ask the same question anonymously, collected by someone without a stake in the answer, and compare who responded with everyone who attended.

:::key Ask who didn't answer
A survey speaks for its respondents, not for everyone. Compare respondents with the whole group, look for the voices that are missing, and improve response by respect rather than pressure.
:::`,
          keyTerms: [
            { term: "Response rate", definition: "The number of people who responded divided by the number invited." },
            { term: "Non-response bias", definition: "Distortion caused when respondents differ from non-respondents in ways that affect the answers." },
            { term: "Social desirability bias", definition: "The tendency to give answers that seem acceptable or expected rather than entirely accurate." },
          ],
          exercise: {
            type: "reflect",
            title: "Compare respondents with everyone invited",
            prompt: `A fictional community invited all **60** members to its termly survey and received **30** responses. The coordinator already knows two facts about everyone invited, without the survey:

| Known characteristic | Among all invited | Among respondents |
|---|---|---|
| Regular attenders (most sessions) | 36 | 24 |
| Joined this year | 20 | 8 |

The data is synthetic.

1. Calculate the response rate.
2. For each characteristic, calculate its share among everyone invited and among respondents, and the gap in percentage points.
3. Calculate the response rate within regular attenders and within everyone else.
4. Write the one or two sentences you would put in the report, and name one step to reach the under-represented group next time.`,
            guidance: `Check your answer:

- **Response rate:** 30 of 60, or 50%.
- **Regular attenders:** 60% of those invited (36 of 60) but 80% of respondents (24 of 30), a gap of +20 percentage points.
- **Joined this year:** 33% of those invited (20 of 60) but 27% of respondents (8 of 30), a gap of about −7 points.
- **Within-group response rates:** 67% for regular attenders (24 of 36) against 25% for everyone else (6 of 24).

A strong report sentence:

- **Gives the counts and the direction of the gap**, for example: "Regular attenders made up 80% of responses but 60% of members, so these results mainly reflect people who come to most sessions."
- **Doesn't claim the results represent everyone** just because half responded.
- **Proposes a proportionate step**, such as a short exit or check-in question for occasional attenders, or a neutral person asking them directly. It doesn't weight answers from a handful of people.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A community survey gets a response rate of more than three-quarters. The organiser concludes that the results must represent everyone.",
              prompt: "What is the best reply?",
              options: [
                "Agree; a high response rate rules out any meaningful bias in the results",
                "Disagree; with a quarter of members missing, the results should not be reported",
                "Agree, but suggest raising the rate further with several reminders to the people who didn't answer",
                "A high rate helps, but check whether the non-respondents differ in ways that matter, such as being newer or less active",
              ],
              answer: 3,
              feedback: [
                "A high rate reduces the room for bias but doesn't rule it out if the missing quarter differ systematically.",
                "Surveys with incomplete response can still be useful when you understand who is missing.",
                "Several reminders add pressure; one friendly reminder is enough.",
                "Correct: the key question is whether respondents differ from non-respondents, which you can check against known information.",
              ],
              explain: "Response rate alone doesn't settle representativeness. Compare respondents with the whole group on characteristics you already know.",
            },
            {
              type: "single",
              prompt: "Which approach best increases responses from members who are struggling or drifting away?",
              options: [
                "Make completing the survey a condition of accessing next term's learning materials",
                "Send daily reminders until every member has responded to the survey",
                "Keep it short, show what changed last time, and add an optional exit question",
                "Offer a prize draw, open only to members who attended every single session this term, to reward their commitment",
              ],
              answer: 2,
              feedback: [
                "Conditions on access remove voluntary choice and may produce rushed or dishonest answers.",
                "Repeated reminders are pressure and can push struggling members further away.",
                "Correct: brevity, visible use of earlier feedback and a route for leavers all help without coercion.",
                "This rewards the most engaged members and excludes exactly the people you most need to hear from.",
              ],
              explain: "Improve response through respect: short surveys, closing the loop, good timing, accessibility and a way to hear from people who left.",
            },
          ],
          takeaways: [
            "Response rate matters less than whether respondents differ from non-respondents; check against known characteristics.",
            "Watch for social desirability, acquiescence, recall, order effects and survey fatigue.",
            "Improve response without pressure, and deliberately seek the views of people who left.",
          ],
        },
        {
          id: "interviews-and-mixed-methods",
          title: "Interviews and mixed methods",
          objectives: [
            "Plan and run a short semi-structured interview study ethically",
            "Analyse interview notes into themes without cherry-picking",
            "Choose a mixed-methods design that combines numbers and stories",
          ],
          body: `Numbers show you patterns. Conversations show you reasons. When a survey says belonging dipped in the spring, a handful of interviews can tell you whether it was the new meeting time, a conflict in one group, or exam season. Interviews are also often the most respectful way to hear from people whose experiences are too complex or too sensitive for tick boxes.

## Semi-structured interviews

For community evaluation, the most useful format is usually the **semi-structured interview**: a short guide of open questions that every interview covers, with freedom to follow up on what each person says.

A good guide has:

- **An easy opening**, such as "How did you first come to the group?"
- **A few core open questions** tied to your indicators or assumptions, such as "Tell me about a time you got stuck. What happened next?"
- **Neutral probes**: "Can you say more about that?", "What made it feel that way?"
- **A closing question**: "Is there anything I should have asked but didn't?"

Avoid leading questions ("Didn't you find the buddy scheme helpful?") and questions that invite a yes or no.

## Choosing who to talk to

You are not trying to be statistically representative with eight conversations. You are trying to hear a **range** of experiences, which is called purposive sampling. Deliberately include newcomers and long-standing members, quiet and active people, people who left, and people whose circumstances differ, such as those taking part in other time zones or with caring responsibilities.

## Doing it ethically

Everything from module 4 applies, often more strongly, because interviews are personal and identifiable. Explain the purpose, how notes will be kept and used, and that people can skip questions or stop. Ask before recording; notes are often enough. If possible, the interviewer should not be the organiser whose work is being discussed. Quotes in reports should be redacted and never come from a group so small that the speaker is obvious. If someone discloses harm or risk, follow your organisation's safeguarding policy and tell your designated contact; don't investigate yourself.

:::warning If an interview uncovers a risk to someone's safety
Follow your organisation's policy and local law; this is a summary, not a substitute.

- **If anyone is in immediate danger, call emergency services.**
- **If someone says they are thinking about suicide or self-harm,** stop the interview and ask them directly whether they are safe right now. Samaritans notes that asking directly can protect someone, because it gives them permission to say how they feel.
- **Stay with them**, in person or on the call, while they are at immediate risk.
- **Give them a crisis line**, for example Samaritans on 116 123 in the UK, or call or text 988 in the US. Elsewhere, [Find A Helpline](https://findahelpline.com/) lists free local services.
- **Don't promise to keep it secret.** Explain who you need to tell.
- **Pass the concern to your designated contact the same day.**
- **If interviewees may be under 18,** plan before the first interview how your organisation's safeguarding policy applies: who may interview them, whether a second adult must be present, what parental or carer agreement is needed, and how notes about them are stored.

[Samaritans' guidance on supporting someone with suicidal thoughts](https://www.samaritans.org/how-we-can-help/if-youre-worried-about-someone-else/supporting-someone-suicidal-thoughts/) explains why asking directly helps.
:::

## From notes to themes

**Thematic analysis** turns notes into findings you can defend:

1. **Read everything** once without coding.
2. **Code** passages with short labels, such as "unclear first step" or "felt noticed".
3. **Group codes into themes**, broader patterns that answer your question.
4. **Check themes against the data**, including passages that contradict them.
5. **Report honestly**: how many people raised each theme (as "most", "several" or "two of eight"), with redacted quotes, and the disagreements.

The danger is **cherry-picking**: quoting the vivid comments that support what you already believed. Checking themes against all the data, and reporting counter-examples, protects against it.

## Mixed-methods designs

**Mixed methods** combines quantitative and qualitative evidence deliberately. Three common designs:

| Design | Order | Use it when |
|---|---|---|
| Explanatory | Numbers first, then interviews | A survey shows a pattern you need to understand |
| Exploratory | Interviews first, then a survey | You don't yet know what to ask at scale |
| Convergent | Both at the same time, then compare | You want to check whether two kinds of evidence agree |

When the two kinds of evidence agree, you can be more confident. When they disagree, that is a finding worth investigating, not a problem to hide. Using several sources to look at the same question is often called **triangulation**.

:::example Illustrative scenario: Mateo explains a dip
Mateo, a fictional coordinator of an online cohort of career-changers learning UX design, sees in the mid-programme survey that agreement with "I can ask a basic question without embarrassment" has fallen compared with the first survey. He uses an explanatory design: eight short interviews, chosen to include two people who had stopped attending, run by a volunteer from a different cohort.

Two clear themes emerge. Several people describe a new critique format in which work was reviewed in front of the whole cohort. Others mention a channel where a few confident members answered questions bluntly. Mateo reports both themes with redacted quotes and notes one interviewee who loved the critique format. The cohort tries smaller critique groups, and the next survey is used to check whether agreement recovers.
:::

## Template: interview guide

\`\`\`text
Interview guide: [study name]          Interviewer: [not the person whose work is evaluated]
Before: purpose, how notes are used and kept, skip/stop anytime, ask before recording.
Opening:   "How did you first come to [community]?"
Core 1:    "Tell me about a time you got stuck. What happened next?"
Core 2:    "When, if ever, have you felt you didn't belong here? What was going on?"
Core 3:    "What has changed for you since you joined, if anything?"
Probes:    "Can you say more?" / "What made it feel that way?" / "Can you give an example?"
Closing:   "Is there anything I should have asked but didn't?"
After:     note themes within 24 hours; redact names; store notes per the data plan.
If anyone is in immediate danger: call emergency services. If harm, risk or thoughts of self-harm are disclosed: stop, ask about safety,
           give a crisis line, follow the safeguarding policy and tell [designated contact] the same day. Under-18s: [policy steps].
\`\`\`

## Worked misconception

*The wrong analysis:* the survey says 70% of respondents feel able to ask questions, but four of six interviewees describe being afraid to ask in the main channel. The coordinator reports only the survey figure because "interviews are just anecdotes".

*The corrected analysis:* disagreement between methods is a finding. Report both, check who each method reached (perhaps newer members were under-represented among survey respondents), and treat the gap as the question for the next round rather than choosing the more comfortable answer.

:::key Numbers say what; conversations say why
Use semi-structured interviews with a varied, ethically handled sample, analyse them into themes you check against all the data, and combine them with numbers in a deliberate mixed-methods design.
:::`,
          keyTerms: [
            { term: "Semi-structured interview", definition: "An interview using a short guide of open questions, with freedom to follow up on what the person says." },
            { term: "Thematic analysis", definition: "Coding qualitative data and grouping codes into themes that are checked against all the data." },
            { term: "Triangulation", definition: "Using several sources or methods to look at the same question and comparing what they show." },
          ],
          exercise: {
            type: "order",
            title: "Run a small interview study",
            prompt: "Put these steps of Mateo's explanatory interview study in a sensible order.",
            items: [
              "Notice a pattern in the survey that needs explaining",
              "Plan the interview guide (open questions, neutral probes) and a varied sample, including people who stopped attending",
              "Explain the purpose and how notes will be used, and ask before recording",
              "Run the interviews with a volunteer who is not evaluating their own work",
              "Code the notes and group the codes into themes",
              "Check the themes against all the notes and report them with counter-examples",
            ],
            explain:
              "An explanatory design starts from the numbers. The guide and the sample are planned before contact, consent comes before any interview, and analysis moves from coding to themes and then back to the data, so the report includes the evidence that doesn't fit as well as the evidence that does.",
          },
          check: [
            {
              type: "single",
              prompt: "Which is the best opening for a core interview question about belonging?",
              options: [
                "\"Didn't you find that the buddy scheme made you feel welcome when you first joined us?\"",
                "\"On a scale of one to ten, how much do you feel you belong in this community today?\"",
                "\"Do you feel you belong here, yes or no, and has that changed since you joined?\"",
                "\"When, if ever, have you felt you didn't belong here? What was going on?\"",
              ],
              answer: 3,
              feedback: [
                "This is leading: it suggests the answer the organiser hopes for.",
                "A rating belongs in a survey; interviews are for reasons and experiences.",
                "Yes/no questions shut down the explanation that interviews are best at.",
                "Correct: it is open, neutral and invites a specific experience, including negative ones.",
              ],
              explain: "Interview questions should be open and neutral and invite specific experiences rather than ratings or yes/no answers.",
            },
            {
              type: "scenario",
              scenario:
                "A survey shows high satisfaction with a community's mentoring, but several interviewees describe mentors cancelling sessions at short notice.",
              prompt: "How should you treat this disagreement?",
              options: [
                "As a finding to investigate, for example by checking who responded to the survey and how common cancellations are",
                "Trust the survey result over the interviews and report high satisfaction with mentoring",
                "Trust the interviews over the survey and report that the mentoring is failing",
                "Leave the cancellation stories out of the final report and present the high survey satisfaction score as the headline",
              ],
              answer: 0,
              feedback: [
                "Correct: disagreement between methods is evidence. It may reveal who the survey missed or a problem the survey didn't ask about.",
                "The survey's larger sample doesn't make it right about something it may not have measured, such as cancellations.",
                "Stories can reveal things surveys miss, but neither method is more accurate in general; each sees different things.",
                "Hiding inconvenient evidence undermines the whole evaluation.",
              ],
              explain: "In mixed methods, disagreement is a finding. Investigate it rather than choosing the more convenient source.",
            },
          ],
          takeaways: [
            "Semi-structured interviews with open questions and neutral probes explain what numbers show.",
            "Sample for range, including people who left, and handle interviews with consent, redaction and safeguarding in mind.",
            "Analyse into themes checked against all the data, and use a deliberate mixed-methods design in which disagreement is a finding.",
          ],
          resources: [
            { title: "Multimethodology, including mixed methods (Wikipedia)", url: "https://en.wikipedia.org/wiki/Mixed_methods", note: "Designs for combining quantitative and qualitative research" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A draft survey item reads: \"How satisfied are you with the excellent support and resources our volunteers provide?\"",
            prompt: "What is wrong with it, and how would you fix it?",
            options: [
              "It is leading; remove the word 'excellent' and keep support and resources together",
              "It is double-barrelled; split it into two items and keep 'excellent' in both",
              "It should use a ten-point scale instead of five, to allow respondents to give finer and more precise answers",
              "It is leading and double-barrelled; ask neutrally about support and resources in separate items",
            ],
            answer: 3,
            feedback: [
              "That fixes the leading word, but the item still asks about two things at once.",
              "Splitting helps, but 'excellent' still pushes respondents towards agreement.",
              "The scale length isn't the problem.",
              "Correct: remove the leading word and split the two topics.",
            ],
            explain: "Avoid leading words and ask one thing per item.",
          },
          {
            type: "multi",
            prompt: "Which of these are sensible ways to improve survey response without pressure? Select all that apply.",
            options: [
              "Saying how long it takes and keeping it short",
              "Sharing what changed after the last survey",
              "Adding extra optional questions so that everyone finds something relevant",
              "Making the survey a condition of joining next term's sessions",
              "Sending a reminder every day until people respond",
            ],
            answers: [0, 1],
            feedback: [
              "Yes: respect for people's time increases completion.",
              "Yes: closing the loop shows that answering is worthwhile.",
              "No: extra questions make the survey longer, which lowers completion even when they are optional. Keep it short and ask only what a decision needs.",
              "No: making it a condition removes voluntary choice and can produce rushed or dishonest answers.",
              "No: daily reminders become pressure and can push struggling members further away. One friendly reminder is enough.",
            ],
            explain: "Respectful practices such as brevity and closing the loop improve response without coercion. A longer survey, conditions on membership and repeated reminders work against it.",
          },
          {
            type: "single",
            prompt: "A survey is sent only to people still registered at the end of term. Which problem does this create?",
            options: [
              "Acquiescence bias in the answers given by the members who are still registered at the end",
              "Recall bias about the sessions that took place in the first weeks of the term",
              "People who left during the term are never heard, so results may look better than reality",
              "Order effects from presenting every question to every member in the same fixed sequence",
            ],
            answer: 2,
            feedback: [
              "Acquiescence is a tendency to agree, not a problem of who is surveyed.",
              "Recall bias affects how people answer, not who is asked.",
              "Correct: leavers were never invited, a coverage gap and a form of survivorship bias.",
              "Order effects concern question sequence, not the selection of respondents.",
            ],
            explain: "Surveying only those who stayed systematically excludes the people most likely to report problems.",
          },
          {
            type: "fill",
            prompt: "A survey statement answered on an ordered agreement scale, such as \"strongly disagree\" to \"strongly agree\", is called a ____ item.",
            accept: ["Likert", "Likert-type", "Likert type", "Lickert"],
            explain: "Likert items are named after Rensis Likert. A Likert scale strictly combines several related items.",
          },
          {
            type: "order",
            prompt: "Put these steps for developing a community survey in order.",
            items: [
              "List the indicators that need survey evidence",
              "Write the fewest items that provide that evidence",
              "Check each item for double-barrelled, leading and absolute wording",
              "Pre-test with two or three people thinking aloud",
              "Revise, then send with a plain-language data notice",
            ],
            explain: "Start from indicators, write minimal items, check the wording, pre-test, then revise and send with a clear notice.",
          },
          {
            type: "short",
            prompt: "Your end-of-term survey shows that agreement with \"I feel able to ask for help\" fell sharply in one cohort. Describe how you would use mixed methods to understand why.",
            modelAnswer:
              "I would use an explanatory design: start from the survey pattern and follow it with a small set of semi-structured interviews. I would check who responded in that cohort compared with everyone in it, then invite a varied sample of six to eight people, including quieter members and anyone who stopped attending, to short interviews run by someone who doesn't run that cohort, with clear consent and notes rather than recordings unless agreed. I would ask open questions about times they needed help and what happened, code the notes into themes, check the themes against all the notes, and report them with redacted quotes and counter-examples. Then I would use the themes to choose a change and check the next survey.",
            keyPoints: [
              "Use an explanatory design: survey pattern first, then interviews",
              "Sample for range, including quieter members and people who left, and check who responded",
              "Run interviews ethically with open, neutral questions and an independent interviewer where possible",
              "Analyse into themes checked against all the data and use them to decide and test a change",
            ],
          },
        ],
      },
    },
    {
      id: "analysing-participation",
      title: "Analysing participation data",
      summary: "Build cohort retention tables, compare rates rather than counts, recognise Simpson's paradox, look at whole distributions rather than single averages, and avoid survivorship bias, with three JavaScript exercises.",
      lessons: [
        {
          id: "cohort-analysis",
          title: "Cohort analysis: following groups over time",
          objectives: [
            "Explain why cohort analysis reveals patterns that overall totals hide",
            "Build and read a cohort retention table",
            "Handle small cohorts and recent cohorts honestly",
          ],
          body: `"We have more active members than ever" can be true while the community is failing every new person who joins. If sign-ups are rising fast, the total can grow even as a smaller and smaller share of each month's newcomers stays. Overall figures mix together people at very different stages: veterans of three years, newcomers of three days. **Cohort analysis** untangles them.

## What a cohort is

A **cohort** is a group of people who share a starting point, most often the week, month or term in which they joined. Cohort analysis follows each group separately over time, measuring everyone by how long they have been in the community rather than by the calendar date.

That simple shift answers questions totals cannot: Do people who joined after we introduced buddies stay longer than people who joined before? Is the drop-off concentrated in the first two weeks, or spread out? Is a dip in activity a calendar effect, such as a holiday, that hits every cohort at once?

## The retention table

A cohort retention table has one row per cohort and one column per period since joining. Each cell holds the share of that cohort that was active in that period.

| Cohort (month joined) | Size | Month 1 | Month 2 | Month 3 | Month 4 |
|---|---|---|---|---|---|
| January | 20 | 60% | 45% | 40% | 35% |
| February | 24 | 63% | 50% | 42% | 38% |
| March (buddies start) | 18 | 72% | 67% | 61% | |
| April | 21 | 76% | 71% | | |

*The table is synthetic, for illustration only.*

There are three ways to read it:

- **Down a column** compares cohorts at the same age. Month-2 retention is higher for the March and April cohorts than for January and February.
- **Along a row** follows one cohort over time and shows where people drop away.
- **Along a diagonal** picks out cells from the same calendar period, as long as cohorts and columns use the same period (monthly cohorts with monthly columns, as here, or weekly with weekly). If one diagonal is low for every cohort, look for a calendar cause, such as exams or a public holiday.

Notice the empty cells for recent cohorts. April's newcomers have not yet reached month 3, so those cells are **unknown, not zero**. Writing 0% there would invent a collapse that never happened.

## Defining "active"

Everything depends on what counts as active in a period. Logging in is a weak definition: it can be triggered by a notification and says little about learning. Attending a session, posting a question or answer, or submitting work are usually more meaningful. Choose a definition linked to your outcomes, write it on an indicator definition card, and keep it stable.

## Cautions

- **Small cohorts swing wildly.** In a cohort of five, one person is 20 percentage points. Show the cohort size beside every row and apply your aggregation threshold before publishing.
- **Cohorts differ in more than their start date.** The March cohort may have joined after a publicity campaign that attracted different people. A better retention figure is a reason to look closer, not proof that buddies caused it.
- **Retention is not the goal in itself.** Some people leave because they got what they came for. Pair retention with outcome and belonging indicators.
- **Match the period to the rhythm.** Weekly columns suit a community that meets weekly. A monthly club needs monthly columns, or every cohort will appear to vanish between meetings.

:::example Illustrative scenario: Sun-hee's evening cohorts
Sun-hee, a fictional volunteer at a community college's evening coding programme, is told that "active learners" are at a record high. When she builds a cohort table by month of enrolment, she sees that each recent cohort is retaining a *smaller* share in its second month than cohorts a year ago. The total rose only because enrolment rose faster.

She brings the table to the team with a question rather than a conclusion: what changed for newcomers in their second month? Two tutors point out that the second-month curriculum moved to a harder project. The team adds a scaffolded mini-project and agrees to watch the next three cohorts' second-month column.
:::

## Template: cohort table plan

\`\`\`text
Cohort table: [indicator name]
Cohorts defined by:        [join week / month / term]
Periods measured:          [weeks / months since joining], up to [n]
"Active" in a period means: [e.g. attended a session OR posted a question/answer]
Cells: share of cohort active, shown with cohort size. Unknown future cells left blank.
Threshold: cohorts smaller than [n] are combined or not published.
Read: columns (cohorts at same age), rows (drop-off), diagonals (calendar effects, when cohort and column periods match).
\`\`\`

## Common mistakes

- **Relying on overall totals.** Growth in sign-ups can hide falling retention. Use cohorts.
- **Filling unknown cells with zeros.** Recent cohorts haven't reached later periods yet; leave those cells blank.
- **Ignoring cohort size.** Percentages from tiny cohorts are noisy and can identify people.
- **Reading cause into differences.** Cohorts differ in many ways; treat differences as questions to investigate.

:::key Compare people at the same stage
Cohort tables compare groups at the same age in the community, show where people drop away and separate calendar effects from experience. Show sizes, leave unknown cells blank and investigate before claiming causes.
:::`,
          keyTerms: [
            { term: "Cohort", definition: "A group of people who share a starting point, such as the month they joined." },
            { term: "Cohort retention table", definition: "A table with one row per cohort and one column per period since joining, showing the share of each cohort active in each period." },
            { term: "Calendar effect", definition: "A change caused by something happening on particular dates, such as holidays or exams, which affects every cohort at once." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build a cohort retention table",
            prompt: `**Optional coding extension.** You can complete the course without writing code. **No-code route:** in a spreadsheet, put one member per row (cohort, then a 1 or 0 for each week since joining) and use a pivot table or AVERAGE per cohort. Check yourself with these six synthetic members: 2026-09 has four members active in weeks [0,1,2], [0,1], [0] and [0,2]; 2026-10 has two active in [0,1,2] and [0,2]. Weeks 1 and 2 give 50% and 50% for 2026-09 (size 4), and 50% and 100% for 2026-10 (size 2).

Write \`retentionTable(members, weeks)\`. Each member looks like \`{ cohort: "2026-09", activeWeeks: [0, 1, 3] }\`, where \`activeWeeks\` lists the weeks since joining in which they were active (week 0 is the week they joined).

Return an array with one row per cohort, **sorted by cohort label**, where each row is \`{ cohort, size, rates }\`:

- \`size\` is the number of members in the cohort
- \`rates\` has one entry for each week from 1 to \`weeks\`: the **percentage** of the cohort active in that week, rounded to a whole number

The starter groups members and counts them, but it reports raw counts instead of percentages and leaves the rows in whatever order it met them. Fix both. All data here is synthetic.`,
            starter: `function retentionTable(members, weeks) {
  const table = {};
  for (const m of members) {
    if (!table[m.cohort]) {
      table[m.cohort] = { cohort: m.cohort, size: 0, rates: new Array(weeks).fill(0) };
    }
    table[m.cohort].size += 1;
    for (let k = 1; k <= weeks; k++) {
      if (m.activeWeeks.includes(k)) table[m.cohort].rates[k - 1] += 1;
    }
  }
  return Object.values(table);
}

console.log(retentionTable([
  { cohort: "2026-10", activeWeeks: [0, 1, 2] },
  { cohort: "2026-09", activeWeeks: [0, 1, 2] },
  { cohort: "2026-09", activeWeeks: [0, 1] },
  { cohort: "2026-09", activeWeeks: [0] },
  { cohort: "2026-09", activeWeeks: [0, 2] },
  { cohort: "2026-10", activeWeeks: [0, 2] },
], 2));
`,
            solution: `function retentionTable(members, weeks) {
  const table = {};
  for (const m of members) {
    if (!table[m.cohort]) {
      table[m.cohort] = { cohort: m.cohort, size: 0, counts: new Array(weeks).fill(0) };
    }
    table[m.cohort].size += 1;
    for (let k = 1; k <= weeks; k++) {
      if (m.activeWeeks.includes(k)) table[m.cohort].counts[k - 1] += 1;
    }
  }
  return Object.values(table)
    .sort((a, b) => (a.cohort < b.cohort ? -1 : a.cohort > b.cohort ? 1 : 0))
    .map((row) => ({
      cohort: row.cohort,
      size: row.size,
      rates: row.counts.map((c) => Math.round((100 * c) / row.size)),
    }));
}

console.log(retentionTable([
  { cohort: "2026-10", activeWeeks: [0, 1, 2] },
  { cohort: "2026-09", activeWeeks: [0, 1, 2] },
  { cohort: "2026-09", activeWeeks: [0, 1] },
  { cohort: "2026-09", activeWeeks: [0] },
  { cohort: "2026-09", activeWeeks: [0, 2] },
  { cohort: "2026-10", activeWeeks: [0, 2] },
], 2));
`,
            tests: [
              { name: "two cohorts over two weeks, sorted by cohort", check: "JSON.stringify(retentionTable([{cohort:'2026-10',activeWeeks:[0,1,2]},{cohort:'2026-09',activeWeeks:[0,1,2]},{cohort:'2026-09',activeWeeks:[0,1]},{cohort:'2026-09',activeWeeks:[0]},{cohort:'2026-09',activeWeeks:[0,2]},{cohort:'2026-10',activeWeeks:[0,2]}], 2)) === JSON.stringify([{cohort:'2026-09',size:4,rates:[50,50]},{cohort:'2026-10',size:2,rates:[50,100]}])" },
              { name: "a week nobody was active in shows 0", check: "JSON.stringify(retentionTable([{cohort:'2026-10',activeWeeks:[0,1,2]},{cohort:'2026-09',activeWeeks:[0,1,2]},{cohort:'2026-09',activeWeeks:[0,1]},{cohort:'2026-09',activeWeeks:[0]},{cohort:'2026-09',activeWeeks:[0,2]},{cohort:'2026-10',activeWeeks:[0,2]}], 3)) === JSON.stringify([{cohort:'2026-09',size:4,rates:[50,50,0]},{cohort:'2026-10',size:2,rates:[50,100,0]}])" },
              { name: "percentages are rounded to whole numbers", check: "JSON.stringify(retentionTable([{cohort:'A',activeWeeks:[0,1]},{cohort:'A',activeWeeks:[0]},{cohort:'A',activeWeeks:[0,1]}], 1)) === JSON.stringify([{cohort:'A',size:3,rates:[67]}])" },
              { name: "activity in week 0 does not count as retention", check: "retentionTable([{cohort:'A',activeWeeks:[0]}], 1)[0].rates[0] === 0" },
              { name: "no members gives an empty table", check: "Array.isArray(retentionTable([], 4)) && retentionTable([], 4).length === 0" },
            ],
            hints: [
              "Keep counting as the starter does, then convert each count to Math.round(100 * count / size) at the end.",
              "Sort the rows by comparing cohort labels as strings before returning them.",
              "Week numbers in rates start at 1, so week k is stored at index k - 1.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario:
                "In a cohort table with weekly cohorts and weekly columns, every cohort shows a dip in the cell that falls in the last week of December, whatever week the cohort joined.",
              prompt: "What does this pattern most likely indicate?",
              options: [
                "The December cohort had a worse onboarding experience than any of the cohorts that joined before it",
                "Retention is falling permanently across the whole community from now on",
                "The table probably has a data error, because one bad week shouldn't affect several different cohorts",
                "A calendar effect, such as the holiday period, affecting everyone at the same time",
              ],
              answer: 3,
              feedback: [
                "A problem with one cohort would show in that cohort's row, not in the same calendar week across all rows.",
                "A dip confined to one calendar week, followed by recovery, isn't a permanent decline.",
                "Calendar effects are a normal reason for a dip across cohorts; there is no need to assume an error.",
                "Correct: with weekly cohorts and weekly columns, a diagonal is the same calendar week for every cohort, so a dip there points to a calendar cause.",
              ],
              explain: "When cohorts and columns use the same period, diagonals in a cohort table share a calendar period. A dip there across cohorts suggests a calendar effect rather than an experience problem.",
            },
            {
              type: "single",
              prompt: "A cohort joined two weeks ago. What should its \"week 4\" cell show?",
              options: [
                "Nothing yet, because the cohort hasn't reached week 4 and the value is unknown",
                "0%, because nobody in the cohort has been active in week 4 so far",
                "The average week-4 figure from all of the earlier cohorts, used as a reasonable estimate",
                "100%, because nobody in the cohort has left the community yet",
              ],
              answer: 0,
              feedback: [
                "Correct: future cells are unknown. Leave them blank rather than inventing a value.",
                "0% would suggest everyone left, which hasn't happened; the period simply hasn't arrived.",
                "Filling with an average invents data and blurs real differences between cohorts.",
                "100% is as invented as 0%; the outcome is unknown.",
              ],
              explain: "Cells for periods a cohort hasn't reached are unknown, not zero. Leave them blank.",
            },
          ],
          takeaways: [
            "Overall totals mix people at different stages; cohorts compare people at the same age in the community.",
            "Read cohort tables down columns, along rows and along diagonals for calendar effects.",
            "Show cohort sizes, apply thresholds, leave unknown cells blank, and treat differences as questions rather than proof.",
          ],
          resources: [
            { title: "Cohort analysis (Wikipedia)", url: "https://en.wikipedia.org/wiki/Cohort_analysis", note: "Overview of cohort analysis and its uses" },
          ],
        },
        {
          id: "rates-counts-simpson",
          title: "Rates, counts and Simpson's paradox",
          objectives: [
            "Compare groups fairly using rates with appropriate denominators",
            "Explain why averaging percentages across groups of different sizes misleads",
            "Recognise Simpson's paradox and compare like with like",
          ],
          body: `"The Thursday group produced twice as many finished projects as the Monday group." Before celebrating Thursday, ask how many people each group had. If Thursday has three times as many members, Monday is doing better per person. Counts grow with size. To compare groups fairly, you almost always need **rates**: counts divided by a sensible denominator.

## Choosing the denominator

The denominator decides what the rate means:

- **Per member** answers "how much does a typical member do?"
- **Per newcomer** answers "how well do we serve people who are new?"
- **Per session** answers "how productive is each meeting?"
- **Per person eligible** answers "of the people who could have, how many did?"

Pick the denominator that matches the question, and say which one you used. Rates also need enough people behind them: a 100% completion rate from two people tells you little.

## The averaging trap

Suppose you have completion rates for two groups: 22% from 50 people and 90% from 150 people. The overall completion rate is not the average of 22% and 90%. Averaging the percentages treats both groups as equally large. The correct overall figure comes from adding up the counts first: 11 plus 135 completed, out of 50 plus 150 enrolled, which is 146 out of 200, or 73%. The unweighted average of the two percentages, 56%, is badly wrong.

The rule: **add up numerators and denominators, then divide.** Don't average percentages from groups of different sizes.

## Simpson's paradox

Sometimes a comparison that holds in every subgroup **reverses** when the subgroups are combined. This is **Simpson's paradox**. It is not a trick of arithmetic; it happens when the groups being compared contain very different mixes of people.

A widely cited real example comes from graduate admissions at the University of California, Berkeley, in 1973. Overall, a lower share of women applicants than men were admitted. When researchers looked department by department, the pattern largely disappeared, and in several departments women were admitted at higher rates. Women had applied in greater numbers to the departments that admitted a smaller share of all applicants. The overall figure reflected *where* people applied as much as how they were treated.

:::note Illustrative case study: online versus in-person
A fictional community runs the same course in two formats. Overall, the online format has a much higher completion rate than the in-person one, and a committee member proposes closing the in-person sessions.

A volunteer splits the data by whether learners were new to the subject or returning. Among new learners, in-person completion is higher than online. Among returning learners, in-person completion is also higher. In-person wins in *both* groups yet loses overall, because most in-person learners are new to the subject, and new learners complete less in either format. The in-person sessions are doing a harder job, not a worse one. In this lesson's exercise you will compute exactly these figures from synthetic data.
:::

## Comparing like with like

When groups differ in composition, compare within comparable subgroups, sometimes called **strata**: new with new, returning with returning. Ask of every comparison: "what else differs between these groups?" Time zone, prior experience, how people found the community and when they joined can all play the role of the hidden factor, often called a **confounder**.

Be equally careful in the other direction. Splitting data into many subgroups produces small, noisy numbers and risks identifying people. Choose splits that you have a reason to expect matter, decided before you look if possible, and apply your aggregation threshold.

:::example Illustrative scenario: Thandiwe's two study groups
Thandiwe, a fictional coordinator, compares two university study groups for a statistics module. Group A's pass rate on the practice test is lower than group B's. Before drawing conclusions, she checks composition: group A has far more students taking statistics for the first time, while most of group B are retaking it. Comparing first-timers with first-timers and retakers with retakers, the groups perform about the same. She reports both views, and suggests that group A's facilitator gets extra support because her group is carrying more first-timers, not because she is doing a worse job.
:::

## Template: fair comparison checklist

\`\`\`text
Comparison: [group X] vs [group Y] on [indicator]
1. Counts or rates? Denominator used: [...]
2. Totals computed by adding numerators and denominators (not averaging %)? [y/n]
3. Group sizes: X = [n], Y = [n]. Above threshold? [y/n]
4. What else differs between the groups? [experience, timing, source, time zone...]
5. Within-strata comparison done for the most likely confounder? Result: [...]
6. Does the overall direction match the within-strata direction? If not, report both.
7. Claim we can make: [descriptive only / plausible contribution / none yet]
\`\`\`

## Try this

Group A had 30 completions this term and Group B had 18. Which group did better? Decide before reading on.

*Answer:* you can't tell from counts. If Group A enrolled 100 people and Group B enrolled 40, the completion rates are 30% and 45%, so Group B did better. Ask "out of how many?" first, and if the groups differ in who they include, compare within subgroups too.

:::key Same question, fair denominators, comparable groups
Use rates rather than counts, combine by adding parts rather than averaging percentages, and when groups differ in who is in them, compare like with like before drawing any conclusion.
:::`,
          keyTerms: [
            { term: "Rate", definition: "A count divided by a denominator, such as completions per learner enrolled, used to compare groups of different sizes." },
            { term: "Simpson's paradox", definition: "A trend that appears in every subgroup but reverses or disappears when the subgroups are combined." },
            { term: "Confounder", definition: "A hidden factor that differs between groups and affects the outcome, making a comparison misleading." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Compute fair completion rates and spot the paradox",
            prompt: `**Optional coding extension.** You can complete the course without writing code. **No-code route:** using the four rows in the starter, add up \`completed\` and \`enrolled\` for each format before dividing, then compare formats within each segment. Check yourself: online is 146 of 200 (73%) and in-person 92 of 200 (46%) overall, yet in-person is higher within each segment (new: 30% against 22%; returning: 94% against 90%).

Each row of a synthetic dataset looks like \`{ format: "online", segment: "new", completed: 11, enrolled: 50 }\`.

Write \`completionRates(rows, key)\`. It groups the rows by \`row[key]\` (for example \`"format"\` or \`"segment"\`) and returns an object mapping each group to its completion rate as a whole-number percentage. Compute each rate by **adding up \`completed\` and \`enrolled\` across the group's rows first, then dividing**. If a group's total \`enrolled\` is 0, its rate is \`null\`.

The starter averages the row percentages instead, which ignores group sizes. Once your version works, try \`completionRates(rows, "format")\` and then compare formats separately within each segment, and you will see Simpson's paradox.`,
            starter: `const rows = [
  { format: "online", segment: "new", completed: 11, enrolled: 50 },
  { format: "online", segment: "returning", completed: 135, enrolled: 150 },
  { format: "in-person", segment: "new", completed: 45, enrolled: 150 },
  { format: "in-person", segment: "returning", completed: 47, enrolled: 50 },
];

function completionRates(rows, key) {
  const groups = {};
  for (const r of rows) {
    const k = r[key];
    if (!groups[k]) groups[k] = [];
    groups[k].push((100 * r.completed) / r.enrolled);
  }
  const out = {};
  for (const k of Object.keys(groups)) {
    const list = groups[k];
    out[k] = Math.round(list.reduce((a, b) => a + b, 0) / list.length);
  }
  return out;
}

console.log(completionRates(rows, "format"));
`,
            solution: `const rows = [
  { format: "online", segment: "new", completed: 11, enrolled: 50 },
  { format: "online", segment: "returning", completed: 135, enrolled: 150 },
  { format: "in-person", segment: "new", completed: 45, enrolled: 150 },
  { format: "in-person", segment: "returning", completed: 47, enrolled: 50 },
];

function completionRates(rows, key) {
  const totals = {};
  for (const r of rows) {
    const k = r[key];
    if (!totals[k]) totals[k] = { completed: 0, enrolled: 0 };
    totals[k].completed += r.completed;
    totals[k].enrolled += r.enrolled;
  }
  const out = {};
  for (const k of Object.keys(totals)) {
    const t = totals[k];
    out[k] = t.enrolled === 0 ? null : Math.round((100 * t.completed) / t.enrolled);
  }
  return out;
}

console.log(completionRates(rows, "format"));
console.log(completionRates(rows.filter((r) => r.segment === "new"), "format"));
console.log(completionRates(rows.filter((r) => r.segment === "returning"), "format"));
`,
            tests: [
              { name: "overall by format: online 73, in-person 46", check: "(() => { const r = completionRates([{format:'online',segment:'new',completed:11,enrolled:50},{format:'online',segment:'returning',completed:135,enrolled:150},{format:'in-person',segment:'new',completed:45,enrolled:150},{format:'in-person',segment:'returning',completed:47,enrolled:50}], 'format'); return r.online === 73 && r['in-person'] === 46; })()" },
              { name: "by segment: new 28, returning 91", check: "(() => { const r = completionRates([{format:'online',segment:'new',completed:11,enrolled:50},{format:'online',segment:'returning',completed:135,enrolled:150},{format:'in-person',segment:'new',completed:45,enrolled:150},{format:'in-person',segment:'returning',completed:47,enrolled:50}], 'segment'); return r.new === 28 && r.returning === 91; })()" },
              { name: "within new learners, in-person is higher (22 vs 30)", check: "(() => { const r = completionRates([{format:'online',segment:'new',completed:11,enrolled:50},{format:'in-person',segment:'new',completed:45,enrolled:150}], 'format'); return r.online === 22 && r['in-person'] === 30; })()" },
              { name: "a group with nobody enrolled has a null rate", check: "completionRates([{format:'hybrid',segment:'new',completed:0,enrolled:0}], 'format').hybrid === null" },
              { name: "rows in the same group are added up before dividing", check: "completionRates([{format:'x',segment:'a',completed:1,enrolled:10},{format:'x',segment:'b',completed:9,enrolled:10}], 'format').x === 50" },
            ],
            hints: [
              "Keep running totals per group: { completed: 0, enrolled: 0 }, and add each row's numbers to them.",
              "Only divide once, at the end: Math.round(100 * completed / enrolled).",
              "Check for enrolled === 0 before dividing and use null in that case.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Group A has 10 members and 30% completion. Group B has 90 members and 70% completion. What is the combined completion rate?",
              options: [
                "50%, which is the simple average of the two groups' completion rates",
                "66%: add completions and members, then divide",
                "70%, because group B is the larger of the two groups",
                "It cannot be calculated from the information given here",
              ],
              answer: 1,
              feedback: [
                "Averaging percentages treats the groups as equal in size; they are not.",
                "Correct: 3 plus 63 completions out of 100 members is 66%.",
                "The larger group dominates, but the smaller group still pulls the figure down a little.",
                "You have enough to compute the counts: 30% of 10 is 3 and 70% of 90 is 63.",
              ],
              explain: "Add numerators and denominators, then divide: (3 + 63) / (10 + 90) = 66%.",
            },
            {
              type: "scenario",
              scenario:
                "Mentored learners have a lower overall completion rate than unmentored learners. But mentors are offered first to learners who say they are struggling.",
              prompt: "What is the most sensible conclusion?",
              options: [
                "Mentoring itself lowers completion rates for the learners who are given a mentor",
                "The completion figures were probably calculated wrongly for the mentored group",
                "Compare mentored and unmentored learners with similar starting difficulty",
                "Report just the overall comparison to the committee and leave the subgroups out",
              ],
              answer: 2,
              feedback: [
                "The groups differ in who is in them; mentored learners started out struggling more.",
                "There's no reason to doubt the figures; the issue is the comparison.",
                "Correct: starting difficulty is a likely confounder, so compare like with like.",
                "Hiding the within-group comparison could lead to closing a scheme that helps.",
              ],
              explain: "When groups differ in composition, compare within comparable strata before concluding anything.",
            },
          ],
          takeaways: [
            "Compare groups with rates and a stated denominator, not raw counts.",
            "Combine groups by adding numerators and denominators, never by averaging percentages.",
            "Simpson's paradox can reverse a comparison when groups differ in composition; compare like with like.",
          ],
          resources: [
            { title: "Bickel, Hammel and O'Connell (1975), Sex bias in graduate admissions: data from Berkeley", url: "https://doi.org/10.1126/science.187.4175.398", note: "Science 187(4175), 398-404. The primary source for the Berkeley admissions example" },
            { title: "Simpson's paradox (Wikipedia)", url: "https://en.wikipedia.org/wiki/Simpson%27s_paradox", note: "Explanation and examples, including the Berkeley admissions case" },
          ],
        },
        {
          id: "distributions-survivorship",
          title: "Distributions, medians and survivorship bias",
          objectives: [
            "Explain why averages can misrepresent skewed participation data",
            "Compute and interpret the median alongside the mean",
            "Recognise survivorship bias and design analyses that include people who left",
          ],
          body: `"The average member contributes five answers a month." It sounds informative, but in many communities no actual member looks like that. Participation is often very uneven: many people contribute a little, and a few contribute a great deal. One or two very active people can pull an average far above what is typical. To describe participation honestly, look at the whole **distribution**, not one number.

## Mean and median

The **mean** adds everything up and divides by the number of people. It is sensitive to extreme values. The **median** is the middle value when everyone is lined up in order; half are above it and half below. It describes the typical person far better when data are **skewed**.

Take ten members' monthly answers: 0, 0, 1, 1, 1, 2, 2, 3, 5 and 40. The mean is 5.5. The median is 1.5. A report saying "members answer 5.5 questions a month on average" would describe nobody: nine of the ten answered five or fewer, and half answered one or two. The one person answering forty is a story in themselves, and module 7 comes back to what that kind of concentration means.

Practical rules:

- **Report the median for skewed data**, and the mean too if you like, but say which is which.
- **Show the spread**: the range, or the values a quarter and three-quarters of the way through the ordered data.
- **Look at the shape.** A simple bar chart of how many people fall in each band often reveals more than any summary. Two clusters, for example, can mean two different kinds of member.
- **Count the zeros.** Members who did nothing this month are part of the distribution. Leaving them out inflates both mean and median.

## Survivorship bias

**Survivorship bias** is drawing conclusions only from the people or things that made it through some filter, while ignoring those that didn't. A frequently told story from the Second World War concerns the statistician Abraham Wald: analysts looked at where returning aircraft had been hit and considered reinforcing those areas, and Wald's insight was that the planes that *didn't* return had probably been hit elsewhere. The returning planes showed where a plane could take damage and survive.

Learning communities fall into the same trap constantly:

- Surveying only people still active at the end of term.
- Asking top contributors what made them succeed, and turning the answer into advice for everyone.
- Celebrating alumni outcomes based on those who stayed in touch.
- Calculating average time-to-first-contribution only for people who made one.

## Designing against survivorship bias

1. **Define the full starting population** before you analyse: everyone who joined, enrolled or started, not everyone who is still here.
2. **Follow cohorts**, including the people who left, as in the cohort tables from the first lesson of this module.
3. **Ask leavers**, using short, optional exit questions.
4. **Be suspicious of success stories as evidence of what works.** They show what is possible, not what is typical.

:::note Illustrative case study: what top contributors have in common
A fictional open-source project surveys its ten most prolific contributors to learn "what makes a great contributor". Most say they spent long evenings on the project from their first month. The draft newcomer guide advises "commit serious time early on".

A maintainer points out who wasn't asked: the many contributors who started with long evenings and burned out within a few months. Looking at the project's history for one cohort of first-time contributors, she finds that several of the most intense early contributors are no longer active at all. The guide is rewritten to recommend a steady, sustainable pace, and the project starts asking people who step away why they left.
:::

:::example Illustrative scenario: Oluwaseun's honest summary
Oluwaseun, a fictional organiser of an online writing workshop, is asked for "the average number of drafts members submit". Instead of one figure, she reports the median and the mean side by side, a small chart of how many members submitted none, one, two to four, or five or more drafts, and a note that the mean is pulled up by three very prolific members. The committee's discussion moves from "how do we raise the average?" to "how do we help the large group who submitted one draft to submit a second?"
:::

## Template: distribution summary card

\`\`\`text
Measure: [e.g. drafts submitted per member this term]      Population: [everyone who started, n = ...]
Median: [...]     Mean: [...]     Range: [min-max]     Middle half: [Q1-Q3]
Zeros included? [y]   Share with zero: [...]
Shape: [chart of bands, e.g. 0 / 1 / 2-4 / 5+]
Notable: [e.g. mean pulled up by a few very active members]
Survivorship check: does this include people who left? [y/n, how]
\`\`\`

## Common mistakes

- **Reporting only the mean of skewed data.** It can describe nobody. Report the median and show the shape.
- **Dropping zeros.** People who did nothing are part of the picture.
- **Learning only from survivors.** Include those who left, or your conclusions will flatter the community.
- **Turning heroic stories into advice.** What worked for a few survivors may be what burned out many others.

:::key Show the shape and remember who left
Use medians and distributions for uneven participation, keep the zeros in, and design analyses around everyone who started, not just the people who are still here.
:::`,
          keyTerms: [
            { term: "Median", definition: "The middle value when data are put in order; it describes a typical value better than the mean when data are skewed." },
            { term: "Skewed distribution", definition: "A distribution in which values bunch at one end with a long tail at the other, such as many light contributors and a few very heavy ones." },
            { term: "Survivorship bias", definition: "Drawing conclusions only from people who stayed or succeeded, ignoring those who left or failed." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Summarise a skewed distribution",
            prompt: `**Optional coding extension.** You can complete the course without writing code. **No-code route:** for the answers per member 2, 0, 1, 40, 3, 1, work out n, the mean and the median by hand or with a spreadsheet's AVERAGE and MEDIAN. Check yourself: n is 6, the mean is 7.8, and the median is 1.5 (the sorted values are 0, 1, 1, 2, 3, 40), so one very active member pulls the mean far above a typical member.

Write \`summarise(values)\`, which takes an array of numbers (for example, answers per member this month) and returns \`{ n, mean, median }\`:

- \`n\` is the number of values
- \`mean\` is rounded to **one decimal place**
- \`median\` is the middle value of the **numerically** sorted data; for an even number of values, it is the average of the two middle values
- for an empty array, return \`{ n: 0, mean: null, median: null }\`
- do **not** change the input array

The starter has three classic bugs: JavaScript's default \`sort()\` compares values as text (so 100 comes before 9), it ignores the even-length rule, and it sorts the caller's array in place. All data here is synthetic.`,
            starter: `function summarise(values) {
  const sorted = values.sort();
  const mean = values.reduce((s, v) => s + v, 0) / values.length;
  const median = sorted[Math.floor(values.length / 2)];
  return { n: values.length, mean, median };
}

console.log(summarise([0, 0, 1, 1, 1, 2, 2, 3, 5, 40]));
`,
            solution: `function summarise(values) {
  const n = values.length;
  if (n === 0) return { n: 0, mean: null, median: null };
  const sorted = [...values].sort((a, b) => a - b);
  const mean = Math.round((values.reduce((s, v) => s + v, 0) / n) * 10) / 10;
  const mid = Math.floor(n / 2);
  const median = n % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  return { n, mean, median };
}

console.log(summarise([0, 0, 1, 1, 1, 2, 2, 3, 5, 40]));
`,
            tests: [
              { name: "skewed data: mean 5.5 but median 1.5", check: "(() => { const r = summarise([0,0,1,1,1,2,2,3,5,40]); return r.n === 10 && r.mean === 5.5 && r.median === 1.5; })()" },
              { name: "sorts numerically, not as text", check: "summarise([9, 10, 100]).median === 10" },
              { name: "even number of values averages the middle two", check: "summarise([2, 10, 3, 1]).median === 2.5" },
              { name: "mean is rounded to one decimal place", check: "summarise([1, 2, 2]).mean === 1.7" },
              { name: "does not change the input array", check: "(() => { const v = [3, 1, 2]; summarise(v); return v[0] === 3 && v[1] === 1 && v[2] === 2; })()" },
              { name: "empty input gives nulls", check: "(() => { const r = summarise([]); return r.n === 0 && r.mean === null && r.median === null; })()" },
            ],
            hints: [
              "Copy before sorting: [...values].sort((a, b) => a - b).",
              "For even n, the middle two are at indexes n / 2 - 1 and n / 2.",
              "Round to one decimal with Math.round(x * 10) / 10.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Monthly contributions for seven members are 0, 1, 1, 2, 2, 3 and 50. Which figure best describes a typical member?",
              options: [
                "The mean, about 8.4, because it uses every member's contributions",
                "The highest value, 50, because it shows what members can achieve",
                "The total, 59, because it shows the community's overall output",
                "The median, 2, because one very active member pulls the mean up",
              ],
              answer: 3,
              feedback: [
                "The mean uses every value, but the single 50 drags it far above what anyone else does.",
                "The maximum describes one exceptional member, not a typical one.",
                "The total describes the community's output, not a typical member.",
                "Correct: with skewed data, the median describes the typical member far better.",
              ],
              explain: "In skewed data, the median resists extreme values and describes the typical member better than the mean.",
            },
            {
              type: "scenario",
              scenario:
                "To write advice for newcomers, a community interviews its twelve longest-standing members about what helped them stay.",
              prompt: "What is the main weakness of this approach?",
              options: [
                "Twelve interviews is too many for a community to analyse in a reasonable time",
                "It only hears from people who stayed, so it misses what made others leave",
                "Long-standing members are likely to remember their early experiences inaccurately",
                "Newcomers would not trust advice that comes from experienced members",
              ],
              answer: 1,
              feedback: [
                "Twelve short interviews are manageable; the problem is who was chosen.",
                "Correct: this is survivorship bias. The people who left may have had the very experiences that matter most.",
                "Recall can be imperfect, but the larger problem is that leavers aren't heard at all.",
                "Advice from experienced members can be welcome; the problem is the missing perspective.",
              ],
              explain: "Learning only from survivors misses the experiences of those who left. Include leavers in the evidence.",
            },
          ],
          takeaways: [
            "Participation is often skewed, so the mean can describe nobody; report the median and show the distribution.",
            "Keep zeros in, and show spread and shape as well as a summary figure.",
            "Avoid survivorship bias by analysing everyone who started and asking people who left.",
          ],
          resources: [
            { title: "Survivorship bias (Wikipedia)", url: "https://en.wikipedia.org/wiki/Survivorship_bias", note: "Definition and examples, including the Abraham Wald aircraft story" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A community's evening sessions have a higher overall return rate than its weekend sessions. But returning members mostly attend evenings, while newcomers mostly attend weekends, and within each group the weekend return rate is higher.",
            prompt: "What is going on?",
            options: [
              "The overall rate is the fairer comparison, because it is based on the most members",
              "Simpson's paradox: the overall comparison reflects who attends each session, so compare within groups",
              "The data is probably wrong, since a format can't do better in each group yet worse overall",
              "Newcomers do better in the evenings, so weekend newcomers should be moved across",
            ],
            answer: 1,
            feedback: [
              "It mixes newcomers and returning members in different proportions, so it misleads here.",
              "Correct: the weekend sessions serve more newcomers, who return less often whatever the format.",
              "This is exactly what Simpson's paradox looks like; it is not an error.",
              "Within the newcomer group the weekend rate is higher, so this could lower their return.",
            ],
            explain: "When groups differ in composition, an overall comparison can reverse the within-group pattern. Compare within comparable groups.",
          },
          {
            type: "multi",
            prompt: "Which of these analyses risk survivorship bias? Select all that apply.",
            options: [
              "Advice for newcomers based only on interviews with top contributors",
              "Average time to first contribution, calculated only for people who made one",
              "A cohort table that follows everyone who joined, including people who left",
              "A satisfaction survey sent only to people still registered at the end of term",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: top contributors are survivors; others who tried their approach may have burned out.",
              "Yes: people who never contributed are invisible in this average.",
              "No: following everyone who joined is a defence against survivorship bias.",
              "Yes: people who left during the term are never asked.",
            ],
            explain: "Survivorship bias arises whenever only those who stayed or succeeded are included.",
          },
          {
            type: "single",
            prompt: "Two groups have completion rates of 40% (25 people) and 80% (75 people). A report gives the overall rate as 60%. What went wrong?",
            options: [
              "Nothing; 60% is the correct overall completion rate for the two groups",
              "The report should have used the median of the two rates instead of the mean",
              "The rates were averaged; adding the counts gives 70%",
              "The groups are too small to calculate an overall rate for at all",
            ],
            answer: 2,
            feedback: [
              "60% treats the groups as equal in size; they aren't.",
              "With two values, the median and mean are the same; the problem is ignoring group sizes.",
              "Correct: 10 plus 60 completions out of 100 people is 70%.",
              "Both groups are large enough; the method is the problem.",
            ],
            explain: "Add numerators and denominators: (10 + 60) / (25 + 75) = 70%.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Fill the blank so that the array is sorted numerically, from smallest to largest, without the text-comparison bug.",
            code: "const sorted = [...values].sort((a, b) => ____);",
            accept: ["a - b", "a-b", "a -b", "a- b", "(a - b)", "(a-b)"],
            explain: "A comparator returning a - b sorts numbers in ascending order. Without it, sort() compares values as text, so 100 comes before 9.",
          },
          {
            type: "fill",
            prompt: "A group of people who share a starting point, such as the month they joined, is called a ____.",
            accept: ["cohort", "cohorts", "join cohort"],
            explain: "Cohort analysis compares groups at the same stage in the community rather than at the same calendar date.",
          },
          {
            type: "short",
            prompt: "Your board is told that \"active members are at a record high\". Explain why this might hide a problem, and describe an analysis that would reveal it.",
            modelAnswer:
              "A total of active members mixes long-standing members with newcomers, so it can rise simply because more people are joining, even if a smaller share of each month's newcomers stays. It also counts activity rather than outcomes. A cohort retention table would reveal this: group members by the month they joined, and for each cohort show the share active in each week or month since joining, with cohort sizes. Comparing cohorts at the same age shows whether retention of newcomers is improving or falling. I would leave future cells blank, apply the aggregation threshold, and treat differences as questions to investigate.",
            keyPoints: [
              "Totals mix people at different stages and can rise with sign-ups while retention falls",
              "A cohort table groups people by start date and tracks the share active over time",
              "Compare cohorts at the same age, with sizes shown",
              "Leave unknown cells blank, apply thresholds and investigate rather than assume causes",
            ],
          },
        ],
      },
    },
    {
      id: "unhealthy-participation",
      title: "Signals of unhealthy participation",
      summary: "Recognise burnout and overload, measure how concentrated the work is, notice silent drop-off at group level, and respond humanely without surveillance.",
      lessons: [
        {
          id: "burnout-and-overload",
          title: "Burnout and overload",
          objectives: [
            "Describe burnout and the overload patterns that often precede it in learning communities",
            "Distinguish sustainable high commitment from warning signs",
            "Respond to overload humanely, through structure as well as conversation",
          ],
          body: `The people who hold a community together are often the people most at risk of wearing out. The organiser who answers every question, the mentor who never says no, the learner who studies every evening on top of a full-time job: their commitment is real and valuable, and it can also become unsustainable. A healthy-participation lens looks for that before it turns into someone disappearing.

This lesson is about noticing and responding as a community. It is not medical or counselling advice, and you should not try to diagnose anyone. If you are worried about someone's safety or wellbeing, follow your organisation's policy and point them towards appropriate support.

## What burnout is

The World Health Organization's classification of diseases describes burn-out as an occupational phenomenon, not a medical condition, resulting from chronic workplace stress that has not been successfully managed. It is usually described in terms of three features: **exhaustion**, growing **mental distance** or cynicism about the work, and a sense of **reduced effectiveness**. The WHO limits this definition to the occupational context and says it should not be applied to other areas of life. Very similar patterns are still seen among volunteers and committed learners, whose "work" is unpaid and often invisible, so treat the word here as a description, not a classification.

## Overload patterns to notice

Overload usually builds gradually, and the person experiencing it may be the last to name it. Patterns organisers often notice:

- **Role accumulation.** One person ends up running sessions, moderating, onboarding and maintaining the notes, because they are reliable and nobody else stepped forward.
- **No one to hand over to.** Holidays or illness mean things simply stop.
- **Changing tone.** Someone who used to be patient starts replying curtly, or expresses resentment about "always being the one".
- **Withdrawal after a heavy period.** A very active person suddenly goes quiet.
- **Learners over-stretching.** Members talking about studying late every night, skipping rest or feeling they can never catch up.

Notice that the most reliable way to learn about workload is to **ask**, not to monitor. Tracking when individual volunteers are online late at night is surveillance, and it can make the pressure worse. A short, regular workload check-in, an anonymous survey item such as "my workload here is manageable", and attention to how roles are spread all reveal far more, more respectfully.

## Sustainable commitment versus warning signs

High commitment is not a problem in itself. Many people love giving a lot to a community they care about. The difference lies in choice, recovery and backup:

| Sustainable | Warning sign |
|---|---|
| Takes breaks and returns refreshed | Hasn't had a break in months and says they can't |
| Role has clear limits and a backup | Everything stops when they are away |
| Says no sometimes | Never says no, then resents it |
| Commitment chosen and enjoyed | Commitment felt as obligation or guilt |

## Humane responses

Responses work at two levels.

**Structure** changes the conditions that create overload:

1. **Define roles with limits**: what the role includes, roughly how much time it takes, and for how long, such as one term.
2. **Pair and rotate**: every important role has a backup, and roles rotate so that nobody is indispensable.
3. **Make stepping back normal**: a simple, guilt-free way to pause or hand over a role.
4. **Reduce the work**: sometimes the right answer is doing less, not finding more volunteers.

**Conversation** supports the person: a private, kind check-in that asks how they are finding the load, listens, and offers concrete options such as handing over one task. Avoid pressure to keep going and avoid diagnosing. The course [Scaling a Mentor Community](#/course/scaling-mentor-communities) covers volunteer sustainability at scale.

:::example Illustrative scenario: Marisol's quiet handover
Marisol, a fictional volunteer, has moderated a large online study community for adult learners of accounting for two years. Over one term she also takes on onboarding and the weekly Q&A, because others drifted away. Her replies become shorter, and she mentions in a meeting that she "can't remember the last weekend off".

A co-organiser, Dev, checks in privately. He doesn't tell her she is burning out; he asks how the load feels and what she would hand over first. She chooses the weekly Q&A. The team splits it into a rota of three, adds a backup moderator, and introduces termly role reviews in which anyone can step back without explanation. The termly survey adds "my workload here is manageable" for all volunteers.
:::

## Template: volunteer workload check-in

\`\`\`text
Workload check-in (private, optional, every [term / month])
1. Which roles are you currently doing here?
2. Roughly how much time did they take in a typical week recently?
3. How does that feel?  [manageable / a bit much / too much]
4. Is there anything you'd like to hand over, pause or change?
5. Who is your backup for each role? Do they know?
6. Anything else we should know or could do?
Organiser follow-up: agree one concrete change within [two weeks]; record roles, not personal details.
\`\`\`

## Common mistakes

- **Waiting for someone to say they are burned out.** Overload is often invisible to the person carrying it. Check in routinely.
- **Monitoring individuals' activity to detect overload.** Ask instead; surveillance adds pressure.
- **Relying only on kindness.** Without role limits, backups and rotation, the same overload returns.
- **Diagnosing.** Notice, ask, adjust and point to support; don't label.

:::key Ask, share the load, and make rest normal
Burnout grows from sustained, unmanaged load. Notice overload patterns, ask rather than monitor, and change the structure so that roles have limits, backups and an easy way to step back.
:::`,
          keyTerms: [
            { term: "Burnout", definition: "A state described by exhaustion, mental distance from the work and reduced effectiveness, arising from prolonged, unmanaged demands." },
            { term: "Role accumulation", definition: "When one reliable person gradually takes on more and more roles because nobody else steps in." },
            { term: "Role rotation", definition: "Planned handover of roles after a set period, with backups, so that nobody becomes indispensable." },
          ],
          exercise: {
            type: "classify",
            title: "Sustainable commitment or warning sign?",
            prompt: "Sort each observation about a highly committed volunteer or learner into a sustainable pattern or a warning sign worth a kind, private check-in.",
            categories: ["Sustainable pattern", "Warning sign"],
            items: [
              { text: "Runs the Thursday session, has a named backup and took two weeks off last month", category: "Sustainable pattern" },
              { text: "Agreed to moderate for one term, and the role description says roughly two hours a week", category: "Sustainable pattern" },
              { text: "Turned down a request to also run onboarding, and suggested someone else", category: "Sustainable pattern" },
              { text: "Says they love mentoring and chose to take on a second mentee after a break", category: "Sustainable pattern" },
              { text: "Is now doing four roles because others drifted away, and nothing happens when they are ill", category: "Warning sign" },
              { text: "Used to reply patiently but now often answers curtly and says they are \"always the one\"", category: "Warning sign" },
              { text: "A learner mentions studying past midnight every night and feeling they can never catch up", category: "Warning sign" },
              { text: "A very active organiser has gone completely quiet after a heavy term", category: "Warning sign" },
            ],
            explain:
              "High commitment is sustainable when it is chosen, has limits and backup, and includes recovery. Warning signs involve accumulating roles with no backup, changes in tone, inability to rest, or withdrawal after a heavy period. The response is a private, kind check-in and structural changes, not a diagnosis.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "An organiser suggests adding a dashboard that shows when each volunteer was last online, \"so we can spot who's overdoing it\".",
              prompt: "What is the best response?",
              options: [
                "Support it, because late-night activity is a reliable sign of burnout that everyone should see",
                "Support it, but only show it to organisers rather than to all the volunteers in the community",
                "Suggest instead a private workload check-in and a survey item, plus role limits and backups",
                "Suggest showing each volunteer's total hours publicly so that hard work gets recognised",
              ],
              answer: 2,
              feedback: [
                "Online times are an unreliable signal and tracking them is surveillance that can add pressure.",
                "Limiting who sees it doesn't change that it monitors individuals without asking.",
                "Correct: asking is more accurate and more respectful, and structural changes address the cause.",
                "Publishing hours turns overwork into a competition, which makes overload worse.",
              ],
              explain: "Learn about workload by asking, not monitoring, and fix the structure that creates overload.",
            },
            {
              type: "single",
              prompt: "Which change most directly reduces the risk of overload returning after a volunteer steps back from a role?",
              options: [
                "Thank the volunteer publicly for everything they did for the community",
                "Give each important role clear limits, a named backup and a handover point",
                "Recruit one new volunteer to take on all of the departing volunteer's roles at once",
                "Ask the remaining volunteers to work a little harder for a few weeks to fill the gap",
              ],
              answer: 1,
              feedback: [
                "Thanks matter, but they don't change the structure that created the overload.",
                "Correct: limits, backups and rotation stop load accumulating on one person again.",
                "Moving all the roles to one new person recreates the same overload.",
                "Spreading the gap informally risks overloading the others.",
              ],
              explain: "Overload is a structural problem as well as a personal one. Role limits, backups and rotation prevent it returning.",
            },
          ],
          takeaways: [
            "Burnout involves exhaustion, mental distance and reduced effectiveness after prolonged, unmanaged demands; don't diagnose.",
            "Watch for role accumulation, no backup, changing tone and withdrawal, and learn about workload by asking, not monitoring.",
            "Respond with structure (limits, backups, rotation, easy stepping back) as well as kind conversation.",
          ],
          resources: [
            { title: "World Health Organization: Burn-out an 'occupational phenomenon'", url: "https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases", note: "The ICD-11 description of burn-out and its three dimensions" },
            { title: "Maslach and Leiter (2016), Understanding the burnout experience", url: "https://doi.org/10.1002/wps.20311", note: "World Psychiatry 15(2), 103-111. A review of burnout research by the researchers behind its best-known measure" },
            { title: "Occupational burnout (Wikipedia)", url: "https://en.wikipedia.org/wiki/Occupational_burnout", note: "Background on burnout and how it is described" },
            { title: "Volunteering (Wikipedia)", url: "https://en.wikipedia.org/wiki/Volunteering", note: "Background on volunteering and volunteer roles" },
          ],
        },
        {
          id: "contribution-concentration",
          title: "Concentration: when a few carry the load",
          objectives: [
            "Measure how concentrated contributions are, using the top-N share and related measures",
            "Interpret concentration in context rather than treating it as automatically bad",
            "Report concentration at group level without creating a leaderboard",
          ],
          body: `In many communities, a handful of people do most of the visible work: answering questions, reviewing contributions, running sessions. Some concentration is natural. A core group often forms around any shared activity, and people take part at different levels for good reasons. But when too much rests on too few, the community becomes fragile, and the few become tired. Measuring **contribution concentration** helps you see this early.

## Why concentration matters

Heavy concentration creates several risks at once:

- **Fragility.** If one or two people leave, whole functions stop. Software teams call the number of people who would have to disappear before a project stalls its **bus factor**. A bus factor of one is a warning.
- **Burnout.** Concentration is often overload measured at group level.
- **Gatekeeping.** When the same few people answer, review and decide, newcomers can find it hard to get in, and the community's perspective narrows.
- **Hidden dependence.** Healthy-looking totals, such as "most questions answered within a day", may depend entirely on one person's evenings.

## Measuring it

Three simple measures, computed on group-level or pseudonymised data, cover most needs:

1. **Top-N share**: the share of all contributions made by the N most active people. "The top five people gave 70% of the answers this month."
2. **People for half**: the smallest number of people who together account for at least half of all contributions. If it is one or two, the community leans on very few.
3. **Distinct contributors**: how many different people contributed at all in a period, compared with the number of active members.

More formal measures exist. The **Gini coefficient**, for example, summarises inequality across a whole distribution in a single number between 0 and 1. For most community decisions, the simpler measures above are easier to explain and act on. Open-source health frameworks, such as those developed by CHAOSS, include measures in the same spirit.

Track these over time and alongside community size. A top-five share of 70% means something different in a community of eight active people than in one of eighty.

## Interpreting with care

Concentration is a signal, not a verdict. Before acting, ask:

- **Is it chosen?** Some core members genuinely want the role and have backup and limits.
- **Is it rising?** A gradual rise as others drift away is more worrying than a stable core.
- **Is it in one function?** Answers might be well spread while reviewing rests on one person.
- **What do the people involved say?** Their workload check-ins matter more than the number.

## Reporting without a leaderboard

The same data that show concentration could easily become a ranking of individuals, which brings back every Goodhart and pressure problem from module 2. Report concentration as **group-level facts**, such as "five people gave 70% of answers", without names. Use the details privately to start conversations about load and backup, and apply your aggregation threshold when the community is small.

:::note Illustrative case study: the two helpers
A fictional online community for people learning to repair their own bicycles has a busy help forum. For a year, nearly every question gets a reply within hours, and organisers report this proudly. Nobody measures who is replying.

Then one long-standing helper moves abroad and steps back. Within a month, the share of questions left unanswered for a week climbs sharply. When an organiser finally computes the people-for-half measure for the previous year, the answer is two. The community had a bus factor of about two and didn't know it. They start a "helper of the week" rota, write short guides so that newer members feel able to answer common questions, and begin reviewing concentration each term.
:::

:::example Illustrative scenario: Wen's review queue
Wen, a fictional maintainer of a small open-source library, computes the top-N share separately for code contributions and for reviews. Contributions are fairly spread: about half come from people outside the core team. Reviews are not: Wen herself does most of them. She invites two regular contributors to become reviewers, pairs them with her for a month, and watches the review measure fall over the next term.
:::

## Template: concentration summary

\`\`\`text
Concentration summary: [function, e.g. help answers]      Period: [...]
Active members in period: [n]        Distinct contributors: [n]
Top-5 share: [%]        People for half: [n]        Change since last period: [...]
Other functions checked: [reviews / sessions / onboarding] -> [...]
Context from workload check-ins: [...]
Reported as group-level facts only (no names). Threshold applied: [y/n]
Action: [rota / training / backup / none needed because ...]
\`\`\`

## Common mistakes

- **Not measuring who does the work.** Good service totals can hide total dependence on one or two people.
- **Assuming any concentration is bad.** A stable, willing core with backups can be healthy.
- **Turning the analysis into a leaderboard.** Report group-level facts and keep individual detail private.
- **Looking only at one function.** Check answers, reviews, sessions and onboarding separately.

:::key Know how many shoulders the community rests on
Measure top-N share, people for half and distinct contributors, interpret them in context, and report them without names, so you can spread the load before anyone falls.
:::`,
          keyTerms: [
            { term: "Contribution concentration", definition: "How unevenly contributions are spread, for example the share made by the most active few." },
            { term: "Bus factor", definition: "The number of people who would have to leave before a community or project could no longer function." },
            { term: "Top-N share", definition: "The share of all contributions made by the N most active contributors." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Measure contribution concentration",
            prompt: `**Optional coding extension.** You can complete the course without writing code. **No-code route:** tally this synthetic log by hand: p1 six times, p2 three times, p3, p4 and p5 once each (12 answers). Sort the tallies from largest to smallest. Check yourself: the top two contributors made 9 of 12 answers (75%), and one person (p1, with 6) accounts for at least half.

A synthetic log lists one pseudonymous contributor code per answer, for example \`["p1", "p2", "p1", ...]\`.

Write two functions:

1. \`topShare(events, n)\` returns the **percentage** of all contributions made by the \`n\` most active contributors, rounded to a whole number. If there are no events, return \`null\`. If \`n\` is larger than the number of contributors, the answer is 100.
2. \`peopleForHalf(events)\` returns the **smallest number of contributors** who together account for at least half of all contributions. If there are no events, return 0.

Both need you to **count contributions per person** and **sort the counts from largest to smallest** first. The starter versions skip that step.`,
            starter: `function topShare(events, n) {
  return Math.round((100 * n) / events.length);
}

function peopleForHalf(events) {
  return Math.ceil(new Set(events).size / 2);
}

const log = ["p1", "p2", "p1", "p3", "p1", "p2", "p4", "p1", "p1", "p5"];
console.log(topShare(log, 1), topShare(log, 2), peopleForHalf(log));
`,
            solution: `function countsDescending(events) {
  const counts = {};
  for (const who of events) counts[who] = (counts[who] || 0) + 1;
  return Object.values(counts).sort((a, b) => b - a);
}

function topShare(events, n) {
  if (events.length === 0) return null;
  const top = countsDescending(events).slice(0, n).reduce((s, c) => s + c, 0);
  return Math.round((100 * top) / events.length);
}

function peopleForHalf(events) {
  const counts = countsDescending(events);
  let running = 0;
  for (let i = 0; i < counts.length; i++) {
    running += counts[i];
    if (running * 2 >= events.length) return i + 1;
  }
  return 0;
}

const log = ["p1", "p2", "p1", "p3", "p1", "p2", "p4", "p1", "p1", "p5"];
console.log(topShare(log, 1), topShare(log, 2), peopleForHalf(log));
`,
            tests: [
              { name: "top 1 contributor made 50% of contributions", check: "topShare(['p1','p2','p1','p3','p1','p2','p4','p1','p1','p5'], 1) === 50" },
              { name: "top 2 contributors made 70%", check: "topShare(['p1','p2','p1','p3','p1','p2','p4','p1','p1','p5'], 2) === 70" },
              { name: "n larger than the number of contributors gives 100", check: "topShare(['a','b','a'], 10) === 100" },
              { name: "no events gives null", check: "topShare([], 3) === null" },
              { name: "one person can account for half", check: "peopleForHalf(['p1','p2','p1','p3','p1','p2','p4','p1','p1','p5']) === 1" },
              { name: "evenly spread work needs half the people", check: "peopleForHalf(['a','b','c','d']) === 2" },
              { name: "people for half on uneven data", check: "peopleForHalf(['a','a','a','b','b','c','c','d','e','f']) === 2" },
              { name: "no events gives 0 people", check: "peopleForHalf([]) === 0" },
            ],
            hints: [
              "Build an object of counts: counts[who] = (counts[who] || 0) + 1.",
              "Object.values(counts).sort((a, b) => b - a) gives the counts from largest to smallest.",
              "For peopleForHalf, keep a running total and stop as soon as running * 2 >= events.length.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In a help forum, the people-for-half measure for last term was 1. What does this most directly tell you?",
              options: [
                "One person gave at least half of all the answers, so the forum depends heavily on them",
                "Half of all the members in the community answered at least one question at some point last term",
                "Only one question was answered in the whole of last term",
                "The forum is healthy, because one expert gave the most reliable answers",
              ],
              answer: 0,
              feedback: [
                "Correct: a single person accounts for half the work, which is a fragility and possible overload signal.",
                "The measure counts the fewest people needed to reach half the contributions, not the share of members who contributed.",
                "The measure says nothing about how many questions were answered in total.",
                "Expertise is valuable, but heavy dependence on one person is a risk to them and the forum.",
              ],
              explain: "People-for-half counts the fewest contributors accounting for at least half of the work; a value of 1 signals heavy dependence on one person.",
            },
            {
              type: "scenario",
              scenario:
                "A coordinator wants to share the concentration analysis with the whole community by posting a ranked list of everyone's answer counts.",
              prompt: "What would you recommend instead?",
              options: [
                "Post the ranked list, but include only the top ten names",
                "Post the full list, because transparency about effort builds trust",
                "Keep concentration findings among the organisers and share nothing",
                "Share group-level facts without names, such as \"five people gave 70% of answers\", and use details privately",
              ],
              answer: 3,
              feedback: [
                "A top-ten list is still a leaderboard, with all the pressure that brings.",
                "A full ranking turns a health measure into a competition and can shame quieter members.",
                "Group-level findings can be shared helpfully; secrecy isn't necessary.",
                "Correct: group-level facts show the issue without ranking people, and private detail supports conversations about load.",
              ],
              explain: "Report concentration as group-level facts. Rankings of individuals bring back Goodhart and pressure problems.",
            },
          ],
          takeaways: [
            "Heavy concentration makes a community fragile, risks burnout and can create gatekeeping.",
            "Measure top-N share, people for half and distinct contributors, by function and over time.",
            "Interpret in context and report group-level facts only, never a leaderboard.",
          ],
          resources: [
            { title: "Bus factor (Wikipedia)", url: "https://en.wikipedia.org/wiki/Bus_factor", note: "The idea of how many people a project can lose before it stalls" },
            { title: "CHAOSS", url: "https://chaoss.community/", note: "Open community health metrics, including measures of contributor concentration" },
          ],
        },
        {
          id: "silent-drop-off",
          title: "Silent drop-off and humane responses",
          objectives: [
            "Detect silent drop-off at group level without tracking individuals",
            "Distinguish healthy leaving from leaving that signals a problem",
            "Follow a humane, door-open protocol for following up",
          ],
          body: `Most people who leave a learning community never say so. They miss a session, then another, and then they are simply gone. This **silent drop-off** is one of the most important signals a community can learn to read, and one of the easiest to respond to badly, either by not noticing at all or by chasing people in ways that feel like pressure.

## Not all leaving is a problem

Before treating drop-off as failure, remember that people leave for good reasons too. Someone may have got what they came for, finished their course, found a job, or moved to a community that suits them better. Leaving can be a success. What you want to understand is **leaving that signals a problem the community could fix**: people who felt lost, excluded, overwhelmed, unable to keep up, or blocked by timing or access.

The difference matters for measurement. A high drop-off rate after a final project may be healthy. A sharp drop in week three, right after a confusing change, is not.

## Detecting drop-off at group level

The tools from earlier modules do most of the work, without tracking any individual:

- **Cohort tables** show *when* people stop. A consistent cliff at the same week across cohorts points to something in the experience at that stage.
- **Unanswered first posts** and **time to first reply** for newcomers are simple group-level signals of whether people are being noticed.
- **Exit questions**, short and optional, tell you *why* people left, in their own words.
- **Belonging items** in surveys can show a dip before people actually leave.

These tell you where to look and what to fix. They don't require watching anyone.

## Why not predict who will leave?

Some platforms offer "churn risk" scores that flag individual members as likely to leave, based on their activity. For a learning community, this is usually a poor idea. It profiles individuals, often without their knowledge; it can label people in ways that stick; it invites automated nudges that feel like surveillance; and its predictions are often wrong for exactly the people with irregular lives, such as carers and shift workers. Fixing the systemic cause, such as a confusing week-three task, helps everyone, including people a score would never flag.

## The humane follow-up

Noticing individuals is still part of community life. The difference is doing it as a person would, at planned moments, rather than through monitoring. A humane protocol:

1. **Start from the group-level pattern** and check for a systemic cause first.
2. **Fix what you can** in the experience itself.
3. **Use planned check-ins** that everyone receives, such as at week four, rather than messages triggered by someone's inactivity.
4. **Send one friendly, door-open message** with no guilt and no need to reply: "We'd love to see you again if it suits you. If something got in the way, we'd like to know."
5. **Follow their lead.** If they reply, respond to what they say. If they don't, respect it and don't chase.
6. **Learn from what leavers say**, and close the loop by telling the community what changed.

The course [Welcoming New Learners](#/course/welcoming-new-learners) covers check-ins with newcomers in more depth.

:::example Illustrative scenario: Ibrahim's week-three cliff
Ibrahim, a fictional organiser of a free online study group for people preparing for a professional accounting exam, builds a cohort table and sees the same drop in week three for four cohorts in a row. Nothing in the data says why.

He reads the group's channel for week three and finds the answer quickly: that is the week of the first timed practice paper, and several newcomers posted panicked questions that went unanswered for days. Ibrahim doesn't message individuals who left. Instead, the group adds a short "how timed papers work" session before week three and a rota to answer questions within a day. The week-four check-in that every member receives gains one optional question: "Was anything in the first month harder than you expected?"
:::

## Template: humane follow-up protocol

\`\`\`text
Follow-up protocol: [community name]
Group-level signals we review each [month]: cohort drop points, unanswered first posts,
  time to first reply, exit question themes, belonging item.
Planned check-ins (everyone receives): week [n] and week [n].
Door-open message: "[friendly line]. No need to reply. If something got in the way,
  we'd like to hear: [optional link]."
Rules: one message only; no guilt; no messages triggered by an individual's inactivity;
  no churn scoring; respect silence.
Leaver insights reviewed by: [name], every [period]; changes shared with members.
\`\`\`

## Worked misconception

*The wrong analysis:* the platform flags anyone inactive for three weeks, and the organiser sends each of them "We've noticed you've been quiet. Is everything OK?", then a second message a week later. Replies are few, so the organiser concludes people don't care.

*The corrected analysis:* inactivity-triggered messages tell people they are being watched, and a second message turns an invitation into pressure. Silence is a choice to respect, not evidence of not caring. Look first for a systemic cause in the cohort table, fix it, and send one door-open message at a planned check-in that everyone receives.

:::key Fix the cliff, not the person
Read drop-off at group level, separate healthy leaving from fixable problems, change the experience, and follow up with one kind, door-open message at a planned moment.
:::`,
          keyTerms: [
            { term: "Silent drop-off", definition: "When members stop taking part without saying so or explaining why." },
            { term: "Churn score", definition: "A prediction that flags individual members as likely to leave, usually from activity data; generally a poor fit for learning communities." },
            { term: "Door-open message", definition: "A single, friendly, no-pressure message that invites someone back without guilt or need to reply." },
          ],
          exercise: {
            type: "order",
            title: "Follow the humane follow-up protocol",
            prompt: "Put these steps for responding to silent drop-off in the order this lesson recommends.",
            items: [
              "Spot a drop-off pattern in the cohort table",
              "Look for a systemic cause at that stage, such as unanswered questions",
              "Change the experience to fix the cause",
              "At the planned check-in, send everyone one friendly door-open message",
              "Respond to anyone who replies, and respect silence from anyone who doesn't",
              "Review what leavers said and tell the community what changed",
            ],
            explain:
              "Start at group level and fix systemic causes first, because that helps everyone. Individual contact happens at planned moments, not when someone's activity drops, and takes the form of one low-pressure message. Learning from leavers and closing the loop completes the cycle.",
          },
          check: [
            {
              type: "single",
              prompt: "A platform offers to flag members at \"high risk of leaving\" and send them automatic nudges. Why does this lesson advise against it?",
              options: [
                "Because automated nudges work best when they come from a named person rather than a system",
                "Because it profiles individuals, can feel like surveillance and misses systemic causes",
                "Because members flagged as likely to leave have usually decided already, so nudges arrive too late",
                "Because automated nudges break data protection law wherever communities operate",
              ],
              answer: 1,
              feedback: [
                "Who sends a nudge matters less than the profiling behind it; the lesson's concern is surveillance and missed causes.",
                "Correct: profiling and automated nudges add pressure and stigma, and fixing causes helps more people.",
                "Timing isn't the lesson's objection. Predictions like these are often wrong, and profiling individuals ignores systemic causes.",
                "This course doesn't give legal advice; the concern is ethical and practical.",
              ],
              explain: "Churn scoring profiles individuals and invites pressure. Fixing the experience at group level helps everyone.",
            },
            {
              type: "scenario",
              scenario:
                "A learner who attended for three months stops coming after completing the group's final project. In a short exit note, they say they have started a new job using what they learned.",
              prompt: "How should the community treat this departure?",
              options: [
                "As a failure, and send several reminders encouraging them to stay involved in the group",
                "As evidence that the final project is too hard and should be made easier",
                "As a healthy departure, perhaps with an optional invitation to share their story",
                "As a problem to hide, by leaving them out of the cohort table altogether so the retention figures look better",
              ],
              answer: 2,
              feedback: [
                "Repeated reminders would pressure someone who left for a good reason.",
                "Nothing suggests the project was a barrier; it seems to have helped.",
                "Correct: leaving after achieving a goal is a success. An optional invitation keeps the door open without pressure.",
                "Removing people from the analysis would distort it. The point is to interpret leaving, not to hide it.",
              ],
              explain: "Some leaving is success. Distinguish healthy departures from fixable problems.",
            },
          ],
          takeaways: [
            "Not all leaving is failure; focus on departures that signal problems the community could fix.",
            "Detect drop-off at group level with cohort tables, reply times, belonging items and exit questions, not individual profiling.",
            "Fix systemic causes first, then follow up once, kindly and without pressure, at planned moments.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "Over a term, one volunteer has taken on moderation, onboarding and the weekly Q&A as others drifted away. They recently said they \"can't remember the last weekend off\".",
            prompt: "What is the best first response?",
            options: [
              "A private, kind check-in about load, followed by agreeing what to hand over and adding backups",
              "Publicly thank them as the community's most dedicated volunteer at the next session",
              "Ask them to write handover notes for all three roles before changing anything",
              "Tell them they are burning out and should see a professional about their stress",
            ],
            answer: 0,
            feedback: [
              "Correct: ask, listen, offer concrete options, and change the structure with limits and backups.",
              "Thanks are good, but praise for overwork can reinforce it and doesn't reduce the load.",
              "Notes help later, but this adds work before any of the load is removed.",
              "Diagnosing isn't the organiser's role. Ask how they are and offer to reduce the load; signpost support if they want it.",
            ],
            explain: "Respond to overload with a private check-in and structural change, not monitoring, public praise or diagnosis.",
          },
          {
            type: "multi",
            prompt: "Which are risks of heavy contribution concentration in a learning community? Select all that apply.",
            options: [
              "More people get the chance to develop by taking on visible roles",
              "Functions stop if one or two people leave",
              "The few heavy contributors become overloaded",
              "Newcomers find it harder to get involved in reviewing or deciding",
            ],
            answers: [1, 2, 3],
            feedback: [
              "No: concentration usually means fewer people get those chances, not more.",
              "Yes: a low bus factor makes the community fragile.",
              "Yes: concentration is often overload seen at group level.",
              "Yes: when the same few people do everything, gatekeeping can develop.",
            ],
            explain: "Concentration creates fragility, overload and gatekeeping risks, even when the core group is willing.",
          },
          {
            type: "single",
            prompt: "Which signal best detects silent drop-off without tracking individuals?",
            options: [
              "An alert sent to organisers each time a particular member hasn't logged in for a whole week",
              "A churn-risk score calculated for every member of the community",
              "A list of members ranked by how recently each of them was last active on the platform",
              "A cohort table showing at which week each cohort's participation falls",
            ],
            answer: 3,
            feedback: [
              "Individual inactivity alerts are monitoring and often trigger pressure.",
              "Churn scores profile individuals and are often wrong.",
              "A ranked list of last activity monitors individuals.",
              "Correct: cohort tables show where drop-off happens at group level, pointing to causes in the experience.",
            ],
            explain: "Cohort tables reveal when people stop, at group level, so you can look for and fix systemic causes.",
          },
          {
            type: "fill",
            prompt: "The number of people who would have to leave before a community or project could no longer function is often called its ____ factor.",
            accept: ["bus", "truck", "lottery", "bus-factor"],
            explain: "The bus factor (also called truck or lottery factor) measures how dependent a community is on a few people.",
          },
          {
            type: "order",
            prompt: "Put these steps for reviewing contribution concentration in order.",
            items: [
              "Count contributions per pseudonymous contributor for the period",
              "Compute the top-N share and people for half, by function",
              "Compare those figures with last period and with community size",
              "Add context from volunteers' workload check-ins, then report group-level facts without names and agree any action",
            ],
            explain: "You need counts before you can compute concentration, and computed figures before you can compare them over time. The human context from workload check-ins is read alongside the comparison when you report, without names, and agree any action.",
          },
          {
            type: "short",
            prompt: "Explain the difference between healthy leaving and problem drop-off, and how you would tell them apart using evidence rather than guesswork.",
            modelAnswer:
              "Healthy leaving happens when people have got what they came for, such as finishing a course, reaching a goal or moving on to work or another community. Problem drop-off happens when people leave because of something the community could fix, such as feeling lost, excluded, overloaded or blocked by timing. To tell them apart I would look at when people leave in cohort tables, since a cliff at the same early week across cohorts suggests a problem while leaving after a final project may be healthy; read short, optional exit answers about why people left; and check group-level signals such as unanswered first posts and belonging survey items. I would avoid profiling individuals.",
            keyPoints: [
              "Healthy leaving reflects goals met or a better fit elsewhere",
              "Problem drop-off reflects fixable issues such as feeling lost, excluded or overloaded",
              "Timing in cohort tables helps distinguish them",
              "Exit questions and group-level signals explain why, without profiling individuals",
            ],
          },
        ],
      },
    },
    {
      id: "reporting-honestly",
      title: "Reporting honestly",
      summary: "Design dashboards that inform rather than mislead, communicate uncertainty and small numbers plainly, match claims to evidence, and share findings back with the community.",
      lessons: [
        {
          id: "dashboards-that-dont-mislead",
          title: "Dashboards and charts that don't mislead",
          objectives: [
            "Recognise common chart and dashboard practices that mislead",
            "Design dashboard tiles that show definitions, counts and context",
            "Make charts accessible and decision-focused",
          ],
          body: `A dashboard is an argument. Every choice, from which numbers appear to where the axis starts, tells the reader what matters and how to feel about it. Most misleading dashboards are not made by dishonest people. They are made by busy people who accepted a tool's defaults, wanted a clear story, or never imagined how a chart would be read without them in the room to explain it.

## What a community dashboard is for

A good community dashboard supports **decisions and conversations** about outcomes. It is not a scoreboard for individuals or a monument to growth. That suggests three tests for anything on it:

1. **Is it one of our indicators**, linked to our logic model, or just something the platform offers?
2. **Would a reasonable member read it correctly** without someone explaining it?
3. **Do we know what we would do** if it moved?

If a tile fails all three, remove it or move it to a background page.

## Common ways charts mislead

| Practice | Why it misleads |
|---|---|
| Bar chart axis that starts well above zero | Makes small differences look dramatic |
| Percentages with no counts | Hides that "50% fell" might mean one of two people |
| Cumulative "since launch" lines | Can only rise, hiding decline |
| Cherry-picked time window | Starting the chart at a low point exaggerates growth |
| Changing definitions without a note | Creates a false trend |
| Heavy smoothing or long averages | Hides a sudden dip that needed attention |
| Two unrelated series on one chart with two axes | Suggests a relationship that may not exist |
| Red and green for "bad" and "good" | Signals judgement before understanding, and is hard for many colour-blind readers |

## Honest design habits

- **Start bar charts at zero.** Line charts can use a narrower range when the point is change over time, but label the axis clearly.
- **Show the count behind every rate**: "64% (16 of 25)".
- **Label definitions** in plain words beside the chart, or one click away.
- **Annotate** changes in definition, method or circumstance: "New onboarding from March", "Survey wording changed".
- **Use consistent periods** and show enough history to judge normal variation.
- **Show distributions** where averages would mislead, as module 6 discussed.
- **Write cautious, specific titles.** "Share of newcomers returning within four weeks, by month of joining" is better than "Retention is soaring!"

## Accessibility

A dashboard that only some members can read isn't transparent. Don't rely on colour alone; add labels or patterns. Use sufficient contrast. Provide a short text summary of what each chart shows, which also helps people using screen readers. The W3C's accessibility guidance offers practical starting points.

:::note Illustrative case study: the cliff that wasn't
A fictional volunteer-run language community shows a bar chart of monthly belonging scores to its committee. The bars for the last two months look less than half the height of the earlier ones, and the committee starts discussing an emergency. Then someone notices the vertical axis starts at 75%. The share agreeing had moved from about 82% to about 77%, based on around twenty responses each month, well within the kind of month-to-month wobble the community had seen before.

The committee redraws the chart starting at zero, adds the counts, and agrees a simple rule: no chart reaches a meeting without its counts and a note on how many people responded. They still keep an eye on the next few months.
:::

:::example Illustrative scenario: Beatriz rebuilds one tile
Beatriz, a fictional coordinator of a network of school-based coding clubs, inherits a dashboard tile that reads "Engagement: 1,247" with a green arrow. Nobody knows what it counts. She replaces it with a tile showing the share of club members who completed at least one project this term, by club, with the count beside each bar, a one-line definition, a note that clubs with fewer than eight members are combined, and a text summary for screen readers. The tile is less exciting, and far more useful at the next coordinators' meeting.
:::

## Template: dashboard tile specification

\`\`\`text
Tile: [indicator name]                     Owner: [name]
Linked outcome / assumption: [...]
Definition (plain words):     [numerator] out of [denominator], [time window]
Display: [bar / line / distribution], axis from [0 for bars], period [...]
Show counts with every rate: [y]     Threshold for groups: [n]
Annotations: [definition or method changes, notable events]
Title (cautious, specific): [...]
Text summary for screen readers: [...]
If it moves up / down, we will: [...]
\`\`\`

:::key A dashboard should be readable without its author
Show only indicators you will act on, start bars at zero, put counts beside rates, label definitions and changes, and make every chart accessible.
:::`,
          keyTerms: [
            { term: "Truncated axis", definition: "An axis that starts above zero, which can make small differences look large, especially on bar charts." },
            { term: "Annotation", definition: "A note on a chart marking a change in definition, method or circumstances that affects how it should be read." },
            { term: "Dashboard tile", definition: "One chart or figure on a dashboard, ideally linked to a defined indicator with its count, definition and owner." },
          ],
          exercise: {
            type: "reflect",
            title: "Measure how much a truncated axis exaggerates",
            prompt: `A fictional community dashboard shows two bars: **Group A, 82% (41 of 50)** and **Group B, 77% (23 of 30)** felt able to ask for help. The vertical axis starts at **70%**, not zero.

1. How tall does each bar look above the axis, and how many times taller does Group A's bar appear than Group B's?
2. What is the real ratio of the two percentages, and the real difference in percentage points?
3. How many more people in Group B would have had to agree for Group B to reach or pass 82%?
4. Rewrite the chart's title and label so that a reader gets an honest picture.`,
            guidance: `Check your answer:

- **Apparent bar heights:** 12 and 7 points above the axis, so Group A's bar looks about 1.7 times as tall as Group B's.
- **Real comparison:** 82 ÷ 77 is about 1.06, so Group A's figure is about 6% higher, a difference of 5 percentage points.
- **People-to-flip:** in a group of 30, each person is about 3.3 points. Two more people agreeing would give 25 of 30, or 83%. One more would give 24 of 30, or 80%. The visible "gap" rests on two people's answers.

A strong rewrite:

- **Starts the bars at zero**, or uses a dot plot with the scale clearly marked.
- **Shows the counts beside the percentages.**
- **Uses a title that states the size of the difference without drama**, for example: "Both groups mostly felt able to ask for help (82% of 50; 77% of 30). The difference is two people's answers."`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A monthly dashboard tile reads: \"Newcomer return rate: 100% (up from 60%)\".",
              prompt: "What is the most important thing to add before this is discussed?",
              options: [
                "The count behind each figure, because 100% might mean two out of two",
                "A green arrow and a headline celebrating the jump",
                "A forecast of the rate staying at 100% for the rest of the year",
                "A comparison with the national average return rate for all online communities",
              ],
              answer: 0,
              feedback: [
                "Correct: without counts, nobody can tell whether this is a real change or one or two people.",
                "Celebration before understanding is exactly what misleads.",
                "Forecasting from one month, possibly based on tiny numbers, compounds the problem.",
                "A national average wouldn't help and may not exist for communities like yours.",
              ],
              explain: "Always show the count behind a rate. Large swings often come from very small numbers.",
            },
            {
              type: "single",
              prompt: "Which dashboard title is most honest and useful?",
              options: [
                "\"Belonging is soaring this year, all thanks to the brilliant work of our wonderful new mentors!\"",
                "\"Engagement metrics\"",
                "\"Share agreeing 'I can ask a basic question here', by term (responses shown)\"",
                "\"Our community is the most welcoming it has ever been\"",
              ],
              answer: 2,
              feedback: [
                "This claims a cause and a dramatic change that the chart may not support.",
                "Too vague: it doesn't say what is measured.",
                "Correct: it states exactly what is shown and points to the counts, without overclaiming.",
                "This is a conclusion, not a description, and is hard to support with one chart.",
              ],
              explain: "Titles should describe what is measured, specifically and cautiously, rather than announce conclusions.",
            },
          ],
          takeaways: [
            "A community dashboard should support decisions about outcomes, readable without its author.",
            "Watch for truncated bar axes, rates without counts, cumulative lines, cherry-picked windows and unannotated changes.",
            "Show counts, definitions and annotations, write cautious titles, and make charts accessible.",
          ],
          resources: [
            { title: "Introduction to Web Accessibility (W3C WAI)", url: "https://www.w3.org/WAI/fundamentals/accessibility-intro/", note: "Why accessibility matters and where to start" },
            { title: "How to Meet WCAG (Quick Reference) (W3C WAI)", url: "https://www.w3.org/WAI/WCAG22/quickref/", note: "Includes guidance on colour, contrast and text alternatives" },
          ],
        },
        {
          id: "uncertainty-small-numbers",
          title: "Uncertainty, small numbers and honest claims",
          objectives: [
            "Explain why small numbers produce large, unreliable swings",
            "Express uncertainty in plain language that members understand",
            "Match the strength of a claim to the strength of the evidence",
          ],
          body: `Most learning communities are small. A study group might have fifteen members, a mentoring scheme thirty pairs, a survey twenty responses. That is enough to learn a great deal, but not enough to treat every percentage as precise. Honest reporting means saying how sure you are, in words people understand, and claiming no more than the evidence supports.

## Why small numbers swing

With twelve respondents, one person changing their answer moves a percentage by more than eight points. With five, it moves by twenty. Month-to-month changes in small groups are often just **noise**: the ordinary variation you get from who happened to attend, respond or have a hard week. A change from 58% to 75% agreement, based on about a dozen responses each time, might reflect a real improvement or simply two or three different people answering.

Formal statistics offers tools such as **confidence intervals**, which give a range of values that are plausible given the data. For example, 9 of 12 is 75%, but a standard 95% interval for that result, the Wilson interval (Wilson, 1927), runs from about 47% to 91%. You don't need the formula for most community decisions. A plainer check is to count **people-to-flip**: if 9 of 12 agree in one group and 7 of 12 in another, two people answering differently would erase the gap. The underlying idea is essential: **if you asked a different but similar group, you could easily get a noticeably different figure**, and the smaller the group, the bigger that difference could be.

## Plain ways to show uncertainty

- **Give counts**: "9 of 12 respondents" says more than "75%".
- **Round sensibly**: "about three-quarters" rather than "75.0%". Decimals in small samples are false precision.
- **Show several periods** so readers can see the normal wobble before judging the latest point.
- **Use careful words**: "about", "most", "a few", "we can't yet tell".
- **Say who answered**, and who didn't, from your representativeness check.
- **Separate what you know from what you think.** Put the figures first, then your interpretation, clearly labelled as interpretation.

## Regression to the mean

One trap deserves special mention. When something is measured after an unusually bad (or good) period, the next measurement is often closer to normal, even if nothing was done. This is **regression to the mean**. It catches communities that act only after a bad month: whatever they try appears to work, because the next month would probably have been better anyway. The defence is to compare with several earlier periods and, where possible, with a group that didn't get the change, which module 9 develops.

## A ladder of claims

Different evidence supports different strengths of claim. A useful discipline is to place every statement on a ladder:

1. **Describe**: "Nine of twelve respondents agreed this term."
2. **Compare**: "That is higher than last term's seven of twelve."
3. **Associate**: "Members with a buddy were more likely to agree than those without."
4. **Plausible contribution**: "Given the timing, members' comments and the earlier pattern, the buddy scheme plausibly contributed."
5. **Cause**: "The buddy scheme raised belonging."

Most community evidence supports steps one to three, and sometimes four. Step five needs much stronger designs and is rarely justified from routine data. Correlation is not causation: members with buddies may differ in other ways, such as having joined at a quieter time.

Writing the claim level beside each finding, even just in your own notes, makes it obvious when a report has quietly climbed from "associated with" to "caused by" somewhere between the analysis and the summary. It also protects readers who skim, because the strongest-sounding sentence is usually the one that gets quoted.

:::example Illustrative scenario: Arjun's careful paragraph
Arjun, a fictional organiser of a peer-learning group for junior doctors preparing for specialty exams, sees belonging agreement rise from 7 of 12 to 9 of 12 after the group introduced small study pods. His first draft says: "Pods increased belonging by 17 percentage points."

He rewrites it: "This term, 9 of the 12 members who responded agreed they could ask a basic question without embarrassment, compared with 7 of 12 last term. With numbers this small, the change could be chance. Several members mentioned the pods positively in comments, so pods may have contributed. We'll keep asking next term before drawing conclusions." The committee keeps the pods and agrees to look again with another term's data.
:::

## Template: honest finding statement

\`\`\`text
Finding: [what was measured], [n of N] [respondents/members], [period].
Compared with: [previous figure, with counts], [period].
Who is missing: [response rate, under-represented groups].
How sure are we: [small numbers / several periods consistent / within normal variation].
Claim level: [describe / compare / associate / plausible contribution / cause] because [evidence].
Alternative explanations: [regression to the mean, seasonal effect, different respondents...].
What we'll do: [act / keep watching / gather more evidence].
\`\`\`

## Common mistakes

- **Precise percentages from tiny groups.** Use counts and rounded words.
- **Reacting to one period.** Look at several, and remember regression to the mean.
- **Climbing the claim ladder too far.** "Associated with" is not "caused".
- **Hiding uncertainty to sound confident.** Members trust a report more when it is honest about what it doesn't know.

:::key Say how sure you are
Small numbers swing. Show counts, look at several periods, watch for regression to the mean, and make claims no stronger than the evidence allows.
:::`,
          keyTerms: [
            { term: "Noise", definition: "Ordinary variation in a measure from chance, such as who happened to respond, rather than a real change." },
            { term: "Regression to the mean", definition: "The tendency for an unusually high or low measurement to be followed by one closer to the average, even without any intervention." },
            { term: "Claim ladder", definition: "A scale of claim strength from describing data, through comparing and associating, to plausible contribution and causation." },
          ],
          exercise: {
            type: "order",
            title: "Climb the claim ladder",
            prompt: "Put these statements about a buddy scheme in order from the most cautious claim to the strongest.",
            items: [
              "Nine of twelve respondents agreed they felt they belonged this term",
              "That is more than last term, when seven of twelve agreed",
              "Members with a buddy were more likely to agree than members without one",
              "Given timing, comments and earlier patterns, the buddy scheme plausibly contributed",
              "The buddy scheme caused the rise in belonging",
            ],
            explain:
              "Each step claims more: describing a figure, comparing it, associating it with something, arguing for a plausible contribution using several kinds of evidence, and finally asserting cause. Routine community data usually supports the first three steps, sometimes the fourth, and rarely the fifth.",
          },
          check: [
            {
              type: "fill",
              prompt: "In a small pilot, 9 of 12 newcomers in study pods and 7 of 12 newcomers without pods say they can ask for help. The smallest number of people who would need to answer differently for the gap to disappear is ____.",
              accept: ["2", "two"],
              explain: "One change leaves a gap (8 against 7, or 9 against 8). Two changes close it, for example one person in each group (8 against 8). A gap that two people's answers can erase is far too small to claim that pods work.",
            },
            {
              type: "scenario",
              scenario:
                "After a particularly bad month for unanswered questions, a community starts a new answer rota. Next month, unanswered questions fall back to roughly their usual level.",
              prompt: "What is the most careful interpretation?",
              options: [
                "The rota clearly worked, and the community should report to members that the rota has solved the problem for good",
                "The rota failed, because unanswered questions only returned to their usual level",
                "The data is too unreliable to say anything at all about unanswered questions",
                "Some of the fall may be regression to the mean; compare with several earlier months before concluding",
              ],
              answer: 3,
              feedback: [
                "An unusually bad month is often followed by a more normal one anyway, so the rota's effect is uncertain.",
                "Returning to normal after a bad month doesn't show failure either.",
                "The data can still say something, as long as the claim is appropriately cautious.",
                "Correct: after an extreme period, some improvement is expected anyway. Look at more history and keep watching.",
              ],
              explain: "Acting after an extreme period invites regression to the mean. Compare with several periods before crediting the change.",
            },
            {
              type: "single",
              prompt: "Which is the most honest way to report a survey result from a small group?",
              options: [
                "\"Belonging rose by 16.67 percentage points this term.\"",
                "\"9 of 12 respondents agreed, up from 7 of 12; with numbers this small, the change could be chance.\"",
                "\"Belonging is now 75%, proving the new format works.\"",
                "\"Most members now feel that they belong, so there is nothing more for us to learn from this survey.\"",
              ],
              answer: 1,
              feedback: [
                "Two decimal places from twelve responses is false precision.",
                "Correct: counts, a comparison and a plain statement of uncertainty.",
                "A single small-sample figure can't prove a cause.",
                "This overstates the evidence and closes off further learning.",
              ],
              explain: "Use counts, avoid false precision and say plainly how uncertain small numbers are.",
            },
          ],
          takeaways: [
            "In small groups, one person can move a percentage by many points; treat month-to-month changes as possible noise.",
            "Show counts, round sensibly, look at several periods and watch for regression to the mean.",
            "Match claims to evidence using the claim ladder; routine data rarely supports causal claims.",
          ],
          resources: [
            { title: "Wilson (1927), Probable inference, the law of succession, and statistical inference", url: "https://doi.org/10.1080/01621459.1927.10502953", note: "Journal of the American Statistical Association 22(158), 209-212. The interval used in this lesson's 9-of-12 example" },
          ],
        },
        {
          id: "sharing-back",
          title: "Sharing findings back with the community",
          objectives: [
            "Explain why findings should be shared back with the people they describe",
            "Write a share-back that is honest about bad news and uncertainty",
            "Invite members to help interpret findings and decide what to do",
          ],
          body: `When a community collects data about its members, the findings are, in a meaningful sense, the members' own. Sharing them back is not a courtesy at the end of the process. It is part of what makes the process ethical and part of what makes it accurate. Members can often explain a pattern in a sentence that an organiser would take weeks to puzzle out.

## Why share back

- **Reciprocity.** Members gave their time and honesty. They deserve to know what came of it.
- **Trust and future response.** People who see their input used are more willing to answer next time, which also improves data quality.
- **Better interpretation.** Members can tell you what a dip meant, what you missed, and which explanations ring true.
- **Accountability.** Publishing what you found and what you will do makes it harder to quietly ignore inconvenient results.

## What a good share-back includes

1. **What you asked and why**, briefly.
2. **Who took part and who didn't**: response numbers and any groups you heard less from.
3. **The main findings**, with counts and honest uncertainty, including the uncomfortable ones.
4. **What you will do**, what you won't do and why, and when you will report back.
5. **How members can respond**: a thread, a short form, an open session.

Keep it short, plain and accessible. Offer it in the formats members use, and in other languages if your community needs them.

Timing matters too. Share findings while they still feel current, ideally within a few weeks of collecting them. A report that arrives a term later tells members their input was not a priority, and many of the people who answered may have moved on.

## Bad news, told well

The temptation is to lead with good news and bury the rest. Resist it. If newcomers in one time zone feel less included, say so, plainly, along with what you'll try. Spin is usually noticed, and it teaches members that reports are public relations rather than honest attempts to learn.

Telling bad news well means avoiding blame. Report patterns in the community's practices ("questions asked outside the main session time often wait days for a reply"), not failures of a group of people ("our evening volunteers aren't pulling their weight"). And keep protecting individuals: apply your threshold, redact quotes and never let a finding point to an identifiable person.

## Interpreting together

A share-back can be a conversation rather than an announcement. One approach, sometimes called **participatory sensemaking**, presents a few findings to members in an open session or thread and asks three questions: *What do you notice? What surprises you? What do you think explains it?* Members' answers often reshape the conclusions and generate better ideas for action than organisers would alone.

Record what members say, then report back which suggestions you adopted and why others were not taken up. Being clear about the reasons, such as limited volunteer time, keeps the conversation honest and avoids the impression that suggestions disappear without trace.

## Different audiences, the same truth

You may report to members, volunteers, a host organisation or a funder. Emphasis and length can differ by audience; the facts must not. A funder report that tells a rosier story than the member share-back is a warning sign for everyone. Write the honest version first and adapt from it.

:::example Illustrative scenario: Nkechi's share-back thread
Nkechi, a fictional coordinator of a global online community of volunteer translators learning localisation skills, finds that agreement with "I feel part of this community" is noticeably lower among members in time zones far from the main live sessions, based on groups that each exceed the community's threshold.

She posts a short share-back: what was asked, how many responded, the main findings with counts, the time-zone gap stated plainly, and two changes the organisers will trial, recorded sessions with an asynchronous discussion thread, and a second live session at a different time. She asks members three questions: what do you notice, what surprises you, what would help most? Several replies suggest rotating session times instead, which the organisers adopt alongside the recordings.
:::

## Template: share-back post

\`\`\`text
What we learned from [survey / review], [period]
Why we asked:   [one sentence]
Who took part:  [n] of [N] members. We heard less from [group], so [caveat].
What we found:
  1. [finding with counts, e.g. "21 of 30 agreed ..."]
  2. [uncomfortable finding, stated plainly, about practices not people]
  3. [what we can't tell yet]
What we'll do:  [change], starting [date]. We'll check by [method] in [period].
What we won't do (and why): [...]
Your turn:      What do you notice? What surprises you? What would help? Reply here or [form].
Privacy:        Groups under [n] aren't reported; quotes are anonymised; raw answers deleted by [date].
\`\`\`

## Common mistakes

- **Not sharing back at all.** Members notice, and future response and trust suffer.
- **Leading with spin.** State uncomfortable findings plainly, about practices rather than people.
- **Treating the share-back as final.** Invite interpretation; members often explain patterns better than organisers.
- **Different stories for different audiences.** Adapt emphasis, never the facts.

:::key The findings belong to the people they describe
Share results back promptly and plainly, including bad news and uncertainty, protect individuals, invite members to interpret them, and tell everyone the same truth.
:::`,
          keyTerms: [
            { term: "Share-back", definition: "Reporting findings to the people who provided the data, including what will change and how they can respond." },
            { term: "Participatory sensemaking", definition: "Inviting members to look at findings together and suggest what they mean and what to do." },
            { term: "Closing the loop", definition: "Telling participants what happened as a result of their input, so they can see it was used." },
          ],
          exercise: {
            type: "reflect",
            title: "Draft a share-back",
            prompt: `Use findings from a real community you know, or invent a clearly fictional set of three findings for a small study group, including at least one uncomfortable one.

1. Draft a share-back post using the template from this lesson.
2. Write the uncomfortable finding twice: once in a blaming way and once in a way that focuses on practices, not people. Keep only the second.
3. Add a short note on how you protected individuals.
4. Describe how you would run a short participatory sensemaking conversation about the findings, and how you would decide which member suggestions to act on.`,
            guidance: `A strong answer:

- **Includes every part of the template**: why you asked, who took part and who didn't, findings with counts, actions, what you won't do, and how members can respond.
- **States the uncomfortable finding plainly**, near the top rather than buried, and frames it in terms of practices or conditions rather than blaming a group.
- **Shows uncertainty honestly**, with counts and plain words such as "about" or "we can't tell yet" where numbers are small.
- **Protects individuals** by applying a threshold, anonymising quotes and avoiding any finding that points to one person.
- **Plans a genuine conversation**, with open questions such as "what do you notice?" and a clear, fair way to choose which suggestions to act on, such as checking them against the evidence and the community's capacity.
- **Commits to a date** for reporting back on what changed.`,
          },
          check: [
            {
              type: "single",
              prompt: "Which phrasing of an uncomfortable finding best fits this lesson?",
              options: [
                "\"Our evening volunteers aren't pulling their weight with newcomers.\"",
                "\"Questions posted outside the main session time often wait several days for a reply.\"",
                "\"Some members in other time zones seem less committed than everyone else.\"",
                "\"There were a few minor issues this term, but overall everything is going really well.\"",
              ],
              answer: 1,
              feedback: [
                "This blames a group of people rather than describing a pattern in practice.",
                "Correct: it states the problem plainly and points to a practice that can be changed.",
                "This blames members for a gap that may come from session timing.",
                "This buries the finding in spin.",
              ],
              explain: "Describe uncomfortable findings plainly and in terms of practices or conditions, not people's failings.",
            },
            {
              type: "scenario",
              scenario:
                "An organiser prepares two reports: a member share-back that mentions a drop in volunteer wellbeing, and a funder report that leaves it out \"to keep the funding safe\".",
              prompt: "What is the main problem?",
              options: [
                "Nothing is wrong; funders need to hear about the positive outcomes they are paying for, not problems",
                "The member share-back should also leave out the wellbeing drop for consistency",
                "Both reports should be cancelled until wellbeing has fully recovered",
                "The two audiences are getting different truths; emphasis can differ, but the facts should not",
              ],
              answer: 3,
              feedback: [
                "Leaving out a significant finding misleads the funder and undermines trust.",
                "Removing the finding from both makes the problem worse, not better.",
                "Delaying reporting until the news is good is another form of spin.",
                "Correct: tailor length and emphasis, but every audience should get the same facts.",
              ],
              explain: "Adapt reports to audiences in emphasis only. Different facts for different audiences erode trust.",
            },
          ],
          takeaways: [
            "Share findings back because of reciprocity, trust, better interpretation and accountability.",
            "Include who took part, findings with honest uncertainty, uncomfortable news stated about practices not people, and planned actions.",
            "Invite members to interpret findings, protect individuals, and give every audience the same facts.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A bar chart in a committee pack shows this term's belonging bar at less than half the height of last term's. The vertical axis starts at 65%. The underlying figures are 74% and 68%, from about twenty responses each.",
            prompt: "What should the committee be told?",
            options: [
              "Belonging has more than halved since last term, so urgent action is needed",
              "The axis exaggerates a small change that may be within normal variation, so redraw from zero with counts",
              "Redraw from zero, and report the six-point fall in belonging as a clear decline",
              "Keep the axis but add the counts, so members can judge the size of the drop",
            ],
            answer: 1,
            feedback: [
              "The real change is six points from about twenty responses, not a halving.",
              "Correct: the truncated axis distorts the picture; zero-based bars with counts show it honestly.",
              "Redrawing helps, but with about twenty responses each, a six-point gap may be chance.",
              "Counts help, but the bar heights would still exaggerate the change.",
            ],
            explain: "Truncated axes on bar charts exaggerate differences. Start at zero, show counts, and consider normal variation.",
          },
          {
            type: "multi",
            prompt: "Which practices make a community report more honest? Select all that apply.",
            options: [
              "Showing counts beside every percentage",
              "Reporting \"75.00%\" to show that the analysis was precise",
              "Annotating charts where definitions or methods changed",
              "Saying which groups responded less",
              "Leaving the method notes out so the report stays short",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes: counts reveal when percentages rest on very few people.",
              "No: extra decimals from small samples are false precision.",
              "Yes: annotations stop method changes being read as real change.",
              "Yes: readers need to know who the findings may not represent.",
              "No: short reports are good, but method notes tell readers how far to trust the figures.",
            ],
            explain: "Counts, annotations and honesty about who responded make reports more trustworthy; false precision and hidden methods do the opposite.",
          },
          {
            type: "single",
            prompt: "Members with a mentor report higher confidence than members without one. Which claim is best supported by this alone?",
            options: [
              "Having a mentor is linked with higher confidence in this group",
              "Mentoring causes higher confidence, so every member should be given one",
              "Confidence causes people to seek mentors, so mentoring itself has no effect",
              "The groups may differ in other ways, so the result should not be reported",
            ],
            answer: 0,
            feedback: [
              "Correct: an association is what the data shows; other explanations remain possible.",
              "Causation needs stronger evidence; mentored members may differ in other ways.",
              "This is one possible explanation, but the data can't establish it either.",
              "Possible differences are a reason to report the association with caution, not to withhold it.",
            ],
            explain: "Routine comparisons support association, not causation. Climb the claim ladder only as far as the evidence allows.",
          },
          {
            type: "fill",
            prompt: "When an unusually bad month is followed by a more normal one even without any intervention, this is called regression to the ____.",
            accept: ["mean", "average", "the mean", "the average"],
            explain: "Regression to the mean makes changes introduced after extreme periods look more effective than they are.",
          },
          {
            type: "order",
            prompt: "Put these parts of a share-back post in a sensible order.",
            items: [
              "Why we asked",
              "Who took part, and who we heard less from",
              "What we found, with counts and uncertainty",
              "What we'll do, and what we won't",
              "How members can respond and help interpret",
            ],
            explain: "Context first, then who the findings represent, then the findings, then actions, and finally an invitation to respond.",
          },
          {
            type: "short",
            prompt: "A committee member argues that sharing an uncomfortable finding with members will \"damage morale\". Explain why you would share it, and how you would do so responsibly.",
            modelAnswer:
              "Members provided the data, so they deserve to know what it showed, and hiding bad news teaches them that reports are spin, which damages trust and future response more than the finding would. Members can also help explain the problem and suggest fixes. I would share it plainly and early in the post, with counts and honest uncertainty, framed as a pattern in our practices rather than blaming any group, and protect individuals by applying our threshold and anonymising quotes. I would pair it with what we plan to try and when we will report back, and invite members to say what they notice and what would help.",
            keyPoints: [
              "Reciprocity and trust: members deserve the findings, and spin erodes trust",
              "Members can help interpret and suggest fixes",
              "State it plainly, with counts and uncertainty, about practices not people",
              "Protect individuals and pair the finding with planned action and an invitation to respond",
            ],
          },
        ],
      },
    },
    {
      id: "acting-on-evidence",
      title: "Acting on evidence and review",
      summary: "Run small, ethical pilots with fair comparisons, turn findings into decisions, retire measures that no longer help, and bring the whole course together.",
      lessons: [
        {
          id: "pilots-and-experiments",
          title: "Pilots and small experiments",
          objectives: [
            "Plan a pilot with a clear question, success criteria and stopping rules set in advance",
            "Choose a fair comparison rather than relying on before-and-after alone",
            "Run experiments on community practices ethically",
          ],
          body: `Evidence becomes useful when it changes what you do, and the safest way to change what you do is to try it small first. A **pilot** is a small, time-limited trial of a change, run to learn whether it works, what it costs and what goes wrong, before committing to it everywhere.

## Start with a question and decide in advance

A pilot needs a clear question: "Do small study pods help newcomers feel able to ask for help in their first month?" Then, **before** the pilot starts, write down:

- **What you will measure**: one or two indicators from your set, with their definitions.
- **What would count as success**, as a modest, realistic change, and what would count as a reason to stop.
- **What else you will watch**: volunteer workload, wellbeing and any unintended effects.
- **How long it runs**, and when you will decide.

Deciding in advance protects you from a very human habit: looking at whatever happened and finding a reason to call it success. If the criteria are written down first, the pilot can genuinely surprise you.

## Why before-and-after is weak

The simplest design is to measure, make the change, and measure again. It is better than nothing, but many things change at once in a community: the season, the people who joined, exams, holidays. And as module 8 showed, a change introduced after a bad period will often look effective simply because of regression to the mean.

Fairer comparisons include:

- **A comparison group**: some groups or cohorts get the change, and similar ones don't yet. Compare them over the same period.
- **Staggered roll-out**: introduce the change to different groups at different times. If each group improves when *it* gets the change, rather than all at once, the change is more plausibly the cause.
- **Alternation**: for low-risk choices, such as two versions of a welcome message, alternate them by week or assign them at random.

**Random assignment** is the strongest way to make two groups comparable, because chance rather than anyone's choice decides who gets what. In small communities, though, groups will be small and results noisy, so treat pilots mainly as learning about feasibility and direction, not as proof.

Whatever design you use, pilot the data collection too. A new survey item, a sign-in sheet or an exit question can fail in small, practical ways, such as a broken link or a confusing option, and a pilot is the cheapest place to find out.

## Experimenting ethically

Experiments on people's experience of a community carry responsibilities.

1. **Only test low-risk variations.** Two welcome messages, two session formats or two reminder wordings are fine. Anything that could harm wellbeing or exclude people is not.
2. **Never withhold something known to help** from people who need it in order to have a comparison group. Staggered roll-out often solves this: everyone gets the change, just not all at once.
3. **Be transparent.** Tell members you are trying something and how you will judge it. Where an experiment involves collecting new data about people, apply module 4.
4. **Never experiment with manipulation.** Testing which guilt message drives more logins is a dark pattern, however it is framed.
5. **Stop if harm appears**, whatever the plan said.

:::example Illustrative scenario: Yusuf's staggered pods
Yusuf, a fictional coordinator of six evening study groups for adult learners preparing for a university entrance course, wants to try small study pods of three or four learners within each group. Rather than starting all six at once, he introduces pods in two groups this month, two next month and two the month after, with the groups' agreement.

His plan, written first, measures one survey item, "I know who to ask when I'm stuck", and asks facilitators about workload. The two groups with pods show higher agreement than the four without, and the next two groups rise after their pods start. Numbers are small, so Yusuf reports this as encouraging rather than proven, keeps pods, and asks the groups whether pods should become optional for people who prefer to work alone.
:::

## Template: pilot plan

\`\`\`text
Pilot: [change]                         Owner: [name]    Dates: [start - decision date]
Question: Does [change] help [who] with [outcome]?
Indicators (with definitions): [1-2 from the indicator set]
Comparison: [comparison group / staggered roll-out / alternation / before-after only (weak)]
Success looks like (decided now): [...]
Stop if: [harm signals, workload limits, member concerns]
Also watching: [wellbeing, volunteer workload, unintended effects]
Ethics: low-risk? [y]  nothing helpful withheld? [y]  members told? [y]  new data? -> data plan
Decision options at the end: keep / adapt / drop / test further
\`\`\`

## Worked misconception

*The wrong analysis:* study pods are tried with eight newcomers in March. Six of the eight say they can ask for help, against five of eight in February without pods. The team announces that pods work and rolls them out everywhere.

*The corrected analysis:* the difference is one person out of eight, well within normal month-to-month variation, and no success criteria were written in advance. The pilot shows that pods are feasible and welcome, not that they work. Set criteria now and compare with a group that starts pods later.

:::key Try it small, compare fairly, decide in advance
Pilots let you learn safely. Set the question, measures, success criteria and stopping rules first, use a fair comparison, keep experiments low-risk and transparent, and read the results modestly.
:::`,
          keyTerms: [
            { term: "Pilot", definition: "A small, time-limited trial of a change, run to learn before committing to it at full scale." },
            { term: "Staggered roll-out", definition: "Introducing a change to different groups at different times, so each group's change can be compared with groups that haven't started yet." },
            { term: "Stopping rule", definition: "A condition, decided in advance, under which a pilot will be stopped, such as signs of harm or excessive workload." },
          ],
          exercise: {
            type: "order",
            title: "Plan and run a pilot",
            prompt: "Put these steps for running Yusuf's study-pod pilot in a sensible order.",
            items: [
              "Write the question the pilot should answer",
              "Choose one or two indicators and write their definitions",
              "Decide success criteria and stopping rules before starting",
              "Agree a staggered roll-out with the groups and tell members what is being tried",
              "Run the pilot, watching workload and any unintended effects",
              "Compare groups with and without pods over the same periods",
              "Decide to keep, adapt, drop or test further, and share the result",
            ],
            explain:
              "The question and measures come first, then criteria and stopping rules are fixed before anything happens. Roll-out is agreed transparently, the pilot is run with attention to harm and workload, results are compared fairly, and a decision is made and shared.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A community introduces a new welcome call for every newcomer in January and finds that newcomer return rates are higher in January than in December.",
              prompt: "What is the main weakness of this evidence?",
              options: [
                "Welcome calls are too expensive in volunteer time to be worth evaluating carefully, whatever they achieve",
                "It compares one month with another, so the season or different newcomers could explain the difference",
                "Return rates measure activity, so they cannot show whether a pilot worked",
                "January is too early in the year for any pilot results to be considered reliable",
              ],
              answer: 1,
              feedback: [
                "Cost matters for the decision, but the question here is about the strength of the evidence.",
                "Correct: before-and-after comparisons can't separate the change from seasonal or other differences.",
                "Returning is a reasonable indicator when it is defined carefully; the weakness is the comparison, not the measure.",
                "The month itself isn't the issue; the lack of a fair comparison is.",
              ],
              explain: "Before-and-after comparisons are weak because many things change at once. Use a comparison group or staggered roll-out.",
            },
            {
              type: "single",
              prompt: "Which experiment would this lesson consider unethical to run?",
              options: [
                "Alternating two versions of a friendly welcome message by week",
                "Introducing study pods to different groups at different times, with their agreement",
                "Trying two session lengths and asking members which suits them better",
                "Testing which guilt-inducing reminder gets lapsed members to log in most often",
              ],
              answer: 3,
              feedback: [
                "Low-risk and transparent variations like this are fine.",
                "Staggered roll-out with agreement is a fair and ethical design.",
                "This is low-risk and involves members in the decision.",
                "Correct: testing manipulative messages is a dark pattern, whatever the results.",
              ],
              explain: "Only test low-risk, transparent variations. Experiments that rely on manipulation shouldn't be run.",
            },
          ],
          takeaways: [
            "Decide the question, indicators, success criteria and stopping rules before a pilot starts.",
            "Before-and-after comparisons are weak; use comparison groups, staggered roll-out or alternation.",
            "Keep experiments low-risk and transparent, never withhold known help, and read small pilots modestly.",
          ],
          resources: [
            { title: "Pilot experiment (Wikipedia)", url: "https://en.wikipedia.org/wiki/Pilot_experiment", note: "What pilot studies are for and what they can and cannot show" },
          ],
        },
        {
          id: "deciding-what-to-change",
          title: "Deciding what to change, and what to stop measuring",
          objectives: [
            "Turn findings into decisions that weigh evidence, values, capacity and member voice",
            "Prioritise changes by impact, effort and who benefits",
            "Review and retire measures that no longer help",
          ],
          body: `Analysis that never changes anything is a waste of members' time and trust. But evidence rarely tells you exactly what to do. Deciding well means combining what the data shows with your community's values, the capacity of its volunteers and what members themselves want. It also means looking critically at the measurement system itself.

## From findings to decisions

A simple structure for a decision meeting keeps evidence in its proper place:

1. **What did we learn?** The main findings, with their uncertainty, in a few sentences.
2. **What are our options?** Include "do nothing yet" and "stop doing something".
3. **What does each option cost?** Especially volunteer time, which is the scarcest resource in most learning communities.
4. **What does the evidence say about each?** Often only a little; be honest.
5. **What do members say?** From the share-back conversation and comments.
6. **Decide, name an owner and set a review date.**

Write the decision down. A short **decision record** helps future organisers understand not only what was decided but why, which prevents the same debate recurring every year.

## Prioritising

You will usually find more problems than you can fix. Weigh each possible change on three questions:

- **Impact on outcomes**: how much might it help learning, belonging, progression or wellbeing?
- **Effort**: how much time, money and energy will it take, and from whom?
- **Who benefits**: does it help the people the community currently serves least well?

That last question matters. A change that helps already-thriving members a lot may matter less than one that helps people who are struggling to stay. Small, cheap changes that address a clear problem for under-served members are often the best place to start.

## The stop list

Communities accumulate activities that nobody quite decided to keep. Each one costs volunteer time. A useful habit is a **stop list**: every review, ask "what could we stop doing?" The answer might be a newsletter few read, a weekly report nobody uses, or a session format that has drifted from its purpose. Stopping things is often the fastest way to protect volunteer wellbeing.

Stopping is easier when it is framed as a trial too: pause the newsletter for a term and see whether anyone misses it. Tell members what you stopped and why. People are usually relieved, and it shows that organisers protect volunteers' time as well as asking for it.

## Reviewing the measurement itself

Your indicators deserve the same scrutiny as your activities. At least once a year:

- **Did each indicator inform a decision?** If not, consider retiring it.
- **Has any indicator started to distort behaviour?** Goodhart effects creep in over time.
- **Are definitions still right?** If you change one, record it and recalculate earlier figures if you can.
- **Is the burden reasonable?** Count the hours spent collecting and the number of surveys members receive.
- **Are we still respecting the data ethics plan?** Check deletion dates, access tiers and thresholds.

Many improvement approaches describe this as a repeating cycle. One well-known version, **Plan-Do-Study-Act**, comes from the quality-improvement tradition associated with Walter Shewhart and W. Edwards Deming: plan a change, try it, study the results, and act on what you learned, then begin again. The labels matter less than the habit of returning to the question regularly.

:::example Illustrative scenario: the committee's stop list
The fictional committee of a regional network of maker clubs for adults holds its annual review. Findings show belonging is strong overall but weaker among members who joined via the online sign-up rather than through a friend. Volunteer workload items show two organisers near their limit.

The committee decides on three things. It will pilot a buddy for every online sign-up, owned by one volunteer, reviewed in three months. It will stop producing the monthly "activity stats" newsletter, which takes a volunteer half a day and informs no decision. And it retires the "posts per member" indicator, which a review showed had started to encourage token posts, replacing it with nothing. Each decision goes into a one-page record with reasons.
:::

## Template: decision record

\`\`\`text
Decision record #[n]                    Date: [...]   Review by: [...]
Finding(s) that prompted this: [with counts and uncertainty]
Options considered: [including do nothing / stop something]
Cost of each (especially volunteer time): [...]
Evidence for each: [strong / some / little]
Member input: [...]
Who benefits most: [...]
Decision: [...]          Owner: [...]
What we will stop doing: [...]
Measures retired or changed (and why): [...]
\`\`\`

## Common mistakes

- **Expecting data to decide for you.** Evidence informs; people decide, weighing values, capacity and member voice.
- **Only ever adding.** Every new activity or measure costs time. Keep a stop list.
- **Never reviewing indicators.** Measures drift, distort and accumulate. Retire the ones that no longer help.
- **Forgetting to record why.** Without a decision record, future organisers repeat old debates.

:::key Decide, record, stop and review
Turn findings into recorded decisions that weigh evidence, values, capacity and members' views, prioritise those least well served, stop what no longer helps, and review your measures as carefully as your activities.
:::`,
          keyTerms: [
            { term: "Decision record", definition: "A short written note of a decision, the evidence and options considered, the owner and the review date." },
            { term: "Stop list", definition: "A deliberate list of activities or measures the community decides to stop, to free capacity." },
            { term: "Plan-Do-Study-Act", definition: "A repeating improvement cycle of planning a change, trying it, studying the results and acting on what was learned." },
          ],
          exercise: {
            type: "reflect",
            title: "Make one decision and one stop",
            prompt: `Use findings from a community you know, or a clearly fictional set of findings.

1. Choose one finding and list at least three options, including "do nothing yet" and one that involves stopping something.
2. For each option, estimate the cost in volunteer time, the strength of evidence and who would benefit most.
3. Choose one option and write a decision record using the template.
4. Review your community's current measures, real or planned, and name one you would retire or change, with your reasons.`,
            guidance: `A strong answer:

- **Starts from a specific finding**, stated with counts and uncertainty rather than as a general impression.
- **Considers genuinely different options**, including doing nothing yet and stopping something, rather than only adding work.
- **Weighs volunteer time explicitly**, alongside likely impact and the strength of evidence.
- **Considers who benefits**, and gives weight to members the community currently serves least well.
- **Produces a complete decision record**, with an owner, a review date and reasons that a future organiser would understand.
- **Retires or changes a measure for a clear reason**, such as informing no decision, causing distortion or creating too much burden, and notes how any definition change will be recorded.`,
          },
          check: [
            {
              type: "single",
              prompt: "Which factor does this lesson suggest giving particular weight to when prioritising changes?",
              options: [
                "Whether the change will produce the biggest rise in total activity numbers",
                "Whether the change helps the members currently served least well",
                "Whether the change can be announced as a major new initiative to the community",
                "Whether the change needs a new dashboard tile to track it",
              ],
              answer: 1,
              feedback: [
                "Activity numbers aren't the goal, and chasing them invites Goodhart effects.",
                "Correct: alongside impact and effort, ask who benefits, and give weight to under-served members.",
                "Announcements don't make a change more valuable.",
                "Not every change needs a new measure; adding measures has its own costs.",
              ],
              explain: "Weigh impact, effort and who benefits, with particular attention to members who are currently least well served.",
            },
            {
              type: "scenario",
              scenario:
                "A community's annual measurement review finds that the \"posts per member\" indicator hasn't informed any decision in a year and seems to encourage token posts.",
              prompt: "What is the most sensible action?",
              options: [
                "Keep it, because removing an indicator might look to members as if the community has something it wants to hide",
                "Keep it, but set a higher target so that it becomes more motivating for members",
                "Replace it with \"minutes per member\" instead",
                "Retire it, and record in the decision record why it was retired",
              ],
              answer: 3,
              feedback: [
                "Explaining why a measure was retired is more transparent than keeping a harmful one.",
                "A higher target would increase the distortion.",
                "Time on platform is an attention metric with its own problems, not a fix.",
                "Correct: retire measures that inform nothing and distort behaviour, and record the reason.",
              ],
              explain: "Review indicators like activities: retire those that inform no decision or have started to distort behaviour, and record why.",
            },
          ],
          takeaways: [
            "Evidence informs decisions; people decide, weighing values, volunteer capacity and member voice.",
            "Prioritise by impact, effort and who benefits, keep a stop list, and record decisions with reasons.",
            "Review indicators at least yearly and retire those that inform nothing or distort behaviour.",
          ],
          resources: [
            { title: "Retrospective (Wikipedia)", url: "https://en.wikipedia.org/wiki/Retrospective", note: "Structured looking back to decide what to keep, change or stop" },
          ],
        },
        {
          id: "review-and-next-steps",
          title: "Review: measuring what matters, responsibly",
          objectives: [
            "Summarise how the nine modules fit into one responsible measurement cycle",
            "Use a self-check list to assess a community's measurement practice",
            "Choose next steps and courses to continue developing as a community leader",
          ],
          body: `This course has followed one idea from beginning to end: a learning community should be judged by the learning and wellbeing it supports, and the way you measure it should itself be humane. This review brings the parts together, helps you check your understanding and points you to what to learn next.

## The cycle in one view

| Stage | Key question | What you put in place |
|---|---|---|
| Purpose | What does success mean? | Outcome statements, a logic model and a theory of change with its assumptions |
| Caution | How can measures mislead? | Metric pre-mortems, paired measures, no leaderboards or guilt nudges |
| Indicators | What evidence do we need? | A small balanced set with precise definitions, leading, lagging and qualitative |
| Ethics | Is it fair to the people described? | Consent, minimisation, thresholds, access tiers, a data notice |
| Collection | Can people answer honestly? | Short pre-tested surveys, representativeness checks, interviews |
| Analysis | What does the data really show? | Cohort tables, rates not counts, distributions, like-with-like comparisons |
| Care | Who is struggling or carrying too much? | Workload check-ins, concentration measures, humane follow-up |
| Reporting | Are we honest and clear? | Counts with rates, annotated charts, a claim ladder, share-backs |
| Action | What will we change? | Pilots with fair comparisons, decision records, a stop list, measure reviews |

Three threads run through every stage. **Outcomes over activity**: screen time, streaks and engagement counts are context at most. **People before data**: consent, privacy and wellbeing come first, and measurement never becomes surveillance. **Honesty**: about definitions, uncertainty, who is missing and what you don't know.

## Self-check list

Use this to assess a community you know. Most communities have several gaps.

- Is success defined as outcomes in people, with a logic model whose assumptions are written down?
- Is every indicator precisely defined, linked to an outcome, owned, and used diagnostically rather than as a target?
- Does the indicator set include belonging and wellbeing, so that pressure on activity would show?
- Are members told plainly what is collected and why, and is declining genuinely free?
- Is a minimum group size set in advance, with subtraction leaks checked?
- Are surveys short, pre-tested and analysed with attention to who didn't respond, including leavers?
- Are retention and drop-off read with cohort tables rather than overall totals?
- Are rates combined correctly and comparisons made like with like?
- Do you know how concentrated the work is, and do volunteers have limits, backups and an easy way to step back?
- Do reports show counts, annotations and honest uncertainty, and are findings shared back with members?
- Are changes piloted with fair comparisons, recorded, and are unused measures retired?

## Revision prompts

Try answering these from memory before checking. Retrieval practice like this is an effective way to revise.

1. What is the difference between an output and an outcome?
2. State Goodhart's law and two defences against it.
3. What six families should a balanced indicator set consider?
4. What makes consent meaningful, and how does power affect it?
5. Why can hiding one small group still leak information?
6. Name three response biases and one mitigation for each.
7. How do you read a cohort table, and why leave future cells blank?
8. Explain Simpson's paradox with an example.
9. Why report the median for skewed participation data?
10. What are the five steps of the claim ladder?

:::example Illustrative scenario: Sana runs the self-check
Sana, a fictional co-organiser of a community of practice for early-career data journalists, works through the self-check with a colleague. They find strengths: a clear logic model and a good share-back habit. They also find two gaps. Their only retention figure is a cumulative member count, and their annual survey goes only to people still on the mailing list. They plan a cohort table by quarter of joining and a two-question optional exit message, and they note these as the first parts of their measurement framework for the capstone.
:::

## Template: measurement framework outline

\`\`\`text
Measurement framework: [community]            Version: [date]
1. Logic model and riskiest assumptions         (Module 1)
2. Metric pre-mortem for any existing targets   (Module 2)
3. Indicator set with definition cards          (Module 3)
4. Data ethics plan and data notice             (Module 4)
5. Survey instrument and interview guide        (Module 5)
6. Analysis plan: cohorts, rates, distributions (Module 6)
7. Healthy-participation signals and responses  (Module 7)
8. Report and share-back plan                   (Module 8)
9. Pilot plan, decision records, review date    (Module 9)
\`\`\`

## Where next

- [Launch a Supportive Learning Club](#/course/launch-supportive-learning-club): bring measurement, wellbeing and sustainable community management together in a full launch plan.
- [Scaling a Mentor Community](#/course/scaling-mentor-communities): apply these measures, and volunteer sustainability, as a mentoring programme grows.
- [Community Challenge Design](#/course/community-challenge-design): revisit healthy challenge mechanics with your new evaluation skills.
- [Community Knowledge Sharing](#/course/community-knowledge-sharing): keep your measurement framework, definitions and decision records alive as shared knowledge.
- [Technical Documentation](#/course/technical-documentation): sharpen the writing behind clear reports, data notices and definitions.`,
          keyTerms: [
            { term: "Measurement framework", definition: "The connected set of logic model, indicators, ethics plan, instruments, analysis, reporting and review practices a community uses to learn about itself." },
            { term: "Retrieval practice", definition: "Revising by recalling information from memory before checking it, which strengthens learning." },
          ],
          exercise: {
            type: "reflect",
            title: "Run the self-check and plan your framework",
            prompt: `Choose the learning community you will use for the capstone. If you don't have one, use a clearly labelled fictional community.

1. Work through the self-check list. For each item, answer yes, partly or no, with one sentence of evidence.
2. Identify the two gaps that most affect your community's ability to judge outcomes responsibly, and explain why.
3. For each gap, describe the first concrete step you will take, which part of the measurement framework it belongs to, and who could own it.
4. Note one risk to members' privacy or wellbeing that your framework must guard against, and how.`,
            guidance: `A strong answer:

- **Gives evidence for each self-check answer**, such as "our only retention figure is total members since launch", rather than impressions.
- **Is honest about gaps**; most communities have several, and naming them is the point.
- **Prioritises by consequence**, explaining how each chosen gap could lead to wrong conclusions or harm, rather than picking the easiest fixes.
- **Proposes concrete, owned first steps**, such as "draft the indicator definition card for first-month return by the end of the month; owned by Priya".
- **Links each step to a part of the framework outline**, which prepares directly for the capstone.
- **Names a specific privacy or wellbeing risk**, such as small groups being identifiable or measurement adding pressure, with a concrete safeguard such as a threshold or group-level reporting.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A community has a polished dashboard of activity metrics, sends its annual survey only to current members and has never shared results back.",
              prompt: "Which set of changes would most improve its measurement practice?",
              options: [
                "Add several more activity charts to the dashboard, and survey current members twice a year instead of only once",
                "Add outcome tiles beside the activity ones, and keep surveying only current members",
                "Replace activity tiles with a few outcome-linked indicators, and hear from leavers and share findings back",
                "Send the survey to leavers too, and keep the activity dashboard as the headline",
              ],
              answer: 2,
              feedback: [
                "More activity data and more surveys of the same people repeat the existing problems.",
                "Outcome tiles help, but you would still not hear from leavers or share results back.",
                "Correct: outcome-linked indicators fix what is measured, and hearing from leavers and sharing back fix who is heard and trust.",
                "Hearing from leavers helps, but activity still leads and nothing is shared back.",
              ],
              explain: "Focus on outcomes rather than activity, include the people who left, and close the loop with members.",
            },
            {
              type: "single",
              prompt: "Which thread runs through every stage of this course?",
              options: [
                "Judge by outcomes, put people before data, and be honest about uncertainty",
                "Collect as much data as possible from members so that no important pattern is missed",
                "Use the most advanced statistical methods available, so that each analysis is rigorous",
                "Maximise engagement first, then look for learning outcomes afterwards",
              ],
              answer: 0,
              feedback: [
                "Correct: outcomes over activity, people before data, and honesty connect every module.",
                "Data minimisation is a core principle; collecting everything contradicts it.",
                "Simple, transparent methods usually serve communities better than complex ones.",
                "Maximising engagement is the trap this course warns against.",
              ],
              explain: "Outcomes over activity, people before data, and honesty run through every stage.",
            },
          ],
          takeaways: [
            "Responsible measurement is a cycle: purpose, caution, indicators, ethics, collection, analysis, care, reporting and action.",
            "Outcomes over activity, people before data, and honesty run through every stage.",
            "Use the self-check regularly, fix the most consequential gaps first, and keep the framework under review.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A community wants to know whether a new peer-review circle helps members finish projects. It has eight study groups and enough volunteers to start circles in all of them over three months.",
            prompt: "Which design gives the fairest evidence?",
            options: [
              "Start circles in all eight groups at once and compare this term with last term",
              "Start circles only in the groups whose organisers are most enthusiastic about them",
              "Ask members at the end whether they think the circles helped them finish",
              "Stagger the start across groups, with success criteria set first",
            ],
            answer: 3,
            feedback: [
              "Before-and-after across terms can't separate the change from other differences.",
              "Enthusiastic organisers may run better groups anyway, which biases the comparison.",
              "Members' views are useful context but can't show on their own whether circles changed completion.",
              "Correct: a staggered roll-out gives a comparison at each stage while everyone eventually gets circles.",
            ],
            explain: "Staggered roll-out with criteria set in advance gives a fairer comparison without withholding the change from anyone for long.",
          },
          {
            type: "multi",
            prompt: "Which of these are features of an ethical community pilot? Select all that apply.",
            options: [
              "Extending the pilot until the results meet the success criteria",
              "Testing only low-risk variations",
              "Telling members what is being tried and how it will be judged",
              "Stopping if signs of harm appear, whatever the plan said",
              "Writing down what would count as success before it starts",
              "Rolling the change out to the whole community at once so nobody misses out",
            ],
            answers: [1, 2, 3, 4],
            feedback: [
              "No: moving the finish line undermines the evaluation and prolongs any harm.",
              "Yes: experiments should not risk members' wellbeing.",
              "Yes: transparency is part of ethical experimentation.",
              "Yes: stopping rules protect members.",
              "Yes: criteria set in advance keep the evaluation honest and let the pilot genuinely surprise you.",
              "No: a pilot is small and time-limited on purpose, so that anything that goes wrong affects few people and you learn before committing.",
            ],
            explain: "Ethical pilots are small, low-risk, transparent, judged against criteria set in advance, never manipulative and stopped if harm appears.",
          },
          {
            type: "single",
            prompt: "Why should a pilot's success criteria be written down before it starts?",
            options: [
              "So that the pilot cannot be changed once it has started",
              "So that organisers can't reinterpret whatever happens as success afterwards",
              "Because funders require community pilots to have a fixed numerical target agreed in advance",
              "So that members know what results they are expected to produce",
            ],
            answer: 1,
            feedback: [
              "Pilots can still be adapted or stopped, especially if harm appears.",
              "Correct: advance criteria protect against finding reasons to call any result a success.",
              "Some funders may ask for this, but the reason is to keep the evaluation honest.",
              "Criteria guide the organisers' judgement; they are not targets for members.",
            ],
            explain: "Setting criteria in advance lets the pilot genuinely surprise you and keeps the evaluation honest.",
          },
          {
            type: "fill",
            prompt: "A small, time-limited trial of a change, run to learn before committing to it everywhere, is called a ____.",
            accept: ["pilot", "pilot study", "pilot test", "pilot experiment", "trial"],
            explain: "Pilots let a community learn about feasibility, cost and direction before scaling a change.",
          },
          {
            type: "order",
            prompt: "Put these steps of a decision meeting in a sensible order.",
            items: [
              "Summarise what we learned, with its uncertainty",
              "List the options, including doing nothing and stopping something",
              "Compare the options on cost (especially volunteer time), evidence and what members said",
              "Decide, name an owner and set a review date, then record it",
            ],
            explain: "Findings first, then the options, then a comparison of cost, evidence and member voice, and finally a recorded decision with an owner and review date.",
          },
          {
            type: "short",
            prompt: "Describe what an annual review of your community's measurement should check, and why retiring indicators is as important as adding them.",
            modelAnswer:
              "An annual review should check whether each indicator actually informed a decision, whether any has started to distort behaviour through Goodhart effects, whether definitions are still right and changes are recorded, whether the burden on members and volunteers is reasonable, and whether the data ethics plan is being followed, including deletion dates, access tiers and thresholds. Retiring indicators matters because each one costs time to collect and discuss, adds survey burden, and can drive unwanted behaviour if it becomes a target. Keeping only measures that inform decisions keeps the system useful, light and humane.",
            keyPoints: [
              "Check whether each indicator informed decisions",
              "Check for distortion and Goodhart effects",
              "Check definitions, burden and adherence to the data ethics plan",
              "Retire unused or distorting measures because each has real costs",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "A community measurement framework and pilot analysis",
    brief: `Build a measurement framework for a real learning community, try it out in a small pilot, analyse what you find and share an honest report with the people it describes. This is a multi-session project: plan for several sittings spread over three to five weeks, because the pilot collection needs time to run.

**Choose your community.** Ideally, use a learning community you belong to or help run, with the agreement of its organisers: a study group, club, cohort, mentoring scheme, open-source project, meetup or workplace learning circle. Collect real data only with the consent and transparency practices from module 4, and follow your organisation's policies, including its safeguarding policy if any members are children or young people.

**If you can't collect real data**, use the synthetic route. Describe a fictional community, such as the one below, and build a synthetic dataset by hand or with a short script. Label every document, chart and table **"Synthetic data: fictional community"**. You must still pre-test your survey with two or three real people and run your share-back as a clearly labelled role-play.

> **Harbourside Learning Collective** (fictional) is a free, volunteer-run community of about sixty adults learning data skills. It runs weekly online sessions and a help forum. New members join every month. Four volunteers do most of the organising, and organisers suspect, without evidence, that newcomers drift away in their first month and that two volunteers answer most forum questions.

A synthetic dataset should be small and plainly invented: for example, four monthly cohorts of members with the weeks since joining in which each was active, a forum log of pseudonymous helper codes, and twenty to thirty invented survey responses. For instance:

\`\`\`javascript
// Synthetic data: fictional community
const members = [
  { cohort: "2026-09", activeWeeks: [0, 1, 2, 4] },
  { cohort: "2026-09", activeWeeks: [0] },
  // ...
];
const helperLog = ["h01", "h02", "h01", "h03" /* ... */];
\`\`\`

**Your framework has seven parts**, matching the course:

1. A **logic model** with its riskiest assumptions
2. An **indicator set** of five to eight indicators, each with a definition card
3. A **data ethics plan**, including a plain-language data notice
4. A **survey instrument** and a short **interview guide**, pre-tested
5. A **pilot data collection**, real or clearly labelled synthetic
6. An **analysis** using the techniques from module 6 and module 7, by spreadsheet, by hand or with your JavaScript functions from the optional coding extensions
7. An **honest report** shared back with the community, with a decision record

Keep everything in a format your community could actually use, such as a shared document, and write it so a new volunteer could pick it up.`,
    requirements: [
      "A one-page logic model, built backwards from long-term outcomes, lists inputs, activities, outputs and short-, medium- and long-term outcomes, with at least three written assumptions and an assumption log that identifies the most important and uncertain one",
      "An indicator set of five to eight indicators covers at least four of the six families (learning outcomes, belonging, progression, newcomer retention, contribution diversity, wellbeing), includes at least one wellbeing or belonging indicator, and shows which indicator would reveal another being gamed",
      "Every indicator has a definition card with a plain-words numerator and denominator, inclusion rules, time window, data source, threshold for breakdowns, limitations, a gaming risk and an owner",
      "A data ethics plan covers purpose, consent or transparency basis, power relationships, a data inventory showing minimisation, a minimum group size set in advance, access tiers, a deletion date, how disclosures of harm will be handled under the relevant safeguarding policy, and a plain-language data notice",
      "A survey of no more than about ten items maps every item to an indicator, avoids double-barrelled, leading and absolute wording, labels every scale point, makes sensitive items optional, and has been pre-tested by two or three people thinking aloud, with changes recorded",
      "A pilot collection of real data with consent over at least two weeks, or a clearly labelled synthetic dataset, includes a response-rate and representativeness log and at least one way of hearing from people who left or did not respond",
      "The analysis includes a cohort retention table with sizes and blank future cells, at least one comparison using rates with a like-with-like check, a distribution summary reporting median and mean, a contribution concentration measure, and small-group suppression applied to every published breakdown",
      "The report shows counts beside every rate, states who is missing, places each claim on the claim ladder, includes at least one uncomfortable or uncertain finding stated plainly, and contains no leaderboard or individual-level detail",
      "The findings are shared back with the community (or a clearly labelled role-play), member responses are recorded, and a decision record names at least one change or pilot, one thing to stop, an owner and a review date for the framework",
    ],
    milestones: [
      {
        id: "logic-model",
        title: "Map purpose: logic model and assumptions",
        description: "Agree the community's long-term outcomes with at least one organiser or member, build the logic model backwards, and write an assumption log. Allow about an hour and a half.",
        checks: [
          "Every item in the outcome columns describes a change in people, not an activity or output",
          "At least three assumptions are written as statements that could turn out to be false",
          "One assumption is marked as the most important and uncertain, with a note on how the pilot will test it",
        ],
      },
      {
        id: "indicator-set",
        title: "Choose and define the indicator set",
        description: "Select five to eight indicators linked to the logic model, write a definition card for each, and run a metric pre-mortem on any existing targets. Allow about two hours.",
        checks: [
          "Each indicator links to an outcome or assumption in the logic model",
          "Each definition card has a numerator and denominator that a second person can restate in their own words",
          "For every indicator, the set names another indicator that would reveal it being gamed",
        ],
      },
      {
        id: "data-ethics-plan",
        title: "Write the data ethics plan and data notice",
        description: "Complete the data inventory, set the minimum group size and access tiers, plan for disclosures under the relevant safeguarding policy, and write the plain-language notice. Allow about two hours.",
        checks: [
          "Every field in the inventory has a named purpose, or has been removed",
          "The threshold, access tiers and deletion date are written down before any new data is collected or any existing records are analysed",
          "Someone outside the planning team has read the notice and says nothing in it would surprise them",
        ],
      },
      {
        id: "survey-instrument",
        title: "Design and pre-test the instruments",
        description: "Draft the survey and a short interview guide, then run think-aloud pre-tests with two or three people and revise. Allow about two and a half hours, including the pre-tests.",
        checks: [
          "Every survey item is mapped to an indicator in the item bank",
          "Notes from at least two think-aloud pre-tests are recorded, with the changes they led to",
          "The interview guide uses open questions and neutral probes and includes people who left in its sample plan",
        ],
      },
      {
        id: "pilot-collection",
        title: "Run the pilot collection",
        description: "Collect data over at least two weeks with the notice and consent practices in place, send no more than one reminder, and keep the response and representativeness log. For cohort and concentration analysis you may use existing attendance or forum records, if your data notice covers that use and you pseudonymise them first. On the synthetic route, build and label the dataset and document how it was generated. Allow about two and a half hours of active work spread across the collection period.",
        checks: [
          "The response rate and a comparison of respondents with everyone invited are recorded",
          "At least one route for hearing from leavers or non-respondents was used",
          "Raw data is stored according to the access tiers, or every synthetic file is labelled as synthetic",
        ],
      },
      {
        id: "analysis",
        title: "Analyse the data",
        description: "Produce the cohort table, rate comparisons, distribution summary and concentration measures, by spreadsheet, by hand or with your JavaScript functions from the optional extensions, and apply suppression to every breakdown. Allow about two and a half hours.",
        checks: [
          "The cohort table shows sizes and leaves cells for periods not yet reached blank",
          "Every combined rate was computed by adding numerators and denominators, and at least one comparison was checked within comparable groups",
          "No published table, chart or quote is based on fewer people than the threshold",
        ],
      },
      {
        id: "report-and-share-back",
        title: "Report honestly and share back",
        description: "Write the report and share-back post, run a short sensemaking conversation with members (or a labelled role-play), record responses, and complete a decision record. Allow about two hours.",
        checks: [
          "Every claim in the report is labelled with its level on the claim ladder",
          "The share-back states at least one uncomfortable or uncertain finding plainly, framed around practices rather than people",
          "The decision record names a change or pilot, something to stop, an owner and a review date",
        ],
      },
    ],
    testCases: [
      {
        name: "Reproduce an indicator",
        steps: "Give one definition card and the relevant (de-identified or synthetic) data to someone who hasn't seen your analysis. Ask them to calculate the indicator by hand or with your JavaScript function.",
        expected: "They get the same numerator, denominator and rate as you. Any difference reveals an ambiguity in the definition, which you fix and record in the card's change log.",
      },
      {
        name: "Re-identification attempt",
        steps: "Ask a colleague who knows the community to read your published report and try to work out how any individual answered, including by subtracting groups from totals or reading quotes.",
        expected: "They cannot narrow any finding to fewer people than your threshold. If they can, you combine or suppress groups, redact the quote, and re-test.",
      },
      {
        name: "Goodhart pre-mortem challenge",
        steps: "Show a member or organiser your indicator set and ask them to suggest how each indicator could be raised without improving the outcome it reflects.",
        expected: "For every gaming route they suggest, your framework already names a paired indicator that would reveal it, or you add a safeguard such as keeping the indicator diagnostic rather than a target.",
      },
      {
        name: "Notice comprehension",
        steps: "Give the data notice to someone similar to your members and ask: what will be collected, who will see your answers, what happens if you say no, and when is the raw data deleted?",
        expected: "They answer all four questions correctly from the notice alone, and say nothing in it surprises or worries them.",
      },
      {
        name: "Claim ladder audit",
        steps: "Ask a reviewer to underline every sentence in your report that claims a change caused something, and check each one against the evidence you present.",
        expected: "No sentence claims causation unless the evidence supports it; associations are described as associations, and uncertain findings use counts and plain words.",
      },
    ],
    rubric: [
      {
        criterion: "Outcome focus and logic",
        levels: {
          excellent: "Success is defined entirely as outcomes in people; the logic model is built backwards, its assumptions are testable, and the pilot targets the most important and uncertain one.",
          proficient: "Outcomes are mostly about people and the logic model is sound, but assumptions are vague or the pilot doesn't clearly test the riskiest one.",
          developing: "Success is defined mainly by activity or outputs, or the logic model has no written assumptions.",
        },
      },
      {
        criterion: "Indicator quality",
        levels: {
          excellent: "A small, balanced set covers several families including wellbeing or belonging; every card is precise enough for someone else to reproduce the figure; gaming risks have paired indicators.",
          proficient: "The set is reasonable and mostly well defined, with one or two ambiguous definitions or missing pairings.",
          developing: "Indicators are mostly activity counts, are vaguely defined, or are used as targets.",
        },
      },
      {
        criterion: "Ethics and privacy",
        levels: {
          excellent: "Consent and transparency fit the power relationships involved; data is minimised; the threshold, access tiers and deletion date were set in advance and followed; the notice passes the comprehension test.",
          proficient: "Ethics are addressed, but one element, such as complementary suppression, power relationships or deletion, is unclear or inconsistently applied.",
          developing: "Data is collected without a clear notice or real choice, unnecessary data is gathered, or small groups are identifiable.",
        },
      },
      {
        criterion: "Data collection quality",
        levels: {
          excellent: "Instruments are short, pre-tested and mapped to indicators; non-response is analysed; leavers or non-respondents are deliberately heard from; interviews are planned for range.",
          proficient: "Instruments are sound and pre-tested, but representativeness or missing voices are only lightly addressed.",
          developing: "The survey has wording flaws, wasn't pre-tested, or only current, active members were heard.",
        },
      },
      {
        criterion: "Analytical soundness",
        levels: {
          excellent: "Cohort tables, rates, distributions and concentration are computed correctly, comparisons are like with like, medians are used for skewed data, and suppression is applied throughout.",
          proficient: "Analyses are mostly correct, with minor issues such as a missing within-group check or a mean reported alone for skewed data.",
          developing: "The analysis relies on totals, raw counts or averaged percentages, or ignores small-group suppression.",
        },
      },
      {
        criterion: "Honest reporting and sharing back",
        levels: {
          excellent: "The report shows counts and uncertainty, labels claim levels, states uncomfortable findings plainly about practices not people, has been shared back with members, and ends in a recorded decision with an owner and review date.",
          proficient: "The report is honest and shared, but uncertainty, claim levels or the decision record are incomplete.",
          developing: "The report overclaims, hides uncomfortable findings, uses leaderboards or individual detail, or was not shared with the community.",
        },
      },
    ],
    estimatedMinutes: 900,
    stretch: [
      "Run a staggered pilot of one change suggested by members, with success criteria and stopping rules written in advance, and report the result using the claim ladder",
      "Repeat the survey with a second cohort or term and compare the two using a cohort table and a within-group check, noting any definition changes",
      "Turn your analysis into one small, documented spreadsheet or script (from the optional JavaScript extensions) that another volunteer could run on next term's data",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario:
          "A coding community's annual report leads with \"over 40,000 messages posted, a new record\" and \"average session length up 20%\". It says nothing else about members.",
        prompt: "What is the most important improvement?",
        options: [
          "Add the number of reactions and emoji, so that the activity picture is more complete",
          "Report member outcomes, such as skills and belonging, with activity as context",
          "Convert the totals into daily averages so that the figures look more consistent over time",
          "Compare the message count with other coding communities so that readers have a benchmark",
        ],
        answer: 1,
        feedback: [
          "More activity data repeats the problem: none of it shows what changed for members.",
          "Correct: success means outcomes in people. Activity belongs in a context section, not as the headline.",
          "Daily averages are still activity and still say nothing about outcomes.",
          "Benchmarks of activity don't fill the gap; the report needs evidence about outcomes.",
        ],
        explain: "Activity and attention measures are context. Report learning, belonging, progression and wellbeing outcomes.",
      },
      {
        type: "single",
        prompt: "Your theory of change assumes that newcomers who get a reply within two days are more likely to stay. What is the best use of this assumption?",
        options: [
          "Set a target for newcomers to post within two days of joining",
          "Treat it as settled, since it seems obviously true to the organisers",
          "Use reply time as a leading indicator, and later check whether quick replies are linked to staying",
          "Ignore reply times, because only lagging outcomes matter in evaluation",
        ],
        answer: 2,
        feedback: [
          "This turns newcomers' behaviour into a target and misreads the assumption, which is about replies, not posting.",
          "Plausible assumptions still need checking; they can be wrong.",
          "Correct: a leading indicator lets you act early, and checking it against later retention tests the assumption.",
          "Lagging outcomes arrive too late to act on; leading indicators have a role if they are checked.",
        ],
        explain: "Assumptions become leading indicators you can act on, provided you check them against lagging outcomes later.",
      },
      {
        type: "scenario",
        scenario:
          "A study network ranks groups by the share of listed members who check in each week. One group reaches 95% after removing quiet members from its list, while its newcomers report feeling less welcome.",
        prompt: "Which reading is most accurate?",
        options: [
          "The target was gamed by shrinking the denominator, so belonging should be watched too",
          "The group's rate rose because it improved, and the welcome problem is a separate matter",
          "This is Simpson's paradox, so pooling all the groups would give the fair figure",
          "This is regression to the mean, so both figures should settle within a few weeks",
        ],
        answer: 0,
        feedback: [
          "Correct: the rate rose by changing who is counted, and a paired belonging measure shows the harm.",
          "The list was changed, so the rise says nothing about improvement, and the two may be connected.",
          "Pooling does not undo members being removed from the lists.",
          "The change followed a deliberate edit to the list, not chance variation.",
        ],
        explain: "A ranked rate can be met by changing its denominator. Keep the definition fixed and pair it with a measure that would reveal harm.",
      },
      {
        type: "multi",
        prompt: "Which of these are examples of measurement turning into pressure or a dark pattern? Select all that apply.",
        options: [
          "A termly, anonymous survey item asking whether workload is manageable",
          "A streak counter that resets to zero after one missed day and is visible to the whole group",
          "A monthly report that shows group-level retention by cohort, with counts",
          "An email telling members \"You've fallen behind your group\" when they miss a week",
        ],
        answers: [1, 3],
        feedback: [
          "No: an anonymous, occasional wellbeing question informs care without pressuring anyone.",
          "Yes: public, resetting streaks turn rest into failure and can drive people away.",
          "No: group-level reporting with counts informs decisions without singling anyone out.",
          "Yes: guilt-based nudges push activity against members' interests.",
        ],
        explain: "Pressure arises when individual activity is fed back publicly or with guilt. Group-level, anonymous measurement avoids it.",
      },
      {
        type: "fill",
        prompt: "In a rate such as \"newcomers who returned within four weeks, out of all newcomers who joined in the period\", the part after \"out of\" is the ____.",
        accept: ["denominator", "the denominator", "denominators"],
        explain: "The denominator defines who the rate is about. Write it in plain words before calculating anything.",
      },
      {
        type: "single",
        prompt: "For four-week return, 10 of 40 March newcomers returned. So did 9 of the 12 April newcomers who have had four weeks; 8 more April newcomers joined last week. What is the combined rate?",
        options: [
          "19 of 60, about 32%",
          "50%, the average of the two months",
          "19 of 52, about 37%",
          "27 of 60, which is 45%",
        ],
        answer: 2,
        feedback: [
          "This counts the 8 recent joiners as not returned, although their outcome is unknown.",
          "Averaging the rates ignores that March had many more newcomers than April.",
          "Correct: leave out the 8 censored joiners, then add the counts and divide once.",
          "This counts the 8 recent joiners as returned, although their outcome is unknown.",
        ],
        explain: "Exclude people who have not had the full window, then add numerators and denominators and divide once.",
      },
      {
        type: "scenario",
        scenario:
          "A draft says 18 of 30 respondents agreed. It shows evening members (11 of 17 agreed) and weekend members (5 of 10), and hides the third group as \"fewer than 5\". The threshold is 5.",
        prompt: "What should be done before publishing?",
        options: [
          "Publish it, because the third group's figures do not appear anywhere",
          "Show the two visible groups as percentages, and keep both totals",
          "Remove the overall number agreeing, and keep the three rows and total of 30",
          "Merge the third group with another, because its size and answers can be worked out",
        ],
        answer: 3,
        feedback: [
          "Subtraction shows the hidden group has 3 members, of whom 2 agreed.",
          "Percentages beside the totals and group sizes still let readers recover the counts.",
          "The group's size of 3 can still be worked out from the total and the other rows.",
          "Correct: 30 minus 27 and 18 minus 16 reveal the hidden group, so combine it first.",
        ],
        explain: "Check every published total for subtraction leaks, for group sizes and for answers. Combine groups until none below the threshold can be recovered.",
      },
      {
        type: "single",
        prompt: "A mentor collects feedback about their own mentoring from their mentees using a named form, just before writing their references. What is the main ethical problem?",
        options: [
          "The mentor has not said how long the named responses will be kept",
          "The mentor's power over references makes it hard to answer freely",
          "Named forms make the data personal, so it has to be stored under stricter rules",
          "Mentees should be interviewed one to one instead, so they can explain their feedback fully",
        ],
        answer: 1,
        feedback: [
          "A retention notice matters, but it doesn't remove the pressure created by the references.",
          "Correct: when the asker holds power over the respondent, consent and honesty are compromised.",
          "Named data does need care, but the main ethical problem is the power the mentor holds and the timing.",
          "Face-to-face questioning by the same mentor makes candour even harder; the problem is who asks and when.",
        ],
        explain: "Power relationships change the meaning of consent. Separate collection from the person with power, and make it anonymous.",
      },
      {
        type: "scenario",
        scenario:
          "A community's annual survey gets responses from about half its members. Respondents are mostly people who have been members for over a year and attend weekly.",
        prompt: "How should the results be reported?",
        options: [
          "As representing all members, because half is a good response rate",
          "Not at all, because a response rate of about half makes any results meaningless",
          "With a clear note that they mainly reflect long-standing, regular members, plus a plan to hear from others",
          "Only after removing the long-standing members' responses, so that the remaining sample is better balanced overall",
        ],
        answer: 2,
        feedback: [
          "The rate is reasonable, but respondents differ from the whole membership in ways that matter.",
          "The results are still useful when you are honest about whom they represent.",
          "Correct: report who the findings represent and plan to hear from newer and less active members.",
          "Removing valid responses throws away information without fixing who is missing.",
        ],
        explain: "Check who responded, report the limits honestly and seek out the missing voices.",
      },
      {
        type: "code",
        language: "javascript",
        prompt: "This function combines completion rates across groups. Fill the blank so that it adds up the parts and divides once, rather than averaging percentages.",
        code: "let totalCompleted = 0;\nlet totalEnrolled = 0;\nfor (const g of groups) {\n  totalCompleted += g.completed;\n  totalEnrolled += g.enrolled;\n}\nconst rate = Math.round((100 * totalCompleted) / ____);",
        accept: ["totalEnrolled", "(totalEnrolled)"],
        explain: "Add numerators and denominators across groups, then divide once. Averaging group percentages ignores group sizes.",
      },
      {
        type: "scenario",
        scenario:
          "A forum reports that \"members average 6 answers a month\", counting only people who answered. Of 50 members, 10 answered: nine gave 1 to 3 answers (median 2) and one gave 42.",
        prompt: "Which summary is most honest?",
        options: [
          "10 of 50 answered; most of them gave 1 to 3, and one gave 42 of the 60 answers",
          "50 members gave 60 answers, so a typical member answered 1.2 times",
          "The median answerer gave 2, so answering is healthy and evenly spread",
          "Answerers averaged 2 each, once the one unusual member is left out",
        ],
        answer: 0,
        feedback: [
          "Correct: it shows who is missing, what is typical and how concentrated the answers are.",
          "Forty of the 50 members answered nothing, so 1.2 describes no typical member.",
          "A median of answerers hides the 40 who did not answer and the one who gave most answers.",
          "Dropping the heaviest contributor hides the main risk to the forum.",
        ],
        explain: "Say who is included, describe the typical value and show the concentration. An average over contributors alone hides everyone else.",
      },
      {
        type: "scenario",
        scenario:
          "A forum's replies are slowing. Two people give most answers, and a cohort table shows that recent newcomers answer once and then stop.",
        prompt: "What is the best next step?",
        options: [
          "Set a two-hour reply target for the two main helpers until speed recovers",
          "Reward newcomers for each answer, so that the top two's share falls",
          "Ask recent newcomers what stopped them, and support more people to answer",
          "Thank the two helpers and wait for newcomers to answer as they settle in",
        ],
        answer: 2,
        feedback: [
          "This adds load to the two people the forum already depends on.",
          "Paying per answer invites quick, poor replies and does not explain why people stopped.",
          "Correct: find the cause of the drop-off, which also reduces reliance on two people.",
          "The cohort table shows newcomers stopping, so waiting leaves the dependence in place.",
        ],
        explain: "Concentration and drop-off can feed each other. Find out why people stop before setting targets or rewards.",
      },
      {
        type: "scenario",
        scenario:
          "Volunteers at a repair workshop chose whether to take a mentor. Afterwards 13 of 20 with a mentor, and 10 of 20 without, say they plan to stay next term.",
        prompt: "Which claim does this support?",
        options: [
          "Mentoring raised plans to stay by 15 points, so every volunteer should have a mentor",
          "More mentored volunteers plan to stay, but they chose mentoring and the gap is three people",
          "Mentoring had no effect, since a gap of only three people is always down to chance",
          "Mentoring plausibly caused the gap, since it was the mentored volunteers who plan to stay more",
        ],
        answer: 1,
        feedback: [
          "This treats a small, self-selected comparison as proof of cause.",
          "Correct: report the association with counts, and name self-selection and small numbers.",
          "A small gap may be chance, but that does not show there is no effect.",
          "An association alone is not enough; volunteers who already meant to stay may be the ones who took a mentor.",
        ],
        explain: "With small, self-selected groups, describe the difference with counts and say what else could explain it.",
      },
      {
        type: "scenario",
        scenario:
          "A welcome-call pilot set success as more newcomers returning within four weeks, and a stopping rule for volunteer overload. After three weeks early return looks higher, but the callers say they are exhausted.",
        prompt: "What should the organiser do?",
        options: [
          "Declare success now, because the early return figure is already higher",
          "Change the success measure to calls made, which can be judged straight away",
          "Pause or lighten the calls now, and judge return only after four full weeks",
          "Carry on unchanged to the end, because a pilot plan should not be altered",
        ],
        answer: 2,
        feedback: [
          "The window is not complete, and the success figure does not cancel the stopping rule.",
          "Calls made is activity, and changing the criterion midway lets any result count as success.",
          "Correct: the stopping rule applies at once, while the outcome still needs its full window.",
          "Stopping rules exist so that the plan changes when harm appears.",
        ],
        explain: "Act on stopping rules as soon as they are met, and do not judge an outcome before its window has passed.",
      },
      {
        type: "short",
        prompt: "A new organiser asks you, \"How should we judge whether our learning community is healthy?\" Write a short answer that draws on the whole course.",
        modelAnswer:
          "Judge it by outcomes in people, not activity: whether members learn, feel they belong, progress and can take part sustainably. Start with a logic model and theory of change so you know which outcomes and assumptions matter, then choose a small, balanced set of precisely defined indicators, including belonging and wellbeing, and use them as diagnostics rather than targets so Goodhart effects don't creep in. Collect data with consent, minimisation, a small-group threshold and short, pre-tested surveys, and make sure you hear from people who left. Analyse with cohorts, rates and medians, watching for Simpson's paradox and survivorship bias, and look out for overload and silent drop-off without surveilling anyone. Report honestly with counts and uncertainty, share findings back with members, and use small pilots and recorded decisions to improve.",
        keyPoints: [
          "Success means learning, belonging, progression and wellbeing outcomes, not activity or screen time",
          "A logic model and a small balanced set of defined indicators, used diagnostically to avoid Goodhart effects",
          "Ethical, minimised data collection with thresholds, and hearing from people who left",
          "Sound analysis (cohorts, rates, medians) aware of Simpson's paradox and survivorship bias",
          "Humane attention to overload and drop-off, honest reporting with uncertainty, sharing back and acting through pilots",
        ],
      },
    ],
  },
};
