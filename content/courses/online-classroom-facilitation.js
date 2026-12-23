export default {
  id: "online-classroom-facilitation",
  version: 1,
  status: "published",
  code: "DFA-0776",
  track: "Teaching & Facilitation",
  school: "education",
  title: "Online Classroom Facilitation",
  subtitle: "Run live, asynchronous and hybrid sessions that people take part in",
  summary: "Learn to plan and facilitate online learning that works: choose live, asynchronous or hybrid formats, prepare roles and run sheets, use chat, polls and breakout rooms with purpose, include everyone, and handle recording, safety and technical failure calmly.",
  description: `Teaching online is not teaching in a room with a camera pointed at you. Learners can see less of each other, you can see less of them, and every activity has to survive patchy connections, small screens and the pull of other browser tabs. Facilitators who do well online plan differently: they decide what really needs live time, share the work with a co-host, write instructions that stay visible, and design activities that produce something they can see.

This is a **Builder-level** course. It assumes you have already planned and run a session in person, for example through [Running a Beginner Workshop](#/course/running-a-beginner-workshop), and want to do the same work well online. The scenarios are harder than in Foundation courses: several things go wrong at once, and the best response depends on the purpose of the session and the people in it. All techniques are platform-neutral. Common tools such as Zoom, Microsoft Teams and Google Meet offer similar features under different names, and you will learn to use the features, not one product's menus.

You will practise on realistic online sessions in workplace training, university tutorials, coding bootcamps, adult education, a volunteer coding club, open-source mentoring and school. Each lesson has a worked example, a common-mistakes section, knowledge checks built around scenarios in which every response has consequences, and a practical exercise. Module 4 includes a facilitation simulation that follows one live session as it unfolds.

In the capstone you **design, facilitate and evaluate a 60-minute live online session with an asynchronous follow-up**. You will produce a run sheet with producer cues, materials, breakout instructions, an engagement plan, an accessibility plan, a recording-consent statement, a failure playbook and an evaluation based on learner feedback.`,
  level: "intermediate",
  audience: "Trainers, teachers, bootcamp instructors, peer mentors and volunteer facilitators who already run in-person sessions and now teach live online, asynchronously or in hybrid rooms.",
  updated: "2026-12",
  tags: [
    "online teaching",
    "facilitation",
    "breakout rooms",
    "hybrid learning",
    "asynchronous learning",
    "online accessibility",
    "online safeguarding",
    "engagement",
    "run sheet",
  ],
  skills: [
    "Choose synchronous, asynchronous or hybrid formats to fit each learning activity",
    "Plan an online session with a timed run sheet, producer cues and shared roles",
    "Use chat, polls, reactions and annotation to make thinking visible",
    "Design and facilitate breakout rooms with visible instructions, roles and products",
    "Build accessible and inclusive online sessions, including cameras-optional norms",
    "Design asynchronous discussion and video, and give remote participants equal standing in hybrid rooms",
    "Handle recording consent, online safeguarding, disruption and technical failure",
  ],
  objectives: [
    "Classify learning activities by whether they need live time, work asynchronously, or suit either, and justify the choice",
    "Produce a run sheet for a live online session that assigns timed facilitator and producer cues and a contingency for each segment",
    "Select chat, poll, reaction or annotation techniques that give evidence of every learner's thinking at a planned point",
    "Write breakout-room instructions with a task, roles, a time signal and a product, and debrief the products without a round-robin",
    "Apply accessibility and inclusive-communication practices online, including captions, materials shared in advance and cameras-optional norms",
    "Design an asynchronous forum or video task and a hybrid set-up that treats remote participants as full participants",
    "Write a recording-consent statement and a failure playbook covering disruption, safeguarding concerns and loss of connection",
  ],
  prerequisites: {
    courses: ["running-a-beginner-workshop"],
    knowledge: [
      "Experience planning and running at least one in-person or online learning session",
      "Comfortable joining and using a video-meeting tool as a participant",
    ],
  },
  resources: [
    {
      title: "Accessibility of Remote Meetings (W3C)",
      url: "https://www.w3.org/TR/remote-meetings/",
      note: "W3C guidance on choosing and running accessible remote meeting tools, including captions and keyboard access",
    },
    {
      title: "Making Events Accessible (W3C WAI)",
      url: "https://www.w3.org/WAI/teach-advocate/accessible-presentations/",
      note: "Checklist for accessible remote, in-person and hybrid presentations and training",
    },
    {
      title: "Captions/Subtitles (W3C WAI)",
      url: "https://www.w3.org/WAI/media/av/captions/",
      note: "What good captions include and how to produce them for recorded and live media",
    },
    {
      title: "Making Audio and Video Media Accessible (W3C WAI)",
      url: "https://www.w3.org/WAI/media/av/",
      note: "Planning transcripts, captions and description for asynchronous video",
    },
    {
      title: "CAST Universal Design for Learning Guidelines",
      url: "https://udlguidelines.cast.org/",
      note: "A framework for offering several ways to engage, take in information and show learning",
    },
    {
      title: "Remote Teaching and Learning (Eberly Center, Carnegie Mellon University)",
      url: "https://www.cmu.edu/teaching/online/index.html",
      note: "A university teaching centre's guidance on remote and online teaching",
    },
    {
      title: "Design & Teach Hybrid/Remote (Eberly Center, Carnegie Mellon University)",
      url: "https://www.cmu.edu/teaching/online/designteach/index.html",
      note: "Practical strategies for designing and teaching remote and hybrid courses",
    },
    {
      title: "The Carpentries Instructor Training",
      url: "https://carpentries.github.io/instructor-training/",
      note: "Openly licensed training for volunteer instructors, with practical advice on teaching and live coding",
    },
    {
      title: "Synchronous learning (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Synchronous_learning",
      note: "Overview of learning that happens at the same time for all participants",
    },
    {
      title: "Asynchronous learning (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Asynchronous_learning",
      note: "Overview of learning that happens at different times, such as forums and recorded media",
    },
    {
      title: "Blended learning (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Blended_learning",
      note: "Overview of combining online and in-person learning, including hybrid models",
    },
    {
      title: "Virtual Youth Programming (University of Washington)",
      url: "https://www.washington.edu/youth/youth-at-uw/protecting-youth-at-uw-aps-10-13/requirements-of-youth-activity-leaders/managing-risk-in-youth-activities/virtual-youth-programming/",
      note: "One university's rules for online sessions with under-18s, including adult supervision of breakout rooms",
    },
    {
      title: "Communicating with Young Members Online Procedure (Girlguiding)",
      url: "https://www.girlguiding.org.uk/information-for-volunteers/policies/safeguarding-policy/communicating-young-members-onlineprocedure/",
      note: "One youth organisation's rules for online meetings, including adults in breakout rooms",
    },
  ],
  glossary: [
    {
      term: "Synchronous learning",
      definition: "Learning in which participants take part at the same time, such as a live video session.",
    },
    {
      term: "Asynchronous learning",
      definition: "Learning in which participants take part at different times, such as a discussion forum, recorded video or self-paced task.",
    },
    {
      term: "Hybrid session",
      definition: "A live session in which some participants are in a physical room and others join remotely at the same time.",
    },
    {
      term: "Blended learning",
      definition: "A course design that combines online and in-person or live and self-paced elements across its length.",
    },
    {
      term: "Presence",
      definition: "The sense that real people are thinking, teaching and responding together, even when they are not in the same place.",
    },
    {
      term: "Video-call fatigue",
      definition: "The tiredness many people report after long or back-to-back video calls, linked to factors such as constant self-view, close-up eye contact and sitting still.",
    },
    {
      term: "Host",
      definition: "The account with full control of an online meeting, including settings, recording and the power to remove participants.",
    },
    {
      term: "Co-host",
      definition: "A participant given some host powers, such as admitting people, managing breakout rooms or muting, so that work can be shared. On some platforms, certain controls stay with the host.",
    },
    {
      term: "Producer",
      definition: "The person who runs the technical side of a live session (admitting people, launching breakouts, watching the chat, fixing problems) so the facilitator can focus on learning.",
    },
    {
      term: "Run sheet",
      definition: "A timed plan for a live session that lists each segment, who does what, the cues between facilitator and producer, and what to do if something fails.",
    },
    {
      term: "Backchannel",
      definition: "A private channel between facilitators, such as a direct message thread, used to coordinate during a live session.",
    },
    {
      term: "Chat waterfall",
      definition: "A technique in which everyone types an answer in the chat but waits to press Enter until a signal, so that answers arrive together and nobody copies the first one.",
    },
    {
      term: "Poll",
      definition: "A built-in question with fixed options that every participant answers, giving the facilitator a quick picture of the whole group.",
    },
    {
      term: "Annotation",
      definition: "Drawing, stamping or typing on top of shared content, such as a slide or whiteboard, during a live session.",
    },
    {
      term: "Breakout room",
      definition: "A separate small-group space within an online meeting, which participants are moved into for a set time and then brought back from.",
    },
    {
      term: "Cameras-optional norm",
      definition: "An explicit agreement that participants may keep cameras on or off, and that participation is shown in other ways.",
    },
    {
      term: "Live captions",
      definition: "Text of what is being said, shown in real time during a session. They may be generated automatically or produced by a human captioner.",
    },
    {
      term: "Low-bandwidth option",
      definition: "A way to take part that needs less internet capacity, such as audio only, dialling in by phone or using materials downloaded in advance.",
    },
    {
      term: "Room advocate",
      definition: "A person in a hybrid room whose job is to watch for remote participants, relay their contributions and make sure they are not forgotten.",
    },
    {
      term: "Waiting room",
      definition: "A holding area where people wait until a host or co-host admits them to the meeting.",
    },
    {
      term: "Recording consent",
      definition: "Active agreement to be recorded, given after people have been told in advance how the recording will be used, stored and deleted, and with a genuine alternative if they say no.",
    },
    {
      term: "Safeguarding",
      definition: "The policies and practices that protect learners, especially children and adults at risk, from harm. Follow your organisation's policy and the law where you work.",
    },
    {
      term: "Failure playbook",
      definition: "A short written plan of what each facilitator does when something goes wrong, such as disruption, a dropped connection or a platform outage.",
    },
  ],
  modules: [
    {
      id: "what-changes-online",
      title: "What changes online",
      summary: "Synchronous, asynchronous and hybrid formats, how presence is built without a shared room, and how video-call fatigue and split attention change what you plan.",
      lessons: [
        {
          id: "synchronous-asynchronous-hybrid",
          title: "Synchronous, asynchronous and hybrid learning",
          objectives: [
            "Distinguish synchronous, asynchronous, hybrid and blended formats",
            "Decide which learning activities need live time and which work better asynchronously",
            "Explain why copying an in-person timetable into video calls causes problems",
          ],
          body: `When a course moves online, the first decision is not which platform to use. It is which parts of the learning need people together at the same time, and which parts do not.

## Three modes and one umbrella term

| Mode | What it means | Strengths | Costs |
|---|---|---|---|
| Synchronous (live) | Everyone takes part at the same time, usually on a video call | Immediate questions and feedback; discussion; a sense of community; practice with someone watching | Hard across time zones and shift patterns; tiring; a poor connection can shut someone out |
| Asynchronous | People take part at different times: forums, recorded video, readings, self-paced tasks | Flexible; time to think before responding; material can be paused and rewatched | Easy to fall behind without anyone noticing; slower feedback; learners can feel alone |
| Hybrid | A live session with some people in a room and others joining remotely | People can choose how to attend | Remote participants are easily sidelined unless you design for them (Module 5) |

**Blended learning** is the umbrella term for a course that combines modes across its length: for example, a short video and a reading on Monday, then a live practice session on Thursday.

## What deserves live time

Live time is the scarcest and most tiring resource in an online course. Spend it on activities that need other people right now:

- practice with immediate feedback, where a facilitator can spot and correct errors as they happen;
- discussion in which ideas build on each other;
- checking understanding before moving on, and questions that cannot wait;
- building relationships and trust in a new group.

Move into asynchronous time anything that people can do alone and at their own pace: watching a demonstration, reading, a first attempt at a problem, writing a reflection. Learners can pause and rewatch a recorded demonstration. They cannot pause you.

:::key A useful test
Ask of each activity: "Does this need someone to respond to the learner within seconds?" If yes, it probably belongs in live time. If not, consider moving it out.
:::

## Worked example: moving a spreadsheet course online

Marta trains finance staff at a mid-sized company. Her two-day in-person spreadsheet course must now serve staff in three offices, one of them two hours ahead. Her first plan is to run the same two days as two seven-hour video calls. Instead, she applies the live-time test to each part of her existing timetable.

1. **Lecture-demonstrations of formulas (about four hours in total).** Learners mostly watch. She records them as short screencasts, one per function, each followed by a small practice file. They become asynchronous.
2. **Guided practice (about five hours).** This is where she catches mistakes such as mixed-up cell references. It stays live, but she splits it into four sessions of 75 minutes across two weeks.
3. **"Bring your own spreadsheet" clinic (two hours).** Learners need feedback on their real work. This becomes the last live session, with learners sharing their screens in small groups.
4. **End-of-day quiz.** It needs no live response, so it becomes a self-marking form that learners complete before each live session. The results tell Marta what to focus on.

The new course is five live sessions, four of practice and the clinic, plus self-paced work between them. Staff in the office two hours ahead can attend every session because none runs into their evening. In the first live session, Marta notices that she spends far less time demonstrating and far more time watching people work, which is where her expertise is most useful.

## Common mistakes

- **Lift and shift.** Copying an in-person timetable into hours of video calls keeps the parts that only worked because people shared a room, and loses the breaks, movement and side conversations that made a long day bearable. Redesign from the activities, not the timetable.
- **Treating asynchronous work as "no teaching".** Asynchronous work still needs a clear task, a deadline and a facilitator who responds. Without them, it becomes a pile of links that most people skip.
- **Assuming everyone can attend live.** Shift workers, carers and people in other time zones may not. Decide in advance what someone who misses a live session should do instead.
- **Choosing hybrid by default.** Hybrid sounds flexible, but it is the hardest mode to facilitate well. Choose it when people genuinely need both options, and then plan for it properly.

## Where this applies

University departments, bootcamps, community education providers and workplace training teams all face this decision. Before you design your next online session, list its activities and mark each one live, asynchronous or either. Most designs improve straight away.`,
          keyTerms: [
            {
              term: "Synchronous learning",
              definition: "Learning in which everyone takes part at the same time, such as a live video session.",
            },
            {
              term: "Asynchronous learning",
              definition: "Learning in which people take part at different times, such as forums, recorded video and self-paced tasks.",
            },
            {
              term: "Blended learning",
              definition: "A course design that combines live and self-paced, or online and in-person, elements.",
            },
            {
              term: "Lift and shift",
              definition: "Moving an in-person timetable online unchanged, rather than redesigning it around what each activity needs.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Live, asynchronous or either?",
            prompt: "A course team is redesigning a blended course. Sort each activity by where it fits best.",
            categories: ["Best live", "Best asynchronous", "Works either way"],
            items: [
              {
                text: "Learners write their first SQL queries while a facilitator watches for common errors and corrects them",
                category: "Best live",
              },
              {
                text: "Watching a ten-minute demonstration of a new reporting tool",
                category: "Best asynchronous",
              },
              {
                text: "Reading a short case study before a discussion",
                category: "Best asynchronous",
              },
              {
                text: "A debate in which each speaker responds to the previous argument",
                category: "Best live",
              },
              {
                text: "Writing a private reflection on a work placement",
                category: "Best asynchronous",
              },
              {
                text: "Introductions and agreeing ways of working in a brand-new cohort",
                category: "Best live",
              },
              {
                text: "A short quiz to check recall of last week's terms",
                category: "Works either way",
              },
              {
                text: "Peer comments on a written draft",
                category: "Works either way",
              },
            ],
            explain: "Activities that need a response within seconds, such as error correction, live debate and first meetings, earn their place in live time. Solo work that benefits from pausing and thinking time, such as demonstrations, reading and reflection, works better asynchronously. A recall quiz can be a live poll or a self-marking form, and peer comments can be written in a document or discussed live; choose based on what else the session needs.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You teach a 12-week evening course in data analysis for adults with day jobs. The provider asks you to move it online. About half the group do shift work and say they can attend some evening sessions but not all of them.",
              prompt: "Which design is most likely to work for this group?",
              options: [
                "Keep the existing three-hour evening session live on video, and record it in full for anyone who misses an evening",
                "Post demonstrations as short videos with tasks, keep a shorter live session, and add a catch-up task",
                "Make the whole course asynchronous, with recorded videos, weekly tasks and a forum for questions",
                "Move to one longer live session on Saturday mornings, when most people are free from work, so that everyone attends together",
              ],
              answer: 1,
              feedback: [
                "Learners who miss a session are left with a three-hour recording that is mostly other people's questions. Few will watch it, and those who attend live face three hours on a call after work, which many will find exhausting.",
                "This puts solo work where learners can fit it around shifts and keeps live time for practice and questions. A shift worker who misses a session still has the demonstration, a summary and a catch-up task, so they are likely to stay on track rather than drop out quietly.",
                "Flexibility improves, but learners lose live practice with feedback and the contact that keeps adult learners going. Without a responsive facilitator, people working alone in the evening tend to fall behind without telling anyone.",
                "One weekly slot does not suit everyone either: shift workers and carers often work weekends. A single long session also concentrates fatigue, and anyone who misses it loses the whole week.",
              ],
              explain: "Blended designs put demonstrations and reading into flexible asynchronous time and keep shorter live sessions for practice and feedback. Planning a route for people who miss a session matters as much as planning the session itself.",
            },
            {
              type: "single",
              prompt: "Which statement correctly distinguishes a hybrid session from blended learning?",
              options: [
                "Blended learning is a course that always includes hybrid sessions, with some people joining each one from home",
                "They mean the same thing: any mix of online and in-person learning, whether within one session or across a course",
                "A hybrid session is any live online session, while blended learning is any course built from recorded material",
                "Hybrid is one live session with some people in a room and some remote; blended mixes modes across a course",
              ],
              answer: 3,
              feedback: [
                "Many blended courses never include a hybrid session. A course of live online sessions plus self-paced work is blended with no physical room involved.",
                "The terms overlap in everyday use, but treating them as the same hides the specific challenge of hybrid sessions: remote and in-room people sharing one live event.",
                "A fully online live session is synchronous, not hybrid. Hybrid needs people in a physical room as well as remote participants.",
                "Correct. Hybrid describes who is where during one live session. Blended describes how a whole course is put together.",
              ],
              explain: "Hybrid is about one live session with mixed locations; blended is about the design of a whole course across time.",
            },
          ],
          takeaways: [
            "Decide which activities need people together at the same time before you choose a platform or a timetable.",
            "Spend live time on feedback, discussion and relationships; move solo work into asynchronous time.",
            "Plan what learners who miss a live session should do instead.",
            "Hybrid is the hardest mode to facilitate; choose it deliberately.",
          ],
        },
        {
          id: "building-presence-online",
          title: "Building presence when you cannot see the room",
          objectives: [
            "Describe social, teaching and cognitive presence and how each shows up online",
            "Plan facilitator moves that build presence in a live session and between sessions",
            "Explain why cameras being on is not reliable evidence of engagement",
          ],
          body: `In a physical room, you pick up a great deal without trying: a frown, someone leaning forward, a whispered "what?" between neighbours. Online, you see a grid of names, some faces and a chat box, and learners see even less of each other. Many facilitators describe the feeling as teaching into a void. The fix is not more talking. It is building **presence**: the sense that real people are here, thinking and responding together.

## Three kinds of presence

A widely used model of online learning, the **Community of Inquiry** framework developed by Garrison, Anderson and Archer, describes three overlapping kinds of presence. You do not need the theory in detail, but the three labels are useful when you plan.

| Kind | What it means | What it looks like online |
|---|---|---|
| Social presence | Learners feel they are among real people they can trust | Names used, short personal check-ins, learners replying to each other, not only to you |
| Teaching presence | Someone is clearly designing, guiding and responding | A visible agenda, clear instructions, the facilitator reading and responding to contributions, summaries that connect ideas |
| Cognitive presence | Learners are thinking, testing and building ideas together | Questions worth discussing, learners explaining their reasoning, ideas that develop across a discussion |

The three depend on each other. A friendly group with no clear task chats pleasantly and learns little. A well-structured session in which nobody feels safe to speak produces silence.

## Worked example: a first-year statistics tutorial

Kwame tutors a group of 16 first-year students online. In week 1, he greets a grid of mostly blank tiles, explains the problem set for 20 minutes, then asks, "Any questions?" Silence. Two students type "no thanks".

For week 2 he changes five things.

1. **He arrives ten minutes early** and greets each person by name as they join: "Hi Lina, hi Josh, we'll start at five past."
2. **He opens with a chat prompt that everyone can answer**: "From this week's lecture, name one idea you could explain to a friend and one you couldn't yet." He describes the pattern without naming anyone: "Several of you say confidence intervals are the hard one, so let's start there." Then he asks, "Lina, you said you could explain sampling. May I read out what you wrote?"
3. **He shows a three-part agenda with times**, so students know what is coming and when they will be asked to do something.
4. **He sets a problem for pairs** in breakout rooms, then asks each pair to post its answer and one sentence of reasoning in the chat. He responds to the reasoning, not just the answer: "Amira's pair used the sample size here. Why does that matter?"
5. **After the session he posts a short summary** in the course forum, naming two student explanations that helped.

By week 4, students are asking questions in the chat before he invites them, and they reply to each other's posts. Kwame still cannot see most faces, but he has more evidence about their thinking than he had in week 1.

## Misconception: "cameras on means engaged"

A common belief is that requiring cameras will make learners present. A camera shows that a face is in front of a screen. It does not show attention, understanding or a sense of belonging, and it can add pressure and tiredness (see the next lesson and Module 3). Presence comes from interaction: being greeted, having your contribution noticed and responded to, and working on something real with others.

## Common mistakes

- **Long stretches with no way back in.** If learners have no reason to respond for 20 minutes, many will stop expecting to.
- **Leaving the chat until the end.** Questions that sit unanswered tell learners the chat is not really for them. Glance at it at planned points, or ask a co-host to watch it (Module 2).
- **Being present everywhere.** Replying to every forum post within minutes can crowd out learners' replies to each other. Sometimes the strongest teaching presence is a weekly summary that pulls threads together.

## Where this applies

Presence matters in any online group that meets more than once: a university tutorial, a bootcamp cohort, a mentoring circle, a team's onboarding programme. Plan at least one move for each kind of presence in every session.`,
          keyTerms: [
            {
              term: "Social presence",
              definition: "Learners' sense that they are among real people they can trust and connect with.",
            },
            {
              term: "Teaching presence",
              definition: "The design, guidance and responsiveness that show someone is shaping the learning.",
            },
            {
              term: "Cognitive presence",
              definition: "Learners actively building and testing ideas together through reflection and discussion.",
            },
            {
              term: "Community of Inquiry",
              definition: "A framework by Garrison, Anderson and Archer that describes online learning through social, teaching and cognitive presence.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Plan presence for your next online session",
            prompt: `Think of a specific online session you will run or have recently run.

1. Describe the group in two sentences: who they are, how well they know each other and how they usually take part.
2. Plan **two moves for each kind of presence**: social, teaching and cognitive. For each move, say exactly when in the session it happens and what you will say or do.
3. Identify one moment where learners currently have no way to respond for a long stretch, and redesign it.
4. Write the opening chat prompt you will use, and explain why everyone in this group can answer it.`,
            guidance: `**What a strong answer contains**

- A concrete group, not "learners in general", with honest notes about how they take part now.
- Six moves that are specific actions with timing ("at minute 2, I greet each person by name"), not intentions ("be welcoming").
- Teaching-presence moves that include responding to what learners contribute, not only giving structure.
- Cognitive-presence moves that involve a question or task worth thinking about, not "any questions?".
- An opening prompt that is low risk (no wrong answer), quick to answer and connected to the content.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Specific group; six timed, concrete moves across all three kinds of presence; a redesigned silent stretch; a low-risk, relevant opening prompt with a reason |
| Developing | Moves are general intentions, one kind of presence is missing, or the opening prompt has a right answer some learners may fear getting wrong |
| Not yet | No specific group or session, or only a list of tools with no plan for when and why |

**Sample answer outline (an online onboarding cohort of eight new support engineers)**

- Social: greet by name on arrival; pair people for a five-minute "how did your first week go?" in breakout rooms.
- Teaching: post the agenda and the link to the shared notes at the start; read out and respond to two chat answers after each activity.
- Cognitive: give pairs a real (anonymised) customer ticket to diagnose; ask each pair to post its first hypothesis and the evidence for it.
- Silent stretch: the 25-minute product tour becomes a 10-minute tour plus a "find this setting" task in pairs.
- Opening prompt: "Which tool did you use most this week, and what is one thing it did that surprised you?" Everyone has used a tool, and there is no wrong answer.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "You facilitate a weekly online session for a volunteer team that is learning to use a new case-management system. Twenty people attend. After three weeks, the same three people speak every time, the chat is almost empty, and most cameras are off.",
              prompt: "What is the best first change to make?",
              options: [
                "Ask everyone to turn their cameras on from next week so that you can see who is engaged and who is drifting",
                "Add short prompts that everyone answers in the chat, and respond to the answers by name",
                "Thank the three regular speakers publicly to encourage the quieter volunteers to follow their example",
                "Talk for less time overall and finish each session with a longer open question-and-answer section",
              ],
              answer: 1,
              feedback: [
                "Some volunteers may comply, but you will see faces, not thinking. Others may join less often because of bandwidth, privacy at home or the pressure of being watched, and the silence will continue behind the cameras.",
                "Low-risk prompts that everyone can answer at planned points give every volunteer a reason and a safe way to take part, and responding by name shows their contributions are noticed. Within a few sessions, more people are likely to type, and some will begin to speak.",
                "Praising contributors is kind, but it reinforces that participation means speaking aloud, which is exactly what the quieter volunteers are not doing. It does not give them a different way in.",
                "Talking less helps, but an open question-and-answer slot favours the same confident three. Most people will still have no structured reason to contribute.",
              ],
              explain: "Presence comes from interaction and response. Structured prompts that everyone answers, and visible responses to them, build social and teaching presence far more reliably than camera rules.",
            },
            {
              type: "fill",
              prompt: "In the Community of Inquiry framework, the design, guidance and responsiveness that show someone is shaping the learning is called ____ presence.",
              accept: ["teaching", "teaching presence"],
              explain: "Teaching presence covers designing the session, giving clear direction and responding to learners' contributions. Social presence is about feeling connected to real people; cognitive presence is about building ideas together.",
            },
            {
              type: "multi",
              prompt: "Which of these facilitator moves mainly build social presence? Select all that apply.",
              options: [
                "Greeting people by name as they join",
                "Giving clear written instructions before each activity starts",
                "Writing a weekly summary that connects ideas across the forum threads",
                "Opening with a short personal check-in that everyone can answer in the chat",
              ],
              answers: [0, 3],
              feedback: [
                "Yes. Being recognised by name tells learners they are seen as individuals.",
                "No. Clear instructions are valuable teaching presence: they show the learning is designed and guided.",
                "No. A summary that connects ideas is valuable teaching presence: it shows someone is reading, guiding and shaping the discussion.",
                "Yes. Short personal check-ins let learners hear from each other as people before the work begins.",
              ],
              explain: "Social presence grows when learners recognise each other as real people, for example when the facilitator greets them by name or opens with a check-in. Structure and guidance, such as clear instructions or a weaving summary, are teaching presence.",
            },
          ],
          takeaways: [
            "Online, you have to build presence deliberately because the room no longer does it for you.",
            "Plan moves for social, teaching and cognitive presence; they depend on each other.",
            "Cameras show faces, not engagement; interaction and response build presence.",
            "Respond to contributions by name and at planned points, not only at the end.",
          ],
        },
        {
          id: "fatigue-and-load-online",
          title: "Video-call fatigue and split attention",
          objectives: [
            "Describe commonly reported contributors to video-call fatigue",
            "Identify sources of split attention and extraneous load in a live online session",
            "Redesign a session plan to reduce fatigue and load without relying on attention-span myths",
          ],
          body: `Many people report feeling unusually tired after long or back-to-back video calls, even when they have only been sitting still. This is often called **video-call fatigue**. Research on it is still developing, so treat specific claims about causes with care, but the contributing factors people commonly describe are plausible and easy to design for.

## What makes live online sessions tiring

- **Constant self-view.** Seeing your own face for an hour is unusual, and many people find it draining.
- **Close-up faces.** On a gallery view, faces appear close and seem to look straight at you for long periods.
- **Sitting still.** In a room you shift, stand and turn to the board. On a call, people stay in a small box in front of the camera.
- **Harder-to-read signals.** Small images, frozen frames and slight audio delays make it harder to judge when to speak, so conversation takes more effort.
- **Several channels at once.** Slides, faces, chat, a shared document and other applications all compete for attention.
- **No transitions.** Back-to-back calls remove the walk between meetings that gave people a break.

## Split attention and extraneous load

**Cognitive load** is the demand a task places on working memory. Some load comes from the material itself. **Extraneous load** comes from how it is presented, and online sessions add plenty of it. A learner who hears instructions, reads different wording on a slide, sees a link in the chat and then has to find a breakout-room button is spending working memory on navigation rather than learning. This is **split attention**: having to combine information from several places at once.

Practical rules:

- Put instructions in one place that stays visible, such as a pinned message or the top of a shared document, and use the same words when you say them.
- Show one thing at a time. Stop screen sharing when you want people to look at each other or work.
- Tell people before you change channels: "In a moment I'll post a link in the chat. Don't click it yet."

## Misconception: "attention lasts ten minutes, so change activity every ten minutes"

You will often hear that learners can only pay attention for a fixed number of minutes. There is no reliable fixed attention span that applies to all learners and tasks. Attention depends on the task, how interesting and manageable it is, the learner's prior knowledge, their energy and what else is competing for it. A timer-based rule can lead to frantic switching that adds load. The useful idea underneath is sound: **give learners something to do with the content regularly**, and plan breaks, without treating a number as a law.

## Worked example: an evening bookkeeping course

Agnieszka teaches an adult-education bookkeeping course online, live from 6.30 to 8.30 in the evening, to learners who have already done a day's work. After the first hour, responses slow, cameras go off and questions stop.

She redesigns the session step by step.

1. **Shorter live time.** The 30-minute theory explanation becomes a recorded video to watch before the session. The live session shrinks to 90 minutes.
2. **Start with doing.** The session opens with a short practice task in a shared spreadsheet, so learners are active from the first minutes.
3. **Cycles of explain, practise and check.** Each cycle is a short explanation, a practice task and a poll on the answer. Cycle lengths vary with the difficulty of the topic.
4. **One home for instructions.** Each task's steps sit at the top of the spreadsheet tab, not spread across slides and chat.
5. **A real break.** At the halfway point there is a five-minute break. She invites everyone to turn off cameras, stand up and step away.
6. **Permission to hide self-view.** She mentions that many platforms let you hide your own video from your view, and that cameras are optional.
7. **Finish on time.** She ends at 8.00, with a two-minute recap and the next asynchronous task.

The following week, more learners stay active in the second half, and two say the break made the evening manageable.

## Common mistakes

- **Fixing fatigue with entertainment.** Games and energisers can help, but constant novelty adds its own load. A clear, varied structure helps more.
- **Breaks that are not breaks.** "Take five minutes, and here's a reading" is not a rest.
- **Running over time.** People who planned around your finish time will stop paying attention to you and start worrying about what comes next.

## Where this applies

Any live online session longer than about an hour, and any learner who arrives straight from other calls, benefits from these choices: workplace training days, evening classes, bootcamp days and long university seminars.`,
          keyTerms: [
            {
              term: "Video-call fatigue",
              definition: "The tiredness many people report after long or back-to-back video calls.",
            },
            {
              term: "Extraneous load",
              definition: "Mental effort caused by how something is presented rather than by the material itself.",
            },
            {
              term: "Split attention",
              definition: "Having to combine information from several places at once, such as spoken instructions, a slide and a chat link.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the problem to a design response",
            prompt: "Match each source of fatigue or load in a live online session to the design response that addresses it most directly.",
            pairs: [
              [
                "Learners spend the whole hour looking at their own faces",
                "Tell learners how to hide self-view and make cameras optional",
              ],
              [
                "Instructions are spoken, then reworded on a slide, with a link in the chat",
                "Put the instructions in one visible place and use the same words aloud",
              ],
              [
                "Learners sit still in front of the camera for two hours",
                "Schedule a real break with an invitation to stand up and step away",
              ],
              [
                "A 30-minute explanation opens a session that starts after a working day",
                "Move the explanation into a short video to watch beforehand and open with a task",
              ],
              [
                "Learners lose track because the screen keeps showing slides while they work",
                "Stop screen sharing during work time so they can see their task and each other",
              ],
            ],
            explain: "Each response targets the specific cause: self-view, scattered instructions, lack of movement, a long passive opening at a tiring time of day, and competing visual channels. Generic fixes such as adding a game rarely address the cause.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A colleague is planning a three-hour live online induction for new managers. She tells you: \"Attention only lasts ten minutes, so I've planned an activity change every ten minutes: poll, video, quiz, breakout, game, and so on.\"",
              prompt: "What is the most helpful response?",
              options: [
                "Suggest she drops the activities and presents the content clearly in four 45-minute blocks with a short break between",
                "Say there is no fixed attention span; suggest fewer, purposeful tasks and real breaks, since each switch costs attention",
                "Recommend she keeps the plan but asks for cameras on, so that she can see the moment attention starts to drop",
                "Agree, and suggest she shortens the gaps to every eight minutes and adds a game after each break",
              ],
              answer: 1,
              feedback: [
                "Concentration varies, but three hours of presentation on a video call is likely to be exhausting. Removing all interaction also removes her evidence of whether anyone is following.",
                "This keeps her good instinct (give learners things to do) while removing the myth. With fewer, purposeful transitions, managers spend their effort on the content rather than on switching tools every few minutes, and the breaks address fatigue directly.",
                "Cameras would show faces, not attention, and add to fatigue. The rapid switching problem would remain.",
                "This entrenches a myth and multiplies transitions. Each switch costs time and attention, so managers may finish tired and unsure what they learned.",
              ],
              explain: "There is no fixed attention span that applies to everyone. Good design gives learners regular, purposeful ways to work with the content and builds in breaks, without frantic switching.",
            },
            {
              type: "single",
              prompt: "During a live session, a facilitator says, \"Open the worksheet I've linked, do question 3 in your breakout room, and the room list is on the next slide.\" Learners take several minutes to start. What is the main problem?",
              options: [
                "Learners have a short attention span online and drift away while the instructions are being given",
                "The task is too difficult for the group, so learners hesitate before they start",
                "Split attention: the instructions are spread across speech, the chat and a slide",
                "The breakout rooms were too small for learners to get going quickly",
              ],
              answer: 2,
              feedback: [
                "This attributes a design problem to the learners. They are spending attention on finding things, not losing it.",
                "Nothing suggests difficulty. The delay happens before learners even see the task.",
                "Correct. Learners must combine spoken words, a chat link and a slide before they can begin, and the slide may disappear when the rooms open. One visible set of written instructions would remove most of the delay.",
                "Room size has nothing to do with locating a link and a room list.",
              ],
              explain: "Spreading instructions across speech, chat and slides creates split attention. Put them in one visible place.",
            },
          ],
          takeaways: [
            "Self-view, close-up faces, sitting still and scattered channels are commonly reported contributors to video-call fatigue.",
            "Put instructions in one visible place and show one thing at a time to reduce split attention.",
            "There is no fixed attention span; plan purposeful activity and real breaks instead of a timer rule.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A charity runs a six-week online course for new volunteer mentors across several countries. The current design is one live 90-minute lecture each week, recorded for those who cannot attend. Feedback says the sessions are \"informative but draining\", and fewer than half of the volunteers attend live by week 4.",
            prompt: "Which redesign is the best next step?",
            options: [
              "Move the lecture into short videos, and run live practice at two alternating times",
              "Cancel the live sessions and post the recordings, with a discussion forum for volunteers' questions",
              "Keep the weekly lecture but add a short quiz every ten minutes, so that volunteers stay alert and the session feels more interactive",
              "Make live attendance compulsory, take a register each week and stop posting the recordings",
            ],
            answer: 0,
            feedback: [
              "This uses live time for what needs it: practising conversations with feedback in small groups, with readings and videos covering the lecture content. Alternating times widens access across time zones. Volunteers are likely to attend because the session gives them something they cannot get from a recording.",
              "This accepts the decline instead of addressing its cause. Volunteers lose the chance to practise, and new mentors may arrive at their first real conversation underprepared.",
              "This keeps the passive format and adds frequent interruptions based on a myth. Volunteers may answer quizzes but remain drained, and attendance is unlikely to recover.",
              "Compulsion without a better reason to attend tends to produce resentment and silent tiles. Volunteers in difficult time zones may leave the programme.",
            ],
            explain: "When live attendance falls, ask what the live session offers that a recording does not. Moving content into asynchronous time and using live time for interactive practice usually helps more than adding pressure or novelty.",
          },
          {
            type: "scenario",
            scenario: "You tutor an online university seminar. In the first session, you notice that two students answer every question, the rest stay silent, and you have no idea whether the others are following the reading.",
            prompt: "What should you plan for the second session?",
            options: [
              "Cold-call each silent student by name in turn with a question about a specific page of the reading",
              "Ask students to turn cameras on and watch their reactions while you summarise the reading",
              "Ask the two confident students privately to hold back next time, so that the others have space and time to speak",
              "Open with a chat prompt about the reading that everyone answers, so that you see every student's view first",
            ],
            answer: 3,
            feedback: [
              "Cold calling can work with care, but doing it in turn to every silent student, without warning or thinking time, is likely to raise anxiety, and nerves can mask what they actually understood.",
              "Faces tell you little about understanding a reading, and some students have good reasons to keep cameras off. You still would not know who had followed.",
              "Asking the two to hold back may create space, but it gives the others no structured way in. The silence is likely to continue, and the confident students may feel punished.",
              "Everyone contributes in a low-risk way, and you get evidence of how the reading landed. Reading out several answers and responding by name builds social and teaching presence, and quieter students then have something of their own to expand on when you invite them to speak.",
            ],
            explain: "An all-response chat prompt gives you evidence from everyone and a starting point for each student. It builds presence without singling people out.",
          },
          {
            type: "multi",
            prompt: "Which of these are commonly reported contributors to video-call fatigue? Select all that apply.",
            options: [
              "Sitting still in front of the camera for long periods",
              "Learners' attention spans being limited to a fixed number of minutes",
              "Extra effort to judge when to speak because of delays and small images",
              "Seeing your own face throughout the call",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes. Calls keep people in one position in a way rooms do not.",
              "No. There is no fixed attention span that applies to everyone. This is a myth, not a contributor.",
              "Yes. Harder-to-read signals make turn-taking more effortful.",
              "Yes. Constant self-view is one of the most frequently described contributors.",
            ],
            explain: "Self-view, staying still and harder-to-read signals are commonly described contributors. A fixed attention span is a myth.",
          },
          {
            type: "single",
            prompt: "Which activity most clearly earns its place in live time?",
            options: [
              "Learners reading the policy document that the session will discuss",
              "Learners writing a personal reflection on the week and sharing it with the group",
              "Learners watching a recorded demonstration of a new procedure before trying it",
              "Learners practising feedback in pairs while a facilitator coaches them",
            ],
            answer: 3,
            feedback: [
              "Reading at your own pace before the session frees live time for discussion.",
              "Reflection benefits from private thinking time and needs no immediate response, and it can be shared in writing afterwards.",
              "A recording can be paused and rewatched, which suits asynchronous time better, and learners can watch it just before they try.",
              "Correct. Coached practice needs someone to respond within seconds, which only live time provides.",
            ],
            explain: "Live time is best spent on activities that need an immediate response from someone else, such as coached practice.",
          },
          {
            type: "order",
            prompt: "Put these steps for redesigning an in-person course for online delivery in a sensible order.",
            items: [
              "List every activity in the existing course",
              "Ask of each activity whether it needs a response from someone within seconds",
              "Assign each activity to live time, asynchronous time or either",
              "Group the live activities into shorter sessions with breaks",
              "Plan what learners who miss a live session will do instead",
            ],
            explain: "You start from the activities rather than the timetable, apply the live-time test, assign each activity a mode, then build the live sessions and finally plan the route for people who cannot attend.",
          },
          {
            type: "short",
            prompt: "A trainer says, \"I'll make cameras compulsory, because then I'll know people are engaged.\" In three or four sentences, explain what is wrong with this reasoning and what would give better evidence of engagement.",
            modelAnswer: "A camera shows that someone is in front of the screen, not that they are paying attention or understanding. Compulsory cameras can add fatigue and pressure and can exclude people with poor bandwidth, privacy concerns at home or disabilities. Better evidence comes from what learners do: answers to all-response chat prompts or polls, products from breakout tasks, and questions they ask. Building presence through interaction and response is more reliable than monitoring faces.",
            keyPoints: [
              "Cameras show presence of a face, not attention or understanding",
              "Compulsory cameras can add fatigue and exclude some learners",
              "Evidence of engagement comes from learners' responses and products, such as chat answers, polls and breakout outputs",
            ],
          },
        ],
      },
    },
    {
      id: "preparing-to-teach-online",
      title: "Preparing to teach online",
      summary: "Knowing your platform's features, sharing the work between facilitator and producer, preparing technology and access in advance, and writing a run sheet with timed cues.",
      lessons: [
        {
          id: "platform-features-and-roles",
          title: "Platform features and facilitation roles",
          objectives: [
            "Describe the common features of live online platforms in product-neutral terms",
            "Divide live-session work between a facilitator and a producer",
            "Explain the risks of giving co-host permissions without a defined role",
          ],
          body: `Common tools such as Zoom, Microsoft Teams and Google Meet offer similar features under different names. Features also change between versions and depend on settings chosen by your organisation. So the useful skill is not memorising one product's menus. It is knowing which features you need, testing them before every new setting, and deciding who will operate them.

## The features that matter for teaching

| Feature | What it does | Facilitation question to settle in advance |
|---|---|---|
| Waiting room or lobby | Holds people until someone admits them | Who admits latecomers while you are teaching? |
| Host and co-host controls | Muting, removing, managing rooms, recording | Who holds which permissions, and why? |
| Chat | Messages to everyone, and sometimes private messages | Can participants message each other privately? Who watches the chat? |
| Screen sharing | Shows a window or screen | Can participants share, or only hosts? |
| Breakout rooms | Separate small-group spaces | Who creates, opens, broadcasts to and closes the rooms? |
| Polls and reactions | Quick responses from everyone | Are polls built before the session? Are results anonymous? |
| Annotation and whiteboards | Drawing or typing on shared content | Can you switch participant annotation off if needed? |
| Live captions and transcripts | Text of speech in real time | Are captions on by default? Is a transcript saved? |
| Spotlight or pin | Keeps one video large for everyone | Can you spotlight a sign language interpreter? |
| Recording | Saves video, audio and sometimes chat | What exactly is captured, and where is it stored? |

:::tip Test as a participant
What a host sees is often different from what a participant sees. Before teaching on a new platform, join from a second device or account as a participant and try every feature you plan to use.
:::

## Two jobs, not one

A live online session involves two kinds of work at the same time.

- The **facilitator** leads the learning: explains, asks questions, listens, responds and adjusts the plan.
- The **producer** runs the technical side: admits people, posts links, launches polls and breakout rooms, sends time warnings, switches on captions, watches the chat for technical problems, deals with disruption and takes over if the facilitator's connection drops.

**Co-host** is a platform permission. **Producer** is a job. Give co-host permission to the people who have a defined role, and to nobody else.

Facilitator and producer coordinate through a **backchannel**: a private thread, often in a separate messaging app, so that "three people are asking about forks" never appears in the main chat by mistake.

## Worked example: open-source office hours

Tomás maintains an open-source data library. Every month he runs a live "first contribution" session for about 25 newcomers. Last month he ran it alone. Newcomers sat in the waiting room for ten minutes while he explained forking, questions in the chat went unanswered, and one person who lost their connection could not find the link again.

This month he recruits a co-maintainer, Ade, as producer.

1. **They agree a division of work in a short table**: Tomás teaches and answers conceptual questions; Ade admits people, answers "where is the link?" questions, runs breakout rooms and keeps time.
2. **They set up a backchannel** in the project's private maintainer chat.
3. **Ade receives co-host permission; nobody else does.**
4. **During the session**, Ade posts the repository link three times, at the start, before the hands-on task and after the breakouts, and re-sends the joining link to the person who dropped. When several people ask the same conceptual question, Ade messages Tomás on the backchannel: "Four people confused about fork versus clone." Tomás pauses and explains it with a diagram.
5. **At the planned time**, Ade opens breakout rooms grouped by experience and broadcasts a two-minute warning before closing them.

Afterwards, more newcomers than in previous months open a pull request within the week. Tomás also notices that he could actually listen to the room for the first time.

## Common mistakes

- **Doing both jobs alone without simplifying.** If you must work solo, cut the technical load: build polls and rooms in advance, plan fixed points to read the chat, and post all links in one pinned message or document.
- **Making everyone co-host.** It feels generous, but any co-host may be able to remove people, share their screen or close rooms. In public sessions or sessions with young people, it is a safety risk (Module 6).
- **Assuming host and co-host are the same.** On some platforms, only the host can add or remove co-hosts, end the meeting for everyone or receive help requests from breakout rooms. Agree in advance who holds the host role.
- **Coordinating in the public chat.** A message meant for your co-facilitator can easily go to everyone.
- **Never rehearsing the handover.** If the facilitator's connection drops, the producer needs to know what to say and do. Agree it in advance.

## Where this applies

Any live session with more than a handful of people benefits from a producer: bootcamp lectures with a teaching assistant, workplace training with a colleague, community sessions with a volunteer. Even a short rehearsal of who does what saves the first ten minutes of most sessions.`,
          keyTerms: [
            {
              term: "Producer",
              definition: "The person who runs the technical side of a live session so the facilitator can focus on learning.",
            },
            {
              term: "Co-host",
              definition: "A platform permission that gives a participant some host powers. It should be given only to people with a defined role.",
            },
            {
              term: "Backchannel",
              definition: "A private channel between facilitators used to coordinate during a session.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Facilitator or producer?",
            prompt: "In a live session with a facilitator and a producer, sort each task by who should normally do it.",
            categories: ["Facilitator", "Producer"],
            items: [
              {
                text: "Admitting latecomers from the waiting room",
                category: "Producer",
              },
              {
                text: "Deciding to spend longer on a concept because the poll showed confusion",
                category: "Facilitator",
              },
              {
                text: "Launching the breakout rooms and broadcasting a two-minute warning",
                category: "Producer",
              },
              {
                text: "Asking a follow-up question that builds on a learner's answer",
                category: "Facilitator",
              },
              {
                text: "Re-sending the joining link to someone whose connection dropped",
                category: "Producer",
              },
              {
                text: "Summarising what the breakout groups produced",
                category: "Facilitator",
              },
              {
                text: "Switching on live captions and checking they are working",
                category: "Producer",
              },
              {
                text: "Explaining why a common wrong answer is wrong",
                category: "Facilitator",
              },
            ],
            explain: "The facilitator keeps attention on learning decisions: what to explain, ask, summarise or change. The producer handles anything that would otherwise pull the facilitator's attention to the platform. In a small session one person may do both, but separating the jobs in your plan shows where a solo facilitator needs to simplify.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You lead a live bootcamp lecture for 40 learners. A teaching assistant has been assigned to help, but in past sessions they have mostly listened. You keep missing chat questions and losing time setting up breakout rooms.",
              prompt: "What is the most effective way to use the teaching assistant?",
              options: [
                "Agree that they act as producer, running rooms and chat and flagging repeated questions",
                "Ask them to answer every chat question themselves, including conceptual ones, so that you never need to look at the chat",
                "Make them and every learner co-hosts, and ask everyone to help set up rooms and answer chat questions",
                "Ask them to stay on mute as a backup and step in to take over only if your connection drops",
              ],
              answer: 0,
              feedback: [
                "Agreed before the session, this gives the assistant the technical load: chat, links and breakout rooms. You still hear about conceptual confusion through a private backchannel, so you can respond to the whole group when several people share a misunderstanding, and setting up breakouts no longer costs you teaching time.",
                "Technical questions get answered, but you lose sight of conceptual confusion. If many learners misunderstand the same point, you will not know to re-explain it to everyone.",
                "Giving 40 people co-host powers means any of them may be able to remove others, share screens or close rooms. One mistake or prank could disrupt the whole lecture.",
                "Having a backup is good, but you would still be doing both jobs. The assistant's time is wasted, and you will keep missing questions.",
              ],
              explain: "Separate the producer and facilitator jobs, and keep a backchannel so the producer can pass learning signals back to the facilitator.",
            },
            {
              type: "single",
              prompt: "Why should you test a new platform from a participant's view as well as the host's?",
              options: [
                "Hosts cannot use breakout rooms unless they have joined once as a participant",
                "Captions and reactions only appear for participants, so hosts cannot check them",
                "Participants often see different layouts and controls from hosts",
                "Recording only works if a participant account is present in the meeting",
              ],
              answer: 2,
              feedback: [
                "This is not a general rule. The reason to test as a participant is to see what learners will actually see.",
                "Captions and reactions can be shown to hosts and participants alike. The point is checking what learners will see and be able to do.",
                "Correct. Instructions written from the host view may not match what learners see. If you say \"click the button at the bottom\" and learners do not have that button, the session stalls while everyone hunts for it.",
                "This is not a general platform rule, and it is not the reason to test from a participant's view.",
              ],
              explain: "Host and participant views differ. Testing as a participant lets you give instructions that match what learners actually see.",
            },
          ],
          takeaways: [
            "Learn features, not menus: test what you need on each platform and from a participant's view.",
            "Facilitator and producer are separate jobs, even if one person does both.",
            "Give co-host permission only to people with a defined role, and coordinate on a private backchannel.",
          ],
        },
        {
          id: "tech-checks-and-access",
          title: "Technology checks and accessibility preparation",
          objectives: [
            "Plan technical checks for yourself and for learners before a live session",
            "Prepare captions, accessible materials and low-bandwidth options in advance",
            "Ask about access needs in a way that respects privacy and avoids requests for diagnosis",
          ],
          body: `Most problems in live online sessions are visible in advance if someone looks. Preparation has two parts: making sure the technology works for everyone, and making sure everyone can take part fully. Both are cheaper before the session than during it.

## Your own technical check

- Use the most reliable connection available. A wired connection is usually steadier than wireless.
- Use a headset or a decent microphone. Learners forgive a plain background far more readily than poor sound.
- Join early from a second device as a participant, check audio and screen sharing, and leave that device connected so that you can see what learners see.
- Keep a downloaded copy of your slides and materials, in case a cloud file will not load.
- Have a backup meeting link ready (Module 6), and switch off notifications before you share your screen.

## Learners' technical readiness

Send joining instructions a few days ahead. Include the link, any software or browser needed, a phone dial-in option if your platform has one, what to do if they get disconnected, and how to contact the producer. For a group new to the platform, offer an optional short drop-in check before the first session.

## Accessibility is preparation, not reaction

Many access needs can be met only if you prepare. The principle behind **Universal Design for Learning** (from the organisation CAST) applies: build in several ways to take part and take in information from the start, rather than adjusting for individuals at the last minute.

- **Ask everyone the same neutral question** when they register: "Is there anything that would make it easier for you to take part?" You do not need, and should not ask for, a diagnosis. You need to know what to adjust, and to keep what people tell you private.
- **Switch on live captions** where your platform offers them. Automatic captions often mishandle names, technical terms and some accents. A learner who relies on captions may need a human captioner, so ask early. Share a list of key terms with learners and any captioner beforehand.
- **Share slides and materials in advance**, in formats that work with screen readers, so people can follow at their own pace or with assistive technology.
- **Make slides readable**: large text, strong contrast, little text per slide, and no meaning carried by colour alone.
- **Describe visuals aloud**: "This chart shows sign-ups rising each month until June, then falling."
- **Check keyboard access** to any tool you ask learners to use, such as a whiteboard or form.
- **Offer low-bandwidth options**: audio only, phone dial-in, cameras optional and materials to download. Someone who dials in by ordinary phone cannot see the chat, polls, slides or captions, so agree beforehand how they will answer (Module 3). Check whether other participants can see callers' numbers and whether the call costs money, and tell people both.
- **If a sign language interpreter is joining**, brief them with materials and make sure their video can be pinned or spotlighted. Book early, and ask whether the session's length calls for two interpreters or extra breaks.

## Worked example: a volunteer coding club goes online

Ruth coordinates a coding club for 11- to 14-year-olds, run by volunteers. The club is moving online for the winter.

1. **Three weeks before**, she emails parents and carers: the link, the browser-based block-coding tool the children will use, a free dial-in number that hides callers' numbers, the club's online-session rules and a question about anything that would help their child take part.
2. **Two replies change the plan.** One parent says their child, Sam, is deaf, lip-reads and uses captions. Another says their child will join on a shared family tablet with weak wifi.
3. **For Sam**, Ruth asks him and his parent whether automatic captions would be enough. They say no, so she books a human captioner. She sends a key-words list (sprite, loop, broadcast, variable) to the captioner and all families, and asks volunteers to keep their faces well lit and facing the camera. Instructions for each project are written in a shared document, not only spoken.
4. **For the tablet user**, she checks that the tool has an offline app for their tablet, helps the family install it, and sends the starter project as a file. She confirms that keeping video off is fine.
5. **Two days before**, she runs a 15-minute optional drop-in check with parents present, following the club's safeguarding policy for online sessions with under-18s (Module 6). In the check, the automatic captions repeatedly turn "sprite" into another word.

In the first session, the captioner, who has the key-words list, gets "sprite" right. A volunteer also types each new term into the chat as she says it. Afterwards, Ruth asks Sam and his parent privately whether anything should change.

## Misconception: "automatic captions make a session accessible"

Captions help many people, including deaf and hard-of-hearing learners, language learners and anyone in a noisy home. But automatic captions contain errors, and they do nothing for a learner who cannot see your slides or cannot use a mouse. Accessibility is a set of preparations, not one switch.

## Common mistakes

- **Asking about disability in front of the group.** Ask everyone privately and in advance, and do not require reasons.
- **Sending slides afterwards "as a resource".** For a screen-reader user, slides that arrive after the session are too late.
- **Checking only your own set-up.** The session depends on learners' connections too.

## Where this applies

Every live session, from a university tutorial to a community workshop, benefits from these checks. Build them into a reusable checklist so they happen even in busy weeks.`,
          keyTerms: [
            {
              term: "Live captions",
              definition: "Real-time text of speech, produced automatically or by a human captioner.",
            },
            {
              term: "Low-bandwidth option",
              definition: "A way to take part that needs less internet capacity, such as audio only or phone dial-in.",
            },
            {
              term: "Universal Design for Learning",
              definition: "A framework from CAST for building several ways to engage, take in information and show learning into a design from the start.",
            },
          ],
          exercise: {
            type: "order",
            title: "Sequence access preparation",
            prompt: "Put these preparation steps for an accessible live online session in a sensible order.",
            items: [
              "Ask every participant at registration whether anything would make it easier for them to take part",
              "Arrange adjustments, such as a human captioner or an offline copy of materials, based on the replies",
              "Send materials and a key-terms list to participants and to any captioner or interpreter",
              "Join early from a second device as a participant to test audio, captions and screen sharing",
              "Switch on captions and state the cameras-optional and chat norms at the start of the session",
            ],
            explain: "You cannot arrange adjustments until you have asked, and captioners and interpreters need materials before the session to prepare. The final technical test happens shortly before you start, and norms are stated as the session opens so that everyone hears them.",
          },
          check: [
            {
              type: "scenario",
              scenario: "An hour before your online workshop, a participant emails to say they use a screen reader. Your slides are mostly screenshots with text inside the images.",
              prompt: "What is the best thing to do now?",
              options: [
                "Ask them to join anyway and to message you privately whenever they lose track of a slide",
                "Reply that the slides and the recording will be shared after the session, so they can go through them at their own pace",
                "Send a text version of the key content now, and describe the screenshots aloud",
                "Rebuild every slide from scratch in the next hour with selectable text and alt text for each image",
              ],
              answer: 2,
              feedback: [
                "This puts the burden on the participant to notice and report what they are missing, and someone who cannot access the content may not know what they missed.",
                "Materials that arrive after the session do not help someone follow it, and a recording of image-only slides will be equally inaccessible.",
                "This gives the participant usable content now and during the session, and you avoid a rushed rebuild that could introduce errors. Describing screenshots aloud also helps others with small screens, and fixing the slides properly before the next run prevents the problem next time.",
                "The goal is right, but a rushed rebuild an hour before teaching risks broken slides and leaves no time for your other checks. A text version plus verbal description achieves most of the benefit now.",
              ],
              explain: "When access problems surface late, provide a usable alternative now, adjust how you present, and fix the root cause before the next session.",
            },
            {
              type: "multi",
              prompt: "Which of these are low-bandwidth options you could offer for a live session? Select all that apply.",
              options: [
                "Turning on high-definition video so that the picture freezes less on slow connections",
                "Joining by phone dial-in for the audio, with the slides sent in advance",
                "Requiring everyone to share their screen during practice",
                "Keeping cameras optional",
              ],
              answers: [1, 3],
              feedback: [
                "No. High-definition video needs more bandwidth, not less, so it makes freezing more likely on a weak connection.",
                "Yes. A phone call needs far less internet capacity than video.",
                "No. Screen sharing uses significant bandwidth and would make things harder for learners on weak connections.",
                "Yes. Video is usually the heaviest part of a call, so switching it off frees capacity.",
              ],
              explain: "Audio-only joining and optional cameras reduce the connection a learner needs, as does sending materials to download in advance. High-definition video and required screen sharing increase it.",
            },
          ],
          takeaways: [
            "Check your own set-up from a participant's view, and help learners check theirs before the first session.",
            "Ask everyone a neutral, private question about what would help; do not ask for diagnoses.",
            "Captions, materials in advance, readable slides, spoken descriptions and low-bandwidth options all need preparation.",
            "Automatic captions help but make errors; accessibility is never a single switch.",
          ],
        },
        {
          id: "online-run-sheet",
          title: "Writing an online run sheet",
          objectives: [
            "Explain how an online run sheet differs from a lesson plan",
            "Write timed segments with facilitator actions, producer cues and contingencies",
            "Build buffer and cuttable segments into a live online session",
          ],
          body: `A lesson plan says what learners will learn and in what order. A **run sheet** says what will happen minute by minute in a live session, who will make it happen, and what to do if it does not. Online, where a missing link or a slow breakout room can cost five minutes, a run sheet is what lets two people work as one team. (For designing the overall arc of a session, see [Running a Beginner Workshop](#/course/running-a-beginner-workshop). This lesson is about the online operational layer.)

## What goes in a run sheet

| Column | What it holds |
|---|---|
| Time | Clock time and planned length, so you know whether you are early or late |
| Segment | A short name, such as "Poll 1: diagnose" |
| Facilitator | What the facilitator says or does, including the exact words of key instructions |
| Producer | What the producer does and the **cue** that triggers it |
| On screen and in chat | Which slide, document or link learners see, and any message to paste |
| Contingency | What to do if this segment fails or runs long |

A **cue** is an agreed signal. It can be a phrase ("Let's see what you think" means "launch poll 1") or a time ("at 10.42, send the two-minute warning"). Cues let a producer act without being asked out loud.

Keep a **chat bank**: every link and instruction you will post, written out in full, ready to copy and paste.

## Timing online

Transitions take longer online than in a room. People need time to find a poll, move into a breakout room and return, reconnect after a drop, and unmute. Plan for this explicitly, add a buffer of a few minutes, and mark one or two segments as **cuttable** so you know what to drop if you fall behind.

## Worked example: onboarding new engineers

Femi is an engineering manager. Every month he runs a 60-minute live session called "How we handle incidents" for new engineers, with a colleague, Grace, as producer. Here is part of his run sheet.

| Time | Segment | Facilitator (Femi) | Producer (Grace) | On screen and in chat | Contingency |
|---|---|---|---|---|---|
| 10.00 (5 min) | Welcome | Greets by name; states cameras-optional norm | Admits people; switches on captions; posts agenda and shared-doc link | Slide 1; chat bank item 1 | If fewer than half have joined, start with the opening question |
| 10.05 (5 min) | Diagnose | "Let's see what you think" | Launches poll 1 on cue; shares results when Femi says "show us" | Poll 1: "Who decides when an incident is over?" | If the poll fails, use a chat waterfall |
| 10.10 (10 min) | Walkthrough | Talks through a past incident timeline | Watches chat; flags questions on the backchannel | Slides 2 to 6 | Cuttable to 5 minutes |
| 10.20 (15 min) | Breakouts | Reads the written task aloud | Opens rooms of three; broadcasts at 10.30 and 10.33 | Task pinned at top of shared doc | If rooms fail, run as whole-group discussion |

Femi and Grace rehearse for 15 minutes the day before. They find two problems: poll 1 was saved in last month's meeting, not this one, and the ten-minute breakout leaves no time to move in and out of rooms. Grace rebuilds the poll, and Femi cuts the walkthrough to make the breakout fifteen minutes.

On the day, a new engineer's connection drops during the breakout. Because the task is written at the top of the shared document, she rejoins and carries on without anyone repeating it.

## Common mistakes

- **No producer column.** If the run sheet lists only what the facilitator does, the producer has to guess, and the facilitator ends up giving technical instructions out loud.
- **Timing to the minute with no buffer.** Every online transition takes longer than you think. A plan with no slack overruns.
- **Instructions written as "explain the task".** Write the actual words. Spoken instructions improvised under pressure are where most confusion starts.
- **Not sharing the run sheet.** Both facilitators should have the same version open during the session.

## Where this applies

Run sheets are standard in webinars and broadcast production. They work just as well for a university tutorial with a teaching assistant, a volunteer-led club session or a team's onboarding programme. Once written, a good run sheet can be reused and improved session after session.`,
          keyTerms: [
            {
              term: "Run sheet",
              definition: "A timed plan for a live session that lists segments, who does what, cues and contingencies.",
            },
            {
              term: "Cue",
              definition: "An agreed phrase or time that tells the producer to take an action without being asked aloud.",
            },
            {
              term: "Chat bank",
              definition: "Pre-written links and instructions ready to paste into the chat during a session.",
            },
            {
              term: "Cuttable segment",
              definition: "A part of the session marked in advance as one to shorten or drop if time runs short.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Draft a run sheet for 20 minutes",
            prompt: `Choose a 20-minute segment of a live online session you will run, or adapt one of your in-person sessions.

1. Write a run sheet for the segment using the six columns: time, segment, facilitator, producer, on screen and in chat, contingency.
2. Include at least one poll or chat activity and one transition (such as moving into breakout rooms).
3. Write out in full the exact instruction you will give for the main task, and the chat-bank message that goes with it.
4. Mark one segment as cuttable and say what you would drop.
5. Note one question you would want to settle with your producer in rehearsal.`,
            guidance: `**What a strong answer contains**

- Clock times that add up, with time allowed for transitions and a small buffer.
- A producer column with explicit cues ("on 'let's see what you think', launch poll 2"), not "help as needed".
- A main-task instruction written word for word, matching the chat-bank message exactly.
- A realistic contingency for each segment that involves technology.
- A cuttable segment chosen so that cutting it does not remove the main practice.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Times add up with buffer; every technical action has an owner and a cue; instructions written in full; contingencies are specific; a sensible cuttable segment |
| Developing | Producer column vague, instructions summarised rather than written out, or no time for transitions |
| Not yet | A list of topics with no timings, roles or contingencies |

**Sample answer outline (a 20-minute segment of a workplace data-protection refresher)**

- 14.00 (2 min): facilitator introduces the scenario; producer posts the case link (chat bank 3).
- 14.02 (3 min): poll on cue "What would you do?"; contingency: chat waterfall if the poll fails.
- 14.05 (2 min): facilitator reads the written task aloud; everyone opens the shared document; producer opens rooms on cue "Off you go".
- 14.07 (8 min): breakouts in threes; each room writes its decision in the shared document; producer broadcasts warnings at 14.12 and 14.14; contingency: whole-group discussion if rooms fail.
- 14.15 (3 min, cuttable to 1): rooms close; facilitator names two contrasting answers.
- 14.18 (2 min): buffer.
- Rehearsal question: "Can we pre-assign rooms so the three managers are in different groups?"`,
          },
          check: [
            {
              type: "scenario",
              scenario: "Thirty minutes into a 60-minute online session, you are ten minutes behind your run sheet. The most important activity, a practice task in breakout rooms, has not started yet.",
              prompt: "What is the best response?",
              options: [
                "Keep to the plan and run ten minutes over the finish time, then apologise for the overrun",
                "Cut the segment you marked as cuttable, and tell the producer",
                "Shorten the breakout practice to five minutes so that you can still cover every planned topic",
                "Skip the breakouts entirely and demonstrate the task yourself, which takes less time and still shows the skill",
              ],
              answer: 1,
              feedback: [
                "Some learners will have to leave on time and miss the end, and others will lose focus while thinking about their next commitment.",
                "Planning cuttable segments in advance makes this a quick, calm decision. Told on the backchannel, the producer can adjust the timings and room warnings, and learners still get the practice that matters most.",
                "Learners would barely settle into their rooms before being pulled back. Covering every topic matters less than practising the most important one.",
                "Watching you do the task is not the same as doing it. Learners will leave having seen the skill but not practised it.",
              ],
              explain: "A run sheet with marked cuttable segments lets you recover time without sacrificing the activity the session exists for.",
            },
            {
              type: "single",
              prompt: "Which run-sheet entry gives the producer the clearest cue?",
              options: [
                "\"Help Femi with the polls whenever they seem needed.\"",
                "\"When Femi says 'Let's see what you think', launch poll 1.\"",
                "\"Femi will tell you when to launch each poll during the session.\"",
                "\"Launch poll 1 at some point during the first section.\"",
              ],
              answer: 1,
              feedback: [
                "This names no action or trigger, so the producer will wait to be asked.",
                "Correct. An exact phrase tells the producer what to do and when, without the facilitator breaking off to give technical instructions.",
                "This forces the facilitator to stop and give a technical instruction aloud, which is what a cue is meant to avoid.",
                "\"At some point\" leaves the producer guessing, so the poll may appear in the middle of an explanation.",
              ],
              explain: "A good cue names a specific phrase or time and the exact action it triggers.",
            },
          ],
          takeaways: [
            "A run sheet turns a lesson plan into a timed, shared script for a live online session.",
            "Give the producer explicit cues and a chat bank, so technical actions happen without being asked aloud.",
            "Online transitions take longer: add a buffer and mark cuttable segments in advance.",
            "Rehearse with the run sheet; most problems appear in the first walk-through.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "You are running a public online workshop for 60 people with a colleague as producer. Your colleague holds the host role. Ten minutes in, they realise that every attendee was accidentally made a co-host when the meeting was set up.",
            prompt: "What should happen next?",
            options: [
              "Post a polite message in the chat asking attendees not to use any of the co-host buttons",
              "Leave it for now, since nobody has misused the permissions so far, and fix it at the break",
              "The producer quietly removes the extra co-host permissions and tells you on the backchannel; you keep teaching",
              "Pause the workshop, explain the mistake openly to the group and then fix the permissions together",
            ],
            answer: 2,
            feedback: [
              "This advertises the permissions to 60 people without removing them. Most will comply, but it only takes one to cause disruption.",
              "In a public session, one person could remove others, share unwanted content or close the breakout rooms. Waiting for misuse before acting is too late.",
              "The risk is removed quickly and quietly, leaving co-host rights only with the two of you, and the session carries on. Splitting the work this way is exactly what the producer role is for.",
              "Announcing that everyone has extra powers draws attention to them, and stopping costs time. In a public session, someone may test what they can now do.",
            ],
            explain: "Give co-host permissions only to people with a defined role. When a permission mistake is found, the producer fixes it quietly while the facilitator continues. On some platforms only the host can remove co-hosts, so agree in advance who holds the host role.",
          },
          {
            type: "scenario",
            scenario: "A learner registers for your online course and answers the access question: \"I'm hard of hearing and rely on captions. Automatic ones struggle with my course's technical vocabulary.\"",
            prompt: "What is the best plan?",
            options: [
              "Record every session so that the learner can watch it again later with the captions switched on",
              "Ask about a human captioner, send key terms in advance, and keep key instructions in writing",
              "Rely on automatic captions and ask the learner to message you privately if they miss anything",
              "Ask the learner to provide medical evidence first, then arrange captions once it arrives",
            ],
            answer: 1,
            feedback: [
              "Watching later means the learner cannot take part in live discussion or ask questions, and recorded automatic captions will contain the same errors.",
              "This addresses the specific problem the learner described. A human captioner, arranged through your organisation and briefed on key terms sent to them and the learners in advance, can handle technical vocabulary far better, and written instructions give a second route to the essentials.",
              "The learner has already said this will not work. They would have to keep spotting gaps and interrupting, while possibly missing the very terms they need.",
              "You need to know what to adjust, not a diagnosis. Asking for evidence is intrusive, delays the adjustment and may put the learner off taking part.",
            ],
            explain: "When a learner tells you what they need, respond to that need. Captions for technical content often need a human captioner with key terms shared in advance.",
          },
          {
            type: "multi",
            prompt: "Which of these belong in an online run sheet but are usually missing from a traditional lesson plan? Select all that apply.",
            options: [
              "The learning objectives of the session",
              "Producer actions and the cues that trigger them",
              "Contingencies for when technology fails",
              "The key content points to be covered in each section",
            ],
            answers: [1, 2],
            feedback: [
              "No. Objectives belong in both, and a good lesson plan always has them.",
              "Yes. Cues let the producer act without the facilitator stopping to ask.",
              "Yes. Online segments depend on technology, so each needs a fallback.",
              "No. Content points belong in any lesson plan. The run sheet adds the operational layer on top of them.",
            ],
            explain: "The run sheet adds an operational layer to the lesson plan: who does what, on what cue, with which links, and what happens if it fails. Objectives and content points belong in both.",
          },
          {
            type: "order",
            prompt: "Put these steps for preparing a live online session with a new producer in a sensible order.",
            items: [
              "Agree the division of work between facilitator and producer",
              "Write the run sheet with cues, a chat bank and contingencies",
              "Build the polls and breakout rooms that the run sheet calls for",
              "Rehearse the session together from a participant's view",
              "Fix the problems the rehearsal reveals and share the final run sheet",
            ],
            explain: "Roles shape the run sheet; the run sheet tells you what to build; the build must exist before you can rehearse it; and rehearsal reveals what to fix before the final version is shared.",
          },
          {
            type: "fill",
            prompt: "An agreed phrase or time that tells the producer to take an action without being asked aloud is called a ____.",
            accept: ["cue", "a cue", "producer cue"],
            explain: "Cues, such as \"Let's see what you think\" meaning \"launch the poll\", let the facilitator and producer work together without interrupting the session.",
          },
          {
            type: "single",
            prompt: "When you ask participants about access needs before an online course, which approach is best?",
            options: [
              "Ask only the participants who seem likely to need adjustments, in a private message to each",
              "Ask everyone the same neutral question privately, so that nobody has to disclose in public",
              "Ask at the start of the first session, in front of the group, whether anyone has a disability",
              "Wait until someone raises a problem during the course, then respond to it straight away",
            ],
            answer: 1,
            feedback: [
              "You cannot tell who has access needs by looking, and singling people out is both inaccurate and uncomfortable for them.",
              "Correct. Everyone is asked, nobody has to disclose in public, and a neutral question such as what would make it easier to take part tells you what to adjust in time to prepare. Keep the replies confidential.",
              "Many people will not disclose in front of a group, and the question focuses on labels rather than on what would help.",
              "By then the adjustment may take too long to arrange, and the learner has already missed out.",
            ],
            explain: "A private, neutral question to everyone, asked in advance, respects privacy and gives you time to prepare adjustments.",
          },
        ],
      },
    },
    {
      id: "engagement-techniques",
      title: "Engagement techniques",
      summary: "Using chat, polls, reactions and annotation to make every learner's thinking visible, and setting cameras-optional, inclusive communication norms.",
      lessons: [
        {
          id: "chat-as-a-teaching-tool",
          title: "Chat as a teaching tool",
          objectives: [
            "Use all-response chat prompts and the chat waterfall to collect every learner's thinking",
            "Read and respond to chat in a way that credits contributions and moves learning on",
            "Explain why the amount of chat activity is not reliable evidence of understanding",
          ],
          body: `The chat is the one channel in a live online session where most learners can contribute at the same moment. In a room, only one person speaks at a time. In the chat, thirty people can answer a question in ten seconds. Used deliberately, it gives you evidence from the whole group. Used carelessly, it becomes a noisy side room that distracts from the session or that nobody reads.

## Ways to use the chat on purpose

- **All-response prompts.** One clear question that everyone answers: "In one word, how confident are you with loops?" or "Type the output you expect."
- **The chat waterfall.** Everyone types an answer but waits to press Enter until you give a signal. Answers then arrive together, so nobody is swayed by the first confident reply, and everyone has committed to an answer.
- **Seeding voice discussion.** Pick two contrasting chat answers and invite their authors to say more aloud, with a clear option to stay in the chat instead.
- **Parked questions.** "Post questions in the chat as they come up. I'll answer them at the end of this section." A producer can group repeated questions.
- **Exit tickets.** At the end: "What is one thing you'll try, and one thing you're still unsure about?"

## Responding to what appears

Respond to the chat at planned points, not continuously, and say what you are doing: "Let me look at what you've written." Describe the pattern, then pick examples: "About half of you say four rows, several say six and a few say three." Credit people by name when it is appropriate, and respond to their reasoning, not just their answer.

Give people time. A pause after a question, often called **wait time** after the work of Mary Budd Rowe, matters even more online, where typing takes longer than speaking. People typing in a second language, on a phone, or with assistive technology need longer still.

**Include anyone who has dialled in.** A phone caller cannot see the chat, polls or slides. Before the session, agree how they will answer: by voice when you invite them, by text to the producer, or on a worksheet sent in advance. Read questions and options aloud.

## Worked example: a bootcamp lesson on joins

Dana teaches an online coding bootcamp cohort of 28. In earlier weeks she asked, "Any questions about joins?" and the chat stayed silent, until half the class failed a join exercise the next day.

This time she works differently.

1. **She shows two small tables** on screen: customers, and orders in which one customer appears twice. Below them is a join query.
2. **She asks the waterfall question**: "How many rows will this query return? Type your number, but don't press Enter until I say go." She waits about fifteen seconds, then says, "Three, two, one, go."
3. **Answers arrive together**: a mix of 3, 4 and 6. She describes the spread aloud, so that people who cannot see the chat clearly also hear it.
4. **She invites reasoning**: "Several people put 6. Would someone who did like to say how they got there, or shall I explain it?" Rahul offers, and explains that he multiplied the row counts. Dana thanks him, because his reasoning shows a common misconception about how joins match rows.
5. **She runs the query** and walks through the matches. Then she runs a second waterfall with different tables. This time nearly every answer is correct.

Meanwhile her teaching assistant, acting as producer, copies the first set of answers into the session notes so Dana can see who may need another example later.

## Misconception: "a busy chat means an engaged group"

A busy chat might be five people talking to each other, or a side conversation about something else. A quiet chat might mean understanding, confusion, or that nobody is sure the chat is welcome. Neither volume nor silence is evidence. What you need are specific answers from everyone to a specific question, which is what all-response prompts and waterfalls give you.

## Common mistakes

- **"Any questions?" in the chat.** It produces the same silence online as it does in a room. Ask a question that requires an answer instead.
- **Reading every message aloud.** This is slow, and it rewards fast typists. Summarise the pattern and pick examples.
- **Letting a confident wrong answer stand.** If a wrong explanation in the chat collects agreement, address it kindly and publicly, without singling out its author.
- **No time to type.** Asking and then answering your own question three seconds later teaches learners that the chat is decoration.

## Where this applies

Chat techniques work in bootcamps, university seminars, workplace webinars and volunteer training. They work particularly well in large groups, where speaking turns are scarce, and with learners who are more comfortable writing than speaking.`,
          keyTerms: [
            {
              term: "All-response prompt",
              definition: "A specific question that every learner answers, so that you get evidence from the whole group.",
            },
            {
              term: "Chat waterfall",
              definition: "Everyone types an answer and presses Enter together on a signal, so no one copies the first reply.",
            },
            {
              term: "Wait time",
              definition: "A deliberate pause after asking a question, associated with Mary Budd Rowe's research, so that learners have time to think before answering.",
            },
          ],
          exercise: {
            type: "order",
            title: "Run a chat waterfall",
            prompt: "Put the steps of a chat waterfall in the order you would run them.",
            items: [
              "Pose a question that has a short, specific answer",
              "Ask everyone to type their answer but not to press Enter yet",
              "Wait long enough for everyone to think and type",
              "Give the signal, such as \"Three, two, one, press Enter\"",
              "Describe the pattern of answers aloud and pick one or two to explore",
            ],
            explain: "The question must be answerable in a few words. Holding back Enter prevents early answers from influencing others. Waiting includes slower typists, the signal releases answers together, and describing the pattern aloud turns raw replies into something the whole group can use.",
          },
          check: [
            {
              type: "scenario",
              scenario: "During your online lesson, a learner posts a confident but wrong explanation of how a function returns a value. Three others reply with thumbs-up reactions and \"makes sense\". You are in the middle of explaining something else.",
              prompt: "What is the best response?",
              options: [
                "Stop immediately and say aloud that the explanation in the chat is wrong, then give the correct one",
                "Finish your sentence, then put up a small example that tests the idea and ask everyone to predict the result",
                "Leave it so as not to embarrass the learner, since the correct version is in your slides anyway",
                "Reply privately to the learner with a short explanation of why their idea is wrong and a link to the right slide",
              ],
              answer: 1,
              feedback: [
                "The correction reaches everyone, but bluntly labelling the learner's answer as wrong in front of the group may discourage them, and others, from posting again.",
                "Introduced as a useful idea from the chat, the misconception is tested in public without blaming its author, and the four learners who agreed get to see why it fails. Predicting first means they commit to an answer, so the correction is more likely to stick.",
                "At least four learners now hold the wrong idea, and it has the group's approval. Your slides will not shift it unless it is addressed directly.",
                "The author may be corrected, but the three who agreed are not, and they still believe the explanation the group endorsed.",
              ],
              explain: "A wrong idea that the group endorses in the chat needs a public correction. Testing it with an example corrects the group while protecting the learner who posted it.",
            },
            {
              type: "single",
              prompt: "What is the main purpose of asking learners to wait before pressing Enter in a chat waterfall?",
              options: [
                "To give the facilitator time to read the question again and prepare the next slide",
                "To make the chat look busier at one moment, which energises the group",
                "To stop early answers from influencing everyone else's",
                "To make it easier to see who answered first and who needs more time",
              ],
              answer: 2,
              feedback: [
                "The facilitator should be focused on the question, not on slides.",
                "A sudden flood of messages is a side effect, not the purpose.",
                "Correct. Without the wait, later answers tend to copy the first confident reply, and you lose evidence of what each person thinks.",
                "It does the opposite: answers arrive together, so speed no longer matters.",
              ],
              explain: "The waterfall gives you independent answers from everyone by preventing the first reply from anchoring the rest.",
            },
          ],
          takeaways: [
            "The chat lets most people answer at once; use specific all-response prompts and waterfalls, and agree another route for phone callers.",
            "Respond at planned points: describe the pattern, credit contributions and respond to reasoning.",
            "Chat volume and silence are not evidence of understanding; specific answers are.",
          ],
        },
        {
          id: "polls-reactions-annotation",
          title: "Polls, reactions and annotation",
          objectives: [
            "Write poll questions whose options reveal specific misunderstandings",
            "Choose between polls, reactions, annotation and shared documents for a given purpose",
            "Plan accessible alternatives and safeguards for annotation activities",
          ],
          body: `Chat collects words. Polls, reactions and annotation collect other kinds of evidence: a choice, a quick signal, a position on a diagram. Each fits a different purpose, and each can mislead you if you use it for the wrong one.

## Polls

A **poll** asks everyone the same question with fixed options and shows you the spread of answers at once. Polls are useful for:

- **diagnosing** before you teach: which misunderstanding does this group hold?
- **checking** at a key point: a single well-chosen question that tells you whether to move on (Dylan Wiliam calls these **hinge questions**);
- **collecting opinions or experiences**, where there is no right answer;
- **making decisions**: "Which example shall we work through?"

The value of a diagnostic poll depends on its wrong options. Build them from real misconceptions, so that each wrong choice tells you something specific. Decide whether to show results before discussion: showing them can anchor people on the majority view. Check what your platform records about who voted for what, and tell learners whether a poll is anonymous. For running a full cycle of vote, discussion and revote, see [Peer Instruction Techniques](#/course/peer-instruction-techniques).

## Reactions and agreed signals

Reactions (a raised hand, a thumbs-up, "slow down") and agreed chat signals ("type 1 if you've finished, 2 if you need two more minutes") are good for **quick logistics**: readiness, pace, volume. They are weak evidence of understanding. A thumbs-up is the online version of a nod.

## Annotation and shared spaces

**Annotation** lets learners draw, stamp or type on shared content. It shows *where* people think something is: the bug on a line of code, the step in a process that fails, a point on a graph. **Shared documents and whiteboards** let groups build something that everyone can see and that survives the session.

Two cautions. First, annotation and many whiteboard tools are hard or impossible to use with a screen reader or without a mouse, so always offer another route, such as typing the answer in the chat, and describe the results aloud. Second, anonymous drawing tools invite occasional misuse. Know how to clear annotations and switch participant annotation off, and prefer settings that show who made each mark where your platform offers them.

## Worked example: an economics tutorial

Dr Okafor teaches a first-year economics tutorial online for 45 students. The topic is the effect of a tax on a market.

1. **Diagnostic poll.** "After a tax on sellers, what happens to the price buyers pay?" Options: rises by the full tax; rises by part of the tax; stays the same; falls. Each wrong option matches a misconception she has seen in past exams. Results: most choose "rises by the full tax".
2. **She explains**, with a supply and demand diagram, why the price usually rises by only part of the tax.
3. **Annotation.** She shares a fresh diagram: "Put a stamp where you think the new equilibrium is." Most stamps cluster in the right place, and a small group stamps on the old supply curve, at the original equilibrium. She describes the pattern aloud, then explains why the new point must lie on both the demand curve and the new supply curve.
4. **Accessible route.** A student who uses a screen reader types "price up, quantity down" in the chat. Dr Okafor reads it out as one of the correct answers.
5. **Misuse.** Someone draws a doodle over the graph. She clears all annotations, says calmly that she will restart the activity, and has her co-host switch annotation to show names for the rest of the session.
6. **Check.** She ends with a hinge poll on a different tax. Most answers are now correct, so she moves on, and she notes the group who chose the old supply curve for the next tutorial.

## Misconception: "all thumbs-up means everyone understands"

Reactions show willingness to move on, politeness or a wish not to be the only one who is lost. Use them for pace and logistics. To check understanding, use a question whose answers differ depending on what people think.

## Common mistakes

- **Polls with an obvious answer.** Everyone gets them right, and you learn nothing.
- **Too many polls.** Each one costs time and attention. Use them at decision points.
- **Vague annotation instructions.** "Mark the graph" produces scribbles. Say exactly what to mark and with which stamp.
- **Forgetting the learners who cannot annotate.** Always state the alternative route.

## Where this applies

These tools work in large university classes, workplace webinars and school lessons alike. Choose by purpose: polls to diagnose and decide, reactions for pace, annotation for location, shared documents for anything that should last.`,
          keyTerms: [
            {
              term: "Poll",
              definition: "A question with fixed options that every participant answers, showing the spread of answers at once.",
            },
            {
              term: "Hinge question",
              definition: "A single, well-chosen diagnostic question, described by Dylan Wiliam, used at a key point to decide whether to move on.",
            },
            {
              term: "Annotation",
              definition: "Drawing, stamping or typing on top of shared content during a live session.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the purpose to the tool",
            prompt: "Match each facilitation purpose to the tool that fits it best.",
            pairs: [
              [
                "Find out, before explaining, which of three common misunderstandings the group holds",
                "A poll whose options are built from those misunderstandings",
              ],
              [
                "Check that everyone has finished a task before moving on",
                "A quick reaction or agreed chat signal",
              ],
              [
                "See where on a process diagram learners think the failure happens",
                "Annotation stamps on the shared diagram",
              ],
              ["Collect each learner's own wording of a definition", "A chat waterfall"],
              [
                "Let each small group build a list that everyone can review later",
                "A shared document with one section per group",
              ],
            ],
            explain: "Polls reveal which of several known ideas people hold. Reactions handle logistics. Annotation shows location. The chat collects people's own words, and shared documents hold products that need to last beyond the session.",
          },
          check: [
            {
              type: "scenario",
              scenario: "In a workplace training session for 30 staff, you ask everyone to stamp the step in a shared process diagram where they think most errors happen. Within seconds, someone draws large scribbles across the diagram, and a few people start adding more.",
              prompt: "What is the best response?",
              options: [
                "Ask the person who drew the scribbles to identify themselves before the activity continues",
                "Ignore the scribbles and carry on with the activity, so as not to give the person the attention they want",
                "Stop the activity, give the whole group a firm warning about professional behaviour, and move on to the next topic instead",
                "Calmly clear the annotations, have the producer restrict them, restate the instruction and offer the chat instead",
              ],
              answer: 3,
              feedback: [
                "Nobody is likely to own up, and the demand puts the whole group on the spot. The diagram stays unusable while you wait.",
                "The diagram is now unreadable, so the activity has already failed. Others may take the lack of response as permission to add more.",
                "Staff who were taking part lose the activity, and a public warning to everyone for one person's behaviour tends to sour the mood without preventing a repeat.",
                "The activity is rescued with minimal drama. Restricting or naming annotations removes the anonymity that made scribbling easy, and the precise instruction plus the chat route lets everyone, including those who cannot annotate, take part.",
              ],
              explain: "Know how to clear and restrict annotation before you use it. A calm reset, a tighter setting and a precise instruction usually end misuse and save the activity.",
            },
            {
              type: "single",
              prompt: "Why should the wrong options in a diagnostic poll be built from known misconceptions?",
              options: [
                "So that each wrong choice shows which misunderstanding a learner holds",
                "So that fewer learners get it right and the discussion afterwards lasts longer",
                "So that the correct answer stands out more clearly to learners who have understood",
                "So that the poll is harder and stronger learners are properly challenged",
              ],
              answer: 0,
              feedback: [
                "Correct. If one choice stands for \"thinks the full tax is passed on\", the number of people who pick it tells you what to address next.",
                "The aim is information about thinking, not a particular score or discussion length.",
                "Misconception-based options are designed to be tempting, so the correct answer does not stand out.",
                "Difficulty is a side effect. The aim is diagnosis, not challenge for its own sake.",
              ],
              explain: "Diagnostic polls work when each option corresponds to a specific idea, so the results tell you what to teach next.",
            },
          ],
          takeaways: [
            "Build poll options from real misconceptions so that results tell you what to teach next.",
            "Use reactions for pace and logistics, not as evidence of understanding.",
            "Annotation shows location; always offer an accessible alternative and know how to clear and restrict it.",
          ],
        },
        {
          id: "cameras-and-inclusive-communication",
          title: "Cameras-optional norms and inclusive communication online",
          objectives: [
            "Explain common reasons learners keep cameras off and set a cameras-optional norm",
            "Treat chat and voice as equally valid ways to contribute",
            "Apply online practices for names, optional pronouns, plain language and turn-taking",
          ],
          body: `How you set expectations at the start of an online session decides who feels able to take part. Two areas matter most: cameras, and the everyday details of communication online, such as names, turn-taking and the weight you give to chat. (For inclusive communication in general, see [Inclusive Group Learning](#/course/inclusive-group-learning). This lesson covers what changes online.)

## Why cameras-optional

People keep cameras off for many reasons, and you will rarely know which:

- a weak or expensive connection;
- a shared room, a bedroom or a home they would rather not show;
- children, relatives or colleagues in the background;
- disability, illness or fatigue, including the strain of self-view;
- cultural or religious reasons;
- safety, for example not wanting their location to be identifiable.

You do not need to know the reason. A **cameras-optional norm** says, out loud and in writing, that cameras are welcome and optional, and that participation is shown in other ways: chat, polls, voice, shared documents. You can still invite cameras for a specific activity, such as speaking practice, as long as declining is genuinely fine and nobody has to explain.

## Chat and voice are both valid

State that contributions in the chat count as much as spoken ones, then show it. Read chat contributions out, credit their authors as you would a speaker, and build discussion from them. Some people think better in writing; some are using a second language; some cannot speak freely at home.

## Names, pronouns and turn-taking

- **Names.** Invite people to set their display name to what they want to be called, and tell them how, or let the producer help. If you are unsure how to say a name, ask once and practise.
- **Pronouns.** Adding pronouns to a display name is optional. You can mention that people may do so, and add yours if you wish, but never require it or go round the group asking.
- **Plain language.** Avoid idioms and sarcasm, define terms, speak at a steady pace, and put key instructions in writing. This helps language learners, captions and everyone who is tired.
- **Turn-taking.** Use a raise-hand queue and say who comes next: "Ana, then Wei." Warn before calling on someone ("In a minute I'll ask two people to share"), and always allow a pass.

## Worked example: an adult-education language and digital-skills course

Hamid teaches an evening course in workplace English and digital skills for adults who have recently moved to the country. Learners join on phones and laptops; some share a room with family.

In the first session he asks everyone to switch cameras on "so we can get to know each other". Several people join late with cameras off, three leave early, and two do not come back.

In the second session he starts differently:

1. **He states the norm**: "Cameras are welcome and optional. You can take part by speaking, by writing in the chat or with the poll buttons. All of these count."
2. **He invites names**: "Please change your display name to the name you'd like us to use. My colleague can help if you're not sure how." He asks two learners how to say their names and repeats them.
3. **He mentions pronouns once**: "If you like, you can add your pronouns after your name. It's completely up to you."
4. **He speaks plainly**: instead of "let's get the ball rolling", he says "let's start", and he types each task into the chat as he says it.
5. **Speaking practice uses audio only**, in pairs, so learners practise talking without being watched.

Over the next weeks attendance holds steady. One learner sends a private message to say she shares a room with her children and had nearly stopped coming.

## Misconception: "requiring cameras builds accountability"

Compulsory cameras make attendance visible, not learning. They can push away exactly the people who most need the course, and they shift attention to faces rather than work. Accountability online comes from tasks with visible products: chat answers, poll responses and breakout outputs.

## Common mistakes

- **Asking people to justify camera-off.** Even a friendly "is your camera broken?" puts people on the spot.
- **Crediting only speakers.** If spoken ideas get names and chat ideas do not, learners soon learn which counts.
- **A compulsory pronoun round.** Well meant, but it can pressure people to disclose more than they want to.
- **Calling on people without warning.** Online, unmuting and gathering thoughts takes longer. Give notice and a way to pass.

## Where this applies

These norms belong at the start of every online course: in adult education, in workplace training, in university tutorials and in volunteer communities. State them in the first minutes and repeat them when new people join.`,
          keyTerms: [
            {
              term: "Cameras-optional norm",
              definition: "An explicit agreement that cameras are welcome but not required, and that participation is shown in other ways.",
            },
            {
              term: "Display name",
              definition: "The name shown on a participant's video tile and messages, which they can usually change to the name they want to be called.",
            },
            {
              term: "Raise-hand queue",
              definition: "An ordered list of people who have used the raise-hand feature, used to manage turns fairly.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write your opening norms",
            prompt: `Write the exact words you will use in the first three minutes of your next online session to set communication norms. Then plan one activity that applies them.

1. Write your opening statement, covering cameras, chat and voice, display names, optional pronouns, captions and how turns will work.
2. Explain one choice in your wording and why you made it for this particular group.
3. Describe one activity in the session where you will credit chat contributions as fully as spoken ones, and how.
4. Name one situation in which you might invite cameras on, and say how you will make declining genuinely comfortable.`,
            guidance: `**What a strong answer contains**

- An opening statement in plain, friendly language that a tired learner using a second language could follow.
- All six elements: cameras optional, chat and voice both valid, display names, optional pronouns, captions, and turn-taking.
- A wording choice explained with reference to the specific group.
- A concrete plan for crediting chat, such as reading out named chat answers and building on them.
- An invitation to use cameras that has a clear purpose and a no-questions-asked way to decline.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | All six elements in plain words; a justified wording choice; a concrete plan for crediting chat; a purposeful, optional camera invitation |
| Developing | Some elements missing, wording that pressures people (for example "please turn your camera on unless you can't"), or a general intention to "value the chat" |
| Not yet | No statement written, or norms that require cameras or pronouns |

**Sample answer outline (a volunteer training call for a food bank)**

- Opening: "Welcome. Cameras are welcome and completely optional. You can speak, type in the chat or use the reactions, and all of those count. Please set your name to what you'd like us to call you; Jo can help. You're welcome to add pronouns if you want to. Captions are on; you can turn them on from your own controls too. If you want to speak, raise your hand and I'll say who's next."
- Wording choice: "completely optional" rather than "optional if you need to", because several volunteers join from work breaks.
- Crediting chat: after the scenario discussion, I read out three chat answers with names and ask the group which they would try first.
- Camera invitation: for a two-minute role-play of greeting a visitor, cameras on if you like; audio-only is equally fine, and I won't ask why.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "Early in a workplace training session, a participant with their camera on says aloud to another participant: \"Why's your camera off? Are you even there?\" The person with the camera off says nothing.",
              prompt: "What is the best response?",
              options: [
                "Restate lightly that cameras are optional, then invite everyone to answer the next question so that nobody is singled out",
                "Ask the person with the camera off, in front of the group, whether everything is all right with their camera or connection",
                "Say nothing and carry straight on, to avoid turning one comment into a bigger issue",
                "Ask everyone to turn cameras on for a moment, then let people switch them off again afterwards",
              ],
              answer: 0,
              feedback: [
                "This restates the norm (chat and voice both count) without blaming anyone and moves straight to an activity in which the camera-off participant can take part on equal terms, by chat or voice. The first speaker learns the norm, and the group sees that it holds.",
                "This keeps the spotlight on the person with the camera off and implies they need to explain, which is what the cameras-optional norm is meant to avoid.",
                "The silent participant now feels singled out with no support, and others may conclude that cameras are expected after all.",
                "This overturns the norm under social pressure. People who had reasons for keeping cameras off are forced to choose between exposure and appearing uncooperative.",
              ],
              explain: "When someone challenges a norm, restate it lightly and move to an activity that shows it in action, without putting anyone on the spot.",
            },
            {
              type: "single",
              prompt: "Which approach to pronouns in an online session is most inclusive?",
              options: [
                "Add pronouns to everyone's display name yourself as the host before the session starts",
                "Never mention pronouns, so that nobody in the group feels uncomfortable or put on the spot",
                "Ask each person to state their pronouns during the introductions round",
                "Say people may add pronouns to their display name if they wish",
              ],
              answer: 3,
              feedback: [
                "Assigning pronouns to people is a serious error. Only individuals can say what theirs are.",
                "Saying nothing leaves people unsure whether sharing pronouns is welcome.",
                "A compulsory round can pressure people to disclose more than they want to in front of a group.",
                "Correct. People who want to share pronouns can, and nobody is pressured to disclose.",
              ],
              explain: "Make sharing pronouns possible and optional; never require or assume.",
            },
          ],
          takeaways: [
            "State a cameras-optional norm and never ask people to justify camera-off.",
            "Treat chat and voice as equally valid, and show it by crediting chat contributions.",
            "Invite display names, keep pronouns optional, speak plainly and manage turns with warning and a pass.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "You teach a live online statistics class of 50. You want to know whether students understand the difference between the mean and the median before you move on. So far, they have mostly sent thumbs-up reactions when you asked whether things were clear.",
            prompt: "What should you do next?",
            options: [
              "Run a poll on data with an outlier, using options built from common mix-ups",
              "Ask, \"Does anyone have any questions about mean and median?\" and wait a full minute for replies in chat",
              "Move on, since the thumbs-up reactions suggest that the class is ready for the next topic",
              "Ask everyone to give a thumbs-up if they understand and a thumbs-down if they do not, then count them up",
            ],
            answer: 0,
            feedback: [
              "Every student commits to an answer, and each wrong option tells you which confusion they hold. You decide whether to move on based on evidence rather than politeness.",
              "Few people ask questions in front of 50 peers, so silence tells you very little.",
              "You may build the next topic on a misunderstanding that a single question would have exposed.",
              "This is the same weak signal again. Students who are unsure tend to choose thumbs-up rather than be the only one who is lost.",
            ],
            explain: "Reactions show willingness to move on, not understanding. A diagnostic poll with misconception-based options gives you real evidence.",
          },
          {
            type: "scenario",
            scenario: "During a chat waterfall in a bootcamp lesson, answers arrive split three ways. One learner who often struggles has typed an answer that shows a common misconception.",
            prompt: "What is the most helpful way to use the answers?",
            options: [
              "Skip the discussion, give the correct answer with a full worked solution on screen, and move on to the next problem",
              "Read out only the correct answers and praise their authors, so that everyone hears good reasoning",
              "Name the learner and walk the group through why their answer is wrong, step by step",
              "Describe the spread, call one answer a common idea, and let its author explain or pass",
            ],
            answer: 3,
            feedback: [
              "A split is useful information, not a failure. Giving the answer without exploring the reasoning leaves misconceptions in place.",
              "Learners with wrong answers get no help, and the misconception stays hidden. The group learns that only right answers are worth reading out.",
              "Publicly naming a struggling learner's wrong answer is likely to make them stop posting, and you lose your best evidence of what they think.",
              "The misconception is aired as a useful idea, not a personal failure, and the learner chooses whether to speak or let you explain it. Others who share the idea but answered differently also benefit from seeing why it does not work.",
            ],
            explain: "A spread of chat answers is evidence to work with. Treat a wrong answer as a common way of thinking and let its author choose how to take part.",
          },
          {
            type: "multi",
            prompt: "Which of these are sound reasons to make cameras optional in an online session? Select all that apply.",
            options: [
              "Some learners share their space with others or would rather not show their home",
              "Facilitators can tell more reliably who is paying attention when fewer cameras are on",
              "Some learners have weak or expensive connections",
              "Learners with cameras off always learn more",
            ],
            answers: [0, 2],
            feedback: [
              "Yes. Privacy at home is a common and legitimate concern.",
              "No. Cameras, on or off, are not reliable evidence of attention. Cameras-optional is about access and comfort, not about monitoring.",
              "Yes. Video is usually the heaviest part of a call.",
              "No. There is no evidence for this claim. Cameras-optional is about access and comfort, not a promise of better learning.",
            ],
            explain: "Cameras-optional norms remove barriers of bandwidth and privacy, and reduce self-view fatigue. They are about access and comfort, not a claim that camera-off learning is better or easier to monitor.",
          },
          {
            type: "single",
            prompt: "Which tool is best suited to finding out where on a diagram of a network learners think a fault is?",
            options: [
              "Annotation stamps on the shared diagram, with a chat alternative",
              "An open question in the chat asking learners for their thoughts on the fault",
              "A poll asking whether the fault is visible on the diagram",
              "A thumbs-up reaction from those who can see where the fault is",
            ],
            answer: 0,
            feedback: [
              "Correct. Annotation shows location directly, and the chat route keeps it accessible for those who cannot annotate.",
              "Open thoughts may be useful, but describing a location in words is slower and less precise than stamping it.",
              "A yes or no poll says nothing about location.",
              "A reaction shows that someone thinks they can see it, not where they think it is.",
            ],
            explain: "Match the tool to the evidence you need: annotation for location, polls for choices, chat for wording.",
          },
          {
            type: "fill",
            prompt: "A technique in which everyone types an answer in the chat but waits for a signal before pressing Enter is called a chat ____.",
            accept: ["waterfall", "chat waterfall"],
            explain: "The chat waterfall prevents early answers from anchoring everyone else, so you get an independent answer from each learner.",
          },
          {
            type: "short",
            prompt: "Describe two specific ways a facilitator can show that chat contributions count as much as spoken ones.",
            modelAnswer: "First, read out chat contributions with the author's name, just as you would credit someone who spoke, and respond to the reasoning in them. Second, build the discussion from chat answers, for example by picking two contrasting chat answers and inviting the group to compare them, or by using a chat answer as the example you work through next. Saying that chat counts is not enough on its own; learners judge by what you actually credit.",
            keyPoints: [
              "Read out and credit chat contributions by name, as for spoken ones",
              "Use chat answers as the basis for discussion or examples",
              "Actions matter more than a statement that chat counts",
            ],
          },
        ],
      },
    },
    {
      id: "discussion-and-breakout-rooms",
      title: "Discussion and breakout rooms",
      summary: "Facilitating whole-group discussion online, designing breakout rooms with visible instructions, roles, time signals and products, and running and debriefing them live, including a facilitation simulation.",
      lessons: [
        {
          id: "whole-group-discussion-online",
          title: "Whole-group discussion online",
          objectives: [
            "Explain why open-floor discussion tends to fail online",
            "Use think, type, talk and warm calling with notice to widen participation",
            "Respond to dominant speakers and silence in a live online discussion",
          ],
          body: `In a room, discussion runs on signals you barely notice: someone draws breath, leans forward or catches your eye. Online, those signals mostly disappear. Audio delays make people talk over each other, so many wait to be sure nobody else is about to speak. Unmuting takes a moment. Faces are small or absent. The result is familiar: long silences broken by the same two or three voices.

## Why the open floor fails

"Does anyone want to say anything?" invites whoever is most confident, has the best connection and is least worried about interrupting. Everyone else waits, and the longer they wait, the harder it becomes to jump in. Online discussion needs more structure than discussion in a room, not less.

## Techniques that widen participation

- **Think, type, talk.** Pose the question, give silent thinking time, ask everyone to type a first answer in the chat (or run a waterfall), and only then invite a few people to speak. Everyone has something to say before anyone says it.
- **Warm calling with notice.** "In a minute, I'll ask Chloe and Dev to say a bit more about their chat answers. If you'd rather pass, just type 'pass'." People can prepare, and nobody is ambushed.
- **Say who is next.** "Leah, then Mo, then Kai." This removes the overlap problem and shows fairness.
- **Wait longer and say so.** "I'm going to wait twenty seconds before I take answers. Take your time." Online silence feels longer than it is, but people need it.
- **Connect learners to each other.** "Mo, how does that compare with what Leah wrote?" Discussion grows when learners respond to each other, not only to you.
- **Use reactions for agreement**, so audio stays clear for new points.
- **Summarise often**, so people who drift or drop out can rejoin the thread.

## Dominant voices and silence

When one person dominates, thank them, summarise their point briefly and redirect: "Let's hear from people who haven't spoken yet. I'll come back to you." A structural rule helps too: "Everyone contributes once before anyone speaks twice." Speak to a persistent dominator privately afterwards if needed.

When there is silence, check the question before blaming the group. Is it answerable? Is it clear what kind of answer you want? Silence after a vague question is information about the question.

## Worked example: a school history lesson online

Ms Chen teaches a class of 24 pupils aged 14 to 15. Her school runs some lessons online, following its policy for online teaching. She asks, "Was the Industrial Revolution good for workers?" Two pupils unmute and debate for five minutes. Nobody else speaks, and the chat fills with off-topic messages.

The next week she restructures the same kind of discussion.

1. **She narrows the question**: "Give one piece of evidence that the Industrial Revolution made workers' lives better or worse. Start your answer with 'Better:' or 'Worse:'."
2. **She gives thinking time**, then runs a chat waterfall.
3. **She describes the pattern**: "Fourteen 'worse', ten 'better'. Lots of you mention wages; nobody has mentioned children yet."
4. **She warns, then invites**: "I'll ask Amara and Josh to expand. Amara has a 'better' point about wages, Josh a 'worse' point about hours. You can pass by typing 'pass'."
5. **She connects**: "Josh, does Amara's point about wages change your view?"
6. **She closes with a summary** and a second waterfall: "Has your view changed? Type 'same' or 'changed' and one reason."

Most of the class contributes in writing, six pupils speak, and the debate between the original two voices becomes one thread among many.

## Misconception: "online discussion works best as an open floor"

An open floor feels democratic, but online it rewards confidence and a good connection. Structure is what makes participation possible for everyone else.

## Common mistakes

- **Answering your own question** after three seconds of silence.
- **Evaluating each answer** with "good" or "not quite" and moving to the next person, which turns a discussion into a quiz.
- **Talking while people are unmuting**, which forces them to start again.
- **Using whole-group discussion when you need many voices.** If everyone should talk, use breakout rooms. With under-18s, do so only if an approved adult can supervise every room (Module 6).

## Where this applies

These techniques work in school lessons, university seminars, workplace team discussions and community meetings. Plan the structure of each discussion in your run sheet, including who you will warm call and what they will be asked.`,
          keyTerms: [
            {
              term: "Think, type, talk",
              definition: "A sequence in which learners think silently, type a first answer, and only then are some invited to speak.",
            },
            {
              term: "Warm calling",
              definition: "Inviting a named person to speak with advance notice and a clear option to pass.",
            },
            {
              term: "Open floor",
              definition: "Unstructured discussion in which anyone may speak when they choose, which online tends to favour the most confident.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Opens up or closes down?",
            prompt: "Sort each facilitator move by its likely effect on participation in an online discussion.",
            categories: ["Opens up discussion", "Closes it down"],
            items: [
              {
                text: "Asking everyone to type a first thought before anyone speaks",
                category: "Opens up discussion",
              },
              {
                text: "Saying \"In a minute I'll ask two people to expand on their chat answers\"",
                category: "Opens up discussion",
              },
              {
                text: "Answering your own question after three seconds of silence",
                category: "Closes it down",
              },
              {
                text: "Asking \"Does anyone want to say anything?\" and waiting",
                category: "Closes it down",
              },
              {
                text: "Asking a learner how their idea compares with another learner's chat answer",
                category: "Opens up discussion",
              },
              {
                text: "Responding to each answer with \"good\" or \"not quite\" and moving on",
                category: "Closes it down",
              },
              {
                text: "Telling the group you will wait twenty seconds before taking answers",
                category: "Opens up discussion",
              },
              {
                text: "Letting the first speaker talk for several minutes because their point is interesting",
                category: "Closes it down",
              },
            ],
            explain: "Moves that give thinking time, notice and connections between learners widen participation. Moves that reward speed, turn discussion into evaluation or let one voice set the frame narrow it, even when they are well meant.",
          },
          check: [
            {
              type: "scenario",
              scenario: "In an online university seminar of 18 students, one student unmutes after every question and speaks at length. Others have started typing \"agree\" in the chat rather than speaking.",
              prompt: "What is the best response during the session?",
              options: [
                "Mute the student using your host controls the next time they start a long answer",
                "Thank the student, then run think, type, talk with everyone once before anyone twice",
                "Let it continue, since at least someone is engaging with the reading and the others can learn from listening",
                "Ask the rest of the group directly why they are not speaking, and wait for someone to answer",
              ],
              answer: 1,
              feedback: [
                "Muting someone mid-sentence is humiliating in front of peers and is likely to make others more cautious, not less. Keep host controls for disruption, not for managing enthusiasm.",
                "Thanking the student, and perhaps summarising their point in a sentence, acknowledges them without shame, and the new rule applies to everyone, so nobody is singled out. The think, type, talk round gives the quieter students a structured way in, and their chat answers provide material for the next speakers.",
                "The discussion becomes a monologue. The others are learning that their role is to agree, and their thinking stays invisible.",
                "Putting the whole group on the spot rarely produces honest answers and adds pressure without giving anyone an easier way to contribute.",
              ],
              explain: "Redirect a dominant speaker respectfully, then change the structure so that participation no longer depends on who unmutes first.",
            },
            {
              type: "single",
              prompt: "What is the main advantage of asking learners to type before you invite anyone to speak?",
              options: [
                "It saves time, because most people can type an answer faster than they can say it",
                "It means the facilitator never has to call on anyone by name",
                "It lets you skip the spoken discussion and move on to the next topic sooner",
                "Everyone forms an answer before the first speaker can set the frame",
              ],
              answer: 3,
              feedback: [
                "Typing is usually slower than speaking. The benefit is independent thinking, not speed.",
                "Typed answers make warm calling easier and fairer; they do not replace it.",
                "The typed round prepares for spoken discussion rather than replacing it.",
                "Correct. Committing to an answer first means more people have something to contribute, and you can see the range of views before choosing who to invite.",
              ],
              explain: "Think, type, talk gives everyone an answer before anyone speaks, which widens participation and reduces anchoring on the first voice.",
            },
          ],
          takeaways: [
            "Online open-floor discussion favours the most confident; add structure.",
            "Think, type, talk and warm calling with notice give everyone a way in.",
            "Redirect dominant voices respectfully and treat silence as information about the question.",
          ],
        },
        {
          id: "designing-breakout-rooms",
          title: "Designing breakout rooms",
          objectives: [
            "Write breakout instructions that include a task, roles, a time signal and a product",
            "Choose group size and allocation method for a given purpose",
            "Plan accessibility and visibility of instructions inside rooms",
          ],
          body: `Breakout rooms are where many learners actually talk in an online session. They can also be where sessions quietly fall apart: groups arrive in a room, look at each other and ask, "So what are we meant to be doing?" Almost every breakout failure traces back to the design, not the learners.

## Start with purpose

Ask what groups will do in a room that they cannot do in the main session. Good reasons include practising a skill with feedback, discussing something that needs many voices, solving a problem together, or giving quieter learners a smaller audience. "To break things up" is not enough on its own.

## The five parts of a breakout design

| Part | What to decide | Example |
|---|---|---|
| Task | A specific question or problem, with a clear first step | "Read case B. Decide which of the three responses you would choose, and why." |
| Roles | Who does what, rotating if the activity repeats | Speaker, listener, observer; or facilitator, scribe, reporter |
| Time and signal | How long, and what warnings you will send | Twelve minutes; a broadcast message at halfway and one minute before closing |
| Product | What each group brings back | One decision and one reason, written in the group's section of a shared document |
| Visible instructions | Where the instructions live while people are in rooms | At the top of the shared document, which everyone opens before the rooms open |

**Instructions must stay visible.** Spoken instructions vanish the moment rooms open. Broadcast messages appear briefly. On some platforms, learners in rooms cannot see the main chat or the shared screen. Check what your platform does, and put instructions somewhere every group can return to, such as the top of a shared document.

## Group size and allocation

Pairs and threes give everyone more talking time and suit practice. Somewhat larger groups bring more perspectives but make it easier for one person to stay silent. Choose by purpose.

- **Random allocation** mixes people quickly and is fine for low-stakes tasks.
- **Pre-assigned groups** let you plan mixes, keep a learner with their sign language interpreter or language partner, and avoid leaving someone alone with people who have excluded them before.
- **Self-selected rooms** suit choice between topics.

With under-18s, plan no more rooms than you have approved adults to supervise, and never leave one adult alone with one child (Module 6).

Check accessibility inside rooms: captions may need switching on in each room, and an interpreter must be placed in the same room as the person they work with.

## Worked example: practising feedback conversations

Lucia trains new line managers in giving feedback. Her first online attempt was "Go into your rooms and practise giving feedback." After ten minutes, most groups returned having chatted about their teams. One said, "We weren't sure who should go first."

Her redesign:

1. **Task**: each room gets a written scenario about a team member who keeps missing deadlines, and a feedback structure to try.
2. **Roles**: in threes, one person gives feedback, one receives it, one observes using a three-question checklist. Roles rotate every six minutes.
3. **Time and signal**: twenty-two minutes in total: two to settle and read, three turns of six, and two to write. Her producer broadcasts "Swap roles now" at eight and fourteen minutes, and "Two minutes left: write your phrase" at twenty.
4. **Product**: each room writes one phrase that worked well in its section of a shared document.
5. **Visible instructions**: everything is at the top of the document. Lucia reads it aloud while it is on screen, then asks everyone to type 1 in the chat once they know their first role.

Each group returns with one tested phrase, and together these become the basis of the debrief.

## Misconception: "breakout rooms automatically increase participation"

Small rooms make participation possible, not certain. Without a task, roles and a product, a room can be as silent as the main session, and you cannot see the silence. Design is what turns opportunity into participation.

## Common mistakes

- **Instructions spoken only once**, before the rooms open.
- **No product**, so groups do not know when they are done and you have nothing to debrief.
- **Times that ignore transitions.** Moving into rooms and settling takes time; very short rounds leave almost no working time.
- **Closing rooms without warning**, cutting people off mid-sentence.

## Where this applies

These principles apply to workplace training, bootcamps, university seminars and volunteer sessions. Write your breakout instructions in full in your run sheet before the session, and test them on a colleague who has not seen the plan.`,
          keyTerms: [
            {
              term: "Breakout room",
              definition: "A separate small-group space within an online meeting, opened and closed by a host or co-host.",
            },
            {
              term: "Broadcast message",
              definition: "A short message sent from the main session to all breakout rooms at once.",
            },
            {
              term: "Breakout product",
              definition: "The specific output a group brings back from a breakout room, such as a decision written in a shared document.",
            },
          ],
          exercise: {
            type: "order",
            title: "Launch and close a breakout round",
            prompt: "Put these steps for running a breakout round in the order you would carry them out.",
            items: [
              "Before the session, write the task, roles, timing and product at the top of a shared document",
              "In the main room, read the written instructions aloud while they are on screen",
              "Post the link, ask everyone to open the document, and have them signal that they know their first step",
              "Open the rooms",
              "Visit rooms briefly, announcing yourself as you arrive",
              "Broadcast a warning before the rooms close",
              "Close the rooms and begin the debrief from the groups' products",
            ],
            explain: "Written instructions come first, so the spoken version matches them. A quick check before opening the rooms catches confusion while everyone is still together. The link goes out, and is opened, before the rooms open, because main-room chat may not reach people inside them. Visits happen while groups work, the warning comes before closing, and the debrief builds on the products.",
          },
          check: [
            {
              type: "scenario",
              scenario: "In a volunteer training session, you said: \"Go and discuss the case study in your groups for ten minutes.\" When the rooms close, three of five groups have nothing to report, and one says they spent the first five minutes working out what to do.",
              prompt: "What is the most important change to make next time?",
              options: [
                "Make the groups larger so that each one includes at least one confident volunteer to lead it",
                "Put a specific task, roles, a time and a product in a shared document, so that groups can start at once",
                "Give the groups twenty minutes instead of ten and send a two-minute warning before closing the rooms",
                "Visit every room in the first minute and explain the task again to each group in person, in much more detail",
              ],
              answer: 1,
              feedback: [
                "Larger groups make it easier for people to stay silent, and depending on a confident volunteer does not fix the unclear task.",
                "This addresses the cause: the groups did not know what to do or what to bring back. With written, visible instructions, read aloud and opened by everyone before the rooms open, and a clear product, groups can start immediately and come back with something to debrief.",
                "More time with an unclear task produces a longer unclear discussion. Groups may still return with nothing.",
                "Visiting every room takes most of the time, and groups wait for you instead of starting. Clear instructions before the rooms open are far more efficient.",
              ],
              explain: "Most breakout failures are design failures. A specific task, roles, a time signal, a product and instructions that stay visible fix most of them.",
            },
            {
              type: "single",
              prompt: "Which breakout instruction is best?",
              options: [
                "\"In threes: pick response 1, 2 or 3 for case B; write it and one reason in your section of the doc. Twelve minutes, warning at ten.\"",
                "\"Talk about the cases together and be ready to share anything interesting you notice when we come back.\"",
                "\"Spend some time on the case study in your groups; we'll come back when everyone seems to have finished.\"",
                "\"Discuss case B in your groups, see what you think, and agree on your favourite response before we return.\"",
              ],
              answer: 0,
              feedback: [
                "Correct. It names group size, task, product, location of the product, time and signal.",
                "\"Anything interesting\" is vague, and \"the cases\" does not say which one or what to do with it.",
                "With no fixed time, you cannot see when groups are finished from the main room, and fast groups wait while slow groups are cut off.",
                "There is no time limit and nowhere to record the choice or a reason, so groups do not know when they are done or how their work will be shared.",
              ],
              explain: "Strong instructions name the task, product, time and signal, and say where the product goes.",
            },
          ],
          takeaways: [
            "Design every breakout with a task, roles, a time signal, a product and instructions that stay visible.",
            "Choose group size and allocation for the purpose, and plan captions and interpreters inside rooms.",
            "Breakout rooms make participation possible; design makes it happen.",
          ],
        },
        {
          id: "running-and-debriefing-breakouts",
          title: "Running and debriefing breakout rooms",
          objectives: [
            "Monitor breakout rooms through visits and shared documents without taking over",
            "Respond to common problems inside rooms, such as silence, dropped members and early finishers",
            "Debrief breakout products efficiently without a round-robin of every group",
          ],
          body: `Once the rooms open, the main session goes quiet and it is tempting to relax. This is when facilitation matters most, because you can no longer see most of what is happening. You need a plan for watching, for helping, and for bringing the work back together.

## Watching without hovering

- **Use the shared document as a window.** If each group writes in its own section, you can see which groups are making progress without entering any room. An empty section after several minutes is a signal worth checking.
- **Split the visits.** Facilitator and producer can each take half the rooms. With under-18s, visits are not enough: every room needs adult supervision, and no adult should be alone in a room with one child (Module 6).
- **Announce yourself.** "Hi, it's Ravi, just listening in. Carry on." Arriving silently with your camera off can feel like surveillance.
- **Listen before speaking.** Ask a question that moves the group on rather than solving the task for them.
- **Know how learners ask for help.** Many platforms have a help-request button; otherwise agree a signal that works outside the room, such as typing HELP in the group's section of the shared document. Main chat may not be visible from a room. Check who receives help requests, as on some platforms only the host does.

## Common problems inside rooms

| What you see | Likely cause | Response |
|---|---|---|
| A room's section is empty and the room is silent | Confusion, a technical problem or awkwardness | Visit, ask a starter question taken from the task, and check everyone can open the document |
| Someone is alone because the others dropped out | Connection problems | Move them to another room, and have the producer re-send links to those who dropped |
| A group finishes early | The task was easier for them | Point them to an extension question at the bottom of the document |
| A group is still arguing about the first step | The task is unclear to them | Clarify briefly, then leave |

## Debriefing without a round-robin

A **round-robin** report, in which every group says everything it discussed, is slow and repetitive. By the fourth group, most people have stopped listening. Better options:

- **Scan, then pick.** Read the products in the shared document, choose two that contrast, and invite those groups to explain.
- **Only new points.** "Each group, add one point that nobody else has made."
- **A gallery.** Give everyone two minutes to read all the sections and react to one idea in another group's section.
- **A closing waterfall**: "One thing you'll do differently, in the chat, on my signal."

Then connect the products to the session's purpose, so the breakout feels like part of the learning rather than a detour.

## Worked example: pair debugging at a bootcamp

Ravi runs a live debugging session for 24 bootcamp learners, with a teaching assistant, Noor, as producer. Learners work in threes (driver, navigator, note-taker) on a program with a hidden bug. Each room has a section in a shared document for hypotheses and tests.

1. **Minute 4.** Ravi scans the document. Room 5 is empty. He visits: the driver cannot share their screen. Ravi suggests the navigator becomes driver and messages Noor on the backchannel to follow up later.
2. **Minute 7.** Noor reports that the other two people in room 2 have dropped. She moves the remaining learner into room 3 and re-sends the link to the two who dropped.
3. **Minute 12.** Rooms 1 and 4 have found the bug. Ravi points them to the extension question: "Write a test that would have caught this."
4. **Minute 15.** Noor broadcasts a one-minute warning, then closes the rooms.
5. **Debrief.** Ravi has already scanned the document. He picks two rooms that found the bug by different routes, one by printing values and one by reading the error message carefully, and asks each to explain in a minute. He closes with a waterfall: "The first thing you'll check next time you see this error."

The debrief takes eight minutes, and every room's work is visible in the document afterwards.

## Misconception: "visiting a room means checking up on people"

With adult learners, visits are for support and for evidence, not supervision. If you announce yourself, ask useful questions and leave, learners usually welcome them. If you take over the task, the group stops thinking and waits for you.

## Common mistakes

- **Taking over a room** to fix the problem yourself.
- **Round-robin reporting** that overruns and bores everyone.
- **Losing the products** because they were only spoken in the room.
- **Forgetting dropped learners**, who return to find their group gone.

## Where this applies

This applies wherever groups work out of sight: bootcamp pair programming, university problem classes, workplace case discussions and volunteer training. The module assessment follows one session through these decisions as they unfold.`,
          keyTerms: [
            {
              term: "Round-robin report",
              definition: "A debrief in which each group in turn reports everything it discussed, which is often slow and repetitive.",
            },
            {
              term: "Extension question",
              definition: "An additional task for groups that finish early, placed where they can find it without asking.",
            },
            {
              term: "Help request",
              definition: "A way for a breakout group to call the facilitator, such as a platform button or HELP typed in the shared document.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Debrief a breakout round",
            prompt: `Think about a breakout round you have run or taken part in. If you have none, use the volunteer-training case from this module's first knowledge check, in which groups returned with nothing to report.

1. Describe what happened in three phases: before the rooms opened, while they were open, and in the debrief.
2. For each phase, identify one decision that helped and one that hindered, and explain the effect on learners.
3. Rewrite the breakout instructions so they include a task, roles, a time signal and a product.
4. Plan the debrief: which technique you would use instead of a round-robin, and how you would connect the products to the session's purpose.
5. Name one problem you would watch for in the rooms and your planned response.`,
            guidance: `**What a strong answer contains**

- A specific account of a real or given breakout round, separated into three phases.
- Causes linked to effects ("because the task was only spoken, the group spent five minutes deciding what to do").
- Rewritten instructions that a stranger could follow without asking a question.
- A debrief technique matched to the products the groups will create, with a plan for connecting them to the purpose.
- A realistic in-room problem (silence, a dropped member, an early finish) with a concrete response.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | All three phases analysed with cause and effect; instructions complete and clear; a debrief technique suited to the products; a realistic problem with a specific response |
| Developing | Analysis lists events without causes, instructions are missing a product or time signal, or the debrief is "groups report back" |
| Not yet | No specific breakout described, or instructions remain vague |

**Sample answer outline (a community mental-health awareness training round)**

- Before: instructions were spoken once (hindered); rooms were pre-assigned to mix roles (helped).
- During: nobody visited room 3, which was silent for eight minutes (hindered); the producer re-sent a link to a dropped volunteer (helped).
- Debrief: every group reported for three minutes and the session overran (hindered).
- Rewritten instructions: "In threes: read scenario 2. Agree which two signposting options you would offer and why. One person writes them in your section of the shared document. Ten minutes; warning at eight."
- New debrief: scan the document, invite two groups with different options to explain, then a waterfall: "Which option would you feel most confident offering?"
- Problem to watch: a silent room; I will visit at minute 3, ask the scenario's first question and check that everyone can open the document.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "Six minutes into a 15-minute breakout round in a university problem class, the shared document shows that five rooms have started writing. Room 4's section is empty. Your co-facilitator is busy helping room 2.",
              prompt: "What is the best thing to do?",
              options: [
                "Close all the rooms early so that room 4 does not fall further behind the other groups",
                "Broadcast a message to all rooms reminding everyone to write their ideas in the shared document as they go",
                "Wait until the debrief and then ask room 4 to explain what happened during their discussion",
                "Visit room 4, ask the first question from the task and check that everyone can open the document",
              ],
              answer: 3,
              feedback: [
                "Five productive groups lose their work time because of one group's problem, which you have not yet diagnosed.",
                "The five working groups are interrupted for no reason, and room 4's problem may not be about the document at all.",
                "By then, room 4 has lost the whole activity and has nothing to contribute to the debrief.",
                "You quickly find out whether the problem is confusion, technology or awkwardness, and you can deal with it while there is still time. The starter question helps the group begin without you taking over.",
              ],
              explain: "Use the shared document to spot groups that may be stuck, then visit, diagnose and get them started without solving the task for them.",
            },
            {
              type: "single",
              prompt: "Six groups have written their conclusions in a shared document, and you have ten minutes left. Which debrief is most effective?",
              options: [
                "Pick two contrasting conclusions, invite those groups to explain, and close with a chat waterfall",
                "Read out all six sections yourself, one after another, before closing",
                "Skip the debrief and point everyone to the document afterwards, so that the session can still end on time",
                "Ask each group in turn to report everything that it discussed, working through the rooms in number order",
              ],
              answer: 0,
              feedback: [
                "Correct. Contrasting examples spark thinking, the debrief fits the time, and the waterfall gives everyone a final contribution.",
                "This is faster than a round-robin but passive, and it gives no group a chance to explain its reasoning.",
                "Many learners will never open the document, and the breakout feels disconnected from the session.",
                "Six full reports will almost certainly overrun, and repetition soon loses the group's attention.",
              ],
              explain: "Debrief by selecting contrasting products, inviting explanation and closing with an all-response activity.",
            },
          ],
          takeaways: [
            "Use shared documents as a window into rooms and visit groups that seem stuck, announcing yourself.",
            "Plan responses to silence, dropped members and early finishers in advance.",
            "Debrief by selecting and contrasting products, not by a round-robin of every group.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "**Facilitation simulation, part 1.** You are running a 90-minute live online workshop for 24 new university teaching assistants on giving feedback on lab reports. Mei is your producer. You have just explained the breakout task aloud. Before you open the rooms, a participant types in the chat, \"Sorry, what are we doing in the rooms?\" and two others add \"+1\".",
            prompt: "What do you do?",
            options: [
              "Open the rooms anyway and tell everyone that Mei will drop into any group that is unsure, so the schedule does not slip",
              "Reply privately to the participant who asked and open the rooms for everyone else",
              "Pause, show and read out the written instructions, and check everyone knows their first step",
              "Explain the task again aloud, more slowly and with more detail about why it matters to their own marking",
            ],
            answer: 2,
            feedback: [
              "Mei cannot be in six rooms at once. Several groups will spend their first minutes working out the task, and some will guess wrongly.",
              "At least three people are confused, and \"+1\" suggests more. The others who did not type will still enter rooms unsure what to do.",
              "The confusion is cleared up while everyone is still together, and the written version will still be there once the rooms open. A quick check, such as everyone typing 1 once they know their first step, tells you whether it worked. You lose a minute now instead of losing several minutes in every room.",
              "A longer spoken explanation adds load without adding a reference point, and the words disappear as soon as the rooms open.",
            ],
            explain: "Confusion before rooms open is cheap to fix. Show written instructions, read them, share the link and check understanding before opening the rooms.",
          },
          {
            type: "scenario",
            scenario: "**Facilitation simulation, part 2.** In the same workshop, eight minutes into the breakout round, the shared document shows rooms 1 to 5 filling their sections. Room 6's section is empty. Mei tells you on the backchannel that one member of room 6 lost their connection; the other three are still there, one with their camera off.",
            prompt: "What is the best response?",
            options: [
              "Close all the rooms early and run the task as a whole group so that room 6 does not fall behind",
              "Visit room 6 and get the group started while Mei re-sends the link to the missing member and moves them back",
              "Broadcast to all rooms: \"Remember to fill in the shared document as you go!\"",
              "Leave room 6 alone for now; they are adults and will sort it out once their member reconnects",
            ],
            answer: 1,
            feedback: [
              "Five working groups lose their time because of one group's problem, and the debrief will have less material.",
              "You and Mei split the work: you announce yourself, ask the first question from the task and check everyone can open the document, while Mei reconnects the missing member. Room 6 is likely to produce something for the debrief, and the camera-off participant is drawn in through the task rather than singled out.",
              "Five groups are interrupted unnecessarily, and room 6's real problem, a missing member and a slow start, is not addressed.",
              "The group may be waiting for their missing member or unsure how to start without them. Without help, room 6 is likely to contribute nothing.",
            ],
            explain: "Use the shared document to spot trouble, visit the room yourself, and let the producer handle the technical recovery at the same time.",
          },
          {
            type: "scenario",
            scenario: "**Facilitation simulation, part 3.** In the same workshop, the rooms have closed. All six groups have written a sample feedback comment and a reason in the shared document. You have 15 minutes left, and the session must end on time.",
            prompt: "How do you run the debrief?",
            options: [
              "Thank everyone, end a little early and share the document by email for people to read later",
              "Pick two contrasting comments, have those groups explain, and close with a chat waterfall",
              "Ask each of the six groups to read out its comment and explain its reasoning in turn, so that every group is heard",
              "Read all six comments aloud yourself and say which you think is best, so everyone hears a clear model",
            ],
            answer: 1,
            feedback: [
              "The breakout work is never connected to the session's purpose, and most people will not reread the document later.",
              "The contrast makes the principle visible, the debrief fits the time, and a closing waterfall on one change each person will make gives every teaching assistant a concrete commitment. The session ends on time with the work connected to its purpose.",
              "Six reports of several minutes each will probably overrun, and by the fourth group attention has dropped. Contributions that come later get less attention.",
              "This is quick, but it turns the products into your verdict. Groups do not explain their reasoning, and teaching assistants learn to wait for your judgement.",
            ],
            explain: "An efficient debrief selects contrasting products, asks for reasoning, names the principle and ends with an all-response activity.",
          },
          {
            type: "multi",
            prompt: "Which of these should a breakout instruction include? Select all that apply.",
            options: [
              "How long the round lasts and what warning will be sent",
              "A full recap of the theory covered earlier in the session",
              "A specific task with a clear first step",
              "The product each group must bring back and where to put it",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes. Groups need to pace themselves, and a warning avoids cutting people off.",
              "No. A full recap uses up the round and buries the task. Groups need a clear first step, not a repeat of earlier content.",
              "Yes. Without a clear first step, groups spend their first minutes deciding what to do.",
              "Yes. A product tells groups when they are done and gives you material for the debrief.",
            ],
            explain: "Good breakout instructions name the task with a clear first step, the product and its location, the time and the warning, plus roles where relevant. A recap of earlier theory is not part of the instruction.",
          },
          {
            type: "single",
            prompt: "A deaf participant works with a sign language interpreter. How should you allocate breakout rooms?",
            options: [
              "Use random allocation for everyone, because it is the fairest method and avoids singling anyone out",
              "Leave the participant and the interpreter in the main room during breakouts",
              "Pre-assign rooms so that the participant and the interpreter are always together",
              "Let the participant choose a room and ask the interpreter to follow if possible",
            ],
            answer: 2,
            feedback: [
              "Random allocation may separate the participant from their interpreter, which shuts them out of the activity.",
              "This excludes the participant from small-group work that everyone else gets.",
              "Correct. The participant takes part fully with their group, and access is planned rather than left to chance. Check that captions are available inside the rooms too.",
              "\"If possible\" leaves access to chance, and self-selection may not keep them together reliably.",
            ],
            explain: "Pre-assign rooms when access depends on people being together, and check captions inside rooms.",
          },
          {
            type: "fill",
            prompt: "A debrief in which each group in turn reports everything it discussed is called a round-____ report.",
            accept: ["robin", "round-robin", "round robin"],
            explain: "Round-robin reports are slow and repetitive. Selecting and contrasting products is usually a better use of debrief time.",
          },
          {
            type: "short",
            prompt: "Give two reasons why breakout instructions should be written somewhere that stays visible while the rooms are open.",
            modelAnswer: "Spoken instructions and broadcast messages disappear once rooms open, and on some platforms people in rooms cannot see the main chat or shared screen, so groups need somewhere to check what to do. Learners who join late or reconnect after a dropped connection can catch up without anyone repeating the task. Written instructions also reduce split attention and help language learners and anyone who missed a detail.",
            keyPoints: [
              "Spoken instructions and short broadcast messages disappear once rooms open",
              "Latecomers and people who reconnect can catch up without help",
              "Written instructions support language learners and reduce reliance on memory",
            ],
          },
        ],
      },
    },
    {
      id: "asynchronous-and-hybrid-learning",
      title: "Asynchronous and hybrid learning",
      summary: "Designing discussion forums that produce real conversation, short asynchronous videos paired with tasks, and hybrid sessions in which remote participants are full participants.",
      lessons: [
        {
          id: "designing-discussion-forums",
          title: "Designing asynchronous discussion forums",
          objectives: [
            "Write forum prompts that require learners to respond to each other, not only to the prompt",
            "Set deadlines and reply tasks that create conversation across a week",
            "Plan a facilitator's forum presence, including mid-week prompts and summaries",
          ],
          body: `A discussion forum promises thoughtful conversation at a pace that suits everyone. Too often it delivers a column of separate essays: each learner posts once to the prompt, nobody replies, and the facilitator reads forty monologues. The problem is rarely the learners. It is the design.

## Why forums go quiet

- **"Discuss" prompts** ask for opinions but give nobody a reason to respond to anyone else.
- **One deadline for everything** means everyone posts on the last evening, when there is nothing left to reply to.
- **Quotas** such as "post twice" produce posts, not conversation, and lead to "Great post, I agree!"
- **A facilitator who replies to every post first** teaches learners to wait for the expert rather than talk to each other.

## Designing prompts that need a response

Strong prompts give learners something to decide, apply or compare, so that different answers emerge and are worth responding to.

| Instead of | Try |
|---|---|
| "What are your thoughts on the reading?" | "The reading argues X. Find one example from your own context that supports it and one that challenges it." |
| "Discuss assessment for learning." | "Here are three pieces of feedback on the same essay. Which would you give, and why? Then reply to someone who chose differently." |
| "Introduce your project." | "Post one question about your project that you want two colleagues to answer, and answer two other people's questions." |

## Structure across the week

- **Two deadlines**: an initial post by mid-week and replies by the end of the week, in a time zone everyone can see, or in each learner's local time.
- **Specific reply moves**: "Ask a question that would test their claim", "Suggest one adaptation for your context", or "Point out a difference between your answer and theirs."
- **Smaller discussion groups** within a large cohort, so that threads stay readable.
- **A model post** that shows the length, tone and use of evidence you hope for.
- **Alternatives** where your platform allows: an audio or short video post instead of text, for learners who express themselves better that way.

## Facilitator presence without crowding

Read regularly, but resist replying to everything. A **mid-week prompt** can redirect or deepen: "Several of you chose B. What would B look like in a real lesson?" An **end-of-week summary** that names contributions and connects threads (sometimes called weaving) shows that posts were read, and it gives learners who missed the discussion a way back in.

## Worked example: a professional-development course for teachers

Joanne facilitates an online course on teaching fractions for primary teachers from several schools. In week 1 her prompt is "Discuss your views on teaching fractions." She gets thirty-two posts, almost no replies, and several posts that repeat the reading.

For week 2 she redesigns the forum.

1. **A decision prompt.** She posts three short transcripts of pupils explaining why one third is bigger than one quarter. "Which pupil shows the most secure understanding? Post your choice and the evidence from the transcript by Wednesday."
2. **A reply move.** "By Sunday, reply to one colleague who chose differently. What question would you ask that pupil next?"
3. **A model post**, written by Joanne, about a different transcript.
4. **A mid-week nudge**: "There's a split between B and C. What would convince you to change your choice?"
5. **A Sunday summary** naming four contributions and the question that divided the group, which becomes the opening of the live session.

By the end of week 2, most posts have at least one reply, and several threads run to five or six exchanges. Teachers start quoting each other in the live session.

## Misconception: "requiring a set number of posts creates discussion"

Quotas measure activity, not conversation. Learners meet the number with the least risky posts they can write. Discussion comes from prompts that produce genuinely different answers, and from reply tasks that make those differences worth exploring.

## Common mistakes

- **Vague prompts** that can be answered without reading anything.
- **No reply task**, or only "reply to two posts".
- **Replying first to everything**, which turns the forum into a question-and-answer service.
- **No summary**, so contributions disappear into the scroll.

## Where this applies

Forums are used in online degree modules, professional-development courses, bootcamp cohorts between live sessions, and open-source and volunteer communities. The same design works in a chat channel or a shared document with comments.`,
          keyTerms: [
            {
              term: "Asynchronous discussion forum",
              definition: "An online space where learners post and reply at different times, organised into threads.",
            },
            {
              term: "Reply move",
              definition: "A specific kind of response learners are asked to make to each other, such as asking a testing question or suggesting an adaptation.",
            },
            {
              term: "Weaving",
              definition: "A facilitator summary that names contributions and connects ideas across separate threads.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Will this prompt start a conversation?",
            prompt: "Sort each forum prompt by the kind of activity it is likely to produce.",
            categories: ["Likely to produce discussion", "Likely to produce isolated posts"],
            items: [
              {
                text: "\"What are your thoughts on this week's reading?\"",
                category: "Likely to produce isolated posts",
              },
              {
                text: "\"Choose which of the three feedback comments you would give this learner and explain why; then reply to someone who chose differently.\"",
                category: "Likely to produce discussion",
              },
              {
                text: "\"Post a summary of chapter 4.\"",
                category: "Likely to produce isolated posts",
              },
              {
                text: "\"Share one strategy you use for late submissions. This week, try a colleague's strategy and report back in their thread.\"",
                category: "Likely to produce discussion",
              },
              {
                text: "\"Do you agree with the article? Yes or no.\"",
                category: "Likely to produce isolated posts",
              },
              {
                text: "\"Post one question about your own project for two colleagues to answer, and answer two other people's questions.\"",
                category: "Likely to produce discussion",
              },
              {
                text: "\"Write 300 words on the importance of assessment.\"",
                category: "Likely to produce isolated posts",
              },
              {
                text: "\"Predict which version of this lesson plan will confuse pupils more, then compare your prediction with a colleague's.\"",
                category: "Likely to produce discussion",
              },
            ],
            explain: "Prompts that produce different, reasoned answers and build in a reason to respond to others create conversation. Prompts that ask for opinions, summaries or set lengths with no reason to read anyone else's post produce separate monologues.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You run the forum for an online course in project management. By week 3, learners post their answer to your prompt on Sunday night, nobody replies to anyone, and you have been replying to every post on Monday morning.",
              prompt: "What is the most effective change?",
              options: [
                "Set two deadlines, for posting and for replying, and swap your replies for a weekly summary",
                "Close the forum and move all discussion into the live sessions, where people already talk",
                "Reply to posts faster, within an hour of each one appearing, so that learners feel more supported and keep posting",
                "Require each learner to post at least three times a week, with a word count for each post",
              ],
              answer: 0,
              feedback: [
                "Learners now have something to respond to before the end of the week and a clear task, with a specific reply move, when they do. With your replies replaced by a summary, they are more likely to talk to each other, and the summary shows that their posts were read.",
                "This removes a flexible space that suits learners who cannot always attend live, and live time becomes crowded.",
                "Faster expert replies reinforce the pattern of learners talking only to you. Peers have even less reason to respond.",
                "Learners will meet the quota with short, low-risk posts. Activity rises, but genuine discussion probably does not.",
              ],
              explain: "Two deadlines, specific reply moves and a facilitator who summarises rather than replies to everything are the main levers for turning a forum into a conversation.",
            },
            {
              type: "single",
              prompt: "What is the main purpose of a facilitator's end-of-week forum summary?",
              options: [
                "To give the correct answer and formally close the discussion for the week",
                "To give a mark and a short written comment on each learner's main contribution",
                "To show posts were read and link threads, so that latecomers can catch up",
                "To save learners from having to read each other's posts",
              ],
              answer: 2,
              feedback: [
                "Closing down discussion with a final answer discourages learners from thinking further.",
                "Grading may happen elsewhere, but a summary that reads like marking can make learners more cautious about posting.",
                "Correct. A summary that names and connects contributions builds teaching presence and keeps the conversation going.",
                "A summary should make learners more interested in reading each other's posts, not less.",
              ],
              explain: "A weaving summary shows that contributions matter, links threads and helps people catch up.",
            },
          ],
          takeaways: [
            "Write prompts that produce different, reasoned answers and give learners a reason to respond to each other.",
            "Use a mid-week posting deadline and an end-of-week reply deadline with specific reply moves.",
            "Summarise and connect rather than replying to every post yourself.",
          ],
        },
        {
          id: "asynchronous-video-and-tasks",
          title: "Asynchronous video and tasks",
          objectives: [
            "Plan short asynchronous videos, each focused on one idea and paired with a task",
            "Make asynchronous video accessible with edited captions, transcripts and spoken descriptions",
            "Explain why a recording of a live session is not an asynchronous course",
          ],
          body: `Asynchronous video lets learners pause, rewind and rewatch a demonstration as often as they need, at a time that suits them. It frees live time for practice and discussion. But a video on its own is a broadcast. What makes it learning is what learners do before, during and after watching.

## Designing videos that teach

- **One idea per video.** Short videos, each with a clear title, are easier to find, rewatch and update than one long recording. There is no magic length; aim for as short as the idea allows.
- **A task with every video.** Before: a question to look for the answer to. After: do the thing yourself, with a way to check you got it right.
- **Show and say.** In a screencast, narrate what you are doing and why: "I'm opening the Settings menu, top right, because the test runner is configured there." This helps everyone and is essential for learners who cannot see the screen.
- **Sound before picture.** Learners tolerate plain video far better than poor audio. A decent microphone and a quiet room matter more than a camera.
- **Make updates cheap.** Avoid dates and passing references to "this week", so that one changed step means re-recording one short video, not an hour.

## Accessibility

- **Captions.** Automatic captions often get names and technical terms wrong. Edit them before publishing.
- **Transcripts.** A text version helps learners who search, skim, use screen readers or have slow connections.
- **Spoken descriptions.** Describe on-screen actions and visuals in words, not "click here" or "as you can see".
- **Readable screens.** Zoom in on code or small text, and do not rely on colour or cursor movement alone.
- **Low-bandwidth access.** Offer a download option or a lower-quality version where your platform allows.

## Worked example: onboarding open-source contributors

The maintainers of an open-source mapping library ran a two-hour live onboarding call each month. Newcomers in some time zones could never attend, and the maintainers answered the same setup questions every time.

They redesign onboarding around short videos.

1. **They list what newcomers must be able to do**: set up the development environment, run the tests, find a suitable first issue, open a pull request, and respond to a review.
2. **They record five short screencasts**, one per task, narrating each action: "I'm pasting the clone command into the terminal; you'll find it on the repository's main page."
3. **Each video ends with a task and a check**: "Run the test suite. You're done when you see the summary line saying all tests passed."
4. **They edit the captions**, fixing the library's name and several command names that the automatic captions had misheard, and publish transcripts in the contributor guide.
5. **Questions go into a forum thread** for each video, and the monthly live call becomes a 30-minute question-and-answer session built from the forum.

Newcomers can now start at any time. When the test tool changes a few months later, the maintainers re-record one short video rather than the whole onboarding.

## Misconception: "a recording of the live session is an asynchronous course"

Recording a live session is useful as a backup for people who missed it. But a recording is long, full of other people's questions and pauses, and has no tasks built in. It also captures other participants, which raises consent questions (Module 6). Design asynchronous material for asynchronous learners.

## Common mistakes

- **No task**, so learners watch passively and cannot do the procedure afterwards.
- **"Click here" narration** that means nothing without the picture.
- **Unedited automatic captions** with errors in exactly the terms learners need.
- **Over-production.** Weeks spent on polished video delay the course and make updates expensive. Clear and accurate beats glossy.

## Where this applies

Short videos with tasks suit technical onboarding, flipped classrooms in schools and universities, bootcamp pre-work and workplace procedures. They also let learners respond in kind: a short audio or video reply can be an option in an asynchronous discussion.`,
          keyTerms: [
            {
              term: "Screencast",
              definition: "A video recording of a computer screen, usually with narration, used to demonstrate a procedure.",
            },
            {
              term: "Transcript",
              definition: "A text version of the speech in a video or audio recording, ideally with descriptions of important visuals.",
            },
            {
              term: "Flipped approach",
              definition: "Moving explanation and demonstration into asynchronous material so that live time is used for practice and discussion.",
            },
          ],
          exercise: {
            type: "match",
            title: "Fix the asynchronous video",
            prompt: "Match each problem with an asynchronous video to the change that fixes it most directly.",
            pairs: [
              [
                "Learners watch the demonstration but cannot do the procedure afterwards",
                "Follow each video with a short task and a way to check the result",
              ],
              [
                "The captions turn the tool's name into a different word",
                "Edit the automatic captions before publishing",
              ],
              [
                "A blind learner cannot tell what you are clicking",
                "Say what you are doing and where, not just \"click here\"",
              ],
              [
                "One step of the tool changes and an hour-long video goes out of date",
                "Record short videos, one idea each, so that you can replace only one",
              ],
              [
                "Learners on mobile data cannot stream the video",
                "Offer a download and a transcript",
              ],
            ],
            explain: "Each fix targets a specific cause: no practice, caption errors, narration that depends on sight, videos too long to update, and bandwidth. Better production quality would fix none of them.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Your manager suggests turning your live training course into an asynchronous version by publishing the recordings of last term's four live sessions, each about 90 minutes long.",
              prompt: "What is the best response?",
              options: [
                "Decline, and keep the course live-only, with the same four sessions for every cohort",
                "Agree, but cut the recordings into 10-minute pieces so that they are easier to watch on a phone or during a break",
                "Agree, and add automatic captions and chapter markers to each of the recordings",
                "Propose short videos, one per key skill, each with a practice task and a check",
              ],
              answer: 3,
              feedback: [
                "Asynchronous video works well for demonstrating practical skills when it is paired with practice tasks. Declining loses a flexible option for learners who cannot attend.",
                "Arbitrary cuts break ideas in the middle and still contain no tasks or checks. Learners watch more, but practise no more.",
                "Captions and chapter markers help, but learners still face six hours of other people's questions with no tasks. The recordings also contain participants who may not have agreed to wider sharing.",
                "Short, focused videos with tasks give asynchronous learners a way to practise and check their learning, and a forum alongside them gives a route to ask questions. The recordings can stay as a private backup, which avoids publishing other participants' voices and faces more widely without their agreement.",
              ],
              explain: "Design asynchronous material for asynchronous learners: short videos, one idea each, with tasks and checks. Recordings of live sessions are a backup, not a course.",
            },
            {
              type: "multi",
              prompt: "Which of these make an asynchronous video more accessible? Select all that apply.",
              options: [
                "Adding background music throughout",
                "Showing key steps only as on-screen text, without saying them aloud",
                "Providing a transcript",
                "Editing the automatic captions to fix technical terms",
              ],
              answers: [2, 3],
              feedback: [
                "No. Continuous music can make speech harder to follow, especially for people who are hard of hearing or listening in a second language.",
                "No. Steps shown only as on-screen text are missed by people who cannot see the screen. Say them aloud as well.",
                "Yes. A transcript helps screen-reader users, searchers and people with slow connections.",
                "Yes. Caption errors on key terms block exactly the learners who rely on captions.",
              ],
              explain: "Edited captions and transcripts improve access, and so does saying aloud what is on screen. Showing key steps only as on-screen text, and constant background music, usually make access worse.",
            },
          ],
          takeaways: [
            "Make short videos, one idea each, and pair every video with a task and a way to check it.",
            "Narrate actions in words, edit captions and provide transcripts.",
            "A recording of a live session is a backup, not an asynchronous course.",
          ],
        },
        {
          id: "hybrid-equity",
          title: "Hybrid sessions: making remote participants first-class",
          objectives: [
            "Identify the ways remote participants are commonly sidelined in hybrid sessions",
            "Plan roles, audio, materials and turn-taking that give remote participants equal standing",
            "Design breakouts for a hybrid group",
          ],
          body: `In a hybrid session, some people are in a room and others join remotely at the same time. It sounds like the best of both worlds. In practice, without careful design, it often becomes an in-person session that remote people watch through a keyhole. They cannot hear the room's side comments, cannot see the whiteboard, and cannot find a gap to speak. Their raised hands go unnoticed.

The aim is to make remote participants **first-class participants**: able to hear, see, contribute and be noticed as easily as anyone in the room.

## Where hybrid sessions go wrong

| Problem | Effect on remote participants |
|---|---|
| A single microphone at the front | They hear the facilitator but not questions or discussion from the room |
| Physical whiteboards and flipcharts | They cannot see the work |
| The facilitator faces the room | Their raised hands and chat messages go unnoticed |
| Breaks and informal chat happen in the room | They miss the conversations where relationships form |
| Breakouts designed for the room | They are left in one leftover group or forgotten |

## Strategies that help

- **A room advocate.** Name one person in the room, a co-facilitator or a rotating participant, whose job is to watch the remote participants and the chat, and to say, "Priya has her hand up" or "There's a question in the chat."
- **Everyone on their own device.** In-room participants join the meeting on laptops with **microphones muted and speakers off**, to avoid echo and feedback, while the room's audio system carries sound. Everyone then has the same chat, polls, hand-raise and shared documents.
- **Digital materials only.** Use a shared document or digital whiteboard instead of paper, so that everyone works on the same surface.
- **Audio first.** Test that the room's microphones pick up participants, not only the front. Repeat questions from the room: "The question from the room was whether…"
- **Remote first.** When opening a discussion, start with a remote participant, then alternate.
- **Position yourself to see remote faces.** Place the screen showing remote participants where you naturally look, not behind you.
- **Design breakouts deliberately.** Either form remote-only groups online and room-only groups at tables, all writing in the same shared document, or form mixed groups in which everyone uses headphones and their own device. Choose based on what the room's acoustics allow.

## Worked example: a hybrid master's seminar

Dr Ellis teaches an evening seminar for part-time master's students: 12 attend on campus and 8 join remotely. In week 1, remote students say they could hear her but not their classmates, could not read the whiteboard, and that two of them had hands raised for ten minutes without anyone noticing.

For week 2 she changes the set-up.

1. **She asks for a volunteer room advocate** each week, and the role rotates.
2. **On-campus students join the meeting on laptops**, muted with speakers off, so that everyone can use the chat and shared document.
3. **The room's ceiling microphones are tested** with a student speaking from the back row before the session starts. She repeats any question she is unsure was picked up.
4. **The whiteboard becomes a shared digital whiteboard**, projected in the room and visible online.
5. **Discussion turns alternate**, starting with a remote student.
6. **Breakouts**: remote students work in online rooms and on-campus students at tables, all in the same shared document. The debrief picks contributions from both.

By week 4, remote students contribute about as often as on-campus students, and one remote student offers to post a one-line summary of each room discussion in the chat for anyone whose audio drops.

## Misconception: "hybrid means streaming the in-person class"

Streaming the room gives remote participants a view, not a voice. Hybrid works only when the session is designed so that remote participants can take part as fully as those in the room.

## Common mistakes

- **In-room laptops with speakers on**, causing echo and feedback for everyone.
- **Designing for the room and patching remote in** at the last minute.
- **Forgetting remote participants at the edges**: the welcome, the break and the final "any last thoughts?".

## Where this applies

Hybrid sessions are common in universities, workplace meetings and training, community organisations and conferences. If you cannot provide good audio, a room advocate and shared digital materials, consider whether a fully online or fully in-person session would serve everyone better.`,
          keyTerms: [
            {
              term: "Room advocate",
              definition: "A person in a hybrid room whose role is to watch for remote participants and voice their contributions.",
            },
            {
              term: "Remote first",
              definition: "A turn-taking habit of inviting a remote participant first, then alternating with the room.",
            },
            {
              term: "First-class participant",
              definition: "A participant who can hear, see, contribute and be noticed as easily as anyone else in the session.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Plan a hybrid session for equity",
            prompt: `Plan a hybrid session you will run, or adapt one you have run, so that remote participants are first-class participants.

1. Describe the room, the number of participants in each location and the technology available.
2. Plan the audio: microphones, speakers, in-room devices, and how you will repeat contributions.
3. Name who will be the room advocate and write the two-sentence brief you will give them.
4. Plan one discussion and one breakout activity so that both groups contribute equally, and say how the products will be shared.
5. Identify the moment in the session when remote participants are most likely to be forgotten, and say what you will do about it.`,
            guidance: `**What a strong answer contains**

- A realistic description of the room and the technology, including its limits.
- An audio plan that covers in-room participants' contributions, not only the facilitator, and avoids echo (muted microphones and speakers off on in-room devices).
- A specific room-advocate brief: what to watch and what to say.
- Discussion and breakout plans with turn-taking rules and one shared surface for products.
- An honest weak point, such as breaks, the start or the closing questions, with a concrete fix.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Realistic set-up; complete audio plan; clear advocate brief; discussion and breakout plans that give both groups equal voice; a named weak point with a fix |
| Developing | Audio plan covers only the facilitator, the advocate role is vague, or breakouts leave remote participants in a single leftover group |
| Not yet | Streaming the in-person session described as the plan, with no roles or design for remote participants |

**Sample answer outline (a quarterly hybrid team training: 10 in the office, 6 remote)**

- Room: one conference room with a speakerphone and a large screen.
- Audio: in-room laptops in the meeting with microphones muted and speakers off; a second speakerphone at the far end of the table; I repeat questions from the room.
- Advocate: "Sam, please watch the remote tiles and the chat. If someone raises a hand or asks a question, say their name and the question aloud straight away."
- Discussion: remote first, then alternate. Breakout: two remote groups online and two room groups at tables; all products go in one shared document.
- Weak point: the coffee break. I will leave the meeting open and invite remote colleagues to stay on for an informal chat with whoever is in the room.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "You are running a hybrid workshop: 15 people in the room and 9 online. Twenty minutes in, you notice that no remote participant has spoken, and the chat contains two unanswered questions from ten minutes ago.",
              prompt: "What is the best immediate response?",
              options: [
                "Apologise to the remote participants and promise to go through the chat at the end of the session",
                "Ask the remote participants to unmute and speak up more, since the room cannot see their hands",
                "Carry on as planned and send remote participants a summary and the answers afterwards",
                "Answer the two questions now, appoint a room advocate, and start the next discussion with a remote participant",
              ],
              answer: 3,
              feedback: [
                "An apology without a change leaves the remote participants waiting again, and questions answered at the end cannot shape the session.",
                "This puts the burden on remote participants to overcome a design problem, and finding a gap in room discussion remains just as hard.",
                "Remote participants learn that they are spectators. They are likely to disengage now and may not return for the next hybrid session.",
                "The unanswered questions are dealt with, the advocate role prevents the same thing happening again, and starting with a remote participant shows that their contributions count. Remote participants are likely to re-engage for the rest of the session.",
              ],
              explain: "When remote participants are being sidelined, fix it straight away with a role (the room advocate) and a habit (remote first), not an apology or a summary later.",
            },
            {
              type: "single",
              prompt: "In-room participants join a hybrid session on their own laptops. What should they do to avoid echo and feedback?",
              options: [
                "Mute their microphones and turn their speakers off, so that only the room's audio carries sound",
                "Keep their microphones on so that remote participants can hear each of them clearly when they speak",
                "Turn their cameras off and lower their screen brightness",
                "Leave the meeting whenever someone in the room is speaking, then rejoin straight afterwards",
              ],
              answer: 0,
              feedback: [
                "Correct. Several open microphones and speakers in one room create echo and feedback loops. The room's audio system carries sound, and the laptops are used for chat, polls and shared documents.",
                "Several open microphones in one room pick up the same voices and the speakers, causing echo and feedback for everyone.",
                "Cameras do not cause echo. Cameras on in-room laptops can help remote participants see faces.",
                "This would make the laptops pointless and disrupt the session.",
              ],
              explain: "In-room devices should have microphones muted and speakers off; the room's audio system handles sound.",
            },
          ],
          takeaways: [
            "In hybrid sessions, design for remote participants to hear, see, contribute and be noticed.",
            "Use a room advocate, remote-first turn-taking, digital materials and well-tested room audio.",
            "If in-room participants use their own devices, microphones are muted and speakers are off.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A bootcamp uses a forum between live sessions. The current prompt each week is \"Post your reflections on this week's content.\" Instructors report that posts are long, similar and receive no replies.",
            prompt: "Which redesign is most likely to produce real discussion?",
            options: [
              "Ask for shorter reflections, with a limit of 100 words and one question at the end",
              "Pose a weekly decision with a reason, a mid-week deadline, and a reply to someone who chose differently",
              "Require two replies from each learner every week, so that every post gets a response",
              "Ask instructors to reply to every reflection within a day, with one follow-up question",
            ],
            answer: 1,
            feedback: [
              "Shorter monologues are easier to read but are still monologues. There is still no reason to respond to anyone else.",
              "Learners have something concrete to decide, for example which of two solutions to the same bug to use. Different choices give them a reason to read each other's posts, and the end-of-week reply task and timing turn that reason into conversation.",
              "A quota produces replies such as \"Nice post\", which meet the rule without creating discussion.",
              "Learners will talk to instructors, not each other, and instructors take on a heavy workload.",
            ],
            explain: "Decision prompts, two deadlines and specific reply moves turn a forum from monologues into conversation.",
          },
          {
            type: "scenario",
            scenario: "A hybrid team training has 10 people in the room and 8 remote. The facilitator plans to use flipcharts for group work and one microphone on the lectern.",
            prompt: "What is the most important advice to give before the session?",
            options: [
              "Ask remote participants to accept that they will mostly listen and can type questions",
              "Ask in-room participants to speak more loudly and stand near the lectern microphone",
              "Use a shared digital document instead of flipcharts, test room microphones and appoint a room advocate",
              "Point a second camera at the flipcharts so that remote participants can follow the group work",
            ],
            answer: 2,
            feedback: [
              "This accepts a second-class experience. Remote participants are likely to disengage, and some will stop attending.",
              "Volume varies from person to person and drops as people tire. A tested microphone set-up is more reliable.",
              "These three changes address the biggest barriers: seeing the work, hearing the room and being noticed. Remote participants can then take part in group work on the same surface.",
              "A camera may make flipcharts partly visible, but remote participants still cannot write on them, and the audio problem remains.",
            ],
            explain: "Hybrid equity depends on shared digital materials, audio that captures the room, and a person whose job is to notice remote participants.",
          },
          {
            type: "multi",
            prompt: "Which of these are strong features of an asynchronous video for teaching a procedure? Select all that apply.",
            options: [
              "It ends with a task and a way for learners to check their result",
              "It covers one idea and has a clear title",
              "It is a complete recording of the live session where the procedure was taught",
              "It has edited captions and a transcript",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes. Practice with a check turns watching into learning.",
              "Yes. Short, focused videos are easier to find, rewatch and update.",
              "No. A live recording is long, includes other people and has no built-in tasks. It is a backup, not a designed video.",
              "Yes. Edited captions and transcripts make the video accessible and searchable.",
            ],
            explain: "Good asynchronous videos are focused, paired with tasks and accessible.",
          },
          {
            type: "fill",
            prompt: "In a hybrid session, the person in the room whose role is to watch for remote participants and voice their contributions is often called the room ____.",
            accept: ["advocate", "room advocate"],
            explain: "A room advocate makes sure raised hands and chat messages from remote participants are noticed and acted on.",
          },
          {
            type: "order",
            prompt: "Put these steps for running a week of asynchronous forum discussion in a sensible order.",
            items: [
              "Post a decision prompt and a model post at the start of the week",
              "Learners post their initial answers by the mid-week deadline",
              "Post a mid-week nudge that highlights a disagreement",
              "Learners reply to someone who chose differently by the end of the week",
              "Post a summary that names contributions and connects threads",
            ],
            explain: "The prompt and model come first, initial posts give peers something to respond to, the mid-week nudge deepens the discussion, replies follow, and the summary closes the week and links into the next.",
          },
          {
            type: "short",
            prompt: "Explain why requiring a minimum number of forum posts often fails to create discussion, and describe what works better.",
            modelAnswer: "A quota measures activity rather than conversation, so learners meet it with short, low-risk posts such as \"I agree\". It gives nobody a reason to engage with what others have said. What works better is a prompt that produces different, reasoned answers, a mid-week posting deadline so there is something to respond to, a specific reply move such as asking a testing question of someone who chose differently, and a facilitator summary that shows contributions were read.",
            keyPoints: [
              "Quotas produce low-risk posts, not conversation",
              "Prompts should produce different, reasoned answers",
              "Two deadlines and specific reply moves give learners a reason and a time to respond",
            ],
          },
        ],
      },
    },
    {
      id: "safety-privacy-and-troubleshooting",
      title: "Safety, privacy and troubleshooting",
      summary: "Recording consent and privacy, online safeguarding boundaries, preventing and responding to disruption, a playbook for technical failure, and a course summary with next steps.",
      lessons: [
        {
          id: "recording-privacy-and-safeguarding",
          title: "Recording consent, privacy and online safeguarding",
          objectives: [
            "Write a recording-consent statement that tells, explains, asks for agreement, offers alternatives and covers storage and deletion",
            "Apply online safeguarding boundaries for one-to-one video, private messages and breakout rooms",
            "Respond appropriately when a learner discloses a concern online",
          ],
          body: `Online sessions create records and private channels that a physical room does not: recordings, chat logs, transcripts, direct messages, and a camera pointed into someone's home. Each brings responsibilities. Rules on recording, data and safeguarding differ between countries, sectors and organisations, so this lesson teaches principles. In every case, **follow your organisation's policy and the law where you work**.

## Recording: tell, explain, ask, offer, store, delete

First ask whether you need to record at all. Often a recording of the explanation alone, made without learners present, is enough. If you do record:

- **Tell people before**, in the invitation and joining instructions, and again aloud as recording starts.
- **Explain** why you are recording, what will be captured (video, audio, names, and possibly chat and transcripts), who can watch it, where it will be stored and when it will be deleted.
- **Ask for a clear yes**, for example on the registration form. Staying on the call is not a yes.
- **Offer genuine alternatives** to anyone who says no, such as an unrecorded session. Do not record breakout rooms unless there is a strong reason and everyone in them has agreed.
- **Store it according to policy**, with access controls, never on personal devices or behind a public link.
- **Delete it** when the agreed retention period ends. Treat chat logs and transcripts in the same way.

**Other people's recordings count too.** Say whether participants may record. Check whether transcription or AI summaries are on, and do not admit note-taking bots your organisation has not approved. If someone uses one for access, agree an approved alternative privately.

For young people, get the permission your organisation requires before any recording. Many organisations do not record sessions with children.

:::warning When being recorded could put someone at risk
Do not rely on settings. Turning a camera off, changing a name or messaging privately does not guarantee that someone stays out of the record. Some platforms do not allow renaming, transcripts and attendance reports can keep the original name, and saved chat can include private messages.

There are two safer routes: **do not record the session**, or **let the person take part without joining the recorded call**, for example in a separate unrecorded session. Keep transcription, AI notes, automatic chat saving and attendance reports off too, or ask who can see them and how soon they can be deleted. Other participants can still see or hear someone in a live call, so ask privately what would help, without pressing for details, and involve your safeguarding person.
:::

## Online safeguarding boundaries

**Safeguarding** means protecting learners, especially children and adults at risk, from harm. The standards that apply in a room also apply online, where contact can be private and invisible.

- **Use organisational accounts and platforms**, not personal phones or social media, to contact learners.
- **No one-to-one private video with a child** outside what your organisation's policy allows. Policies commonly require a second adult, a visible channel, or a parent or carer present.
- **Breakout rooms count.** With under-18s, have at least two approved adults in the meeting and an approved adult supervising every room throughout. No adult should be alone in a room with one child. If you cannot staff the rooms, stay in the main session. Some organisations require two adults in every room; follow the stricter rule.
- **Private chat has boundaries.** Keep messages with young learners in channels your organisation can see. Where policy requires it, switch off private chat between participants.
- **What you see on camera is not yours to investigate.** Note what worried you and report it.

## If a learner discloses something

If a learner tells you something that suggests they or someone else is at risk: stay calm, listen, do not promise to keep it secret, do not investigate or question them in detail, write down what was said in their words as soon as you can, and report it promptly to your organisation's designated safeguarding person.

Online, prepare for three more things:

- **Location.** Before the course, find out how to reach the safeguarding person during a session, and where learners' locations and emergency contacts are held. If someone is in immediate danger, contact the emergency services for the place where they are. If you do not know where that is, ask. Stay in contact with them if you can.
- **Public chat or a recording.** Pause the recording and offer a channel your policy allows. Do not delete the message or recording. Limit who can open it, and tell the safeguarding person it exists. If the whole group can see the message, hide it if the platform can do that without destroying it. If not, note the words and ask the safeguarding person.
- **Written messages.** Keep the original, not only your summary. The exception is a sexual image of a child: do not copy, save, forward or delete it. Leave it where it is and report it at once.

## Worked example: a volunteer coding club

Kofi volunteers at an online coding club for 11- to 14-year-olds. A 12-year-old messages him through the club platform: "Can you do a video call with just me to help with my game? My mum's at work."

1. **He replies warmly, inside the club platform**: "Thanks for asking. I can't do one-to-one calls, but bring your game on Thursday and we'll look at it with another volunteer."
2. **He tells the club coordinator**, as the policy asks. Reporting lets patterns be noticed and protects volunteers.
3. **On Thursday**, Kofi and a second volunteer help the learner in a breakout room, both present throughout.

The club does not record sessions with children. Volunteers record short demonstrations beforehand, with no learners present.

## Misconception: "joining a recorded session means you have consented"

Telling people is notice, not consent. Consent means people are told in advance, understand what is captured and how it is used, have a genuine alternative, and then actively agree. Your organisation may record on another legal basis; ask which applies, and still give notice and alternatives.

## Common mistakes

- **Recording breakout rooms** by default.
- **Sharing a recording through a public link** or keeping it indefinitely.
- **Promising that a setting will hide someone** from a recording.
- **Messaging young learners from a personal account**, even with good intentions.
- **Promising to keep a disclosure secret.** Breaking that promise later damages trust.

## Where this applies

Read your organisation's policies on recording, data and safeguarding before your first online session, and know who your designated safeguarding person is.`,
          keyTerms: [
            {
              term: "Recording consent",
              definition: "Active agreement to be recorded, given after being told in advance about its use, storage and deletion, with a genuine alternative for anyone who says no.",
            },
            {
              term: "Designated safeguarding person",
              definition: "The person in an organisation responsible for receiving and acting on safeguarding concerns. Titles vary between organisations and countries.",
            },
            {
              term: "Disclosure",
              definition: "When a learner tells you something that suggests they or someone else may be at risk of harm.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write your recording and safeguarding statement",
            prompt: `Prepare the privacy and safety notes for an online session you will run.

1. Decide whether you need to record it, and justify your decision.
2. If you will record, write the recording-consent statement you will include in the invitation and say aloud at the start. It must cover: why, what is captured, who can see it, where it is stored, when it is deleted, how people say yes or no, and the alternatives on offer.
3. List the settings you will use for private chat, screen sharing, transcription and AI notes, participants' own recordings, and recording of breakout rooms, and why. If any learner is under 18, say how breakout rooms will be supervised.
4. Write down who your designated safeguarding person is (or how you would find out) and the three things you would do if a learner disclosed a concern during or after the session.`,
            guidance: `**What a strong answer contains**

- A considered decision about recording, including the option of recording less (for example, only the explanation).
- A consent statement in plain language that covers all seven elements, asks for an active yes and offers alternatives people can actually use. It does not promise that a setting will keep someone out of the recording.
- Settings chosen for this audience, with reasons, including no recording of breakout rooms by default and, for under-18s, an approved adult supervising every room.
- A named safeguarding contact or a concrete way to identify one, and a disclosure response that includes listening without promising secrecy, writing down what was said and reporting promptly.
- A reference to following the organisation's policy and the law where you work, without claiming one country's rules apply everywhere.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Justified recording decision; complete, plain-language statement; audience-appropriate settings with reasons; a clear disclosure response and named contact |
| Developing | Statement missing storage or deletion, no way to say yes or no, alternatives that are not real choices, or a vague safeguarding response ("deal with it sensitively") |
| Not yet | Assumes joining equals consent, or has no plan for disclosures |

**Sample answer outline (a bootcamp evening lecture)**

- Decision: record the 20-minute explanation only, and only if everyone agrees.
- Statement: "We'll record the first 20 minutes, the explanation, so you can rewatch it. It captures the slides, my voice and video, and any names on screen. We will share it only with this cohort, on the course platform, with downloads turned off where we can, and we ask everyone not to copy or pass it on. We delete it 30 days after the course ends. Please answer yes or no on the sign-up form; you don't need to give a reason. If anyone says no, we won't record the session, and I'll record the explanation on my own afterwards. We stop recording before the practice."
- Settings: breakout rooms never recorded; transcription and AI notes off; participants asked not to record; participant screen sharing on only for the clinic segment.
- Safeguarding: the programme's student support lead; listen, do not promise secrecy, write down what was said, report the same day.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "You teach a recorded live lecture at a coding bootcamp. Before the third session, a learner emails to say they do not want to appear in recordings because of a personal safety concern, but they want to keep attending live.",
              prompt: "What is the best response?",
              options: [
                "Tell them that recording is standard practice and that by attending they accept it",
                "Tell them to leave the live sessions and watch the recordings instead, so that they are never captured",
                "Leave the sessions they attend unrecorded, and ask privately what else would help them take part safely",
                "Keep recording, but have them switch their camera off, use initials and message the producer privately",
              ],
              answer: 2,
              feedback: [
                "This treats attendance as consent and dismisses a safety concern. The learner may stop attending, and you may be acting against your organisation's policy.",
                "This keeps them out of the recording, but it takes away the live practice they asked to keep. Not recording solves the problem without that loss.",
                "The learner keeps live access, and you make no recording. Turn off transcription, AI notes, automatic chat saving and attendance reports too, or ask who can see them and how soon they can be deleted. Ask participants not to record, and tell your organisation why. You can record the explanation separately, with no learners present, for anyone who wants to rewatch it. Other participants can still see or hear the learner in the live call, so ask privately about that as well. Another safe route is to offer a way to take part outside the recorded call.",
                "These steps may reduce what is captured, but they cannot guarantee that the learner stays out. Some platforms do not allow renaming, transcripts and attendance reports can keep the original name, saved chat can include private messages, and their voice is recorded if they speak.",
              ],
              explain: "When being recorded could put someone at risk, do not rely on settings to hide them. Either leave the session unrecorded or let them take part outside the recorded call, and ask privately what else they need.",
            },
            {
              type: "single",
              prompt: "During an online session, a learner sends you a private message disclosing something that suggests they may be at risk of harm, and asks you not to tell anyone. What should you do?",
              options: [
                "Stay calm, say you cannot promise secrecy, record what they said and report it to your designated safeguarding person",
                "Ask detailed questions to find out exactly what happened before deciding whether to report it",
                "Promise to keep it secret so that they keep trusting you, and keep checking in on them",
                "Tell them gently that this is not your role and suggest they speak to someone else they trust",
              ],
              answer: 0,
              feedback: [
                "Correct. You are honest with the learner, explaining that you will only tell the people who need to know to help. You keep an accurate record and promptly pass the concern to the person trained to act on it.",
                "Investigating is not your role, and detailed questioning can cause distress and affect any later inquiry.",
                "You cannot keep this promise, and breaking it later damages trust when the learner most needs it.",
                "Turning the learner away may stop them from telling anyone. Listen, then follow your organisation's procedure.",
              ],
              explain: "Listen, do not promise secrecy, record what was said and report promptly according to your organisation's policy and the law where you work.",
            },
          ],
          takeaways: [
            "Before recording, tell, explain, ask for a clear yes and offer alternatives; store and delete according to policy.",
            "If being recorded could put someone at risk, do not record the session, or let them take part outside the recorded call.",
            "Use organisational channels, avoid one-to-one private video with children outside policy, and have an approved adult supervising every children's breakout room.",
            "On disclosure: listen, do not promise secrecy, write down what was said and report promptly.",
            "Follow your organisation's policy and the law where you work; rules differ between places.",
          ],
        },
        {
          id: "disruption-and-failure-playbook",
          title: "Disruption and technical failure: a playbook",
          objectives: [
            "Choose proportionate settings to prevent disruption for a given audience",
            "Divide the response to disruption between producer and facilitator",
            "Write a failure playbook covering a dropped facilitator, platform failure and lost materials",
          ],
          body: `Most live online sessions run without serious incidents. When something does go wrong, the difference between a short wobble and a lost session is usually whether people knew in advance who would do what. A **failure playbook** is a short written plan for exactly that.

## Preventing disruption

Choose settings that fit the audience and the risk. A closed workshop for twelve colleagues needs fewer controls than an open public event with a link that might be shared.

- **Do not post meeting links publicly.** Use registration or send links directly.
- **Use a waiting room** so that someone admits each person.
- **Limit screen sharing to hosts** by default, and enable participants only when needed.
- **Switch participant annotation off** until you use it.
- **Lock the meeting** once everyone has arrived, if your platform allows, with the producer watching for genuine latecomers. A lock can also keep out people who drop, including the facilitator. Unlock it as soon as someone drops, or rely on the waiting room instead.
- **Restrict chat** in large public sessions if needed, for example to messages to hosts only.

Locking everything down has a cost: participants with no chat and no way to share lose ways to take part. Settings should be proportionate.

## Responding to disruption

When someone shares offensive content, shouts or floods the chat:

- **The producer acts**: removes the person, switches off the misused feature, and locks the meeting if necessary. Check in advance what your platform does when someone is removed, including whether they can rejoin.
- **The facilitator holds the room**: a brief, calm acknowledgement without repeating the content, an apology that people saw it, and either a short pause or a return to the session.
- **Afterwards**: write down what happened, report it according to your organisation's policy, follow up with anyone affected, and review your settings. Describe what happened in words. Do not save, screenshot or forward images that may be illegal, such as sexual images of children. If the session was being recorded, stop the recording. Do not open, copy, share or delete the file. Tell the police or your national reporting hotline that it exists, and ask them what to do with it.

## Technical failure

| If… | Who | Does what |
|---|---|---|
| The facilitator's connection drops | Producer (already co-host) | Unlocks the meeting if it is locked, says the agreed holding line, starts the planned holding activity, messages the facilitator on the backchannel |
| The meeting itself fails | Both | Move to the backup link sent in advance; post an update in the course forum or by email |
| Screen sharing fails | Facilitator | Send the slides or handout as a file or link and talk learners through it |
| Audio fails | Facilitator | Rejoin by phone dial-in; producer runs the chat meanwhile |
| A learner drops | Producer | Unlock the meeting if it is locked; re-send the link; point them to the written instructions |

Make sure a co-host is in place from the start. On some platforms, if the only host leaves, the meeting may end or controls may be lost.

## Worked example: a public community workshop

Marcus runs a free online workshop on spotting online scams for a public library, with Jana as producer. Fifty people have registered.

1. **Minute 12.** Someone who joined through a forwarded link shares offensive images. Jana removes them and switches screen sharing to hosts only, which their playbook says to do first.
2. **Marcus speaks calmly**: "Someone shared something inappropriate. They've been removed. I'm sorry you saw that. Let's take a moment; if anyone wants to talk about it, stay on at the end." He continues with the next example.
3. **Minute 40.** Marcus's home internet fails. Jana uses the holding line from the playbook: "Marcus has lost his connection and will be back shortly. While we wait, type in the chat one scam message you've received recently." She messages Marcus with the dial-in number.
4. **Marcus rejoins by phone** four minutes later, using his downloaded slides as notes, and Jana shares the slides from her own computer.
5. **Afterwards**, they write a short incident note, report the disruption to the library according to its policy, and switch to individual registration links for the next workshop.

Several participants mention in feedback that the session "kept going smoothly despite everything".

## Misconception: "maximum security settings prevent all problems"

Strict settings reduce some risks but can also prevent participation, and no setting prevents a dropped connection. A proportionate set-up plus a rehearsed playbook does more than either alone.

## Common mistakes

- **The facilitator handling disruption alone** while trying to teach.
- **Arguing with a disruptor** or describing what they did in detail.
- **No backup link**, so a failed meeting scatters the group.
- **No co-host**, so the session ends or stalls when the host drops.
- **No follow-up** with people who were affected.

## Where this applies

Every live session needs some version of this playbook. For a small internal session it may be four lines; for a public event or a session with young people, it should be agreed and rehearsed with your organisation's policies in mind.`,
          keyTerms: [
            {
              term: "Failure playbook",
              definition: "A short written plan of who does what when disruption or technical failure happens.",
            },
            {
              term: "Waiting room",
              definition: "A holding area where people wait until a host or co-host admits them.",
            },
            {
              term: "Holding activity",
              definition: "A pre-planned task the producer can run while the facilitator reconnects or a problem is fixed.",
            },
          ],
          exercise: {
            type: "order",
            title: "Respond to a disruption",
            prompt: "A participant in a live online workshop shares offensive content on screen. Put the response steps in a sensible order.",
            items: [
              "The producer stops the screen share, removes the participant and switches off participant sharing",
              "The facilitator briefly and calmly acknowledges what happened, without repeating the content",
              "The facilitator resumes the session or offers a short pause",
              "After the session, record what happened and report it according to your organisation's policy",
              "Review settings and update the playbook before the next session",
            ],
            explain: "Stop the harm and prevent an immediate repeat first. The facilitator then steadies the group and moves on. Recording, reporting and reviewing happen afterwards, so that the response does not take over the session.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You are the producer in a live workshop for 30 people. The facilitator's video freezes mid-sentence, then they disappear from the participant list. You are already a co-host. The playbook gives you a holding line and a holding activity.",
              prompt: "What do you do first?",
              options: [
                "Wait quietly for a minute or two and keep watching the participant list for the facilitator's name to reappear",
                "End the meeting and send everyone the backup link so the facilitator can rejoin there",
                "Carry on teaching the next section of the facilitator's slides yourself until they return",
                "Say the holding line, start the holding activity, and send the facilitator the dial-in details so they can rejoin",
              ],
              answer: 3,
              feedback: [
                "Silence makes participants unsure whether the session is over, and some will leave. Those who stay are likely to start messaging each other about what is happening.",
                "The meeting itself is working; only the facilitator has dropped. Moving everyone loses some participants and is unnecessary.",
                "You may teach content you have not prepared, and the facilitator returns to find the session in a different place from where they left it.",
                "Participants know what is happening and have something useful to do, so few leave. The facilitator gets the information they need to rejoin, and the session picks up where it left off.",
              ],
              explain: "When the facilitator drops, the producer holds the room with the agreed line and activity and helps the facilitator reconnect.",
            },
            {
              type: "single",
              prompt: "Why should a backup meeting link be sent to participants before the session, rather than during it?",
              options: [
                "It means you can run the session without a producer to coordinate the move",
                "Many platforms block links posted in the chat during a live meeting",
                "If the meeting fails, its chat fails at the same moment",
                "Backup links expire unless they are sent out to participants before the session starts",
              ],
              answer: 2,
              feedback: [
                "A backup link does not replace the producer, who still coordinates the move.",
                "Links can usually be posted in the chat. The point is that the chat is not available if the meeting fails.",
                "Correct. When the meeting itself fails, the chat goes with it. Participants need the backup link and instructions beforehand.",
                "This is not a general rule. The reason is that the meeting's own channels disappear when it fails.",
              ],
              explain: "Send the backup link in advance, because a failed meeting takes its chat with it.",
            },
          ],
          takeaways: [
            "Choose proportionate settings: waiting room, host-only sharing and links that are not public, adjusted to the audience.",
            "In disruption, the producer acts and the facilitator holds the room; report and follow up afterwards.",
            "Write and rehearse a failure playbook with a co-host in place, a backup link and materials available offline.",
          ],
        },
        {
          id: "course-summary-and-next-steps",
          title: "Course summary, revision and next steps",
          objectives: [
            "Summarise the key ideas from each module of the course",
            "Plan a live online session with an asynchronous follow-up using the whole toolkit",
            "Make a spaced revision plan and choose a next course",
          ],
          body: `This lesson brings the course together and prepares you for the capstone.

## Recap

| Module | Key ideas | The question to ask yourself |
|---|---|---|
| 1. What changes online | Live, asynchronous, hybrid and blended; social, teaching and cognitive presence; video-call fatigue; split attention; no fixed attention span | Which activities need live time, and how will learners know real people are responding? |
| 2. Preparing | Features, not menus; facilitator and producer; access needs asked privately; captions and materials in advance; run sheets with cues and contingencies | Who does what, on what cue, and can everyone take part? |
| 3. Engagement | All-response chat prompts and waterfalls; polls built from misconceptions; reactions for pace; annotation with alternatives; cameras-optional norms | What evidence of every learner's thinking will I see, and when? |
| 4. Discussion and breakouts | Think, type, talk; warm calling; task, roles, time signal, product and visible instructions; debriefs without round-robins | Could a group start without asking me anything, and what will they bring back? |
| 5. Asynchronous and hybrid | Decision prompts and reply moves; short videos with tasks; room advocate, own devices muted, remote first | Do remote and asynchronous learners take part as fully as anyone else? |
| 6. Safety and troubleshooting | Tell, explain, ask, offer, store, delete; safeguarding boundaries; proportionate settings; producer acts, facilitator holds the room; backup link | If something goes wrong, does everyone know what to do? |

## Worked example: putting it together

Niamh runs workplace training on data protection and must deliver it online for the first time to 20 staff across two sites.

1. **Modes.** The policy walkthrough becomes three short videos with a quiz. The 60-minute live session is kept for case discussion.
2. **Preparation.** A colleague, Ben, is producer. They write a run sheet with cues and rehearse it from a participant's view. The invitation asks about access needs and includes a backup link.
3. **Engagement.** She opens with a cameras-optional statement and a chat waterfall: "Is this email a breach: yes, no or depends?"
4. **Breakouts.** Threes work on a case with written instructions at the top of a shared document. The debrief picks two contrasting decisions.
5. **Follow-up.** A forum prompt asks each person to find one process in their own team that the session made them question, and to reply to a colleague from the other site.
6. **Safety.** She records only the opening explanation, after everyone has agreed to a statement covering storage and deletion.
7. **Evaluation.** She reviews quiz results, the breakout products and a short feedback form, then writes down two changes for next time.

## Evaluating a session

Satisfaction ratings tell you whether people enjoyed a session, not what they learned. Ask about specifics, and compare feedback with other evidence.

**Three useful feedback questions**: "What can you now do that you could not do before?" "Where did you get stuck or lost?" "What one change would have helped you most?" Use a form that does not collect names, and tell a small group that you may still recognise their answers.

Then set out each piece of evidence in a table. Here is one row from Niamh's evaluation.

| Evidence | What it suggests | What else could explain it | Change to make |
|---|---|---|---|
| 7 of 20 people chose "not a breach" for an email sent to the wrong colleague; two forms say "I wasn't sure what counts" | The definition of a breach was not clear enough | The question wording may have been confusing | Add two contrasting examples to video 1, and reword the question |

Look for at least two sources that agree before you make a large change. Name the part of the plan that each change affects, so that you can check next time whether it worked.

## Common mistakes when you apply this course

- **Using every technique at once.** Choose what the purpose needs.
- **Planning content and forgetting operations.** The run sheet and playbook are part of the teaching.
- **Skipping the rehearsal.** Most problems appear in the first walk-through.

## Self-check

You are ready to move on if you can:

- assign activities to live or asynchronous time and justify the choice;
- plan moves for social, teaching and cognitive presence;
- write a run sheet with producer cues, a chat bank and contingencies;
- prepare captions, accessible materials and low-bandwidth options;
- run a chat waterfall and write a diagnostic poll;
- state cameras-optional and inclusive communication norms;
- write breakout instructions and debrief without a round-robin;
- design a forum prompt with reply moves and an asynchronous video with a task;
- set up a hybrid room with an advocate and safe audio;
- write a recording-consent statement and a failure playbook;
- evaluate a session by linking evidence to specific changes.

## Spaced revision plan

| When | What to do (about 15 minutes) |
|---|---|
| In 2 days | Without notes, write the recap table's six questions, then check |
| In 1 week | Write breakout instructions for a session you teach and test them on a colleague |
| In 3 weeks | Rewrite one forum prompt or video plan using this course |
| In 2 months | Review your capstone evaluation: which changes did you make, and what happened? |

## Recommended next courses

- [Inclusive Group Learning](#/course/inclusive-group-learning): belonging, Universal Design for Learning and equitable participation in any setting.
- [Peer Instruction Techniques](#/course/peer-instruction-techniques): the full vote, discuss and revote cycle, including online.
- [Facilitator Training Program Design](#/course/facilitator-training-program-design): train other people to facilitate well.
- [Running a Beginner Workshop](#/course/running-a-beginner-workshop): revisit session arcs, live demonstration and closing.

## Where this applies

Your next step is the capstone: a 60-minute live online session with an asynchronous follow-up, planned, run and evaluated.`,
          keyTerms: [
            {
              term: "Online facilitation toolkit",
              definition: "The techniques from this course: mode choice, presence, roles, run sheets, access preparation, engagement tools, breakouts, asynchronous design, hybrid set-up, consent and playbooks.",
            },
            {
              term: "Spaced revision",
              definition: "Reviewing material in several shorter sessions spread out over time, rather than in one long session.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Plan your capstone session",
            prompt: `Prepare for the capstone by planning, in note form:

1. The topic, the learners and the one outcome your 60-minute live session will aim for.
2. What learners will do asynchronously before or after the session, and why that part does not need live time.
3. Who will be your producer, or how you will simplify if you work alone.
4. The two engagement techniques and the breakout activity you will use, and the evidence each will give you.
5. Your main accessibility measures and your recording decision.
6. How you will collect feedback and what you will look at to evaluate the session.`,
            guidance: `**What a strong answer contains**

- A specific group and a single outcome that is realistic for 60 minutes.
- A clear split between live and asynchronous work, justified by what each activity needs.
- A producer plan, or a realistic solo plan that reduces technical load.
- Techniques chosen for the evidence they give, not for variety.
- Accessibility measures that go beyond captions, and a justified recording decision.
- A feedback method plus at least one other source of evidence, such as breakout products or poll results.

**Mini-rubric**

| Level | Description |
|---|---|
| Strong | Specific group and outcome; justified mode split; producer plan; purposeful techniques; access and recording decided; feedback and evidence planned |
| Developing | Outcome too broad, techniques chosen for variety, or no plan for evidence beyond a satisfaction rating |
| Not yet | No specific session, or no asynchronous follow-up |

**Sample answer outline**

- Topic: writing clear bug reports, for 10 volunteers on an open-source project's triage team. Outcome: write a bug report another volunteer can reproduce without asking questions.
- Asynchronous: a 5-minute video on the report template before the session; afterwards, each person rewrites one real report and comments on a colleague's.
- Producer: a fellow maintainer runs rooms, chat and captions.
- Techniques: a waterfall on "What's missing from this report?"; a poll on which of three reports is reproducible; breakouts in threes rewriting a weak report into the shared document.
- Access: materials in advance, captions with a key-terms list, cameras optional. Record the 8-minute explanation only, if everyone agrees.
- Evaluation: a three-question feedback form, plus checking whether the rewritten reports can be reproduced.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A colleague is preparing their first live online session. They have spent two days on slides and have not yet decided who will produce, what learners will do in breakout rooms, or what happens if their connection drops.",
              prompt: "What would you advise?",
              options: [
                "Agree roles, write a run sheet with breakout instructions and a playbook, and rehearse; leave the slides alone",
                "Cancel the breakouts and present the slides, with a question-and-answer slot at the end",
                "Plan to improvise roles and contingencies on the day, since every session is different",
                "Keep improving the slides, adding animations and a clearer visual style to each one",
              ],
              answer: 0,
              feedback: [
                "Operations and activities are where first online sessions usually fail. With roles agreed, written breakout instructions and a playbook, the session is likely to run smoothly, and learners spend their time working rather than waiting.",
                "A presentation is simpler, but learners lose practice and discussion, and the colleague will have little evidence of whether anyone learned.",
                "Improvising roles under pressure usually means the facilitator does everything, and a dropped connection becomes a lost session.",
                "Polished slides will not help if breakout groups do not know what to do or the session stalls when the connection drops.",
              ],
              explain: "Online sessions depend on operations: roles, run sheet, visible instructions and a failure playbook matter more than additional slide polish.",
            },
            {
              type: "single",
              prompt: "Which pair of questions best summarises good engagement design and good breakout design?",
              options: [
                "\"What evidence of every learner's thinking will I see?\" and \"Could a group start without me?\"",
                "\"Is the chat busy throughout?\" and \"Did the session finish on time?\"",
                "\"Are most cameras on?\" and \"Did every group report back in turn?\"",
                "\"How many different tools can I use?\" and \"How long should breakouts last?\"",
              ],
              answer: 0,
              feedback: [
                "Correct. Engagement is about evidence from everyone, and breakouts depend on instructions clear enough to start without asking the facilitator.",
                "A busy chat is not evidence of understanding, and finishing on time is necessary but not sufficient.",
                "Cameras and round-robin reports are weak measures of engagement and of breakout quality.",
                "The number of tools and the length of breakouts matter less than purpose and design.",
              ],
              explain: "The core questions are about evidence of thinking and instructions that work without the facilitator.",
            },
          ],
          takeaways: [
            "Online facilitation combines learning design with operations: roles, run sheets, access and playbooks.",
            "Use the recap questions to check any online session plan.",
            "Evaluate with specific feedback questions and at least one other source of evidence, then link each change to evidence.",
            "Revise in short, spaced sessions, and use the capstone to put the whole toolkit into practice.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A volunteer at an online youth mentoring programme tells you that a 15-year-old mentee has asked to continue their conversations on a personal messaging app \"because it's easier\".",
            prompt: "What should the volunteer do?",
            options: [
              "Agree, but only during the programme's usual hours, and keep to exactly the same conduct rules as on the platform",
              "Agree, and move to the messaging app straight away, as the mentee requested",
              "Explain kindly that contact stays on the platform and tell the coordinator, because the policy requires it",
              "Stop responding to the mentee until the programme coordinator has decided what to do about the request",
            ],
            answer: 2,
            feedback: [
              "Time limits and borrowed rules do not solve the problem. Contact is still private and outside the organisation's view.",
              "Moving to a personal app takes contact outside the organisation's oversight. This is exactly the kind of boundary safeguarding policies exist to keep, whatever the intention.",
              "The relationship continues on the programme's platform, within visible, organisational channels, which protects both the mentee and the volunteer. Telling the coordinator, as the policy requires, means the request is on record and any pattern can be noticed.",
              "Going silent may confuse or upset the mentee and damage the relationship. The volunteer can keep the boundary and still respond.",
            ],
            explain: "Keep contact with young people in organisational channels, explain the boundary kindly, and report requests for private contact according to your organisation's policy.",
          },
          {
            type: "scenario",
            scenario: "Ten minutes into an open public webinar, several participants start posting abusive messages in the chat. Your producer is with you, and the platform allows chat to be restricted to hosts only.",
            prompt: "What is the best response?",
            options: [
              "End the webinar immediately and reschedule it as a registered, invitation-only session",
              "Read out the abusive messages so that everyone knows exactly what happened and why it is wrong",
              "The producer removes the abusers and limits chat to hosts; you briefly acknowledge it, apologise and carry on",
              "Debate with the participants in the chat to show calmly and clearly that their views are wrong",
            ],
            answer: 2,
            feedback: [
              "Ending may sometimes be necessary, but here the tools exist to stop the disruption. Ending penalises everyone else and rewards the disruptors.",
              "Repeating abuse spreads it further and can distress participants a second time.",
              "The harm stops quickly, the group is acknowledged, and the session continues, with questions collected by message to hosts as a safer route. Afterwards you can report the incident and review the registration process.",
              "Debating gives disruptors the attention they want and keeps the abuse in front of everyone.",
            ],
            explain: "In disruption, the producer removes and restricts, the facilitator acknowledges briefly and continues, and the incident is reported and reviewed afterwards.",
          },
          {
            type: "scenario",
            scenario: "A university lecturer has recorded every seminar, including breakout rooms, and posts the recordings on a public video site so that students can rewatch them. Students were told at enrolment that \"sessions may be recorded\".",
            prompt: "What should the lecturer change first?",
            options: [
              "Nothing, as long as the enrolment notice says that sessions may be recorded",
              "Ask students who object to leave the seminar before the recording starts each week",
              "Stop recording breakouts, restrict access and explain the alternatives",
              "Add edited captions to the public recordings so that they are accessible to every student who wants to rewatch them",
            ],
            answer: 2,
            feedback: [
              "A vague notice at enrolment does not explain what is recorded, who sees it or for how long, and it offers no alternatives. Students' discussion is publicly available without real consent.",
              "Students should not have to choose between privacy and taking part. Genuine alternatives keep them in the seminar.",
              "This addresses the biggest problems: private small-group discussion being recorded, public access, and consent without explanation or choice. The statement should also say who can see the recordings and when they are deleted. From now on, students should also be asked for a clear yes. The lecturer should take down the recordings already posted and ask the institution what to do with them.",
              "Captions improve access, but the recordings are still public and include breakout discussions recorded without real consent.",
            ],
            explain: "Recording consent means telling people what is recorded and why, getting their active agreement, storing and sharing recordings according to policy, deleting them on schedule and offering real alternatives.",
          },
          {
            type: "multi",
            prompt: "Which of these should a recording-consent statement include? Select all that apply.",
            options: [
              "A line saying that staying means consent to any future use",
              "What will be captured, such as video, audio, names and chat",
              "Who will be able to watch the recording and where it will be stored",
              "When the recording will be deleted",
            ],
            answers: [1, 2, 3],
            feedback: [
              "No. This removes real choice and claims a consent people have not given.",
              "Yes. People need to know what is captured to make a choice.",
              "Yes. Access and storage are central to whether people are comfortable.",
              "Yes. Retention and deletion should be stated, according to your organisation's policy.",
            ],
            explain: "A consent statement explains what is captured, why, who sees it, where it is stored and when it is deleted. It asks for a clear yes or no and offers alternatives.",
          },
          {
            type: "order",
            prompt: "Put these elements of preparing a failure playbook in a sensible order.",
            items: [
              "List the failures most likely for this session, such as a dropped facilitator or disruption",
              "Assign who responds to each one and what they do",
              "Write the exact holding line and holding activity",
              "Rehearse one failure with the producer before the session",
              "After the rehearsal, send participants the backup link and what to do if they are disconnected",
            ],
            explain: "Identify the failures, assign responses, script the words and rehearse so the plan works under pressure. After the rehearsal, give participants the backup link and instructions in advance.",
          },
          {
            type: "fill",
            prompt: "A holding area where participants wait until a host or co-host admits them is called a waiting ____.",
            accept: ["room", "waiting room", "lobby"],
            explain: "A waiting room, sometimes called a lobby, lets the producer admit expected participants and keep out people who should not be there.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Design, facilitate and evaluate a live online session with an asynchronous follow-up",
    brief: `You are going to plan, run and evaluate a **60-minute live online session** on a topic you can teach, followed by an **asynchronous follow-up** that learners complete afterwards. Choose a narrow, practical outcome that a group can make real progress on in an hour: for example, writing a clear bug report, giving feedback on a colleague's draft, using a spreadsheet lookup, or handling a common customer query.

Your submission is a **facilitation pack** with ten parts:

1. **Session design.** The learners, one outcome, and which activities are live and which are asynchronous, with reasons.
2. **Run sheet.** Clock times, segments, facilitator actions, producer actions with cues, what is on screen and in the chat, a contingency for each segment, and at least one segment marked as cuttable. Include your chat bank.
3. **Slides and materials.** Slides, handouts and the shared document learners will use.
4. **Breakout instructions.** Written in full: task, roles, time and signal, product and where it goes, plus your debrief plan.
5. **Engagement plan.** The planned points where every learner responds (chat waterfall, poll, annotation or breakout product), the evidence each gives you and what you will do with it.
6. **Accessibility plan.** Your access-needs question, materials sent in advance, captions and key terms, spoken descriptions, low-bandwidth options, cameras-optional and communication norms, and alternatives to any mouse-only tool and, for phone callers, to chat and polls.
7. **Recording-consent statement**, or a justified decision not to record, plus your safeguarding notes.
8. **Failure playbook.** Who does what if the facilitator drops, someone causes disruption, the meeting fails, or screen sharing fails, including the exact holding line.
9. **Asynchronous follow-up.** A forum prompt with deadlines and a reply move, or a short video with a task and a check.
10. **Feedback and evaluation.** How you collected feedback, what the evidence showed, and at least three changes you would make, each linked to evidence.

### Who to run it with

The best evidence comes from **a real group**: learners, colleagues, volunteers or students you already work with. If no group is available, **rehearse with at least three peers, friends or colleagues** playing learners. Give each a short brief: for example, one keeps their camera off and contributes only in the chat, one relies on captions, and one dials in by phone. With only three learners, have each write their own product, or run the breakout task twice, so that you have products to contrast. Ideally, ask a fourth person to act as your producer. If you cannot run a live session at all, use the **provided case** below: build parts 1 to 9 for the same session, then write part 10 by evaluating the case log as if it were your own delivery. Where a check asks for something only a live session can produce, use the provided-case alternative written beside it.

### The provided case (fictional)

This case is invented for practice. Its numbers describe one imaginary session, not research findings.

**Session.** "Giving useful code-review comments", 60 minutes live, for 16 junior developers in a company's onboarding programme. Facilitator and producer. Asynchronous follow-up: each person reviews a real pull request and posts two comments in a forum thread, then replies to a colleague.

**Session log.**

- **10.00 to 10.07.** Welcome took seven minutes instead of five: three people could not find the link and messaged the producer. Captions on. Cameras-optional norm stated.
- **10.07.** Poll: "Which of these four comments is most useful to the author?" Results: 9 chose the correct comment (specific, with a reason and a suggestion); 5 chose "Looks good to me, nice work!"; 2 chose a comment that rewrote the code without explanation.
- **10.12.** Chat waterfall: "Rewrite this comment to be more useful." 14 of 16 answered. Several rewrites were specific but harsh in tone.
- **10.20.** Breakouts for the 14 people still present, as two had been called away (four rooms of three and one pair). The producer took three minutes to create rooms because they had not been built in advance. Instructions were spoken and then broadcast; one room asked, "What do we put in the document?"
- **10.24.** One learner dropped and rejoined to find their room gone; the producer moved them into another room.
- **10.48.** Debrief: each room reported in turn. The first three took eleven minutes, so the fourth and fifth were rushed; the session finished at 11.04, four minutes late.
- **Throughout.** Automatic captions repeatedly turned "linter" into another word. One participant who uses captions asked in the chat what the word was.

**Breakout products (from the shared document).** Room A: three strong comments. Room B: two comments, one with no reason. Room C: section empty except a heading. Room D: three comments, all specific, one harsh. Room E (the pair): one comment and the note "ran out of time".

**Asynchronous follow-up.** 11 of 16 posted comments; 4 replied to a colleague.

**Feedback (anonymised, from a three-question form, 12 responses).** "The poll made me realise I write 'LGTM' too much." "Breakout was confusing at first." "Captions kept getting key words wrong." "I liked typing before speaking." "Ran over and I missed the start of my next meeting." "Would like an example of a kind but direct comment."

### Consent and privacy

You are collecting information about real people. Tell participants in advance that this is a practice session for a course and how you will use their feedback, chat and poll answers and breakout work, and let them opt out. Collect feedback anonymously and report it without names or identifying details. With a very small group, tell people you may recognise their answers. Record the session only if every participant explicitly agrees. If anyone says that being recorded could put them at risk, do not record. Store any recording according to your organisation's policy (if you have no organisation, use an access-controlled account that only you can open, not a shared or public folder), and delete it once your evaluation is written. Never record breakout rooms. If any participant is under 18, or is someone your organisation considers an adult at risk, follow your organisation's policy and the law where you work: do not record, and do not collect data, without the permission that policy requires. If in doubt, use the peer or provided-case route.

### Time

Plan for about **540 minutes** (nine hours) of work in total: session design about 60 minutes; run sheet and chat bank about 75 minutes; slides, handouts and shared document about 75 minutes; engagement plan and breakout instructions about 60 minutes; accessibility plan, consent statement and failure playbook about 45 minutes; technical rehearsal about 45 minutes; setting up and running the live session about 75 minutes; the asynchronous follow-up about 45 minutes; and collecting feedback, analysing evidence and writing the evaluation about 60 minutes.

Allow at least two calendar weeks, because participants need notice and a forum needs time for posts and replies.`,
    requirements: [
      "The run sheet covers 60 minutes with clock times that add up, separate facilitator and producer columns, at least four explicit producer cues, a chat bank, a contingency for every segment that depends on technology, and at least one segment marked as cuttable",
      "The engagement plan names at least three points where every learner responds, the evidence each gives, and the decision you will make from it; at least one poll has options built from named misconceptions",
      "The breakout instructions state the task, roles, time and signal, the product and where it goes, are written where they stay visible inside rooms, and are followed by a debrief plan that is not a round-robin",
      "The accessibility plan includes a private access-needs question, materials sent in advance, a captions plan with key terms, spoken descriptions of visuals, a low-bandwidth option, cameras-optional and communication norms, and an alternative to every mouse-only tool and, for phone callers, to chat and polls",
      "The recording-consent statement covers what is captured, why, who can see it, where it is stored, when it is deleted, how each person says yes or no, and the alternatives (or a justified decision not to record), and the failure playbook names an owner, an action and exact words for a dropped facilitator, disruption, meeting failure and screen-sharing failure",
      "The asynchronous follow-up is either a forum prompt with two deadlines and a specific reply move, or a short video with a task and a way to check it, with captions and a transcript",
      "The evaluation uses anonymised feedback gathered with consent (or the provided case) plus at least one other source of evidence, and proposes at least three specific changes, each linked to a piece of evidence",
    ],
    milestones: [
      {
        id: "session-design",
        title: "Design the session and its follow-up",
        description: "Choose the group, the outcome and the split between live and asynchronous work.",
        checks: [
          "You have written one outcome that is achievable in 60 minutes and observable in learners' work",
          "Each planned activity is labelled live or asynchronous with a one-line reason",
          "You know who your producer is, or you have listed how you will reduce technical load working alone",
        ],
      },
      {
        id: "run-sheet-and-materials",
        title: "Write the run sheet and prepare materials",
        description: "Produce the timed run sheet, chat bank, slides and shared document.",
        checks: [
          "The run-sheet times add up to 60 minutes, including transitions and a buffer",
          "Every producer action has a cue (a phrase or a time)",
          "Every link and instruction in the chat bank matches the wording on the slides and in the shared document",
        ],
      },
      {
        id: "engagement-breakouts-access",
        title: "Plan engagement, breakouts and access",
        description: "Write the engagement plan, breakout instructions and accessibility plan.",
        checks: [
          "Each engagement point states the evidence it produces and what you will do with it",
          "A person who has not seen your plan can read the breakout instructions and say what to do first",
          "Every tool you plan to use has been checked for keyboard access or given an alternative",
        ],
      },
      {
        id: "safety-and-rehearsal",
        title: "Prepare for safety and failure, then rehearse",
        description: "Write the consent statement and failure playbook, send joining information with a backup link, and rehearse with your producer.",
        checks: [
          "Joining instructions, including the backup link and access question, went to participants before the session (provided-case route: you have written the message in full)",
          "You rehearsed at least one failure, such as the facilitator dropping, and the producer used the holding line (provided-case route: you talked the drill through with another person, or wrote it as a step-by-step walkthrough)",
          "Problems found in the rehearsal or walkthrough are listed with the change you made",
        ],
      },
      {
        id: "deliver-and-follow-up",
        title: "Deliver the session and launch the follow-up",
        description: "Run the live session (or use the provided case), then launch the asynchronous follow-up.",
        checks: [
          "Your session notes record planned and actual times for each segment (provided-case route: compare your run sheet with the times in the case log)",
          "Breakout products and poll or chat results are saved, without names (provided-case route: use the products and results in the case)",
          "The asynchronous follow-up was posted with its deadlines and reply move or task (provided-case route: it is written in full, ready to post)",
        ],
      },
      {
        id: "evaluate",
        title: "Collect feedback and evaluate",
        description: "Gather feedback, analyse it alongside other evidence and write your changes.",
        checks: [
          "Feedback is anonymised and gathered with consent (or taken from the provided case)",
          "At least one source of evidence besides feedback, such as breakout products or follow-up completion, is analysed",
          "Each proposed change names the evidence it responds to and the part of the pack it changes",
        ],
      },
    ],
    testCases: [
      {
        name: "Cold-read breakout test",
        steps: "Give your breakout instructions to someone who has not seen your plan. Without explaining anything, ask them what they would do in the first minute and what their group must bring back.",
        expected: "They describe the first step and the product correctly, without asking you a question.",
      },
      {
        name: "Facilitator-drop drill",
        steps: "In rehearsal, leave the meeting without warning. Time how long it takes your producer to say the holding line and start the holding activity, then rejoin using your backup route.",
        expected: "The producer speaks within about 30 seconds using the playbook's words, the group has a task while you are away, and you rejoin without anyone being lost. On the provided-case route, your walkthrough states who speaks, the exact words, the holding task and how you rejoin.",
      },
      {
        name: "Run-sheet arithmetic check",
        steps: "Add up the segment lengths in your run sheet, and find each technology-dependent segment's contingency and each producer action's cue.",
        expected: "The total is 60 minutes including transitions and a buffer, every technology-dependent segment has a contingency, and no producer action lacks a cue.",
      },
      {
        name: "Access walkthrough",
        steps: "Join your rehearsal, or a test meeting on the provided-case route, as a participant using only the keyboard, with captions on and your camera off. Try every activity in the session.",
        expected: "You can complete or take part in every activity by keyboard or through a stated alternative, and the captions plan covers the key terms that came up.",
      },
      {
        name: "Consent statement check",
        steps: "Ask someone to read your recording-consent statement once, then answer: What is recorded? Why? Who can see it? When is it deleted? How do I say yes or no? What happens if I say no?",
        expected: "They answer all six questions correctly from the statement alone.",
      },
    ],
    rubric: [
      {
        criterion: "Session design and run sheet",
        levels: {
          excellent: "A focused outcome; a justified split between live and asynchronous work; a run sheet whose times add up with transitions and buffer, explicit producer cues, a chat bank, specific contingencies and a sensible cuttable segment",
          proficient: "A clear outcome and a usable run sheet, but some cues are vague, transitions are tight or contingencies are general",
          developing: "A broad outcome; the run sheet lists topics without times, roles or contingencies",
        },
      },
      {
        criterion: "Engagement, discussion and breakouts",
        levels: {
          excellent: "Every engagement point produces evidence from all learners and is linked to a decision; poll options are built from misconceptions; breakout instructions pass the cold-read test; the debrief selects and contrasts products",
          proficient: "Engagement points and breakouts are sound, but some evidence is not used, or instructions need small clarifications",
          developing: "Engagement relies on \"any questions?\" or reactions; breakout instructions lack a product or time signal; the debrief is a round-robin",
        },
      },
      {
        criterion: "Accessibility and inclusive communication",
        levels: {
          excellent: "Access needs asked privately in advance; materials, key terms and captions prepared; visuals described; low-bandwidth and keyboard alternatives in place; cameras-optional and chat-and-voice norms stated and practised",
          proficient: "Most measures are in place, but one (for example key terms for captions, or a keyboard alternative) is missing",
          developing: "Accessibility limited to switching on automatic captions, or cameras required",
        },
      },
      {
        criterion: "Safety, privacy and failure readiness",
        levels: {
          excellent: "A complete, plain-language consent statement that asks for active agreement, or a justified decision not to record; safeguarding notes that follow organisational policy; a rehearsed playbook (or, on the provided-case route, one tested by walkthrough) with owners, actions and exact words for each failure",
          proficient: "Consent and playbook are present, but one element (deletion, how agreement is given, a named owner, or rehearsal) is missing",
          developing: "Joining is treated as consent, or no plan exists for disruption or a dropped facilitator",
        },
      },
      {
        criterion: "Asynchronous follow-up",
        levels: {
          excellent: "A decision-style forum prompt with two deadlines and a specific reply move, or a short captioned video with a task and a check, clearly linked to the live outcome",
          proficient: "A usable follow-up, but the reply move or check is general",
          developing: "A reflection prompt or a recording of the live session with no task",
        },
      },
      {
        criterion: "Evaluation and improvement",
        levels: {
          excellent: "Feedback is gathered with consent and anonymised, analysed alongside products, timings or follow-up completion; three or more specific changes, each linked to evidence and to the part of the pack it changes",
          proficient: "Evidence is used, but some changes are general or not clearly linked to a specific observation",
          developing: "The evaluation is a summary of satisfaction comments, with changes such as \"make it more engaging\"",
        },
      },
    ],
    estimatedMinutes: 540,
    stretch: [
      "Run the session again in a hybrid format with a room advocate, and compare contributions from remote and in-room participants",
      "Ask a colleague to observe the live session using your engagement plan as a checklist, and compare their notes with your own evaluation",
      "Train a new producer using your run sheet and playbook, then hand over the producer role for a second run and give them feedback",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A nursing school wants to move a weekly three-hour in-person skills seminar online for students on clinical placements with varied shift patterns. The seminar includes a one-hour lecture, a case discussion and a quiz.",
        prompt: "Which design is most likely to work?",
        options: [
          "Turn the lecture into short videos, make the quiz self-marking, and offer a shorter live case discussion twice",
          "Run the full three hours live on video, record it in full and post it the same evening for anyone on shift",
          "Make everything asynchronous, including the case discussion, using a forum so that shifts no longer matter",
          "Keep the three-hour session but add a quick game or poll every ten minutes throughout",
        ],
        answer: 0,
        feedback: [
          "Solo work moves to flexible time, and live time is used for discussion that benefits from immediate response. Offering the discussion at two different times widens access for shift workers, so more students are likely to take part regularly.",
          "Students on shift get a three-hour recording dominated by other people's discussion, and those attending live face a long, tiring call.",
          "Flexibility improves, but students lose live discussion of cases, where hearing others' clinical reasoning in real time is most valuable.",
          "The session stays long and passive, and the changes rest on the myth of a fixed attention span. Students are likely to finish tired.",
        ],
        explain: "Use live time for activities that need an immediate response, move solo work into asynchronous time, and plan access for people who cannot attend at one fixed time.",
      },
      {
        type: "single",
        prompt: "Which statement about attention in online sessions is accurate?",
        options: [
          "Attention online works the same way as in a room, so no design changes are needed",
          "There is no fixed attention span, because attention depends on the task, the learner and what competes for it",
          "Adults can concentrate for as long as needed, provided the content is important to them",
          "Learners can concentrate for exactly ten minutes, so the activity should change every ten minutes without fail",
        ],
        answer: 1,
        feedback: [
          "Fatigue and split attention are commonly reported to be greater online, so design does need to change.",
          "Correct. A fixed-minute rule is a myth. Plan regular, purposeful activity and real breaks instead, which is the useful principle behind it.",
          "Long passive stretches on video calls are commonly reported to be tiring, whatever the content.",
          "This is a common myth. Following it rigidly can lead to frantic switching that adds load.",
        ],
        explain: "Attention varies with task, learner and load. Design for regular, purposeful activity rather than a timer.",
      },
      {
        type: "scenario",
        scenario: "You are about to run a live online training session for 35 people on your own. No producer is available. In past sessions you lost several minutes setting up polls and breakout rooms and missed chat questions.",
        prompt: "What is the best way to prepare?",
        options: [
          "Drop all polls, chat and breakouts and present a tightly scripted set of slides",
          "Build polls and rooms in advance, pin all links in one message, and plan chat checkpoints and a playbook",
          "Give every participant co-host permissions so that someone can always help if you get stuck",
          "Plan to set up polls and breakout rooms live during the session, as you have done in earlier sessions",
        ],
        answer: 1,
        feedback: [
          "This removes the evidence and participation that make online sessions work, and learners will have little to do for an hour.",
          "Solo facilitators need to reduce the live technical load. With polls and rooms built in advance, fixed points to read the chat and a plan for a dropped connection, you can keep the interactive elements and still notice questions.",
          "Thirty-five co-hosts may all be able to remove people, share screens or close rooms. One mistake or prank could disrupt the session.",
          "Setting up live is what cost you minutes and chat questions before, so doing it again will repeat the same losses.",
        ],
        explain: "Without a producer, move as much technical work as possible before the session, and plan when you will check the chat.",
      },
      {
        type: "multi",
        prompt: "A participant tells you in advance that they use a screen reader and a keyboard rather than a mouse. Which preparations help? Select all that apply.",
        options: [
          "Putting key instructions inside images on the slides so that they stand out",
          "Offering a way to take part by chat in place of annotating the shared screen",
          "Asking them to tell the group about their disability so others understand",
          "Sending slides and materials in an accessible format before the session",
        ],
        answers: [1, 3],
        feedback: [
          "No. Text inside images cannot be read by a screen reader. Put instructions in real text and describe important visuals aloud.",
          "Yes. Annotation tools are often hard to use with a screen reader or keyboard.",
          "No. Disclosure is their choice. You need to know what to adjust, not to explain their needs to others.",
          "Yes. They can read materials with their screen reader at their own pace.",
        ],
        explain: "Materials in advance, real text rather than images of text, spoken descriptions and alternatives to mouse-based tools support screen-reader and keyboard users; disclosure is never required.",
      },
      {
        type: "scenario",
        scenario: "In a live online workshop for new support staff, you ask, \"Is everyone clear on the escalation process?\" Twenty thumbs-up reactions appear. The next morning, several staff escalate tickets incorrectly.",
        prompt: "What should you do differently in the next workshop?",
        options: [
          "Ask people to type \"yes\" in the chat instead of using reactions, and count the replies",
          "Repeat the explanation of the process twice, with a slide summarising each step and a flowchart handout",
          "Run a poll on which team a sample ticket goes to, so that each wrong answer reveals a common mistake",
          "Ask people to keep cameras on so that you can see whether anyone looks confused",
        ],
        answer: 2,
        feedback: [
          "Typing \"yes\" is the same weak signal as a thumbs-up. It shows willingness to move on, not understanding.",
          "Repetition without a check still gives you no evidence of understanding, and the same mistakes may follow.",
          "A diagnostic poll gives each person a decision to make and shows you which mistake each wrong answer represents. You can correct misunderstandings before staff use the process for real.",
          "Faces rarely reveal misunderstanding of a process, and compulsory cameras add other costs.",
        ],
        explain: "Reactions show willingness to move on. A question that produces different answers for different understandings gives real evidence.",
      },
      {
        type: "fill",
        prompt: "A set of pre-written links and instructions, ready to paste into the chat during a live session, is called a chat ____.",
        accept: ["bank", "chat bank"],
        explain: "A chat bank saves time during the session and keeps instructions consistent with what the facilitator says.",
      },
      {
        type: "scenario",
        scenario: "You plan a 12-minute breakout in which groups of five will \"discuss the case study\". A colleague reviewing your run sheet says the design is likely to fail.",
        prompt: "Which revision addresses the most important weaknesses?",
        options: [
          "Keep the design but visit every room in turn to explain the task again, in more detail, as each group starts",
          "Replace the breakout with a whole-group discussion so that you can control it",
          "Increase the time to 20 minutes and keep the groups of five discussing the whole case",
          "Use threes with roles, a specific decision, a product and clear written steps",
        ],
        answer: 3,
        feedback: [
          "Explaining in each room uses most of the time and leaves groups waiting for you. Clear written instructions are far more efficient.",
          "Whole-group discussion gives far fewer people the chance to talk. The design problem is fixable without losing small-group work.",
          "More time does not fix an unclear task or the lack of a product. Groups may simply discuss vaguely for longer.",
          "Groups of three give everyone more talking time, roles and a specific decision let groups start at once, and a product in a shared document, a ten-minute warning and instructions at the top of the document give you something to debrief. The groups are likely to return with useful work.",
        ],
        explain: "Strong breakouts have a specific task, roles, a time signal, a product and instructions that stay visible.",
      },
      {
        type: "order",
        prompt: "Put these steps for a think, type, talk discussion in order.",
        items: [
          "Pose a specific question",
          "Give silent thinking time",
          "Ask everyone to type an answer in the chat",
          "Describe the pattern of answers aloud",
          "Choose two people from that pattern and warn them that you will invite them to expand, with an option to pass",
          "Connect a speaker's point to another learner's answer",
        ],
        explain: "Everyone thinks and commits in writing before anyone speaks. The pattern then guides whom you invite, with notice and a pass, and you build discussion by linking learners' ideas.",
      },
      {
        type: "scenario",
        scenario: "Your organisation runs a hybrid workshop: 14 people in a meeting room with a single speakerphone, and 10 remote. Remote participants say they can hear you but not the room's questions, and their hands go unnoticed.",
        prompt: "Which change will help most?",
        options: [
          "Ask remote participants to type their questions in the chat, and set aside time at the end to read them all out",
          "Ask in-room participants to unmute their own laptop microphones so that remote participants can hear their questions",
          "Appoint a room advocate, repeat questions from the room, and start each discussion with a remote participant",
          "Move the speakerphone closer to the facilitator's position at the front of the room",
        ],
        answer: 2,
        feedback: [
          "Questions answered at the end cannot shape the session, and remote participants still cannot hear the room.",
          "Several open microphones in one room cause echo and feedback for everyone, making the audio worse.",
          "Repeating questions lets remote participants hear what the room asked, a named person notices their raised hands, and starting with them lets them take part as early as anyone. They are likely to contribute rather than watch.",
          "The facilitator was already audible. The problem is hearing the room and noticing remote participants.",
        ],
        explain: "Hybrid equity needs someone whose job is to notice remote participants, room questions that remote people can hear, and turn-taking that includes remote people first. Extra laptop microphones in the room make the audio worse.",
      },
      {
        type: "single",
        prompt: "Which forum design is most likely to produce conversation rather than separate posts?",
        options: [
          "A prompt asking each learner for a careful 300-word summary of the reading, posted by Sunday evening",
          "A prompt to which the facilitator replies first, to every post, within an hour",
          "A prompt asking learners to post their reflections on the week, with a firm requirement of at least two posts each",
          "A prompt to pick one of three approaches by Wednesday, then reply to a different view by Sunday",
        ],
        answer: 3,
        feedback: [
          "Summaries tend to be similar and give no reason to respond to anyone.",
          "Fast expert replies teach learners to talk to the facilitator, not each other.",
          "Reflections with a quota produce separate posts and low-risk replies.",
          "Correct. Different choices, backed by evidence, give learners a reason to read each other's posts, and the second deadline gives them time to reply.",
        ],
        explain: "Decision prompts, two deadlines and specific reply moves create discussion.",
      },
      {
        type: "scenario",
        scenario: "You run an online coding club for 10- to 13-year-olds. A parent asks whether you could record the sessions and post them on the club's public video channel so that families can see what the children are doing.",
        prompt: "What is the best response?",
        options: [
          "Explain the safeguarding policy, and offer to share finished projects with permission",
          "Agree, but only record the breakout rooms, where the children work in small groups and behave more naturally",
          "Agree, and remind the children to keep their cameras off while the session is being recorded",
          "Agree, as long as you add captions and blur the children's faces in the edit",
        ],
        answer: 0,
        feedback: [
          "This follows the club's safeguarding and recording policy and offers families a way to see the children's work, such as finished projects shared with permission or volunteer demonstrations recorded without children, without putting identifiable children on a public channel. The parent's goal is met safely.",
          "Recording small-group work with children is more intrusive, not less, and publishing it publicly compounds the problem.",
          "Children's voices and names can still be captured, and a public channel removes control over who watches. This needs the permissions your organisation's policy requires, and many organisations do not allow it.",
          "Captions and blurring do not address the safeguarding and consent issues. Voices and names can still identify children, and publishing children's sessions publicly needs the permissions your organisation's policy requires.",
        ],
        explain: "Recording children requires the permissions your organisation's policy demands; public posting raises further risks. Offer alternatives that meet the family's goal safely.",
      },
      {
        type: "multi",
        prompt: "Which of these belong in a failure playbook for a live online session? Select all that apply.",
        options: [
          "A backup link sent to participants before the session",
          "A plan to restart the whole session from the beginning if anything fails",
          "A promise to participants that nothing will go wrong",
          "Who takes over, and what they say, if the facilitator's connection drops",
        ],
        answers: [0, 3],
        feedback: [
          "Yes. If the meeting fails, its chat fails too, so the backup must go out in advance.",
          "No. Restarting from the beginning wastes the time already spent and loses participants. A playbook gives a specific response for each likely failure.",
          "No. A playbook exists because things do go wrong; promising otherwise is not a plan.",
          "Yes. A pre-agreed holding line and activity keep the group together.",
        ],
        explain: "A playbook names the likely failures, such as a dropped facilitator or offensive content, who responds and what they do, and gives participants what they need in advance.",
      },
      {
        type: "single",
        prompt: "In an online session, a participant challenges another for keeping their camera off. What does a cameras-optional norm suggest you do?",
        options: [
          "Ask the camera-off participant to explain their reason briefly to the whole group, then carry on teaching",
          "Ask everyone to turn cameras on briefly, then let people turn them off again",
          "Restate lightly that cameras are optional, then start the next activity",
          "Ignore the comment and carry on, so as not to escalate it in front of the group",
        ],
        answer: 2,
        feedback: [
          "Nobody should have to justify keeping their camera off.",
          "This overturns the norm under pressure and exposes people who had reasons for keeping cameras off.",
          "Correct. Restating that cameras are optional and that chat and voice both count puts nobody on the spot, and the next activity shows the norm in action.",
          "Silence leaves the participant exposed and suggests cameras are expected after all.",
        ],
        explain: "Restate the norm lightly and move to inclusive activity; never require a reason for camera-off.",
      },
      {
        type: "short",
        prompt: "You are planning a 60-minute live online session with an asynchronous follow-up. Describe three things you would put in place before the session so that it is accessible to all participants.",
        modelAnswer: "First, I would ask every participant privately when they register whether anything would make it easier for them to take part, and arrange adjustments such as a human captioner if needed. Second, I would send slides, materials and a key-terms list in accessible formats a day or two before, so that screen-reader users and people with weak connections can follow, and plan to describe visuals aloud. Third, I would switch on captions, state a cameras-optional norm with chat and voice both valid, and make sure that any tool I use, such as annotation or a whiteboard, has a keyboard-accessible or chat alternative. The asynchronous follow-up would have edited captions and a transcript.",
        keyPoints: [
          "Ask everyone privately and in advance about access needs, without asking for diagnoses",
          "Share materials and key terms in accessible formats before the session",
          "Captions, spoken descriptions, cameras-optional norms and alternatives to mouse-only tools",
          "Accessible asynchronous materials, such as edited captions and transcripts",
        ],
      },
    ],
  },
};
