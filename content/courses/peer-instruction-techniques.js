export default {
  id: "peer-instruction-techniques",
  version: 1,
  status: "published",
  code: "DFA-0774",
  track: "Teaching & Facilitation",
  school: "education",
  title: "Peer Instruction Techniques",
  subtitle: "Use votes, ConcepTests and structured peer talk to surface thinking",
  summary: "Learn to run Peer Instruction and other structured peer formats well: write ConcepTests from real misconceptions, read vote distributions and decide what to do next, and design discussion so that reasoning, not confidence, wins.",
  description: `Putting learners in pairs and saying "discuss" is easy. Making that discussion change what people understand is not. Peer talk can spread a confident wrong answer as quickly as a correct one, and a group of four can quietly become one person working while three watch. This course is about the design and facilitation choices that make the difference.

This is a **Builder-level (intermediate)** course for people who already teach, train or mentor and are comfortable asking questions in a session. You will learn the Peer Instruction cycle developed by Eric Mazur at Harvard (question, individual vote, peer discussion, revote, explanation), how to read a vote distribution and decide whether to reteach, discuss or move on, and how to write ConcepTests whose wrong options come from real misconceptions. You will also use think-pair-share, jigsaw, criteria-based peer review and pair programming roles, and learn how to group learners, listen in while they talk, and stop status from deciding whose reasoning gets heard.

You will practise on cases from a wide range of settings: a university physics lecture, a coding bootcamp, a statistics evening class, a volunteer coding club, a writing workshop and workplace training. Lessons include worked teaching examples, common mistakes, scenario questions in which you judge the consequences of different facilitation choices, and exercises that ask you to write and revise your own questions. Module 5 includes a facilitation simulation that follows one class through three decisions.

In the capstone you **design and run a peer instruction sequence** of at least four ConcepTests with misconception-mapped distractors, record anonymous vote counts before and after discussion, document each decision you made and why, and write a reflective analysis with revised questions. If you have no class, you run it with at least four volunteers.`,
  level: "intermediate",
  audience: "Teachers, lecturers, bootcamp instructors, workplace trainers and peer mentors who already ask questions in their sessions and want peer discussion that reliably improves understanding.",
  updated: "2026-12",
  tags: [
    "peer instruction",
    "ConcepTests",
    "misconceptions",
    "think-pair-share",
    "jigsaw",
    "pair programming",
    "group discussion",
    "facilitation",
    "formative assessment",
  ],
  skills: [
    "Run the Peer Instruction cycle of question, individual vote, discussion, revote and explanation",
    "Read vote distributions and decide whether to reteach, discuss or move on",
    "Write ConcepTests whose distractors map to known misconceptions, and revise them from pilot data",
    "Choose and run structured peer formats: think-pair-share, jigsaw, criteria-based peer review and pair programming roles",
    "Form groups, listen in on discussion and counter status effects so that more learners' reasoning is heard",
    "Design individual accountability into peer activities to counter domination, social loafing and confident wrong answers",
  ],
  objectives: [
    "Explain the mechanisms by which peer discussion can improve understanding and identify the conditions under which it fails",
    "Run a complete Peer Instruction cycle, including a silent individual vote, peer discussion, a revote and an explanation of why wrong answers are wrong",
    "Interpret first and second vote distributions and justify a next step for each, treating percentage bands as a guide informed by research rather than as fixed rules",
    "Write at least four ConcepTests with distractors mapped to named misconceptions, and revise them using pilot evidence",
    "Select a structured peer format (think-pair-share, jigsaw, peer review or pair programming) that matches a learning goal, and plan its roles and timing",
    "Plan grouping and listening-in strategies that reduce status effects and make more learners' reasoning audible",
    "Design accountability measures for a peer activity and adapt it for a large or online group",
  ],
  prerequisites: {
    courses: ["asking-better-teaching-questions"],
    knowledge: [
      "Experience teaching, training or mentoring groups of learners, in any setting",
      "Comfortable asking questions in a session and responding to wrong answers",
      "Good knowledge of at least one subject you teach, including the mistakes learners commonly make in it",
    ],
  },
  resources: [
    {
      title: "Peer instruction (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Peer_instruction",
      note: "Overview of the method developed by Eric Mazur and its typical cycle",
    },
    {
      title: "Peer Instruction: Ten years of experience and results (Crouch and Mazur, 2001)",
      url: "https://doi.org/10.1119/1.1374249",
      note: "Source of the 35% to 70% finding on when discussion helps most, from Harvard physics lectures",
    },
    {
      title: "Why Peer Discussion Improves Student Performance on In-Class Concept Questions (Smith and colleagues, 2009)",
      url: "https://doi.org/10.1126/science.1165919",
      note: "A genetics course study: understanding improved even in groups where nobody first knew the answer",
    },
    {
      title: "Does Displaying the Class Results Affect Student Discussion during Peer Instruction? (Perez and colleagues, 2010)",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2879379/",
      note: "Free full text: seeing the class votes first made students more likely to switch to the most common answer",
    },
    {
      title: "Do Jigsaw classrooms improve learning outcomes? Five experiments and an internal meta-analysis (Stanczak and colleagues, 2022)",
      url: "https://hal.science/hal-03441734",
      note: "Five experiments with sixth-grade pupils that found no average learning gain from jigsaws",
    },
    {
      title: "Concept inventory (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Concept_inventory",
      note: "Research-based multiple-choice tests built from common misconceptions, a useful source of distractor ideas",
    },
    {
      title: "Building Skill With Practice (Carpentries Instructor Training)",
      url: "https://carpentries.github.io/instructor-training/02-practice-learning.html",
      note: "Formative assessment and multiple-choice questions with diagnostic power, from the volunteer instructor curriculum",
    },
    {
      title: "Collaborative Learning (Center for Teaching Innovation, Cornell University)",
      url: "https://teaching.cornell.edu/teaching-resources/active-collaborative-learning/collaborative-learning",
      note: "A university teaching centre's guide to structuring collaborative activities",
    },
    {
      title: "Using Group Projects Effectively (Eberly Center, Carnegie Mellon University)",
      url: "https://www.cmu.edu/teaching/designteach/design/instructionalstrategies/groupprojects/index.html",
      note: "Practical advice on group design, roles and individual accountability",
    },
    {
      title: "Think-pair-share (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Think-pair-share",
      note: "Background on the think-pair-share structure and its variants",
    },
    {
      title: "Jigsaw (teaching technique) (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Jigsaw_(teaching_technique)",
      note: "Background on the jigsaw structure and its origins",
    },
    {
      title: "Pair programming (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Pair_programming",
      note: "The driver and navigator roles and common variations",
    },
    {
      title: "Social loafing (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Social_loafing",
      note: "The tendency to put in less effort when individual contributions are hidden in a group",
    },
  ],
  glossary: [
    {
      term: "Peer Instruction",
      definition: "A teaching method developed by Eric Mazur at Harvard in which learners answer a conceptual question individually, discuss it with peers, answer again, and then hear an explanation.",
    },
    {
      term: "ConcepTest",
      definition: "A short multiple-choice question that targets one concept, requires reasoning rather than recall or calculation, and has wrong options based on common misconceptions.",
    },
    {
      term: "Distractor",
      definition: "A wrong option in a multiple-choice question. A good distractor is chosen because it matches a specific, common misconception.",
    },
    {
      term: "Misconception",
      definition: "A consistent, reasoned but incorrect idea that learners use to make sense of something, as opposed to a one-off slip.",
    },
    {
      term: "Misconception map",
      definition: "A table that links each option of a question to the reasoning that would lead a learner to choose it.",
    },
    {
      term: "Individual vote",
      definition: "The first answer in a Peer Instruction cycle, given silently and without discussion, so that every learner commits to their own thinking.",
    },
    {
      term: "Revote",
      definition: "The second answer in a Peer Instruction cycle, given individually after peer discussion.",
    },
    {
      term: "Vote distribution",
      definition: "How a group's answers are spread across the options of a question, usually recorded as counts per option.",
    },
    {
      term: "Simultaneous reveal",
      definition: "A voting routine in which everyone shows their answer at the same moment, so that nobody can copy or wait to see what others chose.",
    },
    {
      term: "Think-pair-share",
      definition: "A structure in which learners think alone, discuss with a partner, and then share with the wider group.",
    },
    {
      term: "Jigsaw",
      definition: "A structure in which each member of a home group becomes an expert on one piece of content in an expert group, then teaches it back to their home group.",
    },
    {
      term: "Driver and navigator",
      definition: "The two roles in pair programming: the driver types and handles the immediate detail; the navigator reviews, thinks ahead and talks through the approach.",
    },
    {
      term: "Criteria-based peer review",
      definition: "Peer feedback in which reviewers comment against stated criteria and point to evidence in the work, rather than giving general opinions.",
    },
    {
      term: "Status",
      definition: "Shared expectations in a group about whose contributions are competent and worth listening to, which can be based on perceived ability, confidence or social position rather than on the quality of the reasoning.",
    },
    {
      term: "Listening in",
      definition: "Circulating during peer discussion to hear how learners are reasoning, without taking over the conversation.",
    },
    {
      term: "Individual accountability",
      definition: "Designing a group activity so that each person must produce, explain or answer something themselves, so that their learning is visible.",
    },
    {
      term: "Social loafing",
      definition: "The tendency for some people to put in less effort when working in a group, especially when individual contributions cannot be seen.",
    },
    {
      term: "Confident wrong answer",
      definition: "An incorrect answer stated with certainty, which can persuade peers because confidence is mistaken for correctness.",
    },
    {
      term: "Formative assessment",
      definition: "Checking learners' understanding during learning in order to adjust teaching, rather than to grade them.",
    },
    {
      term: "Concept inventory",
      definition: "A research-developed multiple-choice test of conceptual understanding in a subject, with distractors based on documented misconceptions.",
    },
    {
      term: "Pilot",
      definition: "A trial run of a question or activity with a small group, used to find problems before it is used with a full class.",
    },
  ],
  modules: [
    {
      id: "why-peer-learning-works",
      title: "Why peer learning works and when it fails",
      summary: "The mechanisms that make peer discussion improve understanding, the ways it goes wrong, and how to decide when a peer activity is the right tool.",
      lessons: [
        {
          id: "what-peers-add",
          title: "What peers add to learning",
          objectives: [
            "Describe at least four mechanisms by which peer discussion can improve understanding",
            "Explain why committing to an answer before discussion matters",
            "Identify what peer discussion cannot supply on its own",
          ],
          body: `Peer learning is not the teacher stepping back and hoping. When it works, it does things that a clear explanation from you cannot do on its own. If you know which mechanisms are doing the work, you know what to protect when you design a peer activity.

## What happens in a good peer discussion

| Mechanism | What it looks like | Why it helps |
|---|---|---|
| Committing to an answer | Each learner decides on an answer before talking | A prediction gives learners a stake: they want to know whether they were right, and they notice when their reasoning fails |
| Explaining to someone else | "I picked C because the loop starts at 1, so..." | Putting reasoning into words exposes gaps that stay hidden while you think silently |
| Meeting a different answer | A partner who chose another option | Two plausible ideas in conflict force both people to check their reasoning instead of assuming it |
| A peer close to the difficulty | Someone who understood the idea last week | They remember what was confusing and use the words learners use, without the expert shortcuts that come from the curse of knowledge |
| Many people thinking at once | Fifteen pair conversations instead of one class discussion | Far more learners put their reasoning into words than in whole-class question and answer, where one person speaks at a time |

The last row is easy to underrate. In a room of 30, a whole-class question gives you one or two answers. Pair discussion gives every learner a turn at explaining.

## What peers cannot add

Peers cannot supply facts or conventions that nobody in the conversation has met. They can sometimes reason their way to an idea that none of them held at first. In a university genetics course, discussion improved understanding even in groups where nobody began with the right answer (Smith and colleagues, 2009). That is a research finding from one course, not a guarantee: two people who share a misconception can also make each other more certain of it. Peers also do not automatically follow the best argument: they may follow the most confident voice. Lesson 2 looks at these failures. For now, note that every mechanism in the table depends on two things: learners have **something to reason with**, and they have **a reason to listen** to each other.

## Worked example: percentages in an adult numeracy class

Grace teaches an evening numeracy class of 14 adults at a community college. Many are preparing for a qualification they need for work.

**First attempt.** She explains that if a price rises by 10% and then falls by 10%, it ends up lower, because the second 10% is taken from a bigger number. Learners nod. In the homework, half of them still write that the price ends up the same.

**Second attempt, the next week.**

1. **She poses a question with options.** "A jacket costs 80 pounds. The price goes up 10%, then the new price goes down 10%. Is the final price (A) more than 80 pounds, (B) less than 80 pounds, or (C) exactly 80 pounds?"
2. **Everyone commits silently.** Each learner writes a letter on a mini-whiteboard and holds it up on her count of three. She counts: 2 chose A, 4 chose B, 8 chose C.
3. **She sets up the discussion.** "Find someone who wrote a different letter from you and try to convince them. You need a reason, not just the answer."
4. **She listens in.** Dev, who chose B, says, "Do it with real money. 80 goes up 8 to 88. Then 10% of 88 is 8.80, so you get 79.20." His partner says, "Oh, the second 10% is of a different number."
5. **She takes a revote.** Now 11 choose B, 2 choose C and 1 chooses A.
6. **She explains, starting from the wrong answer.** She asks Dev to show his method, then names why C was tempting: "Up 10% and down 10% look as if they cancel. They would only cancel if both were 10% of the same amount."

What changed was not the content. It was commitment, a conflict between two answers, a peer's concrete method expressed in learners' own words, and an explanation that dealt with the wrong answer directly.

:::key The teacher's work moves, it does not disappear
In peer learning you spend less time talking and more time choosing the question, deciding who talks to whom, listening, and explaining what the discussion revealed.
:::

## Common mistakes

- **Misconception: "Peer learning means the teacher does less."** Remove the question design, the grouping and the final explanation, and what is left is chat. The quality of a peer activity is mostly decided before it starts.
- **Discussing before committing.** If learners talk before choosing an answer, the first person to speak often sets the answer for both, and the conflict that drives the discussion never happens.
- **Assuming more talk means more learning.** A noisy room shows engagement, not understanding. You need evidence such as a revote or an explanation.

## Where this applies

A team lead onboarding three new engineers can use the same moves. Instead of walking through the deployment pipeline, ask each new starter to predict, privately, which stage would stop a release if a unit test failed. Then let them compare predictions, argue it out, and check against the real pipeline together.`,
          keyTerms: [
            {
              term: "Commitment",
              definition: "Choosing and recording your own answer before discussion, which gives you a stake in finding out whether it is right.",
            },
            {
              term: "Cognitive conflict",
              definition: "The tension a learner feels when another plausible answer clashes with theirs, which prompts them to re-examine their reasoning.",
            },
            {
              term: "Peer discussion",
              definition: "Structured talk between learners about a question or task, intended to make their reasoning visible and testable.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Analyse a peer learning experience",
            prompt: `Think of one time when discussing something with other learners helped you or your learners understand it, and one time when it did not. You can draw on your own experience as a learner or as a teacher.

1. Describe each situation briefly: who was there, what the task was, and how the discussion was set up.
2. For the one that worked, name which mechanisms from the lesson's table were at work.
3. For the one that did not work, name which mechanism was missing or blocked, and why.
4. Write one specific change to the setup of the second situation that would have protected the missing mechanism.`,
            guidance: `**What a strong answer contains**

- Two concrete situations with enough detail to analyse: the task, the group size, and how the discussion started.
- Correct use of the mechanisms (commitment, explaining, meeting a different answer, a peer close to the difficulty, many people thinking at once), linked to things that actually happened rather than listed in general.
- A diagnosis of the failed case that points to the design (for example, "nobody had committed to an answer, so we all agreed with the first speaker"), not to the learners' personalities.
- A change that is specific and could be done next time, such as "each person writes an answer before the group talks".

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Both cases are concrete; at least two mechanisms are correctly linked to events; the failure is traced to a design cause; the change directly protects the missing mechanism |
| Developing | Cases are described, but the mechanisms are listed without evidence, or the failure is blamed on the learners |
| Not yet | Only one case, or no link between what happened and why |

**Sample answer outline**

- Worked: a university study group predicting the output of a recursive function. Everyone wrote an answer first; two of us disagreed; explaining our traces showed I had skipped the base case. Mechanisms: commitment, meeting a different answer, explaining.
- Did not work: a team retrospective where the manager asked, "What went wrong this sprint?" The most senior engineer spoke first and everyone agreed. Missing: individual commitment, and a reason to listen to quieter people.
- Change: everyone writes two issues on sticky notes silently before anyone speaks, and the notes are read out before discussion.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "You teach a Year 9 science class. You ask, \"If you drop a heavy ball and a light ball of the same size from the same height, ignoring air resistance, which lands first?\" and immediately say, \"Talk to your partner about it.\" After two minutes, almost every pair says the heavy ball lands first.",
              prompt: "What is the most likely reason the discussion did not shift the misconception, and the best change for next time?",
              options: [
                "Year 9 learners are too young to argue a physics idea through; next time, explain the answer directly and then check it",
                "Two minutes was too short for the reasoning to develop; next time, give five minutes so that pairs can get further",
                "The question was too easy to need discussion; next time, ask a harder question that brings in air resistance",
                "Nobody committed first, so pairs followed whoever spoke; next time, have everyone vote silently first",
              ],
              answer: 3,
              feedback: [
                "Peer discussion is used successfully with learners of all ages. Explaining and checking may get the right words repeated, but it skips the reasoning that discussion could have exposed.",
                "More time with the same setup gives pairs longer to agree with each other. Without a conflict between answers, extra minutes rarely change minds.",
                "The question is far from easy for most learners, because the misconception is widespread. A harder question would add load without fixing the setup problem.",
                "This is the most likely cause. Without commitment, pairs agree with whoever speaks first, so there is no visible disagreement to resolve. A silent vote first shows you what each learner thinks. If answers split, you can pair learners who disagree. If nearly everyone chose the heavy ball, you know to give a hint or a demonstration before discussion.",
              ],
              explain: "Committing to an answer before talking creates the stake and the visible disagreement that make peer discussion productive. Without it, pairs tend to converge on the first or most confident answer.",
            },
            {
              type: "multi",
              prompt: "Which of these are mechanisms by which peer discussion can improve understanding? Select all that apply.",
              options: [
                "Putting reasoning into words exposes gaps that stay hidden while thinking silently",
                "Partners who agree quickly confirm each other, and that shared confidence makes the idea stick",
                "Discussion makes an explanation from the teacher unnecessary, since pairs can correct each other",
                "Many learners explain their reasoning at the same time instead of one at a time",
              ],
              answers: [0, 3],
              feedback: [
                "Yes. Explaining aloud is one of the main ways learners discover that their reasoning has a hole in it.",
                "No. Quick agreement can lock in a shared error. Confidence is not understanding, and fast consensus is a warning sign rather than a mechanism of learning.",
                "No. Some learners stay wrong, and others switch for weak reasons, so your explanation still matters after a good discussion.",
                "Yes. Pair discussion multiplies the number of people explaining at once compared with whole-class question and answer.",
              ],
              explain: "Peer discussion works through commitment, explanation, conflict between answers, near-peer explaining and scale. It does not replace your explanation, and quick agreement is not itself a way of learning.",
            },
          ],
          takeaways: [
            "Peer discussion helps through commitment, explaining aloud, conflict between answers, near-peer explanations and many people thinking at once.",
            "Learners need something to reason with and a reason to listen; without these, discussion becomes agreement with the loudest voice.",
            "The teacher's work moves to choosing the question, designing who talks to whom, listening in and explaining afterwards.",
          ],
        },
        {
          id: "when-peer-learning-fails",
          title: "When peer learning fails",
          objectives: [
            "Recognise the common failure modes of peer discussion from what you see and hear in the room",
            "Trace each failure mode to a likely design cause",
            "Redesign a failing peer activity so that it protects individual thinking",
          ],
          body: `Peer discussion fails in recognisable ways. The useful habit is to treat each failure as information about the design, not as a judgement about the learners. "This group just won't discuss" is rarely the whole story.

## The common failure modes

| Failure mode | What you see or hear | Likely design cause |
|---|---|---|
| One person dominates | One voice for most of the time; others nod or look at their screens | Group too large; no individual thinking first; no roles or turn-taking; a status difference nobody has addressed |
| A confident wrong answer spreads | The revote moves towards a wrong option; pairs report "they explained it really well" | Learners were asked to agree on an answer, not to test reasons; the explanation phase did not deal with the wrong answer |
| Social loafing | One person writes while others wait; reports begin "we think" but only one person can explain | Only a group product is checked, so individual effort is invisible |
| Shared misconception | Both partners chose the same wrong answer and finish quickly, more certain than before | Learners paired with people who agree; no reason to doubt |
| Nothing to discuss | Pairs finish in 20 seconds, or sit in silence | The question was recall, too easy, or too hard to reason about with what learners know |
| Arguing about wording | "It depends what they mean by..." | The question is ambiguous |

**Social loafing** is the name for the tendency of some people to put in less effort in a group, especially when their individual contribution cannot be seen. It is not laziness as a character trait. People do it most when the design hides who did what.

:::warning Confidence is not evidence
Learners, like adults everywhere, tend to treat confident speakers as more likely to be right. In a peer discussion, this means that a fluent, certain wrong explanation can beat a hesitant correct one. Your design has to make reasons, not confidence, the currency.
:::

## Worked example: security awareness training

Malik runs a 90-minute security awareness session for 36 staff at a logistics company. Staff sit at six tables of six.

**What he did.** He shows four links on a slide and asks each table to discuss for ten minutes which ones are safe to click, then report back. At one table, a senior developer says straight away, "Look for the padlock. If it's https, it's safe." The others nod and the table reports, "Only click links with the padlock." Two other tables report the same rule. Malik corrects it in one sentence and moves on. A follow-up phishing test a month later shows the padlock belief is still common.

**Diagnosis.**

1. Nobody thought alone first, so the first confident answer set the table's view.
2. Tables of six left most people as listeners.
3. The task asked for a group verdict, not for reasons, so nobody had to test the padlock rule.
4. The status of a senior developer made disagreement unlikely.
5. The correction said what was right but did not explain why the padlock rule is wrong.

**Redesign.**

1. He shows one link that uses https but has a misspelled company domain, and asks: "Is this link safe to click? A: yes, it starts with https; B: no, check the domain; C: can't tell without opening it." Everyone votes on a phone poll before any talk.
2. Discussion happens in pairs at each table: "Find someone who voted differently. Give a reason, not a rule."
3. After the revote, he explains that https, which some browsers show as a padlock, means the connection is encrypted, not that the site is trustworthy. In 2023 Google announced that Chrome would replace its padlock because people misread it in this way. Attackers can get certificates for their own lookalike domains.
4. He asks two random people to say in their own words what https does and does not tell you.

## Common mistakes

- **Blaming the group.** Most failure modes come from design choices: group size, the task, the absence of individual thinking, or what gets checked at the end.
- **Misconception: "If they're talking, they're learning."** The volume of talk tells you about engagement. Whether it is the right talk only shows when you listen in or check individual answers afterwards.
- **Correcting without explaining.** If a wrong answer spread, saying "actually, it's B" leaves the wrong reasoning intact. Name why the wrong answer was attractive and where it fails.

## Where this applies

These failure modes appear wherever groups discuss: a seminar, a bootcamp stand-up, a volunteer training evening, a remote team workshop. Module 5 covers how to facilitate around them in the moment, and Module 6 covers designing accountability in from the start.`,
          keyTerms: [
            {
              term: "Failure mode",
              definition: "A recognisable way in which an activity goes wrong, such as domination or a confident wrong answer spreading.",
            },
            {
              term: "Social loafing",
              definition: "The tendency for some people to put in less effort in a group, especially when individual contributions are invisible.",
            },
            {
              term: "Shared misconception",
              definition: "A wrong idea held by everyone in a group, which discussion can strengthen rather than correct.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Name the failure mode",
            prompt: "Each observation comes from a peer activity that is not working. Sort each one into the failure mode it most clearly shows.",
            categories: [
              "One person dominates",
              "Confident wrong answer spreads",
              "Social loafing",
              "Nothing to discuss",
            ],
            items: [
              {
                text: "In a group of five, one learner speaks for almost all of the six minutes while the others nod",
                category: "One person dominates",
              },
              {
                text: "A quiet learner starts to disagree, is talked over, and stops",
                category: "One person dominates",
              },
              {
                text: "On the revote, many learners switch from the correct answer to a wrong one, saying their partner \"explained it really well\"",
                category: "Confident wrong answer spreads",
              },
              {
                text: "A table reports a rule that one member stated with certainty, and nobody can say why it is true",
                category: "Confident wrong answer spreads",
              },
              {
                text: "In a group poster task, one person writes everything while two others check their phones",
                category: "Social loafing",
              },
              {
                text: "When asked individually, only one member of a group can explain the group's answer",
                category: "Social loafing",
              },
              {
                text: "Every pair agrees within 20 seconds because the question asked for a definition from last week's slides",
                category: "Nothing to discuss",
              },
              {
                text: "Pairs sit silently because nobody has met the idea before and there is nothing to reason from",
                category: "Nothing to discuss",
              },
            ],
            explain: "Domination shows up as unequal airtime. A spreading wrong answer shows up as movement towards a wrong option justified by how convincing someone sounded. Social loafing shows up when individual contributions or understanding are uneven behind a group product. Nothing to discuss shows up as instant agreement or silence, and usually means the question was recall, too easy, or beyond what learners can reason about yet.",
          },
          check: [
            {
              type: "scenario",
              scenario: "In a university statistics tutorial of 20 students, you run a vote on whether a correlation of 0.9 between ice cream sales and drowning means ice cream causes drowning. First vote: 12 correct, 8 wrong. After discussion, the revote is 9 correct, 11 wrong. Listening in, you heard a confident student telling two neighbours, \"Strong correlation means causation, that's the whole point of it.\"",
              prompt: "What is the best next step?",
              options: [
                "Tell the class that the confident student's statement was wrong, then give the correct definition of correlation",
                "Run a second round of discussion with the same pairs, to see whether the vote swings back once the first excitement has passed",
                "Reveal that the correct answer won the first vote and move on, since most students knew it before the discussion confused them",
                "Hold the answer, hear a reason from each side, explain how hot weather drives both, then ask a new question",
              ],
              answer: 3,
              feedback: [
                "Singling out one student publicly may embarrass them and discourage others from offering reasoning. A definition alone also does not explain why the confident claim is wrong.",
                "Another round with the same pairs gives the confident student more time to persuade. Without new input or a change in who talks to whom, the vote is unlikely to swing back.",
                "The revote shows that several students who were right have now been persuaded otherwise. Moving on leaves them with the wrong idea, and with the lesson that confident claims win.",
                "This treats the swing as information. Hearing both reasons makes the wrong reasoning explicit, your explanation of the third factor can target it, and a new question checks whether the explanation worked. Students are more likely to leave with the right idea and a reason for it.",
              ],
              explain: "When a revote moves towards a wrong answer, a confident wrong argument has probably spread. Surface the competing reasons, explain why the wrong one fails, and check again with a fresh question.",
            },
            {
              type: "single",
              prompt: "A trainer notices that in group tasks, one person in each group usually does the writing while the others drift. Which change most directly targets the cause?",
              options: [
                "Tell the groups at the start that everyone is expected to contribute, and remind them halfway through",
                "Give the groups more time so that the slower members can catch up with the writer",
                "Have each person write an answer first, so that effort is visible, and call on members at random",
                "Make the groups larger, with more people sharing the writing",
              ],
              answer: 2,
              feedback: [
                "Reminders state the expectation but do not change what is checked, so the incentive to drift stays the same.",
                "More time does not change who is doing the work; the others can keep waiting for the writer, so it often just lengthens the drift.",
                "Correct. Individual answers make each person's contribution visible, and random reporting means anyone may have to explain, which removes the hiding place that social loafing depends on.",
                "Larger groups make individual effort harder to see, which usually makes social loafing worse.",
              ],
              explain: "Social loafing thrives when individual contributions are invisible. Individual work before group work, plus random reporting, makes each person's thinking visible.",
            },
            {
              type: "fill",
              prompt: "The tendency for some people to put in less effort in a group, especially when their individual contribution cannot be seen, is called social ____.",
              accept: ["loafing", "social loafing"],
              explain: "Social loafing is a design problem as much as a motivation problem: it is most common when only a group product is checked.",
            },
          ],
          takeaways: [
            "Common failure modes are domination, confident wrong answers spreading, social loafing, shared misconceptions, nothing to discuss, and arguing about wording.",
            "Most failures trace back to design: group size, the task, missing individual thinking, or what gets checked.",
            "Confidence persuades, so design discussion around reasons and explain why wrong answers are wrong.",
          ],
        },
        {
          id: "choosing-peer-instruction",
          title: "Choosing when to use peer instruction",
          objectives: [
            "Judge whether a topic suits peer discussion, using the goal, the misconceptions and the learners' prior knowledge",
            "Match a learning goal to a suitable peer format",
            "Plan where in a session a peer activity will give the most value for its time",
          ],
          body: `Peer instruction takes time. A full cycle of question, vote, discussion, revote and explanation usually takes several minutes, so you can only fit a few into a session. That makes choosing where to use it a real planning decision.

## Three questions to ask about a topic

1. **Is the goal understanding or reasoning, rather than new facts?** Learners cannot reason their way to the name of a function or the date of a treaty. They can reason about why a loop runs nine times or why a price that rises and falls by 10% ends up lower.
2. **Is there a known misconception or a genuine choice between plausible answers?** Discussion needs a disagreement worth resolving. If almost nobody would get it wrong, there is little to talk about.
3. **Do learners have something to reason with?** They need enough prior knowledge, from a short explanation, a reading or earlier lessons, to build an argument. Without it, discussion is guessing.

If the answer to all three is yes, peer instruction is a strong candidate. If not, another approach will usually use the time better.

## Matching goals to formats

Peer Instruction is one member of a family of structured peer formats. Module 4 covers the others in depth.

| Your goal | A format that fits |
|---|---|
| Learners hold a common misconception about one concept | Peer Instruction with a ConcepTest |
| You want many ideas or interpretations on an open question | Think-pair-share |
| There is a lot of content and each part can be learned separately | Jigsaw |
| Learners need to improve a draft or product against a standard | Criteria-based peer review |
| Learners need to build or debug something together | Pair programming or paired problem solving with roles |

## Worked example: planning a bootcamp week

Amara is the lead instructor on week three of a 12-week web development bootcamp. The week covers JavaScript arrays and asynchronous code. She has five topics and room for about four peer instruction cycles a day. She works through her list.

1. **Array method names** (map, filter, reduce). The goal is knowing what exists. There is nothing to reason about yet. **Decision:** a short demonstration and a reference sheet.
2. **What map returns compared with forEach.** There is a common misconception that both return a new array. Learners have used both. **Decision:** a ConcepTest: "What does this code log?" with options based on that misconception.
3. **Changing an array declared with const.** Many learners believe const makes an array unchangeable, so push must fail. They know enough to reason about it. **Decision:** a ConcepTest.
4. **The order of console.log calls around setTimeout with a delay of 0.** Learners often predict that a zero delay means the callback runs immediately. **Decision:** a ConcepTest, but only after a short explanation of the event loop, so learners have something to reason with.
5. **Setting up the project's build tooling.** This is procedural and specific to their tools. **Decision:** follow-along, then pair programming with driver and navigator roles.

Amara ends up with three ConcepTests in the week's key places, rather than one per topic, and protects time for discussion on the ideas that matter most.

:::tip Put peer instruction where misconceptions live
If you are unsure where to use it, ask: "Where do my learners usually go wrong in a way that feels reasonable to them?" That is where discussion between people with different answers pays off.
:::

## Common mistakes

- **Using peer instruction for everything.** Discussion time spent on facts or trivial questions takes time away from the ideas that need it, and learners learn that the votes do not matter.
- **Starting cold.** If learners have no prior knowledge to reason with, discussion turns into guessing. Give a short input or a reading first.
- **Misconception: "Peer Instruction only works in big university lectures."** It was developed in large physics lectures, but the cycle works with small groups, in workplaces and in schools. What changes with size is how you collect votes and listen in, not whether the idea works.

## Where this applies

A volunteer leading a library's digital skills sessions might decide that "what the padlock symbol means" deserves a vote and discussion, while "where the settings menu is" does not. Workplace trainers, school teachers and mentors make the same judgement whenever they plan a session.`,
          keyTerms: [
            {
              term: "Structured peer format",
              definition: "A peer activity with defined steps, roles or products, such as Peer Instruction, think-pair-share or jigsaw.",
            },
            {
              term: "Prior knowledge",
              definition: "What learners already know or can do, which gives them something to reason with during discussion.",
            },
            {
              term: "Fit",
              definition: "How well a teaching approach matches a particular goal, topic and group of learners.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Find the peer instruction moments in your next session",
            prompt: `Take a session you will teach soon, or one you taught recently.

1. List the main topics or ideas in the session (four to eight is typical).
2. For each, answer the three questions from the lesson: is it about understanding or reasoning, is there a known misconception or genuine choice, and do learners have something to reason with?
3. Choose the two topics that most deserve a peer instruction cycle, and say why.
4. Choose one topic that should **not** get one, and say what you will do instead.
5. Name the misconception you expect for each of your two chosen topics, in the words a learner would use.`,
            guidance: `**What a strong answer contains**

- A real session with specific topics, not "the basics" or "the main ideas".
- Each topic assessed against all three questions, with short reasons.
- Two chosen topics that clearly involve reasoning and a known misconception, with a note on what prior knowledge learners will have by that point.
- One rejected topic with a sensible alternative, such as a demonstration, a reference sheet or practice.
- Misconceptions written as a learner would say them ("const means you can't change it"), not as labels ("const confusion").

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Every topic is assessed on all three questions; chosen topics involve reasoning and a named misconception; prior knowledge is planned; the rejected topic has a fitting alternative |
| Developing | Topics are chosen on interest or difficulty alone; misconceptions are vague labels |
| Not yet | No analysis of topics, or peer instruction is planned for everything |

**Sample answer outline (a workplace Excel course)**

- Topics: entering formulas; relative and absolute references; SUM and AVERAGE; sorting; VLOOKUP exact and approximate match; charts.
- Chosen: absolute references ("the dollar sign is for currency"), and approximate match in VLOOKUP ("leaving off the last argument still finds the exact value").
- Prior knowledge: both come after learners have written and copied simple formulas.
- Rejected: where the sort button is. Instead, a quick demonstration and practice.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "You run a one-day introduction to Python for research staff. A colleague suggests a peer instruction cycle at the very start of the day on \"What is the output of print(type(3/2))?\", before anyone has written any Python.",
              prompt: "What is the best response to the suggestion?",
              options: [
                "Keep the question but move it to after a short introduction to numbers and types, when learners can reason about it",
                "Drop the question entirely and choose a conceptual question instead of one about a program's output",
                "Use it at the start but skip the vote, going straight to group discussion so that nobody feels exposed",
                "Use it at the start as planned, because a hard question at the opening will motivate learners to listen",
              ],
              answer: 0,
              feedback: [
                "This keeps a good question and fixes the timing. After a short introduction, learners have something to reason with, the vote will show real disagreement, and discussion will be about reasons rather than guesses.",
                "Predicting output is often an excellent ConcepTest format in programming, because it requires reasoning about how code behaves. The problem here is timing, not the type of question.",
                "Skipping the vote removes commitment, and a simultaneous or anonymous vote already protects people from exposure. The timing problem also remains: learners still have nothing to reason with.",
                "With no Python experience, most learners can only guess. The vote will mostly reflect familiarity with other languages, and discussion will have little to work with, which can be discouraging on day one.",
              ],
              explain: "Peer instruction needs learners to have something to reason with. A good question used too early becomes a guessing game; the same question after a short input produces productive disagreement.",
            },
            {
              type: "single",
              prompt: "Which topic is the strongest candidate for a peer instruction cycle?",
              options: [
                "The keyboard shortcut for saving a file, in a class of new users who keep losing their work",
                "The date when a company's new expenses policy starts, which staff often get wrong",
                "The names of the seven layers of a networking model, before learners have met any of them",
                "Whether one extreme value moves the mean or the median more, just after learners meet both",
              ],
              answer: 3,
              feedback: [
                "This is a fact to look up or practise, however useful it is. There is nothing to reason about, so discussion would add nothing.",
                "This is information to communicate, not a concept to reason about. Getting it wrong is a memory problem, not a misconception.",
                "These are names to learn, and learners have nothing to reason with yet. Discussion would be guessing.",
                "Correct. Learners can reason about it from what they know, and a common belief (that the median moves as much as the mean) makes the vote likely to split.",
              ],
              explain: "Strong candidates involve reasoning, have a known misconception or genuine choice, and come after learners have enough prior knowledge to argue from.",
            },
          ],
          takeaways: [
            "Use peer instruction where the goal is reasoning, there is a known misconception or genuine choice, and learners have something to reason with.",
            "Match the format to the goal: ConcepTests for misconceptions, think-pair-share for open questions, jigsaw for divisible content, peer review for improving work, pair programming for building together.",
            "Spend scarce cycles on the ideas where learners most often go wrong in ways that seem reasonable to them.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "At a volunteer coding club, you ask a mixed group of 12- to 15-year-olds to discuss in fours: \"Which loop will print the numbers 1 to 10?\" with four code options on the board. After three minutes, each group reports an answer. Every group gives the same wrong answer, and when you ask why, each group's reporter says, \"Jordan said so,\" or names their group's oldest member.",
            prompt: "What is the most useful change to make for the next question?",
            options: [
              "Ask the groups to discuss for longer, so that younger members have time to build up the confidence to speak",
              "Have everyone choose silently on a count of three, then pair people who chose differently",
              "Put all the oldest members together in one group, away from the younger ones",
              "Skip discussion and explain the correct loop yourself, since the groups were all wrong anyway",
            ],
            answer: 1,
            feedback: [
              "Extra time without individual commitment usually gives the dominant member longer to persuade. The deference has already happened.",
              "This protects individual thinking and makes disagreement visible. Younger members commit before the oldest speaks, and pairs who chose differently have to exchange reasons rather than defer to one person.",
              "This removes one source of status but creates new ones within each group, and it does nothing to make learners commit or give reasons. It may also feel like a public sorting by age.",
              "Explaining may fix this question, but the next discussion will fail in the same way. You also lose the chance to see what each learner actually thinks.",
            ],
            explain: "When answers trace back to one person, the design has let status decide. A silent individual vote, pairs who disagree, and a requirement for reasons put individual reasoning first.",
          },
          {
            type: "scenario",
            scenario: "A workplace trainer runs a two-hour session on a new customer database. She plans a peer discussion question for every one of the twelve screens: \"Discuss with your neighbour: which button do you press to add a new customer?\" Halfway through, participants are restless and several are answering their email.",
            prompt: "What is the best diagnosis and fix?",
            options: [
              "The questions are recall, so demonstrate the screens and save discussion for one or two judgement calls",
              "Participants are not used to peer discussion; tell them at the start why it matters and how it helps them learn",
              "The questions are too easy to hold attention; make each one about a more obscure button or setting",
              "The pairs have gone stale; ask everyone to change seats halfway through so that the conversations stay fresh",
            ],
            answer: 0,
            feedback: [
              "This matches the format to the goal. Locating buttons is procedural and is best learned by doing, with demonstration and practice. A genuine judgement call, such as which record to update when duplicates appear, has plausible competing answers and gives pairs something real to discuss.",
              "Explaining the purpose cannot make recall questions worth discussing. Participants are reacting sensibly to a task with nothing to reason about.",
              "Obscure buttons are still recall. The questions become harder without becoming more discussable.",
              "New partners face the same empty task, so the conversations will not stay fresh for long. The problem is the question, not the pairing.",
            ],
            explain: "Peer discussion pays off where there is something to reason about and a plausible disagreement. Using it for facts on a screen wastes time and teaches learners that discussion does not matter.",
          },
          {
            type: "multi",
            prompt: "A colleague's peer discussion activity keeps failing. Which of these are design causes that could explain it? Select all that apply.",
            options: [
              "The question has one clearly correct answer",
              "Learners are paired with someone who chose a different answer",
              "Only the group's final poster is checked, never individual understanding",
              "Learners discuss before anyone has committed to an answer",
            ],
            answers: [2, 3],
            feedback: [
              "No. A clear correct answer is normal and useful for a ConcepTest; what matters is whether the wrong answers are plausible enough to discuss.",
              "No. Pairing people who chose differently builds disagreement into the conversation; it is a remedy for failing discussion, not a cause.",
              "Yes. If only the group product is checked, individual effort and understanding are invisible, which invites social loafing.",
              "Yes. Without commitment, the first or most confident speaker tends to set the answer.",
            ],
            explain: "Missing commitment and checks that only look at group products are common design causes of failure. Having one correct answer, or pairing people who disagree, is not a problem in itself.",
          },
          {
            type: "order",
            prompt: "Put these steps in the order that makes peer discussion most likely to be productive.",
            items: [
              "Give a short input so that learners have something to reason with",
              "Pose a question with a known misconception behind its wrong answers",
              "Each learner commits to an answer silently",
              "Learners discuss with someone who chose differently, giving reasons",
              "Learners answer again individually",
              "You explain why the right answer is right and why the wrong answers are tempting",
            ],
            explain: "Prior knowledge comes first so that reasoning is possible. The question and silent commitment create a stake and visible disagreement. Discussion with someone who disagrees forces reasons. The individual revote shows what changed, and the explanation deals with the wrong reasoning directly.",
          },
          {
            type: "fill",
            prompt: "Choosing and recording your own answer before discussing it with others is called ____, and it gives learners a stake in finding out whether they were right.",
            accept: [
              "commitment",
              "committing",
              "committing to an answer",
              "commitment to an answer",
              "an individual vote",
              "individual vote",
              "voting",
            ],
            explain: "Commitment before discussion creates the stake and the visible disagreement that make peer discussion productive.",
          },
          {
            type: "short",
            prompt: "Explain, in two or three sentences, why a peer discussion can leave learners more confident in a wrong answer than before, and name one design choice that reduces this risk.",
            modelAnswer: "If both partners share the same misconception, or one partner states a wrong answer confidently, discussion can confirm it instead of testing it, because people tend to trust confidence and agreement. Pairing learners who chose different answers and asking them to justify their choice with a reason, followed by an explanation of why the wrong answer is wrong, reduces the risk.",
            keyPoints: [
              "Shared misconceptions or confident wrong explanations can be reinforced by agreement",
              "Confidence is often mistaken for correctness",
              "Names a design response, such as pairing by different answers, requiring reasons, or explaining why wrong answers fail",
            ],
          },
        ],
      },
    },
    {
      id: "the-peer-instruction-cycle",
      title: "The Peer Instruction cycle",
      summary: "Run the full cycle of question, silent vote, discussion, revote and explanation, choose a voting method that fits your room, and read vote distributions to decide what to do next.",
      lessons: [
        {
          id: "the-cycle-step-by-step",
          title: "The cycle step by step",
          objectives: [
            "List the steps of the Peer Instruction cycle in order and explain the purpose of each",
            "Predict what is lost when a step is skipped",
            "Run an explanation phase that deals with wrong answers as well as the right one",
          ],
          body: `Peer Instruction was developed by Eric Mazur for his introductory physics lectures at Harvard. He found that many students who could solve standard numerical problems could not answer simple conceptual questions about the same ideas. His response was to break lectures into short segments, each followed by a conceptual question that students answered, discussed and answered again.

## The cycle

| Step | What happens | If you skip it |
|---|---|---|
| 1. Short input | A brief explanation, demonstration or pre-reading on one idea | Learners have nothing to reason with, so the vote is guessing |
| 2. Pose a ConcepTest | One multiple-choice question on one concept, needing reasoning | Without a focused question, discussion drifts |
| 3. Silent thinking | A minute or two to think alone; no talking yet | Fast or confident learners answer before others have thought |
| 4. Individual vote | Everyone commits to an answer at the same moment; you note the counts | No commitment and no data to decide what to do next |
| 5. Decide | Read the distribution: reteach, discuss, or explain briefly and move on (Lesson 3) | You run discussion when it cannot help, or skip it when it would |
| 6. Peer discussion | "Find someone who chose differently and convince them, with a reason" | No conflict between answers, so little reasoning is tested |
| 7. Revote | Everyone answers again, individually | You cannot see whether discussion changed anything |
| 8. Explanation | Learners share reasoning; you explain why the right answer is right and why each wrong answer is tempting | Learners who switched for weak reasons, or stayed wrong, keep the faulty reasoning |
| 9. Follow-up (optional) | A second question on the same idea in a new context | You do not know whether understanding transfers beyond one question |

Steps 3 and 4 are easy to squeeze, yet they are what make the discussion worth having. Timings in this course, such as a minute or two to think, are common practice, not research findings.

## Worked example: Newton's third law in a first-year lecture

Dr Okafor teaches mechanics to 180 first-year engineering students. She has just spent eight minutes on Newton's third law.

1. **She poses the ConcepTest.** "A heavy lorry collides head-on with a small car. During the collision, which is true? (A) The lorry exerts a bigger force on the car than the car exerts on the lorry. (B) The car exerts a bigger force on the lorry. (C) The forces are equal in size. (D) It depends on how fast each vehicle was going."
2. **She protects thinking time.** "One minute, on your own. No talking yet."
3. **She takes the vote** with the lecture hall's response system. Counts: A 96, B 6, C 70, D 8. She does not show the chart.
4. **She decides.** Fewer than half are right, but a large group is, and the wrong answers cluster on A. That is a good setting for discussion.
5. **She starts the discussion.** "Turn to someone near you. If you chose different answers, convince them. If you agree, explain your reason to each other and check it." She walks the aisles for three minutes and hears one student say, "Equal force, but the car has less mass, so it gets a much bigger acceleration. That's why it gets crushed."
6. **She takes the revote.** C 131, A 41, B 3, D 5.
7. **She explains.** She asks the student she overheard to repeat the force-and-acceleration point, then addresses A directly: "A is tempting because you can see that the car comes off worse. That damage tells you about acceleration and the materials, not about which force is bigger. The forces come as a pair and are always equal in size."
8. **She follows up** with a new question about a person pushing a heavy box that does not move, to see whether the idea transfers.

Forty-one students still chose A after discussion, so the explanation was essential.

:::key The explanation is about the wrong answers too
Learners who switched to the right answer may have done so for a weak reason, and learners who did not switch still hold their misconception. A good explanation names why each popular wrong answer is attractive and where it breaks.
:::

## Common mistakes

- **Voting straight away.** "Vote now!" rewards speed. Give silent thinking time and say explicitly that there is no talking yet.
- **Using the vote as a test.** If the first vote is graded on correctness, learners may copy or freeze. The first vote is information for you and a commitment for them.
- **Ending with "C was right."** Announcing the answer without dealing with the wrong reasoning wastes the evidence the vote gave you.
- **Misconception: "The revote is the result that matters."** A high revote is encouraging, but people can converge on an answer without understanding it. The explanation and a follow-up question tell you more.

## Where this applies

The same cycle works in a 15-person workshop and a 300-seat lecture. A mentor running a weekly onboarding call for new open-source contributors can pose one question about how the project's review process works, ask everyone to type an answer privately, discuss in pairs in breakout rooms, revote, and explain.`,
          keyTerms: [
            {
              term: "Peer Instruction cycle",
              definition: "The sequence of short input, ConcepTest, silent thinking, individual vote, decision, peer discussion, revote and explanation.",
            },
            {
              term: "Revote",
              definition: "The individual answer given after peer discussion, used to see what the discussion changed.",
            },
            {
              term: "Explanation phase",
              definition: "The step after the revote in which the reasoning behind the right answer, and the appeal and failure of each wrong answer, is made explicit.",
            },
          ],
          exercise: {
            type: "order",
            title: "Sequence a Peer Instruction cycle",
            prompt: "A trainer is running one Peer Instruction cycle in a workshop. Put her actions in the order that follows the cycle.",
            items: [
              "Give a five-minute explanation of the idea",
              "Show the question and its four options",
              "Say \"One minute on your own, no talking yet\"",
              "Ask everyone to show their answer card at the same moment, and note the counts",
              "Look at the counts and decide whether discussion is worthwhile",
              "Ask people to find someone with a different card and convince them with a reason",
              "Ask everyone to show their answer card again",
              "Explain why the right answer is right and why each popular wrong answer is tempting",
            ],
            explain: "The input gives learners something to reason with; the question and silent thinking time come before any commitment; the simultaneous vote gives data; you decide based on that data; discussion with someone who disagrees forces reasons; the revote shows what changed; and the explanation deals with both the right and the wrong reasoning.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You are running Peer Instruction with 30 adult learners in a data literacy course. You show the question and immediately say, \"Discuss with your neighbour, then vote.\" The vote comes back with 27 people on the same answer, which is correct. Later, a written exercise on the same idea shows that about half of the group cannot do it.",
              prompt: "What most likely went wrong, and what should you change?",
              options: [
                "The question was too easy for adults; next time, use a harder question so that the vote does not come back so lopsided",
                "Thirty learners is too many for Peer Instruction; next time, split the class into two smaller sessions",
                "Pairs talked before thinking alone; next time, have an individual vote before any discussion",
                "The written exercise was a different format; next time, test with another multiple-choice question to compare like with like",
              ],
              answer: 2,
              feedback: [
                "The written exercise shows that the idea was not easy for many learners. The problem is that the vote hid this, not that the question lacked difficulty.",
                "The cycle works with groups of 30 and far larger. Changing the size would not fix the missing individual vote.",
                "This is the most likely cause. Discussing first lets the more confident partner set the answer, so the vote shows agreement, not individual understanding. With a silent vote first, you would have seen the real spread and could have discussed the disagreement.",
                "The written task revealed what the vote missed. Replacing it with another multiple-choice question would compare like with like only by hiding the gap again.",
              ],
              explain: "The individual vote before discussion is what makes the data meaningful and gives each learner a stake. Discussing first turns the vote into a measure of agreement.",
            },
            {
              type: "single",
              prompt: "After a revote, 70% of the group chose the correct answer and 30% still chose the same wrong option. What should the explanation phase include?",
              options: [
                "A reminder that the revote counts towards participation marks, so that the 30% take the next one seriously",
                "Only the correct answer, stated clearly and confidently to the whole group",
                "A second discussion round with the same pairs, so that the 70% can win over the rest before you explain",
                "Why the right answer is right, and since 30% still hold it, why the wrong one attracts and fails",
              ],
              answer: 3,
              feedback: [
                "Marks do not address the misconception, and linking votes to marks can discourage honest answers.",
                "Announcing the answer leaves the 30% with their reasoning intact, and some of the 70% may have switched without understanding why.",
                "Another round with the same partners is unlikely to change minds that discussion has already failed to change. They need new input.",
                "Correct. The remaining 30% share one specific line of reasoning, so naming and addressing it directly is the most efficient way to help them, and it also strengthens the reasoning of those who switched.",
              ],
              explain: "The explanation phase should address the reasoning behind the popular wrong answer, not just announce the right one.",
            },
          ],
          takeaways: [
            "The cycle is short input, ConcepTest, silent thinking, individual vote, decision, peer discussion, revote and explanation, with an optional follow-up question.",
            "Silent thinking and the individual vote are easy to squeeze, and they are the steps that make discussion worthwhile.",
            "Explain why popular wrong answers are tempting, not just which answer is right.",
          ],
        },
        {
          id: "voting-methods",
          title: "Voting methods with and without technology",
          objectives: [
            "Compare voting methods by speed, visibility, privacy and accessibility",
            "Choose a voting method that fits a given group, room and purpose",
            "Run a simultaneous reveal that limits copying and social pressure",
          ],
          body: `A Peer Instruction vote has to do four jobs. Everyone answers, everyone answers at the same moment, you can read the result quickly, and the level of privacy suits the group. You do not need technology to do this well.

## Methods compared

| Method | How it works | Strengths | Watch out for |
|---|---|---|---|
| Lettered or coloured cards | Each learner has cards A to D and holds one up on a count | Cheap, fast, visible to you at a glance | Neighbours can see; colours alone exclude people with colour vision differences, so print the letter too |
| Fingers | Hold up one to four fingers against your chest on a count | No materials at all | Hard to count in a large room; may be difficult for some learners physically |
| Mini-whiteboards | Learners write a letter, a number or a short answer | Allows short written answers as well as letters | Slower; needs pens and boards |
| Hands up for each option | You read the options and people raise hands | Familiar | Sequential, so people watch others and copy; later options get inflated; avoid it |
| Response systems and online polls | Learners answer on a device or phone | Exact counts, records kept automatically; can be anonymous if set up that way | Names may be recorded; setup time, device access, connection problems; covered for online sessions in the Online Classroom Facilitation course |
| Sticky dots | Learners place a dot by an option on a wall chart | Works in workshops with movement | Not simultaneous, and others' dots are visible |

## Simultaneous reveal

Whatever the method, use a **simultaneous reveal**. Ask everyone to decide first, then say, "On three, show me. One, two, three." Asking learners to hold cards or fingers against their chest, facing you, reduces copying further.

## How visible should votes be?

There is a trade-off.

- **Visible votes** (cards, fingers) let learners see who chose differently, which makes "find someone with a different answer" easy. They also expose each person's choice, which some learners find uncomfortable, especially when they think they might be wrong.
- **Anonymous votes** (polls with the anonymous setting switched on) remove that pressure and make honest answers easier, but learners cannot easily find someone who disagreed. Hidden from classmates is not the same as anonymous. Check the settings and the downloaded report before you tell learners a vote is anonymous.

A common compromise is cards held close to the chest so that only you can see clearly, followed by "Turn to your neighbour and compare". Pairs then discover disagreements themselves.

## Show the result before discussion?

This is a judgement call. Saying "the room is split" tells learners that a disagreement is worth discussing. Showing that most people chose one option, however, may lead some to switch to it without reasoning. There is a finding behind this: in a university biology course, students who saw a bar graph of the votes before discussion were 30% more likely to switch from a less common answer to the most common one than students who did not (Perez and colleagues, 2010). A practical habit is to describe the spread in words ("I can see a real split") and keep the chart until after the revote. That wording is a convention; the study tested only the graph.

## Worked example: dissolving sugar in a Year 8 chemistry class

Mr Haddad teaches a Year 8 class of 28. Each learner has a set of four cards printed with large letters, A to D, on different colours.

1. He shows the question: "You weigh a beaker of water and a spoonful of sugar separately. Then you dissolve the sugar in the water and weigh the beaker again. Compared with the two separate weights added together, the mass (A) increases, (B) decreases, (C) stays the same, (D) depends on the temperature."
2. "Think on your own for one minute. No talking."
3. "Choose your card and hold it against your chest, facing me. On three... One, two, three." He counts quickly: A 3, B 13, C 10, D 2.
4. Without revealing the counts, he says, "We've got a real disagreement here. Find someone holding a different letter and convince them."
5. He listens in. A learner who chose B says, "The sugar disappears, so it must weigh less." Her partner replies, "It's still in there. You can taste it."
6. Revote: A 1, B 4, C 22, D 1. He asks the pair he overheard to share both arguments, then explains that dissolving spreads the sugar out into particles too small to see; nothing leaves the beaker, so the mass stays the same.

He writes the counts in his planner. Next term, he will use the same question and compare.

## Common mistakes

- **Hands up, one option at a time.** It is the default in many rooms and the least reliable. People see the first hands and adjust.
- **Colour-only cards.** Print letters on the cards as well, and choose colours that differ clearly in lightness.
- **Counting so slowly that momentum is lost.** In a large room, estimate ("about half on A, a third on C") unless you need exact counts.
- **Misconception: "You need clickers or an app for Peer Instruction."** Cards and fingers work well. Technology helps with anonymity and record-keeping at scale, but it is not the method.

## Where this applies

A workplace trainer can keep a set of laminated A to D cards in their kit bag for any room. A volunteer at a code club can use fingers. A university lecturer with 300 students may prefer a response system for exact counts and anonymity.`,
          keyTerms: [
            {
              term: "Simultaneous reveal",
              definition: "A routine in which everyone shows their answer at the same moment, so that nobody can copy or wait to see what others chose.",
            },
            {
              term: "Response system",
              definition: "Technology, such as handheld clickers or an online poll, that collects and counts learners' answers.",
            },
            {
              term: "Voting cards",
              definition: "Cards printed with option letters, and often colours, that learners hold up to show their answer.",
            },
          ],
          exercise: {
            type: "match",
            title: "Choose the voting method",
            prompt: "Match each teaching situation to the voting method that fits it best.",
            pairs: [
              [
                "A lecture with 250 students and a reliable response system, where you want exact counts to compare across years",
                "A response system or online poll",
              ],
              [
                "A community workshop in a church hall with no screen, no Wi-Fi and a box of stationery",
                "Lettered cards held against the chest on a count of three",
              ],
              [
                "A code club session that starts in five minutes, with nothing prepared",
                "Fingers held against the chest on a count of three",
              ],
              [
                "A maths lesson where you want learners to show a short numerical answer, not just a letter",
                "Mini-whiteboards",
              ],
              [
                "A sensitive topic in staff training where people may be embarrassed to be seen choosing a wrong answer",
                "A phone poll with its anonymous setting on, and results shown only after the revote",
              ],
            ],
            explain: "Response systems suit large groups and record-keeping. Cards need preparation but no power or connection. Fingers need nothing. Mini-whiteboards allow short written answers. When embarrassment is a risk, anonymity protects honest answers, provided you have checked that the poll does not record names, and holding back the chart avoids nudging people towards the majority.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You teach a class of 22 adult learners. You read out the four options and ask for hands up for each one in turn. Most hands go up for A, which you read first. When you later collect written answers to the same question, the answers are spread across all four options.",
              prompt: "What is the best change to your voting routine?",
              options: [
                "Read the options in a different order each time, rotating which option comes first",
                "Give everyone lettered cards, ask them to decide silently, then reveal all at once on a count of three",
                "Ask learners to close their eyes while they raise their hands, so that nobody can see the others",
                "Stop voting and ask one or two volunteers for their answer, which is quicker and less awkward for adults",
              ],
              answer: 1,
              feedback: [
                "Rotating the order spreads the bias around but keeps it. People can still watch others before raising their hands.",
                "This fixes the underlying problem. Everyone commits privately and reveals at the same moment, so nobody can copy or follow the first hands, and the counts will match what people really think.",
                "This can work in a small group, but it is awkward for adults, hard to enforce, and still sequential, so people can listen for movement.",
                "It is quicker, but volunteers tell you what the most confident learners think, not the spread across the group, and nobody else commits to an answer.",
              ],
              explain: "Sequential hands-up voting invites copying. A simultaneous reveal with cards or fingers gives an honest spread at almost no cost.",
            },
            {
              type: "multi",
              prompt: "Which of these practices make a low-tech vote more reliable or more inclusive? Select all that apply.",
              options: [
                "Counting down quickly so that nobody has time to second-guess their first instinct",
                "Showing the class the counts before discussion so that they know which answer is most popular",
                "Asking learners to hold their card against their chest, facing you",
                "Printing the letter on each coloured card as well as using colour",
              ],
              answers: [2, 3],
              feedback: [
                "No. Rushing the count makes the vote reflect speed, not considered answers. Silent thinking time before the reveal is what you want.",
                "No. Showing that one answer is most popular can lead people to switch to it without reasoning. A common habit is to describe the split in words and keep the counts until after the revote.",
                "Yes. This reduces copying and social pressure while still letting you see the answers.",
                "Yes. Letters make the cards usable by people with colour vision differences and are easier to read from a distance.",
              ],
              explain: "Reliable votes are private enough to be honest, simultaneous, and preceded by thinking time rather than rushed. Inclusive cards do not rely on colour alone.",
            },
          ],
          takeaways: [
            "A good vote gets everyone to answer at the same moment, is quick to read, and has the right level of privacy for the group.",
            "Cards, fingers and mini-whiteboards work well; avoid sequential hands-up voting.",
            "Decide deliberately how visible votes are and whether to show the result before discussion.",
          ],
        },
        {
          id: "reading-vote-distributions",
          title: "Reading vote distributions and deciding what to do next",
          objectives: [
            "Interpret a first vote by the number correct and the shape of the distribution",
            "Choose between reteaching, peer discussion and a brief explanation, and justify the choice",
            "Interpret a revote and decide what the explanation phase must address",
          ],
          body: `The first vote is a snapshot of what your group thinks right now. Reading it well is the core judgement in Peer Instruction. It tells you whether discussion is likely to help, and what the explanation will need to deal with.

## Rules of thumb for the first vote

The middle band below comes from a **research finding**. In a semester of physics lectures at Harvard, discussion raised the number of correct answers substantially when about 35% to 70% of first answers were right, and the gain was largest near 50% (Crouch and Mazur, 2001). That is one setting. Using those figures as cut-offs, and matching a next step to each band, is a **convention**: sensible advice, not a tested rule. Adjust for your group, your question and the time you have.

| First vote | What it suggests | A sensible next step |
|---|---|---|
| Very few correct (under about 35%) | Pairs may not get far without help, or the question may be ambiguous | Reteach the idea briefly or give a hint, perhaps with a simpler question, then vote again |
| A middle range (about 35% to 70%) | Enough people are right, and enough disagree, for discussion to be productive | Peer discussion, then revote |
| Most correct (more than about 70%) | Most people can already answer, so discussion adds little | Ask someone to explain briefly, address the minority's reasoning, and move on |

## Read the shape, not just the score

The same number correct can mean very different things. The readings below are practical judgement, not research findings.

- **A two-way split** between the correct answer and one distractor is ideal for discussion. Almost every pair with different answers will be arguing about the same misconception.
- **Answers spread across every option** often means widespread guessing or an ambiguous question. Check the wording before you run discussion.
- **One wrong option dominating** suggests a strong, shared misconception. Discussion may still help if some learners are right, but plan to address that misconception explicitly in the explanation.
- **An option nobody chose** tells you that the distractor is not doing any work (Module 3 covers revising it).

In small groups, read counts, not percentages. With eight learners, one person switching moves the result by more than ten percentage points.

## Reading the revote

| Revote pattern | What it suggests | What to do |
|---|---|---|
| Large shift to the correct answer | Discussion surfaced good reasoning | Ask a pair to explain, then confirm and address why the wrong answers were tempting |
| Little change | Discussion did not resolve the disagreement | Reteach from a different angle; avoid another round with the same partners |
| Shift towards a wrong answer | A confident wrong argument spread | Bring out both sides' reasons and explain why the wrong one fails (Module 1, Lesson 2) |
| Correct answer gains, one distractor holds firm | One misconception survives | Focus the explanation on that distractor, then use a follow-up question |

## Worked example: three questions, three decisions

Amara, the bootcamp instructor from Module 1, runs three ConcepTests with 24 learners one morning. She records counts for each.

**Question 1: == compared with ===.** First vote: correct 19, distractor A 3, distractor C 2. Most are right. She asks a learner who chose the right answer to explain in 30 seconds, adds one sentence about what the A voters were probably thinking, and moves on. That takes two minutes instead of ten.

**Question 2: pushing to an array declared with const.** First vote: correct ("it works and logs [1, 2, 3]") 11, "it throws an error" 12, other 1. A two-way split in the middle range. She runs three minutes of discussion. Revote: correct 21, "error" 3. In the explanation she names the misconception: "const stops you reassigning the name, not changing the array the name points to."

**Question 3: the order of console.log calls around setTimeout with a delay of 0.** First vote: correct 4, other answers 8, 7 and 5. Very few correct and spread across every option. Discussion could easily turn into guessing, so she holds it back. She draws the call stack and the queue, walks through a short example, and then asks a new question on the same idea. This time 15 of 24 are right, so she runs discussion.

:::tip Write the counts down
A tally on paper or a saved poll lets you compare the same question with next term's group and see which distractors are doing their job. It is also the raw material for this course's capstone.
:::

## Common mistakes

- **Treating the bands as rules.** In Grace's numeracy class (Module 1), only 4 of 14 were right, but the vote was essentially a two-way split and discussion worked. A first vote of 40% correct, with the rest scattered evenly over three wrong options, might need a wording check before you discuss it.
- **Running discussion after a near-unanimous wrong answer.** If almost nobody is right, fewer pairs will reason their way to the answer without help, so a hint or short reteach first is usually the better use of time.
- **Misconception: "A high revote proves learning."** Revotes can rise because people defer to confident partners. Listen in, and use a follow-up question in a new context.
- **Not recording counts.** Without records you cannot improve questions or notice patterns over time.

## Where this applies

These judgements apply whether you read 300 clicker responses or six sets of fingers. In small groups, look at who changed and why, not just at the totals.`,
          keyTerms: [
            {
              term: "Vote distribution",
              definition: "How a group's answers are spread across a question's options, recorded as counts per option.",
            },
            {
              term: "Two-way split",
              definition: "A distribution in which most answers fall on the correct option and one distractor, which usually makes for focused discussion.",
            },
            {
              term: "Rule of thumb",
              definition: "A practical guideline, based on experience and sometimes on research, used as a starting point for judgement rather than as a fixed rule.",
            },
          ],
          exercise: {
            type: "classify",
            title: "What would you do next?",
            prompt: "Each item is a first vote from a group of 30 on a four-option question (the correct answer is A). Using the lesson's rules of thumb as a starting point for judgement, sort each one by the most sensible next step.",
            categories: ["Reteach or give a hint first", "Peer discussion", "Brief explanation and move on"],
            items: [
              {
                text: "A 4, B 9, C 8, D 9",
                category: "Reteach or give a hint first",
              },
              {
                text: "A 3, B 25, C 1, D 1",
                category: "Reteach or give a hint first",
              },
              {
                text: "A 14, B 13, C 2, D 1",
                category: "Peer discussion",
              },
              {
                text: "A 12, B 4, C 11, D 3",
                category: "Peer discussion",
              },
              {
                text: "A 17, B 10, C 2, D 1",
                category: "Peer discussion",
              },
              {
                text: "A 27, B 2, C 1, D 0",
                category: "Brief explanation and move on",
              },
              {
                text: "A 24, B 5, C 1, D 0",
                category: "Brief explanation and move on",
              },
            ],
            explain: "With very few correct, whether the wrong answers are spread out (guessing) or concentrated on one option (a strong misconception), fewer pairs are likely to reach the right reasoning without help, so reteach or hint first. Middle-range votes with a clear disagreement, especially a two-way split, are where discussion pays off. When most people are right, a brief explanation and a word about the minority's reasoning is the best use of time. These bands are a guide, not fixed thresholds: with A 17 and B 10, you might also choose a brief explanation if time is short, but there is enough disagreement for discussion to be worthwhile.",
          },
          check: [
            {
              type: "scenario",
              scenario: "In a university statistics tutorial of 18 students, you ask whether the median or the mean will change more if the highest salary in a small company doubles. First vote: \"the mean\" (correct) 3, \"the median\" 4, \"both change equally\" 6, \"neither changes\" 5.",
              prompt: "What is the best next step?",
              options: [
                "Ask the three students who were right to explain the answer to the whole group",
                "Put discussion off, since answers are scattered; revisit the median, then vote on a parallel question",
                "Run peer discussion straight away, because any disagreement in the room is good material for discussion",
                "Reveal that the answer is the mean, explain why, and move on to the next topic to keep the session on schedule",
              ],
              answer: 1,
              feedback: [
                "Three students explaining to fifteen others is a mini-lecture from peers who may not explain clearly. It also puts them on the spot and does not check whether the rest can now reason it through.",
                "Very few are right and answers are spread across every option, which suggests guessing or a gap in the basics. A short reteach gives everyone something to reason with, and the parallel question shows whether discussion is now worth running.",
                "With only three correct and the rest spread out, most pairs will not contain anyone with the correct reasoning. Some pairs might still reason it out, but without a hint many are likely to guess, and a confident wrong answer could spread.",
                "Telling the answer skips the reasoning. Most students would not know why the median does not change at all, and the next question on the same idea would probably go the same way.",
              ],
              explain: "When few are correct and answers are spread across every option, reteach or give a hint and vote again on a parallel question before running discussion.",
            },
            {
              type: "multi",
              prompt: "A revote shows the correct answer rising from 12 to 19 out of 30, while one distractor stays at 9. What should you do? Select all that apply.",
              options: [
                "Focus the explanation on why that distractor is attractive and where it fails",
                "Assume the 19 now understand and move straight on",
                "Ask a pair who changed their minds to say what convinced them",
                "Plan a follow-up question on the same idea in a new context",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Yes. Nine people still share one line of reasoning, so addressing it directly is efficient.",
                "No. Some of the 19 may have switched without understanding why. The explanation and a follow-up question tell you more than the revote alone.",
                "Yes. Hearing what changed someone's mind makes the successful reasoning available to everyone.",
                "Yes. A follow-up question checks whether understanding transfers beyond the original question.",
              ],
              explain: "A surviving distractor needs a targeted explanation, and a rising revote still needs checking with reasons and a follow-up question.",
            },
          ],
          takeaways: [
            "As a rule of thumb, very low correct suggests reteaching first, a middle range suggests discussion, and very high suggests a brief explanation; the middle band draws on research from Harvard physics lectures, but using it as a cut-off is a convention.",
            "The shape of the distribution matters as much as the number correct.",
            "Read the revote for what changed and what survived, and aim the explanation at the surviving misconception.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "You are teaching a workplace course on project budgeting to 20 managers. Your ConcepTest asks whether a project that is 50% through its schedule and has spent 50% of its budget is on track. First vote: \"yes, on track\" 9, \"can't tell without knowing how much work is complete\" (correct) 8, \"over budget\" 2, \"under budget\" 1.",
            prompt: "What is the best next step?",
            options: [
              "Say \"Good, almost half of you got it\", explain the answer, and move on while the energy is high",
              "Ask the eight people who were right to raise their hands so that the others know whom to talk to",
              "Pair people who chose differently, ask them to convince each other with a reason, then take a revote",
              "Reteach the whole topic of earned value first, before going any further",
            ],
            answer: 2,
            feedback: [
              "Telling them the answer skips the discussion that this distribution is ideal for. The nine who chose \"on track\" are likely to keep the same idea in their next project review.",
              "Publicly marking who was right creates status: others will defer to them rather than reason, and the eight may feel singled out.",
              "A two-way split in the middle range is where discussion pays off. Most pairs with different answers will argue about the same issue, whether spending against time says anything about progress, and the reasoning will come from the managers' own experience.",
              "Eight people already have the key insight, so a full reteach uses time that discussion could use better, and it gives up the chance for managers to persuade each other.",
            ],
            explain: "A middle-range first vote with a clear two-way split is the classic setting for peer discussion.",
          },
          {
            type: "scenario",
            scenario: "You run a ConcepTest in a coding bootcamp. After discussion, the revote moves away from the correct answer: from 13 correct out of 26 to 8 correct. Listening in, you heard several learners repeating one confident learner's explanation.",
            prompt: "What should you do now?",
            options: [
              "Move on for now and come back to the topic next week, once the confident explanation has faded",
              "Run another discussion round so that the learners who are still correct can win people back",
              "Hear each side's strongest reason, explain where the wrong one fails, then ask a new question",
              "Tell the class whose explanation was wrong and correct it in front of everyone",
            ],
            answer: 2,
            feedback: [
              "Most of the group now holds the wrong idea, and some who were right have been persuaded otherwise. Leaving it for a week lets it settle rather than fade.",
              "Another round with the same partners gives the confident explanation more time to spread. Without new input, the outcome is unlikely to improve.",
              "This makes both arguments explicit, gives you a direct target for your explanation, and checks the result with a new question. Learners also see that reasons, not confidence, decide the answer.",
              "Naming the learner is likely to embarrass them and discourage everyone from offering reasoning in future. It also does not explain why the reasoning fails.",
            ],
            explain: "When a revote moves towards a wrong answer, bring out the competing reasons, explain where the wrong one fails, and check again with a fresh question.",
          },
          {
            type: "order",
            prompt: "Put the steps of the Peer Instruction cycle in order.",
            items: [
              "Short input on one idea",
              "Pose the ConcepTest",
              "Silent individual thinking",
              "Individual vote",
              "Decide what to do based on the distribution",
              "Peer discussion",
              "Revote",
              "Explanation of the right answer and the tempting wrong answers",
            ],
            explain: "Input gives learners something to reason with; silent thinking and the individual vote create commitment and data; the decision depends on the distribution; discussion, revote and explanation follow.",
          },
          {
            type: "single",
            prompt: "Which voting method is least reliable for Peer Instruction?",
            options: [
              "Hands up for each option in turn, counted one option at a time",
              "Lettered cards, revealed by everyone on a count of three",
              "An anonymous online poll with results hidden until it closes",
              "Fingers held against the chest, shown on a count of three",
            ],
            answer: 0,
            feedback: [
              "Correct. Sequential hands-up voting lets people watch others before choosing, so the counts reflect copying and social pressure as well as thinking.",
              "Simultaneous cards are a reliable low-tech method.",
              "Anonymous polls give honest counts, although they need devices and setup.",
              "Fingers against the chest give a simultaneous, fairly private vote with no materials.",
            ],
            explain: "A simultaneous reveal is the key feature of a reliable vote. Sequential hands-up voting lacks it.",
          },
          {
            type: "fill",
            prompt: "A routine in which everyone shows their answer at the same moment, so that nobody can copy, is called a simultaneous ____.",
            accept: ["reveal", "simultaneous reveal", "reveal routine", "vote", "simultaneous vote", "response"],
            explain: "A simultaneous reveal prevents people from adjusting their answer after seeing others'.",
          },
          {
            type: "short",
            prompt: "A colleague says: \"If fewer than 30% get it right you must reteach, and if more than 70% get it right you must move on. That's what the research says.\" How would you respond, in two or three sentences?",
            modelAnswer: "Research from Harvard physics lectures did find that discussion helped most when roughly 35% to 70% were right at first, but that is a guide from one setting, not a rule about what you must do. The right decision also depends on the group, the time and the shape of the vote. A two-way split with 30% correct may still be worth discussing, while 40% correct with the rest scattered evenly over three wrong options may signal guessing or an ambiguous question.",
            keyPoints: [
              "The bands draw on research from particular courses but are guides, not rules that say you must do something",
              "The decision also depends on the shape of the distribution, the group and the time",
              "Gives an example where the bands would mislead",
            ],
          },
        ],
      },
    },
    {
      id: "writing-conceptests",
      title: "Writing ConcepTests from misconceptions",
      summary: "Write conceptual questions that need reasoning, build distractors from real misconceptions, and pilot and revise questions using evidence.",
      lessons: [
        {
          id: "anatomy-of-a-conceptest",
          title: "The anatomy of a good ConcepTest",
          objectives: [
            "Apply a set of criteria to judge whether a question will work as a ConcepTest",
            "Rewrite a recall question as a question that requires reasoning",
            "Explain how a ConcepTest differs in purpose from a hinge question",
          ],
          body: `A **ConcepTest** is the question at the centre of a Peer Instruction cycle. It is short, multiple choice, and aimed at one concept. Its job is to make learners' reasoning visible and to give them something worth arguing about. A question can be accurate, fair and well written and still fail at that job.

## What a good ConcepTest has

| Criterion | Why it matters | Warning sign |
|---|---|---|
| One concept | Discussion stays focused on one idea | Getting it right needs two separate ideas, so you cannot tell which one caused a wrong answer |
| Needs reasoning, not recall | There is something to discuss | The answer is a definition, a name or a fact from a slide |
| No long calculation | Thinking time goes on the idea, not the arithmetic | Learners reach for calculators and the vote measures speed |
| Answerable in a minute or two | The cycle stays short | Learners are still reading when you count down |
| Unambiguous | People argue about the concept, not the wording | Experts could defend two answers |
| Distractors from misconceptions | Each wrong answer tells you something | An option nobody would choose |
| Likely to split the group | Discussion has disagreement to work on | You expect almost everyone to get it right, or almost nobody |

Common formats include **predict** (what happens next, or what this code prints), **compare** (which is bigger, faster or more likely), **explain** (which reason is correct), and **classify** (which of these is an example).

## ConcepTests and hinge questions

If you have taken Asking Better Teaching Questions, you have met **hinge questions**: quick diagnostic multiple-choice questions you use to decide whether a class is ready to move on. ConcepTests are close relatives, and both use misconception-based distractors. The difference is purpose. A hinge question works best when you can read the answer in seconds and act on it. A ConcepTest is designed to provoke discussion, so it is most useful when it splits the room.

## Worked example: references and copies in Python

Jonas teaches an introductory programming module at a university. Many students believe that \`b = a\` makes a copy of a list. His first draft question is:

"What does the statement \`b = a\` do when a is a list? (A) Copies the list. (B) Makes b refer to the same list. (C) Deletes a. (D) Creates an empty list."

He checks it against the criteria. It is about one concept, but it is recall: students who memorised the phrase "refer to the same list" will choose B whether or not they can use the idea. C and D are options nobody would choose. He rewrites it as a prediction:

\`\`\`python
a = [1, 2]
b = a
b.append(3)
print(a)
\`\`\`

"What does this print? (A) [1, 2]. (B) [1, 2, 3]. (C) An error, because b was never created as a list."

He maps each option:

- **A** comes from the copy misconception: b is a separate list, so a is unchanged.
- **B** is correct: both names refer to one list, so appending through b changes what a shows.
- **C** comes from believing that a variable must be created with its own list before you can call methods on it.

He keeps three options rather than padding to four with an option nobody would choose. In the lecture, the first vote splits mainly between A and B, and the discussion is exactly the argument he wanted.

:::tip Ask what the learner has to do in their head
Read your question and list the mental steps needed to answer it. If the steps are "remember a phrase", it is recall. If they are "trace what happens and decide", it is reasoning.
:::

## Common mistakes

- **Trick questions.** A question that turns on a hidden detail, such as a typo in the code or an unusual word, measures attention to detail, not understanding, and makes learners distrust the questions.
- **Clues in the options.** The correct option is often the longest or the most carefully qualified. Keep options similar in length and form.
- **"All of the above" and "none of the above".** They let learners answer by elimination and blur what each choice tells you.
- **Misconception: "A good ConcepTest is one most people get right."** A question that nearly everyone gets right has nothing to discuss. Aim for questions that you expect to split the group, then let the vote tell you whether you were right.

## Where this applies

The same criteria work outside programming. A driving instructor's theory session, a nursing tutorial on fluid balance, and a workplace course on data protection all have ideas that learners can reason about and misconceptions that make good distractors. The questions differ; the anatomy is the same.`,
          keyTerms: [
            {
              term: "ConcepTest",
              definition: "A short multiple-choice question on one concept that needs reasoning and has misconception-based distractors, used at the centre of Peer Instruction.",
            },
            {
              term: "Hinge question",
              definition: "A quick diagnostic multiple-choice question used to decide whether a group is ready to move on.",
            },
            {
              term: "Recall question",
              definition: "A question that can be answered by remembering a fact, name or phrase, without reasoning.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Ready to use or needs rework?",
            prompt: "Sort each draft question into **Ready to use** as a ConcepTest or **Needs rework**, based on the lesson's criteria.",
            categories: ["Ready to use", "Needs rework"],
            items: [
              {
                text: "\"A ball is thrown straight up. At the very top of its path, which forces act on it?\" with options based on common beliefs about forces",
                category: "Ready to use",
              },
              {
                text: "\"A loop runs for i in range(1, 10). How many times does its body run?\" with options 8, 9 and 10",
                category: "Ready to use",
              },
              {
                text: "\"Which sentence is an arguable thesis statement?\" with a fact, a topic announcement, a question and an arguable claim as options",
                category: "Ready to use",
              },
              {
                text: "\"A small and a large random sample are taken from the same population. Which is more likely to have an average far from the population average?\"",
                category: "Ready to use",
              },
              {
                text: "\"What does HTTP stand for?\"",
                category: "Needs rework",
              },
              {
                text: "\"Calculate the standard deviation of these 15 numbers\" with four numerical options",
                category: "Needs rework",
              },
              {
                text: "A question whose code contains a deliberately misspelled variable name, so that the answer is \"an error\"",
                category: "Needs rework",
              },
              {
                text: "A question with the options \"A only\", \"B only\", \"all of the above\" and \"none of the above\"",
                category: "Needs rework",
              },
            ],
            explain: "The ready questions each target one concept, need reasoning, and have wrong answers that real learners choose for understandable reasons: the belief that a thrown ball carries an upward force, miscounting the ends of a range, confusing a thesis with a topic, and expecting sample size not to matter. The others need rework: one is recall, one is a long calculation, one is a trick that tests attention to a typo, and one uses \"all of the above\" and \"none of the above\", which invite elimination instead of reasoning.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A colleague teaching spreadsheet skills to office staff shows you their ConcepTest: \"Which of these is the correct definition of an absolute cell reference? (A) A reference that changes when copied. (B) A reference that stays fixed when copied. (C) A reference to another sheet. (D) A reference to a named range.\" They plan to use it with peer discussion.",
              prompt: "What is the most useful suggestion?",
              options: [
                "Keep it as it is, with the definition question and its four plausible options",
                "Add a fifth option, \"all of the above\", so that learners must consider every option carefully",
                "Remove the options and ask learners to write the definition from memory, which is harder to guess",
                "Turn it into a prediction: show a formula with a $ sign being copied and ask what the copy contains",
              ],
              answer: 3,
              feedback: [
                "Definitions matter, but learners who have memorised \"stays fixed\" will choose B without being able to use it, so the vote will overstate understanding and pairs will have little to discuss.",
                "\"All of the above\" adds a way to answer by elimination and makes the question harder without making it more useful.",
                "Writing a definition from memory is harder to guess but is still recall, and it removes the vote and the disagreement that discussion depends on.",
                "A prediction makes learners use the idea, not recite it. Options based on real errors, such as thinking the $ sign is about currency or that every reference moves, will split the group and make discussion about how copying actually works.",
              ],
              explain: "A definition question tests recall. Asking learners to predict what happens when the idea is used gives you reasoning to discuss and shows you which misconception each learner holds.",
            },
            {
              type: "single",
              prompt: "What is the main difference in purpose between a hinge question and a ConcepTest?",
              options: [
                "A hinge question is for school pupils; a ConcepTest is for university students and adult learners",
                "A hinge question uses multiple choice; a ConcepTest uses open answers that pairs then compare",
                "A hinge question guides a quick move-on decision; a ConcepTest is built to split the group",
                "A hinge question tests misconceptions; a ConcepTest tests recall of key terms before discussion",
              ],
              answer: 2,
              feedback: [
                "Both are used in all kinds of settings, from schools to workplaces.",
                "Both are usually multiple choice. The difference is what you do with the answers.",
                "Correct. Both are diagnostic and both use misconception-based distractors, but a hinge question supports a fast decision about whether to move on, while a ConcepTest's value comes from the discussion it generates, so it works best when it splits the group.",
                "Both target misconceptions. A ConcepTest that tests recall is a weak ConcepTest.",
              ],
              explain: "Hinge questions and ConcepTests are relatives. The hinge question supports a fast decision; the ConcepTest is built to start an argument worth having.",
            },
          ],
          takeaways: [
            "A good ConcepTest targets one concept, needs reasoning rather than recall or long calculation, is unambiguous and has misconception-based distractors.",
            "Turning a definition question into a prediction is often the quickest way to make it require reasoning.",
            "Avoid tricks, clues in option length, and \"all of the above\"; three good options beat four with a filler.",
          ],
        },
        {
          id: "distractors-from-misconceptions",
          title: "Building distractors from real misconceptions",
          objectives: [
            "Collect misconceptions from learners' own answers and other reliable sources",
            "Write distractors in learners' language and map each to the reasoning behind it",
            "Recognise distractors that are random, silly or arguably correct",
          ],
          body: `A distractor is a wrong option. In a ConcepTest, every distractor should be wrong for a reason a real learner would find convincing. When a learner chooses it, you learn something specific about their thinking, and when two learners disagree, they are arguing about a real idea.

## Where to find misconceptions

| Source | How to use it |
|---|---|
| Learners' answers to an open question | Ask the question without options first, collect answers, group them, and turn the biggest groups into distractors in the learners' own words |
| Marking and feedback | Note recurring errors in homework, code reviews or written work |
| Concept inventories | Research-developed multiple-choice tests exist in several subjects, such as the Force Concept Inventory in physics; their distractors are a source of ideas |
| Colleagues and teaching assistants | Ask, "What do learners always get wrong about this?" |
| Help forums and support tickets | Real questions show where people get stuck |
| Your own memory | Useful but least reliable, because the curse of knowledge makes it hard to remember not knowing |

The first source is the most powerful. An open question one week gives you next week's distractors.

## The misconception map

For every ConcepTest, write a **misconception map**: each option, the reasoning that would lead someone to choose it, and what that choice tells you.

## Examples across subjects

| Subject and question | Correct answer | Distractors and the misconceptions behind them |
|---|---|---|
| Programming: how many times does a loop over range(1, 10) run? | 9 | 10: counts both ends, as if the range included 10. 8: leaves out both ends, counting only 2 to 9 |
| Physics: which forces act on a ball at the top of its upward path? | Gravity only (ignoring air resistance) | "No forces, because it has stopped": confuses zero speed with zero force. "Gravity and a decreasing upward force": believes motion needs a force in its direction |
| Writing: which sentence is an arguable thesis? | "School uniforms do more to hide inequality than to reduce it." | "This essay will discuss school uniforms": confuses topic with claim. "Many schools in the UK require uniforms": a fact, not an arguable claim |

## Worked example: sample size in a statistics evening class

Helen teaches introductory statistics to adults at a community education centre. She wants a ConcepTest on how sample size affects the variability of a sample average.

1. **She asks the open version first.** In week 2 she asks: "A researcher takes a random sample of 5 adults and another of 50 adults from the same town and works out the average height of each sample. Which sample is more likely to have an average above 180 cm, or are they equally likely? Explain in one sentence."
2. **She groups the 15 answers.** Seven say "equally likely, because both are random". Four say "the sample of 50, because more people means more chances of tall people". Three say "the sample of 5" with a correct reason. One answer is unclear.
3. **She writes options in learners' words.**
   - A: "Equally likely, because both samples are random."
   - B: "The sample of 50, because there are more chances to include tall people."
   - C: "The sample of 5, because averages of small samples vary more."
4. **She writes the misconception map.** A shows the belief that randomness alone guarantees representative results, whatever the size. B shows confusion between how many tall people a sample contains and what its average is. C is correct.
5. **She checks each distractor for arguable correctness.** Could a statistician defend A or B? No. The question is answerable.

In week 4 the first vote is A 6, B 4, C 5, which is a good spread for discussion. Because the options use learners' own phrases, the pairs recognise their own reasoning and argue about it directly.

:::example Turning wrong answers into options
"Equally likely, because both are random" was written by a learner. Using that phrasing, rather than your own label such as "ignores sample size", makes the option feel like a real choice to the people who hold that view.
:::

## Common mistakes

- **Random wrong answers.** Changing a number by one or adding a nonsense option produces distractors that nobody chooses for a reason. You learn nothing when someone picks them.
- **Arguably correct distractors.** If an expert could defend a distractor, the discussion becomes about wording. Test each wrong option by asking, "Could I argue this is right?"
- **Distractors in expert language.** "Confuses mass with weight" is your label. The option should say what the learner would say.
- **Misconception: "Distractors are there to trick learners."** They are there to represent real ways of thinking, so that each learner can find their own idea among the options and test it.

## Where this applies

A workplace health and safety trainer can ask new starters an open question in one session, such as "Why do you think we keep fire doors closed?", and use their answers as the options in the next. Volunteer tutors, bootcamp mentors and school teachers can all build a bank of misconceptions this way.`,
          keyTerms: [
            {
              term: "Distractor",
              definition: "A wrong option in a multiple-choice question, ideally one that a learner would choose because of a specific misconception.",
            },
            {
              term: "Misconception map",
              definition: "A table linking each option of a question to the reasoning that would lead a learner to choose it.",
            },
            {
              term: "Concept inventory",
              definition: "A research-developed multiple-choice test of conceptual understanding whose distractors are based on documented misconceptions.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write a ConcepTest with a misconception map",
            prompt: `Choose a concept from a subject you teach where learners often go wrong in a way that seems reasonable to them.

1. Write down where your evidence about the misconception comes from (learners' answers, marking, colleagues, a concept inventory, or memory).
2. Write a ConcepTest: a short scenario or prompt and three or four options.
3. Write a misconception map: for each option, the reasoning that would lead a learner to choose it.
4. Check each distractor: could an expert argue that it is correct? Rewrite any that could.
5. Write the open-ended version of the question that you could use with a group to collect better distractors.`,
            guidance: `**What a strong answer contains**

- A concept where the misconception is genuine and common, with a stated source of evidence. Learners' own answers are the strongest source.
- A question that needs reasoning (a prediction, comparison or explanation), not recall.
- Options written in the language a learner would use, similar in length and form.
- A misconception map in which every distractor has a specific, plausible line of reasoning behind it.
- An honest check for arguably correct distractors.
- An open version that would produce answers you could cluster.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Evidence source named; reasoning question; every distractor mapped to a specific misconception in learner language; no distractor is defensible; a usable open version |
| Developing | A reasonable question, but one distractor is random or a filler, or the map uses expert labels rather than learner reasoning |
| Not yet | A recall question, or distractors with no stated reasoning |

**Sample answer outline (introductory economics, adult learners)**

- Evidence: in last term's homework, many learners wrote that a price rise always means demand has fallen.
- Question: "The price of coffee rises and people buy less of it. Has the demand for coffee changed? (A) Yes, demand fell because people buy less. (B) Not necessarily: people moved along the same demand curve because of the higher price. (C) Yes, demand rose because the price rose."
- Map: A treats any fall in quantity bought as a fall in demand. B is correct. C believes that price rises are caused by demand rising, so treats the price change as evidence of more demand.
- Check: none of the distractors is defensible in the situation described.
- Open version: "The price of coffee rises and people buy less. Has demand changed? Explain."`,
          },
          check: [
            {
              type: "scenario",
              scenario: "You are writing a ConcepTest for a nursing skills tutorial on converting medication doses between milligrams and micrograms. You have the correct answer and two distractors that come from real errors in last year's practice tests. You need a fourth option, and the deadline for your slides is tonight.",
              prompt: "What should you do about the fourth option?",
              options: [
                "Add \"none of the above\" to fill the slot, since it also catches learners with an unexpected answer",
                "Use three options, since a filler tells you nothing, and add a fourth later from real errors",
                "Add the correct answer multiplied by 10 as a plausible-looking number",
                "Add an obviously silly value so that weaker learners can eliminate it and feel some success",
              ],
              answer: 1,
              feedback: [
                "\"None of the above\" invites elimination, and a learner who chooses it tells you nothing about which misconception they hold.",
                "A missing fourth option is better than a filler. Three options built from real errors give you clean data, and every choice tells you something. You can collect this year's errors and add a fourth option when you have one with a real reason behind it.",
                "A number that only looks plausible may attract some votes, but you will not know what reasoning led there, so the data becomes harder to read.",
                "A silly option wastes a slot and signals that the options are not all serious, which can make the real distractors easier to eliminate. Any sense of success it gives is not based on understanding.",
              ],
              explain: "Every distractor should trace to a reason. Three meaningful options are better than four with a filler.",
            },
            {
              type: "fill",
              prompt: "A table that links each option in a question to the reasoning that would lead a learner to choose it is called a misconception ____.",
              accept: ["map", "misconception map"],
              explain: "A misconception map makes your distractor design explicit and tells you how to read each vote.",
            },
            {
              type: "multi",
              prompt: "Which of these are good sources of distractors for a ConcepTest? Select all that apply.",
              options: [
                "Recurring errors you see when marking work",
                "Numbers chosen by changing the correct answer slightly",
                "Learners' answers to an open-ended version of the question",
                "Options that are partly correct, so that strong learners have to think harder",
              ],
              answers: [0, 2],
              feedback: [
                "Yes. Recurring errors are real misconceptions you have already seen.",
                "No. Slightly changed numbers rarely correspond to a line of reasoning, so choices of them are hard to interpret.",
                "Yes. These are the strongest source, because they come from your learners and are already in their words.",
                "No. A partly correct option can be defended, which makes the question ambiguous and the vote hard to read.",
              ],
              explain: "Good distractors come from evidence of how learners actually think, not from random variations on the right answer or from options that are partly correct.",
            },
          ],
          takeaways: [
            "Every distractor should be wrong for a reason that a real learner would find convincing.",
            "The best source of distractors is learners' answers to an open version of the question, used in their own words.",
            "Write a misconception map for each question and check that no distractor is arguably correct.",
          ],
        },
        {
          id: "piloting-and-revising",
          title: "Piloting and revising questions",
          objectives: [
            "Plan a quick pilot of a ConcepTest and know what to look for",
            "Diagnose a question's problem from vote data and what you hear in discussion",
            "Keep a revision log that improves a question bank over time",
          ],
          body: `You cannot see a question's ambiguity from inside your own head. You know what you meant, so you read it the way you meant it. A **pilot**, a trial run with a few people before or during first use, shows you how the question actually reads.

## How to pilot

- **Before use:** try the question on a colleague, a teaching assistant or two or three learners from a previous group. Ask them to answer and then say what they thought the question was asking.
- **During first use:** treat the first live run as a pilot. Record the counts, listen in carefully, and note anything you hear about the wording.
- **Time it.** If learners are still reading or calculating when you count down, the question is too long.

## Symptoms and revisions

| What you see or hear | Likely problem | Revision |
|---|---|---|
| Nobody chooses an option | A dead distractor | Replace it with a misconception from real answers, or remove it |
| Nearly everyone is right on the first vote | Too easy, or the answer is guessable from the wording | Remove clues; use a less familiar situation |
| Answers spread evenly across all options | Ambiguity, or learners lack something to reason with | Clarify the wording; check what learners need to know first |
| Pairs argue about what a word means | Ambiguous wording | Rewrite the stem so that only one reading is possible |
| Learners reach the right answer for a wrong reason | The correct option can be reached by a shortcut | Change the situation or numbers so that the shortcut fails |
| It takes far too long | Hidden calculation or too much reading | Simplify numbers and cut words |

## Worked example: onboarding new open-source contributors

Tomás mentors new contributors to an open-source project. Each month he runs a 45-minute video call for a cohort of about six newcomers and uses one ConcepTest about git.

**Version 1.** "After you run git commit, can your teammate see your change? (A) Yes. (B) No, not until you push. (C) Only if you are on the same branch."

**Pilot evidence.** The first cohort votes A 1, B 4, C 1. During discussion, pairs argue about what "see" means: on the project's web page, or on the teammate's laptop? One newcomer chose B for the right reason; another chose it because "nothing happens until you push", which is also how they believed saving worked.

**Diagnosis.** The word "see" is ambiguous, so pairs argued about wording. The small numbers also mean the counts are fragile, so he relies more on what he heard.

**Version 2.** "You commit a change on your laptop and do nothing else. Your teammate opens the project's page on the hosting site. Is your change there? (A) Yes, commits are shared automatically. (B) No, the commit is only in your local repository until you push. (C) Yes, but only on your branch. (D) Only after a reviewer approves it."

**Second run.** The next cohort votes A 2, B 3, C 1, D 0. Discussion is now about where commits live, which is the concept he wants.

**Version 3.** D attracted nobody. One run of six people is weak evidence, so before changing it he checks what newcomers actually ask in the project's chat. Several believe that committing on the main branch publishes the change. He replaces D with "Yes, if you committed on the main branch." In the third cohort, that option attracts two votes, and the discussion that follows is exactly about the gap between local and remote repositories.

He records each version, the counts and a one-line note in a revision log.

| Version | Change | Counts (A, B, C, D) | Note |
|---|---|---|---|
| 1 | First draft | 1, 4, 1 | Argument about "see" |
| 2 | Concrete situation; D added | 2, 3, 1, 0 | Wording fixed; D dead |
| 3 | D replaced from chat questions | 1, 2, 1, 2 | Good split on local versus remote |

:::warning Small groups give fragile numbers
With six learners, one vote is a big swing. Rely more on what you hear and on patterns across several runs than on any single count.
:::

## Common mistakes

- **Never revising.** A question that did not work last term will not work next term either. Keep a log and change it.
- **Misconception: "If most learners got it wrong, the question is bad."** A low first vote may be accurate information about a real misconception. Check whether the trouble is the concept or the wording before you change anything.
- **Making questions easier because results were low.** If the difficulty is in the concept, softening the question hides the gap instead of teaching it.
- **Revising on one run.** Look for patterns across groups, especially with small numbers.

## Where this applies

Any teacher who reuses questions can build a bank this way: a school department sharing ConcepTests across classes, a bootcamp improving its weekly questions between cohorts, or a training team refining the questions in a compliance course. Tag each question with its concept and misconceptions, and keep the counts with it.`,
          keyTerms: [
            {
              term: "Pilot",
              definition: "A trial run of a question with a few people, before or during its first use, to find problems in it.",
            },
            {
              term: "Dead distractor",
              definition: "A wrong option that almost nobody chooses, so it gives no information.",
            },
            {
              term: "Revision log",
              definition: "A record of each version of a question, what changed, the vote counts and notes from each use.",
            },
          ],
          exercise: {
            type: "match",
            title: "Diagnose and revise",
            prompt: "Match each piece of pilot evidence to the revision that best addresses it.",
            pairs: [
              [
                "Over three runs, nobody has chosen option D",
                "Replace D with a misconception taken from learners' real answers, or drop it",
              ],
              [
                "Pairs spend the discussion arguing about what \"efficient\" means in the question",
                "Rewrite the stem so that only one reading of the key word is possible",
              ],
              [
                "Listening in, you hear learners choose the right answer because \"the biggest number is usually right\"",
                "Change the numbers so that the shortcut leads to a wrong answer",
              ],
              [
                "Learners are still working out a sum when you count down",
                "Simplify the numbers so the question tests the idea, not arithmetic",
              ],
              [
                "Almost everyone chooses the correct option, which is also the longest and most qualified",
                "Make the options similar in length and form to remove the clue",
              ],
            ],
            explain: "Each revision targets the cause the evidence points to: a dead distractor needs a real misconception; ambiguity needs a rewrite; a shortcut needs a situation where it fails; hidden calculation needs simpler numbers; and a clue in the options needs options of matching form.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You run a new ConcepTest about the water cycle with a Year 7 class of 30. First vote: correct 6, distractor B 21, C 2, D 1. Listening in, you hear many pupils say that clouds are made of water vapour, which is the reasoning behind B. Nobody mentions the wording.",
              prompt: "What should you conclude about the question?",
              options: [
                "The question is ambiguous, so rewrite the stem before using it again with another class",
                "The question is too hard for Year 7, so replace it with an easier one next time",
                "Distractor B is unfair because so many chose it, so remove it or soften its wording",
                "The question is working, so keep it, reteach, and log B as a strong distractor",
              ],
              answer: 3,
              feedback: [
                "Nothing you heard suggests ambiguity; pupils are reasoning from a clear but wrong idea.",
                "Making the question easier would hide the misconception you have just found. The difficulty is in the concept, which is what you need to teach.",
                "B is attractive because the misconception is common. Removing it would remove the very option that shows you who holds that idea.",
                "The evidence points to a real misconception, not a faulty question: pupils argue about the concept and there is no wording dispute. The question has done its job by revealing it, so your teaching should respond, and your log should note that B is a strong distractor.",
              ],
              explain: "A low first vote is not automatically a bad question. If discussion is about the concept and a distractor captures a real misconception, the question is working and the teaching needs to respond.",
            },
            {
              type: "single",
              prompt: "Why should you rely more on what you hear than on the counts when piloting a question with a group of six?",
              options: [
                "With so few people, one changed vote shifts the counts a lot, while reasons stay informative",
                "Listening in is only practical in small groups, so you should make the most of it while you can",
                "Small groups nearly always agree, so their counts tell you little about the question",
                "Counts from small groups are unreliable and are best left out of the revision log",
              ],
              answer: 0,
              feedback: [
                "Correct. Counts from six people can swing a lot by chance, but hearing why people chose an option tells you a great deal about the question.",
                "Listening in works in groups of all sizes, by sampling conversations.",
                "Small groups often disagree. The problem is the size of each swing, not a lack of disagreement.",
                "Counts are still worth recording; across several runs they reveal patterns such as dead distractors.",
              ],
              explain: "Small-group counts are noisy. Combine them with what you hear and look for patterns across several runs.",
            },
          ],
          takeaways: [
            "Pilot questions with colleagues or a few learners, or treat the first live run as a pilot, and time them.",
            "Diagnose from both counts and what you hear: dead distractors, clues, ambiguity, shortcuts and hidden calculation each need a different revision.",
            "A low first vote may be accurate evidence of a misconception; do not make the question easier without checking why.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A writing tutor at a university skills centre plans a ConcepTest for a workshop on paragraphs: \"Which of these is the topic sentence of the paragraph above?\" Listening in during the first run, she hears students arguing about whether the first sentence \"counts\" because it is a question.",
            prompt: "What is the best revision for next time?",
            options: [
              "Rewrite the paragraph and stem so that the choice turns on the main claim, not the question form",
              "Add \"It depends\" as an option, so that students who are unsure have an honest place to go",
              "Keep the question as it is, because any lively argument shows the discussion is working",
              "Replace it with \"Define a topic sentence\", which avoids the confusing example paragraph entirely",
            ],
            answer: 0,
            feedback: [
              "The students were arguing about a side issue, so the question was ambiguous for this group. Rewriting it to focus on the main claim brings the discussion back to the concept you want them to practise.",
              "\"It depends\" gives unsure students an escape and makes the data harder to read, without fixing the ambiguity.",
              "Arguments about wording or side issues do not build the target understanding. The discussion felt lively but was about the wrong thing.",
              "This avoids the confusing paragraph, but a definition question is recall. Students could repeat the definition without being able to find a topic sentence in real writing.",
            ],
            explain: "When pilot discussion is about wording or a side issue, the question needs rewriting so that the disagreement is about the target concept.",
          },
          {
            type: "scenario",
            scenario: "A bootcamp instructor has a ConcepTest on JavaScript equality with four options. Over three cohorts, the counts for option D have been 0, 1 and 0. The other three options regularly attract votes and produce good discussion.",
            prompt: "What should the instructor do?",
            options: [
              "Leave D in place, because four options are standard and a three-option question looks unfinished",
              "Make D more attractive by making it the longest option, so that it starts drawing some votes",
              "Remove the question from the bank and write a fresh one on JavaScript equality",
              "Replace D with an error learners actually make, found in code reviews or chat, or drop D",
            ],
            answer: 3,
            feedback: [
              "There is no rule that a question needs four options. A dead option adds reading time and nothing else.",
              "Making an option longer creates a misleading clue and might attract votes for the wrong reason, which corrupts the data.",
              "The question has been tested over three cohorts and works well apart from one option, so removing it would throw away a useful question.",
              "A dead distractor wastes space and gives no information. Replacing it with a real misconception gives you new evidence about learners' thinking; dropping it leaves a clean three-option question.",
            ],
            explain: "Revise dead distractors from evidence of real misconceptions, or drop them.",
          },
          {
            type: "multi",
            prompt: "Which of these are signs that a draft question needs rework before use as a ConcepTest? Select all that apply.",
            options: [
              "The correct answer can be found by remembering a phrase from the slides",
              "Answering requires a long calculation",
              "The stem asks learners to predict what will happen rather than recall a fact",
              "You expect the group to be split between the correct answer and one distractor",
            ],
            answers: [0, 1],
            feedback: [
              "Yes. That makes it a recall question with little to discuss.",
              "Yes. Long calculations make the vote measure arithmetic and speed instead of the concept.",
              "No. A prediction makes learners use the idea, which is what a good ConcepTest does.",
              "No. An expected split is what you want from a ConcepTest.",
            ],
            explain: "Recall and long calculation are reasons to revise. A prediction stem and an expected split are good signs.",
          },
          {
            type: "order",
            prompt: "Put these steps for building a ConcepTest from learners' answers in order.",
            items: [
              "Ask the question in open form and collect learners' answers",
              "Group the answers by the reasoning behind them",
              "Turn the largest groups of wrong reasoning into distractors, in learners' words",
              "Write a misconception map for every option, and check that no distractor could be defended as correct",
              "Pilot the question and record counts and what you hear",
            ],
            explain: "Open answers give you real misconceptions; grouping shows which are common; the biggest groups become distractors; the map makes your design explicit; the defensibility check removes ambiguity; and the pilot tests the question in practice.",
          },
          {
            type: "fill",
            prompt: "A wrong option that almost nobody chooses, and so gives you no information, is called a ____ distractor.",
            accept: ["dead", "dead distractor", "filler", "non-functioning", "non-functional", "nonfunctional", "implausible", "weak"],
            explain: "Dead distractors should be replaced with real misconceptions or removed.",
          },
          {
            type: "single",
            prompt: "In a programming ConcepTest about how many times range(1, 10) runs, which distractor is best supported by a common misconception?",
            options: [
              "100, because it is clearly too large and easy to rule out",
              "\"It depends on the computer\", for learners who are unsure",
              "7, chosen as a random number close to the right answer",
              "10, because the learner counts both the start and the end of the range",
            ],
            answer: 3,
            feedback: [
              "An obviously wrong option wastes a slot and gives no information.",
              "This is not a common belief about range, and it may add confusion without telling you anything useful.",
              "A random nearby number has no reasoning behind it, so a vote for it is hard to interpret.",
              "Correct. Treating the end value as included is a classic off-by-one misconception, so choosing 10 tells you exactly what the learner believes.",
            ],
            explain: "Good distractors correspond to specific, common reasoning errors, such as counting both ends of a range.",
          },
        ],
      },
    },
    {
      id: "structured-peer-formats",
      title: "Structured peer formats",
      summary: "Think-pair-share and its variants, the jigsaw, criteria-based peer review and pair programming roles: when each fits and how to run it so that everyone contributes.",
      lessons: [
        {
          id: "think-pair-share",
          title: "Think-pair-share and its variants",
          objectives: [
            "Run each stage of think-pair-share with a clear task and timing",
            "Choose between think-pair-share and a ConcepTest vote for a given question",
            "Select a variant of think-pair-share to suit a goal",
          ],
          body: `Think-pair-share, developed by Frank Lyman at the University of Maryland, is a widely used structured peer format. It is often shortened into "turn to your partner". Each of its three stages does a job, and each can be designed well or badly.

## The three stages

1. **Think.** Learners work alone on a question for a short, stated time, ideally writing something down. This protects slower and quieter thinkers, and it means everyone arrives at the pair stage with an idea of their own.
2. **Pair.** Partners share their thinking with a specific task: compare, find the strongest idea, find a disagreement, or improve one answer. Without a task, pairs often just take turns reading and stop.
3. **Share.** Some pairs report to the whole group. You choose who reports, with notice, and you ask for their partner's idea or the pair's best idea, not "what you thought".

## How it differs from Peer Instruction

Peer Instruction uses a multiple-choice question with one correct answer, a vote, and a revote. Think-pair-share suits **open questions**: interpreting a text, generating examples, planning an approach, connecting an idea to experience, or deciding what matters most. There is often no single right answer, so there is nothing to vote on, but there is a lot to compare.

| Use a ConcepTest vote when... | Use think-pair-share when... |
|---|---|
| There is one correct answer and known misconceptions | There are several reasonable answers |
| You want to see the spread of thinking as counts | You want a range of ideas, examples or interpretations |
| The aim is to resolve a disagreement | The aim is to generate, compare or improve ideas |

## Variants

| Variant | How it differs | Good for |
|---|---|---|
| Write-pair-share | The think stage produces a written answer | Making individual thinking visible and harder to abandon |
| Think-pair-square | Two pairs join to compare | Testing ideas against more views before the whole group |
| Pair-compare | Partners compare written answers and list the differences | Checking work or solutions |
| Timed-pair-share | Each partner talks for a set time while the other only listens | Making sure both partners are heard |

## Worked example: an unreliable narrator in a Year 10 English class

Ms Novak's class of 26 has just read a short story told by a narrator who may not be telling the whole truth.

1. **Think, in writing.** "Two minutes, no talking. Write one sentence: is the narrator reliable? Then copy one quotation that supports your view." She times it and walks the room, noticing who has written nothing yet and giving them a nudge: "Pick the part where you trusted him least."
2. **Pair, with a task.** "Read your sentence and quotation to your partner. Your partner's job is to find the weakest part of your evidence. Then swap. You have four minutes." The task forces partners to engage with each other's evidence rather than just listen.
3. **Share, with notice.** Before the pair stage ends, she says, "I'm going to ask three pairs to tell us the strongest piece of evidence their partner found." She calls on pairs she chose while circulating: one that argued "reliable", one "unreliable", and one that found a quotation nobody else had used.
4. **Record and connect.** She writes the three quotations on the board under "reliable" and "unreliable", and asks the class which one would be most convincing in an essay paragraph and why. The share stage leads directly into the next writing task.

Every learner wrote a claim, defended it, and heard at least one challenge. Three pairs' ideas reached the whole group in under five minutes.

## Common mistakes

- **Skipping the think stage.** "Turn and talk" straight away lets the faster or more confident partner set the direction. Even 60 seconds of silent writing changes the conversation.
- **A pair stage with no task.** "Discuss" often becomes two short monologues. Give partners something to do with each other's ideas.
- **Volunteers only in the share stage.** The same few people report every time. Choose pairs, give notice, and ask for the partner's idea, which also makes listening part of the task.
- **Misconception: "Think-pair-share is a filler or a warm-up."** Used well, it raises the quality of the ideas that reach the whole group and gives every learner a turn at talking.

## Where this applies

A team lead running a retrospective can use write-pair-share: everyone writes the biggest risk they see, pairs choose the one to raise, and pairs report each other's points. A mentor running a group session for new graduates can use timed-pair-share so that each person describes a recent problem without interruption.`,
          keyTerms: [
            {
              term: "Think-pair-share",
              definition: "A structure in which learners think alone, discuss with a partner using a specific task, and then share selected ideas with the whole group.",
            },
            {
              term: "Write-pair-share",
              definition: "A variant in which the think stage produces a written answer before pairing.",
            },
            {
              term: "Think-pair-square",
              definition: "A variant in which two pairs join to compare ideas before sharing with the whole group.",
            },
          ],
          exercise: {
            type: "order",
            title: "Sequence a write-pair-share",
            prompt: "A tutor in an adult education class runs a write-pair-share on \"What is the most important factor when choosing a mobile phone contract, and why?\" Put the tutor's actions in order.",
            items: [
              "Pose the question and say there will be two minutes of silent writing",
              "Learners write their factor and one reason",
              "Tell pairs their task: read each answer aloud, then agree on which reason is stronger",
              "Pairs discuss while the tutor listens in, notes contrasting answers and, before time is up, warns that two pairs will share their partner's reason",
              "Call on the chosen pairs and record their ideas on the board",
              "Ask the whole group which recorded reason would matter most for a low-income household",
            ],
            explain: "Writing before talking protects individual thinking. Pairs need a stated task. Listening in lets the tutor choose pairs with contrasting ideas, and giving notice before the share stage makes it fair. Recording ideas and then asking a further question connects the share stage to the next step of learning.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You run a workplace training session for new supervisors. You ask, \"What makes feedback to a team member useful?\" and say, \"Talk to your neighbour.\" After three minutes, you ask, \"Who would like to share?\" The same two confident participants answer, as they have all morning.",
              prompt: "What is the best change for your next think-pair-share?",
              options: [
                "Ask the two confident participants privately to hold back next time so that others get a turn",
                "Make the discussion longer so that quieter participants have more chance to speak and to prepare",
                "Replace the open question with a multiple-choice question and a vote for everyone",
                "Add silent writing, set a pair task, and choose pairs to report, with notice",
              ],
              answer: 3,
              feedback: [
                "Asking two people to hold back singles them out and does not give anyone else a structure for contributing. Others still have no prepared idea and no expectation of being asked.",
                "More time without a structure tends to give confident speakers longer, and the share stage would still default to volunteers.",
                "This question has several reasonable answers, so think-pair-share is the right format. A vote would force a single answer onto an open question.",
                "This repairs all three stages. Writing first gives everyone an idea of their own; a pair task, such as agreeing on the most important feature, makes partners engage; and choosing pairs with notice, reporting a partner's idea, spreads the share stage beyond the usual volunteers.",
              ],
              explain: "Think-pair-share works when each stage has a job: silent thinking, a pair task, and a share stage where you choose who reports, with notice.",
            },
            {
              type: "single",
              prompt: "Which question is better suited to think-pair-share than to a ConcepTest vote?",
              options: [
                "\"Which of these four graphs shows a negative correlation?\"",
                "\"Which force is larger when a lorry and a car collide?\" with four options",
                "\"What does this loop print?\" with four options to choose from",
                "\"How could the town council use the survey results we analysed?\"",
              ],
              answer: 3,
              feedback: [
                "This has one correct answer and likely misconceptions, so a vote and discussion would work well.",
                "This is a classic ConcepTest with one correct answer and a strong misconception.",
                "This is a prediction with one correct answer, ideal for a ConcepTest.",
                "Correct. This is an open question with many reasonable answers, which suits generating and comparing ideas.",
              ],
              explain: "Open questions with several reasonable answers suit think-pair-share. Questions with one correct answer and known misconceptions suit a ConcepTest vote.",
            },
          ],
          takeaways: [
            "Think-pair-share has three stages, each with a job: silent individual thinking, a pair task, and a share stage where you choose who reports.",
            "Use it for open questions; use a ConcepTest vote when there is one correct answer and known misconceptions.",
            "Variants such as write-pair-share, think-pair-square and timed-pair-share adjust the structure to the goal.",
          ],
        },
        {
          id: "jigsaw",
          title: "The jigsaw",
          objectives: [
            "Explain the structure of a jigsaw, including home groups, expert groups and the individual check",
            "Judge whether content suits a jigsaw",
            "Plan safeguards against weak experts, uneven pieces and absences",
          ],
          body: `In a **jigsaw**, each learner becomes the expert on one piece of the content and teaches it to their group. The approach was originally developed by the social psychologist Elliot Aronson and colleagues for newly desegregated schools in the United States, partly to replace competition between pupils with cooperation. Its key feature is **interdependence**: nobody can complete the final task without every other member's piece.

## The structure

1. **Home groups.** Learners sit in groups of, say, four. Each member is assigned one of four pieces of content.
2. **Expert groups.** Everyone with the same piece meets to study it together and prepare to teach it. This is where errors can be caught before they spread.
3. **Teach-back.** Learners return to their home groups and each teaches their piece in turn.
4. **Individual check.** Every learner completes a task or question that needs all the pieces. Without this, nobody is accountable for learning anything except their own piece.

## When a jigsaw fits

- The content divides into pieces of similar size and difficulty.
- Each piece makes sense on its own.
- A final task needs all the pieces together, such as a comparison, a decision or a problem.
- Learners can learn their piece from materials you provide, without needing you to teach it first.

If the pieces depend on each other in sequence, a jigsaw usually works badly: piece three makes no sense without piece two.

## Worked example: sampling methods in a research methods tutorial

Dr Mensah teaches a second-year research methods tutorial with 24 students. The topic is four sampling methods: simple random, stratified, cluster and convenience sampling.

1. **She forms six home groups of four** and gives each member a card with one method.
2. **She splits each expert group in two.** Six students per method is too many for one conversation, so each method has two expert groups of three.
3. **She gives each expert group a guide sheet** with four prompts: "Define it in one sentence. Give one realistic example. Name one weakness. Write one question to check that your home group understood."
4. **She checks the experts before teach-back.** Circulating, she finds that one cluster-sampling group has written "divide the population into groups and sample some people from every group", which describes stratified sampling. She asks, "In your example, do you survey every group, or only some groups?" The students correct it themselves.
5. **Teach-back with a check.** Each expert gets four minutes in the home group and must finish with their check question.
6. **Individual check.** Every student answers five short scenarios on their own, such as "A researcher randomly picks 10 schools and surveys every pupil in them. Which method is this?"

One student is absent, so in that home group, two members share the missing piece's materials. Results on the individual check are strong for three methods and weaker for cluster sampling, which she reteaches briefly in the next session.

:::warning The expert stage is your quality control
In a jigsaw, an error in one expert's understanding goes straight to everyone in their home group. Circulate in the expert stage, read what experts have written, and ask questions that make them check it.
:::

## Common mistakes

- **No individual check.** Learners attend closely to their own piece and drift during the others. A task that needs every piece makes listening worthwhile.
- **Teach-back as reading notes aloud.** Ask experts to give an example and finish with a check question for their group.
- **Uneven pieces.** If one piece is much harder or longer, its experts struggle and the timings break down. Balance the pieces or give the hard one more support.
- **Misconception: "A jigsaw saves time because learners teach each other."** It usually takes longer than you explaining four ideas. What it offers is interdependence and a reason for every learner to explain, not speed. Better test results are not a safe assumption either: five experiments with sixth-grade pupils found no average learning gain compared with individual work or usual teaching (Stanczak and colleagues, 2022). Use the individual check to see whether yours worked.

## Where this applies

A workplace onboarding programme can jigsaw four internal tools across a cohort of new starters, with a final task that needs all four. A secondary geography class can jigsaw four case studies of flood management. A volunteer coding club can jigsaw four parts of a game's code, with a final challenge that changes all four parts.`,
          keyTerms: [
            {
              term: "Jigsaw",
              definition: "A structure in which each home-group member becomes an expert on one piece of content in an expert group, then teaches it back to their home group.",
            },
            {
              term: "Expert group",
              definition: "The group of learners from different home groups who study the same piece of content and prepare to teach it.",
            },
            {
              term: "Interdependence",
              definition: "A design feature in which no individual can complete the task without contributions from the others.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Plan a jigsaw",
            prompt: `Choose content from your own teaching that could be divided into three to five pieces.

1. List the pieces and check that each makes sense on its own and is of similar difficulty.
2. Describe the home groups and expert groups for your group size, including what you will do if expert groups would be too large.
3. Write the guide sheet prompts for the expert stage.
4. Describe how you will check expert understanding before teach-back.
5. Write the individual check: at least three questions or a task that needs every piece.
6. Say what you will do if a learner is absent.`,
            guidance: `**What a strong answer contains**

- Pieces that are genuinely separable and roughly equal in difficulty, with a sentence explaining why.
- Group arithmetic that works for your real numbers, including splitting expert groups that would be larger than about four or five.
- Guide sheet prompts that produce something you can check: a definition, an example, a limitation and a check question.
- A specific quality-control plan for the expert stage, such as reading each group's definition and asking one probing question.
- An individual check that cannot be done without all the pieces.
- A plan for absences, such as doubling up a piece.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Separable, balanced pieces; workable group sizes; guide prompts produce checkable outputs; a clear expert-stage check; an individual task that needs every piece; an absence plan |
| Developing | A sensible plan, but no expert-stage check or no individual check, or pieces that depend on each other |
| Not yet | Content that does not divide, or a plan without groups, timing or accountability |

**Sample answer outline (workplace training, 16 new customer-service staff)**

- Pieces: refunds, complaints escalation, data protection requests, accessibility adjustments. Each has its own policy page.
- Home groups: four groups of four. Expert groups: four groups of four.
- Guide prompts: summarise the policy in two sentences; give one realistic customer case; name the most common mistake; write one check question.
- Expert-stage check: the trainer reads each group's summary and asks, "What would you do if the customer said...?"
- Individual check: four short customer cases, each needing a different policy, answered alone.
- Absence: two members of the smallest home group share one piece.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "In a jigsaw on four types of renewable energy with a Year 9 class, you skip the expert-stage check to save time. In the teach-back, you overhear one solar expert telling her home group that \"solar panels don't work at all on cloudy days\". Three home groups have already heard the same claim from their solar experts.",
              prompt: "What is the best response now?",
              options: [
                "Quietly correct the student you overheard and let the teach-back continue without interruption",
                "Pause, check the solar experts' sheet and correct the claim for the whole class",
                "Stop the jigsaw and teach all four energy types yourself, so that every group hears the same version",
                "Let it go for now and rely on the individual check at the end to reveal the error",
              ],
              answer: 1,
              feedback: [
                "Correcting one student leaves the other home groups with the misconception. They may answer the individual check wrongly without knowing why.",
                "The error came from the expert stage and has already spread to several groups, so a short whole-class correction fixes it everywhere at once. Asking the experts first keeps them involved, and an expert-stage check next time prevents a repeat.",
                "The jigsaw is still working for the other pieces. Abandoning it throws away that work to fix a problem that a short correction can solve.",
                "The individual check will show the error, but by then learners will have rehearsed it. It is better to fix it as soon as you know it has spread.",
              ],
              explain: "In a jigsaw, expert errors spread to every home group. Correct widely spread errors quickly with the whole class, and build in an expert-stage check to catch them earlier.",
            },
            {
              type: "multi",
              prompt: "Which features make content suitable for a jigsaw? Select all that apply.",
              options: [
                "A final task needs all the pieces together",
                "Each piece makes sense without the others",
                "Each piece builds directly on the previous one",
                "The content divides into pieces of similar size and difficulty",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Yes. A final task that needs every piece creates interdependence and makes listening during teach-back worthwhile.",
                "Yes. Experts need to be able to learn their piece without the others.",
                "No. If pieces depend on each other in sequence, learners cannot understand later pieces without earlier ones, so the jigsaw breaks down.",
                "Yes. Balanced pieces keep the timings and the experts' workload fair.",
              ],
              explain: "Jigsaws suit content that divides into balanced, independent pieces, followed by a task that needs all of them.",
            },
          ],
          takeaways: [
            "A jigsaw has home groups, expert groups, teach-back and an individual check that needs every piece.",
            "The expert stage is your quality control: errors there spread to every home group.",
            "Use jigsaws for balanced, independent pieces of content; expect them to take longer than explaining, in exchange for interdependence and active processing.",
          ],
        },
        {
          id: "peer-review-and-pair-programming",
          title: "Peer review and pair programming roles",
          objectives: [
            "Set up criteria-based peer review that produces specific, usable feedback",
            "Describe the driver and navigator roles and run role switches",
            "Recognise and correct common breakdowns in peer review and pairing",
          ],
          body: `Peer review and pair programming look different, but they share a principle: peers work best when they have **defined roles** and **explicit criteria**. Without them, peer review becomes vague praise or proofreading, and pair programming becomes one person typing while the other watches.

## Criteria-based peer review

In **criteria-based peer review**, reviewers comment against stated criteria and point to evidence in the work.

1. **Share two to four criteria in advance**, the same ones the work will be judged against. Fewer, clearer criteria produce better comments than a long checklist.
2. **Calibrate first.** Review one sample piece together as a whole group. Agree what meeting each criterion looks like. This is a light version of the calibration covered in depth in Mentor Feedback Calibration.
3. **Use a comment structure.** For each criterion: one thing that meets it, with a pointer to where; one question; one specific suggestion.
4. **Let the author lead.** Authors say which criterion they most want feedback on, and they decide what to change.

:::example Peer review in a writing workshop
In an adult creative writing class, the criteria for a short scene are: "the reader knows whose point of view we are in", "dialogue reveals something the narration does not", and "the scene ends differently from how it began". A reviewer writes: "Point of view: clear until paragraph 4, where we suddenly hear the brother's thoughts. Question: is that deliberate? Suggestion: if not, show his reaction through what he does instead." That is far more usable than "I loved it, maybe tighten it up".
:::

## Pair programming roles

In **pair programming**, two people work on one task at one computer, or one shared screen.

| Role | Responsibilities | What it is not |
|---|---|---|
| Driver | Types; handles the current line; says what they are doing | Working alone while the navigator watches |
| Navigator | Reviews each line; thinks about the next step and the overall goal; spots errors; suggests tests | Dictating keystrokes, or sitting back as a spectator |

Partners **switch roles regularly**, for example every 10 to 15 minutes or at each completed step (a common convention, not a tested interval), so that both people both type and think ahead.

## Worked example: pairing in a coding bootcamp

Kofi is a teaching assistant on a bootcamp. In a pair exercise to build a function that validates email addresses, he notices that in most pairs one person types for the whole session. When he asks the quieter partners to explain the code, several cannot.

**What he changes for the next exercise:**

1. **He names the roles** at the start, with the table above on screen.
2. **He sets a visible timer** and says, "Every 12 minutes, swap the keyboard, even in the middle of a line."
3. **He gives the navigator a job description**: "Say what you want next, not which keys to press. Ask 'What happens if the input is empty?' before the driver moves on."
4. **He asks the less experienced partner to drive first**, so that they start with their hands on the work.
5. **He ends with an individual check.** He asks one person from each of three pairs, chosen at random, to explain a specific line of their pair's code.

This time, the quieter partners can explain the code, and two navigators catch a bug before it is run: the function accepted an address with nothing before the @ sign.

## Common mistakes

- **"Swap your work and give feedback."** Without criteria, reviewers either praise vaguely or correct spelling. Give criteria and a comment structure.
- **No calibration.** Reviewers apply criteria very differently unless they see an example first.
- **The keyboard hog.** The more experienced partner drives all session. Use timed switches and let the less experienced person drive first.
- **Misconception: "Pair programming means splitting the task and working side by side."** Pairing means both people working on the same thing at the same time, in different roles. Splitting the task is parallel work, which has its place but is not pairing.

## Where this applies

Open-source projects use criteria-based review in their pull request templates. Workplace teams use pairing to onboard new developers. Schools use paired roles in science practicals, such as one learner handling the equipment while the other records and checks the method, switching halfway.`,
          keyTerms: [
            {
              term: "Criteria-based peer review",
              definition: "Peer feedback in which reviewers comment against stated criteria and point to specific evidence in the work.",
            },
            {
              term: "Driver",
              definition: "In pair programming, the partner who types and handles the current line, saying what they are doing.",
            },
            {
              term: "Navigator",
              definition: "In pair programming, the partner who reviews each line, thinks ahead, keeps the goal in view and spots errors.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the role to the behaviour",
            prompt: "Match each role to the behaviour that shows it being done well.",
            pairs: [
              ["Driver", "Types the code and says aloud what the current line is meant to do"],
              [
                "Navigator",
                "Asks \"What happens if the list is empty?\" before the driver moves on",
              ],
              [
                "Reviewer in criteria-based peer review",
                "Writes \"Criterion 2 is met in your second table; I'm not sure criterion 3 is, because the units are missing\"",
              ],
              [
                "Author in criteria-based peer review",
                "Asks reviewers to focus on whether the argument in section 2 is convincing, then decides which suggestions to act on",
              ],
              [
                "Facilitator during pair programming",
                "Times the role switches and asks a randomly chosen partner to explain a line",
              ],
            ],
            explain: "The driver handles the current line and narrates it; the navigator thinks ahead and tests assumptions; the reviewer comments against criteria with evidence; the author directs the feedback and owns the decisions; and the facilitator keeps the roles working and checks individual understanding.",
          },
          check: [
            {
              type: "scenario",
              scenario: "In a university lab, students review each other's lab reports. You hand out the reports and say, \"Give your partner some feedback.\" Most comments are \"Good job!\" or corrections to spelling. Students say the feedback did not help them improve.",
              prompt: "What is the most effective change for the next review session?",
              options: [
                "Have the most able students review everyone's reports, since their feedback will be the most accurate",
                "Drop peer review and give all the feedback yourself, with comments on every report",
                "Give three criteria, calibrate on a sample report, and set a comment structure",
                "Tell students to be more critical, and explain that kind but vague praise does not help anyone",
              ],
              answer: 2,
              feedback: [
                "This puts a heavy load on a few students, creates a status difference, and denies everyone else the learning that comes from reviewing.",
                "Your feedback is valuable, but students lose the practice of judging work against criteria, which helps them improve their own work.",
                "Criteria from the marking guide tell reviewers what to look for, agreeing on a sample calibrates their judgement, and asking for a strength, a question and a suggestion per criterion turns impressions into specific, usable feedback.",
                "\"Be more critical\" without criteria tends to produce harsher but still vague comments, or more spelling corrections.",
              ],
              explain: "Criteria, calibration on a sample, and a comment structure turn peer review from vague praise into specific, usable feedback.",
            },
            {
              type: "single",
              prompt: "In a pair programming session, a navigator keeps saying, \"Now type 'for', space, open bracket...\" What is the best guidance to give?",
              options: [
                "Stay quiet and let the driver work it out alone, stepping in only when they get stuck",
                "Describe what the code should do next, then let the driver decide exactly how to type it",
                "Take over the keyboard for a while, since you clearly know exactly what to type",
                "Keep dictating for now, line by line, to keep the pair moving",
              ],
              answer: 1,
              feedback: [
                "A silent navigator gives up the reviewing and thinking-ahead role, so the pair loses its main benefit.",
                "Correct. The navigator works at a higher level, on intent, the next step and possible errors, which leaves the driver thinking rather than transcribing.",
                "Taking over makes the other partner a spectator, which is the breakdown roles are meant to prevent.",
                "Dictation may be quick, but the driver is not thinking, so they learn little and the navigator gets no review.",
              ],
              explain: "Navigators describe intent and look ahead; drivers decide how to express it in code. Dictation collapses both roles into one person's thinking.",
            },
          ],
          takeaways: [
            "Peer review works when reviewers have a few explicit criteria, a calibration example and a comment structure, and authors lead.",
            "In pair programming, the driver handles the current line and the navigator thinks ahead; switch roles regularly.",
            "Roles and criteria turn peer work from vague or one-sided into specific and shared.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "You run a jigsaw on four causes of the First World War with a history class. In the individual check, almost everyone answers questions on three causes well, but most learners get the questions on the alliance system wrong. In two home groups, the alliance experts were absent and nobody covered that piece.",
            prompt: "What is the best response?",
            options: [
              "Avoid jigsaws with this class for now and teach the causes directly instead",
              "Accept the result, because the absences were outside your control and the other causes went well",
              "Reteach the alliance system briefly to everyone, and plan for absences by doubling up pieces",
              "Ask the alliance experts who were present to reteach the alliance system to the whole class next lesson",
            ],
            answer: 2,
            feedback: [
              "Absences are a solvable design problem. Avoiding the format loses its benefits for the sake of one fixable issue.",
              "Learners would leave with a gap in a key cause. You have the evidence to fix it, and absences are predictable enough to plan for.",
              "The individual check has shown a specific gap, so a short reteach fixes it for everyone. Planning for absences addresses the cause, so the next jigsaw is more robust.",
              "This could work, but the check suggests that even groups with experts struggled, so the experts may not be secure enough to reteach the whole class.",
            ],
            explain: "An individual check shows which pieces did not transfer. Reteach the gap and design for absences in future jigsaws.",
          },
          {
            type: "scenario",
            scenario: "In a volunteer coding club, you pair a 15-year-old who has coded for three years with a 12-year-old in their second session. Ten minutes in, the older learner is typing quickly and the younger one is watching quietly.",
            prompt: "What is the most useful intervention?",
            options: [
              "Leave them for now and let the younger learner watch an expert at work",
              "Move the younger learner to work alone on an easier task that matches their experience",
              "Have the younger learner drive and the older one navigate, with a timer for swapping",
              "Tell the older learner to slow down and explain each line so that the younger one can keep up",
            ],
            answer: 2,
            feedback: [
              "Watching can help for a short while, but without a role the younger learner is unlikely to be able to explain or reproduce the code.",
              "This gives the younger learner practice but loses the benefits of working with a more experienced peer, and may feel like a demotion in their second session.",
              "Putting the less experienced learner on the keyboard gives them hands-on practice, and the navigator role gives the experienced learner a real job: explaining intent and spotting errors. Both learn, and the timer keeps the roles fair.",
              "Slowing down and explaining still leaves one person doing all the work. The younger learner is watching more slowly, not participating.",
            ],
            explain: "Mismatched pairs work when the less experienced partner drives and the more experienced partner navigates, with regular, timed switches.",
          },
          {
            type: "single",
            prompt: "A trainer has four short policy documents and wants every participant to understand all four, with a final task that compares them. Which format fits best?",
            options: [
              "Pair programming, with partners swapping between policies",
              "A single ConcepTest on the first policy, then a summary",
              "Think-pair-share on \"What do you think of these policies?\"",
              "A jigsaw, with an individual task that needs all four policies",
            ],
            answer: 3,
            feedback: [
              "Pair programming is for building something together, not for learning four documents.",
              "One ConcepTest could check one idea, and a summary is mostly telling, so the content of all four policies would not get across.",
              "An open discussion without first learning the content would mostly produce opinions, not understanding of all four policies.",
              "Correct. The content divides into four independent pieces, and a comparison task creates interdependence.",
            ],
            explain: "Jigsaws suit content that divides into independent pieces followed by a task that needs them all.",
          },
          {
            type: "multi",
            prompt: "Which practices make criteria-based peer review more useful? Select all that apply.",
            options: [
              "Asking reviewers to point to where in the work each comment applies",
              "Asking reviewers to give an overall mark out of ten before writing comments",
              "Giving reviewers a long checklist of twenty criteria",
              "Reviewing one sample piece together before reviewing each other's work",
            ],
            answers: [0, 3],
            feedback: [
              "Yes. Pointing to evidence makes feedback specific and checkable.",
              "No. A mark draws attention away from the comments and turns review into ranking. Specific comments against criteria are what authors can act on.",
              "No. A long checklist spreads attention thin and tends to produce tick-box comments. Two to four clear criteria work better.",
              "Yes. A shared sample calibrates what meeting each criterion looks like.",
            ],
            explain: "Few clear criteria, calibration on a sample and evidence-based comments make peer review useful; long checklists and marks out of ten do not.",
          },
          {
            type: "order",
            prompt: "Put the stages of a jigsaw in order.",
            items: [
              "Form home groups and assign each member a piece",
              "Experts with the same piece meet and prepare using a guide sheet",
              "The facilitator checks each expert group's understanding",
              "Experts return to their home groups and teach their piece, ending with a check question",
              "Every learner completes an individual task that needs all the pieces",
            ],
            explain: "Home groups and pieces come first; experts prepare together; the facilitator checks them before errors can spread; teach-back follows; and the individual task makes everyone accountable for all the pieces.",
          },
          {
            type: "fill",
            prompt: "In pair programming, the partner who types and handles the current line is the driver, and the partner who reviews, thinks ahead and spots errors is the ____.",
            accept: ["navigator", "the navigator"],
            explain: "Driver and navigator roles split the work of typing from the work of reviewing and planning, and partners switch regularly.",
          },
        ],
      },
    },
    {
      id: "facilitating-peer-discussion",
      title: "Facilitating peer discussion",
      summary: "Form groups for a purpose, listen in without taking over, and stop status from deciding whose reasoning gets heard, then test your decisions in a facilitation simulation.",
      lessons: [
        {
          id: "forming-groups",
          title: "Forming pairs and groups",
          objectives: [
            "Choose a group size that suits the task and the risks of domination and loafing",
            "Compare ways of forming groups (neighbours, by vote, random, designed, self-chosen) and their trade-offs",
            "Plan grouping for a session, including odd numbers and late arrivals",
          ],
          body: `Who talks to whom shapes what gets said. Grouping is often left to where people happen to sit, which is sometimes the right choice and sometimes the reason a discussion fails.

## Group size

| Size | Strengths | Risks |
|---|---|---|
| Pairs | Everyone must talk; quick to form; the default for Peer Instruction | Two people who share a misconception have no one to challenge them |
| Threes | Absorbs odd numbers; a third view can break a tie | One person can be left out of a conversation between the other two |
| Fours | Several perspectives; suits jigsaws and larger tasks | Domination and social loafing become easier |
| Five or more | Useful for some project work | Most members become listeners in a discussion |

For a ConcepTest, pairs are the usual default. That is a convention based on giving everyone airtime, not a measured best size. Larger groups make sense when the task genuinely needs several people.

## Ways of forming groups

| Method | How | Trade-offs |
|---|---|---|
| Neighbours | "Turn to the person next to you" | Fastest; but people sit with friends and with people who think like them |
| By vote | "Find someone who chose a different answer" | Builds in disagreement; takes a little movement and works best with visible votes |
| Random | Numbered cards, counting off, or a random tool | Fair and mixes people; may produce pairs with no shared language or very wide gaps |
| Designed by you | You plan pairs using what you know about learners | Lets you mix experience and avoid known problems; takes preparation and knowledge of the group |
| Self-chosen | Learners pick partners | Comfortable; tends to form cliques and leave some people last to be chosen |

**Stable or rotating?** Keeping the same pairs for a session builds trust and saves time. Rotating across sessions means learners hear a wider range of reasoning and are less locked into one partner's views.

## Avoid isolating people

When you design groups, avoid putting someone in a position where they are the only one of their kind in a way that may leave them isolated: the only beginner among experienced people, for example, or the only person still building confidence in the session's language, with no one to support them. Inclusive Group Learning covers group formation and equity in depth.

## Worked example: a volunteer coding club

Sana leads a Saturday coding club for 18 young people aged 10 to 16, in a library meeting room. She plans two kinds of peer work for the session.

1. **For ConcepTests, she uses pairs formed by vote.** After each finger vote, she says, "Find someone near you who showed a different number." If everyone near someone agrees, that person joins the nearest pair to make a three.
2. **For the 30-minute project, she designs threes in advance.** She mixes experience without creating wide gaps: each three has one learner who has attended for over a term and two newer ones, but she avoids putting a 16-year-old expert with two 10-year-olds in their first session, where the gap would likely turn discussion into one person telling the others what to do.
3. **She keeps two learners who argued last week apart**, and quietly makes sure the club's one new member is with a friendly, patient regular.
4. **She plans for change.** Two more learners arrive late. She has picked two threes that could each take one more, so each latecomer makes a four, and a volunteer helper checks in on both groups in the main room.

By the end of the session, every learner has talked in a pair at least three times and worked in a designed group once.

## Common mistakes

- **Always using neighbours.** Learners keep hearing the same people, often those who think as they do. Mix grouping methods across a session or a week.
- **Groups that are too large for the task.** A discussion in sixes leaves most people listening.
- **Self-chosen groups by default.** Some learners are always chosen last, which is visible to everyone.
- **Misconception: "Mixed grouping means the strongest with the weakest."** A very wide gap often turns discussion into tutoring, with one person explaining and the other nodding. Moderate differences in experience usually produce more genuine discussion.

## Where this applies

A university lecturer with fixed tiered seating may rely on neighbours but add "find someone with a different answer" for ConcepTests. A workplace trainer running a two-day course can design groups for day two using what they learned about participants on day one.`,
          keyTerms: [
            {
              term: "Pairing by vote",
              definition: "Forming pairs from people who chose different answers, so that disagreement is built into the discussion.",
            },
            {
              term: "Designed grouping",
              definition: "Groups planned in advance by the facilitator using what they know about learners.",
            },
            {
              term: "Rotating groups",
              definition: "Changing who works with whom across activities or sessions, so that learners hear a wider range of reasoning.",
            },
          ],
          exercise: {
            type: "match",
            title: "Choose the grouping",
            prompt: "Match each situation to the grouping approach that fits it best.",
            pairs: [
              [
                "A ConcepTest has just produced a clear split between two answers",
                "Pair people who chose different answers",
              ],
              [
                "A fast check-in question in a 200-seat lecture theatre with fixed seats",
                "Neighbours, turning to the person beside them",
              ],
              [
                "A new cohort where friendship groups are already forming cliques",
                "Random grouping, such as numbered cards",
              ],
              [
                "A project task where you know learners' experience levels and want moderate mixing",
                "Groups designed in advance by you",
              ],
              [
                "A ten-week course where learners have always worked with the same partner",
                "Rotate partners for the next activities",
              ],
            ],
            explain: "Pairing by vote builds in disagreement; neighbours are fastest in fixed seating; random grouping breaks up cliques fairly; designed groups let you use what you know; and rotation widens the range of reasoning learners hear.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You teach a weekly evening Spanish conversation course for 16 adults. For six weeks, learners have chosen their own partners. You notice that two learners always end up working together because nobody picks them, and that the same two confident friends dominate the feedback at the end.",
              prompt: "What is the best change to your grouping?",
              options: [
                "Rotate partners, chosen randomly or by you, and explain why",
                "Put the two learners nobody picks with the two most confident learners, so that they get support",
                "Move to groups of four, with the friends spread across different groups",
                "Keep self-chosen pairs but ask the two confident friends to split up and work with others",
              ],
              answer: 0,
              feedback: [
                "Rotation removes the public experience of not being chosen, mixes the confident friends with others, and gives everyone practice with different speakers. Explaining that mixing partners helps everyone hear different speakers makes the change feel like a teaching decision, not a punishment, and pairs stay the default size.",
                "This makes a visible statement about who is unpopular and who is confident, and the confident learners may simply take over.",
                "Larger groups hide the problem rather than solving it, and they make domination easier in a conversation class.",
                "Splitting one pair singles out those two and leaves the experience of being chosen last unchanged for others.",
              ],
              explain: "Self-chosen grouping by default tends to create cliques and leave some people unchosen. Rotating, facilitator-chosen pairs are fairer and widen who hears whom.",
            },
            {
              type: "single",
              prompt: "Why are pairs usually better than groups of four for discussing a ConcepTest?",
              options: [
                "Pairs always contain one person with the correct answer, so someone can lead",
                "In a pair everyone has to talk, so there is less room for anyone to dominate or drift",
                "Pairs need no instructions, so discussion can start the moment the vote ends",
                "Groups of four take too long to reach agreement on a single answer",
              ],
              answer: 1,
              feedback: [
                "Pairs can easily contain two people with the same wrong answer, which is why pairing by vote helps.",
                "Correct. In a pair everyone has to talk, so pairs maximise the number of people explaining and reduce the risks of domination and social loafing.",
                "Pairs still need a clear task, such as convincing a partner with a reason.",
                "Groups of four can agree quickly enough; the problem is that their agreement may reflect the loudest member.",
              ],
              explain: "For short conceptual discussions, pairs keep everyone talking and limit domination and loafing.",
            },
          ],
          takeaways: [
            "Pairs are the default for ConcepTests; use larger groups only when the task needs them.",
            "Neighbours are fast, pairing by vote builds in disagreement, random grouping is fair, designed grouping uses your knowledge, and self-chosen grouping risks cliques.",
            "Rotate partners over time and avoid groupings that leave someone isolated.",
          ],
        },
        {
          id: "listening-in",
          title: "Listening in and intervening lightly",
          objectives: [
            "Plan what to listen for while learners discuss",
            "Choose light-touch interventions that keep reasoning with the learners",
            "Use what you hear to time the discussion and shape the explanation",
          ],
          body: `While learners discuss, you are collecting evidence. **Listening in** means circulating to hear how learners are reasoning, without taking over. What you hear tells you how the question is working, when to stop, and what your explanation needs to address.

## What to listen for

| What you hear | What it tells you |
|---|---|
| "Because...", "If... then...", "But what about..." | Reasoning is happening |
| Phrases that match a distractor's misconception | Which misconceptions are active, in learners' own words |
| "It depends what they mean by..." | The wording may be ambiguous |
| One voice for a long time | Possible domination |
| Instant agreement, then chat | Both partners chose the same answer, or the question was too easy |
| Silence | Confusion, nothing to reason with, or discomfort |

Note two or three quotations you could use later, and a rough sense of which arguments are common.

## How to circulate

- **Plan a route** that reaches the back and the edges, not just the people nearest you.
- **Stand slightly back.** Leaning into a pair turns their discussion into a conversation with you.
- **In large rooms, sample.** Visit a few pairs in each area rather than trying to hear everyone.

## Light-touch interventions

Your aim is to keep the reasoning with the learners. Ask one question and move on.

| Situation | A light-touch move |
|---|---|
| A pair agrees quickly | "What would someone who chose B say? Can you answer them?" |
| A pair is stuck | "What do you know for sure here? Start from that." |
| One partner dominates | "What's your reasoning, Sam? I'd like to hear both." |
| A pair asks, "Which is right?" | "What would convince you? I'll tell you after the revote." |
| A pair argues about wording | Note it as evidence about the question, and clarify for the whole room if needed |

## When to end the discussion

End when most conversations have run their course: the noise level drops, or talk moves away from the question. Give a short warning ("Thirty seconds to finish your point"), then revote.

## Worked example: a recursion question in a university tutorial

Wei is a teaching assistant running a first-year programming tutorial of 30 students. The ConcepTest asks what a short recursive function returns for an input of 3. First vote: the correct answer and one distractor are close, which suggests a good discussion.

1. **She plans a route** that starts at the back corner, where students often go quiet, and works forward.
2. **At the first pair**, she hears: "It returns straight away when n is 3, because that's the first call." That is the misconception behind the distractor: believing the first call returns before the recursive calls finish. She writes it down.
3. **At the second pair**, both chose the same answer and are now talking about the weekend. She asks, "What would someone who chose the other answer say?" and moves on. Glancing back, she sees one of them tracing the calls on paper.
4. **At the third pair**, one student has done all the talking. Wei asks the quieter partner, "What made you choose your answer?" The quieter student gives the correct trace, slowly.
5. **A pair asks her directly which answer is right.** She smiles: "Convince each other. I'll explain after the revote."
6. **She ends the discussion** when the room quietens and gives a 30-second warning.
7. **In the explanation**, she uses the quotation from the first pair without naming anyone: "I heard someone say it returns straight away because it's the first call. That's a really common idea. Let's trace why the first call is actually the last to finish."

## Common mistakes

- **Teaching one pair at length.** While you explain to one pair, the rest of the room loses your attention and, if others see you giving the answer, their discussion stops.
- **Answering "Which is right?"** It ends the discussion for that pair, and often for their neighbours too.
- **Only visiting the front.** You will hear a biased sample of the room.
- **Misconception: "Circulating is about keeping people on task."** It does that, but its main purpose is gathering evidence about thinking. Go with something to listen for.

## Where this applies

Workplace trainers can listen in on table discussions in the same way, and mentors in online sessions can rotate through breakout rooms with the same light-touch moves. In every setting, decide before the discussion what you are listening for.`,
          keyTerms: [
            {
              term: "Listening in",
              definition: "Circulating during peer discussion to hear how learners are reasoning, without taking over.",
            },
            {
              term: "Light-touch intervention",
              definition: "A short question or prompt that redirects a discussion while leaving the reasoning with the learners.",
            },
            {
              term: "Sampling",
              definition: "Visiting a selection of pairs across the room to get a fair picture when you cannot hear everyone.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write a listening-in plan",
            prompt: `Choose a ConcepTest you have written (or the one from Module 3's exercise) and a group you teach.

1. Sketch your route around the room, or your rotation through breakout rooms, and say why.
2. For each distractor, write a phrase you would expect to hear from someone who chose it.
3. Write the light-touch question you would use for each of these: a pair that agrees instantly, a stuck pair, one partner dominating, and a pair asking you for the answer.
4. Say how you will decide when to end the discussion.
5. Say how you will use what you hear in the explanation, including how you will quote learners without exposing anyone.`,
            guidance: `**What a strong answer contains**

- A route or rotation that deliberately reaches places you usually miss, with a reason.
- Expected phrases written in learner language, one for each distractor, which you can recognise quickly while circulating.
- Interventions that are questions, not explanations, and that hand reasoning back to the learners.
- A concrete signal for ending the discussion, such as noise level or off-topic talk, plus a short warning.
- A plan for using quotations anonymously, or with permission, in the explanation phase.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | A deliberate route; expected phrases for every distractor; four question-based interventions; a clear ending signal; anonymous or permission-based use of quotations |
| Developing | A general plan to "walk around", or interventions that give hints or answers |
| Not yet | No plan for what to listen for, or interventions that take over the discussion |

**Sample answer outline (the Python references question from Module 3)**

- Route: start at the back left, where two quiet groups sit, then work clockwise.
- Expected phrases: for [1, 2], "b is a copy, so a doesn't change"; for the error option, "you have to make b a list first".
- Interventions: agree instantly, "What would someone who said [1, 2] say?"; stuck, "Draw a box for the list. Where do the names point?"; dominating, "I'd like to hear your partner's reason"; asking for the answer, "I'll tell you after the revote".
- Ending: when most pairs have stopped tracing, warn "30 seconds", then revote.
- Use: "I heard someone say b is a copy. Here's why that's a common idea and where it breaks."`,
          },
          check: [
            {
              type: "scenario",
              scenario: "During peer discussion in a workplace Excel course, a pair waves you over and asks, \"Just tell us, is it B or C?\" Several nearby pairs look up to listen.",
              prompt: "What is the best response?",
              options: [
                "Tell them it's C, quietly, and move on to the next pair",
                "Sit down with the pair and explain the concept fully, since they are clearly stuck and asking for help",
                "Ask what would convince them, point to the sample sheet, and promise the answer after the revote",
                "Remind them that asking for the answer defeats the purpose, and that they should trust their own discussion",
              ],
              answer: 2,
              feedback: [
                "Nearby pairs may well hear or guess, and their discussions will stop. The pair stops reasoning too, and the revote no longer tells you what discussion achieved.",
                "A long explanation to one pair takes you away from everyone else and turns the discussion into a mini-lecture for two people.",
                "This hands the reasoning back with a concrete way to test it, and tells everyone the answer is coming later. The pair, and the neighbours who were listening, are likely to keep working on it while you move on.",
                "This is true but sounds like a reprimand, which may discourage the pair from asking questions at all. It also gives them no way forward.",
              ],
              explain: "When asked for the answer during discussion, redirect with a question or a way to test their ideas, promise the explanation later, and move on.",
            },
            {
              type: "multi",
              prompt: "Which of these are good reasons to listen in during peer discussion? Select all that apply.",
              options: [
                "To hear which misconceptions are active, in learners' own words",
                "To give each pair the correct answer as soon as possible",
                "To make sure every pair has agreed on one answer before you call time",
                "To judge when conversations are running down and it is time to call the revote",
              ],
              answers: [0, 3],
              feedback: [
                "Yes. Learners' own phrases make the explanation more targeted and show which distractors are doing work.",
                "No. Giving answers during discussion stops reasoning and makes the revote meaningless.",
                "No. Agreement is not the goal. Pairs can still disagree at the end, and the revote is where they show it. Listening does help you judge when conversations have run their course.",
                "Yes. What you hear tells you whether pairs are still reasoning or have drifted off the question.",
              ],
              explain: "Listening in gathers evidence about the reasoning in the room and about when to stop. It is not a way to deliver answers early or steer pairs into agreement.",
            },
          ],
          takeaways: [
            "Listening in is evidence-gathering: listen for reasoning, misconception phrases, wording disputes and unequal airtime.",
            "Intervene with one short question that hands reasoning back, then move on; do not give answers during discussion.",
            "End when conversations run their course, and use what you heard, anonymously, in the explanation.",
          ],
        },
        {
          id: "status-and-equity",
          title: "Status and equity: whose reasoning gets heard",
          objectives: [
            "Recognise signs that status, rather than reasoning, is deciding outcomes in a discussion",
            "Apply structures that make more learners' reasoning heard",
            "Notice and adjust your own contribution to status effects",
          ],
          body: `In any group, people form shared expectations about whose contributions are competent and worth listening to. This is **status**. It can rest on perceived ability, confidence, fluency in the session's language, age, seniority at work or popularity, and it often has little to do with the quality of someone's reasoning in the moment. In peer discussion, status decides whose answer the pair adopts unless your design gets in the way.

## Signs that status is deciding

- The same person speaks first in every discussion.
- One person's idea is adopted, and later repeated by others as if it were the group's.
- A quieter learner starts a point and is interrupted or ignored.
- Pairs report "we think" when only one partner could explain it.
- In the revote, people switch towards a high-status partner's answer whether or not it is right.

## Why it matters for peer instruction

Peer Instruction relies on the best reasoning winning. If status wins instead, a confident wrong answer spreads and a hesitant correct one disappears. Learners who are routinely ignored also learn that their thinking does not count, and stop offering it.

## Structures that redistribute who is heard

| Structure | How it helps |
|---|---|
| Individual vote first | Everyone has a committed position before anyone speaks |
| Structured turns | "Each partner explains for one minute, without interruption. Before you reply, say your partner's reason back to them" |
| Reason-giving norms | "We change our minds for reasons, not for people" |
| Random reporters | Anyone may be asked to explain, so everyone needs to understand |
| Rotating roles | Recorder, explainer and checker change hands |
| Assigning competence | You publicly name a specific, real intellectual contribution from a learner others tend to overlook |

**Assigning competence** comes from Complex Instruction, an approach to group work developed by Elizabeth Cohen and Rachel Lotan. It must be genuine and specific: "Ama noticed that the units don't match, and that's exactly the check this problem needs." Generic praise does not change how peers see someone's reasoning.

## Your own status effects

You are part of the status system. Notice whom you call on, whose answers you build on, and whose ideas you repeat in your explanation. If you only quote the confident voices, you confirm their status.

## Worked example: a first-year computing tutorial

In Dr Lindqvist's tutorial of 24, she notices that Jun, who speaks quietly and hesitantly, often has correct reasoning that her partner talks over. In one ConcepTest, Jun voted correctly and her partner did not; after discussion, both chose the partner's wrong answer.

For the next ConcepTest, she changes three things:

1. **Structured turns.** "Each partner explains for one minute, without interruption. Before you reply, say your partner's reason back to them. The person whose first name comes later in the alphabet starts." Restating makes sure each reason is heard, not just given time. The rule is neutral, so it doesn't reveal which answer was less popular. Next time, the other partner starts.
2. **A norm, said aloud.** "Change your mind only if you hear a reason you can't answer."
3. **Assigning competence in the explanation.** Having heard Jun's trace while listening in, she asks her quietly whether she would be happy to share it. Jun agrees, so in the explanation Dr Lindqvist asks, "Jun, can you show the step where you tracked the variable? That was the key move." Jun shows it, and Dr Lindqvist names why it matters. If Jun had said no, she would have described the step herself, and credited Jun only if Jun was comfortable with that.

Over the next weeks, other students begin to ask Jun how she approached problems.

## Common mistakes

- **Misconception: "If everyone gets equal time, status doesn't matter."** Equal time is not equal hearing. A high-status speaker's point is often adopted while a low-status speaker's identical point is ignored.
- **Generic praise as a fix.** "Great job, Jun!" does not change how peers judge her reasoning. Name the specific contribution.
- **Putting someone on the spot without preparation.** Calling on a quiet learner cold, with the whole room watching, can backfire. Listen in first, so you know they have something to say, and ask them privately whether you can call on them.

## Where this applies

In workplace training, seniority often decides whose view wins at a table. In volunteer groups, length of membership does. The same structures help. For the wider picture of inclusion in groups, see Inclusive Group Learning.`,
          keyTerms: [
            {
              term: "Status",
              definition: "Shared expectations in a group about whose contributions are competent and worth listening to, often unrelated to the quality of reasoning.",
            },
            {
              term: "Assigning competence",
              definition: "Publicly naming a specific, genuine intellectual contribution of a learner whom peers tend to overlook, to change how their reasoning is perceived.",
            },
            {
              term: "Structured turns",
              definition: "Rules about who speaks first and for how long, used to make sure each person's reasoning is heard.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Facilitation simulation: one class, three decisions",
            prompt: `Read this case and decide what you would do at each moment. Write your decision and the reason for it, and predict what will happen next in the class.

You teach a two-hour workplace course on data visualisation to 16 staff from different teams, including two senior managers. Your ConcepTest asks which chart would let a viewer compare most precisely how much one department spends in each of five budget categories.

**Moment 1.** First vote, by cards held against chests: pie chart 3, stacked bar 2, sorted horizontal bar (the answer you intended) 6, line chart 5. Several people chose line chart, which suggests a misconception about what line charts are for.

**Moment 2.** You form pairs by vote. Listening in, you notice that at one table a senior manager has said, "Line charts are always clearest, that's what the board likes," and his partner, a junior analyst who chose the sorted bar, has gone quiet.

**Moment 3.** Revote: sorted bar 10, line chart 4, pie 2, stacked bar 0. You are about to explain. You heard the junior analyst give a clear reason earlier, before the manager spoke.

For each moment:
1. What do you do?
2. Why?
3. What do you expect to happen next?`,
            guidance: `**What a strong answer contains**

- **Moment 1:** a decision grounded in the distribution. Fewer than half chose the intended answer, but the votes are not random: there are clear camps, including a line-chart group with an identifiable misconception. Discussion in pairs formed by vote is reasonable, as long as your explanation later addresses the line-chart idea. A brief hint first is also defensible if you justify it.
- **Moment 2:** a light-touch move that redistributes who is heard without embarrassing anyone, for example, "I'd like to hear both reasons. What made you choose the bar chart?" directed at the analyst, perhaps with a structured-turns reminder to the whole room.
- **Moment 3:** an explanation that deals with why line charts are tempting and where they fail (they suggest change over an ordered scale, such as time), and that assigns competence to the analyst's specific reasoning, ideally after asking her quietly whether she is happy to share.
- Predictions that describe what learners are likely to do next, including risks: the manager feeling challenged, or the analyst being reluctant to speak.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Each decision is justified with evidence from the case, uses a technique from the module, and predicts realistic consequences, including risks |
| Developing | Sensible decisions, but justified generally ("discussion is good") or without considering consequences for the people involved |
| Not yet | Decisions that give the answer during discussion, publicly correct the manager, or ignore the status dynamic |

**Sample answer outline**

- Moment 1: run discussion in pairs formed by vote, because there are clear camps rather than guessing; note "line chart" as the misconception to address.
- Moment 2: say to the pair, "I'd like to hear both reasons, one at a time, without interruption", and invite the analyst to go first; the manager then has to respond to a reason.
- Moment 3: explain that line charts imply an ordered sequence such as time, which budget categories do not have; ask the analyst, after checking with her, to share her point about comparing lengths; expect the four remaining line-chart voters to recognise the argument.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "In a staff training session on safeguarding procedures in a youth organisation, you notice during pair discussion that a long-serving volunteer is explaining a procedure confidently but incorrectly to a newer colleague, who had voted for the correct answer and is now nodding.",
              prompt: "What is the best move in the moment?",
              options: [
                "Ask the newer colleague for their first reason, then address the point for everyone",
                "Correct the long-serving volunteer on the spot, in front of the newer colleague, so the pair hears it from you",
                "Move the newer colleague to a different pair where their correct answer will be supported",
                "Say nothing for now, since the revote will show the problem and you can address it then",
              ],
              answer: 0,
              feedback: [
                "This brings the overlooked reasoning back into the conversation without publicly challenging anyone, lets the pair weigh both reasons, and gives you a clear target for the explanation. On a procedure that matters this much, the whole-group explanation then makes sure everyone leaves with the correct version.",
                "A public correction mid-discussion can embarrass the volunteer, and in an organisation with strong seniority it may make others less willing to discuss honestly in future. The newer colleague's own reason, and then your whole-group explanation, can fix the error without that cost.",
                "Moving the colleague removes them from the situation but leaves the volunteer's misconception unchallenged and their partner's reasoning unheard.",
                "The revote may show the problem, but the newer colleague is likely to switch to the wrong answer in the meantime, and on a safeguarding procedure the stakes are high.",
              ],
              explain: "When status is overriding correct reasoning, bring the quieter person's reason back into the discussion with a light-touch question, and make sure the explanation addresses the wrong idea for everyone.",
            },
            {
              type: "single",
              prompt: "Which statement is an example of assigning competence?",
              options: [
                "\"Let's hear from someone who hasn't spoken yet, starting with Priya.\"",
                "\"Priya, you're the best in the class at this, so the rest of you should listen to her.\"",
                "\"Well done, Priya, great work today! Everyone give Priya a round of applause.\"",
                "\"Priya noticed the sample missed weekend shoppers: that's the bias question we need.\"",
              ],
              answer: 3,
              feedback: [
                "This spreads airtime but does not change how anyone's contribution is perceived.",
                "This ranks Priya against others, which can create a new status problem and does not name a contribution.",
                "This is generic praise. It is kind and public, but it does not tell peers what was valuable about Priya's thinking.",
                "Correct. It names a specific, genuine intellectual contribution and says why it matters, which changes how peers see that learner's reasoning.",
              ],
              explain: "Assigning competence is specific and public: it names what a learner contributed and why it matters to the task.",
            },
          ],
          takeaways: [
            "Status, not reasoning, often decides whose answer a pair adopts; watch for who speaks first, whose ideas are adopted and who is interrupted.",
            "Individual votes, structured turns, reason-giving norms, random reporters and rotating roles redistribute who is heard.",
            "Assigning competence names a specific, genuine contribution; notice your own role in whose ideas you amplify.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "**Facilitation simulation, part 1.** You teach 20 electrical apprentices at a further education college. Your ConcepTest: \"Two identical bulbs are connected in parallel to a battery. Ignoring the battery's internal resistance, how bright is each bulb compared with a single bulb on the same battery? (A) Brighter. (B) Dimmer, because the current is shared. (C) The same.\" First vote, by cards: A 1, B 11, C 8. The apprentices sit in fixed workbench rows of four.",
            prompt: "How do you set up the discussion?",
            options: [
              "Ask apprentices to find someone with a different card and convince them with a reason",
              "Ask each workbench row of four to discuss and agree on one answer, since they already sit together",
              "Skip discussion and explain the answer yourself now",
              "Ask the eight who chose C to explain the answer to the rest of the class",
            ],
            answer: 0,
            feedback: [
              "A two-way split between B and C is ideal for discussion. Pairing by vote, in pairs or a three if needed, means almost every pair contains someone from each camp, so the conversation is about the key idea: whether parallel branches share a fixed current. Expect lively, focused pairs.",
              "Sitting together makes rows convenient, but rows of four that may all hold the same view will often agree quickly, and asking for one group answer invites the most confident apprentice to decide for the row.",
              "Eight correct votes give plenty of correct reasoning to work with. Explaining now gives up the discussion this split is ideal for.",
              "This turns discussion into a lecture from eight peers, marks them out publicly as 'right', and removes the chance for the B voters to test their own reasoning.",
            ],
            explain: "A two-way split with a sizeable correct group suits peer discussion, and pairing by vote builds the disagreement into each conversation.",
          },
          {
            type: "scenario",
            scenario: "**Facilitation simulation, part 2.** Same apprentice class, three minutes into discussion. Listening in, you hear an apprentice who has worked on site for two years telling his partner, \"It's B, trust me, I've wired loads of these, the current gets split.\" His partner, who chose C, has stopped talking. Elsewhere, most pairs are tracing the circuit diagram.",
            prompt: "What do you do?",
            options: [
              "Leave the pair alone, because site experience deserves respect and the revote will show the result",
              "End the discussion for the whole class early and move to the revote",
              "Tell the experienced apprentice quietly that he is wrong and explain the physics to the pair",
              "Ask the partner, \"What was your reason for C?\", then ask about the voltage across each bulb",
            ],
            answer: 3,
            feedback: [
              "Experience deserves respect, but here it is overriding reasoning. Leaving it means the quieter apprentice is likely to switch to B for the wrong reason.",
              "Most pairs are reasoning well. Ending everyone's discussion to deal with one pair throws away that work.",
              "Even done quietly, correcting him mid-discussion gives the answer to one pair, may embarrass him in front of his partner, and stops both of them reasoning.",
              "This brings the quieter apprentice's reasoning back into play and gives both a productive question to test, without a public correction. The pair is likely to start reasoning about voltage, and the experienced apprentice has to engage with an argument instead of his status. Then you move on.",
            ],
            explain: "When status is overriding reasoning in one pair, a light-touch question that invites the quieter partner's reason and refocuses on the physics is better than a public correction or silence.",
          },
          {
            type: "scenario",
            scenario: "**Facilitation simulation, part 3.** Same class. Revote: A 0, B 5, C 15. The experienced apprentice still chose B. You are about to explain. While listening in earlier, you heard the quieter partner say, \"Each branch is connected straight across the battery, so each bulb gets the full voltage.\"",
            prompt: "How do you run the explanation?",
            options: [
              "With her agreement, have the quieter partner share her point, credit it, then tackle B",
              "Ask the experienced apprentice to explain why he chose B, so that the class can see where the reasoning slips",
              "Announce that C is correct and move straight on to the next topic",
              "Explain the answer yourself, clearly and without referring to anything you heard during discussion",
            ],
            answer: 0,
            feedback: [
              "This assigns competence to a specific, correct contribution from an apprentice whose reasoning was overlooked, after checking quietly that she is happy to share it, and it addresses why \"the current is shared\" is tempting for the five remaining B voters. The class sees that reasons, not experience alone, decide the answer.",
              "Putting him on the spot to show where he went wrong is likely to embarrass him and harden his position, and it signals that being wrong in public is risky.",
              "Five apprentices, including an influential one, still hold the 'shared current' idea. Moving on leaves them with it, and they may carry it onto site.",
              "A clear explanation helps, but it misses the chance to raise the status of correct reasoning that peers overlooked, and it may not address the B voters' specific idea.",
            ],
            explain: "In the explanation, aim at the surviving misconception and, where you can, assign competence to overlooked correct reasoning that you heard while listening in.",
          },
          {
            type: "multi",
            prompt: "Which of these are signs that status, rather than reasoning, is shaping a discussion? Select all that apply.",
            options: [
              "On the revote, several people switch to a confident partner's wrong answer",
              "Partners give each other reasons and both change their minds",
              "A quieter learner starts a point and is talked over",
              "One person's idea is adopted and later repeated as the group's view",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes. Switching towards a confident wrong answer suggests confidence or standing won over reasoning.",
              "No. Exchanging reasons and changing minds is what good discussion looks like.",
              "Yes. Being talked over is a classic sign of low status in a group.",
              "Yes. Adoption without testing suggests the speaker's standing, not the argument, carried the idea.",
            ],
            explain: "Adopted ideas, interruptions and switches towards confident wrong answers are signs of status at work.",
          },
          {
            type: "fill",
            prompt: "Circulating during peer discussion to hear how learners are reasoning, without taking over, is called listening ____.",
            accept: ["in", "listening in"],
            explain: "Listening in gathers evidence about reasoning and about the question, and it helps you time the discussion and plan the explanation.",
          },
          {
            type: "short",
            prompt: "Explain in two or three sentences why giving every learner equal speaking time does not, on its own, solve status problems in peer discussion, and name one structure that helps.",
            modelAnswer: "Equal time is not equal hearing: when a low-status learner makes a point, peers may ignore it, while the same point from a high-status learner is adopted. Structures such as an individual vote before discussion, structured turns where each partner explains without interruption and the other restates the reason before replying, a norm of changing your mind only for reasons, or assigning competence to a specific contribution help make reasoning, not standing, decide the outcome.",
            keyPoints: [
              "Equal airtime does not mean equal influence or equal hearing",
              "Peers judge contributions partly by the speaker's status",
              "Names a structure such as individual voting, structured turns, reason-giving norms, random reporters or assigning competence",
            ],
          },
        ],
      },
    },
    {
      id: "accountability-scaling-next-steps",
      title: "Accountability, scaling, summary and next steps",
      summary: "Design individual accountability into peer activities, adapt Peer Instruction for large and online groups, and consolidate the course with a revision plan and next steps.",
      lessons: [
        {
          id: "designing-for-accountability",
          title: "Designing for individual accountability",
          objectives: [
            "Explain individual accountability and why it counters common failure modes",
            "Select accountability measures that target domination, confident wrong answers and social loafing",
            "Decide how, if at all, to attach credit to votes without distorting them",
          ],
          body: `**Individual accountability** means designing a peer activity so that each person must produce, explain or answer something themselves, so that their thinking becomes visible at some point. It is not about catching people out. It is about making sure that working with others does not become a place to hide, and that each person's own reasoning counts.

## Matching measures to failure modes

| Failure mode (Module 1) | Accountability measures that target it |
|---|---|
| One person dominates | Silent individual vote first; structured turns; pairs rather than larger groups; rotating roles |
| A confident wrong answer spreads | Ask for a reason with every vote; a norm of changing your mind only for reasons; an explanation that addresses the wrong answers; a follow-up question answered alone |
| Social loafing | Individual written work before group work; random reporters ("anyone may be asked"); report your partner's idea; an individual exit question |

Several measures do more than one job. An individual vote before discussion both protects quieter thinkers from domination and makes loafing visible, because everyone has to choose.

## Light measures you can add to any cycle

- **A one-line reason with the vote.** On a mini-whiteboard or in a poll's comment box: "C, because both forces are part of one interaction."
- **Report your partner's idea.** Reporters say what their partner argued, which makes listening part of the task.
- **A random reporter.** "When I call your pair, either of you might answer." Choose randomly and visibly, for example with numbered cards, so that it feels fair.
- **An exit question.** A parallel ConcepTest at the end of the session, answered alone without discussion, tells you whether understanding has stuck.

## Credit and grades

Some instructors give credit for taking part in votes, not for getting them right. The reasoning is practical: if the first vote counts for marks, learners may copy, wait, or avoid choosing an answer they are unsure of, which destroys the information the vote gives you. If you need credit, attach it to participation, or to a later individual question, not to the first vote's correctness.

## Worked example: probability in a Year 11 maths class

Mrs Adeyemi's class of 28 works in fours on a probability task: draw a tree diagram for picking two counters from a bag without replacement and find the probability of two reds. Each group produces one poster. The posters look good, but in the next lesson's quiz, many learners treat the second pick as if the first counter had been put back.

**Diagnosis.** One person in each group drew the tree. Others watched or coloured in. The poster showed the group's best thinker, not everyone's understanding.

**Redesign for the next task.**

1. **Silent start.** Each learner first answers a ConcepTest alone: "After one red counter is removed from a bag of 3 red and 2 blue, what is the probability that the next counter is red? (A) 3/5. (B) 2/4. (C) 2/5." Votes are shown on mini-whiteboards with one reason each.
2. **Pairs, not fours.** Learners discuss with someone who wrote a different answer, then revote.
3. **Individual trees first.** Each learner draws their own tree before the pair compares and agrees one version.
4. **Random reporter.** She rolls a die to choose which partner explains the second branch of their tree to the class.
5. **Exit question.** A new without-replacement question, answered alone on a slip of paper.

On the exit question, most learners now reduce the denominator correctly on the second pick. The few who do not are visible to her, and she sees them in a small group the next lesson.

:::warning Accountability is not surveillance
Random reporting and exit questions work when the atmosphere is safe to be wrong. If being called on feels like being caught out, learners will stop offering honest answers. Say clearly that wrong answers are useful evidence, and respond to them that way.
:::

## Common mistakes

- **Grading the first vote for correctness.** It invites copying and destroys the information the vote provides.
- **Using random calling to embarrass.** Calling on someone you know is lost, in order to make a point, damages trust for the whole group.
- **Group products only.** A poster or a group answer shows what the group's strongest member can do.
- **Misconception: "Group marks motivate everyone to contribute."** Shared marks with no individual component can invite loafing and resentment. Combine group work with an individual element.

## Where this applies

In workplace training, an individual scenario question at the end of a module shows whether table discussion has transferred. In open-source mentoring, asking each newcomer to explain one part of a pair's pull request makes accountability part of the review.`,
          keyTerms: [
            {
              term: "Individual accountability",
              definition: "Designing a group activity so that each person must produce, explain or answer something themselves.",
            },
            {
              term: "Random reporter",
              definition: "A routine in which any member of a pair or group may be chosen, visibly at random, to explain the group's thinking.",
            },
            {
              term: "Exit question",
              definition: "A question answered individually at the end of a session to check whether understanding has stuck.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which failure does it target?",
            prompt: "Sort each accountability measure by the failure mode it targets **most directly**.",
            categories: ["One person dominates", "Confident wrong answer spreads", "Social loafing"],
            items: [
              {
                text: "Each partner explains for one minute, uninterrupted, before either responds",
                category: "One person dominates",
              },
              {
                text: "Discussion happens in pairs instead of groups of five",
                category: "One person dominates",
              },
              {
                text: "Every vote must come with a one-line written reason",
                category: "Confident wrong answer spreads",
              },
              {
                text: "The class agrees a norm: \"Change your mind only for a reason you can't answer\"",
                category: "Confident wrong answer spreads",
              },
              {
                text: "A follow-up question on the same idea is answered alone after the explanation",
                category: "Confident wrong answer spreads",
              },
              {
                text: "Each learner drafts their own answer before the group combines them",
                category: "Social loafing",
              },
              {
                text: "Any group member may be chosen at random to present the group's work",
                category: "Social loafing",
              },
            ],
            explain: "Structured turns and small groups limit how much one voice can take over. Written reasons, a reason-giving norm and an individual follow-up question make reasoning, not confidence, the test, and catch anyone persuaded by a confident wrong argument. Individual drafts and random reporters make each person's contribution visible, which removes the hiding place for social loafing. Many measures help with more than one failure; these are sorted by the most direct effect.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A university lecturer decides that the first vote in every ConcepTest will count towards the module grade, \"to make sure students take it seriously\". After two weeks, many students wait before voting, the first votes are mostly correct, and discussion has become short and flat.",
              prompt: "What is the best advice to the lecturer?",
              options: [
                "Keep grading the first vote, because the higher scores show that students are learning more",
                "Remove all credit and stop using votes in the lectures altogether",
                "Grade the revote instead, so that students still have a reason to take the questions seriously",
                "Credit taking part, so that votes stay honest, and grade separate questions",
              ],
              answer: 3,
              feedback: [
                "The higher scores probably reflect waiting and copying, not learning. The flat discussions are a sign that disagreement has disappeared.",
                "Votes are valuable. The problem is attaching marks to correctness, not voting itself.",
                "Grading the revote makes students choose the answer they think will score, rather than the one they believe after discussion, which still distorts the data.",
                "Grading correctness made students wait, copy or play safe, so the first vote stopped revealing real thinking and discussion lost its disagreements. Participation credit keeps engagement while restoring honest data.",
              ],
              explain: "Grading first votes for correctness distorts them. Credit participation, and assess understanding with separate individual questions.",
            },
            {
              type: "single",
              prompt: "Which measure best counters social loafing in a group poster task?",
              options: [
                "Giving the whole group the same mark for the poster, so that everyone shares the outcome",
                "Reminding groups regularly that everyone is expected to contribute to the poster",
                "Members draft sections alone first, and anyone may be asked to explain",
                "Making the groups larger, with more members sharing the work",
              ],
              answer: 2,
              feedback: [
                "A shared mark with no individual element can make loafing easier, because effort is invisible in the result.",
                "A reminder does not change what is checked, so behaviour rarely changes.",
                "Correct. Individual drafts and the chance of being chosen at random to explain make each person's contribution and understanding visible.",
                "Larger groups hide individual effort even more.",
              ],
              explain: "Social loafing depends on invisible individual effort. Individual work and random reporting remove that.",
            },
          ],
          takeaways: [
            "Individual accountability means each person's thinking becomes visible at some point in the activity.",
            "Match measures to failure modes: structured turns and pairs for domination, reasons and individual follow-ups for confident wrong answers, individual drafts and random reporters for loafing.",
            "Do not grade first votes for correctness; credit participation and assess understanding separately.",
          ],
        },
        {
          id: "scaling-large-and-online",
          title: "Scaling up: large rooms and online groups",
          objectives: [
            "Adapt the Peer Instruction cycle for a large lecture",
            "Run Peer Instruction in a synchronous online session using polls and breakout rooms",
            "Plan an asynchronous Peer Instruction cycle over several days",
          ],
          body: `The Peer Instruction cycle stays the same at every scale: question, silent vote, discussion, revote, explanation. What changes is how you collect votes, how learners find someone to talk to, and how you hear what they are saying.

## Large rooms

| Challenge | Adaptation |
|---|---|
| Counting hundreds of votes | A response system or poll; or cards with an estimate ("roughly half on B") |
| Forming pairs quickly | Neighbours, with "if you agree, find someone in the row in front or behind who disagrees" |
| Listening in | Sample a few pairs in each zone; if you have teaching assistants, give each a zone and ask them to bring back one quotation |
| Noise and stopping | Agree a stop signal in the first session, such as a raised hand or a countdown on screen |
| Honest answers | Polls set to be anonymous reduce the pressure of being seen to be wrong in front of hundreds |

## Synchronous online sessions

In a live online session, use the platform's poll for the vote and hide results until after the revote. For discussion, use **breakout rooms of two or three** with the question visible and a timer. If breakout rooms are not available or there is little time, ask learners to post their reason in the chat and reply to someone who chose differently. You can listen in by visiting a few rooms, or by asking each room to post one sentence summarising its best argument. The Online Classroom Facilitation course covers breakout rooms, polls and online engagement in depth.

## Asynchronous Peer Instruction

When learners cannot meet at the same time, you can stretch the cycle over several days:

1. **Day 1:** learners answer the ConcepTest in a form, with a written reason, before seeing anyone else's answer.
2. **Day 2:** the forum opens. Each learner reads others' reasons and replies to at least one person who chose differently, trying to convince them.
3. **Day 3:** learners revote in the form, with an updated reason.
4. **Day 4:** you post an explanation that quotes, anonymously, the most common reasons for each answer and explains where the wrong ones fail.

## Worked example: an online data analytics course

Nadia runs a part-time online data analytics course for 60 adult learners in several time zones. There is one live session a week, which about half the learners attend, and a forum.

1. **In the live session,** she poses a ConcepTest about averages: whether removing an outlier changes the median or the mean more. She opens a poll with results hidden: correct 12, distractor 14, other 4 of 30 who answered.
2. **She uses breakout rooms of three** formed randomly, with the question pinned in the chat and a four-minute timer. She visits three rooms, staying silent with her camera off, and hears one learner say, "The median is just the middle value, so one extreme number can't drag it far."
3. **She runs the revote:** correct 24, distractor 5, other 1. She quotes the overheard reasoning, without naming anyone, in her explanation.
4. **For learners who could not attend,** she runs the same question asynchronously that week, following the four-day pattern above, and requires a reason with every forum post.
5. **She compares the two sets of counts** and notices that the asynchronous group's revote shifted less. Reading the forum, she sees many posts that state an answer without engaging with anyone else's reason, so she adds a sentence starter for the next week: "I chose ___ because ___. I think someone who chose ___ might be missing ___."

## Common mistakes

- **Breakout rooms that are too large.** In online rooms of six, one or two people talk and the rest stay muted.
- **No question visible in breakout rooms.** Learners arrive in a room without the slide and spend the time asking each other what the question was.
- **Showing poll results live.** Watching the bars move during the vote nudges late voters towards the leading answer.
- **Asynchronous forums without a reply rule.** Learners post answers and leave. Require a reply to someone who chose differently.
- **Misconception: "Peer Instruction can't work with hundreds of learners, or online."** It was developed in large lectures, and the cycle adapts to online and asynchronous settings. The mechanics change; the steps do not.

## Where this applies

A company rolling out training across offices can run the asynchronous version through its learning platform. A university lecturer with 400 students can combine a response system with zones covered by teaching assistants.`,
          keyTerms: [
            {
              term: "Breakout room",
              definition: "A smaller online meeting space where a few participants can talk separately from the main session.",
            },
            {
              term: "Asynchronous Peer Instruction",
              definition: "A version of the cycle spread over several days, using a form for votes and a forum for discussion.",
            },
            {
              term: "Zone sampling",
              definition: "Dividing a large room into areas and listening to a few pairs in each, often with teaching assistants covering zones.",
            },
          ],
          exercise: {
            type: "order",
            title: "Sequence an asynchronous cycle",
            prompt: "A trainer runs Peer Instruction asynchronously for staff across three offices over one week. Put the steps in order.",
            items: [
              "Post the ConcepTest in a form that collects an answer and a one-line reason, with others' answers hidden",
              "Close the first vote and record the counts",
              "Open a forum thread where each person must reply to someone who chose differently",
              "Reopen the form for a revote with an updated reason",
              "Post an explanation that quotes common reasons anonymously and explains where the wrong ones fail",
              "Post a follow-up question on the same idea to be answered individually",
            ],
            explain: "The asynchronous cycle keeps the same logic as the live one: an individual, hidden first vote with a reason; recorded counts; discussion that requires engaging with someone who disagrees; an individual revote; an explanation that addresses the wrong reasoning; and an individual follow-up to check transfer.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You run a live online session for 40 bootcamp learners. After the poll, you send everyone into breakout rooms of eight for discussion. When they return, the revote has barely changed. Several learners say in the chat that their room was quiet and that they were not sure what they were meant to discuss.",
              prompt: "What should you change next time?",
              options: [
                "Show the poll results before sending learners to breakout rooms so that they know what to discuss",
                "Skip breakout rooms and ask learners to unmute in the main room, so that you can guide the discussion",
                "Keep rooms of eight but give the discussion more time",
                "Use rooms of two or three, so that everyone must talk, with the question, task and a timer pinned",
              ],
              answer: 3,
              feedback: [
                "Showing results may nudge learners towards the majority and still leaves them unclear about the task.",
                "Main-room discussion with 40 people allows only one speaker at a time, so most learners would not discuss at all.",
                "More time in a large, unclear room usually means more silence. The size and the missing task are the problems.",
                "Small rooms mean everyone needs to speak, and a visible question and task (\"convince someone who chose differently\") tell learners exactly what to do. The revote is far more likely to reflect genuine discussion.",
              ],
              explain: "Online peer discussion works best in very small rooms with the question and task visible and a timer.",
            },
            {
              type: "multi",
              prompt: "Which adaptations help Peer Instruction work in a lecture with 300 students? Select all that apply.",
              options: [
                "Asking neighbours who agree to find someone in the next row who chose differently",
                "An anonymous response system with results hidden until after the revote",
                "Showing live results on screen so that the room can watch the split as it forms",
                "Trying to listen to every pair yourself",
              ],
              answers: [0, 1],
              feedback: [
                "Yes. Neighbours often share an answer. Turning to the row in front or behind finds disagreement without anyone leaving their seat.",
                "Yes. Anonymous polling gives honest counts at scale, and hiding results avoids nudging votes.",
                "No. Live results nudge late voters towards the majority. Keep them hidden until after the revote.",
                "No. You cannot hear 150 pairs. Sample zones, and use teaching assistants if you have them.",
              ],
              explain: "At scale, use anonymous polling with hidden results, pairing adapted so that partners disagree, zone sampling and a clear stop signal.",
            },
          ],
          takeaways: [
            "The cycle stays the same at every scale; the mechanics of voting, pairing and listening change.",
            "Online, use hidden polls and breakout rooms of two or three with the question and task visible.",
            "Asynchronous Peer Instruction spreads the cycle over days and needs a rule to reply to someone who disagrees.",
          ],
        },
        {
          id: "course-summary-and-next-steps",
          title: "Course summary, revision and next steps",
          objectives: [
            "Summarise the key ideas of each module and the question each one helps you ask",
            "Check your own readiness using a self-check list",
            "Make a spaced revision plan and choose a next course",
          ],
          body: `This lesson pulls the course together and helps you plan what comes next.

## Recap

| Module | Key ideas | The question to ask yourself |
|---|---|---|
| 1. Why peer learning works and when it fails | Commitment, explaining, conflict between answers, near-peer explanations, scale; domination, confident wrong answers, social loafing; choosing where peer instruction fits | Is there something worth reasoning about, and does my design protect individual thinking? |
| 2. The Peer Instruction cycle | Input, ConcepTest, silent vote, decision, discussion, revote, explanation; simultaneous reveal; reading distributions by number and shape | What does this vote tell me, and what will I do next? |
| 3. Writing ConcepTests | One concept, reasoning not recall; distractors from real misconceptions in learners' words; misconception maps; piloting and revision logs | Does every option tell me something about how a learner thinks? |
| 4. Structured peer formats | Think-pair-share and variants; jigsaw with expert checks and an individual task; criteria-based peer review; driver and navigator | Which format matches my goal, and what are the roles and criteria? |
| 5. Facilitating peer discussion | Grouping for a purpose; listening in with light-touch questions; status, structured turns and assigning competence | Whose reasoning is being heard, and how do I know? |
| 6. Accountability and scaling | Individual accountability matched to failure modes; credit for participation; large rooms, online and asynchronous cycles | Where does each learner's own thinking become visible? |

## Self-check

You are ready to move on if you can:

- explain why the individual vote comes before discussion, and what is lost without it;
- read a first vote by both number correct and shape, and justify a next step, treating the bands as a guide, not a rule;
- write a ConcepTest whose every distractor maps to a named misconception, and say how you would pilot it;
- choose between a ConcepTest, think-pair-share, jigsaw, peer review and pair programming for a given goal;
- name three signs of status at work in a pair and two structures that counter it;
- design one accountability measure for each of domination, confident wrong answers and social loafing.

## Worked example: turning the course into a term plan

Amara, the bootcamp instructor you met in Modules 1 and 2, uses the course to plan her next cohort.

1. **She picks her misconception hot spots.** From her revision log, she chooses six ideas where learners reliably go wrong: const and mutation, map compared with forEach, equality, asynchronous order, references and copies, and off-by-one loops.
2. **She writes the open versions first** and asks them in week 1, so that week 3's ConcepTests use the new cohort's own words.
3. **She plans formats by goal**: ConcepTests for the six ideas, a jigsaw for four HTTP methods, and pair programming with timed role switches for every project day.
4. **She builds in accountability**: a one-line reason with each vote, random reporters and an exit question each Friday.
5. **She schedules her own revision** of this course using the plan below, starting with the vote-reading table.

## Spaced revision plan

Spreading revision over time tends to help you remember more than one long session does. That is a well-supported finding; the exact gaps below are only a convenient schedule.

| When | What to do (about 15 minutes) |
|---|---|
| In 2 days | Without notes, write the steps of the Peer Instruction cycle and the purpose of each, then check |
| In 1 week | Take one first-vote distribution from your own teaching and write the decision you made and why |
| In 3 weeks | Revise one ConcepTest using your counts and what you heard, and add it to a revision log |
| In 2 months | Review your capstone analysis: which changes did you keep, and what would you try next? |

## Common mistakes after a course like this

- **Changing everything at once.** Add one or two ConcepTests to a session first and run them well, rather than redesigning a whole course in a week.
- **Giving up after one flat discussion.** Diagnose it with the failure modes from Module 1. A flat discussion usually points to the question or the setup, not to the method.
- **Misconception: "Now that I use peer instruction, I don't need to explain."** The explanation phase, especially why wrong answers are tempting, remains essential.

## Recommended next courses

- [Asking Better Teaching Questions](#/course/asking-better-teaching-questions): if you have not taken it, revisit wait time, hinge questions and responding to wrong answers.
- [Online Classroom Facilitation](#/course/online-classroom-facilitation): polls, breakout rooms and engagement in live and asynchronous online sessions.
- [Inclusive Group Learning](#/course/inclusive-group-learning): group formation, equitable participation and responding to exclusion in depth.
- [Lead a Project Based Learning Session](#/course/lead-a-project-based-learning-session): use peer critique and team structures inside an extended project.

## Where this applies

Your next step is the capstone: design and run a peer instruction sequence of at least four ConcepTests, with your own class or with volunteers, and analyse what the votes and discussions showed.`,
          keyTerms: [
            {
              term: "Spaced revision",
              definition: "Reviewing material in several shorter sessions spread out over time, rather than in one long session.",
            },
            {
              term: "Misconception hot spot",
              definition: "A point in a course where learners reliably go wrong in ways that seem reasonable to them, and so a strong place for a ConcepTest.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Plan your next three weeks of peer instruction",
            prompt: `Plan how you will put this course into practice over the next three weeks.

1. Name two misconception hot spots in what you will teach, with the evidence that learners go wrong there.
2. For each, choose a format (a ConcepTest or another structured peer format) and say why it fits.
3. Choose one grouping approach and one accountability measure you will use, and say which failure mode each protects against.
4. Describe how you will record vote counts and what you hear.
5. Write the dates of your spaced revision sessions and what you will do in each.`,
            guidance: `**What a strong answer contains**

- Hot spots backed by evidence, such as marking, earlier votes or learners' questions, not just intuition.
- Formats that match the goals: ConcepTests where there is one answer and a known misconception, other formats for open questions or divisible content.
- A grouping approach and an accountability measure explicitly linked to failure modes.
- A simple, realistic record-keeping plan, such as a tally sheet or saved polls with a notes column.
- Revision sessions with real dates and specific tasks.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Evidence-based hot spots; fitting formats with reasons; grouping and accountability linked to named failure modes; a workable recording plan; dated revision sessions |
| Developing | Reasonable choices with thin reasons, or no plan for recording evidence |
| Not yet | A general intention to "use more pair work" without specific topics, formats or evidence |

**Sample answer outline (a workplace finance trainer)**

- Hot spots: confusing profit with cash flow (many wrong answers in last quarter's quiz); treating depreciation as a cash payment (frequent questions in sessions).
- Formats: a ConcepTest for each, built from last quarter's wrong answers.
- Grouping: pairs by vote, protecting against shared misconceptions. Accountability: a one-line reason with each vote, protecting against confident wrong answers from senior staff.
- Recording: a tally sheet per question with counts before and after, plus two overheard phrases.
- Revision: 12th, 19th and 30th of the month, following the spaced plan.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A month after finishing this course, you run your first ConcepTest with a new group of adult learners. Discussion is flat, the revote barely changes, and you are tempted to give up on Peer Instruction for this group.",
              prompt: "What is the most useful next step?",
              options: [
                "Drop Peer Instruction for this group, since a flat first session suggests it does not suit them",
                "Replace discussion with a lecture and a quiz for a while, which are more predictable with a new group",
                "Run the next ConcepTest with longer discussion time and no other changes, to give it a fair test",
                "Diagnose the session against the failure modes, such as a recall question, then change one or two things and try again",
              ],
              answer: 3,
              feedback: [
                "One flat session is weak evidence about a whole group, and the cause is probably the question or the setup.",
                "Lectures and quizzes have their place, but you would lose the benefits of peer discussion because of one session that you have not yet diagnosed.",
                "Longer time without a clearer question or task usually means a longer flat discussion.",
                "A single flat discussion usually points to a fixable design issue. Check whether the question was recall or too easy, whether everyone voted silently first, whether pairs were formed by different answers and whether there was a clear task. The next attempt is likely to go better.",
              ],
              explain: "Treat a failed discussion as evidence about the design. Diagnose it, change one or two things, and try again.",
            },
            {
              type: "single",
              prompt: "Which question best captures the main idea of ConcepTest design?",
              options: [
                "Have I chosen the right breakout room tool for this group?",
                "Did I credit participation in votes rather than correctness?",
                "Is my discussion group the right size for the question?",
                "Does every option tell me something about how a learner is thinking?",
              ],
              answer: 3,
              feedback: [
                "This is about running discussion online, not about how the question itself is designed.",
                "This is about keeping votes honest, which matters, but it is not about designing the question.",
                "Group size is a facilitation choice, not a feature of the question.",
                "Correct. ConcepTest design is about distractors that map to real misconceptions, so that every vote is diagnostic, and revising them from evidence.",
              ],
              explain: "The core of ConcepTest design is misconception-based questions: every option should be diagnostic.",
            },
          ],
          takeaways: [
            "The course moves from why peer learning works, through the cycle and question writing, to formats, facilitation, accountability and scale.",
            "Start small: a few well-designed ConcepTests run well beat a rushed redesign.",
            "Use spaced revision and your own vote records to keep improving.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "In a sixth-form biology class, groups of four produce one diagram of the nitrogen cycle each. Every diagram is accurate, but in the next lesson's individual quiz, many learners cannot explain the role of bacteria in the cycle.",
            prompt: "What is the best change for the next group task?",
            options: [
              "Make the groups larger, with more people checking the diagram",
              "Give a group mark for the diagram so that everyone is motivated to contribute and check it",
              "Add individual drafts, then have a random member explain a stage, so nobody can hide",
              "Drop group work for this topic and have learners copy a correct diagram from the board",
            ],
            answer: 2,
            feedback: [
              "Larger groups hide individual effort even more.",
              "A shared mark with no individual component can make loafing easier, because the diagram still reflects the strongest member.",
              "Individual drafts make each learner's thinking visible, and random reporting means each person must understand the whole cycle. The next quiz is likely to show much less difference between the group product and individual understanding.",
              "Copying a correct diagram produces correct diagrams, which the class already had. It does not address individual understanding.",
            ],
            explain: "When group products look better than individual understanding, add individual work and random reporting.",
          },
          {
            type: "scenario",
            scenario: "You run an asynchronous Peer Instruction cycle on a forum for an online course. Most learners vote and post their answer, but almost nobody replies to anyone else, and the revote is nearly identical to the first vote.",
            prompt: "What is the most useful change?",
            options: [
              "Show the vote counts on the forum once most learners have voted, with the leading answer marked",
              "Require a reply to someone who chose differently, with a sentence starter",
              "Extend the discussion period from two days to two weeks so that busy learners can join in",
              "Switch to a question that most learners will get right, so that replies feel less risky",
            ],
            answer: 1,
            feedback: [
              "Showing which answer is winning may nudge people towards it without reasoning, and still does not get them to engage with each other.",
              "The missing step is engagement with someone who disagrees. A reply rule and a sentence starter create the conflict between answers that drives discussion, so the revote is more likely to reflect real reasoning.",
              "More time without a reason to engage usually produces the same lack of replies.",
              "An easier question may feel safer, but it gives even less to discuss.",
            ],
            explain: "Asynchronous discussion needs an explicit rule to engage with someone who chose differently.",
          },
          {
            type: "multi",
            prompt: "Which practices keep first votes honest? Select all that apply.",
            options: [
              "Responding to wrong answers as useful evidence",
              "Crediting participation in votes rather than correctness",
              "Counting the first vote towards the final grade",
              "Showing running totals so that learners can see their vote has counted",
            ],
            answers: [0, 1],
            feedback: [
              "Yes. If wrong answers are treated as useful, learners are more willing to show what they really think.",
              "Yes. Participation credit rewards voting without rewarding copying or waiting.",
              "No. Grading the first vote for correctness encourages waiting, copying and playing safe.",
              "No. Visible running totals nudge late voters towards the majority. Hide results until after the revote.",
            ],
            explain: "Honest first votes depend on low stakes, hidden results and a climate where wrong answers are treated as evidence.",
          },
          {
            type: "order",
            prompt: "Put these steps for running Peer Instruction in a live online session in order.",
            items: [
              "Pose the ConcepTest and open a poll with results hidden",
              "Close the poll and read the distribution",
              "Open breakout rooms of two or three with the question and task pinned and a timer",
              "Visit a few rooms quietly to listen in",
              "Bring everyone back and run the revote",
              "Explain, quoting anonymously what you heard and addressing the tempting wrong answers",
            ],
            explain: "The online cycle follows the same steps as the live one: a hidden individual vote, a decision based on the distribution, small-group discussion with a visible task, listening in, a revote and an explanation.",
          },
          {
            type: "fill",
            prompt: "A question answered individually at the end of a session to check whether understanding has stuck is called an ____ question.",
            accept: ["exit", "exit question", "exit-ticket", "exit ticket"],
            explain: "Exit questions show what each learner can do alone after the peer activity.",
          },
          {
            type: "single",
            prompt: "Which measure most directly counters a confident wrong answer spreading through a group?",
            options: [
              "Showing the first vote results before discussion, so that everyone sees the spread",
              "Using larger groups so that more people can challenge the confident speaker's argument",
              "A one-line reason with every vote, and a norm of changing your mind only for a reason",
              "Giving everyone the same group mark, based on the answer that the whole group finally agrees on",
            ],
            answer: 2,
            feedback: [
              "Showing results may push people towards a confident majority.",
              "Larger groups give a confident speaker a bigger audience, and fewer people actually challenge as groups grow.",
              "Correct. When reasons, not confidence, are the test, a confident wrong answer has to survive scrutiny.",
              "Shared marks do nothing to test reasoning.",
            ],
            explain: "Reason-giving and a norm of changing your mind for reasons make confidence less persuasive than argument.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Design, run and analyse a peer instruction sequence",
    brief: `You are going to design and run a **peer instruction sequence** of at least four ConcepTests on a topic you teach, record what happened, and analyse it. Choose a topic where learners reliably go wrong in ways that seem reasonable to them, such as references and copies in programming, forces in physics, sample size in statistics, thesis statements in writing, cash flow and profit in finance, or a procedure in your workplace that new staff often misunderstand.

Your submission has five parts:

1. **Design pack.** The topic, the learners, the evidence for the misconceptions you are targeting, and at least four ConcepTests, each with a misconception map linking every option to the reasoning behind it.
2. **Session plan.** Where each ConcepTest sits, your voting method, how you will form pairs, what you will listen for, and the accountability measures you will use.
3. **Vote and decision record.** For every ConcepTest: first-vote counts, the decision you took (reteach or hint, peer discussion, or brief explanation and move on) and why, revote counts wherever you ran a revote, and, wherever you ran discussion, at least two anonymous notes of reasoning you heard.
4. **Reflective analysis.** What the evidence shows about each question and about your facilitation, including what you would do differently.
5. **Revised questions.** A revised version of at least two ConcepTests, with each change linked to specific evidence, recorded in a revision log.

### Who to run it with

The best evidence comes from **a real class or group** you already teach: a lesson, a tutorial, a training session, a mentoring group or a club. If you have no class, run the sequence with **at least four volunteers**, such as friends, family or colleagues, who do not already know the topic well. Brief them on what you are practising and ask them to answer honestly.

With a small group, adapt the method rather than pretending it is a large class:

- Vote counts from four to eight people are fragile, so the rule-of-thumb bands from Module 2 mean little. Base your decisions on the shape of the votes and the reasons you hear, and say so in your record.
- You may not be able to pair everyone with someone who chose differently. Use fixed pairs, and if both partners agree, ask one of them to argue for the strongest distractor, then note in your record that you did this.
- Record what people said as carefully as the counts. In small groups, reasons are your richest evidence.

At least two of your ConcepTests must go through the full cycle, with discussion and a revote. For the others, a decision to give a brief explanation and move on, without a revote, is a valid outcome if the first vote justified it. Record it and explain why. If first votes are too high for two full cycles, use a harder question from your pack or run another session.

### Consent and privacy

You are collecting information about real people. Tell participants what you are practising and how you will use what they say, and get their agreement before you start. Record **counts only, never names**, and write notes of reasoning without identifying details ("one participant said..."). Do not make audio or video recordings unless every participant agrees. If any participant is under 18, or is someone your organisation considers vulnerable, follow your organisation's policy and the law where you work, and do not record or collect their responses without the permission that policy requires. If in doubt, run the sequence with adult volunteers instead.

### Time

Plan for about **300 minutes** in total: choosing the topic and gathering evidence of misconceptions about 40 minutes; writing at least four ConcepTests with misconception maps about 70 minutes; piloting and revising before use about 30 minutes; preparing the session plan, voting materials and recording sheet about 25 minutes; running the session, including setup, about 50 minutes; organising the vote and decision record about 45 minutes; and writing the reflective analysis and revised questions about 40 minutes.`,
    requirements: [
      "The design pack names the learners, gives evidence for each targeted misconception, and contains at least four ConcepTests that each target one concept and need reasoning rather than recall",
      "Every ConcepTest has a misconception map in which each distractor is linked to a specific line of reasoning, written in learner language",
      "The session plan states the voting method (with a simultaneous reveal), the pairing approach, what you will listen for, and at least one individual accountability measure",
      "For every ConcepTest, the record gives first-vote counts, the decision taken and the reason for it, and revote counts wherever a revote was run; at least two ConcepTests went through the full cycle, with discussion and a revote; counts are anonymous",
      "Wherever you ran discussion, the record includes at least two anonymous notes of reasoning you heard, and consent was obtained as described in the brief",
      "The reflective analysis interprets each ConcepTest's results, including the question that worked least well and why, and evaluates your own facilitation decisions",
      "At least two ConcepTests are revised, with each change linked to specific vote or discussion evidence and recorded in a revision log",
    ],
    milestones: [
      {
        id: "misconception-evidence",
        title: "Choose the topic and gather misconception evidence",
        description: "Select a topic and learners, and collect evidence of the misconceptions you will target, ideally from learners' answers to open questions.",
        checks: [
          "You have named the learners (or volunteers) and the topic",
          "Each targeted misconception is written as a learner would say it",
          "Each misconception has a stated source of evidence, such as learners' answers, marking or a concept inventory",
        ],
      },
      {
        id: "write-conceptests",
        title: "Write the ConcepTests and misconception maps",
        description: "Write at least four ConcepTests with misconception maps, then pilot at least one with a colleague or a few learners.",
        checks: [
          "Each question targets one concept and requires reasoning, not recall or long calculation",
          "Every option has a line in its misconception map, and no distractor could be defended as correct",
          "At least one question has been piloted, and any changes from the pilot are noted",
        ],
      },
      {
        id: "plan-session",
        title: "Plan the session",
        description: "Plan where each ConcepTest goes, the voting method, pairing, listening-in focus, accountability measures and a recording sheet.",
        checks: [
          "Each ConcepTest follows an input that gives learners something to reason with",
          "Your voting method uses a simultaneous reveal and suits the room and group size",
          "Your recording sheet has columns for first-vote counts, decision and reason, revote counts and notes of reasoning heard",
        ],
      },
      {
        id: "run-and-record",
        title: "Run the sequence and record",
        description: "Run the sequence with your class or at least four volunteers, recording counts, decisions and reasoning as you go.",
        checks: [
          "Consent was obtained and the record contains no names or identifying details",
          "Every ConcepTest has first-vote counts and a recorded decision with a reason",
          "Every ConcepTest where you ran discussion has revote counts",
          "At least two ConcepTests went through the full cycle, with discussion and a revote",
        ],
      },
      {
        id: "analyse-and-revise",
        title: "Analyse and revise",
        description: "Write the reflective analysis and revise at least two ConcepTests from the evidence.",
        checks: [
          "Each ConcepTest's results are interpreted by number correct, shape and reasons heard",
          "At least one facilitation decision is evaluated honestly, including what you would change",
          "Each revision points to specific evidence and appears in a revision log alongside the original",
        ],
      },
    ],
    testCases: [
      {
        name: "Distractor mapping test",
        steps: "Give a colleague your ConcepTests without the misconception maps and ask them to say what reasoning would lead someone to each wrong option.",
        expected: "For each distractor, the colleague describes reasoning that matches your map; any mismatch is noted and revised.",
      },
      {
        name: "Decision justification test",
        steps: "For each ConcepTest in your record, cover the decision column and ask a colleague what they would have done from the counts and notes alone, then compare.",
        expected: "Where your decisions differ, your recorded reason explains why, citing the shape of the votes, the reasons heard or the group size.",
      },
      {
        name: "Privacy test",
        steps: "Read through your whole record and analysis as if you were one of the participants.",
        expected: "No participant can be identified from counts or notes, and nothing is included that a participant did not agree to share.",
      },
      {
        name: "Revision evidence test",
        steps: "For each change in your revision log, find the count or note that prompted it.",
        expected: "Every change is linked to specific recorded evidence; none rests on general impressions alone.",
      },
    ],
    rubric: [
      {
        criterion: "ConcepTest design",
        levels: {
          excellent: "At least four questions each target one concept and need reasoning; every distractor maps to evidenced misconceptions in learner language; no distractor is defensible",
          proficient: "Questions need reasoning and most distractors are mapped to misconceptions, but one is a filler or uses expert labels",
          developing: "Questions test recall or calculation, or distractors are random or unmapped",
        },
      },
      {
        criterion: "Session design and facilitation",
        levels: {
          excellent: "Simultaneous voting, purposeful pairing, a clear listening-in focus and accountability measures are planned and adapted sensibly for the group size",
          proficient: "The cycle is followed with a simultaneous vote and pairing, but listening-in or accountability is thin",
          developing: "Discussion before voting, sequential hands-up votes, or no planned pairing or accountability",
        },
      },
      {
        criterion: "Vote and decision record",
        levels: {
          excellent: "Complete anonymous counts for every question, every decision justified by number, shape and reasons heard, at least two full cycles, and revote counts wherever discussion ran",
          proficient: "Counts and decisions are recorded, but some reasons rely on percentages alone or are brief",
          developing: "Counts or decisions are missing, decisions are not explained, or fewer than two full cycles were run",
        },
      },
      {
        criterion: "Reflective analysis",
        levels: {
          excellent: "Interprets each question's results, identifies the weakest question and why, and evaluates own facilitation honestly with specific changes",
          proficient: "Interprets results sensibly but stays general about facilitation or about why the weakest question was weak",
          developing: "Describes what happened without interpreting it, or attributes all problems to the learners",
        },
      },
      {
        criterion: "Revision from evidence",
        levels: {
          excellent: "At least two questions are revised, each change linked to specific counts or notes, with a revision log showing versions",
          proficient: "Revisions are made and linked to evidence, but the log is incomplete or one change is general",
          developing: "Revisions are not linked to evidence, or no revision is made",
        },
      },
    ],
    estimatedMinutes: 300,
    stretch: [
      "Run the revised questions with a second group and compare first votes, revotes and reasons with the first run",
      "Convert one ConcepTest into an asynchronous cycle for an online group and compare the discussion with the live version",
      "Swap design packs with another learner on this course and assess each other's work using the rubric",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A hospital trains new healthcare assistants in a three-hour induction. The trainer plans peer discussion after every slide, including slides listing the hospital's phone extensions and the names of ward managers. By mid-morning, discussions last ten seconds and participants are checking their phones.",
        prompt: "What is the best advice to the trainer?",
        options: [
          "Keep discussion after every slide, but ask participants to discuss for longer and in more depth",
          "Put participants in larger groups so that each discussion has more voices and lasts longer",
          "Keep discussion for the few judgement calls, such as when to escalate, and teach facts directly",
          "Remove all peer discussion from the induction",
        ],
        answer: 2,
        feedback: [
          "Longer discussion of phone extensions still has nothing to reason about, so participants will disengage further.",
          "Larger groups make domination and loafing easier and do not make facts more discussable.",
          "This matches the method to the goal. Facts such as phone extensions are best handled with reference sheets and short demonstrations, while judgement calls have plausible competing answers. Participants are likely to re-engage when discussion is about something real, and the induction becomes shorter.",
          "The problem is where discussion was used, not the group. Removing it loses its benefits for the ideas that need it most.",
        ],
        explain: "Use peer discussion where there is reasoning to do and a known misconception or genuine choice; use other methods for facts.",
      },
      {
        type: "scenario",
        scenario: "In a first-year economics lecture of 150, your ConcepTest's first vote is: correct 120, distractor B 22, C 5, D 3.",
        prompt: "What is the most sensible next step?",
        options: [
          "Reteach the whole topic from the start, because thirty students still chose a wrong answer",
          "Move on immediately without comment to the next topic",
          "Run four minutes of peer discussion and a revote, as you would for every ConcepTest, to be consistent",
          "Explain briefly yourself, naming why B is tempting and where it fails, then use a quick follow-up question",
        ],
        answer: 3,
        feedback: [
          "A full reteach is out of proportion when most students already understand and the error is concentrated on one idea.",
          "Moving on without comment leaves 22 students with a specific misconception you could have addressed in a minute.",
          "Discussion would help some B voters, but with most of the room already right, it is a costly use of time, and consistency is not a reason in itself. As a rule of thumb, a high first vote suggests a brief explanation, although this is a guide, not a fixed threshold.",
          "Most students are right, and the wrong answers concentrate on B. A brief explanation from you that names why B is tempting and where it fails uses the time well and still helps the 22 who chose it, without asking a 'correct' student to lecture the room. A quick follow-up question checks the result.",
        ],
        explain: "When most are right, a brief explanation that addresses the main distractor is usually the best use of time. Treat the bands as a guide and read the shape of the distribution.",
      },
      {
        type: "scenario",
        scenario: "A maths department shares a ConcepTest on fractions. Across five classes, option D (\"7/12\") has been chosen by only two pupils in total. Teachers also report that pupils in two classes argued about whether \"a fraction of the shape\" meant the shaded or the unshaded part.",
        prompt: "What revision is most justified?",
        options: [
          "Leave the question as it is and use it again next term",
          "Use a real pupil error for D, and reword the stem, since pupils misread which part is meant",
          "Remove the question from the bank, because a shared question with two problems is unreliable",
          "Make D more appealing by changing it to the longest option, so that it starts attracting votes",
        ],
        answer: 1,
        feedback: [
          "The evidence points to two fixable problems: a dead distractor wastes an option, and the ambiguity sends discussion off the concept. Reusing it unchanged repeats both.",
          "Both pieces of evidence point to specific fixes: a dead distractor needs a real misconception, and a wording dispute needs a clearer stem. The revised question will produce more informative votes and discussion about the concept.",
          "The question is fixable. Removing it throws away a tested item and its history in the revision log.",
          "A longer option is a misleading clue and would attract votes for the wrong reason.",
        ],
        explain: "Revise from the evidence: replace dead distractors with real misconceptions and remove ambiguity that causes wording disputes.",
      },
      {
        type: "scenario",
        scenario: "A trainer wants new managers to generate a range of ways to open a difficult conversation with a team member, then compare them. She plans to use a ConcepTest with four options and a vote.",
        prompt: "What is the best advice?",
        options: [
          "Use pair programming roles, with one manager drafting openings and the other reviewing them",
          "Keep the ConcepTest, because a vote is more engaging and gives her clear data on preferences",
          "Use a jigsaw, giving each manager one type of opening to study and then teach to the group",
          "Use think-pair-share, since the question is open, with silent writing first and a pair task",
        ],
        answer: 3,
        feedback: [
          "Driver and navigator roles are designed for building or debugging something together, not for generating options for a conversation.",
          "A vote forces one correct answer onto an open question and limits the range of ideas, which is the opposite of the goal.",
          "A jigsaw suits divisible content to be learned, not generating new ideas.",
          "The goal is to generate and compare ideas on an open question with many reasonable answers, which is what think-pair-share is for. Silent writing gives each manager an idea, a pair task such as choosing the strongest opening makes them test it against a partner's, and she chooses which pairs share, with notice.",
        ],
        explain: "Match the format to the goal: think-pair-share for open questions with many reasonable answers.",
      },
      {
        type: "scenario",
        scenario: "In a mixed-age community coding workshop, you notice during discussion that pairs including an older participant who works in IT almost always adopt his answer, even when his partner voted correctly. In one pair, his partner begins to object and then stops.",
        prompt: "What is the most useful thing to do?",
        options: [
          "Leave it, since adults can manage their own discussions and his experience is genuinely useful",
          "Give each partner an uninterrupted turn next time, and publicly credit a partner's specific point",
          "Ask the IT professional privately to hold back in future discussions so that others can speak",
          "Pair the IT professional with the facilitator from now on",
        ],
        answer: 1,
        feedback: [
          "Status effects work regardless of age. Leaving it means correct answers keep being abandoned.",
          "Structured turns, where each partner explains without interruption before either responds, make sure his partners' reasoning is heard before the pair settles on an answer. Assigning competence publicly to a specific correct point you heard, after checking the partner is happy to share, raises the standing of reasoning that was being overlooked.",
          "Silencing him loses his genuine expertise and may feel humiliating, while doing nothing to change how others' reasoning is heard.",
          "This removes him from peer discussion entirely and turns his participation into one-to-one tutoring.",
        ],
        explain: "When status decides outcomes, change the structure so that both partners are heard, and raise the standing of overlooked reasoning.",
      },
      {
        type: "scenario",
        scenario: "A bootcamp runs Peer Instruction online. The first vote is graded for correctness, breakout rooms have six learners, and the poll results are shown live as votes arrive.",
        prompt: "Which set of changes would most improve the quality of evidence and discussion?",
        options: [
          "Make breakout rooms larger, with one strong learner in each",
          "Credit participation, use rooms of two or three, and hide results until the revote",
          "Keep correctness grading but extend the voting time so that nobody feels rushed into guessing",
          "Keep showing results live, but ask learners not to look at them until they have voted",
        ],
        answer: 1,
        feedback: [
          "Larger rooms make it easier for a few people to talk and the rest to stay muted.",
          "Each change removes a distortion: grading encouraged waiting and copying, large rooms left most learners silent, and live results nudged late voters. The votes will show what learners really think and more of them will talk.",
          "Longer voting with correctness grading gives more time to wait for clues, so the distortion remains.",
          "Asking learners not to look at visible results is unlikely to work, and the nudge remains.",
        ],
        explain: "Honest votes need low stakes and hidden results; productive online discussion needs very small rooms with a visible task.",
      },
      {
        type: "single",
        prompt: "Why does a silent individual vote come before peer discussion in the Peer Instruction cycle?",
        options: [
          "It shows learners which answer is most popular, so that discussion can focus on it",
          "It makes each learner commit, and it gives you an honest picture of the group",
          "It saves time in the discussion that follows",
          "It gives you a fair mark for each learner, recorded before anyone can copy a neighbour",
        ],
        answer: 1,
        feedback: [
          "Showing which answer is most popular before discussion can push people towards it without reasoning.",
          "Correct. Commitment creates a stake and visible disagreement, and the first vote is your data for deciding what to do next.",
          "Discussion is not necessarily shorter, and saving time is not the reason for the vote.",
          "Grading first votes for correctness distorts them; their purpose is information and commitment, not marks.",
        ],
        explain: "The individual vote creates commitment and gives honest data about the spread of thinking.",
      },
      {
        type: "multi",
        prompt: "Which of these are features of a strong ConcepTest? Select all that apply.",
        options: [
          "Each distractor maps to a specific, common misconception",
          "It can be answered by remembering a definition from the slides",
          "You expect it to split the group",
          "It targets one concept",
        ],
        answers: [0, 2, 3],
        feedback: [
          "Yes. Misconception-based distractors make every vote informative.",
          "No. A recall question gives little to discuss and overstates understanding.",
          "Yes. A split gives discussion a disagreement to resolve.",
          "Yes. One concept keeps discussion focused and makes wrong answers interpretable.",
        ],
        explain: "Strong ConcepTests target one concept, need reasoning, have misconception-based distractors and are likely to split the group.",
      },
      {
        type: "order",
        prompt: "Put these steps for piloting and improving a ConcepTest in order.",
        items: [
          "Write the question and its misconception map",
          "Try it on a colleague and ask what they thought it was asking",
          "Use it live, recording counts and what you hear in discussion",
          "Compare the evidence with your misconception map",
          "Revise the question and record the change in a revision log",
        ],
        explain: "Design comes first, then a quick pre-use check for ambiguity, then live evidence, then comparison with what you expected each option to show, and finally a logged revision.",
      },
      {
        type: "fill",
        prompt: "In a jigsaw, learners who have the same piece of content meet in an ____ group to study it and prepare to teach it.",
        accept: ["expert", "expert group", "experts"],
        explain: "The expert group is where errors can be caught before they spread to every home group, which is why you should check experts before teach-back.",
      },
      {
        type: "fill",
        prompt: "A short multiple-choice question on one concept, needing reasoning and with misconception-based distractors, used at the centre of Peer Instruction, is called a ____.",
        accept: ["ConcepTest", "concept test", "conceptest", "concept-test", "ConcepTests"],
        explain: "ConcepTests are designed to make reasoning visible and to split the group so that discussion has something to resolve.",
      },
      {
        type: "single",
        prompt: "What is the main advantage of asking learners to \"find someone who chose a different answer\" after a vote?",
        options: [
          "It builds disagreement into each pair, so partners must exchange reasons",
          "It always puts a learner with the correct answer alongside one with a wrong answer",
          "It lets the teacher see quickly who was wrong and who needs extra help",
          "It is the fastest way to form pairs in any room, whatever the seating",
        ],
        answer: 0,
        feedback: [
          "Correct. Pairing by vote makes conflict between answers the starting point of every conversation.",
          "Two learners can choose different wrong answers, so a correct partner is not guaranteed.",
          "Its purpose is better discussion, not identifying who was wrong.",
          "Neighbours are faster. Pairing by vote takes a little movement in exchange for better discussion.",
        ],
        explain: "Pairing by vote prevents pairs who share a misconception from simply confirming it.",
      },
      {
        type: "multi",
        prompt: "Which measures provide individual accountability in a peer activity? Select all that apply.",
        options: [
          "A one-line written reason with each vote",
          "A random reporter chosen visibly from each pair",
          "A shared mark for the group's finished poster",
          "An exit question answered alone",
        ],
        answers: [0, 1, 3],
        feedback: [
          "Yes. Each learner's reasoning becomes visible.",
          "Yes. Anyone may need to explain, so everyone needs to understand.",
          "No. One mark for the whole group hides who did the work and who understood it.",
          "Yes. It shows what each learner can do alone after the activity.",
        ],
        explain: "Individual accountability makes each person's thinking visible: reasons with votes, random reporters and individual questions all do this, while a shared product alone does not.",
      },
      {
        type: "short",
        prompt: "Describe, in three or four sentences, how you would turn learners' wrong answers to an open question into the distractors for a ConcepTest, and how you would check the result.",
        modelAnswer: "I would ask the question in open form, collect learners' answers and group them by the reasoning behind them. The largest groups of wrong reasoning become distractors, written in the learners' own words, and I would write a misconception map linking each option to its reasoning. I would check that no distractor could be defended as correct, then pilot the question, recording counts and what I hear in discussion, and revise dead distractors or ambiguous wording.",
        keyPoints: [
          "Collect answers to an open version and group them by reasoning",
          "Use the most common wrong reasoning as distractors, in learners' words, with a misconception map",
          "Check for arguably correct distractors and pilot, revising from counts and discussion",
        ],
      },
    ],
  },
};
