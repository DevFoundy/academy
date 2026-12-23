export default {
  id: "interactive-tutorial-authoring",
  version: 1,
  status: "published",
  code: "DFA-0765",
  track: "Instructional Design",
  school: "education",
  level: "intermediate",
  title: "Interactive Tutorial Authoring",
  subtitle: "Design interactions, feedback and logic that make learners think",
  summary:
    "Design self-paced interactive tutorials in which every interaction does learning work: choose interaction types by outcome, use worked examples and fading, write feedback that teaches, build the logic, make it accessible and test it with real learners.",
  description: `Many self-paced tutorials ask learners to click "next" forty times, drag a few labels and pass a quiz. Clicking is not the same as thinking. This course teaches you to design interactive tutorials in which each interaction exists because it makes learners do something that builds the outcome.

You will use Chi's ICAP framework to judge what kind of engagement an interaction invites, use worked examples, completion problems and self-explanation prompts to guide novices, and fade that guidance as learners improve. You will choose between multiple choice, matching, sequencing, hotspots, fill-in, simulations, branching and free response by asking what each outcome demands, and write feedback that responds to the specific misconception behind each wrong answer.

The second half is practical. You will describe tutorial logic in terms of state, variables, conditions, triggers and attempt counts, and write small JavaScript functions that implement it; if you are new to code, [JavaScript Fundamentals](#/course/javascript-fundamentals) is good optional preparation. You will make interactions keyboard operable, announce feedback to screen readers, give alternatives to dragging and timing, and avoid relying on colour. Finally, you will prototype on paper, run think-aloud tests and iterate. The capstone is a working 15 to 25 minute tutorial for a fictional organisation, with its design rationale, feedback scripts, accessibility notes and test results.`,
  audience:
    "Instructional designers, e-learning developers, teachers and trainers who already write outcomes and storyboards and now want to build self-paced interactive tutorials that teach rather than just click through.",
  updated: "2026-12",
  tags: [
    "instructional design",
    "e-learning",
    "interactive tutorials",
    "icap",
    "worked examples",
    "faded guidance",
    "feedback design",
    "interaction design",
    "branching",
    "accessibility",
    "wcag",
    "usability testing",
    "think-aloud",
    "javascript",
    "h5p",
  ],
  skills: [
    "Judge the engagement an interaction invites using the ICAP framework",
    "Sequence worked examples, completion problems and self-explanation prompts, and fade them",
    "Choose interaction types that match the performance an outcome describes",
    "Write verification, elaborated and misconception-specific feedback",
    "Specify and code tutorial logic with state, conditions, triggers and attempt counts",
    "Build keyboard-operable, screen-reader-friendly interactions with alternatives to dragging and timing",
    "Prototype tutorials and run think-aloud tests that lead to evidence-based revisions",
  ],
  objectives: [
    "Classify tutorial interactions as passive, active, constructive or interactive and redesign decorative interactions so they require constructive responses",
    "Design a sequence of worked examples, completion problems and independent problems that fades guidance as learner performance improves",
    "Select an interaction type for each outcome and justify the choice in terms of the performance, the trade-offs and the cost of building it",
    "Write feedback for every option of a question that names the likely misconception and explains how to correct it",
    "Specify tutorial behaviour as state, variables, conditions and triggers, and implement it in short JavaScript functions that pass given tests",
    "Evaluate an interactive tutorial against named WCAG 2.2 success criteria for keyboard use, status messages, dragging, timing and colour, and propose fixes",
    "Plan and run a think-aloud test of a tutorial prototype, log the issues by severity and revise the design from the evidence",
  ],
  prerequisites: {
    courses: ["writing-measurable-learning-outcomes", "aligning-practice-and-assessment", "lesson-storyboarding"],
    knowledge: [
      "Able to write measurable learning outcomes and a simple storyboard",
      "Familiar with at least one e-learning authoring tool, learning platform or web page editor, as a user",
      "Reading basic JavaScript helps with the four code exercises in modules 4 and 5; each is an optional coding route with step-by-step hints and a read-and-annotate alternative, and the JavaScript Fundamentals course is good optional preparation",
    ],
  },
  resources: [
    { title: "Chi & Wylie (2014): The ICAP framework (Educational Psychologist)", url: "https://doi.org/10.1080/00461520.2014.965823", note: "The original statement of ICAP and the review behind I > C > A > P" },
    { title: "Chi et al. (1989): Self-explanations (Cognitive Science)", url: "https://doi.org/10.1207/s15516709cog1302_1", note: "The original self-explanation study with worked physics examples" },
    { title: "Sweller & Cooper (1985): Worked examples as a substitute for problem solving (Cognition and Instruction)", url: "https://doi.org/10.1207/s1532690xci0201_3", note: "An early demonstration of the worked-example effect, in algebra" },
    { title: "Renkl & Atkinson (2003): From example study to problem solving (Educational Psychologist)", url: "https://doi.org/10.1207/S15326985EP3801_3", note: "Review of fading worked-out steps, including backward fading" },
    { title: "Kalyuga et al. (2003): The expertise reversal effect (Educational Psychologist)", url: "https://doi.org/10.1207/S15326985EP3801_4", note: "Review of evidence that guidance for novices can hinder more expert learners" },
    { title: "Shute (2008): Focus on formative feedback (Review of Educational Research)", url: "https://doi.org/10.3102/0034654307313795", note: "Review of research on feedback types, timing and complexity" },
    { title: "Michelene Chi (Wikipedia)", url: "https://en.wikipedia.org/wiki/Michelene_Chi", note: "Background on Chi's research, including self-explanation and the ICAP framework" },
    { title: "Worked-example effect (Wikipedia)", url: "https://en.wikipedia.org/wiki/Worked-example_effect", note: "Summary of the worked-example effect and related cognitive load research" },
    { title: "Web Content Accessibility Guidelines (WCAG) 2.2", url: "https://www.w3.org/TR/WCAG22/", note: "The W3C standard, with every success criterion cited in module 6" },
    { title: "Understanding SC 2.5.7 Dragging Movements", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html", note: "W3C explanation of single-pointer alternatives to dragging" },
    { title: "ARIA Authoring Practices Guide", url: "https://www.w3.org/WAI/ARIA/apg/", note: "W3C patterns for keyboard behaviour and roles in custom widgets" },
    { title: "Thinking Aloud: The #1 Usability Tool (Nielsen Norman Group)", url: "https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/", note: "A practical introduction to think-aloud testing" },
    { title: "H5P", url: "https://h5p.org/", note: "An open-source library of interactive content types, referred to in module 7" },
    { title: "JavaScript Guide (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", note: "Reference for the code exercises in modules 4 and 5" },
  ],
  glossary: [
    { term: "Decorative interactivity", definition: "Clicks, reveals or animations that make learners act physically but do not require them to think about the content in a way the outcome needs." },
    { term: "ICAP framework", definition: "Michelene Chi's framework that sorts learning activities by the learner's overt behaviour into Passive, Active, Constructive and Interactive modes, with the hypothesis that learning tends to increase from Passive to Interactive." },
    { term: "Constructive engagement", definition: "In ICAP, activity in which learners generate something that goes beyond the presented material, such as an explanation, a prediction or a comparison." },
    { term: "Worked example", definition: "A problem shown together with its complete step-by-step solution, used to demonstrate how an expert solves it." },
    { term: "Worked-example effect", definition: "The finding from cognitive load research that novices often learn more from studying worked examples than from solving the equivalent problems unaided." },
    { term: "Completion problem", definition: "A partly worked example in which the learner completes the missing steps." },
    { term: "Fading", definition: "Gradually removing worked steps or other support as the learner becomes more capable, until they solve problems unaided." },
    { term: "Self-explanation prompt", definition: "A question that asks learners to explain to themselves why a step or answer is right, for example \"Why does the weight go first in this calculation?\"" },
    { term: "Expertise reversal effect", definition: "The finding that guidance which helps novices can become redundant, and even harmful, for learners who already have more expertise." },
    { term: "Verification feedback", definition: "Feedback that tells learners only whether their response was right or wrong." },
    { term: "Elaborated feedback", definition: "Feedback that adds an explanation, a hint, a worked step or a pointer to what to review, beyond right or wrong." },
    { term: "Misconception", definition: "A mistaken belief or rule that learners hold consistently and that produces predictable wrong answers." },
    { term: "State", definition: "Everything a tutorial remembers at a given moment, such as the current step, answers given, attempts used and items completed." },
    { term: "Variable", definition: "A named piece of state whose value can change, such as attempts or score." },
    { term: "Trigger", definition: "An event that causes the tutorial to act, such as a learner clicking Check, reaching a screen or running out of attempts." },
    { term: "Branching", definition: "Tutorial logic that sends learners to different screens or content depending on their responses or state." },
    { term: "Hotspot", definition: "An interaction in which the learner selects a region of an image or interface, such as a control on a device panel." },
    { term: "Focus order", definition: "The order in which interactive elements receive keyboard focus as the user presses Tab." },
    { term: "Live region", definition: "A part of a web page marked, for example with role=\"status\", so that screen readers announce changes to it without moving focus." },
    { term: "Think-aloud protocol", definition: "A testing method in which participants say what they are thinking while they use a product or tutorial." },
    { term: "Prototype fidelity", definition: "How closely a prototype resembles the finished product in appearance and behaviour, from paper sketches to working builds." },
    { term: "Severity rating", definition: "A judgement of how seriously a problem found in testing affects learners, used to prioritise fixes." },
  ],
  modules: [
    {
      id: "interactivity-with-a-purpose",
      title: "Interactivity with a purpose",
      summary: "Tell purposeful interactions from decorative clicking, judge engagement with Chi's ICAP framework, and derive interactions from outcomes.",
      lessons: [
        {
          id: "purposeful-vs-decorative",
          title: "Purposeful interactivity versus decorative clicking",
          objectives: [
            "Distinguish purposeful interactions from decorative ones in an existing tutorial",
            "Apply the \"what must the learner think about?\" test to an interaction",
            "Redesign a decorative interaction so that it requires a decision linked to the outcome",
          ],
          body: `Interactivity is often counted rather than designed. A sponsor asks for "something interactive", and the tutorial fills up with click-to-reveal panels, flip cards and spinning wheels. Learners are certainly busy. The question is whether they are thinking about anything that matters.

## Physical activity is not mental activity

An interaction has two parts: what the learner's hand does and what the learner's head does. Clicking a tab to reveal the next paragraph is physical activity with almost no mental demand; the learner would have read the same text if it had simply been on the screen. Choosing which of three expense receipts breaks the company policy is mental activity: the learner has to retrieve the rule, apply it and commit to an answer.

A **purposeful interaction** makes learners do some of the thinking the outcome requires. A **decorative interaction** adds clicks, movement or novelty without adding that thinking. Decorative elements are not always harmful, but they cost build time, add steps and can distract from the content. In cognitive load terms, which you met in [Lesson Storyboarding](#/course/lesson-storyboarding), they add extraneous load: effort spent on things that do not help learning.

## The thinking test

For any interaction in a storyboard, ask three questions:

| Question | Purposeful answer | Decorative answer |
|---|---|---|
| What must the learner think about to respond? | A rule, a concept, a step or a judgement from the outcome | Nothing beyond finding the button |
| Could the learner get it right without the content? | No | Yes, by clicking everything |
| What would we learn from the response? | Whether they can do part of the outcome | Only that they clicked |

## Worked example: an expense-claims app tutorial

:::example Redesigning three screens
A software company is building a tutorial for **Clearclaim**, a fictional expense-claims app. The outcome is: "Submit an expense claim that meets the travel policy, with the correct category and receipt."

The draft storyboard has three interactions.

1. **Click each of the five icons to learn about expense categories.** Each click reveals a paragraph. *Thinking test:* learners only need to find the icons. *Redesign:* show four real receipts (a train ticket, a hotel bill, a client lunch, a taxi) and ask learners to choose the category for each. Feedback explains the rule behind each category.
2. **Drag the app's logo into the circle to begin.** *Thinking test:* no content at all. *Redesign:* remove it and replace it with a Start button.
3. **Flip cards showing the three policy limits.** *Thinking test:* learners read the card backs. *Redesign:* present a draft claim for a hotel night that exceeds the limit and ask, "Can this claim be submitted as it stands? What would you change?" Learners must apply the limit, not just read it.

The redesigned tutorial has the same number of interactions but every one now gives evidence about part of the outcome.
:::

## Misconception: "More interactions means a more engaging tutorial"

It is tempting to measure interactivity by counting clicks per screen. Learners do not experience clicks as engagement for long; repeated click-to-reveal quickly becomes a chore, and learners start clicking through without reading. What holds attention is a reason to think: a problem to solve, a prediction to check, a decision with a consequence. One well-designed decision can do more than ten reveals. When a sponsor asks for "more interactivity", it is worth asking what they hope it will achieve, then offering decisions and practice rather than more clicks.

## In practice

Designers apply the thinking test during storyboard review, often as a column in the storyboard table ("What does the learner have to think about here?"). Reviewers flag any interaction whose answer is "nothing" and either remove it or redesign it as a decision. Click-to-reveal still has honest uses: it can hide a hint until a learner asks for it, or let learners check their own prediction before seeing the answer. In both cases the click follows thinking, rather than replacing it.`,
          keyTerms: [
            { term: "Purposeful interaction", definition: "An interaction that requires learners to do some of the thinking the outcome demands." },
            { term: "Decorative interaction", definition: "An interaction that adds clicks, movement or novelty without adding thinking related to the outcome." },
            { term: "Thinking test", definition: "Asking what the learner must think about to respond, whether they could succeed without the content, and what the response tells you." },
          ],
          exercise: {
            type: "classify",
            title: "Purposeful or decorative?",
            prompt: "Sort each interaction from draft tutorials by whether it makes learners think about the content the outcome needs.",
            categories: ["Purposeful", "Decorative"],
            items: [
              { text: "Click each of six tabs to reveal a paragraph about the company's history", category: "Decorative" },
              { text: "Drag a mascot across the screen to unlock the next section", category: "Decorative" },
              { text: "Spin a wheel that picks which fact to show next", category: "Decorative" },
              { text: "Click a play button to watch an animation of the logo", category: "Decorative" },
              { text: "Choose which of four receipts breaks the travel policy, then see why", category: "Purposeful" },
              { text: "Predict what the spreadsheet will show after a formula is copied down, then reveal the result", category: "Purposeful" },
              { text: "Select the control you would press first to stop the machine safely", category: "Purposeful" },
              { text: "Type a one-sentence explanation of why the second step comes before the third", category: "Purposeful" },
            ],
            explain:
              "Purposeful interactions require learners to retrieve, apply or explain something the outcome needs, and their responses tell you something about their learning. Decorative interactions can be completed without thinking about the content at all.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A sponsor reviews your tutorial on safe chemical storage and says: \"It feels a bit static. Can we add some click-to-reveal panels to make it more interactive?\"",
              prompt: "What is the best response?",
              options: [
                "Add the panels as requested, one on each screen, revealing the storage rules a section at a time.",
                "Ask what they hope to achieve, then offer decisions, such as which two chemicals to store apart.",
                "Add a quiz question after each screen asking learners to repeat the rule just shown.",
                "Add animations to every screen instead of panels, such as chemicals sliding onto the correct shelves.",
              ],
              answer: 1,
              feedback: [
                "Click-to-reveal adds clicks, not thinking, so it is unlikely to fix the real concern.",
                "Correct: decisions about the content address the wish for engagement and give evidence of learning.",
                "Repeating a rule just read checks short-term recall, not the storage decisions people make at work.",
                "Movement without a learning purpose is another form of decoration and can distract.",
              ],
              explain: "Respond to requests for interactivity with interactions that require thinking about the outcome, not with extra clicks.",
            },
            {
              type: "single",
              prompt: "Which question best reveals whether an interaction is decorative?",
              options: [
                "Does the learner have to click or type something before moving on?",
                "Does it use animation, sound or video to hold the learner's attention on the screen?",
                "Could a learner complete it correctly without knowing any of the content?",
                "Does the same kind of interaction appear on every screen of the tutorial?",
              ],
              answer: 2,
              feedback: [
                "A required click can still be decorative if it can be done without knowing the content.",
                "Animation can serve a purpose or decorate; it does not decide the question.",
                "Correct: if the content is not needed to succeed, the interaction is not doing learning work.",
                "Frequency says nothing about purpose.",
              ],
              explain: "An interaction that can be completed without the content gives learners nothing to think about and gives you no evidence.",
            },
          ],
          takeaways: [
            "An interaction has a physical part and a mental part; only the mental part builds the outcome.",
            "Use the thinking test: what must the learner think about, could they succeed without the content, and what does the response tell you?",
            "One well-designed decision usually does more than many reveals; redesign decoration as decisions or remove it.",
          ],
        },
        {
          id: "icap-framework",
          title: "The ICAP framework: four modes of engagement",
          objectives: [
            "Classify learning activities as Passive, Active, Constructive or Interactive using their overt behaviours",
            "Explain the ICAP hypothesis and why it is stated as a hypothesis rather than a guarantee",
            "Redesign a tutorial activity to move it from Active to Constructive engagement",
          ],
          body: `The thinking test from the last lesson asks whether an interaction makes learners think. Michelene Chi and Ruth Wylie's **ICAP framework** (Chi & Wylie, 2014) gives that question more structure. It sorts learning activities into four modes by what learners visibly do, and predicts how deeply each mode engages them.

## The four modes

ICAP classifies activity by the learner's **overt behaviour**: something you could see or inspect. The behaviour is treated as a sign of the cognitive processes going on underneath.

| Mode | What the learner does | Examples in a tutorial | Underlying process |
|---|---|---|---|
| Passive | Receives information without doing anything else with it | Watching a video, reading a screen | Storing information in isolation |
| Active | Physically manipulates the material | Pausing and replaying, highlighting, copying a step, selecting from options that are given | Paying attention and linking new information to what is already known |
| Constructive | Generates output that goes beyond what was presented | Explaining why a step works, predicting a result, comparing two cases, drawing a diagram | Inferring and creating new knowledge |
| Interactive | Co-constructs with a partner, both contributing constructively | Two learners debating which solution is better, each building on the other's reasoning | Building knowledge together through dialogue |

Choosing an answer from a list is Active, because the learner generates nothing. To reach Constructive, learners must also produce something of their own, such as the reason for their choice.

## The ICAP hypothesis

Chi and Wylie proposed that learning tends to increase from Passive to Active to Constructive to Interactive, written **I > C > A > P**. They supported this with a review of studies that compared activities across modes. It is best treated as a framework and a working hypothesis: a useful way to predict which design is likely to engage learners more deeply, not a law that guarantees a particular result. Many things also matter, including the quality of the content and whether the learners have the knowledge they need to generate anything useful.

Two details are easy to miss. First, the modes are about what learners actually do, not what the designer intends. A "reflect on this" box that learners skip is Passive. Second, the Interactive mode needs both partners to contribute constructive ideas. Taking turns to read answers aloud is not Interactive.

## Case study: a first-year statistics tutorial

:::example Moving one screen up the ICAP modes
A university's first-year statistics module has a tutorial screen on the median. The outcome is: "Choose between the mean and the median to summarise a data set, and justify the choice."

- **Passive version.** A short video explains that the median resists outliers.
- **Active version.** Learners drag a slider to add a very large value to a data set and watch the mean and median update. They are manipulating something, but the screen does the thinking for them.
- **Constructive version.** Before moving the slider, learners predict which average will change more and type one sentence explaining why. Then they move the slider and compare the result with their prediction.
- **Interactive version.** In the weekly seminar, pairs receive two data sets (house prices in a town, and test scores in a class), argue for the better average for each, and must agree a justification that uses both partners' points.

The tutorial itself reaches Constructive. The seminar adds Interactive. Both are linked to the same outcome.
:::

## Watch out for: "Every click in an e-learning module is interactive"

In everyday e-learning language, anything the learner clicks is called an "interaction". In ICAP, "Interactive" has a narrow meaning: dialogue in which both partners contribute constructive ideas and take turns. The partner is usually a person, but Chi and Wylie also allow a computer agent that responds to the content of what the learner says. A learner clicking through a self-paced tutorial alone is usually Active, and reaches Constructive only when they generate something new, such as a prediction or an explanation. A software response to a click is not a partner contributing ideas. So a realistic aim for most self-paced tutorial screens is Constructive; Interactive engagement usually comes from pairing the tutorial with discussion, peer review or a live session.

## On real projects

Designers use ICAP as a quick audit. List each activity in a tutorial, write the mode it actually produces, and look for long runs of Passive and Active. Then choose a few places, usually where the outcome is hardest, to add a constructive prompt: predict, explain, compare or generate an example. ICAP is also a useful shared language with subject experts, because "Can we make this constructive?" is a clearer request than "Can we make this more engaging?"`,
          keyTerms: [
            { term: "ICAP framework", definition: "Chi and Wylie's classification of learning activities into Passive, Active, Constructive and Interactive modes by overt behaviour." },
            { term: "Overt behaviour", definition: "What a learner visibly does, used in ICAP as a sign of the underlying cognitive processes." },
            { term: "Constructive mode", definition: "Generating output that goes beyond what was presented, such as an explanation or prediction." },
            { term: "Interactive mode", definition: "Co-constructing understanding with a partner (usually a person, or a computer agent that responds to what the learner says), with both contributing constructive ideas." },
          ],
          exercise: {
            type: "classify",
            title: "Which ICAP mode?",
            prompt: "Sort each activity by the engagement mode it produces when learners actually do it.",
            categories: ["Passive", "Active", "Constructive", "Interactive"],
            items: [
              { text: "Watching a narrated animation of how a vaccine is stored", category: "Passive" },
              { text: "Reading a policy summary on screen", category: "Passive" },
              { text: "Highlighting the key sentence in each paragraph", category: "Active" },
              { text: "Rewinding a demonstration video to watch a step again", category: "Active" },
              { text: "Predicting what a formula will return before running it, and explaining why", category: "Constructive" },
              { text: "Writing your own example of a phishing message that uses urgency", category: "Constructive" },
              { text: "Two trainees agreeing a joint diagnosis, each challenging and extending the other's reasoning", category: "Interactive" },
              { text: "A pair debating which of two lesson plans better fits an outcome and reaching a shared justification", category: "Interactive" },
            ],
            explain:
              "Passive is receiving. Active is manipulating the given material. Constructive is generating something beyond what was given. Interactive is dialogue where both partners contribute constructive ideas and build on each other's.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A tutorial screen shows a diagram of a heat pump. Learners drag five labels onto the correct parts. The labels use exactly the same words as the narration they just heard.",
              prompt: "Which ICAP mode does this most likely produce, and how could you move it up?",
              options: [
                "Interactive, because the learner interacts with the screen and the software responds; no change is needed.",
                "Passive, because the labels are given to learners; add a narrated video to explain each part in more detail.",
                "Constructive, because the learner decides where each label goes; no change is needed to the activity.",
                "Active, because learners manipulate given material; ask them to predict and explain how heat moves at each part.",
              ],
              answer: 3,
              feedback: [
                "In ICAP, Interactive means dialogue with a partner, not interaction with software.",
                "Learners are manipulating material, which is Active, and a video would move it down to Passive.",
                "Matching labels that repeat the narration does not require generating anything new.",
                "Correct: placing given labels is manipulation; predicting and explaining generates new output, which is Constructive.",
              ],
              explain: "Manipulating given material is Active. To reach Constructive, learners must generate something beyond what they were shown.",
            },
            {
              type: "single",
              prompt: "Which statement describes the ICAP hypothesis most accurately?",
              options: [
                "Learning tends to rise from Passive to Interactive; it is a hypothesis to guide design, not a guarantee.",
                "Interactive activities produce more learning than other modes, whatever the content or the learners.",
                "Learners should be sorted into Passive, Active, Constructive and Interactive types and taught accordingly.",
                "The more clicks and responses an activity needs, the higher its ICAP mode and the more learning it will produce.",
              ],
              answer: 0,
              feedback: [
                "Correct: Chi and Wylie proposed I > C > A > P as a hypothesis supported by a review of studies.",
                "This drops the \"tends to\": ICAP is a hypothesis, and content quality and prior knowledge also matter.",
                "ICAP classifies activities, not learners.",
                "Clicks are physical activity; ICAP is about the kind of engagement, not the number of actions.",
              ],
              explain: "ICAP predicts that deeper modes tend to produce more learning, but it is a framework and hypothesis, not a guarantee.",
            },
          ],
          takeaways: [
            "ICAP sorts activities by overt behaviour: Passive receives, Active manipulates, Constructive generates, Interactive co-constructs with a partner.",
            "The I > C > A > P ordering is a hypothesis about engagement, useful for design decisions but not a guarantee.",
            "Most self-paced tutorial screens can realistically aim for Constructive; Interactive engagement usually needs another person, or a dialogue agent that responds to the content of the learner's ideas.",
          ],
          resources: [
            { title: "Chi & Wylie (2014): The ICAP framework (Educational Psychologist)", url: "https://doi.org/10.1080/00461520.2014.965823", note: "The original statement of ICAP and the review behind I > C > A > P" },
            { title: "Michelene Chi (Wikipedia)", url: "https://en.wikipedia.org/wiki/Michelene_Chi", note: "Background on Chi's work, including ICAP" },
            { title: "Active learning (Wikipedia)", url: "https://en.wikipedia.org/wiki/Active_learning", note: "Wider context on active learning approaches" },
          ],
        },
        {
          id: "from-outcome-to-interaction",
          title: "From outcome to interaction",
          objectives: [
            "Derive the learner's decision or action for a tutorial interaction from a measurable outcome",
            "Complete an interaction design brief that records the outcome, ICAP target, interaction, evidence and feedback plan",
            "Reject interactions that test a different performance from the one the outcome describes",
          ],
          body: `The first two lessons gave you tests for an interaction once it exists. This lesson works the other way: it starts from the outcome and designs the interaction to fit it. That way purposeful interactivity becomes the default, not the result of a clean-up.

## Start from the performance

You wrote measurable outcomes in [Writing Measurable Learning Outcomes](#/course/writing-measurable-learning-outcomes), and in [Aligning Practice and Assessment](#/course/aligning-practice-and-assessment) you matched practice and assessment to them. In brief: the verb and the conditions in an outcome describe a performance, and practice should rehearse that performance as closely as the setting allows. An interaction is simply practice that a tutorial can run and respond to.

So the first design question is not "Which interaction type shall I use?" It is "What does the learner have to decide, produce or do to show this outcome?" The interaction type comes later and is the subject of module 3.

## The interaction design brief

A short brief per interaction keeps the reasoning visible to sponsors, developers and reviewers. Fill in one row for each interaction in the storyboard.

| Field | What to write |
|---|---|
| Outcome | The lesson outcome this interaction serves, copied exactly |
| Learner decision or action | What the learner must decide, produce or do, in one sentence |
| ICAP target | The mode you are aiming for, usually Constructive |
| Interaction | A first idea of the interaction and its content |
| Evidence | What a correct and an incorrect response would tell you |
| Feedback plan | What learners will see after a correct response and after each likely error |
| Support | Any worked example, hint or prompt that comes before or after |

## Worked example: a council customer service tutorial

:::example One outcome, one brief
A local council is training new customer service advisers to book bulky waste collections. One lesson outcome is: "Given a caller's description of their items, decide which items the bulky waste service can collect, naming the rule for any refusal."

| Field | Draft |
|---|---|
| Outcome | Given a caller's description of their items, decide which items the bulky waste service can collect, naming the rule for any refusal |
| Learner decision or action | Read a short caller transcript and decide, item by item, collect or refuse, explaining the rule behind each refusal |
| ICAP target | Constructive: learners apply rules to new cases and name the reason |
| Interaction | Three transcripts, each listing four or five items; for each item the learner chooses Collect or Refuse, and for each Refuse types one sentence naming the rule and why it applies |
| Evidence | A wrong Collect shows the learner missed an exclusion; a right refusal with the wrong rule in the typed sentence shows a guess or a confused rule. The tutorial does not mark the sentence: the learner compares it with the model reason, or a trainer reviews it |
| Feedback plan | After each typed sentence, show a model reason to compare it with; for a wrong Collect, quote the exclusion and point to where it appears in the service guide |
| Support | One worked transcript first, showing an experienced adviser's reasoning aloud |

The designer first considered a drag-and-drop of item pictures into two bins. The brief showed the problem: advisers never see pictures, they hear descriptions, and the outcome requires naming the rule. The transcript version is closer to the real performance.
:::

## Misconception: "If it covers the topic, it practises the outcome"

An interaction can be about the right topic and still practise the wrong performance. A matching exercise that pairs rule names with their definitions is about bulky waste rules, but the outcome asks advisers to apply the rules to callers' descriptions. Learners could match every definition and still refuse the wrong items on a real call. Check the verb and the conditions, not just the topic: does the interaction ask learners to do what the outcome says, with similar information to work from?

## In practice

Designers often add the brief's fields as extra columns in the storyboard, so that each interaction carries its outcome, ICAP target and feedback plan through review and build. Developers use the evidence and feedback columns to write the logic, and reviewers use the outcome column to check alignment. When the evidence column is hard to fill, treat that as a warning: the interaction may not tell you anything useful about the learner.`,
          keyTerms: [
            { term: "Interaction design brief", definition: "A short record for one interaction linking the outcome, learner decision, ICAP target, interaction idea, evidence, feedback plan and support." },
            { term: "Learner decision", definition: "What the learner must decide, produce or do to respond to an interaction." },
          ],
          exercise: {
            type: "reflect",
            title: "Write an interaction design brief",
            prompt: `Choose one measurable outcome from a course you know or are designing. Copy the interaction design brief template from this lesson and complete every field for one interaction that serves the outcome.

Then answer: what alternative interaction did you reject, and which field of the brief showed it was weaker?`,
            guidance: `A strong answer:

- **Outcome:** is copied exactly and is measurable, with an observable verb and a condition.
- **Learner decision or action:** describes the same performance as the outcome's verb, with similar information to work from, not just the same topic.
- **ICAP target:** names a realistic mode, usually Constructive for a self-paced screen, and the interaction idea actually produces it (learners generate, predict or explain, not only select).
- **Evidence:** says what both a correct and an incorrect response would reveal, ideally distinguishing at least two kinds of error.
- **Feedback plan:** covers the correct response and each likely error, naming the rule or reason rather than just "Incorrect".
- **Support:** places a worked example or hint where novices are likely to need it.
- **Rejected alternative:** names a plausible alternative, such as matching definitions, and explains, with reference to a field such as Evidence or Learner decision, why it practised a different performance.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "An outcome reads: \"Given a customer's account history, calculate the correct refund for an overcharged bill.\" The draft interaction asks learners to match five refund terms to their definitions.",
              prompt: "What is the main problem with the interaction?",
              options: [
                "Matching interactions are never suitable in tutorials, so it should be replaced with free response.",
                "It has too few items; it needs at least ten pairs to give learners enough practice.",
                "It is on the right topic but practises recognising definitions, not calculating a refund.",
                "It should be a video, because calculations are best demonstrated rather than practised.",
              ],
              answer: 2,
              feedback: [
                "Matching suits some outcomes, such as linking terms to meanings; the problem here is fit.",
                "More pairs would not change the performance being practised.",
                "Correct: the outcome's verb and condition describe a calculation from an account history, so the interaction should require one.",
                "A demonstration could come first as a worked example, but learners still need to practise the calculation.",
              ],
              explain: "Check the verb and conditions of the outcome. An interaction on the right topic can still practise the wrong performance.",
            },
            {
              type: "multi",
              prompt: "Which fields of the interaction design brief help you check that an interaction will tell you something useful about the learner? Select all that apply.",
              options: [
                "Support, where you place worked examples and hints",
                "Evidence",
                "ICAP target",
                "Feedback plan",
              ],
              answers: [1, 3],
              feedback: [
                "No: support helps learners succeed, but it does not say what their responses reveal.",
                "Yes: it states what correct and incorrect responses reveal.",
                "No: it states the engagement you aim for, not what a response would tell you.",
                "Yes: planning feedback for each likely error forces you to predict what errors mean.",
              ],
              explain: "The evidence and feedback fields force you to predict what correct and incorrect responses would mean.",
            },
          ],
          takeaways: [
            "Design interactions from the outcome: first ask what the learner must decide, produce or do.",
            "The interaction design brief links outcome, decision, ICAP target, evidence, feedback and support for each interaction.",
            "An interaction on the right topic can still practise the wrong performance; check the verb and conditions.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "In a tutorial on reading payslips, which interaction is purposeful?",
            options: [
              "Click each section of a payslip in turn to reveal a short description of what it shows",
              "Watch an animated payslip assemble itself, section by section, with narration",
              "Drag each payslip heading onto the identical heading shown on a sample payslip",
              "Find why the tax code on a payslip does not match the employee's letter",
            ],
            answer: 3,
            feedback: [
              "Learners only need to find the sections; the reveal does the thinking for them.",
              "Watching is Passive, and the animation adds movement rather than thinking.",
              "Matching identical words needs no understanding of what the payslip shows.",
              "Correct: learners must compare information and apply a rule, which is the kind of thinking reading a payslip requires.",
            ],
            explain: "A purposeful interaction requires thinking about the content the outcome needs; learners could not succeed without it.",
          },
          {
            type: "multi",
            prompt: "Which activities are Constructive in ICAP terms? Select all that apply.",
            options: [
              "Copying the definition of a conflict of interest into your notes",
              "Writing your own example of a conflict of interest at work",
              "Highlighting the key phrase in the policy's definition",
              "Explaining why one of two declarations is acceptable and the other is not",
            ],
            answers: [1, 3],
            feedback: [
              "No: copying given text is manipulation, which is Active.",
              "Yes: generating a new example goes beyond what was presented.",
              "No: highlighting given material is Active.",
              "Yes: comparing and explaining generates new reasoning.",
            ],
            explain: "Constructive activities generate something new, such as examples, explanations, comparisons or predictions; copying and highlighting are Active.",
          },
          {
            type: "scenario",
            scenario:
              "Your colleague says their self-paced tutorial is \"fully Interactive in ICAP terms\" because learners click a response on every screen and the software replies.",
            prompt: "What is the most accurate reply?",
            options: [
              "Agreed: any two-way exchange with software counts as Interactive, because the software responds to every action.",
              "Not in ICAP terms: Interactive means building ideas with a partner; solo clicking is usually Active or Constructive.",
              "It cannot be Interactive because it has no video; adding video would make it Interactive in ICAP terms.",
              "It is Passive, because all self-paced tutorials are Passive whatever learners are asked to do.",
            ],
            answer: 1,
            feedback: [
              "ICAP's Interactive mode requires dialogue in which both partners contribute constructively.",
              "Correct: the everyday e-learning meaning of \"interactive\" is much broader than ICAP's.",
              "Video is Passive; it has nothing to do with reaching the Interactive mode.",
              "Self-paced tutorials can produce Active or Constructive engagement, depending on what learners do.",
            ],
            explain: "ICAP's Interactive mode is dialogue with a partner; a solo learner clicking responses is usually Active or Constructive.",
          },
          {
            type: "order",
            prompt: "Put these steps for designing a tutorial interaction in a sensible order.",
            items: [
              "Copy the lesson outcome the interaction will serve",
              "Write what the learner must decide, produce or do",
              "Choose the ICAP mode to aim for",
              "Sketch the interaction and its content",
              "Note what correct and incorrect responses would reveal and plan the feedback",
            ],
            explain: "Start from the outcome and the learner's performance, set an engagement target, then design the interaction and plan the evidence and feedback it produces.",
          },
          {
            type: "fill",
            prompt: "Clicks, reveals and animations that make learners act physically but add no thinking related to the outcome are called ____ interactivity.",
            accept: ["decorative", "decorative interactivity"],
            explain: "Decorative interactivity adds clicks or novelty without the thinking the outcome requires.",
          },
          {
            type: "short",
            prompt: "A tutorial for new bar staff shows a video about checking ID, then asks learners to click \"I have watched the video\". Redesign the interaction so that it is at least Constructive, and say in one sentence what evidence your version produces.",
            modelAnswer:
              "Show three short customer descriptions with images of their ID cards and ask learners to decide whether to serve each one and type the reason, for example \"expired card\" or \"date of birth makes them 17\". Their decisions and reasons show whether they can apply the ID rules, and which rule they misapply when they are wrong.",
            keyPoints: [
              "Replaces the confirmation click with a decision about realistic cases",
              "Requires learners to generate a reason or explanation, not just click",
              "States what the responses would reveal about the learner's ability to apply the rules",
            ],
          },
        ],
      },
    },
    {
      id: "worked-examples-and-fading",
      title: "Worked examples and faded guidance",
      summary: "Use worked examples, completion problems and self-explanation prompts with novices, and fade guidance as expertise grows.",
      lessons: [
        {
          id: "worked-example-effect",
          title: "The worked-example effect",
          objectives: [
            "Explain why novices often learn more from studying worked examples than from solving problems unaided",
            "Design a worked example with labelled steps and a stated reason for each step",
            "Distinguish a worked example from a bare answer and from a demonstration with no visible reasoning",
          ],
          body: `A common instinct in tutorial design is "learn by doing": give learners problems as early as possible. For beginners this often backfires. Faced with an unfamiliar problem, a novice searches for any route to the answer, trying one step after another. That search uses up working memory and leaves little capacity for noticing *why* the successful steps worked.

## What the effect says

The **worked-example effect** is one of the best-established findings of John Sweller's cognitive load theory: novices often learn more, and with less effort, from studying worked examples than from solving the equivalent problems themselves. An early demonstration used algebra problems (Sweller & Cooper, 1985). A **worked example** shows a problem together with its full, step-by-step solution. Studying it lets the learner put their limited working memory into understanding the solution path instead of searching for one. Cognitive load is covered in [Lesson Storyboarding](#/course/lesson-storyboarding); here the point is practical. For beginners, showing a good solution first is not spoon-feeding. It is the quickest way to build the pattern they will later use on their own.

The effect is strongest for novices and for problems with a clear solution procedure, such as calculations, configuration tasks and well-defined troubleshooting. As learners gain expertise, the benefit shrinks and can reverse, which is the subject of the third lesson in this module.

## What makes a good worked example

A good worked example is more than a correct answer. It makes the expert's reasoning visible.

| Feature | What it looks like | Why it helps |
|---|---|---|
| Realistic problem | A case learners will meet at work or in class | Learners can recognise when to use the pattern again |
| Labelled steps | Each step has a short label naming its purpose, such as "Find the markup amount" | Learners see the structure, not just the arithmetic |
| Reason for each step | One sentence saying why the step is done | Learners can adapt the steps to new cases |
| Integrated layout | Explanations sit next to the step they explain | Learners do not have to hunt between separate places |
| Checked result | A final sanity check, such as "Is the price higher than the cost?" | Learners adopt the expert's habit of checking |

## Case study: a spreadsheet pricing tutorial

:::example A worked example for apprentices
An accounting apprenticeship tutorial teaches apprentices to calculate a selling price from a cost and a markup percentage in a spreadsheet. The worked example appears before any practice.

**Problem.** A garden centre buys a planter for £40.00. Its markup is 25%. What should the selling price be, and what formula goes in cell D2?

| Step | Label | Work shown | Reason |
|---|---|---|---|
| 1 | Find the inputs | Cost in B2 is 40; markup in C2 is 25% | Formulas should refer to cells, so prices update when costs change |
| 2 | Find the markup amount | 40 × 25% = 10 | The markup is a percentage of the cost, not of the price |
| 3 | Add it to the cost | 40 + 10 = 50 | Selling price is cost plus markup |
| 4 | Write it as one formula | \`=B2*(1+C2)\` | Multiplying by 1 plus the markup does steps 2 and 3 at once |
| 5 | Check | £50.00 is more than £40.00, and 10 is a quarter of 40 | A quick check catches a markup applied to the wrong number |

Then the tutorial asks the apprentice to explain step 4 in their own words before any problems appear.
:::

## Watch out for: "Showing the answer stops learners thinking"

Designers sometimes avoid worked examples because they fear learners will just copy. A worked example does reduce the effort of searching, but that is the point: search effort is not the effort that builds understanding. A bare answer ("£50") does stop learners thinking. A worked example with labelled steps and reasons gives them something specific to think about, and it works best when followed by a prompt that asks them to explain a step, and then by problems that remove the support. The next two lessons cover both.

## How teams use this

Designers in software training, maths, finance, science and engineering place a worked example at the start of each new procedure, then follow it with practice. Subject experts are often the best source of worked examples, but they tend to skip steps that feel obvious to them. A useful review question is: "Could a new learner see why every step happens?" If a step needs a reason and does not have one, add the reason.`,
          keyTerms: [
            { term: "Worked example", definition: "A problem shown with its complete, step-by-step solution, used to demonstrate the expert's solution path." },
            { term: "Worked-example effect", definition: "The finding that novices often learn more from studying worked examples than from solving equivalent problems unaided." },
            { term: "Step label", definition: "A short name for the purpose of a step in a worked example, which makes the solution's structure visible." },
          ],
          exercise: {
            type: "match",
            title: "Match each feature to its purpose",
            prompt: "Match each feature of a good worked example to the problem it prevents.",
            pairs: [
              ["Labelled steps", "Learners see only the arithmetic and miss the structure of the solution"],
              ["A reason for each step", "Learners can repeat the steps but cannot adapt them to a new case"],
              ["Explanations placed next to the step they explain", "Learners waste effort looking back and forth between the working and a separate explanation"],
              ["A realistic problem", "Learners do not recognise when to use the pattern at work"],
              ["A final sanity check", "Learners accept an answer even when it is obviously wrong"],
            ],
            explain:
              "Each feature makes some part of the expert's reasoning visible or reduces effort that does not help learning: structure, reasons, layout, relevance and checking.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A tutorial on calculating holiday entitlement for part-time staff opens with ten practice problems and no examples. Most new payroll assistants guess, get several wrong, and report feeling lost.",
              prompt: "What change is most likely to help?",
              options: [
                "Add more practice problems so that learners have more chances to discover the method for themselves.",
                "Remove the practice and replace it with a clear written summary of the entitlement rules.",
                "Show the correct figure after each wrong problem and move straight on to the next.",
                "Start with one or two worked examples showing labelled steps and reasons, then move to practice.",
              ],
              answer: 3,
              feedback: [
                "More unguided problems mean more searching, which is what is overwhelming novices.",
                "Learners still need practice; a summary alone gives them nothing to apply.",
                "A bare figure does not show novices the steps or reasons that lead to it.",
                "Correct: worked examples let novices study the solution path before they have to produce it.",
              ],
              explain: "Novices benefit from studying worked examples before solving problems, because searching for a method overloads working memory.",
            },
            {
              type: "single",
              prompt: "Which of these is a worked example rather than a bare answer?",
              options: [
                "\"Answer: 3.5 days.\" shown in bold after the learner presses Reveal",
                "A video of an expert completing the calculation in silence, start to finish",
                "The calculation shown step by step, each step labelled and given a reason",
                "A list of the rules for holiday entitlement, with the legal references",
              ],
              answer: 2,
              feedback: [
                "A bare answer shows the result but not the path to it.",
                "The steps are visible, but the reasoning behind them is not.",
                "Correct: labelled steps with reasons show both the structure and the why.",
                "Rules are needed, but they do not show how to apply them to a case.",
              ],
              explain: "A worked example shows the full solution path and makes the reasoning visible.",
            },
          ],
          takeaways: [
            "Novices often learn more from studying worked examples than from solving problems unaided, because searching for a method overloads working memory.",
            "Good worked examples use realistic problems, labelled steps, a reason for each step, integrated explanations and a final check.",
            "A worked example is not a bare answer; follow it with a prompt to explain and with problems that remove support.",
          ],
          resources: [
            { title: "Sweller & Cooper (1985): Worked examples as a substitute for problem solving (Cognition and Instruction)", url: "https://doi.org/10.1207/s1532690xci0201_3", note: "An early demonstration of the worked-example effect, in algebra" },
            { title: "Atkinson et al. (2000): Learning from examples (Review of Educational Research)", url: "https://doi.org/10.3102/00346543070002181", note: "A review of the worked-example research and the design principles drawn from it" },
            { title: "Barbieri et al. (2023): A meta-analysis of the worked examples effect on mathematics performance (Educational Psychology Review)", url: "https://doi.org/10.1007/s10648-023-09745-1", note: "A recent quantitative synthesis of worked-example studies in mathematics" },
            { title: "Worked-example effect (Wikipedia)", url: "https://en.wikipedia.org/wiki/Worked-example_effect", note: "Summary of the effect and its place in cognitive load theory" },
            { title: "Cognitive load (Wikipedia)", url: "https://en.wikipedia.org/wiki/Cognitive_load", note: "Background on working memory limits" },
          ],
        },
        {
          id: "faded-worked-examples",
          title: "Fading: from worked examples to completion problems",
          objectives: [
            "Design a fading sequence that moves from a full worked example through completion problems to independent problems",
            "Decide which steps to remove first in a completion problem",
            "Set a performance rule for moving a learner on to less support",
          ],
          body: `A worked example helps a novice start. It does not, by itself, make them independent. If a tutorial gives worked examples forever, learners never practise the hardest part: deciding what to do next without help. If it switches abruptly from examples to blank problems, many learners fall off the edge. **Fading** is the bridge between the two (Renkl & Atkinson, 2003, review the approach).

## What fading looks like

Fading removes support step by step. The usual middle stage is the **completion problem**: a partly worked example in which the learner fills in the missing steps. Each completion problem leaves a little more for the learner to do, until they are solving whole problems on their own.

| Stage | What the learner sees | What the learner does |
|---|---|---|
| Full worked example | Every step worked and explained | Studies it and explains one step |
| Completion problem 1 | All steps but the last worked | Completes the last step |
| Completion problem 2 | Only the first step worked | Completes the remaining steps |
| Independent problem | Problem only | Solves it, with a hint available on request |
| Independent problem, varied | A case that looks different | Recognises the pattern and solves it |

Removing the last steps first, and working backwards, is a common choice called **backward fading**. The learner completes the end of a familiar solution first, while the earlier steps still model the method. Some designers fade from the front instead, or remove whichever step learners find hardest. The principle is the same: take support away gradually and in a planned order.

## Worked example: a veterinary nursing dose tutorial

:::example Fading a dose calculation
A college's veterinary nursing course has a tutorial on calculating the volume of a liquid medicine to draw up. The method has three steps: dose (mg) = body weight (kg) × dose rate (mg/kg); then volume (ml) = dose (mg) ÷ concentration (mg/ml); then check the answer is sensible.

1. **Worked example.** A 20 kg dog needs 2 mg/kg of a medicine supplied at 10 mg/ml. Dose: 20 × 2 = 40 mg. Volume: 40 ÷ 10 = 4 ml. Check: 4 ml of a 10 mg/ml liquid holds 40 mg. A self-explanation prompt asks: "Why do we divide by the concentration rather than multiply?"
2. **Completion problem 1.** A 6 kg cat, 5 mg/kg, 50 mg/ml. Dose shown: 30 mg. The learner calculates the volume and does the check.
3. **Completion problem 2.** A 32 kg dog, 1.5 mg/kg, 20 mg/ml. Only the formula for the dose is shown. The learner completes every calculation.
4. **Independent problem.** A 4.5 kg rabbit, with the dose rate and concentration given in a short prescription note. No steps shown; a hint is available.
5. **Varied problem.** The weight is given in grams on the clinic's scale printout. The learner must notice and convert it first.

The tutorial moves a learner on only after a correct answer at each stage. A wrong answer brings back the previous level of support for one more problem.
:::

## Fading by performance, not by clock

The simplest tutorials fade on a fixed schedule: problem 1 is worked, problem 2 is half worked, and so on. A better tutorial fades by performance. A learner who gets a completion problem right moves on; a learner who gets it wrong sees another problem at the same level, or one level back. In module 5 you will write the logic for this kind of rule. Even without code, you can specify it in the storyboard: "Advance after one correct answer; after two wrong answers at this level, show the worked example again."

## Misconception: "Fading means making the problems harder"

Fading removes *support*, not *difficulty*. In the dose tutorial the arithmetic in stage 4 is no harder than in stage 1; what has changed is how much the tutorial does for the learner. If you raise difficulty and remove support at the same moment, learners cannot tell which change caused their mistakes, and neither can you. Change one thing at a time: fade support on similar problems first, then vary the problems once learners can solve them unaided.

## In practice

Fading appears in maths and science software, in procedural training for clinical and technical roles, and in software tutorials that move from "watch me" to "try it with guidance" to "do it yourself". When you storyboard a procedure, sketch the fading sequence as a table like the one above before writing any screens. It is a quick way to see whether learners will ever practise without help.`,
          keyTerms: [
            { term: "Fading", definition: "Removing worked steps or other support gradually as the learner becomes more capable." },
            { term: "Completion problem", definition: "A partly worked example in which the learner completes the missing steps." },
            { term: "Backward fading", definition: "Removing the last steps of a worked solution first, so learners complete the end of a familiar method before the beginning." },
          ],
          exercise: {
            type: "reflect",
            title: "Write a fading table for the pro-rata calculation",
            prompt: `The Copperfield Leisure Trust capstone teaches front-desk staff to calculate a pro-rata concession fee: £18.00 × (days remaining in the month, counting the joining day) ÷ (days in the month), rounded to the nearest penny.

Write a fading table of four to six screens for this calculation. For each screen give:

- what the learner sees and what they must do;
- which steps are worked for them and which they complete;
- the performance rule for moving on to less support (and back, if they struggle).

Include at least one self-explanation prompt.`,
            guidance: `A strong fading table:

- starts with a full worked example whose steps are labelled with reasons, especially "count the joining day";
- removes steps gradually, usually the last steps first (backward fading), on problems that look like the example;
- changes only one thing at a time: support is faded on similar problems before a new difficulty, such as a 31-day month or February, is added;
- moves learners on by performance (for example, two correct answers in a row) and restores support after repeated errors, rather than following a fixed schedule;
- includes a self-explanation prompt that asks why a step is done, not "Did you understand?".`,
            modelAnswer: `| Screen | Learner sees and does | Worked vs completed | Move-on rule |
|---|---|---|---|
| 1 | Full worked example: joining on the 21st of a 30-day month. Days 21 to 30 = 10 days; £18.00 × 10 ÷ 30 = £6.00 | All steps worked, each with its reason | Always shown first |
| 2 | Prompt: "Why do we count the 21st as well as the 30th?" | Learner types a reason, then sees a model reason | Then continue |
| 3 | Joining on the 11th of a 30-day month | Days counted for them (20); learner multiplies, divides and rounds | Correct: next screen. Two wrong: show screen 1 again |
| 4 | Joining on the 25th of a 30-day month | Formula given; learner counts the days and calculates | Two correct in a row: next screen; otherwise another completion problem |
| 5 | Joining on the 10th of a 31-day month | Nothing worked; hint on request | Correct: next screen |
| 6 | Joining on 20 February in a 28-day year | Independent, new month length | End of the sequence |`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "In a tutorial on converting recipe quantities for a hospital kitchen, problem 1 is fully worked, and problem 2 removes all the steps and also introduces a new unit conversion. Many learners get problem 2 wrong.",
              prompt: "What is the most likely design problem?",
              options: [
                "Problem 2 removes all support and raises difficulty at the same time.",
                "Problem 1 should not have been worked.",
                "There are too few problems overall, so add twenty more like problem 2.",
                "Problem 2 should come first, so learners try unaided before any example.",
              ],
              answer: 0,
              feedback: [
                "Correct: change one thing at a time; fade support on similar problems before adding a new difficulty.",
                "The worked example is the right start for novices; the jump after it is the problem.",
                "More problems at the same unsupported, harder level would repeat the failure.",
                "Starting novices on an unsupported, harder problem makes the jump in support worse.",
              ],
              explain: "Fading removes support gradually. Removing support and raising difficulty together leaves learners stranded and makes errors hard to interpret.",
            },
            {
              type: "single",
              prompt: "Which rule fades support by performance rather than by a fixed schedule?",
              options: [
                "Every learner sees three worked examples, then three blank problems, in the same order for all.",
                "After one correct answer, remove a step of support; after two wrong answers, restore it.",
                "Show the worked example only to learners who ask for it, so experienced learners can skip it.",
                "Fade support automatically after ten minutes on each screen of the tutorial.",
              ],
              answer: 1,
              feedback: [
                "This is a fixed schedule, the same for every learner.",
                "Correct: the learner's own answers decide when support is removed or restored.",
                "This lets learners choose, which can help experienced learners, but it is not fading by performance.",
                "Time on screen is not evidence of capability.",
              ],
              explain: "Performance-based fading uses each learner's answers to decide when to remove or restore support.",
            },
          ],
          takeaways: [
            "Fading moves learners from full worked examples through completion problems to independent and varied problems.",
            "Remove support in a planned order, for example backward fading, and fade by performance rather than by the clock.",
            "Fading removes support, not difficulty; change one thing at a time.",
          ],
          resources: [
            { title: "Renkl & Atkinson (2003): From example study to problem solving (Educational Psychologist)", url: "https://doi.org/10.1207/S15326985EP3801_3", note: "Review of fading worked-out steps, including backward fading" },
            { title: "Instructional scaffolding (Wikipedia)", url: "https://en.wikipedia.org/wiki/Instructional_scaffolding", note: "Background on providing and fading support" },
          ],
        },
        {
          id: "self-explanation-and-expertise-reversal",
          title: "Self-explanation prompts and the expertise reversal effect",
          objectives: [
            "Write self-explanation prompts that ask learners to justify a specific step or principle",
            "Explain the expertise reversal effect and its implications for experienced learners",
            "Design a route through a tutorial that adapts guidance to learners with different levels of prior knowledge",
          ],
          body: `Worked examples only help if learners study them, and many learners skim. This lesson covers a cheap way to make studying active, and a reason not to force the same guidance on everyone.

## Self-explanation

Michelene Chi and her colleagues (Chi et al., 1989) observed that students who explained worked examples to themselves, step by step, tended to learn more from them than students who simply read them. Later research found that prompting learners to self-explain can help many learners, not just those who do it naturally. In ICAP terms, a **self-explanation prompt** turns a Passive or Active screen into a Constructive one: the learner has to generate a reason.

Good prompts are specific. "Any thoughts?" invites nothing. "Why is the dose divided by the concentration?" points at the principle that matters.

| Prompt type | Example | Use when |
|---|---|---|
| Justify a step | "Why does step 3 come before step 4?" | The order of steps carries the logic |
| Name the principle | "Which rule from the policy does this step apply?" | Learners must link actions to rules |
| Predict | "What would change if the customer had paid by cheque?" | You want learners to see how the method generalises |
| Compare | "How is this case different from the last one?" | Learners confuse two similar procedures |

In a tutorial, a prompt can be a short free-text box, or a choice between three possible reasons, each with feedback. Free text produces richer thinking but cannot be marked automatically; choosing a reason can be marked and still requires learners to consider why.

## The expertise reversal effect

Guidance is not good in itself. The **expertise reversal effect** (Kalyuga et al., 2003), a finding from cognitive load research, is that support which helps novices can become redundant for learners with more expertise, and can even reduce their learning. An experienced learner already holds the solution pattern in memory. Making them study every step of a worked example forces them to process information they do not need and to reconcile it with what they already know. For them, solving problems, with examples available on request, often works better.

## Case study: a case-management system rollout

:::example One tutorial, two routes
A council is replacing its case-management software. The tutorial will be used by new starters and by caseworkers with years of experience on the old system.

1. **Short diagnostic.** The tutorial opens with three tasks in a practice copy of the new system, such as "Reassign this case to a colleague".
2. **Route for learners who struggle.** Full worked examples with step labels, then a self-explanation prompt ("Why must you add a reason before reassigning?"), then faded completion tasks.
3. **Route for learners who succeed.** Go straight to realistic tasks, each with a "Show me how" button that opens the worked example if needed, and short notes on what differs from the old system.
4. **Safety net.** If an experienced learner gets two tasks wrong, the tutorial offers the worked example route for that topic.

Both routes reach the same outcome and the same final tasks. Only the amount of guidance differs.
:::

## Watch out for: "Everyone should see the full explanation, just to be safe"

Forcing every learner through every worked example looks cautious, but it has costs. Experienced learners lose time, and they may also learn less, because redundant guidance adds load. Many of them start skipping content, and then skip the parts that are genuinely new. "Safe" design gives each learner the support their current performance shows they need, and lets them reach more support easily.

## At work

Designers handle expertise reversal with short pre-tests that route learners, "try it first" screens with worked examples on demand, and performance-based fading that removes guidance as learners succeed. Self-explanation prompts are cheap to add during storyboarding: after each worked example, write one specific "why" question about its most important step.`,
          keyTerms: [
            { term: "Self-explanation prompt", definition: "A specific question asking learners to explain why a step, rule or answer is right." },
            { term: "Expertise reversal effect", definition: "The finding that guidance which helps novices can become redundant, and even harmful, for more expert learners." },
            { term: "Diagnostic routing", definition: "Using a short pre-test to send learners to the level of guidance their performance shows they need." },
          ],
          exercise: {
            type: "classify",
            title: "Who does this support suit?",
            prompt: "A tutorial on a new stock-control system will be used by new starters and by experienced stock controllers. Sort each design choice by the learners it suits best.",
            categories: ["Novices", "Experienced learners"],
            items: [
              { text: "A full worked example of each procedure before any practice", category: "Novices" },
              { text: "Step labels and a reason beside every step", category: "Novices" },
              { text: "A self-explanation prompt after each worked example", category: "Novices" },
              { text: "Completion problems with most steps already worked", category: "Novices" },
              { text: "Realistic tasks first, with a \"Show me how\" button for the worked example", category: "Experienced learners" },
              { text: "A short note on what differs from the system they already know", category: "Experienced learners" },
              { text: "A diagnostic task that lets them skip the guided route", category: "Experienced learners" },
              { text: "Starting straight away on mixed realistic stock problems, with no steps shown and only a reference sheet", category: "Experienced learners" },
            ],
            explain:
              "Novices benefit from full guidance and prompts that make them study it. Experienced learners benefit from solving problems with guidance available on demand; forcing full guidance on them risks the expertise reversal effect.",
          },
          check: [
            {
              type: "single",
              prompt: "Which self-explanation prompt is most likely to make learners think about the principle behind a worked example on calculating a shift allowance?",
              options: [
                "\"Did you understand how the allowance was worked out? Choose yes or no to continue.\"",
                "\"Copy each line of the allowance calculation into your notes, in the same order.\"",
                "\"How much allowance is due on a shift that finishes at 11pm? Type the amount.\"",
                "\"Why is the allowance paid only on hours after 8pm, not the whole shift?\"",
              ],
              answer: 3,
              feedback: [
                "A yes/no question about understanding invites a click, not an explanation.",
                "Copying can be done without thinking about why any step is there.",
                "This is practice of the procedure; it does not ask why the rule works that way.",
                "Correct: it targets the key rule and requires learners to generate a reason.",
              ],
              explain: "Effective self-explanation prompts are specific and ask learners to justify a step or name the principle it applies.",
            },
            {
              type: "scenario",
              scenario:
                "Experienced engineers complain that a new safety-system tutorial \"treats us like beginners\". Their final test scores are no better than new starters', and logs show they click quickly through the worked examples.",
              prompt: "What is the best redesign?",
              options: [
                "Make the worked examples longer and more detailed, and block engineers from skipping through any of them.",
                "Remove all worked examples and guidance for every learner, new starters included.",
                "Add a diagnostic and route engineers who pass it to realistic tasks, with worked examples on demand.",
                "Add a minimum viewing time to each worked example before the Next button appears.",
              ],
              answer: 2,
              feedback: [
                "Forcing more redundant guidance is likely to make the problem worse.",
                "New starters still need the guidance that experienced engineers can skip.",
                "Correct: diagnostic routing gives each group the support their performance shows they need.",
                "Time on a screen does not create learning, and it adds frustration.",
              ],
              explain: "Guidance that helps novices can hinder experts; adapt guidance to prior knowledge rather than forcing it on everyone.",
            },
          ],
          takeaways: [
            "Specific self-explanation prompts make studying a worked example Constructive.",
            "The expertise reversal effect means guidance that helps novices can become redundant, and even harmful, for experienced learners.",
            "Adapt guidance with diagnostics, worked examples on demand and performance-based fading.",
          ],
          resources: [
            { title: "Chi et al. (1989): Self-explanations (Cognitive Science)", url: "https://doi.org/10.1207/s15516709cog1302_1", note: "The original self-explanation study with worked physics examples" },
            { title: "Kalyuga et al. (2003): The expertise reversal effect (Educational Psychologist)", url: "https://doi.org/10.1207/S15326985EP3801_4", note: "Review of evidence that guidance for novices can hinder more expert learners" },
            { title: "Michelene Chi (Wikipedia)", url: "https://en.wikipedia.org/wiki/Michelene_Chi", note: "Including her research on self-explanation" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A tutorial for new pharmacy dispensing assistants teaches how to work out the number of tablets to supply for a course of treatment. The designer plans: one worked example, then five blank problems, then a quiz.",
            prompt: "Which change best applies what you know about worked examples and fading?",
            options: [
              "Insert completion problems that remove one step at a time, and add a self-explanation prompt after the example.",
              "Replace the worked example with a sixth blank problem and let learners work out the tablet-counting method alone.",
              "Put the quiz before the worked example and keep the five blank problems unchanged.",
              "Keep the plan but make each of the five blank problems harder than the worked example.",
            ],
            answer: 0,
            feedback: [
              "Correct: completion problems bridge the gap, and a prompt makes studying the example Constructive.",
              "Novices learn the method more efficiently from a worked example than from unguided search.",
              "Moving the quiz does not address the jump from full support to none.",
              "Raising difficulty while support is abruptly removed makes the jump worse.",
            ],
            explain: "Fading uses completion problems to remove support gradually between a worked example and independent problems.",
          },
          {
            type: "multi",
            prompt: "Which features make a worked example more effective for novices? Select all that apply.",
            options: [
              "The explanation for each step appears in a separate document",
              "Each step has a short label naming its purpose",
              "Each step has a one-sentence reason",
              "The steps are combined into a single formula to save space",
            ],
            answers: [1, 2],
            feedback: [
              "No: separating explanations from steps forces learners to look back and forth.",
              "Yes: labels make the structure of the solution visible.",
              "Yes: reasons let learners adapt the method to new cases.",
              "No: compressing the steps hides the structure and reasoning novices need to see.",
            ],
            explain: "Good worked examples make the structure and reasoning visible and keep explanations next to the steps they explain.",
          },
          {
            type: "single",
            prompt: "What does the expertise reversal effect predict about a full step-by-step worked example?",
            options: [
              "It helps every learner equally, whatever their prior knowledge of the procedure.",
              "It helps experts more than novices, because experts can follow the steps faster.",
              "It helps novices, but can stop helping or even hinder experienced learners.",
              "It harms novices because it gives them the answer before they have had a chance to try the problem.",
            ],
            answer: 2,
            feedback: [
              "The effect is exactly that the benefit depends on expertise.",
              "It is the other way round: novices benefit most.",
              "Correct: guidance that helps novices can hinder learners who already hold the pattern.",
              "Novices are the group that benefits most from worked examples.",
            ],
            explain: "Guidance that helps novices can become redundant and harmful as expertise grows.",
          },
          {
            type: "order",
            prompt: "Put these stages of a faded sequence in order, from most to least support.",
            items: [
              "Full worked example with reasons",
              "Completion problem with only the final step missing",
              "Completion problem with only the first step worked",
              "Independent problem with a hint on request",
              "Varied problem with no hint",
            ],
            explain: "Support is removed gradually, from a full worked example to independent problems in new forms.",
          },
          {
            type: "fill",
            prompt: "A partly worked example in which the learner completes the missing steps is called a ____ problem.",
            accept: ["completion"],
            explain: "Completion problems sit between worked examples and independent problems in a fading sequence.",
          },
          {
            type: "short",
            prompt: "Write one self-explanation prompt for a worked example that shows how to convert a recipe for 4 people to serve 10. Say which step it targets and why that step matters.",
            modelAnswer:
              "\"Why do we divide by 4 before multiplying by 10, instead of just adding 6 servings' worth?\" It targets the step that finds the quantity per person, which is the principle that makes the method work for any number of servings.",
            keyPoints: [
              "The prompt asks why, not whether the learner understood",
              "It targets one specific step or principle in the example",
              "The explanation says why that step carries the logic of the method",
            ],
          },
        ],
      },
    },
    {
      id: "choosing-interaction-types",
      title: "Choosing interaction types",
      summary: "Compare the common interaction types, choose one by the performance an outcome describes, and decide when simulations and branching are worth their cost.",
      lessons: [
        {
          id: "interaction-types-catalogue",
          title: "A catalogue of interaction types",
          objectives: [
            "Describe what each common interaction type asks learners to do",
            "Compare interaction types on recognition versus production, guessing, marking and build cost",
            "Identify the accessibility risks attached to each interaction type",
          ],
          body: `Authoring tools offer a menu of interaction types, and it is easy to pick from the menu because a type looks fresh or because the last screen used something else. This lesson sets out what each common type actually asks learners to do, so that in the next lesson you can choose by outcome rather than by variety.

## Recognise, arrange or produce

A useful first distinction is between interactions in which learners **recognise** a correct answer among options, **arrange** given pieces, and **produce** an answer themselves. Recognition is easier than production, and easier to guess. Production is closer to most real tasks but harder to mark automatically.

| Type | What learners do | Strengths | Trade-offs |
|---|---|---|---|
| Multiple choice (one answer) | Choose one option | Quick, cheap, easy to mark; good distractors reveal misconceptions | Recognition only; guessable; weak distractors make it trivial |
| Multiple response | Choose all options that apply | Reduces lucky guessing; fits "which of these" judgements | Marking rules (all-or-nothing or partial) need deciding |
| Matching or drag-and-drop | Pair items or place them in categories | Practises relationships and classification | Later pairs can be found by elimination; dragging needs an accessible alternative |
| Sequencing | Put steps in order | Practises procedures and processes | Partial credit is tricky; one early error can shift everything |
| Hotspot | Select a region of an image or interface | Practises finding things on real equipment or screens | Needs a keyboard and screen-reader route; small targets are hard to hit |
| Fill-in (short answer) | Type a word, number or short phrase | Production, not recognition; good for calculations | Must anticipate acceptable variants such as units, spelling and spacing |
| Simulation | Operate a model of a system or tool | Practises the real performance; can allow safe mistakes | Expensive to build and to update when the real system changes |
| Branching | Choose, and see consequences that lead to different paths | Practises decisions with consequences | Paths multiply quickly; needs careful logic and testing |
| Free response | Write or record an extended answer | Captures reasoning and explanation | Cannot be marked automatically; needs a model answer, rubric or human review |

## Worked example: one question, three types

:::example A bicycle repair tutorial
A community bike workshop is building a tutorial for volunteer mechanics. One outcome is: "Identify the cause of a slipping chain from a description of the symptoms."

- **Multiple choice.** "A rider says the chain slips under hard pedalling on most gears. Most likely cause?" Four options, each a real cause. Quick to build; learners only need to recognise the answer.
- **Fill-in.** The same description, with a box to type the cause. Closer to the real task, but the tutorial must accept "worn chain", "chain is worn" and "stretched chain", which the designer must anticipate.
- **Hotspot.** A photo of the drivetrain: "Click the part you would check first." Practises looking in the right place, which the volunteers actually need, but needs a list-based alternative for keyboard and screen-reader users.

The designer used the hotspot first, then a multiple-choice question on the cause, because volunteers must both look in the right place and name the cause.
:::

## Misconception: "Drag-and-drop is more engaging than multiple choice"

Drag-and-drop feels more physical, so it is often chosen to "liven up" a screen. But dragging a label onto a box asks for the same thinking as choosing it from a list: recognition and matching. It also brings extra problems. It is harder for people with motor impairments and touchscreen users, needs an alternative to meet accessibility requirements (module 6), and costs more to build. Choose drag-and-drop when the spatial arrangement itself matters, such as placing items in categories or positions, not to add movement to a recognition task.

## In practice

Many teams keep a short internal guide listing which interaction types they support, what each is for, its accessible alternative and its typical build time. The guide makes choices faster and more consistent across a team, and stops a tutorial collecting one of every type for variety's sake. Item-writing rules for good multiple-choice stems and distractors are covered in [Aligning Practice and Assessment](#/course/aligning-practice-and-assessment); this course focuses on what each type does in an interactive tutorial.`,
          keyTerms: [
            { term: "Recognition", definition: "Identifying a correct answer among given options." },
            { term: "Production", definition: "Generating an answer without options to choose from, such as typing a value or writing an explanation." },
            { term: "Hotspot", definition: "An interaction in which learners select a region of an image or interface." },
          ],
          exercise: {
            type: "match",
            title: "Match the type to its best use",
            prompt: "Match each interaction type to the kind of performance it practises best.",
            pairs: [
              ["Sequencing", "Putting the steps of a procedure in the right order"],
              ["Hotspot", "Finding the right control on a device panel or screen"],
              ["Fill-in", "Producing a calculated value without options to choose from"],
              ["Simulation", "Operating a model of a real tool, including making safe mistakes"],
              ["Branching", "Making decisions whose consequences change what happens next"],
              ["Free response", "Explaining reasoning in the learner's own words"],
            ],
            explain:
              "Each type rehearses a different performance: order, location, produced values, operating a system, consequential decisions and explained reasoning.",
          },
          check: [
            {
              type: "single",
              prompt: "Which interaction type gives learners the most chance of answering correctly by recognition or guessing rather than producing the answer?",
              options: [
                "Free response",
                "Single-answer multiple choice",
                "Fill-in with a numeric answer",
                "A simulation of the real task",
              ],
              answer: 1,
              feedback: [
                "Free response requires learners to produce the whole answer.",
                "Correct: learners recognise one option among a few, and can guess.",
                "Learners must produce the number themselves.",
                "Learners must operate the system, not pick from options.",
              ],
              explain: "Recognition tasks such as multiple choice are easier, and easier to guess, than production tasks.",
            },
            {
              type: "scenario",
              scenario:
                "A designer replaces every multiple-choice question in a tutorial with drag-and-drop \"to make it more engaging\". Each drag-and-drop asks learners to drag one of four answers into a single box.",
              prompt: "What is the main problem?",
              options: [
                "Drag-and-drop cannot be marked automatically, so the tutorial loses its scoring.",
                "There is no problem; dragging is always more engaging than choosing from a list.",
                "Drag-and-drop should only ever be used for sequencing, never for single answers.",
                "It is still one-of-four recognition, but dragging adds barriers and build cost.",
              ],
              answer: 3,
              feedback: [
                "Drag-and-drop is easy to mark; that is not the issue.",
                "Movement is not the same as thinking, and dragging brings real costs.",
                "Drag-and-drop also suits classification and positioning tasks.",
                "Correct: the mental task is unchanged, while dragging adds barriers and cost.",
              ],
              explain: "Choose drag-and-drop when spatial arrangement matters; otherwise it adds cost and barriers without adding thinking.",
            },
          ],
          takeaways: [
            "Interaction types ask learners to recognise, arrange or produce; production is usually closer to real tasks but harder to mark.",
            "Every type has trade-offs in guessing, marking, build cost and accessibility.",
            "Drag-and-drop adds movement, not thinking; use it when arrangement itself matters.",
          ],
          resources: [
            { title: "Multiple choice (Wikipedia)", url: "https://en.wikipedia.org/wiki/Multiple_choice", note: "Background on multiple-choice formats and their limits" },
          ],
        },
        {
          id: "matching-type-to-outcome",
          title: "Matching the interaction to the outcome",
          objectives: [
            "Select an interaction type for an outcome by comparing the performance it practises with the performance the outcome describes",
            "Justify a choice in terms of fidelity, marking and build cost",
            "Combine interaction types when one outcome needs more than one kind of practice",
          ],
          body: `Choosing an interaction type is an alignment decision. The outcome describes a performance; the interaction should practise that performance, or a close and honest approximation of it, at a cost the project can afford.

## A three-question method

1. **What does the real performance look like?** Read the outcome's verb and condition. "Calculate", "locate", "sequence", "decide", "explain" and "operate" point to different performances.
2. **Which interaction comes closest?** Pick the type whose learner action is most like the real one. If the outcome says "calculate", a fill-in that requires the number is closer than multiple choice listing four numbers.
3. **What does closeness cost?** Consider build time, how it will be marked, how often the content changes, and the accessible alternative. If the closest option is too expensive, choose the next closest and say what is lost.

| Outcome verb | Performance | Closest interaction types | Often chosen but weaker |
|---|---|---|---|
| Calculate | Produce a value | Fill-in, simulation | Multiple choice of four values |
| Locate, identify on equipment | Find a place on a real object or screen | Hotspot, simulation | Matching labels to names |
| Sequence, follow a procedure | Do steps in order | Sequencing, simulation | Multiple choice "What is step 3?" |
| Classify | Sort cases by rule | Categorising (drag or select), multiple choice per case | Matching rule names to definitions |
| Decide, prioritise | Choose under conditions with consequences | Branching, scenario multiple choice | True/false about the rule |
| Explain, justify | Produce reasoning | Free response, choose-a-reason with feedback | Multiple choice of definitions |

## Case study: a secondary science circuits tutorial

:::example Choosing types for three outcomes
A science department is building a self-paced tutorial for a Year 9 unit on electric circuits. The teacher's outcomes and the designer's choices:

1. **"Predict how the brightness of bulbs changes when a bulb is added in series or in parallel."** Closest: a simple circuit simulation in which pupils make a prediction first, then build the circuit and observe. Cost: the department already has a free circuit simulator, so build time is low. The prediction step makes it Constructive rather than just Active.
2. **"Calculate the current in a circuit given the voltage and resistance."** Closest: fill-in, accepting answers with or without the unit and to a sensible number of decimal places. Multiple choice was rejected because pupils could work backwards from the options.
3. **"Explain why parallel circuits are used for household lighting."** Closest: free response. It cannot be auto-marked, so the tutorial shows a model answer and three key points after pupils submit, and asks them to tick which points their answer included. The teacher reviews a sample in class.

One outcome, the first, needed two types together: a prediction (choose an option and give a reason) followed by a simulation.
:::

## Fidelity is about thinking, not graphics

**Fidelity** is how closely practice resembles the real performance. It is tempting to read this as visual realism: photos, 3D models, the real interface. What matters more for learning is **cognitive fidelity**: whether learners make the same decisions, with the same information, that they will make for real. A plain-text case that requires the right judgement can have higher cognitive fidelity than a photo-realistic screen where learners only click the highlighted button.

## Watch out for: "Match the interaction to the topic"

Designers sometimes choose by topic: "It's about anatomy, so use a labelled diagram"; "It's about a process, so use a sequence". Topic is the wrong guide. An anatomy outcome might be "explain why a fracture of this bone threatens blood supply", which needs reasoning, not labelling. A process outcome might be "decide when to stop the process", which needs a decision, not ordering. Always choose by the performance in the outcome.

## In the workplace

Designers record the chosen type in the interaction design brief from module 1, with a one-line justification and, where cost forced a compromise, a note of what the weaker type cannot show. That note is useful later: it tells assessment designers and reviewers where the tutorial's evidence is thinner than they might assume.`,
          keyTerms: [
            { term: "Fidelity", definition: "How closely a practice activity resembles the real performance." },
            { term: "Cognitive fidelity", definition: "Whether learners make the same decisions with the same information as in the real task, regardless of visual realism." },
          ],
          exercise: {
            type: "reflect",
            title: "Choose and justify interaction types for the capstone",
            prompt: `The Copperfield Leisure Trust capstone needs front-desk staff to (1) decide whether a customer's evidence qualifies for a concession, (2) calculate the pro-rata fee for a part-month, and (3) record the membership in the membership screen.

For each of the three outcomes, write:

- the interaction type you would use and what the learner does in it;
- why it is close to the real performance (cognitive fidelity);
- one trade-off you accept, such as build cost, marking or accessibility.`,
            guidance: `A strong answer:

- chooses a type whose response matches each performance: a judgement on realistic evidence for the decision, a typed value for the calculation, and a simulated screen or step-by-step task for recording;
- justifies each choice by the decision and information involved, not by how realistic it looks;
- names a real trade-off for each, such as accepting several formats in a fill-in, the cost of building a simulation, or keyboard access for hotspots;
- avoids choosing a type only because it is quick to build when it practises a different performance.`,
            modelAnswer: `1. **Evidence decision: scenario question.** Each case shows a customer and a photo of their evidence with dates, and asks whether to accept it, and if not, what to ask for. Staff make the same judgement on the same information as at the desk. Trade-off: realistic card images take time to make, and each needs a text description for screen-reader users.
2. **Pro-rata fee: fill-in.** The learner types the fee for a given joining date. Typing the value is the real performance; a list of four amounts would let staff recognise rather than calculate. Trade-off: the answer check must accept "6", "6.00" and "£6.00".
3. **Recording: simulated membership screen, in Try mode.** The learner fills in the real fields in order, with feedback on each field. Trade-off: it is the most expensive interaction to build and test, so it covers only the concession path, not every membership type.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "An outcome reads: \"Calculate the correct change to give a customer for a cash payment.\" The draft interaction is a multiple-choice question listing four amounts.",
              prompt: "Which redesign comes closest to the outcome at low cost?",
              options: [
                "Keep multiple choice but add two more options.",
                "A fill-in field where learners type the change, accepting \"3.45\" and \"£3.45\"",
                "A free-response box asking learners to describe how change is calculated",
                "A video of a cashier giving change",
              ],
              answer: 1,
              feedback: [
                "More options still allow working backwards from the list; it remains recognition.",
                "Correct: learners must produce the value, as on a real till, and fill-in is cheap to build.",
                "Describing the method is a different performance from calculating the change.",
                "Watching is Passive and practises nothing.",
              ],
              explain: "Choose the type whose learner action is closest to the outcome's performance, then check the cost.",
            },
            {
              type: "single",
              prompt: "Which practice activity has the highest cognitive fidelity for the outcome \"Decide whether a patient's symptoms require an urgent referral\"?",
              options: [
                "A realistic 3D clinic where learners walk to each patient and hear the symptoms",
                "Matching symptom names to their definitions from the clinical guidance",
                "Short text cases in which learners decide whether to refer and give the reason",
                "A true/false question about what the referral policy says",
              ],
              answer: 2,
              feedback: [
                "Realistic surroundings do not help if learners never make the referral decision.",
                "Matching definitions is about the topic, not the decision.",
                "Correct: learners make the same decision with similar information to the real task.",
                "Recalling a policy statement is not deciding about a case.",
              ],
              explain: "Cognitive fidelity is about making the real decision with the real kind of information, not about graphics.",
            },
          ],
          takeaways: [
            "Choose the interaction type by the performance in the outcome, not by the topic or for variety.",
            "Pick the closest type the project can afford, and record what a cheaper type cannot show.",
            "Cognitive fidelity, making the same decisions with the same information, matters more than visual realism.",
          ],
        },
        {
          id: "simulations-and-branching",
          title: "Simulations and branching: when fidelity pays",
          objectives: [
            "Distinguish watch, try and test modes in a software simulation and choose a sequence for them",
            "Decide when a simulation or branching interaction justifies its build and maintenance cost",
            "Distinguish remedial branching within a tutorial from full branching scenarios",
          ],
          body: `Simulations and branching are the most expensive interaction types. Done well, they come closest to real performance. Done badly, they are costly click-paths. This lesson helps you decide when they pay for themselves and how to structure them.

## Software simulations: watch, try, test

Many software tutorials simulate the real application so learners can practise without risk. A common structure has three modes, which line up neatly with worked examples and fading from module 2.

| Mode | What happens | Corresponds to |
|---|---|---|
| Watch | The simulation demonstrates the task with captions explaining each step | Worked example |
| Try | The learner performs the task, with prompts and hints, and wrong clicks get feedback | Completion problems and guided practice |
| Test | The learner performs the task with no prompts; the result is recorded | Independent problem |

Learners who already know a similar system may skip Watch, which applies the expertise reversal effect. A good Try mode also accepts every valid route: if the real system lets users open a record by double-clicking or by a menu, the simulation should not mark one of them wrong.

## When is a simulation worth it?

A simulation is worth considering when mistakes in the real setting are dangerous, expensive or embarrassing; when the real system is not available for practice; or when learners need to practise a sequence of actions with realistic feedback. It is not worth it when the outcome is about knowing *what* to do rather than *doing* it, or when the real system changes so often that the simulation will soon be out of date. In that case, a sandbox copy of the real system with a printed or on-screen task sheet may be cheaper and closer to reality.

## Worked example: a hotel front-desk tutorial

:::example Planning a check-in simulation
A small hotel group is training front-desk staff to check guests in on its property management system. Outcome: "Check in a guest with a pre-paid booking, including assigning a room and issuing a key card, without errors."

- **Is a simulation justified?** Errors with a real guest at the desk are visible and stressful, and the live system cannot be used for practice. Yes.
- **Watch.** A 90-second captioned demonstration of a straightforward check-in.
- **Try.** The learner checks in a different guest. Hints appear after a wrong click, naming the field to look at. If the learner tries to issue a key before assigning a room, the feedback explains why the system blocks it.
- **Test.** A third guest with a twist: the booked room type is unavailable, so the learner must upgrade them according to the policy shown on screen.
- **Maintenance.** The team records which screens would change if the system is updated, and plans to re-capture them after each upgrade.
:::

## Branching inside a tutorial

**Branching** sends learners down different paths depending on their responses. Inside a tutorial, the most common use is **remedial branching**: a wrong answer leads to a short explanation or a worked example, then back to the main path; a strong answer skips ahead. This is the logic you will build in module 5.

**Branching scenarios**, where every decision leads to consequences and a story unfolds, are a design form of their own, with characters, dialogue and consequence mapping. They are taught in depth in [Scenario Based Learning Design](#/course/scenario-based-learning-design). For a tutorial, the key point is cost: each decision point can multiply the number of paths to write and test, so most tutorials keep branches short and rejoin the main path quickly.

## Misconception: "A simulation is automatically realistic practice"

A simulation that only lets learners click the one highlighted button teaches them to find highlights. If the Try mode prompts every click, and the Test mode accepts only one route, learners never practise deciding what to do next. Realism comes from what learners must decide, not from screenshots of the real interface. Check each mode: in Try, are prompts faded? In Test, must learners choose their own route?

## In practice

Teams usually reserve full simulations for high-stakes or frequently used procedures, and use short guided tasks in a sandbox for the rest. Some authoring tools can record a software task and generate watch, try and test modes automatically. That saves time, but the generated version usually needs editing so that hints fade and valid alternative routes are accepted.`,
          keyTerms: [
            { term: "Watch, try, test", definition: "A three-mode structure for software simulations: demonstration, guided practice with hints, and unguided assessment." },
            { term: "Remedial branching", definition: "Branching that sends learners who struggle to extra explanation or examples, then back to the main path." },
            { term: "Branching scenario", definition: "A story-based interaction in which decisions lead to consequences and different paths through the story." },
          ],
          exercise: {
            type: "classify",
            title: "Watch, try or test?",
            prompt: "Sort each screen from a software simulation of a dental practice's appointment system by the mode it belongs to.",
            categories: ["Watch", "Try", "Test"],
            items: [
              { text: "A captioned demonstration of booking a check-up, step by step", category: "Watch" },
              { text: "The cursor moves by itself while a caption explains why the hygienist's diary is checked first", category: "Watch" },
              { text: "The learner books an appointment; a wrong click shows a hint naming the right field", category: "Try" },
              { text: "A prompt reminds the learner to confirm the patient's date of birth before saving", category: "Try" },
              { text: "The learner reschedules a cancelled appointment with no prompts, and the result is recorded", category: "Test" },
              { text: "The learner books an emergency slot for a new patient with no hints, using any valid route", category: "Test" },
            ],
            explain:
              "Watch demonstrates with explanations (a worked example). Try lets learners act with prompts and hints (guided practice). Test removes prompts and records the result (independent performance).",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A team wants to build a full simulation of its online ordering system for a tutorial. The system's screens change every few weeks, and the outcome is \"Place an order for a standard item\".",
              prompt: "What should the team consider first?",
              options: [
                "Build the full simulation now, and budget to rebuild its screens after each update.",
                "Record a video of the current screens, and record it again after each update.",
                "Turn the tutorial into a branching scenario with several endings and consequences.",
                "Use a sandbox copy of the real system with a task sheet, which is easier to keep current.",
              ],
              answer: 3,
              feedback: [
                "Frequent changes would make the simulation costly to maintain and soon inaccurate.",
                "Video removes the practice of doing the task, and still goes out of date.",
                "Placing a standard order is a procedure, not a story of consequential decisions.",
                "Correct: when the real system changes often, practising in a sandbox avoids constant rebuilding.",
              ],
              explain: "Weigh a simulation's benefits against build and maintenance costs, especially when the real system changes often.",
            },
            {
              type: "single",
              prompt: "Which design makes the Test mode of a software simulation most like the real task?",
              options: [
                "Each correct click is highlighted so that learners do not get lost.",
                "No prompts are shown, and any valid route to completing the task is accepted.",
                "The learner watches the demonstration again before attempting each step of the task.",
                "Only the recorded route through the screens is accepted, so that marking stays simple.",
              ],
              answer: 1,
              feedback: [
                "Highlighting means learners only look for highlights.",
                "Correct: learners must decide what to do next, as they will for real.",
                "That is Watch mode, not Test.",
                "Rejecting valid routes marks real competence as wrong.",
              ],
              explain: "In Test mode learners should decide their own route without prompts, and every valid route should count.",
            },
          ],
          takeaways: [
            "Software simulations often use watch, try and test modes, which mirror worked examples, completion problems and independent practice.",
            "Simulations pay when real mistakes are costly or the real system is unavailable, and the system is stable enough to maintain.",
            "Tutorials mostly use short remedial branches; full branching scenarios are a separate design form.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "An outcome reads: \"Locate the isolation valve on a domestic boiler from a photo of the installation.\" The draft interaction asks learners to match five valve names to their functions.",
            prompt: "Which interaction comes closest to the outcome?",
            options: [
              "A hotspot on the photo, with a list-based keyboard alternative",
              "A longer matching exercise with ten valve names and their functions",
              "A free-response box asking learners to describe what an isolation valve does",
              "A true/false question about where isolation valves are usually fitted",
            ],
            answer: 0,
            feedback: [
              "Correct: learners must find the valve on the real-looking installation, which is the performance in the outcome.",
              "Matching names to functions is about the topic, not locating the valve.",
              "Describing the function is a different performance from locating it.",
              "True/false tests recall, not locating anything.",
            ],
            explain: "Choose by the outcome's performance: locating a part on equipment suits a hotspot, with an accessible alternative.",
          },
          {
            type: "multi",
            prompt: "Which statements about fill-in (short answer) interactions are accurate? Select all that apply.",
            options: [
              "They cannot be made accessible to screen-reader users",
              "You must anticipate acceptable variants, such as units and spelling",
              "Learners cannot answer by recognising an option",
              "They take more care to mark fairly than single-answer multiple choice",
              "They need less feedback, because the learner's own words already show their thinking",
            ],
            answers: [1, 2, 3],
            feedback: [
              "No: a labelled text field is one of the most accessible input types.",
              "Yes: \"£3.45\" and \"3.45\" may both be correct, and the logic must allow for that.",
              "Yes: this is their main strength, because learners must produce the answer rather than recognise it.",
              "Yes: deciding what counts as correct needs more thought than marking a chosen option.",
              "No: wrong typed answers still need feedback, and because they vary more, planning that feedback takes more work, not less.",
            ],
            explain: "Fill-in requires production, which is closer to many real tasks, but needs careful rules about acceptable answers.",
          },
          {
            type: "single",
            prompt: "A team wants every screen to use a different interaction type \"for variety\". What is the best advice?",
            options: [
              "Agree: variety is the main driver of learning and keeps learners interested.",
              "Use only multiple choice, because it is cheapest to build and easy to mark.",
              "Choose each type by its outcome's performance, and repeat a type when it fits.",
              "Agree, but use only the types that the platform can mark automatically.",
            ],
            answer: 2,
            feedback: [
              "Variety for its own sake leads to interactions that practise the wrong performance.",
              "Cost matters, but some outcomes need production or location, which multiple choice cannot practise.",
              "Correct: the outcome decides the type, and repeating a well-fitting type is fine.",
              "Automatic marking is convenient, but it still does not tie each type to an outcome.",
            ],
            explain: "Interaction types should be chosen by alignment with the outcome, not for variety.",
          },
          {
            type: "order",
            prompt: "Put the modes of a software simulation in the order learners normally meet them.",
            items: ["Watch: captioned demonstration", "Try: guided practice with hints", "Test: unguided performance, recorded"],
            explain: "Watch, try, test mirrors a worked example, then guided practice, then independent performance.",
          },
          {
            type: "fill",
            prompt: "How closely learners make the same decisions with the same information as in the real task is called ____ fidelity.",
            accept: ["cognitive", "cognitive fidelity"],
            explain: "Cognitive fidelity is about the decisions and information involved, not visual realism.",
          },
          {
            type: "scenario",
            scenario:
              "In a tutorial on processing insurance claims, a wrong answer currently shows \"Incorrect, try again\". The designer wants learners who answer wrongly to see a short worked example and then return to the main path.",
            prompt: "What is this kind of logic called?",
            options: [
              "A branching scenario with multiple endings",
              "A software simulation",
              "Fading by time",
              "Remedial branching",
            ],
            answer: 3,
            feedback: [
              "Branching scenarios tell a story of consequences; this is a short detour that rejoins the main path.",
              "A simulation models a system; this is about routing learners after an answer.",
              "Nothing here depends on time.",
              "Correct: wrong answers lead to extra support, then back to the main path.",
            ],
            explain: "Remedial branching sends learners who struggle to extra support and then rejoins the main path.",
          },
        ],
      },
    },
    {
      id: "feedback-that-teaches",
      title: "Feedback that teaches",
      summary: "Choose between verification and elaborated feedback, write feedback that targets the misconception behind each wrong option, and design timing, tone, attempts and scoring.",
      lessons: [
        {
          id: "verification-and-elaborated-feedback",
          title: "Verification and elaborated feedback",
          objectives: [
            "Classify feedback messages as verification, correct-response, elaborated or misconception-specific",
            "Explain what each kind of feedback tells the learner and what it leaves out",
            "Rewrite verification-only feedback as elaborated feedback that names the rule or reason",
          ],
          body: `Feedback is where an interactive tutorial does most of its teaching. The question has made the learner commit to an answer; the feedback is the moment they are most ready to hear why it was right or wrong. Many tutorials waste that moment with a single word.

## Kinds of feedback

Feedback can be sorted by how much information it carries.

| Kind | What it says | Example (bar chart question) |
|---|---|---|
| Verification | Only whether the response was right | "Incorrect." |
| Correct response | Right or wrong, plus the correct answer | "Incorrect. The answer is B." |
| Elaborated | Adds an explanation, hint, worked step or pointer to review | "Not quite. Check where the vertical axis starts before comparing bar heights. The answer is B, because..." |
| Misconception-specific | Elaborated feedback that names the likely reasoning behind this particular wrong answer and corrects it | "It looks as if you compared the heights of the bars. The axis starts at 90, not 0, so the gap looks far bigger than it is..." |

**Verification feedback** is enough when the learner can work out what went wrong without help, for example in fluency practice of facts they have already learned. For anything that involves reasoning, it leaves learners knowing that they failed but not why. Many will guess again, and a correct second guess teaches nothing.

**Elaborated feedback** gives learners something to think with. It is generally the better default in a tutorial, where the purpose is learning rather than measuring; Shute (2008) reviews the evidence and its exceptions. The most useful elaborated feedback is **misconception-specific**: it answers the question the learner is silently asking, "What was wrong with *my* thinking?"

## Case study: a data literacy tutorial for council staff

:::example Upgrading feedback on one question
A council is training staff to read charts in performance reports. A question shows a bar chart of resident satisfaction: last year 92%, this year 94%. The vertical axis starts at 90%, so this year's bar looks twice as tall as last year's.

**Question.** "What does the chart show?" Options: (A) Satisfaction roughly doubled. (B) Satisfaction rose by 2 percentage points. (C) Satisfaction fell. (D) The chart cannot be read without the raw data.

**Original feedback for A:** "Incorrect."

**Step 1, add the correct response:** "Incorrect. The answer is B." Better, but a learner who chose A still does not know why their reading was wrong.

**Step 2, add the reason:** "The answer is B. The values are 92% and 94%, a rise of 2 percentage points."

**Step 3, target the misconception:** "It looks as if you compared the heights of the bars. Look at the vertical axis: it starts at 90%, not 0%, so small differences look large. Read the values instead: 92% and 94%, a rise of 2 percentage points. When you see a chart, check where the axis starts before judging the size of a change."

The final version names the reasoning behind A, corrects it and gives a habit to carry into the next chart.
:::

## What good elaborated feedback includes

1. **The verdict**, plainly stated.
2. **The reason**, in terms of the rule, principle or evidence the outcome depends on.
3. **For a wrong answer, the likely cause**, framed tentatively: "It looks as if..." or "If you...", because you cannot be sure why a learner chose it.
4. **A next step**: what to check, try or remember.

Keep it short enough to read: two to four sentences is usually right. Longer explanations belong in a worked example the feedback can link to.

## Watch out for: "Correct answers do not need feedback"

Designers often write rich feedback for wrong answers and a single "Correct!" for the right one. But learners sometimes choose the right answer for the wrong reason, or by guessing. Confirming *why* the answer is right strengthens the correct reasoning and quietly corrects a lucky guess: "Correct. You read the values from the axis rather than comparing the bar heights." One sentence of reasoning on correct answers costs almost nothing.

## On real projects

Teams write feedback in the storyboard alongside each option, not as an afterthought during build. A quick review is to cover the question and read only the feedback: if a reviewer cannot tell what each wrong option was, the feedback is probably too generic.`,
          keyTerms: [
            { term: "Verification feedback", definition: "Feedback that states only whether a response is right or wrong." },
            { term: "Elaborated feedback", definition: "Feedback that adds an explanation, hint, worked step or pointer beyond right or wrong." },
            { term: "Misconception-specific feedback", definition: "Elaborated feedback that names the likely reasoning behind a particular wrong answer and corrects it." },
          ],
          exercise: {
            type: "classify",
            title: "What kind of feedback is this?",
            prompt: "Sort each feedback message from a tutorial on recycling rules by the kind of feedback it is.",
            categories: ["Verification", "Correct response", "Elaborated", "Misconception-specific"],
            items: [
              { text: "\"Wrong.\"", category: "Verification" },
              { text: "\"Yes, that's right!\"", category: "Verification" },
              { text: "\"Incorrect. The answer is the general waste bin.\"", category: "Correct response" },
              { text: "\"Not this time. It goes in the general waste bin.\"", category: "Correct response" },
              { text: "\"Not quite. Check whether the item is clean and dry; only clean, dry paper can be recycled here.\"", category: "Elaborated" },
              { text: "\"Correct. Foil trays can be recycled once food is rinsed off, because the problem is contamination, not the material.\"", category: "Elaborated" },
              { text: "\"It looks as if you sorted by material: the box is cardboard. But greasy pizza boxes can't be recycled here because the grease contaminates the paper batch.\"", category: "Misconception-specific" },
              { text: "\"If you chose this because the cup is made of paper, look again: the plastic lining means it needs the separate cup bin.\"", category: "Misconception-specific" },
            ],
            explain:
              "Verification gives only the verdict. Correct-response feedback adds the right answer. Elaborated feedback adds a reason, hint or next step. Misconception-specific feedback names the likely reasoning behind the wrong answer and corrects it.",
          },
          check: [
            {
              type: "single",
              prompt: "When is verification-only feedback most likely to be enough?",
              options: [
                "Fluency practice of facts learners have already learned and can check themselves",
                "The first practice question on a new calculation, straight after the worked example",
                "A question about applying a complex policy to an unusual customer case",
                "Any question at all, as long as learners can try again afterwards",
              ],
              answer: 0,
              feedback: [
                "Correct: when learners already know the material, knowing right or wrong may be all they need.",
                "Novices on a new procedure need to know why, not just whether.",
                "Applying a complex policy involves reasoning that verification cannot correct.",
                "Retrying after verification alone often becomes guessing.",
              ],
              explain: "Verification can be enough for fluency practice; reasoning tasks need elaborated feedback.",
            },
            {
              type: "scenario",
              scenario:
                "A tutorial question asks which of four emails is a phishing attempt. A learner chooses an email from a real colleague because \"it has a link in it\". The feedback says: \"Incorrect. The answer is C.\"",
              prompt: "Which improved feedback for this option is best?",
              options: [
                "\"Not quite. Phishing emails often use urgent wording, odd addresses and login requests.\"",
                "\"Incorrect. Phishing emails are a serious risk, so take your time. Try again.\"",
                "\"It looks as if you treated any link as suspicious. Check the sender and any pressure to act fast.\"",
                "\"Incorrect. The answer is C, which is a phishing email that asks you to act quickly and log in.\"",
              ],
              answer: 2,
              feedback: [
                "Lists warning signs but never says why this particular choice was wrong.",
                "Learners still do not know what was wrong with their reasoning.",
                "Correct: it names the likely misconception, corrects it and gives a habit to use next time.",
                "This adds the right answer but not why the learner's reasoning failed.",
              ],
              explain: "Misconception-specific feedback names the reasoning behind the wrong answer and corrects it.",
            },
          ],
          takeaways: [
            "Feedback ranges from verification to misconception-specific; tutorials should usually go beyond verification.",
            "Good elaborated feedback gives the verdict, the reason, the likely cause of an error and a next step, in a few sentences.",
            "Give a reason with correct answers too, to strengthen right reasoning and correct lucky guesses.",
          ],
        },
        {
          id: "feedback-for-each-option",
          title: "Writing feedback for each wrong option",
          objectives: [
            "Identify the misconception most likely to produce each wrong option in a question",
            "Write a feedback script with targeted feedback for every option",
            "Review feedback for tone, accuracy and whether it gives the answer away too soon",
          ],
          body: `The previous lesson showed what misconception-specific feedback looks like. This lesson is about producing it systematically, for every option of every question, with a template you can hand to reviewers and developers.

## Why per-option feedback depends on good options

Per-option feedback only works if each wrong option was built from a real error. Writing plausible distractors from common errors is part of item writing, covered in [Aligning Practice and Assessment](#/course/aligning-practice-and-assessment). In brief: each distractor should be an answer that a learner with a particular misconception would genuinely choose. If you know which misconception produced an option, you know what its feedback must say. If an option was invented just to fill a slot, it has no misconception behind it, and its feedback will be vague.

## The feedback script

A **feedback script** records, for each question, every option, the misconception it represents and the feedback text. It belongs in the storyboard.

| Option | Correct? | Likely misconception | Feedback text | Next step |
|---|---|---|---|---|
| The option as learners see it | Yes or no | The reasoning that would produce this answer | Two to four sentences: verdict, reason, correction | Try again, see a worked example, or continue |

## Worked example: adding fractions in a maths tutorial

:::example A feedback script for one question
A secondary school's maths department is building a tutorial on adding fractions. The question is: "What is 1/3 + 1/4?"

Teachers listed the errors they see most often, then built the options from them.

| Option | Correct? | Likely misconception | Feedback text | Next step |
|---|---|---|---|---|
| 2/7 | No | Adds numerators and adds denominators, as if fractions were pairs of whole numbers | "It looks as if you added the tops and the bottoms. That doesn't work for fractions: 1/3 + 1/4 must be more than 1/3, but 2/7 is less. First rewrite both fractions with the same denominator." | Try again |
| 2/12 | No | Finds a common denominator but does not scale the numerators | "Good start: 12 is a common denominator. But 1/3 is 4/12, not 1/12, and 1/4 is 3/12. When you change the denominator, multiply the numerator by the same number." | Try again |
| 1/12 | No | Multiplies the fractions instead of adding | "That is 1/3 × 1/4. The question asks you to add. Adding should give a bigger answer than either fraction." | Try again |
| 7/12 | Yes | — | "Correct. 1/3 = 4/12 and 1/4 = 3/12, so the total is 7/12. You converted both fractions before adding." | Continue |

Notice that each wrong-answer message says what the learner probably did, why it fails, and the one thing to change. The first message also gives a sense check (the sum must be bigger than either fraction) that learners can reuse.
:::

## Writing rules

- **Be tentative about causes.** "It looks as if..." respects the possibility that the learner had a different reason.
- **Do not give the full answer on a first wrong attempt** if you want learners to try again; point to the step to fix instead. Give the full answer once they have used their attempts (the next lesson covers attempt rules).
- **Keep the tone neutral and specific.** Avoid "Wrong!", sarcasm, exclamation marks and blame. Avoid over-praise such as "Amazing!" for routine answers.
- **Check accuracy with a subject expert**, especially the misconception column. Experts and teachers usually know which errors are common.
- **Make it accessible.** Feedback must make sense without colour or icons alone, and must be announced to screen-reader users (module 6).

## Misconception: "Generic feedback is fine if the explanation is good"

A single explanation shown after any wrong answer ("Remember: to add fractions, use a common denominator") can be accurate and clear, yet still miss. The learner who chose 2/12 *did* use a common denominator; the generic message tells them to do something they think they did. Only feedback written for their option tells them what went wrong. Generic explanations are a fallback for free-text or unexpected answers, not a substitute for per-option feedback.

## In practice

Teams often review feedback scripts in a short session with a subject expert, reading each option aloud and asking, "Is this why learners really choose it?" Analytics from a live tutorial can then show which wrong options are chosen most, so feedback for those can be improved first. In module 5 you will store per-option feedback as data and write the function that selects it.`,
          keyTerms: [
            { term: "Feedback script", definition: "A table listing every option of a question with its correctness, likely misconception, feedback text and next step." },
            { term: "Distractor", definition: "A wrong option in a selected-response question, ideally built from a real misconception." },
            { term: "Misconception", definition: "A consistent mistaken belief or rule that produces predictable wrong answers." },
          ],
          exercise: {
            type: "reflect",
            title: "Write a feedback script for a capstone question",
            prompt: `Here is a draft evidence question for your Copperfield Leisure Trust capstone:

"A customer asks for a concession membership and shows a student card that expired at the end of last academic year. What do you do?"

- Accept the card, because the customer was a student recently
- Explain that the card has expired and ask for current evidence
- Accept it if the customer also shows photo ID
- Accept it, because staff can use their judgement for students

Write the feedback script: for each option, name the misconception that would lead a new member of staff to choose it, then write the feedback they see. Start each piece of feedback with a word verdict, and do not refer to options by letter or position.`,
            guidance: `A strong script:

- names a different, specific misconception for each wrong option (for example, "recent is close enough", "identity is the same as eligibility", "judgement overrides the rule");
- says in each wrong option's feedback why the reasoning fails and what to check instead, without simply repeating the right answer;
- explains why the correct option is right, not only that it is;
- uses a neutral tone ("Not quite."), with no blame or "Wrong!";
- keeps each message short enough to be announced and heard in one go.`,
            modelAnswer: `| Option | Misconception | Feedback |
|---|---|---|
| Accept the card: recently a student | Treats a recently expired card as close enough | "Not quite. The card must be valid for the current academic year. Check the dates on the card before anything else." |
| Explain it has expired; ask for current evidence | (correct) | "Correct. An expired card is not evidence. A current student card, a council concession card or proof of age 65+ would all qualify." |
| Accept with photo ID | Confuses proving identity with proving eligibility | "Not quite. Photo ID shows who the customer is, not that they are a student now. Ask for evidence that is in date." |
| Accept: staff judgement | Believes the rule is a guideline staff can override | "Not quite. The three kinds of evidence are the rule, and duty managers see expired cards accepted as a recurring mistake. Ask for current evidence." |`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A tutorial asks: \"A recipe for 4 needs 300 g of rice. How much rice for 6?\" One option is 302 g. Data shows many learners choose it.",
              prompt: "Which feedback for 302 g best targets the likely misconception?",
              options: [
                "\"It looks as if you added 2, as 6 is 2 more than 4. Find one person's rice, then scale up.\"",
                "\"Incorrect. Remember to use proportion: scale every quantity by exactly the same factor.\"",
                "\"Incorrect. The answer is 450 g, because 6 people need one and a half times the rice.\"",
                "\"Not quite. Write people and rice as a ratio, in the same order, and solve for the gap.\"",
              ],
              answer: 0,
              feedback: [
                "Correct: it names the additive reasoning (4 to 6 is \"add 2\") that produces 302 g and shows the proportional step.",
                "Generic advice; a learner who believes they used proportion will not know what to change.",
                "Gives the answer but not why 302 g is wrong.",
                "A general method that never says why adding 2 led to 302 g.",
              ],
              explain: "Targeted feedback names the reasoning behind the specific wrong option and shows the step that corrects it.",
            },
            {
              type: "multi",
              prompt: "Which are good rules for writing per-option feedback? Select all that apply.",
              options: [
                "Give the full worked answer on the first wrong attempt so that nobody gets stuck",
                "Frame the cause of an error tentatively, for example \"It looks as if...\"",
                "Use exclamation marks to keep learners energised",
                "Check the misconception column with a subject expert",
              ],
              answers: [1, 3],
              feedback: [
                "No: this removes the value of a second attempt; point to the step to fix first.",
                "Yes: you cannot be certain why a learner chose an option.",
                "No: exclamation marks often read as shouting or over-praise.",
                "Yes: experts know which errors are genuinely common.",
              ],
              explain: "Good feedback is tentative about causes, neutral in tone, keeps retries meaningful and is checked for accuracy.",
            },
          ],
          takeaways: [
            "Per-option feedback depends on options built from real misconceptions.",
            "A feedback script records each option's correctness, likely misconception, feedback text and next step.",
            "Generic explanations miss learners who believe they followed them; write feedback for each option.",
          ],
        },
        {
          id: "timing-attempts-and-scoring",
          title: "Timing, attempts and scoring",
          objectives: [
            "Choose between immediate and delayed feedback for a given activity and justify the choice",
            "Design an attempt ladder that increases support with each wrong attempt",
            "Implement a partial-credit scoring rule with a penalty per retry in JavaScript",
          ],
          body: `Good feedback text is only half the design. You also decide *when* learners see feedback, *how many* attempts they get, what changes between attempts, and whether any of it is scored.

## Immediate or delayed?

**Immediate feedback** appears straight after each response. **Delayed feedback** appears later, for example at the end of a set of questions. The research picture on timing is mixed, and no single rule fits every task, so treat it as a set of trade-offs.

| | Immediate | Delayed |
|---|---|---|
| Helps when | Learners are novices practising a new procedure; an early error would derail later steps | Learners are consolidating, or the task is a test of independent performance |
| Risks | Learners lean on it and stop checking their own work; it interrupts flow in a longer task | Learners practise an error several times before finding out |
| Typical use in tutorials | Practice questions after a worked example | End-of-section checks and final tests |

A practical default for tutorials is immediate feedback during practice and delayed or summary feedback in end-of-section tests. Whatever you choose, say so on screen so that learners know when to expect it.

## The attempt ladder

An **attempt ladder** decides what happens after each try. Each rung adds a little more support.

| Attempt | If wrong | If right |
|---|---|---|
| 1 | Targeted hint that points to the step to check, without giving the answer | Feedback with the reason; continue |
| 2 | Misconception-specific explanation, or a link to the worked example | Feedback with the reason; continue |
| 3 or limit reached | Show the correct answer with a worked solution, then give a similar question | — |

Two attempts before showing the answer is common for selected-response questions. Three can be justified when the second wrong answer brings a worked example, as in ShiftPal, or for typed answers, which are hard to find by elimination. With four options, a pure guesser has a 3 in 4 chance of reaching the answer within three attempts, so do not treat a third-attempt success as mastery.

## Case study: a warehouse picking tutorial

:::example Attempts and scoring for new pickers
A distribution centre's tutorial teaches new pickers to read pick labels: aisle, bay, level and quantity. Each practice question shows a label and asks for the location.

- **Timing.** Immediate feedback, because pickers are novices and one misread field leads to the wrong aisle.
- **Ladder.** Attempt 1 wrong: "Check the order of the fields: aisle comes first, then bay." Attempt 2 wrong: the label is shown again with each field highlighted by a text marker and an explanation. Then the answer, and a new label of the same type. For scoring, the new label counts as the same question, so tries keep adding up until the picker reads one correctly.
- **Scoring.** The supervisor wants a practice score to spot pickers who need support. The team agrees that a first-try correct answer earns 10 points, each extra try costs 3 points, a question never scores below 0, and a question never answered correctly scores 0.
:::

## Should practice be scored at all?

Scoring practice has a cost: learners who fear losing points may stop experimenting or may guess cautiously. Many tutorials therefore leave practice unscored and score only the end-of-section test. When practice is scored, as in the warehouse example, keep penalties small and explain them, so that retries still feel worthwhile. Never score in a way that punishes using a hint learners were invited to use.

## Watch out for: "Unlimited attempts are always kinder"

Unlimited retries feel generous, but on a selected-response question they guarantee success by elimination. Learners who click through every option see "Correct!" at the end and learn nothing except the pattern of the options. A limited number of attempts, with support increasing at each step and then a worked solution followed by a fresh question, is both kinder and more effective.

## How teams use this

Teams write the attempt ladder and scoring rule into the storyboard as plain sentences, then translate them into logic. The exercise below asks you to implement the warehouse scoring rule. If you are new to code, read the hints first: the function is a loop over an array and one calculation per question.`,
          keyTerms: [
            { term: "Immediate feedback", definition: "Feedback shown straight after each response." },
            { term: "Delayed feedback", definition: "Feedback shown later, for example after a set of questions." },
            { term: "Attempt ladder", definition: "A plan for what happens after each attempt, adding support with each wrong try." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Score attempts with a retry penalty",
            prompt: `**Optional coding route.** The design skill assessed here is the rule written in plain words below. If you do not write code, try the rule on paper, then open the solution and annotate each line with the part of the rule it implements.

If you are new to code, open the hints first: they build the function one step at a time.

Write a function \`scoreAttempts(attempts)\` that returns the learner's total practice score using the warehouse tutorial's rule.

**What it receives:** \`attempts\` is an array with one whole number per question. The number is how many tries the learner needed to answer that question correctly: \`1\` means right first time, \`2\` means right on the second try, and so on. \`0\` means the learner never answered that question correctly.

**The rule for each question:**

- Never answered correctly (\`0\`): 0 points.
- Answered correctly: 10 points, minus 3 points for every try after the first. So 1 try = 10, 2 tries = 7, 3 tries = 4, 4 tries = 1.
- A question never scores below 0.

**What it returns:** the total points for all questions, as a number. An empty array returns \`0\`.`,
            starter: `function scoreAttempts(attempts) {
  let total = 0;
  // For each number in attempts:
  //   if it is 0, add nothing
  //   otherwise work out 10 - 3 * (tries - 1)
  //   if that is below 0, use 0 instead
  //   add it to total
  return total;
}`,
            solution: `function scoreAttempts(attempts) {
  let total = 0;
  for (const tries of attempts) {
    if (tries === 0) {
      continue;
    }
    const points = 10 - 3 * (tries - 1);
    total += Math.max(0, points);
  }
  return total;
}`,
            tests: [
              { name: "three first-try answers score 30", check: "scoreAttempts([1, 1, 1]) === 30" },
              { name: "a second-try answer scores 7", check: "scoreAttempts([2]) === 7" },
              { name: "a question never answered correctly scores 0", check: "scoreAttempts([1, 3, 0]) === 14" },
              { name: "four tries still scores 1", check: "scoreAttempts([4]) === 1" },
              { name: "the score for a question never goes below 0", check: "scoreAttempts([6, 1]) === 10" },
              { name: "an empty array scores 0", check: "scoreAttempts([]) === 0" },
            ],
            hints: [
              "Loop through the array with for (const tries of attempts) { ... }.",
              "Inside the loop, if (tries === 0) { continue; } skips questions the learner never got right.",
              "The points for one question are 10 - 3 * (tries - 1). For tries = 2 that is 10 - 3 = 7.",
              "Math.max(0, points) returns points, or 0 if points is negative. Add that to total with total += Math.max(0, points);",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A four-option practice question allows unlimited attempts with \"Try again\" after each wrong answer and \"Correct!\" at the end. Analytics show many learners click all four options in a row.",
              prompt: "What is the best change?",
              options: [
                "Allow two attempts with a hint after the first, then show a worked solution and a fresh question.",
                "Keep unlimited attempts but reshuffle the option order after every wrong answer.",
                "Allow one attempt only, show the correct option, then move to the next question.",
                "Add more options to each question, raising the number from four to six or seven.",
              ],
              answer: 0,
              feedback: [
                "Correct: a short attempt ladder with increasing support prevents success by elimination and still teaches.",
                "Learners can still click every option until one works.",
                "This stops click-through, but gives no hint or chance to apply the correction.",
                "More options only slow elimination; they do not stop it.",
              ],
              explain: "Unlimited attempts on selected-response questions allow success by elimination; a limited ladder with increasing support teaches more.",
            },
            {
              type: "single",
              prompt: "For which activity is delayed feedback most defensible?",
              options: [
                "A novice's first practice of a new calculation",
                "A multi-step procedure where an early error ruins every later step",
                "A first attempt at using a new piece of equipment safely",
                "An end-of-section test of independent performance",
              ],
              answer: 3,
              feedback: [
                "Novices on a new procedure usually benefit from immediate feedback.",
                "An early error should be caught immediately, before it spoils the rest.",
                "Safety tasks for novices need immediate correction.",
                "Correct: a test of independent performance can reasonably give feedback after the set.",
              ],
              explain: "Immediate feedback suits early practice; delayed feedback can suit tests and consolidation.",
            },
          ],
          takeaways: [
            "Treat immediate versus delayed feedback as a trade-off; a common default is immediate in practice and summary feedback in tests.",
            "An attempt ladder adds support with each wrong try and ends with a worked solution and a fresh question.",
            "Unlimited attempts invite success by elimination; if practice is scored, keep penalties small and explained.",
          ],
          resources: [
            { title: "JavaScript Guide (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", note: "Loops and functions, for the code exercise" },
            { title: "Shute (2008): Focus on formative feedback (Review of Educational Research)", url: "https://doi.org/10.3102/0034654307313795", note: "Review of research on feedback types, timing and complexity" },
            { title: "Formative assessment (Wikipedia)", url: "https://en.wikipedia.org/wiki/Formative_assessment", note: "Background on feedback during learning" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A question asks new bank staff which document proves a customer's address. A learner picks a passport. Current feedback: \"Incorrect. The answer is a recent utility bill.\"",
            prompt: "Which feedback for the passport option is most useful?",
            options: [
              "\"A passport proves identity, not address. Look for a document that shows where someone lives.\"",
              "\"Incorrect. Please review the module on checking customer documents, then try this question again.\"",
              "\"Not quite. Ask for a second photo document, such as a driving licence, as well.\"",
              "\"Wrong. The answer is a recent utility bill, as listed in section 4 of the customer procedures manual.\"",
            ],
            answer: 0,
            feedback: [
              "Correct: it names the likely confusion between identity and address, and points to the next step without giving the answer away.",
              "Sends learners away without saying what was wrong.",
              "Misleading: it gives no reason, and asking for more photo ID does not address proof of address.",
              "Verification plus the answer, but no reason.",
            ],
            explain: "Misconception-specific feedback names the reasoning behind the option, corrects it and leaves the learner something to work out on the next attempt.",
          },
          {
            type: "multi",
            prompt: "Which belong in a feedback script for each option? Select all that apply.",
            options: [
              "The likely misconception that produces the option",
              "The feedback text",
              "The next step, such as try again or see a worked example",
              "The pass mark for the tutorial, repeated beside every option",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: it decides what the feedback must say.",
              "Yes: the actual words learners will see.",
              "Yes: it links the feedback to the attempt ladder.",
              "No: the pass mark belongs to the scoring rule, not to each option's feedback.",
            ],
            explain: "A feedback script records option, correctness, misconception, feedback text and next step.",
          },
          {
            type: "single",
            prompt: "Why should correct answers also get a reason in their feedback?",
            options: [
              "Because a bare \"Correct\" tends to make learners stop trying later questions",
              "Because learners may be right by luck or for the wrong reason",
              "Because a reason lets the tutorial score how confident the learner was",
              "Because the reason then replaces feedback on each of the wrong options",
            ],
            answer: 1,
            feedback: [
              "Nothing suggests this; the concern is a right answer reached by luck or faulty reasoning.",
              "Correct: one sentence of reasoning confirms correct thinking and corrects a lucky guess.",
              "Showing a reason does not measure confidence or change the score.",
              "Learners who choose a wrong option never see this reason, so each wrong option still needs its own feedback.",
            ],
            explain: "Explaining why a correct answer is right reinforces the reasoning and catches lucky guesses.",
          },
          {
            type: "order",
            prompt: "Put the rungs of a typical attempt ladder in order.",
            items: [
              "First wrong attempt: a targeted hint pointing to the step to check",
              "Second wrong attempt: a misconception-specific explanation or worked example",
              "Attempts used up: show the correct answer with a worked solution",
              "Give a fresh, similar question to practise again",
            ],
            explain: "Support increases with each wrong attempt, then the learner sees the solution and practises on a new question.",
          },
          {
            type: "fill",
            prompt: "Feedback that states only whether a response is right or wrong is called ____ feedback.",
            accept: ["verification"],
            explain: "Verification feedback gives only the verdict, with no reason or next step.",
          },
          {
            type: "scenario",
            scenario:
              "Using the warehouse rule (10 points for a first-try correct answer, minus 3 for each extra try, never below 0, and 0 if never correct), a learner's attempts are [1, 2, 0, 5].",
            prompt: "What is their total score?",
            options: ["17", "21", "14", "18"],
            answer: 0,
            feedback: [
              "Correct: 10 + 7 + 0 + 0 = 17, because five tries would give -2, which is floored at 0.",
              "This adds 4 for the last question, which is the score for three tries, not five.",
              "This treats the second question as if it took three tries.",
              "This scores the last question as 1 point, which is the value for four tries.",
            ],
            explain: "First try 10, second try 7, never correct 0, five tries 10 - 12 = -2, floored at 0. Total 17.",
          },
        ],
      },
    },
    {
      id: "tutorial-logic",
      title: "Tutorial logic",
      summary: "Describe tutorial behaviour as state, variables, conditions, triggers and attempt counts, and implement it in short JavaScript functions.",
      lessons: [
        {
          id: "state-and-variables",
          title: "State and variables: what a tutorial remembers",
          objectives: [
            "Identify the state a tutorial must remember to deliver a given behaviour",
            "Specify variables with a name, type, starting value and the events that change them",
            "Write a completion rule as a check over recorded state, and implement it in JavaScript",
          ],
          body: `Every behaviour you have designed so far, from attempt ladders to fading and remedial branches, depends on the tutorial remembering things. A tutorial that cannot remember how many attempts a learner has used cannot show a hint on the second one. This module turns those designs into logic: first the concepts, which apply in any authoring tool, then short JavaScript functions that implement them. If JavaScript is new to you, [JavaScript Fundamentals](#/course/javascript-fundamentals) is useful preparation, and every exercise has hints.

## State

A tutorial's **state** is everything it remembers at a given moment: which screen the learner is on, which answers they gave, how many attempts they have used, which interactions are finished. When anything happens, such as a click, an answer or a screen loading, the tutorial reads its state, decides what to do, and usually updates the state.

## Variables

State is stored in **variables**: named values that can change. Authoring tools call them variables too, and most let you create them in a panel without writing code. Each variable has a type.

| Type | Holds | Tutorial example |
|---|---|---|
| Number | A count or score | \`attempts\`, \`score\` |
| True/false (Boolean) | Whether something is so | \`showWorkedExample\`, \`hintUsed\` |
| Text (string) | Words | \`learnerRole\`, \`chosenAnswer\` |
| List (array) | Several values in order | \`completedScreens\` |

## Worked example: specifying state for a rota app tutorial

:::example A variable table for ShiftPal
A café chain is building an onboarding tutorial for **ShiftPal**, a fictional rota app. Staff learn to check their shifts, request a swap and book holiday. The designer writes a variable table before anything is built.

| Variable | Type | Starts as | Changes when |
|---|---|---|---|
| step | Number | 0 (counting from 0) | The learner presses Continue or is routed by a branch |
| attempts | Number | 0 | A practice answer is wrong (add 1); a new question starts (reset to 0) |
| showWorkedExample | True/false | false | attempts reaches 2 on a question |
| reviewSteps | List | empty | A third wrong answer on a step adds that step, for a supervisor to follow up |
| swapSimStatus | Text | "not-started" | The learner opens the swap simulation ("in-progress") or finishes it ("complete") |
| completedScreens | List | empty | Each screen's last interaction is finished |

Writing the table first exposed a gap: nobody had decided whether the optional welcome video counts towards completion. The team decided it does not, and recorded that in the completion rule.
:::

In code, the same state is often kept in one object:

\`\`\`javascript
const state = {
  step: 0,
  attempts: 0,
  showWorkedExample: false,
};
\`\`\`

## Completion rules

Learning platforms usually record whether a learner has completed a tutorial, and sometimes a score. "Complete" must be defined. Common rules are "visited every screen", "finished every required interaction" and "passed the final check". The first is easy to meet without learning anything. The second and third say more. Whatever you choose, write it as a precise check over state: "every interaction marked required has the status complete".

## How the platform hears about it

A tutorial reports its results to a learning platform through a packaging standard, which your authoring tool usually chooses when you publish. Most tools offer one or more of these:

| Standard | What it reports |
|---|---|
| SCORM 1.2 | One status field mixing the two ideas: "passed", "completed", "failed", "incomplete", "browsed" or "not attempted" |
| SCORM 2004 | Two separate fields: completion status ("completed", "incomplete" and others) and success status ("passed", "failed" or "unknown") |
| xAPI and cmi5 | Statements such as "completed" and "passed"; cmi5 is an xAPI profile that also tells the platform which of these a unit needs before the learner can move on |

The useful distinction is **completion** (did the learner finish?) versus **success** (did they meet the standard?). Your completion rule decides when the package reports "completed"; a pass mark, if you have one, decides "passed". Check which of the two your organisation's platform actually tracks before you design around it. The [Learning Content Interoperability](#/course/learning-content-interoperability) course covers these standards in depth.

## Misconception: "Logic is the developer's problem, not the designer's"

Designers sometimes hand over a storyboard that says "show a hint if they're struggling" and leave the rest to the developer. "Struggling" is not a condition a computer can test. The developer then invents a rule, which may not match the design intent, and nobody notices until testing. Specifying state, with variable names, starting values and the events that change them, is design work. It forces decisions such as whether optional content counts towards completion, which are learning decisions, not technical ones.

## In practice

Designers add a variable table to the storyboard or design document, and refer to variables by name in the interaction briefs: "If attempts = 2, set showWorkedExample to true." Developers working in an authoring tool create the same variables in its variable panel; developers working in plain HTML and JavaScript keep them in an object like the one above. In the exercise you will write the completion rule for ShiftPal as a function.`,
          keyTerms: [
            { term: "State", definition: "Everything a tutorial remembers at a given moment." },
            { term: "Variable", definition: "A named value in a tutorial's state that can change, with a type such as number, true/false, text or list." },
            { term: "Completion rule", definition: "A precise check over state that decides whether a learner has completed a tutorial." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Write the completion rule",
            prompt: `**Optional coding route.** The design skill assessed here is the rule written in plain words below. If you do not write code, try the rule on paper, then open the solution and annotate each line with the part of the rule it implements.

Write a function \`isComplete(progress)\` that decides whether a learner has completed the ShiftPal tutorial.

**What it receives:** \`progress\` is an array of interaction records. Each record is an object with three properties:

- \`id\`: a text name for the interaction, such as \`"swap-shift-sim"\`
- \`required\`: \`true\` if the interaction counts towards completion, \`false\` if it is optional
- \`status\`: one of \`"not-started"\`, \`"in-progress"\` or \`"complete"\`

**What it returns:** \`true\` if every record with \`required: true\` has the status \`"complete"\`; otherwise \`false\`. Optional records never affect the result. If there are no required records (including an empty array), return \`true\`.

That last rule is a convention, not a recommendation: an empty list is "complete" only because nothing required is unfinished. In a real build, treat an empty or missing record list as a setup error and report the tutorial as not complete, so that a broken package cannot mark every learner as done.`,
            starter: `function isComplete(progress) {
  // Look at each record in progress.
  // If a record is required and its status is not "complete",
  // the tutorial is not complete.
  return false;
}`,
            solution: `function isComplete(progress) {
  for (const record of progress) {
    if (record.required && record.status !== "complete") {
      return false;
    }
  }
  return true;
}`,
            tests: [
              { name: "all required interactions complete", check: "isComplete([{ id: 'quiz', required: true, status: 'complete' }, { id: 'swap-shift-sim', required: true, status: 'complete' }]) === true" },
              { name: "an optional interaction not started does not matter", check: "isComplete([{ id: 'welcome-video', required: false, status: 'not-started' }, { id: 'quiz', required: true, status: 'complete' }]) === true" },
              { name: "a required interaction in progress means not complete", check: "isComplete([{ id: 'quiz', required: true, status: 'complete' }, { id: 'swap-shift-sim', required: true, status: 'in-progress' }]) === false" },
              { name: "a required interaction not started means not complete", check: "isComplete([{ id: 'holiday-request', required: true, status: 'not-started' }]) === false" },
              { name: "an empty array counts as complete", check: "isComplete([]) === true" },
            ],
            hints: [
              "Loop through the records with for (const record of progress) { ... }.",
              "The condition you are looking for is a required record that is not complete: record.required && record.status !== \"complete\".",
              "As soon as you find one such record you know the answer, so return false straight away inside the loop.",
              "If the loop finishes without returning, no required record was incomplete, so return true after the loop.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A storyboard says: \"If the learner seems confused, offer extra help.\" The developer asks what this means in terms of the tutorial's variables.",
              prompt: "Which specification is best?",
              options: [
                "\"When attempts reaches 2, set showWorkedExample to true.\"",
                "\"Offer help whenever it seems appropriate for the learner.\"",
                "\"The developer should decide what confused means in practice.\"",
                "\"When the learner has been stuck for a while, show a suitable hint.\"",
              ],
              answer: 0,
              feedback: [
                "Correct: it names a variable, a testable condition and the change in state.",
                "\"Appropriate\" is still not a condition a computer can test.",
                "This is a learning decision; leaving it to the developer risks a rule that does not match the design intent.",
                "\"Stuck\", \"a while\" and \"suitable\" cannot be checked by the software.",
              ],
              explain: "Behaviour must be specified as testable conditions over named variables.",
            },
            {
              type: "single",
              prompt: "Which completion rule gives the most meaningful evidence that a learner engaged with a tutorial's practice?",
              options: [
                "The learner opened the tutorial",
                "The learner visited every screen",
                "The learner spent at least 20 minutes in the tutorial",
                "Every required interaction has the status complete",
              ],
              answer: 3,
              feedback: [
                "Opening shows nothing about engagement.",
                "Visiting screens can be done by clicking Continue repeatedly.",
                "Time spent can include time away from the screen.",
                "Correct: it requires learners to finish the interactions that matter.",
              ],
              explain: "Completion rules over required interactions say more than visits or time.",
            },
          ],
          takeaways: [
            "State is everything a tutorial remembers; variables hold it as numbers, true/false values, text and lists.",
            "Write a variable table with names, types, starting values and the events that change them.",
            "Define completion as a precise check over state, such as every required interaction being complete.",
          ],
          resources: [
            { title: "JavaScript Guide (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", note: "Variables, objects, arrays and loops" },
          ],
        },
        {
          id: "conditions-and-triggers",
          title: "Conditions and triggers",
          objectives: [
            "Write tutorial behaviour as trigger, condition and action rules",
            "Combine conditions with and, or and not, and check them for gaps",
            "Implement per-option feedback selection with conditions in JavaScript",
          ],
          body: `State says what the tutorial remembers. **Triggers** and **conditions** say when it acts and what it does. Almost every behaviour in a tutorial can be written as one sentence: *when* something happens, *if* something is true, *then* do something.

## Trigger, condition, action

| Part | Question it answers | Examples |
|---|---|---|
| Trigger | When does the tutorial check? | The learner presses Check; a screen loads; a timer ends; a variable changes |
| Condition | What must be true? | The chosen option is the correct one; attempts equals 2; the learner's role is "manager" |
| Action | What happens? | Show feedback; add 1 to attempts; go to screen 7; mark the interaction complete |

Authoring tools present this in different ways: as "triggers" attached to buttons, as "actions" with "conditions", or as event handlers in code. The thinking is the same.

## Combining conditions

Conditions combine with **and** (both must be true), **or** (either can be true) and **not** (the opposite). In JavaScript these are written \`&&\`, \`||\` and \`!\`. Combinations are where gaps hide. A rule such as "If the answer is wrong and attempts is less than 2, show a hint" says nothing about what happens when attempts is 2 or more. Every condition needs an "otherwise".

A quick check is to list every combination of the variables involved and make sure each has an action. With two true/false conditions there are four combinations; it takes a minute to write them down and often reveals a missing case.

## Case study: feedback logic for one question

:::example From feedback script to rules
The ShiftPal tutorial asks: "Your manager has approved a shift swap. Where do you check that it has been saved?" There are four options. The feedback script (module 4) gives text for each one.

The designer writes the rules:

| When | If | Then |
|---|---|---|
| Learner presses Check | No option is selected | Say "Please choose an answer." and do nothing else |
| Learner presses Check | The selected option is the correct one | Show "Correct. " followed by that option's feedback; mark the question complete |
| Learner presses Check | The selected option is not the correct one | Show "Not quite. " followed by that option's feedback; add 1 to attempts |

Then the designer checks for gaps. What if the learner presses Check twice on the same wrong answer? The team decides the second press counts as another attempt only if the selection has changed, and adds that rule.
:::

In code, the question can be stored as data, so the same function works for every question:

\`\`\`javascript
const question = {
  prompt: "Where do you check that a swap has been saved?",
  options: ["My shifts", "Messages", "Team rota", "Settings"],
  correct: 0,
  feedback: [
    "Approved swaps appear in My shifts with a swap icon and a text label.",
    "Messages shows the approval notice, but not whether the rota was updated.",
    "Team rota shows everyone's shifts; check your own list first.",
    "Settings controls notifications, not shifts.",
  ],
};
\`\`\`

Keeping feedback as data, separate from the logic, means writers can edit the words without touching code, and every question follows the same rules.

## Watch out for: "If it works for the right answer, it works"

Designers and developers often test a question by choosing the right answer, seeing "Correct", and moving on. Most of a tutorial's logic lives in the other branches: each wrong option, no selection, repeated presses, running out of attempts. Learners will hit all of them. Test every option and every "otherwise", ideally with a table of inputs and expected results, which is what the tests in the exercise below do.

## At work

Designers write trigger-condition-action tables in the storyboard for any non-trivial screen. Developers implement them in the authoring tool's trigger panel or in code, and testers use the same table as a checklist. Storing questions, options and feedback as data is common in plain-web builds and in content libraries such as H5P, where authors fill in forms rather than write logic.`,
          keyTerms: [
            { term: "Trigger", definition: "An event that causes the tutorial to check conditions and act, such as pressing Check." },
            { term: "Condition", definition: "A test over state or input that must be true for an action to happen." },
            { term: "Action", definition: "What the tutorial does when a trigger fires and its condition is true." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Select the feedback for an answer",
            prompt: `**Optional coding route.** The design skill assessed here is the rule written in plain words below. If you do not write code, try the rule on paper, then open the solution and annotate each line with the part of the rule it implements.

Write a function \`feedbackFor(question, chosenIndex)\` that returns the feedback text to show after the learner presses Check.

**What it receives:**

- \`question\`: an object like the one in the lesson, with an \`options\` array, a \`correct\` property (the index of the correct option, counting from 0) and a \`feedback\` array holding one feedback string per option, in the same order as \`options\`.
- \`chosenIndex\`: the index of the option the learner selected, counting from 0. If nothing is selected it may be \`null\`, \`-1\` or another value that is not a valid index.

**What it returns:** a string.

- If \`chosenIndex\` is not a whole number from 0 up to the last index of \`options\`, return exactly \`"Please choose an answer."\`
- If \`chosenIndex\` is the correct index, return \`"Correct. "\` followed by that option's feedback.
- Otherwise return \`"Not quite. "\` followed by that option's feedback.`,
            starter: `function feedbackFor(question, chosenIndex) {
  // 1. Check that chosenIndex is a whole number and a valid index.
  //    If not, return "Please choose an answer."
  // 2. If it is the correct index, return "Correct. " + the feedback.
  // 3. Otherwise return "Not quite. " + the feedback.
  return "";
}`,
            solution: `function feedbackFor(question, chosenIndex) {
  const valid =
    Number.isInteger(chosenIndex) &&
    chosenIndex >= 0 &&
    chosenIndex < question.options.length;
  if (!valid) {
    return "Please choose an answer.";
  }
  if (chosenIndex === question.correct) {
    return "Correct. " + question.feedback[chosenIndex];
  }
  return "Not quite. " + question.feedback[chosenIndex];
}`,
            tests: [
              { name: "correct option gets Correct plus its feedback", check: "feedbackFor({ options: ['A', 'B', 'C'], correct: 1, feedback: ['fa', 'fb', 'fc'] }, 1) === 'Correct. fb'" },
              { name: "wrong option gets Not quite plus its own feedback", check: "feedbackFor({ options: ['A', 'B', 'C'], correct: 1, feedback: ['fa', 'fb', 'fc'] }, 2) === 'Not quite. fc'" },
              { name: "first option works when it is wrong", check: "feedbackFor({ options: ['A', 'B'], correct: 1, feedback: ['fa', 'fb'] }, 0) === 'Not quite. fa'" },
              { name: "no selection (null) asks for an answer", check: "feedbackFor({ options: ['A', 'B'], correct: 0, feedback: ['fa', 'fb'] }, null) === 'Please choose an answer.'" },
              { name: "-1 asks for an answer", check: "feedbackFor({ options: ['A', 'B'], correct: 0, feedback: ['fa', 'fb'] }, -1) === 'Please choose an answer.'" },
              { name: "an index past the last option asks for an answer", check: "feedbackFor({ options: ['A', 'B'], correct: 0, feedback: ['fa', 'fb'] }, 2) === 'Please choose an answer.'" },
            ],
            hints: [
              "Number.isInteger(chosenIndex) is false for null, undefined and text, so it handles \"nothing selected\" for you.",
              "A valid index is also at least 0 and less than question.options.length. Combine the three checks with &&.",
              "If the index is not valid, return \"Please choose an answer.\" before doing anything else.",
              "Compare with question.correct using ===, then join the prefix and the feedback with +, for example \"Correct. \" + question.feedback[chosenIndex].",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A storyboard rule reads: \"When the learner presses Check, if the answer is wrong and attempts is less than 2, show a hint.\" No other rules are written for this screen.",
              prompt: "What is missing?",
              options: [
                "Nothing; the rule already covers every case a learner could meet on this screen.",
                "Rules for a right answer, and for a wrong answer once attempts reach 2 or more.",
                "A timer trigger to move learners on after a set time.",
                "A rule that hides the hint box again a few seconds after it appears.",
              ],
              answer: 1,
              feedback: [
                "Two important cases have no action at all.",
                "Correct: every condition needs an \"otherwise\"; the right answer and the third wrong attempt are both unhandled.",
                "Nothing in the design needs a timer.",
                "A hint that vanishes is not the gap, and could stop learners finishing reading it.",
              ],
              explain: "List every combination of conditions and make sure each has an action.",
            },
            {
              type: "single",
              prompt: "Why store questions, options and feedback as data rather than writing them into the logic?",
              options: [
                "Writers can edit text without touching code, and one function handles every question.",
                "Data runs faster than logic, so the tutorial loads more quickly on older and slower devices.",
                "It hides the feedback from screen readers until the learner presses Check, which avoids spoiling answers.",
                "Text stored as data is saved with the learner's progress, so resuming needs no extra code.",
              ],
              answer: 0,
              feedback: [
                "Correct: separating content from logic makes both easier to change and keeps behaviour consistent.",
                "Speed is not the reason, and the difference would be negligible.",
                "Feedback must be available to screen readers; hiding it would be a barrier.",
                "Question data and a learner's saved progress are separate; resuming still has to be built.",
              ],
              explain: "Keeping content as data separates what learners read from how the tutorial behaves.",
            },
          ],
          takeaways: [
            "Write tutorial behaviour as trigger, condition and action rules.",
            "Every condition needs an \"otherwise\"; list combinations to find gaps.",
            "Store questions and feedback as data, and test every branch, not just the right answer.",
          ],
        },
        {
          id: "attempts-and-branching",
          title: "Attempt counts and branching",
          objectives: [
            "Describe an attempt ladder as a table of states and transitions",
            "Identify dead ends and loops in branching logic",
            "Implement a next-step rule that advances on success, shows a worked example after repeated errors and limits the number of attempts",
          ],
          body: `Module 4 designed attempt ladders and module 3 introduced remedial branching. Both are the same kind of logic: the tutorial moves between states depending on what the learner does. This lesson shows how to specify that movement precisely and check it for traps.

## States and transitions

A **transition** is a move from one state to another, caused by an event. A **transition table** lists each starting state, the event, and the new state. It is the most reliable way to specify branching, because you can check it line by line.

For the ShiftPal practice questions, the rule follows the module 4 attempt ladder: after a correct answer, advance to the next step; after two wrong answers on the same step, show a worked example; after a third wrong answer, show the correct answer with its worked solution, add the step to a review list so a supervisor can follow it up, and advance.

| Current state | Event | New state |
|---|---|---|
| Step 3, 0 wrong attempts, no worked example | Correct answer | Step 4, 0 wrong attempts, no worked example |
| Step 3, 0 wrong attempts, no worked example | Wrong answer | Step 3, 1 wrong attempt, no worked example |
| Step 3, 1 wrong attempt, no worked example | Wrong answer | Step 3, 2 wrong attempts, worked example shown |
| Step 3, 2 wrong attempts, worked example shown | Correct answer | Step 4, 0 wrong attempts, no worked example |
| Step 3, 2 wrong attempts, worked example shown | Wrong answer | Answer and worked solution shown; then Step 4, 0 wrong attempts, no worked example, step 3 added to the review list |

Notice two details that are easy to forget. Advancing **resets** the attempt count and hides the worked example, so the next question starts fresh. And the third wrong answer has a defined exit: the learner sees the answer, the step is flagged for follow-up, and the tutorial moves on. Without that row, a learner who cannot yet answer would be stuck on the step forever.

## Worked example: finding traps in a branch map

:::example Reviewing a branching plan for a first-aid refresher
A sports club's online first-aid refresher for volunteer coaches has a branching plan. A reviewer checks it with three questions.

1. **Can every path reach the end?** The path "wrong answer on the recovery position, then wrong again" goes to a remedial video, which returns to the same question. A coach who keeps answering wrongly loops forever. *Fix:* after the worked example and one more wrong answer, show the answer with an explanation, flag the topic for a follow-up session, and continue.
2. **Is there a dead end?** One remedial screen has no Continue button because the developer copied a screen from the end of the course. *Fix:* add the transition back to the main path.
3. **Does every state have a rule for every event?** The plan says what happens on a correct or wrong answer, but not if the coach closes the tutorial halfway. *Fix:* save the current step and attempts, and resume there.
:::

In code, a next-step rule can be a function that receives the current state and what just happened, and returns the new state:

\`\`\`javascript
// state looks like: { step: 3, attempts: 1, showWorkedExample: false, reviewSteps: [] }
const newState = nextStep(state, false); // false means the answer was wrong
\`\`\`

Returning a *new* object, rather than changing the old one, makes the logic easier to test: you can call the function with any state and check the result, without setting up a whole tutorial.

## Misconception: "Learners will always take the main path"

Designers tend to picture the learner who answers correctly first time. Real learners make every mistake the logic allows, close the browser, press Back, double-click and come back a week later. Branching that only works on the main path will fail for exactly the learners who most need support. Walk every row of the transition table, and add rows for leaving and resuming.

## In practice

Teams draw branch maps as flowcharts for discussion, then convert them to transition tables for building and testing. Tools that support branching, from authoring tools to Twine, show the map visually; the table is still worth writing, because it makes missing events obvious. You will implement the ShiftPal rule in the exercise, and Lesson 5.4 wires it to a working screen.`,
          keyTerms: [
            { term: "Transition", definition: "A move from one state to another caused by an event, such as a wrong answer." },
            { term: "Transition table", definition: "A table listing each current state, event and resulting new state." },
            { term: "Dead end", definition: "A state in branching logic from which the learner cannot continue." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Write the next-step rule",
            prompt: `**Optional coding route.** The design skill this lesson assesses is the transition table above. If you do not write code, try the steps in plain words, then open the solution and annotate each line with the table row it implements.

Write a function \`nextStep(state, answerCorrect)\` that implements the ShiftPal transition table from this lesson.

**What it receives:**

- \`state\`: an object with four properties: \`step\` (a whole number, the current question), \`attempts\` (a whole number, how many wrong answers the learner has given on this step so far), \`showWorkedExample\` (\`true\` or \`false\`) and \`reviewSteps\` (an array of the step numbers flagged for follow-up).
- \`answerCorrect\`: \`true\` if the learner just answered correctly, \`false\` if not.

**What it returns:** a **new** object with the same four properties. Do not change the object you were given, or its \`reviewSteps\` array.

- If the answer is correct: \`step\` goes up by 1, \`attempts\` becomes 0, \`showWorkedExample\` becomes \`false\` and \`reviewSteps\` is unchanged.
- If the answer is wrong and this is the first or second wrong answer on the step: \`step\` stays the same and \`attempts\` goes up by 1. \`showWorkedExample\` is \`true\` if the new \`attempts\` value is 2, otherwise \`false\`. \`reviewSteps\` is unchanged.
- If the answer is wrong and this is the third wrong answer on the step: the tutorial will show the answer and worked solution, so the state moves on. \`step\` goes up by 1, \`attempts\` becomes 0, \`showWorkedExample\` becomes \`false\`, and \`reviewSteps\` is a new array with the current step added at the end.`,
            starter: `function nextStep(state, answerCorrect) {
  // If answerCorrect is true, return a new object for the next step.
  // Otherwise, work out the new number of attempts.
  // On the third wrong answer, move on and add this step to a new reviewSteps array.
  // Otherwise, stay on the step and set showWorkedExample from the new attempts.
  return state;
}`,
            solution: `function nextStep(state, answerCorrect) {
  if (answerCorrect) {
    return { step: state.step + 1, attempts: 0, showWorkedExample: false, reviewSteps: state.reviewSteps };
  }
  const attempts = state.attempts + 1;
  if (attempts >= 3) {
    return { step: state.step + 1, attempts: 0, showWorkedExample: false, reviewSteps: [...state.reviewSteps, state.step] };
  }
  return { step: state.step, attempts: attempts, showWorkedExample: attempts >= 2, reviewSteps: state.reviewSteps };
}`,
            tests: [
              { name: "a correct answer advances and resets", check: "(r => r.step === 4 && r.attempts === 0 && r.showWorkedExample === false && r.reviewSteps.length === 0)(nextStep({ step: 3, attempts: 0, showWorkedExample: false, reviewSteps: [] }, true))" },
              { name: "a first wrong answer adds an attempt without the worked example", check: "(r => r.step === 3 && r.attempts === 1 && r.showWorkedExample === false && r.reviewSteps.length === 0)(nextStep({ step: 3, attempts: 0, showWorkedExample: false, reviewSteps: [] }, false))" },
              { name: "a second wrong answer shows the worked example", check: "(r => r.step === 3 && r.attempts === 2 && r.showWorkedExample === true)(nextStep({ step: 3, attempts: 1, showWorkedExample: false, reviewSteps: [] }, false))" },
              { name: "a correct answer after the worked example advances and resets", check: "(r => r.step === 4 && r.attempts === 0 && r.showWorkedExample === false)(nextStep({ step: 3, attempts: 2, showWorkedExample: true, reviewSteps: [] }, true))" },
              { name: "a third wrong answer moves on and flags the step for review", check: "(r => r.step === 4 && r.attempts === 0 && r.showWorkedExample === false && r.reviewSteps.length === 1 && r.reviewSteps[0] === 3)(nextStep({ step: 3, attempts: 2, showWorkedExample: true, reviewSteps: [] }, false))" },
              { name: "earlier flagged steps are kept", check: "(r => r.step === 6 && r.reviewSteps.join(',') === '2,5')(nextStep({ step: 5, attempts: 2, showWorkedExample: true, reviewSteps: [2] }, false))" },
              { name: "the original state object and its array are not changed", check: "(s => { nextStep(s, false); nextStep(s, true); return s.step === 1 && s.attempts === 2 && s.showWorkedExample === true && s.reviewSteps.length === 0; })({ step: 1, attempts: 2, showWorkedExample: true, reviewSteps: [] })" },
            ],
            hints: [
              "Start with if (answerCorrect) { ... } and return a brand-new object inside it: { step: state.step + 1, attempts: 0, showWorkedExample: false, reviewSteps: state.reviewSteps }.",
              "For a wrong answer, first work out the new count: const attempts = state.attempts + 1;",
              "Check the limit next: if (attempts >= 3) { ... }. Build the new list with [...state.reviewSteps, state.step], which copies the old array and adds the step without changing the original.",
              "For the first and second wrong answers, attempts >= 2 is itself true or false, so you can use it directly as the value of showWorkedExample.",
              "Always build and return a new object with { ... }; never write state.attempts = ... or state.reviewSteps.push(...), because that changes what you were given.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A branch map sends any learner who answers question 5 wrongly to a remedial screen, which always returns them to question 5. There is no limit on attempts.",
              prompt: "What problem should a reviewer flag?",
              options: [
                "A dead end: the remedial screen has no way back to the main path.",
                "Nothing: learners will eventually get it right if they keep trying.",
                "An endless loop for learners who keep getting it wrong; add a limit.",
                "The remedial screen should come before question 5 for every learner.",
              ],
              answer: 2,
              feedback: [
                "There is a way out, but only by answering correctly, which some learners cannot yet do.",
                "Some learners will not, and they are the ones who most need a way forward.",
                "Correct: without a limit the loop can trap learners; after support, show the answer and move on.",
                "Forcing remediation on everyone ignores those who already know the answer.",
              ],
              explain: "Check every path can reach the end; unlimited loops trap the learners who struggle most.",
            },
            {
              type: "single",
              prompt: "In the ShiftPal rule, why does advancing to the next step reset attempts to 0?",
              options: [
                "To make the learner's score higher on the questions that follow",
                "So the next question starts fresh, unaffected by errors on the last one",
                "So that the attempt count can be reported as the learner's score",
                "So that the tutorial counts as complete as soon as every step has been reached",
              ],
              answer: 1,
              feedback: [
                "The reset is about the next question's support, not scoring.",
                "Correct: attempts count wrong answers on the current step only.",
                "Attempts count wrong answers on one step; they are not the score.",
                "Completion is decided by a separate rule.",
              ],
              explain: "Attempts belong to the current step, so they reset when the step changes.",
            },
          ],
          takeaways: [
            "Specify branching as a transition table of current state, event and new state.",
            "Check for dead ends, endless loops and events with no rule, including leaving and resuming.",
            "A next-step function that returns a new state is easy to test against the table.",
          ],
          resources: [
            { title: "Twine", url: "https://twinery.org/", note: "An open-source tool for mapping and building branching structures" },
          ],
        },
        {
          id: "worked-build-accessible-question",
          title: "Worked build: one accessible question with an attempt ladder",
          objectives: [
            "Connect a question's logic to an accessible screen built from native HTML controls",
            "Save and resume a learner's place in a tutorial with the browser's local storage",
            "Map variables, triggers, conditions and actions to the panels of an authoring tool",
          ],
          body: `So far this module has specified tutorial logic and written it as small functions. A capstone also needs a screen that a learner can use. This lesson puts the pieces together in one complete build: ShiftPal practice questions on native HTML controls, wired to \`feedbackFor\` from Lesson 5.2 and \`nextStep\` from Lesson 5.3, with save and resume.

This is an **optional coding route**. If you will build your capstone in an authoring tool, read the build for its logic, then use the panel table near the end. The build is also a starter you may copy and extend for the capstone.

## The screen

Every control is a native HTML element, so the browser provides keyboard support. The feedback region and the worked-example panel exist from the start; the script only changes their content and visibility.

\`\`\`html
<section aria-labelledby="q-heading">
  <h2 id="q-heading" tabindex="-1">Question 1</h2>
  <form id="q-form">
    <fieldset>
      <legend id="q-prompt"></legend>
      <div id="q-options"></div>
    </fieldset>
    <button type="submit">Check answer</button>
  </form>
  <div role="status" id="q-feedback"></div>
  <div id="q-worked" hidden></div>
  <button type="button" id="q-next" hidden>Next question</button>
</section>
\`\`\`

## The script

Paste your \`feedbackFor\` and \`nextStep\` functions (or the exercise solutions) above this script. Each question object is the one from Lesson 5.2, plus a \`workedExample\` string. Here \`step\` counts from 0, so it can index the \`questions\` array directly.

\`\`\`javascript
const questions = [/* question objects, each with a workedExample */];
const KEY = "shiftpal-practice";
let state = JSON.parse(localStorage.getItem(KEY) || "null")
  || { step: 0, attempts: 0, showWorkedExample: false, reviewSteps: [] };
let shown = state.step; // the question on screen
let lastCounted = null; // the last answer counted for this question
let lastMessage = ""; // the feedback given for it
let timer;

const $ = (id) => document.getElementById(id);
const save = () => localStorage.setItem(KEY, JSON.stringify(state));

// Clear the region, then write to it, so that a repeated message is announced again.
function announce(message) {
  clearTimeout(timer);
  $("q-feedback").textContent = "";
  timer = setTimeout(() => { $("q-feedback").textContent = message; }, 100);
}

function render(moveFocus) {
  lastCounted = null;
  const q = questions[shown];
  announce("");
  $("q-next").hidden = true;
  if (!q) {
    $("q-heading").textContent = "Practice complete";
    $("q-form").hidden = true;
    $("q-worked").hidden = true;
  } else {
    $("q-heading").textContent = "Question " + (shown + 1) + " of " + questions.length;
    $("q-prompt").textContent = q.prompt;
    $("q-options").replaceChildren(...q.options.map((text, i) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "answer";
      input.value = String(i);
      label.append(input, " " + text);
      return label;
    }));
    $("q-worked").textContent = q.workedExample;
    $("q-worked").hidden = !state.showWorkedExample;
  }
  if (moveFocus) $("q-heading").focus();
}

$("q-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (state.step !== shown) return announce("This question is finished. Choose Next question. " + lastMessage);
  const q = questions[shown];
  const picked = $("q-form").querySelector("input[name=answer]:checked");
  const chosenIndex = picked ? Number(picked.value) : null;
  if (chosenIndex !== null && chosenIndex === lastCounted) {
    return announce("You have already checked this answer. Choose a different one. " + lastMessage);
  }
  let message = feedbackFor(q, chosenIndex);
  if (chosenIndex !== null) {
    lastCounted = chosenIndex;
    state = nextStep(state, chosenIndex === q.correct);
    save();
    const exhausted = state.step !== shown && chosenIndex !== q.correct;
    if (exhausted) message += " The answer is: " + q.options[q.correct] + ". A worked solution is shown below.";
    else if (state.showWorkedExample) message += " A worked example is shown below the question.";
    $("q-worked").hidden = !(exhausted || state.showWorkedExample);
    $("q-next").hidden = state.step === shown;
    lastMessage = message;
  }
  announce(message);
});

$("q-next").addEventListener("click", () => {
  shown = state.step;
  render(true);
});

render(false);
\`\`\`

## Why it is accessible

- **Names and grouping.** The question is the fieldset's legend, so a screen reader reads it with each option.
- **Keyboard.** Radio buttons and buttons work with Tab, the arrow keys, Space and Enter without extra code.
- **Feedback.** The verdict is written into a \`role="status"\` region, so it is announced without moving focus, and it starts with a word ("Correct." or "Not quite."), not a colour. Module 6 explains both rules.
- **Focus.** After Check, focus stays where it was. Only Next moves focus, to the new question's heading, which has \`tabindex="-1"\` so the script can focus it.
- **No trap.** On the third wrong answer the learner sees the answer and a Next button, as the transition table requires. Pressing Check with nothing selected only asks for an answer and is not counted. Pressing Check again without changing the answer is not counted either, but it still gets a reply: the script says the answer has already been checked and repeats the feedback.

## Saving and resuming

\`localStorage\` keeps a small text value in this browser on this device, so the script saves the whole state after every counted answer and reads it back on load. A learner who closes the tab after one wrong answer returns to the same question with one attempt recorded. Two limits matter: the saved state does not follow the learner to another device, and clearing browser data erases it. When a tutorial runs inside a learning platform, the package normally stores resume data and results through the platform instead (see Lesson 5.1).

## The same logic in an authoring tool

Authoring tools use different names for the same four ideas. Look for these panels:

| Idea | In this build | Typical authoring-tool equivalent |
|---|---|---|
| Variable | \`state.attempts\`, \`state.showWorkedExample\` | A variables panel: create a number "attempts" starting at 0 and a true/false "showWorkedExample" |
| Trigger | The form's submit event (Check) | A trigger or interaction attached to the Check button |
| Condition | \`chosenIndex === q.correct\`, \`attempts >= 3\` | An "if" clause or condition on the trigger |
| Action | Write feedback, show the worked example, show Next | Show a layer or feedback panel, set a variable, jump to the next slide |
| Saved state | \`localStorage\` | A resume or bookmarking setting, with data stored by the platform |

Whichever route you take, test the build against the transition table: every row should be something you can make happen on screen.`,
          keyTerms: [
            { term: "localStorage", definition: "A browser feature that keeps small text values for a site on one device, so a page can save and restore state." },
            { term: "Starter build", definition: "A small working example that a capstone can copy and extend, rather than starting from a blank page." },
          ],
          exercise: {
            type: "reflect",
            title: "Map one capstone question to your build",
            prompt: `Choose one practice question from your Copperfield Leisure Trust capstone, such as the pro-rata fee calculation. Whichever tool you will build in, write the logic you will set up for it:

1. A variable table: each variable's name, type, starting value and when it changes.
2. A trigger, condition and action table covering a correct answer, the first, second and third wrong answers, and Check with no answer.
3. One sentence on how the learner resumes if they leave part-way through.`,
            guidance: `A strong answer:

- lists at least attempts, showWorkedExample and a review flag or list, each with a type and a starting value;
- has a row for every event in the transition table, including the third wrong answer, which shows the answer and moves on rather than looping;
- treats Check with no answer, or an entry that cannot be checked, as a prompt that is not counted as an attempt;
- names the panel or code where each rule will live in the chosen tool;
- says where resume data is stored (browser storage or the platform) and what the learner sees on return.`,
            modelAnswer: `**Question:** pro-rata fee, joining on the 21st of a 30-day month (answer £6.00). Tool: an authoring tool with variables and triggers.

| Variable | Type | Starts as | Changes when |
|---|---|---|---|
| attempts | Number | 0 | A wrong fee is checked (add 1); a new question starts (reset to 0) |
| showWorkedExample | True/false | false | attempts reaches 2 |
| needsReview | True/false | false | A third wrong answer on this question |

| When | If | Then |
|---|---|---|
| Check pressed | Field empty or not a number | "Enter the fee as a number of pounds, such as 6.00." Not counted |
| Check pressed | Fee is 6.00 (with or without £) | "Correct. ..." then show Next; reset attempts |
| Check pressed | Wrong, attempts becomes 1 | Hint: "Count the days left, including the 21st." |
| Check pressed | Wrong, attempts becomes 2 | Misconception feedback; set showWorkedExample to true |
| Check pressed | Wrong, attempts becomes 3 | Show £6.00 with the worked solution; set needsReview to true; show Next |

**Resume:** the tool's resume setting is on, so a learner who leaves returns to this question with attempts as they were, stored by the trust's learning platform.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "In the worked build, a learner answers question 2 wrongly once, then closes the tab. The next day they open the tutorial in the same browser.",
              prompt: "What should they see?",
              options: [
                "Question 2, with one wrong attempt still recorded",
                "Question 1, because a reload starts the practice again from the beginning",
                "Question 2 with attempts reset to 0, because returning counts as a new visit",
                "Question 3, because a question left part-way through is skipped",
              ],
              answer: 0,
              feedback: [
                "Correct: the state is saved after every counted answer and read back on load.",
                "The script reads the saved state, so the learner resumes rather than restarting.",
                "The saved state includes attempts, so the count is kept, which also keeps the ladder honest.",
                "Nothing advances the step except a correct answer or a third wrong one.",
              ],
              explain: "Saving the whole state after each counted answer lets the learner resume exactly where they left off.",
            },
            {
              type: "single",
              prompt: "Why does the build show a Next question button instead of loading the next question as soon as the answer is checked?",
              options: [
                "So the attempt count can be saved before the next question loads",
                "So the verdict is announced and read before the screen changes",
                "Because nextStep cannot advance the step until Next is pressed",
                "So learners cannot change their answer after pressing Check",
              ],
              answer: 1,
              feedback: [
                "The state is already saved when Check is pressed, before Next appears.",
                "Correct: changing the screen at once could cut off the announcement and move focus unexpectedly.",
                "nextStep advances the state when Check is pressed; Next only changes what is on screen.",
                "Changing an answer is harmless here; the button exists so feedback can be heard and read.",
              ],
              explain: "Keeping the learner on the screen until they choose to move on lets the status message be heard and the feedback read.",
            },
          ],
          takeaways: [
            "Build questions from native controls, with the question as the legend, a status region for feedback and a heading to focus on each new screen.",
            "Wire the screen to tested logic functions and save the whole state after each counted answer so learners can resume.",
            "In an authoring tool, the same variables, triggers, conditions and actions live in its panels; test either build against the transition table.",
          ],
          resources: [
            { title: "Window: localStorage property (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage", note: "How localStorage saves and reads text values" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which variable type best stores whether the worked example is currently showing?",
            options: ["Text, such as \"yes\" or \"no\"", "List of screen names", "True/false (Boolean)", "Number, such as 0 or 1"],
            answer: 2,
            feedback: [
              "Text could store \"yes\" or \"no\", but it invites spelling mismatches; a Boolean is clearer.",
              "A list holds several values; this is a single yes-or-no fact.",
              "Correct: it is either showing or not.",
              "A number could work as 0 or 1, but a Boolean says what it means.",
            ],
            explain: "Yes-or-no facts are best stored as true/false values.",
          },
          {
            type: "multi",
            prompt: "Which are triggers rather than conditions or actions? Select all that apply.",
            options: [
              "attempts equals 2",
              "The learner presses Check",
              "Show the worked example",
              "A screen finishes loading",
            ],
            answers: [1, 3],
            feedback: [
              "No: this is a condition tested when a trigger fires.",
              "Yes: an event that makes the tutorial check and act.",
              "No: this is an action.",
              "Yes: an event.",
            ],
            explain: "Triggers are events; conditions are tests; actions are what the tutorial does.",
          },
          {
            type: "scenario",
            scenario:
              "Using the ShiftPal rule, the state is { step: 6, attempts: 1, showWorkedExample: false } and the learner answers wrongly. The review list is empty and is not shown.",
            prompt: "What is the new state?",
            options: [
              "{ step: 6, attempts: 2, showWorkedExample: true }",
              "{ step: 7, attempts: 0, showWorkedExample: false }",
              "{ step: 6, attempts: 2, showWorkedExample: false }",
              "{ step: 6, attempts: 1, showWorkedExample: true }",
            ],
            answer: 0,
            feedback: [
              "Correct: the step stays, attempts rises to 2, and 2 or more shows the worked example.",
              "The learner advances after a correct answer or a third wrong one; this is only the second wrong answer.",
              "Two wrong attempts should show the worked example.",
              "The attempt count must go up after a wrong answer.",
            ],
            explain: "A wrong answer keeps the step, adds an attempt, and shows the worked example when attempts reaches 2.",
          },
          {
            type: "order",
            prompt: "Put these steps for specifying and checking tutorial logic in a sensible order.",
            items: [
              "List the variables with types and starting values",
              "Write the trigger, condition and action rules and the transition table",
              "Check every combination and path for gaps, dead ends and loops",
              "Test each row with real inputs, including wrong answers and leaving midway",
            ],
            explain: "Specify state first, then the rules and transitions; check them for gaps; then test every row.",
          },
          {
            type: "fill",
            prompt: "A table listing each current state, the event and the resulting new state is called a ____ table.",
            accept: ["transition", "state transition", "state-transition"],
            explain: "Transition tables make branching precise and testable.",
          },
          {
            type: "short",
            prompt: "A storyboard says \"The tutorial is complete when the learner has seen everything.\" Rewrite this as a precise completion rule over state, and give one reason your rule is better evidence than the original.",
            modelAnswer:
              "\"The tutorial is complete when every interaction marked required has the status complete.\" Seeing every screen can be achieved by pressing Continue without doing anything, whereas finishing the required interactions means the learner has actually attempted the practice that matters.",
            keyPoints: [
              "Names specific state, such as required interactions and their status",
              "Is testable by a computer without interpretation",
              "Explains that screen visits do not show engagement with practice",
            ],
          },
        ],
      },
    },
    {
      id: "accessible-interactions",
      title: "Accessible interactions",
      summary: "Make interactions keyboard operable with a logical focus order, give them accessible names and announced feedback, and provide alternatives to dragging, time limits and colour.",
      lessons: [
        {
          id: "keyboard-and-focus",
          title: "Keyboard operability and focus order",
          objectives: [
            "Test an interaction for keyboard operability, focus order and visible focus",
            "Choose native HTML controls, or a documented ARIA pattern, for each interaction type",
            "Specify where focus goes when feedback appears or a new screen loads",
          ],
          body: `Many people use tutorials without a mouse: people who are blind and use screen readers, people with motor impairments who use a keyboard, switch device or voice control, and people who simply prefer the keyboard. Every interaction you design must work for them. This module looks at accessibility from the angle of interactions; WCAG 2.2, the W3C's Web Content Accessibility Guidelines, is the standard most organisations use to judge it.

## Three success criteria to start with

| Success criterion | Level | What it requires, in brief |
|---|---|---|
| 2.1.1 Keyboard | A | All functionality can be operated through a keyboard, without needing specific timings for keystrokes |
| 2.4.3 Focus Order | A | When users move through content with the keyboard, focus moves in an order that preserves meaning and operability |
| 2.4.7 Focus Visible | AA | Users can see which element has keyboard focus |

Most organisations aim to meet Level A and AA criteria. The keyboard test is quick: put the mouse away, press Tab to move forwards, Shift and Tab to move back, Enter or Space to activate, and arrow keys within groups such as radio buttons. Try to complete every interaction on the screen.

## Native controls first

The easiest way to pass is to build interactions from **native HTML controls**: buttons, links, radio buttons, checkboxes and text inputs. Browsers already make them keyboard operable and expose their role and state to assistive technology. Trouble starts when an interaction is built from plain boxes with click handlers. Those boxes are invisible to the keyboard unless the developer recreates everything a button does.

When a custom widget is unavoidable, follow the matching pattern in the W3C's **ARIA Authoring Practices Guide**, which documents expected keyboard behaviour for widgets such as radio groups, tabs and listboxes.

## Case study: a hotspot on a device panel

:::example Making a hotspot keyboard operable
A medical devices training team is building a tutorial on an infusion pump. The real pump's buttons carry symbols, not words, and new staff must learn which symbol does what. One interaction asks: "Select the button you would press to pause the infusion." The first build used an image with invisible clickable regions. It failed the keyboard test: Tab skipped the regions entirely.

The rebuild places a real button over each control on the image, in the order the panel is read, left to right and top to bottom:

\`\`\`html
<style>
  figure { position: relative; display: inline-block; margin: 0; }
  figure img { display: block; max-width: 100%; }
  .hotspot { position: absolute; width: 3rem; height: 3rem; background: transparent; border: 2px solid currentColor; }
  .hotspot:focus-visible { outline: 3px solid #005fcc; outline-offset: 2px; }
</style>
<figure>
  <img src="pump-panel.png" alt="Front panel of the infusion pump">
  <button class="hotspot" style="left: 12%; top: 40%" aria-label="Left button: circle with a vertical line"></button>
  <button class="hotspot" style="left: 38%; top: 40%" aria-label="Middle button: two vertical bars"></button>
  <button class="hotspot" style="left: 64%; top: 40%" aria-label="Right button: drop with a plus sign"></button>
</figure>
\`\`\`

The team first named the buttons "Power", "Pause" and "Bolus", then noticed the problem: those names hand screen-reader users the answer that sighted learners must work out from the symbols, so the question no longer tests anything. Each button is now named by its position and the symbol printed on it, which is exactly what a sighted learner sees. A visible focus outline shows which control is selected. After the learner chooses, the feedback appears directly below the panel, and focus stays on the chosen button so the learner can read on without losing their place.
:::

## Where should focus go?

Focus management is a design decision, not just a technical one. Three common rules:

1. **When feedback appears on the same screen,** keep focus where it is and announce the feedback (next lesson). Moving focus unexpectedly disorients learners.
2. **When a new screen loads,** move focus to the start of the new content, usually its heading, so keyboard users do not have to Tab through the navigation again.
3. **When a dialog opens,** move focus into it, keep it there while it is open, and return focus to the button that opened it when it closes.

## Watch out for: "Keyboard accessibility means adding shortcut keys"

Some tutorials add single-key shortcuts ("Press 1 to 4 to answer") and consider the job done. Shortcuts can help, but they do not make the interface operable: learners still need to reach and activate every control with standard keys, and single-character shortcuts can clash with screen readers and voice control. WCAG has a separate criterion, 2.1.4 Character Key Shortcuts, which requires that such shortcuts can be turned off or remapped, or only work when the relevant control has focus. Start with native controls and a sensible focus order; treat shortcuts as an extra.

## In the workplace

Designers specify focus behaviour in the storyboard ("After Check: focus stays on the selected option; feedback announced") and include a keyboard-only walk-through in every test round. Many authoring tools and content libraries handle keyboard support for their standard interaction types, but custom layouts and hotspots still need checking.`,
          keyTerms: [
            { term: "Keyboard operability", definition: "The ability to use every function of an interface through a keyboard alone." },
            { term: "Focus order", definition: "The sequence in which elements receive keyboard focus, which should preserve meaning." },
            { term: "Native control", definition: "A standard HTML element, such as a button or radio button, with built-in keyboard support and semantics." },
          ],
          exercise: {
            type: "classify",
            title: "Keyboard ready or barrier?",
            prompt: "Sort each finding from a keyboard-only test of a tutorial.",
            categories: ["Works for keyboard users", "Keyboard barrier"],
            items: [
              { text: "Answer options are native radio buttons; arrow keys move between them", category: "Works for keyboard users" },
              { text: "Each hotspot is a real button with a text label, reached by Tab in reading order", category: "Works for keyboard users" },
              { text: "When the next screen loads, focus moves to its heading", category: "Works for keyboard users" },
              { text: "A thick outline shows which control has focus", category: "Works for keyboard users" },
              { text: "Clickable regions on an image are skipped entirely by Tab", category: "Keyboard barrier" },
              { text: "The focus outline has been removed in the style sheet to look cleaner", category: "Keyboard barrier" },
              { text: "Tab jumps from the first option to the Next button, then back to the second option", category: "Keyboard barrier" },
              { text: "A feedback pop-up opens but focus stays behind it on the page", category: "Keyboard barrier" },
            ],
            explain:
              "Native controls, logical focus order, visible focus and deliberate focus moves support keyboard users. Unreachable regions, hidden focus, jumbled order and focus left behind a dialog are barriers.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A developer builds answer options as plain boxes that change colour when clicked. A tester using only the keyboard cannot select any option.",
              prompt: "What is the best fix?",
              options: [
                "Add tabindex=\"0\" to each box, so the Tab key can reach every option.",
                "Add single-key shortcuts 1 to 4 and leave the boxes as they are.",
                "Increase the size of the boxes so that they are easier to select.",
                "Rebuild the options as labelled native radio buttons, styled as designed.",
              ],
              answer: 3,
              feedback: [
                "Focus alone does not let keys select a box or tell a screen reader its role and state.",
                "Shortcuts are not a substitute for operable controls and can clash with assistive technology.",
                "Size helps pointer users but does nothing for keyboard access.",
                "Correct: native controls give keyboard operation and correct semantics without extra work.",
              ],
              explain: "Build interactions from native controls first; they are keyboard operable and expose their role and state.",
            },
            {
              type: "single",
              prompt: "After a learner presses Check, feedback appears below the question on the same screen. Where should keyboard focus be?",
              options: [
                "Stay where it is, with the feedback announced to screen readers",
                "Jump to the top of the page so learners can start reading",
                "Move back to the heading, so the whole question is read again",
                "Move to the next question, so learners can carry on quickly",
              ],
              answer: 0,
              feedback: [
                "Correct: keeping focus avoids disorientation, and an announcement makes the feedback available.",
                "Jumping to the top forces learners to find their place again.",
                "This makes learners move past the whole question again and can interrupt the feedback.",
                "This takes learners past the feedback before they have read or heard it.",
              ],
              explain: "Keep focus stable for same-screen feedback and announce the change; move focus deliberately only for new screens and dialogs.",
            },
          ],
          takeaways: [
            "Every interaction must work with the keyboard alone, in a logical focus order, with visible focus.",
            "Build from native HTML controls; for custom widgets, follow the ARIA Authoring Practices Guide.",
            "Specify focus behaviour in the storyboard: stable for feedback, to the heading for new screens, into and back out of dialogs.",
          ],
          resources: [
            { title: "Understanding SC 2.1.1 Keyboard (W3C)", url: "https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html", note: "Intent and examples for keyboard operability" },
            { title: "ARIA Authoring Practices Guide (W3C)", url: "https://www.w3.org/WAI/ARIA/apg/", note: "Keyboard patterns for custom widgets" },
          ],
        },
        {
          id: "names-and-live-feedback",
          title: "Accessible names and live feedback announcements",
          objectives: [
            "Give every interactive control an accessible name that describes its purpose",
            "Announce feedback to screen-reader users with a status message that does not move focus",
            "Write feedback that does not depend on icons, colour or sound alone",
          ],
          body: `A screen reader turns the page into speech or braille. It can only tell learners what the code tells it. If a control has no name, the learner hears "button". If feedback appears silently on screen, the learner never hears it. Both problems are common in tutorials, and both are easy to prevent at the design stage.

## Accessible names

Every control has an **accessible name**: the text assistive technology uses to identify it. WCAG 2.2 success criterion 4.1.2 Name, Role, Value (Level A) requires that controls expose their name, role and state. In practice:

- A button's name is usually its visible text. "Check answer" is a good name; an icon-only tick needs a text label, for example \`aria-label="Check answer"\`.
- A text field needs a \`<label>\` linked to it. Hint text shown inside an empty field is not a reliable label.
- Radio buttons in a question need a group label, usually a \`<fieldset>\` with a \`<legend>\` containing the question.
- Names should describe purpose, not appearance: "Next question", not "Arrow".

## Live feedback announcements

When feedback appears without focus moving, screen-reader users need to be told. WCAG 2.2 success criterion 4.1.3 Status Messages (Level AA) requires that status messages can be announced by assistive technology without receiving focus. The usual technique is a **live region**: an element marked with \`role="status"\`, which screen readers announce politely when its content changes.

\`\`\`html
<fieldset>
  <legend>Which transaction should you report to the nominated officer?</legend>
  <label><input type="radio" name="q4" value="a"> A cash deposit just under the reporting threshold, repeated daily</label>
  <label><input type="radio" name="q4" value="b"> A regular salary payment</label>
</fieldset>
<button type="button">Check answer</button>
<div role="status" id="q4-feedback"></div>
\`\`\`

The script writes the feedback text into the \`role="status"\` element after Check is pressed. Two details matter: the live region should be in the page from the start, empty, because some screen readers miss regions added at the same moment as their content; and the message should be short enough to hear, with longer explanations placed in the page where learners can read on.

For urgent messages that must interrupt, such as a time-limit warning, \`role="alert"\` is used instead. Use it sparingly; constant interruptions are exhausting.

## Worked example: a building society compliance refresher

:::example Fixing feedback for screen-reader users
A building society's anti-money-laundering refresher shows a green tick or a red cross next to the chosen option after Check, and plays a chime for correct answers. A screen-reader user in testing pressed Check, heard nothing, and pressed it three more times.

The team's fixes:

1. **Text verdicts.** Feedback now begins with words: "Correct." or "Not quite." The tick and cross remain as extra cues.
2. **Status message.** The feedback is written into a \`role="status"\` region, so it is announced without moving focus.
3. **Named controls.** The icon-only "next" arrow is given the name "Next question".
4. **Grouped question.** The options sit in a fieldset whose legend is the question, so the question is announced with each option.

In the retest, the same learner heard "Not quite. Structuring deposits to stay below a threshold is a warning sign..." straight after pressing Check, and continued without help.
:::

## Media, contrast and error messages

Four more WCAG 2.2 criteria catch tutorials often:

- **Captions for demos.** A narrated Watch-mode demo needs captions (SC 1.2.2 Captions (Prerecorded), Level A). If the video shows actions the narration never mentions, such as which menu item is clicked, blind learners miss them; at Level AA, SC 1.2.5 Audio Description (Prerecorded) requires that visual information to be described. The simplest fix is to narrate every action: "Select My shifts, then Swap."
- **Contrast.** Feedback and verdict text needs a contrast ratio of at least 4.5:1 against its background, or 3:1 for large text (SC 1.4.3 Contrast (Minimum), Level AA). Pale green "Correct" text often fails.
- **Focus not hidden.** A sticky footer holding Check and Next, or a feedback pop-up, must not completely cover the control that has focus (SC 2.4.11 Focus Not Obscured (Minimum), Level AA).
- **Input errors.** If a fill-in answer cannot be checked, for example letters in a number box, say what is wrong in text next to the field (SC 3.3.1 Error Identification, Level A), and state the expected format in the field's label (SC 3.3.2 Labels or Instructions, Level A).

These, with the criteria in this module, are a working minimum for tutorials, not a full Level AA audit.

## Misconception: "Hidden text for screen readers is the accessibility fix"

Some teams add screen-reader-only descriptions everywhere, sometimes describing every visual flourish. Over-description makes tutorials slow and tiring to listen to, and hidden text easily drifts out of step with what sighted learners see. The better fix is usually visible text that works for everyone: verdicts in words, buttons with clear labels, questions in legends. Use hidden text only where a visual element genuinely needs a different description.

## In practice

Designers write accessible names in the storyboard next to every control, and mark which messages are status messages. A quick check with a screen reader, such as one built into the operating system, is part of every test round. Meeting WCAG is the floor, not the goal; the aim is that learners using assistive technology get the same teaching as everyone else.`,
          keyTerms: [
            { term: "Accessible name", definition: "The text that identifies a control to assistive technology, usually its visible label." },
            { term: "Status message", definition: "A message about the result of an action, such as feedback, that WCAG requires to be announced without moving focus." },
            { term: "Live region", definition: "An element, such as one with role=\"status\", whose changes screen readers announce automatically." },
          ],
          exercise: {
            type: "reflect",
            title: "Write the accessibility spec for a capstone question",
            prompt: `Pick one practice question from your capstone plan for Copperfield Leisure Trust, such as the pro-rata fee fill-in or an evidence decision. Write the accessibility specification a developer would build from, as a short list under these headings:

1. **Accessible names:** the group label or field label, and the name of every button.
2. **Focus:** where focus is after Check, and where it goes when the next question loads.
3. **Announcements:** the exact text written into the status region for one correct answer and one wrong answer.
4. **Errors and contrast:** the message for an answer that cannot be checked, and how verdicts avoid relying on colour.`,
            guidance: `A strong specification:

- names every control by its purpose ("Check answer", "Next question"), and puts the question in a legend or a visible linked label;
- keeps focus on the answer or the Check button after Check, and moves it to the new question's heading when the next question loads;
- gives status text that starts with a word verdict and stays short enough to hear in one go, with any longer explanation in the page;
- gives an input-error message in text that says what is wrong and what format is expected, separate from a "Not quite" verdict;
- shows correctness in words as well as colour, with verdict text at 4.5:1 contrast or better.`,
            modelAnswer: `**Question:** pro-rata fee for a customer joining on the 21st of a 30-day month.

1. **Accessible names:** text field labelled "Pro-rata fee in pounds, for example 6.00"; buttons "Check answer" and "Next question".
2. **Focus:** after Check, focus stays in the field so the learner can edit. When the next question loads, focus moves to its heading.
3. **Announcements:** correct: "Correct. 10 days remain, counting the 21st, so £18.00 × 10 ÷ 30 = £6.00." Wrong (£5.40): "Not quite. You counted 9 days; include the joining day."
4. **Errors and contrast:** if the entry is not a number: "Enter the fee as a number of pounds, such as 6.00." This is not counted as an attempt. Verdicts are words; the green and red text both pass 4.5:1 on white.`,
          },
          check: [
            {
              type: "single",
              prompt: "Which WCAG 2.2 success criterion most directly covers announcing \"Correct\" or \"Not quite\" to screen-reader users without moving focus?",
              options: [
                "2.4.7 Focus Visible",
                "1.4.1 Use of Color",
                "4.1.3 Status Messages",
                "2.2.1 Timing Adjustable",
              ],
              answer: 2,
              feedback: [
                "Focus Visible is about seeing where keyboard focus is.",
                "Use of Color is relevant if a verdict is shown only by colour, but not to announcing it.",
                "Correct: status messages must be available to assistive technology without receiving focus.",
                "Timing Adjustable covers time limits.",
              ],
              explain: "SC 4.1.3 Status Messages requires such messages to be announced without moving focus, usually via a live region.",
            },
            {
              type: "scenario",
              scenario:
                "A designer proposes adding hidden screen-reader text to every screen describing the background images, decorative borders and animations in detail.",
              prompt: "What is the best advice?",
              options: [
                "Go ahead: more description is better, and screen-reader users can skip whatever parts they don't need.",
                "Mark decorative images to be ignored, and focus on labels, text verdicts and announced feedback.",
                "Remove all images from the tutorial so there is nothing to describe.",
                "Describe only the animations in detail, because they change on screen while learners are listening.",
              ],
              answer: 1,
              feedback: [
                "Over-description slows screen-reader users down and adds nothing to learning.",
                "Correct: decoration should be silent; the teaching content and controls need clear names and announcements.",
                "Meaningful images can help learning; they need alternatives, not removal.",
                "Decorative animations do not need narrating either.",
              ],
              explain: "Describe what carries meaning, keep decoration silent, and prefer visible text that serves everyone.",
            },
          ],
          takeaways: [
            "Every control needs an accessible name that describes its purpose; group question options under the question.",
            "Announce feedback with a status message in a live region that exists from the start, keeping messages short.",
            "Prefer visible text, such as word verdicts, over hidden descriptions and icon-only cues.",
            "Caption demo videos and narrate visible actions, keep verdict text at 4.5:1 contrast, keep focused controls uncovered, and describe input errors in text.",
          ],
          resources: [
            { title: "WCAG 2.2 (W3C)", url: "https://www.w3.org/TR/WCAG22/", note: "See success criteria 4.1.2, 4.1.3, 1.2.2, 1.2.5, 1.4.3, 2.4.11, 3.3.1 and 3.3.2" },
            { title: "Images tutorial (W3C WAI)", url: "https://www.w3.org/WAI/tutorials/images/", note: "When images need text alternatives and when they are decorative" },
          ],
        },
        {
          id: "dragging-timing-and-colour",
          title: "Dragging, timing and colour",
          objectives: [
            "Provide a single-pointer alternative for drag-and-drop interactions that meets SC 2.5.7 Dragging Movements",
            "Design time limits that meet SC 2.2.1 Timing Adjustable, or remove them",
            "Convey correctness and state without relying on colour, in line with SC 1.4.1 Use of Color",
          ],
          body: `Three features common in interactive tutorials cause barriers again and again: drag-and-drop, time limits and colour-coded feedback. Each has a WCAG 2.2 success criterion, and each has a straightforward design fix. The fixes also illustrate a principle from CAST's Universal Design for Learning guidelines: build in options for how learners act and express what they know, so that no one is locked out by a single way of responding.

## Dragging: SC 2.5.7 Dragging Movements (AA)

This criterion, new in WCAG 2.2, requires that anything done by dragging can also be done with a **single pointer without dragging**, such as a tap or click, unless dragging is essential. Dragging is hard for people with tremors, for people using head pointers or eye-gaze, and for many touchscreen users.

An important detail: a keyboard alternative alone does not meet this criterion. The W3C's Understanding document says keyboard and pointer access are assessed separately. A learner using a head pointer may not use a keyboard at all. Common single-pointer alternatives are:

- **Tap to select, tap to place:** select an item, then select the target.
- **A menu on each item:** "Move to: Recycling / General waste / Food waste".
- **Up and down buttons** for reordering a sequence.

Keyboard support is still needed separately, under 2.1.1 Keyboard. And targets need to be big enough: SC 2.5.8 Target Size (Minimum) asks for targets of at least 24 by 24 CSS pixels, with some exceptions.

## Timing: SC 2.2.1 Timing Adjustable (A)

For each time limit set by the content, at least one of these must be true: the learner can turn it off before meeting it; the learner can adjust it to at least ten times the default; or the learner is warned before time runs out, given at least 20 seconds to extend it with a simple action, and allowed to extend it at least ten times. Exceptions cover real-time events, limits that are essential to the activity, and limits longer than 20 hours.

In tutorials, most time limits are not essential. A timed quiz "to add excitement" penalises screen-reader users, slow readers, people with cognitive impairments and anyone interrupted at work. Ask what the limit is for. If speed really is part of the outcome, say so, offer adjustment, and keep the limit out of practice.

## Colour: SC 1.4.1 Use of Color (A)

Colour must not be the only visual means of conveying information, indicating an action or distinguishing an element. Green for correct and red for wrong fails if nothing else tells them apart. Add a word ("Correct", "Not quite") and a shape or icon. The same applies to highlighted hotspots, required fields and progress indicators.

## Case study: a council waste-sorting tutorial

:::example Three fixes on one screen
A council's tutorial for new waste-collection crews asks them to drag twelve item cards into three bins against a 60-second countdown. Correct cards turn green; wrong ones turn red.

| Barrier | Criterion | Fix |
|---|---|---|
| Cards can only be dragged | 2.5.7 Dragging Movements | Each card has a "Move to" menu listing the three bins; selecting a card then a bin also works |
| Cards cannot be moved with the keyboard | 2.1.1 Keyboard | The menu is a native select element, reachable by Tab |
| 60-second countdown in practice | 2.2.1 Timing Adjustable | Timer removed from practice; the team agreed speed is not part of the outcome |
| Green and red only | 1.4.1 Use of Color | Each placed card shows "Correct" or "Not this bin" in text and a tick or cross icon |

Crews testing the tutorial on tablets in the depot preferred the menu, which they found quicker than dragging.
:::

## Watch out for: "Accessible alternatives are only for disabled learners"

Alternatives are often treated as special provisions for a few. In practice they help many people: the menu helped tablet users, removing the timer helped people interrupted at work, and text verdicts helped anyone with a glare-washed screen. This is the UDL idea in action: designing options in from the start removes barriers for the people you expect and for many you did not.

## On real projects

Designers write the alternative into the storyboard at the same time as the drag interaction, rather than bolting it on later. A short accessibility conformance note per interaction, naming the criteria checked and how each is met, makes reviews and the capstone's accessibility section much easier.`,
          keyTerms: [
            { term: "Single-pointer alternative", definition: "A way to do something by tapping or clicking, without a dragging movement." },
            { term: "Time limit", definition: "Any limit set by content on how long a learner has to read or respond." },
            { term: "Universal Design for Learning (UDL)", definition: "CAST's framework for designing learning with multiple means of engagement, representation, and action and expression." },
          ],
          exercise: {
            type: "classify",
            title: "Which criterion does it fail?",
            prompt: "Each problem comes from an accessibility review of a tutorial. Sort it by the WCAG 2.2 success criterion it fails.",
            categories: ["2.5.7 Dragging Movements", "2.2.1 Timing Adjustable", "1.4.1 Use of Color"],
            items: [
              { text: "Sequencing steps can be reordered only by dragging them", category: "2.5.7 Dragging Movements" },
              { text: "A slider for estimating a value can only be moved by dragging its handle", category: "2.5.7 Dragging Movements" },
              { text: "A matching activity offers arrow-key support but no way to match by tapping", category: "2.5.7 Dragging Movements" },
              { text: "Practice questions disappear after 30 seconds with no way to pause or extend", category: "2.2.1 Timing Adjustable" },
              { text: "A session times out after five minutes of reading with no warning", category: "2.2.1 Timing Adjustable" },
              { text: "Correct answers turn green and wrong answers turn red, with no other cue", category: "1.4.1 Use of Color" },
              { text: "Required fields are shown only by a red border", category: "1.4.1 Use of Color" },
            ],
            explain:
              "Drag-only operation, including drag with keyboard support but no single-pointer alternative, fails 2.5.7. Unadjustable time limits fail 2.2.1. Information carried by colour alone fails 1.4.1.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A drag-and-drop matching activity supports the keyboard: learners can pick up an item with Space and move it with the arrow keys. The developer says this meets SC 2.5.7 Dragging Movements.",
              prompt: "Is the developer right?",
              options: [
                "Yes: any alternative to dragging meets the criterion, including keyboard-only methods like this one.",
                "Yes, as long as each item is a large enough target to pick up easily with a finger on a touch screen.",
                "No: drag-and-drop cannot be made accessible, so it has to be removed.",
                "No: it also needs a tap-to-select, tap-to-place method; keyboard access is assessed separately.",
              ],
              answer: 3,
              feedback: [
                "Keyboard support meets 2.1.1, but 2.5.7 specifically requires a single-pointer alternative.",
                "Target size is a separate criterion and does not replace a non-drag alternative.",
                "It can, by adding a single-pointer alternative and keyboard support.",
                "Correct: the W3C's Understanding document says keyboard equivalence does not by itself meet 2.5.7.",
              ],
              explain: "SC 2.5.7 needs a single-pointer, non-dragging alternative; keyboard access is covered by 2.1.1.",
            },
            {
              type: "single",
              prompt: "A practice quiz has a 45-second limit per question \"to keep it lively\". Which change best meets SC 2.2.1 Timing Adjustable and suits the learning purpose?",
              options: [
                "Remove the limit, or let learners turn it off before they start",
                "Shorten the limit from 45 to 30 seconds per question",
                "Show the countdown timer in red for the last ten seconds",
                "Add a warning sound and an on-screen message when the 45 seconds run out",
              ],
              answer: 0,
              feedback: [
                "Correct: turning the limit off meets the criterion, and the limit serves no learning purpose here.",
                "A shorter limit makes the barrier worse.",
                "Colour does not change the limit, and colour alone should not convey information.",
                "A sound and a message do not give learners more time.",
              ],
              explain: "If a time limit is not essential, remove it or let learners turn it off or adjust it.",
            },
          ],
          takeaways: [
            "Give every drag interaction a single-pointer alternative (SC 2.5.7) and keyboard support (SC 2.1.1).",
            "Remove non-essential time limits, or let learners turn them off, adjust them or extend them (SC 2.2.1).",
            "Never rely on colour alone for correctness or state (SC 1.4.1); designed-in options help many more learners than expected.",
          ],
          resources: [
            { title: "Understanding SC 2.5.7 Dragging Movements (W3C)", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html", note: "Intent, examples and the keyboard distinction" },
            { title: "Understanding SC 2.2.1 Timing Adjustable (W3C)", url: "https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html", note: "The options and exceptions for time limits" },
            { title: "Understanding SC 1.4.1 Use of Color (W3C)", url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html", note: "Why colour cannot be the only cue" },
            { title: "Universal Design for Learning Guidelines (CAST)", url: "https://udlguidelines.cast.org/", note: "Options for action and expression" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "In a sequencing interaction, learners reorder six steps by dragging. A review finds no keyboard support and no other way to move the steps.",
            prompt: "Which fix addresses both relevant success criteria?",
            options: [
              "Add native up and down buttons to each step.",
              "Add on-screen instructions explaining how to drag the steps into order.",
              "Make the steps larger so they are easier to drag.",
              "Show correct positions in green as learners drag.",
            ],
            answer: 0,
            feedback: [
              "Correct: native buttons give a single-pointer alternative (2.5.7) and keyboard operation (2.1.1).",
              "Instructions do not help people who cannot drag.",
              "Size may help, but dragging is still the only method.",
              "Colour feedback does not help anyone move the steps, and colour alone fails 1.4.1.",
            ],
            explain: "Native up and down buttons meet both the single-pointer and keyboard requirements.",
          },
          {
            type: "multi",
            prompt: "Which design choices help screen-reader users receive feedback? Select all that apply.",
            options: [
              "Showing the verdict only as a coloured border",
              "Writing feedback into a role=\"status\" region that exists in the page from the start",
              "Moving focus to the top of the page so the screen reader starts reading again",
              "Starting feedback with a word verdict such as \"Correct.\"",
            ],
            answers: [1, 3],
            feedback: [
              "No: a coloured border is invisible to screen readers and fails Use of Color.",
              "Yes: the change is announced without moving focus.",
              "No: learners hear everything again and lose their place.",
              "Yes: the verdict is heard straight away.",
            ],
            explain: "Status messages and word verdicts make feedback available without sight, while focus stays where the learner is.",
          },
          {
            type: "single",
            prompt: "Which time limit is most likely to fall under an exception to SC 2.2.1 Timing Adjustable?",
            options: [
              "A 60-second limit on each practice question in a quiz",
              "A session timeout after ten minutes spent reading a single page",
              "A live online auction that a tutorial joins in real time",
              "A countdown added to make a quiz more exciting",
            ],
            answer: 2,
            feedback: [
              "Practice limits are rarely essential and can be removed or adjusted.",
              "Reading timeouts must be adjustable, extendable or removable.",
              "Correct: a real-time event is one of the criterion's exceptions.",
              "Excitement is not an essential reason.",
            ],
            explain: "Exceptions cover real-time events, essential limits and limits over 20 hours; most tutorial limits do not qualify.",
          },
          {
            type: "order",
            prompt: "Put the steps of a quick keyboard check of a tutorial screen in order.",
            items: [
              "Put the mouse aside",
              "Press Tab through every control, noting the focus order and whether focus is always visible",
              "After that first pass, go back to the start and complete the whole interaction using only Enter, Space and the arrow keys",
              "Once both passes are done, record each barrier with the success criterion it fails",
            ],
            explain: "Remove the mouse, make one Tab pass to observe focus order and visibility, then a second pass to operate every control, and only then record barriers against criteria.",
          },
          {
            type: "fill",
            prompt: "The text that identifies a control to assistive technology, such as \"Check answer\", is called its accessible ____.",
            accept: ["name"],
            explain: "SC 4.1.2 Name, Role, Value requires every control to expose an accessible name.",
          },
          {
            type: "scenario",
            scenario:
              "A tutorial's hotspots are invisible clickable regions on a photo. Sighted mouse users find them by hovering.",
            prompt: "What is the most important change?",
            options: [
              "Add a tooltip naming each region when the mouse hovers over it, in large text.",
              "Make the photo larger and sharper so the regions are easier to find by hovering.",
              "Add alt text to the photo that lists every region and what it contains.",
              "Replace each region with a real, labelled button in a logical focus order.",
            ],
            answer: 3,
            feedback: [
              "Hover-only tooltips do not help keyboard or screen-reader users.",
              "A larger photo does not make the regions reachable.",
              "Alt text describes the photo, but the regions still can't be reached or operated from the keyboard.",
              "Correct: real labelled buttons are reachable by keyboard and named for screen readers.",
            ],
            explain: "Hotspots need real, named controls in a sensible focus order to work for keyboard and screen-reader users.",
          },
        ],
      },
    },
    {
      id: "testing-with-learners",
      title: "Testing with learners",
      summary: "Prototype at the right fidelity, choose a tool category, run think-aloud tests with real learners, and turn observations into prioritised fixes.",
      lessons: [
        {
          id: "prototyping-and-tools",
          title: "Prototyping and choosing a tool",
          objectives: [
            "Choose the prototype fidelity that answers a given design question most cheaply",
            "Compare authoring tools, content-type libraries such as H5P, and plain web builds on control, cost and accessibility",
            "Plan a prototype sequence from paper to working build for a tutorial",
          ],
          body: `Every design decision in this course is a prediction: that this interaction will make learners think, that this feedback will correct this error, that this logic has no gaps. Testing turns predictions into evidence. The cheaper the prototype, the earlier you can test, and the cheaper it is to change your mind.

## Fidelity: match the prototype to the question

**Prototype fidelity** is how much a prototype looks and behaves like the finished tutorial. Each level answers different questions.

| Fidelity | What it is | Questions it answers well | Questions it cannot answer |
|---|---|---|---|
| Paper | Sketched screens on paper or cards; a person plays the computer, swapping screens and reading feedback aloud | Do learners understand the task? Is the sequence sensible? Does the feedback make sense? | Timing, visual design, keyboard and screen-reader behaviour |
| Wireframe or clickable mock-up | Plain screens linked so that clicks move between them | Can learners find their way? Do they notice controls and feedback? | Real logic, such as attempts and branching |
| Working build | The real tutorial, possibly unpolished | Does the logic work? Is it accessible? How long does it take? | Little, but changes are now expensive |

Paper prototypes feel unprofessional, which is their strength: participants criticise sketches more freely than polished screens, and you can redraw a screen in the middle of a session.

## Tool categories

The tool you build in shapes what is easy, what is possible and what is accessible. Rather than compare products, compare categories.

| Category | What it is | Strengths | Watch out for |
|---|---|---|---|
| Dedicated e-learning authoring tools | Desktop or online tools for building courses with templates, triggers and variables, usually publishing packages for a learning platform | Fast for standard interactions; built-in variables and triggers; reporting to learning platforms | Custom interactions can be awkward; check the accessibility of each interaction type; files may be tied to the tool |
| Content-type libraries, such as H5P | Open-source interactive content types (quizzes, drag-and-drop, interactive video and more) created by filling in forms, used inside platforms such as Moodle, WordPress or Drupal | Quick to create; reusable; no code needed | Limited to the content types available; logic across types is limited; check each type's accessibility |
| Plain web (HTML, CSS, JavaScript) | A tutorial built as web pages | Full control of logic, accessibility and design; no licence costs | Needs development skills; you build tracking and testing yourself |
| Branching and story tools, such as Twine | Tools for mapping and building linked passages | Good for prototyping and building branching paths quickly | Less suited to calculation or detailed feedback logic without extra code |

Whatever the category, test the output: tools differ in how well each interaction type supports keyboards, screen readers and alternatives to dragging.

## Worked example: an animal rescue charity's intake tutorial

:::example Planning prototypes
An animal rescue charity is building a 15-minute tutorial teaching volunteers to record a new animal's intake in its database.

1. **Paper, week 1.** Six sketched screens, including a worked example and two practice records with feedback scripts. Two volunteers try it with a designer playing the computer. Finding: both skipped the worked example and went straight to practice, then struggled. Change: add a self-explanation prompt to the worked example and a "Try it first" option for experienced volunteers.
2. **Clickable mock-up, week 2.** Linked slides. Finding: volunteers did not notice the feedback, which appeared at the top of the screen. Change: place feedback directly below the Check button.
3. **Working build, week 4.** Built in plain HTML and JavaScript because the charity's platform accepts web pages and the team wanted full control of accessibility. Tested for logic, keyboard use and screen-reader announcements.
:::

## Misconception: "We can only test once it is finished"

Teams often plan one test at the end, when the budget is spent and the deadline is close. Problems found then are either expensive to fix or left in. Most of the important problems, such as confusing tasks, skipped examples and feedback nobody reads, show up in paper and mock-up tests. Test early and often, at the lowest fidelity that can answer your current question.

## In practice

Designers plan a prototype sequence into the project schedule, with a short test after each stage. Choosing a tool category is usually decided by the learning platform, the team's skills and the interactions the outcomes need, in that order. A quick proof of concept of the hardest interaction in the shortlisted tool, tested with a keyboard and a screen reader, avoids unpleasant surprises later.`,
          keyTerms: [
            { term: "Prototype fidelity", definition: "How closely a prototype resembles the finished tutorial in appearance and behaviour." },
            { term: "Paper prototype", definition: "Sketched screens operated by a person playing the computer, used to test tasks and flow early." },
            { term: "Content-type library", definition: "A collection of ready-made interactive content types, such as H5P, created by filling in forms." },
          ],
          exercise: {
            type: "classify",
            title: "Which prototype answers the question?",
            prompt: "Sort each design question by the lowest-fidelity prototype that can answer it well.",
            categories: ["Paper prototype", "Clickable mock-up", "Working build"],
            items: [
              { text: "Do learners understand what the practice task is asking them to do?", category: "Paper prototype" },
              { text: "Does the feedback wording help learners fix their mistake?", category: "Paper prototype" },
              { text: "Is the order of worked example, completion problem and practice sensible?", category: "Paper prototype" },
              { text: "Do learners notice where feedback appears on the screen?", category: "Clickable mock-up" },
              { text: "Can learners find their way back to the worked example from a practice screen?", category: "Clickable mock-up" },
              { text: "Does the worked example appear after exactly two wrong attempts?", category: "Working build" },
              { text: "Is feedback announced by a screen reader without moving focus?", category: "Working build" },
            ],
            explain:
              "Paper answers questions about understanding, sequence and wording. Clickable mock-ups answer questions about navigation and noticing. Only a working build can show real logic and assistive technology behaviour.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A team wants to know whether learners understand the instructions for a new decision task before investing in the build. They have one day.",
              prompt: "What is the best prototype to test with?",
              options: [
                "A paper prototype, with a designer playing the computer",
                "A finished, polished build of the whole tutorial",
                "A full simulation of the real system and the task",
                "No prototype: ask a subject expert whether the instructions are clear",
              ],
              answer: 0,
              feedback: [
                "Correct: paper is fast and answers questions about understanding and wording.",
                "Building first is slow and makes changes expensive.",
                "A simulation is far more than the question needs.",
                "Experts already know the task; they cannot tell you how a new learner reads the instructions.",
              ],
              explain: "Choose the lowest fidelity that can answer the question; understanding and wording can be tested on paper.",
            },
            {
              type: "single",
              prompt: "A team needs full control over custom logic and accessibility, and has a developer. Which tool category fits best?",
              options: [
                "A content-type library used only through its forms",
                "Plain web: HTML, CSS and JavaScript",
                "A paper prototype",
                "A slide tool that links slides with branching buttons",
              ],
              answer: 1,
              feedback: [
                "Form-based content types limit custom logic to what each type offers.",
                "Correct: plain web gives full control, at the cost of needing development skills.",
                "Paper is for early testing, not the final build.",
                "Branching links are easy, but the tool limits custom logic and accessibility control.",
              ],
              explain: "Plain web builds give full control over logic and accessibility when the team has the skills.",
            },
          ],
          takeaways: [
            "Choose prototype fidelity by the question: paper for understanding and wording, mock-ups for navigation, builds for logic and accessibility.",
            "Compare tool categories, not products: authoring tools, content-type libraries such as H5P, plain web and branching tools each have trade-offs.",
            "Test early and often; most important problems appear before anything is built.",
          ],
          resources: [
            { title: "H5P", url: "https://h5p.org/", note: "An open-source library of interactive content types" },
            { title: "Twine", url: "https://twinery.org/", note: "An open-source tool for branching structures" },
          ],
        },
        {
          id: "think-aloud-sessions",
          title: "Running think-aloud sessions",
          objectives: [
            "Plan a think-aloud test with tasks, participants, a script and an outcome check",
            "Use neutral prompts that keep participants talking without leading or helping them",
            "Adapt a think-aloud session for participants who use assistive technology",
          ],
          body: `A **think-aloud test** asks participants to use the tutorial while saying what they are thinking. You watch and listen. It is one of the most useful usability methods because it shows not only *what* learners do but *why*: what they expected, what confused them, what they ignored. A handful of sessions with real learners usually reveals the problems that matter most.

## Planning a session

| Element | What to decide |
|---|---|
| Goals | Two or three questions the test must answer, such as "Do learners use the worked example before practising?" |
| Participants | People from the real audience, not colleagues or subject experts; include at least one participant who uses assistive technology if you can |
| Tasks | Realistic instructions, such as "Work through the first section as you would at work", not "Click the blue button" |
| Script | A short welcome, consent, a practice at thinking aloud, the tasks, and closing questions |
| Outcome check | A short task after the tutorial that shows whether learning happened, such as a fresh problem of the kind the outcome describes |
| Roles | A facilitator who talks, and a note-taker who records what happens and when |

The outcome check matters because a tutorial can be easy to use and still teach little. Think-aloud shows usability problems; the outcome check gives a first, rough sign of whether the tutorial teaches.

## Facilitating

The facilitator's job is to keep participants talking and to stay out of the way.

- **Explain the purpose.** "We are testing the tutorial, not you. If something is confusing, that is useful for us to know."
- **Use neutral prompts** when the participant goes quiet: "What are you thinking now?", "Keep talking", "What are you looking for?"
- **Do not help or lead.** Avoid "Did you see the hint button?" or "Is that clear?" If a participant is stuck for a long time, note it, then move them on.
- **Answer questions with questions.** "What would you expect to happen?"
- **Ask follow-up questions at the end,** not in the middle: "You paused on the third question. What was going through your mind?"

## Case study: a housing association's repairs tutorial

:::example Two sessions with tenants
A housing association has built a short tutorial showing tenants how to report a repair online and choose the right urgency. The test goals: do tenants choose the right urgency, and do they read the feedback?

- **Participant 1**, a tenant who rarely uses websites, works through the tutorial on a tablet. She says: "Emergency... I suppose a dripping tap is an emergency if it's keeping me awake." She chooses Emergency; the feedback explains the difference. She reads it aloud and says, "Oh, so emergency is about danger or damage." On the outcome check, she classifies four new repairs correctly.
- **Participant 2** uses a screen reader. The facilitator agrees in advance that he will pause the screen reader to speak, because talking over speech output is hard. He reaches the urgency question and hears the options, but after pressing Submit he hears nothing and asks, "Did it work?" The note-taker records that feedback is not announced.

The facilitator never explains the urgency rules or the missing announcement during the sessions. Both observations go into the issue log.
:::

## Watch out for: "Ask learners whether they liked it"

Satisfaction questions are easy to ask and pleasant to hear, but participants tend to be polite, and liking a tutorial is not the same as learning from it. What participants *do* and *say while doing it* is better evidence than their opinions afterwards, and the outcome check is better evidence of learning than either. Ask for opinions at the end, by all means, but give them less weight than observations.

## How teams use this

Teams often run short sessions of 30 to 45 minutes, in person or by video call with screen sharing, recording them with consent. Some sessions are retrospective: the participant works silently, then watches a recording and comments, which can suit participants using assistive technology or tasks where talking would interfere. Notes are written up the same day, while memory is fresh.`,
          keyTerms: [
            { term: "Think-aloud test", definition: "A test in which participants say what they are thinking as they use a product or tutorial." },
            { term: "Neutral prompt", definition: "A facilitator prompt that encourages talking without suggesting an answer or giving help, such as \"What are you thinking now?\"" },
            { term: "Outcome check", definition: "A short task after a test session that gives a first sign of whether the tutorial taught what it aims to." },
          ],
          exercise: {
            type: "classify",
            title: "Neutral or leading?",
            prompt: "Sort each thing a facilitator might say during a think-aloud session.",
            categories: ["Neutral prompt", "Leading or helping"],
            items: [
              { text: "\"What are you thinking now?\"", category: "Neutral prompt" },
              { text: "\"Keep talking, please.\"", category: "Neutral prompt" },
              { text: "\"What would you expect to happen if you pressed that?\"", category: "Neutral prompt" },
              { text: "\"What are you looking for?\"", category: "Neutral prompt" },
              { text: "\"Did you notice the hint button at the bottom?\"", category: "Leading or helping" },
              { text: "\"That feedback was clear, wasn't it?\"", category: "Leading or helping" },
              { text: "\"You need to choose an urgency level first.\"", category: "Leading or helping" },
              { text: "\"Most people find this part easy.\"", category: "Leading or helping" },
            ],
            explain:
              "Neutral prompts keep participants talking and reveal their thinking. Leading or helping remarks point them to answers, suggest the 'right' opinion or put pressure on them, which hides the problems you are testing for.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "During a session, a participant has been stuck on a practice question for several minutes and asks the facilitator, \"Is the answer in the second paragraph?\"",
              prompt: "What is the best response?",
              options: [
                "\"Yes, look at the second paragraph, near the bottom, where the example is.\"",
                "Reply \"What makes you think so?\"; if they stay stuck, note it and move on.",
                "Say nothing until they solve it, however long it takes, so the data stays unbiased.",
                "Explain the concept briefly so that the session can continue on time and finish the tasks.",
              ],
              answer: 1,
              feedback: [
                "Helping hides the problem you are testing for.",
                "Correct: a question back reveals their thinking; noting the difficulty preserves the evidence.",
                "Endless silence can stall the session and leave the other tasks untested.",
                "Teaching the content during the test hides whether the tutorial teaches it.",
              ],
              explain: "Facilitators answer questions with neutral questions, record difficulties and avoid helping.",
            },
            {
              type: "multi",
              prompt: "Which belong in a think-aloud test plan for a tutorial? Select all that apply.",
              options: [
                "Colleagues from the design team as the only participants",
                "Participants from the real learner audience",
                "A short outcome check after the tutorial",
                "Click-by-click instructions so that every participant follows the same path",
              ],
              answers: [1, 2],
              feedback: [
                "No: designers know too much to experience the tutorial as a learner would.",
                "Yes: only real learners show how real learners think.",
                "Yes: it gives a first sign of whether learning happened.",
                "No: they test whether people can follow instructions, not whether the tutorial works.",
              ],
              explain: "Plans need real participants, realistic tasks and an outcome check as well as a script.",
            },
          ],
          takeaways: [
            "Think-aloud tests show what learners do and why; plan goals, participants, tasks, a script and an outcome check.",
            "Facilitators keep participants talking with neutral prompts and do not lead or help.",
            "Observations and outcome checks are better evidence than satisfaction; adapt sessions for assistive technology users.",
          ],
          resources: [
            { title: "Thinking Aloud: The #1 Usability Tool (Nielsen Norman Group)", url: "https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/", note: "A practical introduction to the method" },
            { title: "Think aloud protocol (Wikipedia)", url: "https://en.wikipedia.org/wiki/Think_aloud_protocol", note: "Background on concurrent and retrospective think-aloud" },
          ],
        },
        {
          id: "analysing-and-iterating",
          title: "From observations to fixes",
          objectives: [
            "Turn session notes into an issue log that separates observations from interpretations",
            "Classify issues as usability, learning design, accessibility or content accuracy problems and rate their severity",
            "Prioritise fixes and plan a retest that checks whether they worked",
          ],
          body: `A pile of session notes is not yet evidence for a decision. This lesson turns notes into an **issue log**, a prioritised list of problems with fixes, and closes the loop with a retest.

## Observation first, interpretation second

Write down what happened before deciding what it means. "Participant 2 pressed Submit three times and asked 'Did it work?'" is an observation. "Feedback is not announced to screen readers" is an interpretation. Keeping them separate lets others check your reasoning and stops one memorable participant from becoming a general conclusion.

## The issue log

| ID | Observation (who, where, what) | Issue | Type | Severity | Fix | Retest result |
|---|---|---|---|---|---|---|
| A short code | What participants did or said, with participant numbers | The problem as you interpret it | Usability, learning design, accessibility or content accuracy | Critical, major or minor | The proposed change | Filled in after the retest |

**Types** matter because they point to different fixes:

- **Usability:** learners cannot find or operate something (a hidden button, an unclear instruction).
- **Learning design:** learners can use the tutorial but it does not teach well (they skip the worked example, feedback does not correct the misconception, the outcome check fails).
- **Accessibility:** a barrier for learners with disabilities, linked to a WCAG success criterion where one applies.
- **Content accuracy:** something is wrong, out of date or misleading.

**Severity** decides order. A simple three-level scale works: **critical** stops learners completing the tutorial or learning the outcome, or excludes a group of learners; **major** causes significant difficulty or errors, but learners can recover; **minor** is irritating but has little effect. Consider how many participants were affected, and how badly. An accessibility barrier that stops one participant is critical: one participant may represent many real learners.

## Worked example: a bus company's ticket machine tutorial

:::example From notes to log
A regional bus company tested its tutorial on a new ticket machine with three drivers.

| ID | Observation | Issue | Type | Severity | Fix |
|---|---|---|---|---|---|
| T1 | Drivers 1 and 3 clicked Continue past the worked example within seconds; both made the same error on the first practice | Worked example skipped | Learning design | Major | Add a self-explanation prompt to the example; keep "Try it first" for experienced drivers |
| T2 | Driver 2 used the keyboard; Tab skipped the fare buttons on the machine image | Hotspots not keyboard operable | Accessibility (2.1.1 Keyboard) | Critical | Rebuild hotspots as labelled buttons |
| T3 | All three said "concession" was unclear; driver 1 asked if it meant child fares | Term not explained | Content | Minor | Add a one-line definition the first time the term appears |
| T4 | Driver 3 said the colours were "nice and bright" | None: an opinion with no effect on task | — | — | No change |

The team fixed T2 and T1 first, then T3, and retested with two new drivers. Both used the worked example prompt and passed the outcome check; the keyboard path now worked.
:::

## Iterating and retesting

Fix in severity order, but group related fixes so that one rebuild handles several. Then **retest** with new participants where possible: participants from the first round now know the tutorial. Record the retest result in the log. A fix that does not change behaviour is not a fix, however reasonable it looked.

## Misconception: "Fix everything participants mention"

Participants make many comments, and acting on all of them leads to churn and contradictions: one wants more colour, another less. Act on evidence of difficulty, error, exclusion or failure to learn, weighted by severity. Opinions with no observed effect, like T4, can be noted and set aside. Equally, do not dismiss a serious problem because only one participant met it.

## In practice

Teams share the issue log with sponsors as the main output of each test round, because it shows what was found, how it was judged and what will change. Over several rounds, the log becomes the tutorial's design history and feeds into formal quality reviews, taught in [Instructional Quality Reviews](#/course/instructional-quality-reviews).`,
          keyTerms: [
            { term: "Issue log", definition: "A prioritised record of problems found in testing, with observations, type, severity, fix and retest result." },
            { term: "Severity rating", definition: "A judgement of how seriously a problem affects learners, used to decide the order of fixes." },
            { term: "Retest", definition: "Testing again after fixes, ideally with new participants, to confirm the fixes changed behaviour." },
          ],
          exercise: {
            type: "reflect",
            title: "Write an issue log from session notes",
            prompt: `These notes come from think-aloud sessions on a tutorial teaching café staff to log fridge temperatures in an app.

- P1 (tablet): "Where do I put the reading? Oh, it's this grey box." Took about a minute to find the input field. Logged the reading correctly.
- P2 (screen reader): entered a reading of 9, heard nothing after pressing Save, saved twice. Later said "I didn't know if it warned me."
- P3: read the worked example aloud, then on the practice question entered the time in the temperature field. The feedback said only "Invalid entry."
- P1 and P3: on the outcome check, both logged a reading above the limit without recording the corrective action.
- P2: "I like the little fridge icons."

Write an issue log using the template from this lesson, with at least four rows. Then list your fixes in the order you would make them, and describe how you would retest.`,
            guidance: `A strong answer:

- **Observations** are written separately from interpretations and name the participants involved.
- **Issues** include: the input field is hard to find (usability); save confirmation and the high-temperature warning are not announced to screen readers (accessibility, SC 4.1.3 Status Messages); "Invalid entry." is verification-only feedback that does not address the likely confusion between fields (learning design); learners do not record corrective action for high readings, so the tutorial is not teaching that part of the outcome (learning design).
- **The icon comment** is noted as an opinion with no observed effect and given no fix.
- **Severity** ranks the unannounced warning and the missing corrective action as critical or major, because they affect food safety or exclude a learner, and the field-finding problem as minor or major.
- **Fixes** are specific: a visible label for the input; a role="status" announcement for save and warnings; misconception-specific feedback such as "It looks as if you entered a time. Enter the temperature in degrees"; a worked example and practice step for recording corrective action.
- **Order** puts critical issues first and groups related fixes.
- **Retest** uses new participants where possible, includes a screen-reader user, repeats the outcome check and records results in the log.`,
          },
          check: [
            {
              type: "single",
              prompt: "Which is an observation rather than an interpretation?",
              options: [
                "\"The feedback is too long, so most learners will not bother reading it at all.\"",
                "\"Participant 4 scrolled past the feedback and chose the same wrong answer again.\"",
                "\"Learners don't care about feedback once they have answered.\"",
                "\"The tutorial is confusing in the middle section for everyone.\"",
              ],
              answer: 1,
              feedback: [
                "This is a conclusion; the observation behind it is missing.",
                "Correct: it records who did what, which others can check and interpret.",
                "This is a generalisation, not something that was seen.",
                "This is a judgement without the evidence.",
              ],
              explain: "Record what participants did or said first; interpret afterwards.",
            },
            {
              type: "scenario",
              scenario:
                "One of five participants, who uses voice control, could not complete a drag-and-drop activity at all. The other four completed it easily.",
              prompt: "How should this issue be rated?",
              options: [
                "Minor, because only one of the five participants was affected by it.",
                "Not an issue, because four out of five participants completed the activity quickly and easily.",
                "Major, but fix it only if there is time left before the launch date.",
                "Critical: it excludes learners from the activity; add a single-pointer alternative.",
              ],
              answer: 3,
              feedback: [
                "One participant can represent many real learners who use the same technology.",
                "Excluding some learners is a serious failure regardless of the majority.",
                "Exclusion is not a nice-to-have fix.",
                "Correct: an exclusion barrier is critical; SC 2.5.7 requires a single-pointer alternative.",
              ],
              explain: "Severity reflects the impact on the learners affected; an exclusion barrier is critical even if only one participant met it.",
            },
          ],
          takeaways: [
            "Separate observations from interpretations, and log each issue with type, severity, fix and retest result.",
            "Classify issues as usability, learning design, accessibility or content accuracy, and fix in severity order.",
            "Act on evidence of difficulty, error, exclusion or failure to learn, and retest to confirm fixes work.",
          ],
          resources: [
            { title: "Usability testing (Wikipedia)", url: "https://en.wikipedia.org/wiki/Usability_testing", note: "Background on usability testing methods" },
          ],
        },
        {
          id: "course-review",
          title: "Course review and next steps",
          objectives: [
            "Summarise the main design decisions in an interactive tutorial, from engagement to testing",
            "Assess your own readiness for the capstone using the revision checklist",
            "Select the next course in the track that fits your next design task",
          ],
          body: `You have now worked through the whole process of authoring an interactive tutorial, from purpose to testing.

## Module by module

- **Interactivity with a purpose.** Purposeful interactions make learners think about what the outcome needs; decorative ones only add clicks. ICAP sorts activities into Passive, Active, Constructive and Interactive, with the hypothesis that deeper modes tend to produce more learning. Design each interaction from the outcome, using the interaction design brief.
- **Worked examples and faded guidance.** Novices often learn more from worked examples than from unaided problems. Fade support through completion problems to independent and varied problems, prompt self-explanation, and adapt guidance because of the expertise reversal effect.
- **Choosing interaction types.** Each type asks learners to recognise, arrange or produce. Choose by the performance in the outcome and by cognitive fidelity, and use simulations and branching when their cost is justified.
- **Feedback that teaches.** Go beyond verification. Write feedback for every option that names the likely misconception, design attempt ladders, and treat feedback timing and scoring as trade-offs.
- **Tutorial logic.** Specify state and variables, write trigger, condition and action rules, use transition tables for attempts and branching, and test every path.
- **Accessible interactions.** Make every interaction keyboard operable with a logical focus order, name controls, announce feedback as status messages, and provide alternatives to dragging, time limits and colour.
- **Testing with learners.** Prototype at the lowest useful fidelity, choose a tool category, run think-aloud sessions with neutral prompts and an outcome check, and turn notes into a prioritised issue log.

## Revision checklist

| I can… | Where it was taught |
|---|---|
| Redesign a decorative interaction as a decision | Purposeful interactivity versus decorative clicking |
| Classify activities by ICAP mode | The ICAP framework: four modes of engagement |
| Complete an interaction design brief | From outcome to interaction |
| Write a worked example with labelled steps and reasons | The worked-example effect |
| Plan a fading sequence with completion problems | Fading: from worked examples to completion problems |
| Write self-explanation prompts and adapt guidance to expertise | Self-explanation prompts and the expertise reversal effect |
| Compare interaction types and their trade-offs | A catalogue of interaction types |
| Choose an interaction type by the outcome's performance | Matching the interaction to the outcome |
| Decide when a simulation or branch is worth building | Simulations and branching: when fidelity pays |
| Upgrade verification feedback to elaborated feedback | Verification and elaborated feedback |
| Write a feedback script for every option | Writing feedback for each wrong option |
| Design an attempt ladder and scoring rule | Timing, attempts and scoring |
| Specify state and a completion rule | State and variables: what a tutorial remembers |
| Write trigger, condition and action rules | Conditions and triggers |
| Build and check a transition table | Attempt counts and branching |
| Check keyboard operability and focus | Keyboard operability and focus order |
| Name controls and announce feedback | Accessible names and live feedback announcements |
| Provide alternatives to dragging, timing and colour | Dragging, timing and colour |
| Plan prototypes and choose a tool category | Prototyping and choosing a tool |
| Run a think-aloud session | Running think-aloud sessions |
| Write and prioritise an issue log | From observations to fixes |

## Case study: one interaction through the whole course

:::example A single practice screen, start to finish
A garden centre wants staff to advise customers on how much compost to buy for a raised bed.

1. **Purpose and ICAP.** The outcome is to calculate the compost needed from the bed's dimensions. The interaction is Constructive: staff calculate and explain.
2. **Worked example and fading.** One worked example (length × width × depth, converted to litres), then two completion problems, then independent problems.
3. **Type.** Fill-in, accepting answers with or without "litres".
4. **Feedback.** Per-error feedback, for example: "It looks as if you used the depth in centimetres with the length in metres."
5. **Logic.** Attempts counted; a worked example after two wrong attempts; completion when all required problems are correct.
6. **Accessibility.** A labelled input, a status message for feedback, no timer, verdicts in words.
7. **Testing.** A paper test with two staff, then a think-aloud on the build, with an outcome check using a bed of new dimensions.
:::

## Watch out for: "Interactivity is a feature you add at the end"

The course has argued the opposite throughout. Interactions, feedback, logic and accessibility are design decisions made from the outcome at the start, prototyped early and tested with learners. Added at the end, interactivity tends to become decoration.

## Three ideas to keep

1. **Every interaction should make learners think about what the outcome needs.**
2. **Guide novices with worked examples and teaching feedback, then fade the support.**
3. **Specify the logic, build it accessibly, and let learners show you what to fix.**

## At work and where to go next

- [Scenario Based Learning Design](#/course/scenario-based-learning-design) extends branching into full decision-based scenarios.
- [Blended Learning Journeys](#/course/blended-learning-journeys) shows how to combine self-paced tutorials with live and social learning, where ICAP's Interactive mode is easier to reach.
- [Instructional Quality Reviews](#/course/instructional-quality-reviews) turns testing and issue logs into a full review process.
- [Create a Complete Mini Course](#/course/create-a-complete-mini-course) brings this course together with the rest of the track in one project.`,
          keyTerms: [
            { term: "Revision checklist", definition: "A list of \"I can…\" statements for checking your own readiness, linked to where each was taught." },
            { term: "Design rationale", definition: "A short explanation of why each design decision was made, linked to outcomes, principles or test evidence." },
          ],
          exercise: {
            type: "match",
            title: "Match each problem to the tool that fixes it",
            prompt: "Each problem comes from a real draft tutorial. Match it to the idea or tool from this course that addresses it best.",
            pairs: [
              ["Learners click six tabs to reveal paragraphs, then answer nothing", "Redesign the reveals as a decision using the thinking test"],
              ["Novices face ten blank calculation problems with no examples", "Start with a worked example and fade through completion problems"],
              ["Experienced staff skim every worked example and score no better", "Route by a diagnostic and offer worked examples on demand"],
              ["Every wrong answer shows \"Incorrect. Try again.\"", "Write misconception-specific feedback for each option"],
              ["Learners who keep answering wrongly loop back to the same question forever", "Check the transition table for loops and add a limit"],
              ["Correct answers are shown only by turning green", "Add a word verdict to meet Use of Color and announce it as a status message"],
              ["The team plans a single test after the build is finished", "Prototype on paper first and test at each fidelity"],
            ],
            explain:
              "Each tool targets one kind of problem: the thinking test for decoration, worked examples for novices, diagnostics for expertise reversal, per-option feedback for generic messages, transition tables for loops, accessible verdicts for colour-only cues, and early prototypes for late testing.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "Your next project is a story-based compliance module in which each decision leads to consequences and different endings.",
              prompt: "Which course in the track fits this next task best?",
              options: [
                "Scenario Based Learning Design",
                "Writing Measurable Learning Outcomes",
                "Curriculum Mapping Studio",
                "Interactive Tutorial Authoring again",
              ],
              answer: 0,
              feedback: [
                "Correct: it teaches branching scenarios, characters, consequences and scenario-based assessment in depth.",
                "Outcomes are a prerequisite you already have.",
                "Curriculum mapping works at programme level.",
                "This course covered remedial branching; full scenarios are a separate design form.",
              ],
              explain: "Full branching scenarios are taught in depth in Scenario Based Learning Design.",
            },
            {
              type: "multi",
              prompt: "Which belong in a design rationale for an interactive tutorial? Select all that apply.",
              options: [
                "Why each interaction type was chosen for its outcome",
                "A screenshot of every screen in build order",
                "How feedback addresses likely misconceptions",
                "Which test findings led to which changes",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Yes: it shows alignment between outcomes and interactions.",
                "No: screenshots show what was built, not why.",
                "Yes: it explains how the tutorial teaches through feedback.",
                "Yes: it connects decisions to evidence.",
              ],
              explain: "A design rationale explains decisions and the evidence behind them.",
            },
          ],
          takeaways: [
            "Interactions, feedback, logic and accessibility are design decisions made from the outcome, not features added at the end.",
            "Guide novices with worked examples and teaching feedback, then fade the support as performance improves.",
            "Specify the logic, build it accessibly, and use learner testing to decide what to fix.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A team wants to know whether learners notice feedback that appears at the side of the screen. They have sketches and a free slide tool.",
            prompt: "Which prototype is most suitable?",
            options: [
              "A fully coded build with tracking",
              "A paper prototype with no screen layout, which is quicker to make and change",
              "A clickable mock-up with the feedback placed where it will appear",
              "No prototype; ask learners in a survey whether they usually read the feedback",
            ],
            answer: 2,
            feedback: [
              "Too expensive for a layout question.",
              "Paper can show layout to some extent, but noticing on-screen placement is better tested on screen.",
              "Correct: a clickable mock-up tests noticing and placement cheaply.",
              "Self-report about reading feedback is unreliable; observe instead.",
            ],
            explain: "Use the lowest fidelity that answers the question; screen placement and noticing suit a clickable mock-up.",
          },
          {
            type: "multi",
            prompt: "Which facilitator remarks are neutral prompts? Select all that apply.",
            options: [
              "\"Try the button on the right.\"",
              "\"What are you thinking now?\"",
              "\"Was that feedback helpful?\"",
              "\"What do you expect will happen next?\"",
            ],
            answers: [1, 3],
            feedback: [
              "No: this helps the participant and hides the problem.",
              "Yes: it invites thinking aloud without suggesting anything.",
              "No: a yes-or-no question invites a polite yes and steers attention to the feedback.",
              "Yes: it reveals expectations without leading.",
            ],
            explain: "Neutral prompts keep participants talking without helping, leading or inviting polite agreement.",
          },
          {
            type: "single",
            prompt: "In an issue log, \"Learners can operate the tutorial but skip the worked example and then fail the practice\" is best classified as which type of issue?",
            options: [
              "Usability",
              "Content accuracy",
              "Accessibility",
              "Learning design",
            ],
            answer: 3,
            feedback: [
              "Learners can find and operate everything; the problem is in how the tutorial teaches.",
              "Nothing in the content is wrong.",
              "No barrier for learners with disabilities is described.",
              "Correct: the tutorial works but does not teach well.",
            ],
            explain: "Learning design issues are those where learners can use the tutorial but it does not produce learning.",
          },
          {
            type: "order",
            prompt: "Put the steps from test session to confirmed fix in order.",
            items: [
              "Write up observations from the session notes",
              "Interpret each observation as an issue and classify its type",
              "Rate severity and prioritise",
              "Make the fixes, grouping related changes",
              "Retest with new participants and record the result",
            ],
            explain: "Observations come first, then interpretation, prioritisation, fixing and retesting.",
          },
          {
            type: "fill",
            prompt: "A test in which participants say what they are thinking while they use a tutorial is called a think-____ test.",
            accept: ["aloud", "aloud test"],
            explain: "Think-aloud testing reveals why learners act as they do, not just what they do.",
          },
          {
            type: "short",
            prompt: "A sponsor says: \"Everyone in the test said they liked the tutorial, so we can launch.\" Give two reasons why this is not enough evidence, and say what evidence you would want instead.",
            modelAnswer:
              "Participants tend to be polite, and liking a tutorial is not the same as being able to use it or learning from it. I would want observations from think-aloud sessions showing where learners struggled or made errors, and outcome check results showing whether they could do the task afterwards, including from participants who use assistive technology.",
            keyPoints: [
              "Notes that satisfaction or politeness is not evidence of usability or learning",
              "Asks for observed behaviour, such as errors or difficulties, from the sessions",
              "Asks for outcome check results or other evidence of learning",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "A concession membership tutorial for Copperfield Leisure Trust",
    brief: `**Copperfield Leisure Trust** is a fictional charity that runs four swimming pools and two gyms for its local council. It recruits new front-desk staff every few months, many of them students or people returning to work.

The most error-prone task at the desk is setting up a **concession membership**. Customers qualify by showing one of three kinds of evidence: a current council concession card, a student card valid for the current academic year, or proof of age showing they are 65 or over. The concession fee is **£18.00 a month**. A customer who joins part-way through a month pays a pro-rata fee for the rest of that month: £18.00 × (days remaining in the month, counting the joining day) ÷ (days in the month), rounded to the nearest penny. For example, joining on the 21st of a 30-day month gives 10 days, so £18.00 × 10 ÷ 30 = £6.00.

The duty managers report three recurring mistakes: accepting evidence that has expired, counting the days wrongly (usually leaving out the joining day), and charging the full month. New staff currently learn by shadowing, which is inconsistent.

The operations manager wants a **self-paced interactive tutorial of 15 to 25 minutes** that new staff complete in their first week, on a desktop computer or a tablet. It should teach staff to decide whether a customer's evidence qualifies, calculate the pro-rata fee, and record the membership correctly in a simulated version of the membership screen. At least one member of the current team uses a screen reader, and the trust expects its learning materials to meet WCAG 2.2 Level AA where they can.

Build the tutorial in any tool you have access to: an authoring tool, H5P, or plain HTML, CSS and JavaScript. Where the brief does not say something, state your assumption in your design rationale rather than inventing facts about the trust.`,
    requirements: [
      "Three to five measurable outcomes covering the evidence decision, the pro-rata calculation and recording the membership, each linked to at least one interaction in an interaction design brief",
      "A working tutorial that a first-time learner completes in 15 to 25 minutes, timed with at least two test participants",
      "At least one full worked example and a faded sequence of at least two completion problems for the pro-rata calculation, with at least one self-explanation prompt",
      "An interaction type chosen for each outcome and justified in the design rationale by the performance that outcome describes, repeating a type where it fits",
      "A feedback script for every question, with misconception-specific feedback for every wrong option or anticipated wrong answer, and an attempt ladder that shows a worked example after two wrong attempts and, after a third, shows the answer with a worked solution, flags the question for review and moves the learner on",
      "Documented tutorial logic: a variable table, a completion rule and a transition table, all matching the built behaviour",
      "Accessibility conformance notes for every interaction against at least WCAG 2.2 SC 2.1.1, 2.4.3, 2.4.7, 2.4.11, 4.1.2, 4.1.3, 2.5.7, 2.5.8, 2.2.1, 1.4.1, 1.4.3, 3.3.1, 3.3.2 and, for any demo video, 1.2.2 and 1.2.5, stating how each is met, not applicable, or not yet met. This list is the minimum the course teaches, not a full Level AA audit, so do not claim AA conformance from it",
      "Results from at least two think-aloud sessions with people who match the audience, an issue log with severity ratings, and a record of the changes made",
    ],
    milestones: [
      {
        id: "analyse-and-plan",
        title: "Analyse the brief and plan the interactions",
        description: "About 60 minutes. Write the outcomes, describe the audience, and complete an interaction design brief for each planned interaction, with an ICAP target. Choose your tool category and note why.",
        checks: [
          "Every outcome uses an observable verb and a condition, and links to at least one interaction",
          "Each interaction design brief states the learner decision, evidence and feedback plan",
          "The tool choice is justified by the interactions, the platform and accessibility",
        ],
      },
      {
        id: "storyboard-and-paper-test",
        title: "Storyboard, feedback scripts and paper test",
        description: "About 90 minutes. Storyboard every screen, including the worked example, fading sequence and attempt ladder. Write a feedback script for every question. Run a paper prototype test with one person and record what you change.",
        checks: [
          "The storyboard shows a worked example, at least two completion problems and independent practice",
          "Every wrong option has feedback naming the likely misconception and a next step",
          "At least one change is made as a result of the paper test, with the reason recorded",
        ],
      },
      {
        id: "build-the-tutorial",
        title: "Build the tutorial and its logic",
        description: "About 300 minutes. Build the working tutorial. Write the variable table, completion rule and transition table first, then implement them, and test every branch yourself. In an authoring tool, set up the same variables and triggers using the panel mapping in [Lesson 5.4](#/learn/interactive-tutorial-authoring/worked-build-accessible-question). In plain HTML and JavaScript, you can start from that lesson's worked build and extend it. If time is short, make the simulated membership screen a single static screen and record the full simulation as a stretch goal.",
        checks: [
          "The worked example appears after exactly two wrong attempts, a third wrong attempt shows the answer and moves the learner on with the question flagged for review, and a correct answer advances with attempts reset",
          "The completion rule marks the tutorial complete only when every required interaction is complete",
          "Every option of every question shows its own feedback when chosen",
        ],
      },
      {
        id: "accessibility-review",
        title: "Accessibility review and fixes",
        description: "About 60 minutes. Complete the tutorial with the keyboard only and with a screen reader, check each interaction against the named success criteria, fix what you can, and write the conformance notes.",
        checks: [
          "Every interaction can be completed with the keyboard alone, with visible focus in a logical order",
          "Feedback is announced by a screen reader without moving focus, and verdicts use words, not colour alone",
          "Any drag interaction has a single-pointer alternative, and no non-essential time limit remains",
        ],
      },
      {
        id: "think-aloud-tests",
        title: "Run think-aloud tests",
        description: "About 75 minutes. Plan and run at least two think-aloud sessions with people who match the audience, including an outcome check with a new customer case, and write up the observations the same day.",
        checks: [
          "The test plan states goals, participants, tasks, a script and an outcome check",
          "Notes record observations separately from interpretations, with participant numbers",
          "Completion time and outcome check results are recorded for each participant",
        ],
      },
      {
        id: "iterate-and-document",
        title: "Iterate and write the design rationale",
        description: "About 45 minutes. Build the issue log, fix the issues in severity order, and write a design rationale of 600 to 1,000 words explaining your main decisions and the evidence behind them.",
        checks: [
          "The issue log rates every issue's type and severity, and critical issues are fixed",
          "The rationale explains each interaction type choice, the fading plan and the feedback approach",
          "The rationale names at least two changes made because of test evidence",
        ],
      },
    ],
    testCases: [
      {
        name: "Attempt ladder",
        steps: "On the first practice calculation, enter two different wrong answers, then the correct one.",
        expected: "The first wrong answer shows a targeted hint, the second shows the worked example, and the correct answer moves the learner on with attempts reset.",
      },
      {
        name: "Attempt limit",
        steps: "On a different practice calculation, enter three wrong answers in a row.",
        expected: "After the third wrong answer the tutorial shows the correct answer with a worked solution, records the question for review, and moves to the next question; the learner is never stuck on the question.",
      },
      {
        name: "Per-option feedback",
        steps: "For one evidence question, choose every wrong option in turn, reloading the question if needed.",
        expected: "Each wrong option shows different feedback that names its likely misconception, such as accepting an expired student card.",
      },
      {
        name: "Keyboard-only completion",
        steps: "Complete the whole tutorial using only Tab, Shift and Tab, Enter, Space and the arrow keys.",
        expected: "Every interaction can be completed, focus is always visible, and focus moves to the heading of each new screen.",
      },
      {
        name: "Screen-reader feedback",
        steps: "With a screen reader running, answer one question wrongly and one correctly.",
        expected: "Each verdict and feedback message is announced straight after Check, without focus moving, and begins with a word verdict.",
      },
      {
        name: "Pro-rata accuracy",
        steps: "In the independent practice, enter the fee for a customer joining on the 21st of a 30-day month and on the 1st of a 31-day month.",
        expected: "£6.00 and £18.00 are accepted as correct, with and without the £ sign; £5.40 receives feedback about counting the joining day.",
      },
      {
        name: "Completion rule",
        steps: "Skip the optional welcome screen, finish every required interaction, then check the completion status. Repeat leaving one required interaction unfinished.",
        expected: "The tutorial is marked complete in the first run and not complete in the second.",
      },
    ],
    rubric: [
      {
        criterion: "Outcomes and alignment",
        levels: {
          excellent: "Three to five outcomes each have an observable verb and a condition; together they cover the evidence decision, the pro-rata calculation and recording the membership, and every one is practised by an interaction that asks for the same performance.",
          proficient: "The outcomes cover all three tasks and link to interactions, but one lacks an observable verb or a condition.",
          developing: "Outcomes are vague, such as \"understand membership\", miss one of the three tasks, or have no matching interaction.",
        },
      },
      {
        criterion: "Purposeful interactions",
        levels: {
          excellent: "Every interaction requires a decision or production linked to an outcome; most reach Constructive; the type of each is convincingly justified by the outcome's performance.",
          proficient: "Most interactions are purposeful and justified; one or two are weakly linked to their outcome or stay Active where Constructive was possible.",
          developing: "Several interactions are decorative or practise a different performance from the outcome they claim to serve.",
        },
      },
      {
        criterion: "Worked examples and fading",
        levels: {
          excellent: "A clear worked example with labelled steps and reasons, a self-explanation prompt, and a faded sequence that removes support by performance, so learners who succeed reach independent practice sooner.",
          proficient: "A worked example and fading are present, but steps lack reasons or support is removed on a fixed schedule only.",
          developing: "No worked example, or support disappears abruptly from full examples to blank problems.",
        },
      },
      {
        criterion: "Feedback quality",
        levels: {
          excellent: "Every option has accurate, neutral, misconception-specific feedback with a next step, and correct answers explain why they are right.",
          proficient: "Most options have targeted feedback; some fall back to generic explanations.",
          developing: "Feedback is mainly verification, such as \"Incorrect\", or gives the full answer on the first wrong attempt.",
        },
      },
      {
        criterion: "Tutorial logic",
        levels: {
          excellent: "Variable table, completion rule and transition table are complete, match the build, and every path including leaving and resuming has been tested.",
          proficient: "Logic is documented and works on main paths; one or two edge cases are untested or undocumented.",
          developing: "Logic is undocumented or contains dead ends, endless loops or a completion rule based only on screen visits.",
        },
      },
      {
        criterion: "Accessibility",
        levels: {
          excellent: "Conformance notes cover every named criterion for every interaction, keyboard and screen-reader tests pass, and alternatives to dragging, timing and colour are built in.",
          proficient: "Most criteria are met and documented; one known gap is recorded with a plan to fix it.",
          developing: "Keyboard or screen-reader barriers remain unrecorded, or notes claim conformance without testing.",
        },
      },
      {
        criterion: "Testing and iteration",
        levels: {
          excellent: "At least two well-run think-aloud sessions with outcome checks, a prioritised issue log separating observations from interpretations, and clear evidence-based changes.",
          proficient: "Two sessions were run and logged; prioritisation or the link between findings and changes is thin.",
          developing: "Testing was informal, with colleagues only, or findings did not lead to changes.",
        },
      },
    ],
    estimatedMinutes: 630,
    stretch: [
      "Build the full simulated membership screen, if you made it a single static screen to save time",
      "Run a retest with two new participants after your fixes and add the results to the issue log",
      "Add diagnostic routing so that experienced staff can skip the guided route after a short pre-test",
      "Write a scoring rule with a small penalty per retry, implement it and explain in the rationale why you scored practice or chose not to",
      "Build the same interaction in a second tool category and compare build time and accessibility",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario:
          "A tutorial on a new expenses policy has 30 screens. Each screen has a \"click to reveal\" panel, and the final screen has a five-question quiz. Learners complete it quickly but managers see the same claim errors as before.",
        prompt: "What is the most useful first redesign?",
        options: [
          "Add animations to every panel and highlight the key policy text in bold.",
          "Replace reveals with decisions on realistic claims, with feedback",
          "Double the length of the quiz to ten questions, one per policy rule.",
          "Move the five-question quiz to the start of the tutorial.",
        ],
        answer: 1,
        feedback: [
          "Animation adds movement, not thinking about the policy.",
          "Correct: decisions about realistic claims practise the performance and teach through feedback.",
          "More recall questions at the end do not change how staff practise.",
          "Moving the quiz does not change the click-through design.",
        ],
        explain: "Decorative reveals do not make learners apply the policy; decisions with feedback do.",
      },
      {
        type: "single",
        prompt: "Learners watch a demonstration of a spreadsheet formula, then type in their own words why the formula uses an absolute reference. In ICAP terms this second activity is:",
        options: ["Passive", "Active", "Interactive", "Constructive"],
        answer: 3,
        feedback: [
          "Watching is Passive, but explaining is not.",
          "Active is manipulating given material, such as copying the formula.",
          "Interactive needs a partner co-constructing with the learner.",
          "Correct: explaining in their own words generates new output.",
        ],
        explain: "Generating an explanation goes beyond the presented material, which is the Constructive mode.",
      },
      {
        type: "scenario",
        scenario:
          "A tutorial teaches payroll officers to calculate overtime pay. It shows one worked example, then five blank problems. New officers struggle; officers who have done payroll elsewhere find the worked example tedious.",
        prompt: "Which redesign addresses both groups?",
        options: [
          "Remove the worked example for everyone, because the experienced officers already find it tedious and slow.",
          "Add three more full worked examples for everyone, so that novices get plenty of support.",
          "Add completion problems, and let officers who pass a diagnostic skip to problems, example on demand.",
          "Advance screens automatically so that experienced officers finish sooner.",
        ],
        answer: 2,
        feedback: [
          "New officers need the worked example.",
          "More forced guidance would deepen the expertise reversal problem.",
          "Correct: fading helps novices, and diagnostic routing avoids expertise reversal.",
          "Automatic advancing removes control and gives novices no extra support.",
        ],
        explain: "Fade support for novices and adapt guidance to expertise rather than forcing the same route on everyone.",
      },
      {
        type: "order",
        prompt: "Put these screens in the order a faded sequence would present them.",
        items: [
          "Worked example with labelled steps and reasons",
          "Self-explanation prompt about the key step",
          "Completion problem with the last step missing",
          "Completion problem with only the first step worked",
          "Independent problem with a hint on request",
        ],
        explain: "Support is removed gradually, from a full worked example and prompt through completion problems to independent practice.",
      },
      {
        type: "scenario",
        scenario:
          "An outcome reads: \"Enter the correct product code for an item described by a customer.\" The draft interaction is a drag-and-drop matching product photos to names.",
        prompt: "Which interaction type comes closest to the outcome?",
        options: [
          "A fill-in field where learners type the code for each description",
          "A longer drag-and-drop with more product photos and names",
          "A video of an experienced colleague entering product codes at the till",
          "A true/false question about which category each product is in",
        ],
        answer: 0,
        feedback: [
          "Correct: learners produce the code from a description, as on the real till.",
          "More photos still practise matching pictures to names, not producing codes.",
          "Watching is Passive and practises nothing.",
          "Recall of categories is a different performance.",
        ],
        explain: "Choose the type whose learner action is closest to the outcome's performance.",
      },
      {
        type: "multi",
        prompt: "When is a full software simulation most likely to justify its cost? Select all that apply.",
        options: [
          "The system's screens change every few weeks",
          "Mistakes in the real system would be costly or visible to customers",
          "The real system cannot be used for practice",
          "Learners need to practise a sequence of actions with realistic feedback",
        ],
        answers: [1, 2, 3],
        feedback: [
          "No: frequent changes make simulations costly to maintain; a sandbox may be better.",
          "Yes: safe practice is a strong reason.",
          "Yes: without access, a simulation may be the only practice.",
          "Yes: simulations suit procedural practice with feedback.",
        ],
        explain: "Simulations pay when real mistakes are costly, the system is unavailable, practice is procedural, and the system is stable.",
      },
      {
        type: "scenario",
        scenario:
          "A question asks: \"A shirt costs £40 and is reduced by 10%. What is the sale price?\" A learner answers £30.",
        prompt: "Which feedback best targets the likely misconception?",
        options: [
          "\"Incorrect. The answer is £36, the price after the discount.\"",
          "\"Not quite. Work out the percentage of the price, then subtract that from the price.\"",
          "\"Incorrect. Check your percentage calculation carefully, and then try the question again.\"",
          "\"It looks as if you took off £10. 10% is one tenth, so find a tenth of £40 first.\"",
        ],
        answer: 3,
        feedback: [
          "Gives the answer but not why £30 is wrong.",
          "A sound general method, but it does not say what went wrong in reaching £30.",
          "Generic advice that the learner may think they followed.",
          "Correct: it names the reasoning behind £30 and shows the step that fixes it.",
        ],
        explain: "Misconception-specific feedback names the likely reasoning behind the wrong answer and corrects it.",
      },
      {
        type: "single",
        prompt: "A four-option practice question allows unlimited attempts and says only \"Try again\" after each wrong answer. What is the main problem?",
        options: [
          "Learners can succeed by elimination and learn nothing about why",
          "Learners will take too long to finish the practice",
          "The question cannot be marked automatically by the platform",
          "Practice questions should never allow retries of any kind",
        ],
        answer: 0,
        feedback: [
          "Correct: unlimited retries with verification only invite clicking through options.",
          "Time is not the main issue; learning is.",
          "It can be marked automatically.",
          "Retries can help when support increases with each attempt.",
        ],
        explain: "Limit attempts and add support with each wrong try, ending in a worked solution and a fresh question.",
      },
      {
        type: "scenario",
        scenario:
          "A storyboard rule reads: \"When the learner presses Check, if the answer is correct, go to the next screen.\" The developer builds exactly this and the tutorial goes live.",
        prompt: "What will learners who answer wrongly experience?",
        options: [
          "A hint, because most authoring tools show hints by default",
          "The worked example after two wrong attempts",
          "Nothing at all, because no rule covers a wrong answer",
          "The correct answer, with an explanation",
        ],
        answer: 2,
        feedback: [
          "Nothing in the rule creates a hint.",
          "No attempt count or worked example was specified.",
          "Correct: every condition needs an \"otherwise\"; without one, wrong answers do nothing.",
          "No rule shows the correct answer either.",
        ],
        explain: "Specify an action for every combination of conditions, including wrong answers and no selection.",
      },
      {
        type: "fill",
        prompt: "Everything a tutorial remembers at a given moment, such as the current step and attempts used, is called its ____.",
        accept: ["state"],
        explain: "State is stored in variables and read by conditions whenever a trigger fires.",
      },
      {
        type: "scenario",
        scenario:
          "A matching activity can be completed by dragging, or with the keyboard by pressing Space on an item and arrow keys to move it. There is no other way to match items.",
        prompt: "Which statement about WCAG 2.2 is accurate?",
        options: [
          "It meets SC 2.5.7 Dragging Movements because a keyboard method exists for every item.",
          "It fails SC 2.5.7, which needs a single-pointer alternative.",
          "It fails SC 1.4.1 Use of Color because matching relies on colour.",
          "Drag-and-drop is not covered by WCAG, so no criterion applies.",
        ],
        answer: 1,
        feedback: [
          "Keyboard access is assessed separately under 2.1.1; 2.5.7 needs a single-pointer alternative.",
          "Correct: a single-pointer, non-dragging alternative is required.",
          "Nothing in the scenario relies on colour.",
          "SC 2.5.7, new in WCAG 2.2, covers dragging movements.",
        ],
        explain: "SC 2.5.7 requires a single-pointer alternative to dragging; keyboard support alone does not meet it.",
      },
      {
        type: "multi",
        prompt: "A tutorial shows feedback by turning the chosen option green or red and playing a sound. Which changes are needed? Select all that apply.",
        options: [
          "Make the green brighter and the red darker",
          "Start the feedback with a word verdict such as \"Correct.\" or \"Not quite.\"",
          "Write the feedback into a status message region so screen readers announce it",
          "Play a louder sound for wrong answers",
        ],
        answers: [1, 2],
        feedback: [
          "No: stronger colours still rely on colour alone.",
          "Yes: colour alone fails SC 1.4.1 Use of Color.",
          "Yes: SC 4.1.3 Status Messages requires feedback to be announced without moving focus.",
          "No: sound is unavailable to deaf learners and gives screen-reader users no words.",
        ],
        explain: "Use word verdicts and announce feedback as a status message; colour and sound can only be extra cues.",
      },
      {
        type: "scenario",
        scenario:
          "Before building a tutorial, a team wants to find out whether learners understand a new decision task and whether the feedback wording helps them. They have two days.",
        prompt: "What should they do?",
        options: [
          "Build the full tutorial and survey learners afterwards.",
          "Ask the subject expert to read the storyboard and comment.",
          "Test a paper prototype with two audience members.",
          "Wait for analytics after launch to show where learners actually struggle.",
        ],
        answer: 2,
        feedback: [
          "Too slow and too late, and surveys capture opinions rather than behaviour.",
          "Experts already know the task and cannot show how new learners read it.",
          "Correct: paper prototypes answer questions about understanding and wording quickly.",
          "Analytics after launch come too late to shape the design cheaply.",
        ],
        explain: "Test early at the lowest fidelity that answers the question, with real learners and neutral prompts.",
      },
      {
        type: "scenario",
        scenario:
          "In think-aloud testing, all five participants said they liked a tutorial. Two clicked past the worked example and failed the outcome check, and one screen-reader user could not hear any feedback.",
        prompt: "How should the issue log prioritise these findings?",
        options: [
          "No issues: all five participants said they liked it, so the tutorial is ready to launch as it is.",
          "Fix the worked example only, because it affected two participants and the barrier affected only one.",
          "Rate the missing announcement critical and the skipped example major; fix both, then retest.",
          "Rate by headcount: skipped example critical, missing announcement minor; then retest.",
        ],
        answer: 2,
        feedback: [
          "Liking is not evidence of usability or learning.",
          "The screen-reader barrier excludes a learner and is at least as urgent.",
          "Correct: an exclusion barrier is critical, and a learning failure is major; both need fixing and retesting.",
          "Severity depends on the effect: a barrier that blocks someone outranks a more common slip.",
        ],
        explain: "Prioritise by impact on learners, including exclusion and failure to learn, not by satisfaction or by headcount alone.",
      },
    ],
  },
};
