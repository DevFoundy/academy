export default {
  id: "scenario-based-learning-design",
  version: 1,
  status: "published",
  code: "DFA-0766",
  track: "Instructional Design",
  school: "education",
  level: "intermediate",
  title: "Scenario Based Learning Design",
  subtitle: "Design branching scenarios that let learners practise real decisions",
  summary: "Find the decisions that matter, then design, script, score and test scenarios, from one-question mini-scenarios to branching stories, that let learners practise those decisions and see the consequences.",
  description: `Most training tells people what to do and then checks whether they remember it. Real work rarely asks anyone to recite a policy. It hands them a person, an incomplete picture and a decision to make, often under pressure. Scenario-based learning puts learners in that moment, lets them choose, and shows them what happens next.

This course teaches you to design scenarios that practise real decisions rather than dress up a quiz. You will decide when a scenario is the right tool, interview subject experts to surface the tacit knowledge and common mistakes that make good raw material, and choose between one-question mini-scenarios, linear scenarios and full branching stories. You will write believable characters, natural dialogue and plausible wrong options, and give feedback that shows the consequence of a choice before explaining it.

The later modules turn to structure and evidence. You will flowchart branching scenarios as nodes and edges, keep the number of paths under control, track state such as trust or risk, and write endings and debriefs. You will score scenario-based assessments with decision-quality rubrics, then playtest your scenario with practitioners and review it for accessibility and cultural fit. Two optional JavaScript exercises show how scenario logic works under the hood. The capstone asks you to design, script, prototype and playtest a complete branching scenario for a fictional housing association.`,
  audience: "Instructional designers, trainers, e-learning developers and subject experts who already write outcomes and aligned assessments and want to design scenarios that practise judgement and decision-making.",
  updated: "2026-12",
  tags: [
    "instructional design",
    "scenario-based learning",
    "branching scenarios",
    "decision-making",
    "critical incident technique",
    "tacit knowledge",
    "consequence-driven feedback",
    "twine",
    "situated learning",
    "scenario-based assessment",
    "playtesting",
    "accessibility",
  ],
  skills: [
    "Decide when scenario-based learning fits a learning need",
    "Interview experts to surface tacit knowledge, critical incidents and common mistakes",
    "Write realistic, inclusive characters, dialogue and plausible options",
    "Design and flowchart branching scenarios that stay manageable",
    "Write consequence-driven feedback, endings and debriefs",
    "Score scenario-based assessments with decision-quality rubrics",
    "Playtest scenarios and review them for accessibility and cultural fit",
  ],
  objectives: [
    "Decide whether a learning need calls for a scenario, another practice format, a job aid or a non-training fix, and justify the choice",
    "Elicit the key decisions, common mistakes and their consequences from subject experts using structured interviews and the critical incident technique",
    "Write characters, dialogue and options that are realistic, inclusive and based on real mistakes",
    "Design a branching structure that limits branch growth with convergence points, controlled depth and tracked state",
    "Write consequence-driven feedback and debriefs that show the result of a choice before explaining it",
    "Build a scoring approach and decision-quality rubric for a scenario-based assessment, and evaluate threats to its validity",
    "Plan a playtest with practitioners, an accessibility check and a cultural review, and revise a scenario from the findings",
  ],
  prerequisites: {
    courses: ["writing-measurable-learning-outcomes", "aligning-practice-and-assessment"],
    knowledge: [
      "Able to write measurable learning outcomes and align practice and assessment to them",
      "Some experience designing or delivering training, teaching or e-learning",
      "No coding needed: two optional exercises use beginner-level JavaScript and include generous hints",
    ],
  },
  resources: [
    {
      title: "Situated learning (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Situated_learning",
      note: "Lave and Wenger's view that learning is bound up with the activity and context in which it is used",
    },
    {
      title: "Critical incident technique (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Critical_incident_technique",
      note: "Flanagan's method for collecting specific, real incidents of effective and ineffective behaviour",
    },
    {
      title: "Twine",
      url: "https://twinery.org/",
      note: "A free, open-source tool for writing and prototyping interactive, branching stories",
    },
    {
      title: "H5P",
      url: "https://h5p.org/",
      note: "An open-source tool for building interactive learning content, including branching content",
    },
    {
      title: "Interactive fiction (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Interactive_fiction",
      note: "Background on choice-driven stories, the tradition branching scenarios borrow from",
    },
    {
      title: "Directed acyclic graph (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Directed_acyclic_graph",
      note: "The kind of graph most branching scenarios form when no path loops back",
    },
    {
      title: "Universal Design for Learning Guidelines (CAST)",
      url: "https://udlguidelines.cast.org/",
      note: "Guidelines for multiple means of engagement, representation, and action and expression",
    },
    {
      title: "Understanding Success Criterion 2.1.1: Keyboard (W3C)",
      url: "https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html",
      note: "Why every choice in a scenario must work from the keyboard",
    },
  ],
  glossary: [
    {
      term: "Scenario-based learning",
      definition: "Learning in which the learner is placed in a realistic situation, makes decisions a practitioner would make, and sees the consequences.",
    },
    {
      term: "Situated learning",
      definition: "Lave and Wenger's view that learning is bound up with the activity, context and community in which knowledge is used.",
    },
    {
      term: "Tacit knowledge",
      definition: "Know-how that experts use without being able to state it easily, such as the cues that tell them a situation is going wrong.",
    },
    {
      term: "Critical incident technique",
      definition: "John Flanagan's method of collecting detailed accounts of specific real incidents in which behaviour led to a notably good or poor result.",
    },
    {
      term: "Mini-scenario",
      definition: "A single realistic decision, usually one question with options, set in a short but specific context.",
    },
    {
      term: "Linear scenario",
      definition: "A sequence of decision points that every learner meets in the same order, whatever they choose, with feedback after each choice.",
    },
    {
      term: "Branching scenario",
      definition: "A scenario in which the learner's choices change what happens next, so different learners follow different paths.",
    },
    {
      term: "Node",
      definition: "One screen or moment in a branching scenario: a situation, usually ending in a decision point or an ending.",
    },
    {
      term: "Edge",
      definition: "A link from one node to another, created by a choice the learner can make.",
    },
    {
      term: "Consequence-driven feedback",
      definition: "Feedback that first shows what happens as a result of a choice, inside the story, before any explanation is given.",
    },
    {
      term: "Distractor",
      definition: "A wrong or weaker option in a question or decision point. Good distractors are based on real, tempting mistakes.",
    },
    {
      term: "Branch explosion",
      definition: "The rapid growth in the number of paths and nodes when every choice leads to its own new branch.",
    },
    {
      term: "Convergence point",
      definition: "A node where several paths rejoin, often called a bottleneck, used to keep a branching scenario manageable.",
    },
    {
      term: "State variable",
      definition: "A value the scenario tracks across choices, such as a trust or risk score, that can change later events or the ending.",
    },
    {
      term: "Dead end",
      definition: "A node with no choices that is not meant to be an ending, so the learner is stuck. A common authoring error.",
    },
    {
      term: "Debrief",
      definition: "The reflection after a scenario ends, in which the learner reviews their path, the consequences and the expert reasoning.",
    },
    {
      term: "Decision-quality rubric",
      definition: "A rubric that judges the reasoning and appropriateness of decisions along a path, not only the final outcome.",
    },
    {
      term: "Playtest",
      definition: "A session in which real users, ideally practitioners and learners, work through a scenario prototype while the designer observes.",
    },
    {
      term: "Sensitivity review",
      definition: "A review of characters, language and situations for stereotypes, cultural assumptions and content that could cause unnecessary harm.",
    },
  ],
  modules: [
    {
      id: "why-scenarios",
      title: "Why scenarios",
      summary: "See what scenarios practise that information and quizzes cannot, decide when a scenario is worth building, and learn the parts every scenario needs.",
      lessons: [
        {
          id: "practising-decisions",
          title: "Practising decisions, not recalling information",
          objectives: [
            "Distinguish an activity that practises a decision in context from one that checks recall of information",
            "Explain how situated learning supports practising decisions in realistic settings",
            "Rewrite a recall question as a short decision set in a realistic context",
          ],
          body: `Most workplace courses follow the same pattern: present the information, then test whether learners can recognise it. "Which of these is a sign of a phishing email?" "What is the late checkout policy?" A learner can answer every question correctly and still freeze when a real colleague, guest or customer is standing in front of them.

That gap exists because the job never asks people to recite. It hands them a person, an incomplete picture, some time pressure and a choice. Scenario-based learning puts learners in that moment.

## What a scenario is

A **scenario** places the learner in a realistic situation, asks them to make a decision a practitioner would make, and lets them see what happens as a result. The information still matters, but learners *use* it to choose rather than recall it on request.

| Recall question | Decision in context |
|---|---|
| Which of these is a sign of a phishing email? | Ravi in Finance forwards you an email "from the chief executive" asking him to buy gift cards today. He asks whether to go ahead. What do you tell him? |
| What is the late checkout policy? | A regular guest asks for a 2 pm checkout. The hotel is full tonight and housekeeping is behind. What do you say? |
| List the three steps for reporting a near miss. | A colleague slips on a wet floor but is unhurt and says "don't make a fuss". What do you do next? |

In each right-hand version, the learner must notice what matters, weigh it against other pressures and act. That is the performance the job requires.

## Why practising decisions helps

Jean Lave and Etienne Wenger described learning as **situated**: bound up with the activity, context and community in which knowledge is used. Knowledge learned in the abstract often stays there. A new receptionist who has memorised the policy may not recognise, in the middle of a busy shift, that this is the moment the policy applies.

Scenarios borrow the cues of the real setting: who is asking, what they say, what else is going on. Learners practise noticing those cues and connecting them to action. They also practise in safety. A poor choice in a scenario costs a moment of discomfort; the same choice at work might cost a customer, a fine or someone's health.

## How strong is the evidence?

Treat scenario-based learning as a well-supported practice, not a guaranteed fix. Ruth Colvin Clark's book *Scenario-based e-Learning* is the main practitioner model for workplace scenarios, and much of the research behind it comes from problem-based learning. A meta-synthesis of meta-analyses by Strobel and van Barneveld (2009) found that problem-based approaches did better on long-term retention and skill development, while conventional teaching did better on short-term retention measured by standardised exams. How much guidance novices need is contested. Kirschner, Sweller and Clark (2006, a different Clark) argued that minimal guidance works poorly for novices; Hmelo-Silver, Duncan and Chinn (2007) replied that well-scaffolded problem-based learning is not minimal guidance. Both sides agree that novices need support, which is why this course pairs scenarios with coaching, debriefs and worked examples.

## Worked example: turning a quiz question into a decision

:::example A hotel induction question
A hotel's induction quiz asks: "What is the late checkout policy?" The answer is "Late checkout until 1 pm may be offered if housekeeping confirms; later checkouts need a duty manager's approval."

1. **Find the moment the knowledge is used.** A guest asks at the front desk.
2. **Add the context that makes it hard.** Mr Adeyemi is a regular guest. The hotel is fully booked tonight, and housekeeping is running late.
3. **Ask for the action, not the fact.** "Mr Adeyemi asks if he can keep his room until 3 pm. What do you say?"
4. **Write options that real staff choose.** Agree to 3 pm to keep a regular happy; refuse flatly, quoting the policy; offer 1 pm while you check with housekeeping, and explain that later would need the duty manager; tell him to ask the duty manager himself.
5. **Plan the consequence of each.** Agreeing leaves the next guest without a room. Refusing flatly loses goodwill. Checking and offering an alternative keeps both the guest and the policy.

The policy is still there. Learners now apply it with a person in front of them.
:::

## Misconception: "A scenario is a quiz question with a name in it"

Adding "Sam, a customer, wants to know..." in front of a recall question does not make it a scenario. Use a quick test: **could a learner answer correctly without reading the situation?** If so, the situation is decoration and the item still tests recall. A real scenario needs the details: change the guest, the time of day or the occupancy, and the best choice changes too.

## In practice

Scenarios appear wherever judgement matters more than recall: customer service, safeguarding, management conversations, sales, information security, clinical simulation and compliance. They range from a single question set in a realistic moment to a branching story that runs for twenty minutes. Designers often start by replacing the end-of-module quiz with a handful of decision questions, because that alone changes what learners practise.`,
          keyTerms: [
            {
              term: "Scenario",
              definition: "A realistic situation in which the learner makes a decision a practitioner would make and sees the result.",
            },
            {
              term: "Situated learning",
              definition: "The view that learning is bound up with the activity, context and community in which knowledge is used.",
            },
            {
              term: "Recall question",
              definition: "A question that checks whether learners can remember or recognise information, without requiring them to apply it.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Recall check or decision in context?",
            prompt: "Sort each draft question. Does it check recall of information, or does it ask the learner to make a decision in a realistic context?",
            categories: ["Recall check", "Decision in context"],
            items: [
              {
                text: "What does the acronym GDPR stand for?",
                category: "Recall check",
              },
              {
                text: "Which form do you use to report a near miss?",
                category: "Recall check",
              },
              {
                text: "Sam, a customer, asks: \"What is the returns window?\" What is the returns window?",
                category: "Recall check",
              },
              {
                text: "List the four stages of the complaints process.",
                category: "Recall check",
              },
              {
                text: "A volunteer phones in sick an hour before the food bank opens, and you are one person short. Which task do you drop first?",
                category: "Decision in context",
              },
              {
                text: "A caller says she is the account holder's daughter and needs the balance urgently for a care home. What do you say?",
                category: "Decision in context",
              },
              {
                text: "Your team's deployment is due in ten minutes and a reviewer spots an untested change. What do you do?",
                category: "Decision in context",
              },
              {
                text: "A new starter asks you to share your login \"just for today\" because theirs is not set up. How do you respond?",
                category: "Decision in context",
              },
            ],
            explain: "Recall checks can be answered without the situation, even when a name is added, as in the returns-window item. Decision items need the details: who is asking, what is at stake and what else is happening all change the best response.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A designer rewrites a quiz item as: \"Mei, a new nurse, wonders which colour bin to use for sharps. Which colour bin is used for sharps?\" She calls it a scenario.",
              prompt: "What is the most useful feedback?",
              options: [
                "It is a scenario because it includes a named character.",
                "It is a scenario, but it needs a photo of Mei to feel realistic.",
                "It should be deleted, because facts like bin colours should never be assessed in training.",
                "It still tests recall: the answer doesn't depend on the situation, so Mei needs a real decision.",
              ],
              answer: 3,
              feedback: [
                "A name alone does not change what the learner has to do.",
                "A photo adds decoration, not a decision.",
                "Some facts are worth checking; the issue is calling a recall item a scenario.",
                "Correct: if the item can be answered without reading the situation, it is a recall question in costume.",
              ],
              explain: "A scenario requires a decision whose best answer depends on the context. Adding a name does not create one.",
            },
            {
              type: "single",
              prompt: "Which statement best explains why practising decisions in context helps learners at work?",
              options: [
                "Learners practise noticing real cues and linking them to action.",
                "Stories are more entertaining, so learners pay attention for longer and remember more.",
                "Scenarios remove the need to teach any information before learners act.",
                "Scenarios are quicker to build than quizzes.",
              ],
              answer: 0,
              feedback: [
                "Correct: situated practice links knowledge to the cues and pressures of the setting where it is used.",
                "Engagement may increase, but it is a side effect, not the main reason.",
                "Learners still need the information; scenarios make them use it.",
                "Scenarios usually take longer to build than quiz items.",
              ],
              explain: "Scenarios practise the link between noticing a situation and acting on it, which is what is most likely to transfer to work.",
            },
          ],
          takeaways: [
            "A scenario asks learners to make a practitioner's decision in a realistic situation and see what happens.",
            "Situated learning explains why knowledge practised in context is more likely to be used in context.",
            "If an item can be answered without reading the situation, it is a recall question, whatever names it contains.",
          ],
          resources: [
            {
              title: "Situated learning (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Situated_learning",
              note: "Lave and Wenger's theory and its link to communities of practice",
            },
            {
              title: "Strobel and van Barneveld (2009), When is PBL more effective? A meta-synthesis of meta-analyses",
              url: "https://doi.org/10.7771/1541-5015.1046",
              note: "Open access; compares problem-based learning with conventional teaching across earlier meta-analyses",
            },
            {
              title: "Kirschner, Sweller and Clark (2006), Why minimal guidance during instruction does not work",
              url: "https://doi.org/10.1207/s15326985ep4102_1",
              note: "One side of the guidance debate; read it with the reply below",
            },
            {
              title: "Hmelo-Silver, Duncan and Chinn (2007), Scaffolding and achievement in problem-based and inquiry learning",
              url: "https://doi.org/10.1080/00461520701263368",
              note: "A response to Kirschner, Sweller and Clark (2006)",
            },
            {
              title: "Scenario-based e-Learning: Evidence-Based Guidelines for Online Workforce Learning (Wiley)",
              url: "https://www.wiley.com/en-us/Scenario-based+e-Learning%3A+Evidence-Based+Guidelines+for+Online+Workforce+Learning-p-9781118127254",
              note: "Ruth Colvin Clark's practitioner model for workplace scenarios",
            },
          ],
        },
        {
          id: "when-scenarios-fit",
          title: "When scenarios fit and when they don't",
          objectives: [
            "Identify the features of a task that make scenario practice worthwhile",
            "Decide whether a learning need is better served by a scenario, a demonstration with practice, a job aid or a non-training fix",
            "Justify a format choice to a stakeholder in terms of the performance required",
          ],
          body: `Scenarios take longer to design, write and test than most other formats. A short branching scenario can take as long to build as a whole module of information pages. So the first design decision is whether a scenario is the right tool at all.

## Start from the performance

Before choosing any format, find out what people need to do and why they are not doing it. Cathy Moore's **action mapping**, taught in depth in [Microlearning Production](#/course/microlearning-production), starts from a measurable business goal, lists the actions people must take to reach it, and asks why each action is not happening. Only some of the answers point to training; many are fixed by a job aid, a better tool or a change in the workplace.

If the cause is a lack of skill or judgement, the next question is what kind of practice fits.

## Signs a scenario fits

| Feature of the task | Why it suggests a scenario |
|---|---|
| It needs judgement, not just a rule | Learners must weigh competing pressures, which only a realistic situation can present |
| The right action depends on the context | Changing the person, timing or details changes the best choice |
| People get it wrong in real life, in predictable ways | You have real mistakes to build options from |
| Mistakes have real consequences | Seeing a consequence safely is worth the build cost |
| It is hard to practise safely on the job | The real situation is rare, risky or awkward to rehearse |

The more of these a task has, the stronger the case.

## Signs another format fits better

- **A fixed procedure with no judgement**, such as setting up an account in a system. Use a demonstration, guided practice and a job aid.
- **Information people can look up when they need it**, such as opening hours or a price list. A job aid or reference page is faster and more reliable than memory.
- **Physical or hands-on skills**, such as lifting technique. Learners need to practise with their bodies, so a click-through scenario is at best a supplement.
- **A problem that is not about skill at all**, such as staff who skip a step because the system takes five minutes to load. No training will fix a slow system.

## Worked example: a veterinary practice reception

:::example Choosing formats for four needs
A veterinary practice asks for "scenario-based training" for new receptionists. The designer lists the needs the practice manager describes and checks each one.

| Need | Judgement? | Decision |
|---|---|---|
| Book an appointment in the practice system | No, fixed steps | Demonstration, guided practice and a one-page job aid |
| Decide whether a caller's description of their pet means an urgent slot, a routine slot or immediate advice from a vet | Yes, depends on details | Scenario: a set of short calls with realistic descriptions |
| Tell callers the opening hours and prices | No | Job aid on the desk and an up-to-date web page |
| Receptionists do not record why calls were made, because the form has fifteen mandatory fields | Not a skill gap | Raise with the practice manager: simplify the form |

Only one of the four needs gets a scenario. That one gets the design time it deserves.
:::

## Misconception: "Scenarios are more engaging, so use them everywhere"

Stakeholders often ask for scenarios because they sound more interesting than slides. Engagement is welcome, but it is a side effect, not a purpose. A branching story about remembering a password rule wastes learners' time and teaches them to distrust the next scenario. Worse, a scenario about a problem that is really caused by a slow system implies the staff are at fault. Use scenarios where there is a real decision to practise, and say plainly why other needs get other formats.

## In practice

Designers usually run this check at the start of a project, in the conversation where the stakeholder first says "we need a scenario". A short table like the one above, with a sentence of reasoning per need, is often enough to agree the scope. It also protects the budget: the time saved on needs that a job aid can meet goes into making the real scenarios good.`,
          keyTerms: [
            {
              term: "Action mapping",
              definition: "Cathy Moore's approach of starting from a business goal, listing the actions needed and asking why they are not happening before choosing any training.",
            },
            {
              term: "Job aid",
              definition: "A reference used at the moment of need, such as a checklist or quick guide, that reduces what people must remember.",
            },
            {
              term: "Format fit",
              definition: "How well a learning format matches the kind of performance the job requires.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Does this need a scenario?",
            prompt: "Sort each learning need by the response that fits it best.",
            categories: ["Scenario fits", "Use another learning format", "Not a training problem"],
            items: [
              {
                text: "Support agents must decide when to offer a refund, a credit or neither to an unhappy customer",
                category: "Scenario fits",
              },
              {
                text: "Team leaders must respond when a team member's performance drops after a family bereavement",
                category: "Scenario fits",
              },
              {
                text: "Volunteers must decide whether a caller's situation needs an urgent referral or routine advice",
                category: "Scenario fits",
              },
              {
                text: "Staff must enter a new supplier into the finance system using the standard eight steps",
                category: "Use another learning format",
              },
              {
                text: "Sales staff need this season's price list",
                category: "Use another learning format",
              },
              {
                text: "Warehouse staff must lift heavy boxes safely",
                category: "Use another learning format",
              },
              {
                text: "Engineers skip code review because the review tool crashes on large changes",
                category: "Not a training problem",
              },
              {
                text: "Nurses do not complete a checklist because it is kept in a locked office",
                category: "Not a training problem",
              },
              {
                text: "Agents rush calls because their bonus depends only on call length",
                category: "Not a training problem",
              },
            ],
            explain: "Scenarios fit decisions that depend on context and judgement. Fixed procedures, look-up information and physical skills suit demonstrations, practice and job aids. When the cause is a tool, a process or an incentive, training will not fix it.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A sponsor asks for a branching scenario to teach call-centre staff the five fields they must fill in when logging a call. Staff already know the fields; they skip them because the logging screen times out after two minutes.",
              prompt: "What should you recommend?",
              options: [
                "Build the branching scenario, with consequences for skipping each field.",
                "Raise the time-out as the cause and propose fixing the screen.",
                "Replace the scenario with a quiz on the five fields and their purpose.",
                "Build a mini-scenario for each field instead of one branching scenario.",
              ],
              answer: 1,
              feedback: [
                "The staff already know what to do; a scenario would treat a tool problem as a skill problem.",
                "Correct: the cause is the environment, so the fix is outside training.",
                "A quiz still assumes the problem is knowledge, which it is not.",
                "Smaller scenarios still miss the real cause.",
              ],
              explain: "Ask why people are not doing the task. When the cause is a tool or process, no training format will fix it.",
            },
            {
              type: "multi",
              prompt: "Which features of a task strengthen the case for a scenario? Select all that apply.",
              options: [
                "The main problem is that staff have never been told the rule",
                "The task is a fixed sequence of steps that never varies",
                "The best action depends on details of the situation",
                "The real situation is rare or risky to practise on the job",
              ],
              answers: [2, 3],
              feedback: [
                "No: if people simply do not know the rule, telling them is quicker; a scenario practises judgement, not first exposure to a rule.",
                "No: fixed procedures suit demonstration, practice and a job aid.",
                "Yes: context-dependent decisions are what scenarios practise.",
                "Yes: scenarios give safe practice for situations learners rarely meet.",
              ],
              explain: "Scenarios earn their cost when decisions depend on context, mistakes are common and real practice is hard to get.",
            },
          ],
          takeaways: [
            "Scenarios are expensive, so check that the need is a real decision before choosing one.",
            "Use action mapping to find out why people are not doing the task; some causes are not training problems.",
            "Fixed procedures, look-up information and physical skills usually suit other formats.",
          ],
          resources: [
            {
              title: "Job aid (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Job_aid",
              note: "What job aids are and when they replace memorisation",
            },
          ],
        },
        {
          id: "anatomy-of-a-scenario",
          title: "The anatomy of a scenario",
          objectives: [
            "Identify the parts of a scenario: context, character, trigger, decision point, options, consequences and debrief",
            "Map each part of a draft scenario to the decision it is meant to practise",
            "Diagnose a missing or weak part in a scenario draft",
          ],
          body: `Every scenario, from a single question to a twenty-minute branching story, is built from the same small set of parts. Naming them helps you review drafts quickly: when a scenario feels flat or confusing, one of the parts is usually missing or doing the wrong job.

## The parts

| Part | What it does | Question to ask |
|---|---|---|
| Target decision | The real decision the scenario practises, linked to an outcome | Which job decision is this practising? |
| Context | Where and when it happens, and what else is going on | Does every detail affect the decision? |
| Character | The person the learner deals with, and sometimes the learner's own role | Would a practitioner recognise this person? |
| Trigger | The event that creates the need to act | Is it clear what has just happened? |
| Decision point | The moment the learner must choose | Is the question about action, not fact? |
| Options | The choices on offer | Is every option something a real person might do? |
| Consequence | What happens as a result of each choice | Does the learner see the result before being told? |
| Debrief | Reflection on the path, the outcome and the expert reasoning | Does it explain why, not just what? |

The target decision is not shown to learners, but it is the most important part. Every other part should serve it.

## Worked example: a software support ticket

:::example Mapping the parts of a draft
A software company's support team uses this draft scenario.

> You are Hana, a support agent. It is 4.30 pm on Friday. Gabriel, an operations manager at a logistics client, writes: "Your export has failed three times. Our board report is due at 9 am Monday. If this isn't fixed tonight we're looking at other suppliers." You can see the export failed because a column contains an unsupported character. What do you do?

| Part | In the draft |
|---|---|
| Target decision | Balance a fast workaround with a proper fix, and set honest expectations |
| Context | Friday afternoon, board deadline on Monday |
| Character | Gabriel: under pressure, frustrated, not a technical user |
| Trigger | The third failed export and a threat to leave |
| Decision point | "What do you do?" |
| Options | Missing in the draft: the next step is to write them from real agent behaviour |
| Consequence | Not yet written |
| Debrief | Not yet written |

The map shows exactly what is left to write. It also suggests strong options. Real agents in this situation tend to promise a fix "tonight" that engineering cannot deliver, send a long technical explanation, or escalate without a workaround. The expert move is to give Gabriel a workaround now (remove the character and export again) and a clear time for the permanent fix.
:::

## Misconception: "The story is the point"

New scenario writers often spend their effort on backstory: the character's commute, the office décor, a paragraph about company history. Learners skim it, and some miss the one detail that matters. Keep only the context that changes the decision. In the support example, "Friday at 4.30 pm" matters because engineering may not be available; the client's logo does not. If you remove a detail and the best choice stays the same, the detail can usually go.

## In practice

Many teams use the parts table as a review template. A subject expert can check the target decision and the options; an editor can check the context and character; an accessibility reviewer can check how consequences are presented. Filling in the table before writing the full script also makes stakeholder sign-off faster, because people can agree on the decision and the options before anyone polishes the prose.`,
          keyTerms: [
            {
              term: "Target decision",
              definition: "The real job decision a scenario is designed to practise, linked to a learning outcome.",
            },
            {
              term: "Trigger",
              definition: "The event in a scenario that creates the need for the learner to act.",
            },
            {
              term: "Decision point",
              definition: "The moment in a scenario at which the learner must choose between options.",
            },
          ],
          exercise: {
            type: "match",
            title: "Name the part",
            prompt: "Each line comes from a scenario for a community library's front-desk staff. Match it to the part of the scenario it represents.",
            pairs: [
              [
                "Staff handle a customer who is upset about a fine, without waiving it automatically or escalating unnecessarily",
                "Target decision",
              ],
              [
                "Saturday morning, a queue of six people, one other staff member on a break",
                "Context",
              ],
              [
                "Mr Doyle, a retired teacher who uses the library every week and is embarrassed to be in the queue",
                "Character",
              ],
              [
                "The self-service machine has just refused Mr Doyle's card because of an unpaid fine",
                "Trigger",
              ],
              [
                "Mr Doyle sighs, says \"Fine, I'll stop coming then\", and leaves his books on the counter",
                "Consequence",
              ],
              [
                "Experienced staff offer a payment plan and explain the fine calmly; waiving it teaches regulars that complaining works",
                "Debrief",
              ],
            ],
            explain: "The target decision is the job decision behind the scenario. Context sets the scene, the character is the person involved, the trigger starts the action, the consequence shows the result of a choice, and the debrief explains the expert reasoning.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A reviewer reads a scenario draft and says: \"I can't tell what skill this is practising. Every option seems equally reasonable.\"",
              prompt: "Which part is most likely missing or unclear?",
              options: ["The context", "The character's name", "The target decision", "The debrief"],
              answer: 2,
              feedback: [
                "Context matters, but a vague purpose is the deeper problem here.",
                "A name would not tell the reviewer what is being practised.",
                "Correct: without a clear target decision, options are not written to test anything in particular.",
                "A debrief explains the reasoning after the fact; it cannot rescue options with no clear purpose.",
              ],
              explain: "The target decision drives every other part. If it is unclear, options and consequences drift.",
            },
            {
              type: "single",
              prompt: "A draft opens with three paragraphs about a hospital's history and the character's journey to work. What is the best advice?",
              options: [
                "Keep it, because more detail always makes a scenario more realistic.",
                "Move it into the debrief, where learners have more time to read it.",
                "Turn it into a separate reading before the scenario starts.",
                "Cut any detail that would not change the best choice.",
              ],
              answer: 3,
              feedback: [
                "Extra detail adds reading time and can hide the cues that matter.",
                "The debrief is for reasoning about the decision, not background colour.",
                "A separate reading still costs time without helping the decision.",
                "Correct: keep only the context that affects the decision.",
              ],
              explain: "Context earns its place only if it changes what a skilled person would do.",
            },
          ],
          takeaways: [
            "Every scenario has a target decision, context, character, trigger, decision point, options, consequences and a debrief.",
            "The target decision is invisible to learners but drives every other part.",
            "Keep only the context that would change the best choice.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which item practises a decision in context rather than recall?",
            options: [
              "Name the three stages of the safeguarding referral process, in the order they happen.",
              "Aisha, a new volunteer, asks: \"Which number do I call to make a referral?\" Which number does she call?",
              "A 14-year-old at youth club tells you something worrying, then says \"don't tell anyone\". What do you say?",
              "True or false: volunteers at the youth club should always report any concern they have about a young person.",
            ],
            answer: 2,
            feedback: [
              "This checks recall of a list.",
              "The name is decoration; the answer does not depend on the situation.",
              "Correct: the best response depends on what was said, who said it and the promise asked for.",
              "This checks agreement with a rule, not the ability to act on it.",
            ],
            explain: "A decision item cannot be answered well without the details of the situation.",
          },
          {
            type: "multi",
            prompt: "A bank asks for scenarios for new branch staff. Which needs are good candidates? Select all that apply.",
            options: [
              "Knowing the branch's opening hours",
              "Deciding how to respond when an older customer wants to withdraw a large sum and seems to be following instructions on the phone",
              "Handling a customer who becomes angry when told a payment cannot be reversed",
              "Counting cash using the standard two-person procedure",
            ],
            answers: [1, 2],
            feedback: [
              "No: this is look-up information for a job aid.",
              "Yes: the right action depends on cues the staff member must notice and weigh.",
              "Yes: it needs judgement about tone, explanation and options under pressure.",
              "No: a fixed physical procedure suits demonstration and supervised practice.",
            ],
            explain: "Scenarios suit context-dependent decisions with real consequences, not look-up facts or fixed procedures.",
          },
          {
            type: "scenario",
            scenario: "A retailer wants a branching scenario because store staff are not offering the loyalty scheme at the till. Interviews show that staff know the scheme well, but the sign-up screen takes four minutes and queues build up.",
            prompt: "What is the most accurate diagnosis?",
            options: [
              "Staff lack confidence, so a scenario with a confident role model is needed.",
              "Staff need a recall quiz on the scheme's benefits to remind them why it matters.",
              "Staff need a job aid listing the scheme's benefits.",
              "The slow screen is the cause; a scenario would not change the behaviour.",
            ],
            answer: 3,
            feedback: [
              "Nothing in the interviews suggests confidence is the problem.",
              "Staff already know the scheme, so recall is not the gap.",
              "A job aid helps memory, but memory is not the gap either.",
              "Correct: the environment blocks the behaviour, so fix the environment.",
            ],
            explain: "Asking why the behaviour is not happening reveals causes that no training format fixes.",
          },
          {
            type: "order",
            prompt: "Put the steps for rewriting a recall question as a decision in context in order.",
            items: [
              "Find the moment on the job when the knowledge is used",
              "Turn that moment into a situation that asks for an action, with the context that makes it hard",
              "Write options based on what real people do",
              "Plan the consequence of each option",
            ],
            explain: "Start from the real moment, turn it into a situation that asks for action under real pressures, then build realistic options and their consequences.",
          },
          {
            type: "fill",
            prompt: "Lave and Wenger argued that learning is bound up with the activity, context and community in which knowledge is used. Their idea is known as ____ learning.",
            accept: ["situated"],
            explain: "Situated learning explains why practising decisions in realistic contexts helps knowledge transfer to the job.",
          },
          {
            type: "short",
            prompt: "A colleague's scenario begins with four paragraphs of backstory and ends with \"What is the company's data retention period?\" Give two specific pieces of feedback using the parts of a scenario.",
            modelAnswer: "First, the decision point asks for a fact, so the item tests recall; it should ask what the character does in a situation where retention matters, such as a customer asking for their old records to be deleted. Second, most of the backstory does not affect the decision, so cut it to the context that would change the best choice.",
            keyPoints: [
              "Identifies that the decision point asks for a fact rather than an action",
              "Suggests a realistic decision linked to the same knowledge",
              "Recommends cutting context that does not affect the decision",
            ],
          },
        ],
      },
    },
    {
      id: "finding-the-decisions",
      title: "Finding the decisions",
      summary: "Interview experts to surface what they know but rarely say, collect real incidents, and turn common mistakes and their consequences into scenario raw material.",
      lessons: [
        {
          id: "interviewing-experts",
          title: "Interviewing experts for tacit knowledge",
          objectives: [
            "Explain why asking experts what learners need to know rarely reveals their tacit knowledge",
            "Write interview questions that surface cues, judgements, exceptions and temptations",
            "Plan a structured subject-expert interview for a scenario project",
          ],
          body: `A scenario is only as good as the decisions inside it, and those decisions live in the heads of experienced practitioners. Getting them out is harder than it sounds. Ask an expert "What do new staff need to know?" and you usually get the manual: rules, procedures and a list of topics. What you need is the part they rarely say aloud.

## Tacit knowledge

The philosopher Michael Polanyi observed that people know more than they can tell. Experts recognise a situation going wrong before they can explain how; they have rules of thumb, shortcuts and exceptions they no longer notice using. This is **tacit knowledge**, and it is exactly what separates a skilled practitioner from a new starter who has read the same policy.

Experts also tend to forget how hard things were when they were new. Steps they now do automatically feel too obvious to mention. Direct questions about "what people need to know" therefore produce content, not decisions.

## Ask for stories, cues and temptations

The fix is to ask about specific situations, not general knowledge.

| Instead of asking | Ask |
|---|---|
| What do new staff need to know? | Tell me about the last time a new starter got this wrong. What happened? |
| What is the procedure? | When do you *not* follow the procedure exactly? Why? |
| What matters most here? | When you walk in, what do you notice first? What tells you something is off? |
| What is the right answer? | What would a nervous beginner do? What would an overconfident one do? |
| What happens if they get it wrong? | What happened the last time someone did? Who had to sort it out? |
| Is this realistic? | What would the customer actually say next, in their own words? |

These questions pull out the four things a scenario needs: the **cues** that signal a decision, the **temptations** that lead people astray, the **consequences** of each choice, and the **expert move**.

## Plan the interview

1. **Prepare.** Read the policy and any incident reports first, so you do not spend the interview on facts you could look up. Sketch one rough scenario to react to.
2. **Open.** Explain the purpose, how long it will take, and how notes will be used. Ask permission before recording and agree that people and organisations will be anonymised.
3. **Collect stories.** Ask for specific occasions, good and bad.
4. **Probe.** For each story ask what they noticed, what they considered, why they chose what they did, and what happened next.
5. **Test the sketch.** Show your rough scenario and ask what is unrealistic.
6. **Close.** Ask who else you should talk to, especially someone newer to the role.

## Worked example: site supervisors

:::example From the textbook answer to a decision
A construction firm wants scenarios for newly promoted site supervisors on stopping unsafe work.

**First question:** "What should new supervisors know about working at height?" The expert, Grace, lists the regulations and the firm's permit system. Useful background, but no decisions.

**Second question:** "Tell me about a time a new supervisor didn't stop a job they should have." Grace describes a supervisor, Tomasz, who saw an experienced scaffolder working unclipped on a high platform. Tomasz said nothing. Grace explains: "He was 26, the scaffolder had thirty years in. Tomasz told me later he assumed the man knew what he was doing."

**Probing:** "What would you have noticed?" "Whether he was clipped on. That's all. Experience doesn't change gravity." "What did it cost?" "Nothing that day. But the whole crew saw the new supervisor let it go, and the next week two more people were unclipped."

| Element | What the interview gave |
|---|---|
| Decision | Whether and how to stop unsafe work by someone more senior |
| Cue | A worker at height who is not clipped on |
| Temptation | Deferring to experience and avoiding an awkward conversation |
| Consequence | Crew learns the rule is optional; risk spreads |
| Expert move | Stop the job calmly and immediately, then talk about it privately |
:::

## Misconception: "The expert's first answer is the content"

The first answer is usually the official version: what the policy says should happen. It matters, but it is not what makes the job hard. Treat it as a starting point and keep asking for specific occasions. A related trap is relying on a single expert. One person's habits may not be typical. Interview two or three people, including someone recently new to the role, who still remembers what was confusing, and a supervisor who deals with the fallout of mistakes.

## In practice

Scenario designers commonly run interviews of under an hour, record them with permission, and send a short summary back for correction. Many bring a rough scenario sketch to the second meeting, because experts find it far easier to say "nobody would say that" than to describe a situation from scratch.`,
          keyTerms: [
            {
              term: "Tacit knowledge",
              definition: "Know-how experts use without easily stating it, such as cues, rules of thumb and exceptions.",
            },
            {
              term: "Subject-matter expert (SME)",
              definition: "A person with deep, practical expertise in the work the learning is about.",
            },
            {
              term: "Cue",
              definition: "A detail in a situation that signals a decision is needed or that something is going wrong.",
            },
            {
              term: "Expert move",
              definition: "What a skilled practitioner actually does at a decision point, and why.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which questions reach tacit knowledge?",
            prompt: "You are interviewing experienced community pharmacy staff for a scenario about handling requests for over-the-counter medicines. Sort each question by what it is likely to produce.",
            categories: ["Surfaces tacit knowledge", "Gets the textbook answer"],
            items: [
              {
                text: "Tell me about the last request that made you stop and ask more questions. What made you stop?",
                category: "Surfaces tacit knowledge",
              },
              {
                text: "What would a nervous new counter assistant do with a customer who is in a hurry?",
                category: "Surfaces tacit knowledge",
              },
              {
                text: "When have you seen a colleague get this wrong, and what happened next?",
                category: "Surfaces tacit knowledge",
              },
              {
                text: "What does a customer say that tells you to involve the pharmacist?",
                category: "Surfaces tacit knowledge",
              },
              {
                text: "What does the sales protocol say?",
                category: "Gets the textbook answer",
              },
              {
                text: "What topics should the course cover?",
                category: "Gets the textbook answer",
              },
              {
                text: "Is it important for staff to follow the protocol?",
                category: "Gets the textbook answer",
              },
              {
                text: "What do new staff need to know about medicines?",
                category: "Gets the textbook answer",
              },
            ],
            explain: "Questions about specific occasions, cues, beginners' behaviour and real consequences draw out what experts do but rarely say. General questions about topics, rules or importance return the official version.",
          },
          check: [
            {
              type: "scenario",
              scenario: "After a one-hour interview, a designer's notes are a list of policy headings and a request from the expert to \"make sure they know the regulations\". The scenario has no decisions yet.",
              prompt: "What is the best next step?",
              options: [
                "Write the scenario around the policy headings, adding a character to each one.",
                "Ask a second expert the same questions to check that the headings are complete.",
                "Turn the regulations into a quiz instead, since that is what the expert explicitly asked for.",
                "Return with a rough sketch and ask for times new staff got it wrong.",
              ],
              answer: 3,
              feedback: [
                "Headings are topics, not decisions; the scenario would test recall in disguise.",
                "The same general questions would produce the same general answers.",
                "That abandons the decisions the scenario is meant to practise.",
                "Correct: a sketch and story-based questions draw out cues, temptations and consequences.",
              ],
              explain: "General questions produce content. Specific stories and a sketch to react to produce decisions.",
            },
            {
              type: "single",
              prompt: "Why should you interview someone who is fairly new to the role as well as a long-serving expert?",
              options: [
                "New staff are easier to schedule and less likely to cancel the interview.",
                "They still remember what was confusing and tempting.",
                "Their answers are always more accurate than a long-serving expert's.",
                "It means you do not need to check the policy.",
              ],
              answer: 1,
              feedback: [
                "Scheduling is not the reason.",
                "Correct: recent learners can describe the difficulties that experts now handle automatically.",
                "Their accounts complement experts' rather than replace them.",
                "You still need the policy as background.",
              ],
              explain: "Experts often forget what was hard. Recent starters remember the confusions and temptations that make good options.",
            },
          ],
          takeaways: [
            "Tacit knowledge, the cues, shortcuts and exceptions experts use, is what scenarios need, and it rarely comes from direct questions.",
            "Ask for specific occasions, what was noticed, what tempted people and what happened next.",
            "Interview more than one person, including someone recently new to the role.",
          ],
        },
        {
          id: "critical-incident-technique",
          title: "The critical incident technique",
          objectives: [
            "Describe the purpose and main steps of the critical incident technique",
            "Conduct a critical incident interview that collects a specific and complete account",
            "Convert a set of critical incidents into candidate decision points for a scenario",
          ],
          body: `Story-based questions work best when they follow a method. The **critical incident technique** (CIT) gives you one. It was developed by the psychologist John Flanagan, whose work began with studies of aircrew performance during the Second World War and was set out in a paper published in 1954. It is now used in fields from healthcare to customer service to find out what effective and ineffective performance actually looks like.

## What counts as a critical incident

A **critical incident** is a specific, observable event in which someone's action made a noticeable difference to the outcome, for better or worse. "Critical" means significant, not necessarily dramatic. A good incident account is:

- **Real**: it happened, rather than "what would usually happen".
- **Specific**: one occasion, not a summary of many.
- **Complete**: it has a situation, an action and a result.
- **Significant**: the action clearly affected the result.

## Running a CIT interview

1. Explain the purpose, how the account will be used, and that people and places will be anonymised.
2. Ask for one specific incident: "Think of a time when a colleague handled this especially well" or "especially badly".
3. Collect the **situation**: what led up to it, who was there, what pressures existed.
4. Collect the **action**: what exactly was said or done, and what else was considered.
5. Collect the **result**: what happened next and why it mattered.
6. Ask what cues were noticed or missed, and what the person would do differently.
7. Ask for a contrasting incident, then read your notes back to check them.

Asking for both effective and ineffective incidents matters. Ineffective ones give you realistic mistakes and consequences; effective ones show you the expert move.

## Worked example: rail disruption

:::example Incidents from a train operator's customer hosts
A train operator wants scenarios for station customer hosts on handling disruption. The designer collects incidents from hosts and supervisors. Two of them:

| | Incident A (ineffective) | Incident B (effective) |
|---|---|---|
| Situation | Line closed; replacement buses arranged. A passenger using a wheelchair asks how to continue her journey | Same closure. An older passenger with a large suitcase looks lost near the ticket gates |
| Action | Host says "the buses are all accessible" without checking, to keep the queue moving | Host asks where he is heading, checks the replacement timetable, and walks him to the right stop |
| Result | The first bus has no ramp. The passenger waits 70 minutes in the cold; a formal complaint follows | Passenger catches the next bus; later writes to thank the station |
| Cue | Host did not ask about her needs or check | Host noticed hesitation and a heavy bag |

After a dozen or so interviews, the designer groups incidents by the decision involved. Three decisions keep recurring: **checking before promising**, **spotting who needs help without being asked**, and **giving honest timings when information is uncertain**. Each becomes a candidate decision point, with the ineffective actions as tempting options and the results as consequences.
:::

## Turning incidents into decisions

| Incident ID | Decision involved | Effective or ineffective | Action taken | Result | Use in scenario |
|---|---|---|---|---|---|
| A | Checking before promising | Ineffective | Promised access without checking | Long wait, complaint | Tempting option and its consequence |
| B | Spotting who needs help | Effective | Approached and checked timetable | Smooth journey | Expert move and debrief point |

Keep collecting until new incidents stop revealing new decisions. That point, rather than a fixed number, tells you that you have enough.

## Misconception: "Ask people to describe a typical day"

Accounts of a typical day produce averages and opinions: "We always check accessibility." CIT asks for one real occasion, which reveals what people actually did, including the shortcuts. A second trap is collecting only failures. Without effective incidents you know what goes wrong but not what good looks like, and your debrief will be guesswork.

Treat incidents with care. Some involve distress or blame. Let people choose which incidents to share, never press for names, and remove identifying details before anything goes into a scenario.

## In practice

CIT can be run as one-to-one interviews, small group sessions or written forms that staff fill in. Designers use it whenever they need evidence of what good and poor performance look like, not only for scenarios: it also informs job aids, rubrics and assessment criteria.`,
          keyTerms: [
            {
              term: "Critical incident technique (CIT)",
              definition: "Flanagan's method for collecting specific, real accounts of actions that notably affected an outcome.",
            },
            {
              term: "Critical incident",
              definition: "A specific, observable event in which someone's action made a significant difference to the result, for better or worse.",
            },
            {
              term: "Situation, action, result",
              definition: "The three elements a complete incident account must contain.",
            },
          ],
          exercise: {
            type: "order",
            title: "Run a critical incident interview",
            prompt: "Put the steps of a critical incident interview in the order you would carry them out.",
            items: [
              "Explain the purpose, how the account will be used and how it will be anonymised",
              "Ask for one specific incident that went especially well or badly",
              "Collect the situation: what led up to it and who was involved",
              "Collect the action: exactly what was said or done, and what else was considered",
              "Collect the result: what happened next and why it mattered",
              "Ask which cues were noticed or missed and what the person would do differently",
              "Ask for a contrasting incident, then read your notes back to check them",
            ],
            explain: "Consent and purpose come first. Then one specific incident is collected in full, situation, action and result, before reflecting on cues. A contrasting incident and a read-back complete the interview.",
          },
          check: [
            {
              type: "scenario",
              scenario: "In a CIT interview, a support worker says: \"Generally we always reassure the family and then call the duty manager.\"",
              prompt: "What is the best follow-up question?",
              options: [
                "\"Can you think of one particular time that happened? Talk me through it.\"",
                "\"Is that what the policy says, or is it something your team agreed locally?\"",
                "\"Why is reassurance so important when you are dealing with worried families?\"",
                "\"How often does that happen in a typical week, would you say?\"",
              ],
              answer: 0,
              feedback: [
                "Correct: it turns a general statement into a specific incident with a situation, action and result.",
                "This returns to the official version rather than what actually happened.",
                "This invites opinion, not an account of real behaviour.",
                "Frequency can be useful later, but it does not give you an incident.",
              ],
              explain: "CIT needs one real, specific occasion. Gently redirect general statements to a particular incident.",
            },
            {
              type: "single",
              prompt: "Why should a CIT study collect effective incidents as well as ineffective ones?",
              options: [
                "To keep interviewees in a good mood, so they share more openly.",
                "Because ineffective incidents are rarely useful when writing scenario options.",
                "Effective ones show the expert move; ineffective ones supply realistic mistakes.",
                "Because Flanagan's method forbids discussing mistakes with interviewees.",
              ],
              answer: 2,
              feedback: [
                "Rapport matters, but that is not the main reason.",
                "Ineffective incidents are some of the most useful material you will collect.",
                "Correct: you need both what goes wrong and what good looks like.",
                "The method collects both kinds deliberately.",
              ],
              explain: "Both kinds are needed: mistakes become options and consequences, and effective actions become the model answer.",
            },
          ],
          takeaways: [
            "A critical incident is a real, specific event in which an action clearly affected the outcome.",
            "Collect the situation, the action and the result, then the cues, and ask for both effective and ineffective incidents.",
            "Group incidents by decision; recurring decisions become your scenario's decision points.",
          ],
          resources: [
            {
              title: "Critical incident technique (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Critical_incident_technique",
              note: "Origins, steps and uses of Flanagan's method",
            },
          ],
        },
        {
          id: "mistakes-and-consequences",
          title: "Collecting mistakes and their consequences",
          objectives: [
            "Build a decision inventory listing each decision, its common mistakes, why they tempt people and their consequences",
            "Rank candidate decisions by frequency and impact to choose what a scenario should practise",
            "Link each chosen decision to a measurable learning outcome",
          ],
          body: `Interviews and incidents leave you with pages of notes. Before you write a word of a scenario, turn them into a **decision inventory**: one table that records every decision you found, the mistakes people make, why those mistakes are tempting and what they lead to. It becomes the source for your options, your consequences and your debrief.

## Why mistakes are the raw material

A scenario's wrong options are only useful if real people would choose them. The best ones come from real mistakes: the discount offered too early, the promise made without checking, the awkward conversation avoided. Learners recognise them, which is why they tempt. Their consequences make the most memorable feedback, because they show what actually happens rather than what a policy says might.

## The decision inventory

| Decision | Common mistake | Why it tempts people | Consequence | What experts do | Source |
|---|---|---|---|---|---|
| The decision as it arises on the job | What people actually do wrong | The pressure or belief behind the mistake | What happens, soon and later | The expert move and its reasoning | Interview or incident ID |

The "why it tempts people" column is the one most often left blank, and the most valuable. A mistake with a believable motive makes a plausible option. A mistake with no motive is a straw man.

## Ranking the decisions

You will usually find more decisions than one scenario can hold. Rank them by **how often** they arise and **how much** a mistake costs.

| | Low impact | High impact |
|---|---|---|
| **Frequent** | Brief mention or job aid | Strong candidate for the scenario |
| **Rare** | Usually leave out | Consider, because practice on the job is unlikely |

## Worked example: renewal calls

:::example A decision inventory for customer success managers
A software company wants a scenario for customer success managers handling renewal conversations. After interviews with four managers and a review of lost-renewal notes, the inventory reads:

| Decision | Common mistake | Why it tempts | Consequence | Expert move |
|---|---|---|---|---|
| Customer says the price is too high | Offer a discount straight away | Closes the call quickly; renewal targets loom | Lost revenue; customer expects a discount every year | Ask what value they are getting, then show usage data |
| Customer mentions a competitor | Criticise the competitor | Feels like defending the product | Sounds insecure; the customer defends the competitor | Ask what appeals to them about it |
| The customer's main contact has left | Carry on with the remaining contact | Easier than starting relationships again | Renewal decided by someone who never used the product | Map the new decision-makers early |
| Usage has fallen | Avoid mentioning it | Fear of prompting cancellation | Customer raises it at renewal, and trust drops | Raise it first, with a plan to recover usage |

The managers rate the first and third decisions as frequent and costly, so the scenario is built around them. The competitor decision becomes a single mini-scenario.
:::

## Link decisions to outcomes

Each chosen decision should become a measurable outcome, written as [Writing Measurable Learning Outcomes](#/course/writing-measurable-learning-outcomes) describes. For example: "Given a renewal call in which the customer asks for a lower price, respond by exploring the value they receive before offering any concession." The outcome tells you what the scenario must let learners practise and what its assessment must check.

## Misconception: "Wrong options should be obviously wrong"

Some designers write absurd options so that learners "learn the rule". Learners spot them instantly, choose the right answer by elimination, and practise nothing. The inventory prevents this by forcing every option to come from a recorded mistake with a believable motive. You will write options in detail in module 4; the inventory is where they come from.

## In practice

Many teams keep the inventory as a shared spreadsheet and ask subject experts to sign it off before scripting begins. Agreeing the decisions, mistakes and expert moves at this stage is quicker than arguing about them in a finished script, and the inventory later doubles as the outline of the debrief.`,
          keyTerms: [
            {
              term: "Decision inventory",
              definition: "A table of decisions, common mistakes, their motives and consequences, and the expert move, used as scenario raw material.",
            },
            {
              term: "Frequency and impact",
              definition: "Two ratings used to rank decisions: how often they arise and how costly a mistake is.",
            },
            {
              term: "Straw man option",
              definition: "A wrong option nobody would really choose, which makes a decision trivially easy.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Draft a decision inventory",
            prompt: `Choose a role you know well, from your own work or one you have observed closely. Using the decision inventory template from this lesson:

1. List at least four decisions people in that role make.
2. For each, fill in the common mistake, why it tempts people, its consequence and the expert move.
3. Rate each decision for frequency and impact, and choose the two you would build a scenario around.
4. Write one measurable outcome for one of the chosen decisions.`,
            guidance: `A strong answer:

- **Decisions** are phrased as moments on the job ("customer asks for a refund outside the returns window"), not topics ("refunds policy").
- **Mistakes** are things real people do, ideally ones you have seen or heard about, not absurd errors.
- **Why it tempts** names a real pressure or belief, such as time pressure, wanting to be liked, a target or a misunderstanding. No row leaves this blank.
- **Consequences** include what happens soon and, where relevant, later, such as repeat behaviour or loss of trust.
- **Expert moves** say what a skilled person does and why.
- **Ranking** gives a reason for each rating, and the two chosen decisions are frequent and costly, or rare but severe.
- **The outcome** uses an observable verb and a realistic condition, and could be practised in a scenario.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A designer's inventory has a row: \"Decision: handling a complaint. Mistake: being rude. Why it tempts: (blank).\"",
              prompt: "What is the most useful improvement?",
              options: [
                "Delete the row, because rudeness is never acceptable and so it needs no scenario practice.",
                "Leave it as it is; the mistake is clear enough for writers to work from.",
                "Make the decision specific and record a real, tempting mistake with its motive.",
                "Add a second mistake, such as \"not saying sorry to the customer\".",
              ],
              answer: 2,
              feedback: [
                "The decision may well matter; the row just needs real content.",
                "A mistake with no motive makes a straw-man option.",
                "Correct: a specific moment and a mistake with a believable motive make a plausible option.",
                "Another general mistake with no motive leaves the row just as hard to write from.",
              ],
              explain: "Every row needs a specific decision and a mistake people are genuinely tempted to make, with a stated motive.",
            },
            {
              type: "single",
              prompt: "A decision arises rarely, but a mistake could cause serious harm. Where does it sit in the ranking?",
              options: [
                "Leave it out, because rare decisions are not worth the cost of a scenario.",
                "Consider it, because learners rarely get to practise it on the job.",
                "Put it in a job aid only, so staff can look it up if it ever happens.",
                "Use it only as background context.",
              ],
              answer: 1,
              feedback: [
                "Rarity alone is not a reason to drop a high-impact decision.",
                "Correct: rare, high-impact decisions are exactly where safe practice helps.",
                "A job aid may help, but judgement under pressure usually needs practice too.",
                "Background context cannot give learners practice in making the decision.",
              ],
              explain: "Rare but severe decisions deserve consideration because real-world practice is scarce and mistakes are costly.",
            },
          ],
          takeaways: [
            "A decision inventory records each decision, common mistake, its motive, its consequence and the expert move.",
            "The motive column turns mistakes into plausible options; never leave it blank.",
            "Rank decisions by frequency and impact, and link each chosen decision to a measurable outcome.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "You are interviewing a senior social housing officer for a scenario about home visits. You ask, \"What do new officers need to know?\" She replies with a list of policies.",
            prompt: "Which follow-up is most likely to surface tacit knowledge?",
            options: [
              "\"Which of these policies is the most important one for new officers to follow on a visit?\"",
              "\"Could you send me the policies so I can summarise them for the course?\"",
              "\"Do new officers usually follow the policies, or do they find them hard?\"",
              "\"Tell me about a visit where a new officer missed something.\"",
            ],
            answer: 3,
            feedback: [
              "This keeps the conversation at the level of policy.",
              "Useful background, but it will not reveal cues or temptations.",
              "This invites a general opinion rather than a specific account.",
              "Correct: it asks for a specific occasion and the cues the expert notices.",
            ],
            explain: "Specific occasions and questions about cues reveal what experts do without thinking about it.",
          },
          {
            type: "multi",
            prompt: "Which features make a critical incident account useful? Select all that apply.",
            options: [
              "It includes the situation, the action and the result",
              "It describes one real occasion",
              "The action clearly affected the outcome",
              "It summarises what usually happens across many occasions",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: a complete account has all three elements.",
              "Yes: incidents must be real and specific.",
              "Yes: \"critical\" means the action made a significant difference.",
              "No: a summary of many occasions is an average, not an incident.",
            ],
            explain: "A useful incident is real, specific, complete and significant.",
          },
          {
            type: "order",
            prompt: "Put the elements of a complete critical incident account in the order they are usually collected.",
            items: [
              "The situation that led up to the event",
              "The action the person took",
              "The result of that action",
              "The cues noticed or missed, and what they would do differently",
            ],
            explain: "Accounts move from situation, to action, to result, then to reflection on cues and alternatives.",
          },
          {
            type: "scenario",
            scenario: "A decision inventory for school receptionists has a row: \"Decision: a parent arrives to collect a child who is not on the approved list. Mistake: let the child go. Why it tempts: the parent is upset and says the other parent is ill. Consequence: child released to an unauthorised adult.\" The expert move column is empty.",
            prompt: "Why does the empty column matter most?",
            options: [
              "It does not; the mistake and consequence are enough to write a scenario.",
              "Without it, you cannot write the best option or the debrief.",
              "The column is only needed for rare decisions.",
              "It means the decision should be removed from the inventory until it is complete.",
            ],
            answer: 1,
            feedback: [
              "You also need to know what good looks like and why.",
              "Correct: the expert move supplies the model option and the reasoning learners will see in the debrief.",
              "Every decision in a scenario needs an expert move.",
              "The decision is important; the row just needs completing with an expert.",
            ],
            explain: "The expert move becomes the strongest option and the core of the debrief.",
          },
          {
            type: "fill",
            prompt: "The critical incident technique was developed by the psychologist John ____.",
            accept: ["Flanagan", "John Flanagan", "J. C. Flanagan", "J.C. Flanagan", "JC Flanagan"],
            explain: "John Flanagan developed the technique from studies of aircrew and described it in a 1954 paper.",
          },
          {
            type: "short",
            prompt: "Explain why the \"why it tempts people\" column of a decision inventory matters for writing scenario options. Give an example.",
            modelAnswer: "Options are only useful if real people would choose them. Recording why a mistake tempts people, such as time pressure, wanting to please or a target, gives the wrong option a believable motive, so learners have to think rather than eliminate it. For example, offering a discount immediately on a renewal call tempts managers because it closes the call quickly and helps their target.",
            keyPoints: [
              "States that plausible options need a believable motive",
              "Explains that options without motives can be eliminated without thought",
              "Gives a concrete example of a mistake with its motive",
            ],
          },
        ],
      },
    },
    {
      id: "scenario-structures",
      title: "Scenario structures",
      summary: "Choose between one-question mini-scenarios, linear scenarios and branching scenarios, and give feedback that shows consequences before explaining them.",
      lessons: [
        {
          id: "mini-scenarios",
          title: "One-question mini-scenarios",
          objectives: [
            "Describe what a mini-scenario is and when it is the right structure",
            "Write a mini-scenario with a specific context, an action question and options based on real mistakes",
            "Build a variation set that practises the same decision across different contexts",
          ],
          body: `The smallest useful scenario is a single decision. A **mini-scenario** gives the learner a short, specific situation, asks what they would do, offers a few realistic options, and shows what happens. It fits on one screen and takes a minute to complete.

Mini-scenarios are often the best value in scenario design. They are quick to write and review, they fit into any quiz tool, and a set of them can practise one decision across many situations.

## The recipe

| Element | Guideline |
|---|---|
| Setting | Who, where and when, in one or two sentences |
| Trigger | What has just happened that needs a response |
| Question | "What do you do?" or "What do you say?", never "What is...?" |
| Options | Three or four actions real people take, drawn from the decision inventory |
| Feedback | For each option, the consequence first, then a short explanation if needed |

Keep the setting short. Every sentence should either make the situation recognisable or change what the best choice is.

## Variation sets

A single mini-scenario practises one decision once. A **variation set** practises the same decision several times, changing one detail each time so that the best choice changes. This is where mini-scenarios become powerful: learners must notice the detail that matters, which is exactly the skill they need at work.

## Worked example: academic integrity

:::example A first-year mini-scenario and its variations
A university wants first-year students to handle requests to share work. The designer writes:

> Your friend Jun asks to see your finished lab report "just to check the format". His is due tomorrow; yours is already submitted. What do you do?

| Option | Consequence shown | Short explanation |
|---|---|---|
| Send him the report; he only wants the format | Two weeks later, both reports are flagged for similar wording, and you are asked to a meeting | Once you share a finished report, you cannot control how it is used |
| Send the marking guide and the report template, and offer to talk through the structure | Jun says thanks, uses the template and asks you two questions about headings | This helps with format without sharing your work |
| Send it as a PDF so he can't copy and paste | Jun retypes two paragraphs. Both reports are flagged | The file format does not change what is shared |
| Ignore the message | Jun asks someone else, who sends their report. Your friendship is a bit strained | Avoiding the request protects you but helps nobody |

The variation set then changes one detail at a time:

1. Jun asks after both reports have been marked and returned, to see how you lost marks.
2. Jun asks for your reference list, not your report.
3. Your lab partner, who did the experiment with you, asks to compare results tables before writing up.

Each variation shifts the best response. Learners who simply memorised "never share" get some of them wrong, which is the point: the rule needs judgement.
:::

## Misconception: "A mini-scenario is too small to count as scenario-based learning"

Teams sometimes assume that only a long branching story is a "real" scenario, and spend months building one when a set of twelve mini-scenarios would practise the target decision more often, in more contexts, for a fraction of the cost. Choose the structure by what the decision needs. If the decision is made in one moment and its consequences do not shape later decisions, a mini-scenario is the right structure, not a compromise.

The opposite failure is the long mini-scenario: three paragraphs of setting before a single question. If the setting needs that much detail, the scenario may need more than one decision point, or most of the detail can go.

## In practice

Mini-scenarios are widely used to replace recall items in end-of-module quizzes, as warm-ups before live workshops, and as spaced practice sent out in the weeks after a course. Because each one stands alone, they are easy to update when a policy changes and easy to reuse across courses.`,
          keyTerms: [
            {
              term: "Mini-scenario",
              definition: "A single realistic decision with a short context, a few options and consequence-based feedback.",
            },
            {
              term: "Variation set",
              definition: "A group of mini-scenarios that practise the same decision, changing one detail each time so the best choice changes.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write a mini-scenario and two variations",
            prompt: `Write a mini-scenario for new staff at a dental practice, then turn it into a small variation set. Use a decision from your own decision inventory, or this one: a caller asks the receptionist to move a child's appointment. The practice's rule is that only contacts listed on a child's record can change their bookings.

            1. Write the mini-scenario in no more than 120 words: a named character, only the details that matter, the target decision and four options written as what the receptionist would say or do.
            2. Mark the best option and write one sentence on the cue that makes it best.
            3. Write two variations. In each, change one detail of the situation (who is calling, what they ask for or when) so that a different option becomes best, or the same option is best for a different reason.
            4. For each variation, name the detail you changed and say how it changes the best choice.`,
            guidance: `A strong answer:

            - **The decision depends on the situation.** Someone who skipped the context could not pick the best option.
            - **Context is lean.** Every detail either affects the choice or makes the moment believable; there is no backstory.
            - **Options are words or actions** of similar length and tone, and each wrong option is a mistake real staff make for a reason, such as wanting to help or saving time.
            - **Each variation changes one detail**, and that detail changes the best choice or the reason for it, so the set practises noticing cues rather than remembering one answer.
            - **The rationale names the cue** the learner had to notice.`,
            modelAnswer: `**Mini-scenario.** It is 8.15 a.m. at Brookside Dental. A caller says: "Hi, I need to move Leo Grant's check-up to next week. I'm his stepdad, Mark." Leo's record lists only his mother as a contact. What do you say?

            - "No problem, Mark. I've found Leo's check-up, so shall we move it to Tuesday at 4 next week?"
            - "Sorry, Mark, you're not on Leo's record. Could his mum ring us, either to move it or to add you?" (best)
            - "Sorry, Mark, just to check: what's Leo's date of birth? If it matches, I'll move it now."
            - "I can move it to next week for you now, and then I'll text his mum so that she knows about it."

            **Why it is best:** the cue is the record. Mark is not on it, so the booking stays as it is, and the receptionist gives him a way forward.

            **Variation 1:** Mark is listed on Leo's record. Moving the appointment straight away is now best; the relationship never mattered, the record did.

            **Variation 2:** Mark asks only what time the check-up is, not to move it. The same kind of reply is still best (decline and offer a route through his mum), now because appointment details are personal information.`
          },
          check: [
            {
              type: "scenario",
              scenario: "A compliance team plans a 25-minute branching story to practise one decision: whether to accept a gift from a supplier. The decision is made in a single moment and has no effect on later decisions.",
              prompt: "What would you recommend?",
              options: [
                "Keep the branching story, because longer scenarios are more realistic and memorable.",
                "Remove scenarios entirely and give staff the gift policy to read.",
                "Use mini-scenarios that vary the gift, supplier and timing.",
                "Use a single mini-scenario with a long backstory about the supplier.",
              ],
              answer: 2,
              feedback: [
                "Length is not realism, and the decision does not need branches.",
                "A list returns to recall; the judgement still needs practice.",
                "Correct: a variation set practises the judgement many times, cheaply, across realistic contexts.",
                "One item practises the decision once, and backstory adds reading, not practice.",
              ],
              explain: "One-moment decisions suit mini-scenarios, and variation sets practise the detail that changes the answer.",
            },
            {
              type: "single",
              prompt: "What makes a variation set more useful than repeating the same mini-scenario?",
              options: [
                "Each version changes a detail that changes the best choice.",
                "It is longer, so learners spend more time on the topic and remember it.",
                "It lets you reuse the same feedback for every item, which saves writing time.",
                "It avoids the need for a decision inventory.",
              ],
              answer: 0,
              feedback: [
                "Correct: discrimination between situations is the skill being practised.",
                "Time spent is not the aim; the varied detail is.",
                "Feedback should change with the situation.",
                "The inventory is still the source of options and consequences.",
              ],
              explain: "Variation sets train learners to notice the details that change the right action.",
            },
          ],
          takeaways: [
            "A mini-scenario is one decision with a short setting, action-based options and consequence feedback.",
            "Variation sets practise the same decision across contexts, changing the detail that changes the answer.",
            "Choose mini-scenarios when the decision is made in one moment; they are not a lesser form.",
          ],
        },
        {
          id: "linear-and-branching",
          title: "Linear and branching scenarios",
          objectives: [
            "Compare mini, linear and branching structures by what they let learners practise and what they cost to build",
            "Choose a structure that fits a target decision, an audience and a budget",
            "Sketch the structure of a linear scenario with choices",
          ],
          body: `When a job involves a sequence of decisions, one mini-scenario is not enough. You then choose between two broader structures: a **linear scenario**, in which everyone meets the same decision points in the same order, and a **branching scenario**, in which choices change what happens next.

## Linear scenarios with choices

In a linear scenario the story moves along a single track. At each decision point the learner chooses, sees the consequence and feedback, and then the story continues from the same next point regardless of the choice. If they chose poorly, the narrative often says "Your supervisor steps in" or simply moves on.

Linear scenarios are cheaper to write and test, easy to make accessible, and work well when the decisions are fairly independent, such as the judgement points in a routine.

## Branching scenarios

In a branching scenario each choice can lead to a different next situation. A poor opening in a difficult conversation leads to a more defensive customer; a good recovery can bring them back. Branching lets learners experience **cumulative consequences** and **recovery**, which linear structures cannot show.

The cost is real. Every branch must be written, reviewed by experts, tested and made accessible. Module 5 covers how to keep that cost under control.

## Comparing the structures

| Structure | Best for | Learner experience | Effort to build and test | Main limit |
|---|---|---|---|---|
| Mini-scenario (or variation set) | One-moment decisions, practised in varied contexts | Quick, repeatable | Low | No sequence or build-up |
| Linear with choices | Sequences of fairly independent decisions | Guided, predictable | Medium | Choices do not change the story |
| Branching | Decisions whose effects build up, conversations, recovery from mistakes | Immersive, varied | High | Grows quickly; harder to test and assess |

## A quick decision test

Ask: **does a choice early on change what the learner should do later?** If not, use mini-scenarios or a linear structure. If it does, and experiencing that effect is part of what learners need to learn, branching earns its cost.

## Worked example: two needs at a clothing retailer

:::example Choosing structures for a store induction
A clothing retailer has two scenario needs for new sales associates.

**Opening the store.** Associates make several judgement calls in a fixed order: whether a damaged delivery can go on the shop floor, whether the fitting rooms are safe to open after a leak, and whether to start with fewer staff when someone is late. Each choice is independent. **Structure: linear with choices.** Three decision points, each with consequence feedback, then the story moves to the next task.

**A return without a receipt.** A customer, Ms Lindqvist, wants to return a worn jacket without a receipt. How the associate opens the conversation shapes how she reacts to later decisions: a defensive start makes her angrier when the associate offers store credit; a calm, curious start makes her more willing to accept it. **Structure: branching**, with a short early branch that rejoins the main path before the final decision, so the build cost stays modest.

| Decision point | Linear (store opening) | Branching (return) |
|---|---|---|
| 1 | Damaged delivery | Opening line to the customer |
| 2 | Fitting-room leak | Asking about the purchase (her mood depends on point 1) |
| 3 | Late colleague | Offering a resolution |
| Ending | One ending with a summary | Three endings: satisfied, grudging, escalation |
:::

## Misconception: "Branching is always better because it is more realistic"

Branching feels richer, so stakeholders often ask for it by default. But the goal is practice of the target decision, not realism for its own sake. A branching scenario that practises one decision costs far more than a variation set that practises it ten times. Choose branching when the build-up of consequences is itself what learners need to experience, and say so in your design document.

## In practice

Many real projects mix structures: a set of mini-scenarios for one-moment decisions, a linear scenario for a routine, and one branching scenario for the conversation that matters most. Designers sketch each structure as a simple diagram before writing, which shows stakeholders the scope at a glance.`,
          keyTerms: [
            {
              term: "Linear scenario",
              definition: "A scenario in which every learner meets the same decision points in the same order, whatever they choose.",
            },
            {
              term: "Branching scenario",
              definition: "A scenario in which choices change what happens next, so learners follow different paths.",
            },
            {
              term: "Cumulative consequence",
              definition: "An effect that builds up over several decisions, such as a customer becoming steadily more frustrated.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the structure to the need",
            prompt: "Match each learning need to the scenario structure that fits it best.",
            pairs: [
              [
                "Practise spotting phishing across ten different emails, each with a different tell-tale detail",
                "A variation set of mini-scenarios",
              ],
              [
                "Practise the independent judgement points of a warehouse's end-of-shift checks, always done in the same order",
                "A linear scenario with choices",
              ],
              [
                "Practise calming a patient's relative whose reactions depend on how the conversation started",
                "A branching scenario",
              ],
              [
                "Let learners see a short detour after one poor choice, then continue the main story",
                "A short branch that rejoins the main path",
              ],
            ],
            explain: "One-moment decisions in varied contexts suit variation sets. Independent decisions in a fixed order suit a linear structure. Decisions whose effects build up suit branching, and a short branch that rejoins the main path shows one consequence without multiplying the paths.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A council wants a scenario for new planning officers. Learners must make four decisions on a site visit: checking access, measuring a boundary, photographing evidence and noting neighbours' comments. Each decision is independent of the others.",
              prompt: "Which structure fits best?",
              options: [
                "A fully branching scenario with a different path for each combination of choices",
                "A linear scenario with choices, with consequence feedback at each decision",
                "No scenario: the decisions are too simple",
                "A single mini-scenario covering all four decisions at once",
              ],
              answer: 1,
              feedback: [
                "Branching adds cost without benefit, because the decisions do not affect each other.",
                "Correct: independent decisions in a fixed order suit a linear structure.",
                "They involve judgement on site, so practice is worthwhile.",
                "Four decisions do not fit one question without becoming confusing.",
              ],
              explain: "If early choices do not change later ones, a linear structure gives the practice for much less effort.",
            },
            {
              type: "single",
              prompt: "What can a branching scenario show that a linear scenario cannot?",
              options: [
                "A realistic setting with named people, places and pressures",
                "Feedback after each choice the learner makes",
                "Consequences that build up, and recovery from mistakes",
                "A named character with a clear goal",
              ],
              answer: 2,
              feedback: [
                "Linear scenarios can be just as realistic in setting.",
                "Linear scenarios give feedback after each choice too.",
                "Correct: only branching lets earlier choices change later situations.",
                "Any structure can include named characters.",
              ],
              explain: "Branching is worth its cost when cumulative consequences and recovery are part of what must be learned.",
            },
          ],
          takeaways: [
            "Linear scenarios present the same decisions in the same order; branching scenarios let choices change what follows.",
            "Ask whether an early choice changes what the learner should do later; if not, avoid branching.",
            "Mix structures within a project, and save branching for the decision where build-up matters most.",
          ],
        },
        {
          id: "consequence-driven-feedback",
          title: "Consequence-driven feedback: show, don't tell",
          objectives: [
            "Distinguish consequence-driven feedback from telling feedback",
            "Write feedback that shows the in-story result of a choice before explaining it",
            "Decide when and how much explicit coaching to add after a consequence",
          ],
          body: `In most quizzes, feedback arrives as a verdict: "Incorrect. You should have checked the timetable." Scenarios can do something more powerful. They can **show** what happens as a result of the learner's choice, inside the story, and let the learner draw the conclusion before anyone explains it.

General principles of feedback that teaches, such as timing, specificity and explaining why, are covered in depth in [Interactive Tutorial Authoring](#/course/interactive-tutorial-authoring). This lesson focuses on the technique that belongs to scenarios: **consequence-driven feedback**.

## Telling versus showing

| Telling feedback | Consequence-driven feedback |
|---|---|
| "Incorrect. You should ask about the customer's needs before promising anything." | "Ms Osei looks at the bus that has just pulled in. 'There's no ramp,' she says quietly. The driver shrugs. The next bus is in 70 minutes." |
| "Good choice! Asking open questions builds rapport." | "Mr Petrov pauses. 'Honestly? We barely use the reporting module.' It is the first time he has told you anything useful." |

The consequence-driven version keeps the learner inside the situation, mirrors real life (where nobody says "incorrect"), and asks the learner to work out why it went wrong. Research on the generation effect (Slamecka and Graf, 1978) found that people often remember material they produce themselves better than material they simply read; how far this carries over to complex workplace judgements is less certain.

## Layers of feedback

Consequence-driven feedback works in layers. You decide which layers to use and when.

1. **Immediate consequence.** The character's reaction or the direct result, shown in the story.
2. **Coaching (optional).** A brief, explicit note on the reasoning, sometimes offered as a "Why did this happen?" link.
3. **Later consequence.** In branching scenarios, effects that show up further down the path.
4. **Debrief.** Reflection at the end on the whole path (covered in module 5).

If you use coaching, it comes straight after the consequence it explains, before the story moves on.

How much coaching to give depends on the learners. Novices need explanation sooner, or they may draw the wrong lesson from a consequence. Experienced practitioners can be trusted to infer more, with the reasoning saved for the debrief.

## Worked example: a code review

:::example Feedback for a coding bootcamp scenario
In a bootcamp scenario, the learner plays a developer reviewing a pull request from Jordan, a junior colleague, whose code works but repeats the same logic in three places.

| Option | Immediate consequence | Coaching note |
|---|---|---|
| Comment: "This is messy. Please refactor." | Jordan replies "OK" and pushes a change an hour later that moves the repetition into one large function. He doesn't ask you anything else that week | A vague, critical comment gives no direction and discourages questions |
| Approve it to avoid slowing Jordan down | The code is merged. A month later a bug is fixed in one copy of the logic but not the other two | Approving known problems shifts the cost later |
| Comment: "Nice, this works. The same check appears in lines 12, 40 and 71: could it be one helper function? Happy to pair on it." | Jordan replies "Good spot, I hadn't noticed" and refactors it. He asks you to review his next change too | Specific, kind comments with an offer of help improve the code and the relationship |

Each consequence is proportionate and believable. None involves anyone being fired.
:::

## Misconception: "Consequences mean punishing wrong answers with disaster"

Writers new to consequence feedback often exaggerate: the customer storms out and posts online, the patient collapses, the learner is dismissed. Exaggerated consequences feel fake, and learners stop taking them seriously. Real consequences are usually smaller and more telling: a pause, a shorter answer, a colleague who stops asking questions. Keep consequences proportionate, and give "acceptable but not best" options subtler consequences than poor ones.

A related trap is the consequence that is too subtle to read. If a learner could reasonably miss why something went wrong, add a coaching note rather than leaving them confused.

## In practice

Designers usually draft consequences straight from the decision inventory, then ask subject experts, "Is this what would really happen?" The coaching layer is often written last, and kept short. In playtests, a common finding is that learners skip long coaching notes but read consequences closely, which is a good reason to put the learning in the story.`,
          keyTerms: [
            {
              term: "Consequence-driven feedback",
              definition: "Feedback that shows the in-story result of a choice before any explicit explanation.",
            },
            {
              term: "Telling feedback",
              definition: "Feedback that states a verdict or a rule directly, such as \"Incorrect, you should...\".",
            },
            {
              term: "Coaching note",
              definition: "A short explicit explanation offered after a consequence, often optional.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Rewrite telling feedback as consequences",
            prompt: `These three feedback lines come from a draft scenario for charity shop volunteers. The shop's rules are that electrical donations are not priced until they have a safety-test sticker, and that volunteers do not handle cash refunds without the manager.

            - "Incorrect. Electrical items must be safety-tested before they are priced."
            - "Wrong! You should never give a refund yourself."
            - "Well done! Being polite to customers is important."

            For each line:

            1. Rewrite it as a proportionate in-story consequence: what the character says or does next, or what happens in the shop.
            2. Add a coaching note of one or two sentences where a new volunteer might misread the consequence, or say why you would leave the reasoning for the debrief.
            3. Note one later consequence that could appear further down the path in a branching version.`,
            guidance: `A strong answer:

            - **Each consequence is shown, not told.** It uses a character's words or a visible result, with no "correct" or "wrong".
            - **Consequences are proportionate.** A small slip leads to a small, realistic result, not a disaster.
            - **Coaching comes straight after the consequence it explains**, is brief, and names the reasoning rather than repeating the rule.
            - **The decision to coach or wait is justified** by the learners: new volunteers need reasons sooner.
            - **Later consequences follow from the choice**, such as a manager's question at close of day or a returning customer.
            - **The positive line shows the effect of politeness** on the customer, rather than praising the learner.`,
            modelAnswer: `**Line 1.** You price the hairdryer at £4. Ten minutes later, Pat, the shop manager, picks it up from the shelf: "Has this been tested? There's no sticker." She takes it back to the stockroom. *Coaching:* untested electricals stay off the shop floor until they have a sticker, because the shop is responsible if one fails in a customer's home. *Later:* at close, Pat asks you to check the other electrical items you priced today.

            **Line 2.** You hand the customer £6 from the till. She thanks you and leaves. At cashing up, the till is £6 short of the receipts and Pat asks who took money out. *Coaching:* refunds go through the manager so the till balances and the reason is recorded. *Later:* the next day, the same customer returns another item and asks for you by name.

            **Line 3.** The customer smiles: "Thanks, love. I'll drop the rest of my mum's books in on Saturday." No coaching needed; I would name the effect of the greeting in the debrief.`
          },
          check: [
            {
              type: "scenario",
              scenario: "In a scenario for new team leaders, the learner chooses to announce a rota change by email without discussing it. The draft feedback reads: \"Wrong! Your whole team resigns.\"",
              prompt: "What is the best revision?",
              options: [
                "Keep it: a dramatic consequence makes the point memorable and shows the stakes.",
                "Replace it with \"Incorrect. Discuss rota changes with your team first.\"",
                "Remove the feedback and let the learner continue to the next decision.",
                "Show a proportionate consequence, such as two objections by reply-all, then add brief coaching.",
              ],
              answer: 3,
              feedback: [
                "An exaggerated consequence feels fake, and learners stop taking consequences seriously.",
                "This is telling feedback; it loses the chance for the learner to see the result.",
                "With no feedback, the learner may not realise anything went wrong.",
                "Correct: a believable consequence, followed by brief coaching, teaches without exaggeration.",
              ],
              explain: "Consequences should be realistic and proportionate, with coaching added where the lesson might be missed.",
            },
            {
              type: "single",
              prompt: "When should you add a coaching note straight after a consequence, rather than saving the reasoning for the debrief?",
              options: [
                "Never; coaching notes spoil the realism of the story.",
                "When learners are novices or the consequence could be misread.",
                "Only when the learner chose the best option, to confirm their reasoning.",
                "Always, and make it longer than the consequence so nobody misses it.",
              ],
              answer: 1,
              feedback: [
                "Coaching has a place, especially for novices.",
                "Correct: novices and ambiguous consequences need explicit reasoning sooner.",
                "Learners who choose poorly often need the coaching most.",
                "Long coaching notes are often skipped; keep them brief.",
              ],
              explain: "The less experienced the learner, or the subtler the consequence, the sooner explicit coaching should follow.",
            },
          ],
          takeaways: [
            "Consequence-driven feedback shows the result of a choice in the story before explaining it.",
            "Use layers: immediate consequence, later consequence, brief coaching and a final debrief.",
            "Keep consequences proportionate and believable, and add coaching where the lesson could be missed.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A hospital wants to practise one decision: whether a ward clerk should give a caller information about a patient. The decision happens in one moment and does not affect later events. The team has budget for about two days of writing.",
            prompt: "Which structure fits best?",
            options: [
              "A variation set of mini-scenarios with different callers and requests",
              "A branching scenario with three levels of choices and several endings",
              "A linear scenario that follows the clerk through a whole shift",
              "A recall quiz on the confidentiality policy and its exceptions",
            ],
            answer: 0,
            feedback: [
              "Correct: a one-moment decision with context-dependent answers suits a variation set, within budget.",
              "Branching adds cost and the decision has no downstream effects.",
              "A whole shift dilutes the one decision that matters.",
              "A recall quiz does not practise the judgement.",
            ],
            explain: "One-moment, context-dependent decisions are best practised with a variation set of mini-scenarios.",
          },
          {
            type: "multi",
            prompt: "Which are signs that a branching structure is worth its cost? Select all that apply.",
            options: [
              "Learners need to experience recovering from a poor start",
              "The decisions are independent and always happen in the same order",
              "Early choices change how characters respond later",
              "The stakeholder thinks branching looks more impressive",
            ],
            answers: [0, 2],
            feedback: [
              "Yes: recovery is only possible if earlier choices change the situation.",
              "No: independent, fixed-order decisions suit a linear structure.",
              "Yes: cumulative consequences need branches to show them.",
              "No: appearance is not a learning reason.",
            ],
            explain: "Branching earns its cost when the build-up of consequences, or recovery from them, is part of what learners must learn.",
          },
          {
            type: "single",
            prompt: "Which feedback is consequence-driven?",
            options: [
              "\"Correct! Empathy is important when tenants report repairs, so well done.\"",
              "\"Try again. Think about how the tenant might feel after three reports.\"",
              "\"Mr Haddad stops. 'So you're saying the damp is my fault?' He folds his arms.\"",
              "\"The policy says you must log every repair request, including damp and mould.\"",
            ],
            answer: 2,
            feedback: [
              "This is a verdict plus a rule.",
              "This is a hint, which is still telling.",
              "Correct: it shows the character's reaction and leaves the learner to work out why.",
              "This states a rule.",
            ],
            explain: "Consequence-driven feedback shows what happens in the story rather than stating a verdict or rule.",
          },
          {
            type: "order",
            prompt: "Put the layers of consequence-driven feedback in the order a learner usually meets them in a branching scenario.",
            items: [
              "The immediate in-story consequence of the choice",
              "A brief coaching note on the reasoning, where needed",
              "Later consequences further down the path",
              "The debrief at the end of the scenario",
            ],
            explain: "The immediate consequence comes first. Coaching is optional, but when you use it, it comes straight after the consequence it explains, before the story moves on. Later effects appear further down the path, and the debrief reflects on the whole journey.",
          },
          {
            type: "fill",
            prompt: "Feedback that shows the in-story result of a choice before explaining it is called ____-driven feedback.",
            accept: ["consequence", "consequence-driven", "consequence driven"],
            explain: "Consequence-driven feedback shows rather than tells, keeping the learner in the story.",
          },
          {
            type: "short",
            prompt: "A scenario for gym instructors gives this feedback for a weak option: \"Your client is seriously injured and sues the gym.\" Explain what is wrong with it and write a better consequence.",
            modelAnswer: "The consequence is exaggerated, so it feels unrealistic and learners stop taking consequences seriously. A better one is proportionate: \"Leah grimaces on the last repetition and rubs her lower back. 'I think I'll skip deadlifts next time,' she says.\" A brief coaching note could then explain why checking her form first mattered.",
            keyPoints: [
              "Identifies the consequence as exaggerated or unrealistic",
              "Explains that exaggeration reduces credibility",
              "Writes a proportionate, believable in-story consequence",
            ],
          },
        ],
      },
    },
    {
      id: "characters-dialogue-options",
      title: "Characters, dialogue and options",
      summary: "Write characters with real motives and no caricatures, dialogue that sounds like people talking, and options that tempt learners because they come from real mistakes.",
      lessons: [
        {
          id: "believable-characters",
          title: "Writing believable, respectful characters",
          objectives: [
            "Write a character sketch that gives a scenario character a goal, a pressure and a realistic manner",
            "Identify stereotypes and caricatures in character drafts and revise them",
            "Choose inclusive names, roles and details that reflect the people learners actually work with",
          ],
          body: `Most workplace decisions involve other people: a customer, a patient, a colleague, a manager. The characters in a scenario carry the cues learners must notice. A flat character gives no cues. A caricature gives the wrong ones, and can also offend the very people the scenario is meant to help learners serve.

## A character sketch

Before writing dialogue, write a short sketch for each character who speaks.

| Field | Question |
|---|---|
| Name and role | Who are they, and what is their relationship to the learner? |
| Goal | What do they want from this interaction? |
| Pressure | What is making this hard for them today? |
| Manner | How do they speak and behave when under this pressure? |
| Gap | What do they not know, or misunderstand? |
| Decision detail | Which detail about them should change what the learner does? |

The goal and pressure matter most. A customer who is "difficult" for no reason is a caricature. A customer who is short-tempered because she has been passed between three departments is a person, and the learner's job is to notice and respond to that.

## Stereotypes and caricatures

A **caricature** exaggerates one trait until the character is a cartoon: the furious customer, the clueless new starter, the bullying boss. A **stereotype** links a trait to a group, such as making older characters confused by technology, or giving the difficult behaviour to people with names from one culture.

Watch for these patterns in drafts:

- Negative traits attached to age, gender, ethnicity, accent, religion, disability or class.
- Roles that always follow one pattern: all managers men, all receptionists women, all cleaners from one background.
- Disability shown only as tragedy, inspiration or a problem to be managed.
- Accents written phonetically, which tends to mock rather than represent.
- "Diverse" names added with nothing else about the character changed, which is tokenism rather than inclusion.

## Inclusive names and roles

Cast characters who reflect the learners and the people they serve. Spread names from different backgrounds across every level of seniority and across both sympathetic and challenging roles. Include disabled people, older people and people with caring responsibilities in ordinary roles, not only as the "problem" in a scenario. If you are unsure whether a name or detail is right, ask colleagues from that community, and plan a sensitivity review (module 7).

## Worked example: an energy supplier's call centre

:::example Revising two character drafts
**Draft 1:** "Brenda, an old lady in her 70s who doesn't understand technology and keeps rambling."

The draft is an age stereotype with no goal or pressure. **Revision:** Mrs Brenda Walsh, 74, a retired bookkeeper, has paid her bill by cheque for decades. Her bank branch is closing. She is precise about figures and irritated at being told to "just go online". She wears a hearing aid and sometimes asks people to repeat things. *Decision detail:* she needs a payment method that suits her, explained clearly, not a lecture about apps.

**Draft 2:** "An aggressive young man shouting about his bill."

**Revision:** Callum Byrne, 23, works night shifts at a distribution centre. He has just woken to a letter warning that his supply may be cut off over arrears he did not know about, because the bills went to a previous address. He is frightened, and it comes out as anger. *Decision detail:* the arrears may not be his fault, and a payment plan or account correction is possible.

Both revised characters give the learner something to notice and respond to. Neither is defined by a group stereotype.
:::

## Misconception: "Neutral characters avoid all risk"

Some teams react to the risk of stereotypes by removing character altogether: "Customer A wants a refund." This avoids offence but removes the cues that make the decision real, and the scenario turns back into a quiz. The answer is not to avoid people, but to write them as people: with reasons, pressures and details that matter.

## In practice

Designers often keep a **cast list** for a whole course, so that names, roles and backgrounds are spread deliberately across scenarios rather than chosen one at a time. The cast list makes patterns visible: if every challenging character turns out to be young, or every expert is a man, it shows before learners notice.`,
          keyTerms: [
            {
              term: "Character sketch",
              definition: "A short profile of a scenario character's role, goal, pressure, manner, gaps and the detail that affects the decision.",
            },
            {
              term: "Caricature",
              definition: "A character reduced to one exaggerated trait, such as the purely furious customer.",
            },
            {
              term: "Stereotype",
              definition: "A generalisation that links a trait or behaviour to a group of people.",
            },
            {
              term: "Cast list",
              definition: "A record of all characters across a course, used to spread names, roles and backgrounds deliberately.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Believable or caricature?",
            prompt: "Each sketch is a draft character for a scenario. Sort it by whether it is ready to use or needs revising.",
            categories: ["Believable and respectful", "Stereotype or caricature"],
            items: [
              {
                text: "Dr Amina Yusuf, a consultant who is short with junior staff during a busy ward round because two beds have just been closed",
                category: "Believable and respectful",
              },
              {
                text: "Lars, a new warehouse starter who keeps quiet about a damaged pallet because he doesn't want to seem slow in his first week",
                category: "Believable and respectful",
              },
              {
                text: "Mrs Chen, a parent who uses a wheelchair and is frustrated that the school's accessible entrance is locked again",
                category: "Believable and respectful",
              },
              {
                text: "Darnell, a team leader who is supportive with his team but anxious about a deadline his manager has just moved",
                category: "Believable and respectful",
              },
              {
                text: "A typical moody teenager who is rude for no reason",
                category: "Stereotype or caricature",
              },
              {
                text: "An elderly man who cannot work any technology and gets confused easily",
                category: "Stereotype or caricature",
              },
              {
                text: "A screaming customer who wants to cause trouble",
                category: "Stereotype or caricature",
              },
              {
                text: "A foreign caller whose broken English is written out phonetically for realism",
                category: "Stereotype or caricature",
              },
            ],
            explain: "Believable characters have a goal, a pressure and a detail that affects the decision. Caricatures exaggerate one trait without a reason, and stereotypes attach negative traits to a group such as age, youth or language background.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Reviewing a course's cast list, you notice that all six characters who behave badly have names from the same ethnic background, while the helpful experts all have names from another.",
              prompt: "What should you do?",
              options: [
                "Nothing, because each scenario is fine when you look at it on its own.",
                "Change all characters to \"Customer A\" and \"Colleague B\" to avoid the issue.",
                "Add a disclaimer that names were chosen at random from a list.",
                "Spread names and backgrounds across sympathetic and challenging roles.",
              ],
              answer: 3,
              feedback: [
                "The pattern across the course creates a stereotype even if each scenario looks harmless alone.",
                "Removing characters removes the cues learners need.",
                "A disclaimer does not change the pattern learners see.",
                "Correct: spreading names across roles deliberately removes the pattern without losing realism.",
              ],
              explain: "Patterns across a course can stereotype even when each scenario seems fine. A cast list makes them visible so you can fix them.",
            },
            {
              type: "single",
              prompt: "Which character field most helps turn a caricature into a believable person?",
              options: [
                "Their age and stage of life",
                "Their goal and the pressure they face",
                "Their job title and seniority",
                "Their physical appearance and clothing",
              ],
              answer: 1,
              feedback: [
                "Age alone can even push a draft towards stereotype.",
                "Correct: a reason for the behaviour makes the character a person the learner can respond to.",
                "A job title adds context but not motivation.",
                "Appearance rarely affects the decision and can invite stereotypes.",
              ],
              explain: "Goals and pressures explain behaviour, which turns a cartoon into someone the learner must understand.",
            },
          ],
          takeaways: [
            "Give every speaking character a goal, a pressure, a manner and a detail that affects the decision.",
            "Avoid caricatures and stereotypes, including patterns that only appear across a whole course.",
            "Use a cast list to spread names, roles and backgrounds deliberately, and never fix stereotypes by removing people altogether.",
          ],
        },
        {
          id: "realistic-dialogue",
          title: "Writing realistic dialogue",
          objectives: [
            "Identify features of stilted, textbook dialogue in scenario scripts",
            "Rewrite dialogue so characters speak as real people do in that setting",
            "Write learner options as the words the learner would actually say",
          ],
          body: `Dialogue is where many scenarios lose their credibility. A customer who says "I am contacting you regarding my concern about the delayed delivery" is not a customer; she is a policy document with a name. Learners notice at once, and stop believing the rest.

## What stilted dialogue looks like

| Problem | Example | Fix |
|---|---|---|
| Policy language | "I understand your frustration regarding the outage." | Use words people say: "Sorry, that's a bad start to your morning." |
| Long speeches | A character explains their whole situation in one paragraph | Break it up; let the learner ask, and reveal details in reply |
| Exposition dumps | "As you know, Dave, we've had three outages this month." | Show the history through what people do or refer to naturally |
| Everyone sounds the same | Customer, manager and colleague share one formal voice | Give each character a manner from their sketch |
| Perfect grammar | Complete sentences, no contractions | Use contractions, short sentences, the odd false start |
| Options as labels | "Show empathy" | Write the actual words: "That sounds stressful. Can you tell me what happened?" |

## Guidelines

- **Read it aloud.** If you would not say it, neither would your character.
- **Use the interviews.** Phrases subject experts quote from real customers and colleagues, anonymised and used with permission, are better than anything you invent.
- **Keep lines short.** One to three sentences per turn is usually enough.
- **Reveal, don't announce.** Let important details emerge in conversation, so the learner has to notice them.
- **Match the setting.** A warehouse floor, a hospital ward and a law firm each have their own register.
- **Write for all your learners.** Prefer plain language. Avoid idioms and slang that will not translate or will date quickly, and do not write accents phonetically.

## Write options as speech

When the decision is what to say, write each option as the words the learner would say, not a description of a strategy. "Empathise with the customer" is easy to pick; finding words that actually do it is the hard part, and that is what learners need to practise. Speech options also make weak choices more tempting, because a defensive line can sound perfectly reasonable.

## Worked example: an IT service desk call

:::example Before and after
**Before:**

> Caller: Good morning. I am contacting the service desk because I have received an email which I believe may be a phishing attempt. It requests that I enter my credentials.
>
> Options: (a) Thank the user and advise them not to click. (b) Ignore the user. (c) Escalate the issue.

**After:**

> Caller (Sofia, finance team): Hi, sorry, quick one. I had an email saying my password expires today and I needed to click a link to keep it. It looked a bit off? I... actually already clicked it. And typed my password. Is that bad?
>
> Options:
>
> (a) "No problem, as long as you didn't download anything you're fine. Just delete the email."
>
> (b) "Thanks for calling. Let's change your password now. I'll check your account and tell security."
>
> (c) "You really shouldn't click links like that. Did you not do the security training?"
>
> (d) "OK, I'll log a ticket for the security team and they'll be in touch."

The rewrite hides the crucial detail, "I already clicked it", inside natural speech, so learners must notice it. Each option is something a real service desk analyst might say: reassuring but wrong, effective, blaming, or slow.
:::

## Misconception: "Realistic means writing exactly how people talk"

Real speech is full of fillers, repetition and half-finished thoughts. A transcript would be tiring to read and slow to work through. Aim for dialogue that *feels* real: keep the rhythm, the contractions and the occasional hesitation, and cut the rest. "Realistic, not real" is a useful rule.

## In practice

Many designers ask a subject expert, or better, a frontline practitioner, to read the dialogue aloud with them before anything is built. Lines that make the practitioner laugh or wince get rewritten. If the scenario will have voiceover, the script goes to actors only after this read-through, because changing recorded audio is far more expensive than changing text.`,
          keyTerms: [
            {
              term: "Stilted dialogue",
              definition: "Dialogue that sounds formal, scripted or like a policy document rather than real speech.",
            },
            {
              term: "Exposition dump",
              definition: "Dialogue in which a character states background facts for the audience's benefit rather than speaking naturally.",
            },
            {
              term: "Speech option",
              definition: "A learner option written as the actual words the learner would say.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Rewrite a stilted script as natural dialogue",
            prompt: `This draft exchange is for a scenario that trains hotel front-desk staff to handle a room complaint. Rewrite it as natural dialogue, moving it to a context you know, such as a library, a GP surgery or a gym reception, if you prefer.

> Guest: "I wish to express my dissatisfaction regarding the allocation of my room, which is adjacent to the lift shaft."
>
> Receptionist: "I understand your frustration and I acknowledge the inconvenience caused to you."
>
> Guest: "As you are aware, I specifically requested a quiet room when I made my booking three weeks ago."

            1. Rewrite the three lines so that each sounds like something a real person would say when tired or annoyed.
            2. Hide one detail the learner must notice inside the guest's words, instead of stating it in the setting.
            3. Write the decision prompt and one sentence on what the learner has to notice.`,
            guidance: `A strong answer:

            - **Lines are short** and use contractions, hesitations or interruptions where a real person would.
            - **No line explains what both speakers already know.** "As you are aware" style exposition has gone.
            - **Emotion shows through word choice and detail**, not labels such as "I am frustrated".
            - **One cue is embedded naturally**, for example the booking note, a child, or a medical need, and it affects the best response.
            - **The receptionist's line is a real choice point**, not scripted empathy that answers the question for the learner.
            - **The rewrite keeps the same situation and decision**, so the scenario still practises what it set out to.`,
            modelAnswer: `> Guest: "Hi, sorry, room 214? It's right by the lift. It's been clanking since we got in."
>
> Receptionist: "Oh, right by the lift? Sorry about that. Let me have a look."
>
> Guest: "I put a note on the booking. Quiet room. My son's got exams tomorrow."

            **Decision prompt:** What do you say?

            **What the learner must notice:** the booking note and the exam. A quiet room was requested and the stakes are tomorrow morning, so offering a move tonight, and checking the note on the system, matters more than a general apology.`
          },
          check: [
            {
              type: "scenario",
              scenario: "A scenario for new probation officers offers these options at a key moment: (a) \"Build rapport\", (b) \"Set boundaries\", (c) \"Use motivational techniques\", (d) \"Refer to policy\".",
              prompt: "What is the main problem, and how would you fix it?",
              options: [
                "There are too many options; cut them to two so the choice is clearer for new officers.",
                "They are strategy labels; rewrite them as the officer's words.",
                "The options are too realistic; make them shorter and more general.",
                "There is no problem; labels are clearer than speech for new officers.",
              ],
              answer: 1,
              feedback: [
                "The number of options is fine; their form is the issue.",
                "Correct: choosing a label is easy, but the job requires saying something, so practise the words.",
                "Labels are not realistic at all.",
                "Labels make the decision too easy and do not practise the real skill.",
              ],
              explain: "When the decision is what to say, options should be written as speech.",
            },
            {
              type: "single",
              prompt: "Why might a designer hide a key detail inside natural dialogue rather than stating it in the scenario's setting?",
              options: [
                "To make the scenario longer and so more realistic.",
                "To make the item harder, so fewer learners get it right first time.",
                "Because noticing it in conversation is part of the skill.",
                "Because a scenario's setting should never contain details.",
              ],
              answer: 2,
              feedback: [
                "Length is not the purpose.",
                "Making it harder is not the aim. The detail arrives in dialogue because noticing it is part of the job.",
                "Correct: at work, important details often arrive in passing, and learners must catch them.",
                "Settings can hold details; the choice depends on what needs practising.",
              ],
              explain: "If noticing a cue is part of the job, the scenario should present it the way it arrives at work.",
            },
          ],
          takeaways: [
            "Stilted dialogue uses policy language, long speeches and exposition; real dialogue is short, varied and reveals details naturally.",
            "Read dialogue aloud and borrow real phrases from interviews, anonymised and with permission.",
            "When the decision is what to say, write options as the actual words, not strategy labels.",
          ],
          resources: [
            {
              title: "Plain language (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Plain_language",
              note: "Principles of clear writing that also help dialogue work for all learners",
            },
          ],
        },
        {
          id: "plausible-options",
          title: "Writing plausible options",
          objectives: [
            "Write options based on real mistakes that a reasonable person might choose",
            "Identify implausible distractors and the cues that give the best option away",
            "Balance options so that length, tone and detail do not reveal the best choice",
          ],
          body: `Options are where most scenarios succeed or fail. If learners can spot the best choice without thinking about the situation, the scenario practises nothing, however good the characters and dialogue are. Every option must be something a reasonable person in that role might actually do.

General guidance on writing selected-response items, such as avoiding clues in wording and keeping options parallel, is taught in [Aligning Practice and Assessment](#/course/aligning-practice-and-assessment). Here the focus is on what makes scenario options plausible.

## Where plausible options come from

Your decision inventory is the main source. Most strong wrong options fall into a few families:

- **The tempting shortcut:** quick and convenient, but stores up trouble.
- **The good intention, wrong action:** kind or helpful, but harmful in effect, such as doing a task *for* a customer that they should do themselves.
- **The right action at the wrong time:** sound in itself, but too early or too late.
- **The rule-follower:** technically correct, but unhelpful or cold.
- **The avoider:** passes the problem to someone else.

Each has a believable motive, which is what makes it tempting.

## Cues that give the answer away

| Giveaway | Example | Fix |
|---|---|---|
| The best option is longest and most detailed | One option has three clauses; the others have four words | Make options similar in length and detail |
| Only one option is polite | Wrong options are rude or absurd | Make wrong options as courteous as real people are |
| The best option repeats training keywords | "Use the empathy model from the course" | Write natural speech without course jargon |
| Absurd distractors | "Throw the parcel over the fence" | Replace with a real mistake from the inventory |
| The best option always "asks a question" | A pattern learners spot after three items | Vary which kind of action is best |

## Worked example: a teacher's reply to a parent

:::example Revising options for a secondary-school scenario
A parent emails a Year 8 form tutor, angry that her son was given a detention for being late when, she says, the bus was delayed. The first draft's options:

1. Ignore the email.
2. Reply in capitals telling her the rules are the rules.
3. Thank her, acknowledge her frustration, explain the reason briefly and offer a short call.
4. Go home and deal with it next week.

Options 1, 2 and 4 are implausible; any learner can eliminate them. The revised set uses real mistakes teachers described in interviews:

1. Thank her and attach the full lateness record, so she can see for herself why it was fair. *(Motive: proving fairness.)*
2. Thank her, say why lateness is recorded, and offer a short call to go through the bus times. *(Best.)*
3. Thank her and cancel the detention for now, while you find out what happened with the bus. *(Motive: avoiding conflict.)*
4. Thank her and forward the email to the head of year, saying they will reply to her soon. *(Motive: not wanting to say the wrong thing.)*

All four are things a reasonable tutor might do, and each leads to a different, realistic consequence.
:::

## A checklist for every decision point

| Check | Question |
|---|---|
| Real | Did someone actually do this, according to your interviews or incidents? |
| Motive | Can you state why a reasonable person would choose it? |
| Parallel | Are options similar in length, detail and tone? |
| Distinct | Is each option a genuinely different action? |
| No keywords | Could a learner find the best option by spotting course vocabulary? |
| Number | Three or four options, unless the real decision is binary |

## A workflow for writing options

Work in this order, because each step uses the output of the one before:

1. Pull the real mistakes and the expert move for the decision from your decision inventory.
2. Draft each option from that material as the words or action a real person would use.
3. Balance the drafted options for length, tone and detail, using the checklist above.
4. Ask a subject expert to rank the balanced options without seeing your answer.
5. Once the expert's ranking matches yours, write the consequence for each option. Writing consequences last means you never write them for options that later change.

## Misconception: "Tricky wording makes a scenario rigorous"

Some writers make options hard by using double negatives, near-identical wording or hidden qualifiers. That tests careful reading, not judgement. Rigour should come from the situation: options that are all plausible, with the best one depending on details the learner must notice. A related myth is that there must be one perfect answer. Many real decisions have a best option and one or two acceptable ones; module 6 shows how to score that.

## In practice

Designers often ask a subject expert to rank every option from best to worst without seeing the "answer". If experts disagree sharply, either the situation is missing a detail that would settle it, or the decision really is a matter of judgement and the scoring must reflect that.`,
          keyTerms: [
            {
              term: "Distractor",
              definition: "A wrong or weaker option, which in a scenario should be based on a real, tempting mistake.",
            },
            {
              term: "Plausible option",
              definition: "An option that a reasonable person in the role might actually choose, with a believable motive.",
            },
            {
              term: "Giveaway cue",
              definition: "A feature of an option, such as length, tone or keywords, that reveals the answer without thought.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write options with motives for a decision point",
            prompt: `A parcel delivery driver arrives with a parcel that needs a signature. A child of about ten answers the door and says their mum is in the shower. The company's rule is that only an adult can sign for a parcel.

            1. Write four options for the decision point "What do you do?": the expert move and three tempting mistakes.
            2. For each mistake, write the motive that makes it tempting to a real driver.
            3. Balance the four options for length, tone and detail, and check that none names a policy or course term.
            4. Say which option is best and why, in two or three sentences, as you would in a debrief.`,
            guidance: `A strong answer:

            - **Every option is something a real driver might do.** None is absurd, rude or obviously against the rules.
            - **Each mistake has a believable motive**, such as finishing the round on time, avoiding a return trip or being helpful to the customer.
            - **Options are parallel**: similar length, similar politeness and the same level of detail, so the best one cannot be spotted by its form.
            - **No option repeats a keyword** from the policy or the course.
            - **The rationale explains the trade-off**: why the expert move protects the customer and the driver even though it costs time.`,
            modelAnswer: `- "Could you ask your mum to come down? If she can't, I'll take it back and leave a card." (best)
            - "Can you write your name here for me? It's for your house, so your mum won't mind at all." (motive: the parcel is for that address and the round is behind)
            - "I'll pop it just inside the door and mark it delivered, so your mum gets it today, all right?" (motive: avoids a return trip, and many parcels are left like this)
            - "I'll leave it with your neighbour next door. Can you tell your mum that it's waiting there?" (motive: feels helpful and keeps the parcel safe)

            **Debrief rationale:** a signature parcel needs an adult to take responsibility for it. Asking for the mum gives the customer the best chance of getting it today. If she can't come, keeping the parcel means it can't go missing, and the card tells her how to get it. The other options all get the parcel off the van, but each leaves you, not the customer, answerable for it.`
          },
          check: [
            {
              type: "scenario",
              scenario: "In a pilot, nearly every learner picks the best option at a decision point on their first attempt. Their feedback says: \"It was obvious, it was the only polite one and the longest.\"",
              prompt: "What is the best fix?",
              options: [
                "Make the best option shorter than the others so it stands out less.",
                "Add a fifth, even more obviously wrong, option to balance the set.",
                "Rewrite the wrong options as polite, real mistakes of similar length.",
                "Remove the feedback so learners cannot see they are right.",
              ],
              answer: 2,
              feedback: [
                "Reversing the length cue creates a new cue rather than removing it.",
                "More obvious wrong options make the problem worse.",
                "Correct: parallel, polite, real mistakes remove the giveaways and restore the decision.",
                "The problem is in the options, not the feedback.",
              ],
              explain: "Giveaway cues such as tone and length must be removed so the decision depends on the situation.",
            },
            {
              type: "single",
              prompt: "Which wrong option is most likely to tempt a well-meaning new support worker?",
              options: [
                "Reading out the official guidance word for word when they ask",
                "Filling in the client's benefit form for them to save time",
                "Passing the client to another team as soon as a form comes up",
                "Asking the client to come back once they have done the form",
              ],
              answer: 1,
              feedback: [
                "This is the rule-follower's mistake. It is accurate, but it is cold, so it appeals more to someone worried about being wrong than to someone keen to help.",
                "Correct: it is a \"good intention, wrong action\" mistake: kind and efficient, but it reduces the client's independence and understanding.",
                "This is the avoider's mistake. It tempts someone unsure of the form, but it hands the client on rather than helping them.",
                "This respects the client's independence but leaves them without support, so it feels less like helping than doing the form for them.",
              ],
              explain: "All four are real mistakes, but a well-meaning worker is most tempted by the one that feels most like helping.",
            },
          ],
          takeaways: [
            "Every option should be something a reasonable person might do, with a believable motive.",
            "Remove giveaway cues: length, tone, keywords and absurd distractors.",
            "Rigour comes from plausible options and telling details, not from tricky wording.",
          ],
          resources: [
            {
              title: "Multiple choice (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Multiple_choice",
              note: "Terminology and common guidance for options and distractors",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A draft character reads: \"Gary, a lazy warehouse worker who always cuts corners.\" What is the most useful revision?",
            options: [
              "Give Gary a goal and a pressure, such as a raised shift target.",
              "Change his name to something more neutral so nobody is offended.",
              "Keep the trait, but add a friendly detail such as his love of music.",
              "Remove Gary and describe the corner-cutting without a character.",
            ],
            answer: 0,
            feedback: [
              "Correct: a motive turns a caricature into a person whose behaviour the learner must understand and address.",
              "The name is not the problem; the lack of motive is.",
              "A friendly detail makes him more likeable, but still does not explain why he cuts corners.",
              "Removing the person removes the cues the learner needs.",
            ],
            explain: "Characters need goals and pressures that explain their behaviour.",
          },
          {
            type: "multi",
            prompt: "Which are giveaway cues that let learners find the best option without thinking? Select all that apply.",
            options: [
              "All options are similar in length and tone",
              "Each option is written as the words a character would say",
              "Wrong options include actions nobody would take",
              "The best option is the only polite one",
            ],
            answers: [2, 3],
            feedback: [
              "No: parallel options are the goal, not a giveaway.",
              "No: writing options as speech is good practice; it hides the strategy label rather than revealing it.",
              "Yes: absurd distractors can be eliminated without thought.",
              "Yes: tone alone reveals the answer.",
            ],
            explain: "Tone, keywords and absurd distractors all reveal the answer; parallel options remove those cues.",
          },
          {
            type: "scenario",
            scenario: "A scenario for nursery staff includes a parent who says: \"Good afternoon. I wish to inform you that my child has an allergy to peanuts, which I believe I mentioned previously on the registration form.\"",
            prompt: "Which revision best follows the dialogue guidelines?",
            options: [
              "\"Good afternoon. Please note my child's peanut allergy, as previously stated on the registration form.\"",
              "\"Quick thing, did the new staff hear about Zara's peanut allergy? I saw peanut biscuits on the snack table.\"",
              "\"Hi, just checking you're all careful about Zara and peanuts? I do worry about it, you know.\"",
              "Remove the dialogue and state the allergy in the setting so nobody can miss it.",
            ],
            answer: 1,
            feedback: [
              "Still policy language, just shorter.",
              "Correct: it sounds like a parent, uses short natural speech and reveals the cue (the biscuits) the learner must act on.",
              "It sounds like speech, but it gives no detail the learner must notice or act on.",
              "This removes the chance to notice the cue in conversation.",
            ],
            explain: "Natural dialogue is short, conversational and reveals important details the way they arrive in real life.",
          },
          {
            type: "order",
            prompt: "Put these steps for writing the options at a decision point in a sensible order.",
            items: [
              "Pull the real mistakes and the expert move for this decision from the decision inventory",
              "Draft each option from that material as the words or action a real person would use",
              "Balance the drafted options for length, tone and detail",
              "Ask a subject expert to rank the balanced options without seeing your answer",
              "Once the expert's ranking matches yours, write the consequence for each option",
            ],
            explain: "Each step uses the output of the one before: real material, then natural drafts, then balancing to remove giveaways, then a blind check of the balanced set, and only then consequences, so you never write consequences for options that later change.",
          },
          {
            type: "fill",
            prompt: "A wrong or weaker option at a decision point, ideally based on a real mistake, is called a ____.",
            accept: ["distractor", "distracter", "foil"],
            explain: "Distractors in scenarios should be plausible mistakes with believable motives.",
          },
          {
            type: "short",
            prompt: "Your cast list for a course on customer service shows that every older character struggles with technology. Explain why this matters and what you would change.",
            modelAnswer: "It creates an age stereotype across the course, even if each scenario seems reasonable on its own, and it could offend older learners and customers. I would redistribute traits so that technology difficulties appear across ages, give older characters a range of roles including confident and expert ones, make sure each character's difficulty has a specific reason, and include the change in the sensitivity review.",
            keyPoints: [
              "Identifies the pattern as a stereotype that appears across the course",
              "Notes the risk of offence or of teaching biased assumptions",
              "Proposes redistributing traits and roles, with specific reasons for each character's behaviour",
            ],
          },
        ],
      },
    },
    {
      id: "branching-architecture",
      title: "Branching architecture",
      summary: "Map branching scenarios as nodes and edges, keep the number of paths under control, track state across choices, and design endings and debriefs.",
      lessons: [
        {
          id: "flowcharting-nodes-edges",
          title: "Flowcharting nodes and edges",
          objectives: [
            "Represent a branching scenario as a flowchart of nodes and edges",
            "Record a scenario's structure in a node table that writers, reviewers and developers can share",
            "Trace a learner's path through a scenario map from the start node to an ending",
          ],
          body: `Before you write a branching script, draw its map. A branching scenario is a **graph**: a set of **nodes** (screens or moments in the story) joined by **edges** (the choices that lead from one node to the next). Seeing the graph is the only reliable way to know how big a scenario is, where paths go, and whether any of them lead nowhere.

## Nodes and edges

Most scenario maps use a few kinds of node:

- **Start node:** where every learner begins.
- **Decision node:** a situation ending in a choice. Each option is an edge to another node.
- **Consequence node:** shows the result of a choice, then usually leads on to another decision.
- **Ending:** a node with no choices, where the path finishes and the debrief begins.

Edges are directed: they go one way, from a node to the next. Most branching scenarios never loop back, which makes them a **directed acyclic graph**. Some deliberately loop, for example by offering "try that conversation again", and the map should show that clearly.

Give every node a short, unique ID such as \`start\` or \`halfTime\`. IDs let writers, reviewers and developers refer to the same moment without confusion.

## The node table

Alongside the drawing, keep a node table. It is the shared source of truth for the structure.

| Node ID | Type | What happens | Choices and where they lead | Notes |
|---|---|---|---|---|
| start | Decision | A parent is shouting at the referee; two players look upset | Wait for half-time and talk calmly → halfTime; Call across the pitch → publicRow; Leave it → escalates | |
| halfTime | Decision | The parent says the referee has missed three fouls on his daughter | Agree the referee is poor → undermined; Acknowledge his worry and ask him to support the players → calmEnd | Convergence point |
| publicRow | Consequence | The parent shouts back; players stop to watch | Take the conversation away from the pitch → halfTime | |
| escalates | Consequence | The referee stops the match and asks you to deal with it | Speak to the parent away from the touchline → halfTime | |
| undermined | Ending | The parent repeats your words to the referee after the match | — | Poor ending |
| calmEnd | Ending | The parent is quiet for the second half and thanks you | — | Strong ending |

## Worked example: a volunteer coach's scenario

:::example From sticky notes to data
A youth football charity wants a scenario for volunteer coaches. The designer and two experienced coaches map it on sticky notes, then copy it into the node table above. Notice that three different openings all lead to the same conversation at half-time. That keeps the scenario small while still showing each opening's consequence.

When the scenario is built, the map often becomes data. A developer, or a tool such as Twine, stores each node with its text and choices:

\`\`\`javascript
const pitchside = {
  start: {
    text: "A parent is shouting at the referee. Two of your players look upset.",
    choices: [
      { label: "Wait for half-time, then speak to the parent calmly", next: "halfTime" },
      { label: "Call across the pitch for the parent to stop", next: "publicRow" },
      { label: "Leave it; the referee can deal with it", next: "escalates" },
    ],
  },
  calmEnd: { text: "The parent stays quiet and thanks you afterwards.", ending: true },
  // ...the other nodes follow the same pattern
};
\`\`\`

Following a path means starting at \`start\`, reading the chosen option's \`next\` value, and moving to that node, until you reach a node marked as an ending.
:::

## Prototyping tools

You can map on paper, sticky notes, a whiteboard or any diagramming tool. For a playable prototype, **Twine** is a free, open-source tool for writing interactive, non-linear stories: each passage is a node and each link is an edge, and it publishes a story you can play in a browser. Many e-learning authoring tools and H5P also offer branching features. Choose the tool for the final build later; for early testing, speed of change matters most.

## Misconception: "I can keep the structure in my head"

On a small scenario you might, for a while. But structural errors, such as a node nobody can reach, a choice that points to a node that does not exist, or a path with no ending, are invisible in a script read from top to bottom. They are cheap to fix on a map and expensive to fix after the build. The map is also for other people: stakeholders can see the scope, experts can check that paths make sense, and developers can build from it.

## In practice

A common sequence is sticky notes with subject experts, then a node table, then a rough Twine prototype for playtesting, and only then the polished build. Keeping the node table up to date as the script changes saves hours of confusion later.`,
          keyTerms: [
            {
              term: "Node",
              definition: "One moment or screen in a branching scenario, such as a decision, a consequence or an ending.",
            },
            {
              term: "Edge",
              definition: "A one-way link from one node to another, created by a choice.",
            },
            {
              term: "Node table",
              definition: "A table listing each node's ID, type, content and choices, used as the shared record of a scenario's structure.",
            },
            {
              term: "Directed acyclic graph",
              definition: "A graph whose edges go one way and never loop back to an earlier node.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Optional: follow a choice through the map",
            prompt: `**Optional, for learners who write some JavaScript.** If you don't code, read the hints and the solution to see how a scenario engine moves from node to node, or skip this exercise. Nothing later depends on it.

The \`pitchside\` scenario is stored as an object. Each key is a node ID. Each node has \`text\`, and either a \`choices\` array (each choice has a \`label\` and a \`next\` node ID) or \`ending: true\`.

Write a function \`nextNode(graph, currentId, choiceIndex)\` that returns the ID of the node the chosen option leads to.

- \`choiceIndex\` counts from 0, so 0 is the first choice.
- Return \`null\` if \`currentId\` is not a node in the graph.
- Return \`null\` if the node has no choices (for example, an ending).
- Return \`null\` if \`choiceIndex\` is not a whole number from 0 up to the last choice.`,
            starter: `const pitchside = {
  start: {
    text: "A parent is shouting at the referee. Two of your players look upset.",
    choices: [
      { label: "Wait for half-time, then speak to the parent calmly", next: "halfTime" },
      { label: "Call across the pitch for the parent to stop", next: "publicRow" },
      { label: "Leave it; the referee can deal with it", next: "escalates" },
    ],
  },
  halfTime: {
    text: "At half-time the parent says the referee has missed three fouls on his daughter.",
    choices: [
      { label: "Agree the referee is poor, to calm him down", next: "undermined" },
      { label: "Acknowledge his worry and ask him to support the players", next: "calmEnd" },
    ],
  },
  publicRow: {
    text: "The parent shouts back. Players on both teams stop to watch.",
    choices: [{ label: "Take the conversation away from the pitch", next: "halfTime" }],
  },
  escalates: {
    text: "The referee stops the match and asks you to deal with the parent.",
    choices: [{ label: "Speak to the parent away from the touchline", next: "halfTime" }],
  },
  undermined: { text: "The parent repeats your words to the referee after the match.", ending: true },
  calmEnd: { text: "The parent stays quiet for the second half and thanks you afterwards.", ending: true },
};

function nextNode(graph, currentId, choiceIndex) {
  // 1. Look up the current node with graph[currentId].
  // 2. If there is no such node, return null.
  // 3. Get its choices, using an empty array if it has none.
  // 4. If choiceIndex is not a whole number from 0 to choices.length - 1, return null.
  // 5. Otherwise, return the next value of the chosen choice.
}`,
            solution: `const pitchside = {
  start: {
    text: "A parent is shouting at the referee. Two of your players look upset.",
    choices: [
      { label: "Wait for half-time, then speak to the parent calmly", next: "halfTime" },
      { label: "Call across the pitch for the parent to stop", next: "publicRow" },
      { label: "Leave it; the referee can deal with it", next: "escalates" },
    ],
  },
  halfTime: {
    text: "At half-time the parent says the referee has missed three fouls on his daughter.",
    choices: [
      { label: "Agree the referee is poor, to calm him down", next: "undermined" },
      { label: "Acknowledge his worry and ask him to support the players", next: "calmEnd" },
    ],
  },
  publicRow: {
    text: "The parent shouts back. Players on both teams stop to watch.",
    choices: [{ label: "Take the conversation away from the pitch", next: "halfTime" }],
  },
  escalates: {
    text: "The referee stops the match and asks you to deal with the parent.",
    choices: [{ label: "Speak to the parent away from the touchline", next: "halfTime" }],
  },
  undermined: { text: "The parent repeats your words to the referee after the match.", ending: true },
  calmEnd: { text: "The parent stays quiet for the second half and thanks you afterwards.", ending: true },
};

function nextNode(graph, currentId, choiceIndex) {
  const node = graph[currentId];
  if (!node) {
    return null;
  }
  const choices = node.choices || [];
  if (!Number.isInteger(choiceIndex) || choiceIndex < 0 || choiceIndex >= choices.length) {
    return null;
  }
  return choices[choiceIndex].next;
}`,
            tests: [
              {
                name: "follows the first choice from the start",
                check: "nextNode(pitchside, 'start', 0) === 'halfTime'",
              },
              {
                name: "follows the third choice from the start",
                check: "nextNode(pitchside, 'start', 2) === 'escalates'",
              },
              {
                name: "follows a path of two choices",
                check: "nextNode(pitchside, nextNode(pitchside, 'start', 1), 0) === 'halfTime'",
              },
              {
                name: "returns null for a choice that does not exist",
                check: "nextNode(pitchside, 'start', 3) === null",
              },
              {
                name: "returns null for a negative or fractional index",
                check: "nextNode(pitchside, 'halfTime', -1) === null && nextNode(pitchside, 'halfTime', 0.5) === null",
              },
              {
                name: "returns null at an ending",
                check: "nextNode(pitchside, 'calmEnd', 0) === null",
              },
              {
                name: "returns null for an unknown node",
                check: "nextNode(pitchside, 'nowhere', 0) === null",
              },
              {
                name: "works on a different graph",
                check: "nextNode({ a: { text: 'x', choices: [{ label: 'go', next: 'b' }] }, b: { text: 'y', ending: true } }, 'a', 0) === 'b'",
              },
            ],
            hints: [
              "Start with const node = graph[currentId]; If the ID is not in the graph, node will be undefined, so if (!node) return null; handles that case.",
              "Endings have no choices property. const choices = node.choices || []; gives you an empty array for them, so the next check will return null.",
              "Number.isInteger(choiceIndex) is false for 0.5 and for things that are not numbers. Combine it with choiceIndex < 0 and choiceIndex >= choices.length using ||, and return null if any is true.",
              "If all the checks pass, the chosen choice is choices[choiceIndex], and the answer is its next property: return choices[choiceIndex].next;",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A designer's script reads well from top to bottom, but in the first playtest one learner gets stuck on a screen with no buttons, and another clicks a choice that shows an error.",
              prompt: "What would most likely have prevented both problems?",
              options: [
                "Shorter dialogue on each screen so testers read more carefully.",
                "More options at each decision point, so nobody runs out of choices.",
                "A larger font and clearer buttons so testers can see every choice.",
                "Mapping nodes and edges, then checking every link and ending.",
              ],
              answer: 3,
              feedback: [
                "Dialogue length does not cause missing links.",
                "More options would add more places for broken links.",
                "Font size has nothing to do with the structure.",
                "Correct: structural errors are visible on a map and invisible in a linear script.",
              ],
              explain: "A map and node table make dead ends and broken links visible before the build.",
            },
            {
              type: "single",
              prompt: "In a scenario map, what does an edge represent?",
              options: [
                "A choice linking one node to another",
                "The text shown on one screen",
                "An ending where the learner's path finishes",
                "A character the learner talks to in the story",
              ],
              answer: 0,
              feedback: [
                "Correct: edges are the one-way links created by choices.",
                "Screen text belongs to a node.",
                "An ending is a kind of node.",
                "Characters appear in nodes; they are not part of the structure.",
              ],
              explain: "Nodes are moments; edges are the choices that connect them.",
            },
          ],
          takeaways: [
            "A branching scenario is a graph of nodes (moments) and edges (choices); map it before writing the script.",
            "Keep a node table with IDs, types, content and choices as the shared record of the structure.",
            "Prototype quickly, for example in Twine, and choose the final build tool later.",
          ],
          resources: [
            {
              title: "Twine",
              url: "https://twinery.org/",
              note: "Free, open-source tool for prototyping branching stories",
            },
            {
              title: "Directed acyclic graph (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Directed_acyclic_graph",
              note: "The graph structure most branching scenarios form",
            },
          ],
        },
        {
          id: "controlling-branch-explosion",
          title: "Controlling branch explosion",
          objectives: [
            "Calculate how the number of nodes and paths grows when every choice creates a new branch",
            "Apply convergence points, depth limits, folded options and detours to keep a branching scenario manageable",
            "Match common branching patterns to the learning situations they suit",
          ],
          body: `Branching scenarios have a habit of growing out of control. If every option at every decision point leads to its own new branch, the number of nodes multiplies with each level. This is **branch explosion**, and it is the most common reason branching projects run late or get abandoned.

## Do the arithmetic

Suppose every decision has three options and every option opens a new branch.

| Decision points on each path | New nodes at the deepest level | Total nodes to write | Different endings |
|---|---|---|---|
| 1 | 3 | 4 | 3 |
| 2 | 9 | 13 | 9 |
| 3 | 27 | 40 | 27 |
| 4 | 81 | 121 | 81 |

Every one of those nodes must be written, checked by an expert, tested, made accessible and maintained when the policy changes. Most of the content would be seen by very few learners.

## Techniques that keep it manageable

**Convergence points.** Let paths rejoin at key moments. Whatever the learner said first, the customer eventually asks for a refund; every path meets that moment. Convergence points are often called **bottlenecks**. The next lesson shows how to carry the effect of earlier choices through them.

**Limit depth.** Keep each path to a small number of decisions, often three to five. If there are more decisions to practise, use a second scenario or a set of mini-scenarios.

**Fold weak options together.** Two poor options that lead to the same situation can share a next node, each with its own one-line immediate reaction.

**Detour and return.** A poor choice leads to one consequence node, then back onto the main path.

**Early exit.** A serious, safety-critical mistake ends the path straight away and goes to the debrief, rather than spawning its own long branch.

Combining these, three decision points with three options each can need only about a dozen nodes rather than forty, while every choice still shows its own consequence.

## Common patterns

These descriptive names are widely used informally; teams often have their own.

| Pattern | Shape | Suits |
|---|---|---|
| Fully branching tree | Every option opens a new branch | Very short scenarios only |
| Branch and bottleneck | Paths spread out, then rejoin at key moments | Conversations with several stages |
| Detour and return | A mostly linear path with short side branches | Procedures with judgement points |
| Early exit | A critical mistake ends the path at once | Safety-critical decisions |
| Foldback | Several options lead back to the same node with different reactions | Reducing near-duplicate branches |

## Worked example: a museum visitor services scenario

:::example Cutting forty nodes to twelve
A museum's first plan for a "lost child" scenario for visitor services assistants had three decisions with three options each, fully branching: forty nodes. The designer redesigned it:

1. **Decision 1** (what to do when a parent reports their child missing): two options lead to their own short consequence node, then converge at "the search begins". The third option, leaving the parent to search the galleries alone, is an **early exit**: it ends the path at once and goes to the debrief.
2. **Decision 2** (how to coordinate with colleagues): each option leads to its own consequence node, then all converge at "a child matching the description is found".
3. **Decision 3** (how to reunite them and check the adult is the right person): each option leads to one of three endings.

Result: three decision nodes, five consequence nodes, three endings and one early exit: twelve nodes. Every choice still shows its consequence, and an expert can review the whole scenario in one sitting.
:::

## Misconception: "Convergence makes choices meaningless"

Designers sometimes worry that if paths rejoin, learners will feel their choices did not matter. They will, if nothing changes. But convergence only fixes *where* the story goes next. What the learner sees there can still reflect earlier choices: a customer who is warmer or colder, a manager who already knows about the problem, an ending that depends on how the path went. Learners judge whether choices mattered by those differences, not by counting branches.

## In practice

Teams usually agree a node budget at the design stage, for example "no more than twenty nodes", and check the map against it before scripting. When stakeholders ask for "one more branch", the budget makes the cost visible: every new branch is writing, review, testing and accessibility work.

Structure work usually runs in this order:

1. Choose the decisions to include from the decision inventory, and agree a node budget.
2. Sketch nodes and edges for those decisions with subject experts.
3. Trim the sketch with convergence points until it fits the budget.
4. Record the trimmed structure in a node table, including state changes.
5. Build a rough prototype from the node table and check it for dead ends and broken links.`,
          keyTerms: [
            {
              term: "Branch explosion",
              definition: "The rapid multiplication of nodes and paths when every choice opens a new branch.",
            },
            {
              term: "Convergence point",
              definition: "A node where several paths rejoin; also called a bottleneck.",
            },
            {
              term: "Node budget",
              definition: "An agreed maximum number of nodes for a scenario, used to control scope.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the pattern to its description",
            prompt: "Match each branching pattern to the description that fits it.",
            pairs: [
              [
                "Fully branching tree",
                "Every option opens a new branch, so nodes multiply at every level",
              ],
              [
                "Branch and bottleneck",
                "Paths spread out after a decision, then rejoin at a key moment in the story",
              ],
              [
                "Detour and return",
                "A poor choice leads to one consequence node, then back onto the main path",
              ],
              [
                "Early exit",
                "A safety-critical mistake ends the path immediately and goes to the debrief",
              ],
              [
                "Foldback",
                "Several options lead to the same next node, each with its own one-line reaction",
              ],
            ],
            explain: "Fully branching trees grow fastest. Branch and bottleneck rejoins paths at key moments; detour and return keeps a mainly linear path with short side branches; early exit stops a path after a critical mistake; foldback merges near-duplicate options.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A stakeholder wants a scenario with four decision points, four options each, and a unique branch for every option. The team has two weeks.",
              prompt: "What should you do first?",
              options: [
                "Start writing now: four options everywhere gives the most realism.",
                "Reduce every decision to two options and keep the full branching.",
                "Show the arithmetic (341 nodes), then propose convergence and a node budget.",
                "Drop branching entirely and use a recall quiz to save time.",
              ],
              answer: 2,
              feedback: [
                "Full branching at that size is far beyond two weeks of writing, review and testing.",
                "Even with two options, full branching doubles at every level, and it removes plausible options.",
                "Correct: making the cost visible, then offering techniques to control it, keeps the learning and fits the timeline.",
                "That abandons the decisions the scenario is meant to practise.",
              ],
              explain: "Four levels of four options gives 1 + 4 + 16 + 64 + 256 = 341 nodes. Showing the numbers and offering structure techniques is the fastest way to a workable scope.",
            },
            {
              type: "single",
              prompt: "How can a scenario use convergence without making learners feel their choices did not matter?",
              options: [
                "Hide the fact that paths converge by using different background images.",
                "Let earlier choices change what learners see there and in the ending.",
                "Avoid convergence entirely and write a separate branch for every option.",
                "Show a running score there, so that learners can see their progress.",
              ],
              answer: 1,
              feedback: [
                "Decoration does not make choices matter.",
                "Correct: characters' reactions and endings can still reflect earlier choices.",
                "Avoiding convergence brings back branch explosion.",
                "A score reports progress, but the story still ignores what the learner did.",
              ],
              explain: "Convergence controls where the story goes; carried-over effects show that choices mattered.",
            },
          ],
          takeaways: [
            "Full branching multiplies nodes at every level: three options over three levels means forty nodes.",
            "Use convergence points, depth limits, foldback, detours and early exits to keep scenarios manageable.",
            "Agree a node budget early so the cost of every extra branch is visible.",
          ],
        },
        {
          id: "state-endings-debriefs",
          title: "Tracking state, endings and debriefs",
          objectives: [
            "Use a state variable such as trust or risk to carry the effect of earlier choices through convergence points",
            "Design a small set of endings that reflect the quality of the learner's path",
            "Write a debrief that replays the path, explains the expert reasoning and prompts reflection",
            "Find nodes that leave learners stuck because they have no choices and are not endings",
          ],
          body: `Convergence keeps a scenario small, but it has a cost: once paths rejoin, the story forgets how the learner got there. **State** gives it a memory. A state variable is a value the scenario tracks across choices, which later nodes and the ending can respond to.

## State variables

Common examples:

| Variable | Changes when | Used to |
|---|---|---|
| Trust (for example 0 to 4) | The learner listens, explains or dismisses | Change how a character responds at a convergence point |
| Risk | The learner skips a check or takes a shortcut | Decide whether a problem appears later |
| Time used | Each action costs minutes | Show the effect of slow decisions |
| A flag such as "checkedId" | The learner does one specific thing | Unlock or block a later option |

Keep to one to three variables. More than that becomes hard to design, test and explain in the debrief.

You can show state, for example as a trust meter, or keep it hidden. A visible meter makes the effect of choices clear, which helps novices, but some learners start choosing for the meter rather than for the person. Hidden state is more realistic; the character's behaviour does the showing. If you show a meter, do not rely on colour alone to convey it.

## Endings

Most scenarios need only a few endings, typically a strong, a mixed and a poor one, plus any early exits. Base endings on the state or the overall path, not just the last choice, so they reflect everything the learner did. Each ending should show consequences for the people involved, in the story, rather than a "Game over" screen, and invite the learner to try again.

## The debrief

The debrief is where much of the learning is consolidated. A useful structure:

1. **Your path:** replay the learner's choices and what each led to.
2. **The expert view:** at each key decision, what an experienced practitioner would do and why.
3. **Reflection:** a question that links the scenario to the learner's own work.
4. **Next steps:** the job aid, policy or contact they will need for real.
5. **Try again:** an invitation to replay and explore a different path.

## Worked example: a renewal call with trust

:::example State, endings and a debrief
A customer success scenario tracks **trust**, starting at 2. Asking about the customer's goals adds 1; offering an early discount subtracts 1; criticising the competitor subtracts 1. All paths converge at "the customer asks about price".

At that node, the customer's line depends on trust. At 3 or more: "We'd like to stay; can you help us get more out of it?" At 2: "We're open to renewing, but the price needs to work." At 1 or less: "To be honest, we're looking at alternatives."

Endings: renewal at full price with a usage plan (trust 3 or more), renewal with a discount (trust 2), or the customer asks for time to compare suppliers (trust 1 or less).

The debrief lists the learner's three choices with the customer's reaction to each, explains why exploring value before price builds trust, asks "When did you last discount before understanding what a customer valued?", and links to the team's renewal checklist.
:::

## Building state in a tool

Twine is a free tool for branching stories, and its default story format, Harlowe, holds state in variables. Here is a short, complete version of the renewal call in six passages (Harlowe 3 syntax). Each \`::\` line is a passage's name, not text to type in.

\`\`\`text
:: Start
(set: $trust to 2)
Ines: "The renewal price is higher than I expected."
[["What does your team use it for most?"->Goals]]
[["I can take 15% off if you renew today."->Discount]]

:: Goals
(set: $trust to it + 1)
Ines: "Scheduling, mostly. It saves us hours every week."
[["Shall we look at what those hours are worth?"->Price]]
[["Good to hear. Would 15% off help you decide?"->Discount]]

:: Discount
(set: $trust to it - 1)
Ines: "Oh. So was the first price not the real one?"
[["Fair question. Let's talk about the price."->Price]]

:: Price
(if: $trust >= 3)[Ines: "We'd like to stay. Can you help us get more out of it?"]
(else-if: $trust is 2)[Ines: "We're open to renewing, but the price needs to work."]
(else:)[Ines: "To be honest, we're looking at alternatives."]
[[See what happens->Ending]]

:: Ending
(if: $trust >= 3)[Ines renews at full price, with a usage plan.]
(else-if: $trust is 2)[Ines renews, but only with the discount.]
(else:)[Ines asks for a month to compare suppliers.]
[[Look back at the call->Debrief]]

:: Debrief
(if: $trust >= 3)[You asked about her goals and kept to the value.]
(else-if: $trust is 2)[You asked about her goals, then offered a discount.]
(else:)[You offered a discount and never asked about her goals.]
Expert view: explore value first. An early discount makes the price look padded.
When did you last discount before you knew what a customer valued?
Next step: open the team's renewal checklist.
[[Try the call again->Start]]
\`\`\`

To build and share it:

1. Create a story, double-click its first passage, name it Start and add its text.
2. Twine creates a passage for each new link. Open each one and add its text.
3. Choose **Test** on the **Build** tab to play it.
4. Choose **Publish to File** on the same tab. You get an HTML file that opens in any browser.

Play every path and check that each ending appears for the values you planned. Then test with the keyboard only: Tab must reach every choice link and show where focus is. With a screen reader, check where reading starts after each choice; if it is not the new passage's text, fix it or record it as a known issue.

## Checking for dead ends

A **dead end** is a node with no choices that is not meant to be an ending. The learner is stuck, usually because a writer forgot to add choices or forgot to mark the node as an ending. Dead ends are easy to create when nodes are added in a hurry, and they should be checked for before every playtest, along with choices that point to missing nodes.

## Misconception: "The debrief just shows the score"

A score tells learners how they did, not why. Without the expert reasoning, learners who reached a poor ending may guess at the wrong lesson, and learners who reached a good ending by luck learn nothing about why it worked. Make the reasoning the centre of the debrief, and keep any score secondary.

## In practice

Designers often write the debrief before the full script, straight from the decision inventory's expert moves. It keeps the scenario focused: every node should give the debrief something to talk about.`,
          keyTerms: [
            {
              term: "State variable",
              definition: "A value tracked across choices, such as trust or risk, that later nodes and endings respond to.",
            },
            {
              term: "Dead end",
              definition: "A node with no choices that is not marked as an ending, leaving the learner stuck.",
            },
            {
              term: "Debrief",
              definition: "The reflection after a scenario ends: the learner's path, the expert reasoning, a reflection prompt and next steps.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Optional: find the dead ends",
            prompt: `**Optional, for learners who write some JavaScript.** If you don't code, read the hints and the solution to see how an automatic structure check works, or skip this exercise. Nothing later depends on it.

Scenarios use the same format as before: each node has \`text\`, and either a \`choices\` array or \`ending: true\`.

Write a function \`findDeadEnds(graph)\` that returns an array of the IDs of every **dead end**: a node with no choices that is not marked as an ending.

- A node has no choices if its \`choices\` property is missing or is an empty array.
- Only nodes with \`ending: true\` count as endings.
- Return the IDs in the order the nodes appear in the graph, or an empty array if there are none.

The \`renewalDraft\` graph below has two dead ends for you to find.`,
            starter: `const renewalDraft = {
  start: {
    text: "Ines Moreau says the renewal price is higher than she expected.",
    choices: [
      { label: "Ask what her team uses the product for", next: "askValue" },
      { label: "Offer a 15% discount straight away", next: "discount" },
    ],
  },
  askValue: {
    text: "Ines explains that her team mainly uses the scheduling feature.",
    choices: [{ label: "Show her the usage report and suggest a plan", next: "usagePlan" }],
  },
  discount: { text: "Ines accepts, then asks whether next year will be cheaper too.", choices: [] },
  usagePlan: { text: "Ines agrees to renew at the full price with a usage plan.", ending: true },
  competitorTalk: { text: "Ines mentions that another supplier has approached her." },
};

function findDeadEnds(graph) {
  // 1. Make an empty array for the results.
  // 2. Loop through each id in Object.keys(graph).
  // 3. Get the node's choices, using an empty array if there are none.
  // 4. If there are no choices and node.ending is not true, add the id.
  // 5. Return the array.
  return [];
}`,
            solution: `const renewalDraft = {
  start: {
    text: "Ines Moreau says the renewal price is higher than she expected.",
    choices: [
      { label: "Ask what her team uses the product for", next: "askValue" },
      { label: "Offer a 15% discount straight away", next: "discount" },
    ],
  },
  askValue: {
    text: "Ines explains that her team mainly uses the scheduling feature.",
    choices: [{ label: "Show her the usage report and suggest a plan", next: "usagePlan" }],
  },
  discount: { text: "Ines accepts, then asks whether next year will be cheaper too.", choices: [] },
  usagePlan: { text: "Ines agrees to renew at the full price with a usage plan.", ending: true },
  competitorTalk: { text: "Ines mentions that another supplier has approached her." },
};

function findDeadEnds(graph) {
  const deadEnds = [];
  for (const id of Object.keys(graph)) {
    const node = graph[id];
    const choices = node.choices || [];
    if (choices.length === 0 && node.ending !== true) {
      deadEnds.push(id);
    }
  }
  return deadEnds;
}`,
            tests: [
              {
                name: "finds both dead ends in the draft",
                check: "JSON.stringify(findDeadEnds(renewalDraft)) === JSON.stringify(['discount', 'competitorTalk'])",
              },
              {
                name: "treats a missing choices property as no choices",
                check: "JSON.stringify(findDeadEnds({ a: { text: 'x' } })) === JSON.stringify(['a'])",
              },
              {
                name: "does not count nodes marked as endings",
                check: "findDeadEnds({ a: { text: 'x', ending: true } }).length === 0",
              },
              {
                name: "counts a node with ending: false",
                check: "JSON.stringify(findDeadEnds({ a: { text: 'x', ending: false } })) === JSON.stringify(['a'])",
              },
              {
                name: "returns an empty array for a complete scenario",
                check: "findDeadEnds({ start: { text: 's', choices: [{ label: 'go', next: 'end' }] }, end: { text: 'e', ending: true } }).length === 0",
              },
              {
                name: "keeps the order of the graph",
                check: "JSON.stringify(findDeadEnds({ b: { text: '' }, mid: { text: '', ending: true }, a: { text: '', choices: [] } })) === JSON.stringify(['b', 'a'])",
              },
            ],
            hints: [
              "Object.keys(graph) gives you an array of node IDs in the order they appear. Loop over it with for (const id of Object.keys(graph)).",
              "Inside the loop, const node = graph[id]; and const choices = node.choices || []; so that a missing choices property behaves like an empty array.",
              "A node is a dead end when choices.length === 0 and node.ending !== true. Use !== true rather than checking for false, so that a missing ending property also counts.",
              "Push each dead-end ID into your results array with deadEnds.push(id), and return the array after the loop.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A scenario for pharmacy staff converges at the moment a customer asks for a second pack of painkillers. Some learners reached it after asking good questions; others after rushing the sale. At the moment, everyone sees the same customer line.",
              prompt: "How could state make the convergence point reflect earlier choices?",
              options: [
                "Add a separate branch for every earlier combination of choices.",
                "Show a score on screen and leave the customer's line unchanged.",
                "Remove the convergence point and let each path continue separately to its own ending.",
                "Track a variable such as \"concernsExplored\" and vary the customer's line.",
              ],
              answer: 3,
              feedback: [
                "That brings back branch explosion.",
                "A score shows the effect abstractly but leaves the story unchanged.",
                "Removing convergence multiplies the nodes.",
                "Correct: state lets one node respond differently to different histories.",
              ],
              explain: "State variables carry the effect of earlier choices through convergence points without new branches.",
            },
            {
              type: "single",
              prompt: "Which is the most important part of a debrief?",
              options: [
                "The learner's final score and how it compares with others",
                "A congratulations message to finish on a positive note",
                "Expert reasoning linked to the learner's own path",
                "A list of every node and edge in the scenario's map",
              ],
              answer: 2,
              feedback: [
                "A score says how, not why.",
                "Encouragement is fine but teaches little.",
                "Correct: reasoning linked to the learner's path turns an experience into learning.",
                "Learners need their path and the reasoning, not the whole map.",
              ],
              explain: "The debrief's job is to explain why, using the learner's own choices.",
            },
          ],
          takeaways: [
            "State variables such as trust or risk give a converging scenario a memory; keep to one to three.",
            "Base a few endings on the whole path, and show consequences in the story rather than \"Game over\".",
            "Debriefs replay the path, explain the expert reasoning, prompt reflection and point to real-world help.",
            "Check for dead ends and broken links before every playtest.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "A scenario has three decision points on every path. Each has three options, and every option opens its own new branch. How many different endings does it have? ____",
            accept: ["27", "twenty-seven", "twenty seven"],
            explain: "Three options at each of three levels gives 3 × 3 × 3 = 27 endings, and 1 + 3 + 9 + 27 = 40 nodes in total.",
          },
          {
            type: "multi",
            prompt: "Which techniques reduce the number of nodes in a branching scenario? Select all that apply.",
            options: [
              "Folding two weak options into the same next node",
              "Ending a path early after a critical mistake",
              "Rejoining paths at convergence points",
              "Adding a fourth option to every decision",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: foldback removes near-duplicate branches.",
              "Yes: an early exit avoids writing a long branch for a path that should stop.",
              "Yes: convergence stops branches multiplying.",
              "No: more options multiply the nodes faster.",
            ],
            explain: "Convergence, foldback and early exits all cut nodes; extra options add them.",
          },
          {
            type: "scenario",
            scenario: "A playtester reaches a screen showing the text \"Your manager thanks you for flagging the issue\" with no buttons and no debrief. The designer meant it to be the strong ending.",
            prompt: "What has gone wrong, and what is the fix?",
            options: [
              "A dead end: make the node an ending that leads to the debrief.",
              "It is a convergence point; add more paths into it so that it gets some buttons.",
              "The state variable is too high, which hides the buttons; reset it.",
              "The node has too many edges for the screen; remove some of them.",
            ],
            answer: 0,
            feedback: [
              "Correct: an unmarked node with no choices leaves the learner stuck.",
              "Convergence is about paths joining, not about a screen with no way forward.",
              "State does not create or remove buttons in this case.",
              "The node has no edges at all, which is the problem.",
            ],
            explain: "Nodes with no choices must be marked as endings, which then lead to the debrief.",
          },
          {
            type: "order",
            prompt: "Put these steps for building the structure of a branching scenario in order.",
            items: [
              "Choose the decisions to include from the decision inventory, and agree a node budget",
              "Sketch nodes and edges for those decisions with subject experts",
              "Trim the sketch with convergence points until it fits the budget",
              "Record the trimmed structure in a node table, including state changes",
              "Build a rough prototype from the node table and check it for dead ends and broken links",
            ],
            explain: "The budget is agreed at the design stage with the decisions. You need a sketch before you can trim it with convergence, the trimmed structure goes into the node table, and the prototype is built from the table.",
          },
          {
            type: "single",
            prompt: "A scenario shows a coloured trust meter that turns red as trust falls. What is the best accessibility improvement?",
            options: [
              "Make the red brighter so the change is easier to see.",
              "Remove the meter and all state from the scenario.",
              "Add a text label and value, such as \"Trust: 1 of 4\".",
              "Add a sound effect that plays whenever trust falls.",
            ],
            answer: 2,
            feedback: [
              "Brighter colour still relies on colour perception.",
              "The meter may be useful; it just needs another way to convey the value.",
              "Correct: a text label conveys the value without depending on colour.",
              "Sound alone excludes learners who cannot hear it or have audio off.",
            ],
            explain: "Information conveyed by colour must also be available in text or another non-colour form.",
          },
          {
            type: "short",
            prompt: "Explain why a debrief that shows only the learner's score is weak, and list what a stronger debrief would include.",
            modelAnswer: "A score shows how the learner did but not why, so learners with poor results may draw the wrong lesson and those who succeeded by luck learn nothing. A stronger debrief replays the learner's path and its consequences, explains the expert reasoning at each key decision, asks a reflection question linked to their own work, points to real-world resources such as a job aid, and invites them to try a different path.",
            keyPoints: [
              "States that a score does not explain why choices worked or failed",
              "Includes replaying the learner's path and the expert reasoning",
              "Includes reflection, next steps or replay",
            ],
          },
        ],
      },
    },
    {
      id: "scenario-assessment",
      title: "Scenario-based assessment",
      summary: "Score scenarios by path, outcome and critical decisions, judge decision quality with rubrics, protect validity, and debrief assessments well.",
      lessons: [
        {
          id: "scoring-paths-and-outcomes",
          title: "Scoring paths and outcomes",
          objectives: [
            "Compare outcome scoring, decision-by-decision scoring and critical-decision gates",
            "Choose a scoring approach that matches what the learning outcome requires",
            "Assign option scores that distinguish best, acceptable and poor decisions",
          ],
          body: `A practice scenario can let learners explore, retry and read coaching along the way. When a scenario is used as **assessment**, it must also produce a score you can defend. That means deciding exactly what counts.

The general principles of aligned, valid assessment are taught in [Aligning Practice and Assessment](#/course/aligning-practice-and-assessment): the evidence must call on the same performance the outcome describes. For scenarios, the hard question is what to score along a branching path.

## Three approaches

| Approach | How it works | Strengths | Weaknesses |
|---|---|---|---|
| Outcome scoring | The score depends on which ending the learner reaches | Simple; matches what matters in the end | A good ending can follow poor decisions plus a lucky recovery; it hides which decisions were weak |
| Decision scoring | Each option carries a score, for example 2 for best, 1 for acceptable, 0 for poor; the path's scores are added | Rewards every good decision; shows where learners struggle | Paths of different lengths are hard to compare |
| Critical-decision gates | Certain decisions must be got right to pass, whatever the total | Protects safety, legal and ethical essentials | Needs careful choice of which decisions are truly critical |

Many assessment scenarios combine them: decision scores for the overall picture, gates for the essentials, and the ending as a sense check.

## Scoring options

Score every option, not just the best one. Most real decisions have a best option, an acceptable one and one or more poor ones. A three-point scale (2, 1, 0) is usually enough. Agree the scores with subject experts by asking them to rank options without seeing your view, as described in module 4.

When branching gives paths different numbers of scored decisions, compare learners fairly by using the **percentage of the maximum possible score on their path**, or design the structure so every path meets the same scored decisions at its convergence points.

## Worked example: an IT incident scenario

:::example Scoring two learners
An assessment scenario for IT support staff deals with a laptop that may be infected with malware. Four decisions are scored.

| Decision | Best (2) | Acceptable (1) | Poor (0) | Critical? |
|---|---|---|---|---|
| First action | Disconnect the laptop from the network | Ask the user to stop working while you check | Run a quick scan and let them carry on | Yes |
| Evidence | Leave the device as it is and note the time | Take photos of the screen | Wipe and reinstall straight away | Yes |
| Escalation | Report to the security team straight away, with details | Report straight away, but leave out details such as the time | Report at the end of the day, or only if the scan finds something | Yes |
| User | Explain what is happening and what they can use meanwhile | Tell them it is "being looked at" | Tell them nothing | No |

**Learner A** chooses best, poor, best, best: 6 out of 8. **Learner B** chooses acceptable, best, acceptable, best: 6 out of 8.

The totals are equal, but learner A wiped the device, destroying evidence the security team needed. Because evidence handling is a critical decision, learner A does not pass; learner B does. Escalation is gated too, so reporting late or not at all would also fail, whatever the total: malware can spread in the meantime, and a scan can miss it. Outcome scoring alone might not have shown the difference if both paths ended with the laptop working again.
:::

## Misconception: "If they reached the good ending, they are competent"

A good ending can be reached by luck, by a recovery the scenario allowed too easily, or by trying options until something worked. And a poor ending can follow mostly sound decisions and one unlucky judgement call. If the outcome you are assessing is about **making** good decisions, score the decisions. Use the ending to tell the story, not as the only evidence.

## In practice

Teams often pilot an assessment scenario with experienced staff and new starters before using it for real. If experienced staff do not score clearly higher than novices, the scores or the options need another look. The pilot also shows whether any decision is so easy that everyone gets it right, in which case it adds length without adding information.`,
          keyTerms: [
            {
              term: "Outcome scoring",
              definition: "Scoring a scenario by which ending the learner reaches.",
            },
            {
              term: "Decision scoring",
              definition: "Giving each option a score and adding the scores along the learner's path.",
            },
            {
              term: "Critical-decision gate",
              definition: "A decision that must be answered acceptably to pass, regardless of the total score.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the scoring approach to the situation",
            prompt: "Match each assessment situation to the scoring approach that fits it best.",
            pairs: [
              [
                "A safety check that must never be skipped, however well the learner does elsewhere",
                "A critical-decision gate",
              ],
              [
                "Several options are reasonable, but experts agree one is clearly better",
                "Best, acceptable and poor option scores",
              ],
              [
                "Different paths contain different numbers of scored decisions",
                "Percentage of the maximum possible score on the learner's path",
              ],
              [
                "The aim is only to check whether learners can reach a resolution the customer accepts, by any reasonable route",
                "Outcome scoring",
              ],
            ],
            explain: "Gates protect essentials, graded option scores reflect real decisions with better and worse answers, percentages make paths of different lengths comparable, and outcome scoring fits when any reasonable route to the result is acceptable.",
          },
          check: [
            {
              type: "scenario",
              scenario: "In a care-home scenario, a learner ignores a resident's chest pain for two decisions, then calls for help just in time. The scenario reaches its best ending because help arrives quickly.",
              prompt: "What does this suggest about the scoring design?",
              options: [
                "Nothing; the learner reached the best ending in the end, so they should pass.",
                "Outcome scoring hides two poor decisions; score each decision and add a gate.",
                "The scenario should have fewer decisions so endings are clearer.",
                "The learner should be given extra marks for recovering in time.",
              ],
              answer: 1,
              feedback: [
                "The ending hides the delay, which is the most important evidence here.",
                "Correct: decision scoring reveals the delay, and a gate protects an essential safety decision.",
                "Fewer decisions would give even less evidence.",
                "Recovery deserves credit, but not enough to hide a serious delay.",
              ],
              explain: "When decisions matter, score them; use gates for safety-critical ones.",
            },
            {
              type: "single",
              prompt: "Two learners take different branches. One path has three scored decisions, the other has four. How can you compare their scores fairly?",
              options: [
                "Compare raw totals, since both learners faced the same scenario.",
                "Ignore the extra decision on the longer path.",
                "Give both learners the same score so neither path is disadvantaged.",
                "Use each learner's percentage of the maximum on their own path.",
              ],
              answer: 3,
              feedback: [
                "The four-decision path has a higher possible total, so raw totals are unfair.",
                "That throws away evidence.",
                "That removes the point of scoring.",
                "Correct: percentages put paths of different lengths on the same scale.",
              ],
              explain: "Normalise by the maximum possible on each path, or design paths to meet the same scored decisions.",
            },
          ],
          takeaways: [
            "Outcome scoring is simple but hides weak decisions; decision scoring shows them.",
            "Score every option, usually as best, acceptable or poor, agreed with experts.",
            "Use critical-decision gates for essentials, and compare paths of different lengths by percentage.",
          ],
        },
        {
          id: "decision-quality-rubrics",
          title: "Rubrics for decision quality",
          objectives: [
            "Write rubric criteria that judge the reasoning and appropriateness of decisions, not only the result",
            "Write performance-level descriptors that are observable and distinguish levels clearly",
            "Combine automatic option scores with a rubric for open responses such as justifications",
          ],
          body: `Option scores work when learners choose from a list. Many scenario assessments also ask learners to explain their choice, respond in their own words, or work through a scenario live with an assessor or facilitator. For those, you need a **rubric**: a set of criteria with descriptions of performance at each level.

Analytic and holistic rubrics, and how to write them in general, are taught in [Aligning Practice and Assessment](#/course/aligning-practice-and-assessment). This lesson focuses on what to judge when the performance is a decision.

## What decision quality looks like

A good decision is not simply one that turned out well. Psychologists use the term **outcome bias** for the habit of judging a decision by its result rather than by the information and reasoning available at the time. A rubric for decision quality guards against it by looking at the process.

Typical criteria:

| Criterion | What it looks at |
|---|---|
| Noticing | Does the learner identify the cues in the situation that matter? |
| Prioritising | Do they deal with the most urgent or important issue first? |
| Choosing | Is the action appropriate to the situation and within their role? |
| Justifying | Can they explain why, using the situation and the relevant rule or principle? |
| Communicating | Are their words suited to the person and the moment? |
| Recovering | When something goes wrong, do they notice and adjust? |

Choose the three to five criteria that matter for your outcome. Not every scenario needs all six.

## Observable descriptors

Descriptors must say what an assessor would see or read. "Shows good judgement" is not observable; two assessors will disagree about it. "Names at least two cues from the situation that affected the choice" is observable.

## Worked example: a newsroom scenario

:::example A rubric for junior reporters
A news organisation assesses junior reporters with a scenario: a post on social media claims that a local school is closing, and an editor wants a story within the hour. Learners choose actions at three decision points and write a short justification for whether to publish.

| Criterion | Strong | Developing | Not yet |
|---|---|---|---|
| Noticing | Identifies that the post is unverified and names at least two warning signs, such as a new account and no official source | Identifies that the post is unverified but names no specific warning sign | Treats the post as reliable |
| Choosing | Contacts the school or council before publishing, and tells the editor what is still unconfirmed | Contacts one source but publishes before a reply, labelling the claim as unconfirmed | Publishes the claim as fact |
| Justifying | Explains the decision using the risk of harm to families and the newsroom's verification standard | Mentions verification without linking it to this situation | Gives no reason, or only the deadline |
| Communicating | Gives the editor a clear time for an update and what will be confirmed by then | Tells the editor the story is delayed without a timescale | Does not update the editor |

The three decision points are also auto-scored. The rubric adds evidence about reasoning that option scores cannot capture: two reporters might choose the same action, one for a sound reason and one by chance.
:::

## Combining scores and rubrics

A common design is to auto-score the choices, use a rubric on short written justifications at one or two key decisions, and report both. Keep the written parts short and few: a rubric needs a human to apply it, which costs time, and every assessor should be trained on examples before marking.

## Misconception: "A good outcome proves a good decision"

A reporter who publishes an unverified claim that happens to be true got lucky; the decision was still poor. A reporter who waits for confirmation and is beaten to the story by a rival made a sound decision with a disappointing result. Rubrics that judge noticing, choosing and justifying reward the reasoning you want to see repeated, which is what makes them fairer than outcome scores alone.

## In practice

Teams usually test a rubric by having two or three assessors mark the same handful of responses independently, then discussing every disagreement. Descriptors that cause disagreement get rewritten until the assessors agree on most cases.`,
          keyTerms: [
            {
              term: "Decision-quality rubric",
              definition: "A rubric that judges how a decision was made, including noticing, choosing and justifying, not only its result.",
            },
            {
              term: "Outcome bias",
              definition: "Judging a decision by its result rather than by the information and reasoning available when it was made.",
            },
            {
              term: "Observable descriptor",
              definition: "A rubric description stated in terms an assessor can see or read, such as \"names at least two cues\".",
            },
          ],
          exercise: {
            type: "classify",
            title: "Observable or vague?",
            prompt: "Each line is a draft rubric descriptor for a scenario-based assessment. Sort it by whether two assessors could apply it consistently.",
            categories: ["Observable and specific", "Vague"],
            items: [
              {
                text: "Names at least two cues in the situation that affected the choice",
                category: "Observable and specific",
              },
              {
                text: "Escalates to the duty manager before the end of the call",
                category: "Observable and specific",
              },
              {
                text: "Explains the decision with reference to the relevant policy and the customer's circumstances",
                category: "Observable and specific",
              },
              {
                text: "Tells the customer what will happen next and when",
                category: "Observable and specific",
              },
              {
                text: "Shows good judgement",
                category: "Vague",
              },
              {
                text: "Demonstrates excellent customer focus",
                category: "Vague",
              },
              {
                text: "Has a strong understanding of the situation",
                category: "Vague",
              },
              {
                text: "Communicates appropriately",
                category: "Vague",
              },
            ],
            explain: "Observable descriptors name something an assessor can see or read, such as specific cues, actions, references or information given. Vague descriptors use words like \"good\", \"excellent\" or \"appropriately\" that each assessor interprets differently.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Two assessors mark the same justification. One gives \"Strong\" for the criterion \"Shows sound reasoning\"; the other gives \"Developing\". Both say their mark is obviously right.",
              prompt: "What is the best fix?",
              options: [
                "Average the two marks and record that as the final result.",
                "Use only one assessor in future so the marks are consistent.",
                "Rewrite the descriptors so each level states what to look for, then re-mark.",
                "Remove the criterion, since reasoning is too subjective to mark.",
              ],
              answer: 2,
              feedback: [
                "Averaging hides the problem in the descriptor.",
                "One assessor's interpretation is still unreliable.",
                "Correct: observable descriptors let assessors agree.",
                "Reasoning may be the most important thing to assess; fix the wording instead.",
              ],
              explain: "Disagreement usually means the descriptor is vague. Make each level observable and test it again.",
            },
            {
              type: "single",
              prompt: "A learner in a scenario breaks the procedure, but the problem happens to resolve itself. How should a decision-quality rubric treat this?",
              options: [
                "Judge the decision on what was known at the time, not the result.",
                "Give full marks, because the result was good for everyone involved.",
                "Ignore the decision, because in the end nothing went wrong.",
                "Give half marks as a fair compromise between the process and the result.",
              ],
              answer: 0,
              feedback: [
                "Correct: this avoids outcome bias and rewards reasoning you want repeated.",
                "That is outcome bias: judging the decision by a lucky result.",
                "The decision is exactly what the rubric is for.",
                "A compromise mark still lets the result decide the score.",
              ],
              explain: "Decision quality is judged on the process, not on whether the result happened to be good.",
            },
          ],
          takeaways: [
            "Decision-quality rubrics judge noticing, prioritising, choosing, justifying, communicating and recovering.",
            "Descriptors must be observable so that assessors agree.",
            "Combine auto-scored choices with a short rubric-marked justification at key decisions, and guard against outcome bias.",
          ],
          resources: [
            {
              title: "Rubric (academic) (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Rubric_(academic)",
              note: "Types of rubrics and how they are used",
            },
          ],
        },
        {
          id: "validity-and-the-debrief",
          title: "Validity of scenario assessment and the debrief",
          objectives: [
            "Identify threats to the validity of a scenario-based assessment, such as giveaway cues, gaming, unrealistic context and reading load",
            "Apply checks that strengthen the link between scenario scores and real performance",
            "Plan an assessment debrief that supports learning without compromising the assessment",
          ],
          body: `A scenario can look realistic and still give scores that mean very little. **Validity** asks whether the evidence supports the conclusions you draw from the scores, here, that someone who scores well will make good decisions at work. The general concept, with reliability and fairness, is covered in [Aligning Practice and Assessment](#/course/aligning-practice-and-assessment). This lesson looks at the threats that are specific to scenarios.

## Threats and checks

| Threat | What it looks like | Check or fix |
|---|---|---|
| Giveaway cues | The best option is the longest or only polite one | Blind ranking by experts; remove cues (module 4) |
| Gaming the path | Learners use the back button to try every option, or choose to please a visible meter | Assessment mode with no going back; hide state; shuffle option order where order carries no meaning |
| Shared answers | Learners pass on the "right path" to colleagues | Variation sets or several equivalent scenarios drawn at random |
| Unrealistic decisions | The scenario rewards reciting policy, not what works on the job | Base decisions on interviews and incidents; expert review |
| Reading load | Long, complex text makes the test one of reading speed or language | Plain language, short nodes, audio and text, no unnecessary time limits |
| Too little evidence | One decision decides the pass mark | Several scored decisions, across more than one situation |
| Lucky outcomes | The ending decides the score | Decision scoring and critical gates (lesson 1 of this module) |

## Evidence that scores mean something

Useful checks before relying on an assessment scenario:

- **Expert review:** practitioners agree the decisions and best options match real work.
- **Contrasting groups:** experienced staff score clearly higher than new starters.
- **Comparison with other evidence:** scores line up broadly with supervisors' observations or other assessments.
- **Option analysis:** every wrong option is chosen by someone; options nobody picks are doing no work.

## Worked example: a contact-centre certification

:::example Reviewing an assessment scenario
An online retailer certifies new contact-centre agents with a branching scenario. After three months, team leaders complain that some certified agents still handle refund disputes badly. The designer reviews the evidence.

| Finding | Threat | Change |
|---|---|---|
| The scenario allowed the back button | Gaming: learners tried options until the customer calmed down | Assessment mode removes going back; practice mode keeps it |
| The best option at two decisions quoted the policy word for word | Giveaway cue, and it rewarded reciting rather than resolving | Rewrote options in natural speech; best options now differ in approach, not wording |
| Everyone sat the same scenario | Shared answers in team chats | Three equivalent scenarios built from the same decision inventory, drawn at random |
| Agents with top scores were not those rated highest by team leaders | Weak link to real performance | Added a short justification marked with a rubric at the key decision |

After the changes, experienced agents score clearly higher than new starters, and the team leaders' concerns are investigated against scores each quarter.
:::

## The debrief after assessment

Debriefs teach, but in assessment they can also leak answers. Options:

- For low-stakes assessment, give the full debrief straight after: path, expert reasoning, next steps.
- For high-stakes assessment, give the learner their path and result at once, and the full expert reasoning after the assessment window closes, or use different scenarios for practice and for assessment.
- For live or facilitated scenarios, run a structured conversation: reactions first, then what happened, the reasoning at key decisions, comparison with the expert approach, links to real work, and one action to take away.

## Misconception: "If it looks realistic, it's valid"

Realism is necessary but not sufficient. A scenario can look exactly like the job while rewarding the wrong behaviour, being gamed with the back button, or measuring reading speed. Validity comes from the evidence: who scores well, whether wrong options are chosen, and whether scores match what happens at work.

## In practice

Many teams treat assessment scenarios as products to maintain: they review option statistics and comments after each cohort, retire scenarios whose answers have spread, and add variations from new incidents.`,
          keyTerms: [
            {
              term: "Validity",
              definition: "The degree to which evidence supports the conclusions drawn from assessment scores.",
            },
            {
              term: "Gaming",
              definition: "Reaching a good score by exploiting how the scenario works, such as retrying options, rather than by making good decisions.",
            },
            {
              term: "Contrasting groups check",
              definition: "Comparing the scores of experienced and novice practitioners to see whether the assessment separates them.",
            },
          ],
          exercise: {
            type: "order",
            title: "Run a facilitated debrief",
            prompt: "A facilitator has just run a live branching scenario with a group of new supervisors. Put the stages of the debrief in a sensible order.",
            items: [
              "Ask how participants felt during the scenario",
              "Replay what happened at each decision point",
              "Explore the group's reasoning at the key decisions",
              "Compare their choices with the expert approach and its reasons",
              "Link the scenario to situations participants face at work",
              "Ask each participant to name one thing they will do differently",
            ],
            explain: "Reactions come first so feelings do not block thinking. Then the group reconstructs what happened, explores its reasoning, compares it with the expert view, links it to real work and commits to one action.",
          },
          check: [
            {
              type: "scenario",
              scenario: "An assessment scenario's statistics show that at one decision point, 98% of learners pick the best option and nobody ever picks two of the four options.",
              prompt: "What does this most likely indicate?",
              options: [
                "The learners are very well prepared, so nothing needs changing.",
                "Giveaway cues or straw men; review the options and pilot them.",
                "The decision should be made a critical gate so it counts for more.",
                "The scenario should be made longer so that weaker learners stand out more clearly.",
              ],
              answer: 1,
              feedback: [
                "Possible, but options nobody picks are doing no work, which is worth investigating.",
                "Correct: unchosen options and near-universal success point to cues or straw men.",
                "Making it a gate does not fix weak options.",
                "Length does not address the weak decision point.",
              ],
              explain: "Options nobody chooses add no evidence. Check for giveaways and replace straw men with real mistakes.",
            },
            {
              type: "single",
              prompt: "Why might a high-stakes assessment delay the full expert debrief until the assessment window closes?",
              options: [
                "Because debriefs are not useful once an assessment is over.",
                "To save assessors from answering learners' questions during the window.",
                "To stop learners from finding the path more difficult if they retake it next time.",
                "To stop the best path spreading to learners who have not yet sat it.",
              ],
              answer: 3,
              feedback: [
                "Debriefs are valuable; the question is timing.",
                "Time is not the main reason.",
                "Delaying the debrief does not change the path's difficulty.",
                "Correct: an early full debrief can leak answers and weaken validity.",
              ],
              explain: "In high-stakes settings, delay the full reasoning or use separate practice scenarios so answers do not spread.",
            },
          ],
          takeaways: [
            "Scenario-specific threats to validity include giveaway cues, gaming, shared answers, unrealistic decisions, reading load and lucky outcomes.",
            "Check validity with expert review, contrasting groups, comparison with other evidence and option analysis.",
            "Time and structure the debrief so it teaches without leaking answers.",
          ],
          resources: [
            {
              title: "Test validity (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Test_validity",
              note: "Types of validity evidence",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A food safety scenario for kitchen staff scores only the ending. A learner skips the fridge temperature check, then later notices spoiled stock and bins it before service, reaching the \"no harm\" ending.",
            prompt: "What change would most improve the scoring?",
            options: [
              "Score each decision and make the temperature check a critical gate.",
              "Award extra marks for noticing and binning the spoiled stock.",
              "Remove the temperature check, since it did not affect the ending.",
              "Keep outcome scoring; no harm was done, so the learner passes.",
            ],
            answer: 0,
            feedback: [
              "Correct: decision scoring shows the skipped check, and a gate protects a food safety essential.",
              "Noticing deserves credit, but this alone still hides the skipped check.",
              "This removes an essential decision.",
              "The ending hides a poor decision that could cause harm next time.",
            ],
            explain: "Score decisions and protect essentials with gates; endings alone can hide poor practice.",
          },
          {
            type: "multi",
            prompt: "Which are threats to the validity of a scenario-based assessment? Select all that apply.",
            options: [
              "Learners can use the back button to try every option",
              "Each scored decision has realistic options based on interviews",
              "Long, complex text means learners with less fluent reading score lower regardless of their judgement",
              "Some learners choose a different path from the experts",
            ],
            answers: [0, 2],
            feedback: [
              "Yes: retrying lets learners game the path.",
              "No: options based on real mistakes support validity.",
              "Yes: the scores partly measure reading, not decision-making.",
              "No: learners who choose differently from experts are what the assessment is meant to detect, so this is not a threat to validity.",
            ],
            explain: "Gaming, giveaway cues and irrelevant reading load all weaken what scores mean.",
          },
          {
            type: "single",
            prompt: "Which rubric descriptor is observable?",
            options: [
              "Shows excellent judgement throughout the conversation with the client",
              "Has a good grasp of the situation and the client's needs",
              "Communicates professionally and appropriately at every stage",
              "States at least one risk to the client and the step taken to reduce it",
            ],
            answer: 3,
            feedback: [
              "\"Excellent judgement\" means different things to different assessors.",
              "A \"good grasp\" cannot be seen directly.",
              "\"Professionally\" is open to interpretation.",
              "Correct: an assessor can check whether a risk and a step are stated.",
            ],
            explain: "Observable descriptors name content an assessor can see or read.",
          },
          {
            type: "order",
            prompt: "Put these steps for checking the validity of a new assessment scenario in a sensible order.",
            items: [
              "Ask practitioners to review the decisions and rank the options blind",
              "Pilot the scenario with experienced staff and new starters",
              "Compare the two groups' scores and analyse which options were chosen",
              "Revise weak decision points and options",
              "Monitor scores against other evidence after release",
            ],
            explain: "Expert review comes before piloting; the pilot data guides revision, and monitoring continues after release.",
          },
          {
            type: "fill",
            prompt: "Judging a decision by its result, rather than by the information and reasoning available at the time, is called outcome ____.",
            accept: ["bias"],
            explain: "Outcome bias rewards lucky results and penalises sound decisions with bad luck; decision-quality rubrics guard against it.",
          },
          {
            type: "short",
            prompt: "A team leader says: \"Our assessment scenario must be valid; it looks exactly like our call centre.\" Explain what else you would need to check, with two examples.",
            modelAnswer: "Looking realistic is not enough: validity depends on evidence that scores reflect real decision-making. I would check that experienced agents score clearly higher than new starters, and that every wrong option is chosen by some learners. I would also check that learners cannot game the path with the back button and that scores broadly match team leaders' observations.",
            keyPoints: [
              "States that realism or appearance alone does not establish validity",
              "Names at least two specific checks, such as contrasting groups, option analysis, gaming or comparison with other evidence",
              "Links validity to whether scores reflect real performance",
            ],
          },
        ],
      },
    },
    {
      id: "playtesting-accessibility-review",
      title: "Playtesting, accessibility and cultural review",
      summary: "Test scenarios with practitioners and learners, make branching content accessible to everyone, review it for cultural assumptions and sensitive content, and pull the whole course together.",
      lessons: [
        {
          id: "playtesting-with-practitioners",
          title: "Playtesting with real practitioners",
          objectives: [
            "Plan a playtest with practitioners and target learners, including tasks, observation and questions",
            "Run a think-aloud playtest session without leading the participant",
            "Sort playtest findings into realism, usability and learning design issues and prioritise fixes",
          ],
          body: `However carefully you design a scenario, you cannot see it as a learner or a practitioner does. A **playtest** puts a working prototype, even a rough one in Twine or on paper, in front of real people while you watch. It is the fastest way to find out whether the scenario is believable, usable and actually practises the decision.

## Who to test with

- **Practitioners** check realism: would this happen, would anyone say this, is an option missing that people really choose, is this consequence what would actually follow?
- **Target learners** check difficulty and clarity: do they notice the cues, understand the choices and draw the right lessons?

Test with both if you can. A small number of sessions usually reveals the most serious problems; you can test again after fixing them. Include disabled learners and people from different backgrounds in the learner group, not as a separate exercise at the end.

## Think aloud

Ask participants to say what they are thinking as they read and choose: what they notice, what they are weighing, why they pick an option. This **think-aloud** approach shows you their reasoning, which you cannot see from clicks alone. Your job is to stay neutral. Do not explain, defend or hint. If they go quiet, prompt with "What are you thinking now?" Save "Why did you choose that?" and questions about realism for after they finish.

## A session plan

| Stage | What you do | Approximate time |
|---|---|---|
| Welcome | Explain that you are testing the scenario, not them; ask permission to take notes or record | 5 minutes |
| Practice | Let them try thinking aloud on a single sample screen | 2 minutes |
| Play | They work through the scenario thinking aloud; you observe and note | 15 to 25 minutes |
| Replay | Go back through key decisions: why that choice, what else they considered | 10 minutes |
| Realism check | For practitioners: would this happen, is anything missing, is any line wrong | 10 minutes |
| Close | Thank them and ask what they would change first | 3 minutes |

## Logging findings

| ID | Node | What happened | Type | Severity | Fix |
|---|---|---|---|---|---|
| 1 | start | Both practitioners said no supervisor would leave the playground to find a teacher | Realism | High | Replace the option with "radio the office", which supervisors actually do |
| 2 | dispute | Two learners did not notice the child holding his wrist | Learning design | High | Move the detail into dialogue: "He pushed me and now my wrist hurts" |

Classify each finding: **realism** (wrong details, missing options, implausible consequences), **usability** (navigation, buttons, layout), **learning design** (missed cues, unclear feedback, wrong lessons drawn) or **accessibility**. Fix high-severity findings first.

## Worked example: playground supervisors

:::example Playtesting a primary school scenario
A primary school trust is building a scenario for lunchtime supervisors handling a playground dispute. The designer runs five sessions: two experienced supervisors and three new ones.

The experienced supervisors flag that the scenario has no option to separate the children first, which is what they always do, and that children in a dispute say "he started it", not "I wish to report an incident". The new supervisors show something different: two of three miss the child holding his wrist, which is the cue that changes the decision; one does not realise the "Why did this happen?" link exists. The designer adds the missing option, rewrites the children's lines, moves the injury into speech and makes the coaching link a clearly labelled button.
:::

## Misconception: "Stakeholder sign-off is a playtest"

Reading a script in a meeting is a review, not a playtest. Stakeholders already know the answers and the intent, and they read every word. Learners skim, miss details and choose under uncertainty. Only watching someone play shows you that. A related trap is asking testers "Did you like it?" Opinions are polite and vague. Observed behaviour, what they noticed, missed and chose, is the evidence.

## In practice

Designers usually playtest at least twice: a rough prototype to test the decisions and realism, then a near-final build to test usability and accessibility. Short remote sessions with screen sharing work well, as long as participants can use their own assistive technology.`,
          keyTerms: [
            {
              term: "Playtest",
              definition: "A session in which real users work through a scenario prototype while the designer observes.",
            },
            {
              term: "Think-aloud",
              definition: "A method in which participants say what they are thinking as they use a product or work through a task.",
            },
            {
              term: "Findings log",
              definition: "A table recording each playtest finding, where it occurred, its type, severity and the planned fix.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Classify the playtest findings",
            prompt: "Each finding comes from playtests of a scenario for new bank branch staff. Sort it by type.",
            categories: ["Realism", "Usability", "Learning design"],
            items: [
              {
                text: "A practitioner says no customer would bring a passport to pay in a cheque",
                category: "Realism",
              },
              {
                text: "Two practitioners say the most common real mistake is missing from the options",
                category: "Realism",
              },
              {
                text: "A practitioner says the manager's reaction is far harsher than any manager would be",
                category: "Realism",
              },
              {
                text: "A learner cannot find the button to continue after the consequence screen",
                category: "Usability",
              },
              {
                text: "On a small laptop, the fourth option is hidden below the fold and nobody scrolls to it",
                category: "Usability",
              },
              {
                text: "Learners click the character's photo, expecting it to do something",
                category: "Usability",
              },
              {
                text: "Three learners miss the customer's mention of \"the man on the phone\", which is the key cue",
                category: "Learning design",
              },
              {
                text: "After a poor ending, a learner concludes the lesson is \"never help older customers\"",
                category: "Learning design",
              },
              {
                text: "Learners read the coaching note but conclude the wrong rule from it",
                category: "Learning design",
              },
            ],
            explain: "Realism findings concern whether the situation, options and consequences match the job. Usability findings concern navigation and layout. Learning design findings concern whether learners notice the cues and draw the right lessons.",
          },
          check: [
            {
              type: "scenario",
              scenario: "During a think-aloud session, a learner hesitates at a decision and says, \"I'm not sure what she means by that.\" The designer immediately explains what the character meant.",
              prompt: "What is the main problem with the designer's response?",
              options: [
                "The designer should have explained it more clearly and earlier.",
                "Nothing; helping the learner keeps the session moving and keeps the atmosphere friendly.",
                "The designer should have ended the session and fixed the wording.",
                "It hides the confusion the test should reveal; stay neutral.",
              ],
              answer: 3,
              feedback: [
                "Any explanation, however clear, changes what you observe.",
                "Moving on quickly loses the finding.",
                "Confusion is a finding to note, not a reason to stop.",
                "Correct: the confusion is the data; explaining it away loses it.",
              ],
              explain: "In a think-aloud, stay neutral and record confusion; it shows what to fix.",
            },
            {
              type: "single",
              prompt: "Why test with practitioners as well as target learners?",
              options: [
                "Practitioners finish faster, so you can run more sessions.",
                "They can judge whether the situations match real work.",
                "Their choices show which option new learners should find easiest.",
                "Practitioners do not need to be observed while they play.",
              ],
              answer: 1,
              feedback: [
                "Speed is not the reason.",
                "Correct: practitioners check realism; learners check clarity and difficulty.",
                "How hard new learners find it is learnt by testing with new learners, not practitioners.",
                "Observation is just as important with practitioners.",
              ],
              explain: "Each group catches different problems: practitioners find realism issues, learners find clarity and learning issues.",
            },
          ],
          takeaways: [
            "Playtest prototypes with practitioners (for realism) and target learners (for clarity and difficulty).",
            "Use think-aloud and stay neutral; confusion is a finding, not something to fix in the session.",
            "Log findings by type and severity, and fix the most serious first.",
          ],
          resources: [
            {
              title: "Think aloud protocol (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Think_aloud_protocol",
              note: "Background on the think-aloud method",
            },
            {
              title: "Thinking Aloud: The #1 Usability Tool (Nielsen Norman Group)",
              url: "https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/",
              note: "Practical guidance on running think-aloud sessions",
            },
          ],
        },
        {
          id: "accessible-branching",
          title: "Accessible branching scenarios",
          objectives: [
            "Identify accessibility barriers common in branching scenarios, including mouse-only choices, unlabelled options, colour-only state and timed decisions",
            "Specify text alternatives for scenario visuals and captions and transcripts for audio and video",
            "Apply UDL principles so learners can revisit content, control pace and review their path",
          ],
          body: `Branching scenarios combine text, images, audio, choices and changing screens, which gives barriers many places to hide. An inaccessible scenario does not just inconvenience some learners: it can stop them reaching the decisions at all, or make their scores reflect the interface rather than their judgement.

## Common barriers and fixes

| Barrier | Who it affects | Fix | WCAG 2.2 reference |
|---|---|---|---|
| Choices work only with a mouse, such as clickable areas on an image | Keyboard and switch users | Make every choice a real button or link that works from the keyboard, with a visible focus indicator | 2.1.1 Keyboard |
| Choices labelled "Option A" or shown as images of speech bubbles | Screen reader users | Give each choice the actual words as its label | 1.1.1 Non-text Content; 4.1.2 Name, Role, Value |
| A character's reaction shown only through a facial expression | Blind learners, some neurodivergent learners | Describe the reaction in text: "He folds his arms and looks away" | 1.1.1 Non-text Content |
| Dialogue only in audio or video | Deaf and hard of hearing learners, anyone without sound | Captions and a transcript | 1.2.1 Audio-only and Video-only (Prerecorded); 1.2.2 Captions (Prerecorded) |
| A trust meter shown only by colour | Learners with colour vision deficiencies | Add a text label and value | 1.4.1 Use of Color |
| "You have 10 seconds to decide" | Screen reader users, learners who read slowly or need more processing time | Let learners turn off or extend the timer | 2.2.1 Timing Adjustable |
| Drag the response onto the customer | Learners who cannot drag | Offer a single click or tap alternative | 2.5.7 Dragging Movements |
| A new screen loads but focus stays at the bottom of the old one | Keyboard and screen reader users | Move focus to the new node's heading | 2.4.3 Focus Order |

A simple, robust node structure helps everyone: a heading for the moment, the situation as text, any image with a text alternative, then the choices as a list of buttons.

## Timed decisions

Time pressure is sometimes part of the real decision. Even then, a timer can measure reading speed or how quickly someone can use assistive technology, rather than judgement. Offer an untimed mode, or let learners practise untimed before a timed version, and make sure scores in assessment do not depend on how fast a screen reader can read.

## Universal Design for Learning

CAST's **UDL guidelines** ask for multiple means of engagement, representation, and action and expression. In scenarios, that means:

- **Let learners revisit.** Provide a way to re-read the previous screen or see a history of the path so far.
- **Offer more than one format.** Text plus optional audio, so learners can choose.
- **Let learners control pace.** No automatic advance; a clear "Continue" button.
- **Let learners review and replay.** A path summary in the debrief, and a replay option.

## Worked example: auditing a café scenario

:::example Five fixes from a keyboard and screen reader check
A café chain's scenario for baristas covers a customer asking whether a cake contains nuts. The designer tests the prototype using only the keyboard, then with a screen reader.

1. The customer's worried expression is only in the illustration. **Fix:** add "She frowns and holds her son's hand a little tighter" to the text, and alt text to the image.
2. The choices are speech bubbles on the illustration that cannot be reached with the Tab key. **Fix:** a list of buttons below the image, each labelled with the full line.
3. A 15-second timer appears at decision 2. **Fix:** remove it; the real pressure is the queue, shown in the text.
4. A "calm" meter goes from green to red. **Fix:** add "Customer: anxious" as text.
5. After each choice, the screen reader keeps reading from the old position. **Fix:** move focus to the heading of the new node.
:::

## Misconception: "Accessibility means making a separate text-only version"

Separate versions tend to fall out of date and offer a lesser experience. Most barriers in scenarios are fixed by building one version well: real buttons, text alternatives, captions, colour plus text, no forced timers. Build accessibility in from the first prototype, and test it in every playtest.

## In practice

Teams typically run a keyboard-only check and a screen reader check on each build, and include disabled learners in playtests. When choosing an authoring tool, check how its branching features handle keyboard access and focus before committing to it.`,
          keyTerms: [
            {
              term: "Text alternative",
              definition: "Text that conveys the same information as an image or other non-text content.",
            },
            {
              term: "Keyboard accessible",
              definition: "Operable entirely from the keyboard, without needing a mouse or other pointer.",
            },
            {
              term: "Universal Design for Learning (UDL)",
              definition: "CAST's framework for designing learning with multiple means of engagement, representation, and action and expression.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the barrier to the fix",
            prompt: "Each barrier was found in a branching scenario prototype. Match it to the fix that removes it.",
            pairs: [
              [
                "Choices are clickable regions on an illustration and cannot be reached with the Tab key",
                "Present choices as buttons labelled with the full words",
              ],
              [
                "A character's anger is shown only in her facial expression",
                "Describe the reaction in the text and give the image a text alternative",
              ],
              [
                "A risk meter changes from green to red",
                "Add a text label stating the current level",
              ],
              [
                "Learners must decide within 10 seconds",
                "Let learners turn off or extend the timer",
              ],
              [
                "Learners cannot remember what the customer said two screens ago",
                "Provide a way to revisit earlier screens or view the path so far",
              ],
            ],
            explain: "Keyboard access needs real, labelled buttons. Visual information needs a text equivalent. Colour needs a text label. Timers must be adjustable. Letting learners revisit earlier content supports memory and processing, in line with UDL.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A screen reader user completes a branching scenario but scores poorly. In the playtest replay, you notice that after each choice the screen reader continued from the bottom of the old screen, so she often missed the consequence text.",
              prompt: "What does this tell you, and what is the fix?",
              options: [
                "Her judgement is weak; the score is accurate, so no change to the scenario is needed.",
                "The scenario should be removed from the course until it is rebuilt.",
                "The interface caused it; move focus to each new node's heading and re-test.",
                "Give screen reader users a separate quiz on the same topic instead.",
              ],
              answer: 2,
              feedback: [
                "The evidence points to the interface, not her judgement.",
                "The fix is straightforward; removal is unnecessary.",
                "Correct: a focus problem made her miss consequences, which undermines both learning and validity.",
                "A separate quiz gives her a lesser experience and different evidence.",
              ],
              explain: "Accessibility barriers distort scores as well as experience. Fix focus management so every learner meets every consequence.",
            },
            {
              type: "multi",
              prompt: "Which design choices support UDL in a branching scenario? Select all that apply.",
              options: [
                "Hiding the debrief until learners reach the best ending",
                "Automatic advance to the next screen after five seconds",
                "Text with optional audio narration",
                "A history panel showing the path so far",
              ],
              answers: [2, 3],
              feedback: [
                "No: every learner needs the debrief; hiding it behind the best ending removes support from those who need it most.",
                "No: automatic advance removes control of pace.",
                "Yes: more than one means of representation.",
                "Yes: it lets learners revisit and review.",
              ],
              explain: "UDL in scenarios means letting learners revisit, choose formats, control pace and replay.",
            },
          ],
          takeaways: [
            "Make every choice a keyboard-accessible button labelled with its full words, and manage focus when nodes change.",
            "Provide text alternatives, captions, transcripts and text labels for anything shown only visually, by sound or by colour.",
            "Avoid forced timers, and let learners revisit, control pace and replay.",
          ],
          resources: [
            {
              title: "Understanding Success Criterion 2.1.1: Keyboard (W3C)",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html",
              note: "Keyboard operability requirements",
            },
            {
              title: "Understanding Success Criterion 2.2.1: Timing Adjustable (W3C)",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html",
              note: "Requirements for time limits",
            },
            {
              title: "Understanding Success Criterion 1.4.1: Use of Color (W3C)",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html",
              note: "Why colour cannot be the only way information is shown",
            },
            {
              title: "Images Tutorial (W3C WAI)",
              url: "https://www.w3.org/WAI/tutorials/images/",
              note: "How to write text alternatives for images",
            },
          ],
        },
        {
          id: "cultural-sensitivity-review",
          title: "Cultural and sensitivity review",
          objectives: [
            "Plan a sensitivity review of a scenario's characters, language, situations and consequences",
            "Identify cultural assumptions about politeness, names, roles and settings that may not hold for all learners",
            "Decide how to handle distressing content with content notes, choice and support",
          ],
          body: `Scenarios portray people, workplaces and norms of behaviour. That is their strength, and it is also where unexamined assumptions slip in. What counts as polite, assertive or respectful varies between cultures, regions, organisations and even teams. A scenario that rewards one way of speaking up may quietly penalise learners whose own norms differ, and a scenario about a painful subject can affect learners who have lived through it.

## What to review

| Area | Questions to ask |
|---|---|
| Characters | Does the cast list show patterns by gender, age, ethnicity, disability or class? Who is sympathetic, who is difficult, who is the expert? |
| Names | Are names realistic for the setting, spelled correctly and, for audio, pronounced correctly? |
| Norms of behaviour | Is the "best" option based on the organisation's real standard, or on the writer's own cultural habits about directness, eye contact, first names or humour? |
| Language | Are there idioms, slang, sporting metaphors or local references that will confuse some learners? |
| Settings | Does the scenario assume particular family structures, religious practices, diets or holidays? |
| Consequences | Who bears the consequences in the story? Is harm shown in proportion, without gratuitous detail? |
| Distressing content | Does the scenario cover topics such as bereavement, abuse, harassment, self-harm or discrimination? How are learners prepared and supported? |

## Who reviews

Ask people from the communities represented and from the learner population, including staff networks where they exist. Some organisations pay professional sensitivity readers. Avoid asking one person to speak for a whole group, and give reviewers the script, the prototype and the purpose of the scenario, so they can judge the content in context.

## Distressing content

Difficult situations are often exactly what learners need to practise. The aim is not to remove them, but to handle them well:

- Add a short **content note** before the scenario saying what it covers.
- Offer **choice** where possible: an alternative activity that meets the same outcome, or the option to pause.
- Keep detail to what the decision needs.
- Point to **support**, such as an employee assistance programme or a named contact, in the debrief.

## Worked example: speaking up in an engineering firm

:::example A review that changed the best option
An international engineering firm builds a scenario on speaking up about a safety concern in a design review. It will be used in offices in several countries. In the draft, the best option is to interrupt the senior engineer mid-presentation to raise the concern.

Reviewers from several offices point out that, in their teams, interrupting a senior colleague in front of a client would be seen as a serious breach of respect, and that people there raise concerns in other ways that work. They also note that the firm's own policy says concerns must be raised "before the design is approved", not "immediately in the meeting".

The designer revises the decision. Three routes now score as acceptable or best: raising it in the meeting at a natural pause, speaking to the senior engineer privately straight after, or using the confidential reporting line before approval. The poor options are the ones that let the design be approved without the concern being raised at all. The debrief explains that **the essential behaviour is raising the concern before approval**, and that the route can fit the team.

The reviewers also flag a sporting idiom, "drop the ball", in the dialogue, which is replaced with plain wording.
:::

## Misconception: "Sensitivity review means removing anything uncomfortable"

Sanitised scenarios fail learners: they practise easy situations and meet hard ones for the first time at work. A sensitivity review asks whether difficult content is accurate, respectful, necessary for the decision and supported, not whether it is comfortable. Equally, it is not a box to tick at the end. Problems found after recording and building are expensive to fix, so review the decision inventory, cast list and script before production.

## In practice

Teams often keep a review log alongside the playtest findings: each comment, the decision made and the reason. Where the team decides to keep something a reviewer questioned, the log records why, which helps if the question comes up again after launch.`,
          keyTerms: [
            {
              term: "Sensitivity review",
              definition: "A review of characters, language, situations and consequences for stereotypes, cultural assumptions and unnecessary harm.",
            },
            {
              term: "Content note",
              definition: "A short notice before content that tells learners what difficult topics it covers.",
            },
            {
              term: "Cultural assumption",
              definition: "A belief about how people behave or what is normal that holds in some groups but not others.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Run a sensitivity review on a scenario",
            prompt: `Choose a scenario: one you are writing for the capstone, one you have used at work, or one of the worked examples in this course. Using the review table from this lesson:

1. Review it against each area: characters, names, norms of behaviour, language, settings, consequences and distressing content.
2. Record at least four findings, each with the area, what you noticed and why it might matter for some learners.
3. For each finding, say what you would change, or why you would keep it.
4. Say who you would ask to review it, and what you would give them.`,
            guidance: `A strong answer:

- **Covers every area** in the table, saying "no issue found" where that is true, rather than skipping areas.
- **Findings are specific**, quoting the line, name or option concerned, not general comments such as "could be more diverse".
- **Norms of behaviour** are checked against the organisation's real standard: the answer asks whether the best option reflects that standard or the writer's own habits.
- **Changes keep the decision intact.** Difficult content is kept where the decision needs it, with a content note, choice and support, rather than removed.
- **Keep decisions are reasoned**, explaining why a questioned element stays.
- **Reviewers** include people from the communities represented and the learner population, without asking one person to speak for a whole group, and they receive the script, prototype and purpose.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A scenario about supporting a bereaved colleague is flagged by a reviewer as \"upsetting\". A stakeholder suggests replacing it with a scenario about a colleague who is moving house.",
              prompt: "What is the best response?",
              options: [
                "Replace it; upsetting content should never appear in workplace training.",
                "Keep it unchanged; learners need to cope with difficult situations.",
                "Remove the decision and turn the scenario into a reading instead.",
                "Keep it, with a content note, an alternative activity and support details.",
              ],
              answer: 3,
              feedback: [
                "Removing it leaves learners unprepared for a real, important situation.",
                "Ignoring the concern risks harm and does not respect learners' experiences.",
                "A reading removes the practice the scenario exists to give.",
                "Correct: keep necessary difficult content, but prepare and support learners.",
              ],
              explain: "Sensitivity review handles difficult content well rather than removing it.",
            },
            {
              type: "single",
              prompt: "A scenario rewards making strong eye contact and using the customer's first name. What should a cultural review check first?",
              options: [
                "Whether they are the organisation's real standard or the writer's habit",
                "Whether the illustrations show the eye contact clearly enough to copy",
                "Whether learners from every office picked that option in testing",
                "Whether learners enjoyed practising the conversation",
              ],
              answer: 0,
              feedback: [
                "Correct: politeness norms differ, so the best option must rest on the real standard, not habit.",
                "Illustrations are secondary to whether the behaviour is right.",
                "Test scores show what people picked, not whether the rewarded behaviour is the right standard.",
                "Enjoyment does not reveal cultural assumptions.",
              ],
              explain: "Check whether \"best\" behaviours reflect the organisation's real standard and its customers' expectations.",
            },
          ],
          takeaways: [
            "Review characters, names, norms, language, settings, consequences and distressing content.",
            "Base \"best\" behaviours on the organisation's real standard, and accept more than one route where the essential behaviour is the same.",
            "Handle difficult content with content notes, choice and support rather than removing it, and review before production.",
          ],
          resources: [
            {
              title: "Universal Design for Learning Guidelines (CAST)",
              url: "https://udlguidelines.cast.org/",
              note: "Guidance on engagement, including relevance and minimising threats",
            },
          ],
        },
        {
          id: "course-review",
          title: "Course review and next steps",
          objectives: [
            "Summarise the main ideas of each module in your own words",
            "Assess your own readiness using the revision checklist",
            "Select the next course in the track that fits your next design task",
          ],
          body: `You have worked through the whole process of designing scenario-based learning, from deciding whether a scenario is worth building to testing it with the people it is for. This lesson pulls it together.

## Module by module

- **Why scenarios.** Scenarios ask learners to make a practitioner's decision in a realistic situation and see what happens. Use them for decisions that depend on context and judgement, and use job aids, demonstrations or non-training fixes elsewhere.
- **Finding the decisions.** Experts' tacit knowledge comes out through stories, not general questions. The critical incident technique collects real, specific incidents of effective and ineffective action. The decision inventory records decisions, mistakes, motives, consequences and expert moves.
- **Scenario structures.** Mini-scenarios and variation sets suit one-moment decisions; linear scenarios suit independent decisions in sequence; branching suits decisions whose effects build up. Consequence-driven feedback shows before it tells.
- **Characters, dialogue and options.** Characters need goals and pressures, not stereotypes. Dialogue should sound like people talking. Options must be plausible mistakes with believable motives and no giveaway cues.
- **Branching architecture.** Map nodes and edges before scripting. Control branch explosion with convergence, depth limits, foldback, detours and early exits. Use state to carry earlier choices forward, a few endings based on the whole path, and a debrief centred on reasoning.
- **Scenario-based assessment.** Score decisions as well as outcomes, protect essentials with critical gates, judge reasoning with observable rubrics, and check validity with evidence, not appearance.
- **Playtesting, accessibility and cultural review.** Watch practitioners and learners play; make every choice accessible; review norms, language and difficult content with the people affected.

## Revision checklist

| I can… | Where it was taught |
|---|---|
| Tell a decision in context from a recall question | Practising decisions, not recalling information |
| Decide whether a need calls for a scenario | When scenarios fit and when they don't |
| Name and review the parts of a scenario | The anatomy of a scenario |
| Interview experts for tacit knowledge | Interviewing experts for tacit knowledge |
| Run a critical incident interview | The critical incident technique |
| Build and rank a decision inventory | Collecting mistakes and their consequences |
| Write mini-scenarios and variation sets | One-question mini-scenarios |
| Choose between linear and branching structures | Linear and branching scenarios |
| Write consequence-driven feedback | Consequence-driven feedback: show, don't tell |
| Write believable, respectful characters | Writing believable, respectful characters |
| Write natural dialogue and speech options | Writing realistic dialogue |
| Write plausible options without giveaways | Writing plausible options |
| Map a scenario as nodes and edges | Flowcharting nodes and edges |
| Keep branching under control | Controlling branch explosion |
| Use state, endings and debriefs | Tracking state, endings and debriefs |
| Score paths, outcomes and critical decisions | Scoring paths and outcomes |
| Write a decision-quality rubric | Rubrics for decision quality |
| Check validity and plan an assessment debrief | Validity of scenario assessment and the debrief |
| Plan and run a playtest | Playtesting with real practitioners |
| Make branching content accessible | Accessible branching scenarios |
| Run a cultural and sensitivity review | Cultural and sensitivity review |

## Worked example: one decision through the whole process

:::example From interview to playtest
A housing charity's advice line wants new advisers to handle callers facing eviction.

1. **Fit:** the right response depends on the caller's situation, mistakes are costly, and real practice is risky. A scenario fits; the list of local services goes in a job aid.
2. **Decisions:** critical incident interviews reveal a recurring mistake: advisers reassure callers that "nothing will happen yet" without checking the dates on their notice.
3. **Structure:** a branching scenario, because an early reassurance changes how the caller responds when the dates turn out to matter.
4. **Writing:** the caller, Mr Kowalski, is frightened and embarrassed, not "difficult". Options are lines advisers really say.
5. **Architecture:** three decisions, a trust variable and convergence at "the caller reads out the notice". Twelve nodes in all.
6. **Assessment:** checking the notice dates is a critical gate; a short justification is marked with a rubric.
7. **Testing:** two experienced advisers check realism, three new advisers play it, and a screen reader check fixes the focus order.
:::

## Misconception: "A good scenario is finished when it launches"

Scenarios age. Policies change, new mistakes appear, answers spread between colleagues. Treat a scenario like any other product: collect option statistics and comments, add variations from new incidents, and revisit the decision inventory each year.

## Three ideas to keep

1. **Practise real decisions, built from real mistakes.**
2. **Show consequences before explaining them, and keep the structure as small as the learning allows.**
3. **Test with the people it is for, and make it work for all of them.**

## Where to go next

- [Blended Learning Journeys](#/course/blended-learning-journeys), to place scenarios within a journey of live and online learning, for example as practice before a facilitated debrief.
- [Curriculum Mapping Studio](#/course/curriculum-mapping-studio), to see where scenario-based practice and assessment sit across a whole programme.
- [Instructional Quality Reviews](#/course/instructional-quality-reviews), to review scenarios, and whole courses, against quality rubrics.
- [Create a Complete Mini Course](#/course/create-a-complete-mini-course), to build a full course that can include a scenario like the one in your capstone.`,
          keyTerms: [
            {
              term: "Revision checklist",
              definition: "A list of \"I can…\" statements for checking your own readiness, linked to where each was taught.",
            },
            {
              term: "Scenario maintenance",
              definition: "Reviewing and updating a live scenario as policies change, new mistakes appear and answers spread.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each problem to the tool that fixes it",
            prompt: "Each problem comes from a real scenario project. Match it to the tool from this course that addresses it best.",
            pairs: [
              [
                "An expert's interview produced only a list of policies",
                "Ask for specific incidents, cues and what happened next",
              ],
              [
                "Every learner picks the best option because it is the only polite one",
                "Rewrite distractors as courteous, real mistakes of similar length",
              ],
              [
                "A four-level branching plan has grown to over a hundred nodes",
                "Add convergence points, foldback and a node budget",
              ],
              [
                "Paths rejoin and the customer reacts the same whatever came before",
                "Track a state variable and vary the convergence node",
              ],
              [
                "A learner reached the best ending after skipping a safety check",
                "Score each decision and add a critical-decision gate",
              ],
              [
                "A screen reader user keeps missing the consequence text",
                "Move focus to the new node's heading after each choice",
              ],
            ],
            explain: "Story-based questions surface tacit knowledge; plausible distractors remove giveaways; convergence and budgets control growth; state gives convergence a memory; decision scoring and gates stop lucky endings hiding poor decisions; focus management makes consequences reachable for everyone.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Six months after launch, a scenario's statistics show that nearly every learner now takes the best path first time, and team leaders mention a shared document listing the \"right answers\".",
              prompt: "What is the best response?",
              options: [
                "Celebrate: the scenario has clearly succeeded in teaching the decisions.",
                "Remove the scenario from the course now that the answers are known.",
                "Build new variations, draw them at random, review statistics.",
                "Add a timer so learners have less time to look up the answers.",
              ],
              answer: 2,
              feedback: [
                "The scores now reflect a shared document, not judgement.",
                "The decisions still matter; the scenario needs refreshing, not removing.",
                "Correct: variations restore the practice and the validity of the scores.",
                "A timer creates accessibility problems and does not stop answers spreading.",
              ],
              explain: "Scenarios need maintenance: new variations, random selection and regular review keep them working.",
            },
            {
              type: "single",
              prompt: "Your next task is to plan where scenarios, live sessions and online study fit in a twelve-week programme for new managers. Which course should you take next?",
              options: [
                "Microlearning Production",
                "Blended Learning Journeys",
                "Writing Measurable Learning Outcomes",
                "Instructional Quality Reviews",
              ],
              answer: 1,
              feedback: [
                "Microlearning focuses on short single-objective units, not a whole blended journey.",
                "Correct: it covers allocating learning across live and online modes and designing the journey.",
                "You already write outcomes; the new task is the blend.",
                "It covers judging and testing learning products, not planning the mix of a programme.",
              ],
              explain: "Blended Learning Journeys covers combining modes, including where scenarios and debriefs fit.",
            },
          ],
          takeaways: [
            "Build scenarios from real decisions and real mistakes, gathered from experts and incidents.",
            "Choose the smallest structure that practises the decision, show consequences first, and score decisions, not only endings.",
            "Test with practitioners and learners, make every scenario accessible, review it for cultural fit, and maintain it after launch.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "In a think-aloud playtest, a participant asks you, \"Is this the right answer?\" What should you say?",
            options: [
              "\"Yes, that's the best option. Well spotted, keep going.\"",
              "\"I can't say during the session. What are you thinking?\"",
              "\"Let me explain how the scenario works first, then you can decide.\"",
              "\"Most people get this one wrong, so take your time.\"",
            ],
            answer: 1,
            feedback: [
              "Confirming answers changes the participant's behaviour and loses the finding.",
              "Correct: stay neutral and redirect to their thinking.",
              "Explaining hides the confusion the playtest should reveal.",
              "This hints and adds pressure.",
            ],
            explain: "Neutral facilitation keeps the observation honest; confusion and uncertainty are findings.",
          },
          {
            type: "multi",
            prompt: "Which changes make a branching scenario more accessible? Select all that apply.",
            options: [
              "Letting learners turn off a decision timer",
              "Adding a text label to a colour-coded risk meter",
              "Showing a character's reaction only in an illustration",
              "Labelling each choice button with the full words of the option",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: adjustable timing removes a barrier for many learners.",
              "Yes: information is no longer conveyed by colour alone.",
              "No: the reaction must also be in text.",
              "Yes: screen reader users hear the real choice.",
            ],
            explain: "Labelled buttons, text labels and adjustable timing remove barriers; visual-only information creates them.",
          },
          {
            type: "scenario",
            scenario: "A scenario for a global retailer's store managers rewards the option \"Address the employee by first name and make a light joke to ease the tension\". Reviewers in some regions say this would undermine the manager's authority with their teams.",
            prompt: "What is the best revision?",
            options: [
              "Remove all dialogue from the option so it no longer suggests a joke.",
              "Keep it; the scenario was written at head office, which sets the standard.",
              "Delete the scenario for those regions and write a separate one later.",
              "Check the real standard and accept other respectful ways of easing tension.",
            ],
            answer: 3,
            feedback: [
              "Removing the words removes the practice of what to say.",
              "Head office norms are not automatically the standard for every team.",
              "The decision still matters in those regions.",
              "Correct: separate the essential behaviour from culturally specific ways of showing it.",
            ],
            explain: "Base the best option on the real standard, and accept culturally appropriate routes to the same essential behaviour.",
          },
          {
            type: "order",
            prompt: "Put these stages of a playtest session in order.",
            items: [
              "Welcome the participant and explain you are testing the scenario, not them",
              "Let them practise thinking aloud on a sample screen",
              "Observe as they play the scenario thinking aloud",
              "Replay key decisions and ask why they chose as they did",
              "Ask practitioners whether the situations and options are realistic",
            ],
            explain: "Set the participant at ease, practise thinking aloud, observe without interrupting, then ask questions about choices and realism afterwards.",
          },
          {
            type: "fill",
            prompt: "A short notice before a scenario telling learners which difficult topics it covers is called a content ____.",
            accept: ["note", "warning", "notice", "advisory"],
            explain: "Content notes prepare learners for difficult material and, with choice and support, make it safer to include.",
          },
          {
            type: "short",
            prompt: "A colleague says: \"We'll check accessibility and cultural fit once the scenario is built.\" Explain two reasons to do these earlier.",
            modelAnswer: "Problems found after building are much more expensive to fix: recorded audio, illustrations and branching logic may all need rework. Many issues come from early decisions, such as a best option based on the writer's cultural habits, choices designed as image hotspots or a forced timer, and are easiest to fix in the decision inventory, script and first prototype. Testing early also lets disabled learners and reviewers from different backgrounds shape the scenario rather than just approve it.",
            keyPoints: [
              "Notes that late fixes are more costly, for example rework of audio, images or logic",
              "Identifies that many issues originate in early design decisions",
              "Mentions involving disabled learners or diverse reviewers early",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "A branching scenario for Northgate Homes' repairs line",
    brief: `**Northgate Homes** is a fictional housing association that rents homes to tenants across a large city. Its contact centre takes repair reports by phone and web chat. New contact-centre advisers complete a two-week induction, then take calls with a buddy.

The repairs manager, Folasade Adebayo, and the customer experience lead, Rhys Pritchard, are worried about one kind of call: **tenants reporting damp and mould**. Complaint reviews show a pattern. Some advisers tell tenants the problem is "just condensation" and suggest opening windows, without logging a repair or booking an inspection. Some do not ask who lives in the home, so households with babies, older people or people with breathing conditions are not flagged for a faster inspection. Some tenants who are behind on their rent say they felt judged and stopped reporting problems at all. Advisers say these calls are hard: tenants are often frustrated after earlier reports, the call-handling target is tight, and the line between advice and dismissal is not always clear.

Folasade and Rhys want a **branching scenario** that new advisers complete in their induction, about 15 minutes long, and that can also be used as part of the advisers' sign-off assessment.

Your job is to design, script, prototype and playtest it. You will produce:

1. A **design document**: the need analysis and format decision, target decisions and measurable outcomes, the decision inventory, and the structure rationale.
2. A **flowchart and node table**, including state variables and a node budget.
3. The **full script**: characters, dialogue, options, consequences, coaching notes, endings and debrief.
4. A **playable prototype**, in Twine or any tool you can share that can hold a state variable. A linked slide deck can work only if you simulate state with a duplicate slide for each state value.
5. A **scoring approach and decision-quality rubric** for the assessment version.
6. **Playtest notes from at least two practitioners**, plus an accessibility check, a sensitivity review and a revision log.

Northgate's policy, which you may rely on, says: every report of damp or mould is logged as a repair; an inspection is booked within the standard timescale, or sooner for households flagged as vulnerable; advisers may give ventilation advice but never instead of logging the repair; and repairs are never refused or delayed because of rent arrears. Where you need other facts about Northgate, state your assumption in the design document rather than inventing it as fact.

If you cannot reach anyone with housing or contact-centre experience for interviews and playtests, you may adapt the setting to a comparable advice or service line where you can reach real practitioners. Keep the same kinds of decision, and record the substitution.`,
    requirements: [
      "A design document that justifies a branching scenario for this need, states two to four measurable outcomes, and records which parts of the need are better met by a job aid or a non-training fix",
      "A decision inventory of at least five decisions, each with a common mistake, why it tempts advisers, its consequence and the expert move, built from at least two interviews or critical incident accounts",
      "A flowchart and node table of no more than 25 nodes, with at least one convergence point, at least one state variable, three or more endings and no dead ends or broken links",
      "A full script in which every speaking character has a sketch, every option is written as the words an adviser would say, and every option has a consequence shown before any coaching",
      "A playable prototype that works from start to every ending using only the keyboard, with choices labelled in full and no information conveyed by colour alone",
      "A scoring approach with best, acceptable and poor option scores, at least one critical-decision gate, and a decision-quality rubric of three to five criteria with observable descriptors",
      "Playtest notes from at least two practitioners, an accessibility check, a sensitivity review and a revision log of at least eight changes with reasons",
    ],
    milestones: [
      {
        id: "analyse-and-interview",
        title: "Analyse the need and interview practitioners",
        description: "About 180 minutes, including two interviews of up to an hour each. Check the fit of a scenario against the brief and decide what belongs in a job aid or outside training. Then interview at least two practitioners using story-based questions or the critical incident technique, collecting both effective and ineffective incidents.",
        checks: [
          "A format-fit table lists each part of the need with the chosen response and a one-sentence reason",
          "Interview notes contain at least four specific incidents, each with situation, action and result",
          "At least one incident describes effective practice and shows an expert move",
        ],
      },
      {
        id: "inventory-and-outcomes",
        title: "Build the decision inventory and outcomes",
        description: "About 60 minutes. Turn your notes into a decision inventory, rate each decision for frequency and impact, choose the decisions the scenario will practise, and write a measurable outcome for each.",
        checks: [
          "Every inventory row has a decision, mistake, motive, consequence, expert move and source",
          "The chosen decisions are justified by their frequency and impact ratings",
          "Each outcome uses an observable verb and a realistic condition",
        ],
      },
      {
        id: "design-structure",
        title: "Design the branching structure",
        description: "About 75 minutes. Sketch the nodes and edges, apply convergence points and a node budget, define your state variables and how they change, and record everything in a node table. Plan the endings and which state values lead to each.",
        checks: [
          "The node table lists every node's ID, type, content summary and choices with their next node",
          "The scenario stays within 25 nodes and every path has three to five decisions, unless it ends in an early exit",
          "Each state variable has a starting value and the choices that change it, and endings are linked to state values",
        ],
      },
      {
        id: "write-script",
        title: "Write the script",
        description: "About 180 minutes. Write character sketches, then the full script: dialogue, options as speech, consequences for every option, short coaching notes where needed, the endings and a debrief that replays the path and explains the expert reasoning.",
        checks: [
          "No option can be eliminated because of its length, tone or course keywords",
          "Every option shows a proportionate in-story consequence before any coaching",
          "The debrief includes the learner's path, the expert view, a reflection question and a pointer to the job aid",
        ],
      },
      {
        id: "build-prototype",
        title: "Build the playable prototype",
        description: "About 120 minutes. Build the scenario in Twine or another tool you can share, then check every path, run your structure check for dead ends and broken links, and test the whole prototype using only the keyboard. If you are new to Twine, start from the six-passage example in module 5.",
        checks: [
          "Every ending can be reached from the start, and no node leaves the player stuck",
          "All choices are reachable and usable from the keyboard and are labelled with their full words",
          "Any visual information, such as a mood indicator, also appears as text",
        ],
      },
      {
        id: "score-and-rubric",
        title: "Design the scoring and rubric",
        description: "About 90 minutes. Score every option, choose your critical-decision gate, decide how to compare paths of different lengths, and write a decision-quality rubric for a short justification at one key decision. Then run the Blind ranking and Rubric consistency test cases, which each need another person.",
        checks: [
          "Every option has a score of best, acceptable or poor, agreed with or checked by a practitioner",
          "The critical gate protects a decision required by Northgate's policy, such as logging the repair",
          "Every rubric descriptor states something an assessor can see or read",
        ],
      },
      {
        id: "playtest-and-revise",
        title: "Playtest, review and revise",
        description: "About 225 minutes, including two playtests of 45 to 55 minutes each and the sensitivity review. Run think-aloud playtests with at least two practitioners, and ideally one person new to the role. Carry out a sensitivity review of characters, norms and language. Log every finding by type and severity, fix the most serious and record each change in a revision log.",
        checks: [
          "Playtest notes record what each participant noticed, missed and chose, not only their opinions",
          "The sensitivity review covers characters, names, norms, language, settings, consequences and distressing content",
          "The revision log lists at least eight changes, each linked to a finding and a reason",
        ],
      },
    ],
    testCases: [
      {
        name: "Structure check",
        steps: "Run every node through your findDeadEnds function, or check each by hand, and confirm that every choice's next node exists in the node table.",
        expected: "No dead ends and no broken links; every node without choices is marked as an ending.",
      },
      {
        name: "Recall test",
        steps: "For each decision point, ask a colleague whether they could choose the best option without reading the situation.",
        expected: "No decision point can be answered correctly without the details of the situation.",
      },
      {
        name: "Blind ranking",
        steps: "Give a practitioner each decision point without your scores and ask them to rank the options from best to worst.",
        expected: "Their best and worst options match yours; any disagreement is logged and resolved with the practitioner.",
      },
      {
        name: "Keyboard and screen reader run",
        steps: "Play from the start to each ending using only the keyboard, then once with a screen reader.",
        expected: "Every choice can be reached and activated, focus or reading starts at each new node, or the limitation and its workaround are recorded as a known issue; no information depends on colour, images or sound alone.",
      },
      {
        name: "Critical gate check",
        steps: "Play a path that reaches a good ending but skips logging the repair, and work out the score.",
        expected: "The path does not pass, whatever its total, because the critical decision was missed.",
      },
      {
        name: "Rubric consistency",
        steps: "Ask a colleague to mark three sample justifications with your rubric while you mark them separately.",
        expected: "You agree on most criteria, and any descriptor that caused disagreement is rewritten.",
      },
    ],
    rubric: [
      {
        criterion: "Decisions grounded in real practice",
        levels: {
          excellent: "Every decision, mistake and consequence traces to a recorded interview or incident; the format-fit analysis is clear and honest about what training cannot fix.",
          proficient: "Most decisions trace to interviews or incidents; one or two rest on assumption, stated as such.",
          developing: "Decisions come mainly from policy or the designer's guesses, and the scenario partly tests recall.",
        },
      },
      {
        criterion: "Structure and scope",
        levels: {
          excellent: "The structure stays within budget through deliberate convergence, foldback or early exits; state carries earlier choices forward and drives distinct endings.",
          proficient: "The structure is within budget and works, but state has little visible effect or one branch is unnecessary.",
          developing: "The structure exceeds the budget, has dead ends or broken links, or choices make no visible difference.",
        },
      },
      {
        criterion: "Characters, dialogue and options",
        levels: {
          excellent: "Characters have goals and pressures without stereotypes; dialogue reads naturally aloud; every wrong option is a plausible, courteous mistake, and no option has a giveaway cue.",
          proficient: "Writing is mostly natural and respectful; one or two options are weak or slightly cued.",
          developing: "Characters are flat or caricatured, dialogue is stilted, or options can be eliminated without reading the situation.",
        },
      },
      {
        criterion: "Feedback and debrief",
        levels: {
          excellent: "Every option shows a proportionate consequence before brief coaching; the debrief replays the path, explains expert reasoning and links to the job aid.",
          proficient: "Consequences are shown for most options; the debrief explains reasoning but is generic in places.",
          developing: "Feedback mainly tells the learner right or wrong, and the debrief is a score or a summary of policy.",
        },
      },
      {
        criterion: "Assessment design",
        levels: {
          excellent: "Option scores are agreed with practitioners, the critical gate protects an essential policy decision, paths are compared fairly, and rubric descriptors are observable and tested.",
          proficient: "Scoring and gate are sound; the rubric has one or two vague descriptors or has not been tested.",
          developing: "Scoring relies on the ending alone, has no gate, or the rubric is vague.",
        },
      },
      {
        criterion: "Testing, accessibility and review",
        levels: {
          excellent: "Playtests record observed behaviour from at least two practitioners; accessibility and sensitivity findings are fixed; the revision log shows substantial, reasoned improvement.",
          proficient: "Playtests and reviews are complete, but some findings are opinions or some fixes are minor.",
          developing: "Testing is partial or limited to the designer, accessibility or sensitivity review is missing, or few changes are recorded.",
        },
      },
    ],
    estimatedMinutes: 930,
    stretch: [
      "Write a variation set of three mini-scenarios on the vulnerability decision, for spaced practice in the weeks after induction",
      "Extend your findDeadEnds function to also report choices whose next node does not exist, and run it on your scenario",
      "Build a second, equivalent version of the scenario from the same decision inventory so the assessment can draw one at random",
      "Run the scenario as a facilitated group session with new advisers and write up how the live debrief went",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A finance director asks for a branching scenario so that managers learn the new expense limits: £25 for meals and £120 a night for hotels. Managers already approve expenses using a form that shows the limits.",
        prompt: "What should you recommend?",
        options: [
          "A branching scenario in which managers approve or reject expense claims",
          "A recall quiz on the limits, repeated every quarter until every manager passes it",
          "Put the limits on the form and a job aid; keep scenarios for judgement",
          "A short video explaining why the limits were set at those amounts",
        ],
        answer: 2,
        feedback: [
          "Remembering two numbers needs no scenario, and the form can show them.",
          "Managers do not need to memorise numbers they can see when approving.",
          "Correct: look-up information belongs in the tool and a job aid; scenarios are for judgement.",
          "A video explains the reasons but does not help managers apply the limits.",
        ],
        explain: "Scenarios are for decisions that need judgement in context. Information people can look up belongs in a job aid or the tool itself.",
      },
      {
        type: "single",
        prompt: "Which test best shows whether a draft item practises a decision rather than recall?",
        options: [
          "Whether the item includes a named character and a setting",
          "Whether it could be answered without reading the situation",
          "Whether the item has four options of similar length",
          "Whether the item includes an image of the workplace",
        ],
        answer: 1,
        feedback: [
          "Names can be decoration on a recall question.",
          "Correct: if the situation does not affect the answer, the item tests recall.",
          "The number and length of options say nothing about whether the item needs the situation.",
          "Images add context but do not create a decision.",
        ],
        explain: "In a real decision item, the details of the situation change the best answer.",
      },
      {
        type: "scenario",
        scenario: "A designer has collected fifteen critical incidents from hospital porters, all describing mistakes. She now needs to write the best option and the debrief for each decision.",
        prompt: "What is missing from her data?",
        options: [
          "Incidents of effective practice, showing the expert move",
          "More incidents of mistakes, to cover every possible error",
          "The porters' opinions about what the course should cover",
          "A quiz on the hospital's policies to check their knowledge",
        ],
        answer: 0,
        feedback: [
          "Correct: effective incidents show what good looks like.",
          "More mistakes add options but still no model of good practice.",
          "Opinions do not show what was done in real situations.",
          "Policy recall does not reveal the expert move.",
        ],
        explain: "The critical incident technique collects effective and ineffective incidents; both are needed.",
      },
      {
        type: "order",
        prompt: "Put these steps from finding decisions to writing options in order.",
        items: [
          "Interview practitioners and collect critical incidents",
          "Record decisions, mistakes, motives, consequences and expert moves in a decision inventory",
          "Rank the decisions by frequency and impact",
          "Write measurable outcomes for the chosen decisions",
          "Write options from the recorded mistakes and expert moves",
        ],
        explain: "Raw material comes first, then the inventory, then prioritising, then outcomes, and finally options built from the inventory.",
      },
      {
        type: "scenario",
        scenario: "In a scenario for debt advisers, the client becomes more or less open depending on how the adviser opens the conversation, and that affects whether he later reveals a second debt.",
        prompt: "Which structure fits this need?",
        options: [
          "A variation set of mini-scenarios on opening conversations",
          "A linear scenario with the same decisions in the same order",
          "A single mini-scenario about the moment he reveals the second debt",
          "Branching, with state carrying the opening forward",
        ],
        answer: 3,
        feedback: [
          "Separate items cannot show one choice affecting a later one.",
          "In a linear scenario the opening would not change what follows.",
          "One item misses the build-up that makes the decision hard.",
          "Correct: early choices change later situations, which is what branching and state are for.",
        ],
        explain: "When early choices change what happens later and that effect is what must be learned, branching earns its cost.",
      },
      {
        type: "scenario",
        scenario: "A scenario for restaurant staff gives this feedback after a weak option: \"Incorrect. Always check allergy information with the kitchen before answering.\"",
        prompt: "Which revision applies consequence-driven feedback?",
        options: [
          "\"Wrong answer. Please try again, and think about what the customer told you.\"",
          "\"Remember the allergy policy: check ingredients with the kitchen first.\"",
          "\"Ten minutes later, her partner waves you over: 'She says her lips feel tingly.'\" Then brief coaching.",
          "\"Incorrect, and in a real restaurant you would probably be dismissed for this.\"",
        ],
        answer: 2,
        feedback: [
          "This is a verdict with no consequence or reasoning.",
          "This restates the rule rather than showing a result.",
          "Correct: it shows a proportionate in-story result before the coaching.",
          "This is telling feedback plus an exaggerated threat.",
        ],
        explain: "Consequence-driven feedback shows what happens in the story first, then adds brief coaching where needed.",
      },
      {
        type: "scenario",
        scenario: "At a decision point for new supervisors, one option reads: \"Use the SBI feedback model to describe the situation, behaviour and impact.\" The others are short lines of speech.",
        prompt: "What is the problem with this option?",
        options: [
          "It is too short compared with the other options at that point.",
          "It names a course model, so learners can spot the keyword; write it as speech.",
          "It should be marked as a poor option, because models are too formal.",
          "There is no problem; naming the model reminds learners of it.",
        ],
        answer: 1,
        feedback: [
          "Length is not the issue here.",
          "Correct: course keywords are a giveaway cue, and a strategy label is not speech.",
          "The approach may be the best; the wording is the problem.",
          "Reminding learners of the model gives them the answer without practising the skill.",
        ],
        explain: "Options should be written as natural speech without course keywords that reveal the answer.",
      },
      {
        type: "multi",
        prompt: "A character draft reads: \"Old Mr Jenkins, a grumpy pensioner who can't use computers and moans about everything.\" Which problems does it have? Select all that apply.",
        options: [
          "It links negative traits to age, which is a stereotype",
          "It reduces him to one exaggerated trait, which is a caricature",
          "It includes a name",
          "It gives him no goal or pressure to explain his behaviour",
        ],
        answers: [0, 1, 3],
        feedback: [
          "Yes: it attaches negative traits to older people as a group.",
          "Yes: \"moans about everything\" makes him a cartoon.",
          "No: names are needed; this one is not the problem.",
          "Yes: without a reason, the learner has nothing to understand or respond to.",
        ],
        explain: "Characters need goals and pressures, and must not be built on group stereotypes or single exaggerated traits.",
      },
      {
        type: "fill",
        prompt: "A scenario has two decision points on every path, each with four options, and every option opens its own new branch. How many different endings does it have? ____",
        accept: ["16", "sixteen"],
        explain: "Four options at each of two levels gives 4 × 4 = 16 endings, from 1 + 4 + 16 = 21 nodes.",
      },
      {
        type: "scenario",
        scenario: "To control branch explosion, a designer makes every path rejoin at \"the patient's daughter arrives\". Playtesters complain that the daughter reacts the same way whatever they did earlier.",
        prompt: "What is the best fix that keeps the convergence point?",
        options: [
          "Remove the convergence point and give every path its own daughter scene.",
          "Add more options to the earlier decisions so that paths feel more varied.",
          "Cut the earlier decisions so that there is nothing for her to react to.",
          "Track a state variable such as trust and vary her reaction and the ending.",
        ],
        answer: 3,
        feedback: [
          "That brings back the branch explosion the designer was avoiding.",
          "More options add nodes, but she would still react the same way to all of them.",
          "That removes practice rather than fixing the problem.",
          "Correct: state lets one node reflect different histories.",
        ],
        explain: "State variables give convergence points a memory without adding branches.",
      },
      {
        type: "scenario",
        scenario: "In an assessment scenario for warehouse team leaders, two learners both score 7 out of 10. One of them let a forklift operator without a valid licence carry on working to meet a deadline.",
        prompt: "How should the scoring handle this?",
        options: [
          "Make the licence check a critical gate, so that learner fails.",
          "Both pass, because their totals are equal and the scoring treats them the same.",
          "Take marks off that learner's total and keep the same pass mark.",
          "Score only the ending in future, since that is what matters most.",
        ],
        answer: 0,
        feedback: [
          "Correct: a safety-critical decision should be protected by a gate.",
          "Equal totals can hide a safety-critical failure.",
          "Strong scores elsewhere can still outweigh a deduction, so an unsafe decision could still pass.",
          "Ending-only scoring would hide even more.",
        ],
        explain: "Critical-decision gates stop totals from hiding failures on essential decisions.",
      },
      {
        type: "single",
        prompt: "Which finding would most strongly suggest that an assessment scenario's scores reflect real decision-making?",
        options: [
          "Learners say the scenario looks exactly like their own workplace",
          "Every learner passes on their first attempt",
          "Experienced practitioners score clearly higher than new starters",
          "The scenario takes the planned 15 minutes to complete",
        ],
        answer: 2,
        feedback: [
          "Looking realistic is not evidence that scores mean anything.",
          "Universal passing may mean the scenario is too easy or gamed.",
          "Correct: a contrasting groups check is evidence that the scores separate skill levels.",
          "Duration says nothing about validity.",
        ],
        explain: "Validity needs evidence, such as experienced practitioners outscoring novices.",
      },
      {
        type: "scenario",
        scenario: "An accessibility check of a scenario finds that choices are made by dragging a speech bubble onto the customer, and that each decision has a 20-second countdown.",
        prompt: "What changes should you make?",
        options: [
          "Keep the dragging but make the bubbles larger and easier to grab.",
          "Offer a separate text-only version for learners who ask for it.",
          "Make the countdown shorter so the scenario feels more like the pressure of real work.",
          "Use labelled buttons instead of dragging, and let learners turn off the timer.",
        ],
        answer: 3,
        feedback: [
          "Larger targets still require dragging.",
          "Separate versions tend to fall behind and give a lesser experience.",
          "A shorter timer makes the barrier worse.",
          "Correct: this removes both barriers in the main version.",
        ],
        explain: "Dragging needs a single-pointer alternative and timers must be adjustable; fix the main version rather than making a separate one.",
      },
      {
        type: "scenario",
        scenario: "A scenario for a multinational team rewards the option \"Disagree with the director openly in the meeting\". Reviewers from several offices say that in their teams, concerns are usually raised privately straight after, and that this works.",
        prompt: "What is the best response from a sensitivity review?",
        options: [
          "Keep the option as the only best answer, because it is the head office norm.",
          "Remove the decision from the scenario, since norms differ too much.",
          "Reward raising it before the decision, by any route.",
          "Make every option equally correct to avoid offending anyone.",
        ],
        answer: 2,
        feedback: [
          "One office's habit is not necessarily the organisation's standard.",
          "The decision still matters; only the route varies.",
          "Correct: separate the essential behaviour from culturally specific ways of doing it.",
          "Some options, such as not raising the concern at all, are still poor.",
        ],
        explain: "Base the best option on the essential behaviour and the real standard, and accept culturally appropriate routes to it.",
      },
      {
        type: "scenario",
        scenario: "A trainee pharmacy assistant hands over a medicine without asking about the customer's other medicines. By chance there is no interaction. Their written justification says only that the customer was in a hurry.",
        prompt: "How should a decision-quality rubric judge this?",
        options: [
          "Rate the choice well, since no harm followed the handover.",
          "Rate noticing and justifying as poor, whatever the result.",
          "Leave it unrated, since luck makes the decision impossible to judge.",
          "Rate it by how satisfied the customer was when they left.",
        ],
        answer: 1,
        feedback: [
          "A lucky result does not make the decision sound.",
          "Correct: the check was missed and the reason ignores the risk, so the good result changes nothing.",
          "The action and the justification can both be judged, even when the result was luck.",
          "Satisfaction does not show what the assistant noticed or why they acted.",
        ],
        explain: "Judge the decision on what was noticed, chosen and justified at the time, not on how it turned out.",
      },
      {
        type: "scenario",
        scenario: "In a think-aloud playtest, a practitioner reads past the cue that should change their choice and then picks a weaker option.",
        prompt: "What should you do?",
        options: [
          "Stop them, point out the cue, and let them choose again.",
          "Discard the session, since practitioners should not miss cues.",
          "Note it, stay neutral, and ask afterwards what they noticed.",
          "Reward the weaker option too, since an expert chose it.",
        ],
        answer: 2,
        feedback: [
          "Pointing it out changes what you observe and hides the problem.",
          "A missed cue is evidence about the scenario, not a spoiled session.",
          "Correct: the miss is a finding, and asking afterwards helps you see why it happened.",
          "One expert choosing it does not make it a good option; first find out why the cue was missed.",
        ],
        explain: "Record the miss without helping, then find out why: the cue may be buried, or the scenario may not match how the work looks.",
      },
    ],
  },
};
