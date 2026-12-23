export default {
  id: "feedback-that-improves-learning",
  version: 1,
  status: "published",
  title: "Feedback that Improves Learning",
  subtitle: "Design feedback that learners understand, trust and act on",
  summary: "Learn what feedback is, why its effects vary so much, and how to design messages, timing, peer and self feedback, and whole-class and automated systems that learners actually use to improve.",
  description: `Feedback is one of the most common things teachers, trainers and managers do, and one of the easiest to get wrong. Research suggests that feedback helps learning on average, but the effects vary widely, and a substantial share of feedback interventions make performance worse. The difference lies in what the feedback says, what it draws attention to, and whether the learner does anything with it.

This course starts with a precise definition: feedback is information about a gap between current and desired performance that is **used** to close that gap. You will learn the four levels at which feedback can work, from the task to the self, and why praise aimed at the person tends to do least. You will then design messages that tell learners where they are going, how they are doing and what to do next, and weigh up grades, comments, timing and form.

Later modules turn to the learner's side: feedback literacy, revision cycles, emotion and trust, peer feedback, self-assessment, rubrics and exemplars. The final module scales up, with whole-class feedback and a small JavaScript exercise in which you write rules that turn common fraction errors into targeted messages. Every teaching lesson labels its claims as **Established**, **Contested** or **Unsupported**.

The capstone asks you to audit real feedback comments, redesign your approach around a learner action step, pilot it and gather evidence of whether learners used it.`,
  school: "education",
  code: "DFA-0755",
  track: "Learning Science",
  level: "intermediate",
  audience: "Teachers, lecturers, trainers, tutors, coaches and managers who give feedback regularly and want it to change what learners do next.",
  updated: "2026-12",
  tags: [
    "learning science",
    "feedback",
    "formative assessment",
    "feed forward",
    "feedback literacy",
    "peer feedback",
    "self-assessment",
    "calibration",
    "rubrics",
    "exemplars",
    "whole-class feedback",
    "automated feedback",
  ],
  skills: [
    "Explain feedback as information that is used to close a gap",
    "Classify feedback comments by level and by actionability",
    "Write feedback that answers where am I going, how am I going and where to next",
    "Choose the timing and form of feedback to suit the task and the learner",
    "Design revision cycles and action steps that make learners use feedback",
    "Structure peer feedback, self-assessment, rubrics and exemplars",
    "Build whole-class and rule-based automated feedback for common errors",
    "Distinguish established findings about feedback from contested claims and myths",
  ],
  objectives: [
    "Explain why feedback has a positive average effect but highly variable results, including cases where it reduces performance",
    "Diagnose the level (task, process, self-regulation or self) and the actionability of real feedback comments",
    "Design feedback messages that include feed up, feed back and feed forward, with a specific learner action",
    "Evaluate choices about grades, comments, timing and form for a given task and group of learners",
    "Design peer feedback, self-assessment and rubric-based activities that build learners' own judgement of quality",
    "Plan a whole-class feedback routine and write deterministic rules that give targeted automated feedback for known errors",
    "Plan, pilot and evaluate a redesigned feedback approach using evidence of learner uptake",
  ],
  prerequisites: {
    courses: ["memory-and-retrieval-basics"],
    knowledge: [
      "Some experience of giving or receiving feedback on work, in any setting",
      "Basic JavaScript reading skills for one optional code exercise (variables, if statements, functions)",
    ],
  },
  resources: [
    {
      title: "Hattie & Timperley (2007), The power of feedback",
      url: "https://doi.org/10.3102/003465430298487",
      note: "The source of the three feedback questions and the four levels of feedback used throughout this course",
    },
    {
      title: "Kluger & DeNisi (1996), The effects of feedback interventions on performance",
      url: "https://doi.org/10.1037/0033-2909.119.2.254",
      note: "The large review showing that feedback helps on average but that over a third of interventions reduced performance",
    },
    {
      title: "Shute (2008), Focus on formative feedback",
      url: "https://doi.org/10.3102/0034654307313795",
      note: "Practical guidelines on elaborated, specific, task-focused feedback and on why timing depends on the task and learner",
    },
    {
      title: "Sadler (1989), Formative assessment and the design of instructional systems",
      url: "https://doi.org/10.1007/BF00117714",
      note: "Explains what learners need in order to use feedback: a concept of the standard, a way to compare, and a way to act",
    },
    {
      title: "Carless & Boud (2018), The development of student feedback literacy",
      url: "https://doi.org/10.1080/02602938.2018.1463354",
      note: "A clear framework for the learner's side of feedback: appreciating it, making judgements, managing feelings and taking action",
    },
    {
      title: "Wisniewski, Zierer & Hattie (2020), The power of feedback revisited",
      url: "https://doi.org/10.3389/fpsyg.2019.03087",
      note: "A more recent meta-analysis confirming a positive average effect with large variation, and the value of information-rich feedback",
    },
    {
      title: "Butler (1988), Enhancing and undermining intrinsic motivation",
      url: "https://doi.org/10.1111/j.2044-8279.1988.tb00874.x",
      note: "The well-known single experiment comparing comments, grades, and grades with comments; read it to see what it did and did not test",
    },
    {
      title: "Double, McGrane & Hopfenbeck (2020), The impact of peer assessment on academic performance",
      url: "https://doi.org/10.1007/s10648-019-09510-3",
      note: "A meta-analysis of control group studies; the direct evidence on whether peer assessment improves performance",
    },
  ],
  glossary: [
    {
      term: "Feedback",
      definition: "Information about the gap between current and desired performance that is used to alter that gap.",
    },
    {
      term: "Reference level",
      definition: "The standard or goal against which current performance is compared.",
    },
    {
      term: "Feed up",
      definition: "The part of feedback that clarifies the goal: where am I going?",
    },
    {
      term: "Feed back",
      definition: "The part of feedback that describes progress against the goal: how am I going?",
    },
    {
      term: "Feed forward",
      definition: "The part of feedback that says what to do next: where to next?",
    },
    {
      term: "Task-level feedback",
      definition: "Feedback about how well the work itself meets the goal, such as whether an answer is correct or a claim is supported.",
    },
    {
      term: "Process-level feedback",
      definition: "Feedback about the strategies or processes used to produce the work.",
    },
    {
      term: "Self-regulation-level feedback",
      definition: "Feedback that helps learners monitor, direct and check their own work.",
    },
    {
      term: "Self-level feedback",
      definition: "Feedback about the person rather than the work, such as \"You're so clever\"; usually the least effective level.",
    },
    {
      term: "Verification feedback",
      definition: "Feedback that only says whether a response is right or wrong.",
    },
    {
      term: "Elaborated feedback",
      definition: "Feedback that adds an explanation, a hint, a worked step or a pointer to what to do, beyond right or wrong.",
    },
    {
      term: "Actionability",
      definition: "How clearly a feedback comment tells the learner a specific next step they can take.",
    },
    {
      term: "Uptake",
      definition: "Evidence that a learner has acted on feedback, for example by revising work or changing a strategy.",
    },
    {
      term: "Feedback literacy",
      definition: "The understanding, capacities and dispositions needed to make sense of feedback and use it to improve.",
    },
    {
      term: "Calibration",
      definition: "How closely a learner's judgement of their own performance matches their actual performance.",
    },
    {
      term: "Rubric",
      definition: "A scoring guide that lists criteria for a piece of work and describes levels of quality for each.",
    },
    {
      term: "Exemplar",
      definition: "A real or constructed example of work, chosen to show what a particular level of quality looks like.",
    },
    {
      term: "Whole-class feedback",
      definition: "Feedback given to a whole group at once, usually built around common strengths and errors found in their work.",
    },
    {
      term: "Expertise reversal effect",
      definition: "The finding that guidance which helps novices can become redundant, or even harmful, for more knowledgeable learners.",
    },
  ],
  modules: [
    {
      id: "what-feedback-is",
      title: "What feedback is",
      summary: "Define feedback as information used to close a gap, see why its effects vary so much, and learn the four levels at which it works.",
      lessons: [
        {
          id: "feedback-closes-a-gap",
          title: "Feedback closes a gap",
          objectives: [
            "Explain Ramaprasad's definition of feedback as information that is used to alter a gap",
            "Describe Sadler's three conditions a learner needs in order to improve",
            "Distinguish information about performance from feedback that is actually used",
          ],
          body: `Think of the last time someone wrote "good effort" at the bottom of your work, or a system told you "incorrect". Did either message change what you did next? If not, there is a strong case that it was not really feedback at all, however kindly it was meant.

## A definition that puts use first

In everyday speech, "feedback" means any comment on someone's work. Researchers have offered a stricter definition. Ramaprasad (1983) defined feedback as information about the gap between an actual level of performance and a **reference level** (the standard or goal) that is **used** to alter the gap.

Three parts of that definition matter:

1. **There is a reference level.** Without a clear goal or standard, there is no gap to describe.
2. **There is information about the actual level.** Someone, or something, compares the current work with the standard.
3. **The information is used.** If nobody acts on it, the gap stays the same and, on this definition, feedback has not happened.

The third part moves attention from what the teacher writes to what the learner does. A careful comment that is never read is information, not feedback.

## What the learner needs

Sadler (1989) asked what a learner must have in order to improve. He argued that the learner needs three things:

- **A concept of the standard.** The learner must understand what good work looks like, not just be told a grade.
- **A way to compare.** The learner must be able to see how their own work differs from that standard.
- **A way to act.** The learner must have some means of closing the gap: a strategy, a next step, another attempt.

A practical implication is that learners benefit from building these capacities themselves. A teacher who always spots every gap keeps the learner dependent; one who helps them see the standard builds the judgement they will need when no teacher is there.

## Why this framing helps

This view gives you a practical test. Does the learner know the goal? Will this message help them see the gap? Does it give them a way, and a chance, to close it? If not, the most polished comment may change nothing.

It also explains why "more feedback" is not automatically better. Ten comments on a final piece of work that will never be revised give the learner no chance to act. One comment on a draft, followed by time to redraft, may do much more.

## Worked example

Imagine Leah, a Year 10 science teacher, marking lab reports. She writes on Sam's report: "Conclusion weak. 5/10."

1. **Reference level.** Sam has never seen a strong conclusion, so he has no clear standard. Gap: no concept of the standard.
2. **Comparison.** "Weak" tells Sam his conclusion falls short but not in what way. Gap: no way to compare.
3. **Action.** The report is finished and the class moves on. Gap: no way or chance to act.

Leah redesigns her approach. She shows the class two anonymous conclusions, one that links the result back to the hypothesis using the data and one that does not, and asks pupils what the stronger one does. She then writes to Sam: "Your conclusion states the result but doesn't say whether it supports your hypothesis. Rewrite it using your table: does the data support the prediction, and which numbers show it?" Pupils get fifteen minutes in the next lesson to rewrite.

Sam's rewrite cites two readings and says the hypothesis was supported. The comment has now been used to close a gap, which is the whole point.

## Real-world applications

- **Classroom:** Build "feedback time" into the next lesson so that pupils act on comments while the work is still live.
- **Workplace training:** A sales coach shows a recorded call that meets the standard before giving trainees notes on their own calls.
- **Self-study:** A language learner compares their essay with a model answer before reading the tutor's corrections, so they practise spotting gaps themselves.

## Common misconceptions

- **"Feedback is what the teacher writes."** On Ramaprasad's definition, feedback is defined by its use. What matters is what the learner does with the information.
- **"A grade tells learners where they are, so it is feedback."** A grade reports a level, but on its own it rarely shows the standard, the gap or a way forward.
- **"Good feedback fixes the work for the learner."** Correcting everything can leave the learner unable to see gaps for themselves, which is the capacity Carless and Boud (2018) call making judgements.

## How strong is the evidence?

- Ramaprasad's (1983) definition and Sadler's (1989) three conditions are widely used frameworks (not empirical findings). They shape how researchers and teachers think about feedback.
- **Established**: Specific, challenging goals tend to beat "do your best" goals when learners also get feedback (Locke & Latham, 2002).
- **Unsupported**: The idea that any comment counts as useful feedback regardless of whether the learner can act on it.`,
          keyTerms: [
            {
              term: "Feedback",
              definition: "Information about the gap between actual and reference performance that is used to alter the gap.",
            },
            {
              term: "Reference level",
              definition: "The standard or goal that performance is compared against.",
            },
            {
              term: "Concept of the standard",
              definition: "A learner's understanding of what good work looks like.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Is it feedback yet?",
            prompt: "Using Ramaprasad's definition, sort each situation. Has information been used to close a gap, or is it only information so far?",
            categories: ["Feedback in Ramaprasad's sense", "Information only (not yet used)"],
            items: [
              {
                text: "A pupil reads \"Show your working for step 2\", redoes step 2 and finds her error",
                category: "Feedback in Ramaprasad's sense",
              },
              {
                text: "A final exam grade arrives after the course has ended",
                category: "Information only (not yet used)",
              },
              {
                text: "A trainee nurse is told her injection angle is too steep and corrects it on the next practice arm",
                category: "Feedback in Ramaprasad's sense",
              },
              {
                text: "A pupil reads a detailed comment, says it is helpful, and hands in the next essay with nothing changed",
                category: "Information only (not yet used)",
              },
              {
                text: "A runner sees his split times, notices he slowed in the third kilometre, and changes his pacing plan",
                category: "Feedback in Ramaprasad's sense",
              },
              {
                text: "An app shows \"72%\" with no link to which questions were wrong, and the learner closes it",
                category: "Information only (not yet used)",
              },
            ],
            explain: "The test is use. In each feedback case the learner compared their work with a standard and did something to close the gap. In the other cases the information may be accurate, but nothing changed, so on this definition feedback has not yet happened.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A university tutor spends twenty minutes writing detailed comments on each final essay of a module. The essays are returned after the module has ended, and students' next module covers a different topic with a different assessment type.",
              prompt: "Using Ramaprasad's and Sadler's ideas, what is the main weakness of this approach?",
              options: [
                "The comments are so detailed that students will be overwhelmed and unable to pick out what matters",
                "The tutor should give grades only, because a grade is clearer and quicker to read than comments",
                "Students have no later task in which to use the comments, so they may never function as feedback",
                "Written comments are less effective than spoken ones, so the tutor should record audio feedback instead",
              ],
              answer: 2,
              feedback: [
                "Length may matter, but the bigger problem is that there is no next task where the comments can be used.",
                "A grade alone gives even less information about the standard or the next step.",
                "Correct: without an opportunity to act, the comments describe a gap that nobody closes.",
                "Nothing in this lesson supports a general rule that spoken comments beat written ones.",
              ],
              explain: "Ramaprasad defines feedback by its use, and Sadler stresses that the learner needs a way to act. Returning comments when there is no further task removes the chance to act.",
            },
            {
              type: "single",
              prompt: "A trainer wants new call-centre staff to judge their own calls more accurately. Which step best builds what Sadler (1989) called a concept of the standard?",
              options: [
                "Play a strong and a weak recorded call, and ask staff what makes the strong one better",
                "Give each trainee a score out of 10 after every call so they can track their progress",
                "Listen to each trainee's calls and correct every mistake on their behalf before the next shift",
                "Tell trainees to listen carefully to customer complaints and note anything that went badly",
              ],
              answer: 0,
              feedback: [
                "Correct: comparing contrasting examples helps learners understand what quality looks like.",
                "A score reports a level but does not show what good work looks like.",
                "Fixing everything for the learner does not build their own ability to see gaps.",
                "This is vague advice and gives no picture of the standard.",
              ],
              explain: "A concept of the standard comes from seeing and discussing what good work looks like. Contrasting examples make the standard visible.",
            },
          ],
          takeaways: [
            "Feedback is information about a gap between current and desired performance that is used to close it.",
            "Learners need a concept of the standard, a way to compare their work with it, and a way to act.",
            "If learners have no chance to act, even excellent comments may never become feedback.",
          ],
        },
        {
          id: "what-the-research-says",
          title: "What the research says about feedback",
          objectives: [
            "Explain why feedback has a positive average effect but highly variable results",
            "Describe the finding that over a third of feedback interventions reduced performance",
            "Identify features of feedback that make it more or less likely to help",
          ],
          body: `Feedback is often described as one of the most powerful influences on learning. That claim is half right. The research shows that feedback helps on average, but it also shows that the same broad label covers interventions that help a lot, help a little, do nothing and actively harm performance.

## A positive average with a wide spread

Kluger and DeNisi (1996) reviewed a large body of experiments on feedback interventions. Feedback improved performance on average. But the effects varied widely, and **over one third of the feedback interventions reduced performance** compared with no feedback.

That finding is easy to skim past, so pause on it. If you picked a feedback intervention at random from those studies, there was a real chance it would make things worse.

A later meta-analysis of educational feedback research by Wisniewski, Zierer and Hattie (2020) reached a similar overall picture: a positive average effect with large variation between studies. They also found that information-rich feedback tended to work better than simple rewards, punishment or praise.

A **meta-analysis** combines the results of many studies into an overall estimate. Its average can hide very different results underneath, and the studies combined may differ in age group, subject, outcome measure and quality. So the right lesson is not "feedback works". It is "feedback can work, and the details decide whether it does".

## What separates helpful from harmful feedback?

Kluger and DeNisi's review points to what feedback directs attention to. When it directs attention to the task, such as what is wrong with an answer and how to fix it, it tends to help. When it directs attention to the self, such as the learner's ability, worth or standing compared with others, it tends to be less effective and can backfire.

Several other features tend to make feedback more useful:

- **It carries information.** Saying what is right or wrong and why beats a bare score or a smiley face.
- **It is about the work, not the person.** "This paragraph lacks evidence" beats "You're not a strong writer".
- **It is used.** Learners have a reason and a chance to act on it.

## Why this matters for practice

If you believe feedback is always good, you are likely to give more of it without checking its effect. If you know that a large share of feedback interventions made things worse, you will want to ask what your feedback is drawing attention to, and look for evidence that it helps.

## Worked example

Imagine a training department in a logistics firm. It introduces a weekly league table showing each warehouse picker's error rate against colleagues, with the top three names highlighted in green and the bottom three in red.

1. **What the feedback draws attention to.** The table mainly answers "How do I compare with others?" That is attention to the self and to social standing.
2. **What it leaves out.** It does not say which errors are made, why, or how to reduce them.
3. **Likely result.** People near the top may feel good. People near the bottom may feel threatened, disengage or start hiding errors. Kluger and DeNisi's findings suggest this kind of intervention is the sort that can reduce performance.
4. **Redesign.** The department replaces the table with a private weekly note per picker: their two most frequent error types, a short tip on each, and a check-in with a supervisor to agree one change to try. Team-level data is shared without names to show common errors.

The redesign keeps the information but points attention at the task.

## Real-world applications

- **Classroom:** Before adopting a new marking policy, a department head looks for evidence that pupils act on the comments, rather than assuming more marking equals more learning.
- **Online course:** A course designer replaces "Great job!" pop-ups with short explanations of why an answer is correct.
- **Workplace:** A manager drops public rankings and gives each team member specific, task-focused notes instead.

## Common misconceptions

- **"Feedback always helps; the only question is how much."** Over a third of interventions in Kluger and DeNisi (1996) reduced performance.
- **"A big average effect means it will work in my setting."** Averages hide large variation, and what worked in one context may not transfer.
- **"Praise is a kind of feedback, so more praise means more learning."** Wisniewski and colleagues (2020) found that praise, rewards and punishment were less effective than information-rich feedback.

## How strong is the evidence?

- **Established**: Feedback has a positive average effect on performance, with large variation between studies (Kluger & DeNisi, 1996; Wisniewski et al., 2020).
- **Established**: Over one third of the feedback interventions reviewed by Kluger and DeNisi (1996) reduced performance.
- **Contested**: The exact explanation for why some feedback backfires. Attention to the self rather than the task is a well-supported idea, but other factors, such as task type and how feedback is received, also play a part.
- **Unsupported**: Any claim that feedback is guaranteed to improve learning whatever its content or context.`,
          keyTerms: [
            {
              term: "Feedback intervention",
              definition: "A deliberate action that gives people information about some aspect of their performance.",
            },
            {
              term: "Meta-analysis",
              definition: "A study that combines the results of many studies into an overall estimate of an effect.",
            },
            {
              term: "Variability",
              definition: "How much results differ from one study or setting to another around the average.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "When feedback made things worse",
            prompt: "Think of a time when feedback you received, or gave, seemed to make performance or motivation worse. Describe what was said, what it drew attention to (the task or the person), and what happened next. Then rewrite the feedback so that it points at the task and offers a next step.",
            guidance: `A strong answer:

- Describes a specific situation and quotes or paraphrases the actual feedback.
- Identifies what the feedback drew attention to: the task, the strategy, or the self (ability, worth, ranking).
- Explains the likely mechanism, for example that attention shifted to protecting self-image rather than improving the work, linking to Kluger and DeNisi (1996).
- Offers a rewrite that names a specific feature of the work and a concrete next step.
- Avoids claiming that the rewrite is guaranteed to work, and suggests how you would know whether it helped.`,
          },
          check: [
            {
              type: "single",
              prompt: "A colleague says: \"Research shows feedback is one of the most powerful things we can do, so we should give pupils as much as possible.\" Which response best reflects the evidence?",
              options: [
                "Agreed: the average effect is positive, so increasing the amount is the surest way to get more of that benefit",
                "Feedback helps on average, but effects vary widely and many interventions reduce performance, so type matters more than amount",
                "Partly agreed: more is better as long as the comments are positive, because criticism is what causes the harm",
                "The results vary so much between studies that the research cannot guide how a teacher should give feedback",
              ],
              answer: 1,
              feedback: [
                "This ignores the large variation and the substantial share of interventions that reduced performance.",
                "Correct: the average is positive, but the spread is large and over a third of interventions in one major review reduced performance.",
                "Being positive is not enough. Praise about the person carries no task information.",
                "This overcorrects. The variation has patterns, such as what the feedback draws attention to.",
              ],
              explain: "Both major reviews report a positive average with large variation. The practical lesson is to design feedback carefully and check its effect.",
            },
            {
              type: "scenario",
              scenario: "An online maths platform adds a new feature. After each quiz it tells learners their percentile rank compared with all other users, with a trophy for the top 10%. It gives no information about which questions were wrong.",
              prompt: "Based on Kluger and DeNisi (1996), what is the most likely risk?",
              options: [
                "Learners near the bottom may lose motivation, while those near the top gain as much as they would from comments",
                "Competing for the trophy will raise effort, and the extra effort will make up for the missing detail",
                "Attention shifts to the self and to rank, so the feedback may work less well or may even lower performance",
                "The percentile is precise, so learners can use it to work out which topics they need to revise",
              ],
              answer: 2,
              feedback: [
                "Top-ranked learners get no task information either, so there is no reason to expect them to gain as much.",
                "Competition motivates some people some of the time, but effort without information about errors is poorly directed.",
                "Correct: rank information directs attention to the self and gives no task information to act on.",
                "A rank says how you compare with others, not which questions or topics went wrong.",
              ],
              explain: "Rankings and trophies point attention at the self and at comparison with others, and they carry no information about the task. That is the profile of feedback that tends to work least well.",
            },
          ],
          takeaways: [
            "Feedback helps on average, but effects vary widely and over a third of interventions in one major review reduced performance.",
            "Feedback that draws attention to the task tends to help more than feedback that draws attention to the self.",
            "Information-rich feedback tends to beat praise, rewards or punishment on their own.",
          ],
        },
        {
          id: "four-levels-of-feedback",
          title: "Four levels of feedback",
          objectives: [
            "Describe the task, process, self-regulation and self levels of feedback",
            "Classify feedback comments by level",
            "Explain why self-level praise tends to be the least effective",
          ],
          body: `Two comments on the same essay can look similar but work very differently. "Your second paragraph has no evidence" and "You're a natural writer" are both feedback in the everyday sense. They operate at different levels, and the level shapes what the learner does next.

## The four levels

Hattie and Timperley (2007) proposed that feedback can work at four levels:

| Level | What it is about | Example |
|---|---|---|
| **Task** | How well the work meets the goal: correct or incorrect, complete or missing | "Your answer to question 3 is wrong; the units should be metres per second." |
| **Process** | The strategies or processes used to produce the work | "You found the formula, but you substituted before converting units. Convert first." |
| **Self-regulation** | How the learner monitors, directs and checks their own work | "Before you hand in, how could you check whether your units make sense?" |
| **Self** | The person, their traits or worth | "Well done, you're so clever." |

The first three levels are about the work and how it was produced. The fourth is about the learner as a person.

## How the levels differ

**Task-level** feedback is the most common. It is useful, especially for correcting errors and misconceptions, but on its own it can stay tied to one piece of work. Knowing that question 3 was wrong does not tell you how to avoid the same mistake on question 7.

**Process-level** feedback points to the method. It is more likely to carry over to new tasks, because the learner can apply the strategy again.

**Self-regulation-level** feedback aims to build the learner's own monitoring. It often takes the form of a question or prompt rather than a statement, and it hands some of the checking back to the learner. This links to Sadler's (1989) point that learners need to be able to compare their own work with the standard.

**Self-level** feedback, such as "good girl" or "you're a star", is about the person. Hattie and Timperley (2007) argued that self-level praise is the least effective level. One reason is that it contains no information about the task and can draw attention away from it. This fits the finding of Kluger and DeNisi (1996) that feedback directing attention to the self tends to be less effective.

## Levels are not a ladder to climb

It is tempting to think that "higher" levels are always better. In practice, the right level depends on the learner. A novice who has misunderstood the task may need clear task-level correction first. A process prompt about "checking your strategy" may mean little to someone who doesn't yet know what the right answer looks like. As the learner gains competence, feedback can shift towards process and self-regulation. Module 3 returns to this.

## Worked example

Imagine Dev, a trainee electrician, wiring a practice circuit. His assessor writes four comments:

1. "The earth wire isn't connected at the second socket." **Task level**: it identifies a specific fault.
2. "You wired each socket from memory. Following the diagram socket by socket would catch missed connections." **Process level**: it names a strategy.
3. "What check could you run before calling the assessor, so you find faults yourself?" **Self-regulation level**: it prompts Dev to plan his own checking.
4. "You're a natural with your hands." **Self level**: it is about Dev, not the circuit.

Dev fixes the earth wire straight away. Next week he follows the diagram and adds a continuity test before calling the assessor. The fourth comment felt nice, but it changed nothing about the next circuit. The assessor keeps the first three, and when she wants to encourage Dev, she ties it to the work: "Testing before you called me caught two faults. That's exactly the habit we want."

## Real-world applications

- **Classroom:** A teacher audits a stack of marked books and counts comments at each level, then deliberately adds process and self-regulation prompts.
- **Online course:** Auto-marked quizzes give task-level corrections, while weekly reflection prompts target self-regulation.
- **Coaching:** A football coach swaps "You're a great player" for "You scanned before receiving the ball, so you had time to turn."

## Common misconceptions

- **"Self-level praise builds confidence, so it helps learning."** It may feel good, but it carries no information about the work and is the least effective level (Hattie & Timperley, 2007).
- **"Task-level feedback is low quality."** For novices and for correcting errors, task-level feedback is often exactly what is needed.
- **"Positive comments are self-level."** Praise can be task-linked: "This graph's labelled axes make the trend easy to read" is positive and informative.

## How strong is the evidence?

- **Established**: Feedback that directs attention to the self tends to be less effective than feedback about the task (Kluger & DeNisi, 1996; Hattie & Timperley, 2007).
- The four-level model from Hattie and Timperley's (2007) review is a widely used framework (not an empirical finding) for describing and planning feedback.
- Shifting feedback from task towards self-regulation as expertise grows is reasoned design advice, not a tested rule.`,
          keyTerms: [
            {
              term: "Task-level feedback",
              definition: "Feedback about how well the work meets the goal.",
            },
            {
              term: "Process-level feedback",
              definition: "Feedback about the strategies used to produce the work.",
            },
            {
              term: "Self-regulation-level feedback",
              definition: "Feedback that helps learners monitor and check their own work.",
            },
            {
              term: "Self-level feedback",
              definition: "Feedback about the person rather than the work.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Sort comments by level",
            prompt: "Sort each feedback comment into the level it mainly works at, using Hattie and Timperley's (2007) model.",
            categories: ["Task", "Process", "Self-regulation", "Self"],
            items: [
              {
                text: "The date of the Treaty of Versailles is 1919, not 1918.",
                category: "Task",
              },
              {
                text: "You're such a bright pupil.",
                category: "Self",
              },
              {
                text: "You summarised each source separately. Try grouping sources by the argument they support.",
                category: "Process",
              },
              {
                text: "How will you know whether your paragraph actually answers the question before you move on?",
                category: "Self-regulation",
              },
              {
                text: "Two of your five calculations have the decimal point in the wrong place.",
                category: "Task",
              },
              {
                text: "Brilliant, you're a born scientist!",
                category: "Self",
              },
              {
                text: "Drawing a diagram first might help you see which forces act on the block.",
                category: "Process",
              },
              {
                text: "Before submitting, use the checklist to mark where you have met each criterion.",
                category: "Self-regulation",
              },
            ],
            explain: "Task comments judge the work itself. Process comments name a strategy. Self-regulation comments prompt learners to monitor or check their own work. Self comments are about the person and carry no information about the work.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Mia, a confident Year 12 student, regularly gets high marks in history essays. Her teacher's comments are almost always \"Excellent, you're a gifted historian\". Mia's latest essay has a weak conclusion that the teacher does not mention.",
              prompt: "What is the main problem with this pattern of feedback?",
              options: [
                "It is too negative in tone and may damage Mia's confidence before her next history essay",
                "It is self-level praise, so Mia learns nothing about her weak conclusion or how to fix it",
                "There is no problem, because high achievers like Mia already know how to improve their own work",
                "It is process-level feedback about Mia's strategies when task-level feedback on the essay is needed",
              ],
              answer: 1,
              feedback: [
                "The comments are entirely positive. The issue is lack of information, not negativity.",
                "Correct: the comments are about Mia, not her work, so they leave the weak conclusion unaddressed.",
                "Even strong performers have gaps, and self-level praise does not help them close those gaps.",
                "Calling Mia a gifted historian says nothing about her strategies, so it is self-level, not process-level.",
              ],
              explain: "Self-level praise is the least effective level because it carries no task information. Mia needs comments on the conclusion and how to strengthen it.",
            },
            {
              type: "single",
              prompt: "A beginner programmer's function returns the wrong result because of an off-by-one error in a loop. Which comment is most suitable as a first response?",
              options: [
                "\"Your loop stops one item early: it needs to run when i equals the last index too.\"",
                "\"Think about your overall approach to programming and how you plan a function before you write it.\"",
                "\"How might you check your own loops in future, so that you catch problems like this one yourself?\"",
                "\"You're clearly a natural coder, so I'm sure you'll spot what went wrong here if you look again.\"",
              ],
              answer: 0,
              feedback: [
                "Correct: a novice needs a clear task-level correction first; process and self-regulation prompts can follow.",
                "This is too vague to act on and gives no information about the actual error.",
                "A self-regulation prompt is valuable later, but a beginner may not yet know what to look for.",
                "This is self-level praise with no information about the bug.",
              ],
              explain: "For a novice with a specific error, clear task-level feedback usually comes first. Once the learner understands the fix, prompts at process and self-regulation level can build transfer.",
            },
          ],
          takeaways: [
            "Feedback can work at four levels: task, process, self-regulation and self.",
            "Self-level praise carries no information about the work and tends to be the least effective level.",
            "The right level depends on the learner; novices often need task-level feedback first.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "According to Ramaprasad (1983), what turns information about performance into feedback?",
            options: [
              "The information is delivered within 24 hours, while the performance is still fresh",
              "The information is used to alter the gap between actual and reference performance",
              "The information includes a numerical score that shows the size of the gap",
              "The information is written down by an expert who knows the reference standard",
            ],
            answer: 1,
            feedback: [
              "Timing can matter, but it is not part of the definition.",
              "Correct: use is the defining feature in Ramaprasad's definition.",
              "A score may be part of the information, but it does not make it feedback.",
              "Who writes it does not matter if nobody uses it.",
            ],
            explain: "Ramaprasad defines feedback as information about a gap that is used to alter the gap. Without use, it is just information.",
          },
          {
            type: "multi",
            prompt: "Which are among the three things Sadler (1989) argued a learner needs in order to improve? Select all that apply.",
            options: [
              "A ranking against classmates",
              "A concept of the standard being aimed for",
              "A way to compare their work with that standard",
              "A way to act to close the gap",
              "A grade for every piece of work",
            ],
            answers: [1, 2, 3],
            feedback: [
              "Ranking directs attention to social comparison, not to the standard.",
              "Correct: learners need to understand what good looks like.",
              "Correct: they need to be able to see how their work differs from the standard.",
              "Correct: they need some way and chance to close the gap.",
              "A grade is not one of Sadler's conditions and may not show the standard.",
            ],
            explain: "Sadler's three conditions are a concept of the standard, a way to compare, and a way to act.",
          },
          {
            type: "fill",
            prompt: "Kluger and DeNisi (1996) found that over one ____ of feedback interventions reduced performance. (Answer with one word.)",
            accept: ["third"],
            explain: "Their review found a positive average effect, but over one third of feedback interventions reduced performance.",
          },
          {
            type: "scenario",
            scenario: "A school introduces stickers and \"Star of the Week\" certificates as its main form of feedback on homework. Teachers stop writing comments because \"the stickers motivate them more\".",
            prompt: "What does Wisniewski, Zierer and Hattie (2020) suggest about this change?",
            options: [
              "Stickers and comments are both feedback, so either should give a similar average benefit if used often",
              "The change should help if the stickers raise motivation, because motivated pupils will find their own errors",
              "Rewards work well for homework, while information-rich comments matter mainly in tests and examinations",
              "Praise and rewards tend to work less well than information-rich feedback, so dropping comments loses useful information",
            ],
            answer: 3,
            feedback: [
              "The meta-analysis distinguishes between types of feedback and finds differences.",
              "Motivation alone does not tell a pupil what was wrong or what to do about it.",
              "The meta-analysis does not support this split. Information-rich feedback worked better than simple rewards.",
              "Correct: their meta-analysis found information-rich feedback worked better than simple rewards, punishment or praise.",
            ],
            explain: "Information-rich feedback tells learners what to change. Stickers and certificates carry little task information.",
          },
          {
            type: "order",
            prompt: "Put these four comments on a maths solution in the order task, process, self-regulation, self.",
            items: [
              "\"Your final answer of 42 is incorrect.\"",
              "\"You multiplied before dealing with the brackets. Work inside the brackets first.\"",
              "\"What could you check at the end to see whether your answer is sensible?\"",
              "\"You're a maths whizz!\"",
            ],
            explain: "The first judges the answer (task), the second names a strategy (process), the third prompts self-checking (self-regulation), and the last is about the person (self).",
          },
          {
            type: "scenario",
            scenario: "A sales manager gives weekly feedback to new staff in a team meeting by reading out who closed the most and fewest deals. Performance among the lowest performers drops further over the next month.",
            prompt: "Which explanation fits the research in this module best?",
            options: [
              "The weakest staff need feedback more often than weekly, so the gap between meetings lets errors settle",
              "It directs attention to the self and social standing, not to how to improve at the task",
              "The feedback was too specific about each salesperson's technique, which overloaded the weakest staff",
              "A short dip is usual while staff adjust to a new target, and results should recover by themselves",
            ],
            answer: 1,
            feedback: [
              "More frequent ranking would still carry no information about how to improve.",
              "Correct: public rankings point attention at the self and contain no information about how to improve.",
              "The feedback contained no information about technique at all.",
              "Nothing supports waiting it out, and the drop fits where the feedback directs attention.",
            ],
            explain: "Kluger and DeNisi (1996) found that feedback directing attention to the self tends to be less effective and can reduce performance.",
          },
        ],
      },
    },
    {
      id: "designing-feedback-messages",
      title: "Designing feedback messages",
      summary: "Write feedback that clarifies the goal, describes progress and points to a next step, and weigh up the role of grades and comments.",
      lessons: [
        {
          id: "feed-up-feed-back-feed-forward",
          title: "Feed up, feed back, feed forward",
          objectives: [
            "Describe the three feedback questions: where am I going, how am I going and where to next",
            "Diagnose which of the three questions a feedback message answers or misses",
            "Write a short feedback message that answers all three",
          ],
          body: `Much feedback answers only one question: "How did I do?" Learners also need to know what they were aiming for and what to do next. A simple three-part structure helps you check that a message covers all three.

## Three questions

Hattie and Timperley (2007) framed effective feedback around three questions that a learner, explicitly or not, is trying to answer:

1. **Where am I going?** What is the goal? This is **feed up**.
2. **How am I going?** What progress have I made towards the goal? This is **feed back**.
3. **Where to next?** What should I do to make more progress? This is **feed forward**.

The questions map neatly onto the ideas from Module 1. Feed up supplies Sadler's (1989) concept of the standard. Feed back describes the gap. Feed forward gives the learner a way to act.

## Feed up: make the goal visible

Learners often do not share the teacher's picture of the goal. A pupil asked to "write a good evaluation" may think "good" means long. Feed up can be done before the task, through clear success criteria and examples, and repeated in feedback: "The aim of this paragraph was to weigh up both sides."

## Feed back: describe the current position

Feed back should describe the work against the goal, not against other learners. "Your paragraph gives three advantages but no disadvantages" is more useful than "Below average".

## Feed forward: the step that gets skipped

Feed forward is the part most often missing, and arguably the part that matters most for use. It should be specific enough to act on and small enough to do now. "Add one disadvantage, with evidence, and then say which side is stronger" is a next step. "Develop your evaluation further" is not.

A useful test: could the learner start on the feed forward within the next five minutes without asking what it means? If not, it is probably too vague.

## Putting it together

A compact message might read:

> **Goal:** An evaluation weighs up both sides and reaches a judgement. **Now:** You give three clear advantages, but no disadvantages, so there is no judgement yet. **Next:** Add the strongest disadvantage, with one piece of evidence, and finish with a sentence saying which side wins and why.

This is not a script. You can blend the three parts into ordinary sentences. The point is to check that each question gets answered.

## Worked example

Imagine Aisha, a trainer running a presentation-skills course for junior analysts. Ben delivers a five-minute practice presentation. Her first draft of feedback is: "Good energy! Slides were a bit busy. 6/10."

1. **Feed up?** Missing. Ben does not know what the course means by a good slide.
2. **Feed back?** Partly there. "A bit busy" hints at a problem but does not say what.
3. **Feed forward?** Missing. Nothing tells Ben what to change.

Aisha rewrites it: "We're aiming for slides that support what you say, with one main point per slide. Your slides 3 and 4 each had over 80 words, so the audience read instead of listening. For Thursday's run-through, cut those two slides to a headline and one chart each, and say the detail aloud."

Ben now knows the goal, where he stands, and exactly what to change. On Thursday his slides 3 and 4 have a headline and a chart, and Aisha can see the feedback was used.

## Real-world applications

- **Classroom:** A teacher prints the success criteria at the top of each task (feed up) and leaves a "next step" box at the bottom that pupils must complete in green pen (feed forward).
- **Higher education:** A lecturer structures written comments on drafts under three short headings: the aim, what works and what is missing, and the next revision.
- **Line management:** A team leader uses the three questions to structure a short one-to-one after a project.

## Common misconceptions

- **"Feed forward means general advice for the future."** Effective feed forward is specific and can be acted on soon, ideally on the same or the next piece of work.
- **"If the criteria were on the task sheet, feed up is done."** Learners often misread criteria. Restating the goal in the feedback, or showing an example, helps them see it.
- **"Every comment must have three labelled sections."** The questions are a checklist for coverage, not a required format.

## How strong is the evidence?

- The three questions from Hattie and Timperley's (2007) review are a widely used framework (not an empirical finding).
- **Established**: Specific, challenging goals tend to beat "do your best" goals when learners also get feedback (Locke & Latham, 2002).
- The idea that feed forward is the part that matters most for use is reasoned design advice, not a tested finding.`,
          keyTerms: [
            {
              term: "Feed up",
              definition: "Clarifying the goal: where am I going?",
            },
            {
              term: "Feed back",
              definition: "Describing progress against the goal: how am I going?",
            },
            {
              term: "Feed forward",
              definition: "Identifying the next step: where to next?",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each comment to its question",
            prompt: "Match each part of a feedback message on a history essay to the question it answers.",
            pairs: [
              [
                "\"This essay should explain why the war started, not just describe events.\"",
                "Feed up: where am I going?",
              ],
              [
                "\"Your first two pages retell events in order but don't yet give reasons.\"",
                "Feed back: how am I going?",
              ],
              [
                "\"Turn each paragraph's opening sentence into a reason, then support it with one event.\"",
                "Feed forward: where to next?",
              ],
            ],
            explain: "The first comment states the goal, the second describes the current position against it, and the third gives a specific action the learner can take now.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A Year 8 pupil's science write-up receives this comment: \"The aim of this write-up was to explain why your results happened. You've described what happened clearly and in the right order, but you haven't yet explained why.\"",
              prompt: "Which part of the three-question structure is most clearly missing?",
              options: [
                "Feed back: there is no description of the work",
                "Feed up: the comment does not say what the write-up was for",
                "Feed forward: nothing tells the pupil what to do next",
                "Nothing is missing, because the comment is positive",
              ],
              answer: 2,
              feedback: [
                "The comment does describe the work, so feed back is present.",
                "The comment states the aim of the write-up, so feed up is present.",
                "Correct: the comment states the goal and describes the work but gives no next step.",
                "Being positive does not mean all three questions are answered.",
              ],
              explain: "The comment answers \"where am I going?\" and \"how am I going?\" but not \"where to next?\". Adding a specific step, such as \"Add a paragraph that uses your table to explain why the rate rose\", would complete it.",
            },
            {
              type: "single",
              prompt: "Which feed forward comment best passes the \"could they start within five minutes\" test?",
              options: [
                "\"Read more widely around the topic, so your next essays show a deeper grasp of the debates.\"",
                "\"Work on your structure, because the essay doesn't flow as well as it could.\"",
                "\"Aim higher next time and push yourself to show what you're really capable of.\"",
                "\"Rewrite your opening sentence so it states your answer to the question in one line.\"",
              ],
              answer: 3,
              feedback: [
                "This might help eventually, but it is broad and not tied to the current work.",
                "Too vague: the learner doesn't know what to change about the structure.",
                "This is encouragement, not a next step.",
                "Correct: it names a specific, small action that can be done immediately.",
              ],
              explain: "Good feed forward is specific and small enough to act on now. Vague advice leaves the learner unsure where to start.",
            },
          ],
          takeaways: [
            "Good feedback answers three questions: where am I going, how am I going and where to next.",
            "Feed forward is the part most often missing, and it is what makes feedback usable.",
            "Use the three questions as a coverage check, not a rigid template.",
          ],
        },
        {
          id: "specific-and-actionable-feedback",
          title: "Specific and actionable feedback",
          objectives: [
            "Distinguish verification feedback from elaborated feedback",
            "Explain why specific, task-focused feedback in manageable units tends to help",
            "Rewrite vague comments to make them specific and actionable",
          ],
          body: `"Be more precise." "Needs more detail." "Check your work." Comments like these are common, quick to write and almost impossible to act on. If the learner knew where to be more precise, they would probably have done it already.

## Verification and elaboration

Shute (2008) reviewed research on formative feedback and drew a useful distinction:

- **Verification feedback** says whether a response is right or wrong. "Incorrect." A tick or a cross.
- **Elaborated feedback** goes further. It might explain why an answer is wrong, give a hint, show a worked step, point to a relevant part of the material, or address a specific misconception.

Shute's guidelines favour elaborated, specific, task-focused feedback, delivered in manageable units. In other words, tell the learner something they can use, about the work rather than about them, and don't bury them in it.

Verification is not useless, and feedback of some kind matters for practice testing: Rowland (2014) found that the testing effect, the advantage of testing over restudying, tends to be larger when tests are followed by feedback. But when a learner holds a misconception, "wrong" alone does not tell them which idea to replace. Pan and Rickard (2018) found that the benefits of retrieval practice transferred to new questions more strongly under some conditions, including when feedback was elaborated.

## What makes feedback actionable

**Actionability** is how clearly a comment tells the learner a specific next step. Four features tend to make comments more actionable:

1. **Location.** Point to where: "In paragraph 2", "In line 14", "At the 3-minute mark".
2. **Description.** Say what you see: "The claim has no evidence after it."
3. **Reason.** Link it to the goal: "so a reader can't tell why they should believe it."
4. **Action.** Give the step: "Add one statistic from the article to support it."

Not every comment needs all four, but a comment with none of them is rarely usable.

## Manageable units

More is not always better. A page of twenty corrections can overwhelm a learner, and they may fix the easy ones and ignore the important ones. Shute's advice to deliver feedback in manageable units fits what you know about working memory: learners can only process so much at once. Prioritise. Pick the two or three changes that would make the biggest difference, and say so.

## Worked example

Imagine Tomás, a college tutor, marking a first-year student's short lab report on enzyme activity. His first-pass comments are:

- "Needs more detail."
- "Graph?"
- "Conclusion unclear."

Each comment has some description but no location, reason or action. He rewrites, keeping only the three most important points:

1. "Method, step 3: you don't say what temperature the water bath was. Add it, so someone else could repeat the experiment."
2. "Your graph has no axis labels or units. Label the x-axis 'Temperature (°C)' and the y-axis with your rate measurement and its units."
3. "Conclusion: you say 'the enzyme worked best at a certain temperature'. Name the temperature from your data and give the rate you measured there."

He drops five minor comments about spelling. The student's revision fixes all three points in under twenty minutes. The redesign took Tomás a few extra minutes per script, but the comments were used.

## Real-world applications

- **Online quizzes:** Instead of "Incorrect, the answer is B", the explanation says why the chosen option is tempting and why it fails.
- **Code review:** A senior developer writes "Line 42: this loop runs once per user, so the page makes 200 database calls. Move the query outside the loop" instead of "Performance issue".
- **Music teaching:** A teacher says "Bars 9 to 12: you speed up on the semiquavers. Practise them with a metronome at 80" instead of "Watch the tempo".

## Common misconceptions

- **"More feedback is always better."** Too much at once can overwhelm. Prioritise a few high-value points.
- **"Verification feedback is pointless."** It has a role, especially in retrieval practice, but elaborated feedback helps more when learners hold misconceptions.
- **"Specific means harsh."** Specific comments can be warm. Vague criticism is often harder to receive, because the learner has to guess what is wrong.

## How strong is the evidence?

- **Established**: The testing effect, the advantage of testing over restudying, tends to be larger when tests are followed by feedback (Rowland, 2014).
- **Established**: Shute's (2008) review supports elaborated, specific, task-focused feedback in manageable units.
- **Contested**: How much elaboration is best. Elaborated feedback strengthened transfer under some conditions but not others (Pan & Rickard, 2018), and the best amount likely depends on the learner and the task.`,
          keyTerms: [
            {
              term: "Verification feedback",
              definition: "Feedback that says only whether a response is right or wrong.",
            },
            {
              term: "Elaborated feedback",
              definition: "Feedback that adds an explanation, hint, worked step or pointer to what to do.",
            },
            {
              term: "Actionability",
              definition: "How clearly a comment tells the learner a specific next step.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Vague, verification or elaborated?",
            prompt: "Sort each comment on a learner's work into the best category.",
            categories: ["Vague or unactionable", "Verification only", "Elaborated and actionable"],
            items: [
              {
                text: "\"A well-organised and interesting answer, but the analysis could be much stronger.\"",
                category: "Vague or unactionable",
              },
              {
                text: "\"Question 4: incorrect.\"",
                category: "Verification only",
              },
              {
                text: "\"Question 4: you added the percentages. A 10% rise then a 10% fall isn't zero overall; multiply 1.1 by 0.9 to see why.\"",
                category: "Elaborated and actionable",
              },
              {
                text: "\"Try harder with your analysis.\"",
                category: "Vague or unactionable",
              },
              {
                text: "A green tick next to each correct answer",
                category: "Verification only",
              },
              {
                text: "\"Paragraph 3 makes a claim with no source. Add the figure from the 2019 report you cite in paragraph 1.\"",
                category: "Elaborated and actionable",
              },
            ],
            explain: "Vague comments give no location, reason or action. Verification comments say right or wrong and nothing more. Elaborated, actionable comments explain the problem and give a step the learner can take.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A maths teacher returns a test on which a pupil consistently wrote that 0.25 is smaller than 0.125 \"because 25 is smaller than 125\". Each wrong answer is marked with a cross.",
              prompt: "Why is verification feedback alone unlikely to fix this?",
              options: [
                "Crosses are demotivating, so the pupil will stop trying before the misconception is fixed",
                "The pupil holds a misconception, and a cross does not tell them which idea to replace",
                "The pupil will automatically work out the right rule from seeing which answers got crosses",
                "Verification feedback only works in sport and music, where right and wrong are easy to see",
              ],
              answer: 1,
              feedback: [
                "Verification can be useful, and the issue here is missing information, not the cross itself.",
                "Correct: elaborated feedback that addresses the misconception is more likely to help.",
                "Some learners may, but many will keep the same faulty rule if nobody names it.",
                "Verification has a role in many domains, including retrieval practice.",
              ],
              explain: "When an error comes from a misconception, the learner needs information about the faulty idea and a better one, which is what elaborated feedback provides.",
            },
            {
              type: "single",
              prompt: "A tutor has found fourteen issues in a student's draft. Following Shute's guideline about manageable units, what should the tutor do?",
              options: [
                "Start with the issues that are quickest to fix, so the student gains confidence and keeps going",
                "List the fourteen issues in order of page number, so the student can work through the draft",
                "Summarise the draft's quality in one overall comment, so the student can find the issues",
                "Prioritise the two or three highest-impact issues, so the student is not overwhelmed",
              ],
              answer: 3,
              feedback: [
                "The quickest fixes are often surface points and may not be the highest-value changes.",
                "Fourteen issues at once can overwhelm the student, who may fix the easy ones and miss the important ones.",
                "One overall comment gives no location or action, so the student has little to work with.",
                "Correct: a small number of high-value, actionable points is more likely to be used.",
              ],
              explain: "Manageable units means giving feedback in amounts the learner can process and act on, prioritised by impact.",
            },
          ],
          takeaways: [
            "Elaborated feedback explains and points to action; verification only says right or wrong.",
            "Actionable comments give a location, a description, a reason and a step.",
            "Prioritise a few high-value points rather than listing every issue.",
          ],
        },
        {
          id: "grades-and-comments",
          title: "Grades and comments",
          objectives: [
            "Describe what Butler (1988) did and found, and why it should be generalised with care",
            "Explain how grades can draw attention away from comments",
            "Evaluate options for combining grades and comments in a marking policy",
          ],
          body: `Many teachers have seen it happen: you spend time writing careful comments, hand the work back, and learners look at the grade, compare it with a friend's, and put the work away. Does the grade get in the way?

## What Butler (1988) did

Butler (1988) ran an experiment with school pupils in which work was returned with one of three kinds of feedback:

- **comments only**, which were task-related;
- **grades only**;
- **grades together with comments**.

Pupils who received comments alone kept up their interest and performance better than those in the other two conditions. Strikingly, adding a grade to the comments did not give the best of both: the grades-plus-comments group did not do as well as the comments-only group. The study involved 132 fifth and sixth grade pupils of high or low school achievement. It reported one exception: high achievers given grades kept up high interest and convergent thinking while they expected further grades.

The study's title frames this as **task-involving** versus **ego-involving** evaluation. One reading is that comments focused pupils on the task, while grades, with or without comments, focused them on how they compared, which is a form of attention to the self.

## Why care is needed

This is one study. It is often quoted as if it proved that "grades destroy learning" or that "you must never give grades with comments". Neither claim follows. Several reasons for caution:

- It was a single experiment with particular tasks, ages and kinds of comment. A different setting could give a different result.
- Learners' past experience of grades, and what grades mean in their setting, may change how they react to them.
- "Comments" in the experiment were task-focused. Vague comments might not have the same effect.

So use Butler (1988) as a well-known, plausible finding that fits the wider pattern, not as a law.

## How it fits the wider picture

The idea that grades can pull attention to the self links to Kluger and DeNisi's (1996) finding that feedback directing attention to the self tends to be less effective. It also connects to motivation research. Deci, Koestner and Ryan (1999) found that expected, tangible rewards made contingent on doing a task tended to undermine free-choice intrinsic motivation, while positive verbal feedback tended to enhance it. Grades are not identical to tangible rewards, so treat this as a connection, not a proof.

## Practical options

You often cannot abolish grades. You can change how they meet comments:

1. **Delay the grade.** Return comments first; learners act on them; the grade follows later.
2. **Comments on drafts, grades on finals.** Keep formative stages grade-free.
3. **Make the comment the task.** Learners must respond to the comment, for example by revising a paragraph, before they see the grade.
4. **Separate the conversations.** Discuss grades in a different lesson or meeting from improvement.

Each option aims to make sure the comment gets attention and use.

## Worked example

Imagine Ms Okafor, head of an English department, reviewing her marking policy. Currently every essay is returned with a grade and three lines of comments. Pupils rarely read the comments.

1. **Diagnosis.** Grades arrive with comments, and pupils look at the grade first. Attention goes to standing, not to improvement.
2. **Evidence check.** Butler (1988) suggests comments alone may sustain interest and performance better, but it is one study, so she plans a small trial rather than a wholesale change.
3. **Redesign.** For one term, Year 9 essays are returned with comments only. Pupils spend twenty minutes revising one paragraph in response. Grades are recorded and shared a week later.
4. **Checking.** She compares how many pupils revise using the comments, and looks at the quality of revised paragraphs, before deciding whether to extend the policy.

## Real-world applications

- **Universities:** Some courses release written feedback a few days before marks so students read it first.
- **Workplace appraisal:** A manager holds a development conversation in one meeting and a pay or rating conversation in another.
- **Online learning:** A platform shows the explanation for each question before the overall score.

## Common misconceptions

- **"Research proves grades harm learning."** Butler (1988) is a single experiment. It supports caution about combining grades and comments, not a universal rule.
- **"Adding a grade to comments gives learners the best of both."** In Butler's experiment it did not; grades plus comments did not match comments alone.
- **"Removing grades means removing standards."** Comments can describe standards more precisely than a grade does.

## How strong is the evidence?

- **Contested**: Butler's (1988) finding that comments alone sustained interest and performance better than grades or grades with comments. It is an influential experiment, but it is one study, so generalise with care.
- **Established**: Feedback that directs attention to the self tends to be less effective than feedback about the task (Kluger & DeNisi, 1996).
- **Contested**: Whether rewards always undermine motivation. Deci, Koestner and Ryan (1999) found undermining effects for expected tangible rewards, but the size and generality of these effects is debated.`,
          keyTerms: [
            {
              term: "Task-involving evaluation",
              definition: "Evaluation that focuses the learner on the task and how to improve it.",
            },
            {
              term: "Ego-involving evaluation",
              definition: "Evaluation that focuses the learner on their ability or standing compared with others.",
            },
            {
              term: "Intrinsic motivation",
              definition: "Doing something because it is interesting or satisfying in itself.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Redesign a grading moment",
            prompt: "Describe one situation in your own teaching, training or study where grades or scores and comments arrive together. Propose a change that makes the comments more likely to be read and used. Explain what you would look for to judge whether the change helped.",
            guidance: `A strong answer:

- Describes the current situation concretely: what is graded, how comments are written, and what learners do when work comes back.
- Proposes a specific change, such as delaying the grade, requiring a response to the comment, or grading only final versions.
- Links the change to Butler (1988) while acknowledging it is a single study, and to the idea that grades can pull attention to the self.
- Names observable evidence of success, such as the proportion of learners who revise using the comment, or the quality of revisions.
- Notes any constraints, such as institutional rules requiring grades, and how the design works within them.`,
          },
          check: [
            {
              type: "single",
              prompt: "Which statement best describes Butler's (1988) findings?",
              options: [
                "Grades and comments had much the same effects on both pupils' interest and their performance",
                "The study proved that grades harm learning in every subject, age group and setting",
                "Pupils given grades with comments did best, because they received both kinds of information at once",
                "Comments alone sustained interest and performance better than grades alone or grades with comments",
              ],
              answer: 3,
              feedback: [
                "The conditions differed in their effects on interest and performance.",
                "It was a single experiment, so it cannot prove a universal rule.",
                "This is the common assumption the study challenged: grades plus comments did not match comments alone.",
                "Correct: comments alone did better than both grade conditions.",
              ],
              explain: "Butler found comments alone worked best on the measures used. Because it was one study, the finding should be generalised carefully.",
            },
            {
              type: "scenario",
              scenario: "A school leader reads about Butler (1988) and announces that from Monday no teacher may give any grade on any work in any subject, citing \"the research\".",
              prompt: "What is the most balanced response?",
              options: [
                "Keep grades as they are, and add longer comments so that pupils get both kinds of information",
                "Set the study aside, because a finding from the 1980s is unlikely to hold in a modern classroom",
                "The study supports trialling comment-first marking, but one experiment cannot justify a universal ban",
                "Adopt the ban, because a controlled experiment shows cause and so the result will carry over",
              ],
              answer: 2,
              feedback: [
                "In the study, grades with comments did not do as well as comments alone.",
                "Age alone does not make a study wrong; its design and context matter more.",
                "Correct: the finding is useful, but a single study should inform a trial, not a sweeping rule.",
                "An experiment can show cause in its own setting without showing that the result holds for other ages and subjects.",
              ],
              explain: "Butler (1988) is a plausible, influential finding that fits wider evidence about attention to the self, but it is one study. A careful trial is a better response than a blanket ban.",
            },
          ],
          takeaways: [
            "In Butler's (1988) experiment, comments alone sustained interest and performance better than grades or grades with comments.",
            "It is a single study, so treat it as a reason to trial comment-first approaches, not as a universal rule.",
            "Delaying grades or requiring a response to comments helps make sure comments are used.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "In Hattie and Timperley's (2007) model, which question does feed forward answer?",
            options: ["How am I going?", "Where to next?", "Where am I going?", "Who is doing best?"],
            answer: 1,
            feedback: [
              "That is feed back, which describes current progress.",
              "Correct: feed forward identifies the next step.",
              "That is feed up, which clarifies the goal.",
              "This is social comparison and is not one of the three questions.",
            ],
            explain: "Feed up asks where am I going, feed back asks how am I going, and feed forward asks where to next.",
          },
          {
            type: "scenario",
            scenario: "A coding bootcamp's automated grader returns \"Test 3 failed\" for each submission. Learners resubmit many times with random changes.",
            prompt: "Which change best applies Shute's (2008) guidelines?",
            options: [
              "Explain what Test 3 checks and give a hint about the likely cause of failure",
              "Replace the message with \"Keep trying, you can do it!\" to keep learners motivated",
              "Add a ranking of how many attempts each learner needed, so they can see where they stand",
              "Delay the pass or fail result by an hour, so that learners think before they resubmit",
            ],
            answer: 0,
            feedback: [
              "Correct: elaborated, task-focused feedback gives learners something to act on.",
              "Encouragement contains no information about the error.",
              "Rankings draw attention to the self, not the task.",
              "A delay adds no information about the error, so the changes are likely to stay random.",
            ],
            explain: "Shute recommends elaborated, specific, task-focused feedback. Explaining what the test checks turns verification into usable information.",
          },
          {
            type: "multi",
            prompt: "Which features make a written comment more actionable? Select all that apply.",
            options: [
              "It compares the learner with classmates",
              "It ends with a grade",
              "It says where in the work the issue is",
              "It gives a specific step to take",
              "It describes what the issue is",
            ],
            answers: [2, 3, 4],
            feedback: [
              "Comparison with others points attention at the self and adds no action.",
              "A grade adds no information about what to change.",
              "Correct: location helps the learner find the issue.",
              "Correct: a step tells the learner what to do.",
              "Correct: description tells the learner what is wrong.",
            ],
            explain: "Location, description, reason and action make a comment usable. Comparisons and grades do not.",
          },
          {
            type: "fill",
            prompt: "Feedback that only says whether a response is right or wrong is called ____ feedback.",
            accept: ["verification"],
            explain: "Shute (2008) distinguishes verification feedback, which judges correctness, from elaborated feedback, which explains or guides.",
          },
          {
            type: "scenario",
            scenario: "A lecturer returns essays with a mark and a paragraph of comments. A survey shows most students read the mark and skim or skip the comments.",
            prompt: "Which change is best supported by this module?",
            options: [
              "Release comments before the mark and ask students to write one action they will take",
              "Stop writing comments and spend the saved marking time on extra whole-class teaching instead",
              "Add each student's class ranking beside the mark, and keep the comments exactly as they are now",
              "Make the comments longer and more detailed, covering each weakness in the essay in depth",
            ],
            answer: 0,
            feedback: [
              "Correct: separating comments from the mark, and asking for an action, makes use more likely.",
              "Dropping comments removes the information students need to improve. The problem is that the mark draws attention away from the comments, not the comments themselves.",
              "Rankings increase attention to the self and to the mark, which tends to make feedback less effective and the comments even less likely to be read.",
              "Longer comments are unlikely to be read while the mark still draws attention first, and there is still no step that asks students to use them.",
            ],
            explain: "Butler (1988), though a single study, suggests grades can crowd out comments. Delaying the mark and requiring an action step encourages use.",
          },
          {
            type: "short",
            prompt: "Rewrite this comment so that it answers all three feedback questions: \"Your report is a bit thin.\" Assume the report is a one-page project update for a manager.",
            modelAnswer: "\"A project update should let your manager see progress, risks and next steps at a glance. Yours covers progress well, but it doesn't mention the supplier delay or what happens next. Add two bullet points: the delay and its likely impact on the deadline, and the action you're taking this week.\"",
            keyPoints: [
              "States the goal or standard for the report (feed up)",
              "Describes what is present and what is missing (feed back)",
              "Gives a specific, small next step the writer can do now (feed forward)",
            ],
          },
        ],
      },
    },
    {
      id: "timing-and-form",
      title: "Timing and form",
      summary: "Decide when to give feedback, in what form, and how to adjust it as learners move from novice to more expert.",
      lessons: [
        {
          id: "immediate-or-delayed",
          title: "Immediate or delayed feedback",
          objectives: [
            "Explain why the best timing of feedback depends on the task and the learner",
            "Describe arguments for immediate and for delayed feedback",
            "Plan feedback timing for a specific task",
          ],
          body: `Should a learner find out straight away whether they were right, or wait? Teachers and course designers argue about this often, and both sides can point to good reasons. The honest answer from the research is "it depends", but that answer is only useful if you know what it depends on.

## What the research says

Shute (2008) reviewed the research on formative feedback and concluded that the best timing depends on the task and the learner. There is no single rule that immediate is always better, or that delay is always better. That conclusion is itself the main finding: anyone who tells you there is one correct timing for all feedback is going beyond the evidence.

Shute also gave guidelines. Use immediate feedback for tasks that are difficult for the learner, at least at first, and to help them retain procedures and concepts. Consider delayed feedback for tasks that are relatively simple for them, and where the aim is transfer to new situations. Her review also reports that high-achieving learners may benefit from delay. "Difficult" means difficult for this learner, not just long or open-ended.

What you can do is reason from what each kind of timing offers.

## The case for immediate feedback

Immediate feedback arrives while the learner is still working, or straight after an attempt.

- **It stops errors from being practised.** If a learner repeats a faulty procedure twenty times, they rehearse the error. Early correction prevents that.
- **It keeps the attempt and the correction close together.** The learner still remembers what they were thinking, so the correction is easier to connect to it.
- **It supports novices.** Beginners can get lost or stuck without guidance, and quick correction keeps them on track.

Metcalfe (2017) reviewed research on learning from errors and found that errors made during learning, followed by corrective feedback, are often beneficial rather than harmful. One striking pattern is the **hypercorrection effect**: errors that learners made with high confidence, once corrected, tend to be remembered especially well. The key condition is that the correction actually arrives.

## The case for some delay

Delayed feedback arrives later: at the end of a task, the next day, or after a draft is complete.

- **It gives learners a chance to check their own work first.** If feedback always arrives instantly, learners may stop monitoring their own performance and rely on the system. Some delay leaves room for self-checking, which builds what Carless and Boud (2018) call making judgements.
- **It can suit large, whole-product tasks, if the learner can already manage them.** In an essay or design project, commenting on every sentence as it is written can interrupt thinking. Feedback on a complete draft lets the learner see the whole.
- **It can act as another retrieval opportunity.** When feedback comes later, the learner has to recall what they did and why, which may itself help memory. This idea is plausible but less directly tested.

## Reasoning about a particular case

Ask three questions:

1. **Could practising an error now cause harm or entrenchment?** If yes, lean towards immediate.
2. **Is the task difficult for this learner, so that they may get stuck?** If yes, lean towards immediate, or at least early.
3. **Is self-checking a goal, can the learner already manage the task, and does the work need to be judged as a whole?** If yes, consider some delay, but make sure the feedback still comes while it can be used.

Whatever the timing, feedback that arrives after the learner can no longer act on it is unlikely to help much.

## Worked example

Imagine Farah, who designs an online course for new pharmacy assistants. It has two kinds of activity.

1. **Dosage calculation drills.** Learners do twenty short calculations. An unnoticed error in method could be repeated in every item and, at work, could be serious. Farah gives immediate feedback after each item, with a short explanation of the correct method.
2. **A case-study write-up.** Learners write a 400-word response to a customer scenario. By this point they have practised shorter responses and can manage the task. Farah asks them to check it against a three-point checklist first, then submit. Feedback comes the next day, with time set aside to revise.

Her timing differs because the tasks differ, and so does how ready the learners are for each one. In both, the learner gets feedback while they can still use it.

## Real-world applications

- **Language learning apps:** Immediate correction on vocabulary items, but end-of-lesson feedback on a short spoken response.
- **Workplace safety training:** Immediate correction during a practical drill on equipment.
- **University writing:** Delayed feedback on a full draft, once students can manage the task, with a revision deadline that follows soon after.

## Common misconceptions

- **"Immediate feedback is always best."** Shute (2008) concluded that the best timing depends on the task and learner.
- **"Delayed feedback is always best for long-term memory."** Some arguments support delay in some cases, but it is not a general rule, and long delays risk feedback arriving too late to use.
- **"Errors should be prevented at all costs."** Errors followed by corrective feedback are often beneficial (Metcalfe, 2017).

## How strong is the evidence?

- **Established**: Errors made during learning, followed by corrective feedback, are often beneficial, and corrected high-confidence errors tend to be well remembered (Metcalfe, 2017).
- **Contested**: Whether immediate or delayed feedback is better in general. Shute (2008) concluded the best timing depends on the task and learner, and the research does not support a single rule.
- **Unsupported**: Any claim that a particular delay, such as "always wait 24 hours", is optimal for all learning.`,
          keyTerms: [
            {
              term: "Immediate feedback",
              definition: "Feedback given during or straight after an attempt.",
            },
            {
              term: "Delayed feedback",
              definition: "Feedback given some time after the attempt, such as after a full draft or the next day.",
            },
            {
              term: "Hypercorrection effect",
              definition: "The finding that corrected high-confidence errors tend to be remembered especially well.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which way would you lean?",
            prompt: "For each situation, decide whether you would lean towards immediate feedback or towards some delay. There is no universal rule, so think about the task and the learner.",
            categories: ["Lean towards immediate", "Lean towards some delay"],
            items: [
              {
                text: "A beginner practising a new procedure in which an unnoticed error would be repeated in every item",
                category: "Lean towards immediate",
              },
              {
                text: "A trainee practising a safety-critical lifting technique",
                category: "Lean towards immediate",
              },
              {
                text: "An experienced writer drafting a long report, where self-review is part of the goal",
                category: "Lean towards some delay",
              },
              {
                text: "A design project well within the learner's skills, where comments on each step would interrupt their thinking",
                category: "Lean towards some delay",
              },
              {
                text: "A novice who gets stuck and gives up without early guidance",
                category: "Lean towards immediate",
              },
              {
                text: "Students who can already solve these problems and are learning to check their own solutions",
                category: "Lean towards some delay",
              },
            ],
            explain: "Immediate feedback helps where errors could be practised or cause harm, and where novices may get stuck. Some delay can help where the learner can already manage the task, and self-checking is a goal or the work needs to be judged as a whole. In every case, feedback should still arrive while the learner can use it.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A Year 7 pupil confidently states that heavier objects always fall faster. During a quiz she picks this answer and is told straight away, with a short explanation, that in the absence of air resistance objects fall at the same rate.",
              prompt: "What does Metcalfe (2017) suggest about this situation?",
              options: [
                "Confidence has no relationship to how well corrections are remembered",
                "A corrected high-confidence error like this is likely to be remembered well",
                "The error will now be stuck in her memory and hard to change, despite the correction",
                "She should not have been allowed to make the error, because errors tend to persist",
              ],
              answer: 1,
              feedback: [
                "The hypercorrection effect shows that high confidence errors, once corrected, tend to be remembered especially well.",
                "Correct: this is the hypercorrection effect.",
                "Metcalfe found errors followed by corrective feedback are often beneficial, not harmful.",
                "Errors followed by corrective feedback are often useful for learning.",
              ],
              explain: "Metcalfe's review found that errors followed by corrective feedback often aid learning, and corrected high-confidence errors are especially well remembered.",
            },
            {
              type: "single",
              prompt: "A colleague insists that all feedback should be given immediately because \"the research says so\". What is the best response?",
              options: [
                "Agree for classroom work, since quick feedback keeps the attempt and correction close",
                "Shute's review found the best timing depends on the task and the learner, so no single rule fits",
                "Suggest that timing matters little, so feedback can be given when it suits the teacher",
                "Suggest a delay of about a day instead, since that gives learners time to check their own work",
              ],
              answer: 1,
              feedback: [
                "That benefit is real for some tasks, but it does not make immediate feedback right for all classroom work.",
                "Correct: Shute (2008) concluded that timing depends on the task and learner.",
                "Timing can matter; it just doesn't follow a single rule.",
                "Self-checking can be a reason to delay, but no fixed delay suits every task and learner.",
              ],
              explain: "The evidence does not support a universal timing rule. Reason from the task and the learner.",
            },
          ],
          takeaways: [
            "The best timing of feedback depends on the task and the learner; there is no single rule.",
            "Immediate feedback helps where errors would be practised or novices get stuck.",
            "Some delay can leave room for self-checking when learners can already manage the task, but feedback must arrive while it can still be used.",
          ],
        },
        {
          id: "written-spoken-and-automated",
          title: "Written, spoken and automated feedback",
          objectives: [
            "Compare the strengths and limits of written, spoken and automated feedback",
            "Choose a form of feedback that suits a task and setting",
            "Explain why matching feedback form to learning styles is unsupported",
          ],
          body: `Feedback reaches learners through different channels: written comments, a conversation, a recorded audio or video note, or an automated message from software. Each has strengths and weaknesses. Choosing well is less about which form is "best" and more about which form makes it most likely that the right information gets used.

## Written feedback

Written comments are permanent. The learner can reread them, return to them while revising, and check them against the work. They also let you be precise about location: "Line 12", "Paragraph 3".

Their weaknesses are familiar. They take time to write, they can be misread, and tone is easy to get wrong in a short comment. Learners may not understand the terms you use, and there is no chance to ask "What do you mean?" in the moment.

## Spoken feedback

Spoken feedback, in a conference, at a desk or in a quick exchange during practice, allows **dialogue**. The learner can ask questions, you can check what they understood, and you can adjust on the spot. Tone is easier to convey. Spoken feedback during practice can also be immediate.

Its weaknesses are the mirror image of writing. It is fleeting, so learners may forget it, and it is hard to give to many people at once. A simple fix is to ask the learner to write down the one action they will take before the conversation ends.

## Recorded audio and video

Recorded spoken feedback sits between the two. It keeps the warmth and detail of speech and can be replayed. It may be quicker for some teachers to record than to write. Whether it helps learning more than writing is not something you can assume. There is no settled answer, so treat confident claims either way with caution.

## Automated feedback

Software can give feedback instantly, consistently and at scale: quiz explanations, auto-graded code tests, spelling checks. It works best where correct answers and common errors can be defined in advance. The testing effect research is relevant here. Rowland (2014) found that the testing effect tends to be larger when tests are followed by feedback, which is something automated quizzes can provide reliably.

The limits are real. Automated systems are only as good as their rules. They can give confident but wrong messages when an answer falls outside the patterns they expect, and they struggle with open-ended work. Module 6 shows you how to write simple automated feedback rules.

## A myth to set aside

You may hear that some learners are "auditory" and should receive spoken feedback, while "visual" learners need written or diagram-based comments. Matching teaching to **learning styles** in this way is not supported by evidence. Pashler, McDaniel, Rohrer and Bjork (2008) reviewed the evidence and found no adequate support for the idea that matching instruction to a learner's preferred style improves learning; the few studies designed to test it contradicted it. Choose the form that suits the content and the situation, not a supposed style.

## Worked example

Imagine Kofi, who teaches an evening bookkeeping course for adults. He needs to give feedback on three kinds of work.

1. **Weekly practice exercises.** Each has right answers and a few common errors. Kofi uses an online quiz that marks instantly and explains each common error. This is automated feedback, chosen because errors are predictable and volume is high.
2. **A spreadsheet project.** Errors are spread across many cells and learners need to revisit them. Kofi writes comments attached to specific cells, so they are precise and permanent.
3. **A learner who is struggling and anxious.** Kofi books a ten-minute conversation, because dialogue lets him check understanding and adjust his tone. At the end, the learner writes down one next step.

The choice of form follows the task and the learner, not a fixed preference.

## Real-world applications

- **Schools:** Brief spoken feedback while circulating during practice, written comments on extended work.
- **Universities:** Online quizzes with explanations for weekly concepts, plus a short tutorial on each student's draft.
- **Workplaces:** A short debrief after a customer call, followed by a written summary of the agreed action.

## Common misconceptions

- **"Spoken feedback suits auditory learners."** Matching feedback to learning styles is unsupported. Choose by task and situation.
- **"Automated feedback is impersonal, so it doesn't help."** Automated explanations after quiz items are a reliable way to add feedback to retrieval practice.
- **"Written feedback is always more rigorous."** Writing is precise and permanent, but dialogue lets you check that the message was understood.

## How strong is the evidence?

- **Established**: The testing effect tends to be larger when tests are followed by feedback (Rowland, 2014), and automated quizzes can provide that feedback at scale.
- Choosing written, spoken, recorded or automated feedback by task and context is reasoned design advice. There is no settled answer about which form works best in general.
- **Unsupported**: Choosing feedback form to match a learner's supposed learning style. Pashler, McDaniel, Rohrer and Bjork (2008) found no adequate evidence that matching instruction to learning styles improves learning.`,
          keyTerms: [
            {
              term: "Dialogic feedback",
              definition: "Feedback given through two-way conversation, in which the learner can ask questions and the giver can check understanding.",
            },
            {
              term: "Automated feedback",
              definition: "Feedback generated by software according to rules or models, often instantly.",
            },
            {
              term: "Learning styles",
              definition: "The unsupported idea that people learn better when teaching matches a preferred sensory style.",
            },
          ],
          resources: [
            {
              title: "Pashler, McDaniel, Rohrer & Bjork (2008), Learning styles: concepts and evidence",
              url: "https://doi.org/10.1111/j.1539-6053.2009.01038.x",
              note: "The review that found no adequate evidence for matching instruction to learning styles",
            },
            {
              title: "APA, Learning styles",
              url: "https://www.apa.org/ed/governance/bea/learning-styles",
              note: "An accessible summary of why the matching idea is unsupported",
            },
          ],
          exercise: {
            type: "match",
            title: "Choose a form",
            prompt: "Match each situation to the form of feedback that suits it best.",
            pairs: [
              [
                "Two hundred learners answering short factual quiz items with a few predictable errors",
                "Automated feedback with an explanation for each common error",
              ],
              [
                "A long report with issues in specific places that the learner will revisit while revising",
                "Written comments attached to specific locations",
              ],
              [
                "A learner who is confused and upset about a low mark",
                "A short spoken conversation, ending with a written action step",
              ],
              [
                "A trainee practising a physical skill in a workshop",
                "Brief spoken feedback during the practice",
              ],
            ],
            explain: "Automated feedback suits high volume and predictable errors. Written comments suit precise, revisitable issues. Conversation suits confusion and emotion, especially with a written action at the end. Spoken feedback during practice gives immediate correction.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A teacher reads that some pupils are \"auditory learners\" and decides to give those pupils only recorded audio feedback, and the rest only written feedback.",
              prompt: "What is the main problem with this plan?",
              options: [
                "Learning styles matching is unsupported; the form should suit the task and situation",
                "The teacher is guessing each pupil's style and should first test it with a short questionnaire",
                "Recorded audio takes longer to make than writing, so the plan costs more time than it saves",
                "The split should be by attainment instead, with audio for weaker pupils and writing for stronger",
              ],
              answer: 0,
              feedback: [
                "Correct: learning styles matching is unsupported, so the plan rests on a myth.",
                "A better measure of style does not help, because matching feedback to style is the unsupported step.",
                "Audio is not necessarily slower, and time is not the main fault in this plan.",
                "Attainment alone does not decide the form. The task and what the learner needs to do with the feedback matter.",
              ],
              explain: "Choose feedback form by the task and situation. Learning styles matching is unsupported.",
            },
            {
              type: "single",
              prompt: "What is the main risk of an automated feedback system that only recognises a few expected answers?",
              options: [
                "It will be too slow to respond, so learners get their feedback after they have moved on",
                "It cannot be used for retrieval practice, because the questions must allow open answers",
                "It will always be less accurate than a human marker, even on the most common errors",
                "It may give confident but wrong messages to answers that fall outside its rules",
              ],
              answer: 3,
              feedback: [
                "Automated feedback is usually fast.",
                "Automated quizzes with feedback are a common way to support retrieval practice.",
                "For predictable errors it can be very accurate and consistent.",
                "Correct: automated feedback is only as good as its rules, so unexpected answers need a safe fallback.",
              ],
              explain: "Rule-based systems handle known patterns well but can mislead on unexpected answers. A safe generic message and human review help.",
            },
          ],
          takeaways: [
            "Written feedback is precise and permanent; spoken feedback allows dialogue; automated feedback is fast and consistent.",
            "Choose the form by the task, the volume and the learner's situation.",
            "Matching feedback form to learning styles is unsupported.",
          ],
        },
        {
          id: "novices-and-experts",
          title: "Feedback for novices and experts",
          objectives: [
            "Explain the expertise reversal effect and what it implies for feedback",
            "Describe how feedback should change as a learner gains competence",
            "Plan a sequence that fades feedback from task level towards self-regulation",
          ],
          body: `A detailed explanation that rescues a beginner can irritate an experienced learner, who already knows most of it. A brief prompt that helps an expert refine their work can leave a beginner lost. Feedback that is right for one learner may be wrong for another doing the same task.

## The expertise reversal effect

Kalyuga, Ayres, Chandler and Sweller (2003) described the **expertise reversal effect**: guidance that helps novices can become redundant, or even harmful, for more knowledgeable learners. Kalyuga and colleagues described the effect for instructional guidance; applying it to feedback is an extension of the idea. Feedback is a form of guidance, so the same message may help or hinder depending on what the learner already knows.

Why would extra information hurt? A novice has little relevant knowledge, so a detailed explanation fills a gap. An expert already has that knowledge, so processing the same explanation adds work without adding understanding, and may distract from the subtler point they need.

## Feedback for novices

Novices tend to benefit from:

- **Clear task-level feedback.** What is right, what is wrong, and the correct version.
- **Elaborated explanations.** Why an answer is wrong, especially if a misconception is involved.
- **Early or immediate feedback.** So that errors are not practised many times.
- **A high success rate.** Rosenshine (2012) suggests an optimal success rate of about 80% during practice. If learners are getting most items wrong, the task is probably too hard and feedback alone won't rescue it.

## Feedback for more expert learners

As competence grows, feedback can shift:

- **Towards process and self-regulation.** "What strategy did you use? Is there a quicker one?" "How would you check this?"
- **Towards prompts rather than answers.** Pointing to a section to look at again rather than correcting it outright.
- **Towards later timing.** Letting the learner complete and check their own work before commenting.

This connects to Hattie and Timperley's (2007) levels: the balance moves from task towards process and self-regulation as the learner becomes able to use those kinds of feedback.

## Fading

**Fading** means gradually reducing support as the learner becomes more capable. In worked-example research, Renkl and Atkinson (2003) described backward fading, in which steps of a worked example are removed one at a time, so learners complete more of the solution themselves. A similar idea can guide feedback: start with full correction and explanation, then move to hints, then to prompts, then to self-checking against criteria.

## Worked example

Imagine Grace, a driving instructor, teaching Jo to reverse park over eight lessons.

1. **Lesson 1.** Jo is a complete novice. Grace gives step-by-step spoken guidance during the manoeuvre and corrects each error straight away: "Stop. You turned too early. Wait until the rear wheel lines up with the kerb."
2. **Lesson 3.** Jo knows the steps. Grace lets her complete the manoeuvre, then gives task-level feedback on the one main error.
3. **Lesson 5.** Grace switches to process prompts: "What reference point did you use to start turning? Was it reliable?"
4. **Lesson 8.** Jo is close to test standard. Grace asks Jo to judge her own attempt first: "Rate that park and tell me what you'd change." Grace only adds feedback if Jo misses something.

The same task, the same instructor, but the feedback changes as Jo's knowledge grows.

## Real-world applications

- **Classroom:** A maths teacher gives full worked corrections in the first week of a new topic and hint cards later.
- **Software teams:** A senior developer explains fixes in detail for a new graduate, but asks an experienced colleague "What do you think the risk is here?"
- **Online courses:** Adaptive quizzes give long explanations after early errors and shorter hints once a learner has answered several items correctly.

## Common misconceptions

- **"More detailed feedback is always better."** For more expert learners, detailed explanations of what they already know may add little, and the expertise reversal effect (Kalyuga et al., 2003) suggests they could even get in the way.
- **"Experts don't need feedback."** They do, but it should target subtler issues and strategies.
- **"Self-regulation prompts suit everyone."** Without enough knowledge, a novice may not be able to act on "How could you check this?"

## How strong is the evidence?

- **Established**: Guidance that helps novices can become redundant or harmful for more knowledgeable learners (Kalyuga et al., 2003).
- Applying the expertise reversal effect to feedback messages is a reasoned extension of the original idea, not a tested finding.
- Backward fading (Renkl & Atkinson, 2003) is a described design approach; fading feedback in the same way is reasoned advice.`,
          keyTerms: [
            {
              term: "Expertise reversal effect",
              definition: "Guidance that helps novices can become redundant or harmful for more knowledgeable learners.",
            },
            {
              term: "Fading",
              definition: "Gradually reducing support as the learner becomes more capable.",
            },
            {
              term: "Novice",
              definition: "A learner with little relevant prior knowledge in the domain being learned.",
            },
          ],
          resources: [
            {
              title: "Expertise reversal effect (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Expertise_reversal_effect",
              note: "General orientation on the effect and its links to cognitive load theory",
            },
          ],
          exercise: {
            type: "order",
            title: "Fade the feedback",
            prompt: "Put these feedback moves in the order you would use them as a learner moves from novice to more expert.",
            items: [
              "Correct each error immediately and explain the right method",
              "Let the learner finish, then point out the main error and the fix",
              "Give a hint that points to where the problem is, without the fix",
              "Ask the learner which strategy they used and whether a better one exists",
              "Ask the learner to assess their own work against the criteria first",
            ],
            explain: "The sequence moves from full task-level correction, through hints and process prompts, to self-assessment. Support fades as the learner becomes able to find and fix problems themselves.",
          },
          check: [
            {
              type: "scenario",
              scenario: "An e-learning module for experienced accountants shows a long, step-by-step explanation of basic double-entry bookkeeping after every question, including questions they answer correctly.",
              prompt: "What does the expertise reversal effect suggest?",
              options: [
                "The module should remove all feedback, because experienced accountants no longer need any",
                "Experienced learners need longer explanations than novices, because their work is more complex and varied",
                "The explanations may be redundant or even unhelpful here, since these learners already know the basics",
                "The explanations will help everyone equally, since repetition strengthens even familiar knowledge",
              ],
              answer: 2,
              feedback: [
                "Experts still benefit from feedback, just targeted differently.",
                "The effect suggests the opposite: more knowledgeable learners often need less guidance.",
                "Correct: guidance that helps novices can become redundant for knowledgeable learners.",
                "The expertise reversal effect is exactly the finding that guidance does not help everyone equally.",
              ],
              explain: "Kalyuga et al. (2003) found that guidance helpful to novices can become redundant or harmful for more knowledgeable learners.",
            },
            {
              type: "single",
              prompt: "A tutor notices that a group of beginners is getting most practice items wrong, even with detailed feedback. Based on Rosenshine (2012), what should the tutor consider first?",
              options: [
                "The practice may be too hard; aim for about 80% success, with more guided practice",
                "Feedback may be arriving too soon; delay it so the learners have to work out their errors first",
                "Task comments may be too narrow; add self-regulation prompts so learners diagnose their errors",
                "The group may need more repetition; set a longer set of the same items with the same feedback",
              ],
              answer: 0,
              feedback: [
                "Correct: Rosenshine suggests a high success rate during practice; feedback cannot fully compensate for tasks that are far too hard.",
                "When a task is difficult for the learner, earlier help is usually the safer choice.",
                "Beginners usually need task-level guidance before self-regulation prompts.",
                "Repeating items that are far too hard mostly gives more practice of the errors.",
              ],
              explain: "Rosenshine recommends an optimal success rate of about 80% during practice. When most answers are wrong, adjust the task and the guidance, not just the feedback.",
            },
          ],
          takeaways: [
            "Guidance that helps novices can become redundant or harmful for more expert learners.",
            "Novices often need clear, early, task-level feedback; experts benefit more from prompts about process and self-checking.",
            "Fade feedback gradually as competence grows.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A coach is teaching complete beginners a new swimming stroke. Several are repeating the same faulty arm movement on every length.",
            prompt: "Which timing of feedback is most appropriate here?",
            options: [
              "Delayed feedback at the end of the term, to encourage self-reflection on technique",
              "Immediate feedback, so the faulty movement is not practised over and over",
              "Feedback at the end of the session, so that each swimmer can judge the stroke as a whole",
              "Feedback after several lessons, so that swimmers have a chance to correct themselves first",
            ],
            answer: 1,
            feedback: [
              "This is far too late to stop the error becoming a habit.",
              "Correct: immediate feedback helps stop novices practising an error repeatedly.",
              "A new stroke is difficult for beginners, and a session of faulty lengths rehearses the error.",
              "Self-correction needs a picture of the right movement, which beginners may not have yet.",
            ],
            explain: "When novices are repeating an error, early correction prevents it from being practised many times.",
          },
          {
            type: "single",
            prompt: "What did Shute (2008) conclude about the timing of feedback?",
            options: [
              "The best timing depends on the task and the learner",
              "Timing matters much less than detail, so choose whichever is easier",
              "Immediate feedback is better, and delay is a compromise on time",
              "Delayed feedback is better, because it gives stronger retention",
            ],
            answer: 0,
            feedback: [
              "Correct: there is no single rule.",
              "Timing can matter; it just depends on context.",
              "Delay can be the better choice, for example for relatively simple tasks or to aid transfer.",
              "Her guidelines also favour immediate feedback for difficult tasks and for retaining procedures and concepts.",
            ],
            explain: "Shute's review concluded that the best timing depends on the task and the learner.",
          },
          {
            type: "fill",
            prompt: "Errors made with high confidence that are then corrected tend to be remembered especially well. This is called the ____ effect.",
            accept: ["hypercorrection"],
            explain: "Metcalfe (2017) describes the hypercorrection effect: corrected high-confidence errors tend to be well remembered.",
          },
          {
            type: "multi",
            prompt: "Which of these are good reasons to choose written comments over a quick spoken remark? Select all that apply.",
            options: [
              "You need a permanent record of the agreed next step",
              "The learner is a visual learner who takes in written words more easily",
              "The issues are in specific places that need precise references",
              "The learner will need to return to the comments while revising",
              "You need a back-and-forth to check what the learner understood",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: written feedback is permanent.",
              "Matching feedback to learning styles is unsupported.",
              "Correct: writing lets you point precisely to locations.",
              "Correct: written comments can be reread during revision.",
              "Dialogue is a strength of spoken feedback: the learner can ask questions and you can check understanding on the spot.",
            ],
            explain: "Written feedback is permanent, precise and revisitable. Learning styles is not a valid reason, and a need for dialogue points to a conversation instead.",
          },
          {
            type: "scenario",
            scenario: "A software company's onboarding course gives every developer, from interns to senior engineers, the same detailed step-by-step feedback on code exercises.",
            prompt: "Which change best reflects the expertise reversal effect?",
            options: [
              "Give both groups brief prompts, so that interns learn early to work out problems for themselves",
              "Give interns detailed explanations and seniors brief prompts, since guidance should match expertise",
              "Keep the detailed steps for both groups, since seniors can skip the parts they already know",
              "Give seniors more detail than interns, since their tasks are complex and need fuller guidance",
            ],
            answer: 1,
            feedback: [
              "Brief prompts assume knowledge that interns may not have yet.",
              "Correct: guidance should match prior knowledge, with fading for more expert learners.",
              "Redundant guidance still costs attention and can get in the way for knowledgeable learners.",
              "More detail on what experts already know can be redundant or harmful.",
            ],
            explain: "Kalyuga et al. (2003) found that guidance helping novices can be redundant or harmful for more knowledgeable learners.",
          },
          {
            type: "order",
            prompt: "Put these steps in the order of a backward-fading approach for a new type of problem.",
            items: [
              "Study a fully worked example",
              "Complete the last step of a partly worked example",
              "Complete the last two steps of a partly worked example",
              "Solve a problem independently, then check it against criteria",
            ],
            explain: "Backward fading removes steps from the end of worked examples one at a time until the learner solves problems independently (Renkl & Atkinson, 2003).",
          },
        ],
      },
    },
    {
      id: "feedback-learners-use",
      title: "Feedback learners use",
      summary: "Build learners' feedback literacy, design activities that make them act on feedback, and handle emotion, trust and praise well.",
      lessons: [
        {
          id: "feedback-literacy",
          title: "Feedback literacy",
          objectives: [
            "Describe the four features of student feedback literacy in Carless and Boud (2018)",
            "Explain why feedback literacy shifts responsibility towards the learner",
            "Plan activities that develop each feature",
          ],
          body: `Most advice about feedback is aimed at the person giving it. But feedback only works when someone uses it, so the learner's side matters just as much. Some learners know what to do with a comment. Others read it, feel something, and carry on as before. That difference can be taught.

## What feedback literacy means

Carless and Boud (2018) described **student feedback literacy** as the understandings, capacities and dispositions needed to make sense of feedback and use it to improve. They highlighted four features:

1. **Appreciating feedback.** Understanding that feedback is a process the learner takes part in, not just comments they receive, and recognising that it can come from many sources: teachers, peers, self-checks, the results of a test.
2. **Making judgements.** Developing the ability to judge the quality of work, their own and others', against a standard.
3. **Managing affect.** Handling the emotions that feedback can trigger, such as disappointment or defensiveness, so that they don't block action.
4. **Taking action.** Using the information to change the work or the way they work.

The first three support the fourth. Learners who don't see feedback as useful, can't judge quality, or are swamped by feelings are unlikely to act.

## Why it matters

This idea moves some responsibility from the giver to the receiver, without blaming the receiver. The teacher's job includes building learners' capacity to use feedback, not only writing better comments. It also links to Sadler's (1989) conditions: a learner who can judge quality can compare their own work with the standard. This matters because learners' intuitions about their own learning are often wrong (Bjork, Dunlosky & Kornell, 2013).

## Building each feature

You can build feedback literacy deliberately:

- **Appreciating feedback:** Talk openly about what feedback is for. Show a before-and-after example where a learner used a comment to improve a piece of work. Point out feedback from sources learners overlook, such as a failed test case or a peer's question.
- **Making judgements:** Use exemplars and ask learners to rank or compare them. Ask learners to assess their own work before they receive feedback, then compare their judgement with yours.
- **Managing affect:** Normalise the feeling. Say that disappointment is common and passes. Build a pause into the routine: read, wait, then plan.
- **Taking action:** Always pair feedback with time and a task to use it, such as a revision, a rewrite, or a written action plan.

## Worked example

Imagine Dr Harris, who teaches a second-year nursing module. Students have told her that written feedback on their care plans is "not useful". Looking closer, she finds that many students read only the mark, some feel criticised and avoid reading further, and few revisit the comments before the next assignment.

She builds a short feedback literacy session into week 2:

1. **Appreciating:** She shows an anonymised care plan, the feedback it received, and the improved version a student wrote afterwards.
2. **Making judgements:** Students rate three short exemplar care plans against the criteria in pairs, then compare their ratings with hers.
3. **Managing affect:** She describes the common first reaction to critical comments and suggests a simple routine: read once, close it, come back the next day.
4. **Taking action:** With each assignment returned, students must write two actions for the next care plan and submit them with it.

At the next assignment, she checks how many students' care plans show evidence of their planned actions.

## Real-world applications

- **Schools:** A teacher has pupils highlight the comment they found most useful and explain why, before revising.
- **Workplaces:** New staff are told during induction that feedback is routine and expected, and are shown how to ask for specific feedback.
- **Self-study:** A learner keeps a log of feedback received across courses and notes recurring themes.

## Common misconceptions

- **"Feedback literacy means learners should simply try harder to read comments."** It is a set of capacities that teachers can help build, not just effort.
- **"Only teachers give feedback."** Feedback can come from peers, self-assessment, tests and the work itself.
- **"Strong emotions mean the feedback was badly written."** Emotional reactions are common even to well-written feedback. Managing them is part of using feedback.

## How strong is the evidence?

- Carless and Boud's (2018) four features are a widely used framework (not an empirical finding) for the learner's side of feedback.
- **Established**: Learners' intuitions about their own learning are often wrong (Bjork, Dunlosky & Kornell, 2013), which is one reason why making judgements needs deliberate practice.
- The activities suggested for building each feature are reasoned design advice, not tested findings.`,
          keyTerms: [
            {
              term: "Feedback literacy",
              definition: "The understandings, capacities and dispositions needed to make sense of feedback and use it to improve.",
            },
            {
              term: "Evaluative judgement",
              definition: "The ability to judge the quality of work, one's own and others', against a standard.",
            },
            {
              term: "Managing affect",
              definition: "Handling emotional reactions to feedback so they do not block action.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the activity to the feature",
            prompt: "Match each activity to the feature of feedback literacy (Carless & Boud, 2018) it mainly develops.",
            pairs: [
              [
                "Showing an example where a learner used a comment to improve their work",
                "Appreciating feedback",
              ],
              ["Asking learners to rank three exemplars against the criteria", "Making judgements"],
              [
                "Suggesting a routine of reading feedback, pausing, then planning",
                "Managing affect",
              ],
              [
                "Requiring a written two-step action plan with the next assignment",
                "Taking action",
              ],
            ],
            explain: "Each activity targets one feature: seeing the value of feedback, judging quality, handling emotional reactions and acting on information.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A lecturer notices that students who receive critical comments often send defensive emails within an hour, and rarely change their next assignment.",
              prompt: "Which feature of feedback literacy should the lecturer focus on first?",
              options: [
                "Making judgements: give students more exemplars so they can see what good work looks like",
                "None: the comments must be too harsh, so the lecturer should soften the wording",
                "Appreciating feedback: tell students how important feedback is for their progress",
                "Managing affect: help students handle their initial reactions so they can move to action",
              ],
              answer: 3,
              feedback: [
                "Exemplars help, but the immediate barrier here is emotional.",
                "The comments may be fine; emotional reactions are common even to well-written feedback.",
                "Telling students feedback matters is unlikely to change an emotional reaction.",
                "Correct: emotional reactions are blocking action, so managing affect is the priority.",
              ],
              explain: "The pattern of defensive emails suggests feelings are blocking use. Building routines for managing affect helps learners get to the action stage.",
            },
            {
              type: "single",
              prompt: "Why does Sadler's (1989) work support teaching feedback literacy?",
              options: [
                "Sadler argued that judging the quality of a piece of work is a job for the teacher, not the learner",
                "Sadler showed that grades are the most useful feedback a learner can be taught to interpret",
                "Learners need a concept of the standard and a way to compare their work with it, which making judgements develops",
                "Sadler argued that feedback works best when learners receive it immediately after the task",
              ],
              answer: 2,
              feedback: [
                "Sadler argued the reverse: learners need their own concept of the standard and a way to compare their work with it.",
                "Sadler focused on the standard, comparing work with it and acting to close the gap, not on grades.",
                "Correct: making judgements is one of the features of feedback literacy.",
                "Sadler's conditions are about what the learner needs (a concept of the standard, a way to compare and a way to act), not about timing.",
              ],
              explain: "Sadler argued that learners need a concept of the standard and a way to compare their work with it. Feedback literacy builds this.",
            },
          ],
          takeaways: [
            "Feedback literacy has four features: appreciating feedback, making judgements, managing affect and taking action.",
            "Teachers can build these capacities deliberately; they are not just a matter of effort.",
            "Pair feedback with time and a task so that learners take action.",
          ],
        },
        {
          id: "designing-for-uptake",
          title: "Designing for uptake",
          objectives: [
            "Explain why uptake must be designed into the learning sequence",
            "Design a revision cycle with a learner action step",
            "Use dialogic feedback to check that a message has been understood",
          ],
          body: `**Uptake** is evidence that a learner has acted on feedback: they revised the work, changed a strategy or avoided the same error next time. You can write excellent comments and still see no uptake, because the structure of the course gives learners no reason or time to use them. Uptake is a design problem.

## Why uptake does not happen by itself

Common barriers include:

- **No next opportunity.** The feedback arrives after the task is over, and the next task looks different.
- **No time.** Learners are expected to act on feedback in their own time, alongside new work.
- **No clear action.** The comment says what is wrong but not what to do.
- **No accountability.** Nobody checks whether the feedback was used.

Each barrier suggests a design response.

## Revision cycles

A **revision cycle** builds a second attempt into the sequence: draft, feedback, revision, then final submission or a new attempt. The second attempt is what turns information into feedback in Ramaprasad's (1983) sense.

Revision cycles don't have to be long. A ten-minute rewrite of one paragraph in the next lesson is a revision cycle. So is redoing three quiz items a week later.

## Action plans

An **action plan** asks the learner to translate feedback into one to three specific actions, in their own words. For example: "In my next essay I will start each paragraph with a claim, and support each claim with a quotation."

Writing the action has two benefits. It shows whether the learner understood the feedback, and it creates a commitment that can be checked later. Zimmerman (2002) described self-regulated learning as a cycle of forethought, performance and self-reflection. An action plan connects the reflection on one task to the forethought for the next.

## Dialogic feedback

Feedback is often treated as a one-way message. **Dialogic feedback** treats it as a conversation: the learner can ask questions, explain their thinking, and agree on next steps. Even a short exchange helps you check that the learner has understood. You might ask, "What do you think the main change should be?" before giving your view, or "Tell me in your own words what you'll do next."

## Evidence from school practice

Wiliam, Lee, Harrison and Black (2004) reported a school-based project in which teachers developed formative assessment practices, including changes to feedback, and saw improved student achievement. It is one project, so treat it as encouraging rather than conclusive. Like the practices in that project, building uptake into a course means changing the structure of lessons, not just the wording of comments.

## Worked example

Imagine Ravi, a secondary computing teacher. His Year 11 pupils submit programming projects, receive written comments, and move on. Few comments are used.

He redesigns one unit:

1. **Draft checkpoint.** Pupils submit a working draft halfway through.
2. **Focused feedback.** Ravi writes two comments per pupil: one strength and one next step, such as "Your loop repeats the same five lines three times. Move them into a function and call it."
3. **Action plan.** At the start of the next lesson, each pupil writes their next step in their own words in a shared document.
4. **Revision time.** Twenty minutes of the lesson are set aside for that change.
5. **Check.** Ravi looks at the final submissions and ticks whether the planned change is visible.

At the end of the unit, he counts how many pupils made the change. That count is his evidence of uptake.

## Real-world applications

- **Higher education:** Students submit a cover note with each assignment saying how they used feedback from the previous one.
- **Workplace:** After a performance review, employee and manager agree two actions and revisit them at the next one-to-one.
- **Online learning:** A course unlocks the next module only after learners redo the items they got wrong.

## Common misconceptions

- **"If the comments are good, learners will use them."** Uptake depends on structure: time, opportunity and accountability.
- **"Revision cycles take too long."** A focused rewrite of one section can take ten minutes.
- **"Dialogue means long conversations with every learner."** A single question, such as "What will you change first?", can make feedback dialogic.

## How strong is the evidence?

- **Contested**: One school-based project found that when teachers developed formative assessment practices, including feedback, student achievement improved (Wiliam et al., 2004). It is one project, so generalise with care.
- Zimmerman's (2002) cycle of forethought, performance and self-reflection is a widely used framework (not an empirical finding); action plans are designed to connect its phases.
- Revision cycles, action plans and cover notes are reasoned design advice; their effects on their own have not been established.`,
          keyTerms: [
            {
              term: "Uptake",
              definition: "Evidence that a learner has acted on feedback.",
            },
            {
              term: "Revision cycle",
              definition: "A planned second attempt at work after feedback.",
            },
            {
              term: "Action plan",
              definition: "A short list of specific actions a learner writes in response to feedback.",
            },
          ],
          exercise: {
            type: "order",
            title: "Build a revision cycle",
            prompt: "Put the steps of a revision cycle with an action step in a sensible order.",
            items: [
              "Share the success criteria and an example before the task",
              "Learner submits a draft",
              "Teacher gives two or three focused, actionable comments",
              "Learner writes their next steps in their own words",
              "Learner revises the work in class time",
              "Teacher checks whether the planned changes appear in the final version",
            ],
            explain: "The cycle starts with a clear goal, collects a draft, gives focused feedback, asks the learner to translate it into actions, provides time to act, and checks for uptake.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A college department wants students to use feedback more. It decides to make the written comments longer and more detailed but changes nothing else about the course.",
              prompt: "What is the most likely limitation of this plan?",
              options: [
                "Written comments are weaker than spoken ones, so the extra detail is going into the weaker form",
                "It does not create time, opportunity or accountability for students to act on the feedback",
                "Markers will return work later, so the comments will arrive too long after the task to matter",
                "Students will depend on the detail and stop judging the quality of their work for themselves",
              ],
              answer: 1,
              feedback: [
                "Nothing in this module suggests uptake depends on spoken form.",
                "Correct: uptake depends on structure, not just the comments themselves.",
                "Delay is possible, but even prompt comments go unused without an occasion to act on them.",
                "This could happen, but the more immediate problem is that nothing asks students to use the comments.",
              ],
              explain: "Uptake needs a next opportunity, time, a clear action and some accountability. Changing only the comments leaves those barriers in place.",
            },
            {
              type: "single",
              prompt: "What is the main purpose of asking learners to write their next steps in their own words?",
              options: [
                "It replaces the need for a revision opportunity, since writing down the step counts as acting on it",
                "It shows whether they understood the feedback and creates a commitment that can be checked",
                "It saves the teacher from writing comments, since learners produce their own feedback",
                "It lets learners argue with the feedback and record where they disagree with the teacher",
              ],
              answer: 1,
              feedback: [
                "An action plan works best when paired with a chance to act.",
                "Correct: translating feedback into actions checks understanding and supports follow-through.",
                "The teacher still gives feedback; the learner translates it.",
                "Dialogue is welcome, but the main purpose is understanding and commitment.",
              ],
              explain: "Learner-written actions reveal misunderstandings and create a plan that links reflection on one task to the next.",
            },
          ],
          takeaways: [
            "Uptake is a design problem: learners need opportunity, time, a clear action and accountability.",
            "Revision cycles and learner-written action plans make use of feedback part of the course.",
            "A short dialogue, such as asking what the learner will change first, checks understanding.",
          ],
        },
        {
          id: "emotion-trust-and-the-self",
          title: "Emotion, trust and the self",
          objectives: [
            "Explain why feedback that targets the self tends to be less effective",
            "Distinguish informational, task-linked praise from self-level praise",
            "Evaluate common advice such as the feedback sandwich and mindset praise",
          ],
          body: `Feedback is never just information. It arrives from a particular person, about work the learner cares about, at a particular moment. How the learner feels about it, and whether they trust the person giving it, shapes whether they use it.

## Why the self level is risky

Kluger and DeNisi (1996) found that feedback which directs attention to the self, rather than the task, tends to be less effective. Hattie and Timperley (2007) argued that self-level praise, such as "You're so smart", is the least effective level of feedback.

One way to think about this is that self-focused feedback changes the question the learner is answering. Instead of "How can I improve this work?", it becomes "What does this say about me?" Negative self-focused feedback can feel threatening, so learners protect their self-image by dismissing the comment, blaming the task or giving up. Positive self-focused praise feels good but carries no information about what to do next.

## Praise is not the problem; empty praise is

This does not mean you should never be positive. Deci, Koestner and Ryan (1999) found that positive verbal feedback tended to enhance intrinsic motivation. How does that fit with the warnings about praise?

The answer is the difference between **informational praise** and **self-level praise**:

- "Your second paragraph uses two sources to support one claim, which makes it convincing." This is positive, specific and about the work. It tells the learner what to keep doing.
- "You're a brilliant writer." This is positive but about the person. It tells the learner nothing about the work.

Aim for positive feedback that is informational and tied to the task.

## Trust

Learners are more likely to act on feedback from someone they believe understands the work and wants them to succeed. Trust is built over time, by being accurate, consistent and fair, and by following up. One simple practice is to state the reason for feedback: "I'm giving you these comments because I think you can reach the top band, and here's how." This links high standards with belief in the learner's ability to meet them. This is reasoned practical advice, not a tested finding.

## The feedback sandwich

A popular technique is the **feedback sandwich**: praise, then criticism, then praise. The claim that it reliably improves learning is unsupported. It can also backfire: learners may learn to ignore the praise as a wrapper, or miss the critical point in the middle. It is better to be clear about the main next step and to make any praise specific and genuine.

## Mindset praise

You may hear that praising effort rather than ability will build a "growth mindset" and raise achievement. The mindset research is mixed. Sisk and colleagues (2018) found a weak overall relationship between mindset and achievement and small average effects of mindset interventions, possibly larger for some groups. Yeager and colleagues (2019) found a small average improvement in grades among lower-achieving students in a national US experiment, with effects depending on school context. These studies tested mindset measures and mindset programmes, not effort praise on its own, so applying them to praise is an inference. Praising effort can still be useful when it is specific and linked to strategy, but it is not a reliable route to large gains.

## Worked example

Imagine Luis, a secondary art teacher, reviewing comments he wrote on sketchbooks.

1. "Amazing, you're so talented!" **Self-level.** Rewrite: "Your cross-hatching in the shadow of the jug makes the form look round. Use the same technique on the apple."
2. "Nice work, but your proportions are off, but overall great effort!" **Sandwich.** Rewrite: "The main change: the head is too large for the body. Measure using your pencil at arm's length and redraw the figure."
3. "You tried really hard." **Vague effort praise.** Rewrite: "You did three versions of the composition before choosing one. That's exactly the kind of planning that improves the final piece."

Each rewrite stays warm but points at the work.

## Real-world applications

- **Schools:** A department agrees to replace "Well done, you're a star" stamps with a sentence naming one specific strength.
- **Workplaces:** A manager explains why a high standard matters and says they believe the employee can meet it.
- **Coaching:** A coach praises a specific decision on the pitch rather than the player's talent.

## Common misconceptions

- **"Avoid all praise."** Positive, informational feedback tends to support motivation (Deci et al., 1999).
- **"The feedback sandwich softens criticism and improves learning."** This claim is unsupported, and the main message can get lost.
- **"Praising effort will produce large gains in achievement."** Mindset intervention effects are small on average and depend on context (Sisk et al., 2018; Yeager et al., 2019).

## How strong is the evidence?

- **Established**: Feedback directing attention to the self tends to be less effective than task-focused feedback (Kluger & DeNisi, 1996), and self-level praise is the least effective level (Hattie & Timperley, 2007).
- **Contested**: The size and importance of mindset intervention effects. Average effects are small and depend on the group and school context.
- **Unsupported**: The claim that the feedback sandwich reliably improves learning.`,
          keyTerms: [
            {
              term: "Self-level praise",
              definition: "Praise about the person, such as their talent or intelligence, rather than their work.",
            },
            {
              term: "Informational praise",
              definition: "Positive feedback that names what was done well in the work, so the learner knows what to repeat.",
            },
            {
              term: "Feedback sandwich",
              definition: "The practice of placing criticism between two pieces of praise; its benefits are unsupported.",
            },
          ],
          resources: [
            {
              title: "Mindset (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Mindset",
              note: "Orientation on mindset research and the debates around it",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Rewrite three comments",
            prompt: "Collect three short positive or mixed comments you have given or received recently. For each, label it as self-level, sandwich, vague effort praise or informational. Then rewrite any that are not informational so that they stay warm but point at the work.",
            guidance: `A strong answer:

- Quotes or paraphrases three real comments.
- Labels each accurately and explains the label in one sentence.
- Rewrites each non-informational comment so that it names a specific feature of the work and, where relevant, a next step.
- Keeps the tone warm and genuine, showing that being specific does not mean being cold.
- Notes that positive informational feedback tends to support motivation (Deci et al., 1999), while self-level praise carries no task information.`,
          },
          check: [
            {
              type: "single",
              prompt: "Which comment is the best example of informational praise?",
              options: [
                "\"Your conclusion links back to your hypothesis using two readings from your table, which makes it convincing.\"",
                "\"You're a natural scientist, and this is exactly the kind of work I expect from someone like you!\"",
                "\"Good, but your method is unclear, but well done overall and keep up the effort in the next one.\"",
                "\"Great effort on this whole write-up, you clearly put a lot of time into it, so keep it up!\"",
              ],
              answer: 0,
              feedback: [
                "Correct: it is positive, specific and about the work.",
                "This is self-level praise with no task information.",
                "This is a sandwich that hides the main point between general praise.",
                "This is vague and does not say what was good.",
              ],
              explain: "Informational praise names what was done well in the work, so the learner knows what to repeat.",
            },
            {
              type: "scenario",
              scenario: "A school plans to raise achievement by training all staff to say \"You worked so hard!\" instead of \"You're so clever!\", expecting large gains in exam results.",
              prompt: "Which response best reflects the evidence in this lesson?",
              options: [
                "The plan is risky, because spoken praise tends to lower motivation, so staff should praise less often",
                "The plan should produce large gains, because pupils who hear that effort counts will work much harder",
                "The plan is sound for lower-achieving pupils, so staff should use the phrase with them and not others",
                "\"You worked so hard!\" still says nothing about the work, and average mindset effects are small and context-dependent",
              ],
              answer: 3,
              feedback: [
                "Positive verbal feedback tended to enhance intrinsic motivation (Deci et al., 1999).",
                "Sisk et al. (2018) and Yeager et al. (2019) found small average effects.",
                "The gains Yeager et al. (2019) found came from a short mindset programme, not from using a praise phrase.",
                "Correct: the new phrase is still uninformative, and the expected size of the gain is not supported.",
              ],
              explain: "Swapping one generic phrase for another still gives praise with no information about the work, which is what made the original weak. Expectations of large achievement gains also go beyond the mindset evidence. Specific, task-linked comments would be a better change.",
            },
          ],
          takeaways: [
            "Feedback aimed at the self tends to be less effective; self-level praise carries no task information.",
            "Positive feedback helps when it is informational and tied to the work.",
            "The feedback sandwich is unsupported, and mindset praise effects are small and context-dependent.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "multi",
            prompt: "Which are features of student feedback literacy according to Carless and Boud (2018)? Select all that apply.",
            options: [
              "Taking action",
              "Making judgements",
              "Waiting for the teacher to correct every error",
              "Managing affect",
              "Appreciating feedback",
            ],
            answers: [0, 1, 3, 4],
            feedback: [
              "Correct: using feedback to change work or approach.",
              "Correct: judging the quality of work.",
              "This is the passive stance that feedback literacy aims to move beyond.",
              "Correct: handling emotional responses.",
              "Correct: understanding the value and sources of feedback.",
            ],
            explain: "Carless and Boud describe four features: appreciating feedback, making judgements, managing affect and taking action.",
          },
          {
            type: "scenario",
            scenario: "A trainer gives each apprentice written feedback after every practical task. Months later, apprentices repeat many of the same mistakes.",
            prompt: "Which redesign is most likely to increase uptake?",
            options: [
              "Give the written feedback sooner, while the apprentices still remember the task well",
              "Write longer comments after each task so that each mistake is explained in more detail",
              "Have apprentices write one action from the feedback and check it during the next task",
              "Add a score beside each comment, so apprentices can see whether they are improving",
            ],
            answer: 2,
            feedback: [
              "Speed may help, but without an action and a later check the comments can still go unused.",
              "Longer comments do not solve the lack of opportunity and accountability.",
              "Correct: an action step plus a check during the next task builds use into the sequence.",
              "A score can draw attention away from the comments and adds nothing about what to change.",
            ],
            explain: "Uptake improves when learners translate feedback into an action and have a checked opportunity to use it.",
          },
          {
            type: "single",
            prompt: "Which statement about praise is best supported by this module?",
            options: [
              "Praise works on mood rather than learning, so it is best kept apart from task comments",
              "Praise tends to undermine motivation, because learners come to depend on others' approval",
              "Specific, task-linked praise can support motivation; self-level praise carries no task information",
              "Praise about talent builds confidence, and confident learners make better use of comments",
            ],
            answer: 2,
            feedback: [
              "Praise can name what worked in the task, which helps learning as well as mood.",
              "Positive verbal feedback tended to enhance intrinsic motivation in Deci et al. (1999).",
              "Correct: this reconciles Deci et al. (1999) with Hattie and Timperley (2007).",
              "Self-level praise is described as the least effective level.",
            ],
            explain: "Informational praise tells the learner what to repeat; self-level praise does not.",
          },
          {
            type: "fill",
            prompt: "Evidence that a learner has acted on feedback, for example by revising the work, is called ____.",
            accept: ["uptake", "feedback uptake"],
            explain: "Uptake is the observable use of feedback.",
          },
          {
            type: "scenario",
            scenario: "A manager always gives feedback as praise, then criticism, then praise. Staff say they \"wait for the 'but'\" and often can't remember the main point afterwards.",
            prompt: "What does this module suggest?",
            options: [
              "Keep the sandwich, but make the middle criticism longer so that staff notice it and remember it",
              "Reverse the order to criticism, praise, criticism, so the main point is heard before the praise",
              "The sandwich is unsupported and can hide the main point; state the next step clearly and make praise specific",
              "The sandwich is well supported by evidence, so staff should be trained to listen more carefully for the main point",
            ],
            answer: 2,
            feedback: [
              "A longer criticism inside the same pattern still leaves staff waiting for the 'but'.",
              "A new fixed order is another formula. State the next step clearly and make the praise specific.",
              "Correct: clarity about the next step plus specific, genuine praise is better grounded.",
              "The claim that the sandwich reliably improves learning is unsupported.",
            ],
            explain: "The sandwich's benefits are unsupported, and staff reactions here show the main point getting lost.",
          },
          {
            type: "order",
            prompt: "Put these steps of Zimmerman's (2002) self-regulated learning cycle in order, as an action plan would connect them.",
            items: [
              "Forethought: plan the next task, including actions from previous feedback",
              "Performance: carry out the task using the planned actions",
              "Self-reflection: review how the task went and what feedback says",
            ],
            explain: "Zimmerman describes a cycle of forethought, performance and self-reflection. Action plans carry reflection from one task into forethought for the next.",
          },
        ],
      },
    },
    {
      id: "peer-and-self-feedback",
      title: "Peer and self feedback",
      summary: "Design peer feedback that is useful, help learners judge their own work accurately, and use rubrics and exemplars without their pitfalls.",
      lessons: [
        {
          id: "designing-peer-feedback",
          title: "Designing peer feedback",
          objectives: [
            "Explain why giving peer feedback can build learners' judgement of quality",
            "Design structured peer feedback with criteria, exemplars and prompts",
            "Anticipate common problems with peer feedback and plan for them",
          ],
          body: `"Swap books with your partner and give them feedback." Most teachers have tried this, and many have been disappointed by the result: "Good work!", "Nice", or a list of spelling corrections. Peer feedback can be valuable, but only when it is designed.

## Why use peer feedback at all?

There are three good reasons.

1. **It builds judgement.** To comment on someone else's work, a learner has to compare it with a standard. That is exactly the capacity Sadler (1989) argued learners need: a concept of the standard and a way to compare work with it. Carless and Boud (2018) list making judgements as a core part of feedback literacy.
2. **Giving can help the giver.** Research on tutoring found that tutoring programmes benefited tutors as well as tutees (Cohen, Kulik & Kulik, 1982). Peer feedback is not the same as tutoring, but the idea that explaining and judging helps the helper is plausible here too.
3. **It increases the amount of feedback.** One teacher cannot comment on every draft in detail. Peers can add more frequent, if less expert, responses.

Notice that the first two reasons are about the person giving feedback. Even if a peer's comment is not perfect, the act of producing it can be useful.

## What makes peer feedback work

Unstructured peer feedback tends to be vague, overly kind or focused on surface features. Structure helps in four ways.

- **Clear criteria.** Give two or three criteria, not ten. "Does each paragraph start with a claim? Is each claim supported by evidence?"
- **Exemplars first.** Before peers review each other, have the class review an anonymous example together and agree what meets the criteria. This calibrates their judgement.
- **Structured prompts.** Use sentence starters that force specific, actionable comments: "The strongest piece of evidence is… because…", "One claim that needs more support is… You could add…".
- **A response step.** The receiver writes what they will change, or asks a question. This turns the exchange into dialogue and builds uptake.

## Common problems and fixes

| Problem | Design fix |
|---|---|
| Comments are vague ("good job") | Sentence starters that require a location and a reason |
| Peers fear upsetting friends | Anonymous review, or focus prompts on the work, not the person |
| Peers lack expertise | Narrow criteria and a modelled exemplar before reviewing |
| Receivers ignore peer comments | Require a written response saying what they will change |

## Worked example

Imagine Nadia, who teaches a first-year university module on academic writing. In week 4, students write a 500-word argument.

1. **Criteria.** Nadia picks two: "Is there a clear thesis in the first paragraph?" and "Is each main point supported by a source?"
2. **Calibration.** In class, students read an anonymous past essay and individually mark where the thesis is and which points have sources. They compare in pairs, then Nadia shows her version.
3. **Structured review.** Each student reviews two peers' drafts using a form: "The thesis is… (quote it, or write 'not found')"; "The point with the weakest support is… One source that could help is…".
4. **Response.** Each writer reads both reviews and writes three lines: what they agree with, what they don't, and their one main change.
5. **Teacher check.** Nadia skims the response sheets rather than every review, looking for students who received unhelpful feedback.

The criteria and prompts turn "Nice essay!" into comments a writer can use.

## Real-world applications

- **Schools:** Pupils use a "two stars and a wish" form, but each star and wish must point to a specific line.
- **Workplaces:** Code review templates ask reviewers to name the risk and suggest a fix.
- **Online courses:** Peer review assignments include a short calibration task on a sample before learners review each other.

## Common misconceptions

- **"Peer feedback is a way to save marking time."** Its main value may be what it does for the reviewer's judgement, and it needs design time.
- **"Peers can't give useful feedback because they aren't experts."** With narrow criteria and exemplars, peers can spot many issues, and the reviewer learns either way.
- **"Peer feedback should replace teacher feedback."** It complements teacher feedback; it does not remove the need for expert input.

## How strong is the evidence?

- Making judgements is part of Carless and Boud's (2018) feedback literacy framework (not an empirical finding), and reviewing peers' work gives learners practice in comparing work with a standard, one of Sadler's (1989) conditions.
- **Established**: Tutoring programmes have benefited tutors as well as tutees (Cohen, Kulik & Kulik, 1982). Applying this to peer feedback is an analogy, not a direct test.
- **Established**: A meta-analysis of experimental and quasi-experimental studies found that peer assessment had a small to medium positive effect on academic performance (Double, McGrane & Hopfenbeck, 2020).
- That result is about peer assessment as a whole. The specific design principles in this lesson are reasoned advice and were not each tested, so treat claims of large effects with caution.`,
          keyTerms: [
            {
              term: "Peer feedback",
              definition: "Feedback that learners give on each other's work.",
            },
            {
              term: "Calibration task",
              definition: "An activity in which learners judge a sample of work and compare their judgements with an agreed standard before reviewing peers.",
            },
            {
              term: "Sentence starter",
              definition: "A partial sentence that prompts a specific kind of comment, such as \"One claim that needs more support is…\".",
            },
          ],
          resources: [
            {
              title: "Peer assessment (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Peer_assessment",
              note: "General orientation on forms of peer assessment",
            },
          ],
          exercise: {
            type: "classify",
            title: "Strong or weak peer prompts?",
            prompt: "Sort each peer feedback prompt by whether it is likely to produce specific, usable comments.",
            categories: ["Likely to produce usable comments", "Likely to produce vague comments"],
            items: [
              {
                text: "\"What did you think?\"",
                category: "Likely to produce vague comments",
              },
              {
                text: "\"Quote the sentence you think is the thesis, or write 'not found'.\"",
                category: "Likely to produce usable comments",
              },
              {
                text: "\"Give your partner some feedback.\"",
                category: "Likely to produce vague comments",
              },
              {
                text: "\"Name the point with the weakest evidence, and suggest one source that could support it.\"",
                category: "Likely to produce usable comments",
              },
              {
                text: "\"Rate the essay out of 10.\"",
                category: "Likely to produce vague comments",
              },
              {
                text: "\"Mark each paragraph that doesn't begin with a claim, and suggest a claim it could start with.\"",
                category: "Likely to produce usable comments",
              },
            ],
            explain: "Usable prompts ask for a location, link to a criterion and ask for a suggestion. Open or score-only prompts invite vague or unhelpful responses.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A teacher sets peer review on persuasive letters. Most comments are \"Really good!\" or corrections of spelling. The teacher concludes that pupils are too young for peer feedback.",
              prompt: "What is the most likely explanation and fix?",
              options: [
                "Pupils of this age are too young to judge persuasive writing, so peer feedback should be stopped",
                "The task lacked structure; add two clear criteria, a modelled exemplar and sentence starters",
                "Pupils need to give more comments, so require at least ten comments on each letter they review",
                "Spelling is the most important criterion for a letter, so the spelling corrections are fine",
              ],
              answer: 1,
              feedback: [
                "The problem is more likely to be design than age.",
                "Correct: vague and surface comments are typical of unstructured peer feedback.",
                "More comments without structure would likely mean more vague comments.",
                "Spelling matters, but persuasive letters have more important criteria.",
              ],
              explain: "Structure, criteria and exemplars are what turn peer feedback from vague praise into usable comments.",
            },
            {
              type: "single",
              prompt: "Why might peer feedback benefit the reviewer even if their comments are imperfect?",
              options: [
                "Reviewers receive extra marks for reviewing, which raises their course grade",
                "Judging another's work against criteria builds the reviewer's own concept of the standard",
                "Reviewers can copy good ideas from the work they review straight into their own assignments",
                "It doesn't; only the receiver benefits, because imperfect comments teach the reviewer nothing",
              ],
              answer: 1,
              feedback: [
                "Marks may be used as an incentive, but they are not the learning benefit.",
                "Correct: comparing work with a standard develops evaluative judgement.",
                "Seeing other approaches can help, but the main benefit is building judgement.",
                "Research on tutoring suggests helpers can benefit too.",
              ],
              explain: "Making judgements is part of feedback literacy (Carless & Boud, 2018), and it draws on two of Sadler's conditions: a concept of the standard and a way to compare work with it.",
            },
          ],
          takeaways: [
            "Peer feedback can build the reviewer's judgement of quality as well as help the receiver.",
            "Use a few clear criteria, an exemplar to calibrate, sentence starters and a response step.",
            "Peer assessment as a whole has a small to medium positive effect on performance; the design steps here are advice, so check your own results.",
          ],
        },
        {
          id: "self-assessment-and-calibration",
          title: "Self-assessment and calibration",
          objectives: [
            "Explain calibration and why learners' self-judgements are often inaccurate",
            "Calculate a simple calibration gap from predicted and actual scores",
            "Design self-assessment routines that improve calibration",
          ],
          body: `Ask a class how well they will do on tomorrow's quiz, then compare their predictions with their scores. You will usually find some learners who are spot on, and many who are not. That gap between judgement and reality matters, because learners use their judgements to decide what to study and when to stop.

## What calibration means

**Calibration** is how closely a learner's judgement of their own performance matches their actual performance. A well-calibrated learner who predicts 70% tends to score about 70%. An overconfident learner predicts higher than they score; an underconfident learner predicts lower.

Bjork, Dunlosky and Kornell (2013) reviewed research on self-regulated learning and found that learners' intuitions about how they learn are often wrong. In particular, fluency during study, such as a page feeling familiar on rereading, is easily mistaken for learning. Learners who feel fluent may stop studying too early.

## Who misjudges?

Kruger and Dunning (1999) found that the lowest performers in their studies overestimated their relative performance. This finding has become the popular "Dunning–Kruger effect", often stated as "incompetent people think they're brilliant". That popular version goes further than the data, and parts of the pattern may be statistical artefacts. A safer lesson is simpler: self-judgements can be inaccurate, and you should not assume that learners know what they don't know.

## A simple calibration measure

You can measure calibration with simple arithmetic. For each task, subtract the actual score from the predicted score. Then average those differences:

- A positive average means the learner tends to be **overconfident**.
- A negative average means they tend to be **underconfident**.
- An average near zero means they are well calibrated **on average**, though individual predictions could still be far off in both directions.

For example, if a learner predicts 80 and scores 65, the difference is +15.

## Improving calibration

Self-assessment improves when it is tied to evidence rather than feelings:

1. **Predict, then check.** Ask learners to predict their score, then compare after marking. Repeated comparisons show learners their own bias.
2. **Assess against criteria.** "Did I include a thesis? Yes, in line 2" is more reliable than "I think it's good".
3. **Use retrieval, not rereading.** Testing yourself gives a more honest signal of what you know than rereading, which feels fluent.
4. **Rate confidence on answers.** Confidence ratings make high-confidence errors visible, and corrected high-confidence errors tend to be remembered well (Metcalfe, 2017).

These routines fit Zimmerman's (2002) cycle of forethought, performance and self-reflection: learners plan, perform, then compare their judgement with the result. Dignath and Büttner (2008) found that interventions to foster self-regulated learning had positive effects on achievement and strategy use.

## Worked example

Imagine Chloe, who is studying for a professional accountancy exam. Before each of four practice papers, she writes down the score she expects. Her results:

| Paper | Predicted | Actual | Difference |
|---|---|---|---|
| 1 | 80 | 65 | +15 |
| 2 | 70 | 70 | 0 |
| 3 | 90 | 60 | +30 |
| 4 | 60 | 55 | +5 |

Her total difference is 50 across four papers, so her average gap is +12.5 points. She is overconfident on average, especially on Paper 3, which covered a topic she had reread several times but not practised. She changes her plan: for topics that feel familiar, she now does a short self-test before deciding she knows them.

## Real-world applications

- **Classroom:** Pupils traffic-light their confidence on each question before the teacher marks the quiz.
- **Self-study:** A learner logs predicted and actual flashcard recall for a week.
- **Workplace training:** Trainees rate their readiness before an assessed simulation and discuss the gap afterwards.

## Common misconceptions

- **"Learners know what they don't know."** Self-judgements are often inaccurate, partly because fluency feels like learning (Bjork et al., 2013).
- **"The Dunning–Kruger effect proves that low performers are always overconfident."** The popular version goes beyond the data and may partly reflect statistical artefacts.
- **"Self-assessment means giving yourself a grade."** Useful self-assessment checks work against criteria and evidence.

## How strong is the evidence?

- **Established**: Learners often misjudge their learning, and fluency during study is mistaken for learning (Bjork, Dunlosky & Kornell, 2013).
- **Established**: Interventions to foster self-regulated learning had positive effects on achievement and strategy use (Dignath & Büttner, 2008).
- **Contested**: The popular Dunning–Kruger claim. Kruger and Dunning (1999) found that the lowest performers overestimated their relative performance, but popular versions go further than the data, and parts of the pattern may be statistical artefacts.`,
          keyTerms: [
            {
              term: "Calibration",
              definition: "How closely a learner's judgement of their performance matches their actual performance.",
            },
            {
              term: "Overconfidence",
              definition: "Judging performance to be better than it is.",
            },
            {
              term: "Fluency illusion",
              definition: "Mistaking the ease of processing material, such as rereading, for having learned it.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Calculate a calibration gap",
            language: "javascript",
            prompt: "This code calculates a learner's average calibration gap from predicted and actual scores. What does it print?",
            code: `const predicted = [75, 60, 85, 50];
const actual = [60, 65, 70, 45];
let total = 0;
for (let i = 0; i < predicted.length; i++) {
  total += predicted[i] - actual[i];
}
console.log(total / predicted.length);`,
            accept: ["7.5"],
            explain: "The differences are 75 − 60 = 15, 60 − 65 = −5, 85 − 70 = 15 and 50 − 45 = 5. They add up to 30, and 30 ÷ 4 = 7.5. The positive average shows overconfidence, even though one prediction was too low.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Omar rereads his biology notes three times before a test. He predicts 85% and scores 58%. He says, \"I don't understand, I knew it all when I read it.\"",
              prompt: "What best explains the gap?",
              options: [
                "He studied too little, so a fourth reread of the notes would probably have closed the gap",
                "Rereading made the material feel fluent, and he mistook that fluency for learning",
                "He learned the material but test nerves blocked it, so he mainly needs to feel calmer",
                "The questions asked him to apply ideas, so he should memorise the notes word for word",
              ],
              answer: 1,
              feedback: [
                "More of the same rereading adds familiarity without checking what he can recall.",
                "Correct: fluency from rereading is easily mistaken for learning (Bjork et al., 2013).",
                "Nerves can matter, but nothing here shows he could recall the material without the notes.",
                "Word-for-word memorising does not test understanding, and nothing says what the questions asked.",
              ],
              explain: "Rereading makes material feel familiar, which learners misread as knowing it. Self-testing gives a more accurate signal.",
            },
            {
              type: "single",
              prompt: "A learner's average calibration gap over six quizzes is close to zero. What can you conclude?",
              options: [
                "They are underconfident, since most of their predictions must have been below their actual scores",
                "Every prediction they made was accurate to within a few marks of their actual score",
                "They are calibrated on average, but misses either way cancel, so the average can hide them",
                "They are overconfident, since most of their predictions must have been above their actual scores",
              ],
              answer: 2,
              feedback: [
                "Underconfidence would show as a clearly negative average.",
                "An average near zero does not mean every prediction was accurate.",
                "Correct: large over- and under-predictions can cancel out in an average.",
                "Overconfidence would show as a clearly positive average.",
              ],
              explain: "An average gap shows bias, not accuracy on each prediction. Looking at the individual differences tells you more.",
            },
          ],
          takeaways: [
            "Calibration is the match between a learner's judgement and their actual performance.",
            "Fluency during study is often mistaken for learning, so self-judgements can be inflated.",
            "Predict-then-check routines and criteria-based self-assessment help learners see and correct their bias.",
          ],
        },
        {
          id: "rubrics-and-exemplars",
          title: "Rubrics and exemplars",
          objectives: [
            "Explain how rubrics and exemplars can make the standard visible",
            "Identify common pitfalls of rubrics and exemplars",
            "Plan how to use rubrics and exemplars together to support feedback",
          ],
          body: `If learners need a concept of the standard to use feedback, how do they get one? Two common tools are rubrics, which describe quality in words, and exemplars, which show it in real work. Both can help. Both can also go wrong in predictable ways.

## Rubrics

A **rubric** is a scoring guide that lists criteria for a piece of work and describes levels of quality for each. A simple rubric for a lab report might have criteria such as "Hypothesis", "Method", "Data presentation" and "Conclusion", each described at three levels.

Rubrics have clear benefits:

- They make criteria explicit, supporting the feed up part of feedback.
- They give markers a shared language and can make marking more consistent.
- They give learners a checklist for self-assessment and peer review.

## Rubric pitfalls

Rubrics also have weaknesses.

- **Vague level descriptors.** "Good use of evidence" versus "Excellent use of evidence" tells a learner nothing about the difference. Descriptors need observable features.
- **Criteria compliance.** Learners may tick off criteria without producing good work: every box is technically covered, but the whole is weak.
- **Over-fragmentation.** A rubric with fifteen criteria can turn complex work into a checklist and hide what matters most.
- **Words alone don't convey quality.** Sadler (1989) argued that learners need a concept of the standard. Words like "insightful" or "coherent" mean little until you have seen examples.

## Exemplars

An **exemplar** is a real or constructed example of work chosen to show a particular level of quality. Exemplars make the standard concrete. A learner who has seen a "coherent argument" can recognise one far more easily than a learner who has only read the phrase.

Exemplars work best when learners **do something** with them: compare two, rank three, annotate where a criterion is met, or explain why one is stronger. Simply handing out a model answer is less useful.

## Exemplar pitfalls

- **Copying.** Learners may imitate the surface features of a single exemplar. Using several exemplars that differ in approach but share quality reduces this.
- **Only showing the top.** If learners see only excellent work, they may not understand what distinguishes middle from high. Showing a range helps.
- **No discussion.** Without analysis, learners may not notice what makes the exemplar strong.

## Using them together

Rubrics and exemplars complement each other. The rubric names the criteria; the exemplars show what each level looks like. A strong routine is:

1. Share a short rubric with a few criteria and observable descriptors.
2. Give learners two or three exemplars at different levels.
3. Ask them to judge each exemplar against the rubric, then discuss.
4. Use the same rubric for self-assessment of their own draft before submission.

## Worked example

Imagine Mr Chen, who teaches GCSE geography. His rubric for a fieldwork write-up has twelve criteria, and descriptors such as "Some analysis" and "Detailed analysis". Pupils find it confusing and many tick off criteria mechanically.

1. **Cut and sharpen.** He reduces the rubric to four criteria. For analysis, he replaces "Detailed analysis" with "Uses at least two data points to explain a pattern, and suggests a reason for it."
2. **Add exemplars.** He selects three anonymised analysis paragraphs from previous years, at low, middle and high levels.
3. **Activity.** Pupils rank the three paragraphs, then underline where each uses data and gives a reason.
4. **Self-assessment.** Before submitting, pupils highlight in their own work where they used two data points and gave a reason.

Pupils' questions shift from "What do I need to get a 7?" to "Does this count as a reason?", a sign they are engaging with the standard.

## Real-world applications

- **Higher education:** A dissertation module shares a short rubric with annotated past extracts at different grade levels.
- **Workplace:** A customer service team uses a call-quality rubric alongside recordings of strong and average calls.
- **Arts:** A music teacher plays two recordings and asks students to judge each against the criteria for phrasing.

## Common misconceptions

- **"A detailed rubric is always better."** Too many criteria can fragment the work and encourage box-ticking.
- **"An exemplar is a model to copy."** Exemplars should illustrate quality, ideally several of them, so learners grasp the principle rather than the surface.
- **"Learners understand rubric language."** Terms like "evaluate" or "coherent" often need examples before they mean anything to learners.

## How strong is the evidence?

- Rubrics and exemplars aim to give learners a concept of the standard, one of Sadler's (1989) conditions, which is a framework rather than an empirical finding.
- The advice on designing rubrics and exemplars, including the pitfalls, is reasoned design advice, not a tested finding.
- **Unsupported**: The idea that giving learners a rubric alone guarantees they will understand the standard.`,
          keyTerms: [
            {
              term: "Rubric",
              definition: "A scoring guide that lists criteria and describes levels of quality for each.",
            },
            {
              term: "Exemplar",
              definition: "An example of work chosen to show what a particular level of quality looks like.",
            },
            {
              term: "Criteria compliance",
              definition: "Meeting each listed criterion mechanically without producing good work overall.",
            },
          ],
          resources: [
            {
              title: "Rubric (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Rubric_(academic)",
              note: "General orientation on rubric types and uses",
            },
          ],
          exercise: {
            type: "match",
            title: "Pitfalls and fixes",
            prompt: "Match each rubric or exemplar pitfall to the fix that best addresses it.",
            pairs: [
              [
                "Descriptors like \"good\" and \"excellent\" with no observable difference",
                "Rewrite descriptors using observable features of the work",
              ],
              [
                "Learners copy the structure of the single model answer",
                "Show several exemplars that differ in approach but share quality",
              ],
              [
                "A rubric with fifteen criteria that turns work into a checklist",
                "Reduce to a few criteria that capture what matters most",
              ],
              [
                "Learners read exemplars but can't say why they are strong",
                "Ask learners to rank and annotate exemplars against the criteria",
              ],
            ],
            explain: "Each fix targets the cause of the pitfall: vague words need observable features, copying needs varied examples, fragmentation needs fewer criteria, and passive reading needs active analysis.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A teacher hands out a single A-grade essay as a model. Many of the essays submitted afterwards follow its structure closely but are weak in argument.",
              prompt: "What is the best next step?",
              options: [
                "Mark down any essay that closely follows the model's structure, and tell the class why",
                "Replace the model with a longer, more detailed rubric of written criteria for a strong argument",
                "Use varied exemplars at several levels and have learners analyse what makes each strong",
                "Stop using exemplars altogether and rely on comments on each learner's own draft",
              ],
              answer: 2,
              feedback: [
                "Penalising imitation doesn't help learners understand the standard. They still have only one example of quality to learn from.",
                "More words don't replace seeing what quality looks like. Learners need to analyse examples against the criteria.",
                "Correct: varied exemplars and active analysis help learners grasp the principle rather than the surface.",
                "Exemplars are valuable. The problem is using only one, without analysis, not using exemplars at all.",
              ],
              explain: "A single model invites imitation. Several exemplars, analysed against criteria, help learners see what quality consists of.",
            },
            {
              type: "single",
              prompt: "Which rubric descriptor for \"Use of evidence\" is most useful to a learner?",
              options: [
                "\"Uses evidence well throughout, showing a good understanding of the sources\"",
                "\"Evidence is used in a sophisticated and convincing manner across the whole essay\"",
                "\"Backs each main claim with at least one cited source and explains how it supports the claim\"",
                "\"Excellent use of evidence that is highly effective and impressive throughout\"",
              ],
              answer: 2,
              feedback: [
                "\"Well\" is vague and hard to check.",
                "\"Sophisticated\" means little until illustrated with examples.",
                "Correct: it describes observable features learners can check in their own work.",
                "\"Excellent\" does not say what to do.",
              ],
              explain: "Useful descriptors name observable features, so learners can compare their work against them.",
            },
          ],
          takeaways: [
            "Rubrics name criteria; exemplars show what quality looks like. They work best together.",
            "Avoid vague descriptors, too many criteria and single models that invite copying.",
            "Ask learners to judge and annotate exemplars, then use the same criteria to assess their own work.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "An online course asks learners to peer-review assignments with the instruction \"Give helpful feedback\". Reviews are short and generic, and learners say peer review is a waste of time.",
            prompt: "Which redesign is most likely to help?",
            options: [
              "Require each review to be at least 300 words long, so that reviewers have to say more",
              "Grade each review on its length and tone, so that reviewers take the task more seriously",
              "Add a calibration task, two clear criteria and prompts that ask for a location and a suggestion",
              "Pair stronger with weaker learners, so that the advice flows from those who know more",
            ],
            answer: 2,
            feedback: [
              "Length without structure may just mean longer generic text.",
              "Marks for length and tone reward the wrong features and give no help with what to say.",
              "Correct: calibration, criteria and structured prompts address the causes of generic reviews.",
              "Pairing does not tell either learner what to look for, and reviewers gain from judging too.",
            ],
            explain: "Peer feedback needs design: clear criteria, calibration on an exemplar and specific prompts.",
          },
          {
            type: "single",
            prompt: "A learner predicts 70, 80 and 60 on three quizzes and scores 60, 60 and 60. What is their average calibration gap?",
            options: ["0", "+30", "−10", "+10"],
            answer: 3,
            feedback: [
              "The predictions are mostly higher than the scores, so the average is not zero.",
              "30 is the total difference, not the average.",
              "A negative gap would mean predictions were lower than scores.",
              "Correct: the differences are +10, +20 and 0, totalling 30, and 30 ÷ 3 = 10.",
            ],
            explain: "Subtract actual from predicted for each quiz, add the differences and divide by the number of quizzes.",
          },
          {
            type: "multi",
            prompt: "Which are known pitfalls of rubrics? Select all that apply.",
            options: [
              "Vague level descriptors",
              "Making criteria explicit",
              "Encouraging criteria compliance or box-ticking",
              "Too many criteria fragmenting complex work",
              "Giving markers a shared language for judging work",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: vague descriptors don't show learners the difference between levels.",
              "Making criteria explicit is a benefit, not a pitfall.",
              "Correct: learners may tick boxes without producing good work.",
              "Correct: long lists can hide what matters most.",
              "A shared language is a benefit of rubrics: it can make marking more consistent.",
            ],
            explain: "Rubrics help by making criteria explicit and giving markers a shared language, but they can be vague, fragmented or encourage box-ticking.",
          },
          {
            type: "single",
            prompt: "Which statement about the Dunning–Kruger effect is most accurate?",
            options: [
              "It shows that low performers rate their own work above the work of high performers",
              "Later critiques showed that the original data contained no such pattern, so it can now be set aside",
              "It shows that people who are unskilled in an area tend to believe they are experts in it",
              "In the original study low performers overestimated their relative performance; popular claims go further",
            ],
            answer: 3,
            feedback: [
              "Low performers overestimated themselves, but did not rate themselves above the high performers.",
              "The original pattern was found; the debate is about its interpretation and how far it generalises.",
              "This overstates the finding. Overestimating is not the same as believing you are an expert.",
              "Correct: the finding is real in the original data, but the popular version is contested.",
            ],
            explain: "Kruger and Dunning (1999) found the lowest performers overestimated their relative performance. The popular version goes further and may partly reflect statistical artefacts.",
          },
          {
            type: "fill",
            prompt: "An example of work chosen to show what a particular level of quality looks like is called an ____.",
            accept: ["exemplar"],
            explain: "Exemplars make the standard concrete, complementing the words of a rubric.",
          },
          {
            type: "order",
            prompt: "Put these steps for using rubrics and exemplars in a sensible order.",
            items: [
              "Share a short rubric with observable descriptors",
              "Give learners exemplars at different levels",
              "Learners judge and discuss each exemplar against the rubric",
              "Learners use the rubric to self-assess their own draft before submitting",
            ],
            explain: "The rubric names criteria, exemplars show them in practice, discussion builds judgement, and self-assessment applies it to the learner's own work.",
          },
        ],
      },
    },
    {
      id: "feedback-systems",
      title: "Feedback systems",
      summary: "Scale feedback with whole-class routines and rule-based automated messages, then pull the course together for revision.",
      lessons: [
        {
          id: "whole-class-feedback",
          title: "Whole-class feedback",
          objectives: [
            "Explain when whole-class feedback is an efficient alternative to individual comments",
            "Plan a whole-class feedback routine built around common errors",
            "Combine whole-class feedback with individual action and follow-up",
          ],
          body: `A teacher with five classes who writes three comments on each piece of work faces hundreds of comments a week, many saying the same thing. Whole-class feedback starts from that observation: if most learners share the same few errors, address those errors once, well, and spend the saved time on getting learners to act.

## What whole-class feedback is

**Whole-class feedback** is feedback given to a group at once, built around common strengths and errors found in their work. A typical approach is:

1. **Read rather than mark.** Read through the work with a notepad, noting recurring errors, strong examples and a few individuals who need a private word.
2. **Group the errors.** Most sets of work show a handful of common errors. A **common error** is one made by many learners, often for the same reason.
3. **Teach to the errors.** In the next lesson, show anonymised examples of each common error, explain why it is wrong, and model the fix.
4. **Learners act.** Each learner finds where they made one of the errors in their own work and corrects it, or does a short task that practises the fix.
5. **Follow up individuals.** Speak privately to the few learners whose needs differ from the group.

## Why it can work

Whole-class feedback applies ideas from earlier modules:

- It answers **feed up, feed back and feed forward** for the group, with examples that make the standard visible.
- It frees time for **uptake**, because the lesson time is spent acting on feedback rather than reading comments.
- It treats errors as useful. Metcalfe (2017) found that errors followed by corrective feedback are often beneficial, so showing common errors and correcting them openly can help.

It also fits the wider case for formative assessment. Black and Wiliam (1998) reviewed research and argued that formative assessment, in which information about learning is used to adapt teaching, can produce substantial learning gains. Later critics questioned how precisely those gains could be quantified, so treat the review as strong support for the principle rather than as a precise number. Rosenshine (2012) included checking for understanding among his principles of instruction, and reading a set of work for common errors is a form of that check.

## Limits

Whole-class feedback is not a complete replacement for individual feedback.

- **Learners may not see themselves in the examples.** Without an individual action step, some will assume the errors belong to someone else.
- **Unusual errors get missed.** A learner with a distinctive misconception needs individual attention.
- **It can become a lecture.** If the session is twenty minutes of the teacher talking, learners may not act. Keep the learner task central.

## Worked example

Imagine Mrs Adeyemi, a Year 9 maths teacher, reading thirty homework sheets on adding fractions. She writes no comments on the sheets. Instead she notes:

- 14 pupils added the numerators and the denominators (1/2 + 1/3 = 2/5).
- 6 pupils found a common denominator but did not convert the numerators (1/2 + 1/3 = 2/6).
- 3 pupils have a different, individual problem.
- Two pupils explained their method especially clearly.

In the next lesson she:

1. Shows an anonymised "2/5" answer and asks pairs whether 1/2 + 1/3 can be less than 1/2. They see it can't, and she models the common-denominator method.
2. Shows a "2/6" answer and asks what went wrong. She models converting each numerator.
3. Shows one pupil's clear explanation as an exemplar.
4. Asks every pupil to find any question where they made either error and redo it in green pen, then complete three new items.
5. Spends five minutes with the three pupils who had different problems.

Twenty minutes of lesson time replaces hours of written comments, and every pupil acts.

## Real-world applications

- **Universities:** A lecturer posts a short summary of the five most common issues in an assignment, with examples, and asks students to check their own work against them.
- **Workplace training:** After a simulation, a trainer reviews the three most common mistakes with the whole cohort, then each trainee identifies which applied to them.
- **Online courses:** A course team reads a sample of submissions and records a short video on common errors.

## Common misconceptions

- **"Whole-class feedback means less feedback."** It can mean more learner action, because time is redirected from writing comments to correcting work.
- **"It works without an individual step."** Learners need to find and fix the errors in their own work.
- **"Everyone's errors are the same."** Most are shared, but individuals with distinct problems still need targeted attention.

## How strong is the evidence?

- **Contested**: The size of the gains from formative assessment. Black and Wiliam (1998) argued that formative assessment can produce substantial learning gains, but later critics questioned how precisely the gains could be quantified.
- **Established**: Errors followed by corrective feedback are often beneficial (Metcalfe, 2017).
- Whole-class feedback as a specific routine is reasoned design advice that applies these principles, not a tested finding.`,
          keyTerms: [
            {
              term: "Whole-class feedback",
              definition: "Feedback given to a group at once, built around common strengths and errors found in their work.",
            },
            {
              term: "Common error",
              definition: "An error made by many learners, often for the same underlying reason.",
            },
            {
              term: "Formative assessment",
              definition: "Using information about learning to adapt teaching and guide the learner's next steps.",
            },
          ],
          resources: [
            {
              title: "Formative assessment (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Formative_assessment",
              note: "General orientation on formative assessment",
            },
          ],
          exercise: {
            type: "order",
            title: "Plan a whole-class feedback lesson",
            prompt: "Put the steps of a whole-class feedback routine in order.",
            items: [
              "Read the work and note recurring errors, strong examples and individuals who need a private word",
              "Group the errors into a few common types",
              "Show an anonymised example of each common error and model the fix, using a strong pupil example where it helps",
              "Learners find and correct the errors in their own work, then try new items",
              "Follow up privately with learners whose needs differ from the group",
            ],
            explain: "The routine moves from diagnosis (reading and grouping) to teaching (examples of errors and their fixes) to learner action, and finishes with individual follow-up.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A teacher replaces written comments with a ten-minute whole-class talk about common errors. Afterwards, she notices that many pupils repeat the same errors in their next piece of work.",
              prompt: "What is the most likely missing element?",
              options: [
                "A step where each pupil finds and fixes the errors in their own work",
                "A grade on each piece of work so pupils can see how serious their errors were",
                "More examples of excellent work from other schools to show pupils the standard",
                "Longer written comments on every piece of work alongside the whole-class talk",
              ],
              answer: 0,
              feedback: [
                "Correct: without an individual step, pupils may not see the errors as their own.",
                "A grade gives no information about how to fix the errors.",
                "Exemplars help, but the missing piece is pupils acting on their own work.",
                "Adding long comments on top of the talk loses the time saved, and the comments may not be used either.",
              ],
              explain: "Whole-class feedback needs learner action: each pupil must locate and fix the errors in their own work.",
            },
            {
              type: "single",
              prompt: "Which statement best describes Black and Wiliam (1998)?",
              options: [
                "A single classroom experiment showing that giving grades alongside comments harms learning",
                "A study proving that whole-class feedback always beats individual written comments on pupils' work",
                "A review arguing formative assessment can raise achievement substantially, though the size of gains is debated",
                "A review concluding that formative assessment has no reliable effect on how much pupils learn",
              ],
              answer: 2,
              feedback: [
                "That describes Butler (1988), not Black and Wiliam.",
                "Black and Wiliam did not test whole-class feedback specifically.",
                "Correct: it is an influential review, with debate about the precision of its estimates.",
                "The review argued the opposite.",
              ],
              explain: "Black and Wiliam's review is strong support for the principle of formative assessment. The exact size of the gains is debated.",
            },
          ],
          takeaways: [
            "Whole-class feedback addresses common errors once and frees time for learners to act.",
            "Show anonymised errors, model the fix and require each learner to correct their own work.",
            "Follow up individuals whose errors differ from the group.",
          ],
        },
        {
          id: "automated-feedback-rules",
          title: "Automated feedback rules",
          objectives: [
            "Explain how rule-based automated feedback maps known error patterns to targeted messages",
            "Design rules in a sensible order with a safe generic fallback",
            "Write and test a small rule-based feedback function in JavaScript",
          ],
          body: `When hundreds of learners answer the same question, a few wrong answers come up again and again. Each common wrong answer usually reflects a specific misunderstanding. If you know the misunderstanding behind an answer, software can respond to it with a targeted message, instantly and at scale.

## From common errors to rules

A **rule-based feedback system** checks a learner's answer against a set of known patterns and returns the message attached to the first pattern that matches. It is the automated version of the whole-class feedback in the previous lesson: someone has already read many answers and identified the common errors.

Take fraction addition. For 1/2 + 1/3, the correct answer is 5/6. Three wrong answers are common, and each points to a different idea:

| Answer | Error pattern | What the learner probably did |
|---|---|---|
| 2/5 | Added across | Added numerators and denominators separately |
| 2/6 | Kept numerators | Multiplied the denominators to get a common denominator but didn't convert the numerators |
| 1/6 | Multiplied | Multiplied the fractions instead of adding them |

A verification-only system would say "Incorrect" to all three. A rule-based system can give each learner feedback on the idea they actually got wrong, which is the elaborated, specific, task-focused feedback that Shute (2008) recommends.

## Designing good rules

Five design principles help.

1. **Start from real answers.** Collect actual wrong answers and look for the most common ones. Don't guess which errors learners make.
2. **Check correctness first, including equivalent forms.** A learner who writes 10/12 instead of 5/6 is right. Treat equivalent fractions as correct unless the task is specifically about simplifying, and say so in the question.
3. **Make rules specific to the error, not the number.** "Numerator equals the sum of the numerators and denominator equals the sum of the denominators" works for every item. "Answer equals 2/5" works for one. Decide, and write down, whether each rule needs an exact match or accepts equivalent forms, and accept that a rule may miss variants of an error: those fall through to the fallback.
4. **Order the rules.** If two rules could match the same answer, put the more specific one first, and test the order.
5. **Always have a safe fallback.** Any answer that matches no rule gets a **generic message**: helpful, but making no assumption about the cause. A wrong targeted message is worse than a cautious generic one, because it tells the learner they made a mistake they didn't make.

## Messages, not just labels

Each rule needs a message that follows the advice from Module 2: name the issue, explain why it matters, and give a next step. For "added across", a message might say that the denominator gives the size of the pieces, so you can't add denominators, and that the learner should rewrite both fractions with a common denominator first.

Avoid self-level comments in automated messages, too. "Wrong again!" or "You're a maths star!" add nothing useful.

## Worked example

Imagine Priyanka, a developer building practice items for a maths app. She has three months of answers to fraction-addition items. She writes a function that takes the two fractions in the question and the learner's answer as text.

1. **Parse the answer.** Read a whole number such as 1 as 1/1. If the text still isn't a fraction with whole-number parts and a non-zero denominator, it can't match any rule, so it gets the generic message.
2. **Check correctness.** Compare the answer with the true sum by cross-multiplying, so equivalent fractions count as correct.
3. **Check each error rule in order:** added across, then kept numerators, then multiplied.
4. **Fall back.** If nothing matches, return the generic message.

She returns an object with a short code, such as ADDED_ACROSS, and a message. The code lets her count how often each error appears, and when a new wrong answer becomes common, she adds a rule for it.

## Real-world applications

- **Online quizzes:** Each distractor in a multiple-choice question has its own explanation, written for the misconception it represents.
- **Programming courses:** Automated tests return a hint linked to the specific failing case.
- **Language apps:** A rule spots a common verb-ending error and explains the pattern.

## Common misconceptions

- **"Automated feedback can only say right or wrong."** Rules can map known error patterns to elaborated messages.
- **"More rules always make the system better."** Rules that guess at rare errors can give confident, wrong messages. A good fallback is safer.
- **"Once written, rules are finished."** Unmatched answers should be reviewed regularly so new common errors get rules.

## How strong is the evidence?

- **Established**: Shute's (2008) review supports elaborated, specific, task-focused feedback, and the testing effect tends to be larger when tests are followed by feedback (Rowland, 2014).
- **Established**: Errors followed by corrective feedback are often beneficial (Metcalfe, 2017), which is what targeted error messages aim to provide.
- Rule-based error messages are reasoned design advice, not a tested finding. Their effect will depend on how accurate the rules and messages are.`,
          keyTerms: [
            {
              term: "Rule-based feedback",
              definition: "Automated feedback that matches an answer against known error patterns and returns the message for the first match.",
            },
            {
              term: "Error pattern",
              definition: "A recognisable kind of wrong answer that reflects a specific misunderstanding.",
            },
            {
              term: "Generic message",
              definition: "A safe fallback message for answers that match no known pattern, which makes no assumption about the cause.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Targeted feedback for fraction addition",
            prompt: `Complete \`feedbackFor(a, b, answer)\`. The question asks the learner to add two fractions, \`a\` and \`b\`, each given as \`[numerator, denominator]\`. The learner's \`answer\` is text such as \`"5/6"\`. Return an object \`{ code, message }\`, where \`message\` is a helpful sentence and \`code\` is one of:

- \`"CORRECT"\` if the answer equals the true sum. **Equivalent fractions count as correct** (10/12 is fine for 5/6). This check is already written for you.
- \`"ADDED_ACROSS"\` if the numerator is the sum of the two numerators **and** the denominator is the sum of the two denominators (1/2 + 1/3 = 2/5).
- \`"KEPT_NUMERATORS"\` if the numerator is the sum of the two numerators **and** the denominator is the product of the two denominators (1/2 + 1/3 = 2/6).
- \`"MULTIPLIED"\` if the answer is equivalent to the product of the two fractions (2/3 + 1/4 answered as 2/12 or 1/6).
- \`"GENERIC"\` for anything else, including text that \`parseFraction\` cannot read.

Check the rules in the order listed: some answers fit more than one pattern (for 1/2 + 1/2, the answer 2/4 is both), and the first match wins. Each rule must check **both** the numerator and the denominator.

**Limits of this spec:** ADDED_ACROSS and KEPT_NUMERATORS need an exact match (2/6 counts, 1/3 does not), while CORRECT and MULTIPLIED accept equivalent fractions. KEPT_NUMERATORS uses the product of the denominators, so it misses the same error made with a smaller common denominator: for 1/4 + 1/6, the answer 2/12 is GENERIC. That is acceptable, because an unrecognised answer gets the safe generic message.

\`parseFraction\` is provided and returns \`[n, d]\` or \`null\`. It reads a whole number such as \`"1"\` as \`[1, 1]\`. It returns \`null\` for mixed numbers and decimals, so those get the generic message even when their value is right.`,
            starter: `function parseFraction(text) {
  var parts = String(text).split("/");
  if (parts.length > 2) return null;
  var top = parts[0].trim();
  var bottom = parts.length === 2 ? parts[1].trim() : "1"; // "1" means 1/1
  if (top === "" || bottom === "") return null;
  var n = Number(top);
  var d = Number(bottom);
  if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) return null;
  return [n, d];
}

function feedbackFor(a, b, answer) {
  var generic = { code: "GENERIC", message: "I could not match that answer. Write it as a top number, a slash and a bottom number, and check that you used a common denominator." };
  var given = parseFraction(answer);
  if (given === null) return generic;
  var n = given[0];
  var d = given[1];
  var correctN = a[0] * b[1] + b[0] * a[1];
  var correctD = a[1] * b[1];
  if (n * correctD === correctN * d) {
    return { code: "CORRECT", message: "Correct. Your answer equals the sum of the two fractions." };
  }
  // Add the three error rules here, in order: ADDED_ACROSS, KEPT_NUMERATORS, MULTIPLIED.

  return generic;
}
`,
            solution: `function parseFraction(text) {
  var parts = String(text).split("/");
  if (parts.length > 2) return null;
  var top = parts[0].trim();
  var bottom = parts.length === 2 ? parts[1].trim() : "1"; // "1" means 1/1
  if (top === "" || bottom === "") return null;
  var n = Number(top);
  var d = Number(bottom);
  if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) return null;
  return [n, d];
}

function feedbackFor(a, b, answer) {
  var generic = { code: "GENERIC", message: "I could not match that answer. Write it as a top number, a slash and a bottom number, and check that you used a common denominator." };
  var given = parseFraction(answer);
  if (given === null) return generic;
  var n = given[0];
  var d = given[1];
  var correctN = a[0] * b[1] + b[0] * a[1];
  var correctD = a[1] * b[1];
  if (n * correctD === correctN * d) {
    return { code: "CORRECT", message: "Correct. Your answer equals the sum of the two fractions." };
  }
  if (n === a[0] + b[0] && d === a[1] + b[1]) {
    return { code: "ADDED_ACROSS", message: "You added the tops and the bottoms. The denominator gives the size of the pieces, so first rewrite both fractions with the same denominator, then add only the numerators." };
  }
  if (n === a[0] + b[0] && d === a[1] * b[1]) {
    return { code: "KEPT_NUMERATORS", message: "Your denominator is right, but the numerators were not converted. When you multiply a denominator by a number, multiply its numerator by the same number." };
  }
  if (n * a[1] * b[1] === a[0] * b[0] * d) {
    return { code: "MULTIPLIED", message: "You multiplied the fractions. This question asks you to add them: find a common denominator, then add the numerators." };
  }
  return generic;
}
`,
            tests: [
              {
                name: "recognises correct and equivalent answers",
                check: "feedbackFor([1, 2], [1, 3], \"5/6\").code === \"CORRECT\" && feedbackFor([1, 2], [1, 3], \"10/12\").code === \"CORRECT\" && feedbackFor([1, 2], [1, 2], \"1\").code === \"CORRECT\" && feedbackFor([1, 2], [1, 3], \"5/6\").message.length > 0",
              },
              {
                name: "spots adding across, and checks it before kept numerators",
                check: "feedbackFor([1, 2], [1, 3], \"2/5\").code === \"ADDED_ACROSS\" && feedbackFor([2, 3], [1, 4], \"3/7\").code === \"ADDED_ACROSS\" && feedbackFor([1, 2], [1, 2], \"2/4\").code === \"ADDED_ACROSS\" && feedbackFor([1, 2], [1, 3], \"2/5\").message.length > 0",
              },
              {
                name: "spots unconverted numerators",
                check: "feedbackFor([2, 3], [1, 4], \"3/12\").code === \"KEPT_NUMERATORS\" && feedbackFor([1, 2], [1, 3], \"2/6\").code === \"KEPT_NUMERATORS\" && feedbackFor([1, 2], [1, 3], \"2/6\").message.length > 0",
              },
              {
                name: "spots multiplying instead of adding",
                check: "feedbackFor([2, 3], [1, 4], \"2/12\").code === \"MULTIPLIED\" && feedbackFor([2, 3], [1, 4], \"1/6\").code === \"MULTIPLIED\" && feedbackFor([2, 3], [1, 4], \"1/6\").message.length > 0",
              },
              {
                name: "checks both parts of each pattern and falls back to a generic message",
                check: "feedbackFor([1, 2], [1, 3], \"7/9\").code === \"GENERIC\" && feedbackFor([1, 2], [1, 3], \"half\").code === \"GENERIC\" && feedbackFor([1, 2], [1, 3], \"2/7\").code === \"GENERIC\" && feedbackFor([1, 2], [1, 3], \"1/5\").code === \"GENERIC\" && feedbackFor([1, 2], [1, 3], \"half\").message.length > 0",
              },
            ],
            hints: [
              "For ADDED_ACROSS, compare n with a[0] + b[0] and d with a[1] + b[1].",
              "For KEPT_NUMERATORS, the denominator is a[1] * b[1] but the numerator is still a[0] + b[0].",
              "For MULTIPLIED, the product is (a[0] * b[0]) / (a[1] * b[1]). Cross-multiply to test equivalence: n * a[1] * b[1] === a[0] * b[0] * d.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A quiz system has a rule: \"If the answer's numerator is the sum of the numerators, say: 'You kept the old numerators'.\" A learner answers 3/7 to 2/3 + 1/4 and receives that message.",
              prompt: "What is wrong with this rule?",
              options: [
                "Nothing: 3 is the sum of the numerators, so the message correctly describes this learner's error",
                "The rule should check the learner's previous scores before deciding which message to show",
                "It is too broad: 3/7 is an added-across error, so the message names a mistake not made",
                "Automated systems should never give targeted messages, only a right or wrong verdict",
              ],
              answer: 2,
              feedback: [
                "The numerator matches, but the denominator shows the learner added across, not that they kept the numerators.",
                "Previous scores don't tell you what error this answer reflects.",
                "Correct: the rule ignores the denominator, so it confuses two different errors.",
                "Targeted messages are useful when rules are accurate.",
              ],
              explain: "Rules should describe the whole error pattern. A rule that is too broad gives confident but wrong feedback, which is worse than a generic message.",
            },
            {
              type: "single",
              prompt: "Why should a rule-based system always include a generic fallback message?",
              options: [
                "It hides unexpected errors from the teacher, so the class results look better than they are",
                "It means you only need one rule, so there is no need to collect common wrong answers",
                "Generic messages are more motivating than targeted ones, because they never criticise the learner",
                "Unmatched answers still get helpful feedback, without a wrong guess about the cause",
              ],
              answer: 3,
              feedback: [
                "Unmatched answers should be logged and reviewed, not hidden.",
                "You still need rules for the common errors.",
                "Targeted messages are usually more useful when the rule is accurate.",
                "Correct: a cautious fallback avoids misleading learners on unexpected answers.",
              ],
              explain: "Rules handle known patterns. The fallback protects learners from confident but wrong messages on answers nobody anticipated.",
            },
          ],
          takeaways: [
            "Rule-based feedback maps known error patterns to targeted, elaborated messages.",
            "Check correctness first, describe each error pattern fully, order the rules and include a safe fallback.",
            "Review unmatched answers regularly and add rules for new common errors.",
          ],
        },
        {
          id: "course-summary-and-revision",
          title: "Course summary and revision",
          objectives: [
            "Connect the big ideas of the course into a single account of effective feedback",
            "Use retrieval prompts and a spaced schedule to revise the course",
            "Choose a next course to continue learning",
          ],
          body: `This lesson pulls the course together, gives you prompts to revise it the way the track recommends, and suggests where to go next.

## Course summary

The course started with a definition that puts use first. Feedback is information about a gap between current and desired performance that is **used** to close that gap (Ramaprasad, 1983). For that to happen, learners need a concept of the standard, a way to compare their work with it, and a way to act (Sadler, 1989).

That definition explains the research. Feedback helps on average, but its effects vary widely, and over a third of the interventions in one major review reduced performance (Kluger & DeNisi, 1996). Feedback that points attention at the task tends to help; feedback that points at the self tends to do less, which is why self-level praise is the least effective of the four levels: task, process, self-regulation and self (Hattie & Timperley, 2007).

Module 2 turned this into message design. Good feedback answers where am I going, how am I going and where to next. It is elaborated, specific and in manageable units (Shute, 2008). Grades can pull attention away from comments, as Butler (1988) found in a single experiment, so it is worth separating them or requiring a response to the comment.

Module 3 showed that timing and form depend on the task and the learner. Errors followed by correction are often useful (Metcalfe, 2017), and guidance that helps novices can become redundant for more expert learners (Kalyuga et al., 2003).

Modules 4 and 5 shifted to the learner. Feedback literacy means appreciating feedback, making judgements, managing affect and taking action (Carless & Boud, 2018). Uptake has to be designed, through revision cycles and action plans. Peer feedback, self-assessment, rubrics and exemplars all build the learner's own judgement of quality, which Carless and Boud (2018) call making judgements.

Module 6 scaled these ideas up. Whole-class feedback addresses common errors once and frees time for action, and rule-based automated feedback turns known error patterns into targeted messages with a safe fallback.

The thread running through every module is the same: feedback is judged by what learners do with it.

## Revision guide

Answer each prompt from memory before checking your notes. Write your answers down.

- **Module 1:** Define feedback in Ramaprasad's sense. What are Sadler's three conditions? What fraction of interventions reduced performance in Kluger and DeNisi's review, and why might that happen? Name the four levels and give an example of each.
- **Module 2:** Write a comment that answers all three feedback questions for a piece of work you know. What is the difference between verification and elaborated feedback? What did Butler (1988) find, and why should you generalise it carefully?
- **Module 3:** When would you lean towards immediate feedback, and when towards some delay? What is the hypercorrection effect? How should feedback change as a learner gains expertise?
- **Module 4:** List the four features of feedback literacy. Name four barriers to uptake and a design fix for each. How does informational praise differ from self-level praise?
- **Module 5:** Design a structured peer feedback prompt. Calculate a calibration gap from three predictions and scores. Name two rubric pitfalls and two exemplar pitfalls.
- **Module 6:** Outline a whole-class feedback routine. Why must a rule-based system check correctness first and include a fallback?

**A spaced schedule:** do the prompts once today, again in three days, again after about a week, and again after about a month. Each time, spend most of your effort on the prompts you found hardest, and check your answers against the lessons. These gaps grow, which is a common choice, but whether expanding or equal gaps work better is contested; what matters most is spreading retrieval over several sessions.

## Recommended next courses

- [Spaced Practice Planning](#/course/spaced-practice-planning): build revision schedules that space retrieval and feedback over time.
- [Misconception Diagnosis](#/course/misconception-diagnosis): find the misunderstandings behind common errors, so your feedback rules target the right idea.
- [Evaluating Learning Interventions](#/course/evaluating-learning-interventions): judge whether a change to your feedback practice really worked.
- [Design an Evidence-Informed Lesson](#/course/design-an-evidence-informed-lesson): combine feedback with the other principles in this track.

For related tracks, browse the [Instructional Design track](#/courses?track=Instructional%20Design) and [Education & Learning Design](#/courses?school=education).`,
          keyTerms: [
            {
              term: "Uptake",
              definition: "Evidence that a learner has acted on feedback.",
            },
            {
              term: "Spaced revision",
              definition: "Revisiting material over several sessions with gaps between them, using retrieval rather than rereading.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the idea to its source",
            prompt: "Match each idea from the course to the source it comes from.",
            pairs: [
              ["Feedback is information used to alter a gap", "Ramaprasad (1983)"],
              [
                "Over one third of feedback interventions reduced performance",
                "Kluger & DeNisi (1996)",
              ],
              ["Task, process, self-regulation and self levels", "Hattie & Timperley (2007)"],
              [
                "Appreciating feedback, making judgements, managing affect, taking action",
                "Carless & Boud (2018)",
              ],
              [
                "Guidance that helps novices can become redundant for experts",
                "Kalyuga et al. (2003)",
              ],
            ],
            explain: "Each source contributes one core idea: the definition, the variability of effects, the four levels, feedback literacy and the expertise reversal effect.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A new trainer says: \"I give loads of feedback. I write detailed comments on every final assessment and always tell people they're doing brilliantly.\"",
              prompt: "Which response draws best on the whole course?",
              options: [
                "Keep the detailed final comments, and add a grade so that learners have a reason to open them",
                "Keep the praise, and make the final comments longer and more detailed so that each weakness is explained",
                "Ensure comments can be used before the course ends, and replace self-level praise with task-linked comments",
                "Record the same final comments as audio, so that learners hear the warmth behind the praise",
              ],
              answer: 2,
              feedback: [
                "A grade can draw attention away from comments, and there is still no later task to use them on.",
                "Longer comments after the course ends still cannot be acted on.",
                "Correct: feedback must be used, and self-level praise carries no task information.",
                "A change of form leaves both problems: no chance to act and praise about the person.",
              ],
              explain: "The course's central idea is use. Comments on final assessments may never be used, and self-level praise is the least effective level.",
            },
            {
              type: "single",
              prompt: "Which revision plan best follows the advice in this lesson?",
              options: [
                "Reread all the lessons twice tonight, so the material feels familiar before you move on",
                "Wait until just before you need the knowledge, then review all of the lessons in one long session",
                "Answer the prompts from memory today, then after three days, a week and a month, focusing on the hardest ones",
                "Highlight the key sentences in each lesson, using a different colour for each topic",
              ],
              answer: 2,
              feedback: [
                "Rereading feels fluent but is a weaker check of learning.",
                "Cramming is less durable than spaced retrieval.",
                "Correct: this combines retrieval with spacing.",
                "Highlighting is passive and gives little information about what you can recall.",
              ],
              explain: "Retrieval practice spread over several sessions with gaps is the approach recommended across this track. Whether the gaps should expand or stay equal is contested.",
            },
          ],
          takeaways: [
            "Feedback is judged by what learners do with it.",
            "Effective feedback is task-focused, specific, timely for the task and learner, and built into a cycle of action.",
            "Revise with retrieval prompts on a spaced schedule.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A teacher reads 28 science reports. Twenty pupils drew line graphs for data that should be shown as a bar chart. Three pupils have unrelated problems.",
            prompt: "Which approach makes best use of whole-class feedback?",
            options: [
              "Discuss the three unusual problems with the whole class, since rare errors are the most instructive ones",
              "Show an anonymised example, explain the right graph, have everyone redraw, and see the three privately",
              "Write the same comment on all twenty reports, so each pupil has their own written record of the error",
              "Give everyone a grade and move on, since the class will meet bar charts again later in the school year",
            ],
            answer: 1,
            feedback: [
              "Individual problems are better handled privately.",
              "Correct: address the common error once, require individual action and follow up individuals.",
              "This takes longer and doesn't guarantee pupils act.",
              "A grade carries no information about the error.",
            ],
            explain: "Whole-class feedback targets common errors, requires learners to act on their own work and handles individual needs separately.",
          },
          {
            type: "single",
            prompt: "For the item 3/5 + 1/2, which answer is an \"added across\" error?",
            options: ["4/10", "4/7", "3/10", "11/10"],
            answer: 1,
            feedback: [
              "4/10 keeps the numerators over the product of the denominators.",
              "Correct: 3 + 1 = 4 and 5 + 2 = 7.",
              "3/10 is the product of the two fractions.",
              "11/10 is the correct answer.",
            ],
            explain: "Adding across means adding numerators and denominators separately.",
          },
          {
            type: "order",
            prompt: "Put these checks in the order a rule-based feedback function should run them.",
            items: [
              "Parse the answer; if it is not a number or fraction the parser can read, use the generic message",
              "Check whether the answer is correct, including equivalent forms",
              "Check each known error pattern in turn",
              "If nothing matched, return the generic message",
            ],
            explain: "Validate input, check correctness first so right answers are never mislabelled, then try error patterns, then fall back safely.",
          },
          {
            type: "multi",
            prompt: "Which are good practices when designing automated feedback rules? Select all that apply.",
            options: [
              "Write messages that explain the error and give a next step",
              "Make rules as broad as possible so every wrong answer gets a targeted message",
              "Base rules on real wrong answers collected from learners",
              "Treat equivalent correct answers as correct unless the task is about simplifying",
              "Key each rule to a specific wrong number rather than to the error pattern",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: messages should be elaborated and actionable.",
              "Over-broad rules give confident but wrong messages; a generic fallback is safer.",
              "Correct: real data shows which errors are common.",
              "Correct: otherwise right answers get wrong messages.",
              "A rule tied to one number works for one item only. A rule tied to the error pattern, such as adding numerators and denominators, works across items.",
            ],
            explain: "Good rules are based on evidence, recognise correct answers, give actionable messages and fall back safely.",
          },
          {
            type: "fill",
            prompt: "In a rule-based feedback system, the safe message used when an answer matches no known pattern is called the ____ message.",
            accept: ["generic", "fallback", "generic fallback", "default"],
            explain: "A generic fallback message helps without making a wrong assumption about the cause.",
          },
          {
            type: "scenario",
            scenario: "An app's fraction rules have run for a term. The log shows that 15% of wrong answers to one item are 3/6 for 1/2 + 1/3, which matches none of the rules.",
            prompt: "What should the developer do?",
            options: [
              "Ignore it, because the generic fallback message already gives these learners some feedback",
              "Change the correct answer to 3/6, since so many learners are giving that answer",
              "Find out what misunderstanding 3/6 reflects and, if it is consistent, add a targeted rule",
              "Delete the item from the quiz, because learners clearly find it confusing",
            ],
            answer: 2,
            feedback: [
              "The generic message is a fallback, not a substitute for addressing a frequent error.",
              "3/6 is not the correct answer to 1/2 + 1/3.",
              "Correct: a new common error deserves its own rule once its cause is understood.",
              "The item is revealing a misunderstanding, which is useful.",
            ],
            explain: "Unmatched answers should be reviewed. When one becomes common, understand it and add a targeted rule.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Feedback audit, redesign and pilot",
    brief: `You will examine real feedback, redesign how you give or use it, and test whether the redesign changes what learners do.

Choose a setting you have access to: a class you teach, a course you run, a team you manage, a study group, or your own learning as the receiver of feedback. Collect at least 10 real feedback comments that you have **given** or **received** in that setting. Classify each comment by level (task, process, self-regulation, self) and by actionability. Use what you find to redesign the feedback approach. The redesign must include a **learner action step**, such as a revision, an action plan or a correction task. Then pilot it on a small scale and gather evidence of **uptake**: did learners act on the feedback?

**Ethics and privacy:** remove names and identifying details from every comment and piece of work you collect. If you use other people's work or responses, follow your organisation's rules and ask for permission where it is needed. Keep the pilot low-stakes: it should never disadvantage a learner.

You do not need a large sample or statistics. You do need an honest account of what you did, what happened, and how confident you can be about it.`,
    requirements: [
      "An anonymised set of at least 10 real feedback comments, each classified by level (task, process, self-regulation or self) and rated for actionability",
      "A short audit summary (about 200–300 words) describing patterns in the comments, such as the share at each level and how many contain a specific next step",
      "A redesigned feedback approach that answers where am I going, how am I going and where to next, and includes an explicit learner action step",
      "A pilot of the redesign with at least one group or learner, with a plan stating what evidence of uptake you will collect before you start",
      "A write-up of the pilot results that compares uptake evidence with your baseline (measured or a labelled estimate), labels your conclusions as well supported or tentative, and names at least two limitations",
    ],
    milestones: [
      {
        id: "collect-comments",
        title: "Collect and anonymise feedback comments",
        description: "Gather at least 10 real feedback comments from one setting: written comments on work, notes from conversations, automated messages or peer comments. Remove names and identifying details, and record the context of each (task type, stage of work, who gave it). Then choose a simple uptake measure and write it down, such as the share of learners whose next piece of work shows the change a comment asked for, or your own record of acting on feedback you received. You will use the same measure in the pilot. Take a baseline with it now, using the last task that received these comments. If you cannot find this out, write down your estimate and label it as an estimate. This takes about 75 minutes.",
        checks: [
          "At least 10 comments are recorded",
          "No comment contains a name or identifying detail",
          "Each comment has a short note on its context",
          "An uptake measure is written down, with a baseline figure or an estimate labelled as one",
        ],
      },
      {
        id: "classify-comments",
        title: "Classify by level and actionability",
        description: "Classify each comment as task, process, self-regulation or self level. Rate actionability on a simple scale, for example 0 (no next step), 1 (vague next step) or 2 (specific step the learner could start now). Note whether each comment includes feed up, feed back and feed forward. Summarise the patterns in 200 to 300 words. This takes about 60 minutes.",
        checks: [
          "Every comment has a level and an actionability rating",
          "The summary reports how many comments are at each level and how many are rated 2 for actionability",
          "At least one pattern is linked to a source from the course, such as Hattie and Timperley (2007)",
        ],
      },
      {
        id: "redesign-approach",
        title: "Redesign the feedback approach",
        description: "Using your audit, redesign how feedback is given or used in this setting. Write three or more example comments in the new style. Specify the learner action step, when it happens, and how much time learners get. Justify at least two design choices with ideas from the course, such as timing, form, grades and comments, or peer and self feedback. This takes about 90 minutes.",
        checks: [
          "The redesign includes a learner action step with a time and place to do it",
          "Example comments answer all three feedback questions and avoid self-level praise",
          "At least two choices are justified with reference to course ideas or sources",
        ],
      },
      {
        id: "run-pilot",
        title: "Pilot the redesign and gather uptake evidence",
        description: "Before starting, confirm the uptake measure you chose in the first milestone and write down what evidence you will collect for it. If the redesign needs a different measure, change it now and take or estimate the baseline again, so that the two figures can be compared. Run the redesign with at least one group or learner and collect that evidence. Count only your active time here: preparing materials, running the session and recording results. This takes about 100 minutes.",
        checks: [
          "The uptake measure was confirmed in writing before the pilot began, and it matches the baseline",
          "The redesign was used with at least one group or learner",
          "Uptake evidence was recorded for each learner or piece of work in the pilot",
        ],
      },
      {
        id: "evaluate-and-report",
        title: "Evaluate and report",
        description: "Compare the uptake evidence from the pilot with your baseline, and say if that baseline was an estimate. Label each conclusion as well supported or tentative. Name at least two limitations, such as a small sample, no comparison group, novelty or your own expectations. Finish with a decision: keep, adapt or drop the redesign, and what you would test next. This takes about 70 minutes.",
        checks: [
          "The report compares before and after uptake evidence",
          "Each conclusion is labelled as well supported or tentative",
          "At least two limitations and a next step are stated",
        ],
      },
    ],
    testCases: [
      {
        name: "Classification check",
        steps: "Pick three comments at random from your audit and classify them again without looking at your first classification. If possible, ask a colleague to classify them too.",
        expected: "Your second classification, or your colleague's, matches the first for at least two of the three comments; any disagreements are discussed in the report.",
      },
      {
        name: "Three-question check",
        steps: "Read each example comment in your redesign and mark where it answers where am I going, how am I going and where to next.",
        expected: "Every example comment answers all three questions, and none relies on self-level praise.",
      },
      {
        name: "Five-minute action check",
        steps: "Show one redesigned comment to a learner or colleague and ask them what they would do first.",
        expected: "They can describe a specific first step within a few seconds, without asking what the comment means.",
      },
      {
        name: "Uptake evidence check",
        steps: "Look at the evidence collected in the pilot and count how many learners, or pieces of work, show the planned change.",
        expected: "The count is reported in the write-up alongside the equivalent count, or best estimate, from before the redesign.",
      },
    ],
    rubric: [
      {
        criterion: "Audit quality",
        levels: {
          excellent: "At least 10 anonymised comments, accurately classified by level and actionability, with clear patterns summarised and linked to course sources.",
          proficient: "At least 10 comments classified with mostly accurate levels and ratings, and a summary of the main patterns.",
          developing: "Fewer than 10 comments, or classifications that are often inaccurate or missing, with little summary of patterns.",
        },
      },
      {
        criterion: "Redesign grounded in evidence",
        levels: {
          excellent: "The redesign responds directly to audit findings, and several choices are justified with accurately described course ideas, with contested ideas flagged as such.",
          proficient: "The redesign responds to the audit and at least two choices are justified with course ideas.",
          developing: "The redesign is generic or not linked to the audit, with little or inaccurate justification.",
        },
      },
      {
        criterion: "Learner action step",
        levels: {
          excellent: "A specific action step with time, place and a check that it happened, designed so that learners cannot skip it easily.",
          proficient: "A clear action step with time set aside for it.",
          developing: "The action step is vague, optional or missing.",
        },
      },
      {
        criterion: "Uptake evidence",
        levels: {
          excellent: "An uptake measure defined before the pilot, collected for every learner or piece of work, and compared with a baseline, with any estimate labelled.",
          proficient: "Uptake evidence collected and reported, with some comparison to the baseline.",
          developing: "Evidence is anecdotal, or the measure was chosen after seeing the results.",
        },
      },
      {
        criterion: "Honest evaluation",
        levels: {
          excellent: "Conclusions are labelled by strength, limitations are specific and realistic, and the decision about next steps follows from the evidence.",
          proficient: "Conclusions are reasonable and at least two limitations are named.",
          developing: "Conclusions overclaim, for example treating a small pilot as proof, or limitations are missing.",
        },
      },
    ],
    estimatedMinutes: 395,
    stretch: [
      "Run the pilot with two comparable groups, one using the redesign and one using your previous approach, and compare uptake",
      "Add a small rule-based automated feedback component for one common error you found in the audit",
      "Repeat the audit after four weeks to see whether your own feedback comments have shifted in level and actionability",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A trainer is comparing two plans for report feedback. Both give the same three task-linked comments. Plan A returns them the next day and asks learners to read them before next week. Plan B returns them three days later and sets 15 minutes to revise the report using them.",
        prompt: "Which plan is more likely to work, and why?",
        options: [
          "Plan A, because a faster return matters more than what learners then do with the comments",
          "Plan A, because learners who are asked to read comments closely will apply them later",
          "Plan B, because a set time to revise gives learners a clear chance to use the comments",
          "Plan B, because a delay of three days is what makes comments on a report stick",
        ],
        answer: 2,
        feedback: [
          "An early comment that nobody acts on still leaves the gap open.",
          "Reading does not guarantee use. Plan A gives no occasion to act and no check that anyone did.",
          "Correct: information becomes feedback when it is used, and Plan B builds that use in.",
          "No fixed delay suits every task. The difference that matters here is the time to revise.",
        ],
        explain: "Ramaprasad (1983) defines feedback by its use. Plan B is slower but gives learners time and a task in which to close the gap.",
      },
      {
        type: "single",
        prompt: "What did Kluger and DeNisi (1996) find about feedback interventions?",
        options: [
          "An average effect close to zero, because gains and losses across studies cancelled out",
          "A positive average effect, but over one third of interventions reduced performance",
          "A positive average effect, with gains of broadly similar size from study to study",
          "A positive average effect that came mainly from praise directed at the learner",
        ],
        answer: 1,
        feedback: [
          "The average effect was positive.",
          "Correct: the average was positive but effects varied widely.",
          "Effects varied widely, and over a third of interventions reduced performance.",
          "Feedback that draws attention to the self tended to be less effective, not more.",
        ],
        explain: "Kluger and DeNisi found feedback improved performance on average, with wide variation and over a third of interventions reducing performance.",
      },
      {
        type: "order",
        prompt: "Order these comments on a design project as task, process, self-regulation and self level.",
        items: [
          "\"The logo is unreadable at small sizes.\"",
          "\"You designed only at full size. Test each draft at the smallest size it will appear.\"",
          "\"What checklist could you use before showing a client a draft?\"",
          "\"You're such a creative person.\"",
        ],
        explain: "The comments move from judging the work (task), to a strategy (process), to self-checking (self-regulation), to the person (self).",
      },
      {
        type: "scenario",
        scenario: "A trainer's comment on a report reads: \"Good work overall, but could be better in places.\"",
        prompt: "Which rewrite best answers all three feedback questions?",
        options: [
          "\"A manager needs a clear recommendation. Yours is buried on page 4; move it to the first paragraph.\"",
          "\"7/10. See me after the session so we can go through your report and talk about the mark.\"",
          "\"Great job, you're a natural analyst! Keep doing exactly what you did here in your next report.\"",
          "\"Could be better in places, especially the structure and some of the wording. Try harder next time.\"",
        ],
        answer: 0,
        feedback: [
          "Correct: it states the goal, describes the current position and gives a specific next step.",
          "A score and an instruction give no goal or next step.",
          "This is self-level praise with no information about the work.",
          "This is vague and gives no actionable step.",
        ],
        explain: "Good feedback answers where am I going (feed up), how am I going (feed back) and where to next (feed forward).",
      },
      {
        type: "multi",
        prompt: "Which statements about Butler (1988) are accurate? Select all that apply.",
        options: [
          "It found grades alone and comments alone gave similar later performance",
          "It was a single experiment, so it should be generalised with care",
          "Comments alone sustained interest and performance better than grades alone",
          "Grades with comments did not do as well as comments alone",
        ],
        answers: [1, 2, 3],
        feedback: [
          "Comments alone led to higher later interest and performance than grades alone, so the two were not similar.",
          "Correct: one study is not a universal rule.",
          "Correct: this was the main finding.",
          "Correct: adding a grade did not give the best of both.",
        ],
        explain: "Butler's experiment favoured comments alone, but it is one study and should inform trials rather than blanket rules.",
      },
      {
        type: "scenario",
        scenario: "An online course for complete beginners in statistics gives feedback only at the end of each 30-question practice set, with no explanations.",
        prompt: "Which change is best supported by the course?",
        options: [
          "Give a short explanation after each item, so that beginners don't keep repeating the same error",
          "Keep feedback at the end of the set, and add a total score so learners can track progress",
          "Keep feedback at the end of the set, and ask learners to find their own errors unaided",
          "Delay feedback to the end of the unit, so that learners have longer to reflect on errors",
        ],
        answer: 0,
        feedback: [
          "Correct: novices benefit from early, elaborated feedback that stops errors being practised.",
          "A score says how many were wrong, not why, and errors are still repeated within the set.",
          "Beginners usually lack the knowledge to find their errors without guidance.",
          "Longer delay makes it harder to use the feedback.",
        ],
        explain: "Timing depends on the task and learner (Shute, 2008). For novices with errors that could be repeated, early elaborated feedback is a sound choice.",
      },
      {
        type: "single",
        prompt: "A senior engineer learns less from a training module's detailed step-by-step explanations than from a shorter version with prompts. Which idea explains this?",
        options: [
          "The hypercorrection effect",
          "The retrieval-based testing effect",
          "The expertise reversal effect",
          "Learning styles",
        ],
        answer: 2,
        feedback: [
          "Hypercorrection is about corrected high-confidence errors.",
          "The testing effect is about retrieval practice.",
          "Correct: guidance that helps novices can become redundant or harmful for experts.",
          "Learning styles is an unsupported idea and doesn't explain this.",
        ],
        explain: "Kalyuga et al. (2003) described how guidance useful to novices can become redundant for more knowledgeable learners.",
      },
      {
        type: "scenario",
        scenario: "A learner records four quizzes. She predicted 80, 50, 70 and 60 and scored 60, 70, 50 and 80. Her study app reports an average calibration gap of 0.",
        prompt: "What is the best advice to give her?",
        options: [
          "Trust the app's figure and keep planning revision from predictions, since they balance out",
          "Look at each quiz, since each prediction missed by 20, and test herself topic by topic",
          "Predict lower from now on, since two of her predictions were well above her scores",
          "Predict higher from now on, since her latest score was well above what she predicted",
        ],
        answer: 1,
        feedback: [
          "The misses in opposite directions cancel. No single prediction was close.",
          "Correct: the average shows no overall bias, while each judgement was far from the score.",
          "Two predictions were also well below her scores, so lowering all of them does not help.",
          "Two predictions were also well above her scores, and one quiz is a weak guide.",
        ],
        explain: "The gaps are +20, -20, +20 and -20. They average to 0 although each prediction was 20 marks out, so look at the individual differences.",
      },
      {
        type: "single",
        prompt: "Which of these is a feature of feedback literacy as described by Carless and Boud (2018)?",
        options: [
          "Memorising comments",
          "Accepting judgements",
          "Managing affect",
          "Collecting grades",
        ],
        answer: 2,
        feedback: [
          "Remembering a comment is not the same as using it. The feature is taking action.",
          "The feature is making judgements: learners build their own view of quality instead of only accepting the marker's.",
          "Correct: handling emotional responses is one of the four features.",
          "Grades are not one of the four features, and a grade alone does not show how to improve.",
        ],
        explain: "The four features are appreciating feedback, making judgements, managing affect and taking action.",
      },
      {
        type: "scenario",
        scenario: "A teacher writes on a pupil's story: \"You're such a talented writer, well done!\" The pupil's story has strong dialogue but an abrupt ending.",
        prompt: "Which rewrite keeps the warmth but follows the evidence on feedback levels?",
        options: [
          "\"The ending is weak and lets the rest of the story down. It needs more work before it is finished.\"",
          "\"Your dialogue sounds like real people. To fix the abrupt ending, show how the main character feels.\"",
          "\"You're a born author! I always look forward to reading your stories, and this one was no exception.\"",
          "\"Good, but the ending is abrupt, but overall a great story and a real pleasure to read. Well done!\"",
        ],
        answer: 1,
        feedback: [
          "This is critical but vague and gives no next step.",
          "Correct: it is warm, specific, task-linked and includes a next step.",
          "This is still self-level praise.",
          "This sandwich hides the main point and gives no action.",
        ],
        explain: "Informational praise names what is good in the work, and the next step makes the feedback usable.",
      },
      {
        type: "fill",
        prompt: "How closely a learner's judgement of their own performance matches their actual performance is called ____.",
        accept: ["calibration"],
        explain: "Calibration compares self-judgement with actual performance. Learners are often miscalibrated, partly because fluency feels like learning.",
      },
      {
        type: "scenario",
        scenario: "A rubric descriptor reads: \"Each paragraph opens with a claim.\" Many essays now meet it in every paragraph, yet their arguments are still weak.",
        prompt: "What should the teacher try next?",
        options: [
          "Drop the descriptor and judge argument from an overall impression of each essay",
          "Have learners compare strong and weak essays that both open paragraphs with claims",
          "Keep the descriptor and ask learners to tick it more carefully before they submit",
          "Give learners one model essay and ask them to follow its paragraphs one by one",
        ],
        answer: 1,
        feedback: [
          "An unstated impression gives learners less to compare their work with.",
          "Correct: the comparison shows what the descriptor misses about the quality of an argument.",
          "The essays already meet the descriptor, so ticking it more carefully changes nothing.",
          "A single model invites copying of surface features, which is the present problem.",
        ],
        explain: "An observable descriptor can be met without the quality it stands for. Analysing contrasting exemplars helps learners see the difference.",
      },
      {
        type: "scenario",
        scenario: "A maths app reads answers written with a slash. A learner types 1 as the answer to 1/2 + 1/2 and is told: \"Wrong. Rewrite both fractions with a common denominator.\"",
        prompt: "What should the developer fix first?",
        options: [
          "Read whole numbers and check the value is correct before any error message is chosen",
          "Reword the error message so that it sounds more encouraging to learners who see it",
          "Add a targeted rule for the answer 1 that asks learners to rewrite it as a fraction",
          "Show the generic message first and then run the correctness check on later attempts",
        ],
        answer: 0,
        feedback: [
          "Correct: the answer is right, so the app must recognise it before any error rule or fallback runs.",
          "A kinder tone still tells a learner with a right answer that it is wrong.",
          "This treats a correct value as an error, and the question did not ask for a particular form.",
          "Correctness has to be checked first, or right answers get error messages.",
        ],
        explain: "Check correctness first, including equivalent ways of writing the answer. A message about an error the learner did not make damages trust.",
      },
      {
        type: "short",
        prompt: "A colleague says: \"Feedback is the most powerful thing we can do, so I give as much as I can and always tell people they're doing brilliantly.\" In three or four sentences, explain what the research suggests and what you would advise.",
        modelAnswer: "Feedback helps on average, but its effects vary widely and over a third of interventions in Kluger and DeNisi's review reduced performance, so the amount matters less than the kind. Telling people they are brilliant is self-level praise, which carries no task information and tends to be the least effective level. I would advise fewer, specific comments that say where the work is going, how it is doing and what to do next, plus a chance for learners to act on them and a check that they did.",
        keyPoints: [
          "Notes the positive average but wide variation, including interventions that reduced performance",
          "Identifies \"you're brilliant\" as self-level praise with little value",
          "Recommends specific, task-focused comments with a next step",
          "Mentions building in an opportunity for learners to act on feedback",
        ],
      },
    ],
  },
};
