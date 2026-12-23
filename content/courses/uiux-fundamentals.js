export default {
  id: "uiux-fundamentals",
  version: 1,
  status: "published",
  title: "UI/UX Design Fundamentals",
  subtitle: "Design interfaces people can understand, use and access",
  summary:
    "Learn the core UX and UI practices: researching users, framing problems, structuring flows, visual and interaction design, accessibility and usability testing.",
  description: `Good design is not decoration. It is the work of finding out what people are trying to do, shaping an interface that helps them do it, and checking with real people that it works. This course teaches that work from the ground up.

You will start with the difference between UX (the whole experience) and UI (the screens and controls), then learn to research users without leading them, turn findings into clear problem statements, and structure content, flows and wireframes. Later modules cover visual hierarchy, typography, colour and contrast, interaction states, forms, Nielsen's 10 usability heuristics and the accessibility principles behind WCAG.

Every lesson uses concrete examples, many built around one running scenario: helping students book a library study room. You will practise with sorting, matching and ordering activities, critique described screens, and write accessible HTML for navigation and forms. The capstone asks you to design an accessible interface for a small real task and test it with at least three people.`,
  school: "creative",
  level: "beginner",
  audience: "Beginners who want to design digital products that real people can use, including developers who want stronger design judgement.",
  updated: "2026-12",
  tags: ["ux", "ui", "design", "user research", "usability", "accessibility", "wcag", "wireframes", "heuristics", "usability testing"],
  skills: [
    "Plan and run user interviews and observation without leading participants",
    "Write problem statements and measurable success criteria",
    "Structure navigation and user flows, and sketch low-fidelity wireframes",
    "Apply visual hierarchy, typography, spacing and colour with sufficient contrast",
    "Design interface states, forms and error messages that help people recover",
    "Evaluate interfaces with Nielsen's 10 usability heuristics",
    "Apply WCAG principles: contrast, keyboard access, focus, text alternatives",
    "Plan, run and synthesise a small usability test",
  ],
  objectives: [
    "Explain the difference between UX and UI, and why UX is more than visual polish",
    "Choose suitable research methods for a question and recognise their limits",
    "Turn research into personas or job stories, journey maps and focused problem statements",
    "Design information architecture, user flows and wireframes for a small task",
    "Make visual and interaction design decisions that communicate hierarchy, state and meaning",
    "Identify usability and accessibility problems using heuristics and WCAG criteria",
    "Run a usability test with real participants and turn findings into prioritised changes",
  ],
  prerequisites: {
    courses: [],
    knowledge: ["Comfortable using websites and apps", "Able to read short snippets of HTML (helpful but not required for most lessons)"],
  },
  resources: [
    { title: "10 Usability Heuristics for User Interface Design (Nielsen Norman Group)", url: "https://www.nngroup.com/articles/ten-usability-heuristics/", note: "The original source for the heuristics taught in module 4" },
    { title: "Introduction to Web Accessibility (W3C WAI)", url: "https://www.w3.org/WAI/fundamentals/accessibility-intro/", note: "Plain-language overview of what accessibility is and who it serves" },
    { title: "How to Meet WCAG (Quick Reference)", url: "https://www.w3.org/WAI/WCAG22/quickref/", note: "Every WCAG 2.2 success criterion with techniques" },
    { title: "Learn Accessibility (web.dev)", url: "https://web.dev/learn/accessibility", note: "A free course on accessible web design and development" },
    { title: "User research (GOV.UK Service Manual)", url: "https://www.gov.uk/service-manual/user-research", note: "Practical guidance on planning and running user research" },
  ],
  glossary: [
    { term: "UX (user experience)", definition: "The whole of a person's experience of using a product or service to reach a goal, including usefulness, ease, and what happens when things go wrong." },
    { term: "UI (user interface)", definition: "The parts of a product a person sees, hears and operates: screens, controls, text, layout and feedback." },
    { term: "Usability", definition: "How effectively, efficiently and satisfyingly specific users can reach specific goals in a specific context." },
    { term: "Accessibility", definition: "Designing so that people with disabilities can perceive, operate and understand a product, and so that it works with assistive technology." },
    { term: "Persona", definition: "A research-based description of a type of user, focused on goals, context and behaviour." },
    { term: "Job story", definition: "A statement of the progress someone wants to make: When [situation], I want to [motivation], so I can [outcome]." },
    { term: "Journey map", definition: "A visualisation of the stages a person goes through to reach a goal, with their actions, thoughts, feelings and pain points." },
    { term: "Information architecture (IA)", definition: "How content is organised, labelled and connected so that people can find what they need." },
    { term: "User flow", definition: "The sequence of screens, decisions and actions a person takes to complete one task." },
    { term: "Wireframe", definition: "A simplified layout of a screen that shows structure and content priority without final visual styling." },
    { term: "Visual hierarchy", definition: "The arrangement of size, weight, colour, position and space that tells people what to look at first." },
    { term: "Contrast ratio", definition: "A WCAG measure of the difference in relative luminance between two colours, from 1:1 to 21:1." },
    { term: "Design token", definition: "A named, reusable design decision, such as a colour or spacing value, stored in one place and used everywhere." },
    { term: "Signifier", definition: "A perceivable cue that shows people what action is possible and where to do it." },
    { term: "Microcopy", definition: "The small pieces of interface text, such as labels, button text, hints and error messages." },
    { term: "Heuristic evaluation", definition: "An inspection method in which evaluators check an interface against a set of usability principles." },
    { term: "WCAG", definition: "Web Content Accessibility Guidelines, the W3C standard for web accessibility, organised under four principles: perceivable, operable, understandable and robust." },
    { term: "Think-aloud protocol", definition: "A testing technique in which participants say what they are thinking while they use the interface." },
    { term: "Usability test", definition: "A session in which a representative user attempts realistic tasks while a facilitator observes, to find where the design causes difficulty." },
  ],
  modules: [
    {
      id: "ux-foundations",
      title: "Foundations: UX, UI and understanding users",
      summary: "What UX and UI are, how to learn from users without leading them, and how to turn what you learn into personas, job stories and journey maps.",
      lessons: [
        {
          id: "what-ux-and-ui-are",
          title: "What UX and UI are (and aren't)",
          objectives: [
            "Distinguish UX from UI with concrete examples",
            "Explain why UX is not just making something look good",
            "Describe the main stages of an iterative design process",
          ],
          body: `Imagine two booking pages for library study rooms. The first is beautiful: large photos of each room, a soft colour palette and elegant type. But it makes you choose a room before it shows you which times are free, so you pick a room, find it fully booked, go back and try again. The second is plain grey text, but it asks "When do you need a room?" first and then lists only the rooms that are free at that time. Most students would book faster, and with less frustration, on the plain page.

That gap between how something *looks* and how well it *works for people* is the heart of this course.

## Two words that get blurred

**UX** stands for *user experience*. It is the whole of a person's experience of using a product or service to get something done. It includes whether the product is useful at all, whether people can find what they need, how long things take, how it feels to make a mistake, and what happens outside the screen, such as a confirmation email or arriving at a room that turns out to be locked.

**UI** stands for *user interface*. It is the part of the product people see, hear and operate: screens, buttons, menus, text, layout, colour and the feedback that appears when they act.

A train journey is a useful comparison. The UI is the ticket machine screen and the platform signs. The UX is the whole trip: working out which ticket to buy, finding the platform, coping with a delay and getting a refund. A gorgeous ticket machine does not rescue a journey with confusing fares.

:::warning Misconception: "UX is just making it pretty"
Visual design is part of UX, and an important part, because it directs attention and signals what can be done. But a product can look polished and still fail people: it can solve the wrong problem, hide key information or punish small mistakes. The plain booking page above has better UX than the beautiful one. Good UX work starts with what people need and checks the result with them.
:::

## What UX work actually involves

UX is a set of activities rather than one job title. On a small team, one person may do all of them:

- **Research:** learning who the users are, what they are trying to do and what gets in their way.
- **Defining the problem:** deciding which problem to solve and how you will know you solved it.
- **Structure:** organising content and navigation (information architecture) and mapping the steps of each task (user flows).
- **Interaction design:** deciding how controls behave, what feedback people get and how errors are handled.
- **Visual design:** using hierarchy, type, spacing and colour so the interface is clear and consistent.
- **Testing:** watching real people try the design and finding where it fails them.

The UK Design Council describes this kind of work as a "double diamond": first you *discover* and *define* (widening out to understand the problem, then narrowing to a clear problem statement), then you *develop* and *deliver* (widening out to explore solutions, then narrowing to one you have tested). The shape is a reminder that you explore before you commit, twice.

## Usability, usefulness and accessibility

Three qualities come up throughout this course:

1. **Usefulness:** does it help with something people actually need to do?
2. **Usability:** can the intended people reach their goal effectively, efficiently and with satisfaction? The international standard ISO 9241-11 frames usability in exactly those terms, always for *specified users, goals and context*. A booking form can be very usable for a student on a laptop and hard to use for the same student on a phone in a noisy corridor.
3. **Accessibility:** can disabled people perceive, operate and understand it, including people who use screen readers, keyboards or magnification? Accessibility is part of usability, not an optional extra.

## You are not your user

The most common trap for new designers is assuming that because something is obvious to you, it is obvious to everyone. You built it, so you know where everything is and what every label means. Your users don't. That is why design is *iterative*: you make your best attempt, test it with real people, learn where it fails and improve it. Each loop replaces an assumption with evidence.`,
          keyTerms: [
            { term: "User experience (UX)", definition: "The whole of a person's experience of using a product or service to reach a goal." },
            { term: "User interface (UI)", definition: "The screens, controls, text and feedback a person sees and operates." },
            { term: "Iterative design", definition: "Designing in repeated cycles of making, testing with users and improving." },
          ],
          exercise: {
            type: "order",
            title: "Order the design process",
            prompt: "A team is improving the library study-room booking service. Put their work into a sensible first-pass order. (Real projects loop back, but each step depends on the one before it.)",
            items: [
              "Interview and observe students who book rooms",
              "Write a problem statement and success measures",
              "Map the booking flow and sketch low-fidelity wireframes",
              "Build a clickable prototype of the most promising design",
              "Run a usability test with representative students",
              "Revise the design based on what the test revealed",
            ],
            explain:
              "Research comes first because it tells you which problem is worth solving. The problem statement guides the structure and sketches, a prototype makes the idea testable, testing produces evidence, and the evidence drives the revision. After revising, you would test again.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A café's ordering app has a striking new visual design. Since launch, customers frequently order the wrong size because the size picker appears only after they tap \"Pay\", and many don't notice it.",
              prompt: "How would you best describe this problem?",
              options: [
                "A UX problem: the step order causes mistakes, whatever the styling",
                "A purely visual problem: the size picker needs a brighter, bolder colour",
                "A content problem: the menu needs a note reminding customers to pick a size",
                "A UI-only problem that research could not have revealed",
              ],
              answer: 0,
              feedback: [
                "Correct: the flow asks for a key decision at the wrong moment. That is an experience problem that styling alone won't fix.",
                "A brighter picker might help a little, but the root cause is that size is chosen after people think they have finished.",
                "A note asks customers to make up for a badly timed step, and many won't read it. Asking for the size earlier removes the problem.",
                "Watching a handful of customers order would reveal this quickly. Observation is exactly how such problems are found.",
              ],
              explain: "When many people make the same mistake, look at the design of the task. Here the flow order, not the colour, causes the errors.",
            },
            {
              type: "single",
              prompt: "Which statement best captures the relationship between UX and UI?",
              options: [
                "UI is one part of UX, which also covers usefulness, flow and content",
                "They are two names for the same thing, used by different kinds of companies",
                "UX is about colours and fonts, while UI is about research and user interviews",
                "UX only matters at large companies that can afford a dedicated UX research team",
              ],
              answer: 0,
              feedback: [
                "Correct: the interface is part of the experience, but the experience is wider, including what happens beyond the screen.",
                "They overlap but are not the same. A product can have a polished UI and a poor overall experience.",
                "This reverses the terms. Colours and fonts are UI decisions; research is a UX activity.",
                "Every product has a user experience, whether or not anyone designs it deliberately.",
              ],
              explain: "UX is the whole experience of reaching a goal. UI is the part people see and operate, which shapes the experience but does not define all of it.",
            },
          ],
          takeaways: [
            "UX is the whole experience of reaching a goal; UI is the screens and controls people use along the way.",
            "Good looks cannot rescue a product that solves the wrong problem or causes mistakes.",
            "Design is iterative: replace assumptions with evidence by testing with real people.",
          ],
        },
        {
          id: "user-research-methods",
          title: "Learning from users: interviews, observation and surveys",
          objectives: [
            "Choose between interviews, observation and surveys for a research question",
            "Explain the main limits of each method",
            "Rewrite leading questions as neutral, open questions",
          ],
          body: `User research is how you replace "I think students want…" with "We watched eight students book rooms, and six of them…". It does not need a big budget. It needs a clear question, the right method and care not to steer people towards the answer you hoped for.

## Start with a research question

Before choosing a method, write down what you need to learn. "Find out about students" is too vague. "How do students currently decide when and where to study in a group?" is a question you can design research around. The question decides the method.

A useful split:

- **Qualitative** questions ask *why* and *how*. They need depth from a small number of people.
- **Quantitative** questions ask *how many* and *how often*. They need answers from enough people to count.

## Interviews

In a **semi-structured interview** you have a list of topics and open questions, but you follow up on what the person says. Interviews are good for understanding goals, motivations, context and the language people use.

The most useful questions ask about **specific past behaviour**: "Tell me about the last time you needed a quiet place to study with your group." People are poor at predicting their own future behaviour, so "Would you use an app that books rooms?" produces polite, unreliable yeses.

**Limits:** people forget details, tidy up their stories and say what they think you want to hear. Interviews tell you what people *say*, which is not always what they *do*.

## Observation

In **observation** (often called *contextual inquiry* when you combine watching with questions), you watch people do real tasks in their real setting: a student trying to book a room on their phone between lectures, or a librarian handling a double booking at the desk. You see the workarounds nobody mentions in interviews, like the sticky note on the monitor with the room codes, or the group chat used to agree times before anyone opens the booking system.

**Limits:** observation takes time, you can only watch a few people, and being watched can change behaviour.

## Surveys

A **survey** asks many people the same questions. It is good for measuring how common something is ("What share of bookings are made on phones?") and for comparing groups.

**Limits:** surveys are weak at explaining *why*. Every answer is self-reported. Who chooses to respond can skew the results: a survey linked from the booking page only reaches people who already found it. Wording shapes answers, and you cannot ask a follow-up question when someone misunderstands.

| Method | Best for | Main limits |
|---|---|---|
| Interview | Goals, motivations, language, past experiences | Self-reported; memory and politeness distort |
| Observation | Real behaviour, context, workarounds | Slow; small numbers; observer effect |
| Survey | How common something is, across many people | Shallow on "why"; wording and sample bias |

Other sources, such as analytics (records of what people click and where they leave), tell you *what* happened at scale but not *why*. Methods work best in combination: observation reveals a problem, a survey shows how widespread it is.

## Avoiding leading questions

A **leading question** suggests its own answer. It produces data that confirms your assumptions instead of testing them.

| Leading | Neutral |
|---|---|
| "Don't you find the booking page confusing?" | "Walk me through how you booked a room last time." |
| "How much would a booking reminder help you?" | "Tell me about a time a booking slipped your mind, if that has happened." |
| "Was it easy and quick to find a room?" | "How did finding a room go?" |

The third leading example is also **double-barrelled**: it asks about two things at once, so a "yes" tells you nothing about either.

:::tip Let silence work
After someone answers, wait a few seconds before speaking. People often fill the silence with the most useful detail. If you need to prompt, use neutral follow-ups: "Tell me more about that" or "What happened next?"
:::

:::warning Misconception: "Just ask users what they want"
Asking people to design the solution ("Should the button be blue?") rarely helps. They are experts in their own goals and problems, not in interface design. Ask about what they do and what gets in their way, and use that to design and test solutions yourself.
:::

## Respect for participants

Explain why you are doing research, ask for informed consent before recording, store notes securely, and remove names from anything you share. Treat people's time and information with care. Doing so is right, and it also makes people more willing to talk to you honestly.`,
          keyTerms: [
            { term: "Qualitative research", definition: "Research that explores why and how, in depth, usually with a small number of people." },
            { term: "Quantitative research", definition: "Research that measures how many or how often, using enough responses to count reliably." },
            { term: "Leading question", definition: "A question that suggests the answer the asker expects." },
            { term: "Contextual inquiry", definition: "Observing and talking with people while they do real tasks in their own setting." },
          ],
          exercise: {
            type: "classify",
            title: "Match the method to the question",
            prompt: "For each research question about the library booking service, choose the method that fits it best.",
            categories: ["Interview", "Observation", "Survey"],
            items: [
              { text: "Why do some groups avoid booking and just look for an empty room instead?", category: "Interview" },
              { text: "What words do students use when they talk about study spaces?", category: "Interview" },
              { text: "What do students actually do, step by step, when booking on a phone between lectures?", category: "Observation" },
              { text: "What workarounds do library staff use when two groups turn up for the same room?", category: "Observation" },
              { text: "Roughly what share of students across the university have ever booked a room?", category: "Survey" },
              { text: "Do first-year and final-year students differ in how often they book rooms?", category: "Survey" },
            ],
            explain:
              "\"Why\" questions and questions about language need the depth of conversation. Questions about what people actually do, especially routines and workarounds, need observation, because people often don't notice or mention them. Questions about how common something is across a large population need enough responses to count, which suits a survey.",
          },
          check: [
            {
              type: "multi",
              prompt: "Which of these interview questions are leading or double-barrelled? Select all that apply.",
              options: [
                "\"Wouldn't it be better if you could book from your phone?\"",
                "\"Was booking quick and easy?\"",
                "\"Tell me about the last time you booked a study room.\"",
                "\"What happened after you chose a time?\"",
              ],
              answers: [0, 1],
              feedback: [
                "Yes: it signals the answer you want and asks about a hypothetical, not real behaviour.",
                "Yes: it asks about two things at once, and the words \"quick and easy\" suggest a positive answer.",
                "No: this is open and asks about specific past behaviour, which is what you want.",
                "No: this is a neutral follow-up that invites the person to continue their story.",
              ],
              explain: "Good interview questions are open, neutral and about specific past behaviour. Questions that suggest an answer or combine two topics produce unreliable data.",
            },
            {
              type: "single",
              prompt: "A survey finds that 80% of respondents say they \"always\" read booking confirmation emails. Why should you be cautious about this result?",
              options: [
                "It is self-reported, and people who answer may differ from those who don't",
                "A sample of survey answers can't say anything about all users, however many reply",
                "Respondents tend to under-report how often they read emails",
                "Confirmation emails are a UI problem, not a UX problem",
              ],
              answer: 0,
              feedback: [
                "Correct: people describe their ideal behaviour, and respondents may be the most engaged users.",
                "Surveys are good at estimating how common something is from a sample; the concern here is self-report and who chose to answer.",
                "People tend to over-report ideal behaviour, not under-report it. The concern is self-report and who chose to answer.",
                "Emails sent after a booking are part of the experience, so they are a UX concern.",
              ],
              explain: "Surveys measure what people say about themselves, from the people who chose to answer. Check important claims against behaviour, such as email open data or observation.",
            },
          ],
          takeaways: [
            "Start with a clear research question; it decides the method.",
            "Interviews reveal why, observation reveals what people really do, surveys reveal how common something is; each has limits.",
            "Ask open, neutral questions about specific past behaviour, never about hypothetical futures or with the answer built in.",
          ],
          resources: [
            { title: "User research (GOV.UK Service Manual)", url: "https://www.gov.uk/service-manual/user-research", note: "How UK government teams plan and run user research" },
          ],
        },
        {
          id: "personas-jobs-journeys",
          title: "Making sense of research: personas, jobs and journeys",
          objectives: [
            "Describe what makes a persona useful rather than decorative",
            "Write a job story and explain when it is more useful than a persona",
            "Read and build a simple journey map, and tell it apart from a user flow",
          ],
          body: `After a round of research you have pages of notes, quotes and observations. Raw notes are hard to design from. Personas, job stories and journey maps are three ways of turning them into something a team can share and act on. Each is only as good as the research behind it.

## Personas

A **persona** is a short description of a type of user, built from patterns you saw in research. The idea was popularised by Alan Cooper in the late 1990s as a way to keep teams designing for specific people rather than for "the user", who conveniently agrees with whatever the team already wanted.

A useful persona focuses on what affects design decisions:

- **Goals:** what they are trying to achieve ("Find a room where my group can rehearse a presentation").
- **Context:** where, when and on what device ("Books on a phone, usually between lectures, often with poor signal").
- **Behaviours and frustrations:** what they do now and what goes wrong ("Gives up after two attempts and looks for an empty room instead").

:::warning Misconception: a persona is a character sketch
Many personas are written in a workshop with a stock photo, an age, a favourite coffee and a list of hobbies, and no research at all. Details like these feel vivid but rarely change a design decision, and invented details can mislead the team. If you can't point to the research behind a line in a persona, remove the line or mark it clearly as an assumption to test.
:::

## Jobs to be done

**Jobs to be done** (JTBD), an approach associated with Clayton Christensen's work on innovation, focuses on the *progress* someone is trying to make in a particular situation, rather than on who they are. A common way to write one is a **job story**:

> When I find out my group has a presentation tomorrow, I want to secure a room near the lecture theatre for an hour, so I can rehearse without being interrupted.

The three parts are the *situation* (when), the *motivation* (I want to) and the *expected outcome* (so I can). The situation matters most: the same student has very different needs when booking a week ahead for revision than when looking for a room in the next ten minutes.

**Personas or job stories?** They are not rivals. Personas help a team remember that users differ in context and ability. Job stories are often sharper for design decisions because they describe a moment and a goal. Many teams use a few research-based personas and write job stories for the key situations.

## Journey maps

A **journey map** shows the stages someone goes through to reach a goal, across time and channels, with what they do, think and feel at each stage. Here is a simplified current-state map for one student:

| Stage | Realise need | Find a room | Book | Arrive | Use the room |
|---|---|---|---|---|---|
| Actions | Group chat agrees to meet | Searches library website | Tries three rooms, all full | Walks to the third floor | Finds the screen cable missing |
| Thoughts | "We need somewhere quiet" | "Where is the booking page?" | "Why can't I see free times first?" | "Which room is 3.14?" | "Should we report this?" |
| Feeling | Neutral | Mildly frustrated | Frustrated | Unsure | Annoyed |
| Opportunity | | Link to booking from the library home page | Show availability before room choice | Add a floor map to the confirmation | Let people report problems from the booking |

The rows can change. Common ones are actions, thoughts, feelings, pain points and opportunities. The stages before and after the screen ("Arrive", "Use the room") often hold problems that a screen-only view misses.

**Current-state** maps show how things work today, based on research. **Future-state** maps show the experience you intend to create.

:::note Journey map or user flow?
They are easy to confuse. A **user flow** (module 2) shows the steps and decisions through the *interface* for one task. A **journey map** shows the *whole experience*, including offline moments and emotions. Use the journey map to find where the biggest problems are, and a flow to design the screens that fix one of them.
:::

## Keep the evidence visible

Whatever artefact you make, link it back to its source: "Five of eight participants mentioned…". That keeps the team honest and makes it easy to update the artefact when new research contradicts it.`,
          keyTerms: [
            { term: "Persona", definition: "A research-based description of a type of user, focused on goals, context and behaviour." },
            { term: "Job story", definition: "When [situation], I want to [motivation], so I can [expected outcome]." },
            { term: "Journey map", definition: "A visual of the stages a person goes through to reach a goal, with actions, thoughts, feelings and opportunities." },
          ],
          exercise: {
            type: "reflect",
            title: "Write a job story and a mini journey map",
            prompt: `Think of a task you or someone you know did recently that involved a booking: a medical appointment, a haircut, a sports court or a library room.

1. Write one **job story** for it, using the format "When…, I want to…, so I can…".
2. Sketch a **current-state journey map** with four to six stages. For each stage, note one action, one thought and one feeling.
3. Mark the stage with the worst experience and write one opportunity to improve it.`,
            guidance: `A strong answer:

- Has a job story with a specific **situation** (not just "When I need an appointment" but "When my tooth starts hurting on a Friday afternoon"), a real motivation and an outcome that matters to the person.
- Includes stages **before and after** the screen, such as deciding to book, travelling there or getting a reminder.
- Records thoughts in the person's own words and feelings honestly, including neutral ones.
- Chooses the worst stage based on what happened, not on what is easiest to fix, and states an opportunity as a need ("Know before travelling whether…") rather than jumping straight to a feature.
- Notes which parts are memory or assumption, and which you would check with research.`,
          },
          check: [
            {
              type: "single",
              prompt: "Which line in a persona is most likely to influence a design decision for a booking app?",
              options: [
                "\"Usually books on a phone between lectures, often with weak signal\"",
                "\"Says she would definitely use a feature that books rooms automatically\"",
                "\"Is a 20-year-old history student who lives in a shared flat in Leeds\"",
                "\"Describes herself as good with technology\"",
              ],
              answer: 0,
              feedback: [
                "Correct: device, timing and connection quality directly affect layout, page weight and flow design.",
                "This is a prediction about a hypothetical feature, and people are poor predictors of their own future use. It isn't observed behaviour.",
                "Demographics can matter in some contexts, but on their own they say little about how someone books a room.",
                "This is a vague self-rating. It doesn't tell you what she does when she books, or what gets in her way.",
              ],
              explain: "Useful persona content describes goals, context and behaviour, the things that change what you design.",
            },
            {
              type: "fill",
              prompt: "A job story has three parts: \"When [situation], I want to [motivation], so I can [____].\" (one or two words)",
              accept: ["outcome", "expected outcome", "an outcome", "the outcome", "result", "goal"],
              explain: "The final part describes the expected outcome: the progress the person wants to make, which is how you judge whether a design helped.",
            },
          ],
          takeaways: [
            "Personas are useful only when they describe research-based goals, context and behaviour.",
            "Job stories capture a situation, a motivation and an expected outcome, which makes them sharp for design decisions.",
            "Journey maps show the whole experience, including offline stages; user flows show steps through the interface.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "You are interviewing students about the library booking service. Your colleague's draft question list starts with: \"How much would you love a feature that books your usual room automatically every week?\"",
            prompt: "What is the best replacement for this question?",
            options: [
              "\"Tell me about the last few times you booked a room. What was similar each time?\"",
              "\"Would you use automatic weekly booking? Yes or no?\"",
              "\"On a scale of 1 to 10, how much would automatic booking help?\"",
              "Keep it: strong enthusiasm from many students is a useful signal for prioritising features",
            ],
            answer: 0,
            feedback: [
              "Correct: it asks about real past behaviour, which may reveal whether repeat bookings are common, without suggesting a solution.",
              "Still hypothetical and still about your proposed feature. People are poor predictors of their own future use.",
              "A rating scale doesn't remove the bias: it still asks people to imagine a feature you suggested.",
              "The original question signals the answer you want (\"love\"), so the enthusiasm it produces is unreliable, however many students give it.",
            ],
            explain: "Ask about specific past behaviour and let the need emerge. If many students book the same slot weekly, that is evidence for the feature.",
          },
          {
            type: "single",
            prompt: "You need to know how many of the university's 20,000 students have ever used the booking system. Which method fits best?",
            options: [
              "The system's own usage records, with a survey only to fill any gaps",
              "Five in-depth interviews, because five users reveal most of what you need",
              "A day of observation at the library desk, counting who makes bookings",
              "A journey mapping workshop with library staff and student representatives",
            ],
            answer: 0,
            feedback: [
              "Correct: the system already records who has booked, so it counts everyone without relying on memory or on who chooses to reply.",
              "The \"five users\" idea is about finding usability problems in small test rounds, not about counting how common something is across 20,000 people.",
              "Observation shows behaviour in detail but only for the few people you watch.",
              "A journey map organises research you already have; it doesn't measure how common something is.",
            ],
            explain: "Quantitative questions need methods that produce countable data from enough people.",
          },
          {
            type: "multi",
            prompt: "Which of these are genuine limits of user interviews? Select all that apply.",
            options: [
              "People may describe what they think you want to hear",
              "Interviews can't reveal people's goals or motivations",
              "What people say they do can differ from what they actually do",
              "Open questions make the answers impossible to compare, so they are unusable",
            ],
            answers: [0,2],
            feedback: [
              "Yes: politeness and social desirability shape answers.",
              "No: goals, motivations and the words people use are exactly what interviews are good at uncovering.",
              "Yes: this say–do gap is why observation is a valuable complement.",
              "No: open answers take more work to analyse, but grouping them into themes is a normal, useful part of research.",
            ],
            explain: "Interviews are valuable for goals, motivations and language, but they are self-reported. Combine them with observation or behavioural data when decisions depend on what people actually do.",
          },
          {
            type: "single",
            prompt: "What is the key difference between a journey map and a user flow?",
            options: [
              "A journey map spans the whole experience; a user flow covers one task's screens",
              "A journey map is written for developers to build from; a user flow is for the designers",
              "They are the same artefact, called different names by different teams and companies",
              "A user flow is always drawn before any research happens; a journey map comes after it",
            ],
            answer: 0,
            feedback: [
              "Correct: they differ in scope. Journey maps include offline stages and feelings and find where problems are; flows show the steps and decisions through the interface for one task.",
              "Both are shared team artefacts. Their difference is scope, not audience.",
              "They are related but distinct: one is broad and emotional, the other is narrow and step-by-step.",
              "Flows should be informed by research, just like journey maps.",
            ],
            explain: "Journey maps are broad and include offline moments and emotions; user flows are narrow and describe interface steps for a single task.",
          },
          {
            type: "order",
            prompt: "Put these steps for a small round of interviews into a sensible order.",
            items: [
              "Write the research question you need to answer",
              "Recruit participants who match the people you design for",
              "Explain the purpose and get informed consent",
              "Ask open questions about specific past experiences",
              "Look for patterns across all the sessions",
            ],
            explain: "The research question shapes who you recruit and what you ask. Consent comes before any questions or recording. Patterns only appear when you compare several sessions.",
          },
          {
            type: "short",
            prompt: "A teammate says, \"Our app looks great, so the UX is fine.\" In two or three sentences, explain why this is not a safe conclusion.",
            modelAnswer:
              "Looking good is about the visual interface, which is only one part of UX. The experience also depends on whether the product solves a real need, whether people can complete tasks without mistakes, and what happens beyond the screen. The only way to know is to observe or test with real users.",
            keyPoints: [
              "Visual design is only part of UX",
              "UX includes usefulness, task completion and errors, and offline moments",
              "Evidence from real users, not appearance, shows whether UX is good",
            ],
          },
        ],
      },
    },
    {
      id: "define-and-structure",
      title: "Defining the problem and structuring the experience",
      summary: "Frame the right problem, decide how to measure success and what to do first, then organise content, navigation, flows and wireframes.",
      lessons: [
        {
          id: "problem-statements-metrics",
          title: "Problem statements, success metrics and priorities",
          objectives: [
            "Write a problem statement that describes a need without prescribing a solution",
            "Choose success metrics that reflect user outcomes rather than activity",
            "Prioritise problems and ideas using impact, effort and severity",
          ],
          body: `Research gives you more problems than you can solve. Before designing anything, you need to decide which problem you are solving, how you will know you have solved it and what to do first. Skipping this step is how teams end up building a well-designed answer to the wrong question.

## Problem statements

A **problem statement** describes who has a problem, what they need and why it matters, based on evidence. One common shape is:

> **[User]** needs a way to **[need]** because **[insight from research]**.

For the library service:

> Students booking at short notice need a way to see which rooms are free right now, because six of eight students we observed gave up after picking a room that turned out to be fully booked.

Notice what it does *not* say. It does not say "Students need a mobile app" or "We need a calendar widget". Those are **solutions in disguise**: they lock in an answer before you have explored options. A solution-shaped statement makes it hard to notice that the real fix might be a simpler change, such as showing availability on the existing page.

A good problem statement is:

- **Specific** about who and when ("at short notice", not "users").
- **Grounded** in evidence you can point to.
- **Solution-neutral**, so several designs could answer it.
- **Small enough** to act on. "Improve the library" is a mission, not a problem statement.

Teams often turn the statement into a question to start idea generation: "How might we help students find a free room in under a minute?"

## Success metrics

A **success metric** is the measurement that will tell you whether the change worked. Choose it *before* you design, so you can't unconsciously pick whatever number happens to look good afterwards.

Useful metrics describe **what users achieve**:

- **Task success rate:** the share of people who complete the task (for example, book a suitable room).
- **Time on task:** how long completion takes. For a booking task, *less* is better.
- **Error rate:** how often people make mistakes, such as booking the wrong day.
- **Satisfaction:** how people rate the experience after a task.
- **Outcome measures:** effects in the real world, such as the share of booked rooms that are actually used, or fewer double bookings reported at the desk.

Record a **baseline** (today's figure) so you can compare. "Raise first-attempt booking success from roughly half of observed attempts to most of them" is checkable; "make booking better" is not.

:::warning Misconception: more activity means more success
Page views, clicks and time spent in the app are easy to count and often go *up* when a design gets *worse*. If students need four page views and three minutes to book a room that should take one view and thirty seconds, the "engagement" numbers look great while the experience is poor. Metrics like these are sometimes called vanity metrics. Ask whether a higher number really means the user is better off.
:::

## Prioritisation

You will have more problems and ideas than time. Three simple tools help:

**Impact and effort.** Place each idea on a two-by-two grid: high or low impact for users, high or low effort to build. Start with high-impact, low-effort ideas ("quick wins"), plan the high-impact, high-effort ones, and question the rest.

**Severity and frequency.** For problems found in research, ask how bad the problem is when it happens (does it block the task, or just slow it down?) and how many people hit it. A problem that blocks most users comes before a cosmetic issue that annoys a few.

**MoSCoW.** Sort requirements into **M**ust have, **S**hould have, **C**ould have and **W**on't have this time. The last category is the most valuable, because it records what you have deliberately left out.

For the booking service, a prioritised list might look like this:

| Idea | Impact | Effort | Decision |
|---|---|---|---|
| Show availability before room choice | High | Medium | Must |
| Add a floor map link to the confirmation | Medium | Low | Should |
| Weekly repeat bookings | Unknown | High | Won't this time; research first |

"Unknown" impact is an honest answer. It means more research is needed, not that the idea is bad.`,
          keyTerms: [
            { term: "Problem statement", definition: "A short, evidence-based description of who has a problem, what they need and why, without prescribing a solution." },
            { term: "Success metric", definition: "A measurement, chosen in advance, that shows whether a design change achieved its goal." },
            { term: "Baseline", definition: "The value of a metric before a change, used for comparison." },
            { term: "MoSCoW", definition: "A prioritisation method: Must have, Should have, Could have, Won't have this time." },
          ],
          exercise: {
            type: "classify",
            title: "Problem or solution in disguise?",
            prompt: "Sort each statement: is it a well-framed problem, or a solution pretending to be a problem?",
            categories: ["Well-framed problem", "Solution in disguise"],
            items: [
              { text: "Students booking at short notice can't tell which rooms are free until after they choose one", category: "Well-framed problem" },
              { text: "Groups often arrive at booked rooms and can't find them, because room numbers don't match the floor signs", category: "Well-framed problem" },
              { text: "Screen-reader users can't reach the time picker, so they phone the desk to book", category: "Well-framed problem" },
              { text: "Students need a mobile app for booking rooms", category: "Solution in disguise" },
              { text: "The booking page needs a drag-and-drop calendar", category: "Solution in disguise" },
              { text: "We should add push notifications to the booking system", category: "Solution in disguise" },
            ],
            explain:
              "Well-framed problems describe who struggles, with what, and often why, so many designs could answer them. The others name a specific feature or technology, which skips the question of what need it serves. A mobile app might be a fine answer, but only to a problem you have stated first.",
          },
          check: [
            {
              type: "single",
              prompt: "After a redesign of a checkout flow, average time on the checkout page rises from 40 to 90 seconds. What is the most reasonable interpretation?",
              options: [
                "Probably a warning sign: people are likely taking longer to finish",
                "It is a success: people are more engaged and reading the order summary more carefully",
                "It mainly reflects slower page loading after the redesign",
                "It proves the new design has more content",
              ],
              answer: 0,
              feedback: [
                "Correct: for a task like checkout, longer usually means harder. Check task success and watch some sessions to confirm.",
                "Engagement is not the goal of a checkout. People want to finish quickly and correctly, so more time is more likely a sign of difficulty.",
                "Slower loading might add a second or two, not fifty. A rise this large points to people taking longer to finish; check task success and watch sessions.",
                "Extra time could have many causes. You'd need observation to know which.",
              ],
              explain: "Whether a metric going up is good depends on the user's goal. For efficient tasks, time on task should fall.",
            },
          ],
          takeaways: [
            "A good problem statement is specific, grounded in evidence and leaves room for several solutions.",
            "Choose success metrics before designing, record a baseline, and prefer measures of what users achieve.",
            "Prioritise by impact, effort, severity and frequency, and write down what you won't do this time.",
          ],
        },
        {
          id: "information-architecture",
          title: "Information architecture and navigation",
          objectives: [
            "Explain what information architecture covers and why it should follow users' mental models",
            "Choose between open card sorting, closed card sorting and tree testing",
            "Write accessible navigation markup with a labelled nav landmark and a current-page indicator",
          ],
          body: `If people can't find something, it may as well not exist. **Information architecture** (IA) is the practice of organising, labelling and connecting content so people can find what they need and understand where they are. It covers four things: how content is **grouped**, what the groups are **called**, how people **move** between them (navigation), and how they **search**.

## Organise by users' mental models

A **mental model** is a person's internal picture of how something is organised or works. Good IA matches the mental model of the people using it.

:::warning Misconception: mirror the organisation chart
Many websites are structured around internal departments: "Facilities", "Academic Services", "Estates". Users don't know or care which department runs room bookings. They look for "Book a study room". Structuring navigation around your organisation forces users to learn your internal structure before they can do anything.
:::

Labels matter as much as groups. Use the words your users used in research. "Space reservation system" is the name of the software. "Book a study room" is what students are trying to do.

## Card sorting: learning how people group things

In a **card sort**, participants arrange topics, each written on a card, into groups that make sense to them.

- **Open card sort:** participants create and name their own groups. Use it early, to discover how people think about the content and what they call things.
- **Closed card sort:** you provide the group names and participants place cards into them. Use it to check whether a proposed set of categories makes sense.
- **Hybrid:** participants use your groups but may add new ones.

Look for patterns across participants rather than following any one person. If most participants put "Book a study room" and "Opening hours" together under something like "Visiting the library", that grouping is worth trying.

## Tree testing: checking that people can find things

Card sorting helps you *generate* a structure. **Tree testing** helps you *evaluate* one. Participants see only a text version of your menu hierarchy, with no visual design, and are asked to find where they would go to complete a task ("Where would you book a room for your group tomorrow?"). You measure whether they end up in the right place and how directly they get there. Because there is no visual design, failures point clearly at the structure and labels.

## Navigation patterns

- **Global navigation** appears on every page and leads to the main sections. Keep it short, with distinct labels that don't overlap.
- **Local navigation** shows the pages within the current section.
- **Breadcrumbs** show where the current page sits in the hierarchy ("Library > Study spaces > Book a room").
- **Search** helps people who know what they want, but it is not a substitute for a clear structure.

Avoid vague catch-all labels like "Resources" or "More". They become a home for everything that didn't fit, and people have to open them to find out what's inside.

## Navigation that works for everyone

Navigation must work for people using keyboards and screen readers. A screen reader is software that reads the interface aloud or outputs it to a braille display; its users often jump between page regions called **landmarks**. Native HTML elements give you most of this for free:

\`\`\`html
<a href="#main" class="skip-link">Skip to main content</a>
<nav aria-label="Main">
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/study-spaces" aria-current="page">Study spaces</a></li>
    <li><a href="/opening-hours">Opening hours</a></li>
  </ul>
</nav>
<main id="main">
  ...
</main>
\`\`\`

Line by line:

- The **skip link** lets keyboard users jump past the navigation straight to the content instead of tabbing through every link on every page.
- \`<nav>\` creates a navigation landmark. The \`aria-label\` names it, which matters when a page has more than one \`nav\`.
- A **list** of links tells screen-reader users how many items there are.
- \`aria-current="page"\` tells assistive technology which link is the current page. Visually, you should also mark it with more than colour alone, such as an underline or a bar.
- Real \`<a href>\` links work with the keyboard, can be opened in a new tab, and are announced as links. A \`<span>\` with a click handler does none of that.`,
          keyTerms: [
            { term: "Information architecture (IA)", definition: "How content is grouped, labelled, navigated and searched." },
            { term: "Mental model", definition: "A person's internal picture of how something is organised or works." },
            { term: "Card sorting", definition: "A method in which participants group topics on cards, revealing how they expect content to be organised." },
            { term: "Tree testing", definition: "A method that tests whether people can find items in a text-only version of a site's hierarchy." },
            { term: "Landmark", definition: "A page region, such as navigation or main content, that assistive technology can list and jump to." },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Make the library navigation accessible",
            prompt: `The library site's navigation was built from clickable \`<span>\` elements. They can't be reached with a keyboard and aren't announced as links.

Rewrite it so that:

- There is a skip link with \`href="#main"\` before the navigation.
- The navigation is a \`<nav>\` with a non-empty \`aria-label\`.
- The four items (Home, Book a room, Opening hours, Contact) are \`<a href>\` links inside a \`<ul>\` list.
- The current page, **Book a room**, has \`aria-current="page"\`.
- No element uses an \`onclick\` attribute.
- The page content is in a \`<main id="main">\` element.`,
            starter: `<div class="nav">
  <span onclick="location.href='/'">Home</span>
  <span class="active" onclick="location.href='/book'">Book a room</span>
  <span onclick="location.href='/hours'">Opening hours</span>
  <span onclick="location.href='/contact'">Contact</span>
</div>
<div class="content">
  <h1>Book a study room</h1>
  <p>Choose a date and time to see which rooms are free.</p>
</div>`,
            solution: `<a href="#main" class="skip-link">Skip to main content</a>
<nav aria-label="Main">
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/book" aria-current="page">Book a room</a></li>
    <li><a href="/hours">Opening hours</a></li>
    <li><a href="/contact">Contact</a></li>
  </ul>
</nav>
<main id="main">
  <h1>Book a study room</h1>
  <p>Choose a date and time to see which rooms are free.</p>
</main>`,
            checks: [
              { description: "A skip link points to #main", selector: "a[href='#main']" },
              { description: "The navigation is a nav element with a non-empty aria-label", selector: "nav", attr: { name: "aria-label", nonEmpty: true } },
              { description: "The nav contains a list with at least four links", selector: "nav ul li a[href]", min: 4 },
              { description: "Book a room is a link inside the nav", selector: "nav a[href]", text: "Book a room" },
              { description: "Exactly one link is marked aria-current=\"page\"", selector: "[aria-current='page']", min: 1, max: 1 },
              { description: "The current-page link is Book a room", selector: "a[aria-current='page']", text: "Book a room" },
              { description: "No element uses an onclick attribute", selector: "[onclick]", min: 0, max: 0 },
              { description: "The content is in a main element with id main", selector: "main#main" },
            ],
            hints: [
              "Replace each <span> with <li><a href=\"...\">...</a></li> inside a <ul>.",
              "Wrap the list in <nav aria-label=\"Main\">.",
              "Put aria-current=\"page\" on the Book a room link only, and change the content div to <main id=\"main\">.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Your team has drafted a new menu structure for the library website. Before building it, you want to check whether students can find \"how to book a room for tomorrow\" and \"where to return a laptop\" using only the structure and labels.",
              prompt: "Which method fits best?",
              options: ["Tree testing", "Open card sorting", "A survey asking which menu labels students like", "A visual design review"],
              answer: 0,
              feedback: [
                "Correct: tree testing evaluates whether people can find things in a proposed hierarchy, with visual design removed.",
                "Open card sorting helps you discover groupings before you have a structure. You already have one to test.",
                "Liking a label is not the same as finding the right item with it. Test behaviour, not preference.",
                "Visual design can't tell you whether the underlying structure and labels work.",
              ],
              explain: "Card sorting generates structures; tree testing evaluates them by measuring whether people find the right place.",
            },
            {
              type: "single",
              prompt: "Why is a real <a href> link better than a <span> with a click handler for navigation?",
              options: [
                "Links are focusable, announced as links and can open in a new tab",
                "Screen readers skip span elements entirely",
                "Spans are not allowed inside nav elements, so the page fails validation",
                "There is no difference once the span is styled with cursor: pointer and an underline",
              ],
              answer: 0,
              feedback: [
                "Correct: native links bring keyboard access, correct semantics and browser features for free.",
                "Screen readers do read the text of a span; they just don't announce it as a link or let users activate it like one.",
                "Spans are allowed inside nav; the problem is that they have no built-in link behaviour.",
                "Styling changes appearance only. Keyboard and screen-reader users still can't use it as a link.",
              ],
              explain: "Use native elements for their built-in behaviour. A span that looks like a link is only a link for mouse users.",
            },
          ],
          takeaways: [
            "Structure and label content to match users' mental models, not your organisation chart.",
            "Use open card sorting to discover groupings and tree testing to check that people can find things.",
            "Build navigation from native elements: a labelled nav, a list of real links, aria-current and a skip link.",
          ],
          resources: [
            { title: "<nav>: The Navigation Section element (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/nav", note: "Reference for the nav element and its accessibility notes" },
          ],
        },
        {
          id: "flows-and-wireframes",
          title: "User flows and low-fidelity wireframes",
          objectives: [
            "Map a user flow that includes decisions and unhappy paths",
            "Explain why low-fidelity wireframes come before polished visuals",
            "Create a wireframe that communicates content priority and behaviour",
          ],
          body: `With a problem defined and a structure in mind, you can design the task itself. Two tools help you think it through cheaply: a **user flow**, which maps the steps, and **wireframes**, which sketch the screens.

## User flows

A **user flow** shows the path a person takes through the interface to complete one task: where they start, each screen or step, each decision point and where they finish. A common notation uses rectangles for screens or steps, diamonds for decisions and arrows for movement. You can also write it as an indented list:

1. **Entry:** the library home page, or a direct link from the student portal.
2. **Choose when:** date, start time, length and group size.
3. **Decision: are any rooms free?**
   - **Yes:** show the free rooms, with capacity and equipment.
   - **No:** show the nearest free times and other days. Never leave a dead end.
4. **Choose a room.**
5. **Decision: is the student signed in?**
   - **No:** sign in, then return to the chosen room with the choices kept.
6. **Review and confirm.**
7. **Exit:** a confirmation screen with the room location and a link to cancel, plus a confirmation email.

The order itself is a design decision. Asking "when?" before "which room?" came straight from the research finding that students gave up after choosing full rooms.

### Design the unhappy paths

The **happy path** is the route where everything goes right. **Unhappy paths** are everything else: no rooms free, signing in fails, someone else books the room while you're deciding, or the connection drops. Many usability problems live on unhappy paths because nobody designed them.

:::warning Misconception: the happy path is the design
If you only design the happy path, developers will improvise the rest under time pressure, and users will meet blank screens and confusing errors. For every decision point in your flow, ask "what if not?" and give each branch a sensible next step.
:::

## Wireframes

A **wireframe** is a simplified drawing of a screen that shows *structure and priority*: what is on the screen, roughly where it sits and what matters most. It deliberately leaves out final colours, fonts and imagery.

Fidelity describes how finished something looks:

- **Sketches:** quick drawings on paper or a whiteboard.
- **Low-fidelity wireframes:** grey boxes and real-ish text, usually digital, still rough.
- **High-fidelity mock-ups:** look like the finished product, with final type, colour and imagery.
- **Prototypes:** clickable or interactive versions, at any fidelity, that you can test.

### Why start low

Low fidelity is a feature, not a shortcut:

- **It is cheap to change.** You can try three layouts in the time it takes to perfect one.
- **It focuses feedback.** When people see grey boxes, they comment on structure and content ("Where's the room capacity?"). When they see a polished mock-up, they comment on colours and fonts.
- **People feel free to criticise it.** A rough sketch invites honest feedback; a polished screen looks finished, so people hold back.

### An annotated example

A text wireframe of the "choose a room" screen, in priority order from top to bottom:

\`\`\`text
+--------------------------------------+
| < Change time                        |
| Tue 14 May, 14:00-15:00, 4 people    |  (1) confirms the choices
+--------------------------------------+
| 3 rooms free                         |  (2) the answer to "can I book?"
| [ Room 3.14  Silent, max 6   Book ]  |
| [ Room 2.02  Screen, max 8   Book ]  |  (3) one row per room
| [ Room 1.07  Max 4           Book ]  |
+--------------------------------------+
| See other times                      |  (4) a way out
+--------------------------------------+
Loading: "Checking free rooms..." replaces the list.
Empty:   "No rooms free at 14:00." Show the next three free times.
Error:   "We couldn't load rooms. Try again." Keep the choices.
\`\`\`

### What goes into a low-fidelity wireframe

- **Real or realistic content.** Use a real room name, a real time and a realistic error message rather than fake filler text. Real content exposes problems: a room called "Group Study Room 3.14 (Silent, max 6)" might not fit the space you drew.
- **Priority through size and position.** The most important element, such as the list of free rooms, gets the most prominent space.
- **Annotations** that explain behaviour you can't draw: "Times in the past are disabled", "If no rooms are free, show the next three free times".
- **Key states**, such as empty, loading and error, for any screen that has them (module 4 covers states in depth).

You can test wireframes with users. A set of paper sketches, with you swapping pages as the participant "taps", can reveal flow problems before any code exists.`,
          keyTerms: [
            { term: "User flow", definition: "The steps, screens and decisions a person moves through to complete one task." },
            { term: "Happy path", definition: "The route through a task where everything goes as expected." },
            { term: "Fidelity", definition: "How close a design artefact is to the finished product in appearance and behaviour." },
            { term: "Annotation", definition: "A note on a wireframe that explains behaviour, rules or states that the drawing can't show." },
          ],
          exercise: {
            type: "reflect",
            title: "Map a cancellation flow, then wireframe a screen",
            prompt: "First, write the user flow for cancelling a booking, as an indented list like the one in this lesson. Include the entry point, at least one decision, at least one unhappy path and the exit. Then, using the booking flow in this lesson, wireframe the \"Review and confirm\" screen on paper or as a text sketch. List its content in priority order. Then draw it with realistic content and annotate the loading and error states. Include at least one unhappy path, such as someone else taking the room.",
            guidance: "A strong flow starts where the student really starts, such as the link in the confirmation email or a list of their bookings. It asks at least one question with two routes, for example \"Has the booking already started?\": if not, ask the student to confirm, then show that the room is released; if so, explain that it can't be cancelled and say what to do instead. It also covers a cancellation that fails to save, and ends on a screen that says the booking is cancelled. A strong wireframe puts the room, date, time and group size first, because the student is checking them. It has one clearly main action such as \"Confirm booking\" and an easy way to change the choices. It uses realistic text, not filler, and leaves out final colours and fonts. Annotations say what happens while the booking is saving, what appears if the room has just been taken (with other free rooms offered and the choices kept), and what appears if the connection drops. Every path leads somewhere: no dead ends.",
          },
          check: [
            {
              type: "single",
              prompt: "A stakeholder reviews your first wireframes and asks why they aren't in the university's brand colours yet. What is the best explanation?",
              options: [
                "Grey keeps feedback on structure and content while changes are cheap",
                "Brand colours would make the wireframes harder for developers to build from",
                "Wireframing tools work in greyscale, so colour has to wait for a separate design tool",
                "Brand colours are applied by developers during build, not by designers at any stage",
              ],
              answer: 0,
              feedback: [
                "Correct: low fidelity is deliberate, so the conversation stays on what the screen contains and how the task flows.",
                "Developers can build from coloured designs; the reason for grey is to keep early feedback on structure.",
                "Most tools can show colour. Leaving it out is a choice.",
                "Visual design is a design responsibility, applied once the structure is settled.",
              ],
              explain: "Fidelity should match the questions you are trying to answer. Early on, those questions are about structure and flow.",
            },
            {
              type: "multi",
              prompt: "Which of these belong in a user flow for booking a room? Select all that apply.",
              options: [
                "What happens when no rooms are free at the chosen time",
                "What happens if the student isn't signed in",
                "Where the person starts the task",
                "The exact wording of every button on each screen",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Yes: an unhappy path that needs a designed next step.",
                "Yes: a decision point that changes the route.",
                "Yes: a flow needs a clear entry point.",
                "No: exact wording is content detail decided in wireframes and copy work; a flow records the steps and decisions, not every label.",
              ],
              explain: "A flow covers entry points, steps, decisions and outcomes, including unhappy paths. Visual details belong in later design work.",
            },
          ],
          takeaways: [
            "A user flow maps entry, steps, decisions and exits for one task; the step order is itself a design decision.",
            "Design the unhappy paths so no one hits a dead end.",
            "Start with low-fidelity wireframes using realistic content and annotations; they are cheap to change and attract feedback on structure.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Research shows that many students arrive at their booked room and can't find it, because the room numbers in the booking system don't match the signs on each floor.",
            prompt: "Which is the best problem statement?",
            options: [
              "Students who've booked can't find their room, because system numbers don't match signs",
              "The library needs an indoor navigation app so students can be guided to their booked room",
              "Students should pay more attention to the room numbers shown in their booking confirmation",
              "The booking page needs a better visual design so room numbers are easier to read",
            ],
            answer: 0,
            feedback: [
              "Correct: it names who, what they struggle with and the evidence-based reason, and leaves room for several solutions (new signs, a map, renamed rooms).",
              "That's a solution in disguise. It might help, but a simpler fix such as consistent room numbers could solve the problem.",
              "This blames users for a mismatch the organisation created.",
              "The problem happens after booking, in the building. A visual redesign of the booking page wouldn't touch it.",
            ],
            explain: "Good problem statements are specific, evidence-based and solution-neutral.",
          },
          {
            type: "single",
            prompt: "Which metric best shows whether a redesign of the booking flow has helped students?",
            options: [
              "The share of students who book a suitable room on their first attempt",
              "The number of page views on the booking site",
              "The average time students spend on the booking site, since engaged users stay longer",
              "The total number of rooms booked during the first month after launch",
            ],
            answer: 0,
            feedback: [
              "Correct: it measures what users achieve, which is the point of the change.",
              "Page views can rise when the flow gets worse, because people retry and backtrack.",
              "For a booking task, more time usually signals more difficulty, not more value or engagement.",
              "Totals follow demand, such as exam season, so they can rise while the flow still causes failed attempts.",
            ],
            explain: "Prefer metrics that reflect user outcomes, such as task success, over activity counts.",
          },
          {
            type: "fill",
            prompt: "In an ____ card sort, participants create and name their own groups.",
            accept: ["open"],
            explain: "In an open card sort, participants invent their own categories. In a closed sort, you provide the categories.",
          },
          {
            type: "code",
            language: "html",
            prompt: "Fill in the blank so assistive technology knows this link is the page the user is currently on.",
            code: `<nav aria-label="Main">
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/book" aria-current="____">Book a room</a></li>
  </ul>
</nav>`,
            accept: ["page"],
            explain: "aria-current=\"page\" marks the link that represents the current page within a set of links, such as navigation.",
          },
          {
            type: "debug",
            language: "html",
            prompt: "Keyboard users can't reach one of these navigation items. Click the faulty line.",
            code: `<nav aria-label="Main">
  <ul>
    <li><a href="/">Home</a></li>
    <li><div class="link" onclick="go('/book')">Book a room</div></li>
    <li><a href="/hours">Opening hours</a></li>
  </ul>
</nav>`,
            answerLine: 4,
            fix: `    <li><a href="/book">Book a room</a></li>`,
            explain: "A div with a click handler can't be focused with the keyboard and isn't announced as a link. A real <a href> works for everyone.",
          },
          {
            type: "single",
            prompt: "Why are low-fidelity wireframes usually tested before high-fidelity mock-ups?",
            options: [
              "They're cheap to change and keep feedback on structure, not colours",
              "Polished mock-ups attract harsher criticism than rough sketches",
              "High-fidelity mock-ups can't be tested with users until the code is written",
              "Low-fidelity wireframes are what gets built, so they need testing most",
            ],
            answer: 0,
            feedback: [
              "Correct: testing early, when change is cheap, catches structural problems before effort goes into polish.",
              "The opposite: a polished screen looks finished, so people tend to hold back their criticism.",
              "Mock-ups can be tested without any code, and often are later on. The question is about order.",
              "What gets built is the final design, not the wireframe.",
            ],
            explain: "Match fidelity to the question you are asking. Early questions are about structure and flow, which low fidelity answers cheaply.",
          },
        ],
      },
    },
    {
      id: "visual-design",
      title: "Visual design that communicates",
      summary: "Use hierarchy, typography, spacing, grids, colour and consistent design tokens so interfaces are clear, readable and accessible.",
      lessons: [
        {
          id: "hierarchy-type-spacing",
          title: "Hierarchy, typography and spacing",
          objectives: [
            "Use size, weight, contrast, position and space to create a clear visual hierarchy",
            "Set up a small type scale with readable body text and line length",
            "Use spacing and grids to group related content",
          ],
          body: `Visual design is not decoration added at the end. Its first job is to *communicate*: what this screen is, what matters most, what belongs together and what you can do next. People scan before they read, so the visual structure decides what they notice at all.

## Visual hierarchy

**Visual hierarchy** is the arrangement of elements so that their importance is obvious at a glance. You have a handful of tools:

- **Size:** bigger things are seen first.
- **Weight:** bold text stands out from regular text.
- **Contrast and colour:** high-contrast or saturated elements draw the eye.
- **Position:** in left-to-right languages, people tend to start near the top left, and things placed early in the reading order seem more important.
- **Space:** an element surrounded by empty space stands out; elements close together read as a group.

A quick way to check hierarchy is the **squint test**: squint at the screen (or blur a screenshot) until you can't read the words. What still stands out? It should be the thing that matters most for the task, such as the page heading and the main action.

:::warning Misconception: emphasis everywhere makes everything clear
When a page makes every heading bold, every button bright and every notice red, nothing stands out, because emphasis only works by contrast with what is *not* emphasised. Decide on one primary element per screen and let the rest step back.
:::

## Typography

**Readable body text.** Browsers default to a 16-pixel font size, which is a sensible starting point for body text on screens. Set sizes in relative units such as \`rem\` so that the text grows when people increase the default size in their browser settings.

**A type scale.** Instead of choosing sizes one by one, pick a ratio and multiply. With a base of 16px and a ratio of 1.25, you get 16, 20, 25, 31.25 and about 39px; round to whole numbers if you prefer. A small set of sizes, consistently applied, creates a clear hierarchy. Many random sizes create noise.

**Line length.** Lines that are too long make it hard to find the start of the next line; lines that are too short break reading rhythm. A long-standing typographic guideline is roughly **45 to 75 characters per line** for body text. WCAG's highest level (AAA) guidance on visual presentation, success criterion 1.4.8, sets an upper limit of 80 characters.

**Line height.** Body text usually reads better with line spacing around 1.4 to 1.6 times the font size. WCAG 1.4.8 recommends at least 1.5 within paragraphs.

\`\`\`css
:root {
  font-size: 100%;          /* respect the user's browser setting (16px by default) */
}
body {
  font-size: 1rem;          /* 16px base */
  line-height: 1.5;
}
h1 { font-size: 2.4375rem; } /* about 39px: 16 x 1.25^4 */
h2 { font-size: 1.9375rem; } /* about 31px */
h3 { font-size: 1.5625rem; } /* 25px */
.article { max-width: 55ch; } /* roughly 65 to 75 characters in most fonts */
\`\`\`

The \`ch\` unit is the width of the "0" character in the current font. That is wider than the average letter, so \`55ch\` usually holds about 65 to 75 characters. Count a line in your own font to check.

## Spacing and grouping

People read things that are close together as related. This is the Gestalt principle of **proximity**. A label should be closer to its own field than to the field above it; a room's name, capacity and "Book" button should sit together, with more space between rooms than within one.

Use a **spacing scale**, just as you use a type scale. Many teams build spacing from multiples of 4 or 8 pixels (4, 8, 16, 24, 32, 48). The exact numbers are a convention, not a rule; what matters is using a small, consistent set, so that equal relationships get equal space.

Empty space is not wasted space. It separates groups and gives the important elements room to stand out.

## Grids

A **layout grid** divides the page into columns separated by gaps called *gutters*, with *margins* at the edges. Aligning elements to shared columns makes a page look orderly and helps people scan, because edges line up. Twelve-column grids are common on the web because twelve divides evenly into halves, thirds and quarters. On small screens, the same content collapses into fewer columns, often just one.

## Design for the smallest screen first

Many people book on a phone, so sketch the narrowest layout first and let it grow. WCAG 1.4.10 Reflow (level AA) expects content to work at a width of 320 CSS pixels without scrolling sideways, apart from things like maps and data tables that need two dimensions. At that width a multi-column grid collapses to one column, and every tap target still needs to meet the 24-pixel minimum or its spacing exception.

## Putting it together

On the booking confirmation screen, the hierarchy should follow the task. The most important information is that the booking worked and *where to go*: "Room 3.14 is booked for 2pm to 3pm today" in the largest text, the location and floor next to it, and secondary actions such as "Add to calendar" and "Cancel booking" smaller and visually quieter. Cancelling is important, but it should not compete with the confirmation itself.`,
          keyTerms: [
            { term: "Visual hierarchy", definition: "The arrangement of size, weight, contrast, position and space that signals what matters most." },
            { term: "Type scale", definition: "A small, consistent set of font sizes, often generated by multiplying a base size by a ratio." },
            { term: "Proximity", definition: "The Gestalt principle that elements close together are perceived as related." },
            { term: "Layout grid", definition: "A system of columns, gutters and margins used to align content." },
          ],
          exercise: {
            type: "reflect",
            title: "Critique a confirmation screen",
            prompt: `Here is a description of the current booking confirmation screen on a desktop browser:

- Every line of text is the same size (18px) and bold.
- The largest, brightest element is a red "Cancel booking" button at the top.
- The room number and floor appear at the bottom in small light-grey text.
- The paragraph explaining the rules stretches the full width of a wide monitor, about 160 characters per line.
- Spacing between items varies from 3px to 40px with no obvious pattern.

Write a short critique. For each problem, explain **why** it hurts the user's task and propose a specific change.`,
            guidance: `A strong critique:

- Identifies that **nothing stands out** because everything is bold and the same size, and proposes a type scale with one clear heading such as "Room 3.14 is booked".
- Points out that the **most prominent element is the wrong one**: cancelling competes with confirming. It suggests making "Cancel booking" a secondary style and moving it lower.
- Notes that the **critical information** (room and floor) is hidden at the bottom in low-contrast text, and moves it near the top in readable, high-contrast text.
- Recommends limiting the rules paragraph to roughly **45 to 75 characters per line**, for example with a max-width in ch units.
- Proposes a **consistent spacing scale** so that related items are closer together than unrelated ones.
- Ties each change to the user's goal (knowing the booking worked and where to go) rather than to personal taste.`,
          },
          check: [
            {
              type: "single",
              prompt: "On a form, the label \"Group size\" sits 24px below the previous field and 24px above its own field. Why is this a problem?",
              options: [
                "The label is equally close to both fields, so its field is unclear",
                "A label needs a fixed 4px gap to its field, whatever the rest of the layout",
                "24px gaps waste space on a form; tighter spacing all round would be much clearer",
                "Labels should sit below their fields, where people look after typing",
              ],
              answer: 0,
              feedback: [
                "Correct: proximity signals relationship. The label should be clearly closer to the field it describes than to the one above.",
                "There is no fixed number. What matters is the difference between related and unrelated spacing.",
                "24px may be a good gap between field groups; the issue is that the label is equally far from both.",
                "Labels conventionally sit above or beside their fields, and must be clearly associated with them.",
              ],
              explain: "People use distance to judge what belongs together. Related items need less space between them than unrelated ones.",
            },
            {
              type: "fill",
              prompt: "A common typographic guideline is to keep body text to roughly 45 to ____ characters per line.",
              accept: ["75", "seventy-five", "seventy five"],
              explain: "Around 45 to 75 characters per line is a widely used guideline. WCAG 1.4.8 (Level AAA) sets an upper limit of 80 characters.",
            },
          ],
          takeaways: [
            "Hierarchy comes from contrast between elements; if everything is emphasised, nothing is.",
            "Use a small type scale, relative units, comfortable line height and lines of roughly 45 to 75 characters.",
            "Use a consistent spacing scale and grid; put related things closer together than unrelated ones.",
          ],
        },
        {
          id: "colour-and-contrast",
          title: "Colour with meaning and enough contrast",
          objectives: [
            "Use colour consistently to support meaning without relying on it alone",
            "State the WCAG contrast requirements for text and interface components",
            "Explain how contrast ratio is calculated and check colour pairs against it",
          ],
          body: `Colour is one of the strongest tools in visual design. It draws attention, groups related things and carries meaning such as "error" or "success". It is also one of the easiest ways to exclude people, because not everyone sees colour the same way, and low contrast makes text hard or impossible to read.

## Give colours jobs

Decide what each colour is *for*, and use it only for that:

- **Neutrals** (greys, near-black, white) for text, backgrounds and borders.
- **An action colour** for links and primary buttons, so people learn what is clickable.
- **Semantic colours** for status: commonly red for errors, green for success, amber for warnings and blue for information.

If your action colour is also used for decorative headings, people will try to click the headings. Consistent colour roles turn colour into a reliable signal.

## Never rely on colour alone

Some people can't distinguish certain colours, many people use screens in bright sunlight or with low-quality displays, and colour carries no meaning to a screen reader. WCAG success criterion **1.4.1 Use of Color** (Level A, the most basic level) requires that colour is not the *only* visual means of conveying information, indicating an action or distinguishing an element.

| Colour only | Colour plus another cue |
|---|---|
| An invalid field gets a red border | Red border, plus an error icon and a text message: "Enter a date in the future" |
| Free rooms are green, full rooms are grey | Green or grey, plus the words "Free" and "Full" |
| Links in body text are blue but not underlined | Blue and underlined |
| A chart's lines differ only by colour | Lines labelled directly, or with different patterns |

## Contrast: the numbers

**Contrast ratio** compares the *relative luminance* of two colours: roughly, how bright each looks to the human eye, on a scale from 0 (black) to 1 (white). The formula is:

\`\`\`text
contrast ratio = (L1 + 0.05) / (L2 + 0.05)
\`\`\`

where L1 is the luminance of the lighter colour and L2 the darker. The result ranges from **1:1** (identical colours) to **21:1** (black on white).

Relative luminance comes from the colour's red, green and blue values in three steps. Here they are for the grey \`#767676\`:

1. **Scale** each channel to 0–1. Hex \`76\` is 118, and 118 ÷ 255 ≈ 0.463.
2. **Linearise** each channel: a value of 0.04045 or less is divided by 12.92; anything larger becomes ((value + 0.055) ÷ 1.055)^2.4. For 0.463 that gives about 0.181.
3. **Weight** the channels by how sensitive eyes are to each: L = 0.2126 × R + 0.7152 × G + 0.0722 × B. All three channels are equal here, so L ≈ 0.181.

Against white (L = 1), the ratio is (1 + 0.05) ÷ (0.181 + 0.05) ≈ 4.54:1.

The WCAG requirements most designers need to know:

| Criterion | Level | Requirement |
|---|---|---|
| 1.4.3 Contrast (Minimum) | AA | **4.5:1** for normal text; **3:1** for large text |
| 1.4.6 Contrast (Enhanced) | AAA | 7:1 for normal text; 4.5:1 for large text |
| 1.4.11 Non-text Contrast | AA | **3:1** for the visual parts of interface components (such as input borders and focus indicators) and for graphics needed to understand content |

"Large text" in WCAG means at least 18 point, or 14 point if bold, which is roughly 24px, or about 18.7px bold, in CSS pixels. Most organisations aim for Level AA, and many laws and policies reference it.

## Worked examples

All of these are against a white background:

- **#767676** (mid grey) gives about **4.54:1**. It passes AA for normal text, just.
- **#777777**, one step lighter, gives about **4.48:1**. It fails for normal text. Contrast thresholds are strict: "nearly 4.5" fails.
- **#999999** gives about **2.85:1**. It fails for text of any size, and it fails the 3:1 requirement for an input border too.
- **Pure red, #ff0000,** gives about **4:1** (3.998:1, just under 4). It fails for normal text but passes for large text and for non-text elements such as an icon.

:::warning Misconception: "It looks fine on my screen"
Your screen, your eyesight and your lighting are not your users'. Contrast also isn't about how *different* two colours look: red and green can have very similar luminance, giving poor contrast even though they look like opposite colours to many people. Measure instead of guessing. Browser developer tools, such as the colour picker in Chrome DevTools, show the contrast ratio of text against its background.
:::

A few things are exempt from the text contrast requirement, such as text in logos and text in disabled controls. Exempt does not mean ideal: someone still has to understand that a control is disabled.

## Choosing colours in practice

Start with your text and background colours and confirm they pass comfortably. Pick an action colour that passes 4.5:1 against the background (so link text is readable) and against white if it will carry white button text. Then test status colours the same way. If a brand colour fails, keep it for large or decorative elements and use a darker shade of it for text.`,
          keyTerms: [
            { term: "Relative luminance", definition: "The perceived brightness of a colour on a scale from 0 (black) to 1 (white), as defined by WCAG." },
            { term: "Contrast ratio", definition: "(L1 + 0.05) / (L2 + 0.05), from 1:1 to 21:1, where L1 is the lighter colour's luminance." },
            { term: "Large text (WCAG)", definition: "Text of at least 18 point, or 14 point bold; roughly 24px, or about 18.7px bold." },
            { term: "Semantic colour", definition: "A colour assigned a consistent meaning, such as red for errors." },
          ],
          exercise: {
            type: "predict",
            title: "Calculate a contrast ratio",
            language: "javascript",
            code: `function linear(hexPair) {
  const c = parseInt(hexPair, 16) / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

const grey = "6b6b6b";
const L = 0.2126 * linear(grey.slice(0, 2))
        + 0.7152 * linear(grey.slice(2, 4))
        + 0.0722 * linear(grey.slice(4, 6));

const ratio = (1 + 0.05) / (L + 0.05);   // white has L = 1
console.log(ratio.toFixed(2));`,
            prompt: "This code works out the relative luminance of the grey #6b6b6b from its hex value, then applies the WCAG contrast formula against white. What does it print? Then decide: does this grey pass AA for normal-size text on white?",
            accept: ["5.33", "5.33:1"],
            explain:
              "Each channel is 0x6b = 107, which scales to 0.420 and linearises to about 0.147, so L is about 0.147. 1.05 / 0.197 is about 5.33, so it prints 5.33. That is above the 4.5:1 AA threshold for normal text, so #6b6b6b passes on white. It is below the 7:1 that the stricter AAA level asks of normal text.",
          },
          check: [
            {
              type: "scenario",
              scenario: "In the booking form, a field with an invalid date gets a red border. Nothing else changes.",
              prompt: "What is the best improvement?",
              options: [
                "Add an error message in text next to the field, with an icon, and keep the red border",
                "Make the red border thicker",
                "Change the border to a brighter red",
                "Add a tooltip that appears when the mouse hovers over the field",
              ],
              answer: 0,
              feedback: [
                "Correct: text explains what is wrong and how to fix it, and doesn't depend on seeing colour.",
                "Thicker helps visibility but still relies on colour to signal \"error\", and doesn't explain the problem.",
                "Still colour-only, and brighter red may have lower contrast against white.",
                "Hover isn't available to keyboard or touch users, and the meaning is still hidden.",
              ],
              explain: "WCAG 1.4.1 requires that colour isn't the only way information is conveyed. A visible text message works for everyone.",
            },
            {
              type: "single",
              prompt: "A designer wants to use #ff0000 (pure red, about 4:1 on white) for error text in 14px regular weight. Does it meet WCAG AA?",
              options: [
                "No: normal-size text needs 4.5:1, and 4:1 is below that",
                "Yes: error text is exempt from contrast rules because red signals meaning",
                "Yes: 4:1 is close enough, because WCAG rounds ratios to the nearest 0.5",
                "No: AA requires 7:1 contrast for error messages",
              ],
              answer: 0,
              feedback: [
                "Correct: 14px regular is normal text, so it needs 4.5:1. A darker red would pass.",
                "Conventions about meaning don't override contrast requirements; error text must be readable too.",
                "Thresholds are not rounded. About 4:1 is simply below 4.5:1.",
                "7:1 is the AAA level for normal text. AA needs 4.5:1, and WCAG sets no separate ratio for error messages.",
              ],
              explain: "Normal text needs 4.5:1 for AA. Pure red at about 4:1 would pass only for large text or non-text elements.",
            },
          ],
          takeaways: [
            "Give each colour a consistent job, and never use colour as the only way to convey meaning.",
            "WCAG AA: 4.5:1 for normal text, 3:1 for large text and for interface components and meaningful graphics.",
            "Measure contrast with a tool; thresholds are strict and appearance on your own screen is not evidence.",
          ],
          resources: [
            { title: "Understanding SC 1.4.3: Contrast (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html", note: "W3C explanation of the text contrast requirement" },
            { title: "Understanding SC 1.4.11: Non-text Contrast", url: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html", note: "Contrast for interface components and graphics" },
          ],
        },
        {
          id: "consistency-design-tokens",
          title: "Consistency, components and design tokens",
          objectives: [
            "Explain internal and external consistency and why they reduce effort for users",
            "Describe how components and design systems keep a product consistent",
            "Distinguish primitive from semantic design tokens and name tokens by purpose",
          ],
          body: `Every time something looks or behaves differently from what people expect, they have to stop and work it out. Consistency removes that effort. Once people learn that a blue underlined phrase is a link, or that the main action is always the solid button at the bottom right of a form, they can stop thinking about the interface and focus on their task.

## Two kinds of consistency

**Internal consistency** means the same thing looks and behaves the same way everywhere in your product. If "Cancel" is a quiet text button on one screen and a large red button on another, people can't build reliable habits.

**External consistency** means following the conventions people already know from other products and from their platform: the logo at the top of a website usually links to the home page, a magnifying glass means search, and underlined text in a paragraph is a link. Breaking a convention has a cost; you should have a strong, tested reason to pay it.

:::warning Misconception: consistency means everything looks the same
Consistency means *the same meaning* gets *the same treatment*. Different things should look different. A destructive action like "Delete booking" should not look exactly like "Save", precisely because they mean different things. Consistency is about predictable patterns, not uniformity.
:::

## Components and design systems

Teams keep interfaces consistent by building them from **components**: reusable pieces such as buttons, text inputs, error messages and cards. Each component is designed once, with all its states (default, hover, focus, disabled, error), and then reused.

A **design system** brings together components, the rules for when to use each one, writing guidelines and the underlying visual values. The GOV.UK Design System is a well-known public example: it documents components and patterns along with the research behind them, so that many teams across government build services that look and work alike.

You don't need a large system to benefit. Even a one-page list of your button styles, text sizes and colours stops every new screen from inventing its own.

## Design tokens

A **design token** is a named design decision, such as a colour, a font size or a spacing value, stored in one place and referenced everywhere else. Instead of copying \`#1d70b8\` into forty places, you define it once and use its name.

Tokens usually come in layers:

- **Primitive tokens** describe *what a value is*: \`blue-700\`, \`space-4\`. They form the raw palette.
- **Semantic tokens** describe *what a value is for*: \`color-action-primary\`, \`color-text-error\`, \`space-stack-m\`. They point to primitives.

In CSS, tokens are often written as custom properties:

\`\`\`css
:root {
  /* Primitive tokens: the raw palette */
  --blue-700: #1d70b8;
  --red-600: #d4351c;
  --grey-900: #0b0c0c;
  --space-2: 8px;
  --space-4: 16px;

  /* Semantic tokens: what each value is for */
  --color-action-primary: var(--blue-700);
  --color-text-body: var(--grey-900);
  --color-text-error: var(--red-600);
  --space-stack-m: var(--space-4);
}

.button-primary { background: var(--color-action-primary); color: #ffffff; }
.error-message  { color: var(--color-text-error); }
\`\`\`

Both pairs here pass contrast checks: white on #1d70b8 is about 5.2:1, and #d4351c on white is about 4.9:1. Checking at the token level means every component that uses the token inherits a passing combination.

### Why the semantic layer matters

- **Change once, update everywhere.** If research shows the error colour is too close to the brand colour, you change one line.
- **Intent is visible.** A developer reading \`--color-text-error\` knows when to use it. A developer reading \`--red-600\` has to guess.
- **Theming.** For a dark theme, you point the same semantic tokens at different primitives, and components don't need to change.

Name tokens by purpose, not appearance. A token called \`--blue-button\` becomes a lie the day the brand moves to green. \`--color-action-primary\` stays true.

Tokens are also shared across tools: design software, CSS, and iOS or Android code can all be generated from one source file. A W3C community group published the first stable version of a token exchange format (2025.10) in October 2025. It is a community specification, not a W3C standard, but it shows how widely the idea is now used.`,
          keyTerms: [
            { term: "Internal consistency", definition: "The same thing looks and behaves the same way throughout a product." },
            { term: "External consistency", definition: "Following conventions people know from other products and their platform." },
            { term: "Component", definition: "A reusable interface piece, such as a button or input, designed once with all its states." },
            { term: "Semantic token", definition: "A design token named for its purpose, which points to a primitive value." },
          ],
          exercise: {
            type: "match",
            title: "Match each token to its job",
            prompt: "Match each semantic design token to the place it should be used.",
            pairs: [
              ["--color-text-error", "Text of an error message shown next to a form field"],
              ["--color-action-primary", "Background of the main call-to-action button"],
              ["--color-border-input", "Outline of text fields and select menus"],
              ["--space-stack-m", "Default vertical gap between stacked blocks of content"],
              ["--font-size-heading-l", "Size of the main heading on each page"],
            ],
            explain:
              "Semantic tokens are named for their purpose, so the match follows from the name. That is the point: anyone can tell where a token belongs, and changing its value updates every place that uses it for that purpose.",
          },
          check: [
            {
              type: "single",
              prompt: "Why is --color-action-primary a better token name than --blue-button?",
              options: [
                "It names the purpose, so it survives a colour change and guides use",
                "Colour words aren't allowed in custom property names, so --blue-button is invalid",
                "There is no real difference; both names point at the same hex value today",
                "It lets the same token be reused for warning text and other colours as well",
              ],
              answer: 0,
              feedback: [
                "Correct: purpose-based names stay accurate if the colour changes and tell people when to use the token.",
                "Custom property names can contain colour words; it's just a poor naming choice.",
                "The difference shows when the brand colour changes or a new teammate needs to choose a token.",
                "The opposite: a purpose-based name says the token is for primary actions only, which stops it being reused for unrelated things.",
              ],
              explain: "Semantic names encode intent. Appearance-based names break when the appearance changes.",
            },
          ],
          takeaways: [
            "Consistency lets people build habits; the same meaning should get the same treatment.",
            "Components and design systems make consistency the default rather than an effort.",
            "Primitive tokens hold raw values; semantic tokens name their purpose and point to primitives.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "Under WCAG 2.2 Level AA, normal-size text needs a contrast ratio of at least ____:1 against its background.",
            accept: ["4.5"],
            explain: "Success criterion 1.4.3 Contrast (Minimum) requires 4.5:1 for normal text and 3:1 for large text.",
          },
          {
            type: "single",
            prompt: "Which minimum contrast does WCAG 1.4.11 require for the border of a text input against the page background?",
            options: ["3:1", "4.5:1", "7:1", "No requirement: borders are decorative"],
            answer: 0,
            feedback: [
              "Correct: visual information needed to identify interface components needs 3:1.",
              "4.5:1 is the requirement for normal-size text, not for component boundaries.",
              "7:1 is the enhanced (AAA) requirement for normal text.",
              "If the border is what shows people where the field is, it carries meaning and needs sufficient contrast.",
            ],
            explain: "Non-text Contrast (1.4.11, Level AA) requires 3:1 for the visual parts of components that people need to identify them.",
          },
          {
            type: "scenario",
            scenario: "On the room list, free rooms show a small green dot and full rooms show a small grey dot. There is no other difference between them.",
            prompt: "What is the most important change?",
            options: [
              "Add the words \"Free\" or \"Full\" to each room",
              "Make the green dot brighter so it stands out from the grey",
              "Use red instead of grey for full rooms, so the colours clearly differ",
              "Make the dots bigger so the colour difference is easier to see",
            ],
            answer: 0,
            feedback: [
              "Correct: text conveys the status without relying on colour, and works with screen readers.",
              "Brightness doesn't help people who can't distinguish the colours, or screen-reader users.",
              "Red and green are a combination many people with colour vision deficiencies find hard to tell apart, and it still relies on colour alone.",
              "Size helps visibility, but the meaning still depends on colour.",
            ],
            explain: "Colour must not be the only way information is conveyed (WCAG 1.4.1). A text label solves it for everyone.",
          },
          {
            type: "multi",
            prompt: "Which of these create visual hierarchy? Select all that apply.",
            options: [
              "Size",
              "Weight",
              "Position on the page",
              "Using a different typeface for each section",
              "Giving every element the same generous spacing",
            ],
            answers: [0,1,2],
            feedback: [
              "Yes: larger elements are noticed first.",
              "Yes: heavier text stands out from lighter text.",
              "Yes: position affects reading order and perceived importance.",
              "No: switching typefaces section by section adds visual noise without saying which section matters more.",
              "No: equal spacing everywhere removes a cue. Hierarchy needs differences, such as more space around more important groups.",
            ],
            explain: "Hierarchy comes from differences in size, weight, contrast, position and space. Making everything the same, or everything different, removes it.",
          },
          {
            type: "debug",
            language: "css",
            prompt: "A developer is styling error messages with the design tokens from this lesson. Click the line that uses the wrong token.",
            code: `.error-message {
  color: var(--color-action-primary);
  margin-top: var(--space-stack-m);
  font-weight: 700;
}`,
            answerLine: 2,
            fix: "  color: var(--color-text-error);",
            explain: "Error text should use the semantic error token. Using the action colour makes errors look like links and breaks the meaning colours carry.",
          },
          {
            type: "short",
            prompt: "Explain in two or three sentences why a team would use semantic design tokens rather than copying colour values into each component.",
            modelAnswer:
              "Semantic tokens store each design decision in one place and name it by purpose, so changing a value updates every component that uses it. The names tell people when to use each token, which keeps the product consistent. They also make theming possible, such as a dark mode, by pointing the same tokens at different values.",
            keyPoints: [
              "One source of truth: change once, update everywhere",
              "Purpose-based names communicate intent and keep usage consistent",
              "Enables theming without changing components",
            ],
          },
        ],
      },
    },
    {
      id: "interaction-and-heuristics",
      title: "Interaction design and usability heuristics",
      summary: "Show people what they can do and what just happened, design every state, write forms and messages that help, and evaluate designs with Nielsen's 10 heuristics.",
      lessons: [
        {
          id: "affordances-feedback-states",
          title: "Signifiers, feedback and interface states",
          objectives: [
            "Distinguish affordances from signifiers and spot missing signifiers",
            "Design timely feedback for actions, including for screen-reader users",
            "Design empty, loading, error and success states, not just the ideal screen",
          ],
          body: `Interaction design is about the conversation between a person and an interface. The person acts; the interface responds. Two questions drive every interaction: *How do I know what I can do here?* and *How do I know what just happened?*

## Affordances and signifiers

An **affordance** is a possible action that exists between an object and a person: a chair affords sitting, a button affords pressing. The term comes from the psychologist James J. Gibson, and Don Norman brought it into design in *The Design of Everyday Things*.

A **signifier** is the perceivable cue that tells people the action exists and where to do it: the raised shape and shadow of a button, an underline on a link, a text cursor in a field, a handle on a door. Norman later stressed that signifiers are what designers mostly need to get right, because an action people can't discover is, for them, an action that doesn't exist.

Signifiers in screen interfaces include:

- Buttons that look pressable: a filled or outlined shape, with text that names an action.
- Underlined link text.
- Visible field borders that show where to type.
- Chevrons (›) or arrows that suggest more content or a next step.
- A change of cursor or appearance on hover, plus a clear focus indicator for keyboard users.

:::warning Misconception: minimal means usable
Removing borders, underlines and button shapes can make a screen look clean, but it removes signifiers. People then hesitate, hover around looking for clickable things, or miss actions entirely. Keep the cues that tell people what they can do; remove decoration that doesn't.
:::

## Feedback

Every action needs a response that is **timely**, **noticeable** and **clear**. Jakob Nielsen's long-standing response-time guidelines describe three limits: about 0.1 second feels instantaneous; about 1 second keeps the user's flow of thought, though they notice the delay; and about 10 seconds is roughly as long as you can keep their attention on waiting. In practice:

- **Under about 0.1 s:** the result itself is the feedback (the checkbox ticks).
- **Up to a few seconds:** show that something is happening, such as a spinner or "Booking…".
- **Longer:** show progress, and let people do something else or cancel.

Screen-reader users need feedback too. A visual spinner says nothing to them. Put status messages in an element that assistive technology announces when its content changes:

\`\`\`html
<button type="submit" id="book">Book room 3.14</button>
<p role="status" id="booking-status"></p>
<!-- After the user presses the button, the script sets the text to
     "Booking room 3.14…", then "Room 3.14 is booked for 2pm to 3pm." -->
\`\`\`

\`role="status"\` creates a *live region*: when its text changes, screen readers announce the new text politely, without interrupting what the user is doing. WCAG success criterion 4.1.3 Status Messages (Level AA) requires status messages to be announced this way without moving focus.

## Design every state

Most screens have more than one state, and the ideal "full of content" state is often the least important one to get right. For the "My bookings" screen:

| State | When it happens | Good design |
|---|---|---|
| **Empty** | A new student with no bookings | Explain why it's empty and offer the next step: "You have no bookings. Book a study room." |
| **Loading** | Bookings are being fetched | Show that work is in progress where the content will appear |
| **Error** | The server can't be reached | Say what went wrong in plain words and offer a way to retry |
| **Success** | A booking was just made | Confirm it with the key details: room, time, location |
| **Partial** | One booking loads, another fails | Show what you have and explain what's missing |

A **no-results** state is a special empty state: "No rooms are free at 2pm. The nearest free times are 3pm and 4pm." It turns a dead end into a next step.

## A worked example: the Book button

1. **Before:** the button says what it will do: "Book room 3.14", not "Submit".
2. **On press:** the button changes to "Booking…" and ignores further presses, which prevents accidental double bookings. The status region announces the change. Use \`aria-disabled="true"\` and ignore the presses in your script; the \`disabled\` attribute can move keyboard focus off the button.
3. **On success:** a confirmation appears with the details, and the status region announces it.
4. **On failure:** an error message explains the problem ("Someone booked this room a moment ago. Here are other free rooms at 2pm."). The button returns to its normal state and the user's choices are kept.

Every step answers the two questions: what can I do, and what just happened?`,
          keyTerms: [
            { term: "Affordance", definition: "A possible action that exists between an object and a person, such as a button affording pressing." },
            { term: "Signifier", definition: "A perceivable cue that shows what action is possible and where." },
            { term: "Feedback", definition: "The system's response to an action, telling the user what happened." },
            { term: "Live region", definition: "An element whose changes are announced by screen readers, such as one with role=\"status\"." },
          ],
          exercise: {
            type: "match",
            title: "Design each state",
            prompt: "Match each state of the booking service to the design that handles it well.",
            pairs: [
              ["Empty: a new student has no bookings", "\"Rooms you reserve will be listed here\", above a \"Find a study room\" button"],
              ["Loading: free rooms are being fetched", "A spinner and \"Checking the timetable…\" in the space below the search form"],
              ["Error: the booking request failed", "\"We couldn't reach the server\", with a \"Try again\" button and the chosen room and time still filled in"],
              ["Success: the booking went through", "\"Room 3.14, Tuesday, 2pm to 3pm, third floor\", next to a large tick"],
              ["No results: no rooms are free at that time", "\"2pm is full\", with buttons for 3pm, 4pm and the next day"],
            ],
            explain:
              "Each state answers the user's question at that moment: why is nothing here, is something happening, what went wrong and what now, did it work, and where can I go instead. Designing these states deliberately prevents blank screens and dead ends.",
          },
          check: [
            {
              type: "single",
              prompt: "A redesign removes the border and background from all buttons so they appear as plain coloured text. What is the main risk?",
              options: [
                "People may not recognise them as buttons, because a signifier is gone",
                "Screen readers stop announcing them as buttons once the border is removed",
                "It breaks WCAG's rule that buttons must have borders",
                "There is no risk if the colour matches the brand",
              ],
              answer: 0,
              feedback: [
                "Correct: the visual shape is a signifier. Without it, people may miss or hesitate over the action.",
                "Styling doesn't change an element's role; a button is still announced as a button. The risk is for people looking at the screen.",
                "WCAG doesn't require borders on buttons, though it does require sufficient contrast for any visual boundary that identifies a component.",
                "Brand colour alone often doesn't distinguish actions from other coloured text.",
              ],
              explain: "Signifiers tell people what they can do. Removing them for a cleaner look trades usability for appearance.",
            },
            {
              type: "scenario",
              scenario: "A screen-reader user presses \"Book room\". A spinner appears for three seconds, then a green tick. The user hears nothing and presses the button again.",
              prompt: "What would fix this best?",
              options: [
                "Announce progress and result in a role=\"status\" region; ignore repeat presses meanwhile",
                "Keep the green tick on screen for longer, so that there is more time to notice it",
                "Add a sound effect when the tick appears, so every user hears that it has worked",
                "Tell users on the help pages to wait three seconds before they press the button again",
              ],
              answer: 0,
              feedback: [
                "Correct: a live region announces \"Booking…\" and then the confirmation, and ignoring repeat presses prevents a double booking.",
                "More time doesn't help someone whose screen reader never announces the tick.",
                "An unlabelled sound doesn't say what happened, and may be missed or confusing.",
                "Documentation can't replace feedback in the moment.",
              ],
              explain: "Feedback must reach everyone. Status messages in a live region are announced without moving focus.",
            },
          ],
          takeaways: [
            "Signifiers show what people can do; don't remove them for the sake of a clean look.",
            "Give timely feedback for every action, and announce status changes to screen readers with a live region.",
            "Design empty, loading, error, success and no-results states, so no one meets a blank screen or a dead end.",
          ],
        },
        {
          id: "forms-and-microcopy",
          title: "Forms, error messages and microcopy",
          objectives: [
            "Build form fields with visible, programmatically linked labels and hints",
            "Write error messages that say what went wrong and how to fix it",
            "Write microcopy that names actions and uses people's own words",
          ],
          body: `Forms are where people give you information to get something done: book a room, sign up, pay. They are also where many people give up. Most form problems come from a small set of avoidable mistakes.

## Ask less

Every field costs effort. For each one, ask: what will we do with this answer, and do we need it now? A study-room booking needs a time, a group size and a way to contact the student. It probably does not need a phone number, a year of study and a reason for booking. Fewer questions means fewer chances to make mistakes and fewer reasons to abandon the form.

## Labels, hints and input types

**Every field needs a visible label**, positioned close to the field, usually above it. Text inside an empty field (what HTML calls placeholders) is not a substitute: it disappears as soon as someone starts typing, so they can't check what the field was for. It is often low contrast, and some assistive technologies don't treat it as a label.

The label must be **programmatically linked** to the field, so that screen readers announce it and clicking the label focuses the field. In HTML, the label's \`for\` attribute matches the input's \`id\`.

**Hints** go between the label and the field, and are linked with \`aria-describedby\` so screen readers read them too.

**Use the right input type and autocomplete.** \`type="email"\` brings up an email keyboard on phones. \`autocomplete="email"\` lets the browser fill in the user's address, which saves typing for everyone and helps people with motor or memory impairments. WCAG 1.3.5 Identify Input Purpose (Level AA) asks for this on fields that collect information about the user.

**Group related options.** A set of radio buttons needs a \`<fieldset>\` with a \`<legend>\` that asks the question, so that screen-reader users hear the question along with each option.

## Error messages

Good validation tells people about problems at a sensible time (usually when they submit, or when they leave a field, not on every keystroke) and explains how to fix them. WCAG requires errors to be identified in text (3.3.1, Level A) and, where possible, a suggested fix (3.3.3, Level AA).

A good error message:

- Says **what went wrong** and **how to fix it**, specifically.
- Uses **plain language**, never codes or jargon.
- **Doesn't blame** the user.
- Appears **next to the field**, and, for longer forms, in a summary at the top that links to each field.

| Unhelpful | Helpful |
|---|---|
| "Invalid input" | "Enter a group size between 2 and 8" |
| "Error 422" | "That room was booked by someone else a moment ago. Choose another room." |
| "You entered the wrong email!" | "Enter an email address ending in @example.ac.uk" |

Here is a field in its error state, with every part linked:

\`\`\`html
<label for="group-size">Group size</label>
<p id="group-size-hint" class="hint">Rooms hold between 2 and 8 people</p>
<p id="group-size-error" class="error-message">
  <span class="visually-hidden">Error:</span> Enter a group size between 2 and 8
</p>
<input id="group-size" name="group-size" type="number" inputmode="numeric"
       aria-describedby="group-size-hint group-size-error" aria-invalid="true">
\`\`\`

\`aria-invalid="true"\` tells assistive technology the field currently has an error, and \`aria-describedby\` makes screen readers read the hint and the error along with the label. The visually hidden "Error:" prefix gives screen-reader users the same signal that sighted users get from the red styling and icon.

\`visually-hidden\` is not built into HTML. You add the class to your own CSS. It hides text from view but keeps it available to screen readers:

\`\`\`css
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
\`\`\`

:::warning Misconception: people don't read, so wording doesn't matter
People skim, but they read the words they need at the moment they need them: the label on the field they're filling in, the text on the button they're about to press, the error that just stopped them. Those words carry most of the interface's meaning, so they deserve the most care.
:::

## Microcopy

**Microcopy** is the small text in an interface: labels, button text, hints, confirmations and empty-state messages.

- **Name the action on buttons.** "Book room 3.14" tells people what will happen; "Submit" and "OK" don't.
- **Use your users' words.** Research told you students say "book a room", not "create a reservation".
- **Be consistent.** If it's a "booking" on one screen, don't call it a "reservation" on the next.
- **Make destructive choices unambiguous.** A dialog titled "Cancel this booking?" with buttons "OK" and "Cancel" is confusing, because "Cancel" could mean either choice. Use "Cancel booking" and "Keep booking" instead.`,
          keyTerms: [
            { term: "Programmatic label", definition: "A label connected to its field in code (for example with for and id), so assistive technology announces it." },
            { term: "aria-describedby", definition: "An attribute that links a field to elements whose text describes it, such as a hint or error." },
            { term: "Autocomplete attribute", definition: "Tells the browser what information a field expects, so it can offer to fill it in." },
            { term: "Microcopy", definition: "The small pieces of interface text: labels, buttons, hints, errors and confirmations." },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Build an accessible booking form",
            prompt: `This booking form uses placeholder text instead of labels, has no grouping for the radio buttons and uses a \`<div>\` as its button.

Rewrite it so that:

- The email field has a visible \`<label for="email">\`, \`id="email"\`, \`type="email"\` and \`autocomplete="email"\`.
- The group size field has a \`<label for="group-size">\`, \`id="group-size"\`, and a hint with \`id="group-size-hint"\` that the input references with \`aria-describedby\`.
- The two room-type radio buttons are inside a \`<fieldset>\` with a \`<legend>\` containing "Room type", and each radio has an \`id\` and its own \`<label for="...">\` pointing to it.
- The form ends with a \`<button type="submit">\` that says **Find free rooms**.
- No input uses a \`placeholder\` attribute.`,
            starter: `<form>
  <input type="text" placeholder="Email">
  <input type="text" placeholder="Group size (2 to 8)">
  <p>Room type</p>
  <input type="radio" name="room-type" value="silent"> Silent
  <input type="radio" name="room-type" value="group"> Group
  <div class="button" onclick="submitForm()">Submit</div>
</form>`,
            solution: `<form>
  <label for="email">University email</label>
  <input id="email" name="email" type="email" autocomplete="email">

  <label for="group-size">Group size</label>
  <p id="group-size-hint" class="hint">Rooms hold between 2 and 8 people</p>
  <input id="group-size" name="group-size" type="number" inputmode="numeric" aria-describedby="group-size-hint">

  <fieldset>
    <legend>Room type</legend>
    <input type="radio" id="room-silent" name="room-type" value="silent">
    <label for="room-silent">Silent study</label>
    <input type="radio" id="room-group" name="room-type" value="group">
    <label for="room-group">Group study</label>
  </fieldset>

  <button type="submit">Find free rooms</button>
</form>`,
            checks: [
              { description: "The email field has a label linked with for=\"email\"", selector: "label[for='email']" },
              { description: "The email input has id=\"email\" and type=\"email\"", selector: "input#email[type='email']" },
              { description: "The email input has autocomplete=\"email\"", selector: "input#email[autocomplete='email']" },
              { description: "The group size field has a label linked with for=\"group-size\"", selector: "label[for='group-size']" },
              { description: "A hint with id=\"group-size-hint\" exists", selector: "#group-size-hint" },
              { description: "The group size input references the hint with aria-describedby", selector: "input#group-size[aria-describedby~='group-size-hint']" },
              { description: "The radio buttons are grouped in a fieldset with a \"Room type\" legend", selector: "fieldset legend", text: "Room type" },
              { description: "The fieldset contains two radio buttons", selector: "fieldset input[type='radio']", min: 2 },
              { description: "Each radio button has its own label", selector: "fieldset label[for]", min: 2 },
              { description: "A submit button says \"Find free rooms\"", selector: "button[type='submit']", text: "Find free rooms" },
              { description: "No input uses a placeholder attribute", selector: "input[placeholder]", min: 0, max: 0 },
              { description: "No div is used as a button", selector: "div[onclick]", min: 0, max: 0 },
            ],
            hints: [
              "Give each input an id, and add a <label for=\"...\"> with the same value just before it.",
              "Put the hint in an element with id=\"group-size-hint\" and add aria-describedby=\"group-size-hint\" to the input.",
              "Wrap both radios in <fieldset><legend>Room type</legend>…</fieldset>, giving each radio an id and its own label.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which is the most helpful error message when a student enters 12 in the group size field (maximum 8)?",
              options: [
                "\"Enter a group size between 2 and 8\"",
                "\"Invalid value\"",
                "\"Error: group_size out of range\"",
                "\"You entered too many people!\"",
              ],
              answer: 0,
              feedback: [
                "Correct: it is specific, says how to fix the problem and doesn't blame anyone.",
                "It says something is wrong but not what or how to fix it.",
                "It exposes a code name and gives no fix.",
                "It blames the user and still doesn't say what the limit is.",
              ],
              explain: "Good error messages say what went wrong and how to fix it, in plain words, without blame.",
            },
            {
              type: "multi",
              prompt: "Why is placeholder text a poor substitute for a visible label? Select all that apply.",
              options: [
                "It disappears when the person starts typing",
                "It is often styled with low contrast",
                "It makes the form fail HTML validation",
                "It can't be styled, so it never matches the brand's fonts",
              ],
              answers: [0,1],
              feedback: [
                "Yes: people lose the reminder of what the field is for, which especially affects people with memory impairments.",
                "Yes: it is usually light grey, which often fails contrast requirements.",
                "No: placeholder is valid HTML. The problems are about usability, not validity.",
                "No: placeholder text can be styled with the ::placeholder selector. The problems are that it disappears and is often faint.",
              ],
              explain: "Use a visible, programmatically linked label. Placeholder text can supplement it, but never replace it.",
            },
          ],
          takeaways: [
            "Ask only for what you need, and give every field a visible label linked with for and id.",
            "Link hints and errors with aria-describedby; use the right input type and autocomplete.",
            "Error messages say what went wrong and how to fix it, in plain words; buttons name the action they perform.",
          ],
          resources: [
            { title: "Forms Tutorial (W3C WAI)", url: "https://www.w3.org/WAI/tutorials/forms/", note: "Labels, grouping, instructions and validation" },
            { title: "Error message component (GOV.UK Design System)", url: "https://design-system.service.gov.uk/components/error-message/", note: "Research-based guidance on writing and presenting errors" },
          ],
        },
        {
          id: "usability-heuristics",
          title: "Nielsen's 10 usability heuristics",
          objectives: [
            "Name and explain Nielsen's 10 usability heuristics",
            "Recognise violations of each heuristic in realistic examples",
            "Run a heuristic evaluation and understand its limits",
          ],
          body: `A **heuristic** is a rule of thumb: not a precise law, but a reliable guide. In 1994, Jakob Nielsen published ten general principles for interface design, refined from earlier work with Rolf Molich. They are still the most widely used set of usability heuristics, and they give you a shared vocabulary for explaining *why* something is a problem.

## The ten heuristics

**1. Visibility of system status.** Keep people informed about what is going on, with timely feedback. *Violation:* after pressing "Book", nothing changes for five seconds.

**2. Match between the system and the real world.** Use words, concepts and conventions familiar to users, in a natural order. *Violation:* a menu item labelled "Resource allocation" instead of "Book a room".

**3. User control and freedom.** People make mistakes and need a clearly marked way out, such as undo, cancel or back. *Violation:* no way to cancel a booking once it's made, or a multi-step form that loses everything if you go back.

**4. Consistency and standards.** Don't make people wonder whether different words, situations or actions mean the same thing. Follow platform and industry conventions. *Violation:* "Booking" on one screen and "Reservation" on the next, or a logo that doesn't link to the home page.

**5. Error prevention.** Better than a good error message is a design that stops the problem happening. *Violation:* the date picker lets you choose dates in the past, then rejects them.

**6. Recognition rather than recall.** Make options, actions and information visible, so people don't have to remember them from one screen to the next. *Violation:* the confirmation step shows "Room 3.14" but not the date and time, so people must remember what they chose.

**7. Flexibility and efficiency of use.** Provide shortcuts that speed up frequent users without getting in the way of new ones. *Violation:* a student who books the same room every Tuesday must start from scratch every week.

**8. Aesthetic and minimalist design.** Interfaces shouldn't contain information that is irrelevant or rarely needed, because every extra element competes with the relevant ones. *Violation:* the room list shows twelve details per room, so capacity and availability get lost.

**9. Help users recognise, diagnose and recover from errors.** Error messages should use plain language, state the problem precisely and suggest a solution. *Violation:* "Error 409" when someone else has just booked the room.

**10. Help and documentation.** Ideally the system needs no explanation, but help may be needed; it should be easy to find, focused on the task and concise. *Violation:* booking rules are buried in a long PDF linked from the footer.

:::note Heuristic 8 is not "make it minimal"
"Aesthetic and minimalist design" is about removing content that competes with what matters, not about removing signifiers or useful information. A minimalist screen that hides the only button people need violates other heuristics.
:::

## Running a heuristic evaluation

A **heuristic evaluation** is an inspection: evaluators examine the interface against the heuristics and record problems. Nielsen recommends that several evaluators work **independently**, typically three to five, because each evaluator tends to find different problems.

1. **Agree the scope and tasks**, such as "book a room for tomorrow" and "cancel a booking".
2. **Each evaluator works alone**, going through the tasks at least twice: once to get a feel for the flow, then to inspect each screen.
3. **Record each problem** with where it happens, which heuristic it violates and why it matters.
4. **Merge the lists** and remove duplicates.
5. **Rate severity.** Nielsen's scale runs from 0 (not a usability problem) through 1 (cosmetic), 2 (minor), 3 (major) to 4 (usability catastrophe). Severity combines how often the problem occurs, how much it hurts when it does, and whether people can work around it.

:::warning Misconception: a heuristic evaluation replaces testing with users
Heuristic evaluation is fast and cheap, and it catches many obvious problems before you put a design in front of people. But it is experts *predicting* problems. It can miss problems that only real users with real goals encounter, and it can flag "problems" that don't trouble users at all. Use it to clean up a design before usability testing, not instead of testing.
:::

Each finding should be specific enough to act on. "Bad error handling" is not useful. "When a room is taken during booking, the error says 'Error 409' with no next step (heuristic 9, severity 3)" tells the team exactly what to fix and why.`,
          keyTerms: [
            { term: "Heuristic", definition: "A general rule of thumb used to guide or evaluate design." },
            { term: "Heuristic evaluation", definition: "An inspection in which evaluators check an interface against usability heuristics and record problems." },
            { term: "Severity rating", definition: "A score for how serious a usability problem is, combining frequency, impact and persistence." },
          ],
          exercise: {
            type: "match",
            title: "Heuristic or example?",
            prompt: "Match each heuristic to the problem that most clearly violates it.",
            pairs: [
              ["Visibility of system status", "After pressing \"Book\", nothing on the screen changes for several seconds"],
              ["Match between the system and the real world", "The menu calls room booking \"Resource allocation\""],
              ["User control and freedom", "There is no way to cancel a booking once it has been made"],
              ["Error prevention", "The date picker allows past dates, then rejects them after submission"],
              ["Recognition rather than recall", "The confirmation step shows the room but not the date and time you chose earlier"],
              ["Help users recognise, diagnose and recover from errors", "A failed booking shows only \"Error 409\""],
            ],
            explain:
              "Each example maps to the principle it breaks: missing feedback (1), system jargon (2), no way out (3), allowing an avoidable mistake (5), making people remember earlier choices (6) and an error message that doesn't explain or help (9).",
          },
          check: [
            {
              type: "single",
              prompt: "A booking form accepts \"31 February\" and only says the date is invalid after you submit. Which heuristic does a better design most directly apply?",
              options: [
                "Error prevention: only offer valid dates",
                "Help and documentation: explain valid dates in a help page",
                "Consistency and standards: use the same date format as other sites",
                "Flexibility and efficiency of use: add a keyboard shortcut",
              ],
              answer: 0,
              feedback: [
                "Correct: a design that doesn't allow impossible dates stops the error happening at all.",
                "Documentation helps less than prevention; most people won't read it before making the mistake.",
                "A familiar format is good practice, but \"31 February\" can be written in any format. It doesn't stop the impossible date being entered.",
                "Shortcuts speed up experts but don't stop invalid input.",
              ],
              explain: "Preventing an error is better than reporting it well. Constrain input to valid values where you can.",
            },
            {
              type: "fill",
              prompt: "Nielsen's sixth heuristic is \"Recognition rather than ____\".",
              accept: ["recall"],
              explain: "Recognition rather than recall: make options and information visible so people don't have to remember them.",
            },
          ],
          takeaways: [
            "Nielsen's 10 heuristics give you a shared vocabulary for explaining why something is a usability problem.",
            "Run heuristic evaluations with several independent evaluators, then merge findings and rate severity from 0 to 4.",
            "Heuristic evaluation predicts problems; it complements usability testing but never replaces it.",
          ],
          resources: [
            { title: "10 Usability Heuristics for User Interface Design", url: "https://www.nngroup.com/articles/ten-usability-heuristics/", note: "Nielsen Norman Group's description of each heuristic" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Students tap \"Cancel booking\". The page reloads and looks exactly the same, except that the booking has quietly disappeared from a list further down the page. Several students tap the button again, or phone the library to check.",
            prompt: "Which heuristic is most clearly violated?",
            options: ["Visibility of system status", "Aesthetic and minimalist design", "Flexibility and efficiency of use", "Help and documentation"],
            answer: 0,
            feedback: [
              "Correct: the system doesn't tell people what happened, so they can't tell whether the action worked.",
              "The problem isn't extra content; it's missing feedback.",
              "Shortcuts for expert users aren't the issue here.",
              "No amount of documentation fixes missing feedback at the moment of action.",
            ],
            explain: "People need timely, noticeable feedback after an action. A confirmation message such as \"Booking for Room 3.14 cancelled\" would fix it.",
          },
          {
            type: "single",
            prompt: "What is a signifier?",
            options: [
              "A perceivable cue that shows people what action is possible and where",
              "A possible action between an object and a person",
              "The time the system takes to respond",
              "A message that appears after an error to explain it",
            ],
            answer: 0,
            feedback: [
              "Correct: button shapes, underlines and field borders are signifiers.",
              "That is an affordance. A signifier is the cue that tells people the action is there.",
              "Response time relates to feedback, not signifiers.",
              "That is feedback about an error, not a cue for action.",
            ],
            explain: "Signifiers communicate what can be done. Without them, available actions may go unnoticed.",
          },
          {
            type: "code",
            language: "html",
            prompt: "Fill in the attribute value so the browser can offer to fill in the user's email address.",
            code: `<label for="email">University email</label>
<input id="email" name="email" type="email" autocomplete="____">`,
            accept: ["email"],
            explain: "autocomplete=\"email\" identifies the field's purpose, so browsers and assistive technologies can help fill it in (WCAG 1.3.5).",
          },
          {
            type: "debug",
            language: "html",
            prompt: "Clicking the label doesn't focus the field, and screen readers don't announce the label. The booking script reads this field with getElementById(\"group-size\"), so its id must stay as it is. Click the line with the bug.",
            code: `<form>
  <label for="group">Group size</label>
  <p id="size-hint" class="hint">Between 2 and 8 people</p>
  <input id="group-size" type="number" aria-describedby="size-hint">
  <button type="submit">Find free rooms</button>
</form>`,
            answerLine: 2,
            fix: `  <label for="group-size">Group size</label>`,
            explain: "The label's for value must exactly match the input's id. \"group\" doesn't match \"group-size\", so the two aren't linked. The script depends on the id \"group-size\", so the label on line 2 is the line to fix.",
          },
          {
            type: "multi",
            prompt: "Which qualities make an error message helpful? Select all that apply.",
            options: [
              "It says what went wrong in plain language",
              "It explains how to fix the problem",
              "It appears next to the relevant field",
              "It includes the internal error code so users can search for it",
              "It doesn't blame the person",
            ],
            answers: [0,1,2,4],
            feedback: [
              "Yes: people need to understand the problem.",
              "Yes: a suggested fix is what lets people recover.",
              "Yes: placement connects the message to the field that needs changing.",
              "No: codes mean nothing to most users. Log them for the team if needed, but don't make them the message.",
              "Yes: neutral wording keeps people focused on fixing the problem instead of feeling at fault.",
            ],
            explain: "Helpful error messages are specific, plain, placed in context, free of blame and tell people how to recover.",
          },
          {
            type: "order",
            prompt: "Put the steps of a heuristic evaluation in order.",
            items: [
              "Agree the scope and the tasks to evaluate",
              "Each evaluator inspects the interface independently",
              "Record each problem with its location and the heuristic it violates",
              "Merge the evaluators' lists and remove duplicates",
              "Rate the severity of each problem",
            ],
            explain: "Independent inspection comes before merging, so evaluators don't influence each other. Severity is rated on the merged list so each problem is rated once, with all the evidence.",
          },
          {
            type: "fill",
            prompt: "On Nielsen's severity scale, a rating of ____ means a usability catastrophe that must be fixed before release.",
            accept: ["4", "four"],
            explain: "The scale runs from 0 (not a usability problem) through 1 (cosmetic), 2 (minor) and 3 (major) to 4 (usability catastrophe).",
          },
        ],
      },
    },
    {
      id: "accessibility-and-testing",
      title: "Accessibility and usability testing",
      summary: "Apply the WCAG principles in everyday design decisions, then plan, run and synthesise usability tests and turn findings into improvements.",
      lessons: [
        {
          id: "accessibility-essentials",
          title: "Accessibility essentials: POUR in practice",
          objectives: [
            "Explain the four WCAG principles (POUR) with examples",
            "Write useful alternative text and keep keyboard focus visible",
            "Design motion and colour use that doesn't exclude people",
          ],
          body: `Accessibility means people with disabilities can perceive, understand, navigate and interact with what you make. That includes blind people using screen readers, people with low vision using magnification, people who can't use a mouse, Deaf and hard-of-hearing people, and people with cognitive, learning or neurological disabilities. Many design decisions that help them also help everyone else: captions help people in noisy places, good contrast helps people in sunlight, and keyboard support helps anyone with a broken trackpad.

## WCAG and its four principles

The **Web Content Accessibility Guidelines** (WCAG) are the W3C's standard for web accessibility. The current version, WCAG 2.2, was published as a W3C Recommendation in October 2023. Its testable requirements are called **success criteria**, and each has a level: **A** (the minimum), **AA** (the level projects usually target) and **AAA** (the highest).

All the criteria sit under four principles, often remembered as **POUR**:

| Principle | Meaning | Examples |
|---|---|---|
| **Perceivable** | People can perceive the information, through at least one sense | Text alternatives for images; captions for video; sufficient contrast; not relying on colour alone |
| **Operable** | People can operate the interface | Everything works with a keyboard; focus is visible; enough time; nothing flashes dangerously |
| **Understandable** | People can understand the content and how the interface behaves | Clear labels and instructions; helpful errors; consistent navigation; predictable behaviour |
| **Robust** | Content works reliably with assistive technologies | Semantic HTML; custom controls expose their name, role and state; status messages are announced |

## Text alternatives

Every meaningful image needs a text alternative (WCAG 1.1.1, Level A). In HTML, that's the \`alt\` attribute. Write alt text that does the image's *job*:

\`\`\`html
<!-- Informative: describe what matters in context -->
<img src="room-314.jpg" alt="Room 3.14: a table for six with a wall-mounted screen">

<!-- Functional: an icon-only button describes the action, not the picture -->
<button type="button"><img src="bin.svg" alt="Cancel booking for Room 3.14"></button>

<!-- Decorative: an empty alt tells screen readers to skip it -->
<img src="divider-swirl.svg" alt="">
\`\`\`

Don't start with "Image of"; screen readers already announce that it's an image. And don't leave \`alt\` out entirely: without it, some screen readers read the file name instead.

## Keyboard access and visible focus

Many people navigate with a keyboard or with devices that act like one, such as switch controls. All functionality must work from the keyboard (2.1.1, Level A), and focus must never get stuck (2.1.2). The keyboard **focus indicator**, usually an outline, shows where you are; WCAG requires it to be visible (2.4.7, Level AA).

:::warning Misconception: remove the outline because it looks ugly
Designers often hide the default focus outline with \`outline: none\`. For a keyboard user, that's like hiding the mouse pointer. If you dislike the default, replace it with a better one; never remove it.
:::

\`\`\`css
/* Show a strong focus ring for keyboard users */
:focus-visible {
  outline: 3px solid #0b0c0c;
  outline-offset: 2px;
}
\`\`\`

\`:focus-visible\` applies when the browser judges that a focus indicator is useful, such as when someone is tabbing, so mouse users won't see rings on every click. Make sure the ring contrasts at least 3:1 with its surroundings.

**Test it yourself:** put your mouse aside and try to book a room using Tab, Shift+Tab, Enter, Space and the arrow keys. Can you reach everything? Can you always see where you are? Does the order make sense?

## Colour and motion

You met two colour rules in module 3: text contrast (4.5:1, or 3:1 for large text) and never relying on colour alone. Motion needs care too:

- Content must not flash more than three times in any one second (2.3.1, Level A), because flashing can trigger seizures.
- Anything that moves, blinks or scrolls automatically for more than five seconds needs a way to pause, stop or hide it (2.2.2, Level A).
- Large movement effects, such as parallax scrolling or zooming transitions, can make people with vestibular disorders feel dizzy or sick. Respect the operating-system setting that asks for less motion:

\`\`\`css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
\`\`\`

## What WCAG 2.2 added

WCAG 2.2 kept the other 2.1 criteria, removed one obsolete criterion (4.1.1 Parsing) and added nine. The six at levels A and AA shape everyday design:

| Criterion | Level | What it asks |
|---|---|---|
| 2.4.11 Focus Not Obscured (Minimum) | AA | A focused control isn't completely hidden, for example by a sticky header or cookie banner |
| 2.5.7 Dragging Movements | AA | Anything done by dragging can also be done with simple taps or clicks |
| 2.5.8 Target Size (Minimum) | AA | Click and tap targets are at least 24 by 24 CSS pixels. Exceptions: enough spacing (a 24-pixel circle centred on each small target doesn't overlap another target or its circle), a link inside a sentence, an unchanged browser default control, another control of sufficient size on the page that does the same job, or a size that is essential |
| 3.2.6 Consistent Help | A | Help, such as a contact link, sits in the same place on every page that has it |
| 3.3.7 Redundant Entry | A | People aren't asked to type the same information twice in one process |
| 3.3.8 Accessible Authentication (Minimum) | AA | Signing in doesn't depend on solving, remembering or transcribing something (such as a puzzle or a code to copy) without an alternative |

## Accessibility is a design job, from the start

Accessibility is cheapest when it shapes early decisions: structure, colour tokens, component states and copy. Bolted on at the end, it means rework. Automated checkers are useful for catching some problems, such as missing alt attributes or low text contrast, but they can't judge whether alt text is meaningful or whether a keyboard user can actually complete a booking. That takes human judgement, and ideally testing with disabled people.`,
          keyTerms: [
            { term: "POUR", definition: "The four WCAG principles: Perceivable, Operable, Understandable, Robust." },
            { term: "Success criterion", definition: "A testable WCAG requirement, rated Level A, AA or AAA." },
            { term: "Alt text", definition: "A text alternative for an image that conveys its content or function." },
            { term: "Focus indicator", definition: "The visible marker, usually an outline, showing which element has keyboard focus." },
          ],
          exercise: {
            type: "classify",
            title: "Sort the requirements into POUR",
            prompt: "Sort each accessibility requirement under the WCAG principle it belongs to.",
            categories: ["Perceivable", "Operable", "Understandable", "Robust"],
            items: [
              { text: "Images have text alternatives that describe their content or function", category: "Perceivable" },
              { text: "Body text has a contrast ratio of at least 4.5:1", category: "Perceivable" },
              { text: "Every control can be used with a keyboard alone", category: "Operable" },
              { text: "A visible focus indicator shows where keyboard focus is", category: "Operable" },
              { text: "Error messages explain what went wrong and how to fix it", category: "Understandable" },
              { text: "Navigation appears in the same place on every page", category: "Understandable" },
              { text: "A custom toggle exposes its name, role and on/off state to assistive technology", category: "Robust" },
              { text: "Status messages are exposed so screen readers announce them without moving focus", category: "Robust" },
            ],
            explain:
              "Perceivable is about getting information to people's senses (alt text, contrast). Operable is about using the controls (keyboard, focus). Understandable is about clarity and predictability (errors, consistent navigation). Robust is about working with assistive technology (exposing name, role, state and status messages).",
          },
          check: [
            {
              type: "single",
              prompt: "An icon-only button shows a bin icon and cancels a booking. What is the best alt text for the icon image?",
              options: ["\"Cancel booking\"", "\"Image of a bin\"", "\"bin.svg\"", "An empty alt, because it's just an icon"],
              answer: 0,
              feedback: [
                "Correct: for a functional image, the alternative describes the action, which becomes the button's accessible name.",
                "Screen readers already announce images, and \"bin\" describes the picture, not what pressing it does.",
                "A file name is meaningless to users.",
                "An empty alt would leave the button with no accessible name, so screen-reader users wouldn't know what it does.",
              ],
              explain: "Alt text should do the image's job. In a button, the job is the action.",
            },
            {
              type: "scenario",
              scenario: "A designer adds `*:focus { outline: none; }` to the stylesheet because the outlines \"look messy\" in screenshots.",
              prompt: "What should you recommend?",
              options: [
                "Replace the outline with a clear custom style, e.g. via :focus-visible",
                "Keep it: mouse users are the majority, and they find outlines distracting",
                "Keep it, but add a note to the help pages explaining how to use the keyboard",
                "Keep it, and give links and buttons a stronger hover style instead",
              ],
              answer: 0,
              feedback: [
                "Correct: keyboard users need to see where they are (WCAG 2.4.7). A designed focus style can look good and work, rather than removing it.",
                "Keyboard users can't use the interface if they can't see focus. Accessibility isn't decided by majority.",
                "Help pages don't make an invisible focus visible.",
                "Hover styles show where the mouse is. Keyboard users don't move a pointer, so they still can't see where focus is (WCAG 2.4.7).",
              ],
              explain: "Never remove focus indicators. Design a better one instead.",
            },
            {
              type: "single",
              prompt: "In a booking app, each \"Remove guest\" button is a 16 by 16 CSS pixel icon with a clear accessible name and strong contrast. The icons sit right next to each other. Which WCAG 2.2 success criterion do they fail?",
              options: ["2.5.8 Target Size (Minimum)", "1.4.11 Non-text Contrast", "2.4.7 Focus Visible", "2.5.7 Dragging Movements"],
              answer: 0,
              feedback: [
                "Correct: targets must be at least 24 by 24 CSS pixels, and these are smaller and too close together for the spacing exception.",
                "The icons have strong contrast, so non-text contrast isn't the problem.",
                "Nothing here says the focus indicator is missing; the problem is how small the targets are.",
                "Removing a guest is a tap, not a drag, so dragging movements don't apply.",
              ],
              explain: "2.5.8 Target Size (Minimum), new in WCAG 2.2 at level AA, asks for targets of at least 24 by 24 CSS pixels. These icons can pass only by being spaced so that a 24-pixel circle centred on each doesn't overlap another, which adjacent 16-pixel icons can't meet. The other exceptions (inline text, browser default size, an equivalent larger control, essential) don't apply here.",
            },
          ],
          takeaways: [
            "WCAG's four principles are Perceivable, Operable, Understandable and Robust; most organisations aim for Level AA.",
            "Alt text does the image's job: describe content, describe the action for functional images, use alt=\"\" for decoration.",
            "Everything must work by keyboard with visible focus; respect reduced-motion preferences and avoid flashing.",
          ],
          resources: [
            { title: "Images Tutorial (W3C WAI)", url: "https://www.w3.org/WAI/tutorials/images/", note: "How to write alt text for different kinds of images" },
            { title: "prefers-reduced-motion (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion", note: "Reference for the reduced-motion media feature" },
          ],
        },
        {
          id: "planning-usability-tests",
          title: "Planning and running a usability test",
          objectives: [
            "Write realistic, non-leading test tasks with clear success criteria",
            "Facilitate a think-aloud session without steering the participant",
            "Explain how many participants to test and why, including the caveats",
          ],
          body: `A **usability test** is simple in principle: a representative person tries to complete realistic tasks with your design while you watch and listen. Nothing reveals problems faster. You will see people miss the button you thought was obvious and misread the label you thought was clear.

## Plan the test

**1. Set goals.** What do you need to learn? "Can students book a room for a specific time without help?" and "Do they understand the confirmation?" are testable goals.

**2. Recruit representative participants.** Test with people like your real users: for the library service, students, including at least some who book at short notice on their phones. Include disabled people and people who use assistive technology; they will find problems no one else does. Colleagues who built the product are the worst possible participants, because they already know how it works.

**3. Write tasks.** A good task is a realistic **scenario with a goal**, not a set of instructions:

| Weak task | Better task |
|---|---|
| "Click 'Book a room' and select 2pm." | "Your group needs somewhere to rehearse a presentation tomorrow at 2pm. Find and book a room." |
| "Use the filter to find rooms with screens." | "You want to practise with slides on a big screen. Find a room that would work." |

The weak tasks use the interface's own words, which tells people where to click and hides findability problems. Decide in advance what counts as **success** for each task, such as "a room for at least four people booked for 2pm tomorrow".

**4. Prepare the prototype and script.** The prototype can be paper, a clickable mock-up or working HTML. The script keeps sessions consistent: introduction, consent, warm-up questions, tasks, follow-up questions and thanks.

**5. Run a pilot.** Try the whole session with one person first. You will almost always find a confusing task or a broken link in the prototype.

## Think-aloud

In the **think-aloud protocol**, participants say what they're thinking as they work: what they're looking for, what they expect, what confuses them. It shows you *why* people do what they do, not just what they do.

The facilitator's job is to stay neutral:

- **Explain that you're testing the design, not them.** "If something is confusing, that's exactly what we need to find out."
- **Don't help or hint.** If they ask "Should I click this?", reflect it back: "What would you expect it to do?"
- **Prompt gently when they go quiet:** "What are you thinking now?"
- **Don't defend the design.** If they criticise it, say "Thank you, that's useful" and write it down.

A second person taking notes lets the facilitator concentrate on the participant. Thinking aloud can slightly change how people work, so don't treat timing data from think-aloud sessions as precise measurements.

## How many participants?

You'll often hear that "five users find 85% of problems". The claim has a specific source and important conditions. Jakob Nielsen and Tom Landauer published a mathematical model in 1993 of how many problems are found as you add test participants. In the projects they studied, a single participant revealed on average about 31% of the problems; at that rate, the model predicts that five participants uncover roughly 85%. In a 2000 article, Nielsen used this to argue for testing with about five users per round and spending the rest of the budget on further rounds.

The caveats matter:

- The 31% figure is an **average**. In a large or complex product, or with very varied users, each participant may reveal a smaller share, and five will find fewer problems. Other researchers have reported cases where five participants missed important problems.
- The model assumes participants are **similar**. If you have distinct groups, such as students and library staff, test each group.
- It applies to **qualitative** testing aimed at finding problems. Measuring things like average task time with confidence needs many more participants.
- The real argument is for **iteration**: three rounds of five participants, fixing problems between rounds, teach you more than one round of fifteen, because later rounds test your fixes and reveal problems the first ones were hiding.

For a small project like this course's capstone, three participants is a minimum that still reveals the most obvious problems; five is better, and a second round is better still.

:::warning Misconception: a test with a few people proves the design works
A small qualitative test is excellent at *finding* problems and poor at *proving their absence*. If five people complete a task, you know it's possible, not that everyone will succeed.
:::`,
          keyTerms: [
            { term: "Usability test", definition: "A session in which a representative user attempts realistic tasks while a facilitator observes." },
            { term: "Think-aloud protocol", definition: "Participants say what they are thinking while they use the design." },
            { term: "Pilot test", definition: "A trial run of the test session to find problems with tasks, script or prototype." },
            { term: "Facilitator", definition: "The person who runs a test session, gives tasks and stays neutral." },
          ],
          exercise: {
            type: "order",
            title: "Run a test session",
            prompt: "Put the parts of a moderated usability test session into the order you would run them.",
            items: [
              "Welcome the participant and explain you are testing the design, not them",
              "Explain recording and get informed consent",
              "Ask a few warm-up questions about how they currently book rooms",
              "Explain thinking aloud and let them practise briefly",
              "Give the tasks one at a time and observe without helping",
              "Ask follow-up questions about moments that seemed difficult",
              "Thank them and explain what happens with their data",
            ],
            explain:
              "Putting people at ease and getting consent come before anything is recorded. Warm-up questions give context for their behaviour. Practising think-aloud makes the task data richer. Follow-up questions come after the tasks so they don't influence behaviour, and the session ends by closing the loop on their data.",
          },
          check: [
            {
              type: "single",
              prompt: "Which task is best for testing whether students can find the room-booking feature?",
              options: [
                "\"You need a quiet place to work with two friends this afternoon. Find somewhere you could use.\"",
                "\"Click the 'Book a room' link in the top menu.\"",
                "\"Do you think the 'Book a room' link is easy to find?\"",
                "\"Use the booking system to book a room for three people this afternoon.\"",
              ],
              answer: 0,
              feedback: [
                "Correct: a realistic goal that doesn't use the interface's words, so it tests whether people can find the feature themselves.",
                "It gives the answer away by telling them exactly where to click.",
                "It asks for an opinion instead of observing behaviour, and it names the link.",
                "It names the feature, so it can't show whether people would find it on their own.",
              ],
              explain: "Tasks should be realistic goals that avoid the interface's own labels, so you observe whether people can find their way.",
            },
            {
              type: "scenario",
              scenario: "Your team can afford fifteen test sessions this term for the booking redesign.",
              prompt: "Which plan will most likely improve the design the most?",
              options: [
                "Three rounds of five sessions, fixing problems between rounds",
                "One round of fifteen sessions at the end, so every problem is found at once",
                "Fifteen sessions with members of the design team",
                "Skip testing and spend the budget on a heuristic evaluation",
              ],
              answer: 0,
              feedback: [
                "Correct: iteration lets you check your fixes and uncover problems that earlier issues were masking.",
                "Many later sessions will repeat the same findings, and there's no time left to test the fixes.",
                "The team already knows how the design works, so they can't reveal real users' problems.",
                "Heuristic evaluation is useful but predicts problems rather than observing them; it complements testing.",
              ],
              explain: "Nielsen's argument for small samples is really an argument for iterating: test, fix, test again.",
            },
          ],
          takeaways: [
            "Write tasks as realistic goals with success criteria, avoiding the interface's own words.",
            "In think-aloud sessions, stay neutral: don't help, don't defend, reflect questions back.",
            "\"Five users\" comes from Nielsen and Landauer's model with specific assumptions; the real lesson is to test small and iterate.",
          ],
          resources: [
            { title: "Why You Only Need to Test with 5 Users (Nielsen Norman Group)", url: "https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/", note: "Nielsen's 2000 article explaining the model and its assumptions" },
          ],
        },
        {
          id: "synthesis-and-iteration",
          title: "Synthesising findings and iterating",
          objectives: [
            "Separate observations from interpretations in test notes",
            "Cluster, count and rate findings by severity",
            "Turn findings into prioritised design changes and plan the next round",
          ],
          body: `A usability test produces a pile of notes, recordings and impressions. **Synthesis** turns that pile into a short list of problems, with evidence, ranked by how much they matter, so the team knows what to change.

## Write observations, then interpret

During and right after each session, capture **observations**: what the participant did and said, as specifically as possible.

- **Observation:** "Opened 'Resources', then 'Services', then went back to the home page. Said: 'I thought booking would be under Services.'"
- **Interpretation:** "The navigation labels don't match where students expect booking to be."

Keep them separate. Observations are evidence; interpretations are your theory about that evidence. If you only write interpretations, you can't check them later, and your first theory tends to stick even when the evidence doesn't support it.

Write up each session on the same day, while you still remember it.

## Cluster and count

**Affinity mapping** is a simple way to find patterns. Write each observation on its own note (paper or digital), then group notes that seem to describe the same underlying problem. Name each cluster with a statement of the problem: "Students can't tell which rooms are free until they choose one."

Then **count**: how many participants hit each problem? With five participants, "four of five" is a strong pattern. But don't dismiss a problem because only one person hit it. If that one person couldn't complete the booking at all, it may still be serious, especially if they represent a group, such as screen-reader users, you only had one of.

## Rate severity

Rate each problem's severity, for example on Nielsen's 0 to 4 scale from the previous module, considering:

- **Frequency:** how many people hit it?
- **Impact:** did it block the task, cause an error or just slow people down?
- **Persistence:** will people overcome it once they learn, or will it trip them up every time?

## Write findings people can act on

A good finding has four parts: the **problem**, the **evidence**, the **severity** and a **recommendation**.

| Problem | Evidence | Severity | Recommendation |
|---|---|---|---|
| Students choose a room before they can see if it's free | 4 of 5 picked a full room first; 2 gave up | 4 | Ask for date and time first, then show only free rooms |
| The confirmation doesn't say which floor the room is on | 3 of 5 asked "where is that?" | 3 | Show floor and a map link on the confirmation |
| "Resources" label didn't help anyone find booking | 2 of 5 opened it looking for booking | 2 | Add "Book a study room" to the main navigation |
| Participants liked the room photos | 5 of 5 mentioned them positively | — | Keep them |

Include what worked. Positive findings stop a team from accidentally "fixing" something that already helps people.

:::warning Misconception: users' suggestions are the fix
Participants often suggest solutions: "Just add a big calendar." Record the suggestion, but treat it as evidence of a *problem* ("I couldn't see when rooms were free") rather than as a design specification. Your job is to solve the problem; their suggestion is one option among several.
:::

## Prioritise, change, retest

Use severity and effort, as you did in module 2, to decide what to change first. Severity 4 and 3 problems usually come first. Then change the design and **test again**. The second round checks whether your fixes worked and often uncovers problems the first round's bigger issues were hiding: once people can find free rooms, you may discover that they can't tell which rooms have screens.

Measure against the success metrics you set when you defined the problem. If first-attempt booking success was the goal, report it for each round. That turns "we think it's better" into "in round one, one of five students booked successfully on their first attempt; in round two, four of five did".

## Share it simply

A one-page summary with the top findings, a few short video clips or quotes, and clear recommendations will be read. A forty-page report usually won't. Watching a real student struggle for two minutes persuades stakeholders more than any chart.`,
          keyTerms: [
            { term: "Synthesis", definition: "Turning raw research data into patterns, findings and recommendations." },
            { term: "Affinity mapping", definition: "Grouping individual observations into clusters that reveal shared problems." },
            { term: "Observation", definition: "A factual record of what a participant did or said, kept separate from interpretation." },
            { term: "Finding", definition: "A problem or success supported by evidence, with a severity and a recommendation." },
          ],
          exercise: {
            type: "classify",
            title: "Tag test findings with heuristics",
            prompt: "These observations come from a usability test of the booking prototype. Sort each one under the heuristic it most clearly shows a problem with.",
            categories: ["Visibility of system status", "Match between the system and the real world", "Error prevention", "Recognition rather than recall"],
            items: [
              { text: "After pressing \"Book\", a participant pressed it again because nothing seemed to happen", category: "Visibility of system status" },
              { text: "A participant asked whether the booking had gone through, because the page looked the same", category: "Visibility of system status" },
              { text: "A participant hesitated at \"Allocate resource\", saying \"Is that where I book?\"", category: "Match between the system and the real world" },
              { text: "Two participants didn't recognise \"Pod B\" as one of the study rooms", category: "Match between the system and the real world" },
              { text: "A participant booked a time that had already passed, and only then saw an error", category: "Error prevention" },
              { text: "A participant typed a group size of 20 for a room that holds 6, and the form accepted it until the final step", category: "Error prevention" },
              { text: "On the confirm screen, a participant scrolled back up to check which time they'd picked", category: "Recognition rather than recall" },
              { text: "A participant had to remember a room code from the previous page to enter it in a search box", category: "Recognition rather than recall" },
            ],
            explain:
              "Tagging findings with heuristics helps explain why each problem happens and points towards fixes: show progress and confirmation (status), use students' words (real world), stop invalid choices before they're made (prevention), and keep earlier choices visible (recognition).",
          },
          check: [
            {
              type: "single",
              prompt: "Which of these is an observation rather than an interpretation?",
              options: [
                "\"Scrolled past the 'Book' button twice, then asked 'How do I book this?'\"",
                "\"The button is badly designed\"",
                "\"Users find the layout confusing, especially the area around the Book button\"",
                "\"The participant felt frustrated by the colours and lost interest in the page\"",
              ],
              answer: 0,
              feedback: [
                "Correct: it records exactly what happened and what was said, which anyone can check.",
                "That's a judgement. Record what happened that led you to it.",
                "That's a generalisation from one or more sessions, not a specific record.",
                "That's an interpretation of the person's feelings; record what they actually did and said.",
              ],
              explain: "Observations are specific records of behaviour and speech. Interpretations come later, from patterns across observations.",
            },
          ],
          takeaways: [
            "Record observations first and keep them separate from interpretations.",
            "Cluster observations, count how many people hit each problem and rate severity by frequency, impact and persistence.",
            "Write findings with evidence and recommendations, include what worked, then change the design and test again.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "A purely decorative image should have an ____ alt attribute (alt=\"\") so screen readers skip it.",
            accept: ["empty", "blank", "null"],
            explain: "alt=\"\" marks an image as decorative. Leaving alt out entirely is different: some screen readers then read the file name.",
          },
          {
            type: "code",
            language: "html",
            prompt: "Fill in the blank so screen readers know the page is in English (WCAG 3.1.1 Language of Page).",
            code: `<!doctype html>
<html lang="____">
  <head><title>Book a study room</title></head>
</html>`,
            accept: ["en", "en-GB", "en-US", "en-AU", "en-CA", "en-IE", "en-IN", "en-NZ", "en-ZA"],
            explain: "The lang attribute tells assistive technology which language to use for pronunciation. \"en\" (or a regional variant such as \"en-GB\") means English.",
          },
          {
            type: "multi",
            prompt: "Which of these can an automated accessibility checker reliably detect on its own? Select all that apply.",
            options: [
              "An image with no alt attribute",
              "Whether an image's alt text is meaningful",
              "Plain text that fails the 4.5:1 contrast ratio",
              "Whether the keyboard focus order makes sense for the task",
            ],
            answers: [0, 2],
            feedback: [
              "Yes: a missing attribute is a simple, checkable fact.",
              "No: judging whether alt text conveys the right information needs a human.",
              "Yes: for plain text on a solid background, contrast can be calculated.",
              "No: a tool can list the order, but a person must judge whether it makes sense.",
            ],
            explain: "Automated tools catch mechanical problems. Meaning, sense and task completion need human testing.",
          },
          {
            type: "scenario",
            scenario: "A homepage banner slides through five promotions automatically, forever. A participant using screen magnification keeps losing their place as the content moves.",
            prompt: "What does WCAG require here?",
            options: [
              "A way to pause, stop or hide it, since it moves for over five seconds",
              "Nothing, because promotional banners count as decorative content under WCAG",
              "Only that each slide has enough colour contrast against its background",
              "That an aria-live region reads out each new promotion when the slide changes",
            ],
            answer: 0,
            feedback: [
              "Correct: Pause, Stop, Hide (2.2.2, Level A) applies to content that starts automatically, moves for more than five seconds and is shown alongside other content.",
              "Promotions carry information, and the motion itself causes the barrier.",
              "Contrast matters, but it doesn't solve the movement problem.",
              "Announcing every slide adds noise for screen reader users and does nothing for people losing their place as it moves. WCAG requires a way to pause, stop or hide it.",
            ],
            explain: "Auto-moving content that lasts more than five seconds needs a pause, stop or hide control.",
          },
          {
            type: "single",
            prompt: "What did Nielsen and Landauer's model, as discussed in Nielsen's 2000 article, actually support?",
            options: [
              "About five users per round in qualitative tests, under its assumptions, over several rounds",
              "That five users find about 85% of problems in any product, so one round of testing is enough",
              "That quantitative metrics such as task time can be measured precisely with only five users",
              "That you never need more than one round of testing",
            ],
            answer: 0,
            feedback: [
              "Correct: the figure assumes each user reveals around 31% of problems, the average in the projects studied, and the argument is for small, repeated rounds.",
              "The 85% is a model prediction under an average assumption, not a guarantee for every product, and the article argues for several rounds.",
              "Quantitative measurement needs many more participants.",
              "The point of small rounds is to leave budget for further rounds after fixing problems.",
            ],
            explain: "Quote the five-user guidance with its assumptions: qualitative testing, similar users, an average discovery rate, and iteration.",
          },
          {
            type: "order",
            prompt: "Put these synthesis steps in order.",
            items: [
              "Write up observations from each session on the same day",
              "Group related observations into clusters",
              "Count how many participants hit each problem",
              "Rate each problem's severity",
              "Prioritise changes and update the design",
              "Test the revised design with new participants",
            ],
            explain: "Evidence first, then patterns, then how widespread and serious each problem is, then action, then a new round of testing to check the fixes.",
          },
          {
            type: "short",
            prompt: "A participant says, \"You should just add a big calendar to the booking page.\" How should you treat this comment in your synthesis? Answer in two or three sentences.",
            modelAnswer:
              "Record it, but treat it as evidence of an underlying problem, probably that they couldn't see when rooms were free, rather than as the solution to build. Check whether other participants showed the same problem, then consider several ways to solve it, of which a calendar is only one, and test the chosen design.",
            keyPoints: [
              "Suggestions point to an underlying problem",
              "Identify the problem and check it against other participants",
              "Explore and test solutions rather than adopting the suggestion directly",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Design and test an accessible study-room booking service",
    brief: `Your university library wants students to be able to book a group study room quickly, on any device, including students who use screen readers, keyboards or magnification. Today, students choose a room before they can see whether it's free, many give up, and some can't find the room once they've booked it.

Your job is to take this small, real-world task through the whole design process you learned in this course: research, problem definition, structure, visual and interaction design, accessibility, and usability testing with real people.

If you have no access to a library, you may choose a different small booking task of similar size, such as booking a sports court, a laundry slot or a community-centre room. Keep the scope to **one task** done well: finding and booking a slot, plus seeing and cancelling the booking.

Deliver a single document or folder containing your research summary, problem statement, flow, wireframes, a high-fidelity prototype, an accessibility review, and a usability test report with at least one round of changes.

Make the prototype in one of two forms. Both are marked against the same rubric.

- **A design-tool prototype.** Make a clickable mock-up in any design tool, with a frame 320 pixels wide for every screen and state. Add notes for what a mock-up can't do: each field's label and hint, its error message, the order in which the keyboard reaches the controls, what the focus indicator looks like, the alt text for images and icons, and which status messages screen readers should announce.
- **An HTML prototype.** Choose this only if you can already build and style a simple web page, because this course doesn't teach page building. Use the markup patterns from the navigation and form exercises. No scripting is needed: link the pages together, and build each empty, error and success state as its own page.`,
    requirements: [
      "A research summary based on interviews or observation with at least 3 people, recording consent, key observations, quotes and patterns",
      "An evidence-based, solution-neutral problem statement and at least 2 success metrics with how you will measure them",
      "A user flow with an entry point, decision points and at least 2 designed unhappy paths (for example, no rooms free and booking failed)",
      "Annotated low-fidelity wireframes for every screen in the flow, including empty, loading and error states",
      "A high-fidelity prototype, as a clickable mock-up or HTML pages, using a defined type scale, spacing scale and named colour tokens (static screens are enough, with each screen and state as its own frame or page)",
      "All text meets WCAG AA contrast (4.5:1, or 3:1 for large text), and component boundaries and focus indicators meet 3:1",
      "Every form field has a visible label, linked to its field in HTML or named in a note on a mock-up; errors are shown in text with a suggested fix; colour is never the only signal",
      "Keyboard use is designed: an HTML prototype can be completed by keyboard alone with a visible focus indicator throughout; a mock-up has the focus order numbered on every screen and the focus indicator drawn for each type of control",
      "Every click or tap target is at least 24 by 24 CSS pixels or meets a WCAG 2.5.8 exception (spacing, inline text, browser default size, an equivalent larger control, or essential), and the layout works at 320 CSS pixels wide (WCAG 1.4.10)",
      "A usability test with at least 3 representative participants using realistic, non-leading tasks and think-aloud",
      "A findings report with observations, clustered problems, severity ratings and recommendations, plus evidence of at least one design change made in response",
    ],
    milestones: [
      {
        id: "research",
        title: "Research summary",
        description: "Plan and run short interviews or observation sessions with at least three people who book rooms or similar spaces, then summarise what you learned.",
        checks: [
          "You have a written research question and a list of open, non-leading questions",
          "Each participant gave informed consent, and your notes contain no names",
          "Your summary lists at least three patterns, each supported by observations or quotes from more than one person",
        ],
      },
      {
        id: "define",
        title: "Problem statement and success metrics",
        description: "Turn your research into a focused problem statement, a job story or persona, and measurable success criteria. Prioritise what you will and won't address.",
        checks: [
          "The problem statement names who, what they need and why, and doesn't name a solution",
          "At least two success metrics describe user outcomes, such as first-attempt booking success",
          "You have a short MoSCoW or impact/effort list that includes at least one \"won't have this time\" item",
        ],
      },
      {
        id: "structure",
        title: "Flow and low-fidelity wireframes",
        description: "Map the booking flow, including unhappy paths, and sketch low-fidelity wireframes with realistic content and annotations.",
        checks: [
          "The flow shows the entry point, every decision and where each unhappy path leads, with no dead ends",
          "Each screen has a low-fidelity wireframe with realistic text, not filler",
          "Annotations describe empty, loading and error states and any behaviour a static drawing can't show",
        ],
      },
      {
        id: "visual-prototype",
        title: "High-fidelity prototype",
        description: "Apply visual hierarchy, a type scale, a spacing scale and colour tokens, and make a prototype that people can click through, in a design tool or in HTML.",
        checks: [
          "A token sheet lists your colours, type sizes and spacing values with purpose-based names",
          "Every text and background pair has a recorded contrast ratio that meets AA",
          "A squint test of each screen shows the most important element for the task standing out first",
        ],
      },
      {
        id: "accessibility-review",
        title: "Accessibility and heuristic review",
        description: "Review your own design against Nielsen's heuristics and the WCAG points from module 5, and fix what you find before testing with users.",
        checks: [
          "You completed the booking task by keyboard alone and could see focus at every step or, for a mock-up, followed your numbered focus order through every screen and found nothing skipped or out of order",
          "Your heuristic review lists each problem with its heuristic and a severity from 0 to 4",
          "Problems rated 3 or 4 are fixed, or the reason they remain is written down",
        ],
      },
      {
        id: "usability-test",
        title: "Usability test, synthesis and iteration",
        description: "Test with at least three representative participants, synthesise the findings and make at least one round of changes.",
        checks: [
          "Your test plan has goals, realistic tasks and success criteria for each task",
          "Notes for each session separate observations from interpretations",
          "Your report shows findings with evidence, severity and recommendations, and before-and-after screens for at least one change",
        ],
      },
    ],
    testCases: [
      {
        name: "Works at 320 px width without horizontal scrolling",
        steps: "Set the browser window (or the browser's responsive design mode) to 320 CSS pixels wide and go through the whole booking flow. Measure the smallest buttons and links with the developer tools. For a mock-up, check the frames that are 320 pixels wide and read the sizes in your design tool.",
        expected: "Every screen fits without scrolling sideways, nothing is cut off or overlaps, and every click or tap target is at least 24 by 24 CSS pixels or meets a WCAG 2.5.8 exception (spacing, inline text, browser default size, an equivalent larger control, or essential).",
      },
      {
        name: "Keyboard-only booking",
        steps: "Put the mouse aside. Starting from the first screen, use Tab, Shift+Tab, Enter, Space and arrow keys to choose a time, pick a free room and confirm the booking. For a mock-up, follow the numbered focus order on each frame instead.",
        expected: "Every control can be reached and operated in a logical order, the focus indicator is always visible, and the booking completes without a mouse. For a mock-up, every control has a number, the numbers follow the reading order, and the focus indicator is drawn for each type of control.",
      },
      {
        name: "Contrast check",
        steps: "Measure the contrast ratio of every text colour against its background, and of field borders and the focus indicator against their surroundings, with a contrast checker or browser developer tools.",
        expected: "Normal text is at least 4.5:1, large text at least 3:1, and component boundaries and focus indicators at least 3:1.",
      },
      {
        name: "Error recovery",
        steps: "Enter a group size larger than any room allows, then try to submit. Correct the value and submit again. In a static prototype, follow the form to your error-state page or frame, which shows the invalid value already filled in, then continue from there.",
        expected: "A text error appears next to the field, explains how to fix the problem, is linked to the field for screen readers (or a note on the mock-up says so), and the user's other entries are kept.",
      },
      {
        name: "No rooms free",
        steps: "Choose a date and time when every room is booked.",
        expected: "The screen explains that nothing is free at that time and offers the nearest free times or other days, so the user is never at a dead end.",
      },
      {
        name: "Colour is not the only signal",
        steps: "View each screen in greyscale (many operating systems and design tools offer a greyscale filter).",
        expected: "Free and full rooms, errors, the current page and links can all still be told apart by text, icons, underlines or shape.",
      },
      {
        name: "Labels are linked",
        steps: "Click each form label, and inspect the fields with your browser's accessibility tools or a screen reader. For a mock-up, read the note on each field instead.",
        expected: "Clicking a label focuses its field, and each field's accessible name matches its visible label, with hints and errors announced. On a mock-up, the note for each field gives its label, hint and error text, and the label matches the visible one.",
      },
    ],
    rubric: [
      {
        criterion: "Research and problem framing",
        levels: {
          excellent: "Research with 3+ people uses open, non-leading questions; patterns are supported by multiple observations; the problem statement is specific, evidence-based and solution-neutral, with outcome-based metrics.",
          proficient: "Research with 3 people produces clear patterns; the problem statement is evidence-based but somewhat broad, or metrics mix outcomes with activity.",
          developing: "Research is thin or leading; the problem statement names a solution or isn't linked to evidence; metrics are missing or measure activity only.",
        },
      },
      {
        criterion: "Structure and flow",
        levels: {
          excellent: "The flow covers entry, decisions and several designed unhappy paths with no dead ends; wireframes use realistic content and annotate every relevant state.",
          proficient: "The flow and wireframes cover the happy path well and at least two unhappy paths; some states are unannotated.",
          developing: "Only the happy path is designed; wireframes use filler content or skip key screens and states.",
        },
      },
      {
        criterion: "Visual and interaction design",
        levels: {
          excellent: "Clear hierarchy on every screen; consistent type scale, spacing and purpose-named tokens; signifiers, feedback, microcopy and error messages are specific and helpful.",
          proficient: "Hierarchy and consistency are mostly clear; a few inconsistencies in spacing, wording or states.",
          developing: "Hierarchy is unclear or inconsistent; buttons and messages are vague (\"Submit\", \"Invalid input\"); feedback is missing for key actions.",
        },
      },
      {
        criterion: "Accessibility",
        levels: {
          excellent: "All contrast requirements are met and recorded; the task works fully by keyboard with visible focus, or the mock-up specifies focus order and focus indicators for every screen; labels, errors and alt text are correct; colour is never the only signal; motion respects user preferences.",
          proficient: "Most requirements are met, with one or two minor gaps that are identified and planned for.",
          developing: "Several requirements fail, such as low contrast, missing labels, a removed focus indicator or colour-only status.",
        },
      },
      {
        criterion: "Usability testing and iteration",
        levels: {
          excellent: "3+ representative participants with realistic tasks and neutral facilitation; observations are separated from interpretations; findings are clustered, counted and rated; changes are made and justified by evidence.",
          proficient: "A test with 3 participants produces useful findings with severity; at least one change is made, though the link to evidence is sometimes loose.",
          developing: "Fewer than 3 participants, leading tasks or no synthesis; changes are based on opinion rather than findings.",
        },
      },
    ],
    estimatedMinutes: 900,
    stretch: [
      "Run a second round of testing on your revised design and compare your success metrics across rounds",
      "Include at least one participant who uses assistive technology, such as a screen reader or magnification, and report what you learned",
      "Add a dark theme by giving your purpose-named colour tokens a second set of values, then measure every contrast ratio again",
      "Run an open card sort for the library website's top-level navigation and propose a structure based on it",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A parking app has a polished, award-winning interface. Drivers complain that they're fined because the app's confirmation email arrives up to an hour after payment, and they can't prove they paid.",
        prompt: "How should the team think about this problem?",
        options: [
          "A UX problem: the experience fails beyond the screen, even though the UI looks good",
          "A support problem: staff should accept bank statements as proof, and the app needs no change",
          "It is a UI problem: the app needs a more noticeable button for paying",
          "It is an email delivery fault for the engineers to fix, so it is outside the scope of UX",
        ],
        answer: 0,
        feedback: [
          "Correct: UX covers the whole experience, including confirmations and what happens afterwards.",
          "That may settle some complaints, but drivers would still be fined first. The experience should give them proof when they need it.",
          "Drivers are managing to pay. What fails them is the missing proof afterwards.",
          "Engineers may need to fix the delay, but its effect on drivers is still part of their experience, so it is a UX problem too.",
        ],
        explain: "UX includes everything a person experiences while trying to reach their goal, including moments off the screen.",
      },
      {
        type: "single",
        prompt: "You are researching a city bike-share app. Which interview question is most likely to produce reliable information?",
        options: [
          "\"Walk me through the last time you hired a bike from a dock.\"",
          "\"Would you use a feature that reserves a bike for you in advance?\"",
          "\"Don't you think unlocking a bike with the app takes too long?\"",
          "\"Is the app fast and reliable?\"",
        ],
        answer: 0,
        feedback: [
          "Correct: open and about a specific past experience.",
          "Hypothetical questions about future use produce unreliable, polite answers.",
          "Leading: it suggests the answer you expect.",
          "Double-barrelled and closed: \"yes\" tells you nothing about either quality.",
        ],
        explain: "Ask open, neutral questions about specific past experiences.",
      },
      {
        type: "single",
        prompt: "Which of these is a job story?",
        options: [
          "\"When my meeting moves at short notice, I want a free room nearby, so we keep our plans.\"",
          "\"Sam is 20, studies history, enjoys climbing and books rooms on his phone between lectures.\"",
          "\"The app needs a map of the library so students can find free rooms more quickly.\"",
          "\"Users will book rooms more often.\"",
        ],
        answer: 0,
        feedback: [
          "Correct: it has a situation, a motivation and an expected outcome.",
          "That is a persona-style description. It mentions behaviour, but it has no situation that triggers a need, motivation or outcome.",
          "That is a proposed solution, not a description of a need.",
          "That is a hoped-for result, not a description of someone's situation and goal.",
        ],
        explain: "Job stories follow \"When [situation], I want to [motivation], so I can [outcome]\".",
      },
      {
        type: "single",
        prompt: "A bike-share team has drafted four statements. Which is a solution in disguise rather than a problem statement?",
        options: [
          "\"Riders need a QR scanner built into the app to unlock bikes.\"",
          "\"Riders arriving at a full dock can't see where the nearest free space is.\"",
          "\"Riders with low vision can't read the dock number printed on each bike stand.\"",
          "\"Commuters often find no bikes left at their local station after 8:30am on weekdays.\"",
        ],
        answer: 0,
        feedback: [
          "Correct: it names a specific technology without stating the need behind it.",
          "This describes who struggles and with what, leaving room for many solutions.",
          "This describes a real barrier for a specific group, without prescribing the fix.",
          "This describes a problem and when it happens, not a particular solution.",
        ],
        explain: "Problem statements describe needs and evidence; solutions come later and should be tested.",
      },
      {
        type: "fill",
        prompt: "Card sorting helps you generate a structure; ____ testing checks whether people can find items in a proposed text-only hierarchy.",
        accept: ["tree"],
        explain: "Tree testing evaluates findability in a menu hierarchy with visual design removed.",
      },
      {
        type: "fill",
        prompt: "Under WCAG AA, large text (at least 18pt, or 14pt bold) needs a contrast ratio of at least ____:1.",
        accept: ["3"],
        explain: "Success criterion 1.4.3 requires 4.5:1 for normal text and 3:1 for large text.",
      },
      {
        type: "scenario",
        scenario: "On a booking screen, the page heading, room names, prices, rules and three buttons are all the same size and bold. In testing, people take a long time to find the \"Book\" button.",
        prompt: "What change is most likely to help?",
        options: [
          "Create clear hierarchy: one large heading, plain body text, one prominent main button",
          "Make every element slightly larger so all the content is easier to read",
          "Add more colours so each item is different",
          "Switch the page to a dark theme, keeping the same type styles",
        ],
        answer: 0,
        feedback: [
          "Correct: hierarchy works through contrast between elements, so the primary action needs to stand apart.",
          "Scaling everything equally keeps the same flat hierarchy.",
          "Many competing colours add noise instead of signalling priority.",
          "A dark theme changes the colours but keeps every element equally bold, so the hierarchy stays flat.",
        ],
        explain: "If everything is emphasised, nothing stands out. Decide what matters most and let the rest step back.",
      },
      {
        type: "single",
        prompt: "A team renames its token --green-500 to --color-status-success. What is the main benefit?",
        options: [
          "The name says what the colour is for, so it stays right if the value changes",
          "It lets the token be reused for warnings and errors as well, since all are statuses",
          "It keeps the token listed beside --green-400 and the other green palette shades",
          "WCAG 2.2 requires colour tokens to be named after their purpose rather than their hue",
        ],
        answer: 0,
        feedback: [
          "Correct: semantic names communicate intent, so people use the token correctly, and they survive changes to the underlying value.",
          "The opposite: --color-status-success says it is for success only. Warnings and errors need their own tokens.",
          "The opposite: the new name no longer mentions green. It groups the token by purpose, with the other status colours.",
          "WCAG doesn't govern token names; it sets requirements for what users perceive and operate.",
        ],
        explain: "Semantic tokens name purpose, not appearance.",
      },
      {
        type: "multi",
        prompt: "Which of these designs apply Nielsen's \"Error prevention\" heuristic? Select all that apply.",
        options: [
          "Greying out and disabling past dates in the date picker",
          "Only offering rooms large enough for the group size entered",
          "Adding an Undo link after a booking is cancelled",
          "Showing a detailed error message after an invalid date is submitted",
        ],
        answers: [0,1],
        feedback: [
          "Yes: impossible choices can't be made.",
          "Yes: unsuitable options are removed before they can be chosen.",
          "No: undo is valuable, but it is User control and freedom: it helps people recover after the mistake has happened.",
          "No: a good error message helps recovery (heuristic 9), but the error has already happened.",
        ],
        explain: "Error prevention stops problems before they happen. Undo and good error messages help after the fact, which are different heuristics.",
      },
      {
        type: "debug",
        language: "html",
        prompt: "Screen-reader users hear \"edit text\" with no name for one field. Click the line that causes it.",
        code: `<form>
  <label for="date">Date</label>
  <input id="date" type="date">
  <input id="email" type="email">
  <button type="submit">Book room</button>
</form>`,
        answerLine: 4,
        fix: `  <label for="email">Email</label><input id="email" type="email" autocomplete="email">`,
        explain: "The email field has no label, so it has no accessible name. Add a visible label linked with for=\"email\". A placeholder would not be a substitute: browsers may use it as a fallback name, but it disappears when the person types.",
      },
      {
        type: "single",
        prompt: "Why put a booking status message in an element with role=\"status\"?",
        options: [
          "Screen readers announce changes to its text without moving focus",
          "It moves keyboard focus to the message so that it is read out",
          "It stops the user pressing the button twice while the booking is saved",
          "It is required for the message to appear on screen at all, not only for screen readers",
        ],
        answer: 0,
        feedback: [
          "Correct: role=\"status\" creates a polite live region (WCAG 4.1.3 Status Messages), so the update is announced without moving the user's focus.",
          "The opposite: a status region is announced without moving focus, so the user stays where they were.",
          "Preventing double submission needs the script to ignore further presses while booking.",
          "The message appears visually either way; the role is about assistive technology.",
        ],
        explain: "Live regions make status updates perceivable to screen-reader users.",
      },
      {
        type: "single",
        prompt: "A keyboard user can't see which link is focused because the designer removed the focus outline. Which WCAG principle is most directly affected?",
        options: ["Operable", "Perceivable", "Understandable", "Robust"],
        answer: 0,
        feedback: [
          "Correct: Focus Visible (2.4.7) sits under Operable, because people can't operate what they can't track.",
          "Perceivable covers getting information to the senses, such as text alternatives and contrast; focus visibility is classed under Operable.",
          "Understandable is about clear content and predictable behaviour.",
          "Robust is about compatibility with assistive technologies.",
        ],
        explain: "Keyboard access and visible focus are part of the Operable principle.",
      },
      {
        type: "scenario",
        scenario: "You're writing tasks for a usability test of a bike-share app prototype. The menu item for booking bikes ahead of time is labelled \"Reserve\".",
        prompt: "Which task is best?",
        options: [
          "\"You and a friend want to cycle to the station at 8am tomorrow. Make sure you'll both have bikes.\"",
          "\"Go to Reserve and book two bikes for 8am tomorrow, then check the confirmation.\"",
          "\"Would you find it easy to reserve a bike with this app?\"",
          "\"Find the Reserve button.\"",
        ],
        answer: 0,
        feedback: [
          "Correct: a realistic goal that doesn't reveal the label or the path.",
          "It gives away the label and the steps, so it can't reveal whether people would find them themselves.",
          "It asks for an opinion instead of observing behaviour.",
          "It names the label and tests only spotting a word, not completing a task.",
        ],
        explain: "Good tasks give a realistic goal and avoid the interface's own words.",
      },
      {
        type: "order",
        prompt: "Put the main stages of the design process from this course in order for a first pass.",
        items: [
          "Research users and their context",
          "Define the problem and success metrics",
          "Structure content, flows and wireframes",
          "Apply visual and interaction design, accessibly",
          "Test with representative users",
          "Synthesise findings and iterate",
        ],
        explain: "Each stage depends on the one before it, and the last stage loops back: test findings feed the next round of design.",
      },
    ],
  },
};
