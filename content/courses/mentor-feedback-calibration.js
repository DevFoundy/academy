export default {
  id: "mentor-feedback-calibration",
  version: 1,
  status: "published",
  code: "DFA-0778",
  track: "Teaching & Facilitation",
  school: "education",
  title: "Mentor Feedback Calibration",
  subtitle: "Give feedback that helps, and score work the way your team does",
  summary: "Learn to write constructive, criteria-referenced feedback, build rubrics with anchor samples, recognise why mentors score the same work differently, and run calibration sessions that measure and improve agreement.",
  description: `When several mentors review learners' work, two problems appear together. The first is the feedback itself: comments that are vague, that judge the person rather than the work, or that point backwards at a finished task instead of forward to the next one. The second is consistency: one mentor's "meets the standard" is another mentor's "not yet", so a learner's result depends on who happened to mark it. This course treats both problems as one craft, because feedback is only trustworthy when the judgement behind it is shared.

This is an **Advanced** course for experienced mentors, assessors, teaching assistants, code reviewers and programme leads who already support learners and now need to lead or join a team of feedback-givers. It assumes you can already diagnose and support a struggling learner. It goes deeper into theory than the Foundation and Builder courses: you will work with Hattie and Timperley's model of feedback levels, the design of level descriptors and anchor samples, the rater effects that pull judgements apart, and the simple statistics (exact agreement, adjacent agreement and Cohen's kappa) used to check whether calibration worked. It also covers the boundaries and ethics of mentoring: power, confidentiality, dual relationships and safeguarding concerns.

You will practise through fictional case studies drawn from a coding bootcamp's mentor team, a university writing centre, an open-source project's code reviewers and an apprenticeship programme. Every lesson has a worked example, a common-mistakes section, scenario-based knowledge checks in which you judge the consequences of different responses, and an exercise. For the capstone, you will **run a real calibration exercise** with at least three mentors and six anonymised work samples: you will build a rubric with anchors, measure agreement before and after a calibration session, and produce a feedback guide, a calibration log and a reflective report.`,
  level: "advanced",
  audience: "Experienced mentors, assessors, teaching assistants, code reviewers and programme leads who give feedback on learners' work as part of a team.",
  updated: "2026-12",
  tags: [
    "feedback",
    "mentoring",
    "calibration",
    "rubrics",
    "inter-rater reliability",
    "assessment",
    "feedback literacy",
    "professional boundaries",
    "quality assurance",
  ],
  skills: [
    "Write specific, criteria-referenced and forward-looking feedback",
    "Design analytic and holistic rubrics with quality-based level descriptors",
    "Select and annotate anchor samples for each level of a rubric",
    "Recognise and reduce common rater effects in your own and others' judgements",
    "Facilitate a calibration session and keep a calibration log",
    "Calculate exact agreement, adjacent agreement and Cohen's kappa",
    "Hold feedback conversations that build learners' feedback literacy",
    "Maintain professional boundaries and respond appropriately to safeguarding concerns in mentoring",
  ],
  objectives: [
    "Distinguish feedback from grading and praise, and classify comments by Hattie and Timperley's four levels",
    "Rewrite vague or person-focused comments into specific, criteria-referenced, actionable feedforward",
    "Design a rubric with quality-based level descriptors and an annotated anchor sample for each level",
    "Diagnose rater effects such as severity, leniency, halo, central tendency and drift from scoring patterns",
    "Facilitate a calibration session that moves from independent scoring to agreed anchors and a recorded log",
    "Calculate and interpret exact agreement, adjacent agreement and Cohen's kappa for a set of scores",
    "Plan a feedback conversation that handles pushback and ends with learner-owned next steps",
    "Set out the boundaries, confidentiality limits and escalation routes that govern a mentoring relationship",
  ],
  prerequisites: {
    courses: ["supporting-struggling-learners"],
    knowledge: [
      "Experience giving feedback on learners' work as a mentor, teacher, assessor or reviewer",
      "Comfort with simple percentages and fractions",
      "Familiarity with your organisation's safeguarding or welfare policy, if it has one",
    ],
  },
  resources: [
    {
      title: "Creating and Using Rubrics (Eberly Center, Carnegie Mellon University)",
      url: "https://www.cmu.edu/teaching/assessment/assesslearning/rubrics.html",
      note: "A university teaching centre's guide to rubric types, design steps and examples",
    },
    {
      title: "Rubrics (Eberly Center, Carnegie Mellon University)",
      url: "https://www.cmu.edu/teaching/designteach/teach/rubrics.html",
      note: "Why rubrics help both graders and learners, with practical design advice",
    },
    {
      title: "Building Skill With Feedback (Carpentries Instructor Training)",
      url: "https://carpentries.github.io/instructor-training/06-feedback.html",
      note: "Openly licensed material on giving and receiving useful feedback on teaching",
    },
    {
      title: "Suggested Rubric for Teaching Demonstrations (Carpentries Instructor Training)",
      url: "https://carpentries.github.io/instructor-training/demos_rubric.html",
      note: "A real rubric used by a volunteer instructor community, useful as a model to critique",
    },
    {
      title: "Inter-rater reliability (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Inter-rater_reliability",
      note: "Overview of agreement statistics, including percentage agreement and kappa",
    },
    {
      title: "Cohen's kappa (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Cohen%27s_kappa",
      note: "Definition, worked calculation and known limitations of Cohen's kappa",
    },
    {
      title: "Fleiss's kappa (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Fleiss%27_kappa",
      note: "A chance-corrected statistic for more than two raters, related to but different from Cohen's kappa",
    },
    {
      title: "Rubric (academic) (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Rubric_(academic)",
      note: "General background on rubric components and types",
    },
    {
      title: "Halo effect (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Halo_effect",
      note: "Background on one of the rater effects covered in Module 4",
    },
    {
      title: "Formative assessment (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Formative_assessment",
      note: "Background on assessment used to guide learning, the setting for most mentor feedback",
    },
    {
      title: "Dual relationship (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Dual_relationship",
      note: "General background on holding more than one role with the same person",
    },
  ],
  glossary: [
    {
      term: "Feedback",
      definition: "Information about a learner's performance relative to a goal, given so that the learner can close the gap between where they are and where they are going.",
    },
    {
      term: "Grading",
      definition: "A summary judgement that places a piece of work on a scale, such as a mark, level or pass/not yet decision.",
    },
    {
      term: "Praise",
      definition: "A positive evaluation, usually of the person rather than the work, that carries little information about how to improve.",
    },
    {
      term: "Feedforward",
      definition: "Feedback framed as specific actions for the next piece of work rather than corrections to the finished one.",
    },
    {
      term: "Task-level feedback",
      definition: "Feedback about how well the task was done, such as whether an answer is correct or a requirement is met.",
    },
    {
      term: "Process-level feedback",
      definition: "Feedback about the strategies and processes used to do the task, which tends to transfer to new tasks.",
    },
    {
      term: "Self-regulation-level feedback",
      definition: "Feedback that helps learners monitor, direct and evaluate their own work.",
    },
    {
      term: "Self-level feedback",
      definition: "Feedback about the learner as a person, such as \"You're a natural\", which usually says little about the work.",
    },
    {
      term: "Analytic rubric",
      definition: "A rubric that scores each criterion separately, with its own level descriptors.",
    },
    {
      term: "Holistic rubric",
      definition: "A rubric that gives one overall judgement, using descriptors that describe the work as a whole at each level.",
    },
    {
      term: "Level descriptor",
      definition: "The text in a rubric that describes what work looks like at one level of one criterion.",
    },
    {
      term: "Anchor sample",
      definition: "A real, anonymised piece of work agreed by a team to represent a particular rubric level, used as a reference when scoring.",
    },
    {
      term: "Rater effect",
      definition: "A systematic pattern in how a person scores work that is not explained by the quality of the work, such as severity or halo.",
    },
    {
      term: "Severity and leniency",
      definition: "A rater's tendency to score consistently lower (severity) or higher (leniency) than other raters for the same work.",
    },
    {
      term: "Halo effect",
      definition: "Letting one strong impression of a piece of work or a learner raise or lower the scores on unrelated criteria.",
    },
    {
      term: "Central tendency",
      definition: "A rater's habit of avoiding the top and bottom of a scale and scoring most work in the middle.",
    },
    {
      term: "Rater drift",
      definition: "A gradual change over time in how a rater, or a whole team, applies the same criteria.",
    },
    {
      term: "Calibration",
      definition: "A structured process in which raters score the same work independently, compare and discuss their judgements against the criteria, and agree a shared standard.",
    },
    {
      term: "Calibration log",
      definition: "A written record of the decisions, interpretations and anchors a team agrees during calibration.",
    },
    {
      term: "Exact agreement",
      definition: "The percentage of samples that two raters placed at exactly the same level.",
    },
    {
      term: "Adjacent agreement",
      definition: "In this course, the percentage of samples that two raters placed within one level of each other, including exact matches.",
    },
    {
      term: "Cohen's kappa",
      definition: "A statistic for two raters that compares their observed agreement with the agreement expected by chance: kappa = (po - pe) / (1 - pe).",
    },
    {
      term: "Feedback literacy",
      definition: "A learner's capacity to understand, judge and act on feedback, including managing the feelings it brings.",
    },
    {
      term: "Dual relationship",
      definition: "A situation in which a mentor holds a second role with the same learner, such as manager, friend or family member.",
    },
    {
      term: "Quality-assurance sampling",
      definition: "Checking a planned selection of already-marked work, through second marking or review, to confirm that standards are being applied consistently.",
    },
  ],
  modules: [
    {
      id: "what-feedback-is-for",
      title: "What feedback is for",
      summary: "Separate feedback from grading and praise, use Hattie and Timperley's three questions and four levels, and design feedback that learners actually use.",
      lessons: [
        {
          id: "feedback-grading-praise",
          title: "Feedback, grading and praise",
          objectives: [
            "Distinguish feedback, grading and praise by their purpose and the information they carry",
            "Explain why a grade placed next to formative comments can reduce the use learners make of the comments",
            "Rewrite a praise-only or grade-only response as feedback that names the goal and the gap",
          ],
          body: `Mentors use the word "feedback" for almost any response to a learner's work: a mark, a smiley face, "nice job", a page of track changes. These responses do different jobs. If you mix them up, you can spend an hour writing comments that the learner never uses.

## Three different responses

**Feedback** is information about a performance, relative to a goal, that the learner can use to close the gap between where they are and where they are trying to get to. It has three parts: a goal, evidence about the current work, and a gap the learner can do something about.

**Grading** is a summary judgement that places the work on a scale: a mark, a level, "pass" or "not yet". Grades serve records, progression decisions and certification. A grade tells the learner *where* they are, but not *why* or *what next*.

**Praise** is a positive evaluation, usually of the person ("You're brilliant at this") or the work as a whole ("Lovely!"). It can build warmth, but it carries almost no information about how to improve.

| Response | Main question it answers | Who mainly uses it | Information for improvement |
|---|---|---|---|
| Feedback | What is the gap, and how do I close it? | The learner | High, if specific |
| Grading | Where does this work sit on the scale? | The programme, the record, the learner | Low on its own |
| Praise | Does my mentor approve of me? | The learner's motivation | Very low |

None of these is wrong. Problems arise when you use one while believing you are doing another.

## When grades crowd out comments

Many mentors notice a pattern: when a draft comes back with both a mark and comments, learners look at the mark first, and often look no further. A high mark suggests there is nothing to fix. A low mark can trigger disappointment that makes the comments hard to read. Either way, the comments do less work than you intended.

Research gives this some support, with limits. A [meta-analysis by Koenka and colleagues](https://scholars.duke.edu/publication/1427115) (2021) found that learners who received grades had poorer achievement and less optimal motivation than learners who received comments. Compared with no feedback at all, grades helped achievement but harmed motivation. That is evidence about grades *compared with* comments. It does not prove that a grade beside a comment stops it being read, so check what happens with your own learners.

A practical response is to **separate them in time**. Return comments on drafts without a mark, and ask the learner to act on them before any grade is given. Where your programme requires a grade at the same time, put the comments first and ask for a written response to them before the learner sees the grade.

## Worked example: a writing centre tutorial

*The case studies in this course are fictional.* Halden University's Writing Centre employs postgraduate tutors to give feedback on undergraduate essays before submission. Amira, a second-year history student, brings a draft arguing that railway expansion changed rural labour.

**First response.** Her tutor, Daniel, writes at the end: "Great effort! This is roughly a 2:1. Some paragraphs are a bit weak." (A 2:1, or upper second, is the second-highest UK degree class.) Amira feels encouraged, changes a few words, and submits. Her final mark is lower than "roughly a 2:1", and she cannot tell which paragraphs were weak or why.

Daniel's response contained praise ("Great effort"), a grade ("roughly a 2:1") and a vague judgement ("a bit weak"). It contained no goal, no evidence and no next step.

**Second response, after training.** The centre asks tutors not to predict marks. Daniel rewrites his comment:

1. **Goal.** "The marking criteria ask that each paragraph's claim is supported by evidence and linked back to your thesis."
2. **Evidence.** "Paragraphs 1, 2 and 5 do this well. In paragraph 3, you claim wages rose near new stations, but there is no source for it. In paragraph 4, the evidence about migration is strong, but the paragraph never says how it supports your thesis."
3. **Next step.** "For paragraph 3, find one source that shows wage change, or soften the claim. For paragraph 4, add a final sentence beginning 'This shows that…' which links back to the thesis."

Amira revises those two paragraphs, and at her next visit she checks a new essay's paragraphs against the same criterion herself.

## Common mistakes

- **Using praise as a cushion.** "Great work!" before a list of problems teaches learners to ignore the first sentence, or to distrust it. If something is genuinely strong, say *what* and *why*: that is feedback too.
- **Writing feedback for the file.** Comments written to justify a mark to a moderator ("insufficient critical analysis") are aimed at the wrong reader. Write for the learner, and keep any justification for moderators separate.
- **Assuming a low grade is a message.** A grade does not tell a learner what to change. "Not yet" with no explanation leaves the learner guessing.
- **Treating all positive comments as praise.** "Your test names describe the behaviour being tested, which made the failure easy to find" is positive *and* informative. Keep comments like that.

## Where this applies

The same distinctions matter in a coding bootcamp, where mentors approve pull requests, and in an apprenticeship, where an assessor signs off evidence. In each case, ask: *is this response meant to help the learner improve, to record a judgement, or to encourage?* Then design it for that job. Most of the rest of this course is about the first job, done well and done consistently across a team.`,
          keyTerms: [
            {
              term: "Feedback",
              definition: "Information about performance relative to a goal that the learner can use to close the gap.",
            },
            {
              term: "Grading",
              definition: "A summary judgement that places work on a scale, such as a mark or a pass/not yet decision.",
            },
            {
              term: "Praise",
              definition: "A positive evaluation, usually of the person, that carries little information about how to improve.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Feedback, grade or praise?",
            prompt: "Sort each response a mentor gave on a learner's work into the job it mainly does.",
            categories: ["Feedback", "Grading", "Praise"],
            items: [
              {
                text: "\"Your function handles empty lists, but it crashes on a list containing None. Add a test for that case first.\"",
                category: "Feedback",
              },
              {
                text: "\"Level 3 of 4 on the portfolio rubric.\"",
                category: "Grading",
              },
              {
                text: "\"You're a natural at this!\"",
                category: "Praise",
              },
              {
                text: "\"The criteria ask for a reason for each design choice. You gave reasons for the colours, but not for the navigation order.\"",
                category: "Feedback",
              },
              {
                text: "\"Not yet competent: resubmit unit 4.\"",
                category: "Grading",
              },
              {
                text: "\"Lovely work, well done.\"",
                category: "Praise",
              },
              {
                text: "\"Your opening question made the audience curious, because it named a problem they all have. Keep doing that.\"",
                category: "Feedback",
              },
            ],
            explain: "Feedback names a goal, gives evidence about the work and points to a next step, and it can be positive as well as critical. Grading places work on a scale without explaining the gap. Praise approves of the person or work but tells the learner nothing about what to keep or change.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You mentor learners on a part-time web development course. Each week you return their project with a score out of 20 and a paragraph of comments. Several learners tell you they \"check the score and skim the rest\". Their next projects repeat the same problems.",
              prompt: "Which change is most likely to make your comments get used?",
              options: [
                "Return comments without the score, ask learners to reply with what they will change, then release it",
                "Write longer, more detailed comments, and put the most important points in bold at the top of the page",
                "Raise scores slightly so that learners feel encouraged to read further",
                "Remove comments altogether, return scores only, and use the time saved to mark the next projects sooner",
              ],
              answer: 0,
              feedback: [
                "Learners now meet the comments without a score to anchor on, and the reply makes them process the comments before the score arrives. Over the next few weeks you are likely to see the same problems decrease, because learners have committed to specific changes.",
                "Longer comments, even with bold points, still sit next to a score. Most learners will still look at the score first, and a longer paragraph is even more likely to be skimmed.",
                "Inflated scores send a false signal that the work is closer to the standard than it is, and they do not change the order in which learners read. The same problems keep appearing.",
                "Learners would lose the only information that could help them improve. Their scores tell them where they are, but not what to change.",
              ],
              explain: "When a grade and comments arrive together, learners tend to focus on the grade. Separating them in time and asking for a response makes learners engage with the comments.",
            },
            {
              type: "single",
              prompt: "Which response to a learner's database design is feedback rather than praise or grading?",
              options: [
                "\"Your tables don't repeat customer details, which meets the normalisation criterion. Orders and products still share one table, so a price change means editing every order.\"",
                "\"Really nice work on this design! The tables look clean and well organised, the naming is consistent, and it's clear you put a lot of thought and care into how it all fits together.\"",
                "\"Excellent design. You clearly have a real talent for databases, and I think you could go a long way with this.\"",
                "\"Normalisation: meets expectations (3/4). Relationships: approaching expectations (2/4). Documentation: meets expectations (3/4). Overall: B.\"",
              ],
              answer: 0,
              feedback: [
                "Correct. It names the criterion, gives evidence of what meets it, and identifies a specific gap and its consequence, so the learner knows what to keep and what to change.",
                "This is praise. It sounds detailed, but \"clean\" and \"well organised\" are not linked to any criterion, and nothing tells the learner what to keep or change.",
                "This is praise for the person. It may feel good, but it gives no information about what to keep or change.",
                "This is a grade, broken down by criterion. It places the work on the scale but does not explain why or what to do next.",
              ],
              explain: "Feedback combines a goal, evidence about the work and a gap the learner can close. A positive comment can still be feedback if it says what worked and why.",
            },
            {
              type: "multi",
              prompt: "Which of these are risks of mixing praise, grades and feedback without thinking about their jobs? Select all that apply.",
              options: [
                "Learners learn to skip the opening praise because it always comes before criticism",
                "Comments written next to a grade make the grade itself less accurate",
                "Specific positive comments stop learners repeating what worked",
                "Comments written to justify a mark are aimed at a moderator, not the learner",
              ],
              answers: [0, 3],
              feedback: [
                "Yes. Formulaic praise becomes noise, and can make learners distrust genuine positive comments.",
                "No. Writing comments does not change how accurate a grade is. The real risk is about attention: a grade can overshadow the comments beside it.",
                "No. Specific positive comments are feedback: they help learners keep doing what worked.",
                "Yes. Justification for a moderator often uses criteria language that the learner cannot act on.",
              ],
              explain: "Each response type has its own job. Praise used as a cushion and comments written for the file both reduce how much learners can use what you write. A grade can overshadow comments, but comments do not make it less accurate, and specific positive comments are feedback in their own right.",
            },
          ],
          takeaways: [
            "Feedback needs a goal, evidence about the work and a gap the learner can close.",
            "Grades record a judgement; on their own they do not tell a learner what to change.",
            "Separate comments from grades in time when you can, and ask learners to respond to the comments.",
            "Positive comments are valuable when they say what worked and why.",
          ],
        },
        {
          id: "three-questions-four-levels",
          title: "Three questions and four levels",
          objectives: [
            "Describe the three feedback questions and four feedback levels in Hattie and Timperley's model",
            "Classify mentor comments as task, process, self-regulation or self level",
            "Choose the level of feedback that best suits a learner's stage and the problem in the work",
          ],
          body: `A useful way to analyse feedback comes from John Hattie and Helen Timperley's review "The Power of Feedback" (2007). Their model asks what questions good feedback answers and at what level it is aimed. It is not a script, but it gives a team a shared vocabulary for discussing comments, which matters when you start calibrating.

## The three questions

Hattie and Timperley describe effective feedback as helping learners answer three questions:

1. **Where am I going?** What is the goal, and what does success look like? This is sometimes called *feed up*.
2. **How am I going?** What progress have I made towards the goal, judged against the criteria? This is *feed back* in the narrow sense.
3. **Where to next?** What should I do to make more progress? This is *feed forward*.

Most mentor comments answer only the second question, and often only vaguely. A comment that answers all three is far more usable.

## The four levels

Feedback can be aimed at four levels.

| Level | What it addresses | Example comment on a bootcamp pull request |
|---|---|---|
| **Task** | How well the task was done: correct or not, requirements met or not | "The form submits, but the email field accepts 'abc' as valid." |
| **Process** | The strategies used to do the task | "You validated input in the browser only. Validating on the server as well protects you when someone bypasses the form." |
| **Self-regulation** | How the learner monitors, directs and checks their own work | "Before you request a review, what would a test for invalid email look like? Try writing it and see if it passes." |
| **Self** | The learner as a person | "You're a really talented developer." |

Hattie and Timperley argue that process and self-regulation feedback tend to support deeper learning and transfer to new tasks. Task feedback is useful, especially for novices and for correcting errors, but it tends to stay with the task in hand. Feedback about the self usually contains little information about the work and is generally the least useful for improvement.

:::key Levels are not a ladder
Task feedback is not "bad" and self-regulation feedback is not always "best". A novice who has misread the requirements needs task feedback first. Self-regulation prompts work when the learner has enough knowledge to check their own work.
:::

## Worked example: one pull request, four mentors

*Fictional case.* At Northgate Code School, a 16-week bootcamp, five volunteer mentors review learners' pull requests. The lead mentor, Sofia, notices that learners get very different comments for similar work. In a team meeting she shares one anonymised pull request: a learner, Kai, has built a search box that filters a product list but does not handle upper and lower case, so "Lamp" finds nothing when the product is called "lamp".

Sofia asks each mentor to say what comment they left, then labels the levels on the whiteboard:

- Mentor 1: "Search is case-sensitive, fix it." (Task.)
- Mentor 2: "Great job overall, you're getting the hang of this!" (Self.)
- Mentor 3: "The search compares raw strings. When you compare user input with stored data, normalise both first, for example by lower-casing. That pattern will come up again with whitespace." (Task and process.)
- Mentor 4: "Try searching for 'LAMP', 'lamp' and ' lamp '. Which ones should work? What does that tell you about the inputs you test with?" (Self-regulation.)

The team agrees that Kai, in week 9, can handle a process comment followed by a self-regulation prompt. Mentor 1's comment fixes this bug but teaches nothing transferable, and Mentor 2's comment gives no information at all. The team adds a line to its feedback guide: *"Every review answers 'where to next' with at least one process or self-regulation comment, unless the learner has misunderstood the task."*

## Common mistakes

- **Treating the model as a checklist.** Writing one comment at each level for every submission produces long, unfocused feedback. Choose the levels that fit the learner and the problem.
- **Mixing self-level praise into task feedback.** "Brilliant, but the loop is off by one" dilutes the message. If the work shows something good, say what it is at the task or process level.
- **Prompting self-regulation too early.** Asking a first-week learner "How could you check this yourself?" when they do not yet know what a test is leaves them stuck. Give task and process feedback first, then fade towards self-regulation prompts.
- **Leaving out "where am I going".** If the learner does not know the goal, no amount of feedback on progress will help. Restate the criterion.

## Where this applies

In an apprenticeship, an assessor's comments on a portfolio can move from task ("this evidence does not cover the safety criterion") to process ("map each piece of evidence to a criterion before you upload it") to self-regulation ("use the criteria map to check the next unit yourself"). In a mentor team, labelling comments by level is also a fast way to see whose feedback style differs, which you will use later when you calibrate.`,
          keyTerms: [
            {
              term: "Feed up, feed back, feed forward",
              definition: "The three feedback questions: where am I going, how am I going, and where to next.",
            },
            {
              term: "Process-level feedback",
              definition: "Feedback about the strategies used to do the task, which tends to transfer to new tasks.",
            },
            {
              term: "Self-regulation-level feedback",
              definition: "Feedback that helps learners monitor, direct and evaluate their own work.",
            },
            {
              term: "Self-level feedback",
              definition: "Feedback about the learner as a person, which usually carries little information about the work.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each comment to its level",
            prompt: "An apprenticeship assessor left these comments on an apprentice's network configuration report. Match each comment to the feedback level it is mainly aimed at.",
            pairs: [
              [
                "\"The firewall rule on page 4 allows all inbound traffic on port 22. The brief required access only from the office range.\"",
                "Task",
              ],
              [
                "\"Before writing rules, list which services each device needs. Then you write only the rules that list justifies.\"",
                "Process",
              ],
              [
                "\"Pick one rule and explain to yourself why it is needed. If you can't, what does that tell you?\"",
                "Self-regulation",
              ],
              ["\"You're clearly a born engineer.\"", "Self"],
            ],
            explain: "Task feedback addresses whether this piece of work meets the requirement. Process feedback addresses the strategy behind it, and so transfers to other configurations. Self-regulation feedback prompts the apprentice to check their own work. Self-level feedback is about the person and contains no information about the report.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A learner in week 2 of a data analysis course submits a spreadsheet in which every average is calculated over the wrong range. The learner has not yet been taught how to check formulas. You have time for one comment.",
              prompt: "Which comment fits the learner and the problem best?",
              options: [
                "\"How might you check whether each of your formulas covers the right cells? Have a look and see what you notice before you resubmit.\"",
                "\"Your AVERAGE formulas include the header and totals rows; they should cover rows 2 to 31. Click a formula and check the highlighted range matches the data.\"",
                "\"You're doing really well for week 2! Your layout is clear and your column headings are easy to follow, so keep it up.\"",
                "\"Some of your formulas are calculating over the wrong cells. Please go back through all of your averages carefully and correct any that are wrong.\"",
              ],
              answer: 1,
              feedback: [
                "This self-regulation prompt assumes the learner knows how to check formulas, which they have not been taught. They are likely to stare at the sheet, guess, or give up, and the error may remain.",
                "This gives task feedback (what is wrong and what is right) and a small process step (how to check a range). The learner can fix every average and has a first checking habit to use next time.",
                "This is mostly praise. The learner feels encouraged but hears nothing about the averages, so the next sheet has the same error.",
                "This names the kind of error but not where it is or how to check, and the learner has not been taught to check formulas. They may change correct formulas while missing the real problem.",
              ],
              explain: "For a novice who has misunderstood something, specific task feedback with a simple process step works best. Self-regulation prompts suit learners who already have the knowledge needed to check their own work.",
            },
            {
              type: "single",
              prompt: "In Hattie and Timperley's model, which question does a comment like \"For your next report, start by listing the criteria and tick each one off as you write\" mainly answer?",
              options: ["Where to next?", "Who am I as a learner?", "Where am I going?", "How am I going?"],
              answer: 0,
              feedback: [
                "Correct. It tells the learner what to do on the next piece of work, which is feed forward.",
                "This is not one of the three questions, and the comment is not about the learner as a person.",
                "Not quite. It mentions criteria, but it does not state the goal; it tells the learner how to approach the next report.",
                "No. It says nothing about progress on the current report.",
              ],
              explain: "The three questions are where am I going (goal), how am I going (progress) and where to next (next steps). A strategy for the next piece of work answers \"where to next\".",
            },
            {
              type: "fill",
              prompt: "Feedback such as \"You're so clever\" is aimed at the ____ level, and usually says little about how to improve the work.",
              accept: ["self", "self-level", "self level", "personal", "the self"],
              explain: "Self-level feedback is about the person rather than the task, the process or self-regulation, so it gives the learner little to act on.",
            },
          ],
          takeaways: [
            "Good feedback helps learners answer: where am I going, how am I going, and where to next?",
            "Feedback can target the task, the process, self-regulation or the self; self-level comments say least about the work.",
            "Choose the level to fit the learner: task and process feedback for novices, self-regulation prompts as they gain knowledge.",
            "Labelling comments by level gives a mentor team a shared language for comparing feedback.",
          ],
        },
        {
          id: "feedback-that-gets-used",
          title: "Feedback that gets used: timing, quantity and the loop",
          objectives: [
            "Explain why feedback has no effect unless the learner acts on it",
            "Decide when and how much feedback to give for a given task and learner",
            "Design a step that closes the feedback loop by requiring learners to use the feedback",
          ],
          body: `Feedback is not something you give; it is something a learner uses. A beautifully written comment that is never acted on has the same effect on learning as no comment. This lesson is about the conditions that make use more likely: timing, quantity and a planned opportunity to act.

## Feedback is a loop, not a delivery

Think of feedback as a loop with four steps:

1. The learner produces work towards a goal.
2. Someone (you, a peer or the learner) compares the work with the goal.
3. The learner receives information about the gap.
4. The learner **acts** on it, and the new work is compared again.

Mentors often control steps 2 and 3 and assume step 4 will happen. It often does not, because the next task is different, the deadline has passed, or the comments are too many to act on. If step 4 never happens, the loop is open and the feedback is wasted.

## Timing

There is no single best time to give feedback. Two principles help.

- **Give feedback while the learner can still use it.** Comments on a final submission, returned after the course has moved on, are the least likely to be used. Feedback on a draft, a plan or a first attempt arrives while change is still possible.
- **Match the delay to the kind of error.** A factual or procedural error (a wrong command, a missing step) is best corrected quickly, before the learner practises it. For a complex task, a short delay that lets the learner find their own errors first can encourage self-regulation. "Run your tests, then send it to me" builds in exactly that delay.

## Quantity

More comments do not mean more learning. A learner who receives twenty comments must decide which matter, and most will fix the easy ones and leave the important ones. Prioritise:

- choose **two or three** priorities linked to the most important criteria;
- say explicitly that other, smaller issues exist and are lower priority, or fix them as a model;
- point out one thing to **keep doing**, with the reason.

:::tip The "one pattern, not every instance" rule
If the same problem appears eight times, comment fully on one instance, then write "the same issue appears in seven other places; find and fix them". Finding them is useful practice, and your comment stays short.
:::

## Worked example: an apprenticeship progress review

*Fictional case.* Brightwater Training runs a software development apprenticeship. Apprentices submit a monthly portfolio entry, and their assessor, Grace, used to return around fifteen comments per entry, two weeks after submission. Apprentices rarely changed anything, because by then they were writing the next entry.

Grace redesigned her process in three steps:

1. **Earlier and smaller.** Apprentices now send a one-page plan in week 1 of the month. Grace replies within two working days with at most three comments on whether the planned evidence will meet the criteria.
2. **Prioritised.** On the full entry, she writes up to three priorities, each linked to a criterion, plus one "keep doing". Smaller points go in a separate "if you have time" list.
3. **Closing the loop.** The next entry starts with a short section headed "What I changed from last month's feedback", with page references. Grace checks it first.

Two months in, Grace reports that apprentices' plans more often cover the criteria, and the "what I changed" section shows which comments were acted on and which were misunderstood. One apprentice wrote that he had "added more detail" when Grace had asked for evidence from a real ticket, which told her that her comment had been ambiguous.

## Common mistakes

- **Marking everything.** Exhaustive correction feels thorough but overwhelms the learner and hides the priorities. It also takes you far longer.
- **Feedback with no next task.** If the next assignment uses different skills, the learner has nowhere to apply your comments. Plan a resubmission, a revision or a linked task.
- **Assuming silence means action.** Without a step where learners show what they changed, you cannot tell whether feedback worked.
- **Treating speed as the only goal.** Fast, vague feedback is not better than slightly slower, specific feedback. The aim is feedback that arrives while it can still be used.

## Where this applies

In a volunteer coding club, ask young coders to show you the one change they made after your last comment before you look at anything new. In workplace onboarding, ask a new hire to revise one document using your comments rather than moving straight to the next. In both cases you close the loop and learn whether your feedback worked.`,
          keyTerms: [
            {
              term: "Feedback loop",
              definition: "The cycle of producing work, comparing it with a goal, receiving information about the gap and acting on it.",
            },
            {
              term: "Closing the loop",
              definition: "Giving learners a planned opportunity to act on feedback and show what they changed.",
            },
            {
              term: "Prioritised feedback",
              definition: "Limiting comments to the two or three issues that matter most for the criteria, plus one thing to keep doing.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Audit your last five pieces of feedback",
            prompt: `Find five pieces of feedback you have recently given: written comments, review notes or notes from a conversation. Remove anything that identifies the learner.

1. For each piece, count the comments and mark which ones answer "where am I going", "how am I going" and "where to next".
2. Label each comment as task, process, self-regulation or self level.
3. For each piece, note whether the learner had a planned opportunity to act on it, and whether you know if they did.
4. Pick the piece that was least likely to be used. Rewrite it with at most three priorities and one "keep doing", and describe the step you would add to close the loop.`,
            guidance: `**What a strong answer contains**

- Real, anonymised feedback, not an idealised version of what you usually write.
- An honest count, including a note of any piece with more than about five comments.
- Level labels that show a pattern (for example, "almost all task level, no self-regulation prompts").
- A clear judgement about whether each loop closed, with evidence ("the next submission fixed both issues") or an admission that you do not know.
- A rewrite that cuts comments down to priorities linked to criteria, and a concrete loop-closing step, such as a resubmission, a "what I changed" note or a check at the next session.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Identifies patterns across all five pieces, uses evidence about whether feedback was used, and produces a prioritised rewrite with a specific loop-closing step |
| Developing | Labels comments but does not look for patterns, or rewrites without reducing the number of comments |
| Not yet | Describes feedback in general terms without analysing real examples |

**Sample answer outline (bootcamp mentor)**

- Five reviews; comment counts 4, 11, 6, 3 and 14. The two long ones mixed typos with design issues.
- Levels: mostly task; two process comments; no self-regulation; one self-level "great job".
- Loops: two learners resubmitted and fixed the issues; for the other three I never checked.
- Rewrite of the 14-comment review: three priorities (input validation, duplicated logic, unclear function names) and one keep-doing (clear commit messages); typos fixed directly as a model.
- Loop step: the learner replies to my review listing what they changed, and I check that list before approving.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "You review weekly assignments for an online cohort of adult learners studying cybersecurity basics. You return detailed comments on each assignment, but the next assignment always covers a new topic. A learner tells you: \"Your comments are great, but I never get to use them.\"",
              prompt: "What is the most effective change?",
              options: [
                "Add a weekly task in which learners fix one priority issue from the last assignment and note the change",
                "Stop writing detailed comments on a course whose topics change every week, and give a short overall summary instead",
                "Write even more detailed comments, which learners can come back to later when revising for the final exam",
                "Return comments faster, on the same day as submission, while the work is still fresh in learners' minds",
              ],
              answer: 0,
              feedback: [
                "This closes the loop. Learners have a reason and a slot to act on your feedback, and their notes show you which comments were understood. Over a few weeks you will see whether issues stop recurring.",
                "Learners lose information about their gaps, and a summary is no easier to use than detailed comments. The learner's complaint is about the lack of opportunity to use feedback, not the comments themselves.",
                "Learners still have no opportunity to act until the exam, by which time most comments will be forgotten. More detail adds to the load without adding use.",
                "Faster return helps a little, but if the next task covers a different topic, learners still have nowhere to apply the comments while they are fresh.",
              ],
              explain: "Feedback only affects learning when learners act on it. Building in a task that requires using the feedback closes the loop and shows you whether it worked.",
            },
            {
              type: "single",
              prompt: "A learner's 600-word report contains the same referencing error eleven times. What is the most useful way to comment?",
              options: [
                "Correct all eleven instances so the learner can see the right format",
                "Leave it this time, and comment only on the content and structure of the report",
                "Explain one instance fully and ask the learner to find and fix the other ten",
                "Add a summary note at the end saying that referencing errors appear throughout",
              ],
              answer: 2,
              feedback: [
                "This is time-consuming and lets the learner accept corrections without learning to spot the pattern.",
                "If referencing is a criterion, ignoring it leaves the learner unaware of a gap that will cost them later.",
                "Correct. The learner gets a clear model and has to apply it to the other ten, which is practice in spotting the error themselves.",
                "This is too vague: the learner may not know what the error is or where it occurs.",
              ],
              explain: "For a repeated error, comment on one instance in full and ask the learner to find the rest. It keeps feedback short and builds self-checking.",
            },
          ],
          takeaways: [
            "Feedback only works when the learner acts on it, so plan the step where they do.",
            "Give feedback while it can still be used, and correct procedural errors quickly.",
            "Limit comments to two or three priorities linked to criteria, plus one thing to keep doing.",
            "Ask learners to show what they changed; it tells you which comments worked.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "You lead a team of six volunteer mentors in a coding club for 14- to 16-year-olds. Reviewing a sample of their written comments on members' projects, you find that most say things like \"Awesome!\", \"Super creative!\" or \"Good job, keep it up\".",
            prompt: "What is the best first step to improve the team's feedback?",
            options: [
              "Tell mentors their comments are too generic and ask them to write more detailed, specific feedback from now on",
              "Ban generic positive comments such as \"Awesome!\" and ask mentors to write only about what needs to change next",
              "Ask mentors to add a score out of 10 to every project, so members know exactly where they stand",
              "Compare two anonymised comments with the team, one praise-only and one naming what worked and a next step",
            ],
            answer: 3,
            feedback: [
              "This tells mentors what is wrong but not what specific feedback looks like, which is the same mistake the comments make. Little is likely to improve.",
              "Mentors may become cautious or cold, and members lose useful positive feedback about what worked. The real problem is the lack of information, not the positivity.",
              "A score adds a grade but no information about how to improve. Members may focus on the number and compare themselves with each other.",
              "Mentors see the difference for themselves by asking what a member could do with each comment. They are likely to keep their warmth while adding specifics, and you have started a shared vocabulary for later discussions.",
            ],
            explain: "The comments are praise, not feedback. Comparing examples helps mentors see that useful feedback names what worked and what to do next, and that it can still be warm.",
          },
          {
            type: "scenario",
            scenario: "An apprentice in month 3 of a digital marketing apprenticeship submits a campaign plan with no measurable objectives. The apprentice has been taught how to write measurable objectives and has done it well twice before.",
            prompt: "Which feedback is most likely to build the apprentice's independence?",
            options: [
              "\"You're one of the strongest apprentices in the group, so I know you can make this plan even better.\"",
              "\"Your objectives need more work before this plan is ready. Please revise them and resubmit.\"",
              "\"Your objectives aren't measurable. Change 'increase awareness' to 'increase newsletter sign-ups by an agreed number by the end of the quarter'.\"",
              "\"Check your objectives against the 'measurable' criterion, as you did in month 1. What would show whether each one was met?\"",
            ],
            answer: 3,
            feedback: [
              "This self-level praise contains nothing about the plan. The apprentice may feel encouraged but submit it unchanged.",
              "This is vague. The apprentice knows something is wrong but not what, and may change the wrong part.",
              "This task feedback fixes the plan, but the apprentice could already do this. Rewriting it for them misses a chance to build self-checking and may make them more dependent on you.",
              "This self-regulation prompt fits because the apprentice already has the knowledge. They are likely to find and fix the problem themselves and to check objectives more carefully next time.",
            ],
            explain: "When a learner already has the knowledge and has slipped, a self-regulation prompt that points them to the criterion builds independence better than correcting the work for them.",
          },
          {
            type: "multi",
            prompt: "In Hattie and Timperley's model, which of these are among the three questions that effective feedback helps learners answer? Select all that apply.",
            options: [
              "How hard have I worked?",
              "How do I compare with others?",
              "Where to next?",
              "Where am I going?",
            ],
            answers: [2, 3],
            feedback: [
              "No. Effort is not one of the three questions; the model is about progress towards a goal.",
              "No. Comparing with others is not one of the three questions; the model is about progress towards a goal.",
              "Yes. This is the next-steps question, or feed forward.",
              "Yes. This is the goal question, sometimes called feed up.",
            ],
            explain: "The three questions are where am I going, how am I going and where to next. Effort and comparisons with other learners are not part of the model.",
          },
          {
            type: "order",
            prompt: "Put the steps of a complete feedback loop in order.",
            items: [
              "The learner produces work towards a stated goal",
              "The work is compared with the goal and criteria",
              "The learner receives information about the gap",
              "The learner acts on the information in a planned revision or linked task",
              "The revised work is compared with the goal again",
            ],
            explain: "The loop only closes when the learner acts on the feedback and the new work is checked again. Mentors often stop after the information step.",
          },
          {
            type: "single",
            prompt: "Why might returning a mark at the same time as formative comments reduce the value of the comments?",
            options: [
              "Marks are always inaccurate, so learners distrust the comments too",
              "Comments are only useful when no grading happens anywhere in the course",
              "Learners focus on the mark, which can make comments seem irrelevant",
              "Comments and marks on the same page make it too long and cluttered to read",
            ],
            answer: 2,
            feedback: [
              "Marks are not always inaccurate. The problem is attention, not accuracy.",
              "Too strong. Grading can coexist with feedback; separating them in time helps.",
              "Correct. The mark draws attention first, and a high or low mark shapes how, or whether, the comments are read.",
              "Layout is not the issue. Learners can read both, but they tend to focus on the mark.",
            ],
            explain: "A mark tends to capture learners' attention. Separating comments from marks in time, or asking for a response to comments before releasing the mark, helps comments get used.",
          },
          {
            type: "short",
            prompt: "A colleague says: \"I always write at least fifteen comments on every submission, so learners can't say I missed anything.\" In three or four sentences, explain the risk of this approach and suggest an alternative.",
            modelAnswer: "Fifteen comments make it hard for learners to tell which issues matter most, so they often fix the easy ones and leave the important ones. Exhaustive marking also takes a long time and can be discouraging. A better approach is to choose two or three priorities linked to the most important criteria, add one thing to keep doing, and handle repeated errors by commenting fully on one instance and asking the learner to find the rest. Then build in a step where the learner shows what they changed.",
            keyPoints: [
              "Too many comments hide priorities and overwhelm learners",
              "Limit to two or three priorities linked to criteria, plus a keep-doing point",
              "Repeated errors: model one instance and ask the learner to find the others",
              "Build in a step where learners act on the feedback",
            ],
          },
        ],
      },
    },
    {
      id: "constructive-feedback-craft",
      title: "Constructive feedback craft",
      summary: "Write comments that are specific, criteria-referenced and actionable, turn them into feedforward, and deliver hard messages clearly and humanely.",
      lessons: [
        {
          id: "specific-criteria-referenced-actionable",
          title: "Specific, criteria-referenced, actionable",
          objectives: [
            "Break a feedback comment into observation, criterion, impact and action",
            "Rewrite a vague or person-focused comment so that it is specific, criteria-referenced and actionable",
            "Label comments by priority so that learners know what must change and what is optional",
          ],
          body: `"Constructive" is often used to mean "polite". In this course it means something more precise: a comment the learner can **understand**, **check against the standard** and **act on**. Politeness helps, but a polite comment that is vague is not constructive.

## The anatomy of a usable comment

A strong comment usually has four parts. You will not always write all four, but you should be able to point to each one.

| Part | Question it answers | Example (code review) |
|---|---|---|
| **Observation** | What exactly did you notice, and where? | "In \`parse_dates()\`, line 42 catches every exception and returns None." |
| **Criterion** | Which standard does it relate to? | "Our contribution guide asks that errors are reported, not silently swallowed." |
| **Impact** | Why does it matter? | "A user with a badly formatted file gets an empty chart and no idea why." |
| **Action** | What should the learner do? | "Catch only \`ValueError\`, and raise a message naming the column that failed." |

**Specific** means the learner can find what you mean without guessing: a line number, a paragraph, a timestamp, a quoted phrase. **Criteria-referenced** means the comment is anchored to a shared standard, not to your taste. **Actionable** means the learner knows the next move, even if you leave the details to them.

## Separate the work from the person

Describe the work, not the learner. "Line 42 swallows every exception" is about the code. "You're careless with errors" is about the person and invites defensiveness instead of change. The same goes for positive comments: "Your test names describe the behaviour, which made the failure easy to diagnose" is more useful than "You write great tests".

## Label the priority

Learners often cannot tell which comments are essential. Many code-review teams prefix comments with a label such as **must fix**, **suggestion** or **question**. Whatever labels your team uses, define them in your feedback guide and use them consistently, because a learner who treats a suggestion as a requirement wastes time, and one who treats a requirement as a suggestion fails.

## Worked example: an open-source first contribution

*Fictional case.* Tidepool is an open-source charting library. Its maintainers run a mentoring scheme for first-time contributors. Jun, a new contributor, opens a pull request adding date parsing to the CSV loader. A volunteer reviewer, Oskar, writes:

> "This needs a lot of work. Error handling is bad and the tests aren't great. Have a look at how other modules do it."

Jun closes the pull request a week later without replying. The mentoring lead, Ruth, asks Oskar to rewrite the review using the four-part anatomy, and to label each comment. His second version reads:

1. **Must fix.** "Line 42 catches every exception and returns None (observation). The contribution guide asks that errors are reported to the user (criterion), because otherwise a badly formatted file produces an empty chart with no explanation (impact). Catch \`ValueError\` only, and raise an error that names the failing column; \`load_json()\` does this on lines 80 to 88 if you want a model (action)."
2. **Must fix.** "The tests cover well-formed dates only. Add one test with an invalid date and one with an empty cell, so we know the error path works."
3. **Suggestion.** "\`d\` and \`f\` could be \`date_str\` and \`fmt\`. Not required for merging."
4. **Keep doing.** "Splitting parsing into its own function made this much easier to review."

Ruth reopens the pull request with Jun's agreement, and Jun fixes both must-fix items within two days. In the next mentor meeting, Ruth uses the two versions to agree a rule: every review comment is labelled, and every must-fix comment names the criterion.

:::warning "Have a look at how others do it" is not an action
Pointing a novice to "other modules" assumes they can tell which parts are relevant. Point to a specific example and say what to notice in it.
:::

## Common mistakes

- **The formula sandwich.** Wrapping every criticism in praise ("Great work! The logic is wrong. Lovely formatting!") makes learners discount the praise and sometimes miss the criticism. Give genuine positives where they exist, as specific feedback, and keep the critical message clear.
- **Hedging until the message disappears.** "Maybe you might want to possibly think about…" leaves the learner unsure whether anything must change. Be kind in tone and clear in content.
- **Questions that are really instructions.** "Have you thought about error handling?" can sound like a genuine question. If you need a change, say so; use questions when you genuinely want the learner to think.
- **Criteria jargon without translation.** "Insufficient critical evaluation" means little to a learner who does not know what critical evaluation looks like. Describe what you saw and what would be different.

## Where this applies

In a writing centre, tutors can quote a sentence and name the criterion it does or does not meet. In workplace onboarding, a senior engineer can label review comments so that a new hire knows what blocks a merge. In a school, a teacher can annotate one paragraph fully and ask the student to find similar issues. The anatomy is the same in each.`,
          keyTerms: [
            {
              term: "Criteria-referenced feedback",
              definition: "Feedback anchored to a shared, stated standard rather than to the reviewer's personal taste.",
            },
            {
              term: "Actionable",
              definition: "Clear enough that the learner knows what to do next, even if they must work out the details.",
            },
            {
              term: "Priority label",
              definition: "A tag such as must fix, suggestion or question that tells the learner how important a comment is.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Diagnose the comment",
            prompt: "Sort each review comment by its main problem, or mark it as usable as written.",
            categories: ["Usable as written", "Too vague to act on", "About the person, not the work"],
            items: [
              {
                text: "\"Must fix: the login form sends the password in the URL (line 12). The security checklist forbids this because URLs are stored in logs. Use a POST request instead.\"",
                category: "Usable as written",
              },
              {
                text: "\"The structure could be better.\"",
                category: "Too vague to act on",
              },
              {
                text: "\"You clearly don't care about accessibility.\"",
                category: "About the person, not the work",
              },
              {
                text: "\"Suggestion: paragraph 3 repeats the point made in paragraph 1. Cutting it would bring you under the word limit.\"",
                category: "Usable as written",
              },
              {
                text: "\"Some issues with the tests.\"",
                category: "Too vague to act on",
              },
              {
                text: "\"You're a lazy writer.\"",
                category: "About the person, not the work",
              },
              {
                text: "\"Look at how other people did it.\"",
                category: "Too vague to act on",
              },
            ],
            explain: "Usable comments locate the issue, link it to a criterion or reason, and point to an action, and they carry a priority label where it helps. Vague comments leave the learner guessing what or where the problem is. Person-focused comments judge the learner rather than the work and tend to provoke defensiveness rather than change.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A first-time contributor to an open-source project submits documentation that uses inconsistent heading levels. Your draft review says: \"Have you looked at the style guide?\" The contributor replies: \"Yes, I read it before I started.\" and changes nothing.",
              prompt: "What should your next comment be?",
              options: [
                "\"Thanks for checking. It's a small thing and the content is good, so let's not hold the merge up over headings.\"",
                "\"Please read the style guide again more carefully, especially the parts about headings and structure, and make sure your document follows it.\"",
                "\"Must fix: sections 2 and 4 put level-3 headings straight under the title. The style guide asks for level 2, or the contents page skips a level; change both.\"",
                "\"No problem, I'll fix the heading levels myself before merging, so you don't need to change anything. Thanks for the contribution!\"",
              ],
              answer: 2,
              feedback: [
                "The problem stays in the documentation, and the contributor learns that review comments can be ignored.",
                "This repeats the vague prompt at greater length and implies carelessness. The contributor still does not know what is wrong and may feel accused, which makes them less likely to contribute again.",
                "The contributor now knows exactly where the problem is, which rule applies, why it matters and what to change. They are likely to fix it quickly and recognise the rule next time.",
                "The documentation gets fixed, but the contributor never learns the rule, and you will be fixing the same issue in their next contribution.",
              ],
              explain: "Your first comment was a question that hid an instruction. A specific comment with an observation, criterion, impact and action gives the contributor what they need to act.",
            },
            {
              type: "order",
              prompt: "Put the parts of a full feedback comment in the order used in this lesson.",
              items: [
                "Observation: what you noticed and where",
                "Criterion: the standard it relates to",
                "Impact: why it matters",
                "Action: what the learner should do next",
              ],
              explain: "Starting with a located observation lets the learner find the issue. The criterion and impact explain why it matters, and the action gives the next step. This order is the course's convention; what matters most is that the parts are there.",
            },
            {
              type: "single",
              prompt: "Why do many review teams label comments as \"must fix\", \"suggestion\" or \"question\"?",
              options: [
                "So learners can tell which changes are required and which are optional",
                "So reviewers can keep comments short and avoid explaining the reasons for each one",
                "To show learners which comments they should act on and which they can safely ignore",
                "To make reviews look more formal and consistent across the whole team",
              ],
              answer: 0,
              feedback: [
                "Correct. Labels remove guesswork about priority, so learners spend their effort where it matters. This saves time and prevents required changes being missed.",
                "Labels add to explanations; they do not replace them. A must-fix comment still needs a criterion.",
                "Suggestions are often worth acting on. Labels tell learners what is required, not what to ignore.",
                "Formality and consistency of appearance are not the purpose; clarity about priority is.",
              ],
              explain: "Priority labels tell learners how much each comment matters, which helps them focus on required changes without ignoring useful suggestions.",
            },
          ],
          takeaways: [
            "Constructive means the learner can understand, check and act on the comment, not just that it is polite.",
            "A strong comment has an observation, a criterion, an impact and an action.",
            "Describe the work, not the person, for both critical and positive comments.",
            "Label priority so that learners know what must change.",
          ],
        },
        {
          id: "writing-feedforward",
          title: "Writing feedforward",
          objectives: [
            "Distinguish backward-looking correction from feedforward",
            "Rewrite a comment on finished work as a concrete action for the learner's next task",
            "Explain why feedforward is especially important when work cannot be resubmitted",
          ],
          body: `Much feedback is written about work that is already finished. The learner cannot change it, so the comment becomes a record of what went wrong. **Feedforward** reframes the same insight as an action for the *next* piece of work. It answers Hattie and Timperley's third question, "where to next?", and it is the part of feedback most likely to change what a learner does.

## Correction versus feedforward

| Backward-looking correction | Feedforward |
|---|---|
| "You didn't say who the guide was for." | "In your next guide, open with one sentence naming the reader and what they will be able to do by the end." |
| "Your variable names were unclear." | "Before your next commit, reread each variable name and ask: would a teammate know what this holds without reading the code around it?" |
| "Not enough evidence in section 2." | "For each claim in your next report, add the source or data that supports it in the same paragraph." |

The insight is the same in each row. What changes is the **time frame** (the next task, not this one), the **form** (an action, not a judgement) and the **transferability** (a habit or strategy, not a one-off fix).

## What makes feedforward work

1. **It is tied to something real that is coming.** Feedforward is most useful when you know what the learner will do next: the next assignment, sprint, portfolio entry or presentation. Name it.
2. **It is a behaviour, not a quality.** "Be clearer" is a quality. "Put the main point in the first sentence of each section" is a behaviour the learner can do and check.
3. **It includes a way to self-check.** "You'll know you've done it if a reader can say what the guide is for after reading only the first line." This moves the learner towards self-regulation.
4. **It is limited.** One or two feedforward actions are more likely to be carried out than five.

## Worked example: a technical writing evening class

*Fictional case.* Riverside Adult Learning Centre runs a ten-week evening course in technical writing for adults who write instructions at work. Each week, learners write a short how-to guide on a new topic, so there are no resubmissions. Their tutor, Mei, realises that her comments describe the old guide in detail but rarely show up in the new one.

Tomasz, a warehouse supervisor, submits a guide to changing a forklift battery. Mei's original comments:

- "The safety warning comes after the step where it's needed."
- "Steps 4 and 5 each contain three actions."
- "Good use of photos."

She rewrites them as feedforward for next week's guide (on setting up a label printer), following the same steps each time:

1. **Find the pattern behind the problem.** The warning is in the wrong place because Tomasz writes steps first and adds warnings afterwards.
2. **Name the next task.** "In next week's label printer guide…"
3. **Turn the pattern into a behaviour.** "…before you write the steps, list every hazard or common mistake, then place each one immediately *before* the step it applies to."
4. **Add a self-check.** "Check: can someone follow the steps in order and never meet a warning too late?"
5. **Keep the strength.** "Keep using a photo for any step that involves a physical part; your battery photos made the connectors unmistakable."

For the three-actions-per-step issue, she writes: "Next week, give each step one action. If a step has 'and' in it, consider splitting it."

The following week, Tomasz's label printer guide has warnings in the right places and one action per step. He has also added a short "before you begin" list on his own initiative, which Mei comments on specifically.

## Common mistakes

- **Feedforward that is just correction in the future tense.** "Next time, don't put the warning late" still describes the error. Describe the behaviour that prevents it: "List hazards before you write steps."
- **Generic advice.** "Next time, plan more carefully" applies to everyone and therefore helps no one. Feedforward should come from this learner's work.
- **Forgetting the next task.** If you do not know what the learner does next, find out. Feedforward aimed at nothing in particular is rarely used.
- **Dropping correction entirely.** Where the learner *can* revise, such as a draft or a pull request, they still need to know what to fix now. Feedforward complements correction; it does not replace it.

:::note Feedforward and resubmission
When work can be revised, give the fix for this piece and the habit for the next. When it cannot, put most of your effort into feedforward, because it is the only part of your feedback that can still change anything.
:::

## Where this applies

Feedforward is valuable wherever tasks follow each other without revisions: weekly assignments, sprint retrospectives, apprenticeship portfolio entries, and observed teaching sessions. In a mentor team, agreeing that every review ends with one feedforward action is one of the simplest ways to raise the usefulness of everyone's feedback at once.`,
          keyTerms: [
            {
              term: "Feedforward",
              definition: "Feedback framed as a specific action for the learner's next piece of work.",
            },
            {
              term: "Transferable action",
              definition: "A habit or strategy that the learner can apply beyond the task in which the problem appeared.",
            },
            {
              term: "Self-check",
              definition: "A test the learner can apply to their own work to see whether they have carried out an action.",
            },
          ],
          exercise: {
            type: "order",
            title: "Turn a correction into feedforward",
            prompt: "Put the steps for turning a backward-looking correction into feedforward in a sensible order.",
            items: [
              "Identify the specific problem in the finished work",
              "Find the pattern or habit that caused it",
              "Name the learner's next task where the same issue could arise",
              "Phrase a concrete behaviour the learner can do in that task",
              "Add a self-check so the learner can tell whether they did it",
            ],
            explain: "You start from the evidence in the finished work, then look for the cause, because the cause is what transfers. Naming the next task makes the action concrete, phrasing it as a behaviour makes it doable, and a self-check moves the learner towards checking their own work.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A learner on a data visualisation course submits a final project, which cannot be resubmitted. Every chart has an unlabelled y-axis. Next month the learner starts an internship producing weekly reports with charts.",
              prompt: "Which comment will most likely change their future work?",
              options: [
                "\"In your internship reports, before exporting a chart, check that someone new to the data could say what each axis measures and in what units.\"",
                "\"Charts need work. Have another look at how you present your data and think about what your reader needs.\"",
                "\"None of your y-axes were labelled, which cost you marks on the 'clear presentation' criterion. This was the main thing holding the project back.\"",
                "\"Next time, don't forget axis labels. They are easy to miss, but readers need them to understand any chart you make.\"",
              ],
              answer: 0,
              feedback: [
                "This ties a concrete behaviour to the learner's real next task and gives them a self-check. They are likely to apply it in their first reports and catch other unclear labels too.",
                "This is vague and backward-looking. The learner cannot tell what was wrong or what to do.",
                "This explains the mark but offers no next step. The learner understands what went wrong in this project but may repeat it under time pressure.",
                "This is correction in the future tense. It names the error and why it matters, but not a habit that prevents it, so it relies on memory.",
              ],
              explain: "When work cannot be resubmitted, feedforward is the only part of feedback that can still change anything. Tie it to the next real task, phrase it as a behaviour and give a self-check.",
            },
            {
              type: "single",
              prompt: "Which of these is feedforward rather than correction?",
              options: [
                "\"Next time, write your key message as one sentence before building slides, then check each slide supports it.\"",
                "\"Slide 6 had too much text, so the audience would have been reading instead of listening to you.\"",
                "\"Well done on finishing on time, and on handling the questions at the end so calmly.\"",
                "\"Your presentation lacked a clear key message, and the audience was left unsure what you most wanted them to remember.\"",
              ],
              answer: 0,
              feedback: [
                "Correct. It is a behaviour for the next task, with a built-in check.",
                "This is a specific correction about the finished work. It is useful, but it is not feedforward.",
                "This is positive and about the finished work. It could become feedforward if it said what to keep doing next time and why.",
                "This is a judgement about the finished presentation, with its impact. It does not tell the learner what to do differently next time.",
              ],
              explain: "Feedforward points to the next task and describes a behaviour the learner can carry out and check.",
            },
          ],
          takeaways: [
            "Feedforward reframes an insight about finished work as an action for the next task.",
            "Strong feedforward names the next task, describes a behaviour and includes a self-check.",
            "Look for the habit that caused a problem, because the habit is what transfers.",
            "Where work can be revised, give both the fix and the feedforward.",
          ],
        },
        {
          id: "delivering-hard-messages",
          title: "Delivering hard messages",
          objectives: [
            "Plan a hard message so that the learner hears the key judgement clearly",
            "Explain why softening a hard message too much can harm the learner",
            "Structure a conversation that moves from the judgement to a realistic way forward",
          ],
          body: `Some feedback is hard to give: a project does not pass, a portfolio is not ready for assessment, or a pattern in someone's work could cost them a job offer. Mentors often soften these messages so much that the learner leaves without understanding them. That feels kind in the moment and is unkind later.

## Why hard messages get lost

Three pressures push mentors towards vagueness:

- **Discomfort.** Nobody likes disappointing someone they have supported.
- **The relationship.** Mentors worry that honesty will damage trust.
- **Uncertainty.** If you are not sure the judgement is right, you hedge.

The first two are about you, not the learner. The third is real, and it is one reason calibration matters: a judgement you share with your team is easier to state clearly than one you hold alone.

## A structure for hard messages

1. **Prepare.** Check the evidence against the criteria. Confirm the judgement with a colleague if it has consequences. Know what options the learner has.
2. **State the headline early.** Within the first minute, say the judgement in one plain sentence: "Your portfolio isn't ready for the gateway this month." Do not make the learner wait through small talk while sensing bad news.
3. **Give the evidence, linked to criteria.** Two or three specific points, not a list of everything.
4. **Pause and acknowledge the reaction.** Let the learner respond. Acknowledge feelings without retracting the judgement: "I can see this is disappointing, especially after the work you've put in."
5. **Move to the way forward.** What exactly needs to change, by when, and what support is available.
6. **Check understanding.** Ask the learner to say what they will do next, in their words.
7. **Follow up in writing.** A short summary of the judgement, the reasons and the agreed next steps protects both of you.

:::key No surprises
A hard message should rarely be the first time a learner hears about a problem. If your earlier feedback was clear, the final judgement confirms what the learner already knew was at risk. If it comes as a shock, look back at what you said earlier.
:::

## Worked example: an apprenticeship gateway decision

*Fictional case.* At Brightwater Training, apprentices must have their portfolio signed off before they can move to their final assessment. Grace, an assessor, reviews the portfolio of Leon, a software development apprentice. Two of the eight required competencies have no workplace evidence, only descriptions of what Leon *would* do. Leon expects to be signed off this month.

Grace prepares by mapping each piece of evidence to the criteria and asks a second assessor to look at the two gaps. Both agree the evidence is missing. She books a private video call.

**What she says.** "Leon, I've reviewed your portfolio, and it isn't ready for gateway this month. I want to explain why and what we can do about it." She shows the two competencies: "For testing and for deployment, the criteria ask for evidence from your actual work. What you've written describes how you would do it, but there's no ticket, pull request or log showing you did."

Leon is quiet, then says his manager has not given him any deployment tasks. Grace acknowledges this ("That's a real obstacle, and it isn't something you caused") without changing the judgement. She explains the options: she will contact his manager about a deployment task, and gateway can be rebooked for the following month.

She asks, "Can you tell me what happens next, so I know I've been clear?" Leon summarises the two gaps and agrees to ask for a testing task this week. Grace sends a written summary the same afternoon.

## Common mistakes

- **The buried headline.** Ten minutes of positives before "…so, unfortunately, it's not quite there" leaves the learner unsure what "not quite" means. Say the judgement early.
- **Softening into ambiguity.** "It might be worth thinking about whether to wait" can be heard as optional. If the answer is no, say no.
- **Retracting under pressure.** If the learner becomes upset, changing your judgement to ease the moment removes the problem from the conversation, not from the work. Acknowledge the feeling and hold the standard. (If the learner brings genuinely new evidence, that is different: consider it properly.)
- **Delivering it alone when it matters.** A judgement with consequences, such as failing a course, deserves a second opinion before you deliver it.
- **No path forward.** A judgement without a next step leaves the learner with only disappointment.

## Where this applies

Bootcamp mentors use the same structure when a final project will not pass, and open-source maintainers when a contribution cannot be merged as designed. University tutors need it when a dissertation draft is far from the standard. The details differ, but clarity, evidence, acknowledgement and a way forward do not.`,
          keyTerms: [
            {
              term: "Headline",
              definition: "The key judgement of a hard message, stated in one plain sentence near the start.",
            },
            {
              term: "No surprises principle",
              definition: "The aim that a final judgement confirms concerns already raised clearly in earlier feedback.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Script a hard message",
            prompt: `Think of a hard message you have had to give, or are likely to give, in your mentoring role. Change any details that could identify the learner.

1. Write the headline in one sentence, as you would say it.
2. List the two or three pieces of evidence you would give, each linked to a criterion.
3. Write what you would say if the learner became upset, without retracting the judgement.
4. Describe the way forward: what must change, by when, and what support exists.
5. Write the question you would use to check understanding.
6. Note one thing in your earlier feedback that would have made this message less of a surprise.`,
            guidance: `**What a strong answer contains**

- A headline that a learner could not misunderstand, said within the first minute, with no hedging words such as "maybe" or "might".
- Evidence that is specific and tied to criteria, limited to the most important points.
- An acknowledgement of feelings that is genuine and does not weaken the judgement ("I can see this is a blow" rather than "it's not that bad really").
- A realistic way forward with a time frame and named support.
- A check-understanding question that asks the learner to restate the next steps, not "Does that make sense?".
- An honest reflection on earlier feedback.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Clear headline, criteria-linked evidence, acknowledgement that holds the standard, concrete way forward and a restate-in-your-words check |
| Developing | Clear judgement but vague evidence or way forward, or a check such as "Any questions?" |
| Not yet | Headline buried or softened into ambiguity, or no way forward |

**Sample answer outline (bootcamp final project)**

- Headline: "Your final project doesn't meet the standard to graduate with this cohort."
- Evidence: the app does not save data between sessions (persistence criterion); no automated tests (testing criterion).
- If upset: "I know how much you wanted to finish with your cohort. The two gaps are real, and they're fixable."
- Way forward: four-week extension; weekly check-ins; a mentor pairing session on databases in week 1.
- Check: "Tell me the two things you'll work on first."
- Earlier feedback: at the midpoint review I mentioned persistence as "worth looking at", which was too soft.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "You are a university teaching assistant. A student's dissertation draft is far below the pass standard two months before submission. You start the meeting by praising their topic choice and enthusiasm for several minutes. The student smiles and says, \"So I'm on track, then?\"",
              prompt: "What is the best thing to say next?",
              options: [
                "\"Well, it depends how you look at it. The topic is strong, but some parts will need more work than others.\"",
                "\"Mostly, yes. There are a few things to tidy up, and I'll go through them with you now so you know exactly what to look at.\"",
                "\"To be clear: as it stands, the draft is below the pass standard. There's time to fix it, and I'll show you the two biggest gaps.\"",
                "\"Let's leave the detail for next time, when we have more time to go through the whole draft properly together.\"",
              ],
              answer: 2,
              feedback: [
                "This is ambiguous. The student is likely to hear what they hope to hear and leave thinking they are broadly on track.",
                "The student leaves believing they are on track and may make few changes. The problem surfaces at submission, when it is too late to fix.",
                "The student now hears the real judgement, framed with a realistic way forward. They may be shocked, but they have two months to act, and you can move straight to the two gaps and a plan.",
                "The student loses valuable time, and the message becomes harder to give the longer you wait.",
              ],
              explain: "Lengthy praise led the student to the wrong conclusion. State the headline plainly now, then move to evidence and a way forward.",
            },
            {
              type: "multi",
              prompt: "Which of these belong in a well-structured hard-message conversation? Select all that apply.",
              options: [
                "Stating the judgement in a plain sentence near the start",
                "Opening with several minutes of praise to soften the message",
                "Linking the evidence to the criteria",
                "Changing the judgement if the learner becomes upset",
              ],
              answers: [0, 2],
              feedback: [
                "Yes. An early, plain headline prevents the learner from misreading the situation.",
                "No. Lengthy praise before the headline leads learners to hear what they hope to hear. State the judgement plainly and early, then acknowledge feelings.",
                "Yes. Criteria make the judgement about the work and the standard, not about you or the learner.",
                "No. Acknowledge the feeling and hold the standard. Only genuinely new evidence should change the judgement.",
              ],
              explain: "A hard message needs a clear early headline, evidence linked to criteria, acknowledgement without retraction, a way forward and a check of understanding. Cushioning it with long praise, or retracting it under pressure, undermines it.",
            },
          ],
          takeaways: [
            "Over-softening a hard message feels kind now and harms the learner later.",
            "Say the judgement early in one plain sentence, then give criteria-linked evidence.",
            "Acknowledge feelings without retracting the judgement; change it only for new evidence.",
            "End with a concrete way forward, a check of understanding and a written summary.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A senior engineer mentoring a new hire leaves this review comment: \"This whole approach is wrong. Rethink it.\" The new hire spends two days rewriting the feature in a different way, which is also rejected.",
            prompt: "What should the mentor have written instead?",
            options: [
              "A longer comment listing several alternative approaches the new hire could try, with links to examples of each",
              "A comment naming the problem (a database query per item in a loop), the guideline it breaks, its impact and a direction",
              "A friendlier version: \"Great start! Maybe have another think about the overall approach before you go further?\"",
              "No comment; instead, a fix made directly to the code so the feature can ship on schedule",
            ],
            answer: 1,
            feedback: [
              "A list of alternatives without saying what was wrong with the original leaves the new hire to guess which one solves the actual problem.",
              "The new hire would know exactly what was wrong (slow pages for large lists, against the team's performance guideline) and in which direction to go (fetch all items in one query). They would probably fix it in hours rather than days.",
              "This is friendlier but just as vague. The new hire still does not know what the problem is, and the hedge may suggest a rethink is optional.",
              "The feature gets fixed, but the new hire learns nothing about the guideline and may repeat the mistake.",
            ],
            explain: "\"This is wrong, rethink it\" has no observation, criterion, impact or action. A specific, criteria-referenced comment with a direction saves the learner days of guessing.",
          },
          {
            type: "scenario",
            scenario: "You mentor a learner whose weekly coding exercises are each on a different topic and cannot be resubmitted. In three weeks running, their code has had no comments explaining non-obvious decisions, and you have noted this each time.",
            prompt: "How should you change your feedback?",
            options: [
              "Rewrite one of their functions with good comments and send it to them as a model to copy",
              "Repeat the same correction in the next review, this time in bold and at the very top of the page where they will see it",
              "Give feedforward: before submitting next week, find the line a reader would most question and comment on why",
              "Stop mentioning it for now, since the learner does not seem interested, and focus on other issues",
            ],
            answer: 2,
            feedback: [
              "A model helps, but it shows comments on code you chose, after the fact. Without a behaviour to apply in next week's task, the learner may admire the example and still not decide which of their own lines need explaining.",
              "Repeating the same correction more loudly does not give the learner a new way to act. The pattern is likely to continue.",
              "The learner gets a small, concrete behaviour tied to the next task, with a built-in self-check. They are more likely to act on one specific step than on a repeated general correction.",
              "The learner may assume the issue no longer matters, and the gap remains.",
            ],
            explain: "When correction is not changing behaviour and work cannot be resubmitted, feedforward that names a concrete behaviour for the next task is more likely to work.",
          },
          {
            type: "multi",
            prompt: "Which of these comments are specific, criteria-referenced and actionable? Select all that apply.",
            options: [
              "\"You don't seem to understand accessibility.\"",
              "\"Suggestion: your conclusion introduces a new argument; the essay criteria ask conclusions to draw together existing points. Move the new point into section 3.\"",
              "\"Must fix: the table on page 3 has no header row, so screen readers can't announce the columns (accessibility checklist, item 4). Add a header row.\"",
              "\"Formatting needs attention.\"",
            ],
            answers: [1, 2],
            feedback: [
              "No. It judges the learner, not the work, and offers no action.",
              "Yes. It is labelled, located, linked to a criterion and actionable.",
              "Yes. It locates the problem, cites the criterion, explains the impact and gives an action.",
              "No. It is too vague to act on.",
            ],
            explain: "Usable comments locate the issue, refer to a criterion, and tell the learner what to do. Vague and person-focused comments do neither.",
          },
          {
            type: "order",
            prompt: "Put the stages of a hard-message conversation in order.",
            items: [
              "Prepare: check evidence against criteria and confirm the judgement",
              "State the headline in one plain sentence",
              "Give two or three pieces of criteria-linked evidence",
              "After giving the evidence, pause and acknowledge the learner's reaction",
              "Agree the way forward and the support available",
              "Ask the learner to restate the next steps, then follow up in writing",
            ],
            explain: "Preparation makes the judgement secure. An early headline prevents misreading. Evidence explains the judgement, acknowledgement respects the learner, and the way forward, check and written summary make sure the message leads to action.",
          },
          {
            type: "single",
            prompt: "A learner becomes upset when told their project has not passed, and says they worked harder than anyone. What is the best response?",
            options: [
              "Change the result to a pass this time, and tell them that their hard work has been recognised in the decision",
              "Promise to look at it again later to calm the situation, without intending to change anything",
              "Acknowledge the feelings, explain the judgement is about the work, and move to what would change the outcome",
              "Explain firmly that effort is not part of the criteria, and end the meeting there until emotions have settled",
            ],
            answer: 2,
            feedback: [
              "Effort is not evidence that the criteria are met. Changing the result removes the learner's chance to fix real gaps and undermines the standard for everyone.",
              "A false promise damages trust when the learner discovers nothing has changed.",
              "Correct. The learner's effort and disappointment are acknowledged, the judgement stays tied to the work against the criteria, and the conversation moves to action.",
              "Even if effort is not a criterion, dismissing the feelings and ending the meeting damages the relationship and makes the learner less likely to act on the feedback.",
            ],
            explain: "Acknowledge feelings without retracting the judgement. Only genuinely new evidence about the work should change it.",
          },
          {
            type: "fill",
            prompt: "Feedback framed as a specific action for the learner's next piece of work, rather than a correction to the finished one, is called ____.",
            accept: ["feedforward", "feed forward", "feed-forward"],
            explain: "Feedforward answers \"where to next?\" and is the part of feedback most likely to change what the learner does in the next task.",
          },
        ],
      },
    },
    {
      id: "criteria-rubrics-anchors",
      title: "Criteria, rubrics and anchor examples",
      summary: "Choose between analytic and holistic rubrics, write level descriptors that describe quality, and build annotated anchor samples that make a standard visible.",
      lessons: [
        {
          id: "analytic-holistic-rubrics",
          title: "Analytic and holistic rubrics",
          objectives: [
            "Compare analytic rubrics, holistic rubrics, single-point rubrics and checklists",
            "Choose a rubric type that fits the purpose of an assessment",
            "Write a best-fit rule for work with a mixed profile",
          ],
          body: `A **rubric** sets out the criteria for judging a piece of work and describes what the work looks like at each level of quality. A rubric cannot make judgement unnecessary, but it can make judgement shared. The first design decision is which kind of rubric to build.

## Four common formats

| Format | How it works | Strengths | Weaknesses |
|---|---|---|---|
| **Analytic rubric** | Each criterion is scored separately, with its own descriptors for each level | Diagnostic: shows learners exactly where they are strong or weak; supports detailed feedback | Slower to use; scores on different criteria can bleed into each other; totals can hide a critical weakness |
| **Holistic rubric** | One overall judgement, with descriptors describing the whole piece at each level | Fast; suits judgements of overall quality, such as "ready to publish" | Less diagnostic; raters can disagree when work is strong on one dimension and weak on another |
| **Single-point rubric** | Describes only the expected standard for each criterion, with space to note where work falls short or goes beyond | Short and easy to read; invites written comments | Less consistent for grading, because levels above and below are not described |
| **Checklist** | Yes/no items: is each required element present? | Very quick; reliable for presence or absence | Says nothing about quality; a weak element still gets a tick |

The format should follow the purpose. If the main job is **feedback for improvement**, analytic and single-point rubrics give learners the most to act on. If the main job is a **fast, overall decision** across many pieces, a holistic rubric may be enough. If something simply must be present, such as a licence file or a consent form, use a checklist item rather than a quality level.

## How many levels?

More levels allow finer distinctions but make agreement harder, because raters must agree on smaller differences. Many teams use four levels. An even number removes an obvious middle option, which can reduce the habit of placing everything in the middle (Module 4 calls this central tendency). Whatever you choose, every level must be described well enough that two people can tell them apart.

## The mixed-profile problem

Holistic rubrics struggle when work is uneven: a beautifully written report built on a flawed analysis, or working code with no tests. Without a rule, one rater weights the strength and another weights the weakness. Agree a **best-fit rule** in advance, for example: "Place the work at the level whose descriptor fits most of it, but it cannot be placed above level 2 if the core requirement is not met."

## Worked example: choosing a format for a capstone

*Fictional case.* Northgate Code School's mentors score each learner's final project. For years they used a holistic rubric with four levels. In a review meeting, the lead mentor, Sofia, presents two problems: learners complained that a level 2 told them nothing about what to improve, and mentors disagreed most on projects with a polished interface but weak back-end code.

The team works through three decisions:

1. **Purpose.** The capstone result decides graduation *and* is the learner's main feedback. Both jobs matter.
2. **Format.** They move to an analytic rubric with four criteria: functionality, code quality, testing and documentation. Each criterion has four levels.
3. **Combining scores.** To stop a high total hiding a critical gap, they add a rule: "A project cannot pass if any criterion is at level 1." A small checklist covers items that are simply present or absent: a README, a licence and a link to the deployed app.

In the first round with the new rubric, learners receive four criterion levels with a comment on each, and the mentors' discussions now focus on one criterion at a time rather than on "the project overall".

## Common mistakes

- **Using a checklist where quality matters.** "Has tests: yes" gives the same credit for one trivial test as for a thorough suite. If quality varies, describe the quality.
- **Too many criteria.** An analytic rubric with twelve rows is slow to use and invites raters to skim. Merge overlapping criteria and keep the ones that matter most for the purpose.
- **Treating a total as the truth.** Adding analytic scores assumes every criterion is equally important and that strength in one can make up for weakness in another. Decide explicitly whether that is true, and add weights or minimum levels if it is not.
- **No rule for uneven work.** Without a best-fit rule, holistic scores depend on what each rater happens to notice first.

## Where this applies

A university writing centre might use a single-point rubric for draft feedback and leave grading to departments. An apprenticeship might combine a checklist of required evidence with an analytic rubric for quality. A coding club might use a short holistic rubric for its showcase awards. Choose the format for the job, and write down why, because that reasoning will matter when you calibrate.`,
          keyTerms: [
            {
              term: "Analytic rubric",
              definition: "A rubric that scores each criterion separately, with its own level descriptors.",
            },
            {
              term: "Holistic rubric",
              definition: "A rubric that gives one overall judgement using descriptors of the whole piece at each level.",
            },
            {
              term: "Single-point rubric",
              definition: "A rubric that describes only the expected standard for each criterion, with space to note shortfalls and strengths.",
            },
            {
              term: "Best-fit rule",
              definition: "An agreed rule for placing uneven work on a holistic scale, such as a cap when a core requirement is missing.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Choose the format",
            prompt: "For each assessment situation, choose the format that best fits its main purpose.",
            categories: ["Analytic rubric", "Holistic rubric", "Checklist"],
            items: [
              {
                text: "Apprentices need to know which of five competencies their report demonstrates well and which need more work",
                category: "Analytic rubric",
              },
              {
                text: "Volunteers judge 120 short story entries in one afternoon to pick a shortlist",
                category: "Holistic rubric",
              },
              {
                text: "Before review, confirm that every pull request includes a changelog entry and passes the automated tests",
                category: "Checklist",
              },
              {
                text: "Bootcamp mentors give learners detailed feedback on code quality, testing and documentation separately",
                category: "Analytic rubric",
              },
              {
                text: "Editors make an overall publish/revise decision on submitted blog posts",
                category: "Holistic rubric",
              },
              {
                text: "Check that a research proposal includes an ethics form, a timeline and a budget",
                category: "Checklist",
              },
            ],
            explain: "Analytic rubrics suit purposes where learners need separate feedback on several criteria. Holistic rubrics suit fast, overall decisions. Checklists suit items that are simply present or absent, where quality does not vary in a way that matters.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Your mentor team uses a holistic four-level rubric for learners' portfolio websites. When you compare scores, most disagreements involve portfolios with excellent visual design but broken links and missing alt text.",
              prompt: "What is the most effective first change?",
              options: [
                "Have two mentors score every portfolio and average their scores to smooth out disagreement",
                "Ask mentors to discuss each disputed portfolio until they reach agreement on a level",
                "Agree and record a best-fit rule, such as: nothing above level 2 if core accessibility or functionality is missing",
                "Remove visual design from the descriptors, and have mentors score only the accessibility and functionality requirements",
              ],
              answer: 2,
              feedback: [
                "Averaging hides the disagreement without resolving it, doubles the marking time and still gives learners an unexplained score.",
                "Case-by-case discussion may settle individual portfolios, but without a shared rule mentors will keep weighting different features on the next ones. The rubric's design gap remains.",
                "Mentors now share a rule for uneven work, recorded in the rubric, so they weight the same things. Disagreements on these portfolios should fall quickly, and learners get a clear signal that accessibility is not optional.",
                "Design is a legitimate part of the work. Removing it changes the standard rather than clarifying how to handle uneven profiles.",
              ],
              explain: "Holistic rubrics need an agreed rule for mixed profiles. Without one, raters weight strengths and weaknesses differently.",
            },
            {
              type: "single",
              prompt: "What is the main weakness of a checklist compared with a rubric?",
              options: [
                "It takes much longer to use, because every item must be checked",
                "It cannot easily be shared with learners before they submit",
                "It tends to produce more disagreement between raters than a rubric",
                "It records whether something is present but not how good it is",
              ],
              answer: 3,
              feedback: [
                "Checklists are usually the quickest format to use.",
                "Checklists can easily be shared with learners and often are.",
                "The opposite is usually true. Presence or absence is easy to agree on, so checklists tend to produce high agreement.",
                "Correct. A checklist gives the same tick to a weak and a strong element.",
              ],
              explain: "Checklists are reliable for presence or absence but say nothing about quality, so use them only where quality does not vary in an important way.",
            },
            {
              type: "multi",
              prompt: "Which are good reasons to choose an analytic rubric? Select all that apply.",
              options: [
                "You want raters to weigh strengths and weaknesses into one overall level",
                "Learners need separate feedback on several criteria",
                "You want to diagnose which part of the work needs improvement",
                "You need to make hundreds of quick overall decisions",
              ],
              answers: [1, 2],
              feedback: [
                "No. Combining everything into one overall judgement is what a holistic rubric does.",
                "Yes. Separate criteria give separate, actionable feedback.",
                "Yes. Analytic rubrics are diagnostic by design.",
                "No. A holistic rubric is usually faster for many overall decisions.",
              ],
              explain: "Analytic rubrics are slower but diagnostic, which suits feedback and shows where raters disagree. Holistic rubrics suit fast overall judgements that weigh everything together.",
            },
          ],
          takeaways: [
            "Choose the rubric format to fit the assessment's purpose: feedback, a fast decision, or presence checks.",
            "Analytic rubrics are diagnostic; holistic rubrics are fast but need a best-fit rule for uneven work.",
            "Use checklist items only where quality does not vary in a way that matters.",
            "Decide explicitly how criterion scores combine, including any minimum levels.",
          ],
        },
        {
          id: "writing-level-descriptors",
          title: "Writing level descriptors that describe quality",
          objectives: [
            "Identify common faults in level descriptors, including counting, vague comparatives and double-barrelled criteria",
            "Rewrite a weak descriptor so that it describes observable quality",
            "Write descriptors that vary consistently across levels",
          ],
          body: `The **level descriptor** is the text in each cell of a rubric: what the work looks like for one criterion at one level. Two mentors can only agree if they read a descriptor the same way. Most disagreement that seems to be about the work is really about the descriptors.

## Describe quality, not quantity

The most common fault is **counting**. "Uses at least three sources" is easy to check, but it rewards three irrelevant sources over two excellent ones, and it teaches learners to aim for the number. Ask what the count was standing in for:

| Counting descriptor | What it was trying to capture | Quality descriptor |
|---|---|---|
| "Uses at least three sources" | Claims are supported | "Each main claim is supported by a relevant source, and the writer explains how the source supports it" |
| "Includes five or more tests" | The code is tested properly | "Tests cover normal cases, edge cases and expected errors for each public function" |
| "Speaks for 10 minutes" | The topic is covered in enough depth | "Covers each required point with an example; no required point is skipped or rushed" |

Counts are not always wrong. If a brief genuinely requires a minimum, put it in a checklist item and keep the quality descriptor for quality.

## Use observable language

A descriptor should describe something a rater can point to in the work. Compare:

- Weak: "Shows good understanding of the user's needs."
- Stronger: "The reply identifies the customer's actual problem, including any issue the customer did not state directly, and answers it in the first paragraph."

"Good understanding" happens inside the writer's head. The stronger version describes evidence on the page.

## Vary one thing consistently across levels

Descriptors for one criterion should change in a consistent way from level to level, so that raters can see *what* changes. A useful pattern is to keep the same features in each cell and vary the degree or consistency.

| Level | "Diagnoses the problem" (customer support replies) |
|---|---|
| 4 | Identifies the customer's actual problem, including unstated issues, and addresses it first |
| 3 | Identifies the stated problem accurately and addresses it first |
| 2 | Identifies the problem only partly, or addresses it after less relevant information |
| 1 | Does not identify the problem, or answers a different question |

Notice that level 1 describes what the work *does*, not only what it lacks. Purely negative descriptors ("Poor. No understanding.") give learners nothing to recognise in their own work.

## Worked example: rewriting a support team rubric

*Fictional case.* Larkfield Software onboards new customer support agents by having experienced agents score their first fifty ticket replies. The rubric's "Tone" criterion reads: "4 = Excellent tone. 3 = Good tone. 2 = Satisfactory tone. 1 = Poor tone." Scores vary widely between senior agents.

The support lead, Nadia, runs a rewriting session with three senior agents:

1. **Ask what "tone" means here.** The agents list what they actually look for: the reply acknowledges the customer's situation, avoids blame, uses plain language and matches the customer's urgency.
2. **Split the double-barrelled part.** Plain language turns out to be a separate issue (clarity), so they move it to the clarity criterion.
3. **Write level 3 first.** They describe the expected standard: "Acknowledges the customer's situation in one sentence, does not blame the customer, and matches the urgency of the request."
4. **Vary the degree.** Level 4 adds anticipating the customer's next concern; level 2 has acknowledgement that is generic or misplaced; level 1 contains blame or a mismatched register, such as a cheerful reply to an outage report.
5. **Test it.** Each agent scores six old replies with the new descriptors. They now disagree on only one reply, which becomes a discussion point for anchors (next lesson).

## Common mistakes

| Fault | Example | Fix |
|---|---|---|
| Vague comparatives only | "Good", "very good", "excellent" | Describe the observable features at each level |
| Counting | "Three or more examples" | Describe what the examples must do |
| Double-barrelled criterion | "Clear and well researched" | Split into two criteria |
| Overlapping levels | Level 2 "some errors", level 3 "a few errors" | State a qualitative difference, such as whether errors affect meaning |
| Inconsistent features | Level 4 mentions structure, level 3 mentions spelling | Keep the same features across levels |
| Deficit-only lowest level | "Poor" | Describe what level-1 work actually does |

## Where this applies

These faults appear everywhere: in university marking schemes, apprenticeship standards rewritten for local use, bootcamp project rubrics and hackathon judging sheets. Whenever a team disagrees, read the descriptor aloud and ask, "What would I point to in the work to show this?" If nobody can answer, rewrite the descriptor before you argue about the work.`,
          keyTerms: [
            {
              term: "Level descriptor",
              definition: "The text describing what work looks like at one level of one criterion.",
            },
            {
              term: "Double-barrelled criterion",
              definition: "A criterion that combines two separate qualities, such as \"clear and well researched\", so a rater cannot score them separately.",
            },
            {
              term: "Observable language",
              definition: "Wording that describes evidence a rater can point to in the work, rather than qualities assumed to be in the learner's head.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Rewrite one criterion",
            prompt: `Take one criterion from a rubric you use (or the "Documentation" criterion below, if you do not have one).

> Documentation: 4 = Excellent documentation with at least 5 sections. 3 = Good documentation. 2 = Some documentation. 1 = Poor or no documentation.

1. List the faults you can find, using the table in this lesson.
2. Write down what experienced raters actually look for when they judge this criterion.
3. Write the level 3 descriptor first, in observable language.
4. Write levels 4, 2 and 1 so that the same features vary consistently.
5. Explain how you would test the new descriptors before using them.`,
            guidance: `**What a strong answer contains**

- Named faults: for the sample criterion, vague comparatives ("excellent", "good"), counting ("at least 5 sections"), overlapping levels ("some" and "poor") and a deficit-only level 1.
- A list of what raters really value, such as whether a newcomer can install and run the project, and whether non-obvious decisions are explained.
- A level 3 descriptor that a rater could check by pointing at the work.
- Levels that keep the same features and vary their completeness or accuracy, with a level 1 that describes what the work does.
- A test plan: several raters independently score a handful of old samples with the new descriptors and compare.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Identifies at least three faults, writes observable descriptors that vary the same features consistently, and plans a multi-rater test |
| Developing | Improves wording but keeps a count or a vague comparative, or levels vary different features |
| Not yet | Replaces adjectives with other adjectives ("outstanding", "solid") without describing observable features |

**Sample answer outline (Documentation)**

- Faults: comparatives, counting, overlap between 2 and 1, deficit-only level 1.
- Raters look for: install steps that work, a usage example, explanation of non-obvious decisions.
- Level 3: "A newcomer can install and run the project using the README alone; at least one usage example runs as written."
- Level 4: level 3 plus explanations of key design decisions and known limitations.
- Level 2: install steps are present but incomplete or out of date, so a newcomer needs help.
- Level 1: the README describes the project's purpose only; a newcomer cannot run it from the documentation.
- Test: three mentors score six past projects independently and compare.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "Your bootcamp rubric's testing criterion says level 4 is \"10 or more tests\". A learner submits 14 tests that all check the same normal case. Another submits 6 tests covering normal cases, edge cases and errors. Mentors argue about which deserves level 4.",
              prompt: "What should the team do?",
              options: [
                "Give both learners level 4 this time, since each meets part of the intent, and revisit the rubric later",
                "Raise the level 4 threshold to 15 tests, and move level 3 up to 10 tests",
                "Rewrite the descriptor to describe coverage of normal cases, edge cases and expected errors, then rescore both",
                "Follow the rubric as published, give the first learner level 4, and leave the wording alone until the next review of the course",
              ],
              answer: 2,
              feedback: [
                "This avoids conflict but makes level 4 meaningless for this cohort, and the learner with weak tests gets no signal to improve. Deferring the fix leaves the descriptor rewarding volume in the meantime.",
                "A higher count still rewards volume over coverage, and the next learner can simply write 15 shallow tests.",
                "The descriptor now captures what the count was standing in for. Mentors can agree, and learners will aim for coverage instead of volume in later projects.",
                "This is consistent with the wording but rewards the weaker testing. Learners in later cohorts will learn to write many shallow tests.",
              ],
              explain: "Counting descriptors reward the count rather than the quality it was meant to represent. Describe the quality and keep any genuine minimums in a checklist.",
            },
            {
              type: "single",
              prompt: "Which descriptor is written in observable language?",
              options: [
                "\"Shows a strong grasp of instructional writing and a clear sense of how real users will approach the task.\"",
                "\"Each step contains one action, and warnings appear before the step they apply to.\"",
                "\"The writer clearly understands the reader and anticipates where they might get confused.\"",
                "\"A very good guide: clear, well organised and easy to follow from start to finish.\"",
              ],
              answer: 1,
              feedback: [
                "A \"strong grasp\" and a \"clear sense\" are in the writer's head; raters will infer them from different evidence.",
                "Correct. A rater can point to steps and warnings in the work to check it.",
                "Understanding and anticipation are inferred, not observed. Describe what on the page shows them.",
                "These are vague judgements with no features to check. Two raters could each find the guide \"clear\" for different reasons.",
              ],
              explain: "Observable descriptors name features you can point to in the work, which makes them easier for raters to apply consistently.",
            },
          ],
          takeaways: [
            "Describe quality rather than counting; put genuine minimums in a checklist.",
            "Use observable language that names evidence in the work.",
            "Keep the same features across levels and vary their degree or consistency.",
            "Split double-barrelled criteria and describe what level-1 work actually does.",
          ],
        },
        {
          id: "anchor-samples",
          title: "Anchor samples",
          objectives: [
            "Explain why anchor samples make a standard more consistent than descriptors alone",
            "Select typical and boundary anchors for each level of a rubric",
            "Annotate an anchor so that it links features of the work to descriptor language",
          ],
          body: `Even well-written descriptors leave room for interpretation. What counts as "addresses it first" or "covers edge cases"? **Anchor samples** close that gap. An anchor is a real, anonymised piece of work that a team has agreed represents a particular level, with notes explaining why. Descriptors say what a level means; anchors show it.

## Why anchors work

Raters judge new work partly by comparing it with work they have seen before. Without anchors, each rater compares with their own memory, which differs from person to person and shifts over time. Shared anchors give everyone the same reference points. They also help learners, who often understand a standard far better from an example than from a description.

## Typical and boundary anchors

For each level, aim for two kinds of anchor:

- **Typical anchor.** A clear, central example of the level. Most raters place it there quickly.
- **Boundary anchor.** An example close to the line between two levels, with an agreed decision about which side it falls. Boundary anchors are where most of the value lies, because most disagreement happens near boundaries.

A minimum set for a four-level analytic rubric is one anchor per level for each criterion, although one piece of work often serves as an anchor for several criteria. Over time, add boundary anchors from cases that caused disagreement.

## Annotate every anchor

An anchor without notes invites raters to copy the wrong feature. Annotations should:

- quote or point to the specific parts of the work that place it at that level;
- use the **descriptor's language**, so that raters connect the example to the words;
- say why it is **not** at the level above or below.

:::example An annotated boundary anchor
"**Testing, level 3 (boundary with 4).** Tests cover normal and edge cases for all three public functions (lines 10 to 64), meeting level 3. Not level 4: no test checks the error raised for a malformed date, so expected errors are not covered."
:::

## Worked example: building an anchor set

*Fictional case.* After moving to an analytic rubric, Northgate Code School's mentors build anchors for their four capstone criteria.

1. **Gather a pool with consent.** Sofia asks graduates of two earlier cohorts for permission to use their projects as anonymised training material. Twelve agree. She removes names, usernames and personal details from code comments and READMEs.
2. **Score independently.** Four mentors score all twelve projects on each criterion without discussing them.
3. **Sort by agreement.** Where all four mentors agreed, the project becomes a candidate *typical* anchor for that level and criterion. Where they split across a boundary, it becomes a candidate *boundary* anchor.
4. **Discuss the boundaries.** For each split, the mentors read the descriptor aloud, point to evidence and agree a level. One discussion reveals that "edge cases" means different things to different mentors, so they add a definition to the rubric.
5. **Annotate.** Each anchor gets notes in descriptor language, including why it is not one level higher or lower.
6. **Test with a fresh rater and fresh work.** A new mentor, who has not seen the discussion, gets the rubric and annotated anchors. She scores three projects from the pool that were not chosen as anchors. Her scores match the agreed levels on all but one criterion, which prompts a clearer annotation. Asking her to place the anchors themselves would prove nothing, because the annotations give the level away.
7. **Store and date.** The anchors are stored with the rubric version and a review date, because a change to the brief can make an anchor misleading.

## Common mistakes

- **Only an "excellent" example.** Showing only top work tells raters and learners nothing about the boundaries in the middle, where most decisions are made.
- **Anchors chosen by one person.** An anchor reflects the team's standard only if the team agrees on it. One person's favourite example may encode their personal severity.
- **Perfect but atypical anchors.** A project that is excellent in an unusual way misleads raters about what typical level-4 work looks like.
- **Identifiable anchors.** A distinctive project topic, a username in a commit history or a personal anecdote can identify the learner. Anonymise thoroughly and use work only with permission.
- **Never updating.** If the brief changes, old anchors may reward features that no longer matter. Review them on a schedule.

:::warning Anchors for learners are not templates
Sharing anchors with learners helps them understand the standard. Discuss several anchors with different strengths, so learners see the qualities that matter rather than copying the structure of one example.
:::

## Where this applies

An apprenticeship team can keep annotated anchor portfolios for each competency. A university department can use anonymised past essays near each grade boundary in marker training. A coding club can show members two showcase projects and talk about what made each one work. In every case, anchors turn descriptor words into a standard people can see.`,
          keyTerms: [
            {
              term: "Anchor sample",
              definition: "A real, anonymised piece of work agreed by a team to represent a particular level, with notes explaining why.",
            },
            {
              term: "Typical anchor",
              definition: "A clear, central example of a level that most raters place quickly.",
            },
            {
              term: "Boundary anchor",
              definition: "An example close to the line between two levels, with an agreed decision about which side it falls.",
            },
          ],
          exercise: {
            type: "order",
            title: "Build an anchor set",
            prompt: "Put the steps for building an anchor set in order.",
            items: [
              "Gather a pool of past work with permission, and anonymise it",
              "Have several raters score the pool independently",
              "Sort samples into candidate typical anchors (agreement) and boundary anchors (split decisions)",
              "Discuss each boundary case against the descriptors and agree a level",
              "Annotate each anchor in descriptor language, including why it is not a level higher or lower",
              "Have a rater who was not in the discussion use the anchors to score other work, then store them with a version and review date",
            ],
            explain: "Consent and anonymisation come first. Independent scoring reveals which samples are typical and which sit on boundaries. Discussion settles the boundaries, annotation links the work to the descriptors, and a fresh rater scoring work that is not in the set checks that the anchors communicate the standard without the discussion.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A writing programme gives new markers one anchor essay per grade, chosen by the programme director, with no notes. In the first marking round, new markers' grades vary widely on essays near the middle grades.",
              prompt: "What change would most improve consistency?",
              options: [
                "Remove the anchors altogether, and ask markers to rely on the grade descriptors and their own professional judgement",
                "Replace the anchors with a longer and more detailed written description of each grade for markers to work from",
                "Ask the director to choose clearer, more impressive anchor essays that show each grade at its best",
                "Add team-agreed boundary anchors near the middle grades, annotated to say why each is not a grade higher or lower",
              ],
              answer: 3,
              feedback: [
                "Without shared reference points, each marker uses their own memory, which increases variation.",
                "Longer descriptions still leave terms open to interpretation. Without examples near the boundaries, markers will continue to read them differently.",
                "More impressive examples are less typical, which makes the middle grades even harder to place.",
                "New markers can now see where the boundaries sit and why. Middle-grade disagreement is likely to fall, and the annotations teach them to connect work to descriptor language.",
              ],
              explain: "Most disagreement happens near boundaries. Team-agreed, annotated boundary anchors make those boundaries visible.",
            },
            {
              type: "multi",
              prompt: "What should a good anchor annotation include? Select all that apply.",
              options: [
                "Why the work is not at the level above or below",
                "A note of how hard the learner found the task",
                "The descriptor's own language",
                "The learner's name, so raters can ask them questions",
              ],
              answers: [0, 2],
              feedback: [
                "Yes. Explaining the neighbouring levels makes the boundary explicit.",
                "No. Annotations explain the work against the descriptors; the learner's experience of the task is not evidence of its level.",
                "Yes. Using the descriptor's words links the example to the rubric.",
                "No. Anchors must be anonymised, and the learner's permission covers use as training material, not contact from raters.",
              ],
              explain: "Annotations should use descriptor language, point to the parts of the work that place it at the level and explain the neighbouring levels. Anchors must be anonymised and focus on the work, not the learner.",
            },
          ],
          takeaways: [
            "Anchors show what descriptors mean, giving every rater the same reference points.",
            "Include boundary anchors, because most disagreement happens near boundaries.",
            "Annotate anchors in descriptor language, including why they are not a level higher or lower.",
            "Use past work only with permission, anonymise it, and review anchors when the brief changes.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "An apprenticeship provider's rubric criterion for \"Communication\" reads: \"4 = Communicates excellently and professionally. 3 = Communicates well. 2 = Communication is adequate. 1 = Communication is poor.\" Assessors' scores on the same evidence vary by up to two levels.",
            prompt: "What should the provider do first?",
            options: [
              "Hold more meetings where assessors discuss the existing descriptors together until they reach agreement",
              "Reduce the scale to two levels, competent and not yet competent, so there is less room for disagreement",
              "Let each assessor keep their own interpretation, but always use the same assessor for each apprentice so results are consistent",
              "Rewrite the descriptors in observable language, splitting \"excellently and professionally\" into features, and trial them",
            ],
            answer: 3,
            feedback: [
              "Discussion helps, but the descriptors contain only vague comparatives, so agreement reached in the room is likely to fade as assessors return to their own readings.",
              "Two levels may raise agreement, but they lose information that apprentices need, and the vague wording remains.",
              "Apprentices' results would depend on which assessor they were given, which is unfair and hides the inconsistency rather than fixing it.",
              "The descriptors now point to evidence assessors can find, and trialling them with several assessors on past evidence shows whether agreement improves. Discussion will then focus on real boundary cases rather than on what \"well\" means.",
            ],
            explain: "Vague comparatives are a descriptor fault. Fix the descriptors with observable language, then calibrate on real work.",
          },
          {
            type: "scenario",
            scenario: "A coding club wants to judge its end-of-term showcase quickly. Forty projects are judged by volunteers in one evening, and members also want to know what to improve next term.",
            prompt: "Which design best fits both purposes?",
            options: [
              "No rubric: volunteers pick the projects they enjoy most, since the showcase is meant to be fun",
              "A short holistic rubric for awards on the night, plus a single-point rubric mentors complete with members later",
              "A twelve-criterion analytic rubric, completed by every volunteer for every project on the night, to give detailed scores",
              "A checklist of required features that volunteers tick for each project during the evening",
            ],
            answer: 1,
            feedback: [
              "Without shared criteria, awards depend on each volunteer's taste, which members may see as unfair, and members get no feedback.",
              "Volunteers can make fast, consistent award decisions on the night, and members still get feedback they can act on, at a time when mentors can write it properly.",
              "Volunteers would rush through twelve rows for forty projects, so scores would become careless and inconsistent, and the evening would overrun.",
              "A checklist shows whether features are present but says nothing about quality, so it cannot pick award winners or guide improvement.",
            ],
            explain: "Match the format to the purpose. A holistic rubric suits fast overall decisions; a single-point or analytic rubric suits feedback.",
          },
          {
            type: "multi",
            prompt: "Which of these are faults in level descriptors? Select all that apply.",
            options: [
              "\"Uses at least four images\" as the top-level descriptor for visual communication",
              "\"Clear and well researched\" as a single criterion",
              "Level 2 \"some errors\" and level 3 \"a few errors\"",
              "\"Each claim is supported by relevant evidence that the writer explains\"",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes. This counts rather than describing what the images achieve.",
              "Yes. This is double-barrelled: work can be clear but poorly researched.",
              "Yes. \"Some\" and \"a few\" overlap and cannot be told apart reliably.",
              "No. This is an observable quality descriptor.",
            ],
            explain: "Counting, double-barrelled criteria and overlapping levels all make descriptors harder to apply consistently. Observable quality descriptors avoid these faults.",
          },
          {
            type: "single",
            prompt: "Why are boundary anchors especially valuable?",
            options: [
              "They remove the need for detailed level descriptors, because the examples speak for themselves",
              "Raters disagree most near the lines between levels, which these anchors make visible",
              "They show raters what perfect work at each level looks like, so expectations stay high",
              "They are easier to find than typical anchors, so a team can assemble a set quickly",
            ],
            answer: 1,
            feedback: [
              "Anchors complement descriptors; they do not replace them. Without descriptors, raters cannot say why an example sits where it does.",
              "Correct. Typical work is usually easy to place; work near a boundary is where raters diverge.",
              "Anchors should be typical rather than perfect, and boundary anchors deliberately show work that only just reaches a level.",
              "They are often harder to find and require discussion to agree.",
            ],
            explain: "Boundary anchors settle the cases that cause most disagreement, which is why calibration often focuses on them.",
          },
          {
            type: "order",
            prompt: "Put these steps for rewriting a weak criterion in order.",
            items: [
              "List what experienced raters actually look for in this criterion",
              "Split out any separate qualities into their own criteria",
              "Write the expected-standard level first, in observable language",
              "Write the other levels by varying the same features",
              "Test the descriptors by having several raters score past samples",
            ],
            explain: "Start from what raters really value, separate distinct qualities, anchor the expected standard, vary the same features across levels, and test with real samples before using the rubric.",
          },
          {
            type: "fill",
            prompt: "A real, anonymised piece of work that a team has agreed represents a particular rubric level, with notes explaining why, is called an ____ sample.",
            accept: ["anchor", "anchor sample", "exemplar", "anchor paper"],
            explain: "Anchor samples make a standard visible. Annotations link features of the work to the descriptor language.",
          },
        ],
      },
    },
    {
      id: "why-mentors-disagree",
      title: "Why mentors disagree",
      summary: "Recognise the rater effects that pull judgements apart (severity, leniency, central tendency, halo, order and contrast, similarity bias and drift) and reduce them in practice.",
      lessons: [
        {
          id: "severity-leniency-central-tendency",
          title: "Severity, leniency and central tendency",
          objectives: [
            "Identify severity, leniency and central tendency from a small table of scores",
            "Explain why a rater's average alone can hide a problem with their use of the scale",
            "Describe practical steps that reduce each of these effects",
          ],
          body: `When two mentors give the same work different scores, it is tempting to ask who is right. A more useful question is whether the difference is **systematic**. A **rater effect** is a pattern in how someone scores that is not explained by the quality of the work. Rater effects are not character flaws; everyone has them. The aim is to notice them and reduce their influence.

## Three effects about the scale

- **Severity.** A rater consistently scores lower than colleagues for the same work. Severe raters often see themselves as "having high standards".
- **Leniency.** A rater consistently scores higher than colleagues. Lenient raters often want to encourage learners or avoid conflict.
- **Central tendency.** A rater avoids the top and bottom of the scale and places most work in the middle. This often comes from uncertainty: the middle feels safe.

A fourth pattern is plain **inconsistency**: a rater who agrees with colleagues on average but whose scores vary unpredictably from one sample to the next. Systematic effects are often easier to fix than inconsistency, because a predictable pattern can be pointed out and corrected.

## Worked example: reading a score table

*Fictional case.* At Northgate Code School, four mentors independently score the same six capstone projects on the testing criterion (levels 1 to 4). Afterwards, the team agrees a level for each project by discussing the descriptors and anchors. The lead mentor, Sofia, puts the scores in a table.

| Project | Agreed level | Mentor A | Mentor B | Mentor C | Mentor D |
|---|---|---|---|---|---|
| P1 | 4 | 3 | 4 | 3 | 4 |
| P2 | 3 | 2 | 4 | 3 | 3 |
| P3 | 2 | 1 | 3 | 2 | 2 |
| P4 | 1 | 1 | 2 | 2 | 1 |
| P5 | 3 | 2 | 4 | 3 | 3 |
| P6 | 2 | 1 | 3 | 2 | 2 |
| **Average** | **2.5** | **1.67** | **3.33** | **2.5** | **2.5** |

She walks the team through it step by step.

1. **Compare averages.** The agreed levels add up to 15, an average of 2.5. Mentor A's scores add up to 10 (average 1.67), and Mentor B's add up to 20 (average 3.33). Mentor A is severe and Mentor B is lenient, by roughly one level each.
2. **Check the ranking.** Mentors A and B still rank the projects in almost the same order as the agreed levels. Their judgement of *relative* quality is sound; their placement on the scale is shifted. For learners near the pass line, though, a shift of one level decides the result.
3. **Check the spread.** Mentors C and D both average 2.5, exactly matching the agreed levels. But Mentor C only uses levels 2 and 3. P1 (agreed 4) and P4 (agreed 1) both get pulled into the middle. That is central tendency, and the average hides it completely.
4. **Agree actions.** Mentor A rereads the level 3 anchor and notices she has been expecting level 4 features for level 3. Mentor B admits he rounds up "to be encouraging". Mentor C says he avoids level 1 because it feels harsh and level 4 because he is never sure the work is "perfect". The team reminds itself that level 4 describes strong work, not perfect work.

:::key Look at averages and spread
An average shows severity or leniency. A narrow spread shows central tendency. Always look at both, and at how a rater's scores compare sample by sample.
:::

## Reducing these effects

| Effect | Practical counter-measures |
|---|---|
| Severity | Compare with anchors, especially the expected-standard level; read level descriptors as "strong", not "flawless" |
| Leniency | Separate encouragement from scoring: be warm in comments, accurate in levels; remember inflated scores mislead learners |
| Central tendency | Study anchors at the extremes; use an even number of levels; ask "which descriptor fits best?" rather than "is it safe to say 4?" |
| Inconsistency | Score one criterion at a time; return to anchors frequently; slow down on boundary cases |

## Common mistakes

- **Treating one rater as the gold standard.** The most senior mentor may be the most severe. Compare each rater with the team's agreed levels and anchors, not with the boss.
- **Judging a rater by their average alone.** Mentor C above looks perfect on average and still misplaces the strongest and weakest work.
- **Blaming individuals.** Rater effects are normal. Present patterns as data for the team to work on, not as accusations; otherwise mentors become defensive and stop sharing honest scores.
- **Correcting by arithmetic.** Quietly adding a level to every score from a severe mentor treats the symptom. It also fails when the mentor's severity varies by criterion. Fix the shared understanding instead.

## Where this applies

University departments see these patterns when several teaching assistants mark the same assignment. Apprenticeship providers see them between assessors who sign off portfolios. Open-source projects see them when some reviewers approve almost everything and others block almost everything. In each case, a simple table of scores on shared samples is usually enough to make the patterns visible, which is the first step in the calibration process in Module 5.`,
          keyTerms: [
            {
              term: "Rater effect",
              definition: "A systematic pattern in how a person scores work that is not explained by the quality of the work.",
            },
            {
              term: "Severity and leniency",
              definition: "Scoring consistently lower (severity) or higher (leniency) than colleagues for the same work.",
            },
            {
              term: "Central tendency",
              definition: "Avoiding the top and bottom of a scale and placing most work in the middle.",
            },
          ],
          exercise: {
            type: "match",
            title: "Name the pattern",
            prompt: "Match each scoring pattern, observed across many shared samples, to the rater effect it shows.",
            pairs: [
              [
                "Ranks samples in the same order as the team, but about one level lower every time",
                "Severity",
              ],
              [
                "Ranks samples in the same order as the team, but about one level higher every time",
                "Leniency",
              ],
              [
                "Average matches the team, but almost never uses the lowest or highest level",
                "Central tendency",
              ],
              [
                "Average matches the team, but scores are sometimes two levels above and sometimes two below, with no pattern",
                "Inconsistency",
              ],
            ],
            explain: "Severity and leniency shift scores up or down while keeping the order. Central tendency compresses scores towards the middle, which an average hides. Inconsistency shows no systematic direction, only unpredictable differences.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A mentor's scores across ten shared samples have the same average as the team's agreed levels. Looking closer, you see they gave only 2s and 3s, while the agreed levels include three 1s and two 4s. The mentor says, \"My average is spot on, so I'm well calibrated.\"",
              prompt: "What is the most helpful response?",
              options: [
                "Adjust their 3s to 4s and their 2s to 1s in the records until their spread of scores matches the team's",
                "Agree that their average shows they are calibrated, and check their scores again at the end of term",
                "Tell them that their scores show they are too lenient with weaker learners",
                "Show them the samples agreed at levels 1 and 4 beside their scores, and look at those anchors together",
              ],
              answer: 3,
              feedback: [
                "Mechanical adjustment would be wrong for some samples and leaves the mentor's understanding unchanged.",
                "The mentor keeps compressing scores. The strongest learners are under-recognised, and the weakest may pass without the support they need.",
                "Leniency is the wrong diagnosis: some of their scores are too low (the 4s scored as 3s). A wrong label makes the mentor less likely to trust the process.",
                "The mentor sees concrete cases where the strongest and weakest work was pulled to the middle, and the anchors give them a reference for the extremes. They are likely to use the full scale next time.",
              ],
              explain: "Central tendency hides behind an accurate average. Looking at the extremes alongside anchors is the most direct way to correct it.",
            },
            {
              type: "single",
              prompt: "A severe rater ranks work in the same order as colleagues but one level lower. Why does this still matter?",
              options: [
                "It means the rater's judgement of quality cannot be relied on for any learner",
                "It only matters if the rater is new to the team and still learning the rubric",
                "It does not matter much, because the ranking of the work is still correct",
                "For learners near a boundary, a one-level shift changes the outcome",
              ],
              answer: 3,
              feedback: [
                "Their judgement of relative quality may be sound; the problem is where they place work on the scale.",
                "Experienced raters can be severe too, sometimes more so.",
                "Rankings matter less than levels when results depend on meeting a standard.",
                "Correct. Decisions are made against fixed levels, so a shift changes results for learners near a pass line or grade boundary.",
              ],
              explain: "Severity and leniency shift placements on the scale. Where decisions depend on levels, that shift affects learners.",
            },
          ],
          takeaways: [
            "Rater effects are normal, systematic patterns; the aim is to notice and reduce them.",
            "Severity and leniency shift scores; central tendency compresses them; inconsistency scatters them.",
            "Look at averages and spread together, sample by sample.",
            "Fix shared understanding with anchors, not by adjusting scores arithmetically.",
          ],
        },
        {
          id: "halo-order-similarity",
          title: "Halo, order and contrast, and similarity bias",
          objectives: [
            "Recognise halo effects, order and contrast effects, and similarity bias in scoring",
            "Explain how knowing the learner can distort judgements of their work",
            "Plan scoring procedures that reduce these effects",
          ],
          body: `The effects in the previous lesson concern how raters use the scale. The effects in this lesson concern **what raters let into their judgement**: a strong first impression, the piece they marked just before, or a feeling that the work is "the way I would do it".

## The halo effect

The **halo effect** is letting one strong impression spread to unrelated judgements. In scoring, it shows up in two ways:

- **Within a piece of work.** A polished interface makes a reviewer score the code quality higher; a spelling mistake in the first line makes a marker score the argument lower. With an analytic rubric, the scores on different criteria move together more than the work justifies.
- **Across time, from the learner.** Knowing that a learner did excellent work before, or that they struggled, shapes how you read their new work. This is sometimes called an expectation effect.

## Order and contrast effects

The same piece of work can look different depending on what you read just before it.

- **Contrast effect.** After a very weak piece, an average one looks good; after an outstanding one, the same average piece looks weak.
- **Order effects.** Raters may be stricter or more generous at the start of a session than at the end, as they settle into the task or tire.

## Similarity bias

**Similarity bias** is favouring work, or people, that resemble yourself. A reviewer who prefers a particular coding style may score code written that way as higher quality, even when the rubric is neutral about style. A tutor may respond more warmly to an essay written in the academic voice they were trained in, and less warmly to an equally strong argument written in a different, legitimate style. Similarity bias can also follow social lines, such as shared background, accent or first language, which makes it an equity issue as well as a consistency issue.

## Worked example: an open-source review panel

*Fictional case.* Tidepool, the open-source charting library, runs a twice-yearly mentoring programme. Applicants submit a small contribution, and three volunteer reviewers score each one on correctness, code clarity and communication. After the last round, the mentoring lead, Ruth, notices two patterns:

1. **Scores move together.** Contributions with a well-written pull request description score high on *all three* criteria, even when the code had clear defects.
2. **Familiar names score higher.** Contributors who had chatted with reviewers on the project forum scored higher than contributors nobody knew.

Ruth changes the procedure for the next round:

1. **Anonymise.** Submissions are stripped of usernames and forum links before review.
2. **Score criterion by criterion.** Reviewers score correctness for all submissions first, then clarity for all, then communication. This stops the description's quality from colouring the code scores.
3. **Randomise order.** Each reviewer gets the submissions in a different order, so no submission always follows a particularly strong or weak one.
4. **Compare with anchors, not with the last piece.** Reviewers keep two anchors per criterion open and check new work against them.
5. **Name the style rule.** The rubric now states that any consistent, readable style is acceptable, which reduces similarity bias towards reviewers' own habits.

In the next round, the scores for the three criteria vary more independently, which suggests reviewers are judging each one on its own evidence.

## Common mistakes

- **Believing awareness is enough.** Knowing about the halo effect does not make you immune. Procedures such as anonymising and scoring criterion by criterion work better than good intentions.
- **Anonymising badly.** Removing a name but leaving a distinctive project topic, a username in the commit history or a personal story still reveals the learner. Check what identifies people in your context.
- **Treating style preferences as standards.** If a preference is not in the rubric, it should not affect the score. If the team believes it matters, add it to the rubric openly so learners know.
- **Scoring in submission order.** The earliest submissions are scored when you are fresh, and their order is not random. Shuffle the pile.

:::note When you cannot anonymise
Mentors often know whose work they are reading, for example in a live code review or a small apprenticeship cohort. Then rely more on criterion-by-criterion scoring, anchors and second marking of a sample, and ask yourself: "Would I give this score if someone I did not know had written it?"
:::

## Where this applies

University marking teams often mark anonymously for exactly these reasons. Hiring panels that use work samples face the same effects. In a coding bootcamp, mentors who have coached a learner all term are the people most at risk of expectation effects when scoring that learner's final project, so a second, independent score is especially valuable there.`,
          keyTerms: [
            {
              term: "Halo effect",
              definition: "Letting one strong impression raise or lower judgements of unrelated criteria.",
            },
            {
              term: "Contrast effect",
              definition: "Judging a piece of work relative to the piece just before it, rather than against the standard.",
            },
            {
              term: "Similarity bias",
              definition: "Favouring work or people that resemble yourself, such as your own style or background.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Spot the effect",
            prompt: "Sort each situation by the rater effect it mainly shows.",
            categories: ["Halo effect", "Order or contrast effect", "Similarity bias"],
            items: [
              {
                text: "A marker scores an essay's argument lower after spotting three typos on the first page",
                category: "Halo effect",
              },
              {
                text: "A reviewer scores a solid project as weak because the previous project was outstanding",
                category: "Order or contrast effect",
              },
              {
                text: "A reviewer scores code higher because it uses the same naming conventions they use, though the rubric does not mention naming style",
                category: "Similarity bias",
              },
              {
                text: "A mentor gives high scores on every criterion to a learner who was the strongest in the cohort last term",
                category: "Halo effect",
              },
              {
                text: "Scores late in a long marking session are noticeably harsher than scores early in it",
                category: "Order or contrast effect",
              },
              {
                text: "A tutor responds more warmly to essays written in the academic register they were trained in than to equally strong essays in a different, legitimate style",
                category: "Similarity bias",
              },
            ],
            explain: "Halo effects spread one impression, from the work or the learner, to other judgements. Order and contrast effects come from what was scored before or when. Similarity bias favours work that resembles the rater's own preferences or background.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You and two other mentors score twenty capstone projects with an analytic rubric. You notice that each project's scores on design, code quality and testing are almost always the same level, even though the projects vary a lot.",
              prompt: "What change to the scoring procedure would best reduce the likely cause?",
              options: [
                "Score one criterion across all twenty projects, with its anchors open, before moving to the next",
                "Score each project in one sitting, all criteria at once, to get a complete picture of the work",
                "Ask mentors to score more quickly so first impressions dominate less",
                "Add more criteria to the rubric, and ask mentors to spend longer on each project before they score it",
              ],
              answer: 0,
              feedback: [
                "Each criterion is now judged on its own evidence, against its own anchors, so a strong impression on one criterion is less likely to carry over. You should see scores varying more independently.",
                "This is the procedure most likely to produce halo effects, because the overall impression forms first and colours every criterion.",
                "Speed increases reliance on first impressions rather than reducing it.",
                "More criteria add work but do not stop one impression spreading across them.",
              ],
              explain: "Scores that move together suggest a halo effect. Scoring criterion by criterion across all samples is one of the most effective counter-measures.",
            },
            {
              type: "single",
              prompt: "Which procedure most directly reduces contrast effects?",
              options: [
                "Comparing each piece with anchors, not with the piece scored before",
                "Telling raters about contrast effects at the start of each marking session",
                "Scoring work in the order it was submitted, rather than in a random order",
                "Scoring all the strongest work first, so the standard is set early",
              ],
              answer: 0,
              feedback: [
                "Correct. Anchors are a fixed reference, so the previous piece matters less.",
                "Awareness helps a little, but procedures work better than intentions.",
                "Submission order is not random and does nothing to stop comparison with the previous piece.",
                "This would make the contrast effect worse for the work that follows.",
              ],
              explain: "Contrast effects come from comparing with the last piece. Fixed reference points such as anchors reduce them.",
            },
            {
              type: "multi",
              prompt: "Which steps help reduce similarity bias? Select all that apply.",
              options: [
                "Ask raters to trust their first impression of a submission's style",
                "Anonymise work where possible",
                "State in the rubric which style choices are acceptable",
                "Assign each learner to the mentor most like them",
              ],
              answers: [1, 2],
              feedback: [
                "No. First impressions of style are exactly where similarity bias enters; explicit rules and independent checks work better.",
                "Yes. Anonymising reduces bias based on who the learner is.",
                "Yes. An explicit style rule stops personal preferences acting as hidden criteria.",
                "No. This could increase similarity bias by building it into the allocation.",
              ],
              explain: "Similarity bias is reduced by making acceptable variation explicit, removing identifying information and checking scores with a second rater from a different background or style.",
            },
          ],
          takeaways: [
            "Halo effects spread one impression, from the work or the learner, across unrelated judgements.",
            "Contrast and order effects come from what you scored before and when you scored it.",
            "Similarity bias favours work like your own and can become an equity issue.",
            "Procedures such as anonymising, scoring criterion by criterion and randomising order work better than awareness alone.",
          ],
        },
        {
          id: "rater-drift",
          title: "Drift over time",
          objectives: [
            "Distinguish individual drift from group drift",
            "Use control samples to detect drift during and between marking sessions",
            "Plan routines that keep a team's standard stable over a marking period",
          ],
          body: `A team can agree a standard on Monday and apply a different one by Friday without anyone noticing. **Rater drift** is a gradual change in how the same criteria are applied over time. Because it is gradual, drift is invisible from inside: each judgement seems consistent with the one before.

## Individual and group drift

- **Individual drift.** One rater's standard moves. Common causes are fatigue (scores become harsher or more careless late in a session), adaptation (after many weak pieces, a mediocre one starts to look good) and memory (the anchors studied at the start fade).
- **Group drift.** The whole team's standard moves together. This happens when a strong cohort raises everyone's expectations, when a team informally reinterprets a descriptor ("we've started reading 'tested' as 'unit tested'") or when new mentors learn the standard from colleagues rather than from the anchors.

Group drift is harder to see than individual drift, because the team still agrees. High agreement tells you raters are consistent *with each other*, not that they are consistent *with the standard*.

## Detecting drift with control samples

The simplest detection tool is a **control sample**: a piece of work whose level has already been agreed, mixed into the marking without being labelled. The raters being checked must not have seen it before. If they remember an anchor or a sample they discussed, their score tests memory, not their standard.

- **During a session**, include one or two control samples in each batch. If a rater scores a known level 3 as a 2 late in the day, that is a signal to take a break or re-read the anchors.
- **Between sessions**, rescore a few samples from an earlier session. If today's scores differ from the earlier ones, the standard has moved.
- **Across terms**, have the team score a few pieces from last year with their agreed levels hidden. If the team now places a level 3 piece at level 2, the team has drifted, or the piece no longer fits the brief. Either way, it needs discussion. A match proves less if raters remember the piece.

## Worked example: three weeks of lab reports

*Fictional case.* At Halden University, six teaching assistants mark 300 first-year computing lab reports over three weeks, using a four-level analytic rubric. The module convenor, Dr Okafor, plans for drift from the start.

1. **Before marking.** All six mark the same five reports independently, discuss them against the anchors, and record agreed levels. Separately, Dr Okafor and two experienced markers agree levels for five other reports that the assistants have not seen. These become the control samples.
2. **During marking.** Each assistant has 50 reports, in five batches of ten. One control sample is added to each batch, not labelled, and nobody gets the same one twice. Assistants record how long they have been marking when they score each batch.
3. **Week 1 check.** One assistant, Lucas, scores a control sample agreed at level 3 as level 2 at the end of a four-hour session, and another agreed at level 3 correctly at the start of the next. He switches to two-hour sessions with a break.
4. **Week 2 check.** All six assistants score the "analysis" criterion of two controls one level higher than agreed. In discussion, they realise that after many reports with no analysis at all, any analysis has started to look good. They re-read the level 2 and 3 anchors and rescore the week 2 reports on that criterion.
5. **After marking.** Each assistant rescores five reports from their first batch. Scores mostly match, and the changes that do appear are recorded in the calibration log.

## Common mistakes

- **Calibrating once and assuming it lasts.** A single calibration at the start of a long marking period controls the start, not the end.
- **Treating high agreement as proof of accuracy.** A team can drift together. Check against unfamiliar work with agreed levels, not just against each other.
- **Using a control that raters remember.** An anchor they have studied, or a sample they discussed, will look stable even if their standard has moved.
- **Ignoring fatigue.** Long sessions are a predictable cause of drift. Plan breaks and shorter sessions rather than relying on willpower.
- **Changing the standard silently.** Sometimes a team rightly decides that a descriptor needs reinterpreting. That is a decision, not drift, but only if it is discussed, recorded in the log and applied to all work, including work already marked.

:::tip Drift has a direction
When you detect drift, ask which way it went and why. Harsher late in a session points to fatigue. More generous after weak work points to adaptation. A whole-team shift points to an informal reinterpretation that needs to be discussed openly.
:::

## Where this applies

Drift matters wherever judgements are spread over time: apprenticeship assessors who sign off portfolios all year, bootcamp mentors who score projects cohort after cohort, and code reviewers whose standards loosen during a release rush. Control samples, short sessions and periodic re-anchoring are cheap compared with the cost of results that depend on *when* a learner's work happened to be marked. Module 8 returns to drift as part of an ongoing quality programme.`,
          keyTerms: [
            {
              term: "Rater drift",
              definition: "A gradual change over time in how a rater, or a whole team, applies the same criteria.",
            },
            {
              term: "Group drift",
              definition: "A shift in the whole team's standard that is hidden because raters still agree with each other.",
            },
            {
              term: "Control sample",
              definition: "A piece of work with an agreed level that raters have not seen before, mixed unlabelled into marking to check whether their standards have moved.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Your rater profile and safeguards",
            prompt: `Think honestly about how you score or judge learners' work.

1. Which rater effects from this module are you most likely to show, and in what circumstances? Consider severity or leniency, central tendency, halo, contrast, similarity bias and drift.
2. What evidence do you have, or could you collect, to check? (For example, compare your scores with colleagues', or rescore your own earlier work.)
3. For your two most likely effects, describe a specific procedure you will use next time you score work.
4. Describe one way your team could detect group drift over the next term.`,
            guidance: `**What a strong answer contains**

- Specific, plausible effects linked to circumstances ("I'm more lenient with learners I have mentored for a long time"; "I get harsher after two hours"), not a generic list.
- A real source of evidence, or a concrete plan to gather it, such as rescoring five earlier pieces blind or comparing scores on shared samples.
- Procedures that match the effects: criterion-by-criterion scoring for halo, anchors at the extremes for central tendency, breaks and control samples for drift, anonymising or second marking for expectation and similarity effects.
- A team-level drift check that compares against work with fixed, agreed levels that raters do not already know, not just against each other.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Names specific effects and circumstances, identifies evidence, matches each effect to a procedure, and proposes a team drift check against agreed levels |
| Developing | Names effects but gives generic safeguards ("be more careful"), or relies only on peer agreement to detect drift |
| Not yet | Claims to have no rater effects, or lists effects without safeguards |

**Sample answer outline (apprenticeship assessor)**

- Likely effects: expectation effects with apprentices I have visited many times; harsher scoring at the end of long sign-off days.
- Evidence: rescore three portfolios I signed off last quarter without looking at my original decisions; compare with a colleague's second marking.
- Procedures: second marking of a sample for apprentices I have known longest; no more than three portfolios per session, with an anchor review at the start of each.
- Team drift check: each quarter, all assessors score two unlabelled portfolios they have not seen before. The quality lead and an assessor from another team have already agreed the levels, and we compare.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "Your team of five mentors scores projects all term. Agreement between mentors has stayed high. In a term review, the team scores last term's level 3 anchor and every mentor places it at level 2.",
              prompt: "What is the most likely explanation, and what should you do?",
              options: [
                "Shared drift, or the anchor no longer fits the brief; decide which, record it and recalibrate on anchors",
                "Nothing needs to change, because agreement between mentors has stayed high all term",
                "The anchor itself is at fault; replace it with a current level 3 project and leave the team's scoring as it is",
                "One mentor has influenced the others over the term; identify who it is and retrain them",
              ],
              answer: 0,
              feedback: [
                "You treat the result as a signal of group drift and check both possibilities. Whatever you decide, the decision is recorded and applied consistently, and the team's standard is tied back to fixed references.",
                "Agreement among mentors does not show the standard is stable. Learners this term may have been held to a different standard from last term's.",
                "High agreement shows mentors agree with each other, not with the standard. Replacing the anchor without discussion may lock in an unintended shift.",
                "Drift is usually gradual and shared, not one person's fault. Looking for someone to blame makes mentors defensive.",
              ],
              explain: "Group drift hides behind high agreement. Scoring work with a fixed, agreed level is how you detect it, and the response is a recorded team decision.",
            },
            {
              type: "single",
              prompt: "What is a control sample?",
              options: [
                "A task that every learner must complete as the basis for comparing results between groups",
                "The first piece of work each rater scores in a session, used to warm up before the real marking",
                "A piece of work marked by the most senior rater only, which then serves as the reference score",
                "A piece of work with an agreed level, mixed unlabelled into marking to detect drift",
              ],
              answer: 3,
              feedback: [
                "This describes a common task, not a control sample.",
                "The first piece has no agreed level, so it cannot reveal drift.",
                "A single senior rater's score is not an agreed level, and seniority does not guarantee accuracy.",
                "Correct. Because its level is already agreed, a different score signals drift.",
              ],
              explain: "Control samples are pieces of work with agreed levels, unfamiliar to the raters being checked, used to check whether raters' standards have moved during or between sessions.",
            },
          ],
          takeaways: [
            "Drift is gradual and invisible from inside, so plan to detect it.",
            "Group drift hides behind high agreement; check against work with fixed, agreed levels.",
            "Use control samples that raters have not seen, shorter sessions and rescoring to catch drift early.",
            "A deliberate reinterpretation is a decision, not drift, if it is discussed, recorded and applied to all work.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Two mentors, Ama and Ben, score the same eight projects. Ama's scores are exactly one level below Ben's on every project. Ben says Ama is too harsh; Ama says Ben is too generous.",
            prompt: "What is the best way to settle it?",
            options: [
              "Average their scores for every project, so each mentor's view counts equally",
              "Accept Ben's scores for all eight projects, and ask Ama to add a level to everything she marks from now on",
              "Accept Ama's scores, since high standards protect quality and the reputation of the programme",
              "Compare both sets with the agreed anchors and descriptors, and discuss where each departs from them",
            ],
            answer: 3,
            feedback: [
              "Averaging hides the disagreement and may still be wrong for many projects. Neither mentor learns anything.",
              "Choosing the lenient scores may pass learners who have not met the standard, and Ama's concerns are never examined.",
              "Choosing the severe scores may fail learners who have met the standard, and Ben's concerns are never examined.",
              "The question becomes which placement matches the shared standard, not whose view wins. One or both mentors are likely to adjust, and you may find a descriptor that needs clarifying.",
            ],
            explain: "A consistent one-level gap shows severity, leniency or both. The anchors and descriptors, not either rater, are the reference.",
          },
          {
            type: "scenario",
            scenario: "A university marking team finds that essays marked on Friday afternoons receive lower marks than those marked earlier in the week, even though essays were allocated randomly.",
            prompt: "What should the team change first?",
            options: [
              "Shorten sessions, add breaks and put an unlabelled control essay in each batch",
              "Add a fixed number of marks to every Friday essay until the averages match across the week",
              "Ask markers to be more generous on Fridays to balance out the difference in marks",
              "Stop marking on Fridays and spread the work across the other four days",
            ],
            answer: 0,
            feedback: [
              "The likely cause, fatigue over long sessions, is addressed, and control essays let a marker whose standard shifts notice, stop and re-anchor. The pattern should shrink across the week, not just on Fridays.",
              "A fixed adjustment assumes every Friday essay was under-marked by the same amount, which is unlikely, and hides the cause.",
              "Asking for generosity replaces one bias with another and does not tie marks back to the standard.",
              "This moves the problem rather than fixing it: fatigue will appear on whichever day becomes the last.",
            ],
            explain: "Scores that shift with time point to drift, often from fatigue. Shorter sessions and control samples address the cause and make drift visible.",
          },
          {
            type: "multi",
            prompt: "Which procedures reduce halo effects? Select all that apply.",
            options: [
              "Reading the whole piece and forming an overall impression before scoring any criterion",
              "Checking each criterion against its own anchors",
              "Anonymising work so raters do not know the learner's previous results",
              "Scoring one criterion across all samples before moving to the next",
            ],
            answers: [1, 2, 3],
            feedback: [
              "No. Forming an overall impression first is what lets it spread across criteria.",
              "Yes. Criterion-specific anchors keep the judgement tied to that criterion.",
              "Yes. This reduces expectation effects based on the learner's history.",
              "Yes. Each criterion is judged on its own evidence.",
            ],
            explain: "Halo effects spread an overall or prior impression across criteria. Separating criteria, anonymising and using criterion-specific anchors all reduce them.",
          },
          {
            type: "single",
            prompt: "A mentor's average score matches the team's agreed levels exactly. Which effect could still be present without changing the average?",
            options: [
              "Leniency",
              "Central tendency",
              "Severity",
              "None, because a matching average rules out rater effects",
            ],
            answer: 1,
            feedback: [
              "Leniency would raise the average.",
              "Correct. Pulling high and low scores towards the middle can leave the average unchanged.",
              "Severity would lower the average.",
              "A matching average can hide central tendency and inconsistency.",
            ],
            explain: "Averages reveal severity and leniency but not central tendency or inconsistency. Check the spread and sample-by-sample differences too.",
          },
          {
            type: "fill",
            prompt: "Favouring work that resembles your own style or background, when the rubric does not require it, is called ____ bias.",
            accept: ["similarity", "similar-to-me", "similar to me", "affinity", "similarity bias"],
            explain: "Similarity bias lets personal preferences or shared background act as hidden criteria, which affects both consistency and fairness.",
          },
          {
            type: "short",
            prompt: "A colleague argues: \"We don't need to recalibrate mid-term. Our agreement scores have stayed high all term.\" In three or four sentences, explain what this argument misses and what you would do.",
            modelAnswer: "High agreement shows that mentors are consistent with each other, not that they are still applying the original standard. A whole team can drift together, for example by informally reinterpreting a descriptor or adapting to a strong or weak cohort. To check, I would have the team score a few unlabelled control samples they have not seen before, and compare with the agreed levels. If the team has shifted, we would discuss why, record the decision and recalibrate.",
            keyPoints: [
              "Agreement measures consistency between raters, not accuracy against the standard",
              "Group drift can happen while agreement stays high",
              "Check against unfamiliar control samples with agreed levels",
              "Discuss and record any shift, then recalibrate",
            ],
          },
        ],
      },
    },
    {
      id: "calibration-and-agreement",
      title: "Running calibration sessions and measuring agreement",
      summary: "Facilitate a calibration session from independent scoring to a recorded log, and measure agreement with exact agreement, adjacent agreement and Cohen's kappa.",
      lessons: [
        {
          id: "calibration-protocol",
          title: "A calibration protocol",
          objectives: [
            "Sequence the steps of a calibration session from preparation to the calibration log",
            "Explain why independent, blind scoring and a simultaneous reveal come before discussion",
            "Facilitate discussion of disagreements so that it refers to evidence and criteria",
          ],
          body: `**Calibration** is a structured process in which raters score the same work independently, compare their judgements, discuss the differences against the criteria and agree a shared standard. It is also powerful mentor training, because it trains judgement on real work.

## The protocol

1. **Prepare.** Choose six to ten anonymised samples that cover the full range, including at least two that you expect to sit near a boundary. Send out the rubric and anchors in advance. Decide who facilitates; ideally this person does not score, or scores but speaks last.
2. **Score independently and blind.** Each rater scores every sample alone, without seeing others' scores, and writes a one-line reason per score that points to evidence in the work.
3. **Reveal simultaneously.** Everyone shows their scores at the same moment: cards held up together, or a shared sheet unlocked at once. If people announce scores one by one, later speakers drift towards earlier ones, especially towards senior colleagues.
4. **Measure agreement.** Count exact and adjacent agreement before discussion (next lesson). This gives you a "before" figure.
5. **Discuss the largest disagreements first.** Time is limited, so start with samples where scores are two or more levels apart. Each rater points to evidence in the work and the descriptor phrase it matches. The facilitator keeps asking, "Where in the work? Which words in the descriptor?"
6. **Agree the level and any clarification.** Settle each discussed sample on a level. If the disagreement came from an unclear descriptor, agree a clarification. If the sample is a good example of a boundary, make it an anchor.
7. **Rescore.** Score a fresh set of comparable samples independently, or rescore the undiscussed ones, and measure agreement again for an "after" figure.
8. **Record in the calibration log.** Write down every decision before people leave.

## The calibration log

The log turns a conversation into a standard that people who were not in the room can use. A simple table works:

| Sample | Initial scores | Agreed level | Evidence and reason | Rubric clarification | Action |
|---|---|---|---|---|---|
| S4, testing | 2, 3, 3, 4 | 3 | Normal and edge cases tested; no error cases | "Edge cases" means boundary and empty inputs, not errors | Add S4 as boundary anchor 3/4 |

Include a short list of open questions marked "to be confirmed", with a named owner, so that unresolved issues do not quietly disappear.

## Worked example: an assessors' calibration session

*Fictional case.* Brightwater Training's five apprenticeship assessors calibrate each quarter. The quality lead, Femi, facilitates and does not score.

**Preparation.** Femi selects eight anonymised portfolio extracts for the "testing and quality" competency, including two likely boundary cases.

**Independent scoring.** Assessors score the extracts beforehand in private spreadsheets, with a reason per score.

**Reveal and measure.** At the meeting, Femi reveals all scores at once. Across the ten pairs of assessors, exact agreement is low on two extracts in particular: E3 has scores from 1 to 3, and E6 has scores of 2, 2, 3, 4 and 4.

**Discussion.** Femi starts with E3. One assessor gave a 1 because the apprentice "only described testing"; another gave a 3 because the extract includes a screenshot of a test run. Femi asks both to point to the descriptor. Level 3 requires evidence of tests the apprentice *wrote*; the screenshot shows tests written by a colleague. The group agrees level 1, and adds a clarification: "Evidence must show the apprentice's own work, for example their name on the commit or a manager's statement."

On E6, the senior assessor speaks first and says "obviously a 4". Femi steps in: "Let's hear the reasons for the 2s first." The reasons reveal that the 4s were rewarding the quantity of tests rather than the quality the descriptor names. The group agrees level 3.

**Rescore and log.** Assessors score four new extracts independently. Agreement is higher than in the first round. Femi records both decisions, the clarification and an open question ("Does a pair-programmed test count as the apprentice's own work? To be confirmed with the awarding body; owner: Femi").

## Common mistakes

- **Discussing before scoring.** If raters talk first, you measure the group's ability to agree with each other in the moment, not their independent judgement.
- **Sequential reveal.** Announcing scores one at a time anchors everyone on the first, often the most senior, voice.
- **Arguing from impressions.** "It just feels like a 3" cannot be resolved. Insist on evidence and descriptor wording.
- **Splitting the difference.** Agreeing a 3 because scores were 2 and 4 avoids the discussion and teaches nothing. Decide from the evidence, which may well point to 2 or 4.
- **No log.** Without a record, the same arguments return next term.

## Where this applies

Writing centres use calibration to align tutors' advice before term. Bootcamps calibrate mentors before each capstone round. Open-source projects can calibrate reviewers on a handful of past pull requests. The protocol is the same; only the samples change.`,
          keyTerms: [
            {
              term: "Calibration",
              definition: "A structured process of independent scoring, comparison, discussion against criteria and agreement of a shared standard.",
            },
            {
              term: "Simultaneous reveal",
              definition: "Showing all raters' scores at the same moment, so that no one is anchored by earlier speakers.",
            },
            {
              term: "Calibration log",
              definition: "A written record of agreed levels, reasons, rubric clarifications, new anchors and open questions.",
            },
          ],
          exercise: {
            type: "order",
            title: "Sequence the calibration session",
            prompt: "Put the steps of a calibration session in order.",
            items: [
              "Prepare anonymised samples covering the full range, plus the rubric and anchors",
              "Each rater scores every sample independently, with a reason pointing to evidence",
              "Reveal all scores simultaneously",
              "Measure agreement from the revealed scores, before discussion",
              "Discuss the largest disagreements first, with reference to evidence and descriptors",
              "Agree levels, clarifications and new anchors",
              "Rescore comparable samples independently and measure agreement again",
              "Record decisions and open questions in the calibration log",
            ],
            explain: "Independent scoring and a simultaneous reveal protect each rater's own judgement. Measuring before discussion gives a baseline. Discussing the largest gaps first uses time well. Rescoring shows whether discussion changed anything, and the log carries the decisions to people who were not there.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You facilitate a calibration meeting. After the simultaneous reveal, the most experienced mentor immediately says, \"Sample 5 is clearly a level 4; anyone who gave less missed the point.\" Two newer mentors who scored it 2 look down at their notes.",
              prompt: "What should you do?",
              options: [
                "Tell the experienced mentor they are being unfair to colleagues and ask them to hold back for the moment",
                "Record level 4, the view of the most experienced mentor in the team, and move straight on to the next sample",
                "Thank them, then ask those who scored 2 to give their evidence first, before hearing the case for 4",
                "Ask everyone to vote again by a show of hands, now that they have heard the strongest argument",
              ],
              answer: 2,
              feedback: [
                "Publicly criticising a colleague raises tension and makes everyone more guarded, which undermines honest discussion.",
                "The newer mentors learn that seniority settles disagreements, so they will defer next time and their independent judgement is lost. If the senior mentor is severe or lenient, that becomes the team standard.",
                "The newer mentors get space to give evidence and descriptor wording before being swayed, and the discussion moves to the work. Either the 2s reveal something the 4s missed, or they learn exactly why it is a 4. Either way, everyone's judgement improves.",
                "A public show of hands straight after a forceful statement will mostly measure the senior mentor's influence, not the evidence.",
              ],
              explain: "Seniority and confidence can anchor a group. Hearing lower-status or minority views first, and insisting on evidence, protects the value of independent judgement.",
            },
            {
              type: "single",
              prompt: "Why should raters score samples independently before any discussion?",
              options: [
                "So the scores show each rater's own judgement and where real disagreements lie",
                "To make the session run faster, with less time spent talking",
                "To give raters a chance to check their scores against the anchors and copy the closest one",
                "To help the facilitator identify the weakest rater in the team and offer them support",
              ],
              answer: 0,
              feedback: [
                "Correct. Independent scores reveal genuine differences in judgement, which is what calibration needs to work on.",
                "Independent scoring may lengthen preparation; its purpose is honest evidence of disagreement.",
                "Anchors are references to compare with, not answers to copy.",
                "Calibration is not a test of individuals; using it that way makes raters defensive.",
              ],
              explain: "Discussion before scoring hides disagreement. Independent scores give a true picture of how differently raters apply the rubric.",
            },
            {
              type: "multi",
              prompt: "Which entries belong in a calibration log? Select all that apply.",
              options: [
                "Clarifications agreed for unclear descriptors",
                "The names of raters who were furthest from the agreed level",
                "Open questions marked \"to be confirmed\", with an owner",
                "The agreed level for each discussed sample and the evidence behind it",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Yes. Clarifications change how the rubric is read, so they must be recorded.",
                "No. Naming individuals turns the log into a league table and discourages honest independent scoring.",
                "Yes. Open questions with owners stop unresolved issues from disappearing.",
                "Yes. Levels with reasons let others apply the same decision.",
              ],
              explain: "The log records decisions and reasons, rubric clarifications, new anchors and open questions, not individual performance.",
            },
          ],
          takeaways: [
            "Calibrate by scoring independently, revealing simultaneously and then discussing against evidence and descriptors.",
            "Start with the largest disagreements, and never split the difference.",
            "Measure agreement before and after, and rescore to see whether discussion helped.",
            "Record decisions, clarifications, anchors and open questions in a calibration log.",
          ],
        },
        {
          id: "exact-adjacent-agreement",
          title: "Exact and adjacent agreement",
          objectives: [
            "Calculate exact and adjacent agreement for two raters",
            "Calculate average pairwise agreement for three or more raters",
            "Explain the limits of percentage agreement, including chance and small samples",
          ],
          body: `After a calibration session, the team wants to know: did it work? The simplest answer comes from **percentage agreement**. It is easy to calculate and explain, which is why most mentor teams start here.

## Two definitions

- **Exact agreement** is the percentage of samples that two raters placed at exactly the same level.
- **Adjacent agreement** is used in two ways in different sources. In this course it means the percentage of samples placed **within one level of each other, including exact matches**. Some sources instead report "adjacent" as off by exactly one level and add exact agreement separately. Whatever your team uses, write the definition in your calibration log.

## Worked example: two mentors, ten samples

*Fictional case.* Two writing centre tutors at Halden University, Daniel and Priya, score ten anonymised essay paragraphs on a four-level "use of evidence" criterion before their calibration session.

| Sample | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Daniel | 3 | 2 | 4 | 1 | 3 | 2 | 3 | 4 | 2 | 1 |
| Priya | 3 | 3 | 4 | 2 | 3 | 4 | 2 | 4 | 2 | 3 |
| Difference | 0 | 1 | 0 | 1 | 0 | 2 | 1 | 0 | 0 | 2 |

Step by step:

1. **Find the differences.** Subtract one score from the other and ignore the sign (bottom row).
2. **Count exact matches.** Samples 1, 3, 5, 8 and 9 have a difference of 0. That is 5 out of 10.
3. **Exact agreement** = 5 ÷ 10 = 0.5, or **50%**.
4. **Count differences of one.** Samples 2, 4 and 7. That is 3.
5. **Adjacent agreement** = (5 + 3) ÷ 10 = 8 ÷ 10, or **80%**.
6. **Note the discrepancies.** Samples 6 and 10 are two levels apart. These are the first samples to discuss.

## Three or more raters

With more than two raters, compare every **pair** and pool the comparisons. Three raters form three pairs (A–B, A–C, B–C), so six samples give 3 × 6 = 18 comparisons per criterion. Here are three mentors' levels, in the order A, B, C:

| Sample | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Testing | 3, 3, 3 | 2, 2, 2 | 4, 4, 4 | 2, 2, 3 | 1, 2, 2 | 1, 3, 3 |
| Clarity | 2, 2, 2 | 3, 3, 2 | 4, 3, 3 | 1, 1, 1 | 2, 3, 4 | 3, 3, 3 |
| Total difference | 0 | 2 | 2 | 2 | 6 | 4 |

1. **Exact, testing.** A–B match on 4 samples, A–C on 3 and B–C on 5: 12 ÷ 18, about **67%**.
2. **Adjacent, testing.** Only two comparisons are more than one level apart (A–B and A–C on sample 6): 16 ÷ 18, about **89%**.
3. **Clarity.** Exact is 11 ÷ 18, about 61%. Adjacent is 17 ÷ 18, about 94%.
4. **Overall.** Pool both criteria: exact (12 + 11) ÷ 36, about **64%**; adjacent (16 + 17) ÷ 36, about **92%**.
5. **All raters agree.** On testing, samples 1, 2 and 3: 3 of 6. This is a stricter measure.
6. **What to discuss first.** The bottom row adds the differences for every pair on both criteria. Sample 5 comes first, then sample 6.

Four raters form six pairs and five raters form ten. The general rule is n × (n − 1) ÷ 2 pairs for n raters.

## The limits of percentage agreement

- **Chance.** Raters will sometimes agree by luck. On a four-level scale there are 16 possible pairs of scores; 4 of them are exact matches and 10 of them are within one level. So two people scoring completely at random would land within one level of each other surprisingly often. Adjacent agreement on a short scale is therefore an easy target. The next lesson shows how Cohen's kappa adjusts for chance.
- **Small samples.** With six samples, one sample changes agreement by about 17 percentage points. Treat small before-and-after changes with caution, and look at which samples moved.
- **Agreement is not accuracy.** Two raters can agree perfectly and both be wrong. Compare with anchors or agreed levels as well.
- **Memory effects.** If raters rescore the *same* samples after discussing them, they may simply remember the agreed answer. Where possible, measure "after" on fresh samples of similar range.

## Common mistakes

- **Reporting adjacent agreement alone.** "We have 90% adjacent agreement" can sound impressive on a four-level scale while hiding many one-level disagreements at the pass line. Always report exact agreement too.
- **Mixing definitions.** If one session counts adjacent as "within one level" and the next as "exactly one apart", your before-and-after comparison is meaningless.
- **Ignoring where the disagreements are.** A team with 80% exact agreement whose disagreements all sit on the pass/fail boundary has a bigger problem than one whose disagreements are between levels 3 and 4.
- **Comparing a hard "before" set with an easy "after" set.** Typical, central samples are easier to agree on than boundary cases. Keep the mix of samples similar.

## Where this applies

Percentage agreement is enough for most mentor teams: a bootcamp checking whether mentors agree on capstone levels, an apprenticeship provider reporting assessor consistency, or a coding club comparing two judges. Report exact and adjacent agreement with your definition, the number of samples and raters, and the samples that caused the largest disagreements.`,
          keyTerms: [
            {
              term: "Exact agreement",
              definition: "The percentage of samples that two raters placed at exactly the same level.",
            },
            {
              term: "Adjacent agreement",
              definition: "In this course, the percentage of samples that two raters placed within one level of each other, including exact matches.",
            },
            {
              term: "Pairwise agreement",
              definition: "For three or more raters, agreement calculated across every pair of raters and pooled.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Exact, one apart or discrepant?",
            prompt: "Two mentors scored samples on a four-level scale. Classify each pair of scores (Mentor A, Mentor B).",
            categories: ["Exact match", "One level apart", "Two or more levels apart"],
            items: [
              {
                text: "Sample 1: A = 3, B = 3",
                category: "Exact match",
              },
              {
                text: "Sample 2: A = 2, B = 3",
                category: "One level apart",
              },
              {
                text: "Sample 3: A = 1, B = 3",
                category: "Two or more levels apart",
              },
              {
                text: "Sample 4: A = 4, B = 3",
                category: "One level apart",
              },
              {
                text: "Sample 5: A = 1, B = 4",
                category: "Two or more levels apart",
              },
              {
                text: "Sample 6: A = 2, B = 2",
                category: "Exact match",
              },
            ],
            explain: "Two samples match exactly, so exact agreement is 2 out of 6, about 33%. Two more are one level apart, so adjacent agreement (within one level, including exact) is 4 out of 6, about 67%. Samples 3 and 5 are the first ones to discuss.",
          },
          check: [
            {
              type: "scenario",
              scenario: "After a calibration session, a programme lead reports to managers: \"Mentor agreement is now 92%.\" You know the team uses a four-level scale, the figure is adjacent agreement, and exact agreement is 54%. Most of the remaining exact disagreements are between levels 2 and 3, which is the pass line.",
              prompt: "What is the most responsible way to report this?",
              options: [
                "Average the two figures and report 73% to managers as a single, balanced measure of agreement",
                "Report the 54% only, and tell managers that the 92% figure they were given earlier was a mistake and should be disregarded",
                "Report both figures, defined, with sample and rater numbers, and say most disagreement sits at the pass line",
                "Report the 92% only, and keep the exact agreement figure for internal discussion within the mentor team",
              ],
              answer: 2,
              feedback: [
                "An average of two different measures has no meaning and hides both pieces of information.",
                "This is more cautious, but without the adjacent figure and context, managers cannot see that most disagreement is narrow, or where it matters.",
                "Managers get an accurate picture: agreement is broadly good, but the most consequential boundary still needs work. Adding a plan to address the pass line makes them more likely to support the next calibration step, and nobody is misled.",
                "The figure is accurate but misleading on a four-level scale. Managers may conclude there is no problem, while learners near the pass line still get different results from different mentors.",
              ],
              explain: "Adjacent agreement on a short scale is easy to achieve. Report exact and adjacent agreement with definitions, and say where the remaining disagreements sit.",
            },
            {
              type: "fill",
              prompt: "Two raters score 20 samples and agree exactly on 15 of them. Their exact agreement is ____ percent.",
              accept: ["75", "75%", "75 %", "75.0"],
              explain: "Exact agreement is 15 ÷ 20 = 0.75, or 75%.",
            },
            {
              type: "single",
              prompt: "Three mentors each score the same eight samples. How many pairwise comparisons are there in total for average pairwise agreement?",
              options: ["16", "24", "48", "8"],
              answer: 1,
              feedback: [
                "Sixteen would be two pairs; three raters form three.",
                "Correct. Three raters form three pairs, and 3 pairs × 8 samples = 24 comparisons.",
                "Forty-eight would be six pairs, which you get with four raters.",
                "Eight is the number of samples, not comparisons.",
              ],
              explain: "n raters form n × (n − 1) ÷ 2 pairs. Three raters form three pairs, so eight samples give 24 comparisons.",
            },
          ],
          takeaways: [
            "Exact agreement counts identical scores; adjacent agreement (here) counts scores within one level, including exact.",
            "For three or more raters, pool agreement across every pair.",
            "Always report exact agreement with adjacent, plus definitions and sample sizes.",
            "Percentage agreement ignores chance and is unstable with small samples.",
          ],
        },
        {
          id: "cohens-kappa",
          title: "Cohen's kappa, conceptually",
          objectives: [
            "Explain what Cohen's kappa adds to percentage agreement",
            "Calculate Cohen's kappa for two raters making pass/not yet decisions",
            "Interpret kappa cautiously, including its behaviour when one category dominates",
          ],
          body: `Percentage agreement has a blind spot: some agreement happens by chance. **Cohen's kappa** is a statistic for two raters that compares the agreement they actually reached with the agreement you would expect by chance, given how often each rater used each category.

## The idea

Kappa uses two quantities:

- **po**, the **observed agreement**: the proportion of samples on which the raters agreed (the same as exact agreement, written as a decimal).
- **pe**, the **expected agreement by chance**: the agreement you would expect if each rater kept their own overall rates of using each category but assigned them independently of the work.

Then:

**kappa = (po − pe) ÷ (1 − pe)**

The top line is how far the raters did better than chance. The bottom line is how far they *could* have done better than chance. So kappa is the share of the possible improvement over chance that the raters actually achieved. A kappa of 1 means perfect agreement; 0 means agreement no better than chance; a negative value means worse than chance.

## Worked example: twenty pass/not yet decisions

*Fictional case.* Two Northgate Code School mentors, Mentor A and Mentor B, independently decide whether each of 20 capstone projects passes or is "not yet".

| | B: Pass | B: Not yet | A's total |
|---|---|---|---|
| **A: Pass** | 9 | 3 | 12 |
| **A: Not yet** | 1 | 7 | 8 |
| **B's total** | 10 | 10 | 20 |

1. **Observed agreement.** They agree on 9 passes and 7 not-yets: 16 of 20. po = 16 ÷ 20 = **0.80**.
2. **Each rater's rates.** A passes 12 of 20 (0.6) and gives not yet to 8 of 20 (0.4). B passes 10 of 20 (0.5) and gives not yet to 10 of 20 (0.5).
3. **Chance agreement on "pass".** If they decided independently, both would say pass with probability 0.6 × 0.5 = 0.30.
4. **Chance agreement on "not yet".** 0.4 × 0.5 = 0.20.
5. **Expected agreement.** pe = 0.30 + 0.20 = **0.50**.
6. **Kappa.** (0.80 − 0.50) ÷ (1 − 0.50) = 0.30 ÷ 0.50 = **0.60**.

The mentors agree on 80% of projects, but agreement on 50% of projects would be expected by chance alone, given how often each says "pass". Kappa tells you they achieved 60% of the possible improvement over chance.

## Interpreting kappa

You will see labels such as "moderate" or "substantial" attached to ranges of kappa. These bands are **conventions, and they are debated**; there is no universal threshold for "good enough". What counts as acceptable depends on the stakes: a graduation decision needs more consistency than a practice exercise. Use kappa to compare your own team over time and to spot problems, not to pass or fail a team against a number from elsewhere.

### When one category dominates

Kappa can look surprisingly low when almost all work falls into one category. Suppose two mentors pass 18 of 20 projects each, agree on 17 passes and 1 not yet, and disagree on 2. Their percentage agreement is 90%. But because both pass almost everything, chance agreement is high: pe = (0.9 × 0.9) + (0.1 × 0.1) = 0.82. Kappa = (0.90 − 0.82) ÷ 0.18, about **0.44**. This is not a calculation error. It reflects that the two decisions that matter most (the rare not-yets) are where the mentors disagreed. Report kappa alongside the table, so readers can see why.

### Beyond two raters and two categories

For ordered levels (1 to 4), a **weighted kappa** gives partial credit for near misses, so a 2-versus-3 disagreement counts less than a 1-versus-4. For more than two raters, **Fleiss' kappa** is a related statistic that also corrects for chance. It uses pooled category rates, so it is not simply Cohen's kappa for more people, and it ignores the order of levels. For most mentor teams, pairwise percentage agreement plus one carefully explained kappa for the key decision is enough.

## Common mistakes

- **Using kappa with very few samples.** With six or eight samples, one changed decision moves kappa a lot. Treat it as a rough signal.
- **Quoting a band as a verdict.** "Our kappa is moderate, so we're fine" borrows a debated convention as if it were a standard.
- **Calculating pe from the totals of both raters combined.** Cohen's kappa uses each rater's own rates, multiplied together for each category.
- **Reporting kappa without the table.** The table shows *where* disagreement happens, which is what you need for the next calibration.

## Where this applies

Kappa is most useful for high-stakes binary decisions, such as pass/not yet at a bootcamp, gateway readiness in an apprenticeship, or merge/do-not-merge on a review panel, where both categories occur reasonably often and you want to show improvement after calibration.`,
          keyTerms: [
            {
              term: "Cohen's kappa",
              definition: "A two-rater statistic comparing observed agreement with chance agreement: kappa = (po − pe) ÷ (1 − pe).",
            },
            {
              term: "Observed agreement (po)",
              definition: "The proportion of samples on which two raters gave the same category.",
            },
            {
              term: "Expected agreement (pe)",
              definition: "The agreement expected by chance, found by multiplying the two raters' rates for each category and adding the results.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Calculate and interpret kappa",
            prompt: `Two apprenticeship assessors independently decide whether 25 portfolios are ready for gateway.

| | B: Ready | B: Not ready | A's total |
|---|---|---|---|
| **A: Ready** | 14 | 4 | 18 |
| **A: Not ready** | 2 | 5 | 7 |
| **B's total** | 16 | 9 | 25 |

1. Calculate observed agreement (po).
2. Calculate each assessor's rate of "ready" and "not ready".
3. Calculate expected agreement (pe).
4. Calculate Cohen's kappa.
5. In three or four sentences, interpret the result for the provider's quality lead, including what you would look at next. If you have real scores from your own team, repeat the calculation with them.`,
            guidance: `**What a strong answer contains**

- Correct arithmetic, shown step by step.
- An interpretation that explains kappa in plain words, avoids treating a conventional band as a verdict, and refers to the stakes of the decision.
- A next step that uses the table: which kind of disagreement is more common, and which portfolios to discuss.

**Worked answer**

1. Agreement on 14 ready and 5 not ready: po = 19 ÷ 25 = **0.76**.
2. A: ready 18 ÷ 25 = 0.72; not ready 7 ÷ 25 = 0.28. B: ready 16 ÷ 25 = 0.64; not ready 9 ÷ 25 = 0.36.
3. pe = (0.72 × 0.64) + (0.28 × 0.36) = 0.4608 + 0.1008 = **0.5616**, about 0.56.
4. kappa = (0.76 − 0.5616) ÷ (1 − 0.5616) = 0.1984 ÷ 0.4384, about **0.45**.
5. Sample interpretation: "The assessors agree on 76% of gateway decisions, but because both mark most portfolios as ready, a good part of that agreement would be expected by chance. Kappa of about 0.45 means they achieved a little under half of the possible improvement over chance. For a decision with real consequences, that is worth improving. Assessor A says 'ready' four times where B says 'not ready', so the next calibration should start with those four portfolios."

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Correct po, pe and kappa; plain-language interpretation linked to stakes; next step based on the off-diagonal cells |
| Developing | Minor arithmetic slip, or a correct figure interpreted only by quoting a band |
| Not yet | pe calculated incorrectly (for example from pooled totals), or no interpretation |`,
          },
          check: [
            {
              type: "scenario",
              scenario: "Two mentors decide pass/not yet on 40 projects. They agree on 36 (90%). Both pass almost every project, and kappa comes out at about 0.4. A colleague says, \"Kappa must be wrong; we agree 90% of the time.\"",
              prompt: "What is the best explanation to give?",
              options: [
                "Kappa of about 0.4 shows the mentors are poorly calibrated across the board, so run a full recalibration on every criterion",
                "Recalculate kappa using one combined pass total for both mentors in place of their two individual pass rates",
                "Both mentors pass almost everything, so chance agreement is high; kappa is low because they split on the rare not-yets",
                "Kappa is unreliable when one category dominates, so report only the 90% agreement figure",
              ],
              answer: 2,
              feedback: [
                "This treats one statistic as a verdict and spends effort everywhere, when the table shows the problem is concentrated in a few not-yet decisions. A targeted discussion of those projects would do more.",
                "Pooling the totals gives a different statistic (Scott's pi). Cohen's kappa uses each rater's own rates.",
                "The colleague understands why the figures differ, and the team's attention goes to the few not-yet projects, which are the decisions that matter most. The next calibration can focus there.",
                "Kappa is working as intended here. Dropping it hides exactly the information that matters: the rare, important decisions are where the mentors disagree.",
              ],
              explain: "When one category dominates, chance agreement is high and kappa can be low even with high percentage agreement. The table shows where the important disagreements are.",
            },
            {
              type: "single",
              prompt: "Two raters have observed agreement po = 0.70 and expected chance agreement pe = 0.40. What is Cohen's kappa?",
              options: ["0.50", "0.75", "0.30", "0.43"],
              answer: 0,
              feedback: [
                "Correct. (0.70 − 0.40) ÷ (1 − 0.40) = 0.30 ÷ 0.60 = 0.50.",
                "0.75 comes from dividing 0.30 by 0.40; the bottom line should be 1 − pe, which is 0.60.",
                "0.30 is po − pe, the top line only. You still need to divide by 1 − pe.",
                "0.43 comes from dividing 0.30 by 0.70; the bottom line should be 1 − pe.",
              ],
              explain: "kappa = (po − pe) ÷ (1 − pe). Here (0.70 − 0.40) ÷ 0.60 = 0.50.",
            },
          ],
          takeaways: [
            "Kappa compares observed agreement with the agreement expected by chance: (po − pe) ÷ (1 − pe).",
            "Calculate pe from each rater's own rates for each category, multiplied and added.",
            "Interpretive bands are debated conventions; judge kappa against the stakes and your own history.",
            "When one category dominates, kappa can be low despite high percentage agreement; show the table.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "You are planning a calibration session for six bootcamp mentors. A colleague suggests saving time by projecting each sample, discussing it as a group and then agreeing a score together.",
            prompt: "What is the main problem with this plan?",
            options: [
              "Without independent scores first, real disagreement stays hidden and whoever speaks first anchors the rest",
              "Projected samples are hard to read in detail on a shared screen, so mentors will miss evidence in the work",
              "Group discussion produces worse decisions than individual scoring, and should be left out of calibration altogether",
              "Six mentors is too many for one session; split them into pairs that each agree a score",
            ],
            answer: 0,
            feedback: [
              "With independent scores, you get a true baseline, the discussion targets real disagreements, and your before-and-after agreement figures mean something.",
              "Readability is a practical detail, not the main problem with skipping independent scoring.",
              "Discussion is essential to calibration. The problem is discussing before independent scoring, not discussion itself.",
              "Six is a workable number, and pairs would still agree scores without independent scoring first. The problem is the order of activities, not the group size.",
            ],
            explain: "Calibration starts with independent, blind scoring and a simultaneous reveal. Discussion comes after, so that it addresses genuine differences.",
          },
          {
            type: "scenario",
            scenario: "In the calibration session from the previous question, scores for sample 3 are 1, 2, 2, 4, 4 and 4. Discussion is getting heated, and someone suggests, \"Let's just call it a 3 and move on.\"",
            prompt: "What should the facilitator do?",
            options: [
              "Go with 4, the most common score, which three mentors chose independently before any discussion",
              "Agree a 3, the midpoint of all the scores, note in the log that opinions were divided, and move on to the remaining samples",
              "Ask a low and a high scorer to point to the evidence and descriptor words behind their scores, then decide and log it",
              "Skip sample 3 and leave it out of the log, since a project this divisive is probably atypical",
            ],
            answer: 2,
            feedback: [
              "A majority vote ignores whatever the low scorers noticed, and it may make the most common reading the standard without checking it against the descriptor.",
              "Splitting the difference gives a level nobody chose, teaches nothing, and the same disagreement will return on the next similar project.",
              "The discussion moves from opinion to evidence. A three-level spread usually means mentors are reading a descriptor differently, so this is where calibration does the most good, and any descriptor clarification goes in the log.",
              "The sample causing the widest disagreement is the most useful one. Skipping it wastes the session's most valuable learning.",
            ],
            explain: "Wide disagreements are the main purpose of calibration. Resolve them from evidence and descriptor wording, never by splitting the difference.",
          },
          {
            type: "single",
            prompt: "Two mentors score 12 samples. They match exactly on 6 and are one level apart on 4. Using this course's definition, what is their adjacent agreement?",
            options: ["About 33%", "100%", "About 83%", "50%"],
            answer: 2,
            feedback: [
              "About 33% counts only the one-apart samples (4 ÷ 12), which is the other definition of adjacent.",
              "Two samples were two or more levels apart, so agreement is not 100%.",
              "Correct. Adjacent agreement includes exact matches: (6 + 4) ÷ 12 = 10 ÷ 12, about 83%.",
              "50% is exact agreement (6 ÷ 12).",
            ],
            explain: "In this course, adjacent agreement means within one level, including exact matches: (6 + 4) ÷ 12, about 83%.",
          },
          {
            type: "order",
            prompt: "Put the steps for calculating Cohen's kappa from a two-by-two table in order.",
            items: [
              "Fill in the two-by-two table from both raters' decisions",
              "Work out each rater's rate of using each category",
              "Multiply the two raters' rates for each category",
              "Add those products to get expected agreement (pe)",
              "Work out observed agreement from the agreement cells, then calculate (po − pe) ÷ (1 − pe)",
            ],
            explain: "The table of both raters' decisions comes first. Expected agreement comes from multiplying the raters' own rates for each category and adding them. Observed agreement comes from the table's agreement cells, and kappa then compares the two.",
          },
          {
            type: "multi",
            prompt: "Which statements about agreement measures are accurate? Select all that apply.",
            options: [
              "Kappa above 0.6 is the universal threshold for acceptable agreement",
              "With very few samples, one changed score can shift agreement figures a lot",
              "Adjacent agreement on a four-level scale can be high even when raters often disagree by one level at the pass line",
              "High agreement between raters proves they are applying the standard correctly",
            ],
            answers: [1, 2],
            feedback: [
              "No. Labels such as \"moderate\" or \"substantial\" for kappa ranges are debated conventions. Judge against the stakes and your own history.",
              "Yes. Small samples make agreement figures unstable.",
              "Yes. One-level disagreements count as adjacent agreement, even where they change outcomes.",
              "No. Raters can agree with each other and both be wrong; check against anchors.",
            ],
            explain: "Percentage agreement is easy to inflate on short scales, unstable with small samples and not proof of accuracy. Kappa bands are conventions, not standards.",
          },
          {
            type: "short",
            prompt: "Your team's exact agreement rose from 50% before calibration to 83% after, measured by rescoring the same six samples you had just discussed. In three or four sentences, explain why this might overstate the improvement and how you would measure it better.",
            modelAnswer: "Rescoring the same samples straight after discussing them mostly tests whether people remember the agreed answers, not whether their independent judgement has changed. With only six samples, each sample moves the figure by about 17 percentage points, so the change is also unstable. A better measure would use a fresh set of samples with a similar mix of typical and boundary cases, scored independently and blind, ideally with more samples, and reported with both exact and adjacent agreement. Checking again a few weeks later would also show whether the improvement lasts.",
            keyPoints: [
              "Rescoring discussed samples measures memory of the agreed answers",
              "Six samples make percentages unstable",
              "Use fresh, comparable samples scored independently",
              "Recheck later to see whether improvement lasts",
            ],
          },
        ],
      },
    },
    {
      id: "feedback-conversations",
      title: "Feedback conversations and feedback literacy",
      summary: "Turn feedback into dialogue, handle pushback and strong emotion without losing the message, and build learners' capacity to seek, judge and use feedback.",
      lessons: [
        {
          id: "feedback-as-dialogue",
          title: "Feedback as dialogue",
          objectives: [
            "Structure a feedback conversation that starts from the learner's own assessment",
            "Use questions that help learners find gaps themselves before you name them",
            "End a conversation with next steps the learner states and owns",
          ],
          body: `Written comments are a monologue. A feedback conversation can be a dialogue, in which the learner does much of the thinking. Done well, it is the best chance you have to check that feedback has been understood, and to build the learner's own ability to judge their work.

## Why dialogue works better than delivery

When you deliver feedback, the learner's job is to listen and agree. When you hold a dialogue, the learner has to compare their work with the standard, explain their choices and decide what to do. That is the same thinking they will need when you are not there. Dialogue also reveals misunderstandings that written comments hide: a learner who nods at "your argument lacks structure" may explain, when asked, that they thought structure meant headings.

## A structure for feedback conversations

1. **Set the purpose and time.** "We have twenty minutes. I'd like to look at your report against the criteria and agree two things to work on."
2. **Ask for the learner's view first.** "Which part are you most and least happy with, and why?" Learners often identify the main issue themselves, and their answer shows you how well they understand the criteria.
3. **Compare with the criteria together.** Look at one criterion at a time. Ask before you tell: "Where does the report show the reader what the analysis found?"
4. **Add what the learner has not seen.** Then give your own observations, specifically and with evidence.
5. **Agree priorities.** Two or three, not ten. Let the learner choose the order where possible.
6. **The learner states the next steps.** "So, what will you do first?" Their words, not yours.
7. **Record.** The learner writes a short action note, and you check it.

A useful rule of thumb: if you are talking for most of the conversation, it is a lecture, not a dialogue.

## Worked example: a writing centre tutorial

*Fictional case.* At Halden University's Writing Centre, tutor Priya meets Samir, a third-year engineering student, about a draft design report. She has read it and spotted two main issues: the recommendation appears only on the last page, and the evaluation of options does not use the stated criteria.

**Opening.** "We've got 25 minutes. Can you tell me which section you're least sure about?"

Samir says the evaluation feels "waffly". Priya asks him to read the brief's criteria aloud, then asks: "In your evaluation, where do you compare the options against cost and maintainability?" Samir scans the section and says, "I describe each option, but I don't really compare them." He has found the second issue himself.

**Adding what he hasn't seen.** Priya asks, "If your manager read only the first page, what would they know about your recommendation?" Samir realises the answer is nothing. Priya adds a fact he would not know: "In design reports, readers usually expect the recommendation near the start, because many of them won't read further."

**Priorities and next steps.** Priya asks which change he will make first. Samir chooses the evaluation, because he thinks it will change his recommendation. He writes an action note: "1. Turn evaluation into a table: options against the four criteria. 2. Add a one-paragraph summary with the recommendation on page 1." Priya reads it and confirms it matches what they discussed.

Priya spoke for under a third of the tutorial, and Samir left with two actions he understood well enough to explain.

## Common mistakes

- **Asking, then ignoring the answer.** If you ask for the learner's view and then deliver your prepared comments regardless, learners quickly learn the question is a ritual. Use their answer to shape what you say.
- **Guess-what-I'm-thinking questions.** Asking question after question while the learner hunts for the answer you have in mind is frustrating. If two questions have not got there, say it directly.
- **"Does that make sense?"** Most people say yes. Ask the learner to say what they will do instead.
- **Covering everything.** A conversation that tries to cover every comment leaves no time for the learner to think or plan.
- **No record.** Without a written action note, the conversation is often half-remembered by the next day.

:::tip Use written and spoken feedback together
Send written comments before the conversation, ask the learner to read them and pick one they want to talk about, and use the conversation for the comments that need dialogue.
:::

## Where this applies

Apprenticeship progress reviews, bootcamp one-to-ones, code review walk-throughs and dissertation supervision can all follow this structure. In a team, agreeing that every feedback conversation ends with a learner-written action note makes it far easier to see later which feedback was used.`,
          keyTerms: [
            {
              term: "Feedback dialogue",
              definition: "A feedback conversation in which the learner assesses their own work, compares it with the criteria and states their next steps.",
            },
            {
              term: "Action note",
              definition: "A short record, written by the learner, of the next steps agreed in a feedback conversation.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Plan a feedback conversation",
            prompt: `Choose a piece of work you will discuss with a learner soon, or one you discussed recently. Remove anything that identifies them.

1. Write your opening sentence, setting the purpose and time.
2. Write the first question you will ask to get the learner's own view.
3. For your two main issues, write a question that could help the learner find each one, and what you will say if they do not.
4. Write the question you will use to get the learner to state their next steps.
5. Describe how the next steps will be recorded and checked.
6. Afterwards (if you hold the conversation), note roughly how much of the time you talked and one thing you would change.`,
            guidance: `**What a strong answer contains**

- An opening that sets a clear, limited purpose and time.
- An open question that invites the learner's own judgement, not "How do you think it went?" with no focus.
- Questions that point the learner towards evidence in the work and the criteria, plus a planned direct statement if questions do not get there.
- A next-steps question the learner must answer in their own words.
- A concrete record, such as an action note the learner writes and you check.
- An honest reflection on talk time, if the conversation has happened.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Starts from the learner's view, uses evidence-focused questions with a fallback, limits priorities, and ends with learner-stated, recorded next steps |
| Developing | Includes questions but the plan is still mainly delivery, or ends with "Does that make sense?" |
| Not yet | A list of comments to tell the learner, with no role for the learner's judgement |

**Sample answer outline (bootcamp one-to-one on a pull request)**

- Opening: "We've got 15 minutes. Let's look at your pull request against the review checklist and agree two things to change."
- First question: "Which part of this code would you least want someone else to maintain?"
- Issue 1 (duplicated logic): "Where else does this calculation appear?" Fallback: "It's in three places; let's talk about why that's risky."
- Issue 2 (no error handling): "What happens if the API is down?"
- Next steps: "Which of these will you fix first, and how?"
- Record: the learner adds a checklist to the pull request description; I check it before re-review.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "You open a feedback conversation by asking an apprentice, \"Which part of your report are you least happy with?\" They say the conclusion is weak. You had planned to focus on missing evidence in the method section, and you have not noticed a problem with the conclusion.",
              prompt: "What is the best next move?",
              options: [
                "Drop your point about the method and spend the whole session on the conclusion that the learner raised as their concern",
                "Explain that self-assessment is not part of this review and move on to your planned points",
                "Ask what makes the conclusion weak, look at it together against the criteria, then raise the method evidence too",
                "Say the conclusion is fine and move straight to your planned point about the method evidence",
              ],
              answer: 2,
              feedback: [
                "You honour their view but leave a significant gap unaddressed. The apprentice may assume the method is fine.",
                "This contradicts your own opening and shuts down the apprentice's judgement, which is exactly what feedback dialogue tries to build.",
                "You take the apprentice's judgement seriously, which keeps them engaged, and you learn how they read the criteria. You still cover the method issue, so the most important gap is not lost.",
                "The apprentice learns that your question was a ritual. They are less likely to offer honest self-assessment next time, and you may miss a real issue they noticed.",
              ],
              explain: "Ask for the learner's view and use it, then add what they have not seen. Dialogue does not mean dropping your own observations.",
            },
            {
              type: "single",
              prompt: "Which closing question is most likely to show whether the feedback was understood?",
              options: [
                "\"Tell me the first thing you'll change, and how you'll do it.\"",
                "\"Are you happy with that, and do you feel okay about the changes?\"",
                "\"Do you have any questions about anything we've covered today?\"",
                "\"Does that all make sense, or should I go over any of it again?\"",
              ],
              answer: 0,
              feedback: [
                "Correct. The learner must restate the action in their own words, which reveals misunderstandings.",
                "This checks feelings, not understanding. A learner can feel fine about changes they have misunderstood.",
                "Learners who have misunderstood often do not know what to ask.",
                "Most learners answer yes whether or not they understood, and few will ask you to repeat yourself.",
              ],
              explain: "Asking the learner to state the next step in their own words is a direct check of understanding.",
            },
          ],
          takeaways: [
            "In a feedback dialogue the learner does much of the thinking: judging, comparing and planning.",
            "Start with the learner's view and use it, then add what they have not seen.",
            "Limit the conversation to two or three priorities.",
            "End with next steps the learner states and records.",
          ],
        },
        {
          id: "pushback-and-emotion",
          title: "Handling pushback and emotion",
          objectives: [
            "Distinguish new evidence from pressure when a learner disputes feedback",
            "Respond to disagreement about the standard by explaining the purpose behind the criterion",
            "Acknowledge strong emotion while keeping the feedback intact, and know when to pause",
          ],
          body: `Learners do not always accept feedback. Sometimes they are right. Sometimes they disagree with the standard itself. Sometimes the feedback lands on a bad day, a long struggle or a sense of identity ("I'm a good writer"), and the reaction is emotional. Your job is to stay open to being wrong while keeping a sound judgement in place.

## Four kinds of pushback

| Kind | What the learner says | What helps |
|---|---|---|
| **New evidence** | "The test does exist; it's in a different file." | Check it. If they are right, say so plainly and change the feedback. |
| **Disagreement with the standard** | "It works. Why does naming matter?" | Explain the purpose of the criterion, using a concrete consequence. |
| **Deflection** | "The brief was unclear." "Nobody told us." | Acknowledge any genuine fault; separate it from what the work needs now. |
| **Emotional reaction** | Silence, tears, anger, "I'm useless at this." | Acknowledge the feeling, slow down, and decide whether to continue or pause. |

The first step is always to **listen to the whole objection** before answering. Interrupting signals that you are defending your judgement rather than considering it.

## New evidence versus pressure

Change your feedback when the learner shows you something you missed or got wrong. Do not change it because they are upset, persistent or senior. A useful test: *if a calm, neutral learner had shown me this, would I change my view?* If yes, it is evidence. If no, it is pressure. When you genuinely cannot tell, say so and get a second opinion: "I see your point. I'd like a colleague to look at this section and I'll come back to you by Thursday."

## Explaining the purpose of a standard

When a learner disputes the standard, restating the rule rarely helps. Explain what the criterion protects. "Clear names matter because in six months someone, possibly you, will need to change this code at speed, and \`x2\` won't tell them what it holds." Purpose turns a rule into a reason.

## Emotion

Strong reactions are normal, particularly when work is tied to someone's identity, job or visa, or follows a long struggle. Helpful responses:

- **Name it without judging it.** "This is clearly frustrating."
- **Do not retract to make the feeling go away.** Reassure the person, not the work: "One report doesn't define you as an engineer. This section needs work."
- **Offer a pause.** "Shall we stop here and pick up tomorrow? The feedback will keep." A learner who is overwhelmed cannot process detail.
- **Follow up.** Send a short written summary, and check in.

If a learner's distress seems out of proportion, persistent or linked to things beyond the work, you are not their counsellor. Notice, be kind, and signpost to the support your organisation offers. If anything suggests that they or someone else may be at risk of harm, tell your designated safeguarding person the same day, and contact the emergency services first if there is immediate danger (Module 7).

## Worked example: a new graduate pushes back

*Fictional case.* At Larkfield Software, Elif, a senior engineer, mentors Tom, a new graduate. She has asked for changes to his first feature: the function is 200 lines long, and none of the error cases are tested.

Tom replies, visibly annoyed: "It passed all the checks and the feature works. This feels like nitpicking."

1. **Listen fully.** Elif waits until he has finished, then asks, "What do you think I'm getting at with the length?"
2. **Check for evidence.** Tom says he did test errors manually. That is new information, but it does not meet the team's standard of automated tests, so Elif acknowledges it: "Good that you checked them. The team rule is that they need to be automated, so nobody has to repeat that by hand."
3. **Explain purpose.** On length, she shows him a recent bug that took a colleague two days to fix in a similar function. "Short functions with one job are how we keep fixes like that to an hour."
4. **Acknowledge the feeling.** "I know it's frustrating to have working code sent back, especially on your first feature."
5. **Agree the next step.** Tom agrees to split the function and add three error tests, and asks for a pairing session on the split. Elif agrees.

Later, Tom finds a case where Elif's suggested split would duplicate a database call. He raises it; she agrees he is right and changes her suggestion. That openness makes her other feedback more credible.

## Common mistakes

- **Defending instead of listening.** Answering before the learner has finished turns a conversation into a contest.
- **Caving to persistence.** Changing a judgement because the learner argued longest teaches every learner to argue.
- **Refusing to be wrong.** A mentor who never changes their view loses credibility. Concede quickly when the evidence is there.
- **Pushing on through tears.** Detail delivered to someone who is overwhelmed is not received. Pause.

## Where this applies

Open-source maintainers face pushback in public review threads, apprenticeship assessors face it when evidence is rejected, and teachers face it from learners and sometimes from parents. In each case, separating evidence from pressure and explaining purpose keeps feedback both honest and humane.`,
          keyTerms: [
            {
              term: "Pushback",
              definition: "A learner's objection to feedback, which may contain new evidence, disagreement with the standard, deflection or emotion.",
            },
            {
              term: "Evidence versus pressure test",
              definition: "Asking whether you would change your view if a calm, neutral learner had shown you the same thing.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Rehearse a difficult reply",
            prompt: `Recall a time a learner pushed back on your feedback, or imagine a likely one in your setting. Change identifying details.

1. Write what the learner said.
2. Classify it: new evidence, disagreement with the standard, deflection or emotional reaction (it may be more than one).
3. Apply the evidence-versus-pressure test. Should your feedback change?
4. Write your reply, as you would say it, including an acknowledgement and either a concession or an explanation of purpose.
5. Decide whether a pause or second opinion would help, and why.
6. Write the follow-up message you would send afterwards.`,
            guidance: `**What a strong answer contains**

- A realistic quote that shows the learner's actual words and tone.
- A classification that recognises mixed pushback, such as deflection with real frustration underneath.
- An honest application of the evidence test, including cases where the learner was partly right.
- A reply that acknowledges the feeling, concedes anything the learner got right, and explains the purpose of the standard with a concrete consequence.
- A reasoned decision about pausing or seeking a second opinion.
- A short, specific follow-up that restates the agreed next step.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Accurate classification, honest evidence test, a reply that acknowledges, concedes where due and explains purpose, plus a specific follow-up |
| Developing | Reply holds the standard but restates the rule rather than its purpose, or never considers that the learner might be right |
| Not yet | Reply either retracts the feedback to end the discomfort or dismisses the learner's view |

**Sample answer outline (writing centre)**

- Learner: "My last tutor said my introduction was great. You're just being picky."
- Classification: disagreement plus deflection; some hurt.
- Evidence test: no new evidence about this introduction; feedback stands.
- Reply: "That's confusing, and I can see why it's annoying. Tutors can see things differently. Let's look at the criteria together: they ask the introduction to state your argument, and I can't yet find a sentence that does that. Can you show me where you think it is?"
- Pause or second opinion: offer a colleague's read if we still disagree.
- Follow-up: a two-line email restating the agreed change and the offer.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "You marked a learner's capstone \"not yet\" on testing. The learner says: \"There are integration tests in the tests/integration folder. You only looked in tests/unit.\" You check and they are right; the integration tests cover the error cases you said were missing.",
              prompt: "What should you do?",
              options: [
                "Ask the learner to resubmit the project with the tests moved into the unit folder",
                "Keep the original score, and explain that results cannot be changed once they have been released to the learners",
                "Thank them, say plainly you missed the folder, rescore testing on the full evidence and update your feedback",
                "Rescore, but add a note that the tests should have been much easier to find",
              ],
              answer: 2,
              feedback: [
                "This makes the learner do extra work to fix your oversight, which is unfair.",
                "The learner's work met the criterion, and you would be holding a result you know is wrong. Learners see that feedback is about winning, not evidence.",
                "This is new evidence, so the feedback should change. Conceding quickly and openly shows the learner your judgements are based on the work, which makes your other feedback more credible.",
                "If test organisation matters, it can be a separate suggestion, but tying it to your mistake reads as face-saving and weakens the apology.",
              ],
              explain: "When a learner shows you new evidence, change your feedback and say so clearly. Only pressure without evidence should leave a judgement unchanged.",
            },
            {
              type: "single",
              prompt: "A learner disputes a criterion: \"Why does it matter that my commit messages are descriptive if the code works?\" What is the most effective reply?",
              options: [
                "\"You'll understand why it matters once you've worked on a larger team project for a while.\"",
                "\"Because it's one of the criteria in the rubric, so it counts towards your result.\"",
                "Explain a concrete consequence, such as how clear messages help a team find which change caused a bug",
                "\"Fair point. If the code works, I'll drop that comment from your feedback.\"",
              ],
              answer: 2,
              feedback: [
                "This dismisses the question and implies the learner cannot understand the reason now.",
                "Restating the rule does not answer the question and can feel dismissive.",
                "Correct. Explaining the purpose with a concrete consequence turns the rule into a reason, which makes it more likely to stick.",
                "This drops a valid criterion because of pushback, with no new evidence.",
              ],
              explain: "When learners dispute a standard, explain what the standard protects, using a concrete consequence.",
            },
            {
              type: "multi",
              prompt: "A learner becomes tearful halfway through a feedback conversation. Which responses are appropriate? Select all that apply.",
              options: [
                "Reassure them as a person without saying the work is fine",
                "Acknowledge that this is hard, and offer to pause and continue another time",
                "If distress seems persistent or linked to things beyond the work, signpost to the support your organisation provides",
                "Quickly say the problems are not that serious, to stop the tears",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Yes. Reassure the person, not the work.",
                "Yes. A learner who is overwhelmed cannot take in detail, and the feedback will keep.",
                "Yes. Notice and signpost; you are not their counsellor. If they may be at risk of harm, also tell your designated person the same day.",
                "No. Retracting the feedback to ease the moment removes the problem from the conversation, not from the work.",
              ],
              explain: "Acknowledge emotion, offer a pause, reassure the person without retracting the feedback, and signpost to support when distress goes beyond the work. A possible risk of harm goes to your designated person the same day.",
            },
          ],
          takeaways: [
            "Listen to the whole objection before you respond.",
            "Change feedback for new evidence, not for pressure; get a second opinion when unsure.",
            "When learners dispute a standard, explain what it protects.",
            "Acknowledge emotion, reassure the person without retracting the feedback, and pause when needed.",
          ],
        },
        {
          id: "feedback-literacy",
          title: "Building learners' feedback literacy",
          objectives: [
            "Describe the capacities that make up learner feedback literacy",
            "Match classroom and mentoring activities to the capacities they build",
            "Design a routine that makes learners active seekers and users of feedback",
          ],
          body: `So far this course has mostly been about what mentors do. But feedback only works through what learners do with it, and learners differ in how well they can understand, judge and act on feedback. **Feedback literacy** is the capacity to make sense of feedback and use it to improve. It can be taught.

## Four capacities

A widely cited framework by David Carless and David Boud describes student feedback literacy in terms of four capacities:

1. **Appreciating feedback.** Understanding that feedback is for improvement, and that it can come from many sources: mentors, peers, tools, and the learner's own comparison with exemplars.
2. **Making judgements.** Being able to judge the quality of work, your own and other people's, against criteria.
3. **Managing affect.** Handling the feelings that feedback brings, such as defensiveness or discouragement, so that they do not block action.
4. **Taking action.** Turning feedback into concrete changes, and seeking more feedback where needed.

Learners who arrive with little experience of feedback often see it as a verdict to accept or resist, rather than information to use. Mentors can build each capacity deliberately.

## Activities that build feedback literacy

| Activity | How it works | Capacity mainly built |
|---|---|---|
| Discussing anonymised exemplars | Learners rank two or three anchors and explain why, using the criteria | Making judgements |
| Self-assessment before submission | Learners score their own work against the rubric and note one weakness | Making judgements |
| Feedback request note | Learners say what they want feedback on when they submit | Appreciating feedback |
| Feedback action log | Learners record each comment, what they did and the result | Taking action |
| Normalising reactions | Mentors talk openly about their own first reactions to critical feedback, and suggest a pause before replying | Managing affect |
| Structured peer review | Learners review each other's work with the rubric, then compare with a mentor's review | Making judgements, appreciating feedback |

## Worked example: an apprenticeship cohort

*Fictional case.* Brightwater Training notices that apprentices' monthly portfolio entries repeat the same issues, even after detailed feedback. The quality lead, Femi, and the assessor, Grace, introduce three routines over a term.

1. **Exemplar sessions.** In the first group session, apprentices are given two anonymised portfolio extracts for one competency, used with permission from former apprentices. In pairs, they decide which is stronger and why, using the criteria. Grace then shares the agreed levels and annotations. Several apprentices say it is the first time they have understood what "evidence of your own work" means.
2. **Feedback request notes.** Each entry now starts with: "I'd like feedback on…" Early notes are vague ("everything"). Grace replies with examples of useful requests ("Is my evidence for deployment enough for level 3?"). By month three, most requests are specific, and Grace's feedback becomes shorter and more targeted.
3. **Action logs.** Apprentices keep a running table: comment, what I changed, where to find it. Grace checks the log before reading new work.

By the end of term, Grace notices that apprentices more often spot their own gaps before submission. One apprentice tells her that he now "marks it himself first".

## Common mistakes

- **Assuming learners already know how to use feedback.** Many have only ever received marks. Teach the process explicitly.
- **Self-assessment without criteria or exemplars.** "Rate yourself out of 10" produces guesses. Learners need the rubric and examples to make real judgements.
- **Peer review without structure.** Unstructured peer review often produces "looks good to me". Give reviewers the criteria and specific questions.
- **Treating emotion as weakness.** Telling learners not to take feedback personally rarely works. Acknowledge that reactions are normal and give them a strategy, such as reading feedback, waiting a day and then planning.
- **Exemplars as templates.** One exemplar invites copying. Use two or three with different strengths.

## Where this applies

In a secondary school, a teacher can have students compare two anonymous answers before writing their own. In an online cohort, learners can attach a feedback request to each submission. In open-source mentoring, a maintainer can ask a new contributor to review someone else's small pull request using the contribution guide. Each routine shifts learners from receiving feedback towards seeking, judging and using it, which also makes your feedback more efficient.`,
          keyTerms: [
            {
              term: "Feedback literacy",
              definition: "A learner's capacity to understand, judge and act on feedback, including managing the feelings it brings.",
            },
            {
              term: "Feedback request note",
              definition: "A short note in which a learner says what they would like feedback on when they submit work.",
            },
            {
              term: "Feedback action log",
              definition: "A learner's record of each comment received, what they changed in response, and the result.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the activity to the capacity",
            prompt: "Match each activity to the feedback literacy capacity it mainly builds.",
            pairs: [
              [
                "Learners rank three anonymised exemplars and justify their ranking with the criteria",
                "Making judgements",
              ],
              ["Learners keep a log of each comment, what they changed and where", "Taking action"],
              [
                "A mentor describes their own first reaction to tough feedback and suggests waiting a day before replying",
                "Managing affect",
              ],
              [
                "Learners write what they want feedback on, and learn that peers and tools are also sources of feedback",
                "Appreciating feedback",
              ],
            ],
            explain: "Ranking exemplars builds evaluative judgement. Action logs build the habit of acting on feedback. Normalising reactions and giving a strategy helps learners manage the feelings feedback brings. Feedback requests and recognising other sources help learners see feedback as information they can seek, not a verdict they receive.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You ask learners in an online data course to self-assess their projects before submitting, by giving themselves a score out of 10. Most give themselves 7 or 8 regardless of quality, and their self-assessments do not match your judgements.",
              prompt: "What change would make self-assessment more useful?",
              options: [
                "Drop self-assessment until the end of the course, and rely only on your own judgement of the work",
                "Tell learners their self-assessments are inaccurate and ask them to be more honest and critical",
                "Have learners compare two exemplars against the rubric, then self-assess each criterion",
                "Switch to a 100-point scale, and ask learners to rate the quality of their own work more precisely",
              ],
              answer: 2,
              feedback: [
                "Learners lose the chance to develop evaluative judgement, which is what makes them less dependent on you.",
                "Without criteria and examples, being more honest or critical still produces guesses.",
                "Learners now have criteria and concrete reference points, so their self-assessments become real judgements. Over a few cycles their judgements are likely to move closer to yours, and they start to spot gaps before submitting.",
                "A finer scale without criteria and exemplars adds false precision and does not improve judgement.",
              ],
              explain: "Self-assessment needs criteria and exemplars to become genuine judgement. Building that capacity is central to feedback literacy.",
            },
            {
              type: "single",
              prompt: "Which of these is one of the four capacities of feedback literacy described in this lesson?",
              options: [
                "Waiting for the mentor's verdict",
                "Memorising the rubric",
                "Comparing grades with peers",
                "Managing affect",
              ],
              answer: 3,
              feedback: [
                "This is the passive stance that feedback literacy moves learners away from.",
                "Knowing the criteria helps, but memorising the rubric is not one of the capacities.",
                "Comparing grades is not part of the framework.",
                "Correct. Handling the feelings feedback brings is one of the four capacities.",
              ],
              explain: "The four capacities are appreciating feedback, making judgements, managing affect and taking action.",
            },
          ],
          takeaways: [
            "Feedback works through what learners do, so learners' ability to use feedback can and should be taught.",
            "Feedback literacy covers appreciating feedback, making judgements, managing affect and taking action.",
            "Exemplars, self-assessment with criteria, request notes and action logs build these capacities.",
            "Feedback-literate learners make your feedback shorter, more targeted and more used.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Conversation simulation, part 1. You are a bootcamp mentor meeting Rosa, a learner, about her capstone. She has a working app, but the code quality criterion is at level 2. You open by asking, \"Which part of the code would you least want to show an employer?\" Rosa says, \"Honestly, none of it. I think it's good.\"",
            prompt: "What is the best next step?",
            options: [
              "Accept her view for now and move on to the next criterion to keep the mood positive",
              "Tell her plainly that you disagree, and list your concerns about the code one by one",
              "Ask her to walk you through one function against the descriptors and say where it meets level 3",
              "Tell her that every project has weaknesses, and ask her to have another think and name at least two",
            ],
            answer: 2,
            feedback: [
              "Rosa leaves believing the code meets the standard, and the level 2 result comes as a surprise.",
              "This turns the conversation into a contest. Rosa is likely to defend her work rather than examine it.",
              "Rosa has to compare her work with the standard, which may let her see the gap herself. If she doesn't, you will see exactly how she is reading the descriptors.",
              "This is vague and can feel like a trick question. Rosa may name something trivial to satisfy you.",
            ],
            explain: "When a learner's self-assessment differs from yours, move to the criteria and the evidence together.",
          },
          {
            type: "scenario",
            scenario: "Conversation simulation, part 2. Walking through a 150-line function, Rosa says, \"It works, and employers care about working apps, not how many lines a function has.\" Her voice is getting sharper.",
            prompt: "What is the best response?",
            options: [
              "Agree that line count doesn't really matter, to keep the conversation calm and productive",
              "Tell her that employers will reject her code in interviews if she writes functions like this",
              "Say \"It's in the rubric, so it's part of the standard\" and move on to the next point",
              "Acknowledge that working software matters, then explain the criterion's purpose with a concrete consequence",
            ],
            answer: 3,
            feedback: [
              "Rosa leaves thinking code quality does not matter, and the level 2 result now looks arbitrary.",
              "A threat raises anxiety and defensiveness, and it overstates what you can know about employers.",
              "Restating the rule does not answer her challenge, and her frustration is likely to rise.",
              "Rosa's point is partly right, and acknowledging it lowers the temperature. Explaining what the criterion protects, such as how long it would take a new teammate to change this function safely, gives her a reason, not just a rule, and she is more likely to accept the change.",
            ],
            explain: "When a learner disputes a standard, acknowledge what is right in their view and explain the purpose behind the criterion.",
          },
          {
            type: "scenario",
            scenario: "Conversation simulation, part 3. Rosa agrees to split the function. Near the end you have ten minutes left and three further issues on your list.",
            prompt: "What is the best use of the remaining time?",
            options: [
              "Go through all three remaining issues quickly, so that nothing on your list is left out of the meeting",
              "Ask, \"Does that all make sense?\", and finish with a summary of what you covered",
              "Pick the top remaining issue, have Rosa state her next steps in her own words, and send the rest in writing",
              "End the meeting early, since she has agreed to one change and that is enough for one session",
            ],
            answer: 2,
            feedback: [
              "Rushing three issues into ten minutes leaves no time for Rosa to think or plan, and she is unlikely to remember them clearly.",
              "Rosa is likely to say yes regardless, and you will not know what she will actually do.",
              "Rosa leaves with a manageable, prioritised plan she has stated herself, ideally captured in an action note, and the written follow-up means nothing is lost. You can check her progress before the next review.",
              "You miss the chance to check her understanding and agree next steps, so the change may not happen as planned.",
            ],
            explain: "End a feedback conversation with limited priorities and learner-stated next steps, and move remaining points into a written follow-up.",
          },
          {
            type: "single",
            prompt: "A learner shows you evidence that your feedback was based on a misreading of their work. What does the evidence-versus-pressure test suggest?",
            options: [
              "Change the feedback, because the same evidence from a calm learner would change your view",
              "Ask the learner to put the objection in writing, with references to the work, before you consider it",
              "Change the feedback only if the learner is clearly upset or unhappy about the result they received",
              "Keep the feedback, because changing it would encourage other learners to argue about theirs",
            ],
            answer: 0,
            feedback: [
              "Correct. New evidence should change feedback, regardless of how it is presented.",
              "Adding hurdles to a valid correction is unfair and delays putting it right.",
              "Emotion is not evidence. The reason to change is the evidence.",
              "Holding a judgement you know is wrong undermines trust in all your feedback.",
            ],
            explain: "Change your judgement for evidence, not for pressure. The test asks whether the same evidence from a calm learner would change your view.",
          },
          {
            type: "multi",
            prompt: "Which activities build learners' ability to make judgements about quality? Select all that apply.",
            options: [
              "Receiving a grade with no comments",
              "Structured peer review using the rubric",
              "Waiting for the mentor's comments and reading them once the grade is released",
              "Memorising the wording of each rubric descriptor",
                "Comparing a draft with exemplars, then self-assessing it against each criterion",
            ],
            answers: [1, 4],
            feedback: [
              "No. A bare grade gives learners nothing to judge with.",
              "Yes. Reviewing others' work with the rubric builds judgement.",
              "No. Waiting for and reading the mentor's verdict is passive: the learner receives a judgement rather than making one.",
              "No. Knowing the wording helps, but judgement develops by applying criteria to real work, such as exemplars or a peer's draft.",
                "Yes. Comparing with exemplars and applying the criteria to their own draft makes learners practise judging quality.",
            ],
            explain: "Evaluative judgement grows when learners actively compare work with criteria and examples, as in structured peer review, self-assessment with evidence or ranking exemplars. Receiving judgements or memorising wording does not exercise it.",
          },
          {
            type: "fill",
            prompt: "A learner's capacity to understand, judge and act on feedback, including managing the feelings it brings, is called feedback ____.",
            accept: ["literacy", "feedback literacy"],
            explain: "Feedback literacy can be taught through exemplars, self-assessment, feedback requests, action logs and explicit discussion of reactions to feedback.",
          },
        ],
      },
    },
    {
      id: "boundaries-and-ethics",
      title: "Boundaries and ethics in mentoring",
      summary: "Manage the power in mentoring relationships, handle dual relationships and conflicts of interest, set out confidentiality and contact boundaries, respond to safeguarding concerns and protect your own wellbeing.",
      lessons: [
        {
          id: "power-dual-relationships",
          title: "Power, dual relationships and conflicts of interest",
          objectives: [
            "Identify the sources of power a mentor holds over a learner",
            "Distinguish situations that need no action, need declaring and managing, or should not go ahead",
            "Describe how to declare and manage a dual relationship or conflict of interest",
          ],
          body: `Mentoring feels informal, which makes it easy to forget that it is not an equal relationship. Mentors usually hold power that learners do not, and the ethics of mentoring are largely about using that power carefully.

## Where a mentor's power comes from

- **Judgement.** You score work, sign off evidence and decide whether something passes.
- **Access.** You may write references, make introductions or know about job openings.
- **Knowledge.** You know the standard, the system and the unwritten rules.
- **Information.** Learners tell you about their circumstances and difficulties.

Because of this, a learner may find it hard to refuse a request, disagree with you or raise a complaint, even when you would welcome it. A request that would be a casual favour between equals, such as "could you help test my side project this weekend?", can feel like an obligation to a mentee.

## Dual relationships

A **dual relationship** exists when you hold a second role with the same learner: their line manager, a friend, a neighbour, a relative, a fellow volunteer or a business contact. In small communities, such as a local coding club or a niche open-source project, dual relationships are often unavoidable. The risk is that one role leaks into the other: you are softer in marking because you are friends, or harsher because of a workplace disagreement, and the learner cannot tell which role you are speaking from.

## Conflicts of interest

A **conflict of interest** exists when you have a personal, financial or professional interest in an outcome that you are supposed to judge impartially. Examples include assessing a relative's work, recommending learners to your own company for a referral bonus, or reviewing a contribution that competes with your own.

## Three kinds of response

| Response | When | Example |
|---|---|---|
| **No action needed** | The contact is public, shared with everyone, or ordinary professional practice | Recommending a free resource to the whole cohort |
| **Declare and manage** | A second role or interest exists, but safeguards can keep judgements fair | Your employer is hiring and a mentee applies; you declare it and stay off the hiring panel |
| **Do not proceed** | The interest or relationship makes fair judgement or a safe relationship impossible | Scoring your partner's capstone; a romantic relationship with a current mentee |

**Declaring and managing** usually means: tell your programme lead in writing; remove yourself from decisions about that learner (for example, a colleague scores their work); keep records of what you did; and tell the learner how it will work. On relationships with mentees, many organisations have explicit rules. Follow your organisation's policy and the law where you work.

## Worked example: an apprentice's line manager as mentor

*Fictional case.* In Brightwater Training's apprenticeship, each apprentice has a workplace mentor at their employer. At a small agency, the only experienced developer, Marta, is both the line manager and the workplace mentor of Leon, an apprentice. She also writes the witness statements that support his portfolio evidence.

The assessor, Grace, recognises a dual relationship. It cannot be avoided, because the agency has no one else, so she manages it:

1. **Make it visible.** Grace records the dual role in Leon's file and discusses it openly with Marta and Leon.
2. **Separate the roles.** Mentoring conversations about learning happen in a separate weekly slot from performance reviews, so Leon knows which conversation he is in.
3. **Add an independent check.** For portfolio evidence that relies on Marta's witness statements, Grace asks for supporting artefacts (tickets, commits) and second-marks a sample.
4. **Give Leon another route.** Grace tells Leon he can raise concerns about his mentoring directly with her, without going through Marta.

Six weeks later, Leon tells Grace that he had been reluctant to admit difficulties in mentoring sessions in case it affected his performance review. The separate route meant the problem was caught early.

## Common mistakes

- **Assuming good intentions are enough.** You may be scrupulously fair, but if the learner or others cannot see the safeguards, trust suffers. Declare even when you are confident.
- **Asking favours.** Unpaid help with your project, testimonials for your business or social invitations put mentees in an awkward position. Do not ask.
- **Hiding a conflict to avoid fuss.** A conflict discovered later does far more damage than one declared at the start.
- **Thinking only about money.** Friendship, rivalry, shared identity and past disagreements can all bias judgement.

## Where this applies

Bootcamps whose mentors work for hiring partners, open-source projects where maintainers' employers compete, universities where teaching assistants mark friends' work, and workplace mentoring schemes all need clear routes for declaring and managing dual roles and conflicts.`,
          keyTerms: [
            {
              term: "Power imbalance",
              definition: "The difference in influence between a mentor, who may judge, recommend or advise, and a learner, who depends on those judgements.",
            },
            {
              term: "Dual relationship",
              definition: "Holding a second role with the same learner, such as manager, friend or relative.",
            },
            {
              term: "Conflict of interest",
              definition: "A personal, financial or professional interest in an outcome you are meant to judge impartially.",
            },
          ],
          exercise: {
            type: "classify",
            title: "No action, declare, or do not proceed?",
            prompt: "Sort each mentoring situation by the most appropriate response.",
            categories: ["No action needed", "Declare and manage", "Do not proceed"],
            items: [
              {
                text: "A mentor recommends a free online tutorial to the whole cohort",
                category: "No action needed",
              },
              {
                text: "A mentor is asked to score the final project of their flatmate",
                category: "Do not proceed",
              },
              {
                text: "A mentor's employer is recruiting, and one of their mentees applies",
                category: "Declare and manage",
              },
              {
                text: "A mentor asks a mentee to build features for the mentor's side business, unpaid, \"for the experience\"",
                category: "Do not proceed",
              },
              {
                text: "An apprentice's only workplace mentor is also their line manager",
                category: "Declare and manage",
              },
              {
                text: "A mentor answers a learner's question in the course's public discussion forum",
                category: "No action needed",
              },
              {
                text: "A mentor starts a romantic relationship with a current mentee",
                category: "Do not proceed",
              },
            ],
            explain: "Public, shared, ordinary professional contact needs no action. Where a second role or interest exists but safeguards can keep judgements fair, declare it and manage it, for example by stepping off a decision. Where the interest or relationship makes fair judgement or a safe relationship impossible, or exploits the power imbalance, do not proceed, and follow your organisation's policy.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You are a bootcamp mentor. Your company has a referral scheme that pays employees a bonus when a recommended candidate is hired. One of your mentees, who is strong but not the strongest, asks you to refer them.",
              prompt: "What is the most appropriate response?",
              options: [
                "Refer only your strongest mentees, keep the bonus scheme to yourself, and say nothing about it to your lead or the others",
                "Tell your lead about the scheme, explain to the mentee how you'll handle it, and apply your usual criteria",
                "Refer them quietly, and treat the bonus as an ordinary company benefit that nobody needs to hear about",
                "Refuse to refer any mentee from now on, without explaining why, to avoid any question of bias",
              ],
              answer: 1,
              feedback: [
                "Your selection may be fair, but the undisclosed bonus means nobody else can check that, and learners who were not referred cannot see why.",
                "The interest is out in the open, the programme can make sure learners are treated consistently, and your mentee knows the rules, which are the same criteria you would apply to anyone. Learners are less likely to suspect favouritism.",
                "A hidden financial interest could bias which mentees you refer. If it comes to light, learners and colleagues may question your past judgements.",
                "Learners may lose a legitimate opportunity, and the unexplained refusal may feel personal.",
              ],
              explain: "A financial interest in a learner's outcome is a conflict of interest. Declare it and manage it with consistent criteria.",
            },
            {
              type: "multi",
              prompt: "Which are sources of a mentor's power over a learner? Select all that apply.",
              options: [
                "Knowing the standard, the system and its unwritten rules",
                "Scoring or signing off the learner's work",
                "Knowing the learner's personal difficulties",
                "Writing references or making introductions",
                "Sharing free learning resources with the whole cohort",
              ],
              answers: [0, 1, 2, 3],
              feedback: [
                "Yes. Knowing how the system works, including its unwritten rules, gives a mentor influence that the learner lacks.",
                "Yes. Judgement over outcomes is a central source of power.",
                "Yes. Information about a learner's circumstances can be misused, even unintentionally.",
                "Yes. Access to opportunities gives mentors influence over learners' futures.",
                "No. Open resources give everyone the same help, and nothing the learner needs depends on the mentor's goodwill or judgement.",
              ],
              explain: "Mentors' power comes from judgement, access, knowledge and information. Recognising it helps you use it carefully.",
            },
          ],
          takeaways: [
            "Mentoring involves power: judgement, access, knowledge and information.",
            "Dual relationships are sometimes unavoidable; make them visible and separate the roles.",
            "Declare conflicts of interest early and step back from the decisions they affect.",
            "Do not ask mentees for favours, and follow your organisation's policy on relationships.",
          ],
        },
        {
          id: "confidentiality-and-contact",
          title: "Confidentiality and contact boundaries",
          objectives: [
            "Explain the limits of confidentiality in a mentoring relationship",
            "Write a confidentiality statement to give learners at the start of mentoring",
            "Set contact channels and times that protect both learners and mentors",
          ],
          body: `Learners tell mentors things: that they are struggling, that they are thinking of leaving, that something at home is making work hard. Trust depends on handling this well. That does not mean keeping everything secret. It means being clear, from the start, about what you keep private, what you share and why.

## Confidentiality has limits

You cannot promise absolute confidentiality. Most mentoring programmes expect mentors to share some information:

- **Progress information** with programme staff, such as whether a learner is on track.
- **Concerns about safety**, for the learner or others, with the person your organisation designates, the same day (next lesson).
- **Information the law requires you to share**, which varies by country and setting.

What you should keep private is everything else: personal details shared in confidence, a learner's opinions about others, and anything not needed by the people you share with. The principle is **need to know**: share the minimum necessary, with the people who need it, for a legitimate purpose.

## Say it at the start

Learners should hear the limits *before* they disclose anything, not afterwards. A short statement at the first meeting works:

> "I keep what you tell me private where I can, but I can't promise to keep it secret. There are three things I have to share. I share your progress with the programme team so they can support you. If I'm worried that you or someone else might be at risk of harm, I pass that on the same day to the person responsible for safeguarding. And I have to share anything the law requires me to. I'll tell you first if it's safe to do so and doesn't delay getting help."

## Records and calibration

Records should be factual, relevant and stored where your organisation says, not in personal notebooks or private chats. Data protection rules differ between countries, so follow your organisation's policy and the law where you work.

Calibration creates its own confidentiality risks. When mentors discuss work samples or share stories about learners, anonymise them, use work only with permission, and keep discussions about learners' personal circumstances out of calibration meetings entirely.

## Contact channels and times

Where and when you communicate is also a boundary.

- **Use approved channels.** Your organisation's learning platform, email or chat workspace, not your personal phone number or social media.
- **Agree response times.** For example, "I reply within two working days; I don't reply in the evenings or at weekends." This protects your wellbeing and sets realistic expectations.
- **With children and young people,** avoid private one-to-one messaging. Use group channels or logged platforms, copy in another responsible adult where your policy requires, and never move contact to personal accounts. Rules for working with minors vary; follow your organisation's policy and the law where you work.
- **With adults,** one-to-one contact on approved platforms is usually fine, but keep it professional and on the platform.

## Worked example: a coding club direct message

*Fictional case.* Parkside Coding Club runs Saturday sessions for 11- to 16-year-olds, staffed by volunteer mentors. The club's policy says mentors communicate with members only through the club's group chat, which a coordinator can see.

A volunteer, Jonah, receives a friend request on a personal social media account from Amy, a 15-year-old member, followed by a message: "Can I message you here? It's easier. I have a question about my game but also something else I don't want to say in the group."

1. **He does not accept the request or reply on the personal account.** He keeps the message, because its exact words matter.
2. **He tells the club's safeguarding lead and the coordinator, Sam, the same day**, including the "something else" phrase. He does not wait to find out what it means. If the message had suggested that anyone was in immediate danger, he would have contacted the emergency services first.
3. **The safeguarding lead decides the response that day.** She records the contact and decides who will speak to Amy, how soon and by which approved route. Nobody mentions the "something else" in the group chat.
4. **Amy hears back that day.** The lead first checks that the contact number in the club's records is safe to use. She and Sam then phone Amy together and log the call, so it is not private one-to-one contact. Sam thanks Amy and offers a time to talk before Saturday. He explains that he can't promise to keep a worry about safety secret. The lead also decides whether and when to tell a parent or carer, because that is not always safe.
5. **At the next session,** Jonah tells Amy in a quiet but visible corner of the room: "I can't chat on my personal account. It's a club rule that keeps everyone safe. I'm happy to help with your game here or in the club chat."

Amy asks her game question in the club chat. She tells Sam about the other matter when they talk, and he passes it to the safeguarding lead the same day.

## Common mistakes

- **Promising secrecy.** "This stays between us" is a promise you may have to break, which damages trust more than an honest explanation.
- **Explaining limits only after a disclosure.** Learners should hear the limits before they decide what to share.
- **Oversharing in team meetings.** Calibration and mentor meetings need learners' work, not their life stories.
- **Drifting onto personal channels.** It usually starts with convenience. Keep contact on approved platforms.

## Where this applies

Online cohorts, apprenticeships, writing centres and open-source mentoring schemes all need a confidentiality statement and agreed channels. Write yours once, check it against your organisation's policy, and use it at every first meeting.`,
          keyTerms: [
            {
              term: "Limits of confidentiality",
              definition: "The circumstances in which a mentor must share information, explained to learners at the start.",
            },
            {
              term: "Need to know",
              definition: "Sharing only the minimum information necessary, with people who need it, for a legitimate purpose.",
            },
            {
              term: "Approved channel",
              definition: "A communication route your organisation has authorised for contact with learners, such as its learning platform.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write your confidentiality and contact agreement",
            prompt: `Write the agreement you would give a learner at your first mentoring meeting. Check your organisation's policy first, if it has one.

1. A confidentiality statement in plain language: what stays private, what you share, with whom, and why.
2. What you will do if you ever have to share something, including telling the learner first where that is safe and does not delay a safety concern.
3. The channels you will use, and the ones you will not.
4. Your response times and availability.
5. Any additional rules if you mentor children or young people.
6. One sentence on how you will handle learners' work and stories in team calibration meetings.`,
            guidance: `**What a strong answer contains**

- A statement a learner could understand in one reading, with no promise of secrecy.
- Named exceptions: progress sharing with the programme, safety concerns passed to a designated person the same day, and legal obligations, described without claiming one country's law applies everywhere.
- A commitment to tell the learner before sharing, where that is safe and does not delay a safety concern.
- Specific approved channels and an explicit list of channels you will not use, such as personal phone numbers or social media.
- Realistic response times that protect your own time.
- For work with minors: no private one-to-one messaging, use of group or logged channels, and reference to your organisation's policy and the law where you work.
- Anonymisation and permission for work samples in calibration.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Plain-language statement with clear limits, specific channels and times, minors' rules where relevant, and a calibration privacy commitment, all aligned with organisational policy |
| Developing | Clear on some limits but vague on channels or times, or omits calibration |
| Not yet | Promises secrecy, leaves out safety concerns, or uses personal channels |

**Sample answer outline (online bootcamp mentor)**

- "I keep what you tell me private where I can, but I can't promise to keep it secret. I share your progress with the programme team. If I'm worried about your safety or someone else's, I'll pass that to our welfare lead the same day. I also have to share anything the law requires me to. I'll tell you first if that's safe and doesn't delay getting help."
- Channels: the bootcamp's chat workspace and video tool; not my phone, not personal social media.
- Times: weekdays 9 to 5; replies within one working day.
- Calibration: I share only anonymised work, with your permission, and never your personal circumstances.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "At the end of a mentoring session, an adult learner says, \"Can I tell you something if you promise not to tell anyone?\"",
              prompt: "What is the best response?",
              options: [
                "Say \"Of course\" so they keep talking, and decide later whether you need to share it",
                "Tell them gently that you can't hear anything personal in mentoring sessions, and end the session",
                "Explain kindly that you can't promise secrecy if someone may be at risk, then let them choose what to share",
                "Promise not to tell anyone, so they feel safe enough to say what is worrying them",
              ],
              answer: 2,
              feedback: [
                "This is a promise you may break, made knowingly, which is worse than an honest explanation.",
                "The learner may have something important to say and now has nowhere to say it. They may not try again.",
                "You can keep most things private, and saying so honestly lets the learner make an informed choice about what to share. If they do disclose something serious, you have not broken a promise, and their trust is more likely to survive you passing it on.",
                "If they disclose a risk, you will have to break the promise, which damages trust and may make them less willing to seek help again.",
              ],
              explain: "Never promise absolute confidentiality. Explain the limits before the learner discloses, so they can choose.",
            },
            {
              type: "single",
              prompt: "A 14-year-old member of your coding club asks to message you on a personal messaging app. What should you do?",
              options: [
                "Agree, as long as you both talk only about coding and keep the conversation professional at all times",
                "Decline, explain you only use the club's approved group channels, and tell the coordinator the same day",
                "Ignore the request and say nothing to anyone, so that it doesn't become a bigger issue",
                "Agree, but delete the messages afterwards so that nothing personal is kept on your own phone",
              ],
              answer: 1,
              feedback: [
                "Private one-to-one channels with a minor are a safeguarding risk whatever the topic, and most organisations forbid them.",
                "Correct. Approved, visible channels protect the young person and you, and the coordinator can act quickly if anything else is needed. If the request hints at a worry, tell the safeguarding lead that day too.",
                "Ignoring it leaves the young person without a clear answer and leaves the organisation unaware of a possible concern.",
                "Deleting messages removes the record that protects everyone and makes the contact look secretive.",
              ],
              explain: "With children and young people, keep contact on approved, visible channels and tell the responsible person the same day about requests to move elsewhere.",
            },
          ],
          takeaways: [
            "Never promise secrecy; explain the limits of confidentiality before learners disclose.",
            "Share on a need-to-know basis, and follow your organisation's policy and the law where you work.",
            "Use approved channels and agreed response times; avoid private one-to-one messaging with minors.",
            "Keep learners' personal circumstances out of calibration, and anonymise work samples.",
          ],
        },
        {
          id: "safeguarding-and-wellbeing",
          title: "Safeguarding concerns and mentor wellbeing",
          objectives: [
            "Sequence an appropriate response to a safeguarding disclosure made during mentoring",
            "Distinguish the mentor's role (notice, listen, record, refer) from investigating or diagnosing",
            "Plan practical steps to protect your own wellbeing as a mentor",
          ],
          body: `Mentoring builds trust, and trust means that learners sometimes tell mentors about serious things: abuse, exploitation, self-harm, threats or a situation that makes them unsafe. These are **safeguarding concerns**. The Supporting Struggling Learners course covers safeguarding in general. This lesson covers what is specific to mentoring, and the effect such work can have on you.

:::warning Policies and laws differ
What counts as a safeguarding concern, who you must tell and how quickly, and the differences between children and adults, all depend on your organisation and your country. Follow your organisation's policy and the law where you work. If your organisation has no policy, ask who is responsible before you start mentoring. Whatever the policy says, never leave a possible concern about a child until the next day.
:::

## Your role: notice, listen, record, refer

A mentor is not an investigator, counsellor or diagnostician. Your job is to:

- **Notice** signs that something may be wrong: changes in behaviour, comments that worry you, or a direct disclosure.
- **Listen** calmly, without judging or showing shock.
- **Record** what you saw and heard, factually.
- **Refer** to the designated person (often called a safeguarding lead or welfare officer) through your organisation's procedure.

You do not need to be certain. If you are worried, pass it on the same day. The designated person decides what happens next. If you cannot reach them, or the concern is about them, contact their deputy, your local child or adult protection service, or the police that day.

## Responding to a disclosure

**At any point, if someone is in immediate danger, contact the emergency services first.** Then tell the designated person. Otherwise:

1. **Stay calm and listen.** Let the learner speak. Do not interrupt or press for detail.
2. **Do not investigate.** Avoid leading questions ("Did he hit you?"). If you need to clarify, use open prompts such as "Tell me more" or "What happened next?", and keep them few.
3. **Reassure without promising.** "You were right to tell me." Do not promise secrecy or outcomes you cannot guarantee.
4. **Explain what happens next.** "I need to pass this on to our safeguarding lead, who can help. I'll tell you what I'm doing."
5. **Record promptly.** Write down what was said, in the learner's own words where possible, with the date, time and what you did. Record facts, not your interpretations. Do not let writing it up delay the referral.
6. **Refer the same day,** or sooner if your policy says so, through the official route. Do not discuss it with other mentors or in calibration meetings.

## Worked example: a disclosure in an apprenticeship review

*Fictional case.* During a video progress review, Grace, an assessor at Brightwater Training, notices that Leon's camera is off, which is unusual, and that he has missed two submissions. She asks, "How are things going generally?" After a pause, Leon says that he has been sleeping in his car for two weeks after "things got bad at home", and that someone there has threatened him.

Grace stays calm and says, "Thank you for telling me. That sounds really hard." She does not ask who made the threat or press for detail. She asks, "Are you safe right now?" Leon says he is, for tonight.

She explains: "I need to pass this on to our safeguarding lead so we can look at what support you need. I'll only tell them. They may need to involve other people to keep you safe, and they'll talk to you about that where they can." Leon agrees. Under Brightwater's policy, Grace would have to refer it even if he did not.

Straight after the call, Grace writes down what Leon said in his words, the time and what she told him. She calls the safeguarding lead within the hour, as Brightwater's policy requires, and submits the written record. The lead contacts Leon that afternoon and puts him in touch with support services. Grace's role from then on is to support his learning, including agreeing extensions, and to pass on any further concerns.

## Mentor wellbeing

Hearing difficult disclosures, supporting struggling learners and carrying many mentees can take a toll. Signs to watch in yourself include dreading sessions, thinking about mentees' problems out of hours, or becoming irritable. Practical protections:

- **Debrief** after a difficult disclosure with the safeguarding lead or a supervisor, without breaching confidentiality.
- **Hold your scope.** You are a mentor. If you find yourself acting as a counsellor, a lender or a crisis line, refer on.
- **Limit your caseload and hours,** and keep the response times you agreed.
- **Use supervision or peer support** if your organisation offers it, and your own support services if you need them.

## Common mistakes

- **Investigating.** Asking for details or questioning others can harm the learner and any later process.
- **Waiting for certainty.** Holding back because you are "not sure it's serious enough" can leave someone at risk. Refer the same day and let the designated person judge.
- **Diagnosing.** Saying "I think you're depressed" is outside your role. Notice, be kind and signpost.
- **Carrying it alone.** Keeping a disclosure to yourself out of loyalty helps no one and can harm you.

## Where this applies

Bootcamp mentors, apprenticeship assessors, writing centre tutors and open-source mentors can all receive disclosures, often in one-to-one settings. Knowing your organisation's procedure and designated person before you need them is the most useful preparation you can make.`,
          keyTerms: [
            {
              term: "Safeguarding concern",
              definition: "A worry that a learner or someone else may be at risk of harm, abuse or exploitation.",
            },
            {
              term: "Designated person",
              definition: "The person your organisation names to receive and act on safeguarding concerns, often called a safeguarding lead.",
            },
            {
              term: "Notice, listen, record, refer",
              definition: "The mentor's role in safeguarding, as distinct from investigating or diagnosing.",
            },
          ],
          exercise: {
            type: "order",
            title: "Respond to a disclosure",
            prompt: "A learner discloses during a mentoring session that they are being harmed. No one is in immediate danger. Put a mentor's response in a sensible order. (If anyone is in immediate danger, contacting the emergency services comes first.)",
            items: [
              "Stay calm and listen without interrupting or pressing for detail",
              "Reassure them that they were right to tell you, without promising secrecy",
              "Explain that you need to pass it to the designated person, and what will happen next",
              "Write down what was said, in their words, with the date, time and what you did",
              "Refer to the designated person through your organisation's procedure, the same day",
              "Seek a debrief or support for yourself, without sharing details beyond the procedure",
            ],
            explain: "Listening comes first, so the learner can say what they need to. Reassurance without false promises keeps trust. Explaining next steps prepares them for the referral. A prompt factual record supports the designated person, and the same-day referral puts the concern where it can be acted on. Looking after yourself afterwards is part of doing this work sustainably.",
          },
          check: [
            {
              type: "scenario",
              scenario: "During a bootcamp one-to-one, a learner says that their partner controls their money and has threatened them if they keep attending the course. They ask you not to tell anyone.",
              prompt: "What is the best response?",
              options: [
                "Ask detailed questions about the partner and what has happened, so you can judge how serious it is",
                "Advise them to leave their partner immediately and offer to help them find somewhere to stay",
                "Promise to keep it secret, since the learner is an adult and has the right to decide who knows",
                "Listen calmly, say you can't keep it secret, ask if they're safe now, then record and refer per your policy",
              ],
              answer: 3,
              feedback: [
                "Investigating is not your role. Detailed questioning can distress the learner and harm any later process.",
                "This is advice and practical help outside your role, and acting on it without specialist support could increase the learner's risk.",
                "You may leave someone at risk, and if you later need to share it, you will have broken a promise. Policies on adults differ, so check yours, but never promise secrecy before you know what you will hear.",
                "The learner is heard, thanked and not judged, and the concern reaches the designated person the same day. If they are not safe now, emergency services come first. Being honest about what you must do keeps as much trust as possible. Whether and how the learner is supported then depends on your organisation's procedure and the law where you work.",
              ],
              explain: "Notice, listen, record and refer the same day. If anyone is in immediate danger, contact the emergency services first. Do not promise secrecy, investigate or advise beyond your role; follow your organisation's policy and the law where you work.",
            },
            {
              type: "multi",
              prompt: "Which of these protect a mentor's own wellbeing? Select all that apply.",
              options: [
                "Replying to every message the same evening so nothing builds up",
                "Referring learners on when their needs go beyond your role",
                "Giving mentees your personal number so you are always reachable",
                "Debriefing after a difficult disclosure with the safeguarding lead or a supervisor",
              ],
              answers: [1, 3],
              feedback: [
                "No. Always replying at once erodes time boundaries and sets expectations you cannot sustain. Agreed hours and response times protect you instead.",
                "Yes. Holding your scope stops you carrying responsibilities you are not equipped for.",
                "No. Being always reachable erodes boundaries, raises safeguarding risks and leads to exhaustion.",
                "Yes. A debrief lets you process the experience without breaching confidentiality.",
              ],
              explain: "Debriefing and referring on protect mentors, as do agreed hours and response times. Being always reachable, or always replying at once, does the opposite.",
            },
          ],
          takeaways: [
            "Your safeguarding role is to notice, listen, record and refer, not to investigate or diagnose.",
            "Never promise secrecy; explain what you will do and refer through the official route the same day.",
            "If anyone is in immediate danger, contact the emergency services first.",
            "Follow your organisation's policy and the law where you work, and know your designated person in advance.",
            "Protect your own wellbeing with debriefs, time boundaries and a clear sense of scope.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "You are about to join a calibration session in which you will score anonymised capstone projects. Partway through, you recognise one project as your cousin's from its distinctive topic.",
            prompt: "What should you do?",
            options: [
              "Score it slightly lower to make sure you are not being lenient",
              "Score it as fairly as you can, say nothing to anyone, and treat it as just another anonymised project",
              "Tell the facilitator you recognise the project and ask for your score on it to be excluded",
              "Score it with the others, then mention the connection to the facilitator after the session has finished",
            ],
            answer: 2,
            feedback: [
              "Over-correcting is still a bias, and it is unfair to your cousin.",
              "Even with good intentions, your judgement may be biased, and if it emerges later, others may doubt the session's results.",
              "The conflict is visible and managed, the team's agreement figures stay clean, and the facilitator may also realise that the project was not anonymised enough.",
              "Disclosing is right, but doing it afterwards means your possibly biased score has already been revealed and discussed, and may have influenced others. Declare before you score.",
            ],
            explain: "Recognising a learner creates a conflict of interest even in anonymised scoring. Declare it and step back from that decision.",
          },
          {
            type: "scenario",
            scenario: "In a calibration meeting, a mentor starts explaining a sample's low score by describing the learner's family problems and mental health in detail.",
            prompt: "As facilitator, what should you do?",
            options: [
              "Record the details in the calibration log as background for any mentor who marks this learner in future",
              "Adjust the score upwards to reflect the learner's circumstances, and note in the log that the work was produced under strain",
              "Let them continue, since the context helps everyone understand why the work came out as it did",
              "Gently stop the discussion, refocus on the work against the criteria, and suggest the proper route for welfare concerns",
            ],
            answer: 3,
            feedback: [
              "Recording personal details in a calibration log spreads sensitive information far beyond need to know.",
              "Scores should reflect the work against the criteria. Circumstances may justify extensions or support, handled separately.",
              "Personal information is shared with people who do not need it, and it may bias the group's scoring.",
              "The learner's privacy is protected, the meeting returns to the evidence, and any genuine concern goes to the person who can act on it.",
            ],
            explain: "Calibration discussions should concern the work, not learners' personal lives. Welfare concerns go through the proper route.",
          },
          {
            type: "multi",
            prompt: "When managing an unavoidable dual relationship, which steps help? Select all that apply.",
            options: [
              "Letting your more senior role decide whenever the two roles conflict",
              "Keeping the dual role private so the learner is not embarrassed",
              "Adding an independent check, such as second marking, for decisions you make",
              "Recording the dual role and telling the programme lead",
            ],
            answers: [2, 3],
            feedback: [
              "No. Letting one role override the other blurs the boundaries. Keep conversations in each role separate and add independent checks.",
              "No. Hiding it removes the safeguards and damages trust if discovered.",
              "Yes. Independent checks protect fairness and your credibility.",
              "Yes. Visibility is the first safeguard.",
            ],
            explain: "Make dual relationships visible, keep the roles separate rather than letting one override the other, and add independent checks.",
          },
          {
            type: "single",
            prompt: "Which statement best describes a mentor's role when they have a safeguarding concern?",
            options: [
              "Investigate carefully until you are certain what happened, then report it",
              "Notice, listen, record and refer to the designated person, following your policy and the law",
              "Keep it confidential unless the learner agrees that it can be shared with others",
              "Decide for yourself whether the concern is serious enough to pass on, then act on that decision",
            ],
            answer: 1,
            feedback: [
              "Investigating is not the mentor's role and can cause harm.",
              "Correct. The designated person decides what happens next.",
              "Safeguarding concerns may need to be passed on without consent, depending on policy and law.",
              "If you are worried, refer the same day; the designated person judges seriousness.",
            ],
            explain: "Mentors notice, listen, record and refer the same day. They do not investigate or decide alone whether a concern is serious enough.",
          },
          {
            type: "order",
            prompt: "Put these steps for declaring and managing a conflict of interest in order.",
            items: [
              "Recognise the interest or relationship",
              "Tell your programme lead in writing",
              "Step back from decisions affected by the conflict",
              "Tell the learner how decisions about them will be made",
              "Review the arrangements when the affected decisions are complete and update the record",
            ],
            explain: "You must first recognise the conflict, then make it visible. Stepping back protects the decision, explaining it protects the learner's trust, and a record that is reviewed once the affected decisions are complete protects everyone if questions arise later.",
          },
          {
            type: "short",
            prompt: "A new volunteer mentor asks why they should not just promise learners total confidentiality, since it would make learners trust them more. In three or four sentences, explain your answer.",
            modelAnswer: "A promise of total confidentiality is one you may have to break, for example if a learner discloses that they or someone else is at risk, when the programme needs progress information, or when the law requires you to share something. Breaking a promise does more damage to trust than explaining the limits honestly at the start. Learners who know the limits can choose what to share, and if you do have to pass something on, they are not betrayed. The details depend on your organisation's policy and the law where you work, so check them before you start.",
            keyPoints: [
              "You may have to share safeguarding concerns, progress information or anything the law requires",
              "Breaking a promise damages trust more than honest limits",
              "Explaining limits first lets learners make informed choices",
              "Follow your organisation's policy and the law where you work",
            ],
          },
        ],
      },
    },
    {
      id: "calibration-programme",
      title: "Calibration as an ongoing programme",
      summary: "Onboard new mentors into a shared standard, recalibrate on a schedule, monitor drift with simple data and quality-assurance sampling, and review the whole course.",
      lessons: [
        {
          id: "onboarding-and-recalibration",
          title: "Onboarding new mentors and recalibrating",
          objectives: [
            "Sequence an onboarding route that brings a new mentor into the team's standard",
            "Set a locally agreed readiness check for independent scoring without borrowing universal thresholds",
            "Decide when a team should recalibrate",
          ],
          body: `A single calibration session improves agreement for a while. A **calibration programme** keeps it there as mentors join and leave, cohorts change and rubrics are revised. It has three parts: bringing new mentors in, recalibrating on a schedule, and monitoring between sessions (next lesson).

## Why onboarding matters most

New mentors bring standards from elsewhere: their own education, a previous employer, another bootcamp. Left alone, they learn the team's standard informally, from whichever colleague they sit next to, which is how group drift spreads. A structured onboarding route makes the anchors and the calibration log, not the nearest colleague, the source of the standard.

## An onboarding route

1. **Read the rubric and feedback guide** with an experienced mentor, focusing on clarifications recorded in the calibration log.
2. **Study the annotated anchors,** typical and boundary, for each level.
3. **Score a practice set** of samples whose levels the team has already agreed, independently, then compare with the agreed levels and discuss every difference with an experienced mentor.
4. **Co-mark live work.** The new mentor and an experienced mentor score the same live submissions independently and compare before results are released.
5. **Readiness check.** The new mentor scores a fresh set of agreed samples. The team decides in advance what counts as ready, for example: on each criterion, most scores match the agreed level, none are two or more levels away, and every pass/not yet decision is correct. Set this locally; there is no universal threshold.
6. **Independent scoring with second marking,** of all or most of the new mentor's work at first, tapering as agreement is shown.
7. **Join regular calibration** with the whole team.

New mentors' written feedback needs the same care. During co-marking, compare comments as well as scores, using the feedback guide: are comments specific, criteria-referenced and forward-looking?

## When to recalibrate

| Trigger | Why |
|---|---|
| Before each major marking round | Refreshes anchors in memory before decisions with consequences |
| When the brief or rubric changes | Old anchors may no longer fit; new descriptors need shared reading |
| When monitoring shows drift or low agreement | Fixes problems before they affect more learners |
| When several new mentors join | Prevents new standards from mixing in unnoticed |
| At least once a year, even if nothing seems wrong | Catches slow group drift and refreshes anchors |

Recalibration sessions can be shorter than the first: five or six samples, chosen to include the boundary cases that caused trouble last time.

## Worked example: scaling a mentor team

*Fictional case.* Northgate Code School grows from one cohort to three, and its mentor team from five to fifteen. The lead mentor, Sofia, worries that the standard the original five built will dilute.

1. **She writes down what was informal.** The calibration log from two years of sessions becomes a short "how we read the rubric" document, with links to anchors.
2. **She builds a practice set.** Ten past projects with agreed levels on all four criteria, permissions confirmed and anonymised.
3. **She pairs each new mentor with an original mentor** for co-marking during their first capstone round.
4. **She agrees a readiness check with the team** before anyone takes it: on ten fresh agreed samples, at least eight of the ten scores on each criterion at the agreed level (a figure this team chose), no score two or more levels away, and every pass/not yet decision correct.
5. **She schedules recalibration** before each capstone round, using five samples, at least two of them boundary cases from the previous round.

In the first round, two of the ten new mentors do not meet the readiness check. Both have a pattern: they score testing one level higher than agreed on most samples. Their co-marking partners walk them through the testing anchors, and both meet the check two weeks later. Without the check, their lenient testing scores would have reached learners.

## Common mistakes

- **Onboarding by shadowing alone.** Watching an experienced mentor shows their habits, including their rater effects. Shadowing works best alongside anchors and independent practice against agreed levels.
- **Borrowing a threshold from elsewhere.** A readiness criterion should reflect your scale, your stakes and your samples. Decide it as a team and write down why.
- **Treating the readiness check as a test of worth.** Frame it as calibration, not judgement. Mentors who do not meet it yet need more practice, not a verdict.
- **Recalibrating only when things go wrong.** By then, learners have already received inconsistent results.
- **Losing the log.** If decisions live only in experienced mentors' heads, they leave when those mentors leave.

## Where this applies

Universities onboarding new teaching assistants each term, apprenticeship providers training new assessors, open-source projects adding reviewers and volunteer organisations with high turnover all need the same three things: a written standard with anchors, practice against agreed levels, and scheduled recalibration.`,
          keyTerms: [
            {
              term: "Calibration programme",
              definition: "An ongoing system of onboarding, scheduled recalibration and monitoring that keeps a team's standard stable over time.",
            },
            {
              term: "Practice set",
              definition: "Anonymised samples with agreed levels that new mentors score independently and compare against.",
            },
            {
              term: "Readiness check",
              definition: "A locally agreed test, on fresh samples with agreed levels, that a new mentor meets before scoring independently.",
            },
          ],
          exercise: {
            type: "order",
            title: "Sequence the onboarding route",
            prompt: "Put these onboarding steps for a new mentor in order.",
            items: [
              "Read the rubric, feedback guide and calibration log with an experienced mentor",
              "Study the annotated typical and boundary anchors",
              "Score a practice set with agreed levels and discuss every difference",
              "Co-mark live work alongside an experienced mentor",
              "Take the locally agreed readiness check on fresh samples",
              "Score independently with second marking that tapers over time",
              "Join the team's regular calibration sessions",
            ],
            explain: "The route moves from understanding the standard (rubric, log, anchors) to practising it against agreed levels, then to live work with support, a readiness check, supported independence, and finally full membership of the calibration cycle.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A university department hires four new teaching assistants two days before a large marking round. The convenor suggests they each sit with an experienced marker for an hour and then start marking.",
              prompt: "What is the most effective change, given the time available?",
              options: [
                "Ask the new markers to read the rubric, the anchors and some marked scripts overnight and then start marking",
                "Have them score a practice set against agreed levels and anchors, then second-mark their pass-line scripts",
                "Postpone the marking round until the new markers have completed a full term of structured training and shadowing",
                "Keep the plan, since an hour beside an experienced marker will pass on the team's standard and answer their questions",
              ],
              answer: 1,
              feedback: [
                "Reading descriptors and anchors alone leaves room for interpretation, and there is no practice or check before results reach students.",
                "New markers learn the team's agreed standard rather than one colleague's habits by discussing their practice scores against the anchors, and second marking at the pass line protects the decisions with the greatest consequences while they gain experience.",
                "This is unrealistic and delays results for students, when a shorter structured route plus second marking manages the risk.",
                "Shadowing passes on the experienced marker's habits, including their rater effects, and gives no check of the new markers' own judgement.",
              ],
              explain: "Even short onboarding should use agreed samples and anchors, and protect high-stakes decisions with second marking while new raters build agreement.",
            },
            {
              type: "multi",
              prompt: "Which are good triggers for recalibration? Select all that apply.",
              options: [
                "Monitoring shows one criterion with falling agreement",
                "Several new mentors have joined",
                "A mentor has been on the team for more than a year",
                "The project brief has changed",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Yes. Falling agreement is a direct signal.",
                "Yes. New mentors bring different standards.",
                "No. Length of service on its own is not a trigger, although everyone should join scheduled recalibration.",
                "Yes. Old anchors may no longer fit the new brief.",
              ],
              explain: "Recalibrate before major rounds, after changes to the brief or rubric, when monitoring shows problems, when new mentors join, and at least annually.",
            },
          ],
          takeaways: [
            "Make the anchors and calibration log, not the nearest colleague, the source of the standard.",
            "Onboard with practice against agreed levels, co-marking and a locally agreed readiness check.",
            "Recalibrate on a schedule and when the brief, team or data change.",
            "Write down informal decisions so the standard survives staff turnover.",
          ],
        },
        {
          id: "monitoring-and-quality-assurance",
          title: "Monitoring drift and quality-assurance sampling",
          objectives: [
            "Choose simple data that reveals drift and rater effects between calibration sessions",
            "Design a risk-based quality-assurance sampling plan",
            "Handle discrepancies found in second marking without silently overruling colleagues",
          ],
          body: `Between calibration sessions, you need a way to see whether the standard is holding. You do not need specialist software. A spreadsheet and a few well-chosen measures are enough for most mentor teams.

## Simple monitoring data

| Measure | What it can reveal |
|---|---|
| Each mentor's distribution of levels, compared with the team's | Severity, leniency, central tendency |
| Pass/not yet rates by mentor | Leniency or severity at the decision that matters most |
| Scores on unlabelled, unfamiliar control samples over time | Individual and group drift |
| Exact and adjacent agreement in second marking, by criterion | Criteria that need clarifying |
| A sample of written comments checked against the feedback guide | Whether feedback quality is holding up |
| Learner queries or appeals, by mentor and criterion | Places where results or feedback are unclear |

Interpret with care. Mentors may be assigned different groups of learners, so a difference in pass rates is a reason to look, not proof of a problem. Small numbers swing a lot. Look for patterns that persist across rounds.

## Quality-assurance sampling

**Quality-assurance (QA) sampling** means second-marking a planned selection of already-marked work. A **risk-based** sample focuses effort where errors matter most:

- **all** decisions near the pass line. Define "near" narrowly in advance, for example work the first marker flags as borderline, plus work that passed or failed by one level on a single criterion. Do not rely on flags alone, because a lenient marker rarely flags a doubtful pass. If your definition catches most of the work, tighten it;
- **more** of the work of new mentors, and of any mentor whose monitoring data stands out;
- a **random** sample of everything else, so every mentor's work has some chance of review.

Second marking can be **blind** (the second marker does not see the first score), which gives a truer check, or **non-blind**, which is quicker. Use blind marking for the samples you use to measure agreement.

## Handling discrepancies

When second marking disagrees, do not quietly replace the first mentor's score. Instead:

1. **Discuss** the sample with both markers against the descriptors and anchors.
2. **Use a third marker** if the two cannot agree.
3. **Record** the outcome and reason in the calibration log.
4. **Feed patterns into recalibration,** for example by using the sample as a boundary anchor.
5. **Correct learners' results** where needed, through your organisation's process.

Silent overruling teaches the first mentor nothing and hides the problem.

## Worked example: a year of calibration

*Fictional case.* This case follows Brightwater Training's five-assessor apprenticeship team through one year.

**Quarter 1: baseline.** The quality lead, Femi, runs a calibration session on eight anonymised portfolio extracts. Before discussion, average pairwise exact agreement is 55% and adjacent agreement 90%. Most exact disagreements sit at the gateway boundary. After discussion and rescoring a fresh set, exact agreement rises to 75%. The log records three descriptor clarifications.

**Quarter 2: monitoring.** Femi sets up a spreadsheet: each assessor's gateway-ready rate, scores on two unfamiliar control extracts per month (levels agreed in advance by Femi and an outside assessor), and a monthly random sample of five feedback reports checked against the feedback guide. One assessor's gateway-ready rate is noticeably higher than the team's. QA sampling of his boundary decisions finds that he accepts manager witness statements without supporting artefacts. The discrepancies are discussed with him, a clarification already in the log is re-emphasised, and two apprentices' results are reviewed through the formal process.

**Quarter 3: drift.** Control-extract scores show the whole team placing a level 3 extract at level 2 more often. In a short recalibration, the assessors realise that a strong cohort had raised their expectations. They re-anchor on the agreed extracts and record the decision.

**Quarter 4: onboarding and review.** Two new assessors join and follow the onboarding route. The feedback-quality checks show that the share of reports with a clear next step has risen since the feedback guide was introduced. Femi presents a one-page annual review: agreement figures with definitions and sample sizes, the main log decisions, actions taken, and plans for next year.

## Common mistakes

- **Monitoring without acting.** Data that nobody discusses changes nothing. Schedule a short review of the spreadsheet each month.
- **Treating differences as proof.** A mentor with a higher pass rate may have stronger learners. Use QA sampling to check before drawing conclusions.
- **Sampling only randomly.** Random samples rarely include enough boundary decisions. Weight the sample towards risk.
- **Monitoring scores but not feedback.** Consistent scores with poor comments still fail learners.
- **Publishing league tables.** Ranking mentors by "accuracy" encourages defensive scoring. Share patterns for the team to work on.

## Where this applies

Any team that makes repeated judgements about learners' work over time, from a writing centre to an open-source review panel, can run this cycle: calibrate, monitor, sample, discuss, recalibrate and record.`,
          keyTerms: [
            {
              term: "Quality-assurance sampling",
              definition: "Second-marking a planned selection of already-marked work to check that standards are applied consistently.",
            },
            {
              term: "Risk-based sample",
              definition: "A QA sample weighted towards decisions where errors matter most, such as those near the pass line and new mentors' work.",
            },
            {
              term: "Blind second marking",
              definition: "Second marking in which the second marker does not see the first marker's score.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Design a monitoring and QA plan",
            prompt: `Design a one-term monitoring and quality-assurance plan for a mentor team you belong to, or for a fictional team of six mentors scoring 120 projects a term.

1. Choose three or four monitoring measures and say what each could reveal.
2. Describe your QA sample: what proportion or which pieces of work, chosen how, and whether second marking is blind.
3. Describe how you will handle discrepancies.
4. Say how often you will review the data, who will be involved and what would trigger recalibration.
5. Explain how you will share findings without creating a league table.`,
            guidance: `**What a strong answer contains**

- Measures that match specific risks: level distributions for severity, leniency and central tendency; unfamiliar control samples for drift; criterion-level agreement for unclear descriptors; a check of comment quality.
- A risk-based sample that defines "near the pass line" narrowly and includes all of those decisions, extra coverage of new mentors and a random element, with blind second marking where agreement is measured.
- A discrepancy process of discussion, a third marker if needed, a log entry, recalibration input and correction of results through the formal process.
- A realistic review rhythm with named triggers for recalibration.
- A plan for sharing team-level patterns and private individual feedback, not rankings.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Measures matched to risks, a risk-based blind sample, a full discrepancy process, clear review triggers and non-ranking communication |
| Developing | Sensible measures but a purely random sample, or no process for discrepancies |
| Not yet | Monitoring without any plan to act, or overruling first markers silently |

**Sample answer outline (six mentors, 120 projects)**

- Measures: level distribution per mentor per criterion; pass rate per mentor; two control projects per marking week, with agreed levels and new to the mentors; five comments per mentor checked against the feedback guide.
- QA sample, all marked blind: every project the first marker flags as borderline or that passed or failed by one level on a single criterion; half of a new mentor's other work; and a random 10% of the rest. Illustrative count: 36 near the line, 8 of the new mentor's other 16 projects and 7 of the remaining 68 make 51 of 120, a little over 40%.
- Discrepancies: both markers discuss; a third marker if unresolved; log entry; boundary cases go into the next calibration set.
- Review: fortnightly 20-minute data check by the lead and one mentor; recalibrate if control scores shift by a level for two weeks running or a criterion's exact agreement falls noticeably.
- Sharing: team-level charts at meetings; individual patterns discussed privately.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "In QA second marking, you find that a colleague has scored three boundary projects at \"pass\" that you would score \"not yet\". Results have not yet been released.",
              prompt: "What should you do?",
              options: [
                "Change the three results to \"not yet\" yourself, since second marking is a check",
                "Report the colleague to the programme lead as inaccurate, and ask for all of their other marking to be checked as well",
                "Leave the results as they are, since the colleague marked them first and knows the projects best",
                "Discuss them with your colleague against descriptors and anchors, use a third marker if needed, and record the outcome",
              ],
              answer: 3,
              feedback: [
                "Your judgement may be the one that is off. Silent overruling also teaches your colleague nothing and hides a possible descriptor problem.",
                "Escalating before discussing turns a calibration issue into a personal one and makes colleagues defensive.",
                "Learners near the pass line may get the wrong result, and the purpose of QA is lost.",
                "The decision rests on evidence, both of you learn from the discussion, a third view resolves deadlock, and the log captures the decision for future calibration. Learners get a fair result before release.",
              ],
              explain: "Discrepancies found in QA are resolved by discussion against the criteria, a third marker if needed, and a recorded decision, not by silent overruling.",
            },
            {
              type: "single",
              prompt: "Why should a QA sample include all decisions near the pass line rather than only a random selection?",
              options: [
                "Pass-line decisions are usually wrong, so they all need correcting",
                "Work near the pass line is easier and quicker to second-mark, so a larger sample costs little extra time",
                "Random samples are never useful for checking the quality of marking",
                "Errors near the pass line change outcomes, and a random sample may include few of them",
              ],
              answer: 3,
              feedback: [
                "Most pass-line decisions are right; they are checked because errors there have the biggest consequences.",
                "Boundary work is usually harder, not easier, to judge.",
                "A random element is still useful, so that all work has some chance of review.",
                "Correct. Risk-based sampling puts effort where errors matter most.",
              ],
              explain: "Risk-based QA sampling focuses on decisions with the greatest consequences, with a random element for overall coverage.",
            },
          ],
          takeaways: [
            "Simple measures, reviewed regularly, reveal rater effects and drift between calibration sessions.",
            "Use a risk-based QA sample: all pass-line decisions, more of new mentors' work and a random element.",
            "Resolve discrepancies through discussion, a third marker and the log, never by silent overruling.",
            "Monitor feedback quality as well as scores, and share patterns without league tables.",
          ],
        },
        {
          id: "summary-and-next-steps",
          title: "Course summary, revision and next steps",
          objectives: [
            "Summarise the key ideas from each module of the course",
            "Check your own readiness against a self-check list",
            "Plan spaced revision and your next steps as a mentor or programme lead",
          ],
          body: `This course has treated two problems as one: giving feedback that helps, and making the judgements behind it consistent across a team. This lesson brings the ideas together and helps you plan what to do next.

## Recap of the course

| Module | Key ideas |
|---|---|
| 1. What feedback is for | Feedback, grading and praise do different jobs. Hattie and Timperley's three questions (where am I going, how am I going, where to next) and four levels (task, process, self-regulation, self). Feedback only works when learners act on it. |
| 2. Constructive feedback craft | Observation, criterion, impact, action. Priority labels. Feedforward tied to the next task. Hard messages: early headline, evidence, acknowledgement without retraction, a way forward. |
| 3. Criteria, rubrics and anchors | Analytic, holistic and single-point rubrics and checklists. Descriptors that describe quality, not counts. Typical and boundary anchors, annotated in descriptor language. |
| 4. Why mentors disagree | Severity, leniency, central tendency, inconsistency, halo, order and contrast, similarity bias and drift. Procedures beat good intentions. |
| 5. Calibration and agreement | Independent blind scoring, simultaneous reveal, discussing the largest gaps, rescoring and the log. Exact and adjacent agreement; Cohen's kappa = (po − pe) ÷ (1 − pe). |
| 6. Feedback conversations | Dialogue that starts from the learner's view. Evidence versus pressure. Feedback literacy: appreciating feedback, making judgements, managing affect, taking action. |
| 7. Boundaries and ethics | Power, dual relationships and conflicts of interest. Limits of confidentiality and approved channels. Notice, listen, record, refer. Mentor wellbeing. |
| 8. Calibration as a programme | Onboarding against agreed samples, scheduled recalibration, monitoring with simple data, risk-based QA sampling. |

## Self-check

You are ready to lead calibration in your team if you can:

- rewrite a vague comment into observation, criterion, impact and action, and add feedforward;
- label a comment by Hattie and Timperley's level and explain when each level fits;
- spot counting, vague comparatives and double-barrelled criteria in a rubric, and fix them;
- explain the difference between a typical and a boundary anchor;
- name the rater effect behind a pattern in a score table;
- run a calibration session in the right order and keep a log;
- calculate exact agreement, adjacent agreement and Cohen's kappa, and explain their limits;
- state the limits of confidentiality before a learner discloses anything;
- describe your organisation's safeguarding route and designated person.

## Spaced revision plan

Revisiting ideas several times, spread out, generally helps you remember them better than one long review.

| When | What to do |
|---|---|
| In 2 days | Redo the Module 5 kappa exercise without notes, then check your working |
| In 1 week | Rewrite three of your own recent comments using the four-part anatomy and feedforward |
| In 2 weeks | Critique one rubric you use against the descriptor faults table in Module 3 |
| In 1 month | Run a small calibration with two colleagues on four samples and calculate agreement |
| In 3 months | Review your confidentiality statement and check it against your organisation's current policy |

## Worked example: planning a first calibration cycle

*Fictional case.* Ana, a newly appointed lead for a university writing centre's twelve tutors, finishes this course and plans her first term.

1. **Week 1:** she checks the centre's draft-feedback rubric and rewrites two descriptors that count rather than describe.
2. **Week 2:** with permission from former students, she builds six anonymised anchors, including two boundary cases.
3. **Week 3:** she runs a calibration session, records exact and adjacent agreement before and after, and starts a log.
4. **Weeks 4 to 12:** she reviews five tutors' comments a fortnight against a short feedback guide and plans a recalibration before the busy exam period.

She also books a meeting with the university's welfare team to confirm the safeguarding route for tutors.

## Common mistakes

- **Treating calibration as a one-off event.** Without a log, monitoring and recalibration, agreement fades.
- **Focusing on scores and forgetting feedback.** Consistent levels with unusable comments still fail learners.
- **Using statistics as verdicts.** Agreement figures and kappa are tools for spotting problems, not grades for mentors.

## Recommended next courses

- [Facilitator Training Program Design](#/course/facilitator-training-program-design): design a full programme that trains and supports facilitators.
- [Lead a Project Based Learning Session](#/course/lead-a-project-based-learning-session): apply rubrics, critique and feedback in project work.
- [Supporting Struggling Learners](#/course/supporting-struggling-learners): revisit diagnosis, differentiation and safeguarding in depth.
- [Inclusive Group Learning](#/course/inclusive-group-learning): examine bias in assessment and equitable participation.

## Where this applies

Your next step is the capstone: run a real calibration exercise with at least three mentors and six anonymised samples, measure agreement before and after, and produce a feedback guide, a calibration log and a reflective report.`,
          keyTerms: [
            {
              term: "Calibration cycle",
              definition: "The repeating sequence of calibrating, monitoring, sampling, discussing, recalibrating and recording.",
            },
            {
              term: "Spaced revision",
              definition: "Reviewing material in several shorter sessions spread out over time, rather than in one long session.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Your mentoring action plan",
            prompt: `Write a one-page action plan for the next three months in your mentoring context.

1. Choose the two ideas from this course that would most improve feedback or consistency in your setting, and say why.
2. For each, describe one concrete change, who is involved and when it will happen.
3. Describe what evidence will show whether the change worked (for example, agreement figures, a sample of comments, or learners' action notes).
4. Name one boundary or safeguarding detail you need to confirm with your organisation.
5. Schedule your spaced revision.`,
            guidance: `**What a strong answer contains**

- Two ideas chosen for a reason grounded in your setting, not the two that sound most impressive.
- Concrete changes with people and dates, small enough to do in three months.
- Evidence that could actually be collected, with a before-and-after comparison where possible.
- A specific boundary or safeguarding detail to confirm, such as the name of the designated person or the approved contact channels.
- Revision sessions placed in your calendar.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Well-justified choices, specific dated changes, collectable evidence, a named boundary check and scheduled revision |
| Developing | Sensible choices but vague timing or evidence |
| Not yet | General intentions ("give better feedback") with no concrete change or evidence |

**Sample answer outline (open-source mentoring lead)**

- Ideas: priority labels on review comments (reviewers are inconsistent about what blocks a merge); a short calibration on past pull requests (reviewers disagree about test coverage).
- Changes: add labels to the review guide by the end of this month; run a 60-minute calibration with four reviewers on six past pull requests next month.
- Evidence: count of labelled comments in a sample of reviews before and after; exact agreement before and after calibration.
- Boundary check: confirm with the project's code of conduct team how mentors should report concerns raised in private messages.
- Revision: kappa exercise in two days; rubric critique in two weeks.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A year after a successful first calibration, a bootcamp's mentor team notices that learners are again complaining that results depend on which mentor they get. Nobody has run a calibration since, and half the original mentors have left.",
              prompt: "What is the best diagnosis and response?",
              options: [
                "Drift and turnover: check the log and anchors still exist, onboard new mentors, recalibrate and schedule simple monitoring",
                "Assign each learner to one mentor for the whole course so results are at least consistent for each learner",
                "Learners are complaining because their results are lower; explain the standard to them more clearly",
                "The first calibration must have failed; replace the rubric entirely and start again with the current team",
              ],
              answer: 0,
              feedback: [
                "This tackles the causes: a one-off event, no monitoring and turnover without onboarding. A schedule and simple data stop the same problem returning.",
                "This hides inconsistency rather than fixing it: learners' results would still depend on which mentor they were given.",
                "The complaint is about inconsistency between mentors, which explanation to learners will not fix.",
                "The first calibration probably worked at the time. Replacing the rubric discards the agreed standard and its anchors, and the same decay will happen again.",
              ],
              explain: "Calibration fades without a programme. Onboarding, recalibration and monitoring keep a standard stable through turnover.",
            },
            {
              type: "single",
              prompt: "Which of these is the strongest evidence that a new feedback guide has improved your team's feedback?",
              options: [
                "Learners' grades went up noticeably in the term after the guide was introduced to the team",
                "The new guide is longer and covers more situations than the old one it replaced",
                "Before-and-after comment samples show more with a clear criterion and next step",
                "Mentors say in a survey that they like the guide and now use it every time they write comments",
              ],
              answer: 2,
              feedback: [
                "Grades can rise for many reasons, including leniency, so this is weak evidence about feedback quality.",
                "Length and coverage say nothing about the quality of feedback produced.",
                "Correct. It directly measures the feedback the guide was designed to change.",
                "Mentors' opinions are useful, and self-reported use is encouraging, but neither shows that their comments changed.",
              ],
              explain: "Measure what you intended to change: a before-and-after sample of comments against the guide is direct evidence.",
            },
          ],
          takeaways: [
            "Feedback quality and judgement consistency are one craft: feedback is only trustworthy when the judgement behind it is shared.",
            "Rubrics, anchors and calibration make standards visible; monitoring and recalibration keep them stable.",
            "Boundaries, confidentiality and safeguarding routes protect learners and mentors alike.",
            "Revise in spaced sessions and apply one change at a time, with evidence.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "An apprenticeship provider's monthly data shows that one assessor's gateway-ready rate is much higher than the team's. The quality lead is about to raise it at the team meeting.",
            prompt: "What is the best first step?",
            options: [
              "Blind second-mark a sample of their recent decisions, then discuss any discrepancies with them privately",
              "Leave it for now, since the assessor may simply have stronger apprentices this year",
              "Tell the assessor privately to approve fewer portfolios so their rate comes into line",
              "Present the figures to the whole team, ranked by assessor, so everyone can compare",
            ],
            answer: 0,
            feedback: [
              "The data becomes a prompt to look, not proof. If QA finds discrepancies, the discussion is about evidence against the descriptors and anchors, the assessor is not embarrassed publicly, and any results that need review can be corrected.",
              "It may be true, but without checking you cannot know, and apprentices may be passing gateway before they are ready.",
              "This replaces one bias with another and does not check whether any of the decisions were wrong.",
              "A public ranking makes the assessor defensive and encourages everyone to score to the average rather than the standard.",
            ],
            explain: "Monitoring data shows where to look. QA sampling and private discussion against the criteria show whether there is a problem.",
          },
          {
            type: "scenario",
            scenario: "A new mentor did not meet your team's locally agreed readiness check: they scored the testing criterion one level higher than the agreed level on most samples. They are upset and say, \"I've been a senior developer for ten years. I know good testing.\"",
            prompt: "What is the best response?",
            options: [
              "Lower the readiness bar for experienced developers, since they bring real industry knowledge",
              "Tell them that previous experience doesn't count here and they must simply retake the check",
              "Let them score independently anyway, since their scores are only one level out and they are experienced",
              "Acknowledge their experience, explain the check is about this team's reading of the rubric, and go through the anchors",
            ],
            answer: 3,
            feedback: [
              "Learners would receive lenient testing scores from this mentor, and the readiness check would lose its purpose.",
              "This dismisses real expertise and makes the mentor less likely to engage with calibration.",
              "One level often decides pass or not yet. Their lenient scores would reach learners unchecked.",
              "Their expertise is respected while the shared standard is held. Working through the testing anchors before they retake the check usually reveals exactly where their reading differs, and they are likely to meet it soon.",
            ],
            explain: "Readiness checks are calibration, not judgements of worth. Acknowledge expertise, hold the shared standard and use anchors to close the gap.",
          },
          {
            type: "multi",
            prompt: "Which belong in a risk-based quality-assurance sample? Select all that apply.",
            options: [
              "All decisions near the pass line",
              "A random selection of other work",
              "Only work from the most experienced mentor",
              "Only decisions that learners have complained about",
            ],
            answers: [0, 1],
            feedback: [
              "Yes. Errors here change outcomes.",
              "Yes. A random element gives every mentor's work some chance of review.",
              "No. Experienced mentors can drift too, and focusing on one person misses the riskiest decisions.",
              "No. Complaints miss errors that learners do not notice or challenge, and lenient errors are rarely complained about.",
            ],
            explain: "Risk-based sampling covers high-consequence decisions plus a random element for coverage, usually with a larger share of higher-risk raters' work, such as new mentors'. Complaints alone miss errors that nobody challenges.",
          },
          {
            type: "order",
            prompt: "Put the stages of an ongoing calibration cycle in order, starting from an initial session.",
            items: [
              "Calibrate: independent scoring, discussion, agreed anchors",
              "Record decisions in the calibration log",
              "Monitor with data and control samples and second-mark a risk-based QA sample",
              "Discuss discrepancies and recalibrate when triggers occur",
            ],
            explain: "The cycle starts with calibration and its record, continues with monitoring and sampling, and returns to discussion and recalibration when the data or circumstances call for it.",
          },
          {
            type: "single",
            prompt: "What is the main risk of onboarding new mentors by shadowing an experienced colleague alone?",
            options: [
              "Experienced colleagues rarely explain their reasoning well enough to copy",
              "Shadowing takes too long when new mentors are needed quickly",
              "New mentors cannot learn how to score just by watching someone else",
              "They learn that colleague's habits, including rater effects, not the team's standard",
            ],
            answer: 3,
            feedback: [
              "Many experienced colleagues explain their reasoning well; the issue is that their personal tendencies get copied too.",
              "Time is not the main issue.",
              "Watching can help; it is not enough on its own.",
              "Correct. Shadowing passes on one person's standard. Anchors and practice against agreed levels pass on the team's.",
            ],
            explain: "Combine shadowing with anchors, practice sets and a readiness check so that new mentors learn the agreed standard.",
          },
          {
            type: "fill",
            prompt: "Second-marking a planned selection of already-marked work to check that standards are being applied consistently is called quality-assurance ____.",
            accept: ["sampling", "sample", "samples"],
            explain: "Quality-assurance sampling, weighted towards risk, checks consistency between calibration sessions.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Run a calibration exercise with a mentor team",
    brief: `You are going to **run a real calibration exercise** with at least three mentors (or peers acting as mentors), using at least six anonymised work samples, and show whether it improved agreement. Along the way you will build or adapt a rubric with anchors, produce a feedback guide for your team, keep a calibration log, and write a reflective report.

Choose a kind of work your mentors already judge, such as pull requests, short reports, portfolio entries, lab write-ups or presentations. Keep it small enough that each sample takes no more than about ten minutes to score.

### What you will produce

1. **Rubric with anchors.** An analytic rubric of three to five criteria with four levels, written in observable, quality-based language, plus at least one annotated anchor for each level of at least one criterion, including at least one boundary anchor.
2. **Round 1 scores and "before" agreement.** Every mentor scores every sample independently and blind. You calculate average pairwise exact and adjacent agreement for each criterion and overall, and count the samples on which all mentors agreed exactly.
3. **Calibration session.** You facilitate a session using the protocol from Module 5: simultaneous reveal, discussing the largest disagreements first with reference to evidence and descriptors, agreeing levels and clarifications. To rank the samples, add up the level differences between every pair of mentors across all criteria. If two samples tie, put the one with the larger single difference first.
4. **Round 2 scores and "after" agreement.** Mentors score fresh, comparable samples (preferred), or, if you have no more samples, rescore the samples *not discussed* in the session a few days later without seeing their earlier scores. You calculate the same measures again.
5. **Feedback guide.** One or two pages: your team's agreed rules for comments (for example the four-part anatomy, priority labels, one feedforward action), with at least two before-and-after example comments.
6. **Calibration log.** Every decision, clarification, new anchor and open question ("to be confirmed", with an owner).
7. **Reflective report** (about 1,000 to 1,500 words). Agreement before and after, with definitions and sample sizes; which rater effects you looked for, and whether each is present, absent or impossible to judge from your sample; what changed and why; the limits of your evidence; and what you would do next.

### Definitions to use

- **Exact agreement:** the percentage of comparisons where two mentors gave the same level.
- **Adjacent agreement:** the percentage of comparisons where two mentors were within one level of each other, *including* exact matches.
- With three mentors there are three pairs, so six samples give 18 comparisons per criterion. Average pairwise agreement = total agreeing comparisons ÷ total comparisons.

### Who to work with

The best route is **real mentors** from your own team, such as fellow tutors, reviewers, teaching assistants or assessors. If you do not have a team, recruit **peers acting as mentors**: three colleagues or friends who are willing to learn your rubric and score the samples. If you have no real samples you are allowed to use, use the **provided samples** below.

### Provided samples (fallback route)

These six fictional bug reports were written by learners on a software testing course. The task was: *"The 'Export to CSV' button in the expenses app is broken. Write a bug report a developer could act on."* A suggested starting rubric has four criteria: steps to reproduce, expected versus actual behaviour, evidence and environment, and clarity.

**Sample 1.** "Title: Export to CSV downloads an empty file when a date filter is set. Steps: 1. Log in as a standard user. 2. Go to Expenses. 3. Set the filter to 1 to 31 March. 4. Click Export to CSV. Expected: a CSV containing the 14 expenses from March shown on screen. Actual: a CSV with headers only. Without a filter, export works. Environment: Chrome on Windows 11, app version 3.2. Screenshot and the empty file attached."

**Sample 2.** "Export doesn't work. Please fix asap, it's really annoying."

**Sample 3.** "When I export to CSV the file is empty. I went to expenses and clicked export. It should have my expenses in it. I'm using Chrome."

**Sample 4.** "Steps: 1. Log in. 2. Expenses page. 3. Filter by March. 4. Export to CSV. 5. Open the file. Expected: March expenses. Actual: empty file. (Forgot to note the browser, sorry.)"

**Sample 5.** "So I was trying to do my monthly expenses report, which I normally do on the first of the month, and my manager needed it early this time. I went into the app and filtered to March because that's the month I needed, and then I pressed the export button, which I've used loads of times before without problems, and the file came out with just the column names and none of the actual expenses, which was strange because they were definitely there on screen. I tried again and the same thing happened. Chrome, Windows, latest version I think."

**Sample 6.** "Title: CSV export empty with date filter. Steps: Expenses > set any date filter > Export to CSV. Expected: filtered expenses in file. Actual: header row only. Works when no filter is applied. Chrome 120, Windows 11."

If you use the provided samples:

- **Anchors.** Do not use the six samples as anchors, because mentors would then know their levels before scoring blind. Instead, write four short bug reports of your own about a *different* bug (for example, a broken password-reset link), one for each level of the steps-to-reproduce criterion, annotate them, and give them to mentors with the rubric.
- **Rounds.** Score all six in round 1, discuss the three with the largest total disagreement in the session (ranked as above), and measure "after" agreement by having mentors rescore the other three a few days later, without seeing their round 1 scores.
- **Like-for-like comparison.** Report round 1 agreement for those same three undiscussed samples next to their round 2 agreement, as well as the round 1 figure for all six.
- **Limitation to name.** The undiscussed samples are the ones with the least disagreement in round 1, so there is little room for agreement to rise, and any rise may partly reflect discussion of similar samples rather than changed judgement. Say this in your report.

### Consent and privacy

You are collecting information about real people, both the learners whose work you use and the mentors whose scores you report.

- **Learners' work:** use it only with the learner's permission or under your organisation's agreed process for using work in training. Remove names, usernames, email addresses, distinctive personal details and anything in file metadata or commit histories that could identify them. If the work belongs to someone under 18, or someone your organisation considers vulnerable, follow your organisation's policy and the law where you work, and do not use it without the permission that policy requires. If in doubt, use the provided samples.
- **Mentors' scores:** tell mentors before they start that you will report agreement figures in your report, and get their agreement. Refer to them as Mentor A, B and C, never by name, and do not present results as a ranking of individuals.
- **Recording:** do not record the calibration session unless every participant agrees. Notes are usually enough.

### Time

Plan for about **720 minutes (12 hours)** in total, spread over two to three weeks: planning, recruiting mentors and getting consent about 60 minutes; building or adapting the rubric about 90 minutes; selecting and anonymising samples and preparing anchors about 75 minutes; briefing mentors and coordinating round 1 scoring about 60 minutes; calculating "before" agreement about 45 minutes; running the calibration session about 90 minutes; coordinating round 2 and calculating "after" agreement about 60 minutes; writing the feedback guide about 75 minutes; writing up the calibration log about 45 minutes; and writing the reflective report about 120 minutes. Your mentors will each need about two and a half hours if you use the short provided samples. If each sample takes ten minutes and round 2 uses six fresh ones, allow up to four hours. Tell them before they agree to take part.`,
    requirements: [
      "The rubric has three to five criteria with four levels each, written in observable, quality-based language with no counting descriptors and no double-barrelled criteria",
      "At least one criterion has an annotated anchor for each level, including at least one boundary anchor, with annotations that use the descriptor's language and say why the sample is not a level higher or lower",
      "At least three mentors score at least six anonymised samples independently and blind in round 1, with scores recorded before any discussion",
      "Average pairwise exact and adjacent agreement are calculated correctly before and after calibration, per criterion and overall, using the definitions in the brief, with the number of mentors, samples and comparisons stated",
      "The calibration session follows the protocol (simultaneous reveal, largest disagreements first, evidence and descriptor references), and every decision, clarification, new anchor and open question is recorded in the calibration log",
      "The feedback guide states the team's agreed rules for comments and includes at least two before-and-after example comments",
      "The reflective report interprets the agreement figures honestly, examines the score tables for at least two rater effects and says, with evidence, whether each is present, absent or cannot be judged from this sample, discusses the limits of the evidence, and proposes next steps; consent was obtained and all people are anonymised",
    ],
    milestones: [
      {
        id: "rubric-and-anchors",
        title: "Build the rubric and anchors",
        description: "Build or adapt an analytic rubric, check it against the descriptor faults from Module 3, and prepare annotated anchors.",
        checks: [
          "No descriptor counts items or relies only on comparatives such as \"good\" and \"excellent\"",
          "Each criterion keeps the same features across its four levels",
          "Every anchor annotation points to evidence in the sample and explains the neighbouring levels",
          "No anchor is one of the samples mentors will score blind in round 1 (on the fallback route, anchors are your own written bug reports about a different bug)",
        ],
      },
      {
        id: "samples-and-consent",
        title: "Prepare samples and consent",
        description: "Select at least six samples covering the range, anonymise them, and get consent from mentors (and from learners, if you use real work).",
        checks: [
          "The samples include at least one you expect to be clearly strong, one clearly weak and two near a boundary",
          "A second person has checked that no sample contains identifying details",
          "Every mentor has agreed in writing or by message that their scores can be reported anonymously",
        ],
      },
      {
        id: "round-one",
        title: "Run round 1 and measure the baseline",
        description: "Have every mentor score every sample independently and blind, then calculate the before-agreement figures.",
        checks: [
          "You hold all scores before any mentor has seen another's",
          "Your agreement table shows each pair's comparisons, and the totals add up (for example, 18 comparisons per criterion for three mentors and six samples)",
          "You have ranked the samples by total pairwise level difference across all criteria",
        ],
      },
      {
        id: "calibration-session",
        title: "Facilitate the calibration session",
        description: "Run the session using the protocol, starting with the largest disagreements, and record every decision in the log.",
        checks: [
          "Scores were revealed simultaneously",
          "Each agreed level in the log has a reason that refers to the evidence and the descriptor",
          "Open questions are marked \"to be confirmed\" with a named owner",
        ],
      },
      {
        id: "round-two-and-guide",
        title: "Measure again and write the feedback guide",
        description: "Run round 2 on fresh samples (or the undiscussed samples, rescored blind), calculate after-agreement, and write the feedback guide.",
        checks: [
          "Round 2 uses the same definitions and calculation method as round 1",
          "The before-and-after table states which samples were used in each round",
          "The feedback guide has at least two before-and-after comments that apply its rules",
        ],
      },
      {
        id: "reflective-report",
        title: "Write the reflective report",
        description: "Interpret the results, examine the scores for rater effects, discuss limitations and propose next steps.",
        checks: [
          "The report gives exact and adjacent agreement before and after, with definitions and sample sizes",
          "At least two rater effects are examined, each judged present, absent or impossible to judge, with evidence from your score tables",
          "The report names at least two limitations, such as sample size or memory effects, and at least two next steps",
        ],
      },
    ],
    testCases: [
      {
        name: "Arithmetic check",
        steps: "Give your round 1 score table to a colleague who has not seen your calculations. Ask them to calculate average pairwise exact and adjacent agreement for one criterion using the definitions in the brief.",
        expected: "Their figures match yours exactly, including the number of comparisons.",
      },
      {
        name: "Fresh-rater anchor test",
        steps: "Give the rubric and your annotated anchors to someone who did not take part. Add two or three samples they have not seen, whose levels your team has agreed (samples discussed in the session will do), without showing those levels. Ask them to score the samples on the criterion your anchors cover.",
        expected: "Each score is at the agreed level, or within one level for a boundary sample, and they can name the anchor that guided them.",
      },
      {
        name: "Log usability test",
        steps: "Choose a sample that was not discussed in the session but raises an issue the log clarifies. Once all round 2 scores are in, and not before, agree its level with your team. Leave that level out of the log. Give the sample, log and rubric to someone who was not in the session, and ask them to score it.",
        expected: "They reach the agreed level and can point to the log entry that guided them.",
      },
      {
        name: "Feedback guide test",
        steps: "Ask one mentor to rewrite a comment they wrote before the exercise, using only the feedback guide.",
        expected: "The rewritten comment includes the elements the guide requires, such as a located observation, a criterion, an action and a priority label.",
      },
    ],
    rubric: [
      {
        criterion: "Rubric and anchor quality",
        levels: {
          excellent: "Descriptors are observable and quality-based, vary consistently across levels and have no counting or double-barrelled criteria; anchors cover every level of at least one criterion, include boundary anchors and are annotated in descriptor language with reasons for neighbouring levels",
          proficient: "Descriptors are mostly observable with minor inconsistencies; anchors cover each level of one criterion with annotations, but boundary reasoning is brief",
          developing: "Descriptors rely on comparatives or counts, or anchors are missing levels or have no annotations",
        },
      },
      {
        criterion: "Calibration process",
        levels: {
          excellent: "Independent blind scoring, simultaneous reveal, largest disagreements discussed first with evidence and descriptor references, and a log that someone absent could apply",
          proficient: "Protocol followed with minor lapses, such as discussion not always tied to descriptors; the log records decisions but some reasons are thin",
          developing: "Scores shared before independent scoring was complete, disagreements settled by majority or splitting the difference, or no usable log",
        },
      },
      {
        criterion: "Measurement and interpretation",
        levels: {
          excellent: "Exact and adjacent agreement calculated correctly before and after, with definitions, sample sizes and comparison counts; interpretation discusses chance, small samples, memory effects and where disagreements sit",
          proficient: "Figures are correct and defined, with a reasonable interpretation that mentions at least one limitation",
          developing: "Figures contain errors, mix definitions between rounds, or are reported without context",
        },
      },
      {
        criterion: "Feedback guide",
        levels: {
          excellent: "Clear, short rules grounded in the course (criteria-referenced, actionable, feedforward, priority labels), with convincing before-and-after examples from the team's own work",
          proficient: "Sensible rules with examples, but some rules are general or examples only partly apply them",
          developing: "General advice without specific rules or examples",
        },
      },
      {
        criterion: "Reflection, ethics and next steps",
        levels: {
          excellent: "Examines at least two rater effects with evidence and does not claim more than the sample supports, reflects honestly on the facilitator's own role, documents consent and anonymisation, and proposes a realistic ongoing programme (onboarding, recalibration, monitoring)",
          proficient: "Examines two rater effects, with some evidence for each conclusion, and proposes next steps; consent and anonymisation documented",
          developing: "Descriptive account with little analysis, or consent and anonymisation not addressed",
        },
      },
    ],
    estimatedMinutes: 720,
    stretch: [
      "Convert one criterion's scores into pass/not yet decisions and calculate Cohen's kappa for each pair of mentors before and after calibration, explaining any difference from percentage agreement",
      "Run a short follow-up four to six weeks later with two control samples that have agreed levels and are new to your mentors, to check for drift",
      "Write a one-page onboarding route for a new mentor joining your team, using your anchors and log",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A university tutor returns draft essays with a predicted grade at the top and comments in the margin. Students say they read the grade and \"mostly ignore\" the comments. Drafts can still be revised before final submission.",
        prompt: "What change would make the comments most likely to be used?",
        options: [
          "Return comments without a grade and ask each student to reply with two changes they will make",
          "Add more comments, and repeat the most important points at both the top and the end of each draft",
          "Drop the comments that students say they ignore, and return only the predicted grade on each draft",
          "Make the predicted grade more precise, so students know exactly where they stand",
        ],
        answer: 0,
        feedback: [
          "Without a grade to anchor on, students meet the comments directly, and the reply makes them commit to specific changes. Revisions are more likely to address the real issues.",
          "More comments sit beside the same grade and are even more likely to be skimmed.",
          "Students lose the only information that could help them improve the draft.",
          "A more precise grade draws even more attention to the number, and still tells students nothing about what to change.",
        ],
        explain: "Grades tend to crowd out comments. Separating them and asking for a response closes the feedback loop.",
      },
      {
        type: "single",
        prompt: "A mentor writes: \"Before you submit next time, how will you check your app works in situations you haven't tried? Note what you checked and what you found.\" Which feedback level is this mainly aimed at?",
        options: ["Task", "Process", "Self", "Self-regulation"],
        answer: 3,
        feedback: [
          "Task feedback would say whether this piece of work meets a requirement.",
          "Process feedback would describe a specific strategy for doing the task; this asks the learner to choose, carry out and record their own checks.",
          "Self-level feedback is about the person, not the work.",
          "Correct. It prompts the learner to check and evaluate their own work.",
        ],
        explain: "Self-regulation feedback helps learners monitor and evaluate their own work, which suits learners who already have the knowledge to check it.",
      },
      {
        type: "scenario",
        scenario: "A bootcamp learner's final project will not pass: there is no data persistence and no automated tests. The learner has had friendly midpoint feedback that mentioned testing as \"something to think about\". You are about to meet them.",
        prompt: "How should you open the meeting?",
        options: [
          "State early and plainly that it does not pass yet, give the two criteria-linked reasons, and move to a plan",
          "Send the result by email instead, to spare you both an uncomfortable conversation",
          "Spend most of the meeting on what went well, then mention the gaps briefly at the end",
          "Say the project is \"nearly there\" and that a few tweaks will get it over the line",
        ],
        answer: 0,
        feedback: [
          "The learner hears the real judgement, understands why, and leaves with a plan. Acknowledge the disappointment without retracting the judgement; it may be hard to hear, but they can act on it.",
          "The learner receives a hard message with no chance to ask questions or agree a plan, which damages trust.",
          "The learner is likely to leave thinking they passed, and the message has to be repeated, more painfully, later.",
          "\"Nearly there\" understates two missing core requirements, and the learner may make only small changes.",
        ],
        explain: "Hard messages need an early headline, criteria-linked evidence, acknowledgement without retraction and a way forward. The vague midpoint feedback is also worth reflecting on.",
      },
      {
        type: "multi",
        prompt: "Which of these are faults in rubric level descriptors? Select all that apply.",
        options: [
          "\"Well organised and accurate\" as one criterion",
          "Level 1 described only as \"Poor\"",
          "\"Includes at least five references\" as the top level for use of sources",
          "\"Each section opens with its main point, and the order of sections follows the reader's task\"",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Yes. This is double-barrelled: work can be organised but inaccurate.",
          "Yes. A deficit-only label gives raters and learners nothing to recognise.",
          "Yes. This counts rather than describing what the references do.",
          "No. This is an observable, quality-based descriptor.",
        ],
        explain: "Counting, double-barrelled criteria and deficit-only levels all undermine consistent scoring and useful feedback.",
      },
      {
        type: "scenario",
        scenario: "Your team's capstone anchors were chosen by the programme director: one outstanding project for each level. In calibration, most disagreements involve ordinary projects near the level 2/3 boundary.",
        prompt: "What is the best change to the anchor set?",
        options: [
          "Add team-agreed, annotated boundary anchors near the 2/3 line, and swap outstanding anchors for typical ones",
          "Keep the director's anchors, since outstanding examples set a high standard for everyone",
          "Remove the anchors and rely on the descriptors, which are less open to misreading",
          "Add more outstanding projects at level 4 so mentors see a wider range of top work",
        ],
        answer: 0,
        feedback: [
          "Mentors can now see where the troublesome boundary sits, and typical anchors show what ordinary work at each level looks like. Disagreement at the 2/3 line should fall.",
          "Atypical anchors mislead raters about typical work, and nothing addresses the boundary causing disagreement.",
          "Descriptors alone are more open to interpretation, not less, so disagreement is likely to rise.",
          "More top-level examples do nothing for the 2/3 boundary.",
        ],
        explain: "Most disagreement happens at boundaries. Typical and boundary anchors agreed by the team and annotated in descriptor language address it.",
      },
      {
        type: "scenario",
        scenario: "Across twelve shared samples, Mentor X's scores rank the samples in the same order as the team's agreed levels but are one level higher on almost every sample. Mentor Y's average matches the agreed levels, but Y never uses level 1 or level 4.",
        prompt: "Which diagnosis is correct?",
        options: [
          "X shows leniency; Y shows central tendency",
          "Neither shows a rater effect, since X's ranking and Y's average are both correct",
          "X shows central tendency, and Y shows leniency",
          "Both show a halo effect",
        ],
        answer: 0,
        feedback: [
          "Correct. X's scores are shifted upwards; Y's are compressed towards the middle, which the average hides. Each needs a different fix: anchors at the expected standard for X, anchors at the extremes for Y.",
          "A correct ranking can still place learners on the wrong side of a boundary, and a correct average can hide compressed scores.",
          "This reverses the two effects.",
          "Halo is about one impression spreading across criteria or from the learner; these patterns are about use of the scale.",
        ],
        explain: "Leniency shifts scores up while preserving order; central tendency compresses scores into the middle and can leave the average unchanged.",
      },
      {
        type: "single",
        prompt: "Two mentors make pass/not yet decisions on 30 projects. Both say pass on 14. Only Mentor A says pass on 4, and only Mentor B says pass on 2. Both say not yet on 10. What is Cohen's kappa, to two decimal places?",
        options: ["0.59", "0.80", "0.29", "0.37"],
        answer: 0,
        feedback: [
          "Correct. po is 0.80 and pe is about 0.507, so kappa is 0.293 ÷ 0.493, about 0.59.",
          "0.80 is observed agreement (24 ÷ 30), before adjusting for chance.",
          "0.29 is only the top line (po − pe). You still need to divide by 1 − pe.",
          "0.37 comes from dividing 0.293 by 0.80 (po); the bottom line should be 1 − pe, about 0.493.",
        ],
        explain: "po = (14 + 10) ÷ 30 = 0.80. A passes 18 of 30 (0.60) and B passes 16 of 30 (0.533), so pe = (0.60 × 0.533) + (0.40 × 0.467), about 0.507. kappa = (0.80 − 0.507) ÷ (1 − 0.507), about 0.59.",
      },
      {
        type: "fill",
        prompt: "Two mentors score 20 samples on a four-level scale. They match exactly on 11 and are one level apart on 6. Using this course's definition (within one level, including exact matches), their adjacent agreement is ____ percent.",
        accept: ["85", "85%", "85 %", "85.0"],
        explain: "Adjacent agreement includes exact matches: (11 + 6) ÷ 20 = 0.85, or 85%. Exact agreement is 55%.",
      },
      {
        type: "order",
        prompt: "Put the steps of a calibration session in order.",
        items: [
          "Score samples independently and blind",
          "Reveal all scores simultaneously",
          "Measure agreement from the revealed scores, before discussion",
          "Discuss the largest disagreements with reference to evidence and descriptors",
          "Agree levels, clarifications and anchors",
          "Rescore comparable samples and measure agreement again",
          "Record decisions and the before-and-after agreement figures in the calibration log",
        ],
        explain: "Independent scoring and a simultaneous reveal protect independent judgement; measuring before discussion gives a baseline; discussion targets the biggest gaps; rescoring shows the effect; the log preserves the decisions and the before-and-after figures.",
      },
      {
        type: "scenario",
        scenario: "In a feedback conversation, a learner disputes your comment that their report lacks evidence for its main claim. They say, \"Everyone knows that's true, I shouldn't need a source.\" They are calm, and they have not shown you any evidence you missed.",
        prompt: "What is the best response?",
        options: [
          "Acknowledge the point, explain what the evidence criterion protects, and ask what source could support the claim",
          "Repeat that the rubric requires evidence for main claims and move on to the next point",
          "Withdraw the comment, since the learner feels strongly and the claim is widely accepted",
          "Find a source for the claim yourself and add it to your comment, so the learner can see how easy it is",
        ],
        answer: 0,
        feedback: [
          "This is disagreement with the standard, not new evidence. Explaining the purpose (for example, that readers who disagree need a reason to be persuaded) gives the learner a reason to accept the criterion, and asking about sources moves them towards action.",
          "Restating the rule does not answer the learner's challenge and is unlikely to change their view.",
          "No new evidence has been offered, and \"widely accepted\" is not a source, so changing the judgement teaches the learner that arguing works.",
          "The report gets its source, but the learner still does not see why evidence matters and has not practised finding it, so the same gap is likely in the next report.",
        ],
        explain: "Separate new evidence from disagreement. When learners dispute a standard, explain what it protects and move to action.",
      },
      {
        type: "scenario",
        scenario: "You mentor adult learners on an online course. Late one evening, a learner messages you on your personal social media account, saying they need to tell you something private about their situation at home.",
        prompt: "What is the most appropriate response?",
        options: [
          "Reply straight away and promise to keep anything they tell you private, so they feel safe opening up",
          "Reply on the approved platform, explain privacy limits and refer concerns (emergency services first if in danger)",
          "Ignore the message, since it came through the wrong channel and contact must stay on approved platforms",
          "Reply on social media straight away to make sure the learner feels supported, then move to the platform later",
        ],
        answer: 1,
        feedback: [
          "This is a promise you may not be able to keep, which damages trust if you later have to pass something on.",
          "The learner gets a brief, prompt reply on the course's approved platform and is offered a conversation there, the limits of confidentiality are clear before any disclosure, and any concern reaches the designated person the same day. If the message suggests someone is in immediate danger, contact the emergency services first.",
          "The learner may have something serious to say, and silence may stop them seeking help again.",
          "Moving into personal channels late at night weakens boundaries for both of you and removes the protections of approved platforms.",
        ],
        explain: "Keep contact on approved channels, explain the limits of confidentiality before disclosure, and follow your organisation's policy and the law where you work.",
      },
      {
        type: "multi",
        prompt: "Which actions are consistent with a mentor's role when a learner discloses that they are being harmed? Select all that apply.",
        options: [
          "Writing down what was said, in the learner's words, with the date and time",
          "Interviewing the person the learner named to find out what happened",
          "Listening calmly without pressing for detail",
          "Referring to the designated person through the organisation's procedure",
        ],
        answers: [0, 2, 3],
        feedback: [
          "Yes. A prompt, factual record supports the designated person.",
          "No. Investigating is not the mentor's role and can cause harm.",
          "Yes. Listen, do not interrogate.",
          "Yes. Referral puts the concern where it can be acted on.",
        ],
        explain: "Mentors notice, listen, record and refer the same day, and contact the emergency services first if anyone is in immediate danger. They do not investigate, and they follow their organisation's policy and the law where they work.",
      },
      {
        type: "scenario",
        scenario: "A programme lead runs one excellent calibration session at the start of the year. By the end of the year, half the mentors are new, nobody has used the anchors since, and learners complain that results depend on the mentor.",
        prompt: "What should the lead put in place for next year?",
        options: [
          "Onboarding with a readiness check, recalibration before each round, monitoring and risk-based QA sampling",
          "A rule that only the original, experienced mentors can score final projects from now on",
          "A league table of mentors' accuracy, published each month to motivate improvement",
          "A longer, more intensive calibration session at the start of next year, with more samples and a refresher on the anchors",
        ],
        answer: 0,
        feedback: [
          "This addresses the causes: turnover without onboarding against agreed samples and anchors, no recalibration and no monitoring with control samples. The standard is kept alive by routine rather than by memory of one event.",
          "This is not sustainable as the team changes, and it does not keep the original mentors from drifting either.",
          "Rankings make mentors defensive and encourage scoring to the average rather than the standard.",
          "A single event, however good, fades over time and does not reach mentors who join later.",
        ],
        explain: "Calibration is a programme, not an event: onboarding, recalibration, monitoring and QA sampling keep a standard stable.",
      },
      {
        type: "short",
        prompt: "A colleague says: \"Calibration is just about making the numbers match. Feedback is a separate skill.\" In four or five sentences, explain how consistent judgement and good feedback are connected.",
        modelAnswer: "Feedback refers to criteria, so if mentors read the criteria differently, learners get contradictory messages about what good work looks like and what to do next. A learner told \"level 3, add error tests\" by one mentor and \"level 2, restructure the code\" by another cannot act confidently on either. Calibration gives the team a shared reading of the criteria, anchors and agreed language, which mentors then use in their comments. It also makes hard messages easier to give clearly, because the judgement is shared rather than personal. That is why a calibration exercise should produce a feedback guide as well as agreement figures.",
        keyPoints: [
          "Feedback is criteria-referenced, so inconsistent judgement produces inconsistent feedback",
          "Learners cannot act confidently on contradictory messages",
          "Calibration produces shared criteria readings and anchors that mentors use in comments",
          "Shared judgements make hard messages clearer and more credible",
        ],
      },
    ],
  },
};
