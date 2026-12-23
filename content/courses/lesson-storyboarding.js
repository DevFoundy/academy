export default {
  id: "lesson-storyboarding",
  version: 1,
  status: "published",
  code: "DFA-0762",
  track: "Instructional Design",
  school: "education",
  level: "beginner",
  title: "Lesson Storyboarding",
  subtitle: "Plan every screen, word and interaction before anyone builds it",
  summary:
    "Turn learning outcomes into a structured lesson plan and a frame-by-frame storyboard, using Gagné, Merrill, cognitive load theory and Mayer's multimedia principles, with interactions, accessibility notes and a recorded SME review.",
  description: `A storyboard is where a lesson stops being an idea and becomes a plan other people can build, check and approve. It sets out, frame by frame, what learners will see, hear and do, and it tells developers, media producers and subject experts exactly what is wanted. A clear storyboard saves days of rework; a vague one passes its problems on to everyone downstream.

This course teaches you to write storyboards that work. You will separate storyboards from scripts, lesson plans and design documents, and choose the right fidelity for your readers. You will structure lessons with Gagné's nine events and Merrill's First Principles, chunk and sequence content with cognitive load in mind, and write narration, on-screen text and visuals that follow Mayer's multimedia principles.

You will then specify interactions, feedback and branching precisely enough to build, annotate every frame for accessibility, and manage a storyboard through SME review with a comment log and version control. The capstone asks you to storyboard a complete ten-minute lesson for a fictional food bank, from lesson plan to a recorded review round.`,
  audience:
    "New and aspiring instructional designers, e-learning developers, teachers, trainers and subject experts who plan lessons, videos or e-learning that other people will build or review.",
  updated: "2026-12",
  tags: [
    "instructional design",
    "storyboarding",
    "storyboard template",
    "lesson planning",
    "gagne's nine events",
    "merrill's first principles",
    "cognitive load",
    "mayer's multimedia principles",
    "e-learning",
    "branching",
    "accessibility",
    "sme review",
  ],
  skills: [
    "Choose the right planning document and storyboard fidelity for a project",
    "Structure lessons with Gagné's nine events and Merrill's First Principles",
    "Chunk and sequence content to manage cognitive load",
    "Write narration, on-screen text and visuals using Mayer's multimedia principles",
    "Specify interactions, feedback and branching for developers",
    "Annotate storyboards for accessibility",
    "Run SME review rounds with comment logs and version control",
  ],
  objectives: [
    "Distinguish a storyboard from a script, a lesson plan and a design document, and select a fidelity level that suits the project and its readers",
    "Structure a lesson using Gagné's nine events and Merrill's First Principles, chunked and sequenced to manage cognitive load",
    "Write narration, on-screen text and visual descriptions that apply Mayer's multimedia principles",
    "Specify interactions, feedback and branching in a storyboard precisely enough for a developer to build without guessing",
    "Annotate storyboard frames for alt text, captions and transcripts, reading order, keyboard operation and use of colour",
    "Run an SME review round using a comment log, version numbers and a change log",
    "Produce a complete lesson plan and storyboard for a short lesson using a reusable template",
  ],
  prerequisites: {
    courses: ["writing-measurable-learning-outcomes"],
    knowledge: [
      "Able to write measurable learning outcomes, or willing to revisit them using the linked course",
      "Comfortable reading and writing short paragraphs and tables in English",
      "Access to a word processor or spreadsheet; no authoring tool or coding is needed",
    ],
  },
  resources: [
    { title: "Storyboard (Wikipedia)", url: "https://en.wikipedia.org/wiki/Storyboard", note: "Background on storyboards in film, animation and design" },
    { title: "Robert M. Gagné (Wikipedia)", url: "https://en.wikipedia.org/wiki/Robert_M._Gagn%C3%A9", note: "Gagné's work, including the nine events of instruction" },
    { title: "Cognitive load (Wikipedia)", url: "https://en.wikipedia.org/wiki/Cognitive_load", note: "Overview of Sweller's cognitive load theory and its types of load" },
    { title: "Multimedia learning (Wikipedia)", url: "https://en.wikipedia.org/wiki/Multimedia_learning", note: "Mayer's cognitive theory of multimedia learning and its design principles" },
    { title: "Images Tutorial (W3C WAI)", url: "https://www.w3.org/WAI/tutorials/images/", note: "How to decide and write text alternatives for different kinds of image" },
    { title: "Making Audio and Video Media Accessible (W3C WAI)", url: "https://www.w3.org/WAI/media/av/", note: "Captions, transcripts and audio description for media in lessons" },
    { title: "Web Content Accessibility Guidelines (WCAG) 2.2", url: "https://www.w3.org/TR/WCAG22/", note: "The W3C standard referenced by accessibility annotations" },
    { title: "Universal Design for Learning Guidelines (CAST)", url: "https://udlguidelines.cast.org/", note: "CAST's framework for engagement, representation, and action and expression" },
    { title: "Mayer, R. E. (2020). Multimedia Learning (3rd ed.). Cambridge University Press", url: "https://doi.org/10.1017/9781316941355", note: "Primary source for the multimedia principles used in Module 3" },
    { title: "Merrill, M. D. (2002). First principles of instruction. Educational Technology Research and Development, 50(3), 43–59", url: "https://doi.org/10.1007/BF02505024", note: "Primary source for Merrill's First Principles" },
    { title: "Sweller, J., van Merriënboer, J. J. G., & Paas, F. (2019). Cognitive architecture and instructional design: 20 years later. Educational Psychology Review, 31(2), 261–292", url: "https://doi.org/10.1007/s10648-019-09465-5", note: "Review of cognitive load theory and its design effects" },
    { title: "Pashler, H., McDaniel, M., Rohrer, D., & Bjork, R. (2008). Learning styles: Concepts and evidence. Psychological Science in the Public Interest, 9(3), 105–119", url: "https://doi.org/10.1111/j.1539-6053.2009.01038.x", note: "The review behind the course's statement that matching teaching to learning styles lacks good evidence" },
  ],
  glossary: [
    { term: "Storyboard", definition: "A frame-by-frame specification of a lesson that sets out what learners see, hear and do on each screen or scene, with notes for the people who will build and review it." },
    { term: "Script", definition: "The words to be spoken or performed, such as narration or dialogue, often prepared for recording. A script can be drawn from a storyboard's narration column." },
    { term: "Lesson plan", definition: "A plan for one lesson that sets out its outcomes, the sequence of activities with timings, materials and how learning will be checked." },
    { term: "Design document", definition: "A course-level blueprint, agreed before storyboarding, covering audience, outcomes, structure, assessment strategy, style and technical requirements." },
    { term: "Frame", definition: "One screen, slide or scene in a storyboard, given a unique number so that everyone can refer to it." },
    { term: "Fidelity", definition: "How closely a storyboard resembles the finished lesson, from a text outline, through low-fidelity sketches, to high-fidelity mock-ups." },
    { term: "Subject matter expert (SME)", definition: "A person with deep knowledge of the content who checks a storyboard for accuracy, realism and completeness." },
    { term: "Gagné's nine events of instruction", definition: "Robert Gagné's sequence of instructional events, from gaining attention to enhancing retention and transfer." },
    { term: "Merrill's First Principles of Instruction", definition: "David Merrill's principles that learning is promoted when it is problem-centred and involves activation, demonstration, application and integration." },
    { term: "Chunking", definition: "Grouping content into small, meaningful units that learners can process one at a time." },
    { term: "Sequencing", definition: "Deciding the order in which chunks are presented, for example simple to complex or in the order of a real task." },
    { term: "Cognitive load", definition: "The demand a learning task places on working memory. Sweller's cognitive load theory distinguishes intrinsic, extraneous and germane load." },
    { term: "Intrinsic load", definition: "The load that comes from the complexity of the material itself, relative to what the learner already knows." },
    { term: "Extraneous load", definition: "Load caused by the way material is presented rather than by the material itself, such as hunting between a diagram and a distant key." },
    { term: "Germane load", definition: "The working-memory effort learners devote to making sense of the material and building lasting knowledge." },
    { term: "Mayer's multimedia principles", definition: "Richard Mayer's research-based principles for combining words and pictures, including coherence, signalling, redundancy, contiguity, segmenting, modality and personalisation." },
    { term: "Branching", definition: "A structure in which the learner's choice decides which frame comes next." },
    { term: "Text alternative (alt text)", definition: "A short text description that conveys the content or function of an image to people who cannot see it." },
    { term: "Reading order", definition: "The order in which a screen reader or keyboard user meets the content and controls on a screen." },
    { term: "Comment log", definition: "A table that records each review comment, the frame it applies to, the response and its status." },
    { term: "Change log", definition: "A record of what changed between versions of a storyboard and why." },
    { term: "Sign-off", definition: "Formal approval of a storyboard version by the people responsible for it, after which changes go through an agreed process." },
  ],
  modules: [
    {
      id: "what-a-storyboard-is-for",
      title: "What a storyboard is for",
      summary: "Tell storyboards apart from scripts, lesson plans and design documents, write for each of a storyboard's readers, and choose the right fidelity.",
      lessons: [
        {
          id: "storyboards-scripts-plans",
          title: "Storyboards, scripts, lesson plans and design documents",
          objectives: [
            "Distinguish a storyboard from a script, a lesson plan and a design document by purpose and level of detail",
            "Identify which planning document a project needs at each stage",
            "Describe the standard columns of a storyboard frame",
          ],
          body: `A lesson usually passes through several documents before anyone builds it. They are often confused, and a team that confuses them argues about the wrong things at the wrong time. Telling them apart is the first storyboarding skill.

## Four documents, four jobs

A **design document** describes the whole course: who it is for, its outcomes, its modules, how learning will be assessed, the visual style and the technical requirements. It answers "What are we building, and why?" and is usually agreed before any lesson is written in detail.

A **lesson plan** describes one lesson: its outcomes, the sequence of activities, rough timings, materials and how learning will be checked. Teachers and facilitators use lesson plans to run live sessions. In e-learning, the lesson plan is the skeleton the storyboard hangs on.

A **storyboard** specifies the lesson frame by frame. Each frame records what learners see, what they hear, what they do, what happens when they do it, and what the people who build and check the lesson need to know.

A **script** is the words to be spoken: narration, dialogue or a presenter's lines. A voice artist or video crew works from it. In e-learning the script is often extracted from the storyboard's narration column; in video, the script may come first and the storyboard follows.

| Document | Scope | Main question | Main readers |
|---|---|---|---|
| Design document | Whole course | What are we building, for whom and why? | Sponsor, project lead, whole team |
| Lesson plan | One lesson | In what order will learners meet and practise each idea? | Designer, facilitator, SME |
| Storyboard | One lesson, frame by frame | Exactly what appears, is heard and happens on each frame? | Developer, media producers, SME, reviewers |
| Script | Spoken words only | What will be said, by whom, and how? | Voice artist, presenter, video crew |

## The anatomy of a frame

Storyboards vary between teams, but most use a table with one row per frame and columns like these:

- **Frame** number and title, so that everyone can refer to it.
- **Outcome** the frame serves, traced from the lesson plan.
- **On-screen text** exactly as learners will read it.
- **Narration or audio**, word for word.
- **Visuals**: what the image, animation or video shows.
- **Interaction**: what the learner does and what happens.
- **Feedback**: what learners see or hear after they respond.
- **Accessibility notes**, such as alt text and keyboard behaviour.
- **Developer notes**: anything the builder needs that learners never see.

## Worked example: one lesson, four documents

:::example A software product tutorial
A small company makes **Tallybook**, a fictional invoicing app. It wants a short tutorial for new users on sending a first invoice.

1. The **design document** says the product academy will have six short tutorials for small-business owners, each built in the company's authoring tool, with a quiz at the end of the series.
2. The **lesson plan** for tutorial 2 lists the outcome "Send an invoice to a new customer from the Tallybook dashboard", then four chunks: a problem to open with, a demonstration, guided practice and a short check, with about two minutes each.
3. The **storyboard** turns those chunks into eleven frames. Frame 05 reads:

| Frame | On-screen text | Narration | Visuals | Interaction |
|---|---|---|---|---|
| 05 Add a customer | Add customer | "First, add Priya as a new customer. Select Add customer, then type her business name." | Screen capture of the dashboard; Add customer button highlighted | Learner selects Add customer to continue |

4. The **script** pulls the narration from all eleven frames into one document for the voice artist, with a note on how to pronounce "Tallybook".
:::

## Misconception: "A storyboard is a script with pictures"

People who have seen film storyboards sometimes picture a strip of sketches with captions. In instructional design, the pictures are often the least important part. A storyboard frame that shows the right image but says nothing about what the learner does, what feedback appears, or how a keyboard user operates it leaves the developer to guess. Guesses become rework when the SME or the accessibility reviewer sees the build. The interaction, feedback and notes columns are what make a storyboard buildable.

## In practice

On most e-learning projects, the design document is approved first, lesson plans or outlines follow, and storyboards are reviewed and signed off before development starts. Teams that skip straight from a slide deck to the authoring tool often end up storyboarding anyway, in the form of long email threads about what each screen should do. Writing it down once, in an agreed format, is faster.`,
          keyTerms: [
            { term: "Storyboard", definition: "A frame-by-frame specification of what learners see, hear and do, with notes for builders and reviewers." },
            { term: "Script", definition: "The words to be spoken, prepared for a voice artist, presenter or video crew." },
            { term: "Lesson plan", definition: "A plan of one lesson's outcomes, activity sequence, timings, materials and checks." },
            { term: "Design document", definition: "A course-level blueprint covering audience, outcomes, structure, assessment, style and technical requirements." },
          ],
          exercise: {
            type: "classify",
            title: "Which document does this belong in?",
            prompt: "Each line comes from a project folder. Decide which planning document it belongs in.",
            categories: ["Design document", "Lesson plan", "Storyboard", "Script"],
            items: [
              { text: "The course has five modules and ends with an observed practical assessment", category: "Design document" },
              { text: "All courses use the company's colour palette and must meet WCAG 2.2 level AA", category: "Design document" },
              { text: "Activity 3: guided practice in pairs, 10 minutes, using the sample timetable", category: "Lesson plan" },
              { text: "Outcome, prior knowledge to recall, then four activities with timings", category: "Lesson plan" },
              { text: "Frame 07: learner drags each item to a bin; on correct drop, bin outline turns solid and a tick appears", category: "Storyboard" },
              { text: "Frame 12 alt text: \"Bar chart: complaints fell each month from January to June\"", category: "Storyboard" },
              { text: "NARRATOR (warm, unhurried): \"Let's start with the problem Sam faced on her first day.\"", category: "Script" },
              { text: "Voice artist's copy, line 14: NGOZI (en-GOH-zee): \"Welcome to your first shift.\"", category: "Script" },
            ],
            explain:
              "Design documents hold course-wide decisions. Lesson plans hold the sequence, timing and materials for one lesson. Storyboards hold frame-level detail: what appears, what learners do, feedback and accessibility notes. Scripts hold the spoken words and directions for delivering them.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A developer receives a folder of slides with speaker notes and is told to \"build the e-learning from this\". Halfway through, they ask what should happen when a learner picks the wrong answer on slide 9, and whether slide 14's diagram needs a text alternative.",
              prompt: "Which document was missing?",
              options: [
                "A design document, because it would list the feedback and alt text for every slide",
                "A storyboard, because it specifies interactions, feedback and accessibility for each frame",
                "A script, because it would contain the wording of the feedback and the image descriptions",
                "A lesson plan, because it sets out what happens on each slide and how long it takes",
              ],
              answer: 1,
              feedback: [
                "A design document records course-wide decisions, not feedback for a single slide.",
                "Correct: these are frame-level decisions, which is exactly what a storyboard records.",
                "A script holds spoken words; it would not say what happens on a wrong answer or give alt text.",
                "A lesson plan gives sequence and timing, not frame-level interactions or alt text.",
              ],
              explain: "Questions about what happens on a specific screen, and how it is made accessible, are answered by a storyboard.",
            },
            {
              type: "single",
              prompt: "A video team will film a five-minute demonstration with a presenter. Which document will the presenter work from to deliver their lines?",
              options: [
                "The design document",
                "The lesson plan",
                "The comment log",
                "The script",
              ],
              answer: 3,
              feedback: [
                "The design document covers the whole course, not the presenter's words.",
                "The lesson plan sets out activities and timings, not the exact spoken lines.",
                "A comment log records review comments, not content.",
                "Correct: the script holds the exact words to be spoken and directions for saying them.",
              ],
              explain: "Scripts are written for the people who speak or perform the words.",
            },
          ],
          takeaways: [
            "Design documents describe the course, lesson plans the sequence of one lesson, storyboards each frame, and scripts the spoken words.",
            "A storyboard frame records on-screen text, narration, visuals, interaction, feedback, accessibility notes and developer notes.",
            "The interaction, feedback and notes columns are what make a storyboard buildable rather than a script with pictures.",
          ],
          resources: [
            { title: "Storyboard (Wikipedia)", url: "https://en.wikipedia.org/wiki/Storyboard", note: "How storyboards are used across film, animation and design" },
          ],
        },
        {
          id: "storyboard-audiences",
          title: "Who reads a storyboard",
          objectives: [
            "Identify what subject experts, developers, media producers and reviewers each need from a storyboard",
            "Write frame content and notes that each reader can act on without asking",
            "Diagnose a storyboard frame that fails one of its readers",
          ],
          body: `A storyboard has several readers, and each reads it for a different reason. A frame that delights the subject expert can still leave the developer stuck. Before you write, picture each reader with your storyboard open in front of them, looking for the one thing they need.

## The four main readers

**Subject matter experts (SMEs)** check that the content is accurate, current and realistic. They read the on-screen text, narration and scenarios closely. They want to know that the steps are right, the examples could really happen, and nothing important is missing.

**Developers** build the lesson in an authoring tool or code. They read the interaction, feedback and developer notes columns. They need to know every state of every element: what is visible at the start, what can be selected, what happens on a right and a wrong answer, how many attempts are allowed, and where each button goes.

**Media producers** create the assets. Graphic designers read the visuals column, voice artists read the narration, and video crews read shot descriptions. They need enough detail to produce the asset once, such as what the image must show, the tone of voice, and how names and technical terms are pronounced.

**Reviewers** include the sponsor, a quality reviewer, an accessibility reviewer and sometimes compliance or legal staff. They check the storyboard against the design document, the outcomes and the standards the organisation follows. The accessibility reviewer reads the accessibility notes column first.

## Writing for every reader at once

You do not write four storyboards. You write one, and make each column precise enough for the reader who depends on it.

| Reader | Reads mostly | Writes back about | Vague note that fails them | Precise note that works |
|---|---|---|---|---|
| SME | On-screen text, narration, scenarios | Accuracy and realism | "Explain the admission process" | The exact steps, in the order the ward uses them |
| Developer | Interaction, feedback, developer notes | Missing states and logic | "Learner does the activity" | "Learner selects one of three options; Submit enables after a selection" |
| Media producer | Visuals, narration | Asset detail and tone | "Picture of a ward" | "Photo: ward clerk at a desk, admission screen visible, no patient faces" |
| Reviewer | All columns, against standards | Gaps against outcomes and policy | "Accessible" | Alt text written out; keyboard order listed |

## Worked example: a hospital ward clerk lesson

:::example One frame, four readers
A hospital is replacing paper admission forms with a new patient administration screen. The e-learning team storyboards a lesson for ward clerks. The first draft of frame 06 reads:

| Frame | On-screen text | Narration | Visuals | Interaction |
|---|---|---|---|---|
| 06 Admit a patient | Admitting a patient | "Now you'll admit a patient." | Screenshot | Learner admits patient |

Each reader hits a problem:

- The **SME**, a senior ward clerk, cannot tell which steps will be shown, so she cannot check them.
- The **developer** does not know which fields the learner fills in, what counts as correct, or what happens on an error.
- The **graphic designer** does not know which screenshot, or that real patient data must never appear.
- The **accessibility reviewer** has no alt text and no keyboard route to check.

The revised frame names the three fields the learner completes (hospital number, ward and consultant, using fictional test data), states that Submit checks all three and highlights any error in words as well as colour, specifies a screenshot of the test system with dummy data, and lists the tab order. Every reader can now act.
:::

## Misconception: "The SME is the only reviewer who matters"

Because the SME owns the content, designers sometimes treat SME approval as the finish line. But an SME rarely checks whether a frame can be built, whether its narration can be recorded, or whether a keyboard user can operate it. Those failures surface later, during development or testing, when they cost more to fix. Send the storyboard to every reader, and tell each one which columns to focus on.

## In practice

Many teams add a short reader guide to the front of a storyboard: one line per reader, naming the columns to check and the deadline for comments. Some colour-code or tag comments by reader so that accuracy questions go to the SME and build questions go to the developer. Whatever the method, the goal is that nobody has to phone the designer to find out what a frame means.`,
          keyTerms: [
            { term: "Subject matter expert (SME)", definition: "The person who checks the storyboard for accuracy, realism and completeness of content." },
            { term: "Developer", definition: "The person who builds the lesson, reading interactions, feedback and developer notes." },
            { term: "Media producer", definition: "A graphic designer, voice artist or video crew member who creates the lesson's assets." },
            { term: "Reader guide", definition: "A short note at the front of a storyboard telling each reader which columns to check and by when." },
          ],
          exercise: {
            type: "match",
            title: "Who needs this note?",
            prompt: "Match each storyboard note to the reader who most depends on it.",
            pairs: [
              ["\"Step 3 must say 'check the wristband against the notes', not 'ask the patient their name'\"", "Subject matter expert"],
              ["\"Submit stays disabled until all three fields are filled; a wrong ward number shows message E2\"", "Developer"],
              ["\"Warm, unhurried tone; 'Siobhan' is said shi-VAWN\"", "Voice artist"],
              ["\"Illustration: delivery van at a loading bay, driver handing a tablet to a stockroom assistant\"", "Graphic designer"],
              ["\"Tab order: question, option A, option B, option C, Submit; result announced to screen readers\"", "Accessibility reviewer"],
            ],
            explain:
              "Each column has a reader who depends on it. SMEs check accuracy of content, developers need states and logic, voice artists need tone and pronunciation, graphic designers need a precise visual description, and accessibility reviewers need keyboard and screen-reader behaviour written out.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A storyboard frame's interaction column says only \"Learner completes the matching activity.\" The SME has already approved the frame.",
              prompt: "Who is most likely to be stuck, and why?",
              options: [
                "The voice artist, because the frame gives no narration to record for the activity",
                "Nobody, because the SME has already approved the content of the frame",
                "The developer, because the items, pairs, attempts and feedback are not specified",
                "The sponsor, because the frame does not say what the activity will cost to build",
              ],
              answer: 2,
              feedback: [
                "The problem is in the interaction column, which the voice artist does not use.",
                "SME approval covers content accuracy, not whether the frame can be built.",
                "Correct: the developer needs every item, the correct pairs, attempts and feedback to build the activity.",
                "Budget is a project matter, not a frame-level storyboard detail.",
              ],
              explain: "Each column has a reader who depends on it. A vague interaction column fails the developer, whoever has approved the content.",
            },
            {
              type: "multi",
              prompt: "Which of these belong in a visuals description a graphic designer can work from? Select all that apply.",
              options: [
                "The frame's full narration, word for word, so the image can follow the script",
                "What the image must show, including the key detail learners should notice",
                "A single mood word, such as \"friendly\", with no other detail",
                "Anything that must not appear, such as real customer data",
              ],
              answers: [1, 3],
              feedback: [
                "No: narration belongs in its own column for the voice artist; the designer needs a description of the image.",
                "Yes: the designer needs to know the content and the detail that matters.",
                "No: a mood word alone leaves the designer to guess what the image shows.",
                "Yes: constraints such as privacy prevent expensive rework.",
              ],
              explain: "A good visual description states what the image shows, the detail that matters and any constraints, so the asset can be produced once.",
            },
          ],
          takeaways: [
            "SMEs, developers, media producers and reviewers each read a storyboard for different columns.",
            "Write each column precisely enough that the reader who depends on it can act without asking.",
            "SME approval is not the finish line: send the storyboard to every reader and say what each should check.",
          ],
        },
        {
          id: "choosing-fidelity",
          title: "Choosing fidelity",
          objectives: [
            "Describe text-outline, low-fidelity and high-fidelity storyboards and what each is good for",
            "Select a fidelity level for a project stage, audience and budget",
            "Justify moving between fidelity levels as a design develops",
          ],
          body: `Storyboards range from a numbered list of frames to pixel-perfect mock-ups of every screen. More detail is not always better. The right **fidelity** is the lowest level that lets your readers make the decisions they need to make now.

## Three levels of fidelity

**Text outline.** A table or list of frames with on-screen text, narration and short descriptions of visuals and interactions, but no drawings. It is fast to write and easy to change, and it focuses SMEs on content. It works well early on, for text-heavy lessons, and when the visual style is already fixed by a template.

**Low-fidelity sketches.** Rough boxes and stick figures, drawn by hand or with simple shapes, alongside the text. Sketches show layout, what sits next to what, and how an interaction looks, without committing to final graphics. They help when position matters, such as a diagram with labels, a drag-and-drop activity, or a screen where learners must find a control.

**High-fidelity mock-ups.** Screens that look like the finished product, with real graphics, fonts and colours. They are slow to make and expensive to change, but they let a sponsor approve the look, let testers react to something realistic, and give developers exact layouts. They make sense late in design, for high-visibility projects, or when the look itself is under review.

| Fidelity | Speed to make | Cost of change | Best for | Risk if used too early |
|---|---|---|---|---|
| Text outline | Fast | Low | Content accuracy, sequence, narration | Readers cannot judge layout |
| Low-fidelity sketches | Moderate | Low to moderate | Layout, interactions, word–picture placement | Some readers mistake rough for careless |
| High-fidelity mock-ups | Slow | High | Look and feel approval, realistic testing | Reviewers comment on colours instead of content |

## Fidelity can rise as you go

Many projects move up the levels. A text outline gets the content right with the SME. Sketches of the three or four tricky frames sort out layout with the developer. A single high-fidelity mock-up of a typical frame is approved by the sponsor and then used as the template for the rest. You do not need every frame at the same fidelity: storyboard the hard frames in more detail and the simple ones in less.

## Worked example: a charity volunteer course

:::example Choosing fidelity for a befriending charity
A charity that matches volunteers with isolated older people is building a short e-learning course for new befrienders. The coordinator is the SME, a freelance developer builds in a standard template, and the trustees want to see it before launch.

1. **Week 1, text outline.** The designer writes all fourteen frames as a table. The coordinator corrects two safeguarding steps and adds a realistic example of a missed visit. Nothing is drawn yet, so the changes take minutes.
2. **Week 2, sketches for two frames.** Frame 09 asks learners to sort concerns into "note it", "tell the coordinator today" and "call emergency services". The designer sketches the three columns and cards so the developer can see the layout and the keyboard alternative.
3. **Week 3, one mock-up.** The developer builds frame 04 in the template with real photos. The trustees approve the look. The other frames follow the same pattern without separate mock-ups.
:::

## Misconception: "A polished mock-up impresses the SME, so start there"

High-fidelity work feels like progress, and it looks good in a meeting. But polish changes the conversation. Reviewers who see finished graphics comment on colours, photos and fonts, and they hesitate to suggest big structural changes because the work looks done. Meanwhile, the content may still be wrong. Start low so that people argue about what matters first, then raise fidelity once the content and structure are stable.

## In practice

Designers often agree fidelity with the project lead at the start: "text outline for SME review, sketches for interactive frames, one styled mock-up for sign-off." Writing this into the project plan sets expectations, so nobody is surprised that the first storyboard has no pictures, and the developer knows when detailed layouts will arrive.`,
          keyTerms: [
            { term: "Fidelity", definition: "How closely a storyboard resembles the finished lesson." },
            { term: "Text outline", definition: "A storyboard of frames described in words and tables, with no drawings." },
            { term: "Low-fidelity sketch", definition: "A rough drawing of a frame's layout, made quickly to explore placement and interactions." },
            { term: "High-fidelity mock-up", definition: "A frame that looks like the finished product, with real graphics, fonts and colours." },
          ],
          exercise: {
            type: "classify",
            title: "Which fidelity fits?",
            prompt: "For each situation, choose the lowest fidelity that lets the readers make the decision they need to make now.",
            categories: ["Text outline", "Low-fidelity sketch", "High-fidelity mock-up"],
            items: [
              { text: "An SME needs to check that the eight steps of a cleaning procedure are correct and in order", category: "Text outline" },
              { text: "A lesson is mostly narration over a template that every course already uses", category: "Text outline" },
              { text: "A first draft of a new lesson, where the content may change a lot after SME review", category: "Text outline" },
              { text: "A developer needs to see where the draggable cards and the three target bins sit on the screen", category: "Low-fidelity sketch" },
              { text: "You need to check that labels sit next to the parts of a diagram they describe", category: "Low-fidelity sketch" },
              { text: "A sponsor must approve the visual style before the whole series is built", category: "High-fidelity mock-up" },
              { text: "Usability testers need learners to react to a realistic version of a tricky screen", category: "High-fidelity mock-up" },
            ],
            explain:
              "Text outlines suit content decisions and early drafts. Sketches suit layout and interaction decisions. High-fidelity mock-ups suit look-and-feel approval and realistic testing. Choosing more fidelity than the decision needs slows the project and steers reviewers towards surface details.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "In the first review meeting for a new lesson, the designer shows six fully styled mock-ups. The SME spends the meeting asking for different photos, and nobody notices that two steps of the procedure are in the wrong order.",
              prompt: "What would have prevented this?",
              options: [
                "Showing more mock-ups, so the SME had more screens to compare side by side",
                "Starting with a text outline, so the first review focused on content and order",
                "Asking the SME to skip the storyboard and review the finished build instead",
                "Removing the narration from the mock-ups so the SME had less to read",
              ],
              answer: 1,
              feedback: [
                "More polish would draw even more attention to surface details.",
                "Correct: a text outline focuses early review on what matters most, and changes cost little.",
                "Errors found in the build cost far more to fix than errors found in a storyboard.",
                "The problem is the level of polish, not the narration.",
              ],
              explain: "Start at the lowest fidelity that supports the decision in hand, and raise it once content and structure are stable.",
            },
            {
              type: "single",
              prompt: "A text outline of a fourteen-frame lesson has been approved. Frame 09 is a complex drag-and-drop activity. What is the most efficient next step?",
              options: [
                "Sketch frame 09's layout and interaction, and leave simple frames as text",
                "Rebuild all fourteen frames as high-fidelity mock-ups",
                "Send the text outline straight to the developer with no further detail",
                "Replace the drag-and-drop with a video so it needs no sketch",
              ],
              answer: 0,
              feedback: [
                "Correct: raise fidelity where the decision needs it, frame by frame.",
                "Mock-ups of every frame are slow and unnecessary when most frames are simple.",
                "The developer will have to guess the layout and states of the hardest frame.",
                "Changing the activity to avoid sketching is letting the document drive the design.",
              ],
              explain: "Fidelity does not have to be the same for every frame. Add detail where layout or interaction decisions are hard.",
            },
          ],
          takeaways: [
            "Text outlines, low-fidelity sketches and high-fidelity mock-ups each support different decisions.",
            "Choose the lowest fidelity that lets readers make the decision in hand, and raise it as the design stabilises.",
            "Polish too early steers reviewers towards surface details and away from content.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A retail chain's training manager sends you a document headed \"Storyboard\". It contains the course aims, a list of six modules, the house colour palette and a note that every module ends with a quiz.",
            prompt: "What is this document, and what does that mean for your next step?",
            options: [
              "It is a script; send it to the voice artist so recording can start early",
              "It is a storyboard; the developer can start building in the authoring tool",
              "It is a lesson plan; add timings to each module and it is ready to build",
              "It is a design document; agree it, then plan and storyboard each lesson",
            ],
            answer: 3,
            feedback: [
              "It contains no spoken words, so it is not a script.",
              "It has no frames, interactions or feedback, so there is nothing frame-level to build from.",
              "It covers the whole course, not the sequence of one lesson.",
              "Correct: course-wide aims, structure, style and assessment are design document content. Lesson plans and storyboards come next.",
            ],
            explain: "The label on a document matters less than its content. Course-wide decisions belong in a design document.",
          },
          {
            type: "multi",
            prompt: "A frame's interaction column reads: \"Learner chooses an answer.\" What does a developer still need? Select all that apply.",
            options: [
              "The SME's reasons for including the question",
              "The options, and which is correct",
              "A high-fidelity mock-up of the frame, showing its final layout and colours",
              "What happens on a correct and an incorrect choice, and on each attempt",
            ],
            answers: [1, 3],
            feedback: [
              "No: useful background, but it does not tell the developer what to build.",
              "Yes: without the options there is nothing to build.",
              "No: a mock-up may help with layout, but the logic must be specified whatever the fidelity.",
              "Yes: every state and attempt must be specified.",
            ],
            explain: "Developers need every element, every state and every route through the frame.",
          },
          {
            type: "single",
            prompt: "Which reader is most likely to catch a frame where a diagram has no text alternative?",
            options: [
              "The voice artist recording the narration",
              "The accessibility reviewer",
              "The SME checking the content",
              "The sponsor approving the budget",
            ],
            answer: 1,
            feedback: [
              "The voice artist works from narration, not image descriptions.",
              "Correct: accessibility reviewers read the accessibility notes column first.",
              "SMEs focus on accuracy of content.",
              "Sponsors usually review against goals and budget, not frame-level accessibility.",
            ],
            explain: "Each reader focuses on particular columns. Missing alt text is an accessibility review finding.",
          },
          {
            type: "order",
            prompt: "A typical project moves through these documents. Put them in the order they are usually agreed.",
            items: [
              "Design document for the whole course",
              "Lesson plan for each lesson",
              "Storyboard for each lesson",
              "Script extracted for recording",
            ],
            explain: "Course decisions come first, then the sequence of each lesson, then frame-level detail, and finally the spoken words for recording.",
          },
          {
            type: "fill",
            prompt: "A storyboard that looks like the finished product, with real graphics, fonts and colours, is called a high-____ mock-up.",
            accept: ["fidelity", "fi"],
            explain: "High-fidelity mock-ups closely resemble the finished lesson. They suit look-and-feel approval late in design.",
          },
          {
            type: "short",
            prompt: "A project lead asks why your first storyboard for a new lesson has no pictures. Explain your choice in two or three sentences, saying when you would add sketches or mock-ups.",
            modelAnswer:
              "I started with a text outline so that the SME's first review focuses on whether the content and sequence are right, and changes cost very little. I will sketch the frames where layout or interaction matters, such as the drag-and-drop activity, once the content is stable, and produce a styled mock-up of one typical frame for the sponsor to approve the look.",
            keyPoints: [
              "Explains that a text outline focuses early review on content and sequence",
              "Notes that changes are cheap at low fidelity",
              "Says sketches or mock-ups will be added where layout, interaction or look needs a decision",
            ],
          },
        ],
      },
    },
    {
      id: "structuring-a-lesson",
      title: "Structuring a lesson",
      summary: "Give a lesson a sound shape with Gagné's nine events and Merrill's First Principles, chunk and sequence the content, and manage cognitive load frame by frame.",
      lessons: [
        {
          id: "gagne-and-merrill",
          title: "Gagné's nine events and Merrill's First Principles",
          objectives: [
            "Sequence Gagné's nine events of instruction and give a storyboard example of each",
            "Apply Merrill's five First Principles to check that a lesson is built around a real task",
            "Map the frames of a draft lesson to Gagné's events and identify missing events",
          ],
          body: `Before you write a single frame, a lesson needs a shape. Two well-established frameworks give you one. Robert Gagné's **nine events of instruction** describe a sequence of things good instruction does. David Merrill's **First Principles of Instruction** describe conditions under which learning is promoted. Used together, one gives you an order and the other gives you a test.

Your lesson's outcomes come first. If you need a refresher on writing them, see [Writing Measurable Learning Outcomes](#/course/writing-measurable-learning-outcomes). This lesson assumes you have them.

## Gagné's nine events

Gagné set out these events in *The Conditions of Learning*. Each one supports a stage of learning, and each can become one or more storyboard frames.

| Event | What it does | Storyboard example |
|---|---|---|
| 1. Gain attention | Focuses the learner on the lesson | A short scenario or a surprising question |
| 2. Inform learners of the objective | Says what they will be able to do | "By the end, you'll be able to…" |
| 3. Stimulate recall of prior learning | Connects to what they already know | A quick question about a related task |
| 4. Present the content | Introduces the new material | A narrated diagram or demonstration |
| 5. Provide learning guidance | Helps learners make sense of it | Worked steps, cues, analogies |
| 6. Elicit performance | Asks learners to practise | A question or simulated task |
| 7. Provide feedback | Tells learners how they did and why | Explanatory feedback on each answer |
| 8. Assess performance | Checks whether the outcome is met | A short scored check |
| 9. Enhance retention and transfer | Helps learners use it elsewhere | A job aid, a new case, a follow-up task |

The events are not a rule that every lesson must have nine frames in this order. Events 4 to 7 often repeat for each chunk of content. Short lessons may combine events 1 and 2 on one frame. The value is as a checklist: a lesson with no practice (event 6) or no feedback (event 7) is missing something important.

## Merrill's First Principles

Merrill reviewed many instructional theories and drew out principles they shared. Learning is promoted when:

- **Problem-centred:** learners work on real-world tasks or problems, ideally of increasing complexity.
- **Activation:** existing knowledge is activated as a foundation for new knowledge.
- **Demonstration:** new knowledge is demonstrated, not merely told.
- **Application:** learners apply the new knowledge, with feedback.
- **Integration:** learners integrate the new knowledge into their own world, for example by using it, discussing it or reflecting on it.

Merrill's principles overlap with Gagné's events (activation with event 3, demonstration with events 4 and 5, application with events 6 and 7, integration with event 9). His distinctive contribution is the first one: the lesson should be built around a real task, shown early, not around a list of topics.

## Worked example: focusing a microscope

:::example A secondary-school science lesson
A science teacher wants an e-learning lesson that pupils complete before their first practical. The outcome: "Focus a light microscope on a prepared slide at low and high power without damaging the slide."

| Frame | Gagné event | Merrill principle | Content |
|---|---|---|---|
| 01 | 1 Gain attention | Problem-centred | Photo of a cracked slide: "This happened in last year's first practical. Here's how to avoid it." |
| 02 | 2 Objective | Problem-centred | The outcome in plain words |
| 03 | 3 Recall | Activation | "Which part of a magnifying glass do you move to focus it?" |
| 04 | 4 Present | Demonstration | Narrated video: placing the slide, starting on the lowest-power lens |
| 05 | 5 Guidance | Demonstration | Cue: watch from the side while raising the stage, then focus by moving it away |
| 06 | 6 Practice | Application | Simulated microscope: learner sets the lens and focus |
| 07 | 7 Feedback | Application | "The stage hit the lens. Next time, watch from the side as you raise it." |
| 08 | 8 Assess | Application | Three short scenarios: what should the pupil do next? |
| 09 | 9 Retention and transfer | Integration | Printable checklist to bring to the practical |
:::

## Misconception: "Gaining attention means something flashy"

Designers sometimes read event 1 as a call for an animated intro, sound effects or a joke. These can win a moment's interest and then distract. The strongest openings are relevant: a real problem, a consequence, a question the lesson will answer. The cracked slide works because it shows why the lesson matters. That is also Merrill's problem-centred principle at work.

## In practice

Designers use the nine events as a planning checklist and Merrill's principles as a review question: "Is this lesson built around something learners will actually do?" A common move is to add a column to the lesson plan that records the event and principle each frame serves. Gaps then show at a glance, such as a lesson with four presentation frames and no practice.`,
          keyTerms: [
            { term: "Gagné's nine events", definition: "A sequence of instructional events from gaining attention to enhancing retention and transfer." },
            { term: "Merrill's First Principles", definition: "Learning is promoted when it is problem-centred and involves activation, demonstration, application and integration." },
            { term: "Problem-centred", definition: "Built around a real-world task or problem that learners will be able to do, shown early in the lesson." },
            { term: "Activation", definition: "Prompting learners to recall relevant existing knowledge as a foundation for the new material." },
          ],
          exercise: {
            type: "order",
            title: "Put Gagné's nine events in order",
            prompt: "Arrange Gagné's nine events of instruction in the order he set out.",
            items: [
              "Gain attention",
              "Inform learners of the objective",
              "Stimulate recall of prior learning",
              "Present the content",
              "Provide learning guidance",
              "Elicit performance",
              "Provide feedback",
              "Assess performance",
              "Enhance retention and transfer",
            ],
            explain:
              "The events move from preparing the learner (attention, objective, recall), through new material and guidance, to practice with feedback, then assessment and transfer. In real lessons, events 4 to 7 often repeat for each chunk.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A draft lesson on handling a fire alarm at a hotel reception has twelve frames: one title frame, ten frames of narrated content about the fire procedure, and a final frame thanking learners for their time.",
              prompt: "Which change would most improve it, according to both Gagné and Merrill?",
              options: [
                "Add a longer animated title sequence with sound effects to gain learners' attention",
                "Split the ten content frames into twenty shorter frames, so that each one is quicker to read and narrate",
                "Open with a realistic alarm scenario, and turn some content frames into practice with feedback",
                "Add three frames on the hotel's history before the procedure to stimulate recall",
              ],
              answer: 2,
              feedback: [
                "A flashier opening does not fix the missing practice and feedback.",
                "Shorter frames still give learners nothing to do.",
                "Correct: it adds a problem-centred opening and the practice and feedback events (application) the lesson lacks.",
                "Recall should connect to relevant prior knowledge, not unrelated history.",
              ],
              explain: "The draft is all presentation. It needs a real task at its centre and opportunities to apply it with feedback.",
            },
            {
              type: "single",
              prompt: "A lesson's frame 09 gives learners a printable checklist and asks them to use it on their next shift. Which Gagné event and Merrill principle does it serve?",
              options: [
                "Event 3, stimulate recall; activation",
                "Event 9, enhance retention and transfer; integration",
                "Event 4, present the content; demonstration",
                "Event 2, inform learners of the objective; problem-centred",
              ],
              answer: 1,
              feedback: [
                "Recall comes early and connects to prior knowledge; this frame looks forward to real use.",
                "Correct: it helps learners carry the skill into their own work.",
                "It does not present new content; it supports use after the lesson.",
                "Stating the objective happens at the start.",
              ],
              explain: "Supporting use of the new skill in learners' own work is event 9 and Merrill's integration principle.",
            },
          ],
          takeaways: [
            "Gagné's nine events give a lesson an order; events 4 to 7 often repeat for each chunk.",
            "Merrill's First Principles test whether a lesson is built around a real task with activation, demonstration, application and integration.",
            "Record the event and principle each frame serves, so that gaps such as missing practice show at a glance.",
          ],
          resources: [
            { title: "Robert M. Gagné (Wikipedia)", url: "https://en.wikipedia.org/wiki/Robert_M._Gagn%C3%A9", note: "Gagné's career and the nine events of instruction" },
          ],
        },
        {
          id: "chunking-and-sequencing",
          title: "Chunking and sequencing",
          objectives: [
            "Divide lesson content into chunks that each serve one idea or sub-task",
            "Select a sequencing strategy that fits the content and the learners",
            "Sequence chunks so that every chunk builds on ones learners have already met",
          ],
          body: `Once a lesson has a shape, the content inside it needs dividing up. **Chunking** groups content into small, meaningful units that learners can take in one at a time. **Sequencing** decides their order. Together they decide whether a lesson feels like a series of manageable steps or a wall of information.

## What makes a good chunk

A chunk is defined by meaning, not by length. A good chunk:

- serves **one idea, step or sub-task**, usually linked to one lesson outcome or part of one;
- can be **practised or checked on its own**, so that learners know they have got it before moving on;
- has a **clear name** that could become a frame title or menu item.

In a storyboard, a chunk is usually several frames: present the idea, guide, practise and give feedback, which mirrors Gagné's events 4 to 7. If you cannot write a practice question for a chunk, it may be too vague; if one practice question cannot cover it, it may be two chunks.

## Sequencing strategies

| Strategy | Order | Fits when |
|---|---|---|
| Prerequisite order | Each chunk needs only what came before | Later skills depend on earlier ones |
| Procedural order | The order of the real task | Learning a process done the same way each time |
| Simple to complex | Easy cases first, harder cases later | The same skill applies to cases of rising difficulty |
| Known to unknown | Start from the familiar, move to the new | Learners have related experience to build on |
| Whole task first | Show the complete task, then its parts, then the whole again | Learners need to see why the parts matter (Merrill's problem-centred principle) |

Strategies combine. A lesson can open with the whole task, teach its parts in prerequisite order, and finish with the whole task again at a harder level.

## Worked example: a budget spreadsheet

:::example An adult education evening class
A community learning centre runs a short online course for adults managing a household or club budget. One lesson has the outcome: "Build a monthly budget spreadsheet that totals income and spending and shows the balance."

The tutor's first draft is one long video. The designer chunks it:

| Chunk | Idea or sub-task | Practice | Depends on |
|---|---|---|---|
| A | Enter labels and amounts in cells | Type five spending items | Nothing |
| B | Add a column with a SUM formula | Total the spending column | A |
| C | Copy a formula across months | Fill January's total into February to June | B |
| D | Calculate the balance as income minus spending | Write the balance formula | B |
| E | Build the whole budget for a new case | A youth club's budget from a short brief | A to D |

Sequencing uses prerequisite order for A to D, then a whole-task chunk at the end. The lesson opens with a ninety-second preview of the finished youth club budget, so learners see where the chunks are heading.
:::

## Misconception: "Seven plus or minus two items per screen"

George Miller's 1956 paper on "the magical number seven, plus or minus two" is often quoted as a design rule: never more than about seven bullet points or menu items on a screen. That is a misreading. Miller was discussing the limits of immediate memory in laboratory tasks, and later researchers have argued that the real limit on what working memory can hold at once is smaller and depends on what counts as a chunk for that learner. Nothing in it says how many bullets belong on a slide. The useful lesson is general: working memory is limited, so break content into meaningful units and let learners practise each before adding more.

## In practice

Designers often chunk on paper or sticky notes before storyboarding: one note per idea, then moved around until the dependencies make sense. The resulting list becomes the lesson plan's sequence and, later, the storyboard's frame groups. SMEs are especially helpful here, because they know which steps really depend on which, and which "simple" step hides a tricky decision.`,
          keyTerms: [
            { term: "Chunk", definition: "A small, meaningful unit of content built around one idea, step or sub-task, which can be practised on its own." },
            { term: "Sequencing", definition: "Deciding the order in which chunks are presented." },
            { term: "Prerequisite order", definition: "A sequence in which each chunk needs only knowledge or skills taught in earlier chunks." },
            { term: "Whole task first", definition: "Showing the complete task before teaching its parts, so learners see why each part matters." },
          ],
          exercise: {
            type: "order",
            title: "Sequence a customer service lesson",
            prompt: "A bike-hire company is teaching new staff to handle a damaged-bike return. Put these chunks in prerequisite order, so that each needs only what came before.",
            items: [
              "Find a hire record in the booking system using the customer's reference",
              "Record the condition of a returned bike against the hire record",
              "Decide whether damage is normal wear or chargeable, using the damage guide",
              "Calculate the repair charge from the price list for chargeable damage",
              "Explain the charge to a customer and handle a disagreement",
            ],
            explain:
              "Staff cannot record condition without finding the hire record, cannot classify damage until it is recorded, cannot price damage until they know it is chargeable, and cannot explain a charge they have not calculated. Prerequisite order follows these dependencies.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A chunk in a draft lesson is titled \"Everything about the returns policy\". It covers the returns window, proof of purchase, exceptions, refunds to gift cards and how to escalate disputes. The designer cannot write one practice question that covers it.",
              prompt: "What does this suggest?",
              options: [
                "The chunk is fine; a practice question after every chunk is optional",
                "Move the chunk to the end of the lesson, when learners know more",
                "Shorten the chunk's narration so it is quicker to hear, but keep all five ideas in one chunk",
                "The chunk holds several ideas; split it into chunks that can each be practised",
              ],
              answer: 3,
              feedback: [
                "Practice after each chunk is how learners and designers know a chunk has been learned.",
                "Moving it does not change how much it asks learners to take in at once.",
                "Shorter narration of five ideas is still five ideas in one chunk.",
                "Correct: if one practice question cannot cover a chunk, it is usually more than one chunk.",
              ],
              explain: "A good chunk serves one idea or sub-task and can be practised on its own.",
            },
            {
              type: "single",
              prompt: "A lesson teaches warehouse staff to pick, pack and label an order, always in that order. Which sequencing strategy fits best?",
              options: [
                "Procedural order",
                "Known to unknown",
                "Simple to complex",
                "Complex to simple",
              ],
              answer: 0,
              feedback: [
                "Correct: the real task is done in the same order every time, so teaching follows it.",
                "This can help, but the task's own fixed order is the stronger guide here.",
                "Pick, pack and label are not easier and harder cases of one skill; they are steps of one fixed process.",
                "Starting with complex cases adds load before learners have the basics.",
              ],
              explain: "When a process is always done in the same order, procedural order makes the lesson mirror the job.",
            },
          ],
          takeaways: [
            "A chunk serves one idea or sub-task and can be practised on its own.",
            "Choose a sequencing strategy, or a combination, that matches the content's dependencies and the learners.",
            "\"Seven plus or minus two\" is not a rule for screens; the real lesson is that working memory is limited.",
          ],
        },
        {
          id: "cognitive-load-in-practice",
          title: "Cognitive load in practice",
          objectives: [
            "Distinguish intrinsic, extraneous and germane load in a storyboard frame",
            "Revise frames to reduce extraneous load and manage intrinsic load",
            "Add prompts that direct learners' effort towards making sense of the material",
          ],
          body: `Working memory, where we hold and work on new information, has a limited capacity. John Sweller's **cognitive load theory** asks what that limit means for instruction. For a storyboard writer, it becomes a practical question on every frame: is the learner's limited attention going on the material, or on coping with the way it is presented?

## Three kinds of load

**Intrinsic load** comes from the material itself: how many elements learners must hold in mind at once and how they interact. A single vocabulary word has low intrinsic load; a balance sheet, where every figure relates to others, has high intrinsic load for a beginner. Intrinsic load depends on the learner, too: what is complex for a novice may be one familiar chunk for an expert.

**Extraneous load** comes from the design, not the material. Searching for a label in a distant key, reading text that repeats the narration word for word, or remembering a figure from three screens ago all use working memory without helping learning.

**Germane load** describes the effort learners devote to making sense of the material and building lasting knowledge. In later versions of the theory, Sweller and colleagues treat it less as a separate third load and more as the working-memory resources learners give to dealing with intrinsic load. Either way, the design aim is the same.

## The design aim

1. **Reduce extraneous load** wherever you find it.
2. **Manage intrinsic load** so that it does not overwhelm novices, without removing what makes the task real.
3. **Direct effort** towards understanding, for example by asking learners to explain, compare or predict.

| Load | Storyboard symptom | Storyboard fix |
|---|---|---|
| Extraneous | Labels in a key below the diagram | Put labels on the diagram |
| Extraneous | Question asks about figures on a previous frame | Keep the figures visible on the question frame |
| Intrinsic | Full complex example shown first | Teach key terms first; start with a simplified version |
| Intrinsic | Twelve-step procedure in one frame | Chunk it, with practice after each chunk |
| Germane | Learners click Next through examples | Ask "What do these two cases have in common?" |

## Worked example: reading a balance sheet

:::example A university first-year accounting module
First-year students struggle with balance sheets, so the module team storyboards a short lesson. The outcome: "Explain how a change in one item on a simple balance sheet affects the totals."

The draft frame 04 shows a full twelve-line balance sheet, a key explaining abbreviations at the bottom of the screen, background music, and narration reading every line aloud while the same text scrolls beside it.

The revision:

- **Intrinsic:** frame 03 now teaches three terms (assets, liabilities, equity) with one everyday example each. Frame 04 shows a five-line balance sheet; the twelve-line version comes later.
- **Extraneous:** abbreviations are written out in full on the sheet, the music is removed, and narration explains the relationships instead of reading the lines.
- **Germane:** frame 05 asks, "The business takes out a loan of 2,000 and keeps it as cash. Which two lines change, and why do the totals still balance?" Feedback explains the reasoning.
:::

## Misconception: "Lower load is always better"

It is tempting to conclude that the easiest lesson is the best one. But removing intrinsic load completely means removing the real task, and learners who never meet the full balance sheet cannot read one. The goal is to remove load that does not help learning, to build up to the real complexity in steps, and to keep learners thinking hard about the right things. Support also needs to change as learners improve: researchers describe an **expertise reversal effect**, in which guidance that helps novices can get in the way of more experienced learners. Worked examples and fading guidance, which apply this idea, are taught in [Interactive Tutorial Authoring](#/course/interactive-tutorial-authoring).

## In practice

A quick cognitive load review of a storyboard asks three questions of every frame. What must the learner hold in mind here? What on this frame does not help with that? What are they being asked to think about? Designers often run this review after SME sign-off on content and before media production, when changes are still cheap.`,
          keyTerms: [
            { term: "Cognitive load theory", definition: "John Sweller's theory of how the limits of working memory should shape instruction." },
            { term: "Intrinsic load", definition: "Load from the material's own complexity, relative to the learner's existing knowledge." },
            { term: "Extraneous load", definition: "Load caused by presentation that does not help learning." },
            { term: "Germane load", definition: "Working-memory effort devoted to making sense of the material and building lasting knowledge." },
            { term: "Expertise reversal effect", definition: "The finding that guidance which helps novices can hinder more experienced learners." },
          ],
          exercise: {
            type: "classify",
            title: "What does this design decision do?",
            prompt: "Each decision comes from the balance sheet lesson or a similar storyboard. Classify what it mainly does.",
            categories: ["Reduces extraneous load", "Manages intrinsic load", "Directs effort to understanding"],
            items: [
              { text: "Remove background music from a narrated diagram", category: "Reduces extraneous load" },
              { text: "Place each label on the part of the diagram it names, not in a key", category: "Reduces extraneous load" },
              { text: "Keep the figures on screen on the frame that asks a question about them", category: "Reduces extraneous load" },
              { text: "Teach the terms assets, liabilities and equity before showing a full balance sheet", category: "Manages intrinsic load" },
              { text: "Show a five-line balance sheet before the twelve-line version", category: "Manages intrinsic load" },
              { text: "Split a twelve-step procedure into three chunks with practice after each", category: "Manages intrinsic load" },
              { text: "Ask learners to explain in one sentence why the two totals must match", category: "Directs effort to understanding" },
              { text: "Show two different businesses' balance sheets and ask what they have in common", category: "Directs effort to understanding" },
            ],
            explain:
              "Extraneous load comes from presentation, so fixes remove distractions or bring related things together. Intrinsic load comes from the material, so fixes build up complexity in steps. Prompts to explain and compare direct learners' effort towards making sense of the material.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "Frame 08 of a lesson asks: \"Using the delivery times on the previous screen, which route is fastest?\" Learners keep clicking Back to look at the times.",
              prompt: "Which kind of load is the problem, and what is the fix?",
              options: [
                "Extraneous load; show the delivery times on the question frame",
                "Intrinsic load; remove the question, as comparing the routes is too complex",
                "Germane load; add a second question",
                "No load problem; learners should remember the times from the previous screen",
              ],
              answer: 0,
              feedback: [
                "Correct: holding figures across frames uses working memory without helping learning, and the fix is to keep them visible.",
                "The comparison is the point of the frame; removing it removes the learning.",
                "Adding a question does not fix the need to flip between screens.",
                "Requiring learners to memorise figures from another screen is a design burden, not part of the skill.",
              ],
              explain: "Information learners need together should be visible together. Splitting it across frames adds extraneous load.",
            },
            {
              type: "single",
              prompt: "An expert analyst finds a beginner's lesson, full of step-by-step guidance, slow and irritating, and performs worse with it than without it. Which idea explains this?",
              options: [
                "The learning styles hypothesis",
                "The modality principle",
                "The expertise reversal effect",
                "Miller's seven plus or minus two",
              ],
              answer: 2,
              feedback: [
                "Learning styles is a myth, and it does not describe this pattern.",
                "Modality concerns narration versus on-screen text, not guidance and expertise.",
                "Correct: guidance that helps novices can hinder learners who already know the material.",
                "Miller's paper is about memory span, not changing support for experts.",
              ],
              explain: "Support should change as learners gain expertise, because guidance that helps novices can get in the way of experts.",
            },
          ],
          takeaways: [
            "Reduce extraneous load, manage intrinsic load in steps, and direct effort towards understanding.",
            "Keep information learners need together visible together, on the same frame.",
            "Lower load is not always better: build up to the real task, and adjust support as learners gain expertise.",
          ],
          resources: [
            { title: "Cognitive load (Wikipedia)", url: "https://en.wikipedia.org/wiki/Cognitive_load", note: "Overview of cognitive load theory" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A coding bootcamp lesson on writing a loop starts with three frames defining terms, then two frames of syntax rules, then a narrated demonstration of a loop printing the numbers 1 to 5, then a quiz. Learners never see a program that does anything useful.",
            prompt: "Which of Merrill's principles is most clearly missing?",
            options: [
              "Activation",
              "Problem-centred",
              "Integration",
              "Demonstration of syntax",
            ],
            answer: 1,
            feedback: [
              "Recalling prior knowledge would help, but the larger gap is the absence of a real task.",
              "Correct: the lesson is built around topics, not around a real task such as processing a list of orders.",
              "Integration matters too, but the lesson first needs a real task to integrate.",
              "A demonstration is there: the narrated loop shows the syntax working. What is missing is a real problem that gives it purpose.",
            ],
            explain: "Merrill's first principle is that learning is promoted when it is centred on real-world tasks or problems.",
          },
          {
            type: "order",
            prompt: "Put these frames from a lesson on using a fire extinguisher in Gagné's order.",
            items: [
              "A short clip of a small bin fire in a staff kitchen",
              "\"By the end, you'll be able to choose and use the right extinguisher for a small fire.\"",
              "\"What do you already do when you hear the fire alarm?\"",
              "A narrated demonstration of checking the label and using the extinguisher",
              "A simulated fire where the learner picks an extinguisher and gets feedback",
              "A five-question scored check on choosing extinguishers",
            ],
            explain: "Gain attention, inform of the objective, stimulate recall, present and guide, elicit performance with feedback, then assess.",
          },
          {
            type: "multi",
            prompt: "Which changes reduce extraneous load? Select all that apply.",
            options: [
              "Starting with a simpler worked case before moving on to the real one",
              "Moving a diagram's labels from a separate key onto the diagram",
              "Asking learners to explain why the correct answer is right",
              "Showing the data on the same frame as the question about it",
            ],
            answers: [1, 3],
            feedback: [
              "No: this manages intrinsic load by building up complexity.",
              "Yes: learners no longer search between the key and the diagram.",
              "No: this directs effort towards understanding; it does not remove load caused by presentation.",
              "Yes: learners no longer hold the data in memory across frames.",
            ],
            explain: "Extraneous load comes from presentation. Fixes remove distractions and bring related information together.",
          },
          {
            type: "fill",
            prompt: "The load that comes from the complexity of the material itself, relative to the learner's existing knowledge, is called ____ load.",
            accept: ["intrinsic"],
            explain: "Intrinsic load comes from the material and its interacting elements. It is managed by sequencing and chunking rather than removed.",
          },
          {
            type: "scenario",
            scenario:
              "A designer chunks a lesson on preparing a hospital bed for a new patient. One chunk is \"Strip and clean the bed frame\", another is \"Make the bed with clean linen\", and a third is \"Final safety checks: brakes, height and call bell\".",
            prompt: "Which sequencing strategy is the designer most likely using, and is it suitable?",
            options: [
              "Known to unknown; suitable because the learners have made beds before",
              "Simple to complex; unsuitable because cleaning is harder than checking",
              "Procedural order; suitable because the real task follows these stages",
              "Prerequisite order; unsuitable because no stage depends on another",
            ],
            answer: 2,
            feedback: [
              "The chunks follow the stages of the task rather than moving from familiar to new.",
              "The chunks are not arranged by difficulty.",
              "Correct: the chunks mirror the order of the real task, which suits a process done the same way each time.",
              "The stages do depend on each other, since you cannot make a bed you have not stripped, and the chunks follow the job's own order.",
            ],
            explain: "When a process is always done in the same order, procedural order makes the lesson mirror the job.",
          },
          {
            type: "short",
            prompt: "A colleague says: \"We should never put more than seven bullet points on a screen, because of Miller's magic number.\" Explain in two or three sentences what is wrong with this, and what you would advise instead.",
            modelAnswer:
              "Miller's paper was about the span of immediate memory in laboratory tasks, not a rule for how many bullets a screen can hold, and later research suggests working memory holds less than seven new items anyway. What matters is whether the content is grouped into meaningful chunks and whether learners must hold it all in mind at once. I would advise chunking content around one idea at a time, with practice after each chunk, rather than counting bullets.",
            keyPoints: [
              "States that Miller's number is about memory span, not a screen design rule",
              "Notes that working memory is limited and depends on what counts as a chunk",
              "Recommends meaningful chunking with practice rather than a bullet count",
            ],
          },
        ],
      },
    },
    {
      id: "writing-the-screens",
      title: "Writing the screens",
      summary: "Decide what is narrated and what is written, write in a clear conversational voice, and choose visuals that help learners think, using Mayer's multimedia principles.",
      lessons: [
        {
          id: "narration-and-on-screen-text",
          title: "Narration and on-screen text",
          objectives: [
            "Apply Mayer's modality and redundancy principles to decide what is narrated and what appears on screen",
            "Apply the temporal contiguity and segmenting principles when storyboarding narrated animation or video",
            "Distinguish a redundancy problem from captions and transcripts provided for accessibility",
          ],
          body: `Every narrated frame raises the same question: which words should learners hear, and which should they read? Richard Mayer and colleagues have studied this question for decades, and their findings are summarised as **multimedia principles**. The starting point is the **multimedia principle** itself: people generally learn better from words and pictures together than from words alone. The principles in this lesson are about how to combine them.

## Four principles for narrated frames

**Modality.** People learn better from a graphic with spoken narration than from a graphic with printed text. When learners must read text and look at a diagram at the same time, both compete for their eyes. Narration lets the eyes stay on the picture.

**Redundancy.** People learn better from a graphic with narration than from a graphic with narration *and* the same words printed on screen. Reading and listening to identical words at once adds load without adding meaning.

**Temporal contiguity.** People learn better when narration and the matching part of the animation are presented at the same time, not one after the other. "Now turn the valve" should play as the valve turns.

**Segmenting.** People learn better when a continuous explanation is broken into learner-paced segments. A six-minute animation becomes four short segments, each ending with a Continue button.

## When text belongs on screen

These principles have limits. Mayer notes that they are weaker in some conditions, including:

- when there is **no graphic** to look at, so reading competes with nothing;
- when the text is **a few key words placed beside the part of the graphic** they refer to, which acts as a signal rather than a copy of the narration.

In practice, also keep on screen anything learners need to **reread or use**, such as a code, a figure, a list of steps to follow later, or a technical term they must spell.

## Redundancy is not a reason to drop captions

Captions and transcripts are an accessibility requirement. Deaf and hard-of-hearing learners need them, and many others use them in noisy or quiet places. The redundancy principle concerns the default design: whether full narration text is printed on screen for everyone. A captions button that learners can switch on, and a transcript they can open, give each learner the choice. Storyboard both: the accessibility module of this course shows how.

## Worked example: cleaning a steam wand

:::example A coffee chain's barista training
A coffee chain is storyboarding a short lesson on cleaning the espresso machine's steam wand after every drink. The draft frame 04:

| Column | Draft |
|---|---|
| Visuals | Ninety-second video of the full cleaning routine |
| Narration | All five steps described first, then the video plays without sound |
| On-screen text | A paragraph repeating the narration, word for word, beside the video |

The designer revises it:

| Column | Revision |
|---|---|
| Visuals | Three short clips: wipe, purge, check. Each ends with a Continue button (segmenting) |
| Narration | Each step described as it happens in the clip (temporal contiguity) |
| On-screen text | Only the step name, such as "Purge", beside the wand (modality, redundancy) |
| Accessibility notes | Captions available on every clip; full transcript linked below the video |
:::

## Misconception: "Putting the words on screen too helps everyone"

It feels generous to print every narrated word, just in case. In fact, for most learners in the default design, printed narration beside a graphic splits attention three ways: reading, listening and looking. The inclusive answer is not to force everyone into all three channels at once, but to give learners control: narration with a clear graphic by default, captions and a transcript available on demand.

## In practice

Storyboard writers apply these principles column by column. The narration column carries the explanation; the on-screen text column carries labels, key terms and anything learners must reread; the visuals column describes what moves and when. A quick check before review is to cover the narration column and ask whether the on-screen text repeats it. If it does, cut it to key words or move it into the transcript.`,
          keyTerms: [
            { term: "Multimedia principle", definition: "People generally learn better from words and pictures than from words alone." },
            { term: "Modality principle", definition: "People learn better from graphics with narration than from graphics with printed text." },
            { term: "Redundancy principle", definition: "People learn better from graphics and narration than from graphics, narration and identical on-screen text." },
            { term: "Temporal contiguity principle", definition: "People learn better when narration and the matching visuals are presented at the same time." },
            { term: "Segmenting principle", definition: "People learn better when a continuous lesson is broken into learner-paced segments." },
          ],
          exercise: {
            type: "classify",
            title: "Follows or breaks a principle?",
            prompt: "Each line describes a storyboard decision about narration and on-screen text. Decide whether it follows Mayer's principles or breaks one of them.",
            categories: ["Follows the principles", "Breaks a principle"],
            items: [
              { text: "Narration explains each step while the animation shows it; the screen shows only the diagram and step names", category: "Follows the principles" },
              { text: "The animation is split into four short segments, each ending with a Continue button", category: "Follows the principles" },
              { text: "A twelve-character product code appears on screen while the narration talks about it", category: "Follows the principles" },
              { text: "Captions can be switched on with a CC button, and a transcript is linked below the video", category: "Follows the principles" },
              { text: "The full narration script is printed as a paragraph beside the animation by default", category: "Breaks a principle" },
              { text: "The narration describes all five steps first, then the animation plays silently", category: "Breaks a principle" },
              { text: "A six-minute animation plays from start to finish with no way to pause between steps", category: "Breaks a principle" },
              { text: "A dense paragraph of on-screen text explains a fast-moving animation, with no narration", category: "Breaks a principle" },
            ],
            explain:
              "Narration that matches the visuals in time, learner-paced segments, on-screen text kept to things learners must read, and optional captions all follow the principles. Printing the narration by default breaks redundancy, narrating before the animation breaks temporal contiguity, a long unbroken animation breaks segmenting, and reading text while watching fast animation breaks modality.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A reviewer reads a storyboard where narration explains a diagram and the on-screen text column holds only short labels. They comment: \"Deaf learners can't access this. Put all the narration on screen.\"",
              prompt: "What is the best response?",
              options: [
                "Agree, and print the full narration beside the diagram for every learner by default",
                "Disagree, because the redundancy principle means captions should not be provided",
                "Remove the narration entirely, so that all the words appear on screen instead",
                "Keep the default design, and add captions and a transcript learners can choose to use",
              ],
              answer: 3,
              feedback: [
                "This meets the access need but adds redundancy for everyone else.",
                "Captions are an accessibility requirement; redundancy is about the default design, not optional captions.",
                "This loses the benefit of narration with graphics for most learners.",
                "Correct: optional captions and a transcript meet the access need without forcing everyone to read and listen at once.",
              ],
              explain: "Give learners control: narration with graphics by default, captions and transcripts available on demand.",
            },
            {
              type: "single",
              prompt: "A frame has no image, only narration explaining a policy. The designer prints the key points as short bullets. Which statement is accurate?",
              options: [
                "This breaks the modality principle, so the bullets must go",
                "This breaks the segmenting principle, so the frame must be split",
                "This is reasonable, because with no graphic there is nothing for reading to compete with",
                "This breaks temporal contiguity, because the bullets appear on screen before the narration starts",
              ],
              answer: 2,
              feedback: [
                "Modality is about graphics with printed text; here there is no graphic.",
                "Segmenting is about breaking up long continuous explanations, not about bullets.",
                "Correct: with no graphic, the modality principle does not apply and redundancy is weaker, so short key points on screen are reasonable.",
                "Nothing says the bullets appear before the narration.",
              ],
              explain: "The modality and redundancy principles are about competing for the eyes while looking at a graphic. With no graphic, short key points on screen are reasonable.",
            },
          ],
          takeaways: [
            "Narrate explanations of graphics, and keep on-screen text to labels, key words and things learners must reread.",
            "Play narration with the matching visuals, and break long explanations into learner-paced segments.",
            "The redundancy principle is about the default design; captions and transcripts that learners choose are an accessibility requirement.",
          ],
          resources: [
            { title: "Multimedia learning (Wikipedia)", url: "https://en.wikipedia.org/wiki/Multimedia_learning", note: "Mayer's theory and principles" },
          ],
        },
        {
          id: "conversational-writing",
          title: "Writing in a conversational voice",
          objectives: [
            "Apply the personalisation principle to rewrite formal narration in a conversational style",
            "Write narration for the ear, using short sentences, active verbs and one idea per sentence",
            "Distinguish conversational writing from chatty or distracting writing",
          ],
          body: `Mayer's **personalisation principle** states that people learn better when words are presented in a conversational style rather than a formal one. In practice, that means talking to the learner as "you", using "I" or "we" where natural, and writing the way a helpful colleague would explain something across a desk.

Narration is also heard, not read. Listeners cannot glance back at a sentence they missed. Writing for the ear is a skill of its own.

## Conversational, not casual

Conversational writing is polite, direct and clear. It is not slang, jokes or forced enthusiasm.

| Formal and impersonal | Conversational | Too casual |
|---|---|---|
| "The repair request must be submitted via the portal by the tenant." | "You can report a repair through the portal." | "Got a dodgy tap? Fire off a repair request, easy peasy!" |
| "It is recommended that photographs be attached." | "Add a photo if you can. It helps us send the right person." | "Snap a pic, the more the merrier!" |
| "Failure to provide access may result in cancellation." | "If we can't get in, we'll need to rebook. Let us know your best times." | "No access = no repair, sorry not sorry." |

The casual column fails in several ways. Jokes date quickly, may not translate, can feel patronising, and add words that do not help learning. That last problem is what Mayer's **coherence principle** warns against, as you will see in the next lesson.

## Writing for the ear

- **One idea per sentence.** Long sentences with several clauses are hard to follow by ear.
- **Active verbs.** "Select Submit", not "Submit should be selected."
- **Front-load the point.** Put what matters at the start of the sentence.
- **Avoid brackets and abbreviations.** Narrators cannot say them clearly. Write out what the listener needs to hear.
- **Say numbers simply.** "About two weeks", not "10–14 working days (excluding bank holidays)", unless the exact figure matters.
- **Mark pronunciation.** Add notes for names, product names and technical terms.
- **Read it aloud.** If you stumble, the narrator will too.
- **Time it.** Read a few frames aloud at your narrator's pace and time them. Words divided by minutes gives that narrator's rate. Use it to set a word budget for the rest of the lesson, leaving time for interactions and feedback.

On-screen text has different rules. It is scanned, not heard: keep it short, use headings and lists, and choose plain words. Plain language guidance from governments, such as the [Digital.gov plain language guide](https://digital.gov/guides/plain-language) and the [GOV.UK writing guidelines](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/), applies well to both.

## Worked example: a tenant portal tutorial

:::example A housing association's repair-reporting tutorial
A housing association is launching an online portal for tenants to report repairs. The first draft of frame 03's narration reads:

> "Tenants are required to log in to the portal utilising their tenancy reference number (TRN), which can be located on correspondence issued by the Association, prior to the submission of a repair request."

The designer rewrites it for the ear:

> "First, log in. You'll need your tenancy reference number. It's at the top of any letter we've sent you."

Then adds a developer note: show a sample letter with the reference number highlighted, and a pronunciation note that the association's name, "Tarnwick", is said TAR-nick. The rewrite uses "you" and "we", one idea per sentence, and no abbreviations the narrator must spell out.
:::

## Misconception: "Formal language sounds more professional"

Many organisations default to formal language because it feels safer or more authoritative. But formality makes narration harder to follow and puts distance between the lesson and the learner. Professional writing is accurate and respectful; it does not have to be stiff. Where a formal term matters, such as a legal phrase learners must recognise, use it and explain it in plain words.

## In practice

Designers often agree a short voice guide with the sponsor: who "we" is, whether to use first names, how to address learners, and words to avoid. The voice artist gets the same guide. Reading every frame's narration aloud before SME review catches most problems, and recording a rough "scratch" version on a phone lets reviewers hear the pace before paying for a final recording.`,
          keyTerms: [
            { term: "Personalisation principle", definition: "People learn better from words in a conversational style than in a formal style." },
            { term: "Writing for the ear", definition: "Writing narration so that it can be followed by listening once, with short sentences and active verbs." },
            { term: "Voice guide", definition: "A short agreement on how a lesson addresses learners, who \"we\" is, and words to use or avoid." },
            { term: "Plain language", definition: "Writing that the intended reader can understand the first time they read or hear it." },
          ],
          exercise: {
            type: "reflect",
            title: "Rewrite narration for the ear",
            prompt: `**Part 1.** These lines come from a bank's mobile app tutorial. Rewrite each one so that a learner could follow it by listening once:

1. "The payee details must be verified by the account holder prior to authorisation."
2. "Users are advised that transactions cannot be reversed following confirmation."
3. "It should be noted that the code expires after a period of time."

**Part 2.** Brackenford Community Food Bank is the fictional charity in this course's capstone, where volunteers sort donated food. Write two to four sentences of narration for the opening frame of a Brackenford storyboard, where a new volunteer lifts a swollen tin out of a donations crate. Read everything aloud once, and fix anything you stumble over.`,
            guidance: `A strong response:

- Speaks to the learner as "you" and uses active verbs ("Check the name", not "details must be verified")
- Keeps one idea per sentence and puts the point first
- Keeps the meaning of each original line, including the warning that a confirmed payment cannot be reversed
- Replaces vague phrases with what the listener needs to know: "after a period of time" becomes the real time, confirmed with the SME
- Avoids jokes, slang, brackets and abbreviations that a narrator cannot say
- In Part 2, opens with the real problem a volunteer faces, and contains nothing that sounds odd when read aloud`,
            modelAnswer: `**Part 1**

1. "Check the name and account details before you confirm the payment."
2. "Once you confirm a payment, you can't cancel it, so check it first."
3. "Your code runs out after ten minutes, so type it in straight away." (Ten minutes is a placeholder: confirm the real time with the bank's SME.)

**Part 2**

"You've just lifted this tin out of the donations crate. Look at the ends: they're bulging. Would you put it in a family's parcel? Let's find out how to decide."`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "An SME rewrites your narration \"Check the patient's wristband before giving any medicine\" as \"Verification of patient identity via wristband inspection must be undertaken prior to medication administration.\"",
              prompt: "How should you respond?",
              options: [
                "Accept it as written, because formal wording sounds more professional and the SME owns the content of the lesson",
                "Check whether the edit changed the meaning, then keep the conversational wording unless formal wording is needed",
                "Replace both with a light-hearted line, so this safety step feels more engaging to learners",
                "Put both versions on screen together, so learners can choose whichever style they prefer",
              ],
              answer: 1,
              feedback: [
                "Formal narration is harder to follow by ear and does not add accuracy here.",
                "Correct: an SME edit may carry an accuracy point worth keeping, but the conversational wording is easier to follow.",
                "A joke would distract from a safety-critical step.",
                "Two versions add load and confuse learners.",
              ],
              explain: "Check SME edits for meaning, then keep narration conversational unless formal wording is itself what learners need.",
            },
            {
              type: "single",
              prompt: "Which narration line is best written for the ear?",
              options: [
                "\"Select the date (DD/MM/YYYY) – which must be within 14 days (excl. weekends) – then confirm.\"",
                "\"The date, which needs to be within the next fourteen days not counting weekends, should be selected before confirmation.\"",
                "\"Choose a date in the next two weeks. Weekends don't count. Then select Confirm.\"",
                "\"Date selection and confirmation are the next steps in the process.\"",
              ],
              answer: 2,
              feedback: [
                "A narrator cannot read brackets, dashes and abbreviations clearly.",
                "The long, passive sentence is hard to follow by ear.",
                "Correct: short sentences, active verbs and no symbols to read out.",
                "It is vague and does not tell the learner what to do.",
              ],
              explain: "Narration for the ear uses short sentences, active verbs and no symbols or abbreviations.",
            },
          ],
          takeaways: [
            "The personalisation principle favours a conversational style: \"you\", \"we\" and direct, polite language.",
            "Write narration for the ear: one idea per sentence, active verbs, no brackets, and pronunciation notes.",
            "Conversational is not casual: jokes and slang distract, date and may not translate.",
          ],
          resources: [
            { title: "Digital.gov plain language guide", url: "https://digital.gov/guides/plain-language", note: "Practical guidance on clear writing" },
            { title: "GOV.UK writing guidelines", url: "https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/", note: "Guidance on plain, user-focused writing" },
          ],
        },
        {
          id: "visuals-with-a-purpose",
          title: "Visuals with a purpose",
          objectives: [
            "Apply the coherence, signalling and spatial contiguity principles to a visual description",
            "Distinguish decorative visuals from representational, organisational and explanatory visuals",
            "Write a visuals column entry that a designer can produce and an SME can check",
          ],
          body: `Every image in a lesson takes up attention. The question to ask of each one is: what does this help the learner understand or do? Three of Mayer's principles help you answer it, and they shape what you write in the visuals column.

## Three principles for visuals

**Coherence.** People learn better when extraneous words, pictures and sounds are left out. Decorative stock photos, background music and interesting but irrelevant facts all compete with the material for attention.

**Signalling.** People learn better when cues highlight the organisation of the essential material. Arrows, highlights, headings, numbered steps and a narrator saying "there are three checks" all tell learners where to look and how things fit together.

**Spatial contiguity.** People learn better when corresponding words and pictures are placed near each other on the screen. A label on the part it names is better than a number pointing to a key elsewhere, because learners do not have to search back and forth. This is the same problem cognitive load theory calls split attention.

## Kinds of visuals

| Kind | What it does | Example | Keep it? |
|---|---|---|---|
| Decorative | Adds atmosphere only | Stock photo of smiling colleagues | Usually cut, or keep small and mark as decorative |
| Representational | Shows what something looks like | Photo of the actual control panel | Yes, when learners must recognise it |
| Organisational | Shows how parts relate | Flowchart of a process, labelled diagram | Yes, for structure and sequence |
| Explanatory | Shows how something works or changes | Animation of current flowing through a circuit | Yes, for processes learners cannot see |

## Worked example: a lighting circuit

:::example An electrical apprenticeship lesson
An apprenticeship provider storyboards a lesson on reading a simple lighting circuit diagram. The draft visuals column for frame 05 reads: "Nice image of an electrician at work. Then the circuit diagram."

The designer rewrites it:

| Column | Revision |
|---|---|
| Visuals | Circuit diagram of a single lamp controlled by one switch. Each component labelled directly beside its symbol: supply, protective device, switch, lamp. No photo |
| Visuals (sequence) | When narration reaches each component, its symbol and label are outlined (signalling, timed with narration) |
| On-screen text | Component labels only |
| Developer notes | Outline appears in sync with narration cue points 1 to 4 |

The electrician photo was cut (coherence), labels sit beside their symbols (spatial contiguity), and outlines guide the eye as the narration moves on (signalling). The SME can now check every label, and the designer knows exactly what to draw.
:::

## Storyboarding video

When a frame will be filmed rather than built, the storyboard has two more jobs: telling the camera operator what to shoot, and timing it. A **two-column AV script** puts what is seen on the left and what is heard on the right:

| Video | Audio |
|---|---|
| Wide shot: the sorting table, volunteers at work | NARRATOR: "Every donation passes through this table." |
| Close-up: hands turning a tin to show a dent on the seam | NARRATOR: "Check the seam first. A dent here means reject." |

A **shot list** turns the script into a filming plan, one row per shot:

| Shot | Type | Subject and action | Duration | Audio |
|---|---|---|---|---|
| S03 | Close-up | Volunteer turns a tin to show the seam | 4 seconds | Narration, line 2 |

Choose the shot type from what learners must notice. A **wide shot** shows the whole setting and who is where. A **medium shot** shows a person from about the waist up, for explaining or talking. A **close-up** shows a detail, such as a label or a hand position. For video frames, add a duration column to the storyboard so that the total running time can be checked against the plan.

Anyone who can be identified on film should sign a consent (release) form before filming, and any music, stock footage or photo needs a licence that covers how the lesson will be used. Record both in the developer notes.

## Misconception: "Visual learners need more pictures"

The idea that each person has a learning style, such as visual or auditory, and learns best when teaching matches it, is widespread. Research reviews have not found good evidence that matching instruction to a preferred style improves learning, and "learning styles" is widely treated as a myth. What the evidence does support is that well-chosen words and pictures together help most learners. Choose visuals because the content needs them, such as a diagram for a structure or an animation for a process, not because some learners are "visual".

## In practice

A strong visuals column says what the image shows, what learners should notice, where it sits relative to the words, and what must not appear. Designers often run a "so what?" check: for every image, finish the sentence "This helps the learner…". If the only answer is "look at something nice", the image is decorative. Decorative images are not banned, but they should not crowd out or distract from the ones that teach.`,
          keyTerms: [
            { term: "Coherence principle", definition: "People learn better when extraneous words, pictures and sounds are excluded." },
            { term: "Signalling principle", definition: "People learn better when cues highlight the organisation of the essential material." },
            { term: "Spatial contiguity principle", definition: "People learn better when corresponding words and pictures are placed near each other." },
            { term: "Decorative visual", definition: "An image that adds atmosphere but does not help learners understand the content." },
          ],
          exercise: {
            type: "classify",
            title: "Which principle does this frame break?",
            prompt: "Each line describes a storyboard frame with one problem. Classify each frame by the Mayer principle it breaks.",
            categories: ["Coherence", "Signalling", "Spatial contiguity"],
            items: [
              { text: "A stock photo of smiling colleagues fills half the screen beside a wiring diagram", category: "Coherence" },
              { text: "Upbeat background music plays under the narration that explains a diagram", category: "Coherence" },
              { text: "Halfway through explaining how a brake works, the narration adds a fun fact about the inventor of the bicycle", category: "Coherence" },
              { text: "A twelve-step flowchart has every box the same size and colour, with no numbers and no indication of where to start", category: "Signalling" },
              { text: "The narration says \"here's how it works\" and describes a complex diagram without saying how many parts there are or highlighting each as it is named", category: "Signalling" },
              { text: "A drawing of a rim brake has parts numbered 1 to 6, with the names listed in a key below the drawing", category: "Spatial contiguity" },
              { text: "A floor plan's room names appear only in a legend on a separate tab from the plan", category: "Spatial contiguity" },
            ],
            explain:
              "Coherence is broken by material that does not help learning, such as decorative photos, background music and interesting but irrelevant facts. Signalling is broken when nothing cues learners to the structure of the material, such as numbering, highlights or a spoken overview. Spatial contiguity is broken when words sit away from the parts of the picture they describe, so learners must look back and forth.",
          },
          check: [
            {
              type: "single",
              prompt: "A filmed frame must show new volunteers exactly where to look for a dent on a tin's seam. Which shot should the shot list specify?",
              options: [
                "A close-up of the tin's seam in a volunteer's hands",
                "A wide shot of the sorting table with several volunteers at work",
                "A medium shot of a volunteer explaining the checking guide",
                "A medium shot of a volunteer holding the tin up at chest height",
              ],
              answer: 0,
              feedback: [
                "Correct: a close-up shows the detail learners must notice, the dent and where it sits on the seam.",
                "A wide shot sets the scene, but the dent would be too small to see.",
                "A medium shot suits explanation, but the seam is the thing learners need to see.",
                "Holding the tin up helps a little, but at this distance the seam is still too small to check.",
              ],
              explain: "Choose the shot type from what learners must notice: a close-up for a detail such as a seam or a label.",
            },
            {
              type: "scenario",
              scenario:
                "A frame on safe lifting shows a large stock photo of a sunny warehouse, plays light background music, and has a small diagram of foot and back position in the corner.",
              prompt: "Which change best applies the coherence principle?",
              options: [
                "Make the diagram the main visual, and remove the stock photo and music",
                "Add a second stock photo of the warehouse so the screen looks balanced",
                "Keep the photo, but make the diagram larger and add a caption under it",
                "Keep everything, and add on-screen text explaining the lifting position",
              ],
              answer: 0,
              feedback: [
                "Correct: it removes extraneous material and gives the teaching visual the space.",
                "Another decorative photo adds more competition for attention.",
                "A larger diagram helps, but the decorative photo and the music still compete with it for attention.",
                "More text adds load without removing the distractions.",
              ],
              explain: "Coherence means excluding words, pictures and sounds that do not support learning.",
            },
            {
              type: "single",
              prompt: "A narrator says, \"There are three checks, and the second is the one people forget.\" As each check is named, it is highlighted on screen. Which principle is this mainly applying?",
              options: [
                "Redundancy",
                "Personalisation",
                "Segmenting",
                "Signalling",
              ],
              answer: 3,
              feedback: [
                "Redundancy is about duplicating narration as on-screen text.",
                "Personalisation is about conversational style.",
                "Segmenting is about breaking content into learner-paced parts.",
                "Correct: the spoken structure and timed highlights cue learners to the organisation of the material.",
              ],
              explain: "Signalling uses cues such as highlights, arrows and spoken structure to show what matters and how it fits together.",
            },
          ],
          takeaways: [
            "Cut visuals and sounds that do not help learning (coherence), and cue what matters (signalling).",
            "Place words next to the parts of a picture they describe (spatial contiguity).",
            "Choose visuals because the content needs them; matching to \"learning styles\" is not supported by evidence.",
          ],
          resources: [
            { title: "Learning styles (Wikipedia)", url: "https://en.wikipedia.org/wiki/Learning_styles", note: "Summary of the learning styles idea and the evidence against matching instruction to styles" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A health and safety lesson shows an animated diagram of a ladder being set up. Narration explains each step, and the full narration text also scrolls in a box beside the animation.",
            prompt: "Which principle does the scrolling text break, and what is the fix?",
            options: [
              "Personalisation; rewrite the scrolling text in a friendlier, more conversational tone",
              "Redundancy; remove the scrolling text and offer captions and a transcript on demand",
              "Segmenting; make the animation longer so the text has more time to scroll past",
              "Signalling; add arrows to the animation so learners know where to look as they read",
            ],
            answer: 1,
            feedback: [
              "Tone is not the problem; duplication is.",
              "Correct: identical narration and on-screen text beside a graphic is redundant, and optional captions still meet access needs.",
              "Making it longer would make segmenting worse, not better.",
              "Arrows do not fix duplicated words.",
            ],
            explain: "Redundancy concerns printing the narration on screen by default. Captions and transcripts give learners the choice.",
          },
          {
            type: "multi",
            prompt: "Which of these should usually stay as on-screen text in a narrated frame? Select all that apply.",
            options: [
              "A reference number learners must type into a form",
              "A full paragraph repeating what the narration says",
              "A short label beside each part of a diagram",
              "A list of steps learners will follow later at work",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes: learners need to read and copy it accurately.",
              "No: this duplicates the narration and breaks redundancy.",
              "Yes: short labels beside the graphic act as signals.",
              "Yes: learners need to reread and use them.",
            ],
            explain: "Keep on screen what learners must read, reread or copy, and short labels placed beside the graphic.",
          },
          {
            type: "single",
            prompt: "Which narration line best follows the personalisation principle without becoming distracting?",
            options: [
              "\"The operator should ensure that the guard is closed.\"",
              "\"Close the guard before you start. If it's open, the machine won't run.\"",
              "\"Guard open? Not on my watch, buddy!\"",
              "\"It is essential that guard closure is confirmed by the operator prior to machine start-up.\"",
            ],
            answer: 1,
            feedback: [
              "Third person and \"should ensure\" make this formal and distant.",
              "Correct: it speaks directly to the learner in a clear, polite way.",
              "Slang and jokes distract and may not translate.",
              "Passive and formal; hard to follow by ear.",
            ],
            explain: "Conversational means direct and polite, using \"you\", without slang or jokes.",
          },
          {
            type: "fill",
            prompt: "Mayer's principle that people learn better when corresponding words and pictures are placed near each other on the screen is called spatial ____.",
            accept: ["contiguity"],
            explain: "Spatial contiguity: put labels and explanations next to the parts of the graphic they describe.",
          },
          {
            type: "scenario",
            scenario:
              "A video on changing a printer cartridge opens with a title card while the narrator describes all six steps. The narration then stops, and the video shows the six steps silently.",
            prompt: "Which principle does this break most directly?",
            options: [
              "Coherence",
              "Personalisation",
              "Temporal contiguity",
              "Spatial contiguity",
            ],
            answer: 2,
            feedback: [
              "Nothing extraneous is added; the problem is timing.",
              "The tone of the narration is not the issue.",
              "Correct: narration and the matching visuals are presented one after the other instead of at the same time.",
              "Spatial contiguity is about where words sit on screen, not when narration plays.",
            ],
            explain: "Temporal contiguity: describe each step as the video shows it, not all at once before or after.",
          },
          {
            type: "scenario",
            scenario:
              "A manager asks for every lesson to include a video, a podcast and a text version of each topic \"so that visual, auditory and reading learners are all catered for\".",
            prompt: "What is the most accurate advice?",
            options: [
              "Agree: matching each topic's media to learners' preferred styles is well supported by research and improves results",
              "Agree in part: provide extra video for visual learners, since they are the largest group",
              "Refuse all alternative formats, because the redundancy principle rules out offering text as well as narration",
              "Explain that style-matching lacks evidence; choose media for the content, with captions and transcripts for access",
            ],
            answer: 3,
            feedback: [
              "Research reviews have not found good evidence for matching instruction to learning styles.",
              "There is no good evidence for matching to any style, and no basis for the claim about group size.",
              "Redundancy concerns printing narration on screen by default, not offering transcripts; alternatives are valuable for access and choice.",
              "Correct: choose media for the content, and provide alternatives for accessibility, not to match styles.",
            ],
            explain: "Learning styles is a myth. Alternatives are still worth providing, because they support access and choice.",
          },
        ],
      },
    },
    {
      id: "interactions-and-feedback",
      title: "Interactions and feedback on paper",
      summary: "Specify interactions so a developer can build them without guessing, write feedback for every response, and record branching in a notation everyone can follow.",
      lessons: [
        {
          id: "specifying-interactions",
          title: "Specifying interactions",
          objectives: [
            "Specify an interaction's purpose, starting state, learner actions, rules, states, attempts and navigation",
            "Include a keyboard route, a non-drag alternative and timing control in every interaction specification",
            "Evaluate whether an interaction specification is complete enough to build",
          ],
          body: `"Learner does the drag-and-drop" is a wish, not a specification. A developer reading it has to invent the items, the targets, the rules, the feedback, the number of tries and the route onwards. Each invention is a chance to build something the SME did not intend. A complete specification answers every question the developer would otherwise have to ask.

## The interaction specification checklist

| Element | Question it answers | Example |
|---|---|---|
| Purpose | Which outcome or practice does this serve? | Practise sorting deliveries by storage zone |
| Starting state | What is on screen, and what can be used? | Six product cards; three zones; Check disabled |
| Learner actions | What exactly can the learner do? | Move each card to a zone; select Check |
| Rules | What counts as correct? | Every card in its correct zone |
| States | How does each element look at each stage? | Card: default, selected, placed, correct, incorrect |
| Attempts | How many tries, and what changes between them? | Two attempts; after the second, correct zones shown |
| Feedback | What appears after each response? | See the feedback column |
| Navigation | Where does the learner go next? | Continue appears after feedback; goes to frame 09 |
| Keyboard | How is it done without a mouse? | Tab to card, Enter to pick up, arrow to zone, Enter to place |
| Alternatives | Is there a way that does not need dragging? | Each card also has a zone menu |
| Timing | Is there a time limit, and can learners turn it off or extend it? | No time limit |
| Tracking | Is a result recorded? | Not scored; completion recorded |

Two rows come straight from WCAG 2.2. **Dragging movements** (success criterion 2.5.7, level AA) requires that anything done by dragging can also be done with a single pointer action without dragging, such as selecting a card and then a zone, unless dragging is essential. **Timing adjustable** (success criterion 2.2.1, level A) requires that learners can turn off, adjust or extend time limits, with a few exceptions. Writing both into the specification means the developer builds them in from the start.

## Choose the interaction the outcome needs

Choose an interaction because it makes learners do the thinking the outcome requires. Sorting deliveries into zones suits an outcome about classifying items. A drag-and-drop that only moves the word "Safety" into a box labelled "Safety" requires no thinking at all. The practice should match the outcome; this is taught in depth in [Aligning Practice and Assessment](#/course/aligning-practice-and-assessment).

## Worked example: a retail stockroom

:::example Sorting a delivery
A supermarket chain's stockroom induction includes frame 08, practising the outcome "Sort a mixed delivery into ambient, chilled and frozen storage". The specification:

| Column | Specification |
|---|---|
| Purpose | Practise the outcome "Sort a mixed delivery into ambient, chilled and frozen storage" |
| Starting state | Six product cards (milk, frozen peas, tinned tomatoes, fresh chicken, ice cream, rice) above three zones labelled Ambient, Chilled, Frozen. Check is disabled until all six are placed |
| Learner actions | Move a card to a zone by dragging, or by selecting the card and then a zone, or with the keyboard. Cards can be moved again before Check |
| Rules | Correct: milk and chicken to Chilled; peas and ice cream to Frozen; tomatoes and rice to Ambient |
| States | Placed cards sit in the zone. After Check, correct cards show a tick icon and the word "Correct"; incorrect cards show a cross icon and "Try again" |
| Attempts | Two. After the first, only incorrect cards return to the top. After the second, all cards move to their correct zones with an explanation |
| Feedback | One reason for each item, from the frame 08 feedback table |
| Navigation | Continue appears after the final feedback and goes to frame 09 |
| Keyboard | Tab moves between cards and zones; Enter picks up and places; Escape cancels |
| Alternatives | Select a card, then select a zone; no dragging needed |
| Timing | No time limit |
| Tracking | Not scored; completion recorded |
:::

## Misconception: "More interaction means more engagement"

Clicking is not the same as thinking. Click-to-reveal tabs, drag-and-drops that match labels to identical labels, and "select Next to continue" buttons add activity without making learners process anything. They also add build time, testing and accessibility work. One well-chosen interaction that requires a real decision is worth more than five that only require a mouse. For a fuller treatment of how different kinds of activity engage learners, see [Interactive Tutorial Authoring](#/course/interactive-tutorial-authoring).

## In practice

Many teams keep a library of interaction patterns with pre-agreed keyboard behaviour, states and alternatives. The storyboard then refers to the pattern ("Pattern: sort into zones") and specifies only the content and rules for this frame. Where no pattern exists, writing out the full checklist once, and testing it with the developer, saves much more time than it costs.`,
          keyTerms: [
            { term: "Interaction specification", definition: "A complete description of an interaction's purpose, starting state, actions, rules, states, attempts, feedback, navigation and accessibility." },
            { term: "State", definition: "How an element looks and behaves at a stage of an interaction, such as default, selected, correct or disabled." },
            { term: "Dragging movements", definition: "WCAG 2.2 success criterion 2.5.7: functions that use dragging can also be done with a single pointer without dragging, unless dragging is essential." },
            { term: "Timing adjustable", definition: "WCAG 2.2 success criterion 2.2.1: users can turn off, adjust or extend time limits, with some exceptions." },
          ],
          exercise: {
            type: "reflect",
            title: "Turn a wish into a specification",
            prompt: `Brackenford Community Food Bank is the fictional charity in this course's capstone, and Marta is its warehouse coordinator. Its checking guide:

- **Reject:** past its use-by date; tins that are swollen, leaking, rusty or dented on the seam; opened, torn or unsealed packets; home-made or unlabelled food.
- **Coordinator check:** past its best-before date; tins with a dent that is not on the seam.
- **Accept:** within its dates, sealed and undamaged.

A first draft of frame 07 in a Brackenford storyboard has this in its interaction column:

> Learner drags the items to the right places.

Rewrite it as a full interaction specification, using the checklist in this lesson. Use six donated items and the three decisions in the checking guide. Marta has asked for a timer, so decide what your specification says about timing, and why.`,
            guidance: `A strong specification:

- Covers every checklist row: purpose, starting state, learner actions, rules, states, attempts, feedback, navigation, keyboard, alternatives, timing and tracking
- Names the actual items and the correct decision for each, taken from the checking guide, including at least one item for a Coordinator check
- Gives a way to place items without dragging, such as selecting an item and then a decision (WCAG 2.2 success criterion 2.5.7)
- States a keyboard route, including how to pick up, place and cancel
- Sets no time limit, or lets learners turn it off or extend it (success criterion 2.2.1), and gives Marta a reason
- Shows states with an icon or word as well as colour
- Leaves nothing for the developer to guess, such as "as appropriate" or "the right places"`,
            modelAnswer: `| Element | Specification |
|---|---|
| Purpose | Practise sorting donations with the checking guide (the lesson outcome) |
| Starting state | Six item cards above three zones labelled Accept, Coordinator check and Reject: tin of beans, in date and undamaged; tin with a dent on the seam; packet of pasta past its best-before date; yoghurt past its use-by date; tin with a small dent on its side, away from the seam; opened packet of rice. Check is disabled until all six are placed |
| Learner actions | Move a card by dragging, or by selecting the card and then a zone. Cards can be moved again before Check |
| Rules | Accept: beans. Coordinator check: pasta, tin dented on its side. Reject: tin dented on the seam, yoghurt, opened rice |
| States | Default; selected (thick outline and the word "Selected"); placed. After Check: tick icon and "Correct", or cross icon and "Not this one" |
| Attempts | Two. After the first, only incorrect cards return to the top. After the second, every card moves to its correct zone and shows its reason |
| Feedback | One line per item from the frame 07 feedback table, for example "A dent on the seam can break the seal, so this tin is rejected" |
| Navigation | Continue appears after the final feedback and goes to frame 08 |
| Keyboard | Tab moves between cards and zones; Enter or Space selects a card, then places it in a zone; Escape cancels |
| Alternatives | Every move can be made by selecting the card and then the zone, with no dragging |
| Timing | No time limit. Reply to Marta: a timer adds stress for volunteers who use magnification or read in an additional language, and the goal is safe sorting, not speed |
| Tracking | Not scored; completion recorded |`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A storyboard specifies a timed quiz: learners have 30 seconds per question, and the question is marked wrong when time runs out. The timer is there to make it feel exciting.",
              prompt: "What should the designer change?",
              options: [
                "Nothing, because a visible countdown timer reliably increases engagement for all learners",
                "Shorten the timer to 15 seconds per question to make the quiz feel more exciting",
                "Hide the timer from view so that learners do not feel pressured while they answer",
                "Remove the time limit, or let learners turn it off, adjust or extend it",
              ],
              answer: 3,
              feedback: [
                "Excitement is not a reason that justifies a barrier for learners who need more time.",
                "A shorter limit makes the barrier worse.",
                "A hidden timer still marks learners wrong when time runs out.",
                "Correct: the time limit is not essential to the outcome, so it should be removed or made adjustable.",
              ],
              explain: "Specify timing control in the storyboard. Time limits that are not essential should be removable or adjustable.",
            },
            {
              type: "multi",
              prompt: "A drag-and-drop specification lists the items, targets and correct pairs. What else must it include? Select all that apply.",
              options: [
                "A way to complete it without dragging",
                "A keyboard route",
                "What happens after each attempt and how many attempts there are",
                "The exact pixel position of every item and every target",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Yes: WCAG 2.2's dragging movements criterion requires a single-pointer alternative.",
                "Yes: keyboard users must be able to complete it.",
                "Yes: attempts and their results are part of the logic.",
                "No: a rough sketch of the layout is enough. Exact positions are settled in the build and change with screen size.",
              ],
              explain: "A buildable drag-and-drop specification includes a non-drag alternative, a keyboard route, attempts and feedback.",
            },
          ],
          takeaways: [
            "Specify purpose, starting state, actions, rules, states, attempts, feedback, navigation, keyboard, alternatives, timing and tracking.",
            "Write a non-drag alternative and timing control into every specification that needs them.",
            "Choose interactions that make learners do the thinking the outcome requires, not just click.",
          ],
          resources: [
            { title: "Understanding Dragging Movements (W3C WAI)", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html", note: "Why dragging needs a single-pointer alternative" },
            { title: "Understanding Timing Adjustable (W3C WAI)", url: "https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html", note: "Requirements for time limits" },
          ],
        },
        {
          id: "writing-feedback",
          title: "Writing feedback in the storyboard",
          objectives: [
            "Write explanatory feedback for every option of a question in a storyboard feedback table",
            "Specify when feedback appears, where it appears and what happens on each attempt",
            "Revise verification-only feedback into feedback that addresses the reason behind each answer",
          ],
          body: `Feedback is where practice turns into learning. It is also the part of a storyboard most often left as "Correct!" and "Incorrect, try again". If the storyboard does not say what learners will read after each response, someone else will decide, usually the developer at the last minute.

The design of feedback, including how much to give and when, is explored in depth in [Interactive Tutorial Authoring](#/course/interactive-tutorial-authoring). This lesson is about getting your feedback decisions onto the page so that they are built as intended.

## What the storyboard must say about feedback

- **Timing.** Does feedback appear straight after each response, or at the end of a set?
- **Placement.** Where does it appear: beside the answer, in a panel, in a pop-up? Where does keyboard focus go?
- **Content per response.** What does each option, or each wrong placement, trigger?
- **Attempts.** What changes on the second try: a hint, the answer, an explanation?
- **What happens next.** Continue, retry or branch?

## Verification and explanation

**Verification feedback** says only whether the answer was right. **Explanatory feedback** also says why. Good explanatory feedback for a wrong answer names the likely reason for the choice and corrects it, without simply giving the answer away on the first attempt. Feedback for a right answer confirms why it is right, which helps learners who guessed.

## A feedback table

The clearest way to specify feedback is a small table per question.

| Option | Correct? | First attempt | Second attempt | Then |
|---|---|---|---|---|
| A | No | Hint addressing the reason for choosing A | Answer and explanation | Continue |
| B | Yes | Confirmation and why | — | Continue |
| C | No | Hint addressing the reason for choosing C | Answer and explanation | Continue |

## Worked example: a council phishing lesson

:::example Feedback for one question
A city council's information security lesson asks staff: "An email from 'IT Service Desk' asks you to confirm your password within 24 hours using a link. What should you do?"

| Option | Correct? | Feedback (first attempt) |
|---|---|---|
| A Click the link and check whether the login page looks genuine | No | "Fake login pages can look identical to real ones, so the page's appearance isn't a safe test. Think about what you can do without opening the link." |
| B Reply and ask whether the email is genuine | No | "A reply goes to the sender, who may be the attacker, and confirms your address is active. Is there a way to check that doesn't involve the sender?" |
| C Use the Report phishing button, then delete it | Yes | "Right. Reporting lets IT block the sender and warn others, and deleting it removes the risk of a later click. Our IT team will never ask for your password." |
| D Forward it to your team to warn them | No | "Warning colleagues is a kind thought, but forwarding spreads the link. Which option lets IT warn everyone safely?" |

Feedback appears in a panel below the options; focus moves to the panel, and its first line says "Correct" or "Not quite" in words, not only colour. After a second wrong attempt, option C is shown with its explanation.
:::

## Misconception: "Feedback just needs to say right or wrong"

"Incorrect, try again" tells a learner that something is wrong but not what. Learners then guess the next option, which turns a question into a lottery and teaches nothing about the reason. Each wrong option in a well-written question exists because it reflects a real mistake. The feedback is where you address that mistake. If you cannot write specific feedback for an option, ask whether the option belongs in the question at all.

## In practice

Designers often write feedback with the SME, because the SME knows why people make each mistake in real life. Some teams add a "misconception" column to the feedback table, naming the error each wrong option represents. It makes the SME review faster and keeps feedback focused on reasons rather than on repeating the question.`,
          keyTerms: [
            { term: "Verification feedback", definition: "Feedback that says only whether a response was right or wrong." },
            { term: "Explanatory feedback", definition: "Feedback that says why a response is right or wrong, addressing the reason behind it." },
            { term: "Feedback table", definition: "A storyboard table listing each option, whether it is correct, the feedback on each attempt and what happens next." },
          ],
          exercise: {
            type: "reflect",
            title: "Write a feedback table",
            prompt: `Brackenford Community Food Bank is the fictional charity in this course's capstone, and Marta is its warehouse coordinator. Its checking guide:

- **Reject:** past its use-by date; tins that are swollen, leaking, rusty or dented on the seam; opened, torn or unsealed packets; home-made or unlabelled food.
- **Coordinator check:** past its best-before date; tins with a dent that is not on the seam.
- **Accept:** within its dates, sealed and undamaged.

Frame 09 of a Brackenford storyboard asks: "A tin of soup is in date and sealed, but has a small dent on its side, away from the seam. Where does it go?" The options are Accept, Coordinator check and Reject.

Write the feedback table for this question, with one row per option and these columns: Option, Correct?, Misconception, Feedback on the first attempt, Feedback on the second attempt, and Go to.`,
            guidance: `A strong feedback table:

- Has a row for every option, with only Coordinator check marked correct, because Brackenford's guide sends dents that are not on the seam to the coordinator
- Names, in the misconception column, a real error behind each wrong option, such as "any dent makes a tin unsafe"
- Gives wrong options first-attempt feedback that addresses that reasoning and points learners back to the evidence without giving the answer away
- Gives the answer and the reason in second-attempt feedback
- Explains why the correct option is right, so that learners who guessed still learn the rule
- Gives every row a Go to, and uses short sentences addressed to "you"`,
            modelAnswer: `| Option | Correct? | Misconception | First attempt | Second attempt | Go to |
|---|---|---|---|---|---|
| Accept | No | "Sealed and in date means it's fine" | Look at the tin again. Dates and seals aren't the only things to check. | Not quite. Any dent needs a decision. This one is away from the seam, so the coordinator checks it. | First attempt: try again. Second attempt: F10 |
| Coordinator check | Yes | None | Right. The dent isn't on the seam, so Marta checks it before it goes in a parcel. | Same as the first attempt | F10 |
| Reject | No | "Any dent makes a tin unsafe" | Look at where the dent is. Not every dent means the tin is unsafe. | Not quite. Only dents on the seam are rejected. A dent on the side goes to the coordinator. | First attempt: try again. Second attempt: F10 |`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A storyboard's feedback column reads \"Correct!\" for the right option and \"Incorrect, try again\" for the three wrong ones. Pilot learners say they guessed until they got it right.",
              prompt: "What is the most useful revision?",
              options: [
                "Change the wrong-answer message to \"Not quite, have another go\" so that it sounds kinder",
                "Reduce the number of options from four to two so that there is less to guess between",
                "Write specific feedback for each wrong option that addresses why someone might choose it",
                "Remove all feedback until the end of the lesson so that learners must think harder",
              ],
              answer: 2,
              feedback: [
                "A kinder tone is pleasant, but the message is still verification only.",
                "Fewer options makes guessing easier, not less likely.",
                "Correct: explanatory feedback addresses the mistake behind each option, so learners learn from the error.",
                "Removing feedback removes one of the most valuable parts of practice.",
              ],
              explain: "Verification-only feedback encourages guessing. Explanatory feedback addresses the reason behind each choice.",
            },
            {
              type: "single",
              prompt: "Which feedback for a wrong first attempt is best?",
              options: [
                "\"Wrong. The correct answer is C: use the Report phishing button in your mail app, then delete the email.\"",
                "\"Not quite. Fake login pages can look identical to real ones. What could you do without the link?\"",
                "\"Incorrect. Please read the question again carefully and choose a different option.\"",
                "\"Oops! Never mind, everyone gets these wrong sometimes. Better luck next time!\"",
              ],
              answer: 1,
              feedback: [
                "It gives the answer away on the first attempt without explaining the mistake.",
                "Correct: it names the misconception and prompts the learner towards a better choice.",
                "It says nothing about why the answer is wrong.",
                "It is cheerful but gives no information.",
              ],
              explain: "First-attempt feedback for a wrong answer should address the reasoning and point towards a better choice.",
            },
          ],
          takeaways: [
            "Specify feedback timing, placement, content per response, attempts and what happens next.",
            "Write explanatory feedback that addresses the reason behind each choice, not just right or wrong.",
            "Use a feedback table per question so that the SME can check it and the developer can build it.",
          ],
        },
        {
          id: "branching-notation",
          title: "Branching notation",
          objectives: [
            "Number branching frames with a consistent notation that shows parent frames and branches",
            "Record branches in a branching table with choices, consequences and destinations",
            "Trace a learner's path through a branching table and identify dead ends and missing links",
          ],
          body: `When a learner's choice decides what comes next, a storyboard stops being a list and becomes a map. Without a clear notation, branching storyboards quickly become impossible to review: the SME cannot follow a path, and the developer cannot tell where each button goes. A small set of conventions fixes this.

How to design branching scenarios, including how many branches to have and how they should rejoin, is taught in [Scenario Based Learning Design](#/course/scenario-based-learning-design). This lesson covers how to write branches down.

## Frame numbering

Give every frame a unique ID that shows where it came from:

- Main sequence: **F01, F02, F03…**
- Branches from the decision at F05 take the next number plus a letter: **F06A, F06B, F06C**, one per choice.
- Further branches: **F06B1, F06B2**.
- Rejoining: a branch that returns to the main path says so, for example "Go to F07".

Never reuse an ID, and never renumber after review starts. If you insert a frame between F04 and F05, call it F04.1 rather than renumbering everything after it; otherwise every comment and note that mentions a frame number breaks.

## The branching table

| Frame | Choice | Consequence | Go to |
|---|---|---|---|
| F05 | A Apologise and offer a quieter room | Guest calms down | F06A |
| F05 | B Say the hotel is full | Guest becomes angrier | F06B |
| F05 | C Call the duty manager straight away | Manager arrives | F06C |
| F06A | Continue | — | F07 |
| F06B | A Offer earplugs and a breakfast voucher | Guest accepts | F07 |
| F06B | B Repeat that nothing can be done | Guest asks for the manager | F06C |
| F06C | Continue | — | F08 |
| F07 | Continue | Debrief: what worked | F09 |
| F08 | Retry from F05 | Debrief: why the duty manager was needed | F05 |

## Flowcharts

A flowchart shows the same information visually: rectangles for frames, diamonds for decisions, arrows labelled with the choice. It helps reviewers see the overall shape, such as branches that never rejoin. Draw it from the table, not instead of it: the table is what the developer builds from, and the flowchart is the overview. Remember that a flowchart image in a storyboard needs a text equivalent, and the branching table is a good one.

## Worked example: a hotel reception scenario

:::example Checking the map
A hotel group storyboards a scenario for new receptionists: a guest complains at midnight that the room next door is noisy. The designer writes the table above, then traces every path before review:

1. F05 A → F06A → F07 → F09. Ends correctly.
2. F05 B → F06B A → F07 → F09. Ends correctly.
3. F05 B → F06B B → F06C → F08 → F05. Loops back for a retry. The designer adds a rule: retry allowed once, then go to F09 with the debrief.
4. F05 C → F06C → F08 → F05. Same loop, same rule.

Tracing found one problem: the original table had no limit on the retry loop, so a learner could circle forever. The fix is now written into F08's developer notes.
:::

## Misconception: "The developer can work out the branching from the frames"

Branching logic that lives only in someone's head, or is scattered across frame notes, is the most common source of broken links and dead ends in built scenarios. A developer can only build the paths you write down. If a choice has no "Go to", the developer will guess, and testers will find the guess months later. Write every route in one table and trace every path before review.

## In practice

Designers trace paths with the SME in the review meeting, reading each path aloud as a story. It is the quickest way to find a consequence that would never happen in real life, or a path that skips an important step. Many teams also keep the flowchart on the first page of the storyboard so reviewers can orient themselves before reading frames.`,
          keyTerms: [
            { term: "Branching table", definition: "A table listing each decision frame, its choices, their consequences and the frame each choice goes to." },
            { term: "Frame ID", definition: "A unique, stable label for a frame, such as F06B, that shows a frame's place in the sequence and which branch it is on." },
            { term: "Dead end", definition: "A frame with no route onwards, or a route that never reaches the end of the lesson." },
            { term: "Path trace", definition: "Following every possible route through a branching storyboard to check that each one works." },
          ],
          exercise: {
            type: "order",
            title: "Trace the path",
            prompt: `Use the hotel scenario's branching table. A learner chooses **B** at F05, then **B** at F06B. After the debrief they retry once, and this time choose **A** at F05. Put the frames they see in order, from first to last.

| Frame | Choice | Go to |
|---|---|---|
| F05 | A Apologise and offer a quieter room | F06A |
| F05 | B Say the hotel is full | F06B |
| F05 | C Call the duty manager straight away | F06C |
| F06A | Continue | F07 |
| F06B | A Offer earplugs and a breakfast voucher | F07 |
| F06B | B Repeat that nothing can be done | F06C |
| F06C | Continue | F08 |
| F07 | Continue | F09 |
| F08 | Retry from F05 (once) | F05 |`,
            items: [
              "F05 (first attempt): guest complains about noise",
              "F06B: guest becomes angrier",
              "F06C: duty manager arrives",
              "F08: debrief on why the duty manager was needed",
              "F05 (retry): guest complains about noise",
              "F06A: guest calms down",
              "F07: debrief on what worked",
              "F09: end of scenario",
            ],
            explain:
              "F05 B goes to F06B, and F06B B goes to F06C. F06C's only route is to F08, which sends the learner back to F05 for one retry. On the retry, F05 A goes to F06A, then F07 and finally F09.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "After SME review, a designer inserts a new frame between F04 and F05 and renumbers every frame after it. The SME's comments still refer to the old numbers.",
              prompt: "What should the designer have done?",
              options: [
                "Renumbered the later frames and asked the SME to update every comment to the new numbers",
                "Given the new frame an ID such as F04.1 and kept all other IDs unchanged",
                "Removed the frame numbers and used titles only",
                "Put the new frame at the end of the storyboard",
              ],
              answer: 1,
              feedback: [
                "This creates work for reviewers and breaks every cross-reference.",
                "Correct: stable IDs keep comments, branching tables and notes pointing to the right frames.",
                "Titles change and repeat; unique numbers are needed for references.",
                "The frame belongs between F04 and F05 in the sequence; moving it changes the lesson.",
              ],
              explain: "Never renumber after review starts. Insert frames with IDs that preserve every existing reference.",
            },
            {
              type: "single",
              prompt: "In a branching table, frame F09B has two choices. One says \"Go to F10\". The other has nothing in the Go to column. What is this?",
              options: [
                "A loop that sends learners back to an earlier frame",
                "A rejoin point that returns learners to the main path",
                "A debrief frame that ends the path for that choice",
                "A missing link that could become a dead end",
              ],
              answer: 3,
              feedback: [
                "A loop goes back to an earlier frame; this goes nowhere.",
                "A rejoin point leads back to the main path; this has no destination.",
                "A debrief is a frame's content, not a missing route.",
                "Correct: every choice needs a destination, or the developer must guess and the learner may get stuck.",
              ],
              explain: "Every choice in a branching table needs a Go to. A blank one is a missing link.",
            },
          ],
          takeaways: [
            "Use stable, unique frame IDs that show branch parentage, and never renumber after review starts.",
            "Record every choice, consequence and destination in one branching table, and draw any flowchart from it.",
            "Trace every path before review to find dead ends, missing links and endless loops.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A storyboard's interaction column for a matching activity says: \"Learner matches six terms to definitions by dragging. Correct pairs turn green; incorrect pairs turn red.\"",
            prompt: "What are the two most important gaps?",
            options: [
              "There is no non-drag alternative, and correctness is shown by colour alone",
              "There are too many terms to match, and the definitions are too short to be useful",
              "Learners see no running score, and there is no button to skip the activity",
              "The terms are not in alphabetical order, and there is no timer to keep learners focused",
            ],
            answer: 0,
            feedback: [
              "Correct: WCAG 2.2 requires a single-pointer alternative to dragging, and colour must not be the only way information is shown.",
              "Six pairs is reasonable; nothing suggests the definitions are inadequate.",
              "Both are optional. Neither stops learners completing the activity or knowing how they did.",
              "Order is a minor design choice, and a timer would add a barrier.",
            ],
            explain: "Specify a non-drag alternative and show correctness in words or icons as well as colour.",
          },
          {
            type: "multi",
            prompt: "Which belong in a storyboard's feedback specification for a multiple-choice question? Select all that apply.",
            options: [
              "The developer's preferred programming language",
              "Feedback text for each option",
              "One shared message for all the wrong options, so that feedback stays consistent",
              "What changes on the second attempt, and where keyboard focus goes",
            ],
            answers: [1, 3],
            feedback: [
              "No: this is a build decision, not a storyboard feedback decision.",
              "Yes: each option needs its own feedback.",
              "No: each wrong option reflects a different mistake, so each needs its own feedback.",
              "Yes: attempts, placement and focus are part of the specification.",
            ],
            explain: "A feedback specification covers content per option, attempts, timing, placement and what happens next.",
          },
          {
            type: "single",
            prompt: "Which feedback is explanatory rather than verification only?",
            options: [
              "\"Incorrect. Please review the previous section carefully and then try the question again.\"",
              "\"Well done! You're doing brilliantly. Keep going, you're nearly at the end of the lesson!\"",
              "\"Not quite. A swollen tin can mean the food inside has spoiled, even if it's in date.\"",
              "\"That's not the answer we were looking for this time. You have one more attempt left.\"",
            ],
            answer: 2,
            feedback: [
              "Long, but it only verifies and sends learners back to reread.",
              "Encouraging, but it only verifies.",
              "Correct: it explains the reason behind the right decision.",
              "It reports attempts but says nothing about the mistake.",
            ],
            explain: "Explanatory feedback says why, addressing the reasoning behind the response.",
          },
          {
            type: "fill",
            prompt: "Following every possible route through a branching storyboard, from start to end, to check that each one works is called a path ____.",
            accept: ["trace", "tracing"],
            explain: "A path trace finds dead ends, missing links and endless loops before review and build.",
          },
          {
            type: "order",
            prompt: "Put these steps for documenting a branching scenario in order.",
            items: [
              "Assign stable IDs to the main frames and each branch",
              "Write the branching table with choices, consequences and Go to frames",
              "Trace every path from start to end and fix dead ends and loops",
              "Walk the SME through each path as a story in review",
            ],
            explain: "IDs come first so the table can refer to them; the table records every route; paths are traced from the table before review, so the SME walks through a map with no dead ends or endless loops.",
          },
          {
            type: "scenario",
            scenario:
              "A bootcamp lesson includes a drag-and-drop where learners move the word \"Variable\" onto a box labelled \"Variable\", then \"Loop\" onto \"Loop\", and so on.",
            prompt: "What is the main problem with this interaction?",
            options: [
              "It has too few items to keep learners busy for long enough",
              "It requires no thinking related to the outcome",
              "It should be timed so that learners feel more challenged",
              "It should show success by colour alone to keep the screen clean",
            ],
            answer: 1,
            feedback: [
              "More identical pairs would not fix the problem.",
              "Correct: matching identical labels requires no decision, so it does not practise any outcome.",
              "A timer adds a barrier without adding thinking.",
              "Colour alone is an accessibility failure, and does not fix the lack of thinking.",
            ],
            explain: "Choose interactions that require the thinking the outcome needs. Matching identical words requires none.",
          },
        ],
      },
    },
    {
      id: "accessibility-and-handoff",
      title: "Accessibility and handoff",
      summary: "Annotate every frame for accessibility, use reusable lesson plan and storyboard templates, and take a storyboard through SME review with a comment log and version control.",
      lessons: [
        {
          id: "accessibility-annotations",
          title: "Accessibility annotations",
          objectives: [
            "Write text alternatives for informative, decorative, functional and complex images in a storyboard",
            "Specify captions, transcripts, reading order and keyboard operation for a frame",
            "Identify frames that rely on colour alone and revise them",
            "Relate storyboard accessibility annotations to WCAG 2.2 and CAST's UDL guidelines",
          ],
          body: `Accessibility decisions made in the storyboard are cheap. The same decisions made after the build, when a reviewer finds that a diagram has no text alternative or a quiz cannot be used with a keyboard, mean rework for the designer, the developer and the media team. The accessibility notes column is where you make those decisions once, early, in writing.

Two frameworks sit behind the column. **WCAG 2.2**, the W3C's Web Content Accessibility Guidelines, sets testable success criteria for digital content. **CAST's Universal Design for Learning (UDL) guidelines** go further than access: they ask designers to offer multiple means of engagement, representation, and action and expression, so that the lesson works for the widest range of learners from the start. Captions, alt text and keyboard routes are where UDL's representation and action principles become concrete on a frame.

## Six annotations for every frame

**1. Text alternatives (WCAG 1.1.1 Non-text Content).** Every image needs a decision. The [W3C images tutorial](https://www.w3.org/WAI/tutorials/images/) sorts images into types:

| Image type | What to write | Example |
|---|---|---|
| Informative | A short description of the meaning, not the pixels | "Floor plan: the first-aid room is beside the café, opposite the lifts" |
| Decorative | Mark as decorative so screen readers skip it | Background texture: decorative |
| Functional | What the control does | Magnifier icon on a button: "Search" |
| Complex | A short alt plus a full description or data table nearby | Chart alt: "Visitor numbers by month, 2026"; data table below |

**2. Captions and transcripts.** Narrated video needs captions (WCAG 1.2.2 Captions (Prerecorded)). Audio-only content needs a transcript. If a video shows important information that the narration does not mention, level A (WCAG 1.2.3) accepts audio description or a full text alternative, but level AA (WCAG 1.2.5) requires audio description. The cheapest route is in the storyboard: write narration that says what is being shown, which W3C calls integrated description. See the W3C guidance on [captions](https://www.w3.org/WAI/media/av/captions/), [transcripts](https://www.w3.org/WAI/media/av/transcripts/) and [description](https://www.w3.org/WAI/media/av/description/).

**3. Reading order (WCAG 1.3.2 Meaningful Sequence, and for keyboard focus 2.4.3 Focus Order).** List the order in which a screen reader or keyboard user should meet the content: heading, instructions, image, question, options, Submit. Developers can then set the order deliberately instead of inheriting it from how things were drawn.

**4. Keyboard operation (WCAG 2.1.1 Keyboard).** State how every interaction works without a mouse, where focus starts, and where it moves after feedback. See [Understanding Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html).

**5. Colour not used alone (WCAG 1.4.1 Use of Color).** If colour carries meaning, such as right and wrong, required fields or lines on a chart, add words, icons or patterns. See [Understanding Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html).

**6. Visual and mobile (level AA).** Note what must hold on a phone or under magnification: text contrast of at least 4.5:1, or 3:1 for large text (1.4.3 Contrast (Minimum)); text that enlarges to 200% (1.4.4 Resize Text) and reflows without sideways scrolling at 320 CSS pixels wide (1.4.10 Reflow); a visible focus indicator (2.4.7 Focus Visible); and touch targets of at least 24 by 24 CSS pixels unless they are spaced apart (2.5.8 Target Size (Minimum)).

## Worked example: a museum induction

:::example Annotating a floor-plan frame
A museum's induction for new gallery assistants includes frame 06: "Where do you take a visitor who feels unwell?" Learners select a room on a floor plan.

| Annotation | Draft | Revised |
|---|---|---|
| Alt text | "Map" | "Ground-floor plan with six rooms you can select: café, shop, gallery 1, gallery 2, first-aid room, cloakroom" |
| Captions and transcripts | None | Narration captioned; transcript linked below the frame |
| Reading order | Not stated | Heading, question, floor plan, list of room buttons, Submit |
| Keyboard | Not stated | Each room is a button in the list; Tab to move, Enter to select; focus moves to feedback after Submit |
| Colour | Correct room turns green | Correct room turns green and shows a tick and the words "First-aid room: correct" |

The revised notes also give learners a second way to answer, a list of room buttons, which helps screen reader users and anyone who finds the plan hard to read.
:::

## Misconception: "Accessibility is the developer's job"

Developers can make a control keyboard-operable, but they cannot invent the meaning an image is meant to convey, decide what a transcript should say, or know that a chart's message is "complaints halved". Those are design and content decisions, which is why they belong in the storyboard. Annotations do not replace testing: once built, the lesson still needs checking with a keyboard and a screen reader. The W3C's [easy checks](https://www.w3.org/WAI/test-evaluate/preliminary/) are a good starting point.

## In practice

Many teams make the accessibility notes column mandatory: a frame cannot go to review with it blank. Writing "Decorative" or "None needed" is a decision; leaving it empty is not. Accessibility reviewers then check the column against the build, which turns a vague requirement into a list of testable items.`,
          keyTerms: [
            { term: "Text alternative", definition: "Text that conveys the content or function of an image for people who cannot see it." },
            { term: "Decorative image", definition: "An image that adds no information, marked so that screen readers skip it." },
            { term: "Captions", definition: "Synchronised text of speech and important sounds in a video." },
            { term: "Transcript", definition: "A text version of audio or video content that learners can read at their own pace." },
            { term: "Universal Design for Learning (UDL)", definition: "CAST's framework of multiple means of engagement, representation, and action and expression." },
          ],
          exercise: {
            type: "reflect",
            title: "Annotate a chart frame",
            prompt: `Brackenford Community Food Bank is the fictional charity in this course's capstone, and Marta is its warehouse coordinator. Suppose she gives you last month's figures for frame 04 of a storyboard about sorting donations. Donations were rejected because they were past their use-by date (42), damaged tins (25), opened or unsealed packets (18), and home-made or unlabelled food (15). The frame shows these as a bar chart, with the use-by bar in red and the others in grey. The narration says: "The most common reason we reject food is that it is past its use-by date."

Write the accessibility notes for this frame: alt text, data table, captions and transcript, reading order, keyboard, colour, and the visual and mobile checks.`,
            guidance: `Strong notes:

- Give alt text that states the chart's message, not its appearance, in one or two sentences
- Provide a data table with all four figures near the chart, so the full values are available as text
- List a reading order from the heading through the chart and table to the control that moves on
- Show the important bar with a label or value as well as red, so colour is not the only cue
- Cover text contrast (SC 1.4.3), reflow at 320 CSS pixels (SC 1.4.10) and the target size of any control (SC 2.5.8) in the visual and mobile note
- Leave no cell blank: where nothing is needed, the note says so`,
            modelAnswer: `- **Alt text:** "Bar chart of last month's rejected donations: past use-by date is the largest group, 42 of 100."
- **Data table:** Below the chart, a two-column table, Reason and Number: past use-by date, 42; damaged tins, 25; opened or unsealed packets, 18; home-made or unlabelled food, 15.
- **Captions and transcript:** Narration captioned; transcript linked below the frame.
- **Reading order:** Heading, chart, data table, Continue.
- **Keyboard:** Continue is the only control; focus moves to it after the table.
- **Colour:** The use-by bar is red and also labelled "Past use-by: 42"; every bar shows its value.
- **Visual and mobile:** Labels and table text at least 4.5:1 against the background; chart and table fit a 320 CSS pixel width without sideways scrolling; Continue at least 24 by 24 CSS pixels.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A frame shows a line chart of energy use across a year. The draft alt text reads: \"A line chart with a blue line going up and down over twelve months.\" The narration says winter use is about twice summer use.",
              prompt: "What is the best revision?",
              options: [
                "Short alt such as \"Energy use by month: winter is about double summer\", with a data table nearby",
                "Mark the chart as decorative, because the narration already gives its main message about winter use",
                "Put all twelve monthly figures into the alt text, one sentence for each month",
                "Keep the alt text as it is, because it accurately describes what the chart looks like",
              ],
              answer: 0,
              feedback: [
                "Correct: the alt gives the meaning, and the table gives the detail for anyone who needs it.",
                "The chart carries information, so it is not decorative.",
                "Long alt text is hard to listen to; complex detail belongs in a nearby table or description.",
                "It describes the appearance but not the meaning the chart is there to show.",
              ],
              explain: "Alt text for a complex image states its meaning briefly, with the full detail available nearby.",
            },
            {
              type: "single",
              prompt: "A form in a frame marks required fields only by making their labels red. Which WCAG 2.2 success criterion does this fail?",
              options: [
                "2.2.1 Timing Adjustable",
                "1.2.2 Captions (Prerecorded)",
                "1.4.1 Use of Color",
                "2.5.7 Dragging Movements",
              ],
              answer: 2,
              feedback: [
                "There is no time limit involved.",
                "There is no video or audio involved.",
                "Correct: colour is the only way the information is shown; add a word or symbol such as \"(required)\".",
                "Nothing is being dragged.",
              ],
              explain: "If colour carries meaning, it needs a second cue such as text or an icon.",
            },
          ],
          takeaways: [
            "Annotate every frame for text alternatives, captions and transcripts, reading order, keyboard operation and colour.",
            "Alt text states meaning, not appearance; complex images need a short alt and full detail nearby.",
            "\"Decorative\" or \"None needed\" is a decision; a blank accessibility column is not.",
          ],
          resources: [
            { title: "Images Tutorial (W3C WAI)", url: "https://www.w3.org/WAI/tutorials/images/", note: "Decision guidance for every type of image" },
            { title: "Captions/Subtitles (W3C WAI)", url: "https://www.w3.org/WAI/media/av/captions/", note: "What captions need to include" },
            { title: "Transcripts (W3C WAI)", url: "https://www.w3.org/WAI/media/av/transcripts/", note: "When and how to provide transcripts" },
            { title: "Understanding Use of Color (W3C WAI)", url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html", note: "Why colour must not be the only cue" },
            { title: "Universal Design for Learning Guidelines (CAST)", url: "https://udlguidelines.cast.org/", note: "Multiple means of engagement, representation, and action and expression" },
          ],
        },
        {
          id: "lesson-plan-and-storyboard-templates",
          title: "Lesson plan and storyboard templates",
          objectives: [
            "Complete a lesson plan template that links outcomes, chunks, Gagné events, timings and frames",
            "Complete a storyboard frame template with every column filled or deliberately marked as not needed",
            "Classify storyboard content into the correct template column",
          ],
          body: `Templates turn everything in this course into two reusable documents: a **lesson plan** that fixes the shape of the lesson, and a **storyboard** that specifies every frame. They make your work predictable for reviewers, because every storyboard you hand over has the same columns in the same place.

## The lesson plan template

Start with a header.

| Field | What to write |
|---|---|
| Lesson | Title and ID |
| Audience | Who the learners are and what they already know |
| Outcomes | One to four measurable lesson outcomes, with IDs |
| Duration and mode | For example, ten minutes, self-paced e-learning on phone or desktop |
| Prior knowledge to activate | What learners will recall at the start |
| Evidence | How the lesson checks each outcome |

Then one row per step.

| Step | Time | Gagné event / Merrill principle | Chunk | Learners do | Check | Frames |
|---|---|---|---|---|---|---|
| | | | | | | |

The Frames column links the plan to the storyboard. Every frame should appear in some step, and every step should have at least one frame.

## The storyboard template

The header records the project, lesson, **version number**, date, author, status (draft, in review, signed off) and a reader guide saying which columns each reviewer should check. Then one row per frame:

| Frame | Outcome | On-screen text | Narration / audio | Visuals | Interaction | Feedback | Accessibility notes | Developer notes |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

For long frames, many teams turn the table sideways: one frame per page, with the column names as row labels. The content is the same.

## Worked example: a coding bootcamp lesson

:::example Lesson plan to frames
A coding bootcamp storyboards a ten-minute lesson, "Reading an error message", with outcome L3.1: "Identify the file, line and type of error from a JavaScript error message."

| Step | Time | Event / principle | Chunk | Learners do | Check | Frames |
|---|---|---|---|---|---|---|
| 1 | 1 min | Attention, objective, recall / problem-centred, activation | — | See a broken to-do app and its error; say where they have seen an error before | — | F01–F02 |
| 2 | 3 min | Present, guidance / demonstration | Parts of an error message | Watch the parts highlighted one by one | — | F03–F05 |
| 3 | 4 min | Practice, feedback / application | Finding file, line and type | Label three new error messages | Labels correct | F06–F08 |
| 4 | 2 min | Assess, transfer / integration | — | Fix the to-do app's bug using the message | Bug fixed | F09–F10 |

Frame F06 in the storyboard:

| Column | Content |
|---|---|
| Outcome | L3.1 |
| On-screen text | "Find the file name, line number and error type." The error message in a code font |
| Narration | "Your turn. Find three things in this message: the file, the line and the type of error." |
| Visuals | The error message, large, with three empty label slots beside it |
| Interaction | Learner selects a part of the message, then a label (File, Line, Type). Check enables when all three are labelled |
| Feedback | See feedback table F06 |
| Accessibility notes | Each part of the message is a button; Tab moves between parts and labels; results shown with icon and text |
| Developer notes | Reuse "label parts" pattern; at narrow widths the error message may wrap between its labelled parts |
:::

## Misconception: "A blank cell means nothing is needed"

In a review, a blank cell is ambiguous. It might mean "nothing needed here" or "not decided yet". Developers will often assume the first and build nothing; reviewers will assume the second and wait. Write "None" or "Decorative" when you have decided nothing is needed, and leave a cell blank only while it is genuinely undecided, ideally with "TBC" and a name beside it.

## In practice

Teams usually keep templates in a shared word processor or spreadsheet, with the header fields locked so that version and status are always present. Spreadsheets make filtering easy: a voice artist can filter to the narration column, an accessibility reviewer to the accessibility notes. Whichever tool you use, keep one master copy, which is the subject of the next lesson.`,
          keyTerms: [
            { term: "Lesson plan template", definition: "A reusable table that links a lesson's outcomes, steps, timings, Gagné events, chunks, checks and frames." },
            { term: "Storyboard template", definition: "A reusable table with a header and one row per frame, covering text, narration, visuals, interaction, feedback and notes." },
            { term: "Developer notes", definition: "Build instructions that learners never see, such as pattern names, file names and technical constraints." },
          ],
          exercise: {
            type: "classify",
            title: "Which column does it go in?",
            prompt: "Each item comes from a storyboard for a bike-share app tutorial. Classify it by the column it belongs in.",
            categories: ["On-screen text", "Narration / audio", "Visuals", "Interaction", "Feedback", "Accessibility notes", "Developer notes"],
            items: [
              { text: "Heading: \"Unlock a bike\"", category: "On-screen text" },
              { text: "\"Scan the code on the handlebars to unlock your bike.\"", category: "Narration / audio" },
              { text: "Phone screen showing the camera view over a bike's handlebars, QR code centred", category: "Visuals" },
              { text: "Learner selects Scan; the simulated camera opens; selecting the code completes the step", category: "Interaction" },
              { text: "After a successful scan: \"Unlocked. The light on the lock turns green when the bike is free to ride.\"", category: "Feedback" },
              { text: "Alt for the QR code image: \"QR code on the bike's handlebars\"; Scan button reachable by Tab", category: "Accessibility notes" },
              { text: "Use the phone-frame component; camera view is a static image, not a live camera", category: "Developer notes" },
            ],
            explain:
              "On-screen text is what learners read; narration is what they hear; visuals describe images; interaction states what learners do and what happens; feedback is the response to their action; accessibility notes cover alt text and keyboard; developer notes are build instructions learners never see.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A developer builds a frame with no text alternative for its diagram. The storyboard's accessibility notes cell for that frame was blank. The designer says they meant to come back to it.",
              prompt: "Which practice would have prevented this?",
              options: [
                "Marking undecided cells \"TBC\" with an owner, and writing \"None\" only when nothing is needed",
                "Leaving the accessibility column out of the template so that cells cannot be left blank",
                "Letting the developer decide all the alt text during the build, when the images are final",
                "Adding the diagram's alt text after launch, once learners report that it is missing",
              ],
              answer: 0,
              feedback: [
                "Correct: it makes the difference between \"not needed\" and \"not decided\" visible to everyone.",
                "This removes the place where accessibility decisions are recorded.",
                "The developer does not know what meaning the diagram is meant to convey.",
                "Fixing after launch excludes learners in the meantime and costs more.",
              ],
              explain: "A blank cell is ambiguous. Mark undecided cells clearly, and record \"None\" as a deliberate decision.",
            },
            {
              type: "single",
              prompt: "In the lesson plan template, what is the Frames column for?",
              options: [
                "Recording how long each frame will take the developer to build",
                "Listing the frames that deliver each step, so plan and storyboard can be traced",
                "Storing each frame's alt text, so the accessibility reviewer can find and check it quickly",
                "Naming the developer and media producer responsible for each frame",
              ],
              answer: 1,
              feedback: [
                "Build time belongs in a project plan, not the lesson plan.",
                "Correct: it links each step to its frames, so gaps and orphan frames show up.",
                "Alt text belongs in the storyboard's accessibility notes.",
                "Assignments belong in a project plan.",
              ],
              explain: "The Frames column traces the lesson plan to the storyboard, so every step has frames and every frame serves a step.",
            },
          ],
          takeaways: [
            "A lesson plan template links outcomes, steps, timings, Gagné events, chunks, checks and frames.",
            "A storyboard template has a header with version and status, and one row per frame with nine columns.",
            "Write \"None\" when nothing is needed; mark undecided cells \"TBC\" with an owner.",
          ],
        },
        {
          id: "sme-review-and-versioning",
          title: "SME review cycles and version control",
          objectives: [
            "Plan SME review rounds with a defined scope, reviewers, columns to check and deadline",
            "Record and respond to review comments in a comment log",
            "Apply version numbering and a change log to a storyboard through review and sign-off",
          ],
          body: `A storyboard is not finished when you stop writing it. It is finished when the people responsible for it have reviewed it, their comments have been resolved, and they have signed it off. Without a process, review turns into scattered emails, contradictory edits and three files all called "storyboard final".

How review fits into wider design models such as ADDIE and SAM, and how to run full quality reviews, is covered in [Instructional Quality Reviews](#/course/instructional-quality-reviews). This lesson covers the storyboard-level essentials.

## Planning review rounds

Plan rounds before you send anything. A common pattern:

| Round | Fidelity | Reviewers | Focus |
|---|---|---|---|
| 1 | Text outline | SME | Accuracy, completeness, realism, sequence |
| 2 | Full storyboard | SME, developer, accessibility reviewer, sponsor | Every column, against outcomes and standards |
| 3 | Revised storyboard | Same reviewers | Check that round 2 comments were resolved; sign-off |

For each round, send a short review brief: what to review, which columns, how to comment (in the comment log, citing frame IDs), the deadline, and who decides when reviewers disagree.

## The comment log

Every comment goes into one table, whoever made it and however it arrived.

| ID | Frame | Reviewer | Comment | Type | Response | Status |
|---|---|---|---|---|---|---|
| C07 | F04 | Depot trainer | Narration must tell drivers to apply the parking brake before using the ramp | Accuracy | Accepted; step added to F04 | Done |
| C08 | All | Ops manager | Add company logo and a photo of a bus to every frame | Preference | Declined: logo in header only; photos where they teach (coherence). Discussed with sponsor | Closed |
| C09 | F09 | Accessibility reviewer | Feedback uses colour alone | Accessibility | Accepted; icons and words added | Done |

Common responses are **accept**, **accept with changes**, **decline with a reason**, **discuss**, and **defer** to a later version or change request. Declining is legitimate when a comment conflicts with the outcomes, the evidence or accessibility standards, as long as you give the reason and the decision-maker agrees.

## Version control

- **Number every version.** Drafts are v0.1, v0.2 and so on; the signed-off storyboard is v1.0. Later approved changes become v1.1.
- **One master copy.** Reviewers comment on the current version; nobody edits their own copy.
- **Name files consistently**, for example "Moorline-ramp-L2-storyboard-v0.3".
- **Keep a change log** at the front: version, date, author, what changed and which comment IDs it resolves.
- **Freeze after sign-off.** Changes after v1.0 go through an agreed change request, because the developer may already be building.

## Worked example: a bus company lesson

:::example One round, start to finish
A regional bus company, Moorline Buses, storyboards a lesson for drivers on deploying the wheelchair ramp. The depot trainer is the SME.

1. The designer sends v0.2 with a review brief: depot trainer to check on-screen text and narration for accuracy; developer to check interaction and developer notes; deadline Friday.
2. Comments arrive by email, in the margin and in a phone call. The designer logs all eleven, with IDs C01 to C11.
3. The designer responds: eight accepted, one accepted with changes, one declined with a reason, one deferred.
4. The storyboard becomes v0.3. The change log lists each change and its comment IDs.
5. In a final check, the reviewers confirm that their comments were resolved. The sponsor signs off v1.0.
:::

## Misconception: "Accept every SME comment, because the SME is the expert"

SMEs are experts in the content, and their accuracy comments should almost always be accepted. But SMEs also make comments about design, such as "put all the narration on screen too" or "add another ten facts here". Accepting these without thought can break the principles that make the lesson work. Treat every comment seriously, log it, and respond with a reason. Often the best response finds what the SME is worried about and solves it another way.

## In practice

Designers often hold a short review meeting at the end of each round to resolve disagreements in one conversation. Some tools record comments automatically, but the log still matters: it is the record of why the storyboard says what it says, and it protects everyone when someone later asks why a change was or was not made.`,
          keyTerms: [
            { term: "Review round", definition: "A planned cycle of review with a defined scope, reviewers, focus and deadline." },
            { term: "Comment log", definition: "A table recording each comment's ID, frame, reviewer, content, type, response and status." },
            { term: "Change log", definition: "A record of what changed in each version, when, by whom and which comments it resolves." },
            { term: "Sign-off", definition: "Formal approval of a storyboard version, after which changes go through a change request." },
          ],
          exercise: {
            type: "order",
            title: "Run a review round",
            prompt: "Put these steps of a storyboard review round in order.",
            items: [
              "Send the current version with a review brief naming the columns to check and the deadline",
              "Log every comment, whatever its source, with an ID and frame reference",
              "Respond to each comment: accept, decline with a reason, discuss or defer",
              "Update the storyboard and raise the version number",
              "Record each change and the comment IDs it resolves in the change log",
              "Ask reviewers to confirm their comments were resolved, then seek sign-off",
            ],
            explain:
              "A round starts with a clear brief, gathers every comment into one log, responds to each, updates the master copy with a new version number, records the changes, and closes with confirmation and sign-off.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "Two reviewers disagree. The SME wants the safety warning in frame F03 to be the first thing learners see; the sponsor wants the lesson to open with a welcome video from the chief executive.",
              prompt: "What should the designer do?",
              options: [
                "Make the change the most senior reviewer asked for, and tell the SME afterwards that it was overruled",
                "Log both comments, set out the options and their effect on the outcomes, and ask the agreed decision-maker",
                "Ignore both comments for now, because conflicting comments cancel each other out until the next round",
                "Make both changes, opening with the welcome video and then the warning, so that nobody is upset",
              ],
              answer: 1,
              feedback: [
                "Seniority alone does not resolve a design question, and the reason should be recorded.",
                "Correct: the log records both views, and the agreed decision-maker resolves the conflict with the trade-offs in view.",
                "Ignoring comments damages trust and leaves the issue unresolved.",
                "Doing both may produce a long, unfocused opening and still not satisfy either reviewer.",
              ],
              explain: "Log conflicting comments, set out the options, and refer them to the decision-maker named in the review brief.",
            },
            {
              type: "single",
              prompt: "A storyboard has been signed off as v1.0, and the developer has started building. The SME emails a new change to frame F07. What should happen?",
              options: [
                "The designer quietly edits v1.0 so that the storyboard stays up to date",
                "The change is rejected, because a signed-off storyboard can never change",
                "The SME edits their own copy of v1.0 and sends it straight to the developer",
                "It goes through the change request process and, if approved, becomes v1.1",
              ],
              answer: 3,
              feedback: [
                "Silent edits leave the developer building from an out-of-date version.",
                "Storyboards can change after sign-off, through a controlled process.",
                "Separate copies create conflicting versions.",
                "Correct: a controlled change keeps one master copy and tells everyone what changed.",
              ],
              explain: "After sign-off, changes go through a change request, get a new version number and are logged.",
            },
          ],
          takeaways: [
            "Plan review rounds with a scope, reviewers, columns to check, a deadline and a decision-maker.",
            "Log every comment and respond to each with a reason: accept, decline, discuss or defer.",
            "Number versions, keep one master copy and a change log, and control changes after sign-off.",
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
          body: `You have followed a lesson from outcome to signed-off storyboard. This lesson pulls the course together.

## Module by module

- **What a storyboard is for.** Design documents describe the course, lesson plans the sequence, storyboards each frame, and scripts the spoken words. A storyboard serves SMEs, developers, media producers and reviewers, each reading different columns. Choose the lowest fidelity that supports the decision in hand.
- **Structuring a lesson.** Gagné's nine events give a lesson an order; Merrill's First Principles test that it is built around a real task. Chunk content around one idea each, sequence chunks by their dependencies, and manage cognitive load: reduce extraneous load, build intrinsic load in steps, and direct effort to understanding.
- **Writing the screens.** Narrate explanations of graphics (modality), do not print the narration as well by default (redundancy), keep narration in step with visuals (temporal contiguity), and break long explanations into learner-paced parts (segmenting). Write conversationally (personalisation), cut what does not teach (coherence), cue what matters (signalling), and put words next to the pictures they describe (spatial contiguity).
- **Interactions and feedback on paper.** Specify every interaction fully, including keyboard, non-drag and timing alternatives. Write explanatory feedback for every response, and record branching in a table with stable frame IDs.
- **Accessibility and handoff.** Annotate every frame for alt text, captions and transcripts, reading order, keyboard and colour. Use templates for the lesson plan and storyboard, and manage review with a comment log, version numbers and a change log.

## Revision checklist

| I can… | Where it was taught |
|---|---|
| Tell a storyboard from a script, lesson plan and design document | Storyboards, scripts, lesson plans and design documents |
| Write each column for the reader who depends on it | Who reads a storyboard |
| Choose a fidelity for a decision | Choosing fidelity |
| Map frames to Gagné's events and Merrill's principles | Gagné's nine events and Merrill's First Principles |
| Chunk and sequence a lesson | Chunking and sequencing |
| Find and fix extraneous and intrinsic load | Cognitive load in practice |
| Decide what is narrated and what is on screen | Narration and on-screen text |
| Rewrite narration in a conversational voice | Writing in a conversational voice |
| Choose and describe visuals with a purpose | Visuals with a purpose |
| Write a buildable interaction specification | Specifying interactions |
| Write a feedback table | Writing feedback in the storyboard |
| Number frames and write a branching table | Branching notation |
| Annotate a frame for accessibility | Accessibility annotations |
| Complete the lesson plan and storyboard templates | Lesson plan and storyboard templates |
| Run a review round with a comment log and versions | SME review cycles and version control |

## Worked example: one frame through the course

:::example A frame from first idea to sign-off
A charity's volunteer lesson needs a frame on spotting a scam phone call.

1. **Document and fidelity.** It starts as one row in a text outline.
2. **Structure.** In the lesson plan it is practice (Gagné event 6, Merrill's application) in chunk 3, after a demonstration.
3. **Screens.** Narration plays a short call; the screen shows only the caller's key phrases as they are spoken. The decorative phone photo is cut.
4. **Interaction and feedback.** Learners choose one of three responses; each has explanatory feedback; choice B branches to F07B.
5. **Accessibility.** Audio is captioned with a transcript; options are keyboard operable; feedback uses icons and words.
6. **Review.** The SME's comment C04 corrects a detail of how scam callers open the call; the frame changes in v0.3, and v1.0 is signed off.
:::

## Misconception: "The storyboard is finished at sign-off"

Sign-off fixes a version, not the truth. Building, testing with learners and piloting often reveal problems no reviewer saw, such as a frame that confuses learners or an interaction that is slow on a phone. Update the storyboard through the change process, so that it remains the accurate record of the lesson. A storyboard that no longer matches the build is no use to the next person who maintains it.

## Three ideas to keep

1. **Specify, don't hope.** Every frame should tell each reader exactly what to do.
2. **Design for how people learn.** Shape, chunk and write the lesson with Gagné, Merrill, cognitive load and Mayer in mind.
3. **Build accessibility and review in from the start**, not on at the end.

## In practice and where to go next

These skills apply whenever a lesson will be built by someone other than you, or reviewed before it is built. The natural next steps in this track are:

- [Aligning Practice and Assessment](#/course/aligning-practice-and-assessment), to make sure the practice and checks in your storyboards line up with your outcomes.
- [Microlearning Production](#/course/microlearning-production), to apply storyboarding to short, single-objective units and media.
- [Interactive Tutorial Authoring](#/course/interactive-tutorial-authoring), to design interactions and feedback in more depth.

If you need to strengthen the outcomes your storyboards start from, revisit [Writing Measurable Learning Outcomes](#/course/writing-measurable-learning-outcomes).`,
          keyTerms: [
            { term: "Revision checklist", definition: "A list of \"I can…\" statements for checking your own readiness, linked to where each was taught." },
            { term: "Change process", definition: "The agreed way of making and recording changes to a signed-off storyboard." },
          ],
          exercise: {
            type: "match",
            title: "Match each problem to the fix",
            prompt: "Each problem comes from a real storyboard review. Match it to the idea from this course that fixes it best.",
            pairs: [
              ["The SME spends the first review commenting on photo choices, and misses two wrong steps", "Start at low fidelity so early review focuses on content"],
              ["A lesson is ten frames of narrated content followed by a thank-you frame", "Add practice and feedback (Gagné events 6 and 7) around a real task"],
              ["The full narration scrolls beside every animation by default", "Apply the redundancy principle and offer optional captions and a transcript"],
              ["The interaction column says \"Learner does the drag-and-drop\"", "Write a full interaction specification, including a non-drag alternative"],
              ["Correct answers are shown only by turning green", "Add words or icons so colour is not the only cue"],
              ["Three files are all called \"storyboard final\"", "Keep one master copy with version numbers and a change log"],
            ],
            explain:
              "Each fix comes from a different module: fidelity choice, lesson structure, Mayer's principles, interaction specification, accessibility annotation and version control.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "Pilot learners keep missing a step in a built lesson. The designer changes the frame in the authoring tool but not in the storyboard, which is still at v1.0.",
              prompt: "What is the risk, and what should happen?",
              options: [
                "The storyboard no longer matches the build; record the change and update it to v1.1",
                "There is no risk, because a storyboard is finished once it has been signed off",
                "Learners may notice the change; the storyboard does not matter after the build",
                "The build no longer matches v1.0; the designer should revert the build to match it",
              ],
              answer: 0,
              feedback: [
                "Correct: keeping the storyboard current makes it a reliable record for maintenance and future changes.",
                "Sign-off fixes a version, not the truth; the storyboard should stay accurate.",
                "The storyboard is the record the next maintainer and reviewer will rely on.",
                "The pilot found a real problem; reverting would bring it back.",
              ],
              explain: "Changes after sign-off go through the change process, so that the storyboard stays an accurate record.",
            },
            {
              type: "single",
              prompt: "Your next task is to check that the practice questions in your storyboard actually test your lesson outcomes. Which course fits best?",
              options: [
                "Lesson Storyboarding again",
                "Curriculum Mapping Studio",
                "Aligning Practice and Assessment",
                "Blended Learning Journeys",
              ],
              answer: 2,
              feedback: [
                "You have the storyboarding skills; the next question is alignment.",
                "Curriculum mapping works across whole programmes, not one lesson's practice.",
                "Correct: it teaches how to align practice and assessment with outcomes.",
                "Blended learning is about combining modes, not aligning practice with outcomes.",
              ],
              explain: "Aligning Practice and Assessment picks up where storyboarding leaves off: checking that practice and assessment match the outcomes.",
            },
          ],
          takeaways: [
            "A good storyboard specifies every frame for every reader, structured and written with how people learn in mind.",
            "Accessibility annotations and review processes belong in the storyboard from the start.",
            "Keep the storyboard current after sign-off through a controlled change process.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A frame's visuals column describes a photo of the staff car park with an arrow pointing to the cycle shelter at the far end, by the side entrance. The accessibility notes cell reads: \"Alt: photo of car park\".",
            prompt: "What is the best alt text?",
            options: [
              "\"Cycle shelter: far end of the staff car park, by the side entrance\"",
              "\"Photo of the staff car park at the main office\"",
              "\"A grey car park on a cloudy day, with parked cars and a red arrow on the left\"",
              "Mark the photo as decorative, because the arrow shows the way",
            ],
            answer: 0,
            feedback: [
              "Correct: it conveys the information the photo is there to show.",
              "It names the image but not what learners need from it.",
              "It describes appearance, not meaning.",
              "The photo carries information, so it is not decorative.",
            ],
            explain: "Alt text for an informative image states the meaning the image conveys in context.",
          },
          {
            type: "multi",
            prompt: "Which belong in a review brief sent with a storyboard? Select all that apply.",
            options: [
              "Which columns each reviewer should check",
              "The deadline for comments",
              "How to submit comments, with frame IDs, into the comment log",
              "A request that reviewers edit the master copy directly",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: it focuses each reviewer on what they are best placed to check.",
              "Yes: rounds need a clear end.",
              "Yes: comments in one log, with frame IDs, can be tracked and answered.",
              "No: direct edits by many people make changes untraceable.",
            ],
            explain: "A review brief sets scope, columns, deadline and how to comment, so the designer can log and respond to every comment.",
          },
          {
            type: "order",
            prompt: "Put these stages in a storyboard's life in the order they would normally occur.",
            items: [
              "Text outline sent to the SME for an accuracy check",
              "Full storyboard sent to the SME, developer, accessibility reviewer and sponsor",
              "Storyboard revised so that reviewers can check their comments were resolved",
              "Storyboard signed off and frozen for the build",
              "Approved change request made after pilot testing",
            ],
            explain: "The SME checks the outline first; the full storyboard then goes to every reader; a revision lets reviewers confirm their comments were resolved before sign-off; after sign-off the storyboard is frozen, so later changes need an approved change request.",
          },
          {
            type: "fill",
            prompt: "The table that records each review comment, its frame, the reviewer, the response and its status is called the comment ____.",
            accept: ["log"],
            explain: "The comment log is the single record of every comment and what was done about it.",
          },
          {
            type: "scenario",
            scenario:
              "Frame 06 of a food-safety lesson explains how to read a date label. The storyboard specifies narration, captions and a transcript learners can turn on, and a labelled close-up photo of a real label beside the narration.",
            prompt: "Which UDL principle does this decision mainly apply?",
            options: [
              "Engagement, because a choice of formats keeps learners interested and motivated",
              "Representation, because the same content reaches learners in more than one form",
              "Action and expression, because learners can respond in whichever way suits them",
              "It is a disability accommodation, which sits outside UDL's three principles",
            ],
            answer: 1,
            feedback: [
              "Engagement is about interest, effort and self-regulation. This frame changes how the content is presented, not why or how hard learners try.",
              "Correct: narration, optional captions, a transcript and a labelled photo give multiple means of representation of the same content.",
              "Action and expression is about how learners respond and show what they know. Nothing here changes how learners answer.",
              "UDL plans for the widest range of learners from the start. Captions and transcripts help many learners, not only disabled learners, and they are a representation decision.",
            ],
            explain: "UDL's representation principle asks for content in more than one form, such as narration with captions, a transcript and a labelled image.",
          },
          {
            type: "single",
            prompt: "Which annotation best meets WCAG 2.2's keyboard requirement for a frame where learners select a room on a floor plan?",
            options: [
              "\"Keyboard: as normal; the developer applies the standard settings for this frame\"",
              "\"Each room is also a list button; Tab moves, Enter selects; focus goes to feedback\"",
              "\"Mouse users click a room on the plan; the selected room is outlined in blue\"",
              "\"Accessible: meets WCAG 2.2 level AA, to be confirmed by the reviewer\"",
            ],
            answer: 1,
            feedback: [
              "\"As normal\" leaves the developer to guess what normal means here.",
              "Correct: it states the route, the keys and where focus goes.",
              "This says nothing about keyboard use, and relies on colour for the selection.",
              "A claim of compliance is not a specification of how the frame works.",
            ],
            explain: "A keyboard annotation states how every action is done without a mouse and where focus goes.",
          },
        ],
      },
    },
  ],
  project: {
    title: "A ten-minute storyboard for Brackenford Community Food Bank",
    brief: `**Brackenford Community Food Bank** is a fictional charity that collects donated food, sorts it in a small warehouse and packs parcels for local families. About forty volunteers sort donations each week. They range from sixth-formers to retired people, with very different levels of digital confidence. Some use screen magnification or a screen reader, and several speak English as an additional language.

Sorting is inconsistent. Some volunteers have put unsafe items into parcels, such as swollen tins. Others throw away good food because they confuse "use by" and "best before" dates. The warehouse coordinator, Marta, wants a **ten-minute, self-paced e-learning lesson** that new volunteers complete on a phone or tablet before their first shift.

**The lesson outcome**, agreed with Marta (see [Writing Measurable Learning Outcomes](#/course/writing-measurable-learning-outcomes) if you want to add up to two supporting outcomes of your own):

> Sort donated items into Accept, Coordinator check and Reject using Brackenford's checking guide, with no unsafe item accepted.

**Brackenford's checking guide** (the food bank's own policy, not a legal standard):

| Decision | Items |
|---|---|
| Reject | Past its use-by date; tins that are swollen, leaking, rusty or dented on the seam; opened, torn or unsealed packets; home-made or unlabelled food |
| Coordinator check | Past its best-before date; tins with a dent that is not on the seam |
| Accept | Within its dates, sealed and undamaged |

**Constraints.** A volunteer developer will build the lesson in a standard authoring tool. A volunteer will record the narration. There is no budget for video, but you can describe photos to be taken in the warehouse. The lesson must work on a phone and meet WCAG 2.2 level AA.

**Your job** is not to build the lesson. It is to produce the lesson plan and a complete storyboard of **10 to 14 frames**, annotated for accessibility, and to take it through one recorded SME review round. Marta's review comments on your first draft are below. Treat them as real: log each one and respond to it, even where you decide not to do exactly what she asks.

Do not read these comments until you have written and annotated your first draft and saved it as v0.1. If you have already read them, still draft v0.1, and record for each comment whether v0.1 already meets it.

**Marta's comments on v0.1:**

1. "Please say clearly that use-by is about safety and best-before is about quality. Volunteers mix them up all the time."
2. "Can you put all the narration on screen as well? Some of our volunteers are hard of hearing."
3. "Can we have our logo and a photo of our volunteers on every frame? It makes it feel like ours."
4. "Please add a section on the history of the food bank and our funders."
5. "The sorting activity should have a timer so it feels like a real busy shift."
6. "Dented tins: we only reject them if the dent is on the seam or the tin is swollen. Other dents come to me to check. Make sure the activity reflects that."

Where the brief does not tell you something, state your assumption in a short note rather than inventing facts about Brackenford.`,
    requirements: [
      "A lesson plan in the template from this course, with the outcome or outcomes, audience, duration and mode, and one row per step showing time, Gagné event and Merrill principle, chunk, what learners do, the check and the frames",
      "A storyboard of 10 to 14 frames in the nine-column template, with a header showing version number, status and a reader guide",
      "Narration and on-screen text that apply the modality, redundancy, temporal contiguity, segmenting and personalisation principles, and visuals described with a stated purpose that apply coherence, signalling and spatial contiguity",
      "At least two fully specified interactions, each with a keyboard route, a non-drag alternative where relevant, timing decisions and a feedback table with explanatory feedback for every option or item",
      "At least one branch recorded in a branching table with stable frame IDs and a Go to for every choice",
      "Accessibility notes on every frame covering text alternatives, captions and transcript, reading order, keyboard operation, use of colour, and visual and mobile needs, with \"None needed\" or \"Decorative\" written wherever that is the decision",
      "A recorded SME review round: all six of Marta's comments in a comment log with type, response and status, the storyboard moved from v0.1 to v0.2, and a change log that references comment IDs",
      "Content that matches Brackenford's checking guide: every item, correct answer and line of feedback agrees with it, all three decisions are practised, and no unsafe item is ever marked Accept",
    ],
    milestones: [
      {
        id: "analyse-the-brief",
        title: "Analyse the brief and plan the documents",
        description: "About 20 minutes. Note the audience, constraints and outcome, decide any supporting outcomes, choose the fidelity for each part of the storyboard, and write the reader guide for the storyboard header.",
        checks: [
          "The audience note covers digital confidence, assistive technology and English as an additional language",
          "Any added outcome is measurable and supports the agreed outcome",
          "The fidelity decision names which frames, if any, will be sketched and why",
        ],
      },
      {
        id: "lesson-plan",
        title: "Write the lesson plan",
        description: "About 35 minutes. Chunk the content, choose a sequencing strategy, and complete the lesson plan template with each step mapped to a Gagné event and Merrill principle, with timings that add up to about ten minutes.",
        checks: [
          "The lesson opens with a real problem from the warehouse, not a topic list",
          "Every chunk includes practice with feedback before the next chunk begins",
          "Timings add up to about ten minutes and every step lists its frames",
        ],
      },
      {
        id: "draft-the-frames",
        title: "Draft the frames",
        description: "About 100 minutes. Write 10 to 14 frames in the storyboard template: on-screen text, narration, visuals and outcome for every frame, applying Mayer's principles and cognitive load guidance.",
        checks: [
          "No frame prints the full narration on screen by default",
          "Every visual has a stated purpose, and labels sit beside the things they name",
          "Narration uses \"you\", short sentences and active verbs, and has been read aloud and timed against a word budget that fits about ten minutes with the interactions",
        ],
      },
      {
        id: "interactions-feedback-branching",
        title: "Specify interactions, feedback and branching",
        description: "About 60 minutes. Complete the interaction, feedback and developer notes columns for at least two interactions, write a feedback table for each, and record at least one branch in a branching table.",
        checks: [
          "Each interaction states starting state, actions, rules, states, attempts, navigation, keyboard, non-drag alternative and timing",
          "Every option or item has explanatory feedback, not only \"Correct\" or \"Incorrect\"",
          "Every choice in the branching table has a Go to, and every path has been traced",
        ],
      },
      {
        id: "accessibility-annotations",
        title: "Annotate for accessibility",
        description: "About 25 minutes. Complete the accessibility notes column for every frame, covering text alternatives, captions and transcript, reading order, keyboard operation, use of colour, and visual and mobile needs.",
        checks: [
          "Every image has a text alternative stating its meaning, or is marked decorative",
          "No frame uses colour as the only way to show meaning",
          "No accessibility cell is blank",
          "The visual and mobile notes cover text contrast, reflow at 320 CSS pixels and the target size of every control",
        ],
      },
      {
        id: "sme-review-round",
        title: "Run the SME review round",
        description: "About 40 minutes. Save your draft as v0.1, then read and log Marta's six comments, classify and respond to each with a reason, revise the storyboard to v0.2, and write the change log.",
        checks: [
          "All six comments appear in the comment log with type, response and status",
          "Comments 2, 3 and 5 receive reasoned responses that address Marta's concern without breaking the course principles",
          "The change log lists each change in v0.2 with the comment IDs it resolves",
        ],
      },
    ],
    testCases: [
      {
        name: "Read-aloud timing",
        steps: "Read all the narration aloud at a natural pace with a timer. Add a realistic time for each interaction and for reading on-screen text.",
        expected: "The total is close to ten minutes; if it is well over, chunks have been cut or simplified rather than the narration rushed.",
      },
      {
        name: "Developer walk-through",
        steps: "Give one interaction frame and its feedback table to someone who has not seen the brief. Ask them to describe every state of every element and where each button goes.",
        expected: "They can describe the whole interaction without asking a question; anything they ask about is added to the specification.",
      },
      {
        name: "Redundancy and coherence check",
        steps: "Cover the narration column and read only the on-screen text column, then list every visual and finish the sentence \"This helps the learner…\" for each.",
        expected: "On-screen text holds labels, key words and things learners must reread, not copies of narration; every visual has a teaching purpose or is marked decorative.",
      },
      {
        name: "Keyboard and colour walk-through",
        steps: "For each interaction, write out how a learner completes it using only a keyboard. Then scan every frame for meaning shown only by colour.",
        expected: "Every interaction can be completed by keyboard and without dragging, and every colour cue has a word or icon alongside it.",
      },
      {
        name: "Path trace",
        steps: "Follow every route through the branching table from the first frame to the last.",
        expected: "Every path reaches the end of the lesson; there are no blank Go to cells and no loops without a limit.",
      },
      {
        name: "Traceability check",
        steps: "Check that every frame appears in the lesson plan's Frames column and that every outcome has at least one practice frame with feedback.",
        expected: "No orphan frames, and no outcome without practice.",
      },
      {
        name: "Checking guide audit",
        steps: "Compare every item, correct answer, line of narration and line of feedback with Brackenford's checking guide.",
        expected: "Everything agrees with the guide, all three decisions are practised, and no unsafe item is marked Accept.",
      },
    ],
    rubric: [
      {
        criterion: "Lesson structure",
        levels: {
          excellent: "The lesson is built around a real warehouse task, every Gagné event and Merrill principle is accounted for, chunks are well formed and sequenced by dependency, and load is managed deliberately.",
          proficient: "The structure is sound and includes practice and feedback, but one chunk is overloaded or the opening is a topic rather than a problem.",
          developing: "The lesson is mostly presentation, practice or feedback is missing, or chunks are not sequenced by their dependencies.",
        },
      },
      {
        criterion: "Writing the screens",
        levels: {
          excellent: "Narration, on-screen text and visuals consistently apply the Mayer principles taught in this course, and the narration reads naturally aloud.",
          proficient: "Most frames apply the principles; one or two duplicate narration on screen or include a decorative visual without reason.",
          developing: "Narration is printed on screen by default, visuals are decorative or far from their labels, or the writing is formal and hard to follow by ear.",
        },
      },
      {
        criterion: "Interaction, feedback and branching specification",
        levels: {
          excellent: "A developer could build every interaction and branch without asking; feedback addresses the reasoning behind every option.",
          proficient: "Interactions are mostly complete; one state, attempt rule or Go to is missing; feedback is mostly explanatory.",
          developing: "Interactions are described in general terms, feedback is verification only, or branches have missing destinations.",
        },
      },
      {
        criterion: "Accessibility annotations",
        levels: {
          excellent: "Every frame has complete, specific annotations; alt text states meaning; keyboard, non-drag and colour decisions are explicit; UDL thinking is visible in learner choices.",
          proficient: "Annotations are present on every frame, with a few that are vague or describe appearance rather than meaning.",
          developing: "Annotations are missing, generic (\"make accessible\") or rely on colour alone.",
        },
      },
      {
        criterion: "Review and version control",
        levels: {
          excellent: "All six comments are logged with reasoned responses that solve the concern behind each; v0.2 and the change log trace every change to a comment.",
          proficient: "All comments are logged and answered; one response is thin or one change is not traced.",
          developing: "Comments are missing or accepted without thought, there is no version change, or the change log is absent.",
        },
      },
      {
        criterion: "Clarity for every reader",
        levels: {
          excellent: "The header, reader guide and consistent columns let each reader find what they need quickly; deliberate decisions are distinguished from undecided cells.",
          proficient: "The storyboard is clear overall, with some inconsistency between frames.",
          developing: "Readers would struggle to find their columns, or blank cells leave decisions unclear.",
        },
      },
      {
        criterion: "Accuracy and safety",
        levels: {
          excellent: "Every item, answer and line of feedback matches the checking guide, all three decisions are practised, the reasons are clear and no unsafe item is marked Accept.",
          proficient: "Everything matches the guide and all three decisions are practised, but a reason is thin or one kind of rejected item never appears.",
          developing: "Some item, answer or feedback contradicts the guide, or one of the three decisions is never practised.",
        },
      },
    ],
    estimatedMinutes: 280,
    stretch: [
      "Produce a high-fidelity mock-up of one typical frame for Marta to approve the look",
      "Ask someone unfamiliar with the brief to read the storyboard aloud while thinking aloud, and log what confuses them",
      "Extract the narration into a script for the volunteer voice artist, with tone and pronunciation notes",
      "Build one interaction as a working prototype in an authoring tool you have access to, and test it with a keyboard only",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario:
          "A colleague hands you a document called \"Storyboard v2\". It contains only the words a presenter will say, with directions such as \"(pause)\" and \"(smile, turn to camera 2)\".",
        prompt: "What is it, and what is missing for the build?",
        options: [
          "It is a script; visuals, interactions, feedback and accessibility notes still need specifying",
          "It is a complete storyboard; the words are the hard part, and developers can infer the rest",
          "It is a design document; it sets the tone for the course, so lesson plans come next",
          "It is a lesson plan; the pauses and camera cues give the sequence and timing of activities",
        ],
        answer: 0,
        feedback: [
          "Correct: spoken words and delivery directions make a script. A storyboard also specifies what learners see and do.",
          "Words alone leave developers and media producers guessing.",
          "It covers the presenter's lines, not course-wide decisions.",
          "Pauses are delivery directions, not a plan of activities and checks.",
        ],
        explain: "A script holds the spoken words. A storyboard adds visuals, interactions, feedback and notes for each frame.",
      },
      {
        type: "scenario",
        scenario:
          "A bank is producing ten lessons in the same style. The sponsor must approve the look before production, and the SMEs have not yet checked any content.",
        prompt: "Which fidelity plan is most efficient?",
        options: [
          "High-fidelity mock-ups of every frame of all ten lessons, so the sponsor and SMEs review the finished look and the content together",
          "No storyboard; build the first lesson in the authoring tool and let the sponsor and SMEs review the build",
          "Low-fidelity sketches of every frame of all ten lessons, with the sponsor approving the look from the sketches",
          "Text outlines for SME review, sketches for tricky interactions, and one high-fidelity mock-up of a typical frame for the sponsor",
        ],
        answer: 3,
        feedback: [
          "This is slow, and reviewers will focus on surface details before the content is right.",
          "Problems found in the build cost far more to fix.",
          "The sponsor still needs to approve the look, which sketches cannot show.",
          "Correct: each reader gets the fidelity their decision needs, and the mock-up becomes the template.",
        ],
        explain: "Choose the lowest fidelity that supports each decision, and raise it only where needed.",
      },
      {
        type: "order",
        prompt: "Merrill's principles of activation, demonstration, application and integration often appear as phases around a real task. Put them in the order they usually occur in a lesson.",
        items: ["Activation", "Demonstration", "Application", "Integration"],
        explain: "Learners recall what they know, see the new skill demonstrated, apply it with feedback, then integrate it into their own work, all centred on a real task.",
      },
      {
        type: "scenario",
        scenario:
          "Frame F06 shows two suppliers' price lists. Frame F07 asks, \"Which supplier is cheaper for 50 units?\" Learners keep going back to F06.",
        prompt: "What is the best fix?",
        options: [
          "Add a Back button on F07 so learners can return to F06",
          "Make learners memorise the price lists in a separate frame",
          "Shorten the price lists on F06 to the lines learners need",
          "Show both price lists on F07 beside the question",
        ],
        answer: 3,
        feedback: [
          "A Back button makes the trip easier, but learners still have to hold figures in mind between frames.",
          "Memorising figures is not the skill being practised.",
          "Shorter lists help, but the figures are still on a different frame from the question.",
          "Correct: information needed together should be visible together, which removes extraneous load.",
        ],
        explain: "Holding information across frames adds extraneous load. Keep it on the frame where it is used.",
      },
      {
        type: "multi",
        prompt: "Which are signs of a well-formed chunk? Select all that apply.",
        options: [
          "It contains no more than seven bullet points",
          "It serves one idea, step or sub-task",
          "It covers a whole module, so learners see everything at once",
          "It can be practised or checked on its own",
        ],
        answers: [1, 3],
        feedback: [
          "No: \"seven plus or minus two\" is not a rule for screens.",
          "Yes: a chunk is defined by meaning.",
          "No: a whole module is many chunks; presenting it at once overloads working memory.",
          "Yes: practice tells learners and designers that the chunk has been learned.",
        ],
        explain: "Chunks are defined by meaning, can be practised alone and have a clear name. Bullet counts are not the test.",
      },
      {
        type: "scenario",
        scenario:
          "A bank's branching table reads: F03, choice A \"Ask for photo ID\", go to F04A. F03, choice B \"Pay out without ID\", go to F04B. F04A, Continue, go to F06. F04B, \"Retry from F03\", go to F03. F06, Continue, Go to left blank.",
        prompt: "You trace every path before review. What should you fix?",
        options: [
          "Limit the F04B retry, for example to once, and add a Go to for F06",
          "Draw a flowchart from the table, because a table alone cannot show where a path loops",
          "Leave F06 blank, since the developer can infer its destination from the frame order",
          "Delete the F04B retry so that learners who choose B go straight on to F06",
        ],
        answer: 0,
        feedback: [
          "Correct: the retry has no limit, so a learner could circle forever, and F06 has no route onwards, which is a dead end.",
          "A flowchart is an overview drawn from the table. Tracing the table already shows the loop and the gap, and a drawing fixes neither.",
          "A blank Go to forces the developer to guess. Every choice needs a written destination.",
          "Removing the retry ends the loop but takes away a chance to practise, and F06 still has no Go to.",
        ],
        explain: "Trace every path in the table: each retry needs a limit and every choice needs a Go to.",
      },
      {
        type: "single",
        prompt: "Which narration line best follows the personalisation principle and is easy to follow by ear?",
        options: [
          "\"Volunteers are required to ascertain the date-mark status of each donated item.\"",
          "\"Check the date on every item. Use-by is about safety. Best-before is about quality.\"",
          "\"Dates, dates, dates! Don't be a date disaster!\"",
          "\"Date checking (use-by/best-before, see guide p. 3) is mandatory.\"",
        ],
        answer: 1,
        feedback: [
          "Formal, impersonal and hard to follow when heard.",
          "Correct: it speaks to the learner in short, clear sentences.",
          "Jokes distract and do not explain anything.",
          "Brackets, slashes and page references cannot be read aloud clearly.",
        ],
        explain: "Conversational narration uses \"you\" or direct instructions, one idea per sentence, and nothing a narrator cannot say.",
      },
      {
        type: "scenario",
        scenario:
          "Frame F04 shows a large stock photo of smiling volunteers, and below it a small diagram of a tin with numbered parts. A key at the bottom of the screen lists what each number means.",
        prompt: "What is the best revision?",
        options: [
          "Add a second stock photo of volunteers so both halves of the screen are visually balanced",
          "Keep the layout, and make the key larger and bold so learners can find each number quickly",
          "Keep the photo, and move the key up beside the tin diagram",
          "Cut the stock photo, make the tin diagram the main visual, and label its parts directly",
        ],
        answer: 3,
        feedback: [
          "More decorative images add more competition for attention.",
          "A bigger key is easier to read, but learners still look back and forth between numbers and parts.",
          "A closer key helps a little, but learners still match numbers to parts, and the decorative photo stays.",
          "Correct: it applies coherence (cut the decoration) and spatial contiguity (labels beside their parts).",
        ],
        explain: "Cut visuals that do not teach, and put labels beside the parts of the picture they describe.",
      },
      {
        type: "scenario",
        scenario:
          "An interaction specification reads: \"Drag each item into the right box within 20 seconds. Right boxes turn green; wrong boxes turn red.\"",
        prompt: "Which revision fixes the most important problems?",
        options: [
          "Add a non-drag alternative, remove or make the time limit adjustable, and add icons and words to the colours",
          "Shorten the time limit to 10 seconds to add challenge, and add a countdown sound for urgency",
          "Change green to blue and red to orange, so that the two colours are easier for more learners to tell apart",
          "Keep dragging as the only method, but enlarge the boxes and items so they are easier to pick up and drop accurately",
        ],
        answer: 0,
        feedback: [
          "Correct: it addresses dragging movements, timing adjustable and use of colour.",
          "A shorter time limit makes the timing barrier worse, and the sound adds load.",
          "Different colours still rely on colour alone.",
          "Bigger targets help some learners, but dragging is still the only method and the other barriers remain.",
        ],
        explain: "Interaction specifications must include a non-drag alternative, control over time limits and non-colour cues.",
      },
      {
        type: "fill",
        prompt: "Feedback that says only whether an answer is right or wrong, without saying why, is called ____ feedback.",
        accept: ["verification", "verification-only", "verification only"],
        explain: "Verification feedback encourages guessing. Explanatory feedback addresses the reason behind each answer.",
      },
      {
        type: "scenario",
        scenario:
          "A video in a lesson shows a technician pointing to a warning light on a machine, but the narration only says \"Watch carefully.\" A deaf learner and a blind learner will both take the lesson.",
        prompt: "What is the best storyboard change?",
        options: [
          "Add captions only, because captions give both learners every piece of information in the video and its narration",
          "Mark the video as decorative, because the narration already tells learners to watch carefully",
          "Rewrite the narration to say what is shown, such as which light is flashing, and add captions and a transcript",
          "Replace the video with a paragraph of text only, removing the demonstration of the warning light for every learner",
        ],
        answer: 2,
        feedback: [
          "Captions help the deaf learner, but the blind learner still misses the visual information.",
          "The video carries important information, so it is not decorative.",
          "Correct: narration that describes the key visual information helps the blind learner, and captions and a transcript help the deaf learner.",
          "This removes the benefit of the demonstration for everyone.",
        ],
        explain: "Write narration that says what is shown, and provide captions and a transcript, so the media works for learners who cannot see or cannot hear it.",
      },
      {
        type: "scenario",
        scenario:
          "During review, an SME emails edits to their own copy of the storyboard, a developer comments in a chat thread, and the sponsor phones the designer. The designer now has three versions and no record of who asked for what.",
        prompt: "What should the designer put in place?",
        options: [
          "Keep one master copy with version numbers, log every comment whatever its source, and keep a change log",
          "Ask reviewers to stop commenting until the build is finished, then collect all comments in one meeting",
          "Accept the most recent comment on each frame, and discard older ones to keep the storyboard current",
          "Merge the three copies into one file, and delete the comments once the changes have been made",
        ],
        answer: 0,
        feedback: [
          "Correct: one master copy, a single log and a change log make every decision traceable.",
          "Review before the build is far cheaper than changes after it.",
          "The most recent comment is not necessarily the right one, and others are lost.",
          "Deleting the comments loses the record of why changes were made.",
        ],
        explain: "Review needs one master copy, version numbers, a comment log and a change log.",
      },
    ],
  },
};
