export default {
  id: "running-a-beginner-workshop",
  version: 1,
  status: "published",
  code: "DFA-0773",
  track: "Teaching & Facilitation",
  school: "education",
  title: "Running a Beginner Workshop",
  subtitle: "Plan, run and improve a hands-on session for complete beginners",
  summary: "Plan and run a practical workshop for people who are new to a topic: set one clear outcome, build a session plan that is mostly practice, open with a code of conduct, demonstrate live, handle the room safely, and improve the session from feedback.",
  description: `Somebody has asked you to run a workshop. Perhaps it is a "your first website" afternoon at a coding club, a spreadsheet session at a public library, a git basics lunch-and-learn for your team, or a first-contribution sprint for an open-source project. You know the topic. What you may not know is how to turn two hours and a room of strangers into a session where everyone leaves having made something.

This is a **Foundation-level** course for first-time workshop leaders: meetup organisers, volunteer coding-club leads, librarians, junior engineers and community educators. You need no teaching qualification. You will learn to write one observable outcome for a specific audience, design a session arc of short explanation and long practice, prepare the venue, software and accessibility arrangements, open with expectations and a code of conduct, demonstrate live in a way people can follow, run hands-on practice with helpers and stuck signals, handle mixed pace and difficult moments, know where your role ends on conduct and safeguarding, and close and evaluate the session.

You will practise with worked examples from libraries, schools, bootcamps, universities, workplaces and volunteer clubs, sequencing and sorting exercises, reflective planning tasks, and scenario questions in which you choose a response and see what happens next in the room.

In the capstone you **plan, run (or rehearse with at least three people) and evaluate** a 90 to 120 minute beginner workshop. You will produce an outcome statement, audience profile, session plan, setup checklist, materials, opening script with a code of conduct, contingency plan, feedback instrument and an evaluation report with three evidence-based changes.`,
  level: "beginner",
  audience: "First-time workshop leaders such as meetup organisers, volunteer coding-club leads, librarians, junior engineers running internal sessions, and community educators.",
  updated: "2026-12",
  tags: [
    "workshops",
    "facilitation",
    "session planning",
    "live coding",
    "code of conduct",
    "safeguarding",
    "accessibility",
    "evaluation",
    "volunteer teaching",
  ],
  skills: [
    "Write an observable outcome and audience profile for a beginner workshop",
    "Build a minute-by-minute session plan weighted towards hands-on practice",
    "Prepare a setup checklist, run sheet and contingency plan, including accessibility arrangements",
    "Open a session with clear expectations and a code of conduct",
    "Demonstrate live in a way beginners can follow, and run practice with helpers and stuck signals",
    "Respond to mixed pace, difficult moments and conduct or safeguarding concerns within the limits of your role",
    "Collect feedback and evaluate a workshop against its stated outcome",
  ],
  objectives: [
    "Write a single observable outcome statement and an audience profile for a 90 to 120 minute beginner workshop",
    "Construct a minute-by-minute session plan in which learners spend most of the time practising",
    "Compile a pre-workshop setup checklist and run sheet that cover software, venue, accessibility and contingencies",
    "Deliver an opening that states expectations and a code of conduct in plain, inclusive language",
    "Demonstrate a task live at a pace beginners can follow, narrating decisions and recovering from mistakes in view",
    "Choose proportionate responses to mixed pace, disruption, technical failure and conduct or safeguarding concerns, and identify when to escalate",
    "Evaluate a workshop against its outcome using minute cards, plus/delta feedback and a short follow-up survey, and propose evidence-based changes",
  ],
  prerequisites: {
    courses: ["explaining-concepts-with-examples"],
    knowledge: [
      "Working knowledge of the topic you plan to teach",
      "No previous teaching or workshop experience is needed",
    ],
  },
  resources: [
    {
      title: "The Carpentries Instructor Training",
      url: "https://carpentries.github.io/instructor-training/",
      note: "Free, openly licensed training for volunteer workshop instructors",
    },
    {
      title: "Live Coding is a Skill (Carpentries Instructor Training)",
      url: "https://carpentries.github.io/instructor-training/17-live.html",
      note: "Practical guidance on participatory live coding, including making and fixing mistakes in view",
    },
    {
      title: "Preparing to Teach (Carpentries Instructor Training)",
      url: "https://carpentries.github.io/instructor-training/18-preparation.html",
      note: "How instructors prepare lesson material before a workshop",
    },
    {
      title: "Working With Your Team (Carpentries Instructor Training)",
      url: "https://carpentries.github.io/instructor-training/21-management.html",
      note: "Working with co-instructors and helpers, and handling difficult situations in a workshop",
    },
    {
      title: "Building Skill With Feedback (Carpentries Instructor Training)",
      url: "https://carpentries.github.io/instructor-training/06-feedback.html",
      note: "Minute cards and one-up, one-down feedback from learners",
    },
    {
      title: "Workshop Checklists (The Carpentries Handbook)",
      url: "https://docs.carpentries.org/resources/workshops/checklists.html",
      note: "Example checklists for hosts, instructors and helpers before, during and after a workshop",
    },
    {
      title: "The Carpentries Code of Conduct (The Carpentries Handbook)",
      url: "https://docs.carpentries.org/policies/coc/",
      note: "A widely used example of a code of conduct and its reporting process",
    },
    {
      title: "Making Events Accessible (W3C Web Accessibility Initiative)",
      url: "https://www.w3.org/WAI/teach-advocate/accessible-presentations/",
      note: "Checklist for accessible meetings, training and presentations, in person, online or hybrid",
    },
    {
      title: "CAST Universal Design for Learning Guidelines",
      url: "https://udlguidelines.cast.org/",
      note: "A framework for planning sessions that work for a wide range of learners",
    },
    {
      title: "Using Classroom Assessment Techniques (Eberly Center, Carnegie Mellon University)",
      url: "https://www.cmu.edu/teaching/assessment/assesslearning/CATs.html",
      note: "Quick in-session feedback techniques, including the minute paper",
    },
    {
      title: "Recommended adult to child ratios for working with children (NSPCC Learning)",
      url: "https://learning.nspcc.org.uk/research-resources/briefings/recommended-adult-child-ratios-working-with-children",
      note: "UK best-practice guidance on supervising groups; your organisation's or local authority's own ratios come first",
    },
    {
      title: "Providing food at community and charity events (Food Standards Agency)",
      url: "https://www.gov.uk/government/publications/providing-food-at-community-and-charity-events/providing-food-at-community-and-charity-events",
      note: "UK guidance on allergen information and food safety for volunteer-run events",
    },
    {
      title: "Code of conduct (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Code_of_conduct",
      note: "General background on what codes of conduct are and how they are used",
    },
  ],
  glossary: [
    {
      term: "Outcome statement",
      definition: "One sentence that says what participants will be able to do or will have made by the end of the workshop, written so that you can see whether it happened.",
    },
    {
      term: "Audience profile",
      definition: "A short description of who is coming: what they already know and can do, why they are coming, their equipment, and anything that affects how they can take part.",
    },
    {
      term: "Session arc",
      definition: "The overall shape of a workshop: a short opening, cycles of brief explanation followed by longer practice, and a close.",
    },
    {
      term: "Session plan",
      definition: "A minute-by-minute plan of the learning activities in a workshop: what happens, for how long, who leads it, and how you will know it worked.",
    },
    {
      term: "Run sheet",
      definition: "An operational timeline for the day of the workshop: who opens the room, checks the Wi-Fi, greets people, keeps time and owns each contingency.",
    },
    {
      term: "Setup checklist",
      definition: "A list of everything that must be true before the workshop starts, such as software installed, venue access confirmed and accessible materials ready.",
    },
    {
      term: "Contingency plan",
      definition: "A pre-agreed response to things that are likely to go wrong, such as failed installs, no Wi-Fi or a broken projector.",
    },
    {
      term: "Browser-based fallback",
      definition: "A tool that runs in a web browser and needs no installation, kept ready for participants whose own setup fails.",
    },
    {
      term: "Code of conduct",
      definition: "A short statement of the behaviour expected of everyone at an event, what is not acceptable, how to report a problem and what will happen.",
    },
    {
      term: "Participatory live coding",
      definition: "Writing code (or carrying out any task) live in front of learners, slowly and with narration, while they do the same on their own machines.",
    },
    {
      term: "Stuck signal",
      definition: "A visible, low-effort way for participants to show they need help or have finished, such as a sticky note on their laptop.",
    },
    {
      term: "Helper",
      definition: "A volunteer who circulates during practice to unblock participants, ideally guiding them rather than taking over their keyboard.",
    },
    {
      term: "Circulating",
      definition: "Moving around the room during practice to see screens, answer questions and spot problems early.",
    },
    {
      term: "Parking lot",
      definition: "A visible list where off-topic or later questions are written down so they are not lost and can be answered at a set time.",
    },
    {
      term: "Catch-up point",
      definition: "A planned moment, often with a ready-made file, where anyone who has fallen behind can rejoin the group at the same step.",
    },
    {
      term: "Enforcement ladder",
      definition: "A calm, escalating set of responses to conduct problems, from a quiet reminder to asking an adult to leave, used proportionately. Under-18s are never sent out: they stay with a checked adult until a parent, carer or adult the parent has named in advance collects them.",
    },
    {
      term: "Checked adult",
      definition: "An adult who has passed the checks and done the training your organisation requires before anyone supervises children.",
    },
    {
      term: "Professional boundaries",
      definition: "The limits that keep the relationship between a workshop leader and participants safe and appropriate, for example around private contact and photos.",
    },
    {
      term: "Safeguarding",
      definition: "Protecting children and adults at risk from harm, including knowing what to do and who to tell if you have a concern.",
    },
    {
      term: "Designated safeguarding contact",
      definition: "The person in an organisation responsible for receiving and acting on safeguarding concerns. Job titles vary between organisations and countries.",
    },
    {
      term: "Disclosure",
      definition: "When someone tells you that they, or another person, are being harmed or are at risk of harm.",
    },
    {
      term: "Minute card",
      definition: "A short, usually anonymous, written note collected at a break or the end, asking what went well and what could be improved.",
    },
    {
      term: "Plus/delta",
      definition: "A quick feedback format: a plus is something that worked and should be kept, a delta is something to change.",
    },
    {
      term: "Evaluation",
      definition: "Judging how well a workshop achieved its outcome, using evidence such as completed work, feedback and observation, in order to improve it.",
    },
  ],
  modules: [
    {
      id: "planning-the-workshop",
      title: "Planning the workshop",
      summary: "Decide who the workshop is for and what they will be able to do by the end, shape a session that is mostly practice, and prepare the venue, software and accessibility arrangements.",
      lessons: [
        {
          id: "audience-and-outcome",
          title: "Audience and one clear outcome",
          objectives: [
            "Write an audience profile for a beginner workshop from registration information",
            "Write one outcome statement that you could check at the end of the session",
            "Cut a workshop's scope down to what fits the outcome and the time available",
          ],
          body: `Most first workshops fail in the planning, not in the room. The leader tries to cover everything they know, for an audience they have imagined rather than met. Two decisions prevent most of that: **who is coming** and **what they will be able to do when they leave**.

## Start with the people, not the topic

An **audience profile** is a short description of who is coming. It is not a guess about "beginners in general". It is built from what you can find out: the registration form, a conversation with the host, or a two-question survey sent in advance.

| Question | Why it matters | Example answer |
|---|---|---|
| What can they already do? | Sets your starting point | "Most use email and online banking; few have opened a spreadsheet" |
| Why are they coming? | Tells you which examples will matter | "Several want to track household spending" |
| What will they bring? | Decides your software and fallback plans | "Mix of library laptops, own laptops, two tablets" |
| What would make it easier to take part? | Lets you plan access without anyone having to disclose a condition | "Two people asked for large print; one prefers a seat near the door" |
| How many, and how mixed? | Decides whether you need helpers and extension tasks | "Up to 16, ages roughly 30 to 75" |

Ask the access question of everyone, in neutral words such as "Is there anything that would make it easier for you to take part?" You need to know what to arrange, not why.

## One outcome, written so that you can check it

An **outcome statement** says what participants will be able to do, or will have made, by the end. It should be:

- **observable**: you could walk round the room and see whether it happened;
- **achievable by most people in the time**, including the slowest typist present;
- **single**: one main thing, not a list of topics.

Compare these:

- Weak: "Participants will understand spreadsheets."
- Weak: "Cover cells, formulas, functions, charts, sorting and pivot tables."
- Strong: "By the end, each participant will have a spreadsheet on their own device that adds up a month of spending by category."

The strong version tells you what to teach (enter data, write a SUM, maybe one more function), what to leave out (pivot tables), and how to check (look at their screens).

## Worked example: the library budget workshop

Marisol is a librarian. Her manager asks for "a spreadsheet workshop" for library members: 90 minutes on a Tuesday afternoon.

1. **She gathers the profile.** The booking form already asks name and contact details. She adds two questions: "What would you like to be able to do with a spreadsheet?" and "Is there anything that would make it easier for you to take part?" Eleven of fourteen answers mention budgets or bills. Two people ask for large print.
2. **She drafts an outcome.** Her first draft is "Learn the basics of spreadsheets." She asks herself: what would I see on a screen at 3:30 if this worked? She rewrites it: "Each participant leaves with a monthly budget sheet that totals spending by category, saved where they can find it again."
3. **She cuts scope.** Charts, sorting and conditional formatting all go on a "next session" list. Saving and reopening a file stays in, because several people mentioned losing files before. Everyone will practise with made-up figures, so nobody has to show their own spending.
4. **She checks it against the time.** Entering ten rows, two SUM formulas and saving would take her five minutes. She allows about forty minutes of practice for beginners, plus explanation time.

The session she runs is smaller than her manager imagined, and almost everyone leaves with a working file.

## Common mistakes

- **Writing the outcome as a list of topics.** A list tells you what *you* will say, not what *they* will do. Turn it into one thing you could see.
- **Planning for the most confident registrant.** The person who emailed you a detailed question is rarely typical. Plan for the profile, then add extension tasks for faster people (Module 3).
- **Using "understand" as the verb.** You cannot see understanding directly. Use verbs such as build, write, explain to a partner, find or fix.
- **Never asking.** If you cannot add questions to a registration form, ask the host what they know, and plan an opening activity that shows you the room.

## Where this applies

The same two decisions shape a meetup talk-plus-practice, a school club session, an internal lunch-and-learn on a new tool, or an open-source first-contribution sprint. Before you open a slide tool, write your outcome on a sticky note where you can see it. Every later decision in this course is tested against it.`,
          keyTerms: [
            {
              term: "Audience profile",
              definition: "A short, evidence-based description of who is coming, what they can already do, why they are coming and what they will bring.",
            },
            {
              term: "Outcome statement",
              definition: "One sentence saying what participants will be able to do or will have made by the end, written so that you can check it.",
            },
            {
              term: "Scope",
              definition: "What the workshop will and will not cover, decided by the outcome and the time available.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Sort the outcome statements",
            prompt: "A group of first-time workshop leaders drafted these outcome statements for 90 to 120 minute beginner workshops. Sort each one.",
            categories: ["Usable outcome", "Too vague to check", "Too much for the time"],
            items: [
              {
                text: "Each participant will have a one-page website with a heading, a paragraph and an image, viewable in their browser",
                category: "Usable outcome",
              },
              {
                text: "Participants will understand how the web works",
                category: "Too vague to check",
              },
              {
                text: "Participants will learn HTML, CSS, JavaScript and how to publish a site online",
                category: "Too much for the time",
              },
              {
                text: "Each participant will have made a commit on a branch and opened a pull request to the practice repository",
                category: "Usable outcome",
              },
              {
                text: "Participants will feel more confident with technology",
                category: "Too vague to check",
              },
              {
                text: "Participants will build a complete inventory database with forms, reports and user accounts",
                category: "Too much for the time",
              },
              {
                text: "Each participant will have edited and exported a short phone video with a title and music",
                category: "Usable outcome",
              },
              {
                text: "Participants will be introduced to the basics of git",
                category: "Too vague to check",
              },
            ],
            explain: "Usable outcomes name one thing you could see on a screen or in someone's hands at the end. \"Understand\", \"feel more confident\" and \"be introduced to\" cannot be checked by looking. The statements that are too much list several large skills or a full product; even if each part is concrete, beginners could not finish them in two hours.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Dev organises a monthly data meetup. For the first beginner session, he drafts this outcome: \"Introduce Python, pandas, plotting and machine learning so people see what is possible.\" Thirty people have registered, and he has two hours.",
              prompt: "What is the most useful advice to give Dev?",
              options: [
                "Choose one thing everyone will have made, such as a chart from their own code, and save the rest for later",
                "Keep all four topics but speed up the explanations and trim the examples until the whole tour fits in two hours",
                "Drop the fixed outcome and let the group's questions on the night decide which of the four topics to cover in depth",
                "Keep the outcome as it is, because a broad tour of what is possible will help people decide what to learn next",
              ],
              answer: 0,
              feedback: [
                "Dev will now plan backwards from one product and move the other topics to a list for future sessions. Explanations shrink to what the chart needs, practice time grows, and at the end he can walk round and see who has a chart. Most people leave having done something rather than having watched something.",
                "Faster explanations mean more new terms per minute. Beginners will fall behind in the first half-hour, the helpers will be swamped, and the machine-learning section will be watched by people who cannot yet load a file.",
                "With thirty people, the questions will come from the most confident few. Others will sit through answers that do not help them, and Dev will have nothing to evaluate the session against.",
                "A tour can be interesting, but with thirty beginners it usually becomes two hours of watching. People leave without having done anything themselves, and Dev has no way to tell what anyone can now do.",
              ],
              explain: "One observable outcome lets you cut scope, plan practice time and check success. A tour of several topics turns a hands-on workshop into a lecture.",
            },
            {
              type: "single",
              prompt: "Which registration question is most useful for planning access arrangements?",
              options: [
                "\"What is your learning style: visual, auditory or kinaesthetic?\"",
                "\"Are you a fast or a slow learner?\"",
                "\"Is there anything that would make it easier for you to take part?\"",
                "\"Do you have a disability? Please give details.\"",
              ],
              answer: 2,
              feedback: [
                "Matching teaching to \"learning styles\" is a well-known myth. The answers would not tell you anything you could usefully arrange.",
                "People's self-labels are unreliable and the question can make them anxious before they arrive. It does not tell you what to arrange.",
                "Correct. It asks everyone, asks about what to arrange rather than about a diagnosis, and lets people request things like large print, captions or a quiet seat without explaining why.",
                "This asks people to disclose medical information they may prefer to keep private, and it misses needs that are not about disability, such as childcare timing or a borrowed laptop.",
              ],
              explain: "Ask what would help, not what is wrong. A neutral question asked of everyone gives you something you can act on without requiring disclosure.",
            },
          ],
          takeaways: [
            "Plan from an evidence-based audience profile, not an imagined beginner.",
            "Write one outcome you could check by looking at screens or work at the end.",
            "Use the outcome to decide what to cut; keep a list for future sessions.",
          ],
        },
        {
          id: "designing-the-session-arc",
          title: "Designing the session arc",
          objectives: [
            "Structure a workshop as short explanation followed by longer practice, in repeated cycles",
            "Write a minute-by-minute session plan with a check for each practice block",
            "Build buffer time and a cut list into a plan",
          ],
          body: `Once you have an outcome, you can shape the session. The core rule for beginner workshops is simple to say and hard to keep: **explain briefly, then let people practise for longer**. People learn to build a web page by building one, not by watching you build one.

## The session arc

A **session arc** is the overall shape of the workshop:

1. **Open** (5 to 10 minutes): welcome, expectations, code of conduct, a quick check that everyone's setup works.
2. **Cycles** of a short explanation or demonstration followed by a longer hands-on task with a visible result.
3. **Close** (10 minutes): recap, what people made, next steps, feedback.

Each cycle teaches one step towards the outcome. A good rule of thumb is that practice should take at least as long as the explanation before it, and usually longer. Every practice block ends with something you can check, such as "your heading appears in the browser".

:::warning Misconception: "people can only concentrate for ten minutes"
You will often hear that learners have a fixed attention span of about ten minutes. There is no reliable fixed limit; attention depends on the task, the person and how active they are. The real reason to keep explanations short is different: beginners can only hold a few new things in mind at once, and they need to use each one before the next arrives. Plan short explanations because of what you are asking people to hold, not because of a clock.
:::

## Worked example: "Your first web page" at a youth coding club

Aisha leads a volunteer coding club for 11 to 14-year-olds in a community centre. Her outcome: "Each member has a web page about a hobby, with a heading, a paragraph, a list and an image, open in their browser." She has 90 minutes and two helpers. Here is her **session plan**: the learning activities, minute by minute.

| Time | Activity | Lead | How we know it worked |
|---|---|---|---|
| 0:00 | Welcome, club agreement, check everyone can open the editor | Aisha | Every screen shows the editor |
| 0:05 | Demo: what a tag is; type one heading together | Aisha | Heading visible in each browser |
| 0:10 | Practice: add a heading and a paragraph about your hobby | Helpers circulate | Two elements on every page |
| 0:25 | Demo: lists | Aisha | — |
| 0:30 | Practice: add a list of three things | Helpers | List renders with bullets |
| 0:45 | Break: stand up, water, screens down | All | — |
| 0:50 | Demo: adding an image, and what a broken image looks like | Aisha | — |
| 0:55 | Practice: add an image; extension: change the colours | Helpers | Image shows; fast finishers styling |
| 1:10 | Buffer: unplanned time for anything that overran | — | — |
| 1:15 | Catch-up point: everyone saves; helpers share a finished file with anyone stuck | Helpers | All files saved |
| 1:20 | Show and tell in pairs, recap, feedback slips | Aisha | Each member names one thing they made |

Notice three things. Demonstrations total 15 minutes; practice is 45, half of the session. Each practice row has a check. And there is a **catch-up point** near the end, so a member who fell behind still leaves with a complete page (Module 3 covers this).

## Buffer and cut list

Things take longer with beginners than you expect. Leave roughly a tenth of the time unplanned, and write a **cut list**: the parts you will drop, in order, if you are running late. Aisha has only five minutes of buffer, so her cut list matters: "First the colour extension. Then the list demo and practice: give the list as a ready-made snippet on the step sheet, so every page still has one." Her cuts save time without dropping any part of the outcome. Deciding this in advance stops you rushing the most important part at the end.

## Common mistakes

- **Front-loading theory.** Forty minutes of slides "so they have the background" leaves forty minutes for doing, and many people will have forgotten the first slides by then.
- **Practice tasks with no visible result.** "Have a play" is hard to check and easy to drift from. Give a concrete target.
- **No breaks.** People need to stand up, use the toilet and rest their eyes. Breaks also give you a natural moment to re-time the plan.
- **Ending on new content.** If the last thing before the close is a new topic, there is no time to practise it. End on practice and a catch-up point.

## Where this applies

The same arc works for a 60-minute internal session on a new tool, a university tutorial, or a library class on video calling. Draft your plan as a table like Aisha's: the "how we know it worked" column is the one most first plans leave empty.`,
          keyTerms: [
            {
              term: "Session arc",
              definition: "The shape of a workshop: a short opening, repeated cycles of brief explanation and longer practice, and a close.",
            },
            {
              term: "Session plan",
              definition: "A minute-by-minute plan of learning activities, with who leads each one and how you will know it worked.",
            },
            {
              term: "Cut list",
              definition: "A pre-decided, ordered list of what you will drop if the session runs late.",
            },
            {
              term: "Buffer time",
              definition: "Unplanned time left in a session plan to absorb delays.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write a 90-minute session plan",
            prompt: `Plan a 90-minute beginner workshop on something you know well.

1. Write one outcome statement that you could check by looking at people's work at the end.
2. Write the session plan as a table with four columns: time, activity, lead, and how you know it worked. Include an opening, at least two cycles of demonstration and practice, a break, a catch-up point, some buffer and a close.
3. Add up the minutes of demonstration and the minutes of practice. If practice is less than half the session, revise the plan.
4. Write a cut list: at least two things you will drop, in order, if you run late. Check that everyone can still reach the outcome after each cut.`,
            guidance: `**What a strong answer contains**

- One outcome that names something each person will have made or done, not a list of topics.
- Times that add up to 90 minutes, with a lead for every block.
- Each demonstration followed straight away by a longer practice of the same step.
- A check you can see for every practice block, such as "the title shows on the screen", not "they understand titles".
- A break, a catch-up point near the end, and roughly a tenth of the time left as buffer.
- A cut list that removes extras first and never removes part of the outcome.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | One observable outcome; times add up; at least half the session is practice; every practice block has a visible check; break, catch-up point, buffer and a cut list that protects the outcome |
| Developing | A workable shape, but one or two checks are missing or vague, there is no buffer, or a cut would remove part of the outcome |
| Not yet | A list of topics, mostly explanation, or no checks |

**Sample answer (phone video editing for adults)**

Outcome: "Each participant has a video of about 30 seconds, with a title, saved on their phone."

| Time | Activity | Lead | How we know it worked |
|---|---|---|---|
| 0:00 | Welcome, outcome, help signal, code of conduct; everyone opens the app | Me | App open on every phone |
| 0:07 | Demo: trim a clip | Me | — |
| 0:10 | Practice: trim two sample clips | Helper | Two short clips on the timeline |
| 0:25 | Demo: put clips in order | Me | — |
| 0:30 | Practice: build a sequence from the sample clips | Helper | The clips play one after another |
| 0:45 | Break | All | — |
| 0:50 | Demo: add a title | Me | — |
| 0:55 | Practice: add a title; extension: add music | Helper | Title shows when the video plays |
| 1:10 | Catch-up point: finished project available to open; everyone saves the video | Helper | Video in each phone's gallery |
| 1:15 | Buffer | — | — |
| 1:22 | Close: show a neighbour, recap, next step, minute cards | Me | Count of saved videos |

Demonstrations take 13 minutes and practice takes 45, half of the session. Cut list: the music extension; then the ordering demo, by giving out a project with the clips already in order.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A university tutor shares her draft plan for a 120-minute workshop introducing postgraduate students to a reference manager: 0:00 to 1:10 slides on features, 1:10 to 1:50 practice, 1:50 to 2:00 questions.",
              prompt: "What change would most improve this plan?",
              options: [
                "Replace the practice with a longer question-and-answer session led by the postgraduates' own interests",
                "Keep the structure but add more slides and a handout covering every feature the students might need",
                "Move the practice to the start so students can explore the tool freely before seeing any demonstration",
                "Run three or four cycles of a short demo followed by practice on their own references, then a catch-up point",
              ],
              answer: 3,
              feedback: [
                "Discussion can be valuable, but without practice students leave able to talk about the tool rather than use it. Questions would mostly come from those who already use similar tools.",
                "More slides makes the first 70 minutes even harder to retain, and a handout does not replace practice. In practice, students would try features they saw an hour earlier, get stuck, and the tutor would re-explain one person at a time.",
                "Open exploration with no demonstration leaves beginners guessing at an unfamiliar interface. A few confident students would get far; most would click around without reaching the outcome.",
                "Students now use each feature soon after seeing it, so they find their confusions while she is still there to help. The catch-up point and a short close let everyone finish together. By the end most have a working library of their own references, which she can check.",
              ],
              explain: "Repeated short cycles of demonstration and practice keep explanations close to use and give the leader regular checks. One long lecture followed by practice puts the hardest retrieval at the point of least support.",
            },
            {
              type: "multi",
              prompt: "Which of these belong in a beginner workshop's session plan? Select all that apply.",
              options: [
                "A 20-minute opening talk on the tool's history",
                "A fixed ten-minute limit on every activity, to match attention spans",
                "A cut list of what to drop, in order, if you run late",
                "A check for each practice block that tells you whether it worked",
              ],
              answers: [2, 3],
              feedback: [
                "No. A long opening talk delays practice, and background history does not help beginners reach the outcome. Keep the opening short and get people doing something early.",
                "No. There is no reliable fixed attention span. Keep explanations short because of how much new information beginners can hold, and let practice run as long as the task needs.",
                "Yes. Deciding what to drop in advance protects the most important parts when time runs short.",
                "Yes. Without a check, you only find out at the end who did not manage a step.",
              ],
              explain: "A useful plan contains checks for each practice block and pre-made decisions about what to cut. A long history talk at the start and fixed time rules based on attention-span myths are not a sound basis for a beginner session.",
            },
          ],
          takeaways: [
            "Shape the session as cycles of short explanation and longer practice, each ending in a visible result.",
            "Give every practice block a check, and include a catch-up point near the end.",
            "Keep explanations short because beginners can only hold a few new things at once, not because of a fixed attention span.",
          ],
        },
        {
          id: "logistics-setup-and-accessibility",
          title: "Logistics, setup and accessibility",
          objectives: [
            "Compile a pre-workshop setup checklist covering software, venue and accessibility",
            "Plan a fallback for participants whose own setup fails",
            "Write a run sheet that assigns operational tasks on the day",
          ],
          body: `The most common reason a beginner workshop loses its first half-hour is not teaching. It is installation problems, a locked room, missing adaptors or no Wi-Fi password. Most of these can be prevented with a checklist written a week or two before the day.

## Software: install in advance, and have a fallback

If participants need software, send instructions in advance, ideally a week before and again two days before. Good install instructions:

- list exactly what to install, with links to the official download pages;
- give one simple test that proves it worked, such as "open the editor and you should see a welcome screen";
- offer a drop-in slot (for example 20 minutes before the start) for anyone who got stuck;
- say clearly that it is fine to arrive without it working.

Some installs will still fail on the day. Have a **browser-based fallback**: a tool that runs in a web browser with no installation, such as an online code editor, a web version of the spreadsheet software, or the in-browser editor that many code-hosting platforms provide. Check that it works on the venue's network, and that it does not ask participants to create accounts they did not expect. Read the age rules of any site that needs an account: GitHub, for example, [does not allow users under 13](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service), and some countries set a higher age.

## Accessibility is part of setup

Plan access from the start, not as an afterthought. Use what people told you on registration, and make sensible arrangements for people who did not say anything.

| Area | What to check or prepare |
|---|---|
| Getting in | Step-free access, accessible toilets, signage from the entrance, a named contact for arrival |
| Seeing | Large font on screen (test from the back row), high-contrast slides, large-print handouts on request |
| Hearing | A microphone whenever anyone needs one, even in a small room, connected to a hearing loop if there is one; captions for any video; live captions or a sign language interpreter if requested (book early) |
| The tool you teach | Works with a keyboard alone, with zoom and with a screen reader, or you have an alternative ready |
| Materials | Handouts and links shared in advance in an accessible digital format, so people can zoom or use a screen reader |
| Food and drink | Ask about allergies as well as dietary requirements; keep packaging or ingredient lists so people can check; keep allergen-free food separate; never guess whether something is safe; have water available |
| Rest | A quiet space or a quieter corner, clear break times, permission to step out at any time (under-18s tell a checked adult and stay supervised; see Module 3) |
| Emergencies | First-aider and kit, evacuation route and assembly point, a sign-in list for a head count, an agreed way out for anyone who cannot use stairs |

The W3C Web Accessibility Initiative publishes a checklist for making events accessible, listed in the resources.

## Worked example: an open-source first-contribution sprint

Tomasz helps maintain a small open-source documentation project. He is running a two-hour sprint at a local meetup, where newcomers will fix a typo and open their first pull request. Here is part of his **setup checklist**.

| When | Item | Owner | Done? |
|---|---|---|---|
| 10 days before | Confirm room, step-free entrance and Wi-Fi details with the venue host | Tomasz | |
| 10 days before | Ask registrants about access, allergies and dietary needs | Co-organiser | |
| 7 days before | Send install guide (git, a text editor, a free account on the hosting platform) with a one-line test | Tomasz | |
| 5 days before | Label 20 easy "good first issue" tasks in the repository | Maintainers | |
| 2 days before | Reminder email with install guide again and the browser-editor fallback link | Co-organiser | |
| 2 days before | Test the browser fallback on the venue Wi-Fi | Tomasz | |
| Day before | Print large-print copies of the step sheet; charge spare adaptors | Helper | |

On the day, he uses a separate **run sheet**. It covers operations, not teaching: who does what, and when.

| Time | Task | Who |
|---|---|---|
| 17:30 | Unlock room, test projector and mic, write Wi-Fi details on the board | Tomasz |
| 17:45 | Greet at the door, point out toilets, quiet corner and fire exits | Co-organiser |
| 17:45 | Install drop-in at the back table | Two helpers |
| 18:00 | Start; timekeeper gives a five-minute warning before each practice block ends | Co-organiser |
| 18:50 | Pizza arrives; boxes labelled with contents and allergens, allergen-free orders kept separate | Co-organiser |
| 19:55 | Collect minute cards; helpers stay for unfinished pull requests | Helpers |
| 20:15 | Room cleared, keys returned | Tomasz |

He also writes one line of **contingency plan** for each likely failure: "No Wi-Fi: everyone edits and commits on their own laptop from the printed step sheet, browser-editor users pair with someone who has git, and we push in small groups over a phone hotspot I have tested; projector fails: everyone follows the printed step sheet and I narrate from my laptop at the front table."

## Common mistakes

- **Assuming installs will work because the instructions are clear.** Plan for failures anyway; the fallback is what protects the first half-hour.
- **Making the session plan do the run sheet's job.** The session plan says what people learn. The run sheet says who unlocks the door. Mixing them means nobody owns the pizza or the projector.
- **Asking about access but not acting on it.** If someone asks for large print and does not get it, they learn that asking is pointless.
- **Discovering the venue on the day.** Visit, or at least ask detailed questions: entrance, power sockets, how the projector connects.

## Where this applies

Every in-person workshop needs these three documents: a setup checklist, a run sheet and a short contingency plan. Online sessions need their own versions, covered in the online facilitation course. Keep your checklist after each workshop; it becomes a template that improves every time.`,
          keyTerms: [
            {
              term: "Setup checklist",
              definition: "A dated list of everything that must be ready before the workshop, with an owner for each item.",
            },
            {
              term: "Run sheet",
              definition: "An operational timeline for the day: who opens the room, greets people, keeps time and handles food and contingencies.",
            },
            {
              term: "Browser-based fallback",
              definition: "A no-install tool, tested on the venue network, for participants whose own setup fails.",
            },
            {
              term: "Contingency plan",
              definition: "A pre-agreed response to likely failures, such as no Wi-Fi or a broken projector.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Draft your setup checklist and contingency plan",
            prompt: `Choose a beginner workshop you might run (or the one you plan for the capstone).

1. Write a setup checklist with at least eight items, each with a time before the event and an owner. Include software, venue, accessibility, materials and food (with allergies).
2. Write the install message you will send to participants, including one simple test that proves the install worked.
3. Name your browser-based or no-install fallback, and how you will check it works at the venue.
4. Write a one-line contingency for each of: no Wi-Fi, projector failure, and fewer helpers than expected.`,
            guidance: `**What a strong answer contains**

- Checklist items spread across time (well before, a few days before, the day before, the day itself), each with a named owner, even if the owner is you.
- Accessibility items drawn from your audience profile, plus sensible defaults: step-free access, large on-screen font, materials shared in advance, a quiet space and break times. If there is food, a question about allergies and a way to check ingredients.
- An install message with exact steps, a single test ("you should see…"), a reassurance that arriving without a working setup is fine, and a drop-in time.
- A fallback that genuinely needs no installation and has been tested on the venue's network, not just at home.
- Contingencies that are actions, not hopes ("I will…", not "hopefully it will be fine").

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Eight or more dated, owned items covering all five areas; a testable install message; a tested fallback; three concrete contingencies |
| Developing | Items lack dates or owners, accessibility is a single line, or the fallback has not been checked at the venue |
| Not yet | A list of things to bring, with no software plan, no accessibility and no contingencies |

**Sample answer outline (spreadsheet workshop at a community centre)**

- Checklist: confirm room and step-free entrance (14 days, me); registration access question (14 days, host); send install-free instructions, since we use the web version, with a login test (7 days, me); book four spare laptops (7 days, host); print large-print step sheets (2 days, me); ask about allergies and dietary needs, then order biscuits and fruit and keep all the packaging (5 days, host); confirm the first-aider and evacuation route (5 days, host); test web version on the centre Wi-Fi (2 days, me); arrange a quiet corner (day before, host).
- Install message: "Open the link and sign in. You should see a blank sheet with the title 'Untitled'. If not, come at 1:40 and we will sort it out together."
- Fallback: the same task in the spreadsheet program already installed on the centre laptops, with made-up figures. I will open the practice file on each laptop two days before. People save to their own USB stick or email the file to themselves, and we delete the files from the laptops afterwards.
- Contingencies: no Wi-Fi, use printed sheets and the offline desktop version on centre laptops; projector fails, pass round my tablet and use the step sheets; one helper missing, pair participants and use the catch-up file earlier.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "It is 18:05 at Tomasz's sprint. Six of twenty participants say git will not install on their laptops, and the queue at the install table is growing. His plan says the first demonstration starts at 18:10.",
              prompt: "What should Tomasz do?",
              options: [
                "Tell the six to watch today and come back next month, once their laptops have been properly sorted out at home",
                "Start on time, point the six to the browser-editor fallback, and finish their installs later with a helper",
                "Delay the start until all six installs are fixed and everyone can begin together from the same point",
                "Fix each laptop himself before starting, since he knows git best and can solve the problems fastest",
              ],
              answer: 1,
              feedback: [
                "The six came to take part and would leave having watched. People excluded at the start of a first session are unlikely to return, which is the opposite of what a newcomer sprint is for.",
                "The other fourteen start on time, and the six follow the same steps through the browser editor with the step sheet, so they still make a real pull request. Helpers can return to the installs during practice, when there is less pressure. Everyone reaches the outcome.",
                "Fourteen people wait with nothing to do, energy drops, and the sprint loses time it cannot recover. Some installs may never work on the night, so the delay may not even help the six.",
                "The leader disappears into troubleshooting, so nobody is running the session. The helpers and the fallback exist precisely so that the leader can keep teaching.",
              ],
              explain: "A tested fallback lets everyone take part while installation problems are solved in parallel. Delaying for everyone, or excluding the people with problems, costs far more than it saves.",
            },
            {
              type: "single",
              prompt: "Which item belongs on the run sheet rather than the session plan?",
              options: [
                "18:20: practice, each participant creates a branch for their issue",
                "17:45: co-organiser greets people at the door and shows them the fire exits",
                "18:10: demonstration of forking the repository, with each click narrated",
                "19:40: catch-up point for anyone who does not yet have a pull request open",
              ],
              answer: 1,
              feedback: [
                "This is a practice block, which belongs in the session plan with a check for whether it worked.",
                "Correct. Greeting and orientation, such as pointing out fire exits, toilets and the quiet corner, are operational tasks with a named owner, which is what a run sheet is for.",
                "This is a learning activity, so it belongs in the session plan.",
                "A catch-up point is part of the learning design, so it belongs in the session plan, although the run sheet may note which helpers stay for it.",
              ],
              explain: "The session plan describes what people learn and do; the run sheet describes who handles operations. Keeping them separate makes sure each task has an owner.",
            },
            {
              type: "fill",
              prompt: "A no-install tool, tested on the venue's network and kept ready for participants whose own setup fails, is called a browser-based ____.",
              accept: ["fallback", "fall-back", "fall back", "backup", "back-up"],
              explain: "A browser-based fallback lets people whose installation fails still take part, so setup problems do not cost them the session.",
            },
          ],
          takeaways: [
            "Send install instructions with a simple test well in advance, and keep a tested browser-based fallback.",
            "Plan accessibility as part of setup: getting in, seeing and hearing, materials, food and rest.",
            "Keep three documents: a setup checklist, a run sheet for operations, and a short contingency plan.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Yusuf, a secondary-school computing teacher, is planning a 100-minute after-school workshop on making a simple game in a block-based programming tool. His outcome reads: \"Students will learn about game design, variables, loops, events and debugging.\"",
            prompt: "What is the best next step for Yusuf's plan?",
            options: [
              "Ask students at the start which of the five topics they most want, and teach that one well",
              "Rewrite the outcome as one game each student will have built, then cut any topic the game does not need",
              "Keep the outcome and add a slide for each topic, so nothing is missed and students can revisit them later",
              "Remove debugging from the list and keep the other four topics, which fit the club session better",
            ],
            answer: 1,
            feedback: [
              "Students rarely know enough to choose well, and a show of hands favours the confident. Yusuf would also be planning on the night instead of in advance.",
              "An outcome such as \"each student has a game in which a character collects an object and the score goes up\" lets Yusuf see success on every screen at the end, and the game decides which ideas he teaches (events and a score variable, probably not loops in depth). Students spend most of the time building, and finish with something they can show.",
              "A slide per topic produces a lecture on five ideas, and revisiting slides later is not practice. Students are likely to remember little of it when they finally start building, and Yusuf still cannot check what each student can do.",
              "Dropping one topic keeps the outcome a topic list. It is still unobservable and still too broad, just slightly shorter.",
            ],
            explain: "An outcome framed as one observable product tells you what to teach and how to check it. Trimming a topic list does not fix the underlying problem.",
          },
          {
            type: "scenario",
            scenario: "Grace runs a weekend bootcamp taster for career changers. Her plan: 0:00 welcome; 0:10 to 0:50 talk on how websites work; 0:50 to 1:30 practice building a page; 1:30 to 1:40 introduction to JavaScript; 1:40 to 1:50 close. In rehearsal, the practice section overran by 15 minutes.",
            prompt: "Which revision is most likely to work on the day?",
            options: [
              "Keep the plan but ask participants to work faster during practice, so they finish before the close begins",
              "Put short demos before each practice step instead, and move the JavaScript section to the cut list",
              "Keep the plan and extend the session by 15 minutes on the day without telling anyone in advance",
              "Cut the practice to 25 minutes to make room for the JavaScript section and still start the close on time",
            ],
            answer: 1,
            feedback: [
              "Asking beginners to hurry increases errors and anxiety, especially for slower typists. The overrun will probably happen again, and those who fall behind will feel they failed.",
              "Explanation now sits next to the practice that uses it, the overrun has room, and nobody meets brand-new content in the last ten minutes. Adding a catch-up point before the close helps further. Most participants finish their page and leave with a clear next step.",
              "Some people will have trains, childcare or other plans. They will leave during the close, missing the recap and feedback, and others will feel trapped.",
              "Shrinking practice to protect new content gives people less time to do the thing the outcome is about. More of them would leave with an unfinished page.",
            ],
            explain: "When a plan overruns, protect practice and the close. Cut new content first, and spread explanation through the session rather than front-loading it.",
          },
          {
            type: "multi",
            prompt: "Which of these are sensible accessibility arrangements to plan for any beginner workshop, even before you know who is coming? Select all that apply.",
            options: [
              "Sharing handouts in an accessible digital format before the session",
              "Grouping participants by self-reported learning style",
              "Checking that the entrance and toilets are step-free, or telling people in advance if they are not",
              "Asking anyone who needs an adjustment to explain their condition to the group at the start",
              "Testing the on-screen font size from the back row",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Yes. Advance digital copies let people zoom, use a screen reader or preview the material.",
              "No. Grouping by learning style rests on a myth and does not improve learning. It also takes time away from arrangements that do help.",
              "Yes. Physical access affects whether people can attend at all, and advance information lets them plan.",
              "No. This forces people to disclose private information in front of others. Arrangements that help many people, such as announced breaks and a quiet space, should simply be offered to everyone.",
              "Yes. If the back row cannot read the code or the cell references, those participants are excluded from every demonstration.",
            ],
            explain: "Some access arrangements help almost everyone and cost little, so they belong in every plan, and nobody should have to explain a condition to receive them. Responding to specific requests from registration then builds on that base.",
          },
          {
            type: "order",
            prompt: "Put these planning steps in the order a first-time workshop leader should usually take them.",
            items: [
              "Gather information about who is coming",
              "Write one observable outcome and cut the scope to fit it",
              "Draft the minute-by-minute session plan",
              "Write the setup checklist, run sheet and contingency plan, and send install instructions",
            ],
            explain: "The audience shapes the outcome, the outcome decides the scope, and both shape the session plan. The setup checklist, run sheet and contingencies come last because they organise the day around everything already decided, including what the plan needs people to install.",
          },
          {
            type: "single",
            prompt: "Which install message is most likely to reduce setup problems on the day?",
            options: [
              "\"Install the editor (official link) and check it opens. Stuck? Come at 9:40, or use our browser version.\"",
              "\"We will install everything together at the start of the session, so nobody needs to do anything beforehand.\"",
              "\"Please make sure your laptop is fully set up with everything you need before you arrive on the day.\"",
              "\"Install the editor and any extensions you think you might need, and arrive ready to start straight away.\"",
            ],
            answer: 0,
            feedback: [
              "Correct. It gives an official link, a simple test, a time to get help and a reassurance that a failed install will not exclude anyone.",
              "Group installation at the start often eats a large part of the session, and the problems that appear are hardest to solve in a crowded room.",
              "This does not say what to install or how to check it, so people will arrive with different setups, or none.",
              "Open-ended choices produce many different setups, and beginners cannot judge which extensions they need. The demonstrations will not match their screens.",
            ],
            explain: "Good install instructions are specific, testable and forgiving, and they point to help and a fallback.",
          },
          {
            type: "short",
            prompt: "Explain the difference between a session plan and a run sheet, and give one example item for each from a workshop you might run.",
            modelAnswer: "A session plan sets out the learning activities minute by minute: what participants will do, for how long, who leads it and how you will know it worked. A run sheet sets out the operations for the day: who unlocks the room, tests the equipment, greets people, keeps time, handles food and owns each contingency. For example, the session plan might say \"0:15 to 0:30 practice: add a heading and a paragraph; check: both appear in the browser\", while the run sheet says \"8:45 co-organiser tests the projector and writes the Wi-Fi password on the board\".",
            keyPoints: [
              "The session plan covers learning activities, timings and checks",
              "The run sheet covers operational tasks with named owners",
              "Gives a concrete, correctly placed example of each",
            ],
            explain: "Separating the two makes sure both the learning and the logistics have someone responsible for them.",
          },
        ],
      },
    },
    {
      id: "opening-and-teaching",
      title: "Opening and teaching",
      summary: "Open with clear expectations and a code of conduct, demonstrate live in a way beginners can follow, and run hands-on practice with helpers, stuck signals and circulating.",
      lessons: [
        {
          id: "opening-the-workshop",
          title: "Opening with expectations and a code of conduct",
          objectives: [
            "Plan a short opening that sets out the outcome, the shape of the session and practical arrangements",
            "State a code of conduct in plain words, including how to report a problem",
            "Replace common phrases that exclude or discourage beginners with inclusive alternatives",
          ],
          body: `The first five minutes tell participants what kind of room they are in. Are they allowed to be confused? Will anyone notice if they are stuck? Is this a place where an unkind comment would be tolerated? A good opening answers those questions before anyone has to ask.

## What an opening needs to cover

Keep it short, usually five to eight minutes, and cover:

1. **Welcome and who you are**, including any helpers and how to recognise them.
2. **The outcome**: "By the end, you will each have…".
3. **The shape of the session**: rough timings, when the break is, when it ends.
4. **How to get help**: the stuck signal, and permission to ask at any time.
5. **The code of conduct**: what is expected and how to raise a concern.
6. **Practical matters**: toilets, fire exits, Wi-Fi, the quiet space, food, and whether photos will be taken (and how to opt out).
7. **A quick setup check**: one action everyone does to show their tools work.

## Stating a code of conduct

A **code of conduct** is a short statement of the behaviour expected of everyone, what is not acceptable, how to report a problem and what will happen next. Many community events and volunteer organisations publish one; The Carpentries' code of conduct, listed in the resources, is a widely used example. If your host organisation has one, use theirs.

Saying it aloud matters as much as having it written down. A good spoken version is brief, specific and calm:

> "This is a friendly space for people learning something new, so please be kind and patient with each other. Harassment or put-downs of any kind, including comments about someone's background, appearance or ability, are not OK here. If anything makes you uncomfortable, talk to me or to Sam, or use the form linked on the handout. We will take it seriously and deal with it discreetly."

Then move on. You are setting a norm, not delivering a warning. What to do if someone breaks the code is covered in Module 3.

## Inclusive language from the first minute

Small phrases send big signals to beginners.

| Instead of | Try | Why |
|---|---|---|
| "This bit is easy" / "Just click…" | "This step is short" / "Next, click…" | Anyone who finds it hard now feels it is their fault |
| "Hey guys" | "Hi everyone" / "Hi folks" | Includes everyone in the room |
| "As you all remember from school maths…" | "Here is the one piece of maths we need" | Does not assume a shared background |
| "Any questions? No? Great." | "Put your orange note up if you are not there yet" | Gives a real, low-effort way to ask |
| Guessing how to say a name | "How do you like your name said?" | Shows that each person matters |

Name badges with first names help everyone. You can invite people to add pronouns if they wish, but never require it.

## Worked example: Bea's git lunch-and-learn opening

Bea, a junior engineer, is running a 75-minute session for six new colleagues. Last time she started with "OK, so git is basically really simple…" and went straight to slides. This time she writes and rehearses an opening.

1. **Welcome (1 minute).** "I'm Bea, I joined eighteen months ago and git confused me for weeks. Kwame is helping today; he's the one in the green lanyard."
2. **Outcome and shape (1 minute).** "By 1:15 you'll each have pushed a commit to our practice repository. We'll do it in three short rounds of me showing, you doing. Break at 12:35."
3. **Getting help (1 minute).** "There's a sticky note on your desk. Stick it on your laptop lid if you're stuck. Kwame or I will come over. It's normal to need it."
4. **Conduct (30 seconds).** "Our team's code of conduct applies here too. No question is silly, and nobody gets teased for a mistake. If anything bothers you, tell me or message our team lead."
5. **Practical matters (30 seconds).** Toilets, the quiet room next door, that she will not take photos.
6. **Setup check (2 minutes).** Everyone runs one command that prints their git version. One person's does not work. Kwame starts on it while Bea moves on.

The opening takes about six minutes. Two people put notes up in the first round: the signal feels safe to use.

## Common mistakes

- **Skipping the code of conduct because "everyone here is nice".** The code is not an accusation. It tells anyone who is harmed that there is a route to help, and it gives you something to point to if you need to act.
- **Reading a long policy aloud.** Summarise it in plain words, then say where the full version is.
- **Using humour that depends on stereotypes.** Jokes about "people your age" or "the women in the room" undo everything else you said.

## Where this applies

The same opening works for a school club, a meetup, a university skills session or a workplace training day. Script your first two minutes word for word and rehearse them; after that, notes are enough.`,
          keyTerms: [
            {
              term: "Code of conduct",
              definition: "A short statement of expected behaviour, what is not acceptable, how to report a problem and what will happen.",
            },
            {
              term: "Inclusive language",
              definition: "Wording that does not exclude, belittle or make assumptions about the people listening.",
            },
            {
              term: "Setup check",
              definition: "A quick action at the start that shows whether everyone's tools work, so problems surface early.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Script your opening",
            prompt: `Write the opening for a beginner workshop you might run (or your capstone workshop). It should take five to eight minutes to deliver.

1. Write your first two minutes word for word: welcome, who you and your helpers are, the outcome and the shape of the session.
2. Write your code of conduct statement in no more than four sentences, including who to tell and how.
3. List the practical matters you will mention.
4. Describe your setup check and what you will do for anyone whose check fails.
5. Read it aloud and time it. Note two phrases you changed after hearing yourself say them.`,
            guidance: `**What a strong answer contains**

- An outcome stated as what participants will have or be able to do, in the same words as your plan.
- Timings and the break, so people can manage their energy and plans.
- A named, visible way to get help, presented as normal.
- A code of conduct statement that names the expected behaviour, gives examples of what is not acceptable, names at least one person or route for reporting, and says the concern will be taken seriously.
- Practical matters that include access: toilets, the quiet space, permission to step out (under-18s tell a checked adult and stay supervised), and a clear statement about photos with a way to opt out.
- A setup check that takes under three minutes, with a plan (helper or fallback) for failures that does not hold up the room.
- Evidence of revising after reading aloud, for example removing "just" or "easy".

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Covers all seven parts in under eight minutes; the conduct statement is specific and gives a reporting route; the language is welcoming and free of "just" and "easy"; there is a plan for failed setup checks |
| Developing | Missing one or two parts (often the reporting route or photos), or the conduct statement is a vague "be nice" |
| Not yet | No code of conduct, no help signal, or an opening that runs longer than ten minutes |

**Sample answer outline (library spreadsheet session)**

- Welcome: "I'm Ade, I work on the information desk. Lin is helping today."
- Outcome and shape: "By four o'clock you'll each have a budget sheet that adds up a month of spending. We'll use made-up figures today. Three short rounds of watching and doing, with a tea break at quarter past three."
- Help: "If you get stuck, put the pink card on your screen. That's what it's for."
- Conduct: "Everyone here is learning, so please be patient and kind. Comments that put people down are not OK. If anything upsets you, tell me or Lin, or speak to the library manager at the front desk."
- Practical: toilets, the quiet reading room, no photos.
- Setup check: "Open the link on your card. You should see a blank sheet." Lin helps anyone who does not.
- Revisions after reading aloud: removed "this is dead easy"; replaced "you guys" with "everyone".`,
          },
          check: [
            {
              type: "scenario",
              scenario: "Chiara opens a community \"intro to coding\" evening by saying: \"Don't worry, this is really easy, my ten-year-old does it. If you have questions, just shout.\" Twenty minutes in, nobody has asked anything, but she can see several people looking at blank screens.",
              prompt: "What is the most likely reason, and what should she change next time?",
              options: [
                "Her opening was fine; the silence shows people were coping, so next time she should add more content to keep them busy",
                "People were not paying attention; next time she should open with a firmer reminder to stay focused and ask early",
                "The group was an unusually quiet crowd; next time she should pick a livelier group or a different time of day",
                "Calling it \"easy\" made being stuck embarrassing; next time she should drop it and offer a stuck signal",
              ],
              answer: 3,
              feedback: [
                "More content would leave the stuck people further behind while they still feel unable to ask. The silence is a symptom, not spare capacity.",
                "A firmer warning makes asking for help feel even riskier. People would hide confusion more carefully, and Chiara would find out later still.",
                "Quiet groups are normal with beginners. Blaming the group means the opening stays the same, and the next group will stay silent for the same reasons.",
                "Shouting out is also a high-effort way to ask. With \"easy\" removed and a visible sticky-note signal in place, stuck participants can ask without announcing their difficulty to the room. Chiara will see problems in the first few minutes instead of after twenty.",
              ],
              explain: "Words like \"easy\" and \"just\" make confusion feel like personal failure, and \"shout if you have questions\" requires confidence that beginners often lack. A normalised, low-effort signal brings problems into view.",
            },
            {
              type: "multi",
              prompt: "Which elements should a spoken code of conduct statement at a beginner workshop include? Select all that apply.",
              options: [
                "Who to tell, or how to report a concern",
                "A full list of possible sanctions",
                "A request to keep concerns until the end",
                "The kind of behaviour expected",
              ],
              answers: [0, 3],
              feedback: [
                "Yes. Without a reporting route, the statement offers no practical help to someone who is harmed.",
                "No. Reading out sanctions turns a welcome into a warning. Point to where the full written policy is instead.",
                "No. Asking people to wait delays help when they need it and signals that reports are unwelcome. Concerns should be raised whenever people feel able to.",
                "Yes. Stating the expected behaviour sets a positive norm.",
              ],
              explain: "A short spoken statement sets the expected behaviour, can give a few examples of what is not acceptable, and names a reporting route people can use at any time. Sanctions and other detail belong in the written policy.",
            },
          ],
          takeaways: [
            "An opening of five to eight minutes covers the outcome, the shape of the session, how to get help, the code of conduct, practical matters and a setup check.",
            "State the code of conduct briefly, specifically and calmly, with a clear way to report concerns.",
            "Avoid \"just\" and \"easy\", and give people a low-effort, normalised way to ask for help.",
          ],
        },
        {
          id: "live-demonstration",
          title: "Live demonstration and participatory live coding",
          objectives: [
            "Apply the main practices of participatory live coding to a demonstration",
            "Use a mistake made in view to teach how to read and fix errors",
            "Adapt live-demonstration practices to non-coding topics",
          ],
          body: `Slides of finished code hide the most useful thing a beginner can see: how someone actually gets from a blank screen to working code, including the wrong turns. **Participatory live coding** means writing the code live while learners write the same code on their own machines, step by step. The approach is common in volunteer-run workshops, and The Carpentries teaches it as a core instructor skill.

## The core practices

- **Type it; do not paste it.** Pasting a block makes it appear faster than anyone can follow. Typing slows you down to roughly the learners' speed.
- **Narrate what and why.** Say what you are typing and the reason for it: "I'm putting the file name in quotes because it is text, not a variable."
- **Keep it visible.** Use a large font, test it from the back row, use a plain high-contrast theme, and keep the code near the top of the screen where heads do not block it. Do not scroll away while people are still typing.
- **Say what is on the screen.** Name the button or menu and where it is, not "click here" or "this one", so people who cannot see the screen can follow.
- **Avoid unexplained shortcuts.** If you use a keyboard shortcut, say what it does, or use the menu instead.
- **Go one step at a time, then pause.** After each step, ask people to signal when their screen matches yours.
- **Make mistakes, and fix them in view.** You will make some naturally. When it happens, slow down: read the error aloud, say what you think it means, fix it, and run again.
- **Keep a record visible.** A shared notes page or a second screen showing the commands so far helps anyone who looked away.

:::tip Mistakes are teaching material
Beginners rarely see an expert get something wrong. When you recover calmly from an error, you show that errors are normal and that error messages contain useful information. Some instructors deliberately make one common mistake per session for this reason.
:::

## Worked example: Python for researchers

Nadia is a PhD student who leads a two-hour "Python for data analysis" workshop for researchers in her university library. Her outcome: each participant loads a small CSV file of survey results and prints the average score.

1. **She sets up the screen.** Before people arrive, she sets the editor font large and checks it from the back row. The notes page, listing each command, is open on the second screen.
2. **She types slowly and narrates.** "I'm going to make a variable called \`scores\`. The name is my choice. Then an equals sign, which here means 'store this', not 'is equal to'."
3. **She pauses for the room.** "When your screen shows the same output as mine, put your done note up." She waits until most notes are up, while the helpers go to people without one.
4. **A mistake happens.** She types \`print(totl)\` instead of \`print(total)\` and gets a NameError. She stops and says: "Good, an error. Let's read it. The last line says name 'totl' is not defined. So Python doesn't know that name. Ah, I misspelled total." She fixes it and runs it again.
5. **She checks understanding.** "Hands up if you've seen this exact error already today." Several hands go up, and people laugh. She adds the error and its fix to the notes page.

Later, during practice, two participants fix their own NameErrors without asking for help. They had seen it modelled.

## Demonstrating beyond code

The same practices apply when you demonstrate a spreadsheet formula, a phone camera setting or a sewing machine. Show the real thing at a size everyone can see (a camera or projector for small objects), do one step at a time while people copy, narrate your decisions, and let a mistake happen in view: "That gave me an error in the cell. Let's look at why."

## Common mistakes

- **Demonstrating at expert speed.** If you finish a step before learners have found the right menu, the demo has become a performance. Watch the room, not your screen.
- **Hiding errors.** Quickly fixing an error without comment, or saying "ignore that", teaches people that errors are embarrassing and mysterious.
- **Changing several things between checkpoints.** If you edit three lines before running, nobody can tell which change mattered.
- **Talking to the screen.** Turn to face the room when you explain, and type when you are not explaining.

## Where this applies

Participatory live coding works in bootcamps, coding clubs, research-skills workshops and onboarding sessions for new engineers. It also suits online sessions, with extra care about screen sharing, which the online facilitation course covers. Explaining the underlying concept clearly is the subject of the prerequisite course; this lesson is about the performance of showing it live.`,
          keyTerms: [
            {
              term: "Participatory live coding",
              definition: "Writing code live, slowly and with narration, while learners write the same code on their own machines.",
            },
            {
              term: "Narrating",
              definition: "Saying what you are doing and why while you do it, so learners can hear your decisions.",
            },
            {
              term: "Checkpoint",
              definition: "A pause after a step where learners show that their result matches yours before you continue.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Demonstrate for five minutes and score yourself",
            prompt: `Choose a task a beginner could copy in about five minutes, such as writing a SUM formula, making a heading on a web page or changing a phone camera setting.

1. Write the steps, and mark where you will pause for people to catch up.
2. Demonstrate it live to one person who follows along on their own device. If nobody is available, record your screen and voice, then follow the recording yourself. Ask before you record anyone.
3. Score yourself 0 (missed), 1 (partly) or 2 (did it) on each of the eight core practices in this lesson. Give one piece of evidence for each score.
4. Write what you will change, then demonstrate the task again and score the practices you changed.`,
            guidance: `**What a strong answer contains**

- A task small enough to finish, with a pause after each step rather than one at the end.
- A score for all eight practices: doing it live, narrating what and why, keeping it visible, saying what is on the screen, explaining shortcuts, one step at a time, fixing mistakes in view, and keeping a record visible.
- Evidence that somebody could check, such as "she asked which menu I meant at step 2", not "it went well".
- An honest low score somewhere. Most first demonstrations go too fast or skip the reasons.
- One or two changes, tried in a second attempt.

If nothing went wrong, score "fixing mistakes in view" by adding a small, common mistake to the second attempt.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | All eight practices scored with specific evidence; one or two changes tried in a second attempt, with the difference described |
| Developing | Scores given, but the evidence is thin, or the changes were not tried |
| Not yet | The steps are described but never demonstrated, or there is no scoring |

**Sample answer outline (a SUM formula, shown to a colleague)**

- Steps: click the empty cell (pause); type =SUM( with its opening bracket (pause); select the amounts (pause); type the closing bracket, press Enter and compare totals.
- Did it live 2: I typed every character. Narrated 1: I said what I typed but not why the formula starts with an equals sign. Visible 2: he could read it from three metres.
- Said what is on the screen 0: I said "click here" three times. Shortcuts 2: I used the menus only. One step at a time 1: I forgot the third pause, and he was still selecting cells when I pressed Enter.
- Mistakes in view 2: I selected one row too few, read the total aloud, saw it was too low and fixed it. Record 1: the steps were on paper, but only I could see them.
- Changes: name each cell ("B12, under the last amount") and wait for "done" after each step. Second attempt: "said what is on the screen" went from 0 to 2, and he finished at the same time as me.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "Halfway through a live demonstration at a coding bootcamp's open evening, Marcus runs his code and gets an error he did not expect. Twenty-five visitors are watching and following along.",
              prompt: "What should Marcus do?",
              options: [
                "Slow down, read the error aloud, say what it means, fix it and rerun, then ask who else has it",
                "Say \"Ignore that, it's a weird glitch\", undo the change and move on quickly to keep the momentum",
                "Switch to his finished version of the code and continue the demonstration smoothly and on time",
                "Apologise for the mistake and spend a few minutes explaining why this kind of error is unusual",
              ],
              answer: 0,
              feedback: [
                "Visitors see a real debugging process modelled calmly: he says what he thinks the error means, fixes it and runs again, and those with the same error fix it alongside him. Several will remember how to read an error message when it happens to them later.",
                "Visitors learn that errors are mysterious and best ignored. Those whose screens show the same error now have nothing to go on, and some will quietly stop following along.",
                "The demo looks smoother, but everyone following along is now out of step with the screen. They lose the chance to see recovery, and some will be stuck on the error he skipped.",
                "Apologising frames the error as a failure. A long explanation of rarity also uses time without showing the practical skill of reading and fixing it.",
              ],
              explain: "An unexpected error is a chance to model debugging. Reading it aloud and fixing it calmly teaches a skill beginners need and shows that errors are normal.",
            },
            {
              type: "single",
              prompt: "Why do many instructors type code live rather than paste prepared code?",
              options: [
                "Typing proves to the room that the instructor has memorised the code and really knows it",
                "Prepared code often contains hidden errors that only show up when it is pasted in",
                "Typing slows the instructor to a pace learners can follow and copy",
                "Pasting large blocks is against the usual rules of community workshops",
              ],
              answer: 2,
              feedback: [
                "Memorising is not the aim, and proving knowledge is not the point. Many instructors keep notes beside them while they type.",
                "Prepared code is usually correct. The problem with pasting is speed and visibility, not accuracy.",
                "Correct. Typing keeps the demonstration in step with learners so they can copy each step, and it also produces natural mistakes that can be used for teaching.",
                "There is no such rule. Pasting can be fine for long setup code that is not the point of the lesson, but not for the steps learners are copying.",
              ],
              explain: "The main reason to type is pace: it lets learners follow and copy. Mistakes made along the way are a useful side effect.",
            },
          ],
          takeaways: [
            "Type, narrate, keep the work visible and pause at checkpoints so learners can follow along.",
            "Treat mistakes as teaching material: read the error aloud, fix it in view, then run again.",
            "The same practices apply to demonstrating spreadsheets, devices and physical tools.",
          ],
        },
        {
          id: "running-hands-on-practice",
          title: "Running hands-on practice",
          objectives: [
            "Brief helpers so that they guide learners without taking over",
            "Use stuck signals and circulating to find problems early",
            "Write practice tasks with a clear target, a check and an extension",
          ],
          body: `Practice is where most of the learning in a workshop happens, and also where it most easily goes wrong. People get stuck in silence, helpers fix things without explaining, and fast finishers get bored. Three things make practice work: well-written tasks, visible stuck signals and helpers who know their job.

## Write tasks people can work from alone

While people practise, your explanation is gone. The task must stand on its own:

- **Visible instructions**: on screen or on a handout, not only spoken.
- **A target**: "Make your sprite say hello when it is clicked."
- **A check**: "Click it. If it speaks, you're done."
- **An extension** for fast finishers: "Make it say something different the second time."
- **A time**: "You have about ten minutes; I'll give a two-minute warning."

## Stuck signals

A **stuck signal** is a visible, low-effort way for people to show they need help or have finished. A common practice in volunteer-run workshops, including those run by The Carpentries, is to give everyone sticky notes in two colours: one colour means "I need help", the other means "I'm done". Participants stick one on their laptop lid. The leader can see the state of the room at a glance, and nobody has to call out.

Do not rely on colour alone. The Carpentries [advises against red and green](https://carpentries.github.io/instructor-training/21-management.html), which some people with colour blindness cannot tell apart; blue and yellow is a safer pair. Make the notes differ in another way too, such as a large ? and a tick. Offer another signal, such as a quiet word with a helper, to anyone who cannot see or place a note.

Signals only work if you respond to them. Acknowledge a note quickly, even if only with "I'll be with you in a minute", and say in the opening that using it is normal.

## Helpers

**Helpers** circulate during practice to unblock people. Brief them before the session, ideally in writing:

1. The outcome and the session plan.
2. The two or three errors you expect most.
3. **Guide; don't take over.** Ask what the person was trying to do, point to where the problem is and let them type. Ask before touching anyone's device.
4. **Watch the clock.** If a problem takes more than a few minutes, use the fallback or catch-up file and note the issue for later, so one person's install does not use up a helper for the whole session.
5. **Tell the leader about patterns.** If three people have the same problem, the leader can address it once at the front.

## Circulating

Even with signals, walk the room. Look at screens, not just faces. Go first to people with no note up who seem to have stopped; quiet people often do not signal. Ask "What have you got so far?" rather than "Are you OK?", which almost always gets "Yes".

## Worked example: a family coding morning at a public library

Rosa runs a Saturday session in which children aged 8 to 12 and their parents make an animation together in a block-based programming tool. There are ten families and two volunteer helpers.

1. **Briefing.** Before the doors open, Rosa gives the helpers a half-page sheet: the three tasks, the two errors she expects (sprites disappearing off screen, scripts not attached to the green flag) and the rule "the child holds the mouse".
2. **The first practice block.** Within three minutes, four help-colour notes go up. A helper notices that three are the same problem: the script is not connected to the start block. She tells Rosa, who stops the room for one minute and shows the fix on the big screen. Three notes come down at once.
3. **A parent takes over.** Rosa notices a father doing the dragging while his daughter watches. She crouches beside them and says, "Can Mia drive this one, and you be the navigator?" The father hands over the mouse.
4. **Fast finishers.** Two families finish early. Their done-colour notes are up, and Rosa points them to the extension card: add a sound and a second costume.
5. **The quiet table.** One family has no note up but has not moved for several minutes. Rosa asks, "Show me what you've made so far." The sprite is on screen but off the edge. She asks them where they think it went, and they find it.

## Common mistakes

- **Helpers typing the fix.** It is faster, but the learner leaves unable to do it themselves, and often feels less capable. Point and ask questions, and let the learner do the typing.
- **Responding only to notes.** The people most in need are often the ones who do not signal.
- **Spoken-only instructions.** Once practice starts, people who missed a detail have nothing to look at.
- **One helper stuck on one problem for twenty minutes.** Use the fallback and move on.

## Where this applies

These practices suit any hands-on session: a school club, a bootcamp lab, a workplace software rollout, a craft class. Write your helper briefing on one page and send it before the day.`,
          keyTerms: [
            {
              term: "Stuck signal",
              definition: "A visible, low-effort way for participants to show that they need help or have finished, such as a coloured sticky note.",
            },
            {
              term: "Helper",
              definition: "A volunteer who circulates during practice to unblock participants by guiding rather than taking over.",
            },
            {
              term: "Circulating",
              definition: "Moving around the room during practice to see screens, spot problems early and reach people who do not signal.",
            },
            {
              term: "Extension task",
              definition: "An optional extra challenge for people who finish the main task early.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write a task card and a helper briefing",
            prompt: `Choose one practice block from a workshop you might run.

1. Write the task card participants will see: the steps, a target, a check they can do themselves, an extension and a time.
2. Write a helper briefing of no more than half a page: the outcome and where this block fits, the two or three errors you expect most, how to help without taking over, when to stop and use the fallback, and what to report to you.
3. Describe your stuck signal, and how someone who cannot see or place a note can ask for help.
4. Ask someone to read the task card without any explanation from you. Note one thing they misunderstood and how you changed the card.`,
            guidance: `**What a strong answer contains**

- A task card that works without you: numbered steps, one target and a check the learner can see for themselves.
- An extension that builds on the same task, not a new topic.
- A briefing with specific expected errors ("the formula has no equals sign"), not "they may get stuck".
- Clear helper rules: ask first, point and question, let the learner type, and ask before touching anyone's device.
- A time limit for one problem, and what to do when it is reached.
- A signal that does not depend on colour alone, with an alternative.
- One change that came from the reader's misunderstanding.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | The card has steps, target, check, extension and time; the briefing names likely errors, guiding rules, a time limit and what to report; the signal has an alternative; the card was tested and changed |
| Developing | One or two of these are missing, or the errors and rules are too general to act on |
| Not yet | Spoken-only instructions, or a briefing that tells helpers to fix problems themselves |

**Sample answer outline (web page workshop, second practice block)**

- Task card: "Add a list of three things you like. 1. Under your paragraph, type the opening list tag from the step sheet. 2. Add three items. 3. Close the list, save and refresh. Target: a list under your paragraph. Check: you see three bullets. Finished? Turn it into a numbered list. Time: 12 minutes."
- Helper briefing: "Outcome: a page with a heading, paragraph, list and image. This is block two of three. Expect missing closing tags and unsaved files. Ask 'What did you expect to see?', then point to the line; they type. After four minutes on one problem, open the save-point file with them. Tell me if two people have the same problem."
- Signal: a yellow note with a large ? for help and a blue one with a tick for done. Anyone can also raise a hand or ask the helper as they pass.
- Test: my reader did not know what "refresh" meant, so the card now says "press the reload button next to the address bar".`,
          },
          check: [
            {
              type: "scenario",
              scenario: "At a workplace spreadsheet training session, Ella, a volunteer helper, is fixing participants' formulas by taking their mouse and typing the correction. She is getting through problems quickly, and participants thank her.",
              prompt: "As the leader, what should you do?",
              options: [
                "Leave it, as long as participants are getting unstuck quickly and seem happy with the help",
                "Ask Ella to stop helping and only hand out the catch-up file, so participants keep control",
                "Quietly thank Ella, then ask her to let participants type while she points and asks",
                "Correct her in front of the participant she is helping, so that everyone hears the rule at once",
              ],
              answer: 2,
              feedback: [
                "The problems are solved, but participants learn little from watching. Many will meet the same error at work and still not know how to fix it.",
                "This wastes a willing helper, and participants lose the one-to-one guidance that helps them most. A catch-up file does not teach them how to fix the formula.",
                "Ella keeps her energy and goodwill, and participants start making the fixes themselves while she points and asks questions. More of them will be able to fix the same error alone at their desks next week, which is the point of the training.",
                "A public correction embarrasses Ella and the participant, and may make other participants reluctant to ask her for help.",
              ],
              explain: "Helpers should guide rather than take over. Brief them in advance, and correct gently and privately if needed.",
            },
            {
              type: "single",
              prompt: "During practice, which question to a learner who has stopped working is most likely to give you useful information?",
              options: [
                "\"Is it all making sense so far?\"",
                "\"Do you need any help with this?\"",
                "\"Are you OK there?\"",
                "\"What have you got so far?\"",
              ],
              answer: 3,
              feedback: [
                "This invites a polite \"yes\". People often cannot judge their own understanding, and many will not admit confusion.",
                "Some learners who need help will say no, out of embarrassment or because they do not yet know they are stuck.",
                "Most people answer \"yes\" to this, whatever their situation, so it tells you little.",
                "Correct. It invites the learner to show their screen and describe their progress, so you can see exactly where they are.",
              ],
              explain: "Questions that ask learners to show or describe their work give you evidence. Yes/no questions mostly get polite answers.",
            },
          ],
          takeaways: [
            "Write practice tasks with visible instructions, a target, a check, an extension and a time.",
            "Use a stuck signal that does not rely on colour alone, respond quickly, and circulate to reach people who do not signal.",
            "Brief helpers to guide rather than take over, to time-box problems and to report patterns.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Femi is opening a \"your first website\" meetup for adult career changers. He has planned a 15-minute opening: his career story, a history of the web and a reading of the venue's full three-page code of conduct.",
            prompt: "What advice would most improve his opening?",
            options: [
              "Skip the code of conduct entirely, because reading rules aloud would set a negative tone with adults",
              "Keep the full code of conduct reading, since it matters, but drop the setup check to save time",
              "Cut it to about six minutes: outcome, stuck signal, short conduct summary and setup check",
              "Keep the history of the web as useful context for beginners, and save the outcome for the end as a reveal",
            ],
            answer: 2,
            feedback: [
              "Without a code of conduct, someone who is harassed has no clear route for help, and Femi has no agreed basis for acting if he needs to.",
              "A three-page reading loses attention and still leaves setup problems hidden until the first practice block, when they cost the most.",
              "A brief welcome, the outcome and timings, the stuck signal, a short spoken summary of the code of conduct with a reporting route, practical matters and a setup check fit in about six minutes. Participants start practising sooner, know what they are working towards and how to get help, and hear a clear conduct norm. Setup problems appear in minute five rather than minute twenty-five.",
              "Background history delays practice and does not help people build a page. Moving the outcome to the end means people do not know what they are working towards.",
            ],
            explain: "A short opening that states the outcome, the help signal, a summarised code of conduct and a setup check gets people working sooner and safely.",
          },
          {
            type: "scenario",
            scenario: "Lena is live coding in a first-year university programming tutorial. She notices that she has finished two steps while most students are still looking for the menu she used for the first one. Only three done notes are up.",
            prompt: "What should Lena do?",
            options: [
              "Carry on as planned, and point students to the slides and the recording to catch up afterwards",
              "Speed up the rest of the demonstration to leave more practice time at the end",
              "Go back to the first step, show it again slowly while narrating, and wait for most done notes to go up",
              "Ask the three students with done notes to walk the others through the steps while she carries on",
            ],
            answer: 2,
            feedback: [
              "Students fall further behind and stop following. Practice then becomes re-teaching one by one, and those most behind may give up before they ever reach the slides.",
              "Speeding up widens the gap. Practice time is wasted if students arrive at it without having completed the steps.",
              "Stopping and showing the menu again gets students back in step with the screen, and Lena learns that her pace was too fast. The rest of the demonstration runs at a pace most of them can follow, with fewer students stranded in practice.",
              "Three students cannot catch up a whole tutorial group while the demonstration moves on, and the instructions they give may be partial.",
            ],
            explain: "Checkpoints exist to tell you when to slow down. If most of the room has not reached a step, go back before going on.",
          },
          {
            type: "multi",
            prompt: "Which of these should go into a written helper briefing? Select all that apply.",
            options: [
              "The outcome and the session plan",
              "Stay with one learner until their problem is completely solved, however long it takes",
              "Guide learners to make fixes themselves, and ask before touching their devices",
              "The errors you expect most often",
              "Fix problems as fast as possible by typing the answer in",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes. Helpers need to know where the session is heading and what comes when.",
              "No. One stubborn problem can use up a helper for the whole session. Brief helpers to time-box long problems and switch the learner to the fallback.",
              "Yes. This keeps the learning with the learner and respects their space and property.",
              "Yes. Knowing the likely errors lets helpers solve them quickly and spot patterns.",
              "No. Typing the answer is fast but leaves learners unable to fix the problem themselves.",
            ],
            explain: "A helper briefing sets direction and prepares helpers for common errors. It also sets norms for guiding, consent and time management, such as time-boxing long problems rather than staying with one learner indefinitely or typing the answer in.",
          },
          {
            type: "order",
            prompt: "Put these steps for recovering from an unexpected error during a live demonstration in order.",
            items: [
              "Stop typing and turn to the room",
              "Read the error message aloud",
              "Say what you think it means",
              "Make the fix and run the code again",
              "Ask whether anyone else has the same error and help them fix it",
            ],
            explain: "Stopping gets attention, and reading the error models where to look. Interpreting it shows the reasoning, fixing and re-running confirm it, and checking the room brings everyone with you.",
          },
          {
            type: "fill",
            prompt: "A visible, low-effort way for participants to show that they need help or have finished, such as a coloured sticky note on a laptop, is called a stuck ____.",
            accept: ["signal", "signals"],
            explain: "Stuck signals let the leader and helpers see the state of the room at a glance, without anyone having to call out.",
          },
          {
            type: "scenario",
            scenario: "At a phone photography workshop for older adults at a community centre, the leader demonstrates the exposure slider with her own phone held up at the front. Several people at the back say they cannot see what she is doing.",
            prompt: "What is the best fix?",
            options: [
              "Mirror her phone screen on the projector, and do one step at a time so that people can copy it on theirs",
              "Describe each step clearly in words and let people work it out on their own phones as she goes along",
              "Ask people at the back to move forward to the front tables, where they can see her phone",
              "Walk round the room showing her phone to each table in turn, and only then let everyone try it",
            ],
            answer: 0,
            feedback: [
              "Using a camera or screen-mirroring, everyone sees the real screen at a readable size and copies each step as it happens. If she narrates what she taps, people at the back can follow without moving, and she can see who is keeping up.",
              "Words alone, for an unfamiliar interface, leave many people searching blindly. Those who find it hardest are the ones most likely to give up.",
              "Some people may have chosen the back for good reasons, such as mobility, a hearing aid on one side or needing to leave quickly. Moving them does not fix the visibility problem for the next demonstration.",
              "This takes many minutes, and people who saw it first wait with nothing to do. By the time the last table sees it, the first have forgotten the details.",
            ],
            explain: "Live-demonstration principles apply beyond code: make the real thing visible at a readable size, go one step at a time and narrate.",
          },
        ],
      },
    },
    {
      id: "handling-the-room-safely",
      title: "Handling the room safely",
      summary: "Manage mixed pace, respond to difficult moments and technical failures, and know your role in conduct, professional boundaries and safeguarding.",
      lessons: [
        {
          id: "managing-mixed-pace",
          title: "Managing mixed pace",
          objectives: [
            "Design practice tasks in layers so that faster and slower participants both have a worthwhile target",
            "Use catch-up points and ready-made files to bring people who fell behind back in step",
            "Decide when to move the whole room on",
          ],
          body: `In every beginner workshop, some people finish a task in three minutes and others are still on the first step after fifteen. That is not a sign that something has gone wrong. People arrive with different experience, typing speed, confidence, eyesight, energy and devices. Your job is to plan so that the spread does not decide who gets something out of the session.

## Plan in layers

Write each practice task with three layers:

| Layer | Who it is for | Example (to-do list app) |
|---|---|---|
| Core | Everyone; this is what the outcome needs | Add a button that puts a new item on the list |
| Extension | People who finish the core | Let the user remove an item |
| Stretch | People who finish the extension | Save the list so it survives a page refresh |

Only the core is taught at the front. Extensions and stretches go on a card or slide, with enough instructions for people to work on them alone. Everyone reaches the outcome; nobody sits waiting.

## Catch-up points and save points

A **catch-up point** is a planned moment where anyone behind can rejoin at the same step. Prepare a **save point** file for each one: a working version of the project as it should look at that moment. At the catch-up point, say: "If yours isn't working, that's fine. Open the file called step-2 and carry on from there with everyone else."

This is not cheating. The outcome is for people to build the next part themselves, and a person stuck on step one will never reach step three without help.

## Knowing when to move on

Waiting for every single person means the fastest half of the room waits most of the session. Moving on when the first few finish leaves most people behind. A common rule of thumb is to move on when **most** of the room has reached the check, and to have a plan for the rest: a helper, a save point, or a neighbour.

## Early finishers: options, not obligations

People who finish early can be a great help to others, but do not turn them into unpaid assistants by default. Offer, do not assign: "If you're done and you'd like to, you're welcome to be a second pair of eyes for your neighbour; the rule is that they keep the keyboard." Many will prefer the extension task, and that is fine too.

## Worked example: a bootcamp taster evening

Olu runs a free two-hour taster evening for people considering a coding bootcamp. Twenty-two people attend, from complete beginners to someone who has done a year of online courses. The outcome is a working to-do list web page.

1. **Layered tasks.** Each of the three practice blocks has a core task on the main screen and an extension and stretch on a printed card.
2. **First block.** After eight minutes, about two-thirds of the done-colour notes are up. Olu reminds the room that the extension is on the card, and the helpers go to the help notes.
3. **Catch-up point.** At the end of the second block, five people are still debugging their button. Olu says, "Everyone, open step-2. If yours already works, keep your own." All five start the third block at the same place as everyone else.
4. **The experienced participant.** The person with a year of online courses finishes the stretch task by the break. Olu asks privately whether they would like a harder challenge or would enjoy helping, and they choose to try a version with a filter.
5. **The result.** At the close, all twenty-two have a working list. Seven have extensions working and two have the stretch.

## Common mistakes

- **Teaching to the fastest person.** Their questions feel like the room's questions. They usually are not.
- **Holding everyone for one person.** Help that person privately, or give them the save point, and keep the session moving.
- **Telling people they are "behind".** Use neutral words: "If yours isn't working yet, here's a way to carry on."
- **Expecting early finishers to teach.** Unbriefed peers often take over the keyboard or give confusing advice. Offer the role, and remind them of the "they keep the keyboard" rule.

## Where this applies

Mixed pace is a feature of every open-registration workshop, school club and workplace session. Differentiated teaching in depth, including how to support individual learners who are struggling over time, is covered in [Supporting Struggling Learners](#/course/supporting-struggling-learners). For a single workshop, layered tasks and save points do most of the work.`,
          keyTerms: [
            {
              term: "Layered task",
              definition: "A practice task written with a core for everyone, plus an extension and a stretch for people who finish early.",
            },
            {
              term: "Catch-up point",
              definition: "A planned moment where anyone who has fallen behind can rejoin the group at the same step.",
            },
            {
              term: "Save point",
              definition: "A ready-made working file showing the project as it should be at a catch-up point.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Sort the pace strategies",
            prompt: "A volunteer leading an \"intro to spreadsheets\" session at a community centre wrote down these ideas for handling mixed pace. Sort each one.",
            categories: [
              "Good plan for early finishers",
              "Good plan for people falling behind",
              "Better avoided",
            ],
            items: [
              {
                text: "A printed card with an extension task: add a chart of spending by category",
                category: "Good plan for early finishers",
              },
              {
                text: "A ready-made file showing the sheet as it should be after step two",
                category: "Good plan for people falling behind",
              },
              {
                text: "Inviting, not requiring, early finishers to be a second pair of eyes for a neighbour who keeps the keyboard",
                category: "Good plan for early finishers",
              },
              {
                text: "A helper who goes first to anyone with a help note up or who has stopped working",
                category: "Good plan for people falling behind",
              },
              {
                text: "Waiting until every single person has finished before moving on",
                category: "Better avoided",
              },
              {
                text: "Announcing who is behind so their neighbours can help them",
                category: "Better avoided",
              },
              {
                text: "A stretch task: use a function to find the largest single expense",
                category: "Good plan for early finishers",
              },
              {
                text: "A catch-up point at the end of each practice block",
                category: "Good plan for people falling behind",
              },
            ],
            explain: "Extensions, stretches and optional peer support give early finishers something worthwhile without making them unpaid helpers. Save points, catch-up points and targeted helpers let slower participants rejoin. Waiting for everyone wastes most people's time, and naming people as \"behind\" embarrasses them.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Fifteen minutes into a practice block at a school coding club, twelve of sixteen students have finished the core task. Four are still working on it, and two of the twelve are chatting and drifting off task.",
              prompt: "What should the club leader do?",
              options: [
                "Wait for all four to finish before anyone does anything else, keeping the group together",
                "Give finished students the extension card, send a helper to the four, and offer a save point",
                "Move straight on to the next demonstration without mentioning the four, to avoid singling them out",
                "Ask the twelve finished students to each go and help someone who is still working on the task",
              ],
              answer: 1,
              feedback: [
                "Twelve students wait with nothing to do, and the drifting spreads. The four may feel watched and rushed by the whole room.",
                "The twelve stay engaged with a worthwhile challenge, the four get focused help, and at the next natural point the leader moves on with the save point available to anyone not finished. Nobody is singled out, and the session keeps its rhythm.",
                "The four start the next block without a working base and fall further behind. Without a save point, they may give up for the rest of the session.",
                "Twelve helpers for four students is chaotic, and unbriefed peers often take over the keyboard. The four may end up watching someone else do their work.",
              ],
              explain: "Layered tasks, targeted help and save points let you move the room on without leaving anyone stranded or bored.",
            },
            {
              type: "single",
              prompt: "What is the main purpose of a save point file at a catch-up point?",
              options: [
                "To let anyone who fell behind rejoin at the same step as everyone else",
                "To let faster participants skip ahead to the end and see the full product early",
                "To replace hands-on practice for people who find a particular step too difficult",
                "To show participants exactly what the finished product should look like at the end",
              ],
              answer: 0,
              feedback: [
                "Correct. A save point keeps one stuck step from blocking all the later learning, and people still build the next part themselves.",
                "Faster participants already have working code. Save points are for rejoining, not skipping.",
                "Save points are not a replacement for practice. They let people keep practising the next steps.",
                "A demonstration of the finished product is useful, but that is not what a save point is for.",
              ],
              explain: "Save points protect later learning from earlier difficulties. People still do the next steps themselves.",
            },
          ],
          takeaways: [
            "Write each task in layers (core, extension, stretch) so everyone has a worthwhile target.",
            "Prepare a save point for each catch-up point so nobody is stranded by one stuck step.",
            "Move on when most of the room is ready, with a plan for the rest; offer, do not assign, peer helping.",
          ],
        },
        {
          id: "difficult-moments",
          title: "Difficult moments",
          objectives: [
            "Respond to a dominant participant in a way that keeps their goodwill and protects others' learning",
            "Use a parking lot to handle off-topic questions",
            "Carry out a contingency plan when technology fails",
          ],
          body: `Every workshop has moments that are not in the plan. Most are not crises. They become problems when the leader either ignores them or overreacts. Three come up often: a participant who dominates, a question that pulls the session off course, and technology that fails.

## The dominant participant

Some participants answer every question, ask about advanced topics, or correct small details in front of the room. Usually they are keen, nervous or used to being the expert. The effect is the same either way: other people stop asking, and the session drifts towards one person's level.

Respond in steps, starting with the gentlest:

1. **Redirect the question, not the person.** "Thanks, Tariq. Let's hear from someone at the back table this time."
2. **Use structures that spread voices.** Ask people to check with a neighbour before anyone answers aloud, or ask everyone to write an answer before you take any.
3. **Acknowledge and park.** "That's a good point about performance. It's beyond today's goal, so I'll put it on the board for the end."
4. **Talk privately at the break.** Be warm and direct: "You clearly know a lot. I'm trying to make sure the beginners get space to work things out. Could you hold your answers for a moment, or try the stretch task?"

If someone corrects you and they are right, thank them, fix it and move on. Being gracious about a mistake models what you want from learners.

## The off-topic question

A **parking lot** is a visible list, on a flipchart or a shared document, where you write questions that are off topic or need more time than you have. Write the question in the person's words, say when you will come back to it, and keep that promise: in the close, by email afterwards, or by pointing to a resource. People accept "not now" much better when they can see their question written down.

## When technology fails

Your contingency plan from Module 1 is for this moment. Common failures and responses:

| Failure | Response |
|---|---|
| Wi-Fi drops | Switch to the offline step sheet and pre-downloaded files; keep a tested phone hotspot for the few steps that must be online |
| Projector fails | Use printed step sheets, a large monitor, or gather small groups round your laptop |
| One participant's laptop dies | A spare device, or pair them with a neighbour |
| A cloud tool goes down | Move to the offline alternative, or switch the order of the plan to a block that does not need it |

Say calmly what is happening and what you are doing next. A calm leader keeps the room calm.

## Worked example: a command-line meetup

Hana runs a "command line for beginners" evening at a tech meetup for 25 people.

1. **The keen expert.** Twenty minutes in, Tariq, an experienced developer, has answered four questions before anyone else could and has asked about shell scripting twice. Hana starts using "check with your neighbour first, then I'll ask a table". She writes "shell scripting" on the parking-lot flipchart.
2. **The private word.** At the break she thanks Tariq for coming and asks whether he would like the stretch task or would be willing to help at the back table, keeping hands off keyboards. He chooses to help and turns out to be patient and useful.
3. **Wi-Fi failure.** In the second half, the venue Wi-Fi drops. Hana says, "Wi-Fi's down. Everything we need for the next part is in the folder you downloaded at the start. Open step-sheet two." The practice block continues. Only the final task, which needs a download, is moved to the cut list.
4. **Closing the parking lot.** In the close, she spends two minutes on shell scripting and gives a link for further reading. Tariq adds a recommendation of his own.

## Common mistakes

- **Shutting down a keen participant publicly.** It embarrasses them and warns everyone else that speaking up is risky.
- **Answering every off-topic question fully.** Ten minutes of advanced detail helps one person and loses the rest.
- **Parking questions and never returning.** People notice. Next time they will not ask.
- **Improvising a fix for broken technology while the room waits.** Switch to the contingency first; fix the technology during practice or at the break.

## Where this applies

These moments come up in meetups, university tutorials, workplace training and school clubs alike. Difficult moments that involve conduct, such as harassment or put-downs, need a firmer response and are covered in the next lesson.`,
          keyTerms: [
            {
              term: "Dominant participant",
              definition: "A participant whose frequent answers, questions or corrections crowd out other people's participation.",
            },
            {
              term: "Parking lot",
              definition: "A visible list of off-topic or later questions, written in the person's words, with a promise of when they will be answered.",
            },
            {
              term: "Contingency plan",
              definition: "A pre-agreed response to a likely failure, carried out calmly when it happens.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the moment to a first response",
            prompt: "Match each difficult moment to the most proportionate first response.",
            pairs: [
              [
                "A participant answers every question before anyone else can",
                "Ask people to check with a neighbour first, then take answers from a different table",
              ],
              [
                "Someone asks a detailed question about a topic well beyond today's outcome",
                "Write it on the parking lot and say when you will come back to it",
              ],
              [
                "The venue Wi-Fi drops in the middle of a practice block",
                "Switch to the offline step sheet and pre-downloaded files",
              ],
              [
                "A participant points out a real error on your slide",
                "Thank them, fix it and move on",
              ],
              [
                "The projector stops working",
                "Use printed step sheets or a large monitor, and narrate from your laptop",
              ],
            ],
            explain: "Each response is the gentlest one that solves the problem. Structures like checking with a neighbour spread participation without singling anyone out; a parking lot respects the question without derailing the session; contingencies keep learning going while technology is fixed; and graceful correction models how you want learners to treat mistakes.",
          },
          check: [
            {
              type: "scenario",
              scenario: "At a workplace session introducing a new project-management tool, one senior manager keeps interrupting with questions about advanced reporting features. Newer staff have stopped asking anything.",
              prompt: "What is the best first response?",
              options: [
                "Answer each reporting question fully, since the manager is senior and the others may benefit as well",
                "Tell the manager in front of the group that their questions are off topic for this session",
                "Ignore the questions and keep going, so that the manager gets the message without a fuss",
                "Put the question on the parking lot for the end, and invite the next question from the newer staff",
              ],
              answer: 3,
              feedback: [
                "The session turns into a reporting tutorial for one person. Newer staff leave unable to do the basic tasks the training is for, and the advanced material is unlikely to help them yet.",
                "A public rebuke embarrasses a senior colleague and makes everyone more cautious about speaking, including the newer staff you were trying to help.",
                "Ignoring questions looks dismissive, and the manager is likely to ask again more forcefully rather than take the hint.",
                "Acknowledging the question and writing it on the parking lot with a promise to cover it at the end respects the manager, and the newer staff get space. The session stays on its outcome, and you can follow up privately at the break if the pattern continues.",
              ],
              explain: "Start with the gentlest response that works. Parking an off-topic question and redirecting the next one protects others' learning without embarrassing anyone.",
            },
            {
              type: "single",
              prompt: "What makes a parking lot work?",
              options: [
                "Using it for any question you would rather not answer in front of the whole group",
                "Writing questions down, then answering only the ones there turns out to be time for",
                "Keeping the list private on your own notepad, where nobody feels judged",
                "Writing the question up where all can see it, and returning to it as promised",
              ],
              answer: 3,
              feedback: [
                "Using it to avoid questions people need answered undermines trust, and the gaps will appear in practice.",
                "If questions are never answered, people learn the parking lot is a polite brush-off and stop asking. Every item needs some follow-up, even just a link.",
                "A private list gives no sign that the question was heard, so people are likely to keep asking.",
                "Correct. Writing it up in the person's own words where everyone can see it shows the question was heard, and keeping the promise builds trust in the parking lot.",
              ],
              explain: "A parking lot is a promise: the question was heard and will be answered later. It only works if you keep that promise.",
            },
          ],
          takeaways: [
            "Respond to a dominant participant in steps: redirect, use structures, park, then talk privately.",
            "Use a visible parking lot for off-topic questions, and always return to it.",
            "When technology fails, switch calmly to the contingency first and fix the technology later.",
          ],
        },
        {
          id: "conduct-boundaries-and-safeguarding",
          title: "Conduct, boundaries and safeguarding basics",
          objectives: [
            "Apply a calm enforcement ladder when someone breaks the code of conduct",
            "Identify professional boundaries around private contact, photos and personal details",
            "Respond to a disclosure of harm by listening, not promising secrecy, recording and reporting",
            "Identify the designated safeguarding contact and policy before working with minors or adults at risk",
          ],
          body: `This lesson teaches principles, not law. **Follow your organisation's policy and the law where you work.**

## Enforcing a code of conduct

Most conduct problems are minor. Use an **enforcement ladder**: start with the lowest step that will work.

1. **Quiet reminder.** Privately: "Let's keep comments about the code, not the person."
2. **Clear request.** "That comment broke our code of conduct. Please stop."
3. **Involve the host or organiser** and, if needed, separate the people involved.
4. **Ask the person to leave.** This step is for adults only. If the person may be an adult at risk, involve the host or safeguarding contact first, so that they leave safely.

From step 2 onwards, write down what happened and report it through your organisation's process.

:::warning Never send a child out
Anyone under 18 is never sent out or left unsupervised, however serious the incident. They stop the activity and stay with a **checked adult**, in view of others, until a parent, carer or adult the parent has named in advance collects them. A checked adult has passed the checks and done the training your organisation requires. The host or club lead contacts the parent or carer.
:::

Two rules override the ladder. First, **look after the person who was harmed**: check privately that they are all right and ask what they need. Second, **serious incidents skip steps**: threats, physical harm or sexual harassment call for immediate action, including calling emergency services if anyone is in danger.

## Professional boundaries

**Professional boundaries** keep the relationship between you and participants safe. Common expectations:

- **One-to-one contact.** Help in the open room, with others nearby. Never be alone and out of sight with a young person.
- **Private messages.** Use official, group channels for follow-up. Do not exchange private messages with young people.
- **Photos.** Ask adults first and offer an easy opt-out. Photograph a child only if the child agrees and their parent or carer has consented in writing. Take no photos at all of anyone else, even with the face hidden.
- **Personal details.** Do not share participants' contact details. Use an organisational email address, not your personal number.

## Working with minors or adults at risk

If your workshop includes children or adults at risk of harm, check before the session:

- your organisation's **safeguarding policy**, and any checks or training it requires of volunteers;
- who the **designated safeguarding contact** and their deputy are (job titles vary), and how to reach them on the day.

For children, also arrange:

- **Enough adults.** Use the staffing ratio your organisation or local authority sets, and have at least two adults present throughout. If neither sets one, ask your safeguarding contact. As a guide, the UK charity NSPCC [recommends at least](https://learning.nspcc.org.uk/research-resources/briefings/recommended-adult-child-ratios-working-with-children) one adult to six children aged 4 to 8, one to eight aged 9 to 12, and one to ten aged 13 to 18. Some groups need more.
- **A register** with emergency contacts, allergies and medical needs, plus the parental consent your organisation requires.
- **Collection.** A child leaves with their parent, carer or another adult the parent has named in advance. They leave alone only if the parent has agreed in writing and your organisation's policy allows it. If nobody comes, the child stays with checked adults, ideally two, while you phone the parent or carer, then the emergency contacts, then follow your organisation's procedure. Never take a child home yourself.
- **Breaks.** A child who needs to step out tells a checked adult and stays supervised.
- **Privacy.** Keep full names, schools, addresses, contact details and photos of themselves out of children's work. Check the minimum age for any account.

## If someone discloses harm

A **disclosure** is when someone tells you that they, or someone else, are being harmed or are at risk. Your role is not to investigate. It is to:

1. **Listen** calmly, and let them speak in their own words.
2. **Not promise secrecy.** Say kindly that you may need to tell someone whose job is to help.
3. **Not investigate.** Do not ask leading questions or contact the person they mention.
4. **Record** what was said, in their words, with date and time, as soon as you can.
5. **Report** promptly to the designated safeguarding contact, or to emergency services if someone is in immediate danger.

If you cannot reach the contact, or the concern is about them, do not wait: go to the deputy or a senior manager, or to the local child or adult protection service or the police. If a child may be going home to the risk, get advice **before they leave**, and keep them with a checked adult meanwhile. Do not alert the person the concern is about.

With an adult, also ask what they would like to happen, and explain who you need to tell and why. Your safeguarding contact decides what happens if they do not agree.

## Worked example: a teen coding club at a library

Jun volunteers at a library coding club for 13 to 16-year-olds. He has read the library's safeguarding policy and saved the number of Ms Okafor, the designated safeguarding contact.

During practice, Leah, 14, quietly says that someone she met in an online game has been asking her for photos and told her to keep it secret. She asks Jun not to tell anyone.

1. Jun stays calm and listens, in the open room. "Thank you for telling me. You've done the right thing."
2. He does not promise secrecy. "I can't keep this just between us, because I need to make sure you're safe. I'll talk to Ms Okafor, who knows how to help."
3. He does not ask for details or look at her messages.
4. Another checked adult stays with Leah and the group while he writes down what she said, in her words, with the time.
5. He phones Ms Okafor before Leah leaves the building, and follows her instructions, including what to tell Leah's parents.

## Common mistakes

- **Promising secrecy.** You will either break the promise or leave someone at risk.
- **Playing detective.** Questioning or confronting people can cause harm and damage a later investigation.
- **Waiting to be sure.** You do not need proof to pass on a concern; the designated contact decides what happens next.
- **Treating one country's rules as universal.** Check what applies where you work.

## Where this applies

If you work with young people or adults at risk, your organisation's safeguarding training comes first; this lesson is an introduction. See also [Supporting Struggling Learners](#/course/supporting-struggling-learners) and, for online sessions, [Online Classroom Facilitation](#/course/online-classroom-facilitation).`,
          keyTerms: [
            {
              term: "Enforcement ladder",
              definition: "A calm, escalating set of responses to conduct problems, from a quiet reminder to asking an adult to leave. Under-18s are never sent out.",
            },
            {
              term: "Professional boundaries",
              definition: "Limits that keep the relationship between a leader and participants safe, for example around private contact and photos.",
            },
            {
              term: "Designated safeguarding contact",
              definition: "The person in an organisation who receives and acts on safeguarding concerns; titles vary.",
            },
            {
              term: "Disclosure",
              definition: "When someone tells you that they, or another person, are being harmed or are at risk of harm.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Map your conduct and safeguarding routes",
            prompt: `Think about a workshop you will run (or your capstone workshop) and the organisation or venue that hosts it.

1. Find the code of conduct you will use, and write your enforcement ladder for this setting: who you would involve at step 3, and how. If anyone under 18 may attend, write what replaces step 4 for them.
2. Write your boundary rules for this workshop on photos, follow-up contact and sharing contact details.
3. Find out whether any participants could be under 18 or adults at risk. If so, name the designated safeguarding contact and a deputy (by role), how you would reach them on the day, and where the safeguarding policy is. For children, add the staffing ratio you must follow and who set it, and your collection arrangements.
4. Write, in your own words, what you would say if a participant asked you to keep a worrying disclosure secret.`,
            guidance: `**What a strong answer contains**

- A real code of conduct (your host's, or an adapted published one), not an imagined one.
- An enforcement ladder with named roles at each step, plus a note that serious incidents skip steps and that the harmed person is supported first.
- For under-18s, a clear statement that nobody is sent out or left unsupervised: they stay with a checked adult until a parent, carer or adult the parent has named in advance collects them.
- Boundary rules that are specific: how consent for photos is given and recorded, with no photos of anyone who has not consented; which channel is used for follow-up; that participants' details are not shared.
- For sessions with minors or adults at risk: the safeguarding contact's role, a deputy, how to reach both on the day, the location of the policy, the staffing ratio and its source, collection arrangements, and any training or checks the organisation requires. Where you are unsure, a note of who you will ask.
- A response to a secrecy request that is warm, honest and does not promise confidentiality.
- No legal claims presented as universal: references to "my organisation's policy" and "the law where I work".

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Specific ladder with roles, and under-18s kept with a checked adult until collected; concrete boundary rules; safeguarding contact, deputy, policy, staffing and collection identified (or a clear plan to find them before the session); a kind, honest response to a secrecy request |
| Developing | Generic ladder ("I'd deal with it"); vague boundaries; safeguarding contact not identified for a session that may include minors |
| Not yet | No reporting route, a promise of secrecy, a child sent out or left unsupervised, or a plan to investigate concerns personally |

**Sample answer outline (Saturday coding club at a community centre, ages 10 to 15)**

- Code of conduct: the centre's code, summarised on a poster.
- Ladder: quiet word; clear request; involve the centre duty manager, who phones the parent or carer. We never send a child out: they stop the activity and stay with a checked adult, in view of others, until their parent, carer or an adult the parent has named in advance collects them. I write an incident note from the clear request onwards. Serious incidents go straight to the duty manager, and to emergency services if anyone is in danger; the child still stays supervised.
- Boundaries: photos only of children who are happy to be photographed and whose parent or carer has signed the centre's consent form; no photos at all of anyone else, and the photographer has a discreet way to know who that is; follow-up only by the club's group email to parents; no personal numbers.
- Safeguarding: the centre's designated safeguarding lead and deputy, both numbers saved, policy in the volunteer handbook; I complete the centre's checks and safeguarding training before my first session.
- Children's arrangements: the centre sets the staffing ratio, so I confirm it with the duty manager a week before, and at least two checked adults are present throughout. The register has emergency contacts, allergies and medical needs. A parent, carer or adult the parent has named in advance signs each child out; a child leaves alone only with the parent's written agreement and if the centre's policy allows it. If nobody comes, two of us stay with the child while the duty manager phones the parent or carer, then the emergency contacts, then follows the centre's procedure.
- Secrecy response: "I'm really glad you told me. I can't keep it just between us, because I want to make sure you're safe, but I'll only tell the person whose job is to help."`,
          },
          check: [
            {
              type: "scenario",
              scenario: "At an adult evening class, one participant makes a joke about a classmate's accent. The classmate looks uncomfortable. It is the first incident of the evening.",
              prompt: "What is the most proportionate first response?",
              options: [
                "Ask the person who made the joke to leave the class immediately, so that everyone, including the classmate, sees the code of conduct is taken seriously",
                "Let it pass so the lesson keeps its pace, since the joke was probably meant kindly, and mention respect in general terms to the whole class at the end",
                "Calmly say, 'Let's keep comments respectful', then have a quiet private word with the joker and check privately with the classmate",
                "Stop the class and give everyone a ten-minute talk on the code of conduct, with the same message for all and nobody singled out",
              ],
              answer: 2,
              feedback: [
                "For a first, minor incident this is likely to feel disproportionate. It can damage trust in the room and leaves no room for the person to change their behaviour.",
                "The classmate learns that the code of conduct is not enforced, and others learn that such comments are tolerated. A general reminder at the end is too late and too vague to change that, and similar comments are likely to follow.",
                "A brief, calm comment in the moment shows the whole class, including the classmate, that such remarks are not accepted, without public drama. The private word addresses the behaviour, the check-in shows the classmate that someone noticed and cares, and you can step up the ladder if it happens again.",
                "A long public talk embarrasses the classmate as much as the joker and makes the incident bigger. A brief comment in the moment, followed by a private word, usually works better first.",
              ],
              explain: "Use the lowest rung of the enforcement ladder that will work, make sure the room can see the comment was not accepted, and always check on the person affected. Escalate if the behaviour continues or is serious.",
            },
            {
              type: "scenario",
              scenario: "At the end of a school holiday coding workshop, a 12-year-old tells you that an older relative hurts them, and asks you to promise not to tell anyone.",
              prompt: "What should you do?",
              options: [
                "Contact the relative yourself to hear their side of the story before deciding whether to report",
                "Promise to keep it secret to hold on to their trust, and keep a close eye on them at future sessions",
                "Listen, say you cannot keep it secret, note their words, and tell the safeguarding contact before they go",
                "Ask detailed questions about what happened until you are sure of the facts, and then report it",
              ],
              answer: 2,
              feedback: [
                "Contacting the alleged person could put the child at greater risk and interfere with any investigation. This is never the workshop leader's role.",
                "You would either break the promise later, damaging trust, or keep it and leave the child at risk. Future sessions may be weeks away or may not happen.",
                "Listening calmly and explaining kindly that you need to make sure they are safe treats the child honestly, and the concern reaches someone with the training and authority to act. Your record in their words helps the designated contact decide the next steps. Make the call before the child leaves, especially if a relative is collecting them, and keep them with a checked adult until you have advice.",
                "Questioning is not your role. Leading questions can distress the child and affect any later investigation, and you do not need certainty to pass on a concern.",
              ],
              explain: "Listen, do not promise secrecy, do not investigate, record and report before the child goes home. If you cannot reach the contact, go to the deputy, a senior manager, or the local child protection service or police. Follow your organisation's policy and the law where you work.",
            },
            {
              type: "multi",
              prompt: "Which of these are sound professional boundaries for a volunteer running a workshop for young people? Select all that apply.",
              options: [
                "Using the organisation's group channel for follow-up rather than private messages",
                "Giving a struggling participant your personal phone number for help between sessions",
                "Taking a struggling participant to a quiet side room alone, so you can help without distractions",
                "Taking photos only of children who agree and whose parent or carer has consented in writing",
              ],
              answers: [0, 3],
              feedback: [
                "Yes. Group channels are visible and accountable, which protects participants and you.",
                "No. It is well meant, but private one-to-one contact with a young person crosses a boundary many organisations forbid. Point them to an official route for help instead.",
                "No. It is well meant, but being alone and out of sight with a young person removes the visibility that protects them and you. Help participants in the open room, in view of others.",
                "Yes. The child and their parent or carer must both say yes, and nobody else is photographed. Your organisation may have further rules.",
              ],
              explain: "Boundaries keep contact visible, consensual and through official channels. Kind intentions do not change the risk of private one-to-one contact, whether by phone or in a room out of sight.",
            },
          ],
          takeaways: [
            "Use a calm enforcement ladder, support the person harmed first, and skip steps for serious incidents.",
            "Never send a child out or leave them unsupervised: they stay with a checked adult until a parent, carer or adult the parent has named in advance collects them.",
            "Keep contact visible and official: no private messages with young people, photos only with consent, no sharing of personal details.",
            "If someone discloses harm: listen, do not promise secrecy, do not investigate, record and report.",
            "Before the session, know your safeguarding contact, their deputy, the policy and the staffing ratio you must follow; follow your organisation's policy and the law where you work.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "**Workshop simulation, part 1 of 3.** Priyanka is running a two-hour \"intro to web design\" session at a meetup for 20 people. In the first practice block, eight people finish the core task in five minutes. Six are still on step one after ten minutes.",
            prompt: "What should Priyanka do?",
            options: [
              "Wait until all six have finished before showing anything else, however long the group needs",
              "Send the fast finishers to the extension card, helpers to the six, and offer the save point later",
              "Ask the fast finishers to take over the six laptops and fix the problems there",
              "Speed up the next demonstration so that the fast finishers do not get bored and drift off",
            ],
            answer: 1,
            feedback: [
              "The eight wait with nothing to do and start to drift, while the six feel watched and rushed.",
              "Both groups have something worthwhile to do. The six get focused help, and offering the save point at the end of the block means nobody starts the next block without a working base.",
              "Taking over laptops means the six watch someone else do the task. They learn little and may feel embarrassed.",
              "A faster demo widens the gap. The six will fall further behind and may stop trying.",
            ],
            explain: "Layered tasks, targeted help and save points keep a mixed-pace room working without anyone waiting or being left behind.",
          },
          {
            type: "scenario",
            scenario: "**Workshop simulation, part 2 of 3.** In the second block, Sam, an experienced developer, keeps calling out answers and twice says, \"Nobody uses that any more\" about the approach Priyanka is teaching. Two beginners near him have stopped asking questions.",
            prompt: "What is the best next step?",
            options: [
              "Argue the point with Sam in front of the group until he accepts that today's approach is a sound one",
              "Change the session to use the approach Sam prefers, since he clearly has more experience of it",
              "Ask Sam to leave the session and let the beginners concentrate without any more interruptions",
              "Thank him, park his point, take the next question from another table, and talk to him at the break",
            ],
            answer: 3,
            feedback: [
              "A public debate makes the beginners spectators to an argument they cannot follow, and both Sam and Priyanka lose face.",
              "Changing approach mid-session confuses the beginners, wastes their progress and signals that the loudest voice decides.",
              "This is out of proportion. Sam has been unhelpful but not abusive, and removing him would alarm others.",
              "Saying briefly that today's approach was chosen because it is the easiest place to start reassures the beginners, Sam's point is acknowledged on the parking lot, and the floor opens to others. A private word at the break can turn Sam's knowledge into help.",
            ],
            explain: "A dominant participant is usually handled by acknowledging, parking and redirecting, then talking privately. Removal is for conduct problems, not enthusiasm.",
          },
          {
            type: "scenario",
            scenario: "**Workshop simulation, part 3 of 3.** After the break, Sam leans over to one of the beginners and says loudly, \"Honestly, people like you shouldn't bother with coding.\" She looks upset. Priyanka has already spoken to Sam privately once.",
            prompt: "What should Priyanka do now?",
            options: [
              "Give Sam another quiet reminder at the break, as for a first incident, and let him save face",
              "Tell Sam the comment breaks the code, involve the organiser, support the beginner and record it",
              "Ignore it for now to avoid making a scene, and talk to the beginner privately afterwards to reassure her",
              "Quietly ask the beginner to move to another table, away from Sam, so that she can carry on in peace",
            ],
            answer: 1,
            feedback: [
              "Sam has already had a private word, and this comment is a personal put-down aimed at a learner. Another quiet reminder tells everyone that such comments are acceptable.",
              "The behaviour is named as a conduct breach and stopped, the organiser can decide on further steps, including asking Sam to leave, and the beginner knows she is supported. Everyone sees that the code means something.",
              "The beginner, and everyone who heard, learn that the code is not enforced. She may not come back.",
              "Moving the person who was harmed penalises her for someone else's behaviour, and Sam is free to repeat it.",
            ],
            explain: "When behaviour continues after a quiet word or targets a person, move up the enforcement ladder: a clear request, involve the organiser, support the person harmed, and record it.",
          },
          {
            type: "order",
            prompt: "At a workshop for adults, a minor conduct incident continues. Put the steps of a calm enforcement ladder in order from first to last.",
            items: [
              "A quiet, private reminder",
              "A clear request to stop, referring to the code of conduct",
              "Involve the host or organiser",
              "Ask the person to leave",
            ],
            explain: "The ladder starts with the gentlest response and escalates only if needed. From the clear request onwards, note what happened and report it. Serious incidents, such as threats or physical harm, skip straight to immediate action. The last step is for adults only: anyone under 18 is never sent out, and stays with a checked adult until a parent, carer or adult the parent has named in advance collects them.",
          },
          {
            type: "multi",
            prompt: "A participant at a workshop for young people discloses that they are being harmed. Which of these are part of an appropriate response? Select all that apply.",
            options: [
              "Asking detailed questions so that you have enough evidence",
              "Writing down what they said, in their words, with the date and time",
              "Promising to keep it secret, so they feel safe to keep talking",
              "Listening calmly and letting them speak in their own words",
              "Reporting promptly to the designated safeguarding contact",
            ],
            answers: [1, 3, 4],
            feedback: [
              "No. Investigating is not the leader's role, and leading questions can harm the young person and any later investigation.",
              "Yes. An accurate record helps the designated contact decide what to do.",
              "No. You cannot keep that promise without leaving them at risk. Explain kindly that you cannot keep it secret, because you need to make sure they are safe.",
              "Yes. Calm listening helps them feel heard and keeps their account in their own words.",
              "Yes. The designated contact has the training and authority to act.",
            ],
            explain: "Listen, do not promise secrecy, do not investigate, record and report. Report before the young person goes home, and if you cannot reach the contact, go to the deputy, a senior manager, or the local child protection service or police. Follow your organisation's policy and the law where you work.",
          },
          {
            type: "single",
            prompt: "The Wi-Fi fails ten minutes into a practice block that uses an online tool. What should the leader do first?",
            options: [
              "Stop the session and troubleshoot the router while everyone waits",
              "End the session early and reschedule it for a day when the network is reliable",
              "Explain calmly, switch to the offline material from the contingency plan, and fix it later",
              "Ask participants to switch to their own mobile data and carry on with the practice",
            ],
            answer: 2,
            feedback: [
              "Everyone waits, energy drops, and the fix may take longer than expected or not work at all.",
              "Ending early wastes everyone's journey and effort when a contingency could keep the session going.",
              "Correct. Learning continues, and the room stays calm because the leader has a plan. The connection can be fixed during practice or the break.",
              "Not everyone has mobile data or can afford to use it, so this excludes some participants.",
            ],
            explain: "A contingency plan exists so that a technical failure does not stop learning. Switch first, then fix.",
          },
        ],
      },
    },
    {
      id: "closing-and-improving",
      title: "Closing and improving",
      summary: "Close with a recap and clear next steps, collect feedback and evaluate the workshop against its outcome, and plan your own workshop.",
      lessons: [
        {
          id: "closing-the-workshop",
          title: "Closing with recap and next steps",
          objectives: [
            "Plan a closing of about ten minutes that connects what people made to the outcome",
            "Give participants one concrete next step and a way to keep going",
            "Protect the close when the session runs late",
          ],
          body: `The close is the part of a workshop most often squeezed out. Practice overruns, the leader says "we're out of time, thanks for coming", and people pack up mid-task. Yet the last ten minutes decide much of what people take away: whether they know what they achieved, what to do next, and whether they will come back.

## What a close needs

Plan about ten minutes, and protect them. A good close has five parts:

1. **A clear stop.** Give a five-minute warning, then ask everyone to save their work and look up.
2. **What people made.** Ask participants to show a neighbour, or invite two or three volunteers to share their screen. Seeing other people's work reinforces the outcome and shows variety. Make it optional if the work could contain personal details, such as real spending.
3. **Recap in three points.** Not a summary of every slide: the three ideas or steps people should keep, connected back to the outcome. "Today you wrote a formula, copied it down a column, and saved the file where you can find it again."
4. **One concrete next step.** Give a specific thing to do in the next week, and somewhere to go for help: a practice task, a free resource, a follow-up session, a community channel or a drop-in.
5. **Feedback and thanks.** Collect minute cards or a quick plus/delta before anyone leaves (the next lesson covers this), answer what is left on the parking lot, and thank helpers by name.

End on time. People who have to leave early for buses, childcare or work miss the close entirely if it runs over. If children attended, checked adults stay until every child has left with a parent, carer or adult the parent has named in advance. A child leaves alone only if the parent has agreed in writing and your organisation's policy allows it.

## Worked example: closing the first-contribution sprint

Tomasz's open-source sprint (from Module 1) is due to end at 20:00. At 19:45, he stops the room.

1. **Stop.** "Five minutes left on this task. Save your work and push what you have, even if it isn't finished." At 19:50 he asks everyone to look up.
2. **What people made.** He shows the project's list of pull requests on the projector. Fourteen new ones have arrived in two hours, and he reads out three of the titles. A few people cheer when they see theirs.
3. **Recap.** "Three things to remember: find an issue labelled good first issue, make your change on a branch, and open a pull request that says what you changed and why."
4. **Next step.** "Maintainers will review your pull requests this week. If someone asks for a change, that's normal; reply in the pull request. There's a monthly online office hour; the link is on your step sheet." He points to the parking lot and answers the one question left: how to keep a fork up to date. He gives a link rather than a demonstration.
5. **Feedback and thanks.** Participants write on minute cards while he thanks the two helpers and the venue by name. Helpers stay for fifteen minutes for unfinished pull requests.

The room is clear by 20:15, and the minute cards include two people asking when the next sprint is.

## When the session runs late

If practice overruns, cut from the middle of the plan, not the close. Use your cut list: drop an extension, shorten the last practice block, or move a final demonstration to a handout. A rushed close with a recap and a next step is better than an extra practice block with no close.

:::note Misconception: "the close is just a thank-you"
It is tempting to treat the close as a polite goodbye that can be skipped. But the recap connects what people did to what they learned, and the next step decides whether the skill is used again. Without them, many participants leave with a file they cannot find and no idea what to do next.
:::

## Common mistakes

- **Starting something new in the last ten minutes.** New content with no practice time is rarely remembered and leaves people anxious.
- **Recapping everything.** Ten points are as forgettable as none. Choose three.
- **"Go and practise" as the next step.** It is too vague to act on. Give a specific task, place or time.
- **Collecting feedback by email afterwards only.** Fewer people respond, and memories fade. Collect quick feedback in the room.

## Where this applies

The same close works for a school club session (with a next step for parents), a workplace training session (with a link to the team's documentation and a named person to ask), or a library class (with the date of the next session and a printed sheet to take home). Write your close as a script, the way you wrote your opening.`,
          keyTerms: [
            {
              term: "Recap",
              definition: "A short restatement, at the end, of the three or so ideas or steps participants should keep, connected to the outcome.",
            },
            {
              term: "Next step",
              definition: "A specific action participants can take after the workshop, with a place to get help.",
            },
            {
              term: "Close",
              definition: "The final part of a workshop, about ten minutes: stop, show what was made, recap, next step, feedback and thanks.",
            },
          ],
          exercise: {
            type: "order",
            title: "Sequence the close",
            prompt: "Put the parts of a ten-minute close for a beginner workshop in a sensible order.",
            items: [
              "Five-minute warning to finish the current task",
              "Ask everyone to save their work and look up",
              "Participants show a neighbour, or two volunteers share, what they made",
              "Recap three key steps, connected to the outcome",
              "Give one concrete next step and where to get help",
              "Answer the remaining parking-lot questions or give links for them",
              "Collect minute cards and thank helpers by name",
            ],
            explain: "The warning and the stop bring people out of practice cleanly. Showing work comes before the recap so that the recap can point to what people made. The next step follows the recap, and parking-lot questions come before feedback so that the minute cards reflect the whole session. Thanks and feedback end the session while everyone is still in the room.",
          },
          check: [
            {
              type: "scenario",
              scenario: "At a library digital-skills class, the last practice block is running 15 minutes over. The session is due to end in 10 minutes, and the plan still has a final demonstration of a new feature, then the close.",
              prompt: "What should the leader do?",
              options: [
                "Keep going with practice and run the whole plan, finishing about 25 minutes later than advertised",
                "Run the final demonstration quickly to cover it, and skip the close to save time",
                "Offer the final demo as a handout, give a five-minute warning, and run a short close",
                "Stop practice immediately and end the class on time with a quick thank-you to everyone",
              ],
              answer: 2,
              feedback: [
                "Some people will need to leave on time for buses, care or work, and will miss the close. Others will feel pressured to stay.",
                "A rushed new feature with no practice is unlikely to stick, and without a close people leave without a recap or next step.",
                "Participants finish their task and leave on time, and a short close with a recap, a next step and minute cards tells them what they achieved and what to do next. The new feature is still available on the handout for those who want it.",
                "People leave mid-task without a recap or next step, and the leader collects no feedback.",
              ],
              explain: "When a session overruns, cut new content, not the close. A short recap, a next step and feedback are worth more than an extra demonstration.",
            },
            {
              type: "single",
              prompt: "Which is the most useful next step to give participants at the end of a beginner spreadsheet workshop?",
              options: [
                "\"Look up some tutorials online and work through whichever ones look most useful to you.\"",
                "\"Keep practising with spreadsheets at home whenever you get a spare moment this month.\"",
                "\"Next time we'll do pivot tables, so please read up on them online before the session.\"",
                "\"This week, add a month of spending to your sheet. Stuck? Come to Thursday's drop-in.\"",
              ],
              answer: 3,
              feedback: [
                "Online tutorials vary widely in level, and beginners often find ones that assume too much. Without a specific recommendation, many will not start.",
                "Too vague to act on. Most people will not know what to practise or how, and \"whenever\" usually becomes never.",
                "Pointing to new, more advanced content asks people to prepare alone for something they have not yet practised.",
                "Correct. It is specific, achievable, uses what they built today and gives a named place to get help.",
              ],
              explain: "A good next step is specific, builds on what people made, and comes with a source of help.",
            },
          ],
          takeaways: [
            "Plan and protect a ten-minute close: stop, show what was made, recap three points, give a next step, collect feedback and thank people.",
            "Give one specific next step with a source of help, not \"keep practising\".",
            "When the session runs late, cut from the middle using your cut list, not from the close.",
          ],
        },
        {
          id: "feedback-and-evaluation",
          title: "Collecting feedback and evaluating",
          objectives: [
            "Choose feedback instruments suited to a beginner workshop, such as minute cards, plus/delta and a short follow-up survey",
            "Evaluate a workshop against its outcome statement using more than one source of evidence",
            "Turn evidence into a small number of specific changes",
          ],
          body: `It is easy to finish a workshop, read a few warm comments and decide it went well. Enjoyment matters, but it is not the same as reaching the outcome. **Evaluation** means judging how well the workshop did what it set out to do, using evidence, so that the next one is better.

## Start from the outcome

Your outcome statement is your main yardstick. If it said "each participant leaves with a monthly budget sheet that totals spending by category", the first evaluation question is: **how many did?** You can find out by looking at screens during the close, counting completed files or pull requests, or noting who needed the save point.

Then add other sources of evidence:

| Source | When | What it tells you |
|---|---|---|
| Outcome check | During the close | How many reached the outcome, and where people got stuck |
| Minute cards | At the break and the end | What worked and what to change, while it is fresh |
| Plus/delta | At the end, aloud or on paper | Quick group view of what to keep and what to change |
| Helper debrief | Ten minutes after the session | Patterns helpers saw that you did not |
| Follow-up survey | A few days to a week later | Whether people have used the skill since, and what would help next |

## The instruments

**Minute cards** are short, usually anonymous notes collected at a break or the end. Two questions are enough, for example: "One thing that worked well for you" and "One thing we should change." Sticky notes in two colours work well. The Carpentries uses minute cards widely in its workshops, along with a spoken round called "one up, one down", in which each person gives one positive and one thing to improve.

**Plus/delta** is a similar format: a plus is something to keep, a delta is something to change. You can run it on a flipchart with two columns, which lets everyone see the range of views.

A **follow-up survey** a few days later asks what a same-day card cannot: "Have you used what you learned since? What got in the way? What would you like next?" Keep it to three to five questions. Long surveys get fewer, shorter answers. Only collect contact details or personal data you need, with consent, and follow the data protection rules that apply where you work.

## Feedback to participants

Evaluation is mostly about feedback *from* participants. During the workshop you will also give feedback *to* them. Keep it light and specific: point to something they did well and one next thing to try. "Your formula copies down correctly. Next, try making the total update when you add a row." Calibrating feedback in depth is the subject of [Mentor Feedback Calibration](#/course/mentor-feedback-calibration).

## Worked example: evaluating Bea's git lunch-and-learn

Bea's outcome was "each new colleague has pushed a commit to the practice repository".

1. **Outcome check.** The repository shows five commits from six attendees. The sixth person's push failed at the authentication step.
2. **Minute cards.** Four of six mention that the live demonstration was easy to follow. Three say the step where you set up authentication was confusing. Two ask for a printed command list.
3. **Helper debrief.** Kwame says three people got stuck at authentication, and he fixed two by hand. People also kept asking him to repeat commands, and two asked which branch to work on.
4. **Follow-up survey (one week later).** Four reply. Three have committed to a real project; one has not, because they "weren't sure which branch to use".
5. **Three changes.** (1) Send an authentication setup step with the install instructions and test it in the setup check. (2) Add a printed command sheet. (3) Add five minutes on choosing a branch, taken from the second demonstration, which ran short.

Every change is tied to evidence from at least two sources. A single comment asking for a longer session is noted but not acted on, because nothing else supports it.

## Common mistakes

- **Only asking whether people enjoyed it.** High enjoyment scores can hide the fact that half the room did not reach the outcome.
- **Reacting to one loud comment.** Look for patterns across sources before changing anything.
- **Collecting feedback after people have left.** Same-day cards usually get more responses than emails sent days later.
- **Changing everything at once.** Pick about three changes, so that next time you can tell which ones helped.

## Where this applies

The same approach works for a school club term, a bootcamp taster series or a workplace training programme. Keep each workshop's evaluation with your plan, so that the next version starts from evidence.`,
          keyTerms: [
            {
              term: "Evaluation",
              definition: "Judging how well a workshop achieved its outcome, using evidence, in order to improve it.",
            },
            {
              term: "Minute card",
              definition: "A short, usually anonymous note collected at a break or the end, asking what worked and what to change.",
            },
            {
              term: "Plus/delta",
              definition: "A quick feedback format listing what to keep (plus) and what to change (delta).",
            },
            {
              term: "Follow-up survey",
              definition: "A short questionnaire sent a few days after the workshop to find out whether people have used what they learned.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Design your feedback and evaluation plan",
            prompt: `For a workshop you will run (or your capstone workshop):

1. Copy your outcome statement and write how you will check, during the close, how many participants reached it.
2. Write the exact questions on your minute card (no more than two).
3. Write a follow-up survey of three to five questions, and say when you will send it and how you will handle participants' contact details.
4. Describe how you will combine the evidence and choose three changes, including what you will do with a comment that only one person made.`,
            guidance: `**What a strong answer contains**

- An outcome check that counts something observable (screens, files, pull requests, finished objects), not a show of hands about confidence.
- Minute-card questions that are short, open and balanced between what worked and what to change.
- A follow-up survey that asks about use since the workshop and barriers, not just satisfaction, with a sensible timing (a few days to a week) and a privacy note: consent, only the data you need, and the rules that apply where you work.
- A clear method for combining sources: look for themes across at least two sources, separate enjoyment from achievement, and treat single comments as notes, not instructions.
- A commitment to about three changes, each tied to evidence.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | An observable outcome check; balanced two-question minute card; a short follow-up survey about use and barriers, with a privacy note; a method that triangulates sources and limits changes to about three |
| Developing | Relies on a single source, asks mainly about enjoyment, or has a long survey with no plan for analysis |
| Not yet | No outcome check, or feedback collected but no plan for turning it into changes |

**Sample answer outline (makerspace 3D-printing induction)**

- Outcome check: during the close, count how many participants have a keyring file with their initials in the print queue.
- Minute card: "What helped you most today?" and "What should we change for next time?"
- Follow-up survey, five days later, sent only to those who ticked the consent box: "Have you printed anything since? What stopped you? What would you like to learn next? Anything else?"
- Method: tally card themes; compare with the outcome count and the helper debrief; act on themes that appear in at least two sources; note single comments for the next run.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "After a weekend \"intro to data visualisation\" workshop at a university, every minute card is positive (\"great energy\", \"loved it\"). But during the close, the leader counted only 9 of 20 participants with a finished chart.",
              prompt: "What should the leader conclude?",
              options: [
                "It only partly met its outcome; she should find where the other eleven got stuck and fix that",
                "The participants were not trying hard enough, and the workshop itself needs no changes",
                "The workshop was a success, because the feedback on the minute cards was entirely positive",
                "Minute cards are unreliable, so she should ignore all the feedback and simply run it again",
              ],
              answer: 0,
              feedback: [
                "People clearly enjoyed it, but fewer than half reached the outcome. Helper notes and saved files can show where the other eleven got stuck, so she keeps what people valued while fixing the step that stopped them. The next run is likely to keep the energy and raise the number who finish.",
                "Blaming participants removes the chance to improve the design. The pattern points to a step in the session, not to individual effort.",
                "Enjoyment and achievement are different. If she changes nothing, the next group is likely to enjoy it and also fail to finish.",
                "The cards are useful evidence about experience. The problem is relying on them alone, not using them at all.",
              ],
              explain: "Evaluate against the outcome first. Positive feedback is valuable, but it does not tell you whether people reached the goal.",
            },
            {
              type: "single",
              prompt: "Which pair of minute-card questions is most useful for improving a beginner workshop?",
              options: [
                "\"One thing that worked well for you\" and \"One thing we should change\"",
                "\"Rate the workshop from 1 to 10\" and \"Rate the workshop leader from 1 to 10\"",
                "A list of fifteen questions covering every part of the session in detail",
                "\"Did you enjoy the workshop?\" and \"Would you recommend it?\"",
              ],
              answer: 0,
              feedback: [
                "Correct. Two balanced open questions are quick to answer and give you specific things to keep and change.",
                "Ratings show overall mood but not what to change. A low score gives you nothing to act on.",
                "Long lists get rushed answers or none at all, especially at the end of a session.",
                "These measure satisfaction, not learning or what to improve, and invite yes/no answers.",
              ],
              explain: "Short, open, balanced questions give specific, usable evidence. Ratings and satisfaction questions tell you how people felt, not what to change.",
            },
          ],
          takeaways: [
            "Evaluate against the outcome first: count how many people reached it.",
            "Combine sources: outcome check, minute cards or plus/delta, a helper debrief and a short follow-up survey.",
            "Act on patterns across sources, and choose about three specific changes.",
          ],
        },
        {
          id: "course-summary-and-next-steps",
          title: "Course summary, revision and next steps",
          objectives: [
            "Summarise the key ideas from each module of the course",
            "Apply the full planning sequence to a new workshop",
            "Make a spaced revision plan and choose a next course",
          ],
          body: `This lesson brings the course together, shows the whole process applied to one new workshop, and helps you plan what comes next.

## Recap

| Module | Key ideas | The question to ask yourself |
|---|---|---|
| 1. Planning the workshop | Audience profile; one observable outcome; session arc of short explanation and long practice; session plan with checks; setup checklist, run sheet and contingency plan; accessibility from the start | What will each person have made by the end, and what must be ready for that to happen? |
| 2. Opening and teaching | Opening with outcome, help signal and code of conduct; inclusive language; participatory live coding; helpers who guide; stuck signals; circulating | Can everyone see, follow and ask for help without embarrassment? |
| 3. Handling the room safely | Layered tasks and save points; dominant participants; parking lot; contingencies; enforcement ladder; boundaries; responding to disclosures | Do I know what I will do, and who I will tell, when something goes wrong? |
| 4. Closing and improving | Protected close; recap and next step; minute cards, plus/delta and follow-up survey; evaluating against the outcome; three changes | What does the evidence say, and what will I change? |

## Worked example: a makerspace 3D-printing induction

Ngozi volunteers at a community makerspace. She is asked to run a 90-minute "first 3D print" session for members, including some teenagers with their parents.

1. **Audience and outcome.** The sign-up form shows most people have never used design software. Her outcome: "Each participant has designed a keyring with their initials and sent a print-ready file to the queue." With three printers and eighteen people, there is no time to print them all in the session, so members collect their keyrings later that week.
2. **Session plan.** Three cycles: a demo of placing a shape, then practice; a demo of adding text, then practice; a demo of checking and sending a file, then practice. During that demo she starts one print, so everyone sees the machine work. There is a catch-up point with a save-point file, and a ten-minute close.
3. **Setup.** The design tool runs in the browser, so there is nothing to install. She checks the printers the day before, confirms step-free access, arranges a quieter room for waiting, and writes a run sheet: who loads filament, who greets and who keeps time.
4. **Opening.** Outcome, timings, the stuck signal, a short conduct statement, the makerspace safety rules (hot nozzles and moving parts, ventilation on, only trained members touch the printers), and photos only with consent.
5. **Teaching.** She projects her screen at a large size, narrates each click, and lets a text box land upside down so that she can show how to fix it.
6. **Safety and boundaries.** Because teenagers are attending, she checks the makerspace's safeguarding policy and who its designated contact is. Teenagers stay with their parents throughout, she confirms how many checked adults the makerspace requires, and follow-up goes through the makerspace's group mailing list.
7. **Close and evaluation.** Seventeen of eighteen files are in the queue by the close; a helper and the last member finish theirs straight afterwards. Minute cards ask for more time on text. She writes three changes for next month.

## Common mistakes when you apply this course

- **Over-planning content and under-planning practice.** Check your session plan: is most of the time hands-on?
- **Treating safety as a separate document you never read.** Know your ladder and your safeguarding contact before the day.
- **Skipping the evaluation because it "went fine".** Without evidence, the next version repeats the same problems.

## Self-check

You are ready to move on if you can:

- write an audience profile and one observable outcome;
- draft a session plan with checks, a catch-up point and a cut list;
- write a setup checklist, run sheet and contingency plan, including accessibility;
- script an opening with a code of conduct and a help signal;
- demonstrate live at a pace people can follow, recovering from mistakes in view;
- brief helpers and run practice with stuck signals;
- handle mixed pace, a dominant participant and technical failure;
- use an enforcement ladder, keep professional boundaries and respond to a disclosure;
- close with a recap and next step, and evaluate against your outcome.

## Spaced revision plan

| When | What to do (about 15 minutes) |
|---|---|
| In 2 days | Without notes, write the four recap questions from memory, then check |
| In 1 week | Write an outcome and a one-page session plan for a workshop you have not planned yet |
| In 3 weeks | Re-read your opening script and enforcement ladder; update your safeguarding contact details |
| After your next workshop | Compare its evaluation with your capstone report; what improved? |

## Recommended next courses

- [Online Classroom Facilitation](#/course/online-classroom-facilitation): run live sessions online, including breakout rooms and online safety.
- [Inclusive Group Learning](#/course/inclusive-group-learning): design sessions where everyone belongs and participates.
- [Peer Instruction Techniques](#/course/peer-instruction-techniques): use structured peer discussion to deepen learning.
- [Asking Better Teaching Questions](#/course/asking-better-teaching-questions): ask questions that check and stretch understanding.

## Where this applies

Your next step is the capstone: plan, run (or rehearse) and evaluate a 90 to 120 minute workshop of your own.`,
          keyTerms: [
            {
              term: "Workshop cycle",
              definition: "The sequence used in this course: audience and outcome, plan and setup, open and teach, handle the room, close and evaluate.",
            },
            {
              term: "Spaced revision",
              definition: "Reviewing material in several shorter sessions spread over time, rather than in one long session.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Plan your capstone workshop",
            prompt: `Prepare for the capstone by writing short notes on:

1. The workshop topic, the host or venue, and who you expect to attend.
2. A first draft of your outcome statement.
3. Whether you will run it with real participants or rehearse it with at least three people, and when.
4. The two parts of the course you think this workshop will test most, and why.
5. Any conduct, boundaries or safeguarding arrangements that apply (for example, whether anyone could be under 18), and who you need to check with.
6. How you will collect feedback and check the outcome.`,
            guidance: `**What a strong answer contains**

- A realistic topic and audience, narrow enough for 90 to 120 minutes (for example "make your first web page", not "web development").
- A draft outcome that names something observable each participant will have or do.
- A concrete delivery plan: real group or rehearsal with at least three people, with a date and place.
- A justified choice of the two hardest areas, linked to the audience (for example, mixed pace in an open meetup, or safeguarding in a youth club).
- A safety check: the code of conduct you will use, whether minors or adults at risk may attend, and who you will ask about the organisation's policy. For children, that includes staffing ratios, a register and collection.
- A feedback plan with an outcome check and at least one instrument.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Narrow topic, observable outcome, dated delivery plan, justified focus areas, a clear safety check and a feedback plan |
| Developing | Broad topic or vague outcome, delivery not yet arranged, or safety arrangements not considered |
| Not yet | No specific topic, audience or plan for delivery |

**Sample answer outline**

- Topic: "Your first data chart" for members of a local history society, at their meeting room.
- Outcome: "Each member has a line chart of the society's membership over time, made by them in a spreadsheet."
- Delivery: a rehearsal with four society volunteers on the 12th, then the real session on the 26th.
- Hardest areas: mixed pace (some members are confident, some have never used a spreadsheet) and accessibility (several members use reading glasses; large print and a larger screen).
- Safety: adults only; use the society's code of conduct; photos only with consent.
- Feedback: count finished charts in the close; two-question minute cards; a three-question follow-up by the society's mailing list.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A first-time leader shares her plan for a 2-hour \"intro to coding\" session at a youth club. It has a clear outcome and good practice blocks, but no code of conduct, no named safeguarding contact and no plan for collecting feedback. She says those are \"admin\" she will sort out on the day.",
              prompt: "What is the most useful advice?",
              options: [
                "Suggest she writes her own simple safeguarding rules for the session instead of bothering the club with it",
                "Before the day, find the club's policies and designated safeguarding contact, and add minute cards",
                "Agree that teaching matters most, and suggest she adds the admin later if there is time left",
                "Suggest she skips the code of conduct with young people, because it may make them nervous",
              ],
              answer: 1,
              feedback: [
                "Safeguarding must follow the organisation's policy and the law where she works. Rules of her own could conflict with both and leave her, and the young people, without the right support.",
                "Finding the club's code of conduct and safeguarding policy, and noting the designated contact and how to reach them, means she arrives knowing what to do and who to call if something goes wrong. She can state the code in her opening, and a short minute-card step in the close gives her evidence to improve the next session. The young people are safer, and so is she.",
                "On the day, there will be no time. If a concern arises, she will not know who to contact, and she will finish without evidence of what worked.",
                "A short, friendly code of conduct helps young people know what is expected and that they can raise concerns. Leaving it out removes that protection.",
              ],
              explain: "Conduct, safeguarding and evaluation are part of planning, not admin for the day. Find the organisation's policy and contact in advance.",
            },
            {
              type: "order",
              prompt: "Put the stages of the workshop cycle from this course in order.",
              items: [
                "Profile the audience and write one outcome",
                "Draft the session plan, setup checklist and run sheet",
                "Open with expectations and a code of conduct",
                "Demonstrate and run practice, handling mixed pace and difficult moments as they arise",
                "Close with a recap and next step",
                "Evaluate against the outcome and choose changes",
              ],
              explain: "The outcome shapes the plan, and the plan shapes the opening and the teaching. The close comes while everyone is still in the room, and the evaluation looks back at the outcome to start the next cycle.",
            },
          ],
          takeaways: [
            "The course forms one cycle: audience and outcome, plan and setup, open and teach, handle the room, close and evaluate.",
            "Safety and evaluation belong in planning, not on the day.",
            "Spaced revision and the capstone turn these ideas into habits.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Kai runs a 90-minute \"edit your first podcast episode\" workshop at a community radio station. With 12 minutes left, most participants are still editing. His plan has a final demonstration of adding music, then a close.",
            prompt: "What should Kai do?",
            options: [
              "Do the music demonstration now and let people leave whenever they are ready to go",
              "Run the full plan, including the music step, and finish about 20 minutes later than advertised",
              "Move the music demo to a handout, give a five-minute warning, then run a short close",
              "Let editing continue right up to the end, then say thanks and goodbye as people pack up",
            ],
            answer: 2,
            feedback: [
              "A new technique with no practice is rarely used, and people drift out without a recap, next step or feedback.",
              "Some participants will have to leave on time and will miss the close; others will feel trapped.",
              "Participants finish their edits, and in a short close a few play ten seconds of their edit, then Kai gives a three-point recap, a next step and minute cards. They leave knowing what they achieved and what to do next, and Kai gets feedback. The music step is not lost; it is on the handout.",
              "People finish editing but leave without a recap or next step, and Kai collects no evidence to improve the session.",
            ],
            explain: "When time is short, cut new content and protect the close.",
          },
          {
            type: "scenario",
            scenario: "After her first workshop, Imani reads 18 minute cards. One says the session was \"far too slow\". Eleven say the second practice block was confusing. Her helpers mention that many people got stuck at the same step in that block.",
            prompt: "What should Imani change first?",
            options: [
              "Redesign the second practice block with clearer steps, a demo of the tricky part and a save point",
              "Speed up the whole session, because one participant wrote that it felt too slow in places",
              "Rewrite the whole workshop from scratch, with new activities and a new running order",
              "Change nothing for now, since minute cards are subjective and each group is different",
            ],
            answer: 0,
            feedback: [
              "Several sources (eleven cards and the helpers) point to the second block, so she fixes the problem the evidence most clearly shows. Next time she can see whether that block goes more smoothly, and the many people who were confused are likely to benefit.",
              "Acting on one comment risks making the session harder for the many people who found the second block confusing.",
              "Only one block is clearly shown to be a problem. A full rewrite throws away what worked and makes it impossible to tell which changes helped.",
              "Patterns across many cards and the helper debrief are strong evidence, even if single cards are subjective. Ignoring them means the same problem next time.",
            ],
            explain: "Act on patterns that appear across sources, and change a small number of things so that you can see their effect.",
          },
          {
            type: "multi",
            prompt: "Which of these are good evidence for evaluating a beginner workshop and deciding what to change? Select all that apply.",
            options: [
              "Patterns in minute cards about where people got stuck",
              "Answers to a follow-up survey about whether people have used the skill since",
              "The leader's sense that the room had a good atmosphere",
              "A count, during the close, of how many participants have the finished product",
              "A helper debrief about common problems",
            ],
            answers: [0, 1, 3, 4],
            feedback: [
              "Yes. Patterns point to specific parts of the session to improve.",
              "Yes. It shows whether the learning lasted beyond the room.",
              "No. Atmosphere matters, but an impression is not evidence of whether people reached the outcome or of what to change.",
              "Yes. This directly measures the outcome.",
              "Yes. Helpers see screens and problems the leader may miss.",
            ],
            explain: "Good evaluation combines a direct outcome check with feedback from participants and helpers, and ideally a later follow-up.",
          },
          {
            type: "fill",
            prompt: "A quick feedback format in which people list what to keep and what to change is called plus/____.",
            accept: ["delta", "Δ"],
            explain: "Plus/delta asks for things to keep (plus) and things to change (delta). It is quick and balanced, and works on a flipchart or on paper.",
          },
          {
            type: "single",
            prompt: "Why is it better to collect minute cards before participants leave than to rely only on an email survey afterwards?",
            options: [
              "Minute cards collect participants' contact details for follow-up",
              "More people respond in the room, and their impressions are fresh",
              "Written feedback on paper is always more honest than spoken feedback",
              "Email surveys after workshops are not allowed under data rules",
            ],
            answer: 1,
            feedback: [
              "Minute cards are usually anonymous and should not collect contact details.",
              "Correct. Same-day cards usually get more responses and capture details people forget within days. A follow-up survey is still useful for different questions, such as later use.",
              "Honesty depends on the format and the atmosphere. Anonymous written cards often help, but \"always\" is too strong.",
              "Follow-up surveys are allowed and useful, as long as you have consent and follow the data protection rules where you work.",
            ],
            explain: "Collect quick feedback in the room for response rate and freshness, then use a short follow-up survey for questions about later use.",
          },
          {
            type: "short",
            prompt: "Your workshop outcome was \"each participant leaves with a one-page website showing a heading, a paragraph and an image\". Describe how you would evaluate whether the workshop achieved it, and how you would decide what to change.",
            modelAnswer: "During the close, I would check screens (or ask people to show a neighbour while I walk round) and count how many have all three elements, noting who needed the save point and where. I would collect two-question minute cards (what worked, what to change), hold a ten-minute helper debrief, and send a short follow-up survey a few days later asking whether people have edited their page since and what got in the way. I would look for patterns across at least two sources, for example a step that many cards mention and helpers also saw, and choose about three changes tied to that evidence. Single comments would be noted for next time but not acted on alone.",
            keyPoints: [
              "Directly counts how many participants reached the outcome",
              "Uses more than one source of evidence, such as minute cards, a helper debrief or a follow-up survey",
              "Looks for patterns across sources rather than reacting to single comments",
              "Limits changes to a small number tied to evidence",
            ],
            explain: "Evaluation starts with the outcome and combines sources to decide on a few evidence-based changes.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Plan, run and evaluate a beginner workshop",
    brief: `You are going to **plan, run (or rehearse) and evaluate a 90 to 120 minute workshop** for people who are new to a topic. Choose something you know well and that beginners can make progress with in one session, such as "your first web page", "intro to spreadsheets for household budgets", "git basics: your first commit and pull request", "edit your first short video on a phone", or "design a keyring ready for 3D printing". Keep the outcome narrow enough that most participants can reach it in the time.

Your workshop pack has nine parts:

1. **Outcome statement**: one observable sentence.
2. **Audience profile**: who is coming, what they can already do, why they are coming, what they will bring, and what would make it easier for them to take part.
3. **Session plan**: minute by minute, with who leads each block, a check for each practice block, a catch-up point, a cut list and a protected close.
4. **Setup checklist and run sheet**: dated, owned items covering software, venue, accessibility, materials and food, plus an operational run sheet for the day.
5. **Materials**: a step sheet or handout, layered practice tasks, save-point files and a one-page helper briefing (if you have helpers).
6. **Opening script with a code of conduct**: your first two minutes word for word, a spoken code of conduct with a reporting route, and your enforcement ladder, boundaries and, if relevant, safeguarding contact and arrangements for children.
7. **Contingency plan**: one line each for at least three likely failures.
8. **Feedback instrument**: your outcome check, minute-card questions and a short follow-up survey.
9. **Evaluation report**: what happened against the plan, how many people reached the outcome, what the feedback showed, and **three changes**, each linked to evidence.

### Who to run it with

The best evidence comes from **a real group of beginners**: a club, a library class, a meetup, an internal lunch-and-learn or a community session. If no real group is available, **rehearse the full workshop with at least three people** (friends, family, colleagues or other learners on this course), briefed to take part as beginners would. Run it in full, at real length, with real feedback.

Only if you cannot gather three people, build parts 1 to 8 for your own workshop (including your own feedback instrument), then write part 9 from the provided case below: it supplies the run log, outcome count and feedback, and you evaluate that workshop as if it were yours.

### The provided case

A volunteer ran a 100-minute Saturday session at a community centre called "Spreadsheets for your weekly shopping". Outcome: "Each participant has a spreadsheet that totals a week of shopping by category, saved where they can find it." Fourteen adults attended; two helpers supported.

- **Timings.** The opening ran 12 minutes instead of 7 because five people could not sign in to the web version. The second practice block (writing a SUM formula) overran by 15 minutes. The close was cut to 3 minutes: thanks and minute cards, no recap.
- **Outcome check.** Nine of fourteen had a saved sheet with category totals. Three had totals but had not saved them. Two had entered data but had no formula.
- **Minute cards (14).** Ten said the demonstrations were clear. Seven said the formula step was "confusing" or "too fast". Four said they did not know where their file was saved. Two asked for a printed sheet of steps. One said the session was "too slow at the start".
- **Helper notes.** Both helpers saw several people select the wrong range for SUM. One helper fixed four formulas herself to save time.
- **Follow-up survey (5 replies after one week).** Three had used the sheet at home. Two had not, because they "couldn't find the file" or "forgot how to add it up".

### Consent and privacy

You will be working with, observing and collecting feedback from real people. Ask participants' permission before collecting feedback, and keep minute cards anonymous. In your evaluation report, refer to people as "Participant A" or "a helper", never by name. Do not take photos or make audio or video recordings unless everyone shown has agreed and has an easy way to opt out. Only collect contact details you need for the follow-up survey, with consent, and follow the data protection rules where you work. If any participant is under 18, or is someone your organisation considers an adult at risk, follow your organisation's policy and the law where you work, find out who the designated safeguarding contact is before the session, and do not photograph, record or collect feedback from them without the permission that policy requires. Photograph a child only if the child agrees and their parent or carer has consented in writing. For children, follow the staffing ratio your organisation or local authority sets, keep a register, and agree collection arrangements. Never send a child out or leave them unsupervised: they stay with a checked adult until a parent, carer or adult the parent has named in advance collects them.

### Time

Plan for up to about **375 minutes** in total: audience profile and outcome about 20 minutes; session plan about 45 minutes; materials, save points and helper briefing about 75 minutes; setup checklist, run sheet and contingency plan about 20 minutes; opening script and conduct and safety arrangements about 20 minutes; running the workshop or rehearsal 90 to 120 minutes, plus about 45 minutes to set up and clear away; and analysing feedback and writing the evaluation report about 30 minutes. If you use the provided case instead of running a session, the total is closer to 210 minutes.`,
    requirements: [
      "The outcome statement names one thing each participant will have made or be able to do, observable at the end, and the audience profile covers prior skills, reasons for coming, equipment and access needs, based on evidence such as registration answers or a conversation with the host",
      "The session plan covers 90 to 120 minutes minute by minute, gives at least half the time to hands-on practice, has a lead and a check for every practice block, and includes a catch-up point with a save point, a cut list and a close of at least eight minutes",
      "The setup checklist has at least eight dated items with owners, including install instructions with a test, a tested no-install fallback, venue access and accessibility arrangements (step-free access, readable screen and materials, sound for people who need it, allergies and dietary needs, and a quiet space); a separate run sheet assigns operational tasks; and the contingency plan covers at least three likely failures",
      "The materials include visible step-by-step instructions, practice tasks in layers (core and at least one extension), and save-point files; if helpers are involved, a one-page helper briefing that includes guiding rather than taking over",
      "The opening script states the outcome, timings, a help signal and a spoken code of conduct with a reporting route, and is accompanied by an enforcement ladder, boundary rules for photos and contact and, where minors or adults at risk may attend, the designated safeguarding contact, a deputy and the policy; for children, it also gives the staffing ratio and who set it, a register with emergency contacts, allergies and medical needs, parental consent, collection arrangements, and the rule that no child is sent out or left unsupervised",
      "The workshop is delivered to real participants or rehearsed in full with at least three people (or, on the provided-case route, the provided account is used), and a short run log records actual timings and deviations from the plan",
      "The evaluation report states how many participants reached the outcome, uses at least two sources of evidence collected with consent and anonymised, and proposes exactly three changes, each linked to specific evidence",
    ],
    milestones: [
      {
        id: "outcome-and-plan",
        title: "Set the outcome and draft the session plan",
        description: "Gather audience information, write the outcome statement, and draft the minute-by-minute session plan.",
        checks: [
          "Your outcome statement could be checked by looking at participants' screens or work at the end",
          "Your audience profile is based on at least one source of evidence, such as registration answers or a conversation with the host",
          "Your plan gives at least half the time to practice, and every practice block has a check",
        ],
      },
      {
        id: "preparation",
        title: "Prepare setup, materials and contingencies",
        description: "Write the setup checklist, run sheet and contingency plan, and build the step sheet, layered tasks, save points and helper briefing.",
        checks: [
          "Every checklist item has a date and an owner, and install instructions include a test",
          "You have tested your no-install fallback on the venue's network, or recorded how and when you will",
          "There is a save-point file for each catch-up point in your plan",
        ],
      },
      {
        id: "opening-and-safety",
        title: "Script the opening and set up conduct and safety",
        description: "Write the opening script, the spoken code of conduct, your enforcement ladder and boundary rules, and confirm any safeguarding arrangements.",
        checks: [
          "You have read the opening aloud and it takes under eight minutes",
          "The code of conduct statement names a person or route for reporting concerns",
          "If anyone under 18 or any adult at risk may attend, you have named the designated safeguarding contact and a deputy and located the policy; for children, you have also confirmed the staffing ratio, register, consent and collection arrangements",
        ],
      },
      {
        id: "run-the-workshop",
        title: "Run or rehearse the workshop",
        description: "Deliver the workshop to a real group, or rehearse it in full with at least three people, collecting feedback in the room and keeping a run log. On the provided-case route, take the run log, outcome count and feedback from the case instead.",
        checks: [
          "You collected minute cards (or plus/delta) before people left or, on the provided-case route, tallied the case's 14 cards by theme",
          "Your run log records actual start and end times for each block or, on the provided-case route, lists every timing change the case reports",
          "You counted how many participants reached the outcome during the close or, on the provided-case route, worked out the count from the case's outcome check",
        ],
      },
      {
        id: "evaluate-and-improve",
        title: "Evaluate and choose three changes",
        description: "Analyse the evidence against the outcome and write the evaluation report with three evidence-linked changes.",
        checks: [
          "The report states the outcome count before discussing feedback",
          "Each of the three changes cites at least one specific piece of evidence, and preferably two sources",
          "The report contains no participant names or identifying details",
        ],
      },
    ],
    testCases: [
      {
        name: "Outcome visibility test",
        steps: "Show your outcome statement to someone who will not attend. Ask them how they would tell, at the end of the session, whether it had been achieved.",
        expected: "They describe something they could see or count, such as a page in a browser or a saved file, without asking you what you meant.",
      },
      {
        name: "Practice ratio test",
        steps: "Add up the minutes in your session plan that participants spend doing hands-on tasks, and compare with the total session length.",
        expected: "Hands-on practice is at least half the total, and no single explanation or demonstration block is longer than the practice block that follows it.",
      },
      {
        name: "Stranger setup test",
        steps: "Give your setup checklist and run sheet to a colleague or friend and ask them to explain who does what, and when, on the day.",
        expected: "They can name an owner and time for every item, including accessibility arrangements and the fallback, without asking you.",
      },
      {
        name: "Contingency drill",
        steps: "Ask someone to pick one failure at random (no Wi-Fi, projector fails, installs fail, a helper does not arrive) and read out your contingency line for it.",
        expected: "The line describes a specific action that keeps learning going, and the materials it needs (such as offline files or printed step sheets) exist.",
      },
      {
        name: "Evidence link test",
        steps: "For each of your three changes, point to the evidence that prompted it in your run log, outcome count, minute cards, helper notes or survey.",
        expected: "Every change is linked to specific evidence, ideally from two sources; none rests only on a single comment or a general impression.",
      },
    ],
    rubric: [
      {
        criterion: "Outcome and audience",
        levels: {
          excellent: "One observable outcome that fits the time; an evidence-based audience profile including access needs gathered without requiring disclosure; scope clearly cut to match",
          proficient: "Observable outcome and a reasonable profile, but the scope is slightly too big for the time or the profile relies partly on assumptions",
          developing: "Outcome is a topic list or uses \"understand\"; profile describes \"beginners\" in general",
        },
      },
      {
        criterion: "Session design and materials",
        levels: {
          excellent: "Cycles of short demonstration and longer practice with a check for each; layered tasks; save points at each catch-up point; a cut list; a protected close with recap and next step",
          proficient: "Practice-weighted plan with checks, but missing one of layered tasks, save points or a cut list, or a close shorter than eight minutes",
          developing: "Explanation dominates; practice blocks have no checks; no catch-up point or close",
        },
      },
      {
        criterion: "Preparation, accessibility and contingencies",
        levels: {
          excellent: "Dated, owned checklist covering software, venue, accessibility, materials and food; tested fallback; a separate run sheet; specific contingencies with materials ready",
          proficient: "Most areas covered with owners, but accessibility or the fallback is thin, or the run sheet and session plan overlap",
          developing: "A list of things to bring; no fallback; accessibility not considered; no contingencies",
        },
      },
      {
        criterion: "Opening, conduct and safety",
        levels: {
          excellent: "A welcoming opening under eight minutes, free of \"just\" and \"easy\"; a specific code of conduct with a reporting route; a clear enforcement ladder and boundaries; safeguarding contact, policy and arrangements for children identified where relevant, with no child ever sent out or left unsupervised",
          proficient: "Opening covers the essentials and states a code of conduct, but the reporting route, ladder or boundaries are vague",
          developing: "No code of conduct or reporting route, or safeguarding not considered for a session that may include minors, or a child could be sent out or left unsupervised",
        },
      },
      {
        criterion: "Evaluation and improvement",
        levels: {
          excellent: "Outcome count stated first; at least two anonymised sources combined; three changes, each tied to patterns in the evidence; single comments noted but not over-weighted",
          proficient: "Outcome and feedback reported, with three changes, but some are general (\"explain it better\") or rest on one source",
          developing: "Feedback summarised as positive or negative with no outcome count, or changes unrelated to evidence",
        },
      },
    ],
    estimatedMinutes: 375,
    stretch: [
      "Run the workshop a second time with your three changes and compare the outcome counts",
      "Recruit and brief a new helper, observe them during practice, and give them one piece of specific feedback",
      "Adapt your workshop plan for a live online version, noting what changes in the setup checklist, run sheet and contingency plan",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A hospital trainer is asked to run a 90-minute session for ward staff on a new rota app. The ward manager says, \"They're all beginners, just show them everything.\" The registration form shows that some staff already use the app on their phones and others have never logged in.",
        prompt: "What should the trainer do first?",
        options: [
          "Write one observable outcome based on what staff most need, and plan core and extension tasks",
          "Split the session into two separate workshops by experience, without first checking with the manager",
          "Teach to the experienced users, since the beginners can catch up later from the user guide",
          "Follow the manager's request and demonstrate every feature of the app in order, one screen at a time",
        ],
        answer: 0,
        feedback: [
          "An outcome such as \"each person has requested a shift swap in the app\", with core and extension tasks for the different starting points, means staff spend the session doing the task they need most, at a level that suits them. The trainer can check the outcome on every phone at the end and report it back to the manager.",
          "Two sessions might help, but making that change without agreement can damage the relationship with the manager and cause rota problems for the ward.",
          "Beginners fall behind from the start and leave unable to use the app. The user guide is unlikely to rescue people who were lost in the session.",
          "A tour of every feature turns into ninety minutes of watching. Beginners leave overwhelmed, experienced users leave bored, and nobody can be shown to have learned a specific task.",
        ],
        explain: "Plan from the evidence about the audience, set one observable outcome, and use layered tasks for a mixed group. A tour of features is not a workshop.",
      },
      {
        type: "single",
        prompt: "A session plan row reads: \"0:20 to 0:35, practice: build a navigation bar. Lead: helpers.\" What is the most important thing missing?",
        options: [
          "The room temperature and seating layout for the block",
          "A check that shows whether the practice worked",
          "A list of the HTML tags involved in the navigation bar",
          "The names of the participants who will need the most help",
        ],
        answer: 1,
        feedback: [
          "Room conditions belong on the setup checklist or run sheet, if anywhere.",
          "Correct. A check such as \"the menu links appear in the browser\" tells you at 0:35 who has finished and who needs the save point.",
          "Content details can go in the materials. The plan's job is to show timing, leads and how you will know each block worked.",
          "A session plan does not name participants, and should not, for privacy. Who needs help shows up through the checks on the day.",
        ],
        explain: "Every practice block in a session plan needs a check, so that the leader knows whether to move on or use the catch-up point.",
      },
      {
        type: "multi",
        prompt: "Which items belong on a pre-workshop setup checklist for an in-person beginner session? Select all that apply.",
        options: [
          "Prepare a slide about the different learning styles",
          "Confirm step-free access and accessible toilets with the venue",
          "Plan a group install session for the first half-hour of the workshop",
          "Test the browser-based fallback on the venue's network",
          "Send install instructions with a simple test a week before",
        ],
        answers: [1, 3, 4],
        feedback: [
          "No. Learning styles are a myth; a slide about them adds nothing useful to the session or its setup.",
          "Yes. Physical access decides whether some people can attend at all.",
          "No. Group installation at the start eats a large part of the session, and problems are hardest to solve in a crowded room. Send install instructions with a test in advance instead.",
          "Yes. A fallback that has not been tested at the venue may fail when you need it.",
          "Yes. Advance installation with a test reduces lost time at the start.",
        ],
        explain: "A setup checklist covers software, a tested fallback, venue access and arrangements such as food, each with a date and an owner. Installation happens in advance with a simple test, not in the first half-hour of the session.",
      },
      {
        type: "fill",
        prompt: "A pre-decided, ordered list of the parts of a session you will drop if you are running late is called a ____ list.",
        accept: ["cut", "cutting"],
        explain: "A cut list protects the most important parts of the session, such as practice and the close, by deciding in advance what to drop.",
      },
      {
        type: "scenario",
        scenario: "A computing teacher is live coding for a class of 13 and 14-year-olds in a block-based tool. He drags blocks quickly, uses a keyboard shortcut to duplicate a script, and the projected blocks are small. Several students say they are lost.",
        prompt: "What should he change?",
        options: [
          "Ask the students who are keeping up to explain to the others while he carries on with the demo",
          "Switch to slides showing the finished script, with every block clearly visible at once",
          "Zoom in, add one block at a time while narrating, name any shortcut, and pause so that students can catch up",
          "Keep going at the same pace, then share the finished project file with everyone at the end of the lesson",
        ],
        answer: 2,
        feedback: [
          "The students who are keeping up then miss the next steps themselves, and the explanations they give may be partial.",
          "Slides of a finished script hide the process students need to see, and they still cannot follow the steps.",
          "With the workspace zoomed so the back row can read it, and the menu used or the shortcut named, students can see and copy each step as it happens and know how he duplicated the script. Pausing for them to match his screen tells him when to move on, so fewer students are stranded when practice starts.",
          "Students who are lost stop following, and the finished file lets them run the project without understanding how it was built.",
        ],
        explain: "Participatory live coding works when the work is visible, the pace is slow, decisions are narrated and the leader checks that learners are with them.",
      },
      {
        type: "scenario",
        scenario: "During practice at a bootcamp community evening, six help-colour sticky notes are up. The two helpers are standing together at the front, chatting with the leader about the next demonstration.",
        prompt: "What should the leader do?",
        options: [
          "Send the helpers to the notes now, oldest first, reminding them to guide, not take over",
          "Start the next demonstration so that the people who are stuck can see the answer",
          "Finish planning the next demonstration with the helpers first, since a good demo will help everyone",
          "Ask the room whether anyone still needs help before moving on to the next demonstration",
        ],
        answer: 0,
        feedback: [
          "Starting with the notes that have been up longest, stuck participants get help within a minute or two and keep practising. They also learn that the signal works, so they will use it again.",
          "Moving on leaves six people without a working base, and they fall further behind.",
          "Six people sit stuck while the leaders talk. Some will stop trying, and they learn that putting a note up does not bring help.",
          "Asking aloud makes people announce that they are stuck, which is exactly what the notes are there to avoid. The six notes already answer the question.",
        ],
        explain: "Stuck signals only work if someone responds quickly. Helpers belong among the participants during practice, not at the front.",
      },
      {
        type: "single",
        prompt: "Which spoken code of conduct statement is most suitable for opening a beginner workshop?",
        options: [
          "\"Anyone who breaks the rules will be removed immediately and reported to the organisers.\"",
          "\"There's a code of conduct on our website; please read it in your own time if you would like to know more.\"",
          "\"Be nice to each other, everyone. We're all friends here, so I'm sure there won't be any problems.\"",
          "\"Be kind and patient; put-downs or harassment aren't OK. If anything bothers you, tell me or Jo.\"",
        ],
        answer: 3,
        feedback: [
          "This opens with a threat and gives no route for raising a concern, which makes the room feel tense without helping anyone who is harmed.",
          "Few people will read it, and it gives no spoken signal that concerns will be taken seriously.",
          "Friendly, but too vague to guide behaviour, and it gives no route for someone who is harmed.",
          "Correct. It sets a positive norm, names what is not acceptable, and gives named people to go to. In a full opening you can also point to a written form and say that concerns will be handled discreetly.",
        ],
        explain: "A good spoken code of conduct is short, specific and calm, and always includes a way to report a concern.",
      },
      {
        type: "scenario",
        scenario: "At a first-contribution sprint, half the participants have opened their pull request after 40 minutes. Five are still trying to create a branch, and one experienced participant is bored.",
        prompt: "Which response is most likely to work?",
        options: [
          "Hold the whole room until the five have opened their pull requests, so that nobody is left behind",
          "Move straight on to the next demonstration, about reviewing pull requests, to keep the pace up",
          "Give the rest the extension issues, send helpers to the five, and offer them the save point",
          "Ask the experienced participant to take over the five laptops and fix them, since he is bored anyway",
        ],
        answer: 2,
        feedback: [
          "Most of the room waits, the bored participant gets more bored, and the five feel watched.",
          "The five start the next topic without having completed the last one, and are likely to give up.",
          "Everyone has a worthwhile task: faster people and the experienced participant work on extensions, and the five rejoin through the save-point repository at the branch step and still open their own pull request.",
          "The five watch someone else do their work, learn little, and may feel embarrassed.",
        ],
        explain: "Layered tasks, targeted help and save points let a mixed-pace room keep moving without leaving anyone behind.",
      },
      {
        type: "scenario",
        scenario: "The day after a library coding club for 13 to 16-year-olds, a volunteer finds a friend request on her personal social media account from one of the participants.",
        prompt: "What should she do?",
        options: [
          "Decline it, tell the club lead, and point them to the club's official channels",
          "Message the young person privately to explain kindly why she cannot accept the request",
          "Accept it, because it shows the young person enjoyed the club and refusing might hurt them",
          "Accept it, but never post anything on her profile or message them through the platform",
        ],
        answer: 0,
        feedback: [
          "The boundary stays clear, she follows her organisation's rules on contact with young people, and the young person still has an appropriate route to the club. Telling the club lead or designated safeguarding contact means there is a record, and the right person can follow up if there is anything worrying behind the request.",
          "A private message is itself the kind of one-to-one contact the boundary is meant to avoid. Use official channels instead.",
          "Kind intentions do not remove the risk. Private, personal contact with a young person crosses a boundary many organisations forbid, and could leave both of them vulnerable.",
          "Accepting still creates a private channel of contact, which is the boundary problem, whatever she posts.",
        ],
        explain: "Keep contact with young people visible and through official channels, tell the club lead when a young person contacts you privately, and follow your organisation's policy and the law where you work.",
      },
      {
        type: "order",
        prompt: "A participant at a youth workshop tells you that someone is harming them. They are not in immediate danger. Put your response in order.",
        items: [
          "Listen calmly and let them speak in their own words",
          "Explain kindly that you cannot keep it secret, because you need to make sure they are safe",
          "Write down what they said, in their words, with the date and time",
          "Report promptly to the designated safeguarding contact",
        ],
        explain: "Listening comes first, so the young person is heard. Honesty about secrecy protects their trust. A prompt, accurate record helps the designated contact, who decides what happens next. You do not investigate at any point. Report before the young person goes home, and if you cannot reach the contact, go to the deputy or a senior manager, or the local child protection service or police. If they are in immediate danger, contact emergency services first.",
      },
      {
        type: "single",
        prompt: "When should a workshop leader skip the lower steps of the enforcement ladder?",
        options: [
          "When the incident is serious, such as a threat or physical harm",
          "When the leader is short of time and the session needs to move on",
          "When the person who broke the code is a stranger rather than a regular",
          "Never; every incident must start with a quiet reminder, however serious",
        ],
        answer: 0,
        feedback: [
          "Correct. Serious incidents, such as threats, physical harm or sexual harassment, need immediate action to keep people safe, including contacting emergency services if anyone is in danger.",
          "Time pressure is not a reason to escalate. Proportion should depend on the behaviour.",
          "Whether you know someone does not change how serious their behaviour is.",
          "A quiet reminder is the right start for minor incidents, but serious incidents need immediate action.",
        ],
        explain: "Use the lowest step that will work for minor incidents, and act immediately for serious ones. Always support the person harmed. Even in a serious incident, anyone under 18 stays with a checked adult until a parent, carer or adult the parent has named in advance collects them.",
      },
      {
        type: "scenario",
        scenario: "A volunteer ran a phone video-editing workshop for small-business owners. During the close, 11 of 15 had an exported video. The minute cards were mostly positive. A week later, a three-question follow-up survey shows that only two have edited a video since; several say they \"couldn't remember how to add captions\".",
        prompt: "What is the most useful conclusion?",
        options: [
          "The workshop failed, because most people say they have not edited a video since the session",
          "It met its outcome on the day, but the captions step did not stick; add practice for that step",
          "The follow-up survey is unreliable, and the minute cards alone should decide what to change",
          "The workshop was a complete success, going by the minute cards collected in the room",
        ],
        answer: 1,
        feedback: [
          "The outcome count shows the session worked on the day. Calling it a failure ignores that evidence and might lead to changing things that worked.",
          "This combines the outcome count, the feedback and the follow-up, and targets a specific, fixable step, for example with a printed step card for captions and practising that step twice. The next group is more likely to keep using the skill.",
          "The survey asks a different question, about later use, and it points to a clear pattern. Dismissing it loses that information.",
          "Positive cards show people enjoyed it, but the follow-up shows a gap in retaining one step. Ignoring it repeats the problem.",
        ],
        explain: "Evaluate against the outcome, then use other sources, including a follow-up, to find specific changes.",
      },
      {
        type: "multi",
        prompt: "Which of these belong in a ten-minute close of a beginner workshop? Select all that apply.",
        options: [
          "Participants show or share what they made",
          "One concrete next step and where to get help",
          "A demonstration of a new, more advanced feature",
          "Minute cards or plus/delta collected before people leave",
          "A recap of three key steps, connected to the outcome",
        ],
        answers: [0, 1, 3, 4],
        feedback: [
          "Yes. It makes the outcome visible and celebrates progress.",
          "Yes. It decides whether the skill is used again.",
          "No. New content with no practice time is rarely remembered and makes the end feel rushed.",
          "Yes. Feedback collected in the room usually gets more responses than feedback collected later.",
          "Yes. Three points are memorable; a full summary is not.",
        ],
        explain: "A close shows what was made, recaps, gives a next step and collects feedback. It does not introduce new content.",
      },
      {
        type: "short",
        prompt: "You are planning a 90-minute beginner workshop on a topic of your choice. Write an outcome statement for it, and explain why it is a good outcome for a beginner workshop.",
        modelAnswer: "Topic: introduction to spreadsheets at a community centre. Outcome: \"By the end, each participant has a spreadsheet on their own device that totals a week of shopping by category, saved where they can find it again.\" It is a good outcome because it is observable: I can walk round in the close and see the totals and the saved file. It is single: one product rather than a list of topics. It is achievable in 90 minutes by beginners, because it needs only data entry, one SUM formula and saving. And it tells me what to cut, such as charts and sorting.",
        keyPoints: [
          "The outcome names one thing each participant will have made or be able to do",
          "It is observable at the end of the session",
          "It is achievable by beginners in the time available",
          "The explanation shows how the outcome guides what to include and cut",
        ],
        explain: "A good outcome is single, observable and achievable, and it decides the scope of the workshop.",
      },
    ],
  },
};
