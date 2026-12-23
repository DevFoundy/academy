export default {
  id: "explaining-concepts-with-examples",
  version: 1,
  status: "published",
  code: "DFA-0771",
  track: "Teaching & Facilitation",
  school: "education",
  title: "Explaining Concepts with Examples",
  subtitle: "Make ideas land with well-chosen examples, analogies and models",
  summary: "Learn to explain a concept so that a newcomer can actually use it: find its core, choose examples and non-examples, build analogies with stated limits, write worked examples, and check understanding with explain-back.",
  description: `Most people who explain things for a living were never taught how. A junior developer walks a new teammate through git branching, a volunteer helps eleven-year-olds at a coding club, a new trainer runs a spreadsheet session for office staff. Each of them knows the subject well, and that is part of the problem: experts forget what it was like not to know.

This is a **Foundation-level** course for new and occasional explainers. You need no teaching qualification or experience. You will learn why some explanations land and others slide off, how to find the essential features of a concept, how to pick examples, non-examples and near misses that make those features visible, how to use analogies without planting new misconceptions, and how to use worked examples, fading and thinking aloud so that learners can do the thing themselves.

You will practise on varied concepts, from fractions and photosynthesis to HTTP requests, compound interest and git branching. Each lesson has a worked teaching example, a common-mistakes section, knowledge checks built around realistic teaching scenarios, and a practical exercise. Module assessments ask you to judge what happens next when an explainer makes different choices.

In the capstone you **produce an explanation pack** for one concept from your own field: a concept analysis, an example set, an analogy with its limits, a worked example with faded practice problems, and a revision note based on evidence from explaining it to a real learner.`,
  level: "beginner",
  audience: "Peer mentors, junior developers who explain things to teammates, volunteer coding-club helpers, and new teachers and trainers who want their explanations to work the first time.",
  updated: "2026-12",
  tags: [
    "explaining",
    "examples",
    "analogies",
    "worked examples",
    "cognitive load",
    "scaffolding",
    "misconceptions",
    "peer mentoring",
    "teaching",
  ],
  skills: [
    "Analyse a concept into its essential and incidental features",
    "Plan explanations that build on learners' prior knowledge and respect working memory",
    "Build example sets with non-examples and near misses",
    "Use analogies with stated limits and move from concrete to abstract",
    "Write worked examples and faded completion problems, and model expert thinking aloud",
    "Check understanding with explain-back and repair misconceptions your explanation caused",
  ],
  objectives: [
    "Identify the prior knowledge an explanation depends on and spot where the curse of knowledge has hidden a step",
    "Separate a concept's essential features from its incidental features and write a one-sentence core statement",
    "Redesign an explanation to reduce extraneous cognitive load using chunking and integrated materials",
    "Assemble a set of examples, non-examples and near misses that varies the incidental features and isolates the essential ones",
    "Write an analogy with an explicit mapping and at least one stated point where it breaks",
    "Produce a worked example and a faded sequence of completion problems for a multi-step procedure",
    "Use explain-back prompts to gather evidence of understanding and revise an explanation based on what learners say",
  ],
  prerequisites: {
    courses: [],
    knowledge: [
      "Good working knowledge of at least one subject you might explain to someone else",
      "No previous teaching experience is needed",
    ],
  },
  resources: [
    {
      title: "The Carpentries Instructor Training",
      url: "https://carpentries.github.io/instructor-training/",
      note: "Free, openly licensed training for volunteer instructors, with episodes on expertise, memory and live coding",
    },
    {
      title: "Expertise and Instruction (Carpentries Instructor Training)",
      url: "https://carpentries.github.io/instructor-training/04-expertise.html",
      note: "Why experts find it hard to see what novices need, and what to do about it",
    },
    {
      title: "Memory and Cognitive Load (Carpentries Instructor Training)",
      url: "https://carpentries.github.io/instructor-training/05-memory.html",
      note: "Working memory, cognitive load and concept maps for instructors",
    },
    {
      title: "The Science of Learning (Deans for Impact)",
      url: "https://www.deansforimpact.org/tools-and-resources/the-science-of-learning",
      note: "A short summary of cognitive science findings for teachers, including worked examples",
    },
    {
      title: "Learning Principles (Eberly Center, Carnegie Mellon University)",
      url: "https://www.cmu.edu/teaching/principles/learning.html",
      note: "A university teaching centre's summary of how prior knowledge and practice shape learning",
    },
    {
      title: "Assessing Prior Knowledge (Eberly Center, Carnegie Mellon University)",
      url: "https://www.cmu.edu/teaching/designteach/teach/priorknowledge.html",
      note: "Practical ways to find out what learners already know before you explain",
    },
    {
      title: "A Meta-analysis of the Worked Examples Effect on Mathematics Performance (Barbieri and colleagues, 2023)",
      url: "https://doi.org/10.1007/s10648-023-09745-1",
      note: "Review of 55 studies: a medium average benefit from worked examples, but doubts about adding self-explanation prompts",
    },
    {
      title: "Concreteness Fading in Mathematics and Science Instruction: a Systematic Review (Fyfe and colleagues, 2014)",
      url: "https://doi.org/10.1007/s10648-014-9249-3",
      note: "The case for moving from concrete to abstract; the lesson on this topic also links to a paper that questions it",
    },
    {
      title: "Learning Styles: Concepts and Evidence (Pashler and colleagues, 2008)",
      url: "https://doi.org/10.1111/j.1539-6053.2009.01038.x",
      note: "Review that found no adequate evidence for matching teaching to learning styles",
    },
    {
      title: "Curse of knowledge (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Curse_of_knowledge",
      note: "Overview of the bias that makes experts underestimate what novices are missing",
    },
    {
      title: "Worked-example effect (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Worked-example_effect",
      note: "Background on worked examples within cognitive load theory",
    },
    {
      title: "Expertise reversal effect (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Expertise_reversal_effect",
      note: "Why support that helps novices can get in the way of more experienced learners",
    },
  ],
  glossary: [
    {
      term: "Prior knowledge",
      definition: "What a learner already knows, believes or can do before an explanation starts. New ideas are understood by connecting them to it.",
    },
    {
      term: "Curse of knowledge",
      definition: "The difficulty an expert has in imagining what it is like not to know something, which leads them to skip steps and use unexplained terms.",
    },
    {
      term: "Essential feature",
      definition: "A property that something must have to count as an instance of the concept.",
    },
    {
      term: "Incidental feature",
      definition: "A property that common examples happen to share but that is not required by the concept, such as the colour of a leaf for photosynthesis.",
    },
    {
      term: "Core statement",
      definition: "A one- or two-sentence statement of a concept's essential features, written in words the learner already knows.",
    },
    {
      term: "Working memory",
      definition: "The limited mental workspace where you hold and manipulate information you are currently thinking about. It can handle only a few new items at once.",
    },
    {
      term: "Cognitive load",
      definition: "The demand that a task or explanation places on working memory.",
    },
    {
      term: "Intrinsic load",
      definition: "The load that comes from the material itself, set by how many elements must be understood together relative to what the learner already knows.",
    },
    {
      term: "Extraneous load",
      definition: "Load caused by how material is presented rather than by the material itself, such as hunting between a diagram and its separate key.",
    },
    {
      term: "Chunking",
      definition: "Grouping information into meaningful units, or teaching parts separately so that they can later be handled as single units.",
    },
    {
      term: "Split-attention effect",
      definition: "The extra load created when learners must mentally combine information from separate sources, such as a diagram and a legend on another page.",
    },
    {
      term: "Non-example",
      definition: "A case that is not an instance of the concept, used to show where the concept's boundary lies.",
    },
    {
      term: "Near miss",
      definition: "A non-example that shares most features with real examples but lacks exactly one essential feature.",
    },
    {
      term: "Analogy",
      definition: "An explanation that maps the structure of something familiar (the source) onto something new (the target).",
    },
    {
      term: "Concreteness fading",
      definition: "Teaching a concept by moving from a concrete, physical representation, through a simplified one, to an abstract symbolic one.",
    },
    {
      term: "Worked example",
      definition: "A problem shown together with its full step-by-step solution, studied by the learner before solving similar problems.",
    },
    {
      term: "Worked-example effect",
      definition: "The finding, from cognitive load theory research by John Sweller and colleagues, that novices often learn more from studying worked examples than from solving the same problems unaided.",
    },
    {
      term: "Expertise reversal effect",
      definition: "The finding that support which helps novices, such as detailed worked examples, can become unhelpful or even harmful for learners with more expertise.",
    },
    {
      term: "Completion problem",
      definition: "A partly worked example in which the learner completes the missing steps.",
    },
    {
      term: "Fading",
      definition: "Gradually removing steps or support from a sequence of examples until the learner solves whole problems independently.",
    },
    {
      term: "Thinking aloud",
      definition: "Saying your reasoning out loud while you solve a problem, so that learners can hear the decisions and checks an expert normally makes silently.",
    },
    {
      term: "Explain-back",
      definition: "Asking a learner to explain an idea in their own words or apply it to a new case, so that you can see what they understood.",
    },
    {
      term: "Misconception",
      definition: "A consistent, reasoned but incorrect idea that a learner uses to make sense of something, as opposed to a one-off slip.",
    },
    {
      term: "Scaffolding",
      definition: "Temporary support that lets a learner do something they could not yet do alone, removed as their competence grows.",
    },
  ],
  modules: [
    {
      id: "how-explanations-work",
      title: "How explanations work",
      summary: "Why some explanations land and others slide off: prior knowledge, the curse of knowledge, finding a concept's core, and managing cognitive load.",
      lessons: [
        {
          id: "what-makes-explanations-land",
          title: "What makes an explanation land",
          objectives: [
            "Explain how a learner's prior knowledge shapes what they take from an explanation",
            "Recognise signs of the curse of knowledge in your own explanations",
            "Write a short probe that reveals a learner's starting point before you explain",
          ],
          body: `An explanation is not a parcel you hand over. Learners build understanding by connecting what you say to what they already know. When the connection points are there, a new idea attaches quickly. When they are missing, your words still arrive, but the idea does not.

## Learners build on what they already know

Every learner brings **prior knowledge**: what they already know, believe or can do. It can help, be absent, or get in the way.

| What the learner brings | What usually happens | What you can do |
|---|---|---|
| Relevant and accurate knowledge | The new idea attaches quickly | Name the link out loud: "This works like the filters you already use" |
| Nothing relevant | Words are memorised as phrases, or make no sense at all | Teach the missing piece first, or start from a different, familiar point |
| Partial or inaccurate knowledge | The new idea is bent to fit the old one | Bring the old idea into the open and deal with it (Module 4) |

You cannot tell which row you are in by looking at someone. You have to find out.

## The curse of knowledge

The **curse of knowledge** is the difficulty experts have in imagining what it is like not to know something. Once you understand an idea, you stop noticing the steps and terms it depends on. You compress three steps into one, use words as if they were shared, and pick examples that only make sense if you already understand.

Listen for these signs in your own explanations:

- "just", "simply" and "obviously", which tell a struggling learner that the problem is them;
- terms and abbreviations you have not defined;
- answers to *how* with no *why*;
- examples that need the very idea you are explaining.

:::warning Knowing it well is not the same as explaining it well
Expertise makes your explanation accurate, but it also hides the steps a newcomer needs. Experts often need *more* deliberate planning to explain basics, not less.
:::

## Worked example: git branching for a new teammate

Priya is a junior developer. She is onboarding Tom, who has moved into her team from a data-analysis role. Tom has used spreadsheets and shared drives for years but has only ever cloned a repository.

**First attempt.** Priya says: "A branch is just a pointer to a commit. When you check out a new branch and commit, HEAD moves with it, and later you merge back into main." Tom nods. The next morning he makes his changes directly on main and cannot understand why the team lead is unhappy.

Every term in that sentence (pointer, commit, HEAD, check out, merge) assumed knowledge Tom did not have, and the nod was politeness, not understanding.

**Second attempt.** Priya starts again, step by step.

1. **She probes first.** "When you and a colleague both needed to change the same spreadsheet, how did you handle it?" Tom says he would save a copy with his initials, then email it back so that someone could combine the changes.
2. **She connects to that.** "Branching solves the same problem. You get your own line of work, separate from everyone else's, and later the changes are combined." She adds where the comparison stops working: "Unlike your copy with initials, git keeps the history of both lines, so it can work out where they split, and combining is mostly automatic."
3. **She introduces one term at a time.** First *commit*: a saved snapshot with a message. She makes one on screen. Then *branch*: a named line of commits.
4. **She checks with a task, not a question.** "Make a branch called tom-readme, change one line and commit it. Now switch back to main. Is your change there?" Tom predicts no, checks, and is right.

Tom can now say which branch he is on and why his change seemed to disappear. That is evidence. The nod was not.

## Probe before you explain

A good probe asks the learner to describe or show something, because "Do you know git?" invites an answer based on self-image. Compare:

- Weak: "Are you familiar with spreadsheets?"
- Stronger: "Tell me about the last spreadsheet you built. What did it calculate?"

One or two probes take a minute and tell you where to start.

## Common mistakes

- **Treating nods as evidence.** Nods and "yeah, makes sense" show attention or politeness. Ask for something the learner can say or do with the idea. Module 4 covers this in depth.
- **Starting with the formal definition because it is correct.** For a novice, every word in a definition may be new. The definition is often the destination, not the starting point.
- **Assuming everyone in a group starts in the same place.** In a mixed group, probe several people, not just the most confident one.

## Where this applies

Peer mentors in a bootcamp, developers explaining a codebase, and teachers meeting a new class all face the same problem. Before your next explanation, write down the two or three things your learner must already know for it to make sense, and check at least one of them.`,
          keyTerms: [
            {
              term: "Prior knowledge",
              definition: "What a learner already knows, believes or can do before an explanation starts.",
            },
            {
              term: "Curse of knowledge",
              definition: "The difficulty experts have in imagining not knowing something, which leads them to skip steps and use undefined terms.",
            },
            {
              term: "Probe",
              definition: "A short question or task, asked before explaining, that reveals what a learner already knows.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Find the hidden steps in your own explanation",
            prompt: `Choose a concept from your own field that you could explain in two minutes, such as compound interest, a database index, a sonnet or a pull request. Picture one specific learner who does not know it yet.

1. Write the explanation you would naturally give, in three to five sentences, without editing it.
2. List every term, step or assumption in it that your learner must already know.
3. Mark each one **safe** (they definitely know it), **unsure** or **missing**.
4. Write one probe question or small task that would tell you whether the most important "unsure" item is really there.
5. Rewrite your first sentence so that it starts from something marked "safe".`,
            guidance: `**What a strong answer contains**

- A first draft written quickly and honestly, before any polishing. The point is to catch your natural expert habits.
- A list of at least four hidden items, including at least one *step* (something you skipped) as well as terms.
- Honest ratings tied to a specific person ("my cousin, 15, has a savings account"), not "learners in general".
- A probe that asks the learner to describe or do something, not to answer yes or no.
- A rewritten opening that starts from familiar ground.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Names a specific learner, finds four or more hidden items including skipped steps, writes a show-or-describe probe, and opens from safe ground |
| Developing | Finds only obvious jargon, rates items for "beginners" in general, or writes a yes/no probe |
| Not yet | Lists no hidden items, or rewrites the explanation without analysing it |

**Sample answer outline (compound interest, for a 15-year-old with a savings account)**

- Draft: "Compound interest is when you earn interest on your interest, so your balance grows exponentially at the annual rate."
- Hidden items: what interest is (unsure), that interest is added to the balance (missing), "annual rate" as a percentage (unsure), "exponentially" (missing), the skipped step that next year's interest is worked out on the *new* balance (missing).
- Probe: "Your account says it pays 5% a year. If you put in 100 pounds, what would you expect to have after one year?"
- New opening: "You know your bank adds a little money to your savings each year. That extra money is called interest."`,
          },
          check: [
            {
              type: "scenario",
              scenario: "You are a peer mentor in a coding bootcamp. You tell a learner: \"An API is just an interface that lets programs talk to each other.\" The learner nods and says, \"Yeah, makes sense.\"",
              prompt: "What is the most useful thing to do next?",
              options: [
                "Ask them to use the word API to explain how their weather app gets the forecast",
                "Repeat the definition more slowly and add the terms endpoint, request and response to complete the picture",
                "Send them a link to the full API specification to read in detail at their own pace later",
                "Say \"Great, any questions?\" so they have a clear chance to raise anything, then move on",
              ],
              answer: 0,
              feedback: [
                "Good choice. The learner has to use the idea on a familiar case. If they can say that the app asks a weather service's API for data and gets it back, you have evidence. If they cannot, you have found exactly where to start.",
                "This adds three new terms on top of one that may not have landed. The learner may nod again, and you would still have no evidence of understanding.",
                "A specification is written for people who already understand APIs. A learner who has not grasped the basic idea is likely to give up on it, whatever the pace, and you still would not know where they are.",
                "Most learners say no to \"Any questions?\" whether or not they understood, so you would move on without knowing. A gap here will surface later, when it is harder to trace.",
              ],
              explain: "A nod is not evidence of understanding. Asking the learner to apply the idea to a familiar case tests whether it landed and shows you where to pick up.",
            },
            {
              type: "single",
              prompt: "You are about to explain conditional formatting to a group of office staff. Which probe will tell you most about their starting point?",
              options: [
                "\"This should be easy for everyone, so just shout out if you get lost.\"",
                "\"Hands up: who here would call themselves confident with spreadsheets?\"",
                "\"Has anyone here used the conditional formatting feature before?\"",
                "\"Show me how you would currently make overdue invoices stand out in this sheet.\"",
              ],
              answer: 3,
              feedback: [
                "This is not a probe, and calling it easy makes it harder for anyone who is lost to say so.",
                "Confidence is not the same as knowledge. Some confident people will have gaps, and less confident people may know more than they admit.",
                "This yes/no question relies on people remembering the name of a feature, and a \"no\" tells you nothing about what they can already do.",
                "Correct. Watching what people actually do shows what they know (and whether they colour cells by hand), without relying on self-assessment.",
              ],
              explain: "The best probes ask learners to show or describe something, which gives you direct evidence rather than self-assessment.",
            },
            {
              type: "multi",
              prompt: "Which of these are signs that the curse of knowledge is shaping an explanation? Select all that apply.",
              options: [
                "Saying \"you just\" before a step the learner has never done",
                "Giving an example that only makes sense if you already understand the concept",
                "Asking the learner to show you what they already use before you begin",
                "Using an abbreviation without spelling it out first",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Yes. \"Just\" signals that the step feels trivial to you, which is often because you can no longer see its difficulty.",
                "Yes. An example that depends on the concept cannot help someone who does not have it yet.",
                "No. This is the opposite: a deliberate check that counters the curse of knowledge.",
                "Yes. An unexplained abbreviation is a term you no longer notice, but a newcomer may be stuck on it.",
              ],
              explain: "The curse of knowledge shows up as skipped steps, undefined terms, \"just\" and \"simply\", and examples that assume the idea being taught. Probing what learners already use is one of the habits that counter it.",
            },
          ],
          takeaways: [
            "Learners make sense of new ideas by connecting them to what they already know, so find that starting point first.",
            "The curse of knowledge makes experts skip steps and use undefined terms without noticing.",
            "A nod or \"makes sense\" is not evidence; a learner using the idea on a new case is.",
            "Probe with show-or-describe questions, not yes/no questions about familiarity.",
          ],
        },
        {
          id: "finding-the-core",
          title: "Finding the core of a concept",
          objectives: [
            "Distinguish a concept's essential features from its incidental features",
            "Write a core statement for a concept in words the learner already knows",
            "Explain how incidental features shared by all your examples can turn into misconceptions",
          ],
          body: `Before you choose a single example, you need to know exactly what you are explaining. Most concepts have a small number of features that something **must** have to count, and many features that common examples just happen to share. Learners cannot tell which is which unless you show them. They generalise from whatever your examples have in common.

## Essential and incidental features

An **essential feature** is a property something must have to count as an instance of the concept. An **incidental feature** is one that typical examples share but the concept does not require.

| Concept | Essential features | Incidental features that often sneak into examples |
|---|---|---|
| A fraction | A whole split into **equal** parts; the bottom number says how many equal parts make the whole; the top number says how many of those parts you have | Pizzas and circles; the top number being smaller than the bottom; halves and quarters |
| An HTTP request | A message from a client to a server; it has a method (such as GET or POST) and a target address; it follows HTTP's rules for its method, target, headers and optional body | Sent by a web browser; typed into an address bar; returns a web page |
| A breaking change in a software library | Code or data that worked with the previous version stops working unless the user changes something | A big feature; a function being deleted; a version called 2.0 |

When every example shares an incidental feature, learners treat it as essential. Children shown only pizzas may decide that a fraction is "a bit of a circle" and that 7/4 is impossible. A new developer who has only seen browsers make HTTP requests may not recognise one made by a script.

## Worked example: fractions with a class of eight-year-olds

Sam is a newly qualified primary teacher planning an introduction to fractions. Her draft has three pictures of pizzas cut into 2, 4 and 8 slices, with some slices shaded, and the question "What fraction is shaded?"

She analyses her draft in four steps.

1. **List the essential features.** Equal parts; the bottom number counts the equal parts in one whole; the top number counts the parts you have.
2. **List what her examples share by accident.** All circles, all food, all halves, quarters or eighths, and the top number is always smaller than the bottom. None of them shows unequal parts, so "equal" is never tested.
3. **Write a core statement.** "A fraction tells you how many equal parts of a whole you have. The bottom number is how many equal parts the whole is split into. The top number is how many of those parts you have."
4. **Revise the examples to vary what is incidental.** She keeps one pizza, with three of its four equal slices shaded, then changes one thing at a time: a rectangle in quarters with three shaded, the same rectangle in fifths, a row of five counters with three coloured red, a number line from 0 to 1 in fifths with 3/5 marked, and the same line extended to show 7/5. Beside the rectangle in quarters she puts one cut into four pieces of different sizes and asks, "Is each piece a quarter?"

In the lesson, the unequal rectangle causes an argument. One child says, "No, because they're not fair shares." The essential feature has come out in the learners' own words, which Sam then links back to her core statement.

## How to find the core

1. Write down the definition you would find in a textbook.
2. For each property in it, ask: **could something lack this and still count?** If yes, it is incidental.
3. Ask the decision question: **how would I decide whether an unfamiliar case counts?** What you would check is the core.
4. Rewrite the result in words your learner already knows.
5. Test it on a borderline case. If the statement cannot settle the case, it is missing something.

:::key The core is a decision rule, not a summary
A core statement is not everything you know about the topic. It is the smallest statement that lets someone decide whether a new case belongs. Other true and interesting facts can come later.
:::

## Common mistakes

- **Writing the core in jargon.** "An HTTP request is an application-layer protocol message" is accurate but useless to someone who does not know what a protocol layer is. Use the learner's vocabulary and introduce new terms only once the idea is in place.
- **Packing in everything true.** Adding history, edge cases and related ideas to a core statement buries the part that decides membership.
- **Misconception: "simple, typical examples are always best."** Typical examples are a good start, but if they all share an incidental feature, learners will absorb that feature as part of the concept. Simplicity is fine; sameness is the problem.

## Where this applies

A maintainer explaining "breaking change" to new open-source contributors can use this analysis, and so can a security trainer explaining phishing. Do it before you build slides or choose examples, because it tells you what your examples need to show. Module 2 builds on it.`,
          keyTerms: [
            {
              term: "Essential feature",
              definition: "A property something must have to count as an instance of the concept.",
            },
            {
              term: "Incidental feature",
              definition: "A property that typical examples share but the concept does not require.",
            },
            {
              term: "Core statement",
              definition: "A short statement of a concept's essential features, in words the learner already knows, that lets them decide whether a new case counts.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Essential or incidental? Photosynthesis",
            prompt: "A lower-secondary science teacher is planning an explanation of photosynthesis in plants and algae. Sort each feature into **Essential** (anything that counts as photosynthesis in plants and algae must have it) or **Incidental** (common in examples but not required).",
            categories: ["Essential", "Incidental"],
            items: [
              {
                text: "Uses energy from light",
                category: "Essential",
              },
              {
                text: "Takes in carbon dioxide and water",
                category: "Essential",
              },
              {
                text: "Produces sugar (glucose) and releases oxygen",
                category: "Essential",
              },
              {
                text: "Takes place in cells that contain chlorophyll",
                category: "Essential",
              },
              {
                text: "Happens in green leaves",
                category: "Incidental",
              },
              {
                text: "The light comes from the Sun",
                category: "Incidental",
              },
              {
                text: "Happens in large land plants such as trees",
                category: "Incidental",
              },
              {
                text: "Happens during the summer",
                category: "Incidental",
              },
            ],
            explain: "Light energy, carbon dioxide and water going in, sugar and oxygen coming out, and chlorophyll are what you would check to decide whether a process is photosynthesis. Green leaves are typical, but stems and algae photosynthesise, and plants with red or purple leaves still contain chlorophyll. Artificial light works, which is why indoor growing is possible, and photosynthesis happens in tiny algae and in every season. If all your examples are green leaves in summer sunshine, learners may treat those incidental features as essential.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A workplace trainer explains phishing to new staff. All three example emails have spelling mistakes, an urgent tone and an unfamiliar sender address. A week later, several staff trust a well-written email that appears to come from a colleague's address and asks them to \"confirm your password here\".",
              prompt: "What should the trainer change in the next session?",
              options: [
                "Give staff a printed list of thirty warning signs to memorise, so every red flag is in one place",
                "Tell staff to check even more carefully for spelling mistakes and odd sender addresses",
                "Restate the core (posing as someone trusted to get you to act) and add a polished example",
                "Add three more examples with obvious spelling mistakes, to make the pattern staff should look for clearer",
              ],
              answer: 2,
              feedback: [
                "A long list mixes essential and incidental signs with equal weight. Staff are likely to remember a few surface cues and still miss a polished attack.",
                "This reinforces the incidental features that caused the problem. Staff would become even more likely to trust a well-written fake.",
                "This targets the real problem. Spelling mistakes and strange addresses were incidental features that every example shared, so staff learned them as the definition. A polished example from a familiar-looking address forces attention onto the essential feature: someone pretending to be trustworthy in order to get information or an action.",
                "More examples that share the same incidental features make the false pattern stronger, not weaker.",
              ],
              explain: "When every example shares an incidental feature, learners treat it as essential. Vary the incidental features and restate the core so that learners decide using what actually matters.",
            },
            {
              type: "single",
              prompt: "Which is the best core statement of \"fraction\" for eight-year-olds?",
              options: [
                "The bottom says how many equal parts make one whole; the top says how many of those parts you have",
                "Written as a/b, with whole numbers a and b and b not zero, a fraction can be read as the division a ÷ b",
                "A fraction is a piece of something that has been cut up, like one slice of a pizza or one square of a chocolate bar",
                "A fraction is a number smaller than one: the bottom number says how many parts the whole has, and the top says how many you have",
              ],
              answer: 0,
              feedback: [
                "Correct. It names the essential features (equal parts, what each number means) in words the children know, it can settle borderline cases such as unequal pieces, and it still works for fractions such as 5/4.",
                "This is accurate, but the notation is unfamiliar to eight-year-olds and it does not explain what the numbers mean.",
                "This builds in an incidental feature (food, slices) and omits \"equal\", the feature children most often miss.",
                "This is false: 5/4 is a fraction greater than one. The second half is helpful, but the first half turns a common incidental feature into a rule.",
              ],
              explain: "A good core statement captures the essential features in the learner's vocabulary and lets them decide whether a new case counts.",
            },
            {
              type: "fill",
              prompt: "A property that typical examples share but that the concept does not require is called an ____ feature.",
              accept: ["incidental", "incidental feature", "an incidental", "irrelevant", "non-essential", "nonessential", "surface", "variable"],
              explain: "Incidental features, such as green leaves for photosynthesis, often appear in examples but are not part of what makes something count.",
            },
          ],
          takeaways: [
            "Learners generalise from whatever your examples share, including features you did not intend.",
            "Essential features are what you would check to decide whether a new case counts; everything else is incidental.",
            "Write a short core statement in the learner's words before you choose examples.",
            "Typical examples are fine, but vary their incidental features so they are not mistaken for the concept.",
          ],
        },
        {
          id: "cognitive-load-in-explanations",
          title: "Cognitive load in explanations",
          objectives: [
            "Distinguish intrinsic load from extraneous load in an explanation",
            "Redesign materials to remove split attention and other extraneous load",
            "Chunk a complex explanation into parts a learner can handle one at a time",
          ],
          body: `While a learner follows your explanation, they hold the new pieces in **working memory**, the small mental workspace where you think about what is in front of you. It can only handle a few new items at once. When too much arrives together, learners lose the thread, even if each piece is simple. **Cognitive load theory**, developed by John Sweller and colleagues, describes how the design of instruction affects that load.

## Two kinds of load to manage

| Kind of load | Where it comes from | Example | What you can do |
|---|---|---|---|
| **Intrinsic** | The material itself: how many new elements must be understood together, relative to what this learner already knows | A spreadsheet formula with three arguments that only make sense in combination | Sequence and chunk it; teach prerequisite parts first |
| **Extraneous** | How the material is presented | A diagram on one slide and its key on the next | Remove it |

Intrinsic load is not fixed. The same formula is a heavy load for a beginner and almost none for an experienced analyst, because the expert already holds its parts as a single familiar unit. That is why you cannot judge difficulty from your own experience of the material.

## Worked example: a SUMIF session for office staff

Jo is an in-house trainer running a one-hour session for ten office staff. They can enter data and use SUM, and they want to total spending by category. Jo's draft plan:

- Slide 1 shows the formula \`=SUMIF(B2:B50,"Travel",C2:C50)\` in small text.
- Slide 2 explains each argument in a numbered key.
- Slide 3 is a screenshot of the expenses sheet.
- While moving between them, Jo also plans to cover absolute references, wildcards and how SUMIFS differs.

**Diagnosis.** The intrinsic load is real: SUMIF has three arguments (the range to check, the condition, and the range to add up), and they only make sense together. It also depends on knowing what a range like B2:B50 means. The extraneous load is avoidable. Learners must hold the formula in mind while reading the key on another slide and then find the columns on a third (split attention). On top of that come three side topics they do not need yet.

**Redesign.**

1. **Chunk one: ranges.** Jo shows that B2:B50 means column B, rows 2 to 50. Each person selects a range in their own copy and says its address. This takes three minutes and removes a hidden prerequisite.
2. **Chunk two: SUMIF, all on one screen.** The data and the formula appear together. A short label sits directly under each argument, with an arrow to the matching column.
3. **Quiet reading time.** Jo stops talking while people read the formula, then asks everyone to type it for "Travel" in their own sheet.
4. **Park the extras.** Wildcards and SUMIFS go on a "next steps" handout.

Everyone produces the correct Travel total. The questions afterwards are about using SUMIF on their own data, not about what the parts mean.

## Chunking

**Chunking** means grouping information into meaningful units, and teaching parts separately until each one can be handled as a single unit. Chunk by meaning, not by the clock: "what a range is" is a chunk; "the first five minutes" is not.

## Integrate instead of splitting

The **split-attention effect** is the extra load created when learners must mentally combine separate sources. Put labels on diagrams, keep the example visible while learners practise, and avoid reading dense slide text aloud word for word while learners are also trying to read it.

Do still say what is on the slide in your own words, and describe any diagram, so that people who cannot see it well are not left out. Ask beforehand whether anyone needs materials in another format.

## Misconception: "learners can only concentrate for ten minutes"

You will often hear that attention spans are fixed at about ten minutes, so explanations must be cut into ten-minute blocks. A review of the research (Bradbury, 2016) found that the data do not support a limit of this kind. Attention varies with how demanding the material is, how relevant it feels, what learners are doing and how tired they are. A dense five-minute monologue can lose people, and a forty-minute hands-on task can hold them. Chunk by the structure of the ideas and by working-memory load, and check understanding as you go, rather than following a timer.

## Common mistakes

- **Adding "useful extras while we're here."** Every tangent competes for the same working memory as the main idea.
- **Decoration.** Animations, clip art and jokes on slides can pull attention from the content. Keep what helps understanding and cut the rest.
- **Judging difficulty by how it feels to you.** Your expertise has already chunked the material. Check with a learner.

## Where this applies

Load matters in every format: a coding-club helper leaning over a laptop, a lecturer's slides, a workplace onboarding guide, a mentor's message in a chat thread. Before you explain, ask two questions: what must the learner hold in mind at the same time, and what in my materials makes them hold more than that?`,
          resources: [
            {
              title: "Cognitive Load During Problem Solving: Effects on Learning (Sweller, 1988)",
              url: "https://doi.org/10.1207/s15516709cog1202_4",
              note: "An early paper behind cognitive load theory",
            },
            {
              title: "Attention span during lectures: 8 seconds, 10 minutes, or more? (Bradbury, 2016)",
              url: "https://doi.org/10.1152/advan.00109.2016",
              note: "Review of the evidence behind the ten-minute claim",
            },
            {
              title: "How to Make Your Presentations Accessible to All (W3C)",
              url: "https://www.w3.org/WAI/teach-advocate/accessible-presentations/",
              note: "Practical advice on speaking, slides and materials that everyone can follow",
            },
          ],
          keyTerms: [
            {
              term: "Working memory",
              definition: "The limited mental workspace for information you are currently thinking about; it can handle only a few new items at once.",
            },
            {
              term: "Intrinsic load",
              definition: "Load from the material itself, depending on how many elements must be understood together and what the learner already knows.",
            },
            {
              term: "Extraneous load",
              definition: "Load caused by how material is presented rather than by the material itself.",
            },
            {
              term: "Split-attention effect",
              definition: "The extra load created when learners must combine information from separate sources.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each load problem to a fix",
            prompt: "Each situation adds avoidable load to an explanation. Match it to the change that best reduces that load.",
            pairs: [
              [
                "A diagram's labels are in a numbered key on the next slide",
                "Put each label directly on the part of the diagram it names",
              ],
              [
                "The explainer adds three related features \"while we're here\"",
                "Park the extras on a follow-up list until the core idea is secure",
              ],
              [
                "Learners must remember a command shown two slides ago in order to use it now",
                "Keep the reference visible on screen or on a handout while they practise",
              ],
              [
                "A new formula depends on two ideas the learners have not met yet",
                "Teach and check each new idea separately before combining them",
              ],
              [
                "The explainer reads dense slide text aloud word for word",
                "Show less text and talk around it, or pause and let learners read",
              ],
            ],
            explain: "Each fix either removes extraneous load (split attention, tangents, competing text, remembering things that could stay visible) or manages intrinsic load by teaching prerequisite parts as separate chunks before combining them.",
          },
          check: [
            {
              type: "scenario",
              scenario: "In an online cohort, a mentor explains how a web page loads. The diagram has numbered arrows (1 to 9) between the browser, a DNS server and a web server. The meaning of each number is in a separate document that learners open in another tab. Learners keep asking, \"What was step 4 again?\"",
              prompt: "What is the best change?",
              options: [
                "Add caching and the encryption handshake to the diagram, to show learners the complete process in one place",
                "Ask learners to copy the legend into their notes first, to keep beside them when they look at the diagram",
                "Reassure learners that this topic is genuinely hard, then move on and come back to it next session",
                "Put a short label on each arrow and show the diagram on its own, so that nothing needs matching up",
              ],
              answer: 3,
              feedback: [
                "Completeness adds intrinsic load just when learners are already overloaded. Most would lose the main sequence entirely.",
                "Copying the legend takes time and still leaves learners switching between their notes and the diagram, so most of the extraneous load remains.",
                "Reassurance is kind, but the difficulty comes from the presentation, not the topic. Learners would leave without the sequence, and the same problem would return in the next session.",
                "This removes the split attention. Learners can read each step where it happens, so their working memory goes on the sequence itself rather than on matching numbers between tabs. The \"what was step 4?\" questions are likely to stop.",
              ],
              explain: "Information that learners must combine should be physically together. Integrating labels into the diagram removes extraneous load caused by split attention.",
            },
            {
              type: "single",
              prompt: "Which of these is intrinsic load?",
              options: [
                "Ignoring an animated graphic that loops in the corner of every slide",
                "Listening to the trainer read aloud the same text that is on the screen",
                "Searching a slide for the key that explains a diagram's numbered parts",
                "Grasping how the three arguments of SUMIF depend on each other",
              ],
              answer: 3,
              feedback: [
                "This is extraneous: the animation is decoration competing for attention.",
                "This is extraneous: duplicated words compete with each other for attention.",
                "This is extraneous: it comes from how the information is laid out, and you can remove it.",
                "Correct. This load comes from the material itself: several new elements that must be understood together.",
              ],
              explain: "Intrinsic load comes from the material and the learner's prior knowledge; extraneous load comes from presentation choices you can change.",
            },
          ],
          takeaways: [
            "Working memory handles only a few new items at once, so explanations must be designed around that limit.",
            "Manage intrinsic load by sequencing and chunking; remove extraneous load such as split attention and decoration.",
            "The same material is heavy for novices and light for experts, so do not judge difficulty by how it feels to you.",
            "There is no fixed ten-minute attention span; chunk by the structure of the ideas and check understanding as you go.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "You maintain an open-source library. A first-time contributor asks how to submit a fix. You reply: \"Just fork it, branch off main, push and open a PR against upstream.\" A day later they ask whether they should email you their changed file instead.",
            prompt: "What is the best next step?",
            options: [
              "Send the same instructions again with a link to the general git documentation for looking up each term",
              "Ask what they have tried, then go step by step, defining fork, branch and pull request as each comes up",
              "Reply that these are standard steps and suggest they search online for any unfamiliar terms",
              "Accept the emailed file this time to save the fix, and point them to the contributing guide for next time",
            ],
            answer: 1,
            feedback: [
              "The original message failed because every term was assumed. General documentation uses the same assumed vocabulary, so it leaves the same gaps, and a contributor who already feels lost may give up.",
              "This addresses the curse of knowledge directly. You find their starting point, then introduce each term as it becomes needed. The contributor is likely to complete the pull request and be able to do it again next time.",
              "This puts the burden on the newcomer and signals that confusion is their fault. Many first-time contributors simply do not come back after a reply like this.",
              "This rescues one fix but teaches nothing. A contributing guide is usually written in the same vocabulary that lost them, so the contributor will be in the same position next time, and you have taken on extra work.",
            ],
            explain: "A one-line expert summary packs in several undefined terms. Probing the learner's starting point and introducing one term at a time turns the same content into something a newcomer can follow.",
          },
          {
            type: "scenario",
            scenario: "At a volunteer coding club, a helper explains \"algorithm\" to ten-year-olds using three examples: a program that sorts numbers, a program that finds the shortest route on a map, and a search engine. Later, a child insists that a recipe for pancakes \"can't be an algorithm because it's not on a computer\".",
            prompt: "What is the most useful response from the helper?",
            options: [
              "Give a formal definition that mentions finiteness, definiteness, inputs and outputs, to make the idea precise",
              "Agree for now, since the club is about computers, and keep to computer examples so the younger children are not confused",
              "Tell the child kindly that recipes are algorithms too, then carry on",
              "Restate the core (precise steps that get a result) and have the group test a recipe, a dance and a sort",
            ],
            answer: 3,
            feedback: [
              "The terms are accurate but mostly new to ten-year-olds, so the precision adds intrinsic load without addressing the incidental feature that caused the confusion.",
              "This confirms the misconception. The children would learn that \"algorithm\" means \"computer program\", which will confuse them when they plan steps before coding.",
              "The child may accept the correction without understanding why, so the incidental feature stays in their head and will reappear with the next unusual example.",
              "This repairs the problem at its source. All three original examples shared an incidental feature (running on a computer). Testing the core against varied cases (a recipe, a dance routine, a sorting program) lets the children discover that the steps matter, not the machine.",
            ],
            explain: "The child's idea came from an incidental feature shared by every example. Restating the core and testing it on varied cases is the most direct repair.",
          },
          {
            type: "multi",
            prompt: "A trainer's materials for a short session include the following. Which create extraneous load? Select all that apply.",
            options: [
              "A diagram that leaves out the parts the session does not cover",
              "Short labels placed directly on the parts of a diagram they describe",
              "A screenshot on one slide and the explanation of each highlighted area on the next",
              "A new procedure that has five steps that depend on each other",
            ],
            answers: [2],
            feedback: [
              "No. Leaving out parts that learners do not need yet reduces what they must process, so it removes load rather than adding it.",
              "No. Putting each label where it applies removes split attention, so it reduces extraneous load rather than adding it.",
              "Yes. This is split attention: learners must hold one slide in mind while reading the other.",
              "No. Interdependent steps are intrinsic load. You manage it by chunking and sequencing, but it comes from the material itself.",
            ],
            explain: "Extraneous load comes from presentation choices, such as splitting a picture from its explanation. Intrinsic load comes from the material and can be managed but not removed. Labelling a diagram directly and trimming it to what learners need both remove extraneous load.",
          },
          {
            type: "order",
            prompt: "Put these steps for finding the core of a concept in a sensible order.",
            items: [
              "Write down the textbook definition",
              "Keep only properties a case cannot lack and still count",
              "Rewrite the result in words your learner already knows",
              "Test the rewritten statement on a borderline case",
            ],
            explain: "You start from the formal definition, strip out every property that a case could lack and still count, translate what is left into the learner's words, and finally test that rewritten statement on a case that sits near the boundary.",
          },
          {
            type: "fill",
            prompt: "The difficulty an expert has in imagining what it is like not to know something is called the ____.",
            accept: [
              "curse of knowledge",
              "the curse of knowledge",
              "curse-of-knowledge",
              "expert blind spot",
              "the expert blind spot",
              "expert awareness gap",
              "the expert awareness gap",
            ],
            explain: "The curse of knowledge, also called the expert blind spot, leads experts to skip steps, use undefined terms and choose examples that assume the idea being taught.",
          },
          {
            type: "single",
            prompt: "A colleague says: \"Our onboarding videos must be under ten minutes, because that's the human attention span.\" What is the most accurate reply?",
            options: [
              "That's right; research shows attention drops sharply at around ten minutes, and shorter videos are safer",
              "That's right for videos, but live sessions can run longer because people can ask questions and interact",
              "The research actually points to about five minutes, and the videos should be even shorter",
              "There is no fixed span like that; what matters is load, relevance and whether learners are active",
            ],
            answer: 3,
            feedback: [
              "This repeats a popular claim that is not supported as a fixed rule. Attention varies with the task, the learner and the material.",
              "This keeps the false idea of a fixed limit and just changes the format it applies to. Interaction helps, but not because it resets a timer.",
              "Swapping one invented number for another does not fix the underlying misconception.",
              "Correct. Attention depends on how demanding the material is, whether it feels relevant and whether learners are doing something with it. Shorter, well-chunked videos can be helpful, but because of load and structure, not because of a fixed attention limit.",
            ],
            explain: "Fixed attention-span rules are a misconception. Design around working-memory load and learner activity instead of a timer.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain the difference between intrinsic and extraneous load, using an example from a subject you might teach.",
            modelAnswer: "Intrinsic load comes from the material itself: how many new elements a learner must understand together, given what they already know. For example, compound interest requires holding the balance, the rate and the idea of interest on interest at the same time. Extraneous load comes from how the material is presented, such as putting the formula on one slide and the worked numbers on another, and it can be removed by redesigning the materials.",
            keyPoints: [
              "Intrinsic load comes from the material and the learner's prior knowledge",
              "Extraneous load comes from presentation choices and can be removed",
              "Gives a concrete example of at least one kind of load",
            ],
          },
        ],
      },
    },
    {
      id: "examples-and-analogies",
      title: "Examples, non-examples and analogies",
      summary: "Design example sets that make the essential features visible, use analogies without planting new misconceptions, and move learners from concrete cases to abstract ideas.",
      lessons: [
        {
          id: "examples-non-examples-near-misses",
          title: "Choosing examples, non-examples and near misses",
          objectives: [
            "Build an example set that varies incidental features while keeping the essential features constant",
            "Use non-examples and near misses to show where a concept's boundary lies",
            "Sequence an example set so that each case teaches something new",
          ],
          body: `Learners work out what a concept means by noticing what stays the same across your examples and what changes. A well-chosen set does that work for them. A careless set teaches the wrong pattern, however clearly you speak.

## Three kinds of case

| Case | What it is | What it teaches |
|---|---|---|
| **Example** | A real instance of the concept | Taken together, examples show what all instances share |
| **Non-example** | Something that is not an instance | Where the edge of the concept is |
| **Near miss** | A non-example that shares almost everything with an example but lacks **exactly one** essential feature | Which feature matters, by isolating it |

Two principles follow from Module 1:

1. **Across examples, vary the incidental features and keep the essential ones.** If every example shares something, learners will treat it as required.
2. **Between an example and its near miss, change only one essential feature.** Then that feature is the only possible explanation for the difference.

Take prime numbers, defined as whole numbers greater than 1 whose only factors are 1 and themselves. The examples 7, 13 and 31 are all odd, so add 2 (the even prime) and 97 (a larger one). Then add near misses: 9 and 51 look like primes but are 3 × 3 and 3 × 17, and 1 fails because it is not greater than 1. A far non-example such as 100 teaches very little, because nobody thought it was prime.

## Worked example: loops at a coding club

Ade volunteers at a Saturday coding club for 10- to 12-year-olds who use Scratch, a block-based programming tool. He wants them to understand loops. His core statement: "A loop runs the blocks inside it again and again, so you only have to write them once."

He builds his example set in order.

1. **A typical example.** "Repeat 4: move 100 steps, turn 90 degrees." He has added the Pen extension and run "pen down" first, so the sprite draws a square.
2. **Vary the count.** "Repeat 10: move 100 steps, turn 90 degrees." It goes round the same square more than once, but it is still a loop.
3. **Vary what is inside.** "Repeat 10: change colour effect by 25." No movement this time.
4. **Vary what stops it.** "Forever: change colour effect by 25." No count at all; it runs until the program stops.
5. **Vary that again.** "Repeat until touching mouse-pointer: change colour effect by 25." It stops when something happens.
6. **A near miss, side by side with example 1.** Four copies of "move 100 steps, turn 90 degrees" stacked one after another. It draws exactly the same square. It repeats, but there is no loop: the blocks are written out four times.

Ade puts examples 1 and 6 next to each other on the projector and asks, "Both of these draw a square. What's different?" One child says the second is longer. Another says, "If you wanted a shape with a hundred sides you'd have to copy loads." Ade links that straight back to his core statement: a loop means writing the blocks once.

Later he asks the group to draw a hexagon. Most of them reach for "repeat 6" with a 60-degree turn instead of copying blocks. The near miss did the teaching.

## Sequencing an example set

1. Start with one clear, typical example.
2. Vary **one** incidental feature at a time, so learners can see that it does not matter.
3. Once the core is established, add near misses **next to** the example they almost match.
4. Use far non-examples sparingly; they rarely teach anything.
5. Finish with new cases that learners sort themselves, which gives you evidence of what they took away.

:::tip Pair, don't scatter
A near miss works best right beside its matching example, with the difference pointed out or discovered. Scattered through a lesson, it is just another case.
:::

## Common mistakes

- **Only giving positive examples.** Without non-examples, learners do not know where the concept stops, and they over-apply it.
- **Changing several things between examples.** If the second example differs in four ways, learners cannot tell which difference mattered.
- **Choosing non-examples nobody would confuse.** "Is a cat a loop?" wastes time. Good non-examples are ones a learner might plausibly get wrong.
- **Misconception: "near misses will confuse beginners."** Near misses confuse when they arrive unexplained before the core is clear. Introduced after the core, side by side with a matched example, they usually clarify more than anything else in the set.

## Where this applies

Every subject has near misses worth teaching. Similes are near misses for metaphors. A function that calls a *different* function, which never calls it back, is a near miss for recursion, and a well-written fake email is a near miss for a genuine one. When you plan an explanation, list three examples that vary the incidental features and one near miss for each essential feature you most want learners to notice.`,
          keyTerms: [
            {
              term: "Non-example",
              definition: "A case that is not an instance of the concept, used to show where its boundary lies.",
            },
            {
              term: "Near miss",
              definition: "A non-example that lacks exactly one essential feature while sharing almost everything else with an example.",
            },
            {
              term: "Example set",
              definition: "A deliberately chosen and sequenced group of examples and non-examples for teaching one concept.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Build a prime-number example set",
            prompt: "A tutor is teaching prime numbers (whole numbers greater than 1 whose only factors are 1 and themselves). The learners have already seen 7, 13 and 31. A near miss here is a number that a learner could plausibly mistake for a prime. Sort each candidate case into the role it would play in the example set.",
            categories: ["Example that varies an incidental feature", "Near miss", "Far non-example"],
            items: [
              {
                text: "2",
                category: "Example that varies an incidental feature",
              },
              {
                text: "97",
                category: "Example that varies an incidental feature",
              },
              {
                text: "9",
                category: "Near miss",
              },
              {
                text: "51",
                category: "Near miss",
              },
              {
                text: "1",
                category: "Near miss",
              },
              {
                text: "100",
                category: "Far non-example",
              },
              {
                text: "1,000,000",
                category: "Far non-example",
              },
            ],
            explain: "2 and 97 are primes that break patterns the first examples share: 2 is even, and 97 is much larger. 9 and 51 are odd and look prime, but each has 3 as a factor, so they isolate the \"only factors are 1 and itself\" feature. 1 fails a different essential feature: it is not greater than 1. 100 and 1,000,000 also have other factors, but they are large, even and end in zeros, so learners are unlikely to mistake them for primes; they teach little.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A secondary English teacher has explained metaphor with five examples, such as \"The classroom was a zoo\" and \"Time is a thief\". When learners annotate a poem, many of them label every simile (\"as brave as a lion\") as a metaphor.",
              prompt: "What is the most effective next step?",
              options: [
                "Give five more metaphors, choosing clearer ones, to show learners the pattern of a metaphor more firmly",
                "Ask learners whether \"The classroom was noisy\" is a metaphor",
                "Tell learners that similes are comparisons too, and that the label matters less than noticing the comparison",
                "Put \"The classroom was a zoo\" beside \"The classroom was like a zoo\" and ask what separates them",
              ],
              answer: 3,
              feedback: [
                "More positive examples do not show the boundary. Learners already recognise comparisons; they cannot yet tell the two kinds apart, so the mislabelling would continue.",
                "This is a far non-example. Learners would easily say no, and it would not help them separate similes from metaphors.",
                "This lets the confusion stand. If the curriculum or exam expects the distinction, learners will keep losing marks, and they will not learn to notice how each device works.",
                "This uses a near miss well. The pair differs only in the word \"like\", so learners can see the one feature that separates the two devices. Further pairs with \"like\" or \"as\" make the boundary firm, and their annotations are likely to improve straight away.",
              ],
              explain: "Learners need to see the boundary between two similar concepts. A near miss, placed beside its matching example, isolates the one feature that makes the difference.",
            },
            {
              type: "single",
              prompt: "For the concept \"a loop\" in Scratch, which of these is a near miss?",
              options: [
                "\"Repeat 4: move 100 steps, turn 90 degrees\", which goes round a square",
                "\"Forever: move 10 steps, if on edge, bounce\", which repeats with no count at all",
                "Four identical \"move, turn\" pairs stacked one after another to go round a square",
                "A single \"say Hello\" block, which does not repeat anything at all",
              ],
              answer: 2,
              feedback: [
                "This is a typical example of a loop, not a near miss.",
                "This is an example that varies an incidental feature (no count), not a near miss.",
                "Correct. It produces the same repetition and the same square, but it lacks the essential feature: the blocks are written out each time instead of once.",
                "This is a far non-example. It shares almost nothing with a loop, so it teaches little.",
              ],
              explain: "A near miss shares almost everything with an example but lacks exactly one essential feature.",
            },
          ],
          takeaways: [
            "Learners infer a concept from what stays the same across your examples, so vary the incidental features.",
            "A near miss lacks exactly one essential feature and is most useful placed beside its matching example.",
            "Change one thing at a time between cases so that learners can see what mattered.",
            "Finish with new cases for learners to sort, which shows you what they actually took away.",
          ],
        },
        {
          id: "analogies-and-where-they-break",
          title: "Analogies and where they break",
          objectives: [
            "Map the parts of an analogy's familiar source onto the target concept explicitly",
            "Identify where an analogy breaks and state its limits to learners",
            "Choose an analogy whose source is familiar to your particular learners",
          ],
          body: `An **analogy** explains something new (the target) by mapping the structure of something familiar (the source) onto it. Analogies are powerful because they reuse knowledge the learner already has. They are risky for the same reason: learners carry across everything they know about the source, including the parts that do not map.

## Make the mapping explicit

An analogy works when the *relationships* in the source match the relationships in the target. Surface resemblance matters much less. The safest way to use one is to write the mapping down and show it.

## Worked example: water and electric circuits

Lena is a postgraduate teaching assistant running a first-year tutorial for biology students on a compulsory physics module. Many of them find circuits abstract. She plans a water analogy in five steps.

**1. Check the source is familiar.** She asks, "If you half-close a tap, does a bucket fill faster or slower?" Everyone says slower. The source is safe for this group. She adds that a squeezed hose sprays faster but delivers less water each second, and that current matches the amount per second, not the speed.

**2. Show the mapping.**

| Water system (source) | Electric circuit (target) |
|---|---|
| Pump | Battery |
| Pressure difference created by the pump | Voltage (potential difference) |
| Rate of water flow | Current |
| A narrow section of pipe | A resistor |
| Pipe that loops back to the pump | A closed circuit |

**3. Use it to reason.** "If you add a narrower section of pipe and keep the pump the same, what happens to the flow? So what do you predict happens to the current when we add a resistor?" Students predict that the current falls, then check with a simulation.

**4. State where it breaks.** "This works for predicting what a narrower pipe or a stronger pump does. It stops working when there is a gap. A cut hose still pours out water, but a circuit with a gap has no current: charge does not spill out of the cut end of a wire."

**5. Ask learners to find another break.** One student points out that a leaking pipe loses water, but a properly insulated wire does not lose charge to the air. Lena agrees and adds it to the table.

The students now use the mapping to make predictions, and they know which predictions it cannot support.

## Analogies in computing

Two common analogies show why stating limits matters.

- **"A variable is a labelled box."** Name maps to label, value maps to contents. It breaks when learners reason that \`b = a\` *moves* the value out of box *a*, as it would with a physical object. It also breaks in languages such as Python, where two names can refer to the same list; one object cannot sit in two boxes at once.
- **"A git branch is a copy of the project."** It captures the idea of separate lines of work. It breaks because creating a branch copies no files: a branch is a lightweight label that points to a commit. Learners who believe the copy analogy often avoid creating branches because they think branches are expensive.

## Choosing an analogy

- **Familiar to this learner.** A cricket analogy is no help to someone who has never watched cricket. Check the source, as Lena did.
- **Structure over surface.** Choose a source whose important relationships match the target, even if it looks different.
- **More than one, if needed.** Two analogies with different breaking points can cover each other's gaps.

:::key Say where it breaks
Use a simple formula: "This works for ___; it stops working when ___." It takes ten seconds and prevents the analogy from turning into a misconception.
:::

## Common mistakes

- **Leaving learners in the analogy.** An analogy is a bridge. Always cross back to the real thing and its proper vocabulary.
- **Letting the analogy answer questions it cannot.** When a learner asks something the analogy does not cover, say so rather than stretching it.
- **Misconception: "a good analogy doesn't break."** Every analogy breaks somewhere, because the source and the target are different things. A good analogy breaks away from the essential features of the concept, and a good explainer says where.

## Where this applies

Developers use analogies constantly in code review and onboarding ("a queue is like a line at a shop"). Teachers use them in science, and mentors use them in chat. Before you use your favourite analogy again, write its mapping table and at least one breaking point. If you cannot find a break, you have not looked hard enough.`,
          keyTerms: [
            {
              term: "Analogy",
              definition: "An explanation that maps the structure of a familiar source onto a new target concept.",
            },
            {
              term: "Source and target",
              definition: "In an analogy, the source is the familiar thing and the target is the new concept being explained.",
            },
            {
              term: "Mapping",
              definition: "The explicit list of which part of the source corresponds to which part of the target.",
            },
            {
              term: "Breaking point",
              definition: "A place where the source and target differ, so reasoning from the analogy would give a wrong answer.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Build an analogy with its limits",
            prompt: `Choose a concept from your field and an analogy you have used for it, or would like to use.

1. Name your target learner and say why the source will be familiar to them.
2. Write a mapping table with at least four rows: source on the left, target on the right.
3. Write one prediction a learner could make using the analogy that turns out to be **correct**.
4. Identify at least two **breaking points**, where reasoning from the analogy would give a wrong answer.
5. Write the exact sentence you will say to learners about where the analogy stops working.`,
            guidance: `**What a strong answer contains**

- A specific learner and a reason the source is familiar to them, not just to you.
- Mapping rows that link *relationships* (what causes what, what contains what), not only surface features.
- A correct prediction, which shows that the analogy does useful work.
- Breaking points that matter: places where a learner would plausibly reason wrongly, ideally linked to a known misconception.
- A short, plain sentence to say out loud, in the form "This works for ___; it stops working when ___."

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Familiar source checked for this learner, four or more relational mappings, a useful prediction, two or more meaningful breaks, and a clear limit statement |
| Developing | Mapping present but mostly surface-level, or breaks that are trivial ("water is wet, electricity isn't") |
| Not yet | No mapping table, or no breaking points identified |

**Sample answer outline (a database index explained as the index at the back of a book, for a junior analyst)**

- Source is familiar: the analyst reads textbooks and reference manuals.
- Mappings: book index ↔ database index; looking up a word ↔ searching on a column; page numbers ↔ locations of rows; reading the whole book ↔ a full table scan.
- Correct prediction: searching on an indexed column is faster than scanning every row.
- Breaks: (1) a book's index is written once, but a database index must be kept up to date as the indexed data changes, which slows writes, so indexing every column is a bad idea; (2) a book's index helps with any word it lists, but when a search matches most of the rows, a database may ignore its index and read the whole table, because that is quicker.
- Limit statement: "This works for seeing why lookups get faster; it stops working when you think about cost, because changes to the indexed data also have to change the index."`,
          },
          check: [
            {
              type: "scenario",
              scenario: "In an online cohort, you explain that RAM is like your desk and long-term storage is like a filing cabinet: you take papers out of the cabinet to work on them at the desk. A learner asks: \"So when I close a program, does my work go back into the filing cabinet?\"",
              prompt: "What is the best reply?",
              options: [
                "\"Let's set the analogy aside now and look at how memory pages and the file system cache really work underneath.\"",
                "\"Yes, roughly: when a program closes, its papers come off the desk and go back into the cabinet.\"",
                "\"That's where it breaks: closing a program files nothing. Work that neither you nor the program saved is lost.\"",
                "\"Don't take the analogy too literally; it's only there to give you the general idea.\"",
              ],
              answer: 2,
              feedback: [
                "This answers a beginner's question with far more detail than they can use. The learner probably leaves without the one point that matters: unsaved work is lost.",
                "This confirms a misconception with real consequences: the learner may expect unsaved work to survive and lose it.",
                "This names the breaking point clearly and replaces the wrong inference with the correct one. It also allows for programs that save automatically. The learner is likely to check that their work is saved, and they learn that analogies have limits worth checking.",
                "This warns about the analogy without saying where it fails. The learner still does not know whether their inference is right.",
              ],
              explain: "When a learner reasons from an analogy past its limit, name the breaking point and give the correct idea directly.",
            },
            {
              type: "single",
              prompt: "Why write an explicit mapping table for an analogy?",
              options: [
                "It shows which parts of the familiar source match the concept, and where they do not",
                "It lets you skip most of the concept's technical vocabulary and rely on the familiar terms to do the same job",
                "It confirms that the analogy is accurate in every respect before you use it with learners",
                "It makes the analogy longer and more detailed, and therefore more memorable for learners",
              ],
              answer: 0,
              feedback: [
                "Correct. A mapping makes the analogy's structure visible and makes it easier for you and your learners to see where it fails.",
                "The analogy is a bridge to the real vocabulary, not a replacement for it. Learners still need the real terms to read documentation and talk to colleagues.",
                "No analogy is accurate in every respect. The mapping helps you find where it is not, rather than confirming that it is perfect.",
                "Length is not the goal; clarity about what maps to what is.",
              ],
              explain: "An explicit mapping shows what corresponds to what, which is how learners use an analogy to reason and how you spot where it breaks.",
            },
          ],
          takeaways: [
            "Analogies reuse prior knowledge, so learners carry across everything about the source, including what does not map.",
            "Write the mapping between source and target and show it to learners.",
            "Every analogy breaks somewhere; tell learners where, in a plain sentence.",
            "Check that the source is familiar to your learners, and always return to the real concept.",
          ],
        },
        {
          id: "concrete-to-abstract",
          title: "Moving from concrete to abstract",
          objectives: [
            "Describe the concrete, bridging and abstract stages of concreteness fading",
            "Plan a concrete-to-abstract sequence that links each stage to the one before",
            "Explain how starting abstract, or staying concrete too long, can limit transfer, and where the evidence is mixed",
          ],
          body: `Concrete representations, such as physical objects, real situations and familiar stories, make an idea easy to grasp. Abstract representations, such as symbols, formulas and general rules, make it usable in new situations. Each has a weakness when used alone. Learners who only meet the concrete version may stay tied to it. Learners who only meet the abstract version can push symbols around without knowing what they mean.

Researchers in mathematics and science education describe an approach called **concreteness fading**: start concrete, move through a simplified intermediate representation, and arrive at the abstract form, explicitly linking each stage to the one before.

The evidence is mixed. Fyfe and colleagues (2014) reviewed the research and recommend this order. Kokkonen and Schalk (2021) describe studies in which learners who started with abstract symbols or diagrams transferred the idea as well or better, and they question how widely the sequence applies. Treat it as a useful default to test with your learners, not a law.

## Three stages

| Stage | What it looks like | What it does |
|---|---|---|
| Concrete | Real objects, a realistic situation, something learners can handle or picture | Gives the idea meaning |
| Bridging | A simplified picture: a table, a diagram, a number line, a sketch | Strips away incidental detail while keeping the structure visible |
| Abstract | Symbols, a formula, a general rule | Makes the idea portable to new situations |

The links matter as much as the stages. If you show coins, then a table, then a formula as three separate activities, learners may not realise they are the same idea.

## Worked example: compound interest in an adult evening class

Marta teaches a "money skills" course at an adult education centre. Her learners range from people who avoid numbers to a retired bookkeeper. The concept is compound interest.

**Concrete.** "You put 1,000 pounds into a savings account that pays 5% interest a year, and you leave it there." Marta hands out paper money. After the first year, the bank adds 5% of 1,000, which is 50 pounds, so learners add a 50-pound note to their pile: 1,050 pounds. "What does the bank pay in year two?" Several people say 50 again. Marta asks them to work out 5% of what is actually in the pile now: 52.50 pounds.

**Bridging.** She moves to a table on the board, one row per year: starting balance, interest, end balance. Year 1 ends at 1,050.00, year 2 at 1,102.50, and year 3 at 1,157.63 after about 55.13 pounds of interest. Next to it she sketches a bar for each year's balance. A learner notices: "The interest goes up each year because it's worked out on a bigger amount." That sentence is the concept, in the learner's own words.

**Abstract.** Marta writes the formula A = P × (1 + r)ⁿ, where n is a power, and links each symbol back to the table. P is the 1,000 pounds they started with. r is 0.05. n is the number of years. "The 1.05 is what we did on every row: keep the whole balance, the 1, and add 5%, the 0.05. Doing it three times is 1.05 × 1.05 × 1.05." Learners check that the formula gives the same 1,157.63 pounds as their table.

**Transfer.** She asks what happens over ten years. With the formula, it is quick: about 1,628.89 pounds, compared with 1,500 pounds if interest were only ever paid on the original 1,000. Then she asks what this means for a credit card balance that is not paid off. The room goes quiet for a moment, because the same idea now works against them.

## Why fade at all?

- **Starting abstract** can leave learners with a procedure they cannot make sense of. They can plug in numbers but may not be able to tell whether an answer is sensible.
- **Staying concrete** feels successful because learners can do the paper-money version, but they may not be able to apply it to a mortgage, a loan or a pension statement.

## Multiple representations are for everyone

Using objects, diagrams and symbols helps all learners, because each representation shows something the others hide and linking them builds understanding. It is not a way of catering to "visual" or "kinaesthetic" learners. Matching teaching to supposed learning styles, as in VARK-style questionnaires, is a popular idea without good support. Pashler and colleagues (2008) found no adequate evidence for it. A 2024 meta-analysis by Clinton-Lisell and Litzinger did find a small average benefit, but only about a quarter of the results showed the pattern the theory needs, and the authors judged that too little to justify adopting it widely. The course [Supporting Struggling Learners](#/course/supporting-struggling-learners) looks at this idea in more detail.

## Common mistakes

- **Skipping the bridge.** Jumping from paper money straight to a formula leaves learners without the table that connects them.
- **Not saying how the stages connect.** Point at the table row while you name the symbol.
- **Staying concrete because it is enjoyable.** The goal is the abstract idea that transfers.

## Where this applies

The same sequence works for fractions (strips, then a number line, then symbols), for git (paper copies, then a drawn history, then the tool's graph view) and for HTTP (a letter with an address, then a diagram, then a real request). Ask yourself what the concrete version is, what the simplified picture is, and how you will make the link explicit at each step.`,
          resources: [
            {
              title: "One Instructional Sequence Fits all? (Kokkonen and Schalk, 2021)",
              url: "https://doi.org/10.1007/s10648-020-09581-7",
              note: "Questions how widely concreteness fading applies, and describes the studies that disagree",
            },
            {
              title: "Is it really a neuromyth? A meta-analysis of the learning styles matching hypothesis (Clinton-Lisell and Litzinger, 2024)",
              url: "https://doi.org/10.3389/fpsyg.2024.1428732",
              note: "Finds a small average benefit but advises against adopting learning-styles matching widely",
            },
          ],
          keyTerms: [
            {
              term: "Concreteness fading",
              definition: "Moving from a concrete representation, through a simplified bridging one, to an abstract one, linking each stage to the last.",
            },
            {
              term: "Bridging representation",
              definition: "A simplified picture, such as a table or diagram, that keeps a concept's structure while removing incidental detail.",
            },
            {
              term: "Transfer",
              definition: "Applying what was learned in one situation to a new, different situation.",
            },
          ],
          exercise: {
            type: "order",
            title: "Sequence a concrete-to-abstract explanation of git branching",
            prompt: "A mentor plans to teach branching to new contributors who have never used version control. Put the activities in the order that follows concreteness fading.",
            items: [
              "Each learner edits a printed copy of the same paragraph, then the group tries to combine the copies by hand",
              "The mentor draws what happened as circles (versions) joined by arrows, with two lines splitting from one starting point",
              "Learners match each circle and arrow in the drawing to what happened with their paper copies",
              "The mentor shows the same history in a git tool's graph view and names the commits, branches and merge",
              "Learners make a new change with git and predict what the graph will look like before checking",
            ],
            explain: "The paper copies are concrete. The drawing is the bridge, and matching it to the paper makes the link explicit. The graph view and its vocabulary are the abstract form, and predicting the graph for a new change tests transfer.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A maths tutor teaches negative numbers using a thermometer: \"It's 3 degrees and the temperature drops by 5. What is it now?\" Learners answer correctly. But when the tutor writes 3 − 5 on the board, several of them freeze or write 2.",
              prompt: "What should the tutor do next?",
              options: [
                "Draw a number line beside the thermometer, show the drop as a jump, and write 3 − 5 = −2 under it",
                "Teach the rule \"subtracting a bigger number gives a negative answer\" and practise it with written questions",
                "Move on to multiplying negative numbers, which uses the same skills and may make the idea click",
                "Give more thermometer questions until learners are completely fluent, then return to the symbols",
              ],
              answer: 0,
              feedback: [
                "This adds the missing bridge. The number line keeps the structure of the thermometer without the context, and writing the sum directly under the jump links the symbols to something learners already understand. Most will soon be able to read 3 − 5 as a movement on the line.",
                "A bare rule can leave learners with a procedure they cannot make sense of, so it is easily misapplied, for example to 5 − 3.",
                "This builds on a link that has not been made yet. Confusion is likely to grow.",
                "Learners are already fluent with the thermometer. More of the same keeps them concrete, and returning to the symbols later still leaves nothing that connects the context to them.",
              ],
              explain: "Learners succeeded with the concrete version but could not connect it to symbols. A bridging representation, linked explicitly to both, closes that gap.",
            },
            {
              type: "single",
              prompt: "A colleague says: \"I'll use the physical blocks only for the kinaesthetic learners and give the visual learners diagrams.\" What is the best response?",
              options: [
                "Good idea, as long as you also prepare a spoken version for the auditory learners",
                "Learning-styles matching isn't well supported; use blocks, diagrams and symbols with everyone, linked",
                "Use the blocks with everyone, but mainly because it saves you preparing two separate activities",
                "Skip the blocks altogether, and have adults work with symbols from the start",
              ],
              answer: 1,
              feedback: [
                "This extends learning-styles matching to one more group instead of questioning it.",
                "Correct. Linked representations can help every learner see the concept from more than one side. The evidence for sorting people by supposed styles is too weak to act on.",
                "The conclusion is right but the reason is wrong. Everyone benefits from linked representations because of how understanding is built, not to save preparation time.",
                "Adults can also benefit from concrete starting points for unfamiliar ideas. Symbols alone can leave them with procedures they cannot make sense of.",
              ],
              explain: "Learning-styles matching is popular but not well supported. Concrete, bridging and abstract forms can help everyone when you link them explicitly.",
            },
          ],
          takeaways: [
            "Concrete representations give meaning; abstract ones make an idea transferable. You need both.",
            "Concreteness fading moves from concrete to bridging to abstract, linking each stage explicitly.",
            "Starting abstract can leave learners with procedures they cannot make sense of; staying concrete can limit transfer. Studies disagree about the best order, so test it with your learners.",
            "Multiple representations help everyone; matching teaching to \"learning styles\" is not well supported.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A trainer explains a synced team folder to new volunteers: \"It's like a photocopier that hands everyone a copy of each file.\" A volunteer replies: \"Great, so I can delete my copies to free up space, and everyone else keeps theirs.\" In this tool, deleting a file from the folder deletes it for everyone.",
            prompt: "What is the best response?",
            options: [
              "Say that it depends on the situation, and will make sense after more experience with the tool",
              "Set the analogy aside and explain how sync software compares file versions, to show what happens",
              "Agree, since everyone has a separate copy, and suggest clearing out the oldest files first",
              "Say this is where the photocopier breaks: the copies stay linked, so deleting one deletes them all",
            ],
            answer: 3,
            feedback: [
              "This is vague and puts the gap down to inexperience. The volunteer still holds the wrong inference.",
              "This swaps a helpful analogy for far more detail than the volunteer needs. They may miss the one point that matters: deleting affects everyone.",
              "This confirms a misconception with real consequences. The volunteer leaves with advice that sounds sensible but would delete files the team still needs.",
              "This names the breaking point and gives the correct idea. Photocopies are independent once they are made, but synced copies follow each other. The volunteer keeps the useful part of the analogy (everyone has the file) and learns the part it hides, so they are likely to ask before deleting.",
            ],
            explain: "The volunteer reasoned from the analogy past its limit. Naming the breaking point keeps the useful part of the analogy and corrects the inference.",
          },
          {
            type: "scenario",
            scenario: "A bootcamp instructor teaches recursion using two examples: calculating a factorial and calculating Fibonacci numbers. In the next project, learners need to list every file inside a folder and its subfolders. Almost none of them think of recursion, and several say recursion is \"a maths trick\".",
            prompt: "How should the instructor revise the example set for the next cohort?",
            options: [
              "Keep factorial and Fibonacci, but go through them more slowly, tracing every single call on the board",
              "Add three harder mathematical examples to give learners more practice",
              "Drop the examples and have learners memorise a precise general definition of recursion instead",
              "Add non-maths examples (folder trees, nested comments) and a near miss that calls a different function",
            ],
            answer: 3,
            feedback: [
              "Slower delivery and careful tracing do not change what the examples have in common. Learners will still associate recursion with maths.",
              "More mathematical examples strengthen the false pattern.",
              "A memorised definition rarely transfers on its own. Learners would still not recognise a folder tree as a recursive problem.",
              "This tackles the cause. Both original examples were mathematical, so learners took \"maths\" to be part of the concept. Varied examples show that recursion is about a problem containing smaller versions of itself, and the near miss (a function that calls a different one, which never calls it back, placed next to a recursive one) isolates the essential feature: a function calling itself.",
            ],
            explain: "When all examples share an incidental feature, learners treat it as part of the concept. Varying the incidental features and adding a near miss fixes that.",
          },
          {
            type: "scenario",
            scenario: "A primary teacher introduces area by having pupils cover rectangles with square tiles and count them. Pupils are confident. When asked for the area of a room 23 metres long and 14 metres wide, several start drawing hundreds of squares.",
            prompt: "What is the best next step?",
            options: [
              "Show the tiles as a grid and link rows × columns to length × width, so that counting turns into multiplying",
              "Give pupils more tiles and larger rectangles to cover, to build their speed with a method they trust",
              "Write \"area = length × width\" on the board and set twenty practice questions to build fluency",
              "Have pupils draw the room to scale on squared paper, one square per square metre, and count the squares",
            ],
            answer: 0,
            feedback: [
              "This adds a bridge. The grid keeps the structure of the tiles while showing one row and the number of rows, which links counting to multiplication. Pupils can then try it on the room and see why 23 × 14 gives the same answer as counting 322 squares.",
              "This keeps pupils at the concrete stage. They may get faster at counting, but they still will not connect counting to the formula.",
              "Pupils may learn to apply the formula, but without the bridge many will not know why it works or when an answer is unreasonable.",
              "Squared paper is a step towards a bridge, but pupils would still be counting 322 squares one by one. Nothing here links the rows and columns to multiplying.",
            ],
            explain: "Pupils mastered the concrete method but had no route to the abstract one. A bridging representation, explicitly linked to both, supports transfer.",
          },
          {
            type: "multi",
            prompt: "Which of these make a near miss effective? Select all that apply.",
            options: [
              "It is placed next to the example it almost matches",
              "It is shown on its own, away from the examples, so learners judge it without hints",
              "It lacks exactly one essential feature of the concept",
              "It differs from the examples in many ways",
            ],
            answers: [0, 2],
            feedback: [
              "Yes. Side-by-side placement makes the one difference visible.",
              "No. Seen on its own, a near miss is just another non-example. Its value comes from the comparison with the example it almost matches.",
              "Yes. Lacking just one essential feature isolates that feature.",
              "No. A case that differs in many ways is a far non-example and teaches little.",
            ],
            explain: "A near miss isolates one essential feature and sits beside its matching example. A case shown apart from the examples, or one that differs in many ways, hides the single difference that matters.",
          },
          {
            type: "order",
            prompt: "A coding-club helper is teaching coordinates to children who have never met them. Put these activities in the order that follows concreteness fading.",
            items: [
              "Children walk to places on a grid of squares taped to the floor",
              "Children mark the places they walked to as dots on a small drawing of the floor grid",
              "The helper writes a number pair such as (3, 2) beside each dot and says what each number means",
              "Children use number pairs alone to predict where a sprite will appear on a screen",
            ],
            explain: "Walking on the floor grid is concrete, the drawing of the same grid is the bridge, the number pairs are abstract, and predicting where the sprite will appear tests transfer.",
          },
          {
            type: "fill",
            prompt: "A non-example that shares almost every feature with an example but lacks exactly one essential feature is called a ____.",
            accept: ["near miss", "near-miss", "a near miss", "a near-miss", "near misses"],
            explain: "Near misses isolate a single essential feature, which makes them one of the most informative cases in an example set.",
          },
        ],
      },
    },
    {
      id: "worked-examples-and-scaffolding",
      title: "Worked examples and scaffolding",
      summary: "Use worked examples, faded completion problems and thinking aloud to move novices from watching to doing, and adjust support as their expertise grows.",
      lessons: [
        {
          id: "why-worked-examples-help",
          title: "Why worked examples help novices",
          objectives: [
            "Explain why studying worked examples often helps novices more than solving the same problems unaided",
            "Design a worked example that shows each step together with the reason for it",
            "Adjust support for more experienced learners using the expertise reversal effect",
          ],
          body: `A common instinct in teaching is "learn by doing": give people a problem and let them work it out. For complete beginners, that often backfires. A novice facing an unfamiliar problem spends most of their working memory searching: trying moves, holding the goal in mind, guessing what to do next. Very little capacity is left for noticing the pattern that would let them solve the next problem.

Cognitive load theory research by John Sweller and colleagues found what is now called the **worked-example effect**: novices often learn more from studying worked examples, followed by similar practice problems, than from solving the same problems unaided. A **worked example** is a problem shown together with its full step-by-step solution.

## What a good worked example contains

| Part | Why it matters |
|---|---|
| The problem, stated as learners will meet it | So that they recognise the same kind of problem later |
| Each step, shown separately | So that no step is compressed or skipped |
| The **reason** for each step | So that learners learn when and why, not just what |
| A check of the answer | So that learners learn how experts know they are right |
| A matched problem straight afterwards | So that learners use the pattern while it is fresh |

## Worked example: percentage change in a data-analytics bootcamp

Kwame leads the first week of a part-time data-analytics bootcamp. His learners are career changers. Some have avoided maths since school; two used to work as accountants.

**The old approach.** Kwame used to say, "Sales went from 80,000 to 92,000. What's the percentage change? Have a go." Many learners divided by 92,000 instead of 80,000. Others subtracted and stopped. Twenty minutes passed in frustration, and the people who got it right could not say why.

**The new approach.** He puts a worked example on screen, one step per line, with the reason beside each.

1. **Find the change: 92,000 − 80,000 = 12,000.** We want to know how far the value moved.
2. **Divide by the original value: 12,000 ÷ 80,000 = 0.15.** Percentage change compares the change with where you *started*.
3. **Multiply by 100: 15%.** This turns the decimal into a percentage.
4. **Check: 15% of 80,000 is 12,000, and 80,000 + 12,000 = 92,000.** The answer takes us back to the new value.

He asks learners to tell a partner why step 2 uses 80,000. Then he shows a second worked example that varies one feature, a decrease: 50,000 to 42,000 is a change of −8,000, and −8,000 ÷ 50,000 = −0.16, so the change is −16%. Finally, he sets a matched problem: 64,000 to 72,000. Most learners get 12.5% and can explain their step 2. The "divide by the new value" error has mostly gone, because the reason for step 2 is now visible.

**The two former accountants** are visibly bored by the first example, and one of them makes a slip while trying to read along. For them, Kwame skips the worked examples. He gives them practice problems straight away with an answer sheet, then a harder one: "After a 20% increase, a price is 96. What was it before?" (It was 80, not 76.8.)

## The expertise reversal effect

That last move reflects the **expertise reversal effect**: support that helps novices can become unhelpful, or even harmful, for learners who already know the material. An experienced learner has to process step-by-step guidance they do not need and reconcile it with what they already know, which adds load rather than removing it. The practical rule is to check what learners can already do, and fade support as expertise grows. The next lesson shows how.

## Common mistakes

- **Showing steps without reasons.** Learners then copy the surface procedure and cannot adapt it when the problem changes shape.
- **Following a worked example with a different kind of problem.** The first practice problem should closely match the example, so that learners can map one onto the other.
- **Letting learners watch passively.** Asking them to explain or predict a step can help, and it shows you what they understood. Keep these prompts short, because the evidence is mixed: Bisra and colleagues (2018) found that prompts to self-explain helped across many kinds of study, but Barbieri and colleagues (2023) found that adding them to worked examples in mathematics may not.
- **Misconception: "learners only really learn what they discover for themselves."** It depends on what follows the struggle. When novices are left to search with no teaching afterwards, the search tends to fill working memory and leave little for learning. When a problem-solving attempt is followed by teaching, the picture changes: Sinha and Kapur (2021) reviewed 53 studies and found that this order beat teaching first on average, though not for children aged about 7 to 11. For a multi-step procedure that is new to learners, showing first and then fading support is a reliable default, not spoon-feeding, but it is not the only good order.

## Where this applies

Worked examples are not only for maths. An onboarding runbook can include one fully annotated example incident. An open-source project can link to a model pull request with comments explaining each part. A writing tutor can show a paragraph being revised step by step. Wherever newcomers face multi-step problems, show one solved with reasons before asking them to solve one alone.`,
          resources: [
            {
              title: "When Problem Solving Followed by Instruction Works (Sinha and Kapur, 2021)",
              url: "https://doi.org/10.3102/00346543211019105",
              note: "Meta-analysis of trying a problem before being taught, including when teaching first did better",
            },
            {
              title: "Inducing Self-Explanation: a Meta-Analysis (Bisra and colleagues, 2018)",
              url: "https://doi.org/10.1007/s10648-018-9434-x",
              note: "Evidence that prompts to self-explain can help",
            },
            {
              title: "The Expertise Reversal Effect (Kalyuga and colleagues, 2003)",
              url: "https://doi.org/10.1207/S15326985EP3801_4",
              note: "Why guidance that helps novices can hinder experienced learners",
            },
          ],
          keyTerms: [
            {
              term: "Worked example",
              definition: "A problem shown with its full step-by-step solution, studied before solving similar problems.",
            },
            {
              term: "Worked-example effect",
              definition: "The finding that novices often learn more from studying worked examples than from solving the same problems unaided.",
            },
            {
              term: "Expertise reversal effect",
              definition: "The finding that support which helps novices can become unhelpful or harmful for more experienced learners.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Worked example first, or straight to practice?",
            prompt: "For each learner, decide whether to start with a full worked example or skip straight to practice problems with feedback.",
            categories: ["Start with a full worked example", "Go straight to practice problems"],
            items: [
              {
                text: "A career changer meeting percentage change for the first time",
                category: "Start with a full worked example",
              },
              {
                text: "A former accountant who calculates percentage change every day",
                category: "Go straight to practice problems",
              },
              {
                text: "A new support engineer reading an error log from your product for the first time",
                category: "Start with a full worked example",
              },
              {
                text: "A senior developer joining a team that uses a branching workflow they have used for years",
                category: "Go straight to practice problems",
              },
              {
                text: "A pupil who can add fractions with the same denominator and now meets different denominators",
                category: "Start with a full worked example",
              },
              {
                text: "A club volunteer who has run the same sign-in procedure at twenty sessions",
                category: "Go straight to practice problems",
              },
            ],
            explain: "Novices facing a new multi-step procedure usually do well with a worked example first, because it cuts down unproductive searching. Learners who already know the procedure gain little from it and may be slowed down (the expertise reversal effect), so practice with feedback serves them better. Note that the pupil is a novice for this new step, even though they know a related one.",
          },
          check: [
            {
              type: "scenario",
              scenario: "At a coding club, a helper gives three complete beginners a short program with one bug and says: \"Find it yourselves; you learn more by struggling.\" Forty minutes later, two of them have changed lines at random and the third has copied a fix from a friend without understanding it.",
              prompt: "What would have worked better?",
              options: [
                "Give hints only to the beginners who ask for help, and leave the others the full benefit of struggling",
                "Give the same task but allow more time, since persistence is the main thing beginners need",
                "Model one bug fix first, saying each step and why, then give them a similar bug to solve",
                "Fix the bug for them and explain the answer afterwards",
              ],
              answer: 2,
              feedback: [
                "Many beginners do not ask, often because they cannot yet say what they are stuck on. The quieter ones would struggle longest, and struggling without a method teaches them little.",
                "Without a method, more time usually means more random changes. Frustration grows, and some beginners decide they are \"not good at this\".",
                "A worked example shows the novices a method to follow (run it, read the error, find the line, test a fix), with reasons, so the second bug becomes a chance to use that method rather than to guess. They are likely to find the next bug and to know how they found it.",
                "Learners see the answer to this one bug but not the process for finding bugs, so they will be stuck again next time.",
              ],
              explain: "Problem solving with no guidance often overloads novices. A worked example with reasons, followed by a matched problem, builds a method they can reuse.",
            },
            {
              type: "single",
              prompt: "In a workplace session on a new reporting tool, an experienced analyst becomes frustrated by the step-by-step walkthrough and starts making mistakes. What best explains this?",
              options: [
                "The analyst is a visual learner and would learn better from a short video instead",
                "The analyst has a short attention span for long walkthroughs",
                "The expertise reversal effect: guidance they do not need adds to their load",
                "The walkthrough covers material that is too advanced for the analyst",
              ],
              answer: 2,
              feedback: [
                "Matching format to supposed learning styles is not well supported, and it does not explain why redundant guidance causes errors.",
                "There is no fixed attention-span explanation for this. The problem is redundant guidance, not the analyst's attention.",
                "Correct. Guidance that helps novices can interfere for learners who already know much of the material.",
                "The material is not too hard; the support is more than the analyst needs.",
              ],
              explain: "The expertise reversal effect explains why support should fade as learners' expertise grows.",
            },
            {
              type: "fill",
              prompt: "The finding that novices often learn more from studying solved problems than from solving the same problems unaided is called the ____ effect.",
              accept: [
                "worked-example",
                "worked example",
                "worked examples",
                "worked-examples",
                "the worked-example",
                "the worked example",
              ],
              explain: "The worked-example effect comes from cognitive load theory research. It applies most strongly to novices, not to learners with more expertise.",
            },
          ],
          takeaways: [
            "Novices often learn more from studying worked examples than from problem solving with no teaching, which can fill working memory with search.",
            "A good worked example shows each step, the reason for it, and a check, followed by a closely matched problem.",
            "Support that helps novices can hinder experienced learners, so check what learners can already do.",
          ],
        },
        {
          id: "fading-and-completion-problems",
          title: "Fading and completion problems",
          objectives: [
            "Build a faded sequence that moves from a full worked example to independent problems",
            "Write completion problems that leave the right steps for the learner",
            "Decide when to fade support faster or more slowly, based on learner performance",
          ],
          body: `One worked example followed by a blank problem is a big jump. Learners go from watching every step to doing every step, with nothing in between. **Fading** closes that gap by removing support gradually, so that each problem asks the learner to do a little more.

The main tool is the **completion problem**: a partly worked example in which the learner completes the missing steps. One common approach removes the *last* step first, then the last two, and so on backwards, until the learner is solving the whole problem.

## Worked example: decimal to binary in a university tutorial

Chen tutors a first-year module called "Computing for non-specialists". His students come from history, business and languages. Today's procedure is converting a whole number to binary: divide by 2 repeatedly, write down each remainder, then read the remainders from the bottom up.

He prepares five problems. Each hands over one more part of the procedure: reading the answer, then knowing when to stop, then carrying on the divisions, then starting from nothing.

| Problem | Division steps | Reading the answer | What the student does |
|---|---|---|---|
| 13 | Shown in full: 13 ÷ 2 = 6 r 1; 6 ÷ 2 = 3 r 0; 3 ÷ 2 = 1 r 1; 1 ÷ 2 = 0 r 1 | Shown: read upwards to get 1101, then check: 8 + 4 + 1 = 13 | Explains each step to a partner |
| 22 | Shown in full | Left blank | Reads the remainders, writes the answer and checks it |
| 25 | All but the last shown (25 ÷ 2 = 12 r 1; 12 ÷ 2 = 6 r 0; 6 ÷ 2 = 3 r 0; 3 ÷ 2 = 1 r 1) | Left blank | Does the last division, sees that 0 means stop, then reads and checks |
| 37 | First two steps shown (37 ÷ 2 = 18 r 1; 18 ÷ 2 = 9 r 0) | Left blank | Carries on the divisions to 0, then reads and checks |
| 44 | Nothing shown | Left blank | Solves and checks the whole problem |

Dividing by 2 again and again is one skill, so Chen counts the repeated divisions as one part. The check belongs to every problem, so he does not count it as a part.

He also gives the reason for reading upwards: the first remainder says whether the number is odd or even, so it is the ones digit and goes on the right.

**What happens.** On problem 22, about a third of the group writes 01101. They have read the remainders from the top down. Because only one step was left to them, Chen knows exactly which step went wrong. He points back to the arrow in the first example and asks them to check their answer the same way: 01101 is 8 + 4 + 1 = 13, not 22. One student laughs: "That's the first example again." Everyone corrects it to 10110.

**Pacing.** Most students now complete 25 (11001) and 37 (100101) correctly, so Chen moves on to 44 (101100). If many had failed on 37, he would have added another completion problem at the same level before removing more support.

## Designing completion problems

- **Leave out the step you most want learners to practise**, or the step they will have to do on their own soonest.
- **Keep everything else correct and visible**, so that the completed steps act as a model.
- **Hand over one more part at a time**, so that an error points to a specific step.
- **Build in a self-check**, such as converting back, so that learners can catch their own mistakes.

## When to fade

Fade on evidence, not on the clock.

| Fade faster when | Fade more slowly when |
|---|---|
| Most learners complete the current level correctly and can say why | Many learners make the same error at the same step |
| Learners start to skip ahead or finish early | Learners can complete a step but cannot explain it |
| Learners spot and fix their own errors using the check | Learners are copying the previous example rather than reasoning |

## Common mistakes

- **One example, then a test.** Without intermediate steps, the jump is too large for many novices.
- **Never fading.** If learners always get a template, they never learn to start from a blank page.
- **Removing support in a random order.** If a learner fails, you cannot tell which step caused it.
- **Misconception: "completion problems are too easy to be worth anything."** Completing a step means attending to it closely, and a failure at that step tells you precisely what to reteach. That diagnostic value is hard to get from a whole problem.

## Where this applies

Fading works far beyond arithmetic. A team can onboard new engineers with a first incident report that is mostly filled in, then a half-completed one, then a blank template. An open-source project can label "good first issues" that come with the relevant file and test already identified. A writing tutor can give a paragraph with its topic sentence written and ask learners to add the evidence. In each case, plan the full sequence in advance, decide which step to hand over first, and watch where learners stumble.`,
          keyTerms: [
            {
              term: "Completion problem",
              definition: "A partly worked example in which the learner completes the missing steps.",
            },
            {
              term: "Fading",
              definition: "Gradually removing steps or support from a sequence of problems until the learner works independently.",
            },
            {
              term: "Backward fading",
              definition: "A fading approach that removes the last step first, then the last two, and so on.",
            },
          ],
          exercise: {
            type: "order",
            title: "Fade support for writing a bug report",
            prompt: "An open-source project wants new contributors to write clear bug reports. Put these practice tasks in order, from the most support to the least.",
            items: [
              "Study a complete bug report in which each section is annotated with why it matters",
              "Complete a report that already has its title, steps and expected result; write the actual result",
              "Complete a report that already has its title and steps; write the expected and actual results",
              "Complete a report that has only its title; write the steps, expected result and actual result",
              "Write a whole report, title included, in a template that contains only the section headings",
              "Write a report for a real bug on a blank page",
            ],
            explain: "The sequence starts with a full worked example, then hands over one more section each time, starting from the end (backward fading), until only the headings are left. The last task removes the headings too, so the learner supplies the structure as well.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You are running a faded sequence of percentage-change problems with an adult class. On the second completion problem, where only the \"divide by the original value\" step is left blank, many learners divide by the new value instead.",
              prompt: "What should you do next?",
              options: [
                "Revisit why step 2 uses the starting value, then give another completion problem with that step blank",
                "Give out the correct answers, point out the right divisor, and continue with the plan as written",
                "Move on to the independent problem anyway, because time is short and most of the procedure is already right",
                "Go back to the start and redo the whole lesson from the beginning",
              ],
              answer: 0,
              feedback: [
                "The completion problem has pinpointed the faulty step. Pausing to revisit the reason in the worked example and practising that step again usually fixes it within a few minutes, and the independent problem then has a good chance of success.",
                "Learners would see the right number without understanding why the starting value is the divisor, so the error is likely to reappear on the next problem.",
                "Learners would carry the same error into the independent problem, where it is harder to spot among other steps. Many would get it wrong and not know why.",
                "Redoing everything wastes the parts learners already have and may feel discouraging. The evidence points to one step only.",
              ],
              explain: "Completion problems show exactly which step is failing. Fade more slowly at that step: revisit the reason, then practise it again before removing more support.",
            },
            {
              type: "single",
              prompt: "Which of these is a completion problem?",
              options: [
                "A blank page headed \"Convert 45 to binary\", for learners to solve from scratch",
                "A list of the steps for converting to binary, written out in order, with no numbers",
                "A binary conversion with the full working and the final answer shown, for learners to study",
                "A conversion with the divisions shown; the learner reads off and checks the answer",
              ],
              answer: 3,
              feedback: [
                "This is an independent problem with no support.",
                "This is a description of the procedure, not a problem to complete.",
                "This is a full worked example: nothing is left for the learner to complete.",
                "Correct. Part of the solution is given and the learner completes the rest.",
              ],
              explain: "A completion problem gives part of the solution and asks the learner to finish it.",
            },
          ],
          takeaways: [
            "Fading bridges the gap between studying a worked example and solving problems independently.",
            "Completion problems leave specific steps for the learner, which shows you exactly where understanding breaks down.",
            "Hand over one more part of the procedure at a time, and fade on evidence rather than on the clock.",
          ],
        },
        {
          id: "thinking-aloud",
          title: "Modelling expert thinking aloud",
          objectives: [
            "Explain why experts' decisions and checks are invisible to learners unless spoken aloud",
            "Plan a think-aloud that shows choices, checks and recovery from a mistake",
            "Hand the thinking over to learners in stages as they gain confidence",
          ],
          body: `When experts solve a problem, most of the important work is invisible. They notice what matters, choose between strategies, rule options out and check their results, often in seconds and without words. Learners see the tidy result and copy the visible actions, but the decisions that made those actions right stay hidden.

**Thinking aloud** means saying your reasoning out loud as you work, so that learners can hear those decisions. Approaches such as cognitive apprenticeship describe this as the way apprenticeship can work for thinking skills: the expert models, then coaches the learner, then gradually withdraws.

## What to say out loud

| Expert move | What it can sound like |
|---|---|
| Noticing | "The first thing I look at is what they expected and what they actually got." |
| Choosing a strategy | "I could read the code, but I'll reproduce the problem first, because otherwise I'm guessing." |
| Ruling something out | "I'm not going to touch the database yet, because the bug appears before any data is saved." |
| Checking | "Before I trust this, I'll test a second case that should behave the same way." |
| Recovering | "That didn't work. What did I assume that might be wrong?" |

Narrating actions ("now I click here") is not thinking aloud. The value is in the *why*.

## Worked example: triaging a bug report in an open-source project

Aisha maintains a small open-source library for reading dates. Once a month she runs a video call for new contributors. Today she shares her screen and works through a real issue: "Parsing 31/04/2026 returns 1 May instead of an error." (April has only 30 days.)

1. **She reads for the claim.** "First I want to know what they expected and what they got. They expected an error and got 1 May. That's specific, which helps."
2. **She reproduces before reading code.** "I'm going to run their example myself. If I can't reproduce it, reading the code is guesswork." It returns 1 May.
3. **She forms a hypothesis and says what would disprove it.** "My guess is that we pass the day straight to the underlying date library, which rolls an invalid date over into the next month. If that's right, 32 January should give 1 February." She tries it, and it does.
4. **She shows a dead end.** She searches for "validate" and opens a function. "This looked promising, but it only checks that the month is between 1 and 12. It's not what we need." She closes it.
5. **She makes a decision and explains it.** "The fix belongs in our parser, not in the date library, because the library is doing what its documentation says."
6. **She hands over.** "For the next issue, you tell me what to do first, and I'll type."

On the next issue, a contributor says, "Reproduce it first." Within a month, new contributors' issue comments start with reproduction steps, and one of them submits the fix for the April bug with a test for 31/04.

## Hand the thinking over

Thinking aloud is the first stage of a handover often summarised as **"I do, we do, you do"**:

1. **I do.** You solve a problem, thinking aloud.
2. **We do.** Learners tell you what to do and why, and you act on their decisions, prompting where needed.
3. **You do.** Learners solve a problem themselves, ideally thinking aloud to a partner.

This is the same principle as fading in the previous lesson, applied to reasoning rather than to written steps. If you demonstrate by writing code live, the course [Running a Beginner Workshop](#/course/running-a-beginner-workshop) covers the practical side of live coding with a group.

## Common mistakes

- **Narrating clicks instead of reasons.** Learners can repeat the clicks but not adapt them.
- **Performing perfection.** A rehearsed, mistake-free run hides the most useful expert skill: noticing and recovering from errors.
- **Going too fast.** Thinking aloud is slower than working silently. Let it be.
- **Misconception: "showing my mistakes makes me look less expert."** Learners who only ever see flawless solutions conclude that experts never get stuck, and that getting stuck means they are not cut out for the subject. A visible, calm recovery shows what expertise really looks like.

## Where this applies

A senior developer pairing with a junior, a tutor working through an essay plan, a trainer walking through a difficult customer email: each can think aloud. Before your next demonstration, write down three decisions you will make and say each one out loud, with its reason, when you make it.`,
          resources: [
            {
              title: "Cognitive Apprenticeship: Making Thinking Visible (Collins, Brown and Holum, 1991)",
              url: "https://www.aft.org/ae/winter1991/collins_brown_holum",
              note: "The article behind modelling, coaching and fading for thinking skills",
            },
          ],
          keyTerms: [
            {
              term: "Thinking aloud",
              definition: "Saying your reasoning out loud while solving a problem, so that learners can hear the decisions and checks.",
            },
            {
              term: "Modelling",
              definition: "Demonstrating a skill, including the thinking behind it, for learners to observe before they try it.",
            },
            {
              term: "I do, we do, you do",
              definition: "A gradual handover from expert demonstration, through guided practice, to independent work.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Script a think-aloud",
            prompt: `Choose a short problem from your field that a newcomer would find hard, such as diagnosing why a spreadsheet total is wrong, planning an essay answer, or tracing why a web page will not load.

1. Solve it yourself silently and note every decision you make, including ones that feel automatic.
2. Write a think-aloud script of 8 to 12 lines. Include at least one moment of **noticing**, one **strategy choice**, one **check** and one **dead end or recovery**.
3. Mark the line where you will stop and hand a decision to learners ("What would you check next?").
4. Write the instruction you will give for the "you do" stage.`,
            guidance: `**What a strong answer contains**

- A problem with real decisions in it, not a purely mechanical procedure.
- Script lines that explain *why*, not just *what* ("I'll reproduce it first because…").
- All four moves: noticing, choosing a strategy, checking, and a dead end or recovery.
- A clear handover point, with a question that asks for a decision rather than a fact.
- A "you do" task similar enough to the modelled problem that learners can use the same reasoning.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Real decisions, reasons on most lines, all four moves including an honest dead end, a decision-focused handover and a matched "you do" task |
| Developing | Mostly narrates actions, or leaves out the check or the dead end, or the handover question asks only for recall |
| Not yet | A list of steps with no reasoning, or no handover |

**Sample answer outline (a spreadsheet total that is too low, for new office staff)**

- Noticing: "The total is lower than I expected, so first I'll ask whether some rows aren't being counted."
- Strategy: "Rather than check every formula, I'll click the total and see which range it covers."
- Dead end: "The range covers all rows, so that isn't it."
- Noticing again: "Some numbers are aligned to the left. In this sheet, that usually means they are stored as text."
- Check: "If that's right, SUM ignores them. I'll change one to a number and see whether the total goes up by that amount."
- Handover: "Here's a second sheet with a wrong total. What's the first thing you'd check, and why?"
- You do: learners diagnose a third sheet in pairs, saying each check aloud to their partner.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A senior developer demonstrates how to set up a new service to two junior colleagues. She works quickly and narrates: \"Now I open this file, now I add this line, now I run this command.\" The juniors follow along easily. A week later, faced with a slightly different service, neither of them knows where to start.",
              prompt: "What should she change next time?",
              options: [
                "Write the commands into a checklist for the juniors to follow",
                "Let the juniors set up the next service on their own, learning by doing and building confidence",
                "Go more slowly through exactly the same narration",
                "Say why she makes each choice and how she checks it, then let the juniors direct the second setup",
              ],
              answer: 3,
              feedback: [
                "A checklist helps with this exact service but not with a different one. The decisions behind the steps stay hidden.",
                "Without the reasoning, the juniors would be problem-solving unaided as novices. They are likely to struggle for a long time or copy steps that do not fit.",
                "Slower narration of actions still hides the reasons. The juniors would follow more comfortably but would be just as stuck with a different service.",
                "This makes the hidden decisions visible and then hands them over. The juniors would learn when and why to do each step, which they need when the service is different, and \"we do\" gives her a chance to correct their reasoning.",
              ],
              explain: "Narrating actions shows what to do once. Thinking aloud about choices and checks, and then handing the decisions over, builds reasoning that transfers to new cases.",
            },
            {
              type: "multi",
              prompt: "Which of these statements are examples of thinking aloud rather than narrating actions? Select all that apply.",
              options: [
                "\"I'll test a date that should fail in the same way, to check my guess.\"",
                "\"Now I'm clicking Save.\"",
                "\"Now I'm typing the file name into the search box, and next I'll click the second result.\"",
                "\"I'm not changing the database yet, because the error happens before anything is saved.\"",
              ],
              answers: [0, 3],
              feedback: [
                "Yes. It makes a check, and the reason for it, visible.",
                "No. This describes an action without any reasoning.",
                "No. This narrates an action. It shows what she is doing but not why, or what she would do if it failed.",
                "Yes. It shows an option being ruled out, and why.",
              ],
              explain: "Thinking aloud reveals decisions, checks, ruled-out options and recoveries. Narration of clicks, commands and typing does not, however detailed it is.",
            },
          ],
          takeaways: [
            "Experts' most important moves are decisions and checks that learners cannot see unless you say them.",
            "Think aloud about reasons, including dead ends and recoveries, not just actions.",
            "Hand the thinking over in stages: I do, we do, you do.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A new trainer shows an adult class a worked example of calculating a 15% tip on a restaurant bill. Each step is shown, but there are no reasons. When the next problem asks for a 15% discount, many learners add 15% instead of subtracting it.",
            prompt: "What change to the worked example would most help?",
            options: [
              "Show the same tip example twice, giving learners time to memorise each step securely",
              "Set more discount problems until learners get them right by trial and error",
              "Give learners a reference list of percentage formulas for tips, discounts and other situations",
              "Add the reason for each step, so learners see why a tip is added and a discount subtracted",
            ],
            answer: 3,
            feedback: [
              "Learners would get better at the tip problem, but still would not know which step to change for a discount.",
              "Trial and error without understanding is slow and frustrating, and learners may settle on a rule that only works by accident.",
              "A formula list adds load and does not explain why each one applies. Learners may pick the wrong formula.",
              "Reasons let learners see which step depends on the situation, so most can adapt the procedure for a discount instead of copying it. Following up with a matched discount example makes the contrast even clearer.",
            ],
            explain: "Steps without reasons get copied as surface procedures. Reasons show learners which steps change when the problem changes.",
          },
          {
            type: "scenario",
            scenario: "You are training a mixed group on your company's new incident-reporting process. Half the group are new graduates; half are experienced engineers who have used a similar process elsewhere. You have one fully worked example incident report prepared.",
            prompt: "How should you use it?",
            options: [
              "Have everyone study the worked example together, keeping the whole group in step with nobody left out",
              "Ask the experienced engineers to teach the graduates instead of you",
              "Walk the graduates through it while the engineers try a practice incident, then compare",
              "Skip the worked example for everyone, because half the group already knows how to do this",
            ],
            answer: 2,
            feedback: [
              "The graduates benefit, but the engineers are likely to disengage or make slips while processing guidance they do not need.",
              "Peer support can help later, but experienced engineers do not yet know your company's version of the process, and they may pass on habits from their old one.",
              "This applies the expertise reversal effect. The graduates get the support they need, the engineers avoid redundant guidance, and comparing results brings out the differences from what the engineers used before.",
              "The engineers benefit, but the graduates face an unfamiliar task with no model and are likely to struggle.",
            ],
            explain: "Worked examples help novices and can hinder experienced learners, so the same group may need different levels of support.",
          },
          {
            type: "scenario",
            scenario: "An open-source maintainer thinks aloud while triaging a bug for new contributors. Every step goes perfectly, because she has rehearsed it twice. Afterwards, one contributor says: \"You make it look easy. I'd never know where to start.\"",
            prompt: "What should she do differently in the next session?",
            options: [
              "Reassure the contributor that triage gets easier with practice, and describe her own struggles",
              "Choose a simpler bug she can explain slowly, so that every step is easy for newcomers to follow",
              "Work on an unfamiliar issue, voicing her doubts and dead ends, and hand the next decision over",
              "Skip the demonstration and give contributors a written triage checklist",
            ],
            answer: 2,
            feedback: [
              "Reassurance and stories of early struggles are kind, but they do not show the contributor how to start, which is what they said they lacked.",
              "An easier bug would still look effortless. Contributors would not see what she does when she is unsure, which is the part they are missing.",
              "Showing real uncertainty and recovery makes expert reasoning visible and realistic. Handing over a decision starts the \"we do\" stage, and contributors are more likely to try triage themselves.",
              "A checklist helps with routine steps but not with the judgement calls that make triage hard.",
            ],
            explain: "A flawless, rehearsed performance hides the decisions and recoveries that learners most need to see. Real thinking aloud plus a handover builds independence.",
          },
          {
            type: "order",
            prompt: "A trainer is fading the procedure for working out a sale price. Put these problems in order, from most support to least.",
            items: [
              "A 40-pound coat: the discount, the new price and the check are all shown, with reasons",
              "A 60-pound bag: the discount and the new price are shown; the learner does the check",
              "An 80-pound pair of boots: the discount is shown; the learner finds the new price and checks it",
              "A 90-pound watch: only the price and the percentage off are given; the learner does the rest",
            ],
            explain: "Each problem hands one more part of the procedure to the learner, starting from the end and finishing with an independent problem. That is backward fading.",
          },
          {
            type: "multi",
            prompt: "Which of these belong in a strong worked example for novices? Select all that apply.",
            options: [
              "Each step shown separately",
              "Several shortcuts an expert would use, to save time",
              "A check that the answer makes sense",
              "The reason for each step",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes. Separate steps prevent hidden compression.",
              "No. Shortcuts compress steps that novices still need to see, which brings back the curse of knowledge.",
              "Yes. A check models how experts confirm their answers.",
              "Yes. Reasons let learners adapt the procedure to new problems.",
            ],
            explain: "Strong worked examples show every step, the reason for each, and a check. Expert shortcuts come later, once the full procedure is secure.",
          },
          {
            type: "fill",
            prompt: "When support that helps novices becomes unhelpful for learners with more expertise, this is called the expertise ____ effect.",
            accept: ["reversal", "reversal effect", "the reversal"],
            explain: "The expertise reversal effect is why support should fade as learners' expertise grows.",
          },
        ],
      },
    },
    {
      id: "checking-and-repairing-understanding",
      title: "Checking and repairing understanding",
      summary: "Gather real evidence of understanding with explain-back, trace misconceptions to your own explanation and repair them, then review the whole course.",
      lessons: [
        {
          id: "asking-learners-to-explain-back",
          title: "Asking learners to explain back",
          objectives: [
            "Explain why \"Does that make sense?\" gives poor evidence of understanding",
            "Write explain-back prompts that ask learners to restate, apply or predict",
            "Interpret explain-back responses to decide whether to move on, practise or re-explain",
          ],
          body: `At the end of an explanation, most of us ask some version of "Does that make sense?" Most learners say yes. Some have understood. Others say yes because saying no in front of others is uncomfortable, or because following an explanation *feels* like understanding it. That feeling of fluency is real, but it is not the same as being able to use the idea.

## Explain-back

**Explain-back** means asking learners to put the idea into their own words or use it, so that you can see what they actually took away. Health professionals use a similar method, often called teach-back, to check that patients have understood instructions. Three kinds of prompt are useful:

| Kind | What you ask | Example |
|---|---|---|
| Restate | Explain it in your own words to someone who missed it | "How would you explain a git branch to someone who joins tomorrow?" |
| Apply | Use it on a new case | "Is this shape split into quarters? How do you know?" |
| Predict | Say what will happen before it happens | "If I switch back to main now, will your change be there?" |

Framing matters: "I want to check I explained that clearly…" puts the responsibility on your explanation, not the learner.

## Worked example: an HTTP request in an online cohort

Nadia is a peer mentor in a part-time online web development course. Every week she runs a 30-minute video call with four learners. Today she explains what happens when you visit a web page: the browser sends an **HTTP request** to a server, including a method such as GET and the address of the page, and the server sends back a **response** with a status code (such as 200 for success or 404 for "not found") and usually some content.

Instead of "Make sense?", she says: "I'd like to check I explained that clearly. In the chat, write one or two sentences about what happens when you click a link to a page that doesn't exist. Don't press Enter until I say go." After a short pause, everyone posts at once.

- **Learner A:** "The browser sends a request for that page, the server can't find it, so it sends back a response with a 404."
- **Learner B:** "The browser can't find the page, so it shows an error."
- **Learner C:** "The server sends a 404 request."
- **Learner D:** "No idea, sorry."

Nadia reads the four answers as evidence:

- A has the full two-way picture, in their own words.
- B thinks the browser decides; the server's role is missing.
- C has the right picture but has swapped "request" and "response".
- D needs a fresh explanation, not the same one again.

She re-explains with a different representation: two arrows on a shared whiteboard, one labelled **request** going to the server and one labelled **response** coming back. She compares it briefly to a letter and its reply, noting one difference: a server that receives a request normally replies within moments, even if the reply is only an error such as 404. She corrects C's terms in one sentence. Then she asks an **apply** question: "When you submit a login form, what does the browser send, and what might come back?" All four answers now mention a request going to the server and a response coming back, including D's: "it sends my details in a request and gets back either my account page or an error".

## Reading the responses

| What you see | What it suggests | What to do |
|---|---|---|
| Accurate, in the learner's own words | Secure enough to move on | Move on, or offer a harder case |
| Your exact words repeated | Possibly memorised | Ask an apply or predict question |
| Mostly right with one specific gap | A missing piece | Fill that gap directly |
| A consistent but wrong account | Possibly a misconception | See the next lesson |
| Silence or "no idea" | The explanation did not land | Re-explain differently, not louder or slower |

## Checking a whole group

With a group, get everyone to commit to an answer before anyone shares: everyone types in the chat and presses Enter at the same moment, writes on a mini whiteboard or a sticky note, or tells a partner. Otherwise the first confident answer shapes everyone else's. For a fuller toolkit, including wait time, hinge questions and Socratic questioning, see [Asking Better Teaching Questions](#/course/asking-better-teaching-questions).

## Common mistakes

- **Asking only the most confident learner.** It tells you about them, not the group.
- **Accepting a parroted definition.** If you hear your own sentence back, ask for an example or a prediction.
- **Making it feel like a test.** Frame explain-back as a check on your explanation, and respond to wrong answers with interest, not disappointment.
- **Misconception: "if they can repeat it, they've got it."** Repetition shows memory of the words. Using the idea on a new case shows understanding.

## Where this applies

After explaining your deployment process to a new hire, ask them to talk you through what happens if a test fails halfway through. One good explain-back prompt per explanation is enough to change what you know about your learners.`,
          keyTerms: [
            {
              term: "Explain-back",
              definition: "Asking learners to restate, apply or predict with an idea so that you can see what they understood.",
            },
            {
              term: "Illusion of understanding",
              definition: "The feeling of having understood that comes from following an explanation smoothly, even when you cannot yet use the idea.",
            },
            {
              term: "Apply prompt",
              definition: "An explain-back prompt that asks the learner to use the idea on a new case.",
            },
          ],
          exercise: {
            type: "match",
            title: "Upgrade the check",
            prompt: "Each weak check gives little evidence of understanding. Match it to the explain-back prompt that would replace it best.",
            pairs: [
              [
                "\"Does everyone understand compound interest?\"",
                "\"If you left 1,000 pounds for two years at 5%, why would the second year's interest be more than 50 pounds?\"",
              ],
              [
                "\"Any questions about branches?\"",
                "\"If you commit on your new branch and then switch back to main, will your change be there? Why?\"",
              ],
              [
                "\"So that's photosynthesis. Clear?\"",
                "\"Explain to someone who missed today how a plant grown under lamps indoors can still make its own food.\"",
              ],
              [
                "\"Got it?\" (after a lesson on metaphor and simile)",
                "\"Is 'her voice was music to his ears' a metaphor or a simile? How do you know?\"",
              ],
              [
                "\"Okay with fractions?\"",
                "\"This square is cut into four pieces of different sizes. Is each piece a quarter? Tell your partner why.\"",
              ],
            ],
            explain: "Each replacement asks the learner to apply the core idea to a specific case, or to predict and justify. That produces an answer you can interpret, whereas \"Clear?\" and \"Any questions?\" mostly produce polite agreement.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You have explained the difference between a commit and a push to a new teammate. You ask them to explain it back, and they say, word for word: \"A commit saves a snapshot locally, and a push sends your commits to the remote.\" That is exactly the sentence you used.",
              prompt: "What is the best next step?",
              options: [
                "Explain the difference again in more technical detail, so their understanding goes beyond your sentence",
                "Ask: \"If you commit and your laptop dies before you push, is your work on the shared repository?\"",
                "Accept the answer as accurate and move on",
                "Ask them to repeat it once more in a few minutes, to make sure the sentence sticks",
              ],
              answer: 1,
              feedback: [
                "You do not yet know there is a problem. Adding detail may confuse someone who already understands, and it still gives you no evidence.",
                "A predict question shows whether the words have meaning for them. If they answer that the work is not on the shared repository because it was never pushed, you have real evidence. If not, you have found the gap before it costs them lost work.",
                "The words are accurate, but repeating them shows memory of the sentence, not necessarily understanding. A gap here may only appear when they lose work.",
                "More repetition strengthens the memorised sentence without testing whether they can use it.",
              ],
              explain: "When a learner repeats your exact words, ask them to apply or predict. That separates memorised words from usable understanding.",
            },
            {
              type: "single",
              prompt: "Which of these is an apply prompt?",
              options: [
                "\"Does recursion make sense now, or shall I go through the whole example again?\"",
                "\"Which term did we use today for a function that calls itself?\"",
                "\"Can you repeat the definition of recursion that I gave you at the start of today?\"",
                "\"This function calls a different one, which never calls it back. Is it recursive? Why?\"",
              ],
              answer: 3,
              feedback: [
                "This invites a yes or no based on how the learner feels, not evidence of understanding.",
                "This is a recall question about vocabulary.",
                "This asks for recall of a definition, which can be memorised without understanding.",
                "Correct. The learner must use the core idea (a function calling itself) on a new case, a near miss.",
              ],
              explain: "Apply prompts ask the learner to use the idea on a new case, which gives you evidence that recall and yes/no questions cannot.",
            },
          ],
          takeaways: [
            "\"Does that make sense?\" mostly produces polite agreement, not evidence of understanding.",
            "Explain-back prompts ask learners to restate, apply or predict, ideally framed as a check on your explanation.",
            "Read the responses as evidence: move on, fill a gap, re-explain differently, or look for a misconception.",
            "With a group, have everyone commit to an answer before anyone shares.",
          ],
        },
        {
          id: "repairing-misconceptions",
          title: "Diagnosing and repairing misconceptions",
          objectives: [
            "Distinguish a slip, a gap and a misconception in a learner's response",
            "Trace a misconception back to a feature of your own explanation",
            "Repair a misconception by surfacing it, testing it, replacing it and checking again",
          ],
          body: `Explain-back gives you evidence. This lesson is about what to do when that evidence shows a wrong idea, and in particular a wrong idea that your own explanation helped to create. (Diagnosing difficulties more broadly, for learners who are struggling for many reasons, is covered in [Supporting Struggling Learners](#/course/supporting-struggling-learners).)

## Slip, gap or misconception?

Not all wrong answers are alike, and each needs a different response.

| Type | What it looks like | Typical response |
|---|---|---|
| **Slip** | A one-off error the learner fixes as soon as it is pointed out | Point it out and move on |
| **Gap** | A missing piece of knowledge; the learner knows they do not know | Teach the missing piece |
| **Misconception** | A consistent, reasoned but wrong idea that makes sense to the learner, often shared by several people and defended when challenged | Repair it (below) |

Misconceptions are sensible, which is why they last. They often come from everyday language and experience, from incidental features that all your examples shared, from an analogy taken past its limit, or from steps your explanation compressed. That means your own explanation is one of the first places to look.

## Worked example: "variables are boxes" at a coding club

Bea volunteers at an after-school coding club in a public library, where 11- to 13-year-olds are moving from Scratch to Python. She introduced variables like this: "A variable is a box with a name on it. You put a value in the box."

Her explain-back prompt was a prediction: "If I write a = 5, then b = a, what is in a now?" Several children answered confidently: "Nothing. It moved into b."

1. **Recognise the pattern.** Several children, the same answer, given confidently. This is not a slip; it is a model.
2. **Trace the source.** Physical objects *move* between boxes. Her analogy suggested exactly this answer.
3. **Surface it without blame.** "Some of you said a is empty now. That's a really sensible thing to think if variables are boxes, because that's what my box idea suggests. Let's test it."
4. **Test it against a case.** She runs print(a). It shows 5. "If a were empty, what would we expect to see? What did we actually see?"
5. **Offer a better model, with its limit.** "Think of a variable as a name label stuck on a value. b = a sticks a second label on the same value. Nothing is taken away from a." She adds that the label idea also has limits, which they will meet later.
6. **Check again with a new case.** "a = 5, then b = a, then a = 7. What is b?" Most children now say 5 and explain it with labels: a's label moved to 7, and b's stayed on 5. Bea runs it, and it prints 5.
7. **Revise the explanation.** She writes a revision note for next term.

## The repair cycle

1. **Elicit** the idea, so that it is out in the open.
2. **Test** it against a case it cannot explain.
3. **Replace** it with a better model that explains both the old cases and the new one.
4. **Re-check** with a fresh case.
5. **Revise your explanation** so that the next group does not form the same idea.

Stating the right answer is often not enough on its own. A misconception makes sense to the learner, so they may accept your correction, nod, and go on reasoning with the old model. Seeing the old model fail on a case, and the new one succeed, often helps to shift it.

When you cannot run a test, name the wrong idea, say that it is wrong and explain why. A meta-analysis of texts written this way (Schroeder and Kucera, 2022) found that they helped more than the other materials they were compared with.

## Writing a revision note

| What learners said | Which part of my explanation caused it | What I will change |
|---|---|---|
| "a is empty after b = a" | The box analogy: objects move between boxes | Introduce variables as name labels; include b = a in the first examples and ask learners to predict a |

## Common mistakes

- **Treating every error as a misconception.** Slips and gaps need quicker, simpler responses. Look for consistency across learners and confidence in the answer.
- **Blaming the learner.** "You weren't listening" is rarely true and always unhelpful. Start by asking what in your explanation could have produced the idea.
- **Correcting without eliciting.** If the old idea is never brought into the open, it is never tested.
- **Misconception: "explaining it again, more clearly, will fix it."** If the misconception came from the structure of your explanation, a clearer version of the same explanation reinforces it. Change the explanation, not just the delivery.

## Where this applies

A team that onboards new engineers with "a branch is a copy of the project" may find that new hires avoid branching because they think it is expensive. The repair is the same: surface the idea, create a branch and show that no files are copied, offer the label model, check again, and then update the onboarding guide.`,
          resources: [
            {
              title: "Refutation Text Facilitates Learning: a Meta-Analysis (Schroeder and Kucera, 2022)",
              url: "https://doi.org/10.1007/s10648-021-09656-z",
              note: "Evidence for naming a wrong idea and explaining why it is wrong",
            },
          ],
          keyTerms: [
            {
              term: "Misconception",
              definition: "A consistent, reasoned but incorrect idea that makes sense to the learner, as opposed to a slip or a gap.",
            },
            {
              term: "Slip",
              definition: "A one-off error that the learner corrects as soon as it is pointed out.",
            },
            {
              term: "Gap",
              definition: "A missing piece of knowledge that the learner usually recognises they lack.",
            },
            {
              term: "Revision note",
              definition: "A short record of what learners said, which part of the explanation caused it, and what you will change.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Diagnose and repair from evidence",
            prompt: `Use evidence from an explanation you have given recently, or use this case.

> A trainer explained photosynthesis to adult learners on a horticulture course: "Plants make their own food using sunlight. They take in water through their roots and nutrients from the soil." Asked "Where does most of the dry mass of a fully grown tree (what is left once all the water is removed) come from?", the learners answered:
>
> - **Learner 1:** "From the soil. That's why trees need good soil."
> - **Learner 2:** "Mostly from the soil, plus the water."
> - **Learner 3:** "I don't know. Sunlight maybe?"
> - **Learner 4:** "From carbon dioxide in the air, I think, because that's what photosynthesis turns into sugar. But I'm not sure."

1. Classify each response as secure, slip, gap or misconception, and justify each one.
2. Identify the part of the explanation that most likely contributed to the misconception.
3. Plan a repair using the cycle: elicit, test, replace, re-check.
4. Write a revision note with at least two specific changes to the original explanation.`,
            guidance: `**What a strong answer contains**

- Classifications justified with evidence: consistency across learners, confidence, and whether the answer follows from a coherent model.
- A clear link between the misconception and a specific phrase or omission in the explanation.
- A repair that uses a case the old model cannot explain, rather than simply stating the right answer.
- A re-check question that is different from the original prompt.
- Revision-note changes that are concrete enough for someone else to act on.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Accurate, justified classifications; source traced to specific wording; repair uses a conflicting case; fresh re-check; two or more concrete revisions |
| Developing | Classifications without justification, or a repair that only restates the correct answer, or vague revisions ("explain it better") |
| Not yet | Treats all wrong answers the same, or blames the learners |

**Sample answer outline (the photosynthesis case)**

- Learners 1 and 2: misconception. Both say the mass comes from the soil, Learner 1 gives a reason ("that's why trees need good soil"), and it is a coherent everyday model. Learner 2 is right that water matters: a living tree holds a great deal of it, and water supplies the hydrogen in the wood. The soil part is the misconception. Learner 3: gap; they know they do not know. Learner 4: secure, with the right source and the right reason, though they need to hear that they are right.
- Source: "nutrients from the soil" sits next to "make their own food", so learners reasonably infer that the food, and so the mass, comes from the soil. Carbon dioxide was never mentioned.
- Repair: elicit ("Where do you think the wood comes from?"); test (a large tree grows from a seed, yet the soil around it does not disappear in proportion; ask what else the tree takes in); replace (most of the dry mass comes from carbon dioxide in the air, whose carbon and oxygen are built into sugars and then into wood; hydrogen comes from water; soil supplies small amounts of minerals); re-check ("A bean plant grows in a pot of water with added minerals and no soil. Where does most of its dry mass come from?").
- Revision note: (1) name carbon dioxide as an input in the first sentence, because Learners 1, 2 and 3 never mentioned it; (2) say that soil minerals are needed only in small amounts and are not food, because Learner 1 linked mass to good soil. Revised opening: "Plants use light to build their own food, sugar, from carbon dioxide in the air and water. The soil adds small amounts of minerals."`,
          },
          check: [
            {
              type: "scenario",
              scenario: "Your team's onboarding guide says \"a git branch is a copy of the project\". You notice that several new hires avoid creating branches. When asked, one says: \"I didn't want to fill up the disk with copies.\"",
              prompt: "What is the best response?",
              options: [
                "Show a new branch copies no files, recast it as a label on a commit, re-check, and fix the guide",
                "Tell them that branches are cheap in git, and encourage them to create one freely for every small task",
                "Remove the copy comparison from the guide, but say nothing to the current new hires to avoid confusion",
                "Send them a link to documentation about git's internal data structures, showing how branches really work",
              ],
              answer: 0,
              feedback: [
                "This runs the full repair cycle. Watching a branch being created without any files being copied contradicts the old model directly, the label model explains what they saw, a new case checks the change, and updating the guide stops the next group forming the same idea. The new hires are likely to start branching normally.",
                "They may accept this, but the copy model is still in place. Many will keep hesitating, or will think branches are \"cheap copies\" and stay confused about what a branch is.",
                "Future hires benefit, but the current ones keep the misconception and the habit it caused. Staying silent avoids no confusion; it only leaves it in place.",
                "Internal documentation is written for people who already understand the basics. Most new hires will not connect it to their copy model.",
              ],
              explain: "A misconception caused by an explanation needs both a repair for current learners (elicit, test, replace, re-check) and a revision of the explanation itself.",
            },
            {
              type: "single",
              prompt: "A learner writes 3/5 + 1/5 = 4/10. When you ask them to check it with a drawing, they say \"Oh, the bottom stays the same\" and correct it at once. Every other fraction sum on their sheet is right. What is this most likely to be?",
              options: ["A misconception", "A sign that they did not listen", "A gap", "A slip"],
              answer: 3,
              feedback: [
                "A misconception would appear consistently across their answers, and they would probably defend it.",
                "Nothing suggests inattention; their other answers show they understood.",
                "A gap would show up as not knowing what to do, not as an error the learner instantly corrects.",
                "Correct. It is a one-off error, corrected immediately, and the rest of their work is consistent with the right model.",
              ],
              explain: "Consistency and response to a prompt are the clues. A one-off error that the learner self-corrects is a slip.",
            },
          ],
          takeaways: [
            "Slips, gaps and misconceptions need different responses; look for consistency and confidence.",
            "Misconceptions make sense to the learner and often come from features of your own explanation.",
            "Repair by eliciting, testing against a conflicting case, replacing the model and checking again.",
            "Record what you learned in a revision note, and change the explanation, not just the delivery.",
          ],
        },
        {
          id: "course-summary-and-next-steps",
          title: "Course summary, revision and next steps",
          objectives: [
            "Summarise the key ideas from each module of the course",
            "Plan an explanation for a new concept using the whole toolkit",
            "Make a spaced revision plan and choose a next course",
          ],
          body: `This lesson pulls the whole toolkit together and helps you plan what comes next.

## Recap

| Module | Key ideas | The question to ask yourself |
|---|---|---|
| 1. How explanations work | Prior knowledge; the curse of knowledge; essential and incidental features; intrinsic and extraneous load; chunking; split attention | What must my learner already know, and what is the core of this idea? |
| 2. Examples, non-examples and analogies | Vary incidental features; near misses isolate one essential feature; mapping tables and breaking points; concreteness fading | Do my cases show the boundary, and have I said where my analogy breaks? |
| 3. Worked examples and scaffolding | Worked-example effect; expertise reversal; completion problems and fading; thinking aloud; I do, we do, you do | Have I shown the steps and the reasons, and how will I hand them over? |
| 4. Checking and repairing understanding | Explain-back (restate, apply, predict); slip, gap or misconception; the repair cycle; revision notes | What evidence do I have, and what will I change because of it? |

## Worked example: putting it all together

Leo is a peer mentor on a coding bootcamp. Sofia, a learner, tells him that recursion "just doesn't click". He has twenty minutes to prepare.

1. **Probe.** She can follow a factorial example but "can't see why it stops". The gap is the base case.
2. **Core.** "A recursive function solves a problem by calling itself on a smaller version of the same problem, until it reaches a case small enough to answer directly: the base case."
3. **Cases.** Adding up a list, listing every file in a folder and its subfolders, and counting replies in a nested comment thread: three examples that vary the domain. A near miss: a function that calls a *different* function, which never calls it back.
4. **Analogy, with its limit.** Nesting dolls: each doll holds a smaller one until the smallest, which holds nothing. "This works for seeing why it ends; it stops working when you reach the smallest doll. With dolls you are done, but each call still has work to do on the way back."
5. **Worked example, then fading.** He thinks aloud while tracing the sum of the list 3, 4, 5. It is 3 plus the sum of 4 and 5, which is 4 plus the sum of 5, which is 5 plus the sum of an empty list. That is the base case: 0. On the way back up: 5, then 9, then 12. Next, Sofia completes the "on the way back" steps for the list 2, 6. Then she traces the list 1, 1, 1 alone.
6. **Explain-back.** "What would happen if there were no base case?" Sofia says, "It would keep calling itself forever. Well, until it crashed." Evidence.
7. **Revision note.** "Sofia couldn't see why it stops, so next time (1) start with the base case and (2) trace the way back up before showing any code. Re-check: what does the function return for an empty list, and why?"

Leo did not use every technique at full length; he chose what the evidence called for. Your capstone pack needs more than his notes: a full mapping table, two breaking points and at least three completion problems before the independent one.

## Common mistakes when you apply this course

- **Using everything at once.** The toolkit is a menu, not a checklist.
- **Polishing slides before analysing the concept.** A few minutes on the core statement and example set can save much longer re-explaining.
- **Dropping the explain-back when time runs short.** It is the only part that tells you whether the rest worked.

## Self-check

You are ready to move on if you can:

- name the prior knowledge a concept depends on, and probe for it with a show-or-describe question;
- write a core statement and list essential and incidental features;
- point to the intrinsic and extraneous load in a set of materials;
- build an example set with at least one near miss per key essential feature;
- write an analogy's mapping and say where it breaks;
- sequence concrete, bridging and abstract representations;
- write a worked example with reasons and fade it into completion problems;
- think aloud about decisions, checks and recoveries;
- write explain-back prompts and classify the responses;
- repair a misconception and write a revision note.

## Spaced revision plan

Spreading revision out over time tends to help you remember more than one long session does. A simple plan:

| When | What to do (about 15 minutes) |
|---|---|
| In 2 days | Without notes, write the recap table's four questions from memory, then check |
| In 1 week | Write a core statement and an example set with near misses for a new concept |
| In 3 weeks | Take an analogy you use and write its mapping and breaking points |
| In 2 months | Review your capstone revision note: have you used the changes? What would you add? |

## Recommended next courses

- [Asking Better Teaching Questions](#/course/asking-better-teaching-questions): wait time, hinge questions and Socratic questioning.
- [Running a Beginner Workshop](#/course/running-a-beginner-workshop): plan and run a whole session, including live demonstration.
- [Supporting Struggling Learners](#/course/supporting-struggling-learners): diagnosing difficulty and differentiating support.
- [Technical Documentation](#/course/technical-documentation): apply these principles to tutorials and guides that explain without you.

## Where this applies

Your next step is the capstone: an explanation pack for a concept from your field, tried with a real learner and revised from the evidence.`,
          keyTerms: [
            {
              term: "Explanation toolkit",
              definition: "The set of techniques from this course: probing, core statements, example sets, analogies, concreteness fading, worked examples, fading, thinking aloud, explain-back and repair.",
            },
            {
              term: "Spaced revision",
              definition: "Reviewing material in several shorter sessions spread out over time, rather than in one long session.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Plan your explanation pack",
            prompt: `Prepare for the capstone by planning, in note form:

1. The concept you will explain and the specific learner (or kind of learner) you will explain it to.
2. What you expect that learner already knows, and one probe you will use to check.
3. A first draft of your core statement.
4. The misconception or near miss you most expect, and why.
5. Which two techniques from the course you think this concept needs most, and why those two.
6. How and when you will deliver it, and how you will record explain-back responses with the learner's consent.`,
            guidance: `**What a strong answer contains**

- A concept narrow enough to explain in 10 to 20 minutes (for example "a database join", not "databases").
- A specific learner with realistic prior knowledge, and a show-or-describe probe.
- A draft core statement that could decide a borderline case.
- An expected misconception linked to a likely cause, such as everyday language, incidental features or a common analogy.
- A justified choice of techniques, not a list of everything.
- A practical delivery plan, including consent and how you will anonymise notes.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Narrow concept, specific learner, testable core statement, a reasoned prediction of a misconception, two justified techniques, and a realistic plan with consent |
| Developing | Broad concept or generic learner, a core statement that is really a definition, or techniques listed without reasons |
| Not yet | No specific concept or learner, or no plan for delivery and evidence |

**Sample answer outline**

- Concept: a database join, for a junior analyst who combines lists in spreadsheets with lookup formulas.
- Probe: "Show me how you would currently put each customer's name next to their orders."
- Core: "A join combines rows from two tables wherever a value they share matches, such as a customer ID."
- Expected misconception: a join lines the two tables up row by row, because that is how side-by-side spreadsheet columns look.
- Techniques: a near miss (the same two tables with the rows in a different order, where matching by position pairs the wrong people) and completion problems (fill in the joined rows).
- Delivery: a 15-minute call next Tuesday, with permission to note their answers without their name.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A new trainer has 20 minutes to prepare an explanation of version history in a shared document editor for a team of volunteers. She plans to spend all 20 minutes making polished slides.",
              prompt: "What would you suggest she does with the time instead?",
              options: [
                "Write a full script for the explanation, covering everything she might forget once she is in front of them",
                "Skip preparation and answer questions as they come up",
                "Spend the time making the slides more visually engaging, since first impressions matter",
                "Focus on a core statement, cases with a near miss, a worked example and an explain-back prompt",
              ],
              answer: 3,
              feedback: [
                "A script helps with nerves but does not analyse the concept or plan a check, and reading it aloud can add extraneous load.",
                "Without a core statement or a check, the explanation will depend on whoever asks questions, and quieter volunteers' gaps may go unnoticed.",
                "Polished slides can add decoration without fixing unclear content. Volunteers may enjoy the session and still be unable to use version history.",
                "This puts preparation where it matters most, and simple slides are enough. A clear core and well-chosen cases shape the whole explanation, and an explain-back prompt tells her whether it worked. Volunteers are likely to leave able to restore an earlier version.",
              ],
              explain: "Analysing the concept and planning cases, a worked example and an explain-back prompt matter more than polish.",
            },
            {
              type: "order",
              prompt: "Put Leo's preparation steps for explaining recursion in the order he used them.",
              items: [
                "Probe what Sofia already understands",
                "Write a core statement that includes the base case",
                "Choose examples and a near miss",
                "Trace a worked example aloud, then fade it",
                "Ask an explain-back question about a missing base case",
              ],
              explain: "Leo started from Sofia's existing understanding, defined the core, chose cases, modelled and faded, then gathered evidence with explain-back.",
            },
          ],
          takeaways: [
            "The course forms one cycle: find the starting point and core, choose cases and bridges, model and fade, then check and revise.",
            "Use the techniques the evidence calls for, not all of them every time.",
            "Spaced revision and the capstone turn these ideas into habits.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "**Explanation simulation, part 1 of 2.** Ravi is the volunteer coordinator at a small charity. He has just explained two-factor authentication (2FA) to four new volunteers, saying that it \"adds a second layer of protection to your account\".",
            prompt: "How should Ravi check what they understood?",
            options: [
              "Ask them to write down the definition of 2FA he gave",
              "Ask the most technically confident volunteer to explain 2FA back to the rest of the group",
              "Ask, \"Does everyone understand 2FA now?\"",
              "Have each volunteer write what a thief with their password still could not do, and why",
            ],
            answer: 3,
            feedback: [
              "This tests memory of his words, not whether they can use the idea. A volunteer could copy it perfectly and still be unsafe.",
              "Ravi would hear one person's understanding, and the others might simply agree with it. Quieter volunteers' ideas stay hidden.",
              "Most volunteers will say yes. Ravi would learn nothing about what each of them actually understood.",
              "This is an apply prompt that every volunteer answers independently, in writing. Ravi will see each person's model, including any wrong ones, before anyone is influenced by someone else's answer, and comparing the answers shows him where to go next.",
            ],
            explain: "Independent, apply-style explain-back gives evidence from every learner. Yes/no questions, single spokespeople and recall do not.",
          },
          {
            type: "scenario",
            scenario: "**Explanation simulation, part 2 of 2.** Two volunteers write: \"They couldn't log in, because they'd also need the code from my phone.\" One writes: \"2FA means your password is encrypted twice, so it's harder to steal.\" One leaves the card blank.",
            prompt: "What should Ravi do next?",
            options: [
              "Repeat his original explanation more slowly for the two volunteers whose answers did not match",
              "Ignore the wrong answer, since the important thing is that people turn 2FA on",
              "Quietly correct the one volunteer afterwards, and move on with the majority who understood",
              "Surface the \"encrypted twice\" idea, test it on a real login, correct it and re-check",
            ],
            answer: 3,
            feedback: [
              "His original wording helped create the misconception, so repeating it is likely to reinforce \"layers\" as \"encryption\". The blank card also needs a different route in.",
              "A volunteer who thinks 2FA means stronger encryption may hand their code to a scammer, not realising that the code is the second key. The misconception has real security consequences.",
              "The volunteer might accept the correction without changing their model, and the volunteer who left the card blank still has a gap.",
              "The \"encrypted twice\" answer is a coherent model that Ravi's own \"second layer\" wording invited, and the blank shows a gap. Walking through a real login, where the password is accepted and a code is then requested, tests the wrong model against what actually happens and shows the right one (two different things: something you know and something you have). A fresh question confirms the change.",
            ],
            explain: "A wrong answer that follows from the explainer's own phrasing is a misconception to repair: elicit it, test it against a real case, replace it, and re-check.",
          },
          {
            type: "multi",
            prompt: "Which of these suggest that a wrong answer is a misconception rather than a slip? Select all that apply.",
            options: [
              "The learner explains their wrong answer with a reason that makes sense to them",
              "The error appears once, on a sheet where every similar question is right",
              "The learner corrects it immediately when you point to it",
              "The same kind of error appears on every question of that type",
            ],
            answers: [0, 3],
            feedback: [
              "Yes. A reasoned wrong answer comes from a coherent model.",
              "No. A one-off error among consistent correct answers is the pattern of a slip, not a wrong model.",
              "No. Immediate self-correction is the mark of a slip.",
              "Yes. An error that keeps appearing on the same kind of question points to a wrong model, not a momentary lapse.",
            ],
            explain: "Misconceptions are consistent, reasoned and often shared: a learner who defends a wrong answer with a reason has a model behind it. One-off errors that the learner fixes at once are slips, and not knowing what to do is a gap.",
          },
          {
            type: "order",
            prompt: "Put the steps of the repair cycle in order.",
            items: [
              "Elicit the idea so that it is out in the open",
              "Test it against a case it cannot explain",
              "Replace it with a better model",
              "Re-check with a fresh case",
              "Revise your explanation for future learners",
            ],
            explain: "You surface the idea, let a case challenge it, offer a model that works, confirm the change with a new case, and then fix the explanation at its source.",
          },
          {
            type: "single",
            prompt: "A learner answers your explain-back question with exactly the sentence you used in your explanation. What does this most likely tell you?",
            options: [
              "They were not really paying attention, and simply fell back on repeating your sentence",
              "They remember the words, but you do not yet know whether they can use the idea",
              "They have understood the idea fully, and the accurate wording is the proof of it",
              "They have a misconception",
            ],
            answer: 1,
            feedback: [
              "They clearly were paying attention, since they remembered your exact words. Falling back on them shows memory, not inattention.",
              "Correct. Exact repetition shows memory. An apply or predict question will show whether there is understanding behind it.",
              "They may have understood, but an accurate repetition of your words does not show it.",
              "Nothing in an accurate repetition suggests a wrong model.",
            ],
            explain: "Parroted answers need a follow-up apply or predict question to separate memory of the words from understanding.",
          },
          {
            type: "fill",
            prompt: "Asking learners to restate, apply or predict with an idea in their own words, so that you can see what they understood, is called ____.",
            accept: [
              "explain-back",
              "explain back",
              "explaining back",
              "teach-back",
              "teach back",
              "an explain-back",
            ],
            explain: "Explain-back gives you evidence of understanding that \"Does that make sense?\" cannot.",
          },
          {
            type: "short",
            prompt: "A colleague explained \"a firewall\" to new staff as \"a wall that keeps hackers out\". In explain-back, several staff say they do not need to worry about suspicious email attachments \"because the firewall blocks hackers\". Write a short revision note: what learners said, what caused it, and what you would change.",
            modelAnswer: "Learners said that the firewall makes them safe from all attacks, including email attachments. The cause is the \"wall that keeps hackers out\" analogy, which suggests complete protection at a boundary; nothing said what a firewall does not stop. Next time I would describe a firewall as a filter that allows or blocks network traffic according to rules. I would state the limit directly (it does not check whether an email attachment you choose to open is safe), add a near miss such as a malicious attachment arriving through allowed email traffic, and ask an apply question about an attachment before moving on.",
            keyPoints: [
              "Records what learners said as specific evidence",
              "Traces the misconception to the wall analogy suggesting total protection",
              "Proposes a concrete change, such as a better model with a stated limit or a near miss",
              "Includes a way to re-check understanding next time",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "An explanation pack for a concept from your field",
    brief: `You are going to build an **explanation pack**: everything you need to explain one concept from your own field to a newcomer, tested with a real learner and revised from what they told you. Choose a concept you understand well and that newcomers often find hard, such as absolute cell references, a database join, a git merge conflict, photosynthesis, compound interest, the difference between weather and climate, or a grammatical idea in a language you teach. Keep it narrow enough to explain in 10 to 20 minutes.

Your pack has six parts:

1. **Concept analysis.** The learner, their prior knowledge, the essential and incidental features, and a core statement.
2. **Example set.** Examples, non-examples and near misses, in a planned order.
3. **Analogy with stated limits.** A mapping table, breaking points, and the exact sentence you will say about where it stops working.
4. **Worked example and faded practice.** One fully worked example with reasons, followed by completion problems that end in an independent problem.
5. **Delivery and explain-back evidence.** Notes from explaining the concept to at least one learner, including your explain-back prompts and their responses.
6. **Revision note.** What the evidence showed, and the changes you made as a result.

### Who to explain it to

The best evidence comes from **a real learner**: a colleague, a mentee, a student, a club member or a friend who genuinely does not know the concept. If no learner is available, use a **peer acting as a novice**: brief a friend or colleague on what a newcomer would and would not know, and ask them to answer honestly from that position. Only if neither a learner nor a peer is available, use the provided case below instead of a live delivery.

### The provided case

Use the concept "absolute cell references in a spreadsheet". After your explanation, three learners were asked two explain-back questions.

**Question 1:** "You copy the formula \`=B2*$E$1\` from cell C2 down to C3. What formula will C3 contain, and why?"

- **Learner A:** "\`=B3*$E$1\`. B2 is relative, so it moves down one row. The dollar signs lock E1, so it stays."
- **Learner B:** "\`=B3*$E$2\`, because everything moves down one."
- **Learner C:** "\`=B3*E1\`. The dollar signs are for money, so they get dropped when you copy."

**Question 2:** "Now you copy the same formula from C2 across to D2. What will D2 contain?"

- **Learner A:** "\`=C2*$E$1\`. Moving one column right changes B to C, and E1 is still locked."
- **Learner B:** "\`=B3*$E$2\`, because copying always moves everything down a row."
- **Learner C:** "\`=C2*E1\`. The money signs drop off again."

If you use the provided case, build parts 1 to 4 for absolute references, analyse these six responses in part 5 instead of delivering live, and write part 6 from them.

### Consent and privacy

You are collecting information about real people. Ask your learner's permission before you start, explain that you are practising your explaining (not testing them), and tell them how you will use their answers. Record responses in notes, without names or identifying details: "Learner A", not a name. Do not make audio or video recordings unless the learner agrees. If your learner is under 18, or is someone your organisation considers vulnerable, follow your organisation's policy and the law where you work, and do not record or collect their responses without the permission that policy requires. If you are not working through an organisation, do not choose a learner under 18 unless a parent or guardian has agreed and is nearby or on the call. If in doubt, use the peer or provided-case route.

### Time

Plan for about **200 minutes** in total: concept analysis about 25 minutes; example set about 30 minutes; analogy and limits about 15 minutes; worked example and faded problems about 40 minutes; delivery and explain-back with your learner about 35 minutes, including setting up; analysing the evidence and writing the revision note about 25 minutes; running the tests about 20 minutes; and assembling the pack about 10 minutes.`,
    requirements: [
      "The concept analysis names a specific learner and the prior knowledge the concept depends on, lists every essential feature (often between one and four) and at least three incidental features, and gives a core statement in the learner's words",
      "The example set contains at least three examples that vary different incidental features, at least two near misses that each lack one named essential feature, and a stated order with a reason",
      "The analogy has a mapping table of at least four rows, at least two breaking points, and the exact sentence you will use to state its limits",
      "The worked example shows every step with a reason and a check, and is followed by at least three completion problems, each handing over one more part of the procedure than the one before, and then an independent problem",
      "The delivery notes record at least two explain-back prompts, including at least one apply or predict prompt, and the learner's responses, anonymised and gathered with consent (on the provided-case route, analyse the two provided questions and their responses instead)",
      "Each recorded response is classified as secure, slip, gap or misconception, with a justification",
      "The revision note lists at least two specific changes, each linked to a recorded response, and includes the revised version of the changed parts",
    ],
    milestones: [
      {
        id: "concept-analysis",
        title: "Analyse the concept",
        description: "Choose the concept and learner, identify the prior knowledge it depends on, separate essential from incidental features, and write a core statement.",
        checks: [
          "You have named a specific learner (or the provided case) and at least two pieces of prior knowledge the concept relies on",
          "You have written a probe question that asks the learner to show or describe something",
          "Your core statement correctly settles at least one borderline case you have written down",
        ],
      },
      {
        id: "examples-and-analogy",
        title: "Build the example set and the analogy",
        description: "Assemble and sequence examples, non-examples and near misses, then write an analogy with its mapping and limits.",
        checks: [
          "Each near miss is labelled with the single essential feature it lacks",
          "No two consecutive examples differ in more than one incidental feature",
          "Your analogy table has at least four rows and at least two breaking points, and your limit sentence uses the form \"This works for…; it stops working when…\"",
        ],
      },
      {
        id: "worked-example-and-fading",
        title: "Write the worked example and faded problems",
        description: "Write one fully worked example with reasons and a check, then a sequence of completion problems that fades to an independent problem.",
        checks: [
          "Every step in the worked example has a written reason",
          "Each completion problem hands over one more part of the procedure than the one before (a repeated step counts as one part, and a check that belongs to every problem is not counted)",
          "The final problem is independent, and every problem includes a way for the learner to check their answer",
        ],
      },
      {
        id: "delivery-and-evidence",
        title: "Deliver the explanation and gather explain-back evidence",
        description: "Explain the concept to your learner or peer, asking at least two explain-back prompts and noting the responses. On the provided-case route, work from the provided questions and responses.",
        checks: [
          "You have the learner's consent, and your notes contain no names or identifying details (not applicable on the provided-case route)",
          "At least one prompt asks the learner to apply the idea or make a prediction (both provided questions do this)",
          "Each response is classified as secure, slip, gap or misconception, with a one-line justification",
        ],
      },
      {
        id: "revision-note",
        title: "Revise from the evidence",
        description: "Write a revision note and update the parts of your pack that the evidence showed need changing.",
        checks: [
          "Each change in the revision note points to a specific recorded response",
          "The pack includes the revised versions of the changed parts, alongside the originals",
          "You have written one re-check question you would use with the next learner",
        ],
      },
    ],
    testCases: [
      {
        name: "Near-miss test",
        steps: "Cover the labels on your near misses. Ask a colleague who knows the subject to say which essential feature each near miss lacks. If you are working alone, set the labels aside for a day and name the features yourself.",
        expected: "For every near miss, the answer is the same single essential feature that your concept analysis lists.",
      },
      {
        name: "Core statement decision test",
        steps: "Write a borderline case that is not in your example set. Using only your core statement, decide whether it counts, and ask a second person to do the same. If you are working alone, check your decision against a reliable source on the subject.",
        expected: "The core statement alone gives the correct decision, and the second person or the source agrees.",
      },
      {
        name: "Fading test",
        steps: "Lay the worked example and completion problems side by side and list what the learner must do in each one.",
        expected: "Each problem hands over one more part of the procedure than the previous one, counting a repeated step as one part and leaving out a check that belongs to every problem. The last is fully independent.",
      },
      {
        name: "Evidence link test",
        steps: "For each change in your revision note, find the learner response that prompted it.",
        expected: "Every change is linked to a specific recorded response; none is based only on general impressions.",
      },
      {
        name: "Analogy limit test",
        steps: "After sharing your analogy and its limit sentence, ask your learner or peer a question that falls past the limit. If you are working alone, write down the answer the analogy suggests and the true answer.",
        expected: "The person says that the analogy does not apply here, for the reason in your limit sentence. Working alone, the two answers differ, and your limit sentence warns about that difference.",
      },
      {
        name: "Classification test (provided case only)",
        steps: "Once you have classified the six provided responses, compare your labels and reasons with the expected result.",
        expected: "Learner A is secure: both answers separate relative from locked references. Learner B has a misconception: copying shifts every reference down a row, whatever the dollar signs or the direction. Learner C has a misconception: the dollar signs are a money format that disappears. B and C each use the same wrong rule twice, so neither is a slip.",
      },
    ],
    rubric: [
      {
        criterion: "Concept analysis",
        levels: {
          excellent: "Specific learner and prior knowledge identified and probed; essential and incidental features clearly separated; the core statement is in the learner's words and settles borderline cases",
          proficient: "Learner and features identified; the core statement is accurate but uses some unexplained terms or has not been tested on a borderline case",
          developing: "Generic learner; features mixed together; the core statement is a textbook definition or a summary of everything known",
        },
      },
      {
        criterion: "Examples, near misses and analogy",
        levels: {
          excellent: "Examples vary one incidental feature at a time; each near miss isolates one named essential feature and is paired with an example; the analogy has a relational mapping and meaningful, clearly stated limits",
          proficient: "Examples and near misses are mostly well chosen, but some differ in several ways at once; the analogy states limits, but they are minor",
          developing: "Only positive examples or far non-examples; no near misses; the analogy has no mapping or no stated limits",
        },
      },
      {
        criterion: "Worked example and fading",
        levels: {
          excellent: "Every step has a reason and a check; completion problems hand over one more part at a time and end in an independent problem; each problem has a self-check",
          proficient: "Steps and most reasons are present; fading is present but hands over more than one new part at some point",
          developing: "Steps without reasons, or a single example followed directly by an independent problem",
        },
      },
      {
        criterion: "Explain-back evidence",
        levels: {
          excellent: "Consent obtained and notes anonymised (or the provided case used); prompts include restate and apply or predict; every response is classified accurately with clear justification",
          proficient: "Consent and anonymity handled (or the provided case used); prompts gather useful evidence, but classifications are thinly justified",
          developing: "Prompts are yes/no or recall only, responses are not recorded or classified, or, on a live route, consent and privacy are not addressed",
        },
      },
      {
        criterion: "Revision from evidence",
        levels: {
          excellent: "Each change is traced to a specific response and to the part of the explanation that caused it; revised materials are included, with a re-check question",
          proficient: "Changes are linked to evidence, but some are general, or revised materials are only partly included",
          developing: "Changes are not linked to evidence (\"explain it more clearly\"), or no revision is made",
        },
      },
    ],
    estimatedMinutes: 200,
    stretch: [
      "Deliver the revised explanation to a second learner and compare their explain-back responses with the first learner's",
      "Turn your pack into a one-page guide or documentation page that a newcomer could use without you in the room",
      "Swap packs with another learner on this course and assess each other's work using the rubric",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A developer explains a merge conflict to a new teammate who has just joined from a design role: \"It's simple: when two branches touch the same hunk, git can't auto-resolve, so you fix the markers and commit.\" The teammate says \"OK\" and later deletes a colleague's work while \"fixing the markers\".",
        prompt: "What should the developer have done differently?",
        options: [
          "Sent the teammate the full git documentation on merging as an authoritative reference",
          "Told the teammate to ask a colleague for help whenever a conflict appears, rather than risk explaining it badly",
          "Found out what the teammate knew about shared edits, then introduced each term in turn, checking with a task",
          "Used the same explanation but spoken more slowly",
        ],
        answer: 2,
        feedback: [
          "Reference documentation assumes the very vocabulary the teammate lacked. They might not read it, or might misread it the same way.",
          "This avoids the immediate risk but builds dependence. The teammate will keep needing help and never learn what a conflict is.",
          "This addresses the curse of knowledge. Starting from the teammate's experience and introducing one term at a time, with a check, would most likely have shown that they did not know what the markers meant before they deleted anything.",
          "Speed was not the problem. \"Hunk\", \"auto-resolve\" and \"markers\" would still be undefined, and \"It's simple\" would still discourage questions.",
        ],
        explain: "An expert's one-line summary hides undefined terms and skipped steps. Probing, introducing terms one at a time and checking with a task counters the curse of knowledge.",
      },
      {
        type: "single",
        prompt: "Which is the best core statement of \"an HTTP request\" for a beginner who has used websites but never programmed?",
        options: [
          "A message at the application layer of the network that conforms to the HTTP specification",
          "A message a program sends to a server, saying what it wants done and at which address",
          "What happens when you type a web address into the browser's address bar and press Enter",
          "A message sent by a browser that returns a web page",
        ],
        answer: 1,
        feedback: [
          "Accurate, but the jargon makes it unusable for this learner.",
          "Correct. It captures the essential features (a message from a client to a server, with a kind of request and an address) in words a beginner knows, and it does not tie the concept to browsers or web pages.",
          "This is one example, not a definition. It would leave out requests made by apps and scripts.",
          "This builds in two incidental features (browsers, web pages), which may later stop the learner recognising an API request from a script.",
        ],
        explain: "A core statement names the essential features in the learner's vocabulary, without incidental features that typical examples happen to share.",
      },
      {
        type: "scenario",
        scenario: "A science teacher's worksheet on the water cycle has a diagram with numbers 1 to 8 on it. The explanations of the numbers are printed on the back of the sheet. During the lesson, pupils keep flipping the sheet over and lose track of which stage they are reading about.",
        prompt: "What is the most effective change for next time?",
        options: [
          "Ask pupils to memorise the eight numbered stages before looking at the diagram",
          "Give pupils more time to flip between the two sides of the sheet",
          "Print a short label beside each stage on the diagram itself",
          "Add the missing stages to the diagram to complete the cycle",
        ],
        answer: 2,
        feedback: [
          "This adds a memory task before learning has begun. It increases load and does not explain anything.",
          "More time does not remove the extra work of combining two separate sources; pupils will still lose their place.",
          "This removes the split attention. Pupils can read each stage where it happens and use their working memory for the cycle itself. They are likely to follow the sequence much more easily.",
          "Extra stages add intrinsic load while pupils are already overloaded.",
        ],
        explain: "Information that learners must combine should be together. Integrating labels into the diagram removes extraneous load caused by split attention.",
      },
      {
        type: "multi",
        prompt: "A trainer explains \"a strong password\" using three examples, all long strings of random letters, numbers and symbols. Which incidental features might learners wrongly treat as essential? Select all that apply.",
        options: [
          "That it must look random and be hard to type",
          "That it must contain symbols",
          "That it must not be easy to work out from facts about you",
          "That it must be hard for someone else to guess",
        ],
        answers: [0, 1],
        feedback: [
          "Yes. All three looked random, so learners may not realise that a long passphrase of unrelated words can also be strong.",
          "Yes. Every example had symbols, so learners may think symbols are required, when length and unpredictability matter more. A long passphrase of several random words can be strong without symbols.",
          "No. This is essential. A pet's name or a birthday is weak however it is written, because other people can find it out.",
          "No. This is essential: being hard to guess is what makes a password strong.",
        ],
        explain: "Features shared by every example get treated as essential. Varying them, for example with a long passphrase of ordinary words, shows that length and unpredictability matter, not random-looking characters or symbols.",
      },
      {
        type: "scenario",
        scenario: "A mentor tells new web developers that DNS is \"like a phone book for the internet: you look up a name and get a number\". A learner asks: \"So if a website moves to a new server, is everyone's phone book wrong forever?\"",
        prompt: "What is the best reply?",
        options: [
          "\"Good spot: that's where it breaks. DNS answers are only kept for a set time, then looked up again.\"",
          "\"That's a bit too advanced for now; we'll cover how DNS handles changes properly later in the course.\"",
          "\"Don't take the analogy too literally; it's only meant to give you the general picture.\"",
          "\"Yes: after a move, people can't reach the site until each of them is told the new number.\"",
        ],
        answer: 0,
        feedback: [
          "This names the breaking point and gives the correct idea in plain words: because answers expire, a change spreads as old answers run out. The learner keeps the useful part of the analogy and learns that it has limits, which they will need when debugging.",
          "The learner has reasoned well from the analogy. Postponing the answer leaves a wrong idea in place and discourages that kind of reasoning.",
          "This warns about the analogy without saying where it fails, so the learner does not know whether their inference is right.",
          "This confirms a false inference and may confuse the learner when they later change a DNS record themselves.",
        ],
        explain: "When learners reason from an analogy past its limit, name the breaking point and give the correct idea directly.",
      },
      {
        type: "order",
        prompt: "Put these representations for teaching fractions in the order that follows concreteness fading.",
        items: [
          "Folding and colouring paper strips",
          "A drawn bar split into equal parts",
          "A number line from 0 to 1 marked in equal steps",
          "Written fractions such as 3/4",
        ],
        explain: "Paper strips are concrete. The drawn bar and then the number line are simplified bridges that keep the structure, and the written symbols are the abstract form.",
      },
      {
        type: "scenario",
        scenario: "In a first-year university tutorial, students meet a new type of statistics problem. The tutor says: \"I'm not going to show you how; you'll learn more by working it out.\" After 30 minutes, most students have made no progress, and two have found a method online that they cannot explain.",
        prompt: "What would have worked better for these novices?",
        options: [
          "Show the answer and move on to the next topic",
          "Give each group a different problem, with no chance to copy each other or search for a method online",
          "Study one worked example with reasons, then a completion problem, then a similar problem alone",
          "Give the same problem but double the time",
        ],
        answer: 2,
        feedback: [
          "Students see one answer but learn no method they can reuse on the next problem.",
          "This stops copying but does nothing about the lack of a method, so most groups would still be stuck, and some would still search for one.",
          "This applies the worked-example effect and fading. Students see the method and its reasons, practise part of it, then do it alone. Most are likely to reach the independent problem able to explain their method.",
          "Without a method, extra time mostly means more unproductive searching, and frustration is likely to grow.",
        ],
        explain: "Novices often learn more from worked examples followed by faded practice than from problem solving with no teaching, which can overload working memory.",
      },
      {
        type: "single",
        prompt: "A volunteer cook teaches bread-making with part-finished recipe cards. The second card leaves learners to decide when the dough has been kneaded enough. Most stop far too early, though everything else goes well. What should the cook do?",
        options: [
          "Go back to the first card and teach the whole recipe again, starting from weighing the flour",
          "Hand out a blank card next, so that learners have to think harder about every stage",
          "Move on to baking without any cards, since most of the recipe is already going well",
          "Show again how to test the dough and why, then give another card with that decision left out",
        ],
        answer: 3,
        feedback: [
          "This wastes what learners have already mastered; the evidence points to one step only.",
          "This removes all the support just when learners are struggling with one specific decision.",
          "Learners would carry the error into a whole loaf, where it is harder to tell which step went wrong.",
          "Correct. The sequence has pinpointed one step. Slowing the fading at that step is the most efficient repair.",
        ],
        explain: "Fade on evidence: when learners fail at one newly removed step, revisit and practise that step before removing more support.",
      },
      {
        type: "scenario",
        scenario: "A support team lead demonstrates how to investigate a customer's failed payment. He narrates each click (\"I open the logs, I search for the ID, I open this record\") and finds the cause in four minutes. The new starters can repeat the clicks for that case but are lost when the next failure looks different.",
        prompt: "What should he change?",
        options: [
          "Record a video of the same demonstration for the new starters to replay whenever they need",
          "Write the clicks into a step-by-step checklist",
          "Think aloud about where he looks, what he rules out and how he checks, then hand over the next case",
          "Leave the new starters to investigate the next failure alone",
        ],
        answer: 2,
        feedback: [
          "A replayable video still shows only actions. The new starters could repeat the clicks for that one case but not the reasoning.",
          "A checklist captures the clicks for one kind of failure, not the judgement needed when a failure looks different.",
          "Making the decisions visible gives the new starters reasoning they can apply to a different failure, and letting them direct the next case (\"we do\") lets him correct that reasoning.",
          "Without the reasoning, they would be novices solving a problem unaided, which is slow and frustrating.",
        ],
        explain: "Narrated actions show what to do once. Thinking aloud about choices and checks, followed by a gradual handover, builds reasoning that transfers.",
      },
      {
        type: "fill",
        prompt: "A partly worked example in which the learner fills in the missing steps is called a ____ problem.",
        accept: ["completion", "completion problem", "a completion", "faded", "faded problem", "faded example"],
        explain: "Completion problems, sometimes called faded examples, sit between worked examples and independent problems, and they show exactly which step a learner finds hard.",
      },
      {
        type: "scenario",
        scenario: "After explaining to a new volunteer how the food bank's stock rotation works, you ask: \"Does that all make sense?\" They say \"Yes, totally.\" On their first shift, they put new tins in front of the old ones.",
        prompt: "What check would have caught this before the shift?",
        options: [
          "\"Here are two tins with different dates. Show me where each goes, and why.\"",
          "\"Can you repeat the rotation rule I told you, so I know you've got it right?\"",
          "\"Do you have any questions before your first shift starts?\"",
          "\"Are you sure you understand? It's fine to say if you don't.\"",
        ],
        answer: 0,
        feedback: [
          "This is an apply prompt with real objects. The volunteer has to use the rule, so a wrong model shows up straight away, when it is easy to correct.",
          "They might repeat the rule word for word and still apply it wrongly. Recall is not the same as use.",
          "People often do not know what to ask until they try the task, so silence tells you very little.",
          "This is another yes/no question. Most people would say yes again.",
        ],
        explain: "Explain-back that asks learners to apply the idea to a concrete case gives evidence that yes/no and recall questions cannot.",
      },
      {
        type: "scenario",
        scenario: "A museum volunteer explained that \"an insect is a tiny animal with lots of legs\". In explain-back, several children confidently say that a spider \"is an insect because it's tiny and has lots of legs\".",
        prompt: "What is the best repair?",
        options: [
          "Tell the children kindly that a spider is not an insect, and give them the definition to write down",
          "Accept the answer for today, because the children reasoned well from the rule they were given",
          "Move on to bees and butterflies, where the features that make something an insect are clearer",
          "Put a beetle beside a spider, ask what differs, restate the core and check with a new animal",
        ],
        answer: 3,
        feedback: [
          "The children may accept the correction without changing their model, because their idea follows sensibly from the volunteer's original wording.",
          "Their reasoning is good, but the rule was wrong. Accepting the answer leaves them with a rule that also lets in spiders, mites and centipedes.",
          "More insects that fit the faulty rule will not show the children that it is faulty. Nothing here makes them compare an insect with a spider.",
          "This tests the children's idea on the case that breaks it. Counting legs shows six on the beetle and eight on the spider, so the volunteer can replace the rule with \"an adult insect has six legs and a body in three parts\", drop \"tiny\", and see whether the children can use the new rule on another animal.",
        ],
        explain: "The children's idea follows from the volunteer's own core statement. Repair means testing it against a case it gets wrong, replacing the core statement and re-checking.",
      },
      {
        type: "multi",
        prompt: "Which of these are good explain-back prompts? Select all that apply.",
        options: [
          "\"Explain to someone who missed today why the second year's interest is bigger than the first.\"",
          "\"Before I run this, predict what will be on main after you switch branches.\"",
          "\"Is this shape split into thirds? How do you know?\"",
          "\"Does everyone follow, or should I go through that part again?\"",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Yes. A restate prompt that requires the learner to explain the core idea of compound interest.",
          "Yes. A predict prompt that tests whether the learner's model gives the right result.",
          "Yes. An apply prompt that tests the essential feature (equal parts).",
          "No. This invites a yes or no and gives little evidence.",
        ],
        explain: "Good explain-back prompts ask learners to restate, predict or apply. Yes/no questions mostly produce polite agreement.",
      },
      {
        type: "short",
        prompt: "Describe how you would turn a weak explanation of a concept from your own field into a strong one. Mention at least four techniques from different modules of this course, and say why each helps.",
        modelAnswer: "Take weather versus climate, for members of a school geography club. First, I would probe what they already know (\"What was the weather like last week, and what are winters usually like here?\") and write a core statement: weather is the state of the air at a particular time and place; climate is the usual pattern of weather in a place over a long period, usually decades. I would build an example set with near misses, such as \"this winter was unusually cold\" (still weather, even though it covers a season) next to \"winters here are usually mild\" (climate). I would show a worked example of sorting statements with a reason for each decision, then fade it into completion problems where the club members give the reasons. Finally, I would ask an apply question (\"Does one cold week in July show that the climate has changed? Why?\") and use their answers to revise my explanation, for example if several think a single cold spell can disprove a long-term trend.",
        keyPoints: [
          "Starts from the learner's prior knowledge and a clear core statement (Module 1)",
          "Uses varied examples, near misses, an analogy with stated limits, or concreteness fading (Module 2)",
          "Uses a worked example with reasons, fading or thinking aloud (Module 3)",
          "Checks with explain-back and revises the explanation from the evidence (Module 4)",
        ],
      },
    ],
  },
};
