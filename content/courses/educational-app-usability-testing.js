export default {
  id: "educational-app-usability-testing",
  code: "DFA-0787",
  track: "Educational Technology",
  version: 1,
  status: "published",
  title: "Educational App Usability Testing",
  subtitle: "Plan, run and report ethical usability studies of learning tools",
  summary: "Learn to test educational apps with learners, teachers and parents: plan ethical studies, write fair tasks, run sessions, compute SUS and task metrics in code, and turn findings into prioritised fixes.",
  description: `Educational apps fail in ways that ordinary product testing misses. A child cannot find the "next" button, a teacher loses ten minutes of a forty-minute lesson to logins on shared tablets, or an interface is so smooth that learners finish every activity without learning anything. Usability research in education has to cope with several user groups, young participants who need extra protection, and classrooms with tight time and bandwidth limits.

This course takes you through a complete study. You will separate usability from learning effectiveness, handle consent, assent and safeguarding, choose methods and sample sizes honestly, write non-leading task scenarios and a moderator guide, and run sessions that stay neutral and kind when a participant gets stuck.

Then you will measure. You will write JavaScript that scores the System Usability Scale, summarises task success, and computes means and confidence intervals that tell the truth about small samples. You will also code a ranking of findings by frequency and impact. These exercises ask you to write JavaScript; if you are not a programmer, you can still complete the course by attempting each one, then reading and running its solution, and [JavaScript Fundamentals](#/course/javascript-fundamentals) teaches what you need to write them yourself. The final module covers accessible test sessions, reporting, highlight clips and retesting. In the capstone you plan, run (or carefully simulate) and report a study of an educational app or prototype. All the learner data in this course is synthetic.`,
  school: "education",
  level: "intermediate",
  audience: "Designers, developers, teachers and researchers who build or choose educational apps and want to test them with real users safely and rigorously.",
  updated: "2026-12",
  tags: [
    "usability testing",
    "ux research",
    "edtech",
    "research ethics",
    "informed consent",
    "think-aloud",
    "system usability scale",
    "task success",
    "confidence intervals",
    "severity ratings",
    "affinity mapping",
    "accessibility",
  ],
  skills: [
    "Plan an educational usability study with research questions, methods and participant criteria",
    "Apply consent, assent, safeguarding and data minimisation when testing with learners",
    "Write realistic, non-leading task scenarios, a test script and a moderator guide",
    "Facilitate think-aloud sessions neutrally and respond well when participants struggle",
    "Compute SUS scores, task metrics and confidence intervals in JavaScript",
    "Synthesise observations into severity-rated, prioritised findings and a report that leads to fixes",
  ],
  objectives: [
    "Distinguish usability problems from learning-effectiveness problems and design studies that address the right one",
    "Design an ethical study plan that covers informed consent, child assent, the right to withdraw, safeguarding and data minimisation",
    "Choose between moderated, unmoderated, remote, in-person, inspection and comparative methods, and justify a sample size",
    "Write task scenarios, a test script and a moderator guide, and improve them through a pilot session",
    "Calculate task success, time on task, SEQ and SUS results with honest confidence intervals for small samples",
    "Evaluate findings using affinity mapping, coding, severity ratings and frequency-by-impact prioritisation",
    "Produce a findings report with recommendations, a fix-tracking plan and a retest",
  ],
  prerequisites: {
    courses: ["digital-classroom-accessibility"],
    knowledge: [
      "Familiarity with using apps or websites, ideally including at least one educational app",
      "Able to write short JavaScript functions using arrays, objects, loops and array methods (JavaScript Fundamentals covers this); the UI/UX Fundamentals course is a helpful companion",
    ],
  },
  resources: [
    {
      title: "Why You Only Need to Test with 5 Users (NN/g)",
      url: "https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/",
      note: "Jakob Nielsen's 2000 article on the five-user model and iterative testing",
    },
    {
      title: "How Many Participants for Quantitative Usability Studies (NN/g)",
      url: "https://www.nngroup.com/articles/summary-quant-sample-sizes/",
      note: "Budiu and Moran's summary of sample sizes for metrics",
    },
    {
      title: "Severity Ratings for Usability Problems (NN/g)",
      url: "https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/",
      note: "The 0 to 4 severity scale and the factors behind it",
    },
    {
      title: "Thinking Aloud: The #1 Usability Tool (NN/g)",
      url: "https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/",
      note: "Benefits and pitfalls of the think-aloud method",
    },
    {
      title: "Evaluate Interface Learnability with Cognitive Walkthroughs (NN/g)",
      url: "https://www.nngroup.com/articles/cognitive-walkthroughs/",
      note: "The four walkthrough questions and when to use the method",
    },
    {
      title: "Beyond NPS: SUS, NASA-TLX, and the Single Ease Question (NN/g)",
      url: "https://www.nngroup.com/articles/measuring-perceived-usability/",
      note: "When to use post-task and post-test questionnaires",
    },
    {
      title: "BERA Ethical Guidelines for Educational Research, fifth edition (2024)",
      url: "https://www.bera.ac.uk/publication/ethical-guidelines-for-educational-research-fifth-edition-2024-online",
      note: "Consent, assent, withdrawal, incentives and privacy in educational research",
    },
    {
      title: "Involving Users in Evaluating Web Accessibility (W3C WAI)",
      url: "https://www.w3.org/WAI/test-evaluate/involving-users/",
      note: "Including disabled people and assistive-technology users in evaluation",
    },
    {
      title: "System usability scale (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/System_usability_scale",
      note: "The ten SUS items, history and scoring formula",
    },
  ],
  glossary: [
    {
      term: "Usability",
      definition: "How well specified users can achieve specified goals with effectiveness, efficiency and satisfaction in a specified context of use.",
    },
    {
      term: "Learning effectiveness",
      definition: "Whether using a tool actually helps learners gain the intended knowledge or skill, measured with learning outcomes rather than ease of use.",
    },
    {
      term: "Informed consent",
      definition: "A participant's voluntary agreement to take part, given after they understand the purpose, activities, risks and how their data will be used.",
    },
    {
      term: "Assent",
      definition: "A child's own agreement to take part, sought alongside the consent of a parent or carer, and respected if the child says no.",
    },
    {
      term: "Gatekeeper",
      definition: "A person or institution, such as a head teacher, who controls access to participants and must approve research first.",
    },
    {
      term: "Safeguarding",
      definition: "The policies and practices that protect children and vulnerable people from harm during research and everyday school life.",
    },
    {
      term: "Data minimisation",
      definition: "Collecting and keeping only the personal data you need for a stated purpose.",
    },
    {
      term: "Pseudonymisation",
      definition: "Replacing direct identifiers such as names with codes, so data cannot be linked to a person without separately held information.",
    },
    {
      term: "Moderated test",
      definition: "A usability session in which a facilitator is present, in person or remotely, to give tasks and ask follow-up questions.",
    },
    {
      term: "Think-aloud protocol",
      definition: "A method in which participants say what they are thinking while they use a product.",
    },
    {
      term: "Heuristic evaluation",
      definition: "An inspection method in which evaluators check an interface against a set of usability principles.",
    },
    {
      term: "Cognitive walkthrough",
      definition: "An inspection method that steps through a task from a new user's point of view, asking four questions at each step.",
    },
    {
      term: "Task scenario",
      definition: "A short, realistic description of a goal that a participant tries to achieve in a usability session, written without revealing how to do it.",
    },
    {
      term: "Pilot session",
      definition: "A trial run of a study used to find problems with the tasks, script, timing and equipment before real sessions.",
    },
    {
      term: "Task success rate",
      definition: "The proportion of participants who complete a task, sometimes reported with levels such as partial success.",
    },
    {
      term: "Single Ease Question (SEQ)",
      definition: "A seven-point rating of how easy or difficult a task was, asked immediately after each task.",
    },
    {
      term: "System Usability Scale (SUS)",
      definition: "A ten-item questionnaire, created by John Brooke in 1986, that produces a 0 to 100 score of perceived usability.",
    },
    {
      term: "Confidence interval",
      definition: "A range of values that is likely to contain the true population value, given the sample and a chosen confidence level.",
    },
    {
      term: "Affinity mapping",
      definition: "Grouping individual observations by similarity to reveal patterns and themes.",
    },
    {
      term: "Severity rating",
      definition: "A judgement of how serious a usability problem is, often on Nielsen's 0 to 4 scale.",
    },
    {
      term: "Highlight clip",
      definition: "A short recording excerpt that shows a finding, used in reports only within the limits of participants' consent.",
    },
  ],
  modules: [
    {
      id: "edtech-ux-foundations",
      title: "Why educational UX research is different",
      summary: "Multiple user groups, the gap between usability and learning, and the classroom constraints that shape every study.",
      lessons: [
        {
          id: "who-uses-educational-apps",
          title: "Who uses an educational app",
          objectives: [
            "Identify the main user groups of an educational app and the tasks each group brings",
            "Explain why learners of different ages need separate consideration",
            "Explain why one user group cannot speak for another in research",
          ],
          body: `Most consumer apps have one kind of user who also chooses the product. Educational apps rarely work like that. A school or district buys the tool, an administrator sets it up, a teacher assigns work in it, learners use it, and parents or carers see the results at home. Each of these people has different goals, skills, devices and time pressures. A study that tests only one group can declare an app "easy to use" while it fails everyone else.

## The main user groups

| Group | Typical goals | What makes their use hard |
|---|---|---|
| Learners | Start an activity, understand instructions, get feedback, finish | Reading level, motor control, attention, unfamiliar vocabulary |
| Teachers | Set up classes, assign work, see who is stuck, review results | Very little time, a room full of pupils, many other tools |
| Administrators | Create accounts, sync rosters, manage permissions and data | Bulk operations, error recovery, integration with other systems |
| Parents and carers | Sign up, help at home, understand progress | Unfamiliar school jargon, shared family devices, different languages |
| Support staff | Help individual pupils, adapt activities | Need to act quickly without full teacher permissions |

These groups do not just differ in skill. They differ in **context**. A teacher uses the app while managing thirty people. A parent uses it on a phone at 9 pm. An administrator uses it once a term for a bulk import and has forgotten everything since last time.

## Learners are not one group

"Learner" covers a huge range. A six-year-old who is still learning to read needs spoken or pictorial instructions and large touch targets. A ten-year-old reads well but may interpret words very literally. A fifteen-year-old is fluent with apps but quick to abandon anything that feels childish. An adult returning to education may be anxious about technology and reluctant to explore. Each of these groups would find different problems in the same interface, so a study plan should name the age band and reading level of its learner participants rather than saying "students".

:::example Mapping tasks for a synthetic app
Imagine **SpellQuest** (a synthetic spelling app for ages 7 to 9). Before planning any test, the team writes one key task per group:

- **Learner (age 7 to 9):** Log in on a shared class tablet and finish today's spelling practice.
- **Teacher:** Assign a word list to one group in the class and check after the lesson who did not finish.
- **Administrator:** Import 240 pupils from the school's information system at the start of term.
- **Parent or carer:** See this week's spelling words at home on a phone.

Each task suggests different participants, settings and success criteria. The learner task must be tested on the real shared tablets. The administrator task needs a realistic roster file, not a list of three names.
:::

## Why one group cannot speak for another

It is tempting to ask teachers what children find hard, because teachers are easier to recruit and know their classes well. Teachers' views are valuable, but they are **predictions**, not observations. Adults often overestimate how well children read on-screen text and underestimate how hard it is for a small hand to drag an item precisely. The reverse is also true: a pupil cannot tell you whether the class report helps a teacher plan the next lesson.

:::warning Common mistake
Testing an educational app only with the people who are easiest to reach, such as colleagues or teachers, and then reporting that "users" found it easy. Name the group you actually tested and say clearly which groups you did not test.
:::

## Real-world application

When you plan a study, write a short **user group map**: each group, one or two critical tasks, the setting where those tasks happen, and how you would know the task succeeded. Then decide which groups this round of testing will cover. A first round might focus on learners and teachers, with administrators and parents in a later round. The map makes that choice deliberate and visible to everyone reading your plan.

The map also shows where groups depend on each other. If the teacher cannot assign work, learners never see it, so a severe teacher problem can block every learner task. Those dependencies matter when you prioritise findings later in the course.`,
          keyTerms: [
            {
              term: "User group",
              definition: "A set of users who share goals, context and abilities, such as teachers or learners aged 7 to 9.",
            },
            {
              term: "Context of use",
              definition: "The people, tasks, equipment and physical and social environment in which a product is used.",
            },
            {
              term: "User group map",
              definition: "A planning table listing each user group, its critical tasks, its setting and its success criteria.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each user group to a critical task",
            prompt: "For a synthetic primary maths app, match each user group to the task that best represents its critical use of the app.",
            pairs: [
              [
                "Learner aged 6 who is still learning to read",
                "Start today's counting game from spoken instructions",
              ],
              [
                "Class teacher",
                "See which pupils were stuck on the same question during the lesson",
              ],
              [
                "School administrator",
                "Import all pupils and classes at the start of the school year",
              ],
              ["Parent or carer", "Check this week's progress on a phone at home"],
              [
                "Teaching assistant",
                "Turn on extra hints for one pupil without changing the whole class",
              ],
            ],
            explain: "Each group has a different goal and context. A good study plan names these tasks explicitly, because each one may need different participants, devices and settings to test realistically.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A team tests a reading app with six teachers. Every teacher completes every learner activity quickly and says children will love it. The team reports that the app is easy for its users.",
              prompt: "What is the main problem with this conclusion?",
              options: [
                "Teachers' success predicts little about how young children will manage",
                "Teachers are too experienced with apps to give useful usability feedback",
                "Six teachers is enough for problem-finding, but they should each have tested on a different device model",
                "The team should have used a questionnaire instead of watching the tasks",
              ],
              answer: 0,
              feedback: [
                "Correct: teachers are adults with different reading, motor and app skills. Their success tells you little about learners.",
                "Teachers are an essential user group with their own tasks. They just cannot stand in for learners.",
                "Device variety matters, but the main issue is who was tested, not on which device.",
                "Observation is a strength here. The problem is that the wrong group was observed for learner tasks.",
              ],
              explain: "Results only generalise to the user group you tested. Teachers' performance on learner tasks is a prediction about children, not evidence.",
            },
          ],
          takeaways: [
            "Educational apps have several user groups, often with the buyer, the main user and the person who sees results all different.",
            "Learners vary hugely by age, reading level and experience, so name the age band you are testing.",
            "One group's opinions about another group are predictions, not observations.",
            "A user group map makes the choice of who to test in each round deliberate and visible.",
          ],
        },
        {
          id: "usability-versus-learning",
          title: "Usability is not learning effectiveness",
          objectives: [
            "Distinguish usability questions from learning-effectiveness questions",
            "Explain how an easy interface can still teach nothing",
            "Separate interface friction from intended learning challenge when planning tasks",
          ],
          body: `A common definition of usability, from the international standard ISO 9241-11, is how well specified users can achieve specified goals with effectiveness, efficiency and satisfaction in a specified context of use. That definition works well for booking a train ticket: the goal is the ticket, and less effort is always better. Educational apps break this assumption. Their real goal is not that the learner finishes the activity but that the learner **learns** something, and learning often needs effort.

## Two different questions

A usability question asks whether people can operate the tool. A learning-effectiveness question asks whether using the tool changes what people know or can do.

| Usability question | Learning-effectiveness question |
|---|---|
| Can learners find and start today's activity? | Do learners spell more words correctly a week later? |
| Do learners understand how to enter a fraction? | Do learners understand equivalent fractions after the unit? |
| Can teachers see who is stuck during the lesson? | Do the teacher's interventions improve pupils' results? |
| Is the feedback message noticed and read? | Does the feedback change the learner's next attempt? |

Usability testing with five or ten participants answers the left column well. It cannot answer the right column, which needs learning measures such as pre- and post-tests, delayed retention checks and usually much larger samples, often with a comparison group. A usability study that reports "learners loved it and finished quickly" has said nothing about learning.

## An easy interface can teach nothing

Interfaces can become easy by removing the very effort that produces learning. A quiz that highlights the correct option when the learner hesitates will score brilliantly on task success and satisfaction. So will a maths game that lets learners keep tapping until the right answer appears. Both are smooth to use, and learners may learn very little from either.

Researchers call some kinds of effort **desirable difficulties**, a term from the psychologist Robert Bjork: challenges such as retrieving an answer from memory, which feel harder in the moment but improve long-term learning. Cognitive load theory makes a related distinction. **Intrinsic** load comes from the material itself, such as the difficulty of fractions. **Extraneous** load comes from how it is presented, such as a confusing input widget. Good educational design reduces extraneous load and keeps the productive intrinsic challenge.

:::key The core rule
Remove friction from the interface, not from the learning. A usability study should find and reduce extraneous load, and leave the intended challenge alone.
:::

:::example Separating friction from challenge
A synthetic fractions app asks learners to add 1/3 and 1/4. In a pilot session, Amara (synthetic, age 10) gets the answer wrong. Was that a usability problem or a learning problem?

The facilitator looks closer. Amara had worked out 7/12 correctly, but the input box only accepted one digit in the denominator, so it showed "7/1". That is a **usability** problem: the widget got in the way of a correct answer. A second learner, Ben (synthetic), typed "2/7", adding numerators and denominators. That is a **learning** issue: the interface worked, and Ben showed a known misconception.

To keep these apart, the team changes its plan. For usability tasks, it uses fraction questions learners can already answer, confirmed with their teacher, so that failures point at the interface. Learning effectiveness becomes a separate, later study with a pre-test and post-test.
:::

## Planning implications

1. **Write separate research questions** for usability and for learning, and say which ones this study answers.
2. **Choose task content below the learner's current level** when you want to test the interface. If a task is both hard to understand and hard to operate, you cannot tell which caused a failure.
3. **Do not treat speed as always good.** In a reading activity, a learner who finishes very fast may have skipped the text. Watch what they do, not just how long it takes.
4. **Report what your study cannot show.** A clear "this study did not measure learning" protects your findings from being misused.

:::warning Common mistake
Using high satisfaction scores as evidence that an app "works". Learners often enjoy activities that feel easy, and enjoyment is not the same as learning. Satisfaction is worth measuring, but it answers a usability question.
:::

## Real-world application

When a school or funder asks whether an app "works", ask which question they mean. If they mean "can our teachers and pupils use it in lessons", a usability study is the right tool. If they mean "will it raise attainment", explain that a usability study is a necessary first step, because a tool nobody can operate cannot help anyone learn, but it is not the answer. Learning evaluation belongs in a different study design. The course on [learning event data models](#/course/learning-event-data-models) covers how to design the learning event data, such as xAPI statements, that such an evaluation would draw on.`,
          keyTerms: [
            {
              term: "Desirable difficulty",
              definition: "A learning challenge, such as retrieving from memory, that feels harder at the time but improves long-term learning.",
            },
            {
              term: "Extraneous load",
              definition: "Mental effort caused by how material is presented rather than by the material itself.",
            },
            {
              term: "Intrinsic load",
              definition: "Mental effort that comes from the inherent complexity of the material being learned.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Usability question or learning question?",
            prompt: "Sort each research question by what it really asks about: the usability of the app or its effect on learning.",
            categories: ["Usability", "Learning effectiveness"],
            items: [
              {
                text: "Can 8-year-olds find the replay button for spoken instructions?",
                category: "Usability",
              },
              {
                text: "Do pupils remember more vocabulary after four weeks of using the app?",
                category: "Learning effectiveness",
              },
              {
                text: "Can teachers assign a different word list to one group within two minutes?",
                category: "Usability",
              },
              {
                text: "Does the hint system reduce repeated misconceptions in later quizzes?",
                category: "Learning effectiveness",
              },
              {
                text: "Do learners notice the feedback message after a wrong answer?",
                category: "Usability",
              },
              {
                text: "Do pupils who use the app score higher on the end-of-unit test than pupils who do not?",
                category: "Learning effectiveness",
              },
            ],
            explain: "Questions about finding, noticing and operating features are usability questions. Questions about remembering, understanding or scoring better later are learning-effectiveness questions, and they need learning measures and usually larger studies.",
          },
          check: [
            {
              type: "single",
              prompt: "A quiz app automatically highlights the correct answer when a learner pauses for five seconds. Task success and satisfaction are very high. What should a researcher conclude?",
              options: [
                "High satisfaction proves the learners are being challenged at the right level",
                "It shows ease of use, not learning, since the answer was revealed, and it may remove useful effort",
                "The app has a severe usability problem, because a five-second delay before the highlight frustrates learners",
                "The app is effective because learners succeed and enjoy it",
              ],
              answer: 1,
              feedback: [
                "Satisfaction often goes up when tasks feel easy, so it cannot show the challenge is right.",
                "Correct: success with the answer revealed shows ease of use, not learning, and may remove the retrieval effort that helps learners remember.",
                "Nothing here suggests the timing frustrates anyone. The concern is the effect on learning.",
                "Success and enjoyment are usability outcomes. They do not show learning.",
              ],
              explain: "Usability measures describe ease of use. Learning needs separate measures, and removing effort can make an app easier but less effective.",
            },
          ],
          takeaways: [
            "Usability asks whether people can operate the tool; learning effectiveness asks whether it changes what they know.",
            "An interface can become easy by removing the effort that produces learning.",
            "Use task content learners can already handle when you want failures to point at the interface.",
            "Say clearly in every report what your study did not measure.",
          ],
        },
        {
          id: "classroom-constraints",
          title: "Classroom constraints: devices, bandwidth and the lesson clock",
          objectives: [
            "Describe how shared devices, limited bandwidth and short lessons affect educational app use",
            "Estimate how much of a lesson is lost to start-up in a realistic classroom",
            "Plan usability tasks that test the conditions classrooms actually impose",
          ],
          body: `A usability lab gives every participant a fast laptop, a quiet room and as much time as they need. A classroom gives thirty pupils a cart of shared tablets, one internet connection, a teacher who is also managing behaviour, and a lesson that might last forty minutes from bell to bell. An app that works beautifully in the lab can lose a third of the lesson before anyone starts learning. If your study ignores these conditions, it will miss the problems that matter most to schools.

## Shared devices

Many schools share devices between classes. That creates problems you will never see on a personal phone:

- **Logins every lesson.** The device does not remember the learner, so each session begins with a login. Long passwords are a real barrier for young children. Picture passwords and QR-code badges exist for this reason.
- **Wrong account.** The previous class's pupil may still be logged in. Does the app make it obvious whose account is open?
- **Lost local state.** Devices may be wiped or reset, so progress saved only on the device disappears.
- **Restricted settings.** Schools often lock down devices, block app stores and filter websites. A sign-in page hosted on a blocked domain simply fails.

## Bandwidth

When thirty devices start the same activity at the same moment, they share one connection. A 40 MB activity that loads in seconds at home can take minutes in a classroom. Video, large images and audio make this worse.

:::example Estimating start-up time
A teacher's class of 30 opens a synthetic science activity that downloads 40 MB of assets. The school connection gives the classroom about 20 megabits per second (Mbps) in total. Learners take about 90 seconds to log in, and they all do this at the same time.

A simple model assumes all devices download at once and share the bandwidth equally:

\`\`\`javascript
const sizeMB = 40, devices = 30, bandwidthMbps = 20;
const loadSeconds = (sizeMB * 8 * devices) / bandwidthMbps; // megabytes to megabits
console.log(loadSeconds); // 480 seconds, which is 8 minutes
const startupMinutes = (90 + loadSeconds) / 60;
console.log(startupMinutes); // 9.5
console.log(40 - startupMinutes); // 30.5 minutes left of a 40-minute lesson
\`\`\`

The model is deliberately rough. It ignores caching, uneven sharing and the time a teacher spends settling the class. Even so, it shows that almost a quarter of the lesson can vanish before the first question appears. That is a finding worth testing for.
:::

## The lesson clock

A forty-minute lesson is rarely forty minutes of app time. Pupils arrive, settle, receive instructions and need time at the end to pack away. If an activity takes twenty-five minutes for an average learner, slower learners will not finish, so ask whether progress is saved when the bell rings and whether the teacher can see who did not finish.

Teachers' tasks have their own clock. A teacher checking "who is stuck" mid-lesson has perhaps thirty seconds before they are needed elsewhere. A dashboard that needs five clicks and a page load to answer that question fails in the classroom even if it passes a lab test.

:::warning Common mistake
Testing an educational app on the researcher's own fast laptop on office Wi-Fi, with participants already logged in. You remove the very conditions that cause most classroom failures. Include login, start-up and realistic network speed in at least some tasks.
:::

## Testing in realistic conditions

You do not always need to test in a classroom, but you should reproduce its constraints:

1. **Use the school's real devices**, or the same model, with the same settings and filters where possible.
2. **Start every learner session logged out**, and include the login in the first task.
3. **Throttle the network.** Browser developer tools can simulate slower connections, and you can calculate a realistic per-device share as in the example.
4. **Time-box tasks to the lesson.** Ask whether a teacher could fit the activity and its set-up into a real lesson with time to spare.
5. **Observe at least one real lesson** if the school allows it, to see interruptions, noise and how the teacher moves around the room.

## Real-world application

When you write your study plan, add a "classroom conditions" section listing the device type, the network assumption, whether devices are shared and the lesson length. It forces the team to state assumptions that are often invisible, and it gives anyone reading your findings the context they need to judge whether the results apply to their own school.`,
          keyTerms: [
            {
              term: "Shared device",
              definition: "A device used by several learners, often in different classes, so it does not keep one learner's login or local data.",
            },
            {
              term: "Bandwidth",
              definition: "The maximum rate at which data can be transferred over a connection, usually measured in megabits per second (Mbps).",
            },
            {
              term: "Network throttling",
              definition: "Deliberately limiting connection speed, for example in browser developer tools, to simulate slower conditions.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Estimate the lesson time lost to start-up",
            prompt: `Write \`startupBudget(opts)\`, where \`opts\` has \`lessonMinutes\`, \`loginSeconds\`, \`assetMB\`, \`bandwidthMbps\` and \`devices\`. Use the simple shared-bandwidth model from the lesson:

- \`loadSeconds\` = \`assetMB * 8 * devices / bandwidthMbps\`
- \`startupMinutes\` = \`(loginSeconds + loadSeconds) / 60\`
- \`remainingMinutes\` = \`lessonMinutes - startupMinutes\`, but never below 0

Return an object \`{ loadSeconds, startupMinutes, remainingMinutes }\`. Do not round the numbers.

Example: 40-minute lesson, 90 s login, 40 MB, 20 Mbps, 30 devices gives \`{ loadSeconds: 480, startupMinutes: 9.5, remainingMinutes: 30.5 }\`.`,
            starter: `function startupBudget(opts) {
  // 1. Convert megabytes to megabits and share the bandwidth across devices.
  // 2. Add the login time and convert to minutes.
  // 3. Subtract from the lesson length, never going below 0.
  return { loadSeconds: 0, startupMinutes: 0, remainingMinutes: opts.lessonMinutes };
}
`,
            solution: `function startupBudget(opts) {
  const loadSeconds = (opts.assetMB * 8 * opts.devices) / opts.bandwidthMbps;
  const startupMinutes = (opts.loginSeconds + loadSeconds) / 60;
  const remainingMinutes = Math.max(0, opts.lessonMinutes - startupMinutes);
  return { loadSeconds, startupMinutes, remainingMinutes };
}
`,
            tests: [
              {
                name: "matches the worked example",
                check: "(() => { const r = startupBudget({ lessonMinutes: 40, loginSeconds: 90, assetMB: 40, bandwidthMbps: 20, devices: 30 }); return r.loadSeconds === 480 && r.startupMinutes === 9.5 && r.remainingMinutes === 30.5; })()",
              },
              {
                name: "a single device on a fast link loads quickly",
                check: "Math.abs(startupBudget({ lessonMinutes: 50, loginSeconds: 30, assetMB: 5, bandwidthMbps: 100, devices: 1 }).loadSeconds - 0.4) < 1e-9",
              },
              {
                name: "remaining time never goes below zero",
                check: "startupBudget({ lessonMinutes: 40, loginSeconds: 120, assetMB: 200, bandwidthMbps: 10, devices: 30 }).remainingMinutes === 0",
              },
              {
                name: "startup minutes include login time",
                check: "Math.abs(startupBudget({ lessonMinutes: 60, loginSeconds: 60, assetMB: 10, bandwidthMbps: 40, devices: 20 }).startupMinutes - 1.6666666666666667) < 1e-9",
              },
            ],
            hints: [
              "One megabyte is 8 megabits, so multiply assetMB by 8 before dividing by bandwidth in Mbps.",
              "Every device downloads the same assets, so total data is assetMB * 8 * devices.",
              "Use Math.max(0, ...) so a very slow start does not give negative minutes.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "A team will test a reading app that pupils use on shared class tablets. Which plan changes make the test more realistic? Select all that apply.",
              options: [
                "Use the school's tablet model with its usual restrictions",
                "Throttle the network to roughly the per-device share of the school's connection",
                "Pre-load all content so slow downloads do not distract from the interface",
                "Start each learner session logged out, so the login is part of the first task",
                "Run sessions in a quiet staff room so classroom noise does not interfere",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Yes: device model, settings and filters can block or slow parts of the app.",
                "Yes: shared bandwidth is a real classroom constraint that changes how the app behaves.",
                "No: pre-loading hides the slow start-up that classrooms really experience.",
                "Yes: logins on shared devices are a frequent source of lost lesson time.",
                "No: a quiet room hides the noise and interruptions pupils really work with.",
              ],
              explain: "Reproduce classroom constraints, including logins, shared bandwidth and device restrictions, rather than removing them.",
            },
          ],
          takeaways: [
            "Shared devices mean logins every lesson, risk of wrong accounts and lost local progress.",
            "Thirty devices sharing one connection can turn seconds of loading into minutes.",
            "A forty-minute lesson contains much less than forty minutes of app time.",
            "Reproduce classroom conditions in your tests and state them in your study plan.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A district buys a homework app. The admin team tests bulk account creation and finds it smooth. Teachers have not been involved, and no learner has tried it on a home device.",
            prompt: "What is the most accurate statement about what the district knows?",
            options: [
              "Learners will be fine because the interface was designed by the same company",
              "The app is usable because the hardest task, bulk import, worked first time",
              "Only the admin task has evidence, since no other group has tested it",
              "Parents' experience can be inferred from the administrators' results",
            ],
            answer: 2,
            feedback: [
              "Shared authorship does not mean every part of the interface works for every group.",
              "Bulk import is hard for administrators, but it says nothing about learner or teacher tasks.",
              "Correct: evidence only covers the group and tasks actually tested.",
              "Parents have different goals, devices and contexts from administrators.",
            ],
            explain: "Each user group needs its own evidence. Results from one group do not transfer to others.",
          },
          {
            type: "single",
            prompt: "Why should a usability task for a fractions app use questions the learner can already answer?",
            options: [
              "Because harder questions would make the sessions too long",
              "Because ethics rules forbid giving children difficult questions",
              "So that learners feel successful and give higher satisfaction scores",
              "So that a failure points to the interface, not to the maths",
            ],
            answer: 3,
            feedback: [
              "Session length is a consideration, but it is not the main reason.",
              "There is no such rule; the reason is diagnostic clarity.",
              "Inflating satisfaction is not the aim, and it would bias the results.",
              "Correct: separating content difficulty from interface difficulty lets you diagnose the cause of a failure.",
            ],
            explain: "If a task is hard both to understand and to operate, you cannot tell which caused a failure.",
          },
          {
            type: "fill",
            prompt: "Mental effort caused by a confusing presentation rather than by the material itself is called ____ load.",
            accept: ["extraneous", "extraneous cognitive"],
            explain: "Extraneous load comes from presentation. Usability work should reduce it while keeping the intrinsic challenge of the material.",
          },
          {
            type: "code",
            prompt: "Complete the expression that computes total download time in seconds when every device downloads the same assets over a shared connection.",
            language: "javascript",
            code: "const devices = 30; // devices downloading at once\nconst loadSeconds = (assetMB * 8 * ____) / bandwidthMbps;",
            accept: ["devices", "30"],
            explain: "Each device downloads the full asset size, so total megabits is assetMB × 8 × devices, divided by the shared bandwidth.",
          },
          {
            type: "multi",
            prompt: "Which of these are learning-effectiveness questions rather than usability questions? Select all that apply.",
            options: [
              "Can pupils find the button to hear a word again?",
              "Does using the hint feature reduce errors on a later unaided test?",
              "Do pupils retain more vocabulary after a month of use?",
              "Can teachers export a class report in under a minute?",
            ],
            answers: [1, 2],
            feedback: [
              "No: finding a control is a usability question.",
              "Yes: improvement on a later unaided test is a learning outcome.",
              "Yes: retention over time is a learning outcome.",
              "No: completing a teacher task quickly is a usability question.",
            ],
            explain: "Learning-effectiveness questions ask about changes in knowledge or skill, usually measured later and without the tool's help.",
          },
          {
            type: "short",
            prompt: "Explain why an educational app can score highly on usability measures while being poor for learning. Give an example.",
            modelAnswer: "Usability measures how easily people complete tasks, so anything that removes effort raises them. In education some effort, such as retrieving an answer from memory, is what produces learning. An app that reveals the answer when a learner hesitates will have high task success and satisfaction, but learners may not have to recall anything and so learn little.",
            keyPoints: [
              "Usability measures ease of completing tasks, not learning",
              "Some effort (desirable difficulty) is needed for learning",
              "A concrete example such as revealing answers or allowing unlimited guessing",
            ],
          },
        ],
      },
    },
    {
      id: "research-ethics",
      title: "Research ethics with learners",
      summary: "Informed consent, child assent, the right to withdraw, safeguarding, data minimisation and working with schools.",
      lessons: [
        {
          id: "consent-assent-and-withdrawal",
          title: "Informed consent, assent and the right to withdraw",
          objectives: [
            "Explain what makes consent informed and voluntary",
            "Describe how parental consent and child assent work together",
            "Apply the right to withdraw, including recognising non-verbal signs",
          ],
          body: `Usability testing looks harmless: someone uses an app while you watch. But you are recording people, asking them to struggle in front of a stranger, and often working with children who cannot easily say no to an adult. Research ethics exists to protect participants' interests, dignity and choice. For educational research, the British Educational Research Association's *Ethical Guidelines for Educational Research* (fifth edition, 2024) is a widely used reference, and much of this module follows its principles. Your own institution, school or country may have additional rules.

## What makes consent informed

Consent is **informed** when the participant understands, before agreeing:

- why the study is being done and who is running it
- what they will be asked to do, and for how long
- what will be recorded, who will see it, how long it will be kept and how it will be used
- any risks or discomfort, such as feeling frustrated by a difficult task
- that taking part is voluntary and that they can stop at any time without giving a reason

Consent is **voluntary** when nobody is pressured. In schools, pressure can be subtle. A pupil asked by their own teacher may feel unable to refuse. An incentive that is too generous can make it hard to say no. A teacher whose head teacher "volunteered" the department may not feel free either.

## Consent and assent with children

Children under the age at which the law treats them as able to consent cannot give legal consent for themselves, and that age varies by jurisdiction and purpose. In that case a parent or carer gives **consent**, and the child gives **assent**: their own agreement, sought in language they understand. BERA's guidance puts the best interests of the child first and endorses the UN Convention on the Rights of the Child, whose Article 12 gives children the right to express their views on matters affecting them.

Two rules follow:

1. **Assent is not a formality.** If a parent has consented but the child says no, or shows they do not want to take part, the child does not take part.
2. **Explain it at the child's level.** A dense information sheet written for adults does not inform a seven-year-old. Use short sentences, pictures and a spoken explanation, and check understanding by asking the child to tell you what will happen.

:::example A child-friendly assent script
For a synthetic session with Leo (synthetic, age 8), the facilitator says:

"Hi Leo. I'm Sam. I'm helping to make a spelling game better. I'd like you to try the game and tell me what you think, out loud. We're testing the game, not you, so you can't get anything wrong. If something is confusing, that helps us fix it. I'll record the screen and our voices, but not your face. Only the people making the game will hear it. You can stop whenever you want, and you don't have to say why. Do you have any questions? Would you like to try it?"

Leo's answer is recorded on the assent form alongside his parent's written consent. If Leo had shrugged and looked away, Sam would treat that as "not yet" and check again, rather than as a yes.
:::

## The right to withdraw

Participants can withdraw at any time, for any reason or none, and they must be told this. Withdrawal is easy to say and harder to honour:

- **During the session**, watch for non-verbal signs: a child going quiet, looking at the door, or saying "I'm bored" may be withdrawing. Pause and ask, "Would you like to keep going or stop now?"
- **After the session**, decide and explain in advance what happens to data. A common approach is to allow withdrawal of data until a stated date, after which results are aggregated and the individual data can no longer be separated.
- **Never persuade** someone to continue, and never link withdrawal to any consequence, such as losing a reward already promised for taking part.

:::warning Common mistake
Treating a signed consent form as permission for the whole study. Consent is ongoing. A participant who agreed on Monday can change their mind on Tuesday, or halfway through a task. Check in at natural breaks, especially with children.
:::

## Records you need

Keep a consent record for each participant that is separate from the study data: who consented, when, to what (session, recording, use of clips), and any limits. Store it securely and link it to the data only through a participant code. If a participant consented to the session but not to clips being shown outside the team, that limit must follow the recording wherever it goes.

## Real-world application

Before any session, write three documents: an information sheet for adults, a child-friendly version (or spoken script) for learners, and a consent and assent form with separate tick boxes for taking part, for recording, and for using clips in presentations. Separate tick boxes let people agree to some uses and refuse others, which makes their choice genuine.`,
          keyTerms: [
            {
              term: "Informed consent",
              definition: "Voluntary agreement given after understanding the purpose, activities, risks and data use of a study.",
            },
            {
              term: "Assent",
              definition: "A child's own agreement to take part, sought alongside parental consent and respected if the child declines.",
            },
            {
              term: "Right to withdraw",
              definition: "A participant's right to stop taking part at any time, for any reason or none, without consequence.",
            },
          ],
          exercise: {
            type: "order",
            title: "Order the consent process for a school study",
            prompt: "Put these steps for involving a 9-year-old learner in a usability session into the correct order.",
            items: [
              "Get approval from the school (the gatekeeper) and any required ethics review",
              "Send the information sheet and consent form to the parent or carer",
              "Receive the parent's or carer's written consent",
              "Explain the session to the child in age-appropriate words and ask for their assent",
              "Run the session, checking at natural breaks that the child still wants to continue",
              "Record any withdrawal and apply the agreed rules to that child's data",
            ],
            explain: "Gatekeeper approval comes first, because you should not contact families without it. Parental consent precedes the child's assent, but assent is still essential and can override it. Consent is then checked throughout the session, and withdrawal is honoured afterwards.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A parent has signed the consent form. At the start of the session, the 7-year-old says quietly, \"I don't want to do the game.\" The facilitator has travelled a long way for this session.",
              prompt: "What should the facilitator do?",
              options: [
                "Accept the child's refusal, thank them, and not run the session",
                "Offer an extra reward if the child will try for five minutes",
                "Explain that their parent has already agreed, so they need to take part",
                "Start the session anyway, because children often warm up once they begin",
              ],
              answer: 0,
              feedback: [
                "Correct: assent is genuine. A child's refusal overrides the parent's consent for that session.",
                "An extra reward to change a refusal is an inducement that undermines voluntary participation.",
                "Using parental consent to override a child's refusal is pressure, not assent.",
                "Starting despite a refusal ignores the child's choice.",
              ],
              explain: "Parental consent makes participation possible, but the child's assent is still required, and a refusal is respected.",
            },
          ],
          takeaways: [
            "Informed consent covers purpose, activities, recording, data use, risks and the freedom to stop.",
            "Children give assent alongside parental consent, and a child's refusal is respected.",
            "The right to withdraw is ongoing; watch for non-verbal signs and check in at breaks.",
            "Use separate consent options for taking part, recording and using clips.",
          ],
          resources: [
            {
              title: "BERA Ethical Guidelines for Educational Research (2024)",
              url: "https://www.bera.ac.uk/publication/ethical-guidelines-for-educational-research-fifth-edition-2024-online",
              note: "Sections on consent, children and the right to withdraw",
            },
            {
              title: "UN Convention on the Rights of the Child (UNICEF)",
              url: "https://www.unicef.org/child-rights-convention/convention-text",
              note: "Full text, including Article 3 (best interests) and Article 12 (respect for the views of the child)",
            },
          ],
        },
        {
          id: "safeguarding-and-data-minimisation",
          title: "Safeguarding and data minimisation in recordings",
          objectives: [
            "Describe the safeguarding practices expected when researching with children in schools",
            "Explain how to respond to a disclosure without promising confidentiality",
            "Apply data minimisation to session recordings, notes and logs",
          ],
          body: `Safeguarding means protecting children from harm. When you run research in a school, you become, for a short time, an adult with access to children, and the school will rightly expect you to follow its safeguarding policy. Data minimisation means collecting and keeping only what you need. The two topics belong together, because recordings of children are both a safeguarding risk and a privacy risk.

## Safeguarding practices

Schools differ, but these practices are widely expected:

- **Background checks.** Many schools require researchers to have a criminal records check, such as a Disclosure and Barring Service (DBS) check in England and Wales. Ask what the school requires before you plan sessions.
- **Never alone and out of sight.** Run sessions in a visible space, such as a corner of the library or a room with a glass door, with a member of staff nearby. Remote sessions with children should include a parent, carer or teacher in the room.
- **Know the safeguarding lead.** Find out who the school's designated safeguarding lead (or equivalent) is and how to contact them.
- **Plan for distress.** Decide in advance what you will do if a child becomes upset, and who will look after them. The next module covers this in detail.

## Disclosures and the limits of confidentiality

Occasionally a child tells a researcher something that suggests they are at risk of harm. You cannot keep that confidential. BERA's guidance notes that confidentiality may have to be broken in such cases and that information sheets should say so in advance. If it happens:

1. Listen calmly and do not ask leading questions or investigate.
2. Do not promise to keep it secret. Say that you need to tell someone whose job is to help keep children safe.
3. Report it promptly to the school's safeguarding lead, following the school's procedure.
4. Write down what was said, factually, and keep that record separate from your research data.

## Data minimisation in recordings

Recordings are the richest data in a usability study, and the most sensitive. Ask of every data item: *do we need this to answer our research questions?*

| Data | Usually needed? | Minimised alternative |
|---|---|---|
| Screen recording | Yes | Hide notifications and other tabs before recording |
| Participant's voice | Yes, for think-aloud | Transcribe with participant codes; delete audio by a set date |
| Participant's face | Rarely | Record screen and voice only; turn the camera off |
| Full name | No | Participant code such as P03 |
| Date of birth | No | Age band such as 8 to 10 |
| Email or home address | Only for consent and incentives | Keep in the separate consent record, not in study data |
| Other pupils in the room | Never | Position the device so nobody else appears or is heard clearly |

:::warning Common mistake
Recording everything "just in case", including webcam video of children's faces, and storing it indefinitely in a shared drive. More data means more risk and more obligations. Faces rarely add enough insight to justify the risk; record only what you need and set a deletion date.
:::

:::example Minimising a session log
A synthetic session log arrives from a test app with more data than the study needs:

\`\`\`json
{
  "learnerName": "Maya Okafor",
  "email": "maya.parent@example.com",
  "dateOfBirth": "2017-03-14",
  "ageYears": 9,
  "taskId": "T2",
  "outcome": "success",
  "seconds": 74,
  "notes": "Maya tapped the star icon twice before finding Start"
}
\`\`\`

The minimised record keeps the task data, replaces the name with the participant code from the separate consent record, turns the age into a band, and removes the email and date of birth:

\`\`\`json
{
  "participant": "P03",
  "ageBand": "8-10",
  "taskId": "T2",
  "outcome": "success",
  "seconds": 74,
  "notes": "P03 tapped the star icon twice before finding Start"
}
\`\`\`

The research question about finding the Start button is still fully answerable.
:::

## Storage and deletion

Store recordings encrypted, with access limited to named team members. Use participant codes in file names, never names. Check where any transcription or analysis service sends data before you upload a child's voice to it. Write the deletion date into your plan and actually delete on that date. Data that no longer exists cannot leak.

## Real-world application

Add a data table like the one above to every study plan. For each item, record why it is needed, where it is stored, who can access it and when it will be deleted. Reviewers, schools and parents can then see exactly what you collect, and your team has a checklist to follow on the day.`,
          keyTerms: [
            {
              term: "Safeguarding",
              definition: "Policies and practices that protect children and vulnerable people from harm.",
            },
            {
              term: "Disclosure",
              definition: "When a child tells an adult something suggesting they are at risk of harm, which must be passed to the safeguarding lead.",
            },
            {
              term: "Data minimisation",
              definition: "Collecting and keeping only the personal data needed for a stated purpose.",
            },
            {
              term: "Participant code",
              definition: "An identifier such as P03 used in study data instead of a person's name.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Minimise a session record",
            prompt: `Write \`minimiseRecord(record, codes)\`. \`record\` is a raw synthetic log entry like the one in the lesson. \`codes\` maps full names to participant codes, for example \`{ "Maya Okafor": "P03" }\`.

Return a new object with exactly these keys:

- \`participant\`: the code for \`record.learnerName\`, or \`"unassigned"\` if the name is not in \`codes\`
- \`ageBand\`: \`"5-7"\`, \`"8-10"\`, \`"11-13"\` or \`"14-16"\` from \`record.ageYears\`, or \`"other"\` for any other age
- \`taskId\`, \`outcome\` and \`seconds\`, copied unchanged
- \`notes\`: the notes with every occurrence of the full name, and then of the first name, replaced by the participant code

Do not include \`learnerName\`, \`email\` or \`dateOfBirth\`.

**Limits of this step.** String replacement on free text is not reliable de-identification. It misses a surname used on its own, nicknames and different capitalisation, and it can corrupt words that contain the name, such as "Maya" inside "Mayan". Treat it as a first pass: always review notes by hand before sharing them.`,
            starter: `function minimiseRecord(record, codes) {
  // Build a new object. Do not copy the whole record.
  return { ...record };
}
`,
            solution: `function ageBand(age) {
  if (age >= 5 && age <= 7) return "5-7";
  if (age >= 8 && age <= 10) return "8-10";
  if (age >= 11 && age <= 13) return "11-13";
  if (age >= 14 && age <= 16) return "14-16";
  return "other";
}

function minimiseRecord(record, codes) {
  const participant = codes[record.learnerName] || "unassigned";
  const firstName = record.learnerName.split(" ")[0];
  const notes = record.notes
    .split(record.learnerName).join(participant)
    .split(firstName).join(participant);
  return {
    participant,
    ageBand: ageBand(record.ageYears),
    taskId: record.taskId,
    outcome: record.outcome,
    seconds: record.seconds,
    notes,
  };
}
`,
            tests: [
              {
                name: "replaces the name with the participant code",
                check: "minimiseRecord({ learnerName: 'Maya Okafor', email: 'x@example.com', dateOfBirth: '2017-03-14', ageYears: 9, taskId: 'T2', outcome: 'success', seconds: 74, notes: 'Maya tapped the star twice' }, { 'Maya Okafor': 'P03' }).notes === 'P03 tapped the star twice'",
              },
              {
                name: "keeps only the minimised keys",
                check: "JSON.stringify(Object.keys(minimiseRecord({ learnerName: 'Maya Okafor', email: 'x@example.com', dateOfBirth: '2017-03-14', ageYears: 9, taskId: 'T2', outcome: 'success', seconds: 74, notes: '' }, { 'Maya Okafor': 'P03' })).sort()) === JSON.stringify(['ageBand','notes','outcome','participant','seconds','taskId'])",
              },
              {
                name: "computes age bands",
                check: "['5-7','8-10','11-13','14-16','other'].every((band, i) => minimiseRecord({ learnerName: 'A B', ageYears: [6, 10, 11, 16, 30][i], taskId: 'T1', outcome: 'fail', seconds: 1, notes: '' }, {}).ageBand === band)",
              },
              {
                name: "replaces full and first names everywhere",
                check: "minimiseRecord({ learnerName: 'Leo Grant', ageYears: 8, taskId: 'T1', outcome: 'assisted', seconds: 120, notes: 'Leo Grant asked for help. Leo then found it.' }, { 'Leo Grant': 'P01' }).notes === 'P01 asked for help. P01 then found it.'",
              },
              {
                name: "unknown names are unassigned",
                check: "minimiseRecord({ learnerName: 'Zed Ray', ageYears: 12, taskId: 'T3', outcome: 'success', seconds: 50, notes: 'Zed finished' }, {}).participant === 'unassigned'",
              },
            ],
            hints: [
              "Look up the code with codes[record.learnerName] and fall back to \"unassigned\".",
              "string.split(name).join(code) replaces every occurrence without needing a regular expression.",
              "Replace the full name first, then the first name, so you don't leave a surname behind.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "During a session, a child says something suggesting they are being harmed at home and asks you not to tell anyone. What should you do?",
              options: [
                "Ask detailed questions to find out exactly what happened before deciding what to do",
                "Stay calm, explain you must tell the safeguarding lead, and follow the school's procedure",
                "Ignore it, because safeguarding is the school's job, not the researcher's",
                "Promise to keep it secret so the child continues to trust you, and note it in the research data",
              ],
              answer: 1,
              feedback: [
                "Investigating is not your role and can harm any later inquiry. Listen and report.",
                "Correct: you cannot promise confidentiality for a risk of harm, and you follow the school's procedure.",
                "Every adult working with children has a duty to pass on concerns.",
                "You must not promise secrecy, and the disclosure does not belong in research data.",
              ],
              explain: "If anyone is in immediate danger, call emergency services. Otherwise, confidentiality has limits when a child may be at risk: listen, do not investigate, do not promise secrecy, and report through the school's safeguarding procedure and local law.",
            },
            {
              type: "multi",
              prompt: "Which choices apply data minimisation to a think-aloud study with 10-year-olds? Select all that apply.",
              options: [
                "Record the screen and audio but not the webcam",
                "Use participant codes in file names",
                "Store age bands instead of dates of birth",
                "Keep audio for a year in case the retest needs it",
                "Ask each child to say their full name at the start of the recording",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Yes: faces are rarely needed to answer usability questions.",
                "Yes: names in file names expose identities unnecessarily.",
                "Yes: an age band answers the research question with less personal data.",
                "No: \"in case\" is not a stated purpose; set a deletion date tied to what the study actually needs.",
                "No: saying names on the recording links the audio to the child; use the participant code.",
              ],
              explain: "Collect only what the research questions need, replace identifiers with codes and bands, and delete on schedule.",
            },
          ],
          takeaways: [
            "Follow the school's safeguarding policy: checks, visible sessions and a known safeguarding lead.",
            "Never promise to keep a disclosure secret; report it through the school's procedure.",
            "Record screen and voice rather than faces, and replace names and birth dates with codes and bands.",
            "Set and keep a deletion date for every type of data you collect.",
          ],
        },
        {
          id: "working-with-schools",
          title: "Working with schools and the legal context",
          objectives: [
            "Describe the approvals and relationships needed to research in schools",
            "Recognise power dynamics that can undermine voluntary participation",
            "Outline the kinds of law that may apply, without overstating specifics",
          ],
          body: `Schools are busy, protective places with legal duties towards their pupils. Researchers who arrive with a well-designed study but no understanding of how schools work often get turned away, or get permission and then cause problems. Good school research is a partnership in which you fit around the school, not the other way round.

## Gatekeepers and approvals

Before you contact pupils or families, you usually need permission from **gatekeepers**: the head teacher or principal, and sometimes a district, trust or local authority research office. If you work in a university, your study will usually also need approval from a research ethics committee or institutional review board. A company testing its own product may have no such committee, but the school will still expect the same standards.

Approach the school with a short, clear request:

- what you want to learn and why it matters to the school
- who you need (for example, six pupils in Year 4 and two teachers), for how long, and when
- what you will record, how you will protect it and when you will delete it
- what the school will get in return, such as a summary of findings or an improved product
- your safeguarding arrangements and checks

## Fitting the school calendar

Avoid exam periods, the first and last weeks of term, and the days before holidays. Plan sessions to fit within timetabled lessons or break times agreed with teachers. Ask how pupils will be released from class and who will bring them to the session. Every minute a pupil spends with you is a minute away from learning, so keep sessions short and purposeful.

## Power and voluntary participation

Schools have built-in power relationships. Pupils are used to doing what adults ask. Teachers may feel obliged to cooperate with a study their head teacher approved. These dynamics can quietly turn "voluntary" into "expected".

- **Separate the study from the teacher's authority.** Have someone other than the class teacher explain the study and collect assent where possible.
- **Never link participation to grades, rewards for the class, or privileges** that non-participants miss out on.
- **Give non-participants a normal alternative**, so nobody stands out for saying no.
- **Be careful as a teacher-researcher.** If you are testing an app with your own class, your pupils may say what they think you want to hear. Consider asking a colleague to run the sessions.

:::example A request that a school can say yes to
A synthetic research request reads: "We would like to run 20-minute sessions with six Year 4 pupils (ages 8 to 9) during two afternoons in the week of 9 March, in the library with a teaching assistant present. Pupils will try our spelling app while we record the screen and their voices; no video of faces. Recordings will be stored encrypted and deleted by 30 June. Parents will receive an information sheet and consent form, and each pupil will be asked for their own agreement. The school receives a two-page summary of findings and free access to the improved app for a year."

It answers the school's questions before they are asked, which makes yes easy.
:::

## The legal context, in general terms

Several kinds of law can apply to usability research with learners, depending on where you work and who you are:

- **Data protection law**, such as the UK GDPR and EU GDPR, governs personal data including recordings, with extra care expected for children's data.
- **Education privacy law**, such as FERPA in the United States, governs access to education records held by schools.
- **Children's online privacy law**, such as COPPA in the United States, applies to online services that collect personal information from young children.

Age thresholds, the legal basis for processing and who must consent differ between these laws and between countries. Do not rely on a rule of thumb. Ask your organisation's data protection officer or legal adviser, and the school's, before you collect any data. The Advanced course on [privacy-aware learning analytics](#/course/privacy-aware-learning-analytics) gives an engineer's orientation to these laws, along with data protection impact assessments.

:::warning Common mistake
Assuming that because a school has approved the study, all legal and ethical questions are settled. School approval is necessary, but you remain responsible for consent, data protection and safeguarding in your own work.
:::

## Real-world application

Keep a one-page "school agreement" that both sides sign: dates, participants, location, staff present, data handling and what the school receives. It prevents misunderstandings, gives the school something to show parents, and becomes part of your study's audit trail.`,
          keyTerms: [
            {
              term: "Gatekeeper",
              definition: "A person or institution that controls access to participants, such as a head teacher.",
            },
            {
              term: "Ethics committee",
              definition: "A group that reviews research plans to protect participants; also called an institutional review board (IRB) in some countries.",
            },
            {
              term: "Teacher-researcher",
              definition: "A teacher who researches with their own pupils, which creates extra risk of pressure and biased responses.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Good practice or needs changing?",
            prompt: "Classify each plan detail for a school-based usability study.",
            categories: ["Good practice", "Needs changing"],
            items: [
              {
                text: "Pupils who take part get extra break time that the rest of the class does not",
                category: "Needs changing",
              },
              {
                text: "A teaching assistant, not the class teacher, explains the study and asks for assent",
                category: "Good practice",
              },
              {
                text: "Sessions are scheduled in the week of end-of-year exams because pupils are already out of normal lessons",
                category: "Needs changing",
              },
              {
                text: "The school receives a short summary of findings after the study",
                category: "Good practice",
              },
              {
                text: "The researcher relies on the school's approval and skips parental consent for 8-year-olds",
                category: "Needs changing",
              },
              {
                text: "Non-participants continue with a normal class activity so nobody stands out",
                category: "Good practice",
              },
            ],
            explain: "Good practice protects voluntary participation, fits the school calendar and gives value back. Rewards that only participants get, exam-week sessions and skipping consent all undermine the study's ethics.",
          },
          check: [
            {
              type: "single",
              prompt: "A teacher wants to test a new quiz app with her own class. What is the main ethical risk, and the best mitigation?",
              options: [
                "Pupils may find the app too easy; she should use harder questions to see real problems",
                "The sessions will take too long; run them during lunch without telling parents",
                "Pupils may say what she wants to hear; a colleague should run the sessions",
                "There is little risk, because pupils are more relaxed with a teacher they know well",
              ],
              answer: 2,
              feedback: [
                "Task difficulty is a design question, not the main ethical risk.",
                "Running sessions without parental knowledge creates a serious ethical problem.",
                "Correct: the teacher's authority can undermine voluntary participation and honest feedback, so someone else should run the sessions and collect assent.",
                "Familiarity is exactly what creates the power dynamic.",
              ],
              explain: "Teacher-researchers hold authority over participants. Distancing the sessions from that authority protects voluntary and honest participation.",
            },
          ],
          takeaways: [
            "Get gatekeeper and, where applicable, ethics committee approval before contacting families.",
            "Fit around the school calendar and keep sessions short and purposeful.",
            "Guard against power dynamics: separate the study from teachers' authority and avoid unequal rewards.",
            "Laws such as GDPR, FERPA and COPPA may apply; check specifics with a data protection adviser.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which statement about consent and assent is correct?",
            options: [
              "Once a parent consents, the child's agreement is a courtesy",
              "Assent is only needed for children over 12",
              "Assent replaces the need for parental consent",
              "A child's refusal is respected even when a parent has consented",
            ],
            answer: 3,
            feedback: [
              "Assent is not a courtesy; it can override the parent's consent for participation.",
              "Assent should be sought from children of all ages, in age-appropriate language.",
              "For children below the relevant age, parental consent is still needed alongside assent.",
              "Correct: assent is genuine agreement, and refusal is honoured.",
            ],
            explain: "Consent from a parent and assent from the child work together. Either one saying no means the child does not take part.",
          },
          {
            type: "scenario",
            scenario: "Halfway through a session, an 8-year-old stops talking, slumps in the chair and keeps looking at the door, but has not said they want to stop.",
            prompt: "What is the best response?",
            options: [
              "Pause and ask gently whether they would like to keep going or stop now",
              "Continue silently so as not to influence the think-aloud data",
              "Offer a sticker for finishing the remaining tasks",
              "Remind them that they agreed to take part and only two tasks remain",
            ],
            answer: 0,
            feedback: [
              "Correct: non-verbal signs may mean withdrawal, so check in without pressure.",
              "Data quality never outranks a participant's wellbeing and choice.",
              "A reward to keep going is an inducement that undermines withdrawal.",
              "Reminding them of their agreement is pressure to continue.",
            ],
            explain: "Consent is ongoing. Watch for non-verbal signs of withdrawal and give a genuine choice to stop.",
          },
          {
            type: "multi",
            prompt: "Which items should normally be kept out of the study data and held only in the separate consent record? Select all that apply.",
            options: ["Parent's email address", "Age band", "Task outcome", "Learner's full name"],
            answers: [0, 3],
            feedback: [
              "Yes: contact details are needed for consent and incentives, not analysis.",
              "No: an age band is a minimised attribute that helps analysis.",
              "No: task outcomes are core study data.",
              "Yes: study data uses participant codes instead of names.",
            ],
            explain: "Keep identifying details in the consent record and link to study data only through a participant code.",
          },
          {
            type: "fill",
            prompt: "Replacing a learner's name with a code such as P07, so that data can only be linked back using separately held information, is called ____.",
            accept: ["pseudonymisation", "pseudonymization", "pseudonymising", "pseudonymizing"],
            explain: "Pseudonymised data can still be re-identified with the separately held key, so it is still personal data and must be protected.",
          },
          {
            type: "debug",
            prompt: "This minimisation function is meant to remove direct identifiers. Click the line that leaks identifying data.",
            language: "javascript",
            code: `function minimise(r, code) {
  return {
    participant: code,
    ageBand: r.ageYears <= 10 ? "8-10" : "11-13",
    email: r.email,
    outcome: r.outcome,
  };
}`,
            answerLine: 5,
            fix: "    // email removed: keep it only in the consent record",
            explain: "The email address is a direct identifier and is not needed to analyse task outcomes, so it should not be copied into study data.",
          },
          {
            type: "single",
            prompt: "Why should pupils who take part not receive extra break time that their classmates miss?",
            options: [
              "It would bias the SUS scores downwards",
              "It pressures pupils to take part and singles out those who decline",
              "It makes the sessions harder to schedule around the school timetable",
              "Break time is too small an incentive to matter, so it changes nothing",
            ],
            answer: 1,
            feedback: [
              "If anything, rewards could bias ratings upwards, but the main issue is voluntariness.",
              "Correct: unequal privileges undermine voluntary participation and make non-participants stand out.",
              "Scheduling is not the ethical problem.",
              "The issue is fairness and pressure, not the size of the reward.",
            ],
            explain: "Rewards in schools must not create pressure to take part or disadvantage pupils who say no.",
          },
        ],
      },
    },
    {
      id: "planning-a-study",
      title: "Planning a study",
      summary: "Research questions, choosing methods, participant criteria, honest sample sizes, recruitment and incentives.",
      lessons: [
        {
          id: "research-questions-and-plans",
          title: "Research questions and the study plan",
          objectives: [
            "Distinguish formative from summative usability studies",
            "Write research questions that are specific, answerable and tied to a decision",
            "Trace each research question to tasks and measures in a study plan",
          ],
          body: `Every good usability study starts with a question someone needs answered. Without one, sessions drift, notes pile up, and the report becomes a list of everything anybody noticed. A clear plan also protects participants: if you cannot say why you need a child's time and data, you should not be asking for them.

## Formative or summative

Usability studies usually serve one of two purposes:

- **Formative** studies help you *form* the design. They aim to find problems and understand why they happen, so you can fix them. They are mostly qualitative, use small samples and run repeatedly during development.
- **Summative** studies *sum up* how well a design performs, often against a target or a previous version. They need defined metrics, consistent procedures and larger samples.

Most educational app teams need formative studies most of the time. Summative measurement becomes important when a school or funder asks "how usable is it?" and expects a number, or when you need to show that a redesign improved things.

## Writing research questions

A good research question is specific about **who**, **what** and **where**, and its answer will change a decision.

| Vague | Specific and answerable |
|---|---|
| Is the app easy to use? | Can learners aged 7 to 9 log in on shared class tablets and start the day's practice without adult help? |
| Do teachers like the dashboard? | Can teachers identify which pupils were stuck on the same question within 30 seconds, mid-lesson? |
| Is the new design better? | Do more learners find the replay-audio button in the new design than in the current one? |

Notice how the specific versions suggest tasks and measures directly. "Without adult help" defines success. "Within 30 seconds" reflects the classroom clock from the first module.

:::warning Common mistake
Writing research questions about the app's features rather than users' goals, such as "Test the new menu". A feature list tells you what to look at but not what success means. Ask what a specific user is trying to achieve with the feature.
:::

## From questions to tasks and measures

A study plan should let anyone trace each research question through to the evidence that will answer it. A simple way is to store the plan as structured data that the whole team can review:

:::example A traceable study plan (synthetic)
\`\`\`json
{
  "study": "SpellQuest round 2 (formative)",
  "researchQuestions": [
    { "id": "RQ1", "text": "Can learners aged 7-9 log in on shared tablets and start practice without help?" },
    { "id": "RQ2", "text": "Can teachers see who did not finish within 30 seconds after the lesson?" }
  ],
  "tasks": [
    { "id": "T1", "answers": "RQ1", "group": "learner", "scenario": "Your teacher says it's time for spelling practice. Get ready to start today's words." },
    { "id": "T2", "answers": "RQ2", "group": "teacher", "scenario": "The lesson has just ended. Find out which pupils still need to finish today's practice." }
  ],
  "measures": ["task success level", "time on task", "assists given", "SEQ after each task"],
  "participants": { "learner": 5, "teacher": 3 },
  "conditions": { "device": "shared class tablet", "network": "throttled to classroom share", "lessonMinutes": 40 },
  "dataRetention": "delete recordings by 2027-06-30"
}
\`\`\`

Each task names the research question it answers. If a task answers nothing, cut it. If a research question has no task, the study cannot answer it.
:::

## Sections of a study plan

A complete plan, usually one to three pages, covers:

1. **Background and decisions**: what the team needs to decide and by when.
2. **Research questions**, numbered.
3. **Method**: moderated or unmoderated, remote or in person, and why.
4. **Participants**: groups, criteria, numbers and recruitment.
5. **Tasks and measures**, traced to research questions.
6. **Classroom conditions**: devices, network and time limits.
7. **Ethics and data**: consent, assent, safeguarding, data table and deletion date.
8. **Schedule and roles**: facilitator, note-taker, observers.

## Real-world application

Share the plan with stakeholders before recruiting. Ask each of them: "If we answered these questions, would you know what to do next?" If someone says no, a question is missing or vague. That conversation is far cheaper than discovering after six sessions that the study answered the wrong question.`,
          keyTerms: [
            {
              term: "Formative study",
              definition: "A study that aims to find and understand problems so the design can be improved.",
            },
            {
              term: "Summative study",
              definition: "A study that measures how well a design performs, often against a benchmark or previous version.",
            },
            {
              term: "Research question",
              definition: "A specific, answerable question about users and tasks whose answer informs a decision.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Vague or answerable?",
            prompt: "Classify each research question as too vague to plan from, or specific enough to turn into tasks and measures.",
            categories: ["Too vague", "Specific and answerable"],
            items: [
              {
                text: "Is the reading app good for children?",
                category: "Too vague",
              },
              {
                text: "Can parents find this week's homework on a phone without logging in more than once?",
                category: "Specific and answerable",
              },
              {
                text: "Test the new teacher dashboard",
                category: "Too vague",
              },
              {
                text: "Do learners aged 10 to 11 notice the feedback message after a wrong answer in the fractions activity?",
                category: "Specific and answerable",
              },
              {
                text: "What do users think of the app?",
                category: "Too vague",
              },
              {
                text: "Can administrators correct a failed roster import without contacting support?",
                category: "Specific and answerable",
              },
            ],
            explain: "Answerable questions name a user group, a goal and what success looks like. Vague questions name the app or a feature without saying who is trying to do what.",
          },
          check: [
            {
              type: "single",
              prompt: "A team wants to find out why teachers abandon the assignment feature, so it can redesign it. What kind of study fits best?",
              options: [
                "An A/B test of two random button colours",
                "A survey asking teachers to rate the feature from 1 to 10",
                "A formative, mostly qualitative study with a small number of teachers",
                "A summative study with 40 teachers to measure the abandonment rate precisely",
              ],
              answer: 2,
              feedback: [
                "An A/B test without understanding the problem tests a guess.",
                "A rating says how teachers feel, not why the feature fails.",
                "Correct: understanding why something fails, in order to redesign it, is formative work.",
                "Precise measurement does not explain why teachers abandon the feature.",
              ],
              explain: "Formative studies find and explain problems. Summative studies measure performance once you know what to measure.",
            },
          ],
          takeaways: [
            "Formative studies find and explain problems; summative studies measure performance.",
            "Good research questions name the user group, the goal and what success means.",
            "Trace every task to a research question, and every research question to at least one task.",
            "Share the plan with stakeholders before recruiting to check it answers their decisions.",
          ],
        },
        {
          id: "choosing-methods",
          title: "Choosing methods",
          objectives: [
            "Compare moderated, unmoderated, remote and in-person testing for educational contexts",
            "Decide when inspection methods such as heuristic evaluation and cognitive walkthrough fit",
            "Explain the special difficulties of A/B testing in classrooms",
          ],
          body: `There is no single best usability method. Each one answers some questions well and others badly, costs different amounts and puts different demands on participants. In education, the age of participants and the classroom setting narrow the choice further. This lesson recaps the main methods and focuses on what changes when your users are learners and teachers. The [UI/UX Fundamentals](#/course/uiux-fundamentals) course introduces several of them in more general terms.

## Moderated or unmoderated

In a **moderated** test, a facilitator gives tasks, watches, and asks follow-up questions. In an **unmoderated** test, participants work alone through tasks presented by a testing tool, which records their screen and answers.

- Moderated testing lets you explore *why*, adapt to the participant, and look after their wellbeing. It suits children, who may not read written task instructions reliably, and anyone who needs reassurance.
- Unmoderated testing is cheaper and faster per participant and can reach more people. It suits adults such as teachers and parents, simple tasks, and later rounds when you know what to measure. It is a poor fit for young children, who need an adult present and cannot be relied on to follow written instructions alone.

## Remote or in person

**Remote** sessions over video calls reach teachers and parents in many places and fit around their schedules. **In-person** sessions let you see the device, the room and body language, and they are usually the better choice for young learners and for testing classroom conditions such as shared tablets. A remote session with a child needs a parent, carer or teacher in the room.

## Inspection methods

Inspection methods use experts instead of participants, so they protect learners' time:

- **Heuristic evaluation**: several evaluators independently check the interface against usability principles, then merge their findings. For children's apps, add age-specific checks such as "instructions do not depend on reading" and "touch targets suit small hands".
- **Cognitive walkthrough**: evaluators step through a task as a new user, asking four questions at each step: will users try to achieve the right result, will they notice the correct action is available, will they associate that action with the result they want, and after the action, will they see progress towards the goal? It is strongest for learnability, which makes it valuable for apps that learners use only occasionally.

Inspections are a good first pass before testing with children. They find obvious problems cheaply, so participants' time is spent on problems only real users can reveal. They do not replace testing, because experts are poor at predicting what a seven-year-old will do.

## Comparative methods and A/B testing

An **A/B test** shows different versions to different users and compares a metric, such as completion rate. It works well for large consumer products. In schools it is harder:

- **Clustering.** Pupils in the same class share a teacher, a timetable and each other's help, so their results are not independent. You often need to randomise whole classes, not individual pupils, which means many classes.
- **Sample size.** Detecting a modest difference reliably needs far more users than a typical school pilot provides.
- **Ethics.** If version B is expected to help learning, deliberately withholding it from some classes needs justification and, often, ethics review.

For most educational teams, a small **within-subjects comparison** in moderated sessions, where each participant tries both designs in a counterbalanced order, is more realistic for finding *which design causes fewer problems*. Save true A/B tests for questions you can answer with large numbers of users.

:::example Choosing methods for one product
For a synthetic history app used by 11- to 14-year-olds and their teachers, a team plans:

| Question | Method | Why |
|---|---|---|
| Are there obvious problems in the new timeline screen? | Heuristic evaluation by three team members | Cheap first pass before involving pupils |
| Can pupils use the timeline to answer a source question? | Moderated, in-person think-aloud with five pupils | Needs observation of reasoning and care for minors |
| Can teachers set up a timeline assignment? | Moderated remote sessions with four teachers | Teachers are spread across schools |
| Does a shorter onboarding raise completion of the first activity across all schools? | A/B test randomised by class, after launch | Needs large numbers, compares one metric |
:::

:::warning Common mistake
Choosing unmoderated remote testing for young children because it is cheap. Children may misread tasks, get stuck with nobody to help or stop, and nobody is there to check they are comfortable. The data you save money on is unreliable and the session may be unsafe.
:::

## Real-world application

In your study plan, justify each method in one sentence that names the research question and the participant group. If you cannot write that sentence, the method probably does not fit.`,
          keyTerms: [
            {
              term: "Moderated test",
              definition: "A session in which a facilitator gives tasks, observes and asks follow-up questions.",
            },
            {
              term: "Cognitive walkthrough",
              definition: "An inspection that steps through a task as a new user, asking four questions at each step.",
            },
            {
              term: "Cluster randomisation",
              definition: "Assigning whole groups, such as classes, to conditions because individuals within a group influence each other.",
            },
            {
              term: "Within-subjects design",
              definition: "A comparison in which each participant tries every design, usually in a counterbalanced order.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each need to a method",
            prompt: "Match each research need for an educational app to the method that fits it best.",
            pairs: [
              [
                "Find out why 7-year-olds struggle to start an activity",
                "Moderated, in-person think-aloud sessions",
              ],
              [
                "Check whether occasional users can learn a new task flow, before recruiting anyone",
                "Cognitive walkthrough",
              ],
              [
                "Get quick feedback from 30 teachers in different regions on a simple settings task",
                "Unmoderated remote test",
              ],
              [
                "Catch obvious interface problems cheaply before testing with pupils",
                "Heuristic evaluation",
              ],
              [
                "Compare first-activity completion between two onboarding designs across hundreds of classes",
                "A/B test randomised by class",
              ],
            ],
            explain: "Methods fit questions and participants. Children and 'why' questions need moderation; inspections protect participants' time; unmoderated testing suits simple adult tasks at scale; A/B tests need large numbers and cluster randomisation in schools.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A start-up wants to A/B test two versions of a phonics game with 40 pupils from two classes in one school, randomising individual pupils, to prove which version improves reading.",
              prompt: "What is the strongest concern with this plan?",
              options: [
                "The test should be unmoderated so pupils behave naturally",
                "Randomising individuals is the right choice, since it gives the most comparable groups",
                "The study should use five pupils per version, as the five-user guideline suggests",
                "Classmates influence each other and 40 pupils cannot prove a learning effect",
              ],
              answer: 3,
              feedback: [
                "Moderation is not the core problem here, and young pupils usually need it anyway.",
                "In classrooms, randomising individuals ignores the fact that classmates share teaching and help each other.",
                "Five users per version is a qualitative heuristic and does not apply to A/B tests.",
                "Correct: clustering, small samples and the leap to proving learning all undermine the plan.",
              ],
              explain: "Classroom A/B tests need cluster randomisation and large samples, and proving learning effects needs a proper learning evaluation.",
            },
          ],
          takeaways: [
            "Moderated, in-person sessions suit young learners; unmoderated remote tests suit simple adult tasks.",
            "Heuristic evaluations and cognitive walkthroughs find problems cheaply and protect participants' time.",
            "Classroom A/B tests need cluster randomisation, large samples and an ethical justification.",
            "Justify each method by naming the research question and participant group it serves.",
          ],
          resources: [
            {
              title: "Evaluate Interface Learnability with Cognitive Walkthroughs (NN/g)",
              url: "https://www.nngroup.com/articles/cognitive-walkthroughs/",
              note: "The four walkthrough questions",
            },
            {
              title: "Heuristic Evaluations: How to Conduct (NN/g)",
              url: "https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/",
              note: "Step-by-step process with independent evaluators",
            },
          ],
        },
        {
          id: "participants-and-sample-size",
          title: "Participant criteria and sample size",
          objectives: [
            "Define participant criteria for each user group in an educational study",
            "Calculate the share of problems the five-user model predicts, and explain its limits",
            "Choose sample sizes for qualitative and quantitative studies honestly",
          ],
          body: `"How many participants do we need?" is the most common planning question in usability research, and the most commonly misanswered. The honest answer depends on whether you are finding problems or measuring performance, and on how many distinct user groups you have.

## Participant criteria

Start with criteria, not numbers. For each user group, write who qualifies and who does not:

- **Learners**: age band, reading level if relevant, experience with tablets or laptops, whether they have used this app before, and any access needs you want to include.
- **Teachers**: subject and phase taught, experience with the app or similar tools, and whether they set up classes themselves.
- **Exclusions**: people who work on the product, relatives of the team, and anyone whose results would not represent real users.

Aim for a spread within each group. Five confident tablet users from one advanced class will miss problems that less experienced learners hit immediately.

## The five-user model

Jakob Nielsen's 2000 article "Why You Only Need to Test with 5 Users" builds on a model he published with Thomas Landauer in 1993. If one participant finds a proportion *L* of the problems in an interface, then *n* participants are predicted to find:

\`\`\`javascript
const found = 1 - (1 - L) ** n;
\`\`\`

Nielsen reported a typical value of *L* = 0.31, averaged across many projects. Plugging in the numbers:

:::example Working through the model
\`\`\`javascript
const L = 0.31;
for (const n of [1, 3, 5, 10, 15]) {
  console.log(n, (1 - (1 - L) ** n).toFixed(3));
}
// 1 0.310
// 3 0.671
// 5 0.844
// 10 0.976
// 15 0.996
\`\`\`

Five participants give about 84%, which Nielsen rounds to 85%. His article recommends spending a budget of 15 participants on three rounds of five, fixing problems between rounds, rather than one round of fifteen.
:::

## The limits of the model

The five-user rule is often quoted without its conditions:

1. **L is an average from early-1990s projects.** In a mature or complex product, or with very varied users, each participant may reveal far less. If *L* were 0.10, five participants would find only about 41% of problems.
2. **It applies to one user group.** Nielsen's own article recommends three to four participants from each group when you test two groups, and three from each when you test three or more. An app with learners, teachers and parents therefore needs more participants in total, not five.
3. **It assumes every problem is equally likely to be found.** Rare but severe problems, such as one that only affects screen-reader users, may be missed entirely by five participants who do not use screen readers.
4. **It is about finding problems, not measuring.** Five participants cannot give you a reliable success rate or SUS score.

:::warning Common mistake
Saying "five users find 85% of all problems" as if it were a law. It is a model with an average parameter. Treat five per group per round as a sensible starting point for formative testing, and plan more rounds rather than assuming one round found almost everything.
:::

## Quantitative studies need far more

When you need a number, such as a task success rate or a SUS score to report to a funder, you need enough participants for a useful confidence interval. Nielsen Norman Group's current guidance (Budiu and Moran, 2021) suggests around **40 participants** for most quantitative studies. That figure comes from calculating a binary metric such as success rate with a margin of error of about 15 percentage points at 95% confidence. You can accept fewer participants if you accept a wider margin of error, and module 6 shows you how to calculate and report that honestly.

## Real-world application

For a typical formative round of an educational app, a defensible plan might be five learners from the target age band and three or four teachers, with a second round after fixes. Write the reasoning into your plan: which groups, how many each, and why that is enough for finding problems but not for measurement.`,
          keyTerms: [
            {
              term: "Participant criteria",
              definition: "The characteristics that make someone eligible or ineligible to represent a user group in a study.",
            },
            {
              term: "Problem discovery rate (L)",
              definition: "In the Nielsen and Landauer model, the average proportion of usability problems a single participant reveals.",
            },
            {
              term: "Margin of error",
              definition: "Half the width of a confidence interval; how far the true value may plausibly lie from the estimate.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Explore the problem discovery model",
            prompt: `Write two functions based on the Nielsen and Landauer model.

1. \`problemsFound(L, n)\` returns the predicted proportion of problems found by \`n\` participants: \`1 - (1 - L) ** n\`.
2. \`usersNeeded(L, target)\` returns the **smallest whole number** of participants for which \`problemsFound(L, n)\` is at least \`target\`. Use a loop that starts at \`n = 1\` (do not use logarithms, which can round the wrong way at the boundary).

Check your intuition: with \`L = 0.31\`, five users give about 0.844, so reaching a 0.85 target actually needs six.`,
            starter: `function problemsFound(L, n) {
  return 0;
}

function usersNeeded(L, target) {
  return 0;
}
`,
            solution: `function problemsFound(L, n) {
  return 1 - (1 - L) ** n;
}

function usersNeeded(L, target) {
  let n = 1;
  while (problemsFound(L, n) < target) {
    n += 1;
  }
  return n;
}
`,
            tests: [
              {
                name: "five users with L = 0.31 find about 84.4%",
                check: "Math.abs(problemsFound(0.31, 5) - 0.8436) < 0.0005",
              },
              {
                name: "one user finds exactly L",
                check: "Math.abs(problemsFound(0.31, 1) - 0.31) < 1e-12",
              },
              {
                name: "an 85% target needs six users when L = 0.31",
                check: "usersNeeded(0.31, 0.85) === 6",
              },
              {
                name: "a 99% target needs 13 users when L = 0.31",
                check: "usersNeeded(0.31, 0.99) === 13",
              },
              {
                name: "a lower discovery rate needs many more users",
                check: "usersNeeded(0.1, 0.85) === 19",
              },
            ],
            hints: [
              "In JavaScript, ** is the exponent operator: (1 - L) ** n.",
              "Start n at 1 and increase it while problemsFound(L, n) is still below the target.",
              "Return n as soon as the loop condition fails.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which statements about the five-user guideline are accurate? Select all that apply.",
              options: [
                "With three distinct user groups, Nielsen suggested about three per group",
                "Nielsen recommended iterative rounds, such as three rounds of five",
                "It assumes each participant finds, on average, about 31% of problems",
                "Five participants are enough for a reliable SUS score or task time",
                "Nielsen said five users find nearly all problems, so later rounds are rarely needed",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Yes: his article recommends three per group when there are three or more groups.",
                "Yes: the point of the article was iteration, testing fixes in later rounds.",
                "Yes: L = 0.31 was the average discovery rate Nielsen reported.",
                "No: the five-user model predicts how many problems you find; it says nothing about how many people you need to measure a SUS score or task time.",
                "No: the model predicts about 85% from five users, and Nielsen argued for further rounds to test the fixes.",
              ],
              explain: "The five-user guideline is a model for discovering problems in one group per round, not a rule for measurement.",
            },
          ],
          takeaways: [
            "Define participant criteria for each user group before choosing numbers.",
            "The model predicts 1 - (1 - L)^n of problems found; with L = 0.31, five users find about 84%.",
            "Multiple user groups need participants from each group, and lower discovery rates need more people.",
            "Quantitative studies need far more participants, around 40 in current NN/g guidance.",
          ],
          resources: [
            {
              title: "Why You Only Need to Test with 5 Users (NN/g)",
              url: "https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/",
              note: "The original 2000 article, including guidance for several user groups",
            },
            {
              title: "Why 5 Participants Are Okay in a Qualitative Study, but Not in a Quantitative One (NN/g)",
              url: "https://www.nngroup.com/articles/5-test-users-qual-quant/",
              note: "Budiu's explanation of the difference",
            },
          ],
        },
        {
          id: "recruitment-and-incentives",
          title: "Recruitment, screening and incentives",
          objectives: [
            "Recruit participants who represent each user group, avoiding convenience samples",
            "Write screener rules and apply quotas fairly",
            "Choose incentives that are proportionate and do not pressure participation",
          ],
          body: `Recruitment decides whose experience your study captures. A perfect script run with the wrong participants produces confident, misleading results. In education, recruitment also passes through schools and families, so it needs more lead time and more care than recruiting adults for a consumer app.

## Where participants come from

- **Partner schools**: the most realistic source of learners and teachers, reached through gatekeepers as described in the ethics module.
- **Teacher networks and professional communities**: good for remote teacher sessions.
- **Parent groups and community organisations**: useful for home-use studies, with consent going directly to families.
- **Existing users**: often willing, but already familiar with the app, so not representative of new users.

Avoid **convenience samples**, such as colleagues' children or the teacher's most confident pupils. They are easy to reach and systematically different from typical users.

## Screeners and quotas

A **screener** is a short set of questions that decides whether someone is eligible and which group they belong to. For learners, the screener is usually completed by a parent or teacher. Keep it minimal: ask only what you need to place and include people, consistent with data minimisation.

A **quota** sets how many participants you need from each group. Quotas stop one easy-to-reach group filling the study. When candidates arrive in order, you take eligible people until each quota is full and record any shortfall, so you can report it honestly or recruit further.

:::example Applying a screener with quotas
A synthetic study needs 2 learners aged 8 to 10 and 1 teacher. Candidates arrive in this order:

| id | group | related to team | available |
|---|---|---|---|
| c1 | learner-8-10 | no | yes |
| c2 | teacher | yes | yes |
| c3 | learner-8-10 | no | no |
| c4 | learner-8-10 | no | yes |
| c5 | learner-8-10 | no | yes |

c2 is excluded because they are related to the team, and c3 is not available. The selection is c1 and c4 for learners. c5 is eligible but the learner quota is already full. The teacher quota has a shortfall of 1, which the team must fill before the study can answer its teacher research question.
:::

## Over-recruiting and no-shows

Sessions in schools get cancelled by illness, trips and timetable changes. Recruit one or two reserves per group and confirm sessions the day before with the school or family. Do not run a session with a reserve who does not meet the criteria just to fill a slot.

## Incentives

Incentives thank people for their time. They must be **proportionate**, so they do not pressure people into taking part or make it hard to withdraw. BERA's guidance also asks researchers to acknowledge incentives when reporting.

| Participant | Common appropriate incentive | Avoid |
|---|---|---|
| Teacher | Payment or voucher for their time, where their employer allows it | Payments large enough to feel like an obligation |
| Child | A small token such as a certificate or book voucher, often given to the parent | Rewards that classmates see and envy, or anything tied to grades |
| School | A findings summary, free product access or a donation of resources | Anything that makes the head teacher feel they must supply pupils |
| Parent | A voucher for their time in home-use sessions | Incentives that depend on the child completing every task |

An incentive must never depend on finishing the session. Someone who withdraws after five minutes still receives what was promised.

:::warning Common mistake
Making the incentive conditional on completion, such as "a £10 voucher when you finish all tasks". It turns withdrawal into a financial loss and pressures participants, especially children, to continue when they want to stop.
:::

## Real-world application

Include in your study plan a recruitment table with each group, its criteria, its quota, the source of candidates, reserves and the incentive. It makes your sample visible to reviewers, and it lets you report exactly how far your actual sample matched the plan.`,
          keyTerms: [
            {
              term: "Screener",
              definition: "A short questionnaire that decides whether a candidate is eligible and which group they belong to.",
            },
            {
              term: "Quota",
              definition: "The number of participants needed from a particular group.",
            },
            {
              term: "Convenience sample",
              definition: "Participants chosen because they are easy to reach, who often differ systematically from typical users.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Select participants with quotas",
            prompt: `Write \`selectParticipants(candidates, quotas)\`.

- \`candidates\` is an array of objects \`{ id, group, relatedToTeam, available }\`, in the order they applied.
- \`quotas\` maps each group to the number needed, for example \`{ "learner-8-10": 2, teacher: 1 }\`.

A candidate is **eligible** if \`relatedToTeam\` is false and \`available\` is true. Go through candidates in order and select eligible ones while their group's quota is not yet full. Ignore groups that are not in \`quotas\`.

Return \`{ selected, shortfall }\`, where \`selected\` is an array of ids in selection order and \`shortfall\` maps each group that did **not** fill its quota to the number still needed. Groups that filled their quota do not appear in \`shortfall\`.`,
            starter: `function selectParticipants(candidates, quotas) {
  const selected = [];
  const shortfall = {};
  // Go through candidates in order and fill each quota.
  return { selected, shortfall };
}
`,
            solution: `function selectParticipants(candidates, quotas) {
  const counts = {};
  const selected = [];
  for (const c of candidates) {
    if (!(c.group in quotas)) continue;
    if (c.relatedToTeam || !c.available) continue;
    const have = counts[c.group] || 0;
    if (have < quotas[c.group]) {
      selected.push(c.id);
      counts[c.group] = have + 1;
    }
  }
  const shortfall = {};
  for (const group of Object.keys(quotas)) {
    const missing = quotas[group] - (counts[group] || 0);
    if (missing > 0) shortfall[group] = missing;
  }
  return { selected, shortfall };
}
`,
            tests: [
              {
                name: "matches the worked example",
                check: "(() => { const r = selectParticipants([{ id: 'c1', group: 'learner-8-10', relatedToTeam: false, available: true }, { id: 'c2', group: 'teacher', relatedToTeam: true, available: true }, { id: 'c3', group: 'learner-8-10', relatedToTeam: false, available: false }, { id: 'c4', group: 'learner-8-10', relatedToTeam: false, available: true }, { id: 'c5', group: 'learner-8-10', relatedToTeam: false, available: true }], { 'learner-8-10': 2, teacher: 1 }); return JSON.stringify(r.selected) === '[\"c1\",\"c4\"]' && JSON.stringify(r.shortfall) === '{\"teacher\":1}'; })()",
              },
              {
                name: "filled quotas give an empty shortfall",
                check: "JSON.stringify(selectParticipants([{ id: 'a', group: 'teacher', relatedToTeam: false, available: true }], { teacher: 1 }).shortfall) === '{}'",
              },
              {
                name: "groups without a quota are ignored",
                check: "selectParticipants([{ id: 'p', group: 'parent', relatedToTeam: false, available: true }], { teacher: 1 }).selected.length === 0",
              },
              {
                name: "an empty candidate list reports every quota as a shortfall",
                check: "JSON.stringify(selectParticipants([], { teacher: 2, 'learner-8-10': 3 }).shortfall) === '{\"teacher\":2,\"learner-8-10\":3}'",
              },
            ],
            hints: [
              "Keep a counts object that records how many you have selected per group.",
              "Skip candidates whose group is not a key of quotas, or who are related to the team or unavailable.",
              "After the loop, compute quotas[group] - counts[group] for each group and keep only positive values.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which incentive plan for a study with 9-year-olds is most appropriate?",
              options: [
                "A small book voucher to each family, whether or not the child finishes",
                "A games console prize draw, entered by every child who completes all the tasks",
                "No incentive at all, since any reward could pressure children to take part",
                "Extra merit points on the school's reward chart for participants",
              ],
              answer: 0,
              feedback: [
                "Correct: it is proportionate, goes through the family, and does not depend on completion.",
                "Large, conditional prizes pressure children to continue and undermine withdrawal.",
                "Small, proportionate thank-yous are acceptable and widely used; what matters is that they do not depend on completion.",
                "School rewards mix the study with school authority and disadvantage non-participants.",
              ],
              explain: "Incentives should be proportionate, unconditional on completion, and kept separate from school rewards.",
            },
          ],
          takeaways: [
            "Recruit from realistic sources and avoid convenience samples such as colleagues' children.",
            "Use a minimal screener and quotas so each user group is represented as planned.",
            "Recruit reserves for no-shows, but never relax criteria just to fill a slot.",
            "Keep incentives proportionate and never conditional on finishing the session.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "Using the model found = 1 - (1 - L)^n with L = 0.31, five participants are predicted to find about ____ percent of problems (to the nearest whole number).",
            accept: ["84", "84%", "84 percent"],
            explain: "1 - 0.69^5 = 0.8436, so about 84%. Nielsen rounds this to 85% in his article.",
          },
          {
            type: "scenario",
            scenario: "A team will test a homework app used by pupils aged 11 to 13, their teachers and their parents. The product manager says: \"Five users find 85% of problems, so let's recruit five people in total.\"",
            prompt: "What is the best response?",
            options: [
              "Test only with teachers, because they can speak for pupils and parents",
              "Recruit three or four per group, since the model applies per group, then retest",
              "Recruit 40 participants from each group because usability studies need large samples",
              "Five in total is correct because the rule applies to the whole product",
            ],
            answer: 1,
            feedback: [
              "Teachers' views about other groups are predictions, not observations.",
              "Correct: the model applies per user group, and iteration matters more than one big round.",
              "Forty per group is for quantitative measurement, not formative problem finding.",
              "Five people spread over three groups gives one or two per group, which misses group-specific problems.",
            ],
            explain: "With several distinct groups, recruit a few from each group per round and iterate.",
          },
          {
            type: "single",
            prompt: "Why is unmoderated remote testing a poor fit for 6-year-old learners?",
            options: [
              "Unmoderated tools cannot capture think-aloud audio from tablets",
              "Six-year-olds cannot use touchscreens without an adult holding the device",
              "They may not read the tasks, and no adult is there if they get stuck or upset",
              "Unmoderated tools cannot record touchscreens",
            ],
            answer: 2,
            feedback: [
              "Many tools capture audio on tablets; the issue is the participants' needs.",
              "Many six-year-olds use touchscreens independently; the issues are reading, getting stuck and wellbeing.",
              "Correct: data quality and wellbeing both depend on an adult being present.",
              "Many tools can record touchscreens; the issue is the participants' needs.",
            ],
            explain: "Young children need moderation for both reliable tasks and safeguarding.",
          },
          {
            type: "code",
            prompt: "Complete the loop condition so the function returns the smallest number of users that reaches the target.",
            language: "javascript",
            code: `let n = 1;
while (problemsFound(L, n) ____ target) {
  n += 1;
}
return n;`,
            accept: ["<"],
            explain: "Keep increasing n while the proportion found is still below the target. The loop stops at the first n that reaches it.",
          },
          {
            type: "multi",
            prompt: "Which are good reasons to run a cognitive walkthrough before testing with pupils? Select all that apply.",
            options: [
              "It can be done on an early prototype",
              "It focuses on learnability for new or occasional users",
              "Experts can predict reliably how 7-year-olds will behave",
              "It finds some problems without using children's time",
              "It measures how satisfied pupils feel with the app",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: it needs only a task and a prototype or design.",
              "Yes: walkthroughs ask whether a new user would know what to do at each step.",
              "No: experts are poor predictors of children's behaviour, so testing is still needed.",
              "Yes: inspections protect participants' time for problems only they can reveal.",
              "No: a walkthrough involves no pupils, so it cannot measure their satisfaction.",
            ],
            explain: "Inspections are an efficient first pass, but they complement rather than replace testing with real users.",
          },
          {
            type: "order",
            prompt: "Put these planning steps in a sensible order.",
            items: [
              "Agree the decisions the study must inform",
              "Write specific research questions",
              "Choose methods and participant groups",
              "Write tasks and measures traced to each research question",
              "Recruit participants using screeners and quotas",
            ],
            explain: "Decisions drive research questions, questions drive methods and participants, and tasks follow from questions. Recruitment comes last, once you know exactly whom you need.",
          },
        ],
      },
    },
    {
      id: "tasks-scripts-and-pilots",
      title: "Tasks, scripts and pilot sessions",
      summary: "Writing realistic, non-leading task scenarios, building the test script and moderator guide, and piloting before real sessions.",
      lessons: [
        {
          id: "writing-task-scenarios",
          title: "Writing realistic, non-leading task scenarios",
          objectives: [
            "Write task scenarios that give a realistic goal without revealing how to achieve it",
            "Adapt scenario wording to learners of different ages and to teachers",
            "Detect leading words and interface labels in scenario text",
          ],
          body: `A task scenario is the short piece of text, or speech, that tells a participant what to try to do. It is the most powerful lever you have over a session's results. A good scenario gives a realistic reason to act and a clear goal. A bad one tells the participant which button to press, and the session then tests their ability to follow instructions rather than the interface.

## What makes a good scenario

- **A realistic goal and context.** "It's the end of the lesson and you want to know who still needs to finish" gives a teacher a reason to act, as they would in real life.
- **No interface words.** If the button says "My Words", do not write "go to My Words". Use the participant's language for the goal: "find the words you need to practise this week".
- **A clear end point.** The participant, and you, should know when the task is done. "Find out which pupils have not finished" ends when they can name them.
- **One goal per task.** Combining "log in, find the activity and change the font size" makes it impossible to tell which part caused a failure.
- **No judgement words.** "Easily", "simply" and "just" imply the task should be easy, which makes participants feel foolish when it is not and less willing to say so.

:::example From leading to neutral
Here is a draft scenario for a synthetic spelling app and two revisions:

| Version | Scenario | Problem |
|---|---|---|
| Draft | "Click the Practice tab and tap Start to begin today's spelling." | Names two interface labels and the exact steps |
| Better | "Just start today's spelling practice. It's simple." | No labels, but "just" and "simple" add pressure |
| Final | "Your teacher says it's time for spelling. Get ready to practise today's words." | Realistic context, clear goal, no labels or judgement |

The final version also matches how a teacher would actually say it in class, which makes the task feel natural for a child.
:::

## Writing for learners of different ages

- **Young children (about 5 to 7)**: speak the scenario rather than giving written text, keep it to one sentence, and use familiar classroom language. Pictures can help set the goal.
- **Older children (about 8 to 12)**: give the scenario on a card as well as saying it, so they can look back at it. Avoid abstract framing like "imagine you are a user".
- **Teenagers**: realistic stakes matter. "You've got a history test on Friday and want to revise the causes of the war" works better than "explore the revision feature".
- **Teachers**: use their real workload. Scenarios grounded in a moment of a lesson, such as "the bell has just gone", test the time pressure they actually face.

## Avoiding hidden leads

Leading can be subtle. Mentioning "the star" when the reward screen shows stars, ordering tasks so the first one teaches the second, or reading a scenario with emphasis on the key word all give hints. Watch for:

1. **Interface labels** copied from the screen.
2. **Action verbs tied to a specific control**, such as "click", "tap" or "swipe", when the real goal is not about the gesture.
3. **Judgement words** such as "easy", "simple", "simply" and "just".

Because scenario sets grow large, teams sometimes run an automatic check that compares each scenario with a list of the app's interface labels and a list of leading words, then flags matches for a human to review. You will build one in the exercise.

:::warning Common mistake
Rescuing a vague goal by adding the steps. If a scenario seems unclear without naming buttons, improve the context or the end point instead. If the goal genuinely cannot be described without naming the feature, that is often a finding: users may not understand what the feature is for.
:::

## Ordering and independence

Order tasks the way they happen in real use, such as logging in before practising, but avoid sequences where one task's answer is revealed by another. Where order does not matter, vary it between participants so that later tasks do not always benefit from practice on earlier ones.

## Real-world application

For each task, write the scenario, the research question it answers, the success criteria and the expected path. Keep the expected path in the moderator guide only, never on the participant's card, so observers know what to watch for without the participant seeing it.`,
          keyTerms: [
            {
              term: "Task scenario",
              definition: "A short, realistic description of a goal that a participant tries to achieve, without revealing how.",
            },
            {
              term: "Leading wording",
              definition: "Words in a task or question that hint at the answer, the path or the expected judgement.",
            },
            {
              term: "Success criteria",
              definition: "A clear statement of what counts as completing a task, written before sessions begin.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Flag leading words in task scenarios",
            prompt: `Write \`leadingTerms(scenario, uiLabels)\`. It returns an array of the terms that appear in the scenario and should be reviewed. Terms come from two lists:

- every label in \`uiLabels\` (labels may contain more than one word, such as \`"My Words"\`)
- these leading words: \`click\`, \`tap\`, \`easy\`, \`simple\`, \`simply\`, \`just\`

Matching rules:

- Ignore case.
- Match **whole words only**: "justice" does not match "just", and "tapping" does not match "tap".
- Treat any character that is not a letter or digit as a word separator.

Return the matched terms **in lower case, without duplicates, sorted alphabetically**.

Example: \`leadingTerms("Just click Start to begin.", ["Start", "My Words"])\` returns \`["click", "just", "start"]\`.`,
            starter: `function leadingTerms(scenario, uiLabels) {
  const leadingWords = ["click", "tap", "easy", "simple", "simply", "just"];
  // Normalise the text, then check each term as a whole word.
  return [];
}
`,
            solution: `function normalise(text) {
  return " " + text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + " ";
}

function leadingTerms(scenario, uiLabels) {
  const leadingWords = ["click", "tap", "easy", "simple", "simply", "just"];
  const text = normalise(scenario);
  const found = new Set();
  for (const term of [...uiLabels, ...leadingWords]) {
    const t = normalise(term).trim();
    if (t && text.includes(" " + t + " ")) found.add(t);
  }
  return [...found].sort();
}
`,
            tests: [
              {
                name: "matches the example",
                check: "JSON.stringify(leadingTerms('Just click Start to begin.', ['Start', 'My Words'])) === '[\"click\",\"just\",\"start\"]'",
              },
              {
                name: "matches multi-word labels",
                check: "JSON.stringify(leadingTerms('Open my words and practise.', ['My Words'])) === '[\"my words\"]'",
              },
              {
                name: "matches whole words only",
                check: "leadingTerms('Tapping on justice is not leading.', []).length === 0",
              },
              {
                name: "a neutral scenario has no terms",
                check: "leadingTerms(\"Your teacher says it's time for spelling. Get ready to practise today's words.\", ['Practice', 'Start', 'My Words']).length === 0",
              },
              {
                name: "removes duplicates and ignores case",
                check: "JSON.stringify(leadingTerms('EASY, easy, Easy!', [])) === '[\"easy\"]'",
              },
            ],
            hints: [
              "Lower-case the text and replace every run of non-letters and non-digits with a single space.",
              "Pad the normalised text with a space at each end, then look for ' ' + term + ' ' to match whole words.",
              "Normalise each label the same way so 'My Words' becomes 'my words'. Collect matches in a Set, then sort.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which task scenario for a teacher is the least leading?",
              options: [
                "Use the dashboard's incomplete list to find out which pupils have not finished today.",
                "Open the Class Progress page and filter by Incomplete to see who still needs to finish.",
                "Quickly and easily check who hasn't finished.",
                "The lesson has ended. Find out which pupils still need to finish today's activity.",
              ],
              answer: 3,
              feedback: [
                "\"Dashboard\" and \"incomplete list\" point at specific interface elements.",
                "This names the page and the filter, so it tests following instructions.",
                "\"Quickly and easily\" adds pressure and implies the task should be simple.",
                "Correct: it gives realistic context and a clear goal without naming controls.",
              ],
              explain: "Neutral scenarios describe the user's goal and context in their own words, not the interface's.",
            },
          ],
          takeaways: [
            "A scenario gives a realistic goal and a clear end point without saying how to achieve it.",
            "Avoid interface labels, control-specific verbs and judgement words such as 'just' or 'easy'.",
            "Speak scenarios to young children and give older children a card they can look back at.",
            "Keep the expected path in the moderator guide, never on the participant's task card.",
          ],
          resources: [
            {
              title: "Task Scenarios for Usability Testing (NN/g)",
              url: "https://www.nngroup.com/articles/task-scenarios-usability-testing/",
              note: "Guidance on realistic, actionable, non-leading tasks",
            },
          ],
        },
        {
          id: "test-script-and-moderator-guide",
          title: "The test script and moderator guide",
          objectives: [
            "Structure a test script from set-up to debrief",
            "Decide which parts of a script are read word for word and which are flexible",
            "Fit a session into the time a school can offer",
          ],
          body: `A test script is the plan for a single session: what happens, in what order, and what the facilitator says. The moderator guide is the facilitator's companion to the script: expected paths, prompts, rules for helping, and what to do if something goes wrong. Together they make sessions consistent, so differences between participants reflect the app rather than how each session was run.

## The parts of a session

1. **Set-up checklist** (before the participant arrives): device charged and logged out, recording tested, network throttled if planned, consent and assent forms ready, task cards in order.
2. **Welcome and consent recap**: who you are, what will happen, that you are testing the app and not them, what is recorded, and that they can stop at any time. With children, this is where you ask for assent.
3. **Warm-up**: two or three easy questions, such as what apps they use at school. It settles nerves and gives useful context.
4. **Think-aloud practice**: a short demonstration and a practice on something unrelated, such as finding a picture in a book or on a simple web page.
5. **Tasks**: each scenario, followed by a short post-task question such as the Single Ease Question (module 6).
6. **Post-test questionnaire**: for adults, often the System Usability Scale; for young children, a simpler, child-friendly rating.
7. **Debrief**: open questions such as "What was the most confusing part?", then a chance for the participant to ask questions.
8. **Thanks and close**: the promised incentive, regardless of how much was completed.

## Verbatim or flexible

Read some parts **word for word**: the consent and assent explanation, the think-aloud instructions and every task scenario. Variations here change what participants understand and make sessions incomparable. Other parts, such as warm-up chat and follow-up questions, can be flexible, as long as the moderator guide lists neutral prompts to draw on.

:::example A timed script for a classroom slot
A synthetic study with 9-year-olds has 25 minutes per pupil, agreed with the school, inside a 40-minute lesson that also covers fetching each pupil and resetting the device.

| Section | Minutes | Notes for the facilitator |
|---|---|---|
| Welcome, assent, recording check | 3 | Read the assent script word for word |
| Warm-up and think-aloud practice | 3 | Practise with a picture-finding activity |
| Task 1: start today's practice (from logged out) | 5 | Expected path: QR badge, class picture, Start |
| Task 2: hear a word again | 3 | Success: replay used without help |
| Task 3: find this week's trophies | 4 | Stop at 4 minutes and record as not completed |
| Child-friendly rating and debrief | 4 | Smiley-face rating, then "What was tricky?" |
| Thanks | 1 | Certificate for every participant |
| **Buffer** | 2 | For late arrivals, toilet breaks or a slow device |

The total is 25 minutes, including a deliberate buffer. Without the buffer, one slow login would push the last task out of the session.
:::

## The moderator guide

For each task, the guide gives the facilitator:

- the scenario text to read
- the success criteria and expected path, for observers only
- a **time limit**, after which the task is ended kindly
- **neutral prompts**, such as "What are you looking for?" and "What do you expect to happen?"
- the **assist ladder** for when someone is stuck (module 5), and how to record each assist
- **stop rules**: signs of distress, a request to stop, or a fire alarm

The guide also lists roles. A facilitator should not also be the main note-taker. A second team member logging observations, with timestamps, frees the facilitator to watch and listen.

:::warning Common mistake
Packing in as many tasks as possible because "we have the child for 25 minutes". Tired participants, especially young ones, give poor data and a poor experience. Three or four well-chosen tasks with a buffer beat seven rushed ones.
:::

## Real-world application

Write the script and guide as one document with clearly marked "read aloud" boxes. Print it for in-person sessions. The day before the first session, read it aloud with a stopwatch: it is the fastest way to discover that your timings are fiction.`,
          keyTerms: [
            {
              term: "Test script",
              definition: "The ordered plan for a session, including the words the facilitator reads aloud.",
            },
            {
              term: "Moderator guide",
              definition: "The facilitator's reference for each task: success criteria, expected path, prompts, time limits, assists and stop rules.",
            },
            {
              term: "Debrief",
              definition: "The closing part of a session in which participants reflect and ask questions.",
            },
          ],
          exercise: {
            type: "order",
            title: "Order the parts of a session",
            prompt: "Put these parts of a moderated usability session in the correct order.",
            items: [
              "Set-up checklist: device logged out, recording tested",
              "Welcome, consent recap and assent",
              "Warm-up questions",
              "Think-aloud practice on an unrelated activity",
              "Task scenarios, each followed by a post-task rating",
              "Post-test questionnaire",
              "Debrief questions",
              "Thanks and incentive",
            ],
            explain: "Preparation comes before the participant arrives. Consent and assent must come before anything is recorded or attempted. Warm-up and practice prepare the participant for think-aloud tasks, and reflection and thanks close the session.",
          },
          check: [
            {
              type: "multi",
              prompt: "Which parts of a script should the facilitator read word for word? Select all that apply.",
              options: [
                "Warm-up small talk about favourite apps",
                "Each task scenario",
                "The think-aloud instructions",
                "The consent and assent explanation",
                "Follow-up questions after a participant gets stuck",
              ],
              answers: [1, 2, 3],
              feedback: [
                "No: warm-up can be flexible, as long as it stays neutral.",
                "Yes: wording changes what participants understand about the goal.",
                "Yes: different instructions produce different amounts and kinds of talk.",
                "Yes: participants must all receive the same information about the study.",
                "No: the lesson treats follow-up questions as flexible, drawing on the neutral prompts listed in the moderator guide.",
              ],
              explain: "Read aloud anything that affects what participants understand or do; keep the rest flexible but neutral.",
            },
          ],
          takeaways: [
            "A session runs from set-up through consent, warm-up, practice, tasks, questionnaires and debrief to thanks.",
            "Read consent, think-aloud instructions and scenarios word for word; keep the rest flexible but neutral.",
            "Give each task a time limit and build a buffer into the session.",
            "The moderator guide holds expected paths, prompts, assists and stop rules for the facilitator only.",
          ],
        },
        {
          id: "pilot-sessions",
          title: "Pilot sessions",
          objectives: [
            "Explain what a pilot session tests and why it is essential",
            "Plan a pilot that checks tasks, timing, technology and data capture",
            "Separate problems with the study from findings about the app",
          ],
          body: `A pilot session is a full rehearsal of your study before real participants take part. It tests the study, not the app. Every experienced researcher has a story about a recording that never started, a task nobody could understand, or a session that ran twenty minutes over. Pilots turn those stories into cheap fixes made on a Tuesday afternoon instead of wasted sessions with children who were released from lessons for you.

## What a pilot checks

| Area | Questions the pilot answers |
|---|---|
| Tasks | Do participants understand each scenario as intended? Is the end point clear? |
| Timing | Does the session fit the slot, including set-up and buffer? |
| Technology | Does the recording capture screen and audio clearly? Does the throttled network behave as planned? |
| Script | Do the welcome and think-aloud instructions make sense when read aloud? |
| Data capture | Can the note-taker keep up? Does the data sheet have a column for everything you need? |
| Analysis | Can you actually compute the measures you planned from the data you captured? |

The last row is often skipped. Fill in your data sheet from the pilot and try to produce one line of each planned result, such as a success level, a time and a SEQ rating. If something cannot be calculated, you have found a gap in data capture while it is still cheap to fix.

## Who to pilot with

1. **A colleague first.** A team member outside the project finds script and technology problems quickly.
2. **Then someone close to the target group.** Instructions that work for an adult often fail for a nine-year-old. If possible, pilot with one participant from the real group.

A pilot with a child is still research with a child. It needs the same consent, assent, safeguarding and data handling as any other session. If you change the study substantially after the pilot, the pilot participant's data usually cannot be combined with later sessions, though their observations still inform the design.

:::example A pilot change log
A synthetic study team runs a pilot with a colleague and then with Priya (synthetic, age 10). Their change log reads:

| Observation | Problem with | Change |
|---|---|---|
| Recording missed the first 30 seconds of audio | Study | Start recording before the welcome; add it to the set-up checklist |
| Priya read "this week's trophies" and asked what a trophy was | Study (task wording) | Reword to "the prizes you've won this week" |
| Task 3 took 7 minutes, against a 4-minute plan | Study (timing) | Keep the 4-minute limit; drop the optional fourth task |
| Priya could not find the replay-audio button | App | Not a study problem: keep the task and log it as a pilot observation |
| Note-taker could not record assists fast enough | Study (data capture) | Add assist codes A1 to A3 to the data sheet |
:::

The fourth row matters. A pilot will often reveal genuine app problems. Do not "fix" the task to avoid them; the study exists to find them. Only change the study when the problem lies in the study itself.

:::warning Common mistake
Rewording a task after the pilot because the participant failed it, when the failure was caused by the interface. If you soften every task that reveals a problem, your study will report that everything works. Ask: did the participant misunderstand the goal (a study problem), or understand the goal but fail to achieve it (an app finding)?
:::

## After the pilot

Update the script, guide, data sheet and timings. Record each change and why in a change log, so your report can describe how the method evolved. If the changes were large, run a second short pilot. Then freeze the materials: from the first real session onwards, every participant should get the same study.

## Real-world application

Schedule the pilot at least a few days before the first real session, not the morning of it. Changes such as rewording task cards, reprinting consent forms or fixing the recording set-up take time, and some, such as changes to what you record, may need you to update information sheets or seek fresh approval.`,
          keyTerms: [
            {
              term: "Pilot session",
              definition: "A full rehearsal of a study to find problems with tasks, timing, technology and data capture.",
            },
            {
              term: "Change log",
              definition: "A record of each change made to study materials, with the reason.",
            },
            {
              term: "Freezing materials",
              definition: "Keeping tasks and script unchanged once real sessions begin, so participants receive the same study.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Study problem or app finding?",
            prompt: "Each observation comes from a pilot session. Decide whether it shows a problem with the study materials or a finding about the app.",
            categories: ["Fix the study", "Finding about the app"],
            items: [
              {
                text: "The participant asked what 'module' meant in the task card",
                category: "Fix the study",
              },
              {
                text: "The participant understood the goal but could not find the settings menu",
                category: "Finding about the app",
              },
              {
                text: "The screen recording had no audio",
                category: "Fix the study",
              },
              {
                text: "The session overran by 12 minutes because there were too many tasks",
                category: "Fix the study",
              },
              {
                text: "The participant tapped the decorative star three times expecting it to start the game",
                category: "Finding about the app",
              },
              {
                text: "The data sheet had no column for the number of assists given",
                category: "Fix the study",
              },
            ],
            explain: "Problems with wording, timing, equipment and data capture belong to the study and should be fixed before real sessions. Difficulties achieving a goal that the participant understood are findings about the app and should be kept.",
          },
          check: [
            {
              type: "scenario",
              scenario: "In a pilot, a teacher understands the task \"Find out which pupils still need to finish today's activity\" but cannot find the information in the app. A team member suggests rewording the task to \"Open the Progress tab to see who still needs to finish.\"",
              prompt: "What should the team do?",
              options: [
                "Keep the task as it is and record the difficulty as an app finding",
                "Drop the task because it is too hard",
                "Give the next participants a tutorial on the Progress tab first",
                "Reword the task as suggested so the next sessions run more smoothly",
              ],
              answer: 0,
              feedback: [
                "Correct: the teacher understood the goal, so the failure is evidence about the app.",
                "Dropping it removes evidence about an important teacher task.",
                "A tutorial changes what the study tests and hides the discoverability problem.",
                "Naming the tab would hide the very problem the study should reveal.",
              ],
              explain: "Fix the study only when the problem is in the study. A participant who understands the goal but cannot achieve it has revealed an app problem.",
            },
          ],
          takeaways: [
            "A pilot tests the study: tasks, timing, technology, script and data capture.",
            "Try to compute every planned measure from pilot data to find gaps in capture.",
            "Pilots with children need the same consent, assent and safeguarding as real sessions.",
            "Do not soften tasks that reveal genuine app problems; fix only the study's own problems.",
          ],
          resources: [
            {
              title: "Pilot Testing: Getting It Right (Before) the First Time (NN/g)",
              url: "https://www.nngroup.com/articles/pilot-testing/",
              note: "Why and how to pilot usability studies",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            prompt: "This set of task cards for 8-year-olds should contain only neutral scenarios. Click the line that is leading.",
            language: "text",
            code: `Task 1: Your teacher says it's time for spelling. Get ready to practise today's words.
Task 2: You didn't hear a word properly. Try to hear it again.
Task 3: Just tap the gold Trophy button to see your prizes.
Task 4: You want to know how many words you got right today.`,
            answerLine: 3,
            fix: "Task 3: You want to see the prizes you've won this week.",
            explain: "Task 3 names the control (\"Trophy button\"), describes the gesture and adds \"just\", which tells the child exactly what to do and implies it is easy.",
          },
          {
            type: "single",
            prompt: "Why should the expected path for each task appear in the moderator guide but not on the participant's task card?",
            options: [
              "Because the expected path is confidential design information until release",
              "So observers know what to watch for, without revealing the solution",
              "So participants are not tempted to rush",
              "So the participant can be marked wrong when they take a different path",
            ],
            answer: 1,
            feedback: [
              "Confidentiality is not the issue; avoiding leading is.",
              "Correct: the path helps observers, but showing it to the participant would lead them.",
              "Rushing is not the issue; showing the path would turn the task into instruction-following.",
              "Other paths can be perfectly valid; the expected path is a reference, not a test.",
            ],
            explain: "Expected paths are observer aids. Showing them to participants would turn the task into instruction-following.",
          },
          {
            type: "multi",
            prompt: "Which of these should a pilot session check? Select all that apply.",
            options: [
              "Whether the planned measures can be computed from the data sheet",
              "Whether the session fits the agreed time slot",
              "Whether the app has any usability problems at all",
              "Whether the recording captures screen and audio",
              "Whether participants like the app's colour scheme",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: analysing pilot data reveals gaps in data capture.",
              "Yes: timing in schools is fixed and must be tested.",
              "No: finding app problems is the job of the study itself; pilots test the study.",
              "Yes: technology failures are a classic pilot discovery.",
              "No: opinions about the app are study findings; a pilot tests the study's materials and logistics.",
            ],
            explain: "A pilot tests the study's materials, timing, technology and data capture.",
          },
          {
            type: "fill",
            prompt: "Once real sessions begin, the team should ____ the study materials so they stay unchanged and every participant receives the same study.",
            accept: ["freeze", "lock", "frozen", "lock down"],
            explain: "Freezing materials keeps sessions comparable. Changes after this point should be rare, recorded and reported.",
          },
          {
            type: "scenario",
            scenario: "A 25-minute session plan for 9-year-olds contains seven tasks, a full SUS questionnaire and no buffer. The school's slot cannot be extended.",
            prompt: "What is the best revision?",
            options: [
              "Skip the assent explanation to save time",
              "Keep all seven tasks but give each a strict two-minute limit to fit the slot",
              "Cut to three or four priority tasks, use a short child rating and add a buffer",
              "Run the remaining tasks in a second session next week without asking the school",
            ],
            answer: 2,
            feedback: [
              "Assent is not optional and cannot be cut for time.",
              "Rushing every task harms the data and the children's experience, and leaves no buffer for the SUS.",
              "Correct: fewer, well-chosen tasks, an age-appropriate rating and a buffer protect both data and wellbeing.",
              "Extra sessions need the school's agreement and consent.",
            ],
            explain: "Fit the study to the slot by prioritising tasks, not by cutting ethical steps or rushing participants.",
          },
          {
            type: "short",
            prompt: "Explain how you would decide whether to change a task after a pilot session.",
            modelAnswer: "I would ask whether the problem was with the study or with the app. If the participant misunderstood the goal, or the wording, timing or equipment caused the problem, I would change the study and record the change. If the participant understood the goal but could not achieve it in the app, that is a finding, so I would keep the task unchanged.",
            keyPoints: [
              "Distinguish misunderstanding the goal (study problem) from failing to achieve it (app finding)",
              "Change wording, timing, equipment or data capture problems",
              "Keep tasks that reveal genuine app problems, and log all changes",
            ],
          },
        ],
      },
    },
    {
      id: "running-sessions",
      title: "Running sessions",
      summary: "Neutral facilitation, think-aloud with learners of different ages, structured observation notes, and responding when participants struggle.",
      lessons: [
        {
          id: "neutral-facilitation-and-think-aloud",
          title: "Neutral facilitation and think-aloud",
          objectives: [
            "Facilitate a session without leading the participant through words, tone or body language",
            "Use think-aloud prompts that keep participants talking without steering them",
            "Adapt think-aloud for children, including paired and retrospective approaches",
          ],
          body: `Once the session starts, the facilitator becomes part of the experiment. Every nod, sigh, "good!" and glance at the correct button changes what the participant does. Neutral facilitation is the skill of being warm and supportive about the *person* while staying neutral about the *interface*.

## What neutral looks like

- **Praise effort, not outcomes.** "Thanks, that's really helpful" after every task, success or failure. Never "well done" only after a success, because participants quickly learn which actions you approve of.
- **Answer questions with questions.** When a participant asks "Is it this one?", reply "What do you think?" or "What would you expect?". This is sometimes called *boomeranging*.
- **Control your body.** Do not lean towards the screen, point, or look at the correct area. Sit slightly behind and to the side, watching the screen and the participant's face.
- **Tolerate silence.** Wait several seconds before speaking. Most participants work things out, or say something revealing, if you let them.
- **Use their words.** If a child calls the menu "the hamburger thing", call it that too. Introducing the official name leads them.

## The think-aloud method

In a think-aloud session, participants say what they are thinking as they work. Jakob Nielsen has called it the single most valuable usability method, because it reveals misconceptions and the reasons behind actions. It is also unnatural. Most people do not narrate their thoughts, they tend to go quiet when concentrating, and they may filter what they say to sound clever. The facilitator's job is to keep the talk flowing without steering it.

Good think-aloud prompts are short and content-free:

| Neutral prompt | Leading prompt to avoid |
|---|---|
| "What are you thinking now?" | "Are you looking for the settings?" |
| "What are you looking for?" | "Did you notice the button at the top?" |
| "What do you expect to happen?" | "That should take you to the results, right?" |
| "Keep telling me what you're thinking." | "Why didn't you use the search?" |

Even "why didn't you..." questions are leading, because they reveal the option you expected. Save questions about specific features for the debrief, after the tasks are finished.

## Think-aloud with children

Children's ability to think aloud varies with age. Many young children find concurrent think-aloud hard: they go silent, or they start describing the screen ("there's a blue dog") rather than their reasoning. Several adaptations are common in research with children:

- **Practise first** with something fun and unrelated, such as finding an object in a picture, and model it yourself.
- **Paired sessions** (sometimes called co-discovery or constructive interaction): two friends use the app together and talk to each other naturally. You lose individual measures such as each child's time on task, but gain much richer talk.
- **Retrospective think-aloud**: the child completes a short task, then watches the recording with you and explains what they were doing. This puts less load on the child during the task, but memories can be reconstructed rather than accurate.
- **Accept less talk.** With very young children, careful observation of actions and expressions may be more reliable than words.

:::example Reworking leading moments
In a synthetic session, Kai (synthetic, age 9) is looking for a way to hear a word again.

**Leading version:**
Kai: "Hmm."
Facilitator: "Maybe look near the word?"
Kai taps the speaker icon. Facilitator: "Great job!"

**Neutral version:**
Kai: "Hmm."
Facilitator waits five seconds, then: "What are you thinking?"
Kai: "I want to hear it again but there's no button that says again."
Facilitator: "Mm-hm. Keep telling me what you're thinking."
Kai scans, taps the speaker icon. Facilitator: "Thanks, that's helpful."

The neutral version produced a finding: Kai expected a label such as "again" and did not recognise the icon as a replay control at first. The leading version hid that finding and taught Kai which answer pleased the adult.
:::

:::warning Common mistake
Helping because silence feels awkward. The urge to rescue a struggling participant is strong, especially with children. But a premature hint removes the evidence you came to collect. Use your moderator guide's time limits and assist ladder (later in this module) instead of improvising help.
:::

## Facilitating teachers

Teachers are used to being the expert in the room, and they may feel uncomfortable struggling in front of an observer. Reassure them that you are testing the product, mention that other teachers have found parts confusing (only if true), and avoid any tone that suggests their professional competence is being assessed.

## Real-world application

Record a practice session with a colleague and listen back, counting every time you said "good", hinted, or asked a "why didn't you" question. Most new facilitators are surprised. A list of approved prompts taped beside the screen is a simple, effective reminder.`,
          keyTerms: [
            {
              term: "Think-aloud protocol",
              definition: "A method in which participants say what they are thinking while using a product.",
            },
            {
              term: "Boomeranging",
              definition: "Answering a participant's question with a neutral question, such as 'What do you think?'.",
            },
            {
              term: "Co-discovery",
              definition: "A paired session in which two participants use a product together and talk to each other, also called constructive interaction.",
            },
            {
              term: "Retrospective think-aloud",
              definition: "Asking participants to explain their thinking afterwards while watching a recording of their session.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Neutral or leading?",
            prompt: "Classify each facilitator remark made during a task.",
            categories: ["Neutral", "Leading"],
            items: [
              {
                text: "\"What are you looking for right now?\"",
                category: "Neutral",
              },
              {
                text: "\"Have you tried the menu at the top?\"",
                category: "Leading",
              },
              {
                text: "\"Great, that's the right one!\"",
                category: "Leading",
              },
              {
                text: "\"What do you expect will happen if you tap that?\"",
                category: "Neutral",
              },
              {
                text: "\"Why didn't you use the search box?\"",
                category: "Leading",
              },
              {
                text: "\"Thanks, that's really helpful. Keep telling me what you're thinking.\"",
                category: "Neutral",
              },
            ],
            explain: "Neutral remarks invite the participant's own thoughts without pointing to an element or judging the outcome. Mentioning a specific control, confirming correctness or asking why an expected option was not used all reveal what the facilitator expected.",
          },
          check: [
            {
              type: "single",
              prompt: "A 6-year-old goes silent during tasks despite practice, and only describes colours and pictures when prompted. What is the most suitable adaptation for the next sessions?",
              options: [
                "Ask the child's teacher to sit in and think aloud on the child's behalf",
                "Prompt every five seconds until the child explains their reasoning",
                "Switch to an unmoderated remote test so the child feels less observed",
                "Run paired sessions with friends, or rely more on observing actions",
              ],
              answer: 3,
              feedback: [
                "A teacher's commentary is a prediction, not the child's thinking.",
                "Constant prompting pressures the child and changes their behaviour.",
                "Unmoderated testing is unsuitable for young children and removes support.",
                "Correct: pairs talk more naturally, and careful observation works well with young children.",
              ],
              explain: "Concurrent think-aloud is hard for many young children. Paired sessions and observation are common adaptations.",
            },
          ],
          takeaways: [
            "Be warm about the person and neutral about the interface: praise effort, not outcomes.",
            "Use short, content-free prompts and answer questions with questions.",
            "Save questions about specific features for the debrief.",
            "Adapt think-aloud for children with practice, paired sessions, retrospective review or observation.",
          ],
          resources: [
            {
              title: "Thinking Aloud: The #1 Usability Tool (NN/g)",
              url: "https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/",
              note: "Benefits and downsides of thinking aloud",
            },
          ],
        },
        {
          id: "observation-notes-and-logging",
          title: "Observation notes and session logs",
          objectives: [
            "Separate observations from interpretations in session notes",
            "Use a timestamped log with consistent codes for events",
            "Summarise a session log into per-task measures with code",
          ],
          body: `Sessions are fast. A participant can try three wrong paths, mutter a revealing comment and recover in thirty seconds. If your notes say "struggled a bit with the menu", you have lost almost everything that happened. Structured notes capture what happened precisely enough to count, compare and quote later.

## Observation versus interpretation

Write down what you **saw and heard**, and keep your interpretation separate.

| Observation | Interpretation |
|---|---|
| Tapped the star icon three times, then said "It's not doing anything" | Thinks the star is a button |
| Scrolled past the Start button twice | May not recognise Start as a button |
| Said "I'd ask my teacher" and stopped | Gave up; needs help to continue |

Interpretations are valuable, but they are hypotheses. Keeping them apart lets you check them against other participants later, and stops one observer's guess from becoming "what happened".

## Roles in the room

Ideally, the **facilitator** runs the session while a **note-taker** logs events. Observers, if any, watch from another room or a video link, so the participant is not surrounded by adults. In schools, the observing staff member is there for safeguarding, not note-taking.

## A timestamped event log

A consistent log format makes notes fast to write and easy to analyse. Each line records the elapsed time, the task and an event code, with optional detail:

\`\`\`text
00:05 T1 start
00:31 T1 error tapped star icon
00:48 T1 error tapped star icon
01:10 T1 assist A2
01:42 T1 end assisted
01:50 T2 start
02:35 T2 quote "is this the again button?"
02:41 T2 end success
\`\`\`

Typical event codes are \`start\`, \`end\` (with an outcome), \`error\` (an action that moves away from the goal), \`assist\` (with its level), \`quote\` and \`note\`. An \`end\` line carries one of the four success levels from module 6: \`success\`, \`minor-issue\`, \`assisted\` or \`failure\`. A task counts as \`assisted\` when it was completed only after help above a neutral prompt (A2 or higher on the assist ladder). Agree the codes with your team before the first session and put them on the data sheet.

:::example From log to per-task summary
From the log above:

- **T1** started at 00:05 and ended at 01:42, so it took 97 seconds. It had 2 errors and 1 assist, and the outcome was \`assisted\`, because the help went beyond a neutral prompt.
- **T2** took 51 seconds (01:50 to 02:41), with no errors or assists, and was a success. The quote is a valuable clue for the finding about the replay icon.

You can do this by hand for one session, but with ten participants and four tasks, it is 40 summaries. Turning the log into numbers with code makes the summaries consistent and removes arithmetic mistakes.
:::

## What counts as an error

Decide your error rules before sessions start. A common definition for a usability error is an action that does not move the participant towards the task goal, such as tapping a non-interactive element, opening the wrong menu or entering data in the wrong field. Exploring the interface is not always an error; a participant reading the menu options to orient themselves is gathering information. Write examples of errors for each task in the moderator guide so different note-takers count the same things.

:::warning Common mistake
Logging only failures. Successes, smooth paths and positive comments are evidence too. A report that lists only problems gives a distorted picture, and knowing what works stops the team from "fixing" something users already understand.
:::

## Capturing quotes

Verbatim quotes are some of the most persuasive evidence in a report. Mark them clearly, write them exactly, and attach the participant code, not a name. With children, quote only what the consent covers and avoid anything that could identify them, such as a mention of their teacher's name or their school.

## Real-world application

Prepare a data sheet template with the task list, success criteria, error examples and event codes before the pilot. After each session, spend ten minutes tidying the log while it is fresh: fill gaps, correct times from the recording and mark interpretations clearly. Then run your summary code so the per-task numbers are ready for analysis.`,
          keyTerms: [
            {
              term: "Observation",
              definition: "A factual record of what a participant did or said, without interpretation.",
            },
            {
              term: "Event code",
              definition: "A short, agreed label such as start, error or assist used in a session log.",
            },
            {
              term: "Usability error",
              definition: "An action that does not move the participant towards the task goal, defined per task before sessions.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Summarise a session log",
            prompt: `Write \`summariseLog(lines)\`. Each line has the form \`"MM:SS TASK EVENT [detail...]"\`, as in the lesson. Return an object keyed by task id, where each value is \`{ seconds, errors, assists, outcome }\`:

- \`seconds\`: time of the task's \`end\` minus time of its \`start\`, in seconds
- \`errors\`: the number of \`error\` events for that task
- \`assists\`: the number of \`assist\` events for that task
- \`outcome\`: the first word after \`end\` on the task's end line

Ignore other events such as \`quote\` and \`note\`. You can assume every task has one \`start\` and one \`end\`.

Example: the log in the lesson gives \`T1: { seconds: 97, errors: 2, assists: 1, outcome: "assisted" }\` and \`T2: { seconds: 51, errors: 0, assists: 0, outcome: "success" }\`.`,
            starter: `function toSeconds(mmss) {
  // "01:42" -> 102
  return 0;
}

function summariseLog(lines) {
  const tasks = {};
  return tasks;
}
`,
            solution: `function toSeconds(mmss) {
  const [m, s] = mmss.split(":").map(Number);
  return m * 60 + s;
}

function summariseLog(lines) {
  const tasks = {};
  for (const line of lines) {
    const parts = line.trim().split(/\\s+/);
    const time = toSeconds(parts[0]);
    const task = parts[1];
    const event = parts[2];
    if (!tasks[task]) tasks[task] = { start: 0, seconds: 0, errors: 0, assists: 0, outcome: null };
    const t = tasks[task];
    if (event === "start") t.start = time;
    else if (event === "end") {
      t.seconds = time - t.start;
      t.outcome = parts[3];
    } else if (event === "error") t.errors += 1;
    else if (event === "assist") t.assists += 1;
  }
  const result = {};
  for (const id of Object.keys(tasks)) {
    const { seconds, errors, assists, outcome } = tasks[id];
    result[id] = { seconds, errors, assists, outcome };
  }
  return result;
}
`,
            tests: [
              {
                name: "converts MM:SS to seconds",
                check: "toSeconds('01:42') === 102 && toSeconds('00:05') === 5",
              },
              {
                name: "summarises T1 from the lesson log",
                check: "(() => { const r = summariseLog(['00:05 T1 start', '00:31 T1 error tapped star icon', '00:48 T1 error tapped star icon', '01:10 T1 assist A2', '01:42 T1 end assisted']); return r.T1.seconds === 97 && r.T1.errors === 2 && r.T1.assists === 1 && r.T1.outcome === 'assisted'; })()",
              },
              {
                name: "ignores quotes and handles several tasks",
                check: "(() => { const r = summariseLog(['00:05 T1 start', '01:42 T1 end failure', '01:50 T2 start', '02:35 T2 quote \"is this the again button?\"', '02:41 T2 end success']); return r.T2.seconds === 51 && r.T2.errors === 0 && r.T2.assists === 0 && r.T2.outcome === 'success' && r.T1.outcome === 'failure'; })()",
              },
              {
                name: "returns only the four summary keys",
                check: "JSON.stringify(Object.keys(summariseLog(['00:00 T9 start', '00:10 T9 end success']).T9).sort()) === JSON.stringify(['assists','errors','outcome','seconds'])",
              },
            ],
            hints: [
              "Split the time on ':' and convert both parts with Number.",
              "Split each line on whitespace: parts[0] is the time, parts[1] the task, parts[2] the event, parts[3] the outcome for end lines.",
              "Store the start time while you process the lines, then build a clean result object without it at the end.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which note is the best observation for a session log?",
              options: [
                "02:14 T3 error opened Settings instead of Progress; said \"where are my scores?\"",
                "T3: struggled a bit",
                "T3: user was confused by the bad navigation",
                "T3: the app needs a clearer progress page",
              ],
              answer: 0,
              feedback: [
                "Correct: it is timestamped, specific and records exactly what was done and said.",
                "Too vague to count, compare or quote.",
                "\"Confused\" and \"bad navigation\" are interpretations, not observations.",
                "This is a recommendation, which belongs in analysis, not the log.",
              ],
              explain: "Logs should record specific, timestamped actions and words. Interpretations and recommendations come later, from patterns across participants.",
            },
          ],
          takeaways: [
            "Record what you saw and heard, and keep interpretations clearly separate.",
            "Use a timestamped log with agreed event codes such as start, error, assist and end.",
            "Define errors for each task before sessions so all note-takers count the same things.",
            "Summarising logs with code makes per-task measures consistent across participants.",
          ],
        },
        {
          id: "when-participants-struggle",
          title: "When a participant gets stuck or upset",
          objectives: [
            "Use a graded assist ladder and record each assist consistently",
            "Respond safely and kindly when a child or adult becomes upset",
            "Decide when to end a task or a whole session",
          ],
          body: `Usability tests are designed to find where people struggle, so struggling is expected. The facilitator's challenge is to let participants struggle long enough to reveal the problem, but not so long that they become distressed or the rest of the session is lost. With children, wellbeing always comes first.

## Signs that someone is stuck

- Long silences or repeating the same wrong action
- Saying things like "I don't know", "I give up" or "I'd ask my teacher"
- Looking at the facilitator for help, or asking directly
- Reaching the task's time limit in the moderator guide

## The assist ladder

An **assist** is any help the facilitator gives towards completing the task. Giving help in a fixed, graded order keeps sessions consistent and lets you record exactly how much help each participant needed.

| Level | What the facilitator does | Example |
|---|---|---|
| A1 | Neutral prompt | "What are you looking for?" |
| A2 | Restate the goal | Re-read the scenario card |
| A3 | General hint about the area | "It might be somewhere on this screen." |
| A4 | Show or end the task | Demonstrate, or say "Let's move on to the next one" |

Record each assist in the log with its level. A task completed after A2 or A3 is \`assisted\`, not an unassisted success. If you have to demonstrate or end the task (A4), the participant did not complete it, so record \`failure\`. Module 6 defines these levels.

:::example Handling a stuck learner
In a synthetic session, Nia (synthetic, age 8) has spent two minutes looking for this week's prizes, has tapped the same icon four times and says, "I can't find it."

1. **A1**: "What are you looking for?" Nia: "The prizes. There should be a trophy." (A useful insight into her expectation.)
2. **A2**: The facilitator re-reads the card. Nia tries the menu but still cannot find it.
3. **A3**: "It might be on this first screen." Nia scrolls down and finds the prizes at the bottom.
4. The note-taker logs \`A1\`, \`A2\`, \`A3\` and \`end assisted\`.

The facilitator then says, "Thanks, that was really helpful. That one was tricky, and it helps us make it easier." Nia leaves the task feeling she helped, not that she failed.
:::

## When a child becomes upset

Frustration can turn into distress quickly in children, especially if they think they are being tested. If a child is upset:

1. **Stop the task immediately.** Do not finish it "for the data".
2. **Reassure them that the app was the problem, not them.** "That was confusing, wasn't it? That's exactly what we need to fix. You've helped a lot."
3. **Offer a choice**: a break, an easier task they are likely to succeed at, or stopping altogether.
4. **Involve the staff member** present if the child stays upset, and follow the school's procedures.
5. **End positively**: thank them, give the promised incentive and let them leave on a success if possible.
6. **Record what happened** factually, and review whether the task or session design caused it.

## When an adult struggles

Teachers and parents can feel embarrassed, especially teachers who are used to being the expert. Normalise difficulty ("several people have found this part tricky", if that is true), keep your tone light, and move on at the time limit without fuss. Never suggest a participant should have known something.

## Ending a session early

End a session if the participant asks to stop, shows they want to stop, is distressed, or if a safeguarding concern arises. The data you have already collected can usually be kept if consent covers it and the participant has not withdrawn it. Do not try to rearrange a "make-up" session with a child who ended early unless they, their parent and the school all clearly want it.

:::warning Common mistake
Letting a participant struggle far past the time limit because "this is great data". The first minutes of struggle are the finding; the next ten are just distress. Use the ladder and the limit, and spend the saved time on the next task.
:::

## Real-world application

Print the assist ladder and the distress steps in the moderator guide and practise them in the pilot. Facilitators make better decisions under pressure when the next step is written down in front of them.`,
          keyTerms: [
            {
              term: "Assist",
              definition: "Any help the facilitator gives towards completing a task, recorded with its level.",
            },
            {
              term: "Assist ladder",
              definition: "A fixed, graded sequence of help, from neutral prompts to showing or ending the task.",
            },
            {
              term: "Stop rule",
              definition: "A condition, such as distress or a request to stop, that ends a task or session.",
            },
          ],
          exercise: {
            type: "order",
            title: "Respond to a distressed child",
            prompt: "A 7-year-old starts crying after failing a task. Put the facilitator's responses in the correct order.",
            items: [
              "Stop the task immediately",
              "Reassure the child that the app was confusing, not them",
              "Offer a choice: a break, an easy task, or stopping",
              "Involve the staff member present if the child stays upset",
              "Thank the child and give the promised incentive",
              "Record what happened factually and review the task design",
            ],
            explain: "Wellbeing comes first: stop, reassure and offer real choices. Bring in the school staff member if needed. End positively with the promised thanks, then document and learn from what happened.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A teacher has been stuck on a task for four minutes, past its three-minute limit. She laughs nervously and says, \"Sorry, I'm hopeless with technology.\"",
              prompt: "What should the facilitator do?",
              options: [
                "Agree that some teachers find technology hard, and suggest training afterwards",
                "Reassure her it is the product being tested, end the task and log it",
                "Encourage her to keep going, since stopping now would waste the four minutes",
                "Show her the answer so she can relax, then record the task as a success",
              ],
              answer: 1,
              feedback: [
                "This blames the participant rather than the product.",
                "Correct: the time limit has passed, and reassurance protects her dignity and the rest of the session. Log the task as not completed.",
                "Pushing past the limit increases embarrassment and loses time for other tasks.",
                "Demonstrating the answer is an A4 assist; the task is not an unassisted success.",
              ],
              explain: "At the time limit, end the task without blame, reassure the participant, and record the outcome accurately.",
            },
          ],
          takeaways: [
            "Use a fixed assist ladder and log every assist with its level.",
            "Assisted completions are not unassisted successes; your success definitions must say how they count.",
            "If a child is upset, stop, reassure, offer a choice, involve staff and end positively.",
            "Respect time limits: the first minutes of struggle are the finding, the rest is distress.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A participant asks, \"Should I press the green one?\" What is the most neutral reply?",
            options: [
              "\"Yes, that's the one. Well spotted.\"",
              "\"No, try the blue one instead.\"",
              "\"What do you think will happen if you do?\"",
              "\"Most people press the green one, so it's probably right.\"",
            ],
            answer: 2,
            feedback: [
              "Confirming the answer leads the participant and spoils the task.",
              "Redirecting is an assist, not a neutral reply.",
              "Correct: boomeranging returns the decision to the participant and reveals their expectation.",
              "Social proof is a strong lead.",
            ],
            explain: "Answer questions with neutral questions so the participant's own reasoning stays visible.",
          },
          {
            type: "multi",
            prompt: "Which statements about think-aloud with children are accurate? Select all that apply.",
            options: [
              "Many young children find concurrent think-aloud difficult",
              "Paired sessions can produce more natural talk",
              "Practising with an unrelated activity first can help",
              "Retrospective think-aloud is the best default for 6-year-olds",
              "Children should practise think-aloud on the app being tested",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: young children often go quiet or describe the screen rather than their reasoning.",
              "Yes: friends talking to each other is often more natural than talking to an adult.",
              "Yes: modelling and practice make the method easier to follow.",
              "No: explanations given afterwards can be reconstructed rather than accurate, and young children find them hard too.",
              "No: practising on the app itself would expose the tasks; practise on an unrelated activity.",
            ],
            explain: "Adapt think-aloud for children with practice and pairs, and be aware of the limits of retrospective accounts.",
          },
          {
            type: "debug",
            prompt: "This helper should convert a log timestamp like \"02:41\" to seconds. Click the faulty line.",
            language: "javascript",
            code: `function toSeconds(mmss) {
  const [m, s] = mmss.split(":").map(Number);
  return m * 100 + s;
}`,
            answerLine: 3,
            fix: "  return m * 60 + s;",
            explain: "Minutes must be multiplied by 60, not 100. With 100, \"02:41\" would become 241 instead of 161 seconds.",
          },
          {
            type: "order",
            prompt: "Order the assist ladder from least to most help.",
            items: [
              "Neutral prompt such as \"What are you looking for?\"",
              "Restate the task goal by re-reading the scenario",
              "General hint about the area of the screen",
              "Demonstrate the action or move on to the next task",
            ],
            explain: "Each level gives more help than the last. Logging the level shows how much support each participant needed.",
          },
          {
            type: "scenario",
            scenario: "A note-taker writes: \"P04 was confused by the terrible menu design and gave up.\"",
            prompt: "What is the best rewrite for the session log?",
            options: [
              "\"P04 did badly on T2\"",
              "\"P04 hated the menu\"",
              "\"Menu design must be changed\"",
              "\"03:12 T2 error opened menu, closed it; 03:40 T2 quote 'I don't know where it is'; 03:55 T2 end failure\"",
            ],
            answer: 3,
            feedback: [
              "This judges the participant and gives no detail.",
              "\"Hated\" is an interpretation, and it is not supported by what was recorded.",
              "This is a recommendation, not an observation.",
              "Correct: timestamped actions, an exact quote and a coded outcome, with no interpretation.",
            ],
            explain: "Logs record observable events and exact words. Interpretation and recommendations come later in analysis.",
          },
          {
            type: "short",
            prompt: "Describe what a facilitator should do when a child becomes upset during a task, and why.",
            modelAnswer: "Stop the task at once, because wellbeing matters more than data. Reassure the child that the app was confusing, not them. Offer a genuine choice of a break, an easy task or stopping, involve the staff member if they stay upset, end positively with thanks and the promised incentive, and record what happened so the study design can be reviewed.",
            keyPoints: [
              "Stop immediately; wellbeing outranks data",
              "Reassure: the app was at fault, not the child",
              "Offer a genuine choice including stopping, involve staff if needed",
              "End positively and record and review what happened",
            ],
          },
        ],
      },
    },
    {
      id: "measuring-usability",
      title: "Measuring usability",
      summary: "Task success levels, time on task and errors, the SEQ and SUS questionnaires, and honest confidence intervals for small samples.",
      lessons: [
        {
          id: "task-success-time-and-errors",
          title: "Task success, time on task and errors",
          objectives: [
            "Define binary and levelled task success before sessions begin",
            "Explain why time on task is skewed and how to summarise it",
            "Summarise task results in code without averaging category labels",
          ],
          body: `Qualitative observations explain *why* problems happen. Simple performance measures show *how often* and *how badly*. Task success, time on task and errors are the core performance measures in usability testing. They are easy to collect but easy to misuse, especially with small samples.

## Binary success

**Binary success** records each attempt as a success or a failure. It is the simplest and most robust measure, but it needs a definition agreed before sessions start. For example:

- **Success**: the participant reached the success criteria in the moderator guide, within the time limit, without assists beyond a neutral prompt.
- **Failure**: the participant gave up, reached the time limit, reached the wrong end point believing it was right, or needed substantive help.

The last kind of failure is important. A teacher who exports the wrong class report and says "done" has failed, even though they feel they succeeded. Such **false successes** are often more serious than visible failures, because in real use nobody is there to notice.

## Success levels

Binary success hides useful detail, so many teams also record levels. Nielsen Norman Group's article on success rates describes levels such as complete success, success with a minor issue, success with a major issue and failure, and recommends reporting the percentage of participants at each level. It warns against turning these labels into numbers such as 1, 0.66, 0.33 and 0 and averaging them: the gaps between levels are not equal, so the average has no clear meaning.

For educational apps, it helps to make assistance explicit:

| Level | Meaning |
|---|---|
| success | Completed without help, as expected |
| minor-issue | Completed without help after a small detour |
| assisted | Completed only after an assist above a neutral prompt |
| failure | Not completed, wrong end point, or ended at the time limit |

Binary success can then be defined from the levels, for example "success or minor-issue". Report the definition with the numbers.

## Time on task

**Time on task** measures how long a participant takes from the start of a task to its end. Two cautions apply:

1. **Time is skewed.** Most participants cluster around a typical time, but a few take much longer. One very slow participant can pull the mean far above what is typical. With small samples, report the **median** (the middle value) and the range rather than only the mean.
2. **Decide which attempts count.** Times for failed attempts measure how long people persisted before giving up or hitting the limit, which is a different thing. Report times for successful attempts, and report failures separately.

Think-aloud also slows people down, so treat think-aloud times as relative comparisons within your study, not as a prediction of real classroom speed.

## Errors

Count errors per task using the definitions in your moderator guide. Errors are most useful as pointers: a task where four of five participants tapped the same decorative star tells you exactly where to look.

:::example Summarising one task (synthetic)
Five learners attempt "start today's practice". The data sheet shows:

| Participant | Level | Seconds |
|---|---|---|
| P01 | success | 48 |
| P02 | minor-issue | 75 |
| P03 | assisted | 160 |
| P04 | success | 52 |
| P05 | failure | 240 |

- Levels: 2 success, 1 minor-issue, 1 assisted, 1 failure.
- Binary success (success or minor-issue): 3 of 5.
- Times for binary successes: 48, 52 and 75 seconds, so the median is 52 seconds.

The mean of *all five* times would be 115 seconds, inflated by an assisted attempt and a failure that ran to the time limit. That figure does not describe a typical successful start.
:::

:::warning Common mistake
Reporting "average success 0.7" by scoring success as 1, minor issue as 0.75 and so on. Category labels are not measurements, and averaging them hides how many people actually failed. Report counts or percentages per level instead.
:::

## Real-world application

In your report, present each task as a short row: number of participants, counts at each level, binary success with its definition, median time for successful attempts, and the most common error. That row, combined with quotes and observations, gives readers both the scale and the story of each problem.`,
          keyTerms: [
            {
              term: "Binary success",
              definition: "Recording each task attempt as either a success or a failure, using a definition agreed in advance.",
            },
            {
              term: "False success",
              definition: "A participant reaches the wrong end point but believes they have completed the task.",
            },
            {
              term: "Median",
              definition: "The middle value of a sorted list, less affected by extreme values than the mean.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Summarise a task without averaging labels",
            prompt: `Write \`summariseTask(results)\`. \`results\` is an array of \`{ participant, level, seconds }\`, where \`level\` is one of \`"success"\`, \`"minor-issue"\`, \`"assisted"\` or \`"failure"\`.

Return \`{ n, counts, binarySuccess, medianSeconds }\`:

- \`n\`: the number of results
- \`counts\`: an object with all four levels as keys and their counts (include levels with 0)
- \`binarySuccess\`: the number of results with level \`"success"\` or \`"minor-issue"\`
- \`medianSeconds\`: the median of \`seconds\` **for binary successes only**, or \`null\` if there are none. For an even number of values, use the mean of the two middle values.

Sort numbers numerically (\`(a, b) => a - b\`), not with the default sort.`,
            starter: `function median(values) {
  return null;
}

function summariseTask(results) {
  const counts = { success: 0, "minor-issue": 0, assisted: 0, failure: 0 };
  return { n: 0, counts, binarySuccess: 0, medianSeconds: null };
}
`,
            solution: `function median(values) {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function summariseTask(results) {
  const counts = { success: 0, "minor-issue": 0, assisted: 0, failure: 0 };
  const successTimes = [];
  for (const r of results) {
    counts[r.level] += 1;
    if (r.level === "success" || r.level === "minor-issue") successTimes.push(r.seconds);
  }
  return {
    n: results.length,
    counts,
    binarySuccess: successTimes.length,
    medianSeconds: median(successTimes),
  };
}
`,
            tests: [
              {
                name: "matches the worked example",
                check: "(() => { const r = summariseTask([{ participant: 'P01', level: 'success', seconds: 48 }, { participant: 'P02', level: 'minor-issue', seconds: 75 }, { participant: 'P03', level: 'assisted', seconds: 160 }, { participant: 'P04', level: 'success', seconds: 52 }, { participant: 'P05', level: 'failure', seconds: 240 }]); return r.n === 5 && r.binarySuccess === 3 && r.medianSeconds === 52 && r.counts.assisted === 1 && r.counts.failure === 1 && r.counts.success === 2; })()",
              },
              {
                name: "median of an even count averages the middle two",
                check: "summariseTask([{ level: 'success', seconds: 10 }, { level: 'success', seconds: 40 }, { level: 'minor-issue', seconds: 20 }, { level: 'success', seconds: 30 }]).medianSeconds === 25",
              },
              {
                name: "sorts numerically, not as text",
                check: "summariseTask([{ level: 'success', seconds: 100 }, { level: 'success', seconds: 9 }, { level: 'success', seconds: 20 }]).medianSeconds === 20",
              },
              {
                name: "no successes gives a null median and zero counts are kept",
                check: "(() => { const r = summariseTask([{ level: 'failure', seconds: 240 }]); return r.medianSeconds === null && r.binarySuccess === 0 && r.counts.success === 0 && r.counts['minor-issue'] === 0; })()",
              },
            ],
            hints: [
              "Copy the array before sorting so you do not change the caller's data: [...values].sort((a, b) => a - b).",
              "Collect the seconds of binary successes in a separate array while you count levels.",
              "For an even length, the middle two values are at indexes length / 2 - 1 and length / 2.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Six teachers' successful times for a task are 40, 42, 45, 47, 50 and 300 seconds. What is the most honest short summary?",
              options: [
                "Median 46 seconds, range 40 to 300 seconds, with one much slower participant",
                "Mean 87 seconds",
                "Time on task is meaningless with six participants",
                "Average time was about 45 seconds, so the slow result can be deleted",
              ],
              answer: 0,
              feedback: [
                "Correct: the median reflects the typical time and the range shows the outlier honestly.",
                "The mean is pulled up by one value and describes nobody's typical experience.",
                "Small samples limit precision, but the times still describe what happened.",
                "Never delete inconvenient data; report it and investigate why it happened.",
              ],
              explain: "Time data is skewed. Report the median and range, and look into outliers rather than hiding them.",
            },
          ],
          takeaways: [
            "Agree success definitions in advance, and treat false successes as failures.",
            "Report the count or percentage at each success level; do not average category labels.",
            "Time on task is skewed, so report the median and range for successful attempts.",
            "Errors are most useful as pointers to where in the interface problems occur.",
          ],
          resources: [
            {
              title: "Success Rate: The Simplest Usability Metric (NN/g)",
              url: "https://www.nngroup.com/articles/success-rate-the-simplest-usability-metric/",
              note: "Success levels and why not to average them",
            },
          ],
        },
        {
          id: "seq-and-sus",
          title: "The Single Ease Question and the System Usability Scale",
          objectives: [
            "Use the SEQ after tasks and the SUS after a session, with adults and older learners",
            "Score the SUS correctly in code and interpret the result",
            "Choose age-appropriate alternatives for young children and avoid false comparisons",
          ],
          body: `Performance measures show what people did. Questionnaires show how the experience felt to them. Both matter: a teacher who completes a task but rates it very difficult is unlikely to use that feature in a busy lesson. Two short, widely used instruments cover most needs: the Single Ease Question after each task, and the System Usability Scale at the end of the session.

## The Single Ease Question (SEQ)

The SEQ is one question asked straight after each task, asking how easy or difficult the participant found it, rated on a seven-point scale. In the commonly used version, only the end points are labelled, with 1 as "very difficult" and 7 as "very easy". The wording has varied slightly over the years; pick one version, keep it identical for every task and participant, and report which you used.

Because it is asked while the task is fresh, the SEQ helps you compare tasks within one study. A task with a median SEQ of 3 while others sit at 6 deserves attention even if most people technically completed it.

## The System Usability Scale (SUS)

The SUS was created by John Brooke at Digital Equipment Corporation in 1986 and is free to use. It has ten statements, each rated from 1 (strongly disagree) to 5 (strongly agree). Odd-numbered statements are positive and even-numbered statements are negative:

1. I think that I would like to use this system frequently.
2. I found the system unnecessarily complex.
3. I thought the system was easy to use.
4. I think that I would need the support of a technical person to be able to use this system.
5. I found the various functions in this system were well integrated.
6. I thought there was too much inconsistency in this system.
7. I would imagine that most people would learn to use this system very quickly.
8. I found the system very cumbersome to use.
9. I felt very confident using the system.
10. I needed to learn a lot of things before I could get going with this system.

Many teams replace "system" with "app" or the product's name. Keep everything else unchanged.

## Scoring the SUS

Scoring converts each answer to a contribution from 0 to 4, then rescales the total to 0 to 100:

- **Odd items** (positive): contribution = response − 1
- **Even items** (negative): contribution = 5 − response
- **SUS score** = sum of contributions × 2.5

:::example Scoring one teacher's responses
A synthetic teacher, T02, answers \`[4, 2, 5, 1, 3, 3, 4, 1, 3, 1]\`.

\`\`\`javascript
const responses = [4, 2, 5, 1, 3, 3, 4, 1, 3, 1];
let sum = 0;
responses.forEach((r, i) => {
  // i is 0-based, so i = 0 is item 1 (odd)
  sum += i % 2 === 0 ? r - 1 : 5 - r;
});
console.log(sum, sum * 2.5); // 31 77.5
\`\`\`

Odd items give 3 + 4 + 2 + 3 + 2 = 14. Even items give 3 + 4 + 2 + 4 + 4 = 17. The total is 31, and 31 × 2.5 = 77.5.
:::

## Interpreting the score

A SUS score is **not a percentage**. A score of 77.5 does not mean "77.5% usable". Interpretation relies on benchmarks: Jeff Sauro's analysis of 500 studies, reported by Nielsen Norman Group, found an average SUS score of 68. Scores above 68 are above that average, and scores in the 80s are in the top tier of those studies. Treat such benchmarks as rough context, because they come from many kinds of products and users.

## SUS and children

The SUS was designed for adults. Several items assume adult concepts, such as needing "the support of a technical person", and negatively worded items can confuse younger readers. Teenagers can often complete it, ideally after a pilot check that they understand every item. For younger children, researchers in child-computer interaction have developed simpler tools, such as the Fun Toolkit by Janet Read and Stuart MacFarlane, which includes a "Smileyometer" with a row of faces. Researchers using such tools have reported that young children tend to give very positive ratings, so treat them as a rough signal and combine them with observation. Whatever you use with children, do not compare the results with the SUS average of 68; it is a different instrument with different participants.

:::warning Common mistake
Calculating a SUS score from a questionnaire with missing or altered items, such as dropping item 4 because it "doesn't apply". The scoring and benchmarks assume all ten standard items. If an answer is missing, report that response as incomplete rather than guessing, and do not compare a modified questionnaire with SUS benchmarks.
:::

## Real-world application

Use the SEQ after every task and the SUS once at the end for adult participants such as teachers and parents. Store raw responses, not just the final score, so you can check scoring later. In the next lesson, you will put a confidence interval around the mean SUS score, which tells you how much to trust it.`,
          keyTerms: [
            {
              term: "Single Ease Question (SEQ)",
              definition: "A seven-point post-task rating of how easy or difficult the task was.",
            },
            {
              term: "System Usability Scale (SUS)",
              definition: "A ten-item post-test questionnaire scored from 0 to 100.",
            },
            {
              term: "Score contribution",
              definition: "In SUS scoring, each item's converted value from 0 to 4 before the total is multiplied by 2.5.",
            },
            {
              term: "Smileyometer",
              definition: "A rating scale of faces from the Fun Toolkit, designed for gathering children's opinions.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Score the System Usability Scale",
            prompt: `Write \`susScore(responses)\`.

- \`responses\` should be an array of exactly **10 integers from 1 to 5**, in item order.
- If the input is not valid (wrong length, a non-integer, or a value outside 1 to 5), return \`null\`. Do not guess missing answers.
- Otherwise return the SUS score: odd items contribute \`response - 1\`, even items contribute \`5 - response\`, and the sum is multiplied by 2.5.

Remember that array index 0 holds item 1, which is an odd item.`,
            starter: `function susScore(responses) {
  let sum = 0;
  for (const r of responses) sum += r;
  return sum * 2.5;
}
`,
            solution: `function susScore(responses) {
  if (!Array.isArray(responses) || responses.length !== 10) return null;
  for (const r of responses) {
    if (!Number.isInteger(r) || r < 1 || r > 5) return null;
  }
  let sum = 0;
  responses.forEach((r, i) => {
    sum += i % 2 === 0 ? r - 1 : 5 - r;
  });
  return sum * 2.5;
}
`,
            tests: [
              {
                name: "scores the worked example as 77.5",
                check: "susScore([4, 2, 5, 1, 3, 3, 4, 1, 3, 1]) === 77.5",
              },
              {
                name: "all neutral answers give 50",
                check: "susScore([3, 3, 3, 3, 3, 3, 3, 3, 3, 3]) === 50",
              },
              {
                name: "best and worst patterns give 100 and 0",
                check: "susScore([5, 1, 5, 1, 5, 1, 5, 1, 5, 1]) === 100 && susScore([1, 5, 1, 5, 1, 5, 1, 5, 1, 5]) === 0",
              },
              {
                name: "rejects the wrong number of answers",
                check: "susScore([4, 2, 5, 1, 3, 3, 4, 1, 3]) === null",
              },
              {
                name: "rejects values outside 1 to 5 and non-integers",
                check: "susScore([4, 2, 5, 1, 3, 3, 4, 1, 3, 6]) === null && susScore([4, 2, 5, 1, 3, 3, 4, 1, 3, 2.5]) === null",
              },
            ],
            hints: [
              "Check the length and every value first, and return null at the first problem.",
              "Number.isInteger(r) rejects decimals and non-numbers.",
              "Use the index: i % 2 === 0 means an odd-numbered item (item 1, 3, 5...).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A report says: \"The app scored 72 on the SUS, so it is 72% usable.\" What is wrong?",
              options: [
                "Nothing; SUS scores are percentages, so 72% is a fair description",
                "SUS is not a percentage; compare 72 with benchmarks (about 68)",
                "The raw score should have been divided by 10 before reporting it as a percentage",
                "The 72 should be compared with 50, the midpoint of the 0 to 100 scale",
              ],
              answer: 1,
              feedback: [
                "Brooke's scale produces scores that look like percentages but are not.",
                "Correct: the 0 to 100 range is a rescaling, not a percentage of usability, so interpret it against benchmarks such as the average of about 68.",
                "The ×2.5 rescaling already gives the 0 to 100 range.",
                "50 is the midpoint of the range, but the useful comparison is the benchmark average of about 68.",
              ],
              explain: "SUS scores range from 0 to 100 but are not percentages. Interpret them against benchmarks.",
            },
          ],
          takeaways: [
            "Ask the SEQ after each task and the SUS once after the session, with consistent wording.",
            "SUS scoring: odd items response − 1, even items 5 − response, sum × 2.5.",
            "SUS scores are not percentages; an average of about 68 is a common benchmark.",
            "Use age-appropriate tools for young children and never compare them with SUS benchmarks.",
          ],
          resources: [
            {
              title: "Beyond NPS: SUS, NASA-TLX, and the Single Ease Question (NN/g)",
              url: "https://www.nngroup.com/articles/measuring-perceived-usability/",
              note: "When to use each questionnaire",
            },
            {
              title: "System usability scale (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/System_usability_scale",
              note: "Item wording, history and scoring formula",
            },
          ],
        },
        {
          id: "confidence-intervals-small-samples",
          title: "Means, confidence intervals and small samples",
          objectives: [
            "Calculate a mean, standard deviation and t-based confidence interval for SUS scores",
            "Calculate an adjusted Wald interval for a task completion rate",
            "Report small-sample results honestly, without overclaiming",
          ],
          body: `A usability study with eight teachers produces a mean SUS score, say 75.3. The obvious question is: if we tested every teacher who will use this app, would the average be close to 75? With eight people, the honest answer is "somewhere in a range". A **confidence interval** gives that range. This lesson introduces confidence intervals at a practical level, enough to compute and report them correctly.

## Mean, standard deviation and standard error

- The **mean** is the sum of the values divided by their number.
- The **sample standard deviation** (SD) measures spread. For a sample, divide the sum of squared differences from the mean by *n* − 1, not *n*, then take the square root.
- The **standard error** (SE) of the mean is SD ÷ √n. It shrinks as the sample grows, which is why larger samples give narrower intervals.

## A t-based interval for a mean

For a small sample, a 95% confidence interval for the mean is:

\`\`\`text
mean ± t × SE
\`\`\`

Here *t* is a critical value from the t distribution with *n* − 1 degrees of freedom. It is larger than the familiar 1.96 for small samples, which widens the interval to reflect extra uncertainty. For example, *t* is 4.303 with 2 degrees of freedom, 2.776 with 4, 2.365 with 7 and 2.262 with 9.

:::example Eight teachers' SUS scores (synthetic)
\`\`\`javascript
const scores = [72.5, 85, 60, 77.5, 90, 67.5, 80, 70];
const n = scores.length;
const mean = scores.reduce((a, b) => a + b, 0) / n;           // 75.31
const sd = Math.sqrt(scores.reduce((s, x) => s + (x - mean) ** 2, 0) / (n - 1)); // 9.77
const se = sd / Math.sqrt(n);                                   // 3.45
const half = 2.365 * se;                                        // t for 7 df; 8.17
console.log(mean - half, mean + half);                          // about 67.1 to 83.5
\`\`\`

The mean is 75.3, but the 95% interval runs from about 67.1 to 83.5. It includes values just below the benchmark of 68, so this study cannot claim with confidence that teachers rate the app above average, even though the mean is above 68.
:::

## An adjusted Wald interval for completion rates

Completion rates are proportions, such as 6 of 8 teachers succeeding. The textbook interval for proportions performs badly with small samples and gives nonsense such as "100% ± 0%" when everyone succeeds. Jeff Sauro and James Lewis compared methods in 2005 and recommended the **adjusted Wald** interval for small-sample completion rates. With *z* = 1.96 for 95% confidence:

\`\`\`text
adjusted n = n + z²
adjusted p = (successes + z²/2) / adjusted n
interval   = adjusted p ± z × √(adjusted p × (1 − adjusted p) / adjusted n)
\`\`\`

Since *z*² is about 3.84, this is close to adding two successes and two failures. Clamp the result to the range 0 to 1.

With 6 of 8 successes (75% observed), the interval runs from about 40% to 94%. With 5 of 5, it runs from about 51% to 100%: a perfect result from five people is still compatible with a true success rate barely above one half.

## Reporting honestly

- **Always report the sample size, n,** and the interval alongside the estimate: "75% (6 of 8; 95% CI 40% to 94%)".
- **Do not claim precision you lack.** "Teachers rated it 75.3" suggests more precision than eight people provide.
- **Be careful with comparisons.** If two designs' intervals overlap heavily, your data cannot tell them apart. Say so, rather than declaring a winner.
- **Remember the purpose.** In formative studies, numbers support the qualitative story. The intervals stop the numbers being over-read.

:::warning Common mistake
Using the population formula (dividing by *n*) for the standard deviation, and 1.96 instead of the t value, with a sample of five. Both make the interval too narrow, which makes small samples look more certain than they are.
:::

## Real-world application

Build a small statistics helper once, test it carefully, and reuse it in every study. In the exercise you will write one with \`mean\`, \`sd\`, \`tInterval\` and \`adjustedWald\`. It is short enough to read in full, which matters: anyone reviewing your report can check exactly how each number was produced.`,
          keyTerms: [
            {
              term: "Confidence interval",
              definition: "A range likely to contain the true population value at a chosen confidence level, such as 95%.",
            },
            {
              term: "Standard error",
              definition: "The standard deviation divided by the square root of the sample size; how much the mean would vary between samples.",
            },
            {
              term: "Degrees of freedom",
              definition: "For a t interval around a mean, the sample size minus one.",
            },
            {
              term: "Adjusted Wald interval",
              definition: "A confidence interval for a proportion that adds about two successes and two failures, recommended for small-sample completion rates.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build a small statistics helper",
            prompt: `Complete four functions. The table \`T95\` gives two-sided 95% t critical values, where \`T95[df]\` is the value for \`df\` degrees of freedom (1 to 30).

1. \`mean(values)\`: the arithmetic mean.
2. \`sd(values)\`: the **sample** standard deviation (divide by \`n - 1\`).
3. \`tInterval(values)\`: returns \`[lower, upper]\`, the 95% interval \`mean ± t × sd / √n\`. Use \`T95[n - 1]\`, or \`2.0\` as an approximation when \`n - 1\` is greater than 30.
4. \`adjustedWald(successes, n)\`: returns \`[lower, upper]\` using \`z = 1.96\` and the formula from the lesson, clamped to the range 0 to 1.

Check: \`tInterval([60, 70, 80])\` is about \`[45.16, 94.84]\`, and \`adjustedWald(7, 10)\` is about \`[0.392, 0.897]\`.`,
            starter: `const T95 = [null, 12.706, 4.303, 3.182, 2.776, 2.571, 2.447, 2.365, 2.306, 2.262, 2.228,
  2.201, 2.179, 2.160, 2.145, 2.131, 2.120, 2.110, 2.101, 2.093, 2.086,
  2.080, 2.074, 2.069, 2.064, 2.060, 2.056, 2.052, 2.048, 2.045, 2.042];

function mean(values) {
  return 0;
}

function sd(values) {
  return 0;
}

function tInterval(values) {
  return [0, 0];
}

function adjustedWald(successes, n) {
  return [0, 0];
}
`,
            solution: `const T95 = [null, 12.706, 4.303, 3.182, 2.776, 2.571, 2.447, 2.365, 2.306, 2.262, 2.228,
  2.201, 2.179, 2.160, 2.145, 2.131, 2.120, 2.110, 2.101, 2.093, 2.086,
  2.080, 2.074, 2.069, 2.064, 2.060, 2.056, 2.052, 2.048, 2.045, 2.042];

function mean(values) {
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function sd(values) {
  const m = mean(values);
  const squares = values.reduce((s, x) => s + (x - m) ** 2, 0);
  return Math.sqrt(squares / (values.length - 1));
}

function tInterval(values) {
  const n = values.length;
  const df = n - 1;
  const t = df <= 30 ? T95[df] : 2.0;
  const half = (t * sd(values)) / Math.sqrt(n);
  const m = mean(values);
  return [m - half, m + half];
}

function adjustedWald(successes, n) {
  const z = 1.96;
  const nAdj = n + z * z;
  const p = (successes + (z * z) / 2) / nAdj;
  const half = z * Math.sqrt((p * (1 - p)) / nAdj);
  return [Math.max(0, p - half), Math.min(1, p + half)];
}
`,
            tests: [
              {
                name: "mean and sample SD of [60, 70, 80]",
                check: "mean([60, 70, 80]) === 70 && Math.abs(sd([60, 70, 80]) - 10) < 1e-9",
              },
              {
                name: "t interval uses n - 1 degrees of freedom",
                check: "(() => { const [lo, hi] = tInterval([60, 70, 80]); return Math.abs(lo - 45.157) < 0.01 && Math.abs(hi - 94.843) < 0.01; })()",
              },
              {
                name: "t interval for the eight teachers' SUS scores",
                check: "(() => { const [lo, hi] = tInterval([72.5, 85, 60, 77.5, 90, 67.5, 80, 70]); return Math.abs(lo - 67.14) < 0.02 && Math.abs(hi - 83.48) < 0.02; })()",
              },
              {
                name: "adjusted Wald for 7 of 10",
                check: "(() => { const [lo, hi] = adjustedWald(7, 10); return Math.abs(lo - 0.392) < 0.002 && Math.abs(hi - 0.897) < 0.002; })()",
              },
              {
                name: "adjusted Wald for 5 of 5 is clamped at 1",
                check: "(() => { const [lo, hi] = adjustedWald(5, 5); return Math.abs(lo - 0.511) < 0.002 && hi === 1; })()",
              },
            ],
            hints: [
              "For sd, sum the squared differences from the mean, divide by values.length - 1, then take Math.sqrt.",
              "In tInterval, look up T95[n - 1] and multiply by sd(values) / Math.sqrt(n).",
              "In adjustedWald, nAdj = n + z * z and p = (successes + z * z / 2) / nAdj. Clamp with Math.max(0, ...) and Math.min(1, ...).",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Design A: 4 of 5 pupils completed the task. Design B: 5 of 5 completed it. The adjusted Wald intervals are roughly 36% to 98% for A and 51% to 100% for B.",
              prompt: "What is the most honest conclusion?",
              options: [
                "B is better, because 5 of 5 beats 4 of 5 whatever the sample size",
                "A is better, because its wider interval leaves more room to improve",
                "The intervals overlap heavily, so B is not shown to be better",
                "The intervals suggest both designs would reach 100% with more pupils tested",
              ],
              answer: 2,
              feedback: [
                "A perfect result from five people still allows a true rate as low as about 51%.",
                "A wider interval means less certainty, not a better design.",
                "Correct: with five pupils each, the plausible ranges overlap almost entirely.",
                "Intervals describe uncertainty about the current rate; they do not predict perfection.",
              ],
              explain: "With small samples, report intervals and avoid declaring winners when the ranges overlap heavily. Use the qualitative findings to explain differences.",
            },
          ],
          takeaways: [
            "Use the sample standard deviation and a t critical value with n − 1 degrees of freedom for small-sample means.",
            "Use the adjusted Wald interval for small-sample completion rates, clamped to 0 to 1.",
            "Always report n and the interval with every estimate.",
            "Heavily overlapping intervals mean the data cannot tell designs apart.",
          ],
          resources: [
            {
              title: "How Many Participants for Quantitative Usability Studies (NN/g)",
              url: "https://www.nngroup.com/articles/summary-quant-sample-sizes/",
              note: "Margins of error and the sample sizes they require",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "A participant's SUS responses are all 3. Their SUS score is ____.",
            accept: ["50", "50.0"],
            explain: "Each odd item contributes 3 − 1 = 2 and each even item 5 − 3 = 2, giving 20 × 2.5 = 50.",
          },
          {
            type: "code",
            prompt: "Complete the SUS contribution for an item at zero-based index i with response r.",
            language: "javascript",
            code: "sum += i % 2 === 0 ? r - 1 : ____;",
            accept: ["5 - r", "5-r", "(5 - r)", "(5-r)", "-r + 5", "-r+5", "4 - (r - 1)"],
            explain: "Index 0 is item 1, an odd (positive) item, so even indexes use r − 1. Odd indexes are even-numbered (negative) items and use 5 − r.",
          },
          {
            type: "debug",
            prompt: "This function should return the sample standard deviation. Click the faulty line.",
            language: "javascript",
            code: `function sd(values) {
  const m = values.reduce((a, b) => a + b, 0) / values.length;
  const squares = values.reduce((s, x) => s + (x - m) ** 2, 0);
  return Math.sqrt(squares / values.length);
}`,
            answerLine: 4,
            fix: "  return Math.sqrt(squares / (values.length - 1));",
            explain: "A sample standard deviation divides by n − 1. Dividing by n underestimates spread and makes small-sample intervals too narrow.",
          },
          {
            type: "single",
            prompt: "Why should you not average success levels coded as 1, 0.66, 0.33 and 0?",
            options: [
              "Averaging is fine as long as at least five participants were tested per level",
              "Averages are valid only for questionnaire scores such as the SUS, not task data",
              "The numbers would need to be multiplied by 2.5 first, as with SUS scores",
              "They are labels with unequal gaps, and an average hides how many failed",
            ],
            answer: 3,
            feedback: [
              "Sample size does not fix the problem of averaging labels.",
              "Averages are fine for genuine measurements, such as times; the problem is treating labels as measurements.",
              "Rescaling does not turn labels into measurements.",
              "Correct: report counts or percentages per level instead.",
            ],
            explain: "Success levels are categories. Report how many participants reached each level.",
          },
          {
            type: "scenario",
            scenario: "Eight teachers give a mean SUS of 75.3 with a 95% confidence interval of 67.1 to 83.5. A manager wants the report headline to say \"Teachers rate the app above average.\"",
            prompt: "What is the most accurate headline?",
            options: [
              "\"Mean SUS 75 (n = 8; 95% CI 67 to 84): average to good perceived usability\"",
              "\"Teachers rate the app above average (SUS 75.3, well above the 68 benchmark)\"",
              "\"Teachers rate the app 75% usable\"",
              "\"SUS results are meaningless with eight teachers, so no headline is possible\"",
            ],
            answer: 0,
            feedback: [
              "Correct: it reports n and the interval, which includes values just below the average of 68.",
              "The interval includes values below 68, so \"above average\" overclaims.",
              "SUS scores are not percentages.",
              "Small samples give wide intervals, not meaningless ones.",
            ],
            explain: "Report the estimate with n and the interval, and phrase conclusions so they match what the interval supports.",
          },
          {
            type: "multi",
            prompt: "Which practices fit questionnaires for a study with 7-year-olds? Select all that apply.",
            options: [
              "Compare the children's ratings with the SUS average of 68",
              "Use a simple face-based rating such as a Smileyometer, combined with observation",
              "Expect very positive ratings and do not rely on them alone",
              "Read any questions aloud and check understanding",
            ],
            answers: [1, 2, 3],
            feedback: [
              "No: a different instrument with different participants cannot be compared with SUS benchmarks.",
              "Yes: child-friendly tools are more appropriate than the SUS for young children.",
              "Yes: researchers have reported that young children tend to rate very positively.",
              "Yes: young children may not read reliably, and checking understanding protects data quality.",
            ],
            explain: "Use age-appropriate instruments with young children, interpret ratings cautiously, and avoid comparisons with adult benchmarks.",
          },
        ],
      },
    },
    {
      id: "analysis-accessibility-and-reporting",
      title: "Analysis, accessibility and reporting",
      summary: "Affinity mapping and coding, severity and prioritisation, accessible and inclusive testing, and reports that lead to fixes and retests.",
      lessons: [
        {
          id: "affinity-mapping-and-coding",
          title: "Affinity mapping and coding observations",
          objectives: [
            "Turn session notes into themes with affinity mapping",
            "Apply a codebook consistently and check it with a second coder",
            "Count how many participants each theme affects",
          ],
          body: `After the last session, you will have hundreds of notes: errors, quotes, assists, interpretations. Analysis turns them into a small number of clear findings, each backed by evidence. Two complementary techniques help: **affinity mapping**, which groups notes bottom-up to discover themes, and **coding**, which applies consistent labels so themes can be counted and checked.

## Preparing the notes

Start from the tidied session logs. Put each observation on its own note, physical or digital, with the participant code, the task and the timestamp, for example "P03 · T2 · 01:12 · tapped speaker icon twice, said 'is this the again button?'". One idea per note. Keep interpretations on differently coloured notes so you can see which evidence is direct.

## Affinity mapping

1. **Spread the notes out** and read them all, ideally as a small team that includes someone who did not facilitate.
2. **Group notes that seem related**, without deciding the categories in advance. Move notes freely; disagreements are useful discussions.
3. **Name each group** with a sentence that states the theme from the user's point of view, such as "Learners do not recognise the speaker icon as replay", not a vague label such as "Audio".
4. **Look across groups** for larger patterns and for themes that cut across user groups, such as a problem shared by learners and teachers.
5. **Check every theme against the evidence.** Each theme should point back to specific notes from specific participants.

## Coding

A **code** is a short label applied to a note, such as \`replay-icon\` or \`login-shared-device\`. A **codebook** lists each code with a definition and an example, so that different analysts apply the same code to the same kind of observation. Codes can be **deductive**, decided in advance from your research questions, or **inductive**, emerging from the data, often from the affinity map.

To check consistency, ask a second person to code a sample of notes independently with the same codebook. Where you disagree, discuss the case and sharpen the definition. Perfect agreement is not the goal in formative work; a clearer codebook and shared understanding are.

:::example From notes to a coded theme (synthetic)
Notes from five learners on task T2 (hear a word again):

| Note | Code |
|---|---|
| P01 · tapped the word itself expecting it to be read aloud | replay-icon |
| P02 · found speaker icon after 40 s; said "oh, it's the little speaker" | replay-icon |
| P03 · said "is this the again button?" while pointing at the speaker | replay-icon |
| P04 · used speaker icon immediately | (positive) replay-found |
| P05 · tapped the word, then the star, then asked for help (A1, A3) | replay-icon |

Theme: **Learners do not recognise the speaker icon as the way to hear a word again.** Evidence: 4 of 5 learners (P01, P02, P03, P05); P05 needed an A3 assist. P04 found it at once, which shows the icon is learnable but not obvious.
:::

## Count participants, not notes

When you report how common a theme is, count **unique participants**, not notes. One participant who tapped the star twelve times is one person affected, not twelve. Counting notes lets a single, very vocal participant dominate the analysis.

Also record which **user group** each participant belongs to. A theme affecting four of five learners and none of four teachers is a learner problem, and it should be reported that way.

:::warning Common mistake
Starting analysis with the categories you expected, such as the app's menu structure, and sorting notes into them. You will find what you were looking for and miss what you were not. Let the affinity map form from the notes first, then compare it with your research questions.
:::

## Real-world application

Keep the analysis traceable. A simple spreadsheet with one row per note, with columns for participant, user group, task, timestamp, note text and code, lets anyone check any claim in your report. It also makes the next step, rating severity and ranking findings, straightforward to do in code.`,
          keyTerms: [
            {
              term: "Affinity mapping",
              definition: "Grouping individual observations by similarity to discover themes from the bottom up.",
            },
            {
              term: "Code",
              definition: "A short label applied to an observation so that similar observations can be grouped and counted.",
            },
            {
              term: "Codebook",
              definition: "A list of codes with definitions and examples, used to apply codes consistently.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Code the observations",
            prompt: "Apply the codebook to each synthetic observation. Codes: **login** (problems getting into the right account), **replay** (problems hearing a word again), **progress** (problems finding results or progress).",
            categories: ["login", "replay", "progress"],
            items: [
              {
                text: "P02 typed the class code into the password box twice",
                category: "login",
              },
              {
                text: "P04 tapped the word repeatedly, expecting to hear it",
                category: "replay",
              },
              {
                text: "T01 opened Settings looking for which pupils had finished",
                category: "progress",
              },
              {
                text: "P05 found the previous pupil still logged in and started their practice",
                category: "login",
              },
              {
                text: "P01 asked 'how do I make it say it again?'",
                category: "replay",
              },
              {
                text: "T03 said 'I can't tell who got stuck today'",
                category: "progress",
              },
            ],
            explain: "Codes describe the problem the participant was having, not the screen they were on. A teacher in Settings looking for results is a progress problem; a learner using someone else's account is a login problem.",
          },
          check: [
            {
              type: "single",
              prompt: "One participant produced 14 notes about the star icon; two others produced one note each. How many participants does the star-icon theme affect?",
              options: ["1", "3", "14", "16"],
              answer: 1,
              feedback: [
                "Three different participants were affected.",
                "Correct: count unique participants, not notes.",
                "14 is one participant's notes.",
                "16 is the number of notes, which overweights one participant.",
              ],
              explain: "Frequency is measured in unique participants, so one vocal participant cannot dominate the analysis.",
            },
          ],
          takeaways: [
            "Put one observation per note, with participant code, task and timestamp.",
            "Let affinity groups form from the notes, then name themes as user-centred sentences.",
            "Use a codebook with definitions and check it with a second coder.",
            "Count unique participants per theme, and record their user group.",
          ],
          resources: [
            {
              title: "Affinity Diagramming for Sorting UX Findings and Ideas (NN/g)",
              url: "https://www.nngroup.com/articles/affinity-diagram/",
              note: "How to cluster research observations into themes",
            },
          ],
        },
        {
          id: "severity-and-prioritisation",
          title: "Severity ratings and prioritising findings",
          objectives: [
            "Rate findings with Nielsen's 0 to 4 severity scale and the factors behind it",
            "Prioritise findings by frequency and impact without double counting",
            "Rank synthetic findings in code with a deterministic tie-break",
          ],
          body: `A study might produce twenty findings, and the team can fix five before the next release. Severity ratings and prioritisation decide which five. Done well, they make the decision transparent and defensible. Done badly, they turn into a popularity contest or a list sorted by whoever spoke loudest.

## Nielsen's severity scale

Jakob Nielsen's widely used scale, published in 1994, rates usability problems from 0 to 4:

| Rating | Meaning |
|---|---|
| 0 | Not a usability problem at all |
| 1 | Cosmetic problem only; fix if extra time is available |
| 2 | Minor usability problem; low priority |
| 3 | Major usability problem; high priority |
| 4 | Usability catastrophe; imperative to fix before release |

Nielsen describes severity as a combination of **frequency** (how common the problem is), **impact** (how hard it is to overcome when it happens) and **persistence** (whether it bothers users once or repeatedly), with **market impact** as a further consideration. He also notes that one evaluator's ratings are unreliable, and that the mean of ratings from three evaluators, made independently, is satisfactory for many purposes. The [UI/UX Fundamentals](#/course/uiux-fundamentals) course uses the same scale.

## Educational impact

For educational apps, add questions to your impact judgement:

- **Does it block learning or teaching?** A learner who cannot submit an answer, or a teacher who cannot see who is stuck, loses part of a lesson.
- **Does it affect a group with less ability to recover?** Young children, learners with access needs and anxious adults are less likely to find workarounds.
- **Does it cause false success?** A teacher who believes they assigned work when they did not is worse off than one who knows it failed.

## Frequency × impact, without double counting

Teams often rank findings with a simple score. Be careful not to count frequency twice: Nielsen's severity already includes frequency, so multiplying severity by frequency weights it twice. One clear convention, used in this course, separates the two:

- **Impact** (1 to 4): the worst consequence observed for any participant affected: 1 slowed slightly, 2 slowed noticeably or needed a small detour, 3 needed an assist or caused errors, 4 blocked the task or caused a false success.
- **Frequency**: unique participants affected ÷ participants who attempted the relevant task.
- **Priority** = impact × frequency.

This is a team convention, not a standard. Whatever convention you use, write it in the report.

:::example Ranking three findings (synthetic)
Five learners attempted every task.

| Finding | Participants affected | Worst impact | Frequency | Priority |
|---|---|---|---|---|
| F1 Speaker icon not recognised as replay | 4 | 3 | 0.8 | 2.4 |
| F2 Previous pupil still logged in | 2 | 4 | 0.4 | 1.6 |
| F3 Star decoration looks tappable | 3 | 1 | 0.6 | 0.6 |

F1 ranks first. F2 ranks second, but it has impact 4: a pupil practising in someone else's account produces wrong progress data and a privacy problem. A sensible rule is to flag every impact-4 finding as a **blocker** regardless of its rank, because a catastrophe that two of five people hit is likely to hit many people in a real school.
:::

:::warning Common mistake
Dismissing a problem because only one participant hit it. If that participant was the only screen-reader user and could not complete any task, the frequency in your sample says little about the impact on screen-reader users in general. Flag high-impact findings for groups you under-sampled, and recommend testing with more people from that group.
:::

## Deterministic ranking

When scores tie, decide the order by an explicit rule, such as higher impact first, then finding id. Without a tie-break, two analysts sorting the same data can produce different "top five" lists, which undermines trust in the process.

## Real-world application

Rate severity independently with at least two or three team members, average or discuss the results, then rank by your stated priority rule. Bring the ranked list, with blockers flagged and evidence linked, to the meeting where the team decides what to fix. The discussion then focuses on effort and trade-offs, not on whose memory of the sessions is most vivid.`,
          keyTerms: [
            {
              term: "Severity rating",
              definition: "A judgement of how serious a usability problem is, such as Nielsen's 0 to 4 scale.",
            },
            {
              term: "Impact",
              definition: "How badly a problem affects a participant when it occurs, from slowing them down to blocking the task.",
            },
            {
              term: "Frequency",
              definition: "The proportion of participants who attempted the relevant task and were affected by a problem.",
            },
            {
              term: "Blocker",
              definition: "A finding with the highest impact that must be fixed before release regardless of its ranking.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Rank findings by frequency and impact",
            prompt: `Write \`rankFindings(findings, participants)\`.

- \`findings\` is an array of \`{ id, observations }\`, where \`observations\` is an array of \`{ participant, impact }\` (impact 1 to 4). One participant may appear in several observations of the same finding.
- \`participants\` is the number of participants who attempted the relevant tasks.

For each finding compute:

- \`frequency\`: number of **unique** participants in its observations ÷ \`participants\`
- \`impact\`: the **maximum** impact among its observations
- \`priority\`: \`impact * frequency\`
- \`blocker\`: \`true\` if \`impact\` is 4, otherwise \`false\`

Return an array of \`{ id, frequency, impact, priority, blocker }\`, sorted by priority (highest first), then impact (highest first), then id (alphabetical).`,
            starter: `function rankFindings(findings, participants) {
  return findings.map((f) => ({ id: f.id, frequency: 0, impact: 0, priority: 0, blocker: false }));
}
`,
            solution: `function rankFindings(findings, participants) {
  const rows = findings.map((f) => {
    const unique = new Set(f.observations.map((o) => o.participant));
    const impact = Math.max(...f.observations.map((o) => o.impact));
    const frequency = unique.size / participants;
    return { id: f.id, frequency, impact, priority: impact * frequency, blocker: impact === 4 };
  });
  rows.sort((a, b) => {
    if (b.priority !== a.priority) return b.priority - a.priority;
    if (b.impact !== a.impact) return b.impact - a.impact;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });
  return rows;
}
`,
            tests: [
              {
                name: "ranks the worked example",
                check: "(() => { const r = rankFindings([{ id: 'F3', observations: [{ participant: 'P1', impact: 1 }, { participant: 'P2', impact: 1 }, { participant: 'P3', impact: 1 }] }, { id: 'F2', observations: [{ participant: 'P2', impact: 4 }, { participant: 'P4', impact: 3 }] }, { id: 'F1', observations: [{ participant: 'P1', impact: 2 }, { participant: 'P2', impact: 3 }, { participant: 'P3', impact: 3 }, { participant: 'P5', impact: 3 }] }], 5); return r.map((x) => x.id).join(',') === 'F1,F2,F3' && Math.abs(r[0].priority - 2.4) < 1e-9 && r[1].blocker === true && r[0].blocker === false; })()",
              },
              {
                name: "counts unique participants, not observations",
                check: "rankFindings([{ id: 'F9', observations: [{ participant: 'P1', impact: 2 }, { participant: 'P1', impact: 2 }, { participant: 'P1', impact: 3 }] }], 4)[0].frequency === 0.25",
              },
              {
                name: "uses the maximum impact",
                check: "rankFindings([{ id: 'F9', observations: [{ participant: 'P1', impact: 1 }, { participant: 'P2', impact: 3 }] }], 2)[0].impact === 3",
              },
              {
                name: "breaks ties by impact, then id",
                check: "(() => { const r = rankFindings([{ id: 'B', observations: [{ participant: 'P1', impact: 2 }, { participant: 'P2', impact: 2 }] }, { id: 'A', observations: [{ participant: 'P1', impact: 4 }] }, { id: 'C', observations: [{ participant: 'P3', impact: 2 }, { participant: 'P4', impact: 2 }] }], 4); return r.map((x) => x.id).join(',') === 'A,B,C'; })()",
              },
            ],
            hints: [
              "Use new Set(f.observations.map((o) => o.participant)).size to count unique participants.",
              "Math.max(...array) gives the largest impact.",
              "In the sort comparator, compare priority first, then impact, then return -1 or 1 based on the ids.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why does this course separate impact from frequency rather than multiplying Nielsen severity by frequency?",
              options: [
                "Impact already depends on frequency, so multiplying is redundant",
                "Frequency matters less than impact, so it should be left out of priority",
                "Severity already includes frequency, so it would count twice",
                "Nielsen severity was designed for websites and does not suit educational apps",
              ],
              answer: 2,
              feedback: [
                "In this course impact and frequency are separate factors; the double count comes from Nielsen severity, which already includes frequency.",
                "Frequency matters, which is why it is one of the two factors.",
                "Correct: separating impact and frequency avoids weighting frequency twice.",
                "The severity scale is widely used for educational apps; this is about combining scores.",
              ],
              explain: "Severity combines frequency, impact and persistence. A priority score should combine impact and frequency once each.",
            },
          ],
          takeaways: [
            "Nielsen's scale runs from 0 (not a problem) to 4 (catastrophe) and combines frequency, impact and persistence.",
            "Rate severity independently with several evaluators and combine the ratings.",
            "Prioritise with a stated rule such as impact × frequency, counting unique participants.",
            "Flag high-impact findings as blockers, especially for under-sampled groups.",
          ],
          resources: [
            {
              title: "Severity Ratings for Usability Problems (NN/g)",
              url: "https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/",
              note: "The scale and the factors behind it",
            },
          ],
        },
        {
          id: "accessibility-in-usability-testing",
          title: "Accessibility in usability testing",
          objectives: [
            "Plan studies that include disabled participants and assistive-technology users",
            "Provide consent materials, tasks and sessions in accessible formats",
            "Adapt facilitation and measures for assistive-technology users",
          ],
          body: `Accessibility audits check an app against standards such as WCAG. Usability testing with disabled people checks whether they can actually use it to learn and teach. Both are needed. An app can pass many automated checks and still be exhausting for a screen-reader user, and some problems only show up when a real person with real assistive technology tries a real task. The prerequisite course, [Digital Classroom Accessibility](#/course/digital-classroom-accessibility), covers the standards; this lesson covers including disabled people in your studies.

## Why include disabled participants

- **Classrooms include disabled learners and teachers.** An educational app that excludes them excludes part of every class.
- **Problems for disabled users are often severe.** A missing label can make a whole task impossible, not just slower.
- **Simulations are not substitutes.** A sighted researcher wearing a blindfold or using a screen reader for the first time experiences novelty, not the way experienced users work. W3C's Web Accessibility Initiative recommends involving real users with disabilities in evaluation, alongside expert checks.

## Recruiting inclusively

- Ask schools' special educational needs coordinators (or equivalent), disability organisations and assistive-technology user groups for help with recruitment.
- Write criteria about access needs and assistive technology, such as "uses a screen reader daily" or "uses switch access", rather than diagnoses. You need to know how someone uses technology, not their medical history, which also follows data minimisation.
- Remember the five-user model's limits: one screen-reader user among five participants will not reveal most screen-reader problems. If accessibility is a research question, recruit several participants for each type of assistive technology that matters.

## Accessible study materials

Your consent process is the first interface participants meet. Make it accessible:

- information sheets in accessible digital formats (properly structured documents that work with screen readers), large print, or easy-read versions with short sentences and supporting pictures
- spoken explanations and, where needed, sign language interpretation
- consent recorded in a way the participant can use, such as verbal consent recorded on audio where your approvals allow it
- task cards in the participant's preferred format

## Running the session

- **Let participants use their own devices and settings** where possible. An unfamiliar screen-reader configuration tests your laptop, not your app.
- **Allow more time**, and do not compare raw task times between assistive-technology users and others.
- **Adapt think-aloud.** A screen-reader user listening to speech output cannot easily talk over it. Agree that they will pause to comment, or use retrospective review.
- **Record what the assistive technology does.** Capture screen-reader audio or the focus position, not just the visual screen, because that is what the participant experienced.
- **Do not ask participants to teach you their assistive technology** during the session. Learn the basics beforehand.

:::example Planning one inclusive round (synthetic)
A team testing a synthetic reading app with pupils aged 11 to 13 plans:

| Participant group | Number | Adjustments |
|---|---|---|
| Pupils without reported access needs | 4 | Standard script |
| Pupils who use a screen reader | 3 | Own device; pause-to-comment think-aloud; screen-reader audio recorded |
| Pupils who use text-to-speech and adjustable fonts for dyslexia | 3 | Own settings; easy-read assent sheet read aloud |

Each pupil's session is booked for 40 minutes rather than 25, with the same core tasks. Findings are reported per group, so a problem that blocks screen-reader users is not diluted by the other seven pupils.
:::

:::warning Common mistake
Running one "accessibility session" with a single disabled participant at the end of a project, then reporting the app as accessible. One person cannot represent every disability or assistive technology, and problems found at the end are the most expensive to fix. Include disabled participants from early rounds onwards.
:::

## Measures and reporting

Report findings for assistive-technology users separately as well as combined. A severity-4 problem that affects every screen-reader user is a blocker, even if they are a small share of the sample. Be careful with questionnaires: check that the SUS or any child rating tool you use is accessible in its format.

## Real-world application

Add an "access and inclusion" section to your study plan: which access needs and assistive technologies are represented, how recruitment will reach them, what formats materials come in, and how sessions will be adapted. Reviewers and schools will then see that accessibility was designed in, not bolted on.`,
          keyTerms: [
            {
              term: "Assistive technology",
              definition: "Hardware or software that helps disabled people use technology, such as screen readers, switch access or text-to-speech.",
            },
            {
              term: "Easy read",
              definition: "An accessible format that uses short sentences, plain words and supporting pictures.",
            },
            {
              term: "Pause-to-comment",
              definition: "A think-aloud adaptation in which a participant pauses their assistive technology to speak.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Inclusive practice or barrier?",
            prompt: "Classify each study decision.",
            categories: ["Inclusive practice", "Barrier"],
            items: [
              {
                text: "Participants who use screen readers bring their own devices and settings",
                category: "Inclusive practice",
              },
              {
                text: "A sighted team member wears a blindfold to stand in for blind learners",
                category: "Barrier",
              },
              {
                text: "Screener questions ask which assistive technology people use, not their diagnosis",
                category: "Inclusive practice",
              },
              {
                text: "The consent form is a scanned image PDF with no text layer",
                category: "Barrier",
              },
              {
                text: "Task times for switch users are compared directly with times for other pupils",
                category: "Barrier",
              },
              {
                text: "The consent process is offered as an easy-read sheet read aloud",
                category: "Inclusive practice",
              },
            ],
            explain: "Inclusive practice involves real users with their own set-ups, asks only what is needed and provides accessible materials. Simulations, inaccessible documents and unfair comparisons create barriers and produce misleading findings.",
          },
          check: [
            {
              type: "scenario",
              scenario: "In a study of nine pupils, the only screen-reader user could not complete four of five tasks because buttons had no accessible names. The other eight pupils completed most tasks.",
              prompt: "How should this finding be reported?",
              options: [
                "Not at all, because one participant is an outlier",
                "As evidence that the app is accessible because most pupils succeeded",
                "As a low-priority issue, because only 1 of 9 participants was affected in testing",
                "A blocker for screen-reader users: report it separately and retest with more",
              ],
              answer: 3,
              feedback: [
                "Removing the result would hide a severe barrier.",
                "Success for other pupils says nothing about screen-reader access.",
                "Frequency in a small sample under-represents screen-reader users; impact is what matters here.",
                "Correct: the impact is catastrophic for that group, and the sample under-represents them.",
              ],
              explain: "High-impact problems for an under-sampled group are blockers. Report them separately and recommend further testing with that group.",
            },
          ],
          takeaways: [
            "Usability testing with disabled people complements accessibility audits; simulations are not substitutes.",
            "Recruit by assistive technology and access needs, and include enough people from each group that matters.",
            "Make consent materials, tasks and sessions accessible, and let participants use their own set-ups.",
            "Report assistive-technology findings separately so severe barriers are not diluted.",
          ],
          resources: [
            {
              title: "Involving Users in Evaluating Web Accessibility (W3C WAI)",
              url: "https://www.w3.org/WAI/test-evaluate/involving-users/",
              note: "Why and how to include disabled users in evaluation",
            },
            {
              title: "Involving Users in Web Projects for Better, Easier Accessibility (W3C WAI)",
              url: "https://www.w3.org/WAI/planning/involving-users/",
              note: "Recruiting and working with disabled participants throughout a project",
            },
          ],
        },
        {
          id: "reporting-and-acting",
          title: "Reporting findings, highlight clips and retesting",
          objectives: [
            "Structure a findings report that leads to decisions",
            "Use highlight clips only within the limits of participants' consent",
            "Track fixes and plan a retest that checks whether they worked",
          ],
          body: `A study only matters if it changes the product. The report is the bridge between what you observed and what the team does next. A good report is short, evidence-based and organised around decisions, and the work does not end with it: fixes need tracking, and the next round of testing needs to check that they worked.

## Structure of a findings report

1. **Summary** (one page): the research questions, who took part, the three to five most important findings and the recommended actions.
2. **Method**: participants by user group, tasks, conditions (devices, network, lesson length), measures and their definitions, and any changes made after the pilot.
3. **Findings**: one section per finding, ranked by priority, each with:
   - a user-centred statement of the problem
   - evidence: participants affected (with user groups), success levels, quotes, and a clip if consent allows
   - severity or impact, and whether it is a blocker
   - a recommendation
4. **What works**: features participants used successfully, so they are protected in redesigns.
5. **Measures**: task tables, SEQ and SUS results with *n* and confidence intervals.
6. **Limitations**: groups not tested, sample sizes, what the study did not measure (for example, learning outcomes) and any deviations from the plan.

## Writing recommendations

A recommendation should say what to change and why, without dictating the exact design unless the evidence supports it. "Make replay visible as a labelled control next to each word, because four of five learners looked for a way to hear the word again and did not recognise the icon" is better than either "Improve audio" (too vague) or "Use a 48-pixel orange button" (beyond the evidence).

## Highlight clips and consent

Short clips of participants struggling are the most persuasive evidence a report can contain. They are also personal data, and with children they need particular care.

- **Check consent before cutting any clip.** Your consent form should have asked separately whether recordings may be shown to the team, shown more widely within the organisation, or used outside it. Use clips only within the narrowest permission.
- **Minimise what the clip shows**: screen and audio only, no faces, no names spoken, nothing that identifies the school.
- **Prefer screen-only clips with captions** for children, or a transcript excerpt with the participant code, when consent for audio use is limited.
- **Store clips with the same controls and deletion date** as the original recordings. A clip copied into a slide deck is easy to lose track of.

:::example A finding entry (synthetic)
**F1. Learners do not recognise the speaker icon as the way to hear a word again** (priority 2.4; impact 3)

*Evidence:* 4 of 5 learners (P01, P02, P03, P05), all aged 8 to 9. Two tapped the word itself; P05 needed an A3 assist. P03 asked, "Is this the again button?" Median SEQ for this task: 4 of 7, against 6 for the other tasks. P04 found the icon at once.

*Recommendation:* Add a visible, labelled replay control next to each word, and retest task T2 with five new learners from the same age band.

*Clip:* 12-second screen-and-audio clip of P03 (consent for internal team use only; delete by 30 June 2027).
:::

## Tracking fixes

Give every finding an id and copy it into the team's issue tracker, linking back to the report. Track each finding's status, such as accepted, in progress, fixed, verified in retest or declined with a reason. Declined findings are legitimate decisions; recording the reason prevents the same debate next term.

## Retesting

A fix is a hypothesis until it is tested. Plan the next round to:

- repeat the tasks linked to fixed findings with new participants from the same groups
- compare outcomes with the previous round, honestly, with *n* and intervals
- look for new problems the fixes may have caused or uncovered

If F1 was fixed and four of five learners now hear the word again without help, the finding moves to "verified". If the problem persists, the recommendation was wrong, and the report should say so.

:::warning Common mistake
Sharing a compelling clip of a child struggling in an all-company presentation because "it will get the problem fixed", when consent covered internal team use only. Persuasion never justifies exceeding consent. Use a transcript or an anonymised re-enactment instead.
:::

## Real-world application

Present the summary page and the top clips in a short meeting with the people who decide what gets built, then send the full report. Agree owners and dates for each accepted finding in the meeting, and book the retest before you leave the room.`,
          keyTerms: [
            {
              term: "Findings report",
              definition: "A document presenting a study's method, ranked findings with evidence, recommendations and limitations.",
            },
            {
              term: "Highlight clip",
              definition: "A short excerpt of a session recording used as evidence, only within the limits of consent.",
            },
            {
              term: "Retest",
              definition: "A later round of testing that checks whether fixes worked and whether they introduced new problems.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match report sections to their purpose",
            prompt: "Match each part of a findings report to the job it does.",
            pairs: [
              ["Summary", "Gives decision makers the key findings and actions on one page"],
              ["Method", "Lets readers judge who was tested, how and under what conditions"],
              [
                "Finding entry",
                "Links a problem statement to evidence, severity and a recommendation",
              ],
              ["What works", "Protects successful features from being changed in a redesign"],
              ["Limitations", "States what the study could not show, such as learning outcomes"],
            ],
            explain: "Each section answers a different reader's question. Together they let the team act on the findings while understanding how far they can be trusted.",
          },
          check: [
            {
              type: "single",
              prompt: "A parent consented to a recording for \"internal team use only\". A product manager wants the clip of the child for a public conference talk. What should happen?",
              options: [
                "Do not use it publicly; use a transcript or seek fresh consent",
                "Blur the child's face and voice, then use the clip at the conference",
                "Use the clip because it is very persuasive",
                "Use the clip, provided the child's name and school are not shown or spoken",
              ],
              answer: 0,
              feedback: [
                "Correct: use stays within the consent given. Wider use needs new, specific consent.",
                "Blurring does not change what the parent agreed to.",
                "Persuasiveness never overrides consent.",
                "Removing the name does not extend the permission beyond internal use.",
              ],
              explain: "Clips are personal data used under specific consent. Any use beyond that consent needs new permission.",
            },
          ],
          takeaways: [
            "Organise reports around decisions: summary, method, ranked findings, what works, measures and limitations.",
            "Write recommendations that say what to change and why, within what the evidence supports.",
            "Use highlight clips only within the narrowest consent given, and minimise what they show.",
            "Track every finding to a status, and retest fixed findings with new participants.",
          ],
        },
        {
          id: "course-summary-and-revision",
          title: "Course summary and revision",
          objectives: [
            "Recall the key ideas and techniques from every module",
            "Identify gaps in your understanding using a revision checklist and self-test prompts",
            "Choose a next course that builds on this one",
          ],
          body: `Use the recap to refresh each module, the checklist to find gaps, and the self-test prompts to practise explaining ideas in your own words.

## Module recap

**1. Why educational UX research is different.** Educational apps have several user groups: learners of different ages, teachers, administrators, parents and support staff. Each needs its own evidence. Usability asks whether people can operate the tool; learning effectiveness asks whether it changes what they know, and an easy interface can teach nothing. Classroom constraints such as shared devices, shared bandwidth and short lessons should be reproduced in testing.

**2. Research ethics with learners.** Consent must be informed and voluntary. Children give assent alongside parental consent, and a child's refusal is respected. The right to withdraw is ongoing. Follow school safeguarding procedures, never promise to keep a disclosure secret, and minimise data: screen and voice rather than faces, codes rather than names, and a real deletion date. Work through gatekeepers, guard against power dynamics, and check legal specifics with a data protection adviser.

**3. Planning a study.** Formative studies find problems; summative studies measure. Specific research questions name the user group, the goal and what success means, and each traces to tasks and measures. Methods fit questions and participants. The five-user model predicts about 84% of problems found with *L* = 0.31, applies per user group, and supports iterative rounds; quantitative studies need far more participants. Recruit with screeners and quotas, and keep incentives proportionate and unconditional.

**4. Tasks, scripts and pilots.** Scenarios give a realistic goal and end point without interface labels or judgement words. Scripts read consent, think-aloud instructions and scenarios word for word, include time limits and a buffer, and the moderator guide holds expected paths, prompts, assists and stop rules. Pilots test the study, not the app.

**5. Running sessions.** Be warm about the person and neutral about the interface. Use content-free think-aloud prompts, adapt think-aloud for children, and log timestamped observations separately from interpretations. Use a graded assist ladder, respect time limits, and put a distressed child's wellbeing before data.

**6. Measuring usability.** Report success levels as counts, not averages of labels, and time on task as the median and range of successful attempts. Score the SUS as odd items minus 1, 5 minus even items, sum times 2.5; it is not a percentage. Report small samples with *n* and confidence intervals: t-based for means, adjusted Wald for completion rates.

**7. Analysis, accessibility and reporting.** Build themes with affinity mapping and a codebook, counting unique participants. Rate severity on Nielsen's 0 to 4 scale and prioritise with a stated rule that does not double count frequency. Include disabled participants and assistive-technology users with accessible materials. Report findings with evidence and recommendations, use clips only within consent, track fixes and retest.

## Revision checklist

- I can write a user group map for an educational app.
- I can explain the difference between a usability question and a learning-effectiveness question.
- I can draft consent, assent and data-handling materials for a study with children.
- I can justify a method and a sample size for each user group.
- I can write a non-leading task scenario and spot leading wording.
- I can facilitate neutrally and use an assist ladder.
- I can compute success levels, median times, SUS scores and confidence intervals in code.
- I can build themes, rate severity and rank findings.
- I can plan an accessible session and report findings within consent.

:::example Self-test prompts
Answer each from memory, then check against the relevant lesson.

1. Why can't teachers' success on learner tasks stand in for testing with learners?
2. A parent consents but the child refuses. What happens, and why?
3. What does 1 − (1 − 0.31)^5 represent, and what are two limits of that model?
4. Rewrite "Click Start to begin your practice" as a neutral scenario.
5. A participant asks "Is it this button?" What do you say?
6. Score the SUS responses [5, 1, 4, 2, 5, 1, 4, 2, 5, 1].
7. Why should you report the median rather than the mean for five task times?
8. Five of five pupils succeeded. Why is "100% success" misleading on its own?
9. Why count unique participants, not notes, when measuring frequency?
10. What must you check before using a highlight clip in a presentation?

(For prompt 6: odd items contribute 4 + 3 + 4 + 3 + 4 = 18 and even items 4 + 3 + 4 + 3 + 4 = 18, so the score is 36 × 2.5 = 90.)
:::

:::warning Common mistake
Revising only the code exercises and skipping ethics. In a real study, an ethics failure can harm participants and stop the project, so be able to explain consent, assent and data minimisation as confidently as SUS scoring.
:::

## Where to go next

- [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics) goes deeper into data protection, de-identification and responsible analysis of learner data.
- [Adaptive Learning Prototype Design](#/course/adaptive-learning-prototype-design) covers designing and simulating adaptive practice engines.
- [Build an Educational Tool Pilot](#/course/build-an-educational-tool-pilot) takes you through designing, running and evaluating a pilot of a small tool with schools.
- [Learning Event Data Models](#/course/learning-event-data-models) covers designing learning events and deriving honest metrics from them.
- [UI/UX Fundamentals](#/course/uiux-fundamentals) strengthens the design skills you need to act on findings.`,
          keyTerms: [
            {
              term: "Revision checklist",
              definition: "A list of skills to confirm you can perform, used to find gaps before applying them.",
            },
            {
              term: "Self-test",
              definition: "Answering questions from memory to check and strengthen understanding.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Plan your first study",
            prompt: "Think of an educational app or prototype you could realistically test. Write a short plan: the user groups and one critical task for each, two research questions, the method and number of participants per group, the main ethical safeguards you would need, and the measures you would compute.",
            guidance: `A strong answer:

- names at least two user groups and gives a specific, goal-based task for each
- writes research questions that state who, what and what success means
- justifies the method and the number of participants per group, with honest limits
- covers consent (and assent if minors are involved), the right to withdraw, safeguarding and data minimisation, or explains why an adult-only or simulated study is the ethical choice
- lists measures such as success levels, median time, SEQ and SUS with confidence intervals, and says what the study will not show, such as learning outcomes`,
          },
          check: [
            {
              type: "single",
              prompt: "Which statement best summarises the relationship between the qualitative and quantitative parts of a formative educational usability study?",
              options: [
                "Numbers are the main result, and observations are optional decoration",
                "Observations explain why problems happen; small-sample numbers, reported with intervals, show roughly how often and how badly",
                "Numbers from five participants prove how the whole population will perform",
                "Observations are unreliable, so only SUS scores should be reported",
              ],
              answer: 1,
              feedback: [
                "In formative work, the observations carry the explanation that leads to fixes.",
                "Correct: formative studies rely on observations, with numbers as honest supporting evidence.",
                "Small samples give wide intervals, not proof about the whole population.",
                "Careful, structured observations are the core evidence of a formative study.",
              ],
              explain: "Formative studies combine rich observation with modest, honestly reported numbers.",
            },
          ],
          takeaways: [
            "Educational usability research needs several user groups, strong ethics and classroom realism.",
            "Plan with specific questions, fitted methods and honest sample sizes; pilot before you run.",
            "Measure with success levels, medians, SEQ, SUS and confidence intervals, without overclaiming.",
            "Analyse by participants, prioritise transparently, include disabled users and act on findings with retests.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "On Nielsen's severity scale, what does a rating of 3 mean?",
            options: [
              "Not a usability problem at all",
              "A usability catastrophe that must be fixed before release",
              "A major usability problem; high priority to fix",
              "A cosmetic problem to fix only if time allows",
            ],
            answer: 2,
            feedback: [
              "That describes a rating of 0.",
              "That describes a rating of 4, a catastrophe.",
              "Correct: 3 is a major problem with high priority.",
              "That describes a rating of 1, a cosmetic problem.",
            ],
            explain: "The scale runs 0 (not a problem), 1 (cosmetic), 2 (minor), 3 (major) and 4 (catastrophe).",
          },
          {
            type: "fill",
            prompt: "A finding affects 3 unique participants out of 5 and has a worst impact of 4. Using priority = impact × frequency, its priority is ____.",
            accept: ["2.4", "2.40"],
            explain: "Frequency is 3 ÷ 5 = 0.6, and 4 × 0.6 = 2.4. With impact 4, it is also flagged as a blocker.",
          },
          {
            type: "multi",
            prompt: "Which practices include assistive-technology users well? Select all that apply.",
            options: [
              "Having a blindfolded team member stand in for blind participants",
              "Reporting assistive-technology findings separately as well as combined",
              "Agreeing a pause-to-comment approach with screen-reader users",
              "Letting participants use their own devices and settings",
            ],
            answers: [1, 2, 3],
            feedback: [
              "No: a sighted person in a blindfold experiences novelty, not the way experienced screen-reader users work; recruit blind participants.",
              "Yes: separate reporting stops severe barriers being diluted.",
              "Yes: talking over speech output is hard, so adapt think-aloud.",
              "Yes: unfamiliar set-ups test the equipment, not the app.",
            ],
            explain: "Include real users with their own set-ups, adapt methods, and report their findings visibly.",
          },
          {
            type: "order",
            prompt: "Put these steps of an inductive (bottom-up) analysis and its reporting in order.",
            items: [
              "Write one observation per note with participant, task and timestamp",
              "Group notes into themes with affinity mapping",
              "Turn the themes into a codebook and count unique participants per theme",
              "Rate impact and severity, then rank findings by a stated rule",
              "Write the report with evidence and recommendations",
              "Track fixes and retest",
            ],
            explain: "Analysis moves from individual observations to themes, counts and ranked findings, then to reporting, action and verification.",
          },
          {
            type: "scenario",
            scenario: "A report recommends: \"Fix assignments.\" The evidence is that four of five teachers believed an assignment had reached pupils after they tapped Save, but Save only stores a draft.",
            prompt: "Which recommendation is best supported by the evidence?",
            options: [
              "Make teachers complete a tutorial about saving before their first task",
              "Send every assignment to pupils automatically as soon as it is saved",
              "Add a 56-pixel green Send button in the bottom right corner of the page",
              "Label Save draft and Send apart, show who received it, then retest",
            ],
            answer: 3,
            feedback: [
              "A tutorial leaves the misleading label and missing status in place, and adds work for every teacher.",
              "Teachers saving unfinished work would send it by mistake, which creates a worse problem.",
              "This fixes size, colour and position, none of which the evidence covers.",
              "Correct: it targets the false belief that saving means sending, and plans a check that the change worked.",
            ],
            explain: "Good recommendations target the observed problem, explain why, stay within the evidence and include a retest.",
          },
          {
            type: "short",
            prompt: "Explain why a finding experienced by only one participant might still be a top priority.",
            modelAnswer: "Frequency in a small sample can understate a problem for a group that was under-sampled. If the only screen-reader user could not complete any task, the impact is catastrophic for screen-reader users in general. High-impact findings like this should be flagged as blockers, reported separately and followed up with more participants from that group.",
            keyPoints: [
              "Small samples can under-represent particular groups",
              "Impact can be catastrophic even when frequency looks low",
              "Flag as a blocker and recommend further testing with that group",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Plan, run and report a usability study of an educational app",
    brief: `You are the usability researcher for an educational app or prototype. Your job is to plan an ethical study, run it with at least 3 to 5 participants (or a documented simulation), analyse the results with code, and deliver a prioritised report that the product team could act on.

**Choose the product.** Use an educational app or website you have permission to test, a prototype you are building, or an open educational tool. Pick something with at least three meaningful tasks for one user group.

**Choose participants ethically.** On a free, self-directed course you are unlikely to have school approvals in place, so the default routes are:

1. **Adult participants**: teachers, tutors, adult learners or parents testing the tasks they would really do. This is the recommended route.
2. **Learners under 18**: only through a school or organisation that has approved the study as gatekeeper, with written parental or carer consent, the learner's own assent, the organisation's safeguarding arrangements, and any ethics review your institution requires. If any of these is missing, do not test with minors.
3. **Documented simulation**: if you cannot recruit ethically, create 5 synthetic participants (for example "P01 (synthetic), teacher, 6 years' experience"), write plausible session logs and questionnaire responses for them based on a careful walkthrough of the product, and label every artefact as simulated. A simulated report must not present its findings as evidence from real users.

Whichever route you take, record screen and audio only, never webcam video, use participant codes instead of names, and set a deletion date for recordings.

**Deliverables.** A research plan; consent materials (an information sheet and consent form, plus an assent script if minors take part); a task script with moderator guide; a data sheet (CSV or JSON) with one row per participant per task; JavaScript that computes SUS scores, task success levels, median times, confidence intervals and a ranked list of findings; and a findings report with severity-rated findings and prioritised recommendations.

**Loading your data sheet.** Keep one row per participant per task, with the columns your summary code needs, for example:

\`\`\`text
participant,taskId,level,seconds,errors,assists,seq
P01,find-homework,success,48,0,0,6
P01,submit-quiz,assisted,131,3,1,3
P02,find-homework,minor-issue,75,1,0,5
\`\`\`

If you save it as JSON (an array of objects), \`JSON.parse(text)\` gives you the rows directly. For a simple CSV like this one, with no commas or quotes inside cells, split it yourself and convert the number columns:

\`\`\`javascript
function parseSimpleCsv(text) {
  const [header, ...rows] = text.trim().split(/\\r?\\n/);
  const columns = header.split(",");
  return rows.map((row) => {
    const cells = row.split(",");
    const record = Object.fromEntries(columns.map((name, i) => [name, cells[i]]));
    record.seconds = Number(record.seconds);
    record.errors = Number(record.errors);
    record.assists = Number(record.assists);
    record.seq = record.seq ? Number(record.seq) : null; // empty cell: no rating
    return record;
  });
}
\`\`\`

SUS has one set of ten responses per participant, not per task, so keep those in a second file keyed by participant code. Notes and quotes often contain commas, so keep them in a separate file too, or use JSON. With younger children, leave \`seq\` empty if you used a face-based rating instead, and record that rating separately. The parser turns an empty \`seq\` cell into \`null\`, because \`Number("")\` would give 0. Filter out the \`null\` values before you average.`,
    requirements: [
      "The research plan states at least two specific research questions, the user group, participant criteria, method with justification, classroom or usage conditions, and the sample size with its limits",
      "Consent materials cover purpose, activities, recording, data use, retention and deletion date, the right to withdraw at any time, and separate options for recording and clip use",
      "The task script contains at least three neutral task scenarios with success criteria, time limits, an assist ladder, stop rules and a read-aloud welcome",
      "The data sheet records, for every participant and task, a success level, time in seconds, errors, assists and SEQ rating (or a child-friendly rating for younger children), and, in a second file, ten SUS responses for each adult and each teenager who understood every item in a pilot, using participant codes only",
      "Analysis code computes SUS scores, counts per success level, median time for successful attempts, a t interval for mean SUS where SUS was used, adjusted Wald intervals for completion, and runs without errors on the data sheet",
      "The report presents at least five findings, each with evidence (participants affected and user group), a Nielsen severity rating, an impact × frequency priority and a recommendation, ranked by a stated rule",
      "The report includes method, what works, measures with n and intervals, and a limitations section that states what the study did not show, including learning outcomes and any simulated data",
    ],
    milestones: [
      {
        id: "plan-and-ethics",
        title: "Plan the study and prepare ethics materials",
        description: "Write the research plan, choose the participant route, and draft the information sheet, consent form and (if needed) assent script and data table.",
        checks: [
          "Every task in the plan names the research question it answers",
          "The data table lists each data item, why it is needed, where it is stored and its deletion date",
          "If the route involves minors, written gatekeeper approval exists; otherwise the plan explains the adult or simulation route",
        ],
      },
      {
        id: "script-and-pilot",
        title: "Write the script and pilot it",
        description: "Write the task scenarios, script and moderator guide, then pilot with one person and record changes in a change log.",
        checks: [
          "An automated or manual check finds no interface labels or judgement words in the scenarios",
          "The pilot session fitted the planned time, including a buffer",
          "The change log separates study problems that were fixed from app findings that were kept",
        ],
      },
      {
        id: "run-sessions",
        title: "Run the sessions or the documented simulation",
        description: "Run at least 3 to 5 sessions using the frozen script, logging timestamped observations and assists, plus SEQ and SUS responses (or a child-friendly rating for younger children).",
        checks: [
          "Each session has a timestamped log using agreed event codes",
          "Every participant who was given SUS has a complete or explicitly incomplete record, and younger children have a child-friendly rating or a note that it is missing",
          "Any withdrawals or early endings are recorded and handled as the consent materials promised",
        ],
      },
      {
        id: "analyse-with-code",
        title: "Analyse the data with code",
        description: "Build the data sheet, then compute task metrics, SUS scores and intervals, code observations into themes, and rank findings.",
        checks: [
          "The SUS function returns 77.5 for [4, 2, 5, 1, 3, 3, 4, 1, 3, 1] and null for incomplete responses",
          "Theme counts are based on unique participants, not notes",
          "The ranked list of findings uses a stated priority rule with a deterministic tie-break",
        ],
      },
      {
        id: "report-and-retest-plan",
        title: "Report and plan the retest",
        description: "Write the findings report, select any clips within consent, and plan how fixes will be tracked and retested.",
        checks: [
          "The summary page fits on one page and lists the top findings and actions",
          "Every clip or quote used is covered by the participant's consent",
          "The retest plan names which tasks will be repeated, with how many new participants",
        ],
      },
    ],
    testCases: [
      {
        name: "SUS scoring check",
        steps: "Run your SUS function on [3, 3, 3, 3, 3, 3, 3, 3, 3, 3], [5, 1, 5, 1, 5, 1, 5, 1, 5, 1] and a nine-item array.",
        expected: "It returns 50, 100 and null respectively.",
      },
      {
        name: "Interval check",
        steps: "Run your completion-rate interval function for 7 successes out of 10 and for 5 out of 5.",
        expected: "About 39% to 90% for 7 of 10, and about 51% to 100% for 5 of 5, with the upper value clamped at 100%.",
      },
      {
        name: "Leading-wording review",
        steps: "Give your task scenarios and a list of the product's interface labels to a peer, or run a leading-terms checker over them.",
        expected: "No scenario contains an interface label, a control-specific verb such as click or tap, or a judgement word such as just or easy.",
      },
      {
        name: "Consent trace",
        steps: "Pick one participant at random. Trace their participant code from the data sheet to the separate consent record, and check every use of their data and clips in the report.",
        expected: "Each use is covered by the consent given, the study data contains no name or contact details, and the deletion date is recorded.",
      },
      {
        name: "Finding traceability",
        steps: "Pick the top-ranked finding in the report and follow its evidence back to the coded notes and session logs.",
        expected: "The number of participants affected in the report matches the unique participant codes in the notes, and the impact rating matches the worst observed consequence.",
      },
    ],
    rubric: [
      {
        criterion: "Ethics and data protection",
        levels: {
          excellent: "Consent, assent where relevant, withdrawal, safeguarding and data minimisation are fully addressed; the participant route is clearly justified; consent limits are traced through to every use of data and clips.",
          proficient: "Consent and data handling are covered, with minor gaps such as a missing deletion date or vague withdrawal rules.",
          developing: "Consent materials are incomplete, identifiers appear in study data, or minors are involved without the required approvals.",
        },
      },
      {
        criterion: "Study design",
        levels: {
          excellent: "Research questions are specific and traced to tasks and measures; methods and sample sizes are justified with honest limits; classroom or usage conditions are realistic.",
          proficient: "Research questions and tasks are clear, but some tracing, justification or conditions are missing.",
          developing: "Research questions are vague, tasks are not linked to them, or the sample size is claimed to be sufficient for measurement it cannot support.",
        },
      },
      {
        criterion: "Tasks, script and facilitation",
        levels: {
          excellent: "Scenarios are realistic and non-leading; the script has read-aloud sections, time limits, an assist ladder and stop rules; the pilot led to documented improvements.",
          proficient: "Scenarios are mostly neutral and the script is complete, with a pilot that found some issues.",
          developing: "Scenarios name interface elements or steps, the script lacks time limits or assists, or no pilot was run.",
        },
      },
      {
        criterion: "Measurement and code",
        levels: {
          excellent: "Code correctly computes SUS, success levels, medians and both kinds of interval; results are reported with n and intervals and interpreted cautiously.",
          proficient: "Most measures are computed correctly, with minor reporting gaps such as a missing n or interval.",
          developing: "Measures are computed incorrectly (for example, averaging success labels or mis-scoring SUS), or small-sample results are overclaimed.",
        },
      },
      {
        criterion: "Analysis and prioritisation",
        levels: {
          excellent: "Themes come from coded observations with unique-participant counts; severity and priority follow a stated rule without double counting; blockers and under-sampled groups are handled explicitly.",
          proficient: "Findings are grouped and ranked sensibly, but the rule or counting is partly unclear.",
          developing: "Findings are an unranked list of observations, or counts are based on notes rather than participants.",
        },
      },
      {
        criterion: "Report and next steps",
        levels: {
          excellent: "The report leads with a one-page summary, links every finding to evidence and a supported recommendation, includes what works and limitations, and plans tracking and a retest.",
          proficient: "The report is clear and evidence-based but lacks either limitations, what works or a retest plan.",
          developing: "Recommendations are vague or unsupported, limitations are missing, or simulated data is presented as real findings.",
        },
      },
    ],
    estimatedMinutes: 420,
    stretch: [
      "Run a second round after fixing the top two findings and compare completion rates with adjusted Wald intervals",
      "Include at least two assistive-technology users and report their findings separately",
      "Run a cognitive walkthrough before the sessions and compare which problems each method found",
      "Add a second user group, such as teachers alongside adult learners, with three participants each",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A vocabulary app has very high task success and SUS scores in a usability study with ten learners. The sales team wants to advertise that \"the app is proven to improve vocabulary\".",
        prompt: "What is the most accurate response?",
        options: [
          "It shows usability, not learning; that needs a separate learning evaluation",
          "The claim is fine, because learners who succeed at tasks are also learning words",
          "The claim needs a larger usability study, with at least 40 learners, to be proven",
          "The claim is fine if the SUS score is above 68",
        ],
        answer: 0,
        feedback: [
          "Correct: usability and learning effectiveness are different questions with different methods.",
          "An easy interface can teach nothing; usability does not imply learning.",
          "More usability participants still would not measure learning.",
          "SUS measures perceived usability, not learning.",
        ],
        explain: "Usability studies answer whether people can use a tool. Learning claims need learning measures, typically with pre- and post-tests and larger samples.",
      },
      {
        type: "single",
        prompt: "A classroom of 25 tablets downloads a 30 MB activity over a shared 15 Mbps connection. Using the simple shared-bandwidth model, roughly how long does the download take?",
        options: ["16 seconds", "400 seconds", "2,000 seconds", "50 seconds"],
        answer: 1,
        feedback: [
          "That is the time for one device alone (30 × 8 ÷ 15).",
          "Correct: 30 × 8 × 25 ÷ 15 = 400 seconds, nearly 7 minutes.",
          "This overestimates by a factor of five.",
          "This does not follow from the model's formula.",
        ],
        explain: "Total megabits are 30 × 8 × 25 = 6,000; divided by 15 Mbps gives 400 seconds.",
      },
      {
        type: "multi",
        prompt: "Which are required elements of informed consent for a usability session? Select all that apply.",
        options: [
          "That the participant can stop at any time without giving a reason",
          "What will be recorded and how it will be used and kept",
          "What the participant will be asked to do and for how long",
          "A promise that the participant's results will be shared with their teacher",
          "The hypotheses the team hopes the study will confirm",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Yes: the right to withdraw must be explained.",
          "Yes: data use, storage and retention are part of informed consent.",
          "Yes: participants must know what they are agreeing to do.",
          "No: sharing results with a teacher could create pressure and is not a consent requirement.",
          "No: participants need the purpose of the study, but sharing the team's hypotheses can bias how they behave.",
        ],
        explain: "Informed consent covers purpose, activities, recording and data use, risks and the freedom to withdraw.",
      },
      {
        type: "scenario",
        scenario: "You are coding open-text comments from a study with 14-year-olds. One comment suggests that the writer is being bullied and is thinking about self-harm. The session ended two days ago.",
        prompt: "What should you do?",
        options: [
          "Add it to the findings as a wellbeing theme, without the participant code",
          "Message the pupil privately to check how serious the comment really is",
          "Delete the comment as off-topic data so that nobody can trace the pupil",
          "Tell the safeguarding lead today and follow the school's procedure",
        ],
        answer: 3,
        feedback: [
          "A risk of harm needs action for that pupil. A theme in a report gives them no help.",
          "Assessing risk is not your role, and private contact with a pupil breaks safeguarding rules.",
          "Deleting it removes information that the school needs in order to protect the pupil.",
          "Correct: a written disclosure needs the same prompt safeguarding response as a spoken one.",
        ],
        explain: "Confidentiality has limits when a child may be at risk, whenever and however you learn of it. If anyone is in immediate danger, call emergency services. Do not investigate; pass the concern to the safeguarding lead.",
      },
      {
        type: "fill",
        prompt: "In the Nielsen and Landauer model with L = 0.31, the smallest number of participants predicted to find at least 85% of problems is ____.",
        accept: ["6", "six"],
        explain: "Five participants give 1 − 0.69^5 ≈ 0.844, just below 0.85, so six are needed. Nielsen rounds the five-user figure to 85%.",
      },
      {
        type: "scenario",
        scenario: "A study needs teachers spread across many regions to test a simple settings task, and pupils aged 6 to 7 to test starting an activity.",
        prompt: "Which method plan fits best?",
        options: [
          "An A/B test with both groups, comparing two versions of the app",
          "Moderated in-person sessions for teachers only, and ask teachers about the pupils",
          "Unmoderated remote sessions for both groups, to save travel money",
          "Unmoderated remote for teachers, moderated in person for pupils",
        ],
        answer: 3,
        feedback: [
          "A/B tests need large samples and do not explain problems.",
          "Teachers' views about pupils are predictions, not observations.",
          "Young children need an adult present and may not read tasks reliably.",
          "Correct: methods are matched to each group's needs and the task's complexity.",
        ],
        explain: "Choose methods per group: unmoderated remote suits simple adult tasks; young children need moderated sessions.",
      },
      {
        type: "debug",
        prompt: "This task card is meant for a teacher. Click the line that leads the participant.",
        language: "text",
        code: `Task 2
The lesson has just ended.
Go to Class Progress and filter by Not Started.
You want to know which pupils still need to finish.`,
        answerLine: 3,
        fix: "Find out which pupils still need to finish today's activity.",
        explain: "Line 3 names the page and the filter, which turns the task into following instructions.",
      },
      {
        type: "order",
        prompt: "Order these session steps.",
        items: [
          "Check the device is logged out and the recording works",
          "Welcome, consent recap and assent",
          "Think-aloud practice",
          "Tasks with post-task SEQ",
          "Post-test questionnaire and debrief",
        ],
        explain: "Set-up comes first; consent and assent precede any recorded activity; practice prepares for tasks; questionnaires and debrief close the session.",
      },
      {
        type: "single",
        prompt: "A participant has been stuck for two minutes. Which first assist keeps the most evidence intact?",
        options: [
          "\"What are you looking for?\"",
          "End the session",
          "\"Try the menu at the top.\"",
          "Show them where the button is",
        ],
        answer: 0,
        feedback: [
          "Correct: a neutral prompt reveals their thinking without pointing to a solution.",
          "Being stuck is expected and does not by itself require ending the session.",
          "A hint about a location is a higher assist level.",
          "Demonstrating is the highest assist level and ends the evidence for that task.",
        ],
        explain: "Start the assist ladder with a neutral prompt and record each level used.",
      },
      {
        type: "code",
        prompt: "Complete the SUS calculation after the contributions have been summed.",
        language: "javascript",
        code: "const score = sum * ____;",
        accept: ["2.5", "5/2", "2.50"],
        explain: "The ten contributions (each 0 to 4) sum to between 0 and 40; multiplying by 2.5 rescales to 0 to 100.",
      },
      {
        type: "scenario",
        scenario: "Five of five pupils completed a task. A slide says \"100% task success\".",
        prompt: "What should be added to make the result honest?",
        options: [
          "The mean SUS score instead",
          "n = 5 and the adjusted Wald 95% interval, roughly 51% to 100%",
          "Nothing; 100% is exact",
          "A note that the result proves all pupils will succeed",
        ],
        answer: 1,
        feedback: [
          "SUS is a different measure and does not qualify the success rate.",
          "Correct: the interval shows how uncertain a perfect result from five people is.",
          "It is exact for the sample, but readers will read it as a population estimate.",
          "Five successes cannot prove that every pupil will succeed.",
        ],
        explain: "Report n and an appropriate interval with every small-sample estimate.",
      },
      {
        type: "single",
        prompt: "Six participants attempted a task. The theme \"replay control not found\" has nine notes: seven from P02, one from P04 and one from P05. Which frequency should you report?",
        options: [
          "0.17 (1 of 6 participants)",
          "0.50 (3 of 6 participants)",
          "1.00 (capped, as notes exceed people)",
          "1.50 (9 notes over 6 participants)",
        ],
        answer: 1,
        feedback: [
          "This counts only the participant with the most notes and drops P04 and P05.",
          "Correct: P02, P04 and P05 were affected, so the frequency is 3 divided by 6.",
          "Capping hides the error: the notes were never a count of people.",
          "A frequency above 1 shows that notes were counted instead of participants.",
        ],
        explain: "Frequency answers how many people a problem affected, so each participant counts once.",
      },
      {
        type: "multi",
        prompt: "Which decisions make a usability study more inclusive of disabled participants? Select all that apply.",
        options: [
          "Offering consent materials in easy-read and screen-reader-friendly formats",
          "Letting participants use their own devices and settings",
          "Comparing assistive-technology users' raw task times with everyone else's",
          "Recruiting several users of each assistive technology the research question covers",
        ],
        answers: [0, 1, 3],
        feedback: [
          "Yes: the consent process must itself be accessible.",
          "Yes: familiar set-ups test the app rather than the equipment.",
          "No: raw task times are not comparable between assistive-technology users and others; allow more time and do not compare them directly.",
          "Yes: one participant cannot represent every user of an assistive technology.",
        ],
        explain: "Inclusive studies recruit enough disabled participants, provide accessible materials and adapt sessions and measures.",
      },
      {
        type: "short",
        prompt: "Your information sheet says participants can withdraw their data until 30 June, before results are combined. On 10 June a teacher asks to withdraw. Her quote and observations are already in your draft report. What do you do, and why?",
        modelAnswer: "I would honour the request, because it arrives before the stated date and no reason is needed. I would remove her quote and observations from the draft, delete her recording and data as the consent materials describe, recalculate counts, scores and intervals without her, and confirm to her that this is done. I would not try to persuade her to stay or take back anything she was given for taking part.",
        keyPoints: [
          "The request is within the stated date, so it is honoured without asking for a reason",
          "Remove her quote and observations and delete her data as promised",
          "Recalculate results without her and confirm to her that it is done",
          "No persuasion and no penalty, such as losing an incentive",
        ],
      },
    ],
  },
};
