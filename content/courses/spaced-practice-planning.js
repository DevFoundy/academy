export default {
  id: "spaced-practice-planning",
  version: 1,
  status: "published",
  title: "Spaced Practice Planning",
  subtitle: "Plan, run and test revision schedules that make learning last",
  summary: "Go deep on the spacing effect: why it works, how to choose gaps, how Leitner boxes and adaptive algorithms schedule reviews, how to plan revision back from a test date, how to build spacing into teaching and training, and how to check whether a schedule actually worked.",
  description: `Almost everyone has crammed, and almost everyone has forgotten most of what they crammed within weeks. The spacing effect, the finding that spreading practice out over time produces more durable memory than massing it together, is one of the most reliable results in learning research. Yet it is rarely planned for. Timetables, courses and personal study habits still bunch practice up before a deadline.

This course treats spacing as a planning problem. You start with the evidence: what the spacing effect is, the competing theories of why it works, and how the best gap depends on how long you need to remember. You then look at scheduling models, from equal and expanding intervals to the Leitner box system and adaptive algorithms, and write small JavaScript functions that schedule reviews. Module 3 turns this into revision plans: working back from a test date, juggling several subjects within a daily time budget, and deciding what to space and how.

Modules 4 and 5 move from the individual to the classroom and workplace, and then to the obstacles: why learners cram even when they know better, how to make a plan survive real life, and what to do when sessions are missed. Module 6 shows you how to judge a schedule with delayed tests and a fair personal experiment. Every teaching lesson labels its claims as **Established**, **Contested** or **Unsupported**.

The capstone asks you to design, run and evaluate a spaced revision plan for a real test or skill over at least two to three weeks, with a schedule, a log, a delayed test and, where you can, a fair comparison of spaced and massed practice.`,
  school: "education",
  code: "DFA-0756",
  track: "Learning Science",
  level: "intermediate",
  audience: "Students, adult learners, teachers, tutors and workplace trainers who already know the basics of retrieval practice and want to plan spaced practice properly.",
  updated: "2026-12",
  tags: [
    "learning science",
    "spacing effect",
    "distributed practice",
    "spaced repetition",
    "retrieval practice",
    "revision planning",
    "leitner system",
    "flashcards",
    "successive relearning",
    "cumulative quizzes",
    "study habits",
    "cramming",
  ],
  skills: [
    "Explain the spacing effect and the competing accounts of why it works",
    "Choose review gaps that fit how long material must be remembered",
    "Compare uniform, expanding, Leitner and adaptive review schedules",
    "Write small programs that schedule reviews from simple rules",
    "Plan multi-subject revision back from a test date within a time budget",
    "Build spacing into lessons, homework and workplace training",
    "Recover a schedule after missed sessions without abandoning it",
    "Evaluate a schedule with delayed tests and a fair personal experiment",
  ],
  objectives: [
    "Explain what the spacing effect is, how strong the evidence for it is, and why its mechanism is still contested",
    "Plan review gaps that grow with the retention interval, and justify the choice with the evidence on gaps and retention",
    "Calculate review days with Leitner boxes, rule-based adaptive intervals and test-date planning, in short JavaScript functions",
    "Design a multi-subject revision timetable that respects a daily budget and spaces facts, concepts and skills appropriately",
    "Design spaced activities for classrooms and workplace training, such as spiral topics, cumulative quizzes and follow-up practice",
    "Diagnose why a learner is cramming or falling behind, and plan a realistic recovery from missed sessions",
    "Evaluate a schedule using delayed tests and a matched spaced-versus-massed comparison, and state its limits honestly",
  ],
  prerequisites: {
    courses: ["memory-and-retrieval-basics"],
    knowledge: [
      "Able to read simple JavaScript: variables, if statements, loops and arrays (for three short code exercises)",
      "Something you are learning or teaching, ideally with a test or skill check a few weeks away",
    ],
  },
  resources: [
    {
      title: "Cepeda et al. (2006), Distributed practice in verbal recall tasks",
      url: "https://doi.org/10.1037/0033-2909.132.3.354",
      note: "The major review showing that spaced study beats massed study, and that the best gap depends on how long you need to remember",
    },
    {
      title: "Cepeda et al. (2008), Spacing effects in learning: a temporal ridgeline of optimal retention",
      url: "https://doi.org/10.1111/j.1467-9280.2008.02209.x",
      note: "The study behind the idea that the best gap grows with the retention interval, and that too-short gaps hurt most",
    },
    {
      title: "Karpicke & Roediger (2007), Expanding retrieval practice promotes short-term retention",
      url: "https://doi.org/10.1037/0278-7393.33.4.704",
      note: "A within-session study: expanding practice did better at a 10-minute test, equal spacing at a 2-day test",
    },
    {
      title: "Latimier, Peyre & Ramus (2021), A meta-analytic review of the benefit of spacing out retrieval practice episodes on retention",
      url: "https://doi.org/10.1007/s10648-020-09572-8",
      note: "29 studies: spaced retrieval beat massed retrieval (g = 0.74), but expanding and uniform schedules did not reliably differ (g = 0.034)",
    },
    {
      title: "Lindsey, Shroyer, Pashler & Mozer (2014), Improving students' long-term knowledge retention through personalized review",
      url: "https://doi.org/10.1177/0956797613504302",
      note: "A semester-long classroom test of personalised review against generic spaced and massed review",
    },
    {
      title: "Anki manual: FSRS and desired retention",
      url: "https://docs.ankiweb.net/deck-options.html#fsrs",
      note: "Official documentation for a memory-model scheduler: describes software, not research on learning outcomes",
    },
    {
      title: "Kornell (2009), Optimising learning using flashcards: spacing is more effective than cramming",
      url: "https://doi.org/10.1002/acp.1537",
      note: "A clear demonstration that learners misjudge spacing: it worked better, but most believed cramming had",
    },
    {
      title: "Rawson & Dunlosky (2011), Optimizing schedules of retrieval practice for durable and efficient learning",
      url: "https://doi.org/10.1037/a0023956",
      note: "The basis for successive relearning: practise to correct, then relearn in later spaced sessions",
    },
    {
      title: "Dunlosky et al. (2013), Improving students' learning with effective learning techniques",
      url: "https://doi.org/10.1177/1529100612453266",
      note: "Rates distributed practice and practice testing as the two highest-utility study techniques",
    },
    {
      title: "Pashler et al. (2007), IES Practice Guide: Organizing Instruction and Study to Improve Student Learning",
      url: "https://ies.ed.gov/ncee/wwc/PracticeGuide/1",
      note: "Classroom recommendations, including spacing and quizzing, each rated by strength of evidence",
    },
  ],
  glossary: [
    {
      term: "Spacing effect",
      definition: "The finding that practice spread out over time produces better long-term retention than the same amount of practice massed together.",
    },
    {
      term: "Massed practice",
      definition: "Practice concentrated into one session or a very short period, as in cramming.",
    },
    {
      term: "Distributed practice",
      definition: "Practice spread across several sessions separated by gaps; another name for spaced practice.",
    },
    {
      term: "Gap (inter-study interval)",
      definition: "The time between two study or retrieval sessions on the same material.",
    },
    {
      term: "Retention interval",
      definition: "The time between the last study session and the moment you need to remember, such as a test.",
    },
    {
      term: "Uniform schedule",
      definition: "A review schedule with equal gaps between sessions, for example every five days.",
    },
    {
      term: "Expanding schedule",
      definition: "A review schedule in which each gap is longer than the one before, for example 1, 3, 7 and 14 days.",
    },
    {
      term: "Leitner system",
      definition: "A flashcard method in which cards move up through boxes reviewed less and less often when answered correctly, and back to the first box when missed.",
    },
    {
      term: "Spaced repetition software",
      definition: "A program that schedules each item's next review from the learner's past answers, so items that are easy come back less often.",
    },
    {
      term: "Successive relearning",
      definition: "Practising retrieval until each item is answered correctly, then relearning it in later spaced sessions in the same way.",
    },
    {
      term: "Interleaving",
      definition: "Mixing different types of problem or category within a practice session instead of practising one type in a block.",
    },
    {
      term: "Spiral curriculum",
      definition: "A course design that returns to key ideas several times, each time at greater depth.",
    },
    {
      term: "Cumulative quiz",
      definition: "A quiz that includes questions on earlier topics as well as the most recent one.",
    },
    {
      term: "Desirable difficulty",
      definition: "A condition that makes practice feel harder but produces more durable learning, such as spacing, interleaving or retrieval.",
    },
    {
      term: "Delayed test",
      definition: "A test taken some time after the last practice session, used to measure what has been retained rather than what is briefly accessible.",
    },
    {
      term: "Review backlog",
      definition: "A build-up of overdue reviews, usually after missed sessions or after adding too many new items.",
    },
  ],
  modules: [
    {
      id: "the-spacing-effect",
      title: "The spacing effect",
      summary: "What the spacing effect is, the competing theories of why it works, and how the best gap depends on how long you need to remember.",
      lessons: [
        {
          id: "what-the-spacing-effect-is",
          title: "What the spacing effect is",
          objectives: [
            "Explain what the spacing effect is and how it differs from simply studying more",
            "Describe why massed practice can look effective on an immediate test",
            "Identify spaced and massed practice in real study plans",
          ],
          body: `Imagine two students preparing for the same vocabulary quiz. Both spend an hour on the same 40 words. Amira spends the whole hour on the evening before the quiz. Ben does three 20-minute sessions a few days apart. On quiz morning they may score about the same. A month later, Ben will usually remember far more. That difference is the spacing effect.

## What the spacing effect is

The **spacing effect** is the finding that spreading practice over time, with gaps between sessions, produces better long-term retention than the same amount of practice packed into one sitting. Practice packed together is called **massed practice**, and cramming is its everyday form. Practice spread out is called **spaced** or **distributed practice**.

The key phrase is "the same amount of practice". Spacing does not add study time. It changes when the time is spent, so you gain simply by rearranging what you already do.

The idea is old. In the nineteenth century, an early memory researcher tested himself on nonsense syllables and found that spreading repetitions over days made relearning easier. The same self-experiments gave us the [forgetting curve](https://en.wikipedia.org/wiki/Forgetting_curve). He studied only himself, so treat this as history, not evidence. The [Spacing effect](https://en.wikipedia.org/wiki/Spacing_effect) article gives an overview.

## What the modern evidence says

Cepeda et al. (2006) brought together a large body of experiments on verbal recall, such as word lists, facts and vocabulary. Their review found that spaced study produces better long-term retention than massed study. It also found that the best gap is not fixed: it depends on how long you need to remember. That second point is the subject of the third lesson in this module.

Dunlosky et al. (2013) rated ten common study techniques. Only two were rated high utility: distributed practice and practice testing. They work well together, so in this course a spaced session is almost always a retrieval session, such as a quiz or flashcards, not a reread.

## The immediate-test trap

Many people never notice the effect, because massed practice often looks as good as spacing, or better, on a test soon after practice. Cram tonight, test tomorrow, and you may do fine. The advantage of spacing shows up on a **delayed test**, days or weeks later. If you judge a study habit by how you feel at the end of a session, or by a quiz the next morning, you will tend to favour massing.

## Worked example

Imagine Leon, a trainee pharmacy technician. He must learn 60 drug names and their uses for an exam in four weeks, and he can give it about three hours in total.

1. **The massed plan.** Three hours on the Saturday before the exam. It feels efficient.
2. **The spaced plan.** Six 30-minute sessions: two in week 1, two in week 2, one in week 3 and one two days before the exam. Each session starts with a self-test on all 60 cards, then restudies only the missed ones.
3. **Same total time.** Both plans use three hours. Only the timing differs.
4. **What to expect.** The spaced plan will feel harder. At the start of each session Leon will find he has forgotten names he "knew" last time. That partial forgetting is part of why the next retrieval strengthens memory.
5. **What to measure.** The honest measure is his first-attempt score at the start of each session, before any restudy. That "cold" score reflects retention. His score at the end of a session only shows what is briefly accessible.

## Real-world applications

- **Self-study:** Split one long weekend session into several shorter ones across the weeks before a test, each starting with a self-quiz.
- **Classroom:** A teacher returns to last month's topic in a five-question starter quiz.
- **Workplace training:** A compliance course is followed by short refreshers weeks later, rather than one long annual session.

## Common misconceptions

- **"Spacing means studying more."** It means distributing the same study. Total time can stay the same.
- **"I did well the next day, so cramming worked."** Massing can look fine on an immediate test. The real question is what remains weeks later.
- **"Spacing works for everything equally."** Most of the classic evidence uses verbal material such as vocabulary and facts. For concepts and skills the evidence is thinner, as later lessons show.

## How strong is the evidence?

- **Established**: Spaced practice produces better long-term retention than the same amount of massed practice, especially for verbal material (Cepeda et al., 2006; Dunlosky et al., 2013).
- **Established**: Massed practice can look as good or better on an immediate test, so the benefit of spacing shows mainly on delayed tests.
- **Contested**: How far the effect extends to complex skills and deep understanding. The principle is widely applied there, but the evidence base is smaller and more varied than for verbal recall.
- **Unsupported**: Precise popular figures such as "you forget a fixed percentage within 24 hours", presented as universal laws. How fast you forget depends on the material, the learner and how memory is measured.`,
          keyTerms: [
            {
              term: "Spacing effect",
              definition: "Better long-term retention from practice spread over time than from the same practice massed together.",
            },
            {
              term: "Massed practice",
              definition: "Practice concentrated into one session or a very short period, as in cramming.",
            },
            {
              term: "Delayed test",
              definition: "A test taken some time after practice, which measures retention rather than brief accessibility.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Spaced or massed?",
            prompt: "Sort each plan by whether it spaces practice or masses it.",
            categories: ["Spaced practice", "Massed practice"],
            items: [
              {
                text: "Practising 30 Spanish words for 90 minutes the night before a quiz",
                category: "Massed practice",
              },
              {
                text: "Three 20-minute quizzes on the same words on Monday, Thursday and the following Tuesday",
                category: "Spaced practice",
              },
              {
                text: "Four 15-minute reviews of one chapter on Sunday evening, with short breaks between them",
                category: "Massed practice",
              },
              {
                text: "A five-question starter on last month's topic at the start of each week",
                category: "Spaced practice",
              },
              {
                text: "Three evening sessions in one week, each on a different topic that is never revisited",
                category: "Massed practice",
              },
              {
                text: "Short refresher quizzes two, six and twelve weeks after a training day",
                category: "Spaced practice",
              },
            ],
            explain: "Spacing is about when practice on the same material happens. Sessions on the same content separated by days or weeks are spaced. The same content repeated within one evening is massed, even with short breaks. So is a topic covered in a single session with no return, even if other topics fill the rest of the week.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A tutor splits a class into two groups. Both study the same 40 facts for 60 minutes in total. Group A does it in one session. Group B does three 20-minute sessions across a week. Both groups take a test the day after their last session, and again a month later.",
              prompt: "Which prediction best fits the evidence?",
              options: [
                "Group A may match or beat Group B on the next-day test, but Group B should remember more a month later",
                "Both groups should score about the same on both tests, the next-day test and the month-later one",
                "Group B should do better on both tests, the next-day test as well as the one a month later",
                "Group A should do better on both tests, the next-day test and the one a month later, after its single long session",
              ],
              answer: 0,
              feedback: [
                "Correct: massing can look fine on an immediate test, and the advantage of spacing appears on delayed tests.",
                "Equal total time is exactly the comparison in which spacing still wins on long-term retention; the groups should differ a month later.",
                "Spacing's advantage shows mainly on delayed tests. On an immediate test, massing can match or beat it.",
                "A single long session can do well the next day, but focus in one session does not protect against forgetting over the following weeks.",
              ],
              explain: "The spacing effect concerns long-term retention with total time held equal. Immediate tests often hide it, which is why delayed tests are needed to see it.",
            },
            {
              type: "single",
              prompt: "A learner tries spacing for a week. Her scores at the end of each short session are lower than her end-of-session scores used to be when she crammed. She concludes that spacing does not work for her. What is the best response?",
              options: [
                "She is right: lower scores during practice mean less is being learned, so she should return to cramming",
                "She should add more sessions on the same day until her end-of-session scores recover to their old level",
                "Spacing only works for school-age learners, so her result is what the evidence predicts for an adult",
                "End-of-session scores show what is briefly accessible; she should judge the plans with a delayed test",
              ],
              answer: 3,
              feedback: [
                "Performance during practice is a poor guide to long-term retention, which is the whole trap this lesson describes.",
                "More sessions in one day is massing, which would raise short-term scores without improving retention.",
                "Nothing in the evidence limits spacing to children; much of it comes from adult learners.",
                "Correct: spaced practice often feels and looks harder during practice, but leaves more behind weeks later.",
              ],
              explain: "Spacing is judged by what remains after a delay. Lower scores during practice are expected and are not evidence that it is failing.",
            },
          ],
          takeaways: [
            "Spacing redistributes the same practice time across sessions; it does not require more time.",
            "Massing can look fine on an immediate test; the benefit of spacing shows on delayed tests.",
            "Combine spacing with retrieval: start each spaced session with an attempt to recall.",
          ],
        },
        {
          id: "why-spacing-works",
          title: "Why spacing works: competing accounts",
          objectives: [
            "Describe the main accounts of why spacing improves retention",
            "Explain why the spacing effect is established while its mechanism is contested",
            "Use the accounts to justify practical design choices without overclaiming",
          ],
          body: `The spacing effect is one of the most often replicated findings in memory research. Why it happens is a different question, and there is no settled answer. Several accounts compete, and each explains some findings better than others. Knowing them helps you design practice, as long as you treat them as hypotheses rather than facts.

## Study-phase retrieval

When you meet material a second time, you may retrieve your memory of the first encounter. The **study-phase retrieval** account says that this act of retrieval strengthens the memory, much as a quiz does. After a very short gap, retrieval is effortless and adds little. After a longer gap it takes effort, and effortful retrieval that succeeds strengthens memory more. If the gap is so long that retrieval fails, the second session is closer to learning from scratch.

This account links spacing to the testing effect you met in the previous course. It also predicts a best gap: long enough to make retrieval effortful, short enough for it to succeed. It fits the finding, reviewed by Rowland (2014), that the testing effect tends to be larger when the initial retrieval is more effortful.

## Encoding variability

When you study the same material on different days, the context differs: the room, your mood, what you were thinking about just before. The **encoding variability** account says each session stores the memory with a slightly different set of cues. More varied cues give more routes back to the memory later, so you are more likely to find it in a new setting, such as an exam hall.

## Deficient processing

A simpler account says that a repetition straight after the first one gets less attention. It feels familiar, so you skim it. Under **deficient processing**, the massed repetition simply receives less real processing than a spaced one. This matches everyday experience: the fifth reread in a row feels pointless because it mostly is.

## Consolidation

Some researchers stress that memories keep stabilising in the hours after learning, including during sleep. On this view, gaps give **consolidation** time to work before the next session builds on it. It is plausible, but hard to separate from the other accounts in learning studies.

## Why the debate still helps you plan

The accounts are not mutually exclusive, and more than one may be at work. On most practical questions they point the same way.

| Design choice | Which account supports it |
|---|---|
| Start each session with recall, not rereading | Study-phase retrieval: effortful recall does the work |
| Vary where and how you practise | Encoding variability: more cues, more routes back |
| Avoid back-to-back repetitions | Deficient processing: a skimmed repetition adds little |
| Leave at least a night between sessions | Consolidation: time for memories to stabilise |

## Worked example

Imagine Sofia, a first-year nursing student working through 50 anatomy flashcards. She notices that a card she saw five minutes ago comes back instantly. A card from three days ago makes her dig.

1. **What slow recall means.** Under study-phase retrieval, the three-day card gains more, precisely because recall took effort and succeeded.
2. **What a miss means.** A card she cannot recall after a week has passed the useful gap for now. She checks the answer, and that card comes back sooner next time.
3. **Her change.** She stops cycling through the whole deck several times in one sitting. She does one shuffled pass per day, some on the bus and some at her desk.
4. **What she cannot conclude.** Her experience cannot tell her which account is true. It does tell her that effortful, successful recall after a gap is a good sign, not a bad one.

## Real-world applications

- **Self-study:** Treat effortful recall after a gap as productive, and check the answer every time.
- **Classroom:** Vary the format of revisits, such as a labelled diagram one week and a short written answer the next.
- **Online courses:** Replace "watch the video again" review buttons with a short recall quiz on earlier units.

## Common misconceptions

- **"Scientists know exactly why spacing works."** They know that it works. Why it works is still debated.
- **"Forgetting between sessions is wasted effort."** Partial forgetting is what makes the next retrieval effortful and valuable. Complete forgetting is the problem.
- **"If the theory is contested, the effect must be shaky too."** The effect and its explanation are separate questions. You can rely on the first while the second is argued over.

## How strong is the evidence?

- **Established**: The spacing effect itself: spaced practice beats massed practice for long-term retention (Cepeda et al., 2006).
- **Contested**: Which mechanism explains it. Study-phase retrieval, encoding variability, deficient processing and consolidation are competing, partly overlapping accounts, and none has clearly won.
- **Established**: Effortful retrieval followed by feedback strengthens memory, which is the core idea behind the study-phase retrieval account (Rowland, 2014).
- **Unsupported**: Claims that a particular brain process proves a specific best gap for everyone. Mechanism research does not support exact prescriptions.`,
          keyTerms: [
            {
              term: "Study-phase retrieval",
              definition: "The account that spaced repetitions work because they make you retrieve the earlier encounter, and effortful retrieval strengthens memory.",
            },
            {
              term: "Encoding variability",
              definition: "The account that sessions in different contexts store more varied cues, giving more routes back to the memory.",
            },
            {
              term: "Deficient processing",
              definition: "The account that massed repetitions receive less attention because they feel familiar.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each account to its claim",
            prompt: "Match each explanation of the spacing effect to the claim it makes.",
            pairs: [
              [
                "Study-phase retrieval",
                "A later session makes you recall the earlier one, and effortful recall strengthens memory",
              ],
              [
                "Encoding variability",
                "Different sessions attach different context cues, so there are more ways to find the memory later",
              ],
              [
                "Deficient processing",
                "A repetition that comes straight after the first gets skimmed because it feels familiar",
              ],
              [
                "Consolidation",
                "Memories keep stabilising after a session, so gaps give them time to settle",
              ],
            ],
            explain: "These four accounts compete but overlap. Each predicts that spacing helps, which is why the effect is secure even though nobody can yet say which mechanism matters most.",
          },
          check: [
            {
              type: "scenario",
              scenario: "At a staff meeting, a teacher says: \"I've read that researchers still argue about why spacing works. Until they agree, I'll keep revising each topic only in the week it's taught.\"",
              prompt: "What is the best reply?",
              options: [
                "She should choose the account of spacing she finds most convincing, so her revision fits the true mechanism",
                "The effect is well established even though its mechanism is debated, so she can plan spaced revisits now",
                "Spacing is only established for adult learners, so whether it helps school revision is still an open question",
                "She is right to wait until researchers can explain the effect, which may well disappear under closer study",
              ],
              answer: 1,
              feedback: [
                "The accounts mostly point the same way, and the mechanism is still debated. Designing for only one would throw away useful options.",
                "Correct: whether spacing works and why it works are separate questions. The first is well answered.",
                "Nothing in the evidence reviewed here limits the effect to adults.",
                "Whether spacing works and why it works are separate questions. The effect has been replicated many times, even though its mechanism is debated.",
              ],
              explain: "The spacing effect is Established. Its mechanism is Contested. Planning decisions can rest on the effect while the explanation is debated.",
            },
            {
              type: "single",
              prompt: "According to the study-phase retrieval account, what happens if the gap before a second session is so long that the learner cannot recall the item at all?",
              options: [
                "The benefit is at its greatest, because the retrieval attempt was as difficult as it could possibly be",
                "The second session works more like fresh learning, so the benefit of an effortful successful retrieval is lost",
                "The gap has no effect, because only the total study time across both sessions determines what is kept",
                "Nothing is learned in the second session, because the memory trace has been erased and cannot be rebuilt",
              ],
              answer: 1,
              feedback: [
                "Difficulty only helps when retrieval still succeeds. A complete failure gives no successful retrieval to strengthen.",
                "Correct: the account predicts a best gap, long enough for effort but short enough for retrieval to succeed.",
                "The spacing effect shows that timing matters with total time held equal.",
                "Relearning is still possible and often faster than first learning. The point is that the special benefit of retrieval is lost.",
              ],
              explain: "Study-phase retrieval explains both why short gaps add little and why very long gaps can fail: the sweet spot is effortful retrieval that still succeeds.",
            },
          ],
          takeaways: [
            "The spacing effect is established; why it happens is still debated.",
            "Study-phase retrieval, encoding variability, deficient processing and consolidation all predict that spacing helps.",
            "Effortful recall that succeeds after a gap is a sign of productive practice.",
          ],
        },
        {
          id: "gaps-and-retention-intervals",
          title: "Gaps and retention intervals",
          objectives: [
            "Distinguish the gap between sessions from the retention interval",
            "Explain how the best gap changes as the retention interval grows",
            "Choose gaps for a goal that has more than one time horizon",
          ],
          body: `The first planning question is always "how long should the gap be?" The evidence gives an unsatisfying but important answer: it depends on how long you need to remember.

## Two intervals you must separate

Every spaced plan has two kinds of interval.

- The **gap** is the time between two sessions on the same material. Researchers also call it the inter-study interval.
- The **retention interval** is the time between your last session and the moment you need the knowledge, such as a test, a client meeting or the first week in a new job.

You can only choose a sensible gap once you know the retention interval.

## The temporal ridgeline

Cepeda et al. (2008) ran a large online study in which people studied material in two sessions separated by different gaps, then were tested after different retention intervals. Three findings matter for planning.

1. **The best gap grew as the retention interval grew.** For a test soon, a short gap did best. For a test much later, a longer gap did best.
2. **As a proportion of the retention interval, the best gap shrank.** So no single fixed ratio works.
3. **Too short hurt more than too long.** Performance fell off steeply when gaps were too short and more gently when they were somewhat too long.

Picture a set of hills, one for each retention interval, with retention on the vertical axis and gap length along the bottom. Each hill has a peak, the best gap. As the retention interval grows, the peaks move to the right, and the line joining them is the "ridgeline". Each hill is steeper on its left side than on its right.

This fits the earlier review by Cepeda et al. (2006). And in a multi-year study of foreign language vocabulary, Bahrick et al. (1993), a study of four people, found that longer intervals between relearning sessions gave better long-term retention, even though relearning felt harder.

## Rules of thumb you can defend

The research supports qualitative rules, not exact formulas.

- **Name the retention interval first.** Write down when you need the material, and for how long after that.
- **Gaps of minutes are too short** for anything needed beyond today.
- **Match the scale.** Days suit a test in a week or two. Weeks suit an exam months away. Months suit knowledge you want for years.
- **When unsure, go longer.** A gap somewhat too long costs less than one too short.

## Worked example

Imagine Dev, a part-time student with two deadlines on the same statistics content: a quiz on day 8 and a final exam on day 84, twelve weeks away. He learns the material on day 0 and can fit in five review sessions.

1. **The short horizon.** For the quiz, a review a few days after learning makes sense. He picks day 4, leaving a four-day retention interval to the quiz.
2. **The long horizon.** For the exam, gaps of a few weeks fit better than gaps of days. He places reviews on days 25, 46, 66 and 78.
3. **The plan.** Days 0, 4, 25, 46, 66 and 78, with the exam on day 84. The gaps are 4, 21, 21, 20 and 12 days, and the final retention interval is 6 days.
4. **The asymmetry check.** If work pushes the day-46 review to day 50, that gap gets a little long, which is the cheaper error. Moving it forward to day 30 instead would waste a session on a gap that is too short.

## Real-world applications

- **Exam revision:** For exams months away, return to each topic every few weeks rather than every day.
- **Language learning:** For words you want for years, keep stretching the gaps to months once items are secure.
- **Workplace training:** One annual session on a safety procedure leaves a very long gap. An extra revisit part-way through the year fits the ridgeline better.

## Common misconceptions

- **"There is one perfect gap, such as 24 hours."** The best gap depends on the retention interval.
- **"Longer is always better."** A gap far too long means retrieval fails and you relearn from scratch. The curve falls on both sides, just more gently on the long side.
- **"Use a fixed percentage of the time to the test."** The best gap's share of the retention interval shrinks as the interval grows, so no single ratio fits every horizon.

## How strong is the evidence?

- **Established**: The best gap depends on the retention interval and grows as it grows (Cepeda et al., 2006; Cepeda et al., 2008).
- **Established**: Gaps that are too short harm long-term retention more than gaps that are somewhat too long (Cepeda et al., 2008).
- **Unsupported**: Exact numerical rules for gap length, such as a fixed fraction of the time to the test. Cepeda et al. (2008) found that the best gap's share of the retention interval shrinks as the interval grows.
- **Unsupported**: The idea that daily review of everything is always the best schedule. For long horizons it spends time on gaps that are too short.`,
          keyTerms: [
            {
              term: "Gap",
              definition: "The time between two study or retrieval sessions on the same material.",
            },
            {
              term: "Retention interval",
              definition: "The time between the last session and the moment the knowledge is needed.",
            },
            {
              term: "Temporal ridgeline",
              definition: "The pattern in which the best gap shifts to longer values as the retention interval grows.",
            },
          ],
          exercise: {
            type: "order",
            title: "From shortest gap to longest",
            prompt: "Order these goals from the one that suits the shortest gaps between sessions to the one that suits the longest.",
            items: [
              "A spelling test tomorrow morning",
              "A vocabulary quiz next Friday",
              "An end-of-term exam in three months",
              "A professional licence exam in a year",
              "Conversational vocabulary you want to keep for life",
            ],
            explain: "The best gap grows with the retention interval. Tomorrow's test leaves room only for hours. A quiz next week suits gaps of days. Exams months away suit gaps of weeks, and lifelong knowledge suits gaps that stretch to months.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Maya has a certification exam in six months. Her plan is to review every topic daily for the first week after learning it, then stop until the final week before the exam.",
              prompt: "Which change best fits the evidence on gaps and retention intervals?",
              options: [
                "Move all the reviews into the final week, so every topic is close to the exam and will be freshest on the day",
                "The first week of daily review will hold everything Maya needs for the full six months",
                "Review every topic every day for the whole six months, so no gap is ever long enough to forget",
                "Spread reviews across the six months with gaps of weeks, so no topic goes untouched for most of the period",
              ],
              answer: 3,
              feedback: [
                "That is massing before the test: it may look good on the day but wastes the long lead time.",
                "Daily gaps suit short horizons. After the first week, months pass with no retrieval at all.",
                "Daily review for six months uses many sessions on gaps that are too short for a long horizon.",
                "Correct: for a long retention interval, gaps of weeks across the period fit the ridgeline far better.",
              ],
              explain: "Long retention intervals call for longer gaps, spread across the whole period, rather than a burst at the start and another at the end.",
            },
            {
              type: "single",
              prompt: "You need to remember a set of procedures for an audit in a month. You can't decide between a 2-day gap and a 6-day gap between your two practice sessions. What does the evidence suggest?",
              options: [
                "It makes no difference, because the total practice time is the same whichever of the two gaps you choose",
                "Lean towards the shorter gap, because the first session will be fresher and the second will go more smoothly",
                "Lean towards the longer gap, because too-short gaps tend to cost more than somewhat-too-long ones",
                "Do both sessions on the same day, so the procedures are fully secure before any forgetting can start",
              ],
              answer: 2,
              feedback: [
                "Timing matters even with equal practice time; that is the spacing effect.",
                "A fresher memory makes the second session easier but less useful for a test a month away.",
                "Correct: the ridgeline is steeper on the short side, so the longer option is the safer bet for a month-long horizon.",
                "A same-day repeat is massed practice, the riskiest choice for a month-long retention interval.",
              ],
              explain: "Cepeda et al. (2008) found that too-short gaps were more costly than somewhat-too-long ones, so when unsure, lengthen.",
            },
          ],
          takeaways: [
            "Separate the gap between sessions from the retention interval before you choose anything.",
            "The best gap grows as the retention interval grows, but not by a fixed ratio.",
            "When unsure, choose the longer gap: too short costs more than somewhat too long.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which statement best describes the spacing effect?",
            options: [
              "Practice is most effective when it happens immediately before a test, while the material is still fresh in mind",
              "Studying for longer in total always produces better retention, whether or not the time is split into sessions",
              "Short breaks within one study session restore concentration, so more of the material is taken in",
              "Practice spread over several sessions beats the same amount massed into one for long-term retention",
            ],
            answer: 3,
            feedback: [
              "Practice just before a test can help that test, but it is massing, not spacing.",
              "More time can help, but the spacing effect holds even when total time is equal.",
              "Breaks within a session may help attention, but that is not the spacing effect, which is about sessions separated by longer gaps.",
              "Correct: spacing is about the timing of a fixed amount of practice.",
            ],
            explain: "The spacing effect compares equal amounts of practice distributed over time versus massed together, and finds better long-term retention for the distributed version.",
          },
          {
            type: "multi",
            prompt: "Which of these are competing accounts of why spacing improves retention? Select all that apply.",
            options: [
              "Study-phase retrieval",
              "Deficient processing of massed repetitions",
              "Matching each session to the learner's preferred learning style",
              "Encoding variability",
              "Spaced learners simply spend more total time studying",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: later sessions prompt effortful recall of earlier ones.",
              "Correct: back-to-back repetitions get less attention.",
              "Learning-style matching is not an account of spacing, and the meshing hypothesis behind it is unsupported.",
              "Correct: varied contexts add more retrieval cues.",
              "The spacing effect holds with total time held equal, so extra time is not an account of it.",
            ],
            explain: "Study-phase retrieval, encoding variability and deficient processing, along with consolidation, are the main candidate mechanisms. None has clearly won.",
          },
          {
            type: "scenario",
            scenario: "Kofi crams 80 history dates on Sunday night and scores 76 out of 80 on a quiz on Monday. He tells his study group that cramming clearly works for him.",
            prompt: "What is the most accurate response?",
            options: [
              "Monday's quiz measured short-term access; a test weeks later would show whether cramming worked for retention",
              "Cramming a new set of dates once every week is the same thing as spacing out his study",
              "His score is too high to be genuine after one evening, so his quiz result should be ignored",
              "He is right, so his near-perfect score the next day shows that the dates have been learned",
            ],
            answer: 0,
            feedback: [
              "Correct: massed practice often looks good on an immediate test. Retention is judged after a delay.",
              "Cramming different material each week is not spacing. Spacing means returning to the same material after gaps.",
              "There is no reason to doubt the score. The issue is what it measures.",
              "A high immediate score is exactly what massing tends to produce. It says little about what remains in a month.",
            ],
            explain: "Immediate tests hide the spacing effect. Only a delayed test can show whether cramming left durable memory.",
          },
          {
            type: "fill",
            prompt: "The time between your last study session and the moment you need the knowledge is called the ____ interval.",
            accept: ["retention", "retention interval"],
            explain: "The retention interval is what the best gap depends on: longer retention intervals call for longer gaps.",
          },
          {
            type: "order",
            prompt: "Put these planning steps in a sensible order.",
            items: [
              "Decide when and for how long you need to remember the material",
              "Choose gaps that fit that retention interval, erring on the long side",
              "Start each session with recall before any restudy",
              "Check retention with a delayed test",
            ],
            explain: "The retention interval comes first because it determines the gaps. Sessions should start with retrieval, and only a delayed test shows whether the plan worked.",
          },
          {
            type: "scenario",
            scenario: "A training manager must schedule one follow-up session for a course on data protection. Staff need to apply it all year. She is choosing between a follow-up two days after the course and one about two months after.",
            prompt: "Which choice best fits the evidence, and why?",
            options: [
              "About two months: a year-long need suits a longer gap, and too-short gaps are the costlier error",
              "Neither: once the course is over, the timing of a single follow-up session does not affect retention",
              "Two days: the course will still be fresh, so the follow-up will go smoothly and confirm what was learned",
              "Either: the total training time is the same, so the gap between the course and follow-up makes no difference",
            ],
            answer: 0,
            feedback: [
              "Correct: a year-long need calls for a longer gap, and a gap that is too short wastes the follow-up.",
              "Spaced follow-ups are how spacing works in practice; there is no reason to think they don't matter.",
              "A smooth follow-up is not the goal. A two-day gap suits a short retention interval, not a full year.",
              "Timing matters even when total time is fixed; that is the spacing effect.",
            ],
            explain: "The best gap grows with the retention interval, and the ridgeline is steeper on the short side, so the longer follow-up is the safer choice.",
          },
        ],
      },
    },
    {
      id: "scheduling-models",
      title: "Scheduling models",
      summary: "Uniform and expanding schedules, the Leitner box system and adaptive spaced repetition, with two small programs that schedule reviews.",
      lessons: [
        {
          id: "expanding-vs-uniform-intervals",
          title: "Expanding versus uniform intervals",
          objectives: [
            "Describe uniform and expanding review schedules",
            "Explain what a direct comparison of the two found and why the question is contested",
            "Choose a schedule shape for a real plan and justify it honestly",
          ],
          body: `Once you accept that reviews should be spaced, the next question is the shape of the schedule. Should the gaps stay the same, or should they grow?

## Two shapes of schedule

A **uniform schedule** keeps the gaps equal. An **expanding schedule** makes each gap longer than the one before. Here are two plans for material first studied on day 0.

| Review | Uniform (every 5 days) | Expanding (gaps 1, 2, 4, 8) |
|---|---|---|
| 1st | Day 5 | Day 1 |
| 2nd | Day 10 | Day 3 |
| 3rd | Day 15 | Day 7 |
| 4th | Day 20 | Day 15 |

Both are spaced. Both beat cramming the same four reviews into one evening. The question is whether one shape is better than the other.

## The case for expanding

The argument for expanding gaps is intuitive. Straight after learning, memory is fragile, so an early review catches it before it slips away. Each successful retrieval makes the memory more durable, so it can survive a longer gap next time. Expanding gaps try to keep every retrieval effortful but successful.

There is also a practical reason. If you are learning thousands of items, you cannot review each one every few days for ever. Growing gaps keep the workload manageable, which is why many flashcard systems use them.

## What a direct comparison found

Karpicke and Roediger (2007) compared the two directly with vocabulary word pairs, all within one learning session: expanding items were tested after 1, 5 and 9 other trials, equally spaced items after 5, 5 and 5. Expanding did better on a final test 10 minutes later; equal spacing did better two days later. So "long-term" in the paper's title means two days, and the gaps were a few items, not days.

One plausible reading, consistent with the study-phase retrieval account from Module 1, is that the first review in an expanding schedule comes very soon, when retrieval is easy and adds little. In a uniform schedule the first retrieval comes later and takes more effort.

## What a meta-analysis found

Latimier, Peyre and Ramus (2021) pooled 29 studies. Spacing retrieval out beat massing it by a large margin (effect size g = 0.74), but expanding and uniform schedules did not differ significantly (g = 0.034, close to zero). Expanding did relatively better when items were tested more times.

So neither shape is shown to be better, and few studies use the day- and week-scale gaps of real revision plans. The popular belief that expanding schedules are clearly superior has not held up: the question is **contested**.

## What matters more than the shape

While the shape is debated, other choices are on firmer ground.

1. **Don't make the first gap trivially short.** A review minutes after learning adds little.
2. **Fit the overall scale to the retention interval.** Lesson 3 matters more than the shape.
3. **Make every review a retrieval with feedback.** Rereading on a perfect schedule still wastes the gap.
4. **Use expansion for workload if you need it.** With large collections, growing gaps are a sensible way to cap reviews. That is a workload argument, not a memory one.

## Worked example

Imagine Hana, a law student who needs to retain 120 case names for exams 70 days away. She learns them on day 0 and compares two plans.

| Plan | Review days | Reviews per card | Last review to exam |
|---|---|---|---|
| Uniform | 14, 28, 42, 56 | 4 | 14 days |
| Expanding | 1, 4, 11, 25, 53 | 5 | 17 days |

1. **Same horizon.** Both plans finish with a review a couple of weeks before the exam, which suits a retention interval of weeks. Neither yet has a last check near the exam. In Module 3 you will add a last review a few days before it.
2. **Cost.** The expanding plan uses one extra review per card, 120 extra retrievals, mostly in the first days, when recall is easiest.
3. **Evidence.** Neither shape is shown to be better at the scale of her plan. Karpicke and Roediger's (2007) gaps were within one session, and a meta-analysis found no reliable overall difference (Latimier et al., 2021).
4. **Decision.** She chooses the uniform plan for workload reasons: it spreads the work evenly and avoids a day-1 review that would be very easy. Any card she misses goes on a short list that she reviews again a few days later, whatever the plan says.

## Real-world applications

- **Large flashcard decks:** Software uses growing intervals mainly to keep daily reviews manageable.
- **Classroom revisits:** A teacher who returns to each unit every three weeks has a uniform schedule that is easy to timetable and keeps the benefit of spacing.
- **Workplace refreshers:** Quarterly refreshers on the same procedures form a simple uniform plan.

## Common misconceptions

- **"Expanding schedules are proven best."** A direct comparison favoured equal spacing at a two-day test, and a meta-analysis found no reliable overall difference.
- **"So expanding schedules are useless."** They did better at a 10-minute test, may do relatively better when items are tested many times, and are efficient for big collections. The research does not condemn them.
- **"The shape is the most important decision."** The scale of the gaps, retrieval and feedback matter at least as much.

## How strong is the evidence?

- **Established**: Spaced practice beats massed practice, whichever shape you use (Cepeda et al., 2006), and this holds for spaced retrieval practice (Latimier et al., 2021).
- **Contested**: Whether expanding schedules beat uniform ones. Within one session, Karpicke and Roediger (2007) found expanding practice better at 10 minutes and equal spacing better at two days. A meta-analysis of 29 studies found no significant overall difference (Latimier et al., 2021).
- **Unsupported**: The claim that one particular sequence, such as 1, 3, 7 and 14 days, is scientifically optimal for everyone.`,
          keyTerms: [
            {
              term: "Uniform schedule",
              definition: "A review schedule with equal gaps, such as every five days.",
            },
            {
              term: "Expanding schedule",
              definition: "A review schedule in which each gap is longer than the one before.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Name the schedule",
            prompt: "Classify each plan for reviewing the same material, first studied on day 0.",
            categories: ["Uniform", "Expanding", "Massed"],
            items: [
              {
                text: "Reviews on days 3, 6, 9 and 12",
                category: "Uniform",
              },
              {
                text: "Reviews on days 1, 3, 7, 15 and 31",
                category: "Expanding",
              },
              {
                text: "Four reviews in one evening",
                category: "Massed",
              },
              {
                text: "A review every Monday for six weeks",
                category: "Uniform",
              },
              {
                text: "Reviews on days 2, 5, 12 and 26",
                category: "Expanding",
              },
              {
                text: "Reading the notes four times in a row the night before the exam",
                category: "Massed",
              },
            ],
            explain: "Uniform plans keep gaps equal (3, 3, 3 or 7, 7, 7). Expanding plans grow each gap (2, 4, 8, 16 or 3, 7, 14). Repetitions within one sitting are massed, however many there are.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A colleague designing a revision programme says: \"Expanding intervals are scientifically proven to be best for long-term memory, so every student will use 1, 3, 7 and 14 days.\"",
              prompt: "What is the most accurate reply?",
              options: [
                "The shape is contested: the evidence does not show expanding gaps are better, so no sequence should be imposed as proven",
                "Once total time is held equal, spacing has no reliable effect on retention, so neither schedule matters",
                "He is right; expanding schedules have been shown to beat uniform ones for long-term retention, so 1, 3, 7 and 14 days is sound",
                "He is wrong; uniform schedules are proven best in all situations, so every student should use equal gaps instead",
              ],
              answer: 0,
              feedback: [
                "Correct: a within-session comparison favoured equal gaps at two days (Karpicke & Roediger, 2007), and a meta-analysis found no reliable overall difference (Latimier et al., 2021), so the claim of proven superiority fails.",
                "The spacing effect is well established with total time held equal. Only the shape of the schedule is in doubt.",
                "Neither the direct comparison nor the meta-analysis supports this claim.",
                "One study does not prove uniform schedules best everywhere. The honest label is contested.",
              ],
              explain: "The expanding-versus-uniform question is Contested. Choose gaps that fit the retention interval, make every review a retrieval, and don't oversell any one sequence.",
            },
            {
              type: "single",
              prompt: "Why might a flashcard program use expanding intervals even though the memory advantage of expanding schedules is unclear?",
              options: [
                "With thousands of items, growing gaps keep the number of daily reviews manageable",
                "Expanding intervals remove the need for the learner to retrieve the answer at each review",
                "Equal intervals are impossible to program once a deck holds more than a few hundred cards",
                "Expanding intervals guarantee that nothing in the deck is ever forgotten",
              ],
              answer: 0,
              feedback: [
                "Correct: this is a workload argument. Equal short gaps for a huge deck would mean far too many reviews.",
                "Every spaced repetition schedule still depends on retrieval; the gaps only decide when it happens.",
                "Equal intervals are trivial to program. The reason is workload, not difficulty.",
                "No schedule guarantees zero forgetting; misses still happen and are expected.",
              ],
              explain: "Expansion is a sensible way to cap workload as a collection grows. That justification is separate from the contested question of which shape gives better retention.",
            },
          ],
          takeaways: [
            "Uniform and expanding schedules both beat massing; which shape is better is contested.",
            "Within one session, expanding did better at 10 minutes and equal spacing at two days; a meta-analysis found no reliable overall difference.",
            "Growing gaps are a good way to manage workload in large collections.",
          ],
        },
        {
          id: "the-leitner-system",
          title: "The Leitner system",
          objectives: [
            "Explain how the Leitner box system schedules flashcards",
            "Trace a card through the boxes after correct and incorrect answers",
            "Write a function that moves a card between boxes and returns its next review day",
          ],
          body: `Long before apps, learners used a shoebox. The **Leitner system**, named after Sebastian Leitner, who popularised it, is a way of scheduling paper flashcards so that cards you know come back rarely and cards you miss come back soon. It is the simplest adaptive schedule there is, and it is a good model for understanding the software in the next lesson. The [Leitner system](https://en.wikipedia.org/wiki/Leitner_system) article describes common versions.

## How the boxes work

You keep several boxes, numbered from 1. Each box has its own review gap: box 1 is reviewed most often, the last box least often. In this lesson we use five boxes with these gaps.

| Box | Reviewed every | What a card here means |
|---|---|---|
| 1 | 1 day | New, or recently missed |
| 2 | 2 days | Recalled once |
| 3 | 4 days | Recalled twice in a row |
| 4 | 8 days | Recalled three times in a row |
| 5 | 16 days | Well established for now |

The rules are short.

1. New cards start in box 1.
2. When a card comes up, you answer **before** you turn it over.
3. If you were right, the card moves up one box. Box 5 is the top: a correct card already there stays in box 5.
4. If you were wrong, the card goes back to box 1, however high it was.
5. The card's next review is today plus the gap for its new box.

These particular gaps are a convention chosen for this lesson. Versions differ in the number of boxes and their gaps.

## Why it works

The system combines three things this course cares about. You **retrieve** before you see the answer. You get **feedback** when you turn the card over. And cards are **spaced**, with gaps that grow as a card proves itself and shrink to a day when it fails. Your time goes where it is needed, because easy cards drift to long gaps and hard ones keep coming back.

Notice that, for each card, the gaps expand. The contested question from the last lesson applies here too. The adaptive part, sending missed cards back, is what keeps expansion from running ahead of memory.

## Design choices

- **Harsh or gentle demotion.** Sending a missed card to box 1 is simple and safe. Some versions move it down one box instead, which saves time on nearly known cards.
- **The top gap.** Fit it to your retention interval. For a test in three weeks, a 16-day top box is about right. For knowledge you want for years, add boxes with longer gaps.
- **What counts as correct.** Only count a card as correct if you produced the answer before turning it over. "Oh yes, I knew that" after looking is recognition, not recall.

## Worked example

Imagine Tomás, learning Portuguese with paper cards. It is day 10 and three cards come up.

| Card | Box before | Answer | Box after | Next review |
|---|---|---|---|---|
| obrigado: thank you | 3 | Correct | 4 | Day 10 + 8 = 18 |
| embora: although | 4 | Wrong | 1 | Day 10 + 1 = 11 |
| casa: house | 5 | Correct | 5 | Day 10 + 16 = 26 |

The middle card shows the system doing its job. "Embora" had climbed to box 4, but Tomás had forgotten it, so it comes back tomorrow and must earn its way up again.

In code, the gaps fit in one array, where box 1's gap is at index 0:

\`\`\`javascript
const intervals = [1, 2, 4, 8, 16]; // gaps in days for boxes 1 to 5
const box = 4;
console.log(intervals[box - 1]); // 8
\`\`\`

The exercise asks you to turn the rules into a function.

## Real-world applications

- **Self-study:** A language learner keeps five envelopes of word cards and checks the dates on each envelope every morning.
- **Classroom:** A primary teacher gives each pupil a small set of times-table cards, sorted into three boxes, for five minutes a day.
- **Workplace:** New warehouse staff learn product codes with a shared card box, moving cards up only when they recall the code unprompted.

## Common misconceptions

- **"A card in the top box is learned for ever."** The box reflects recent performance. Long gaps still allow forgetting, which is why a miss sends a card back.
- **"Sending a card back to box 1 is failing."** It is the system working: the card gets the short gap it now needs.
- **"Recognising the answer after flipping counts."** It doesn't. Only unprompted recall should move a card up.

## How strong is the evidence?

- **Established**: Retrieval with feedback, spaced over time, improves long-term retention (Cepeda et al., 2006; Rowland, 2014). The Leitner system is built from these ingredients.
- **Contested**: Whether its growing gaps are better than equal ones. The box gaps are conventions, not research results, and the expanding shape is contested (Karpicke & Roediger, 2007; Latimier et al., 2021).
- **Unsupported**: Claims that the Leitner system is proven to be the best way to schedule flashcards. Its box gaps are conventions, and the expanding shape it uses is itself contested.`,
          keyTerms: [
            {
              term: "Leitner system",
              definition: "A flashcard method in which correct cards move up through boxes with longer gaps and missed cards return to the first box.",
            },
            {
              term: "Demotion",
              definition: "Moving a missed card to a box with a shorter gap, in this lesson all the way back to box 1.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Move a card between Leitner boxes",
            prompt: `Write a function \`reviewCard(card, correct, today)\` that applies this lesson's Leitner rules.

- \`card\` is an object such as \`{ box: 3 }\`. Boxes are numbered 1 to 5.
- \`correct\` is \`true\` if the learner recalled the answer before turning the card over, otherwise \`false\`.
- \`today\` is the current day as a whole number, such as \`10\`.

Rules:

1. If \`correct\` is \`true\`, the card moves up one box. Box 5 is the top: a correct card in box 5 stays in box 5.
2. If \`correct\` is \`false\`, the card goes back to box 1.
3. The gaps for boxes 1 to 5 are 1, 2, 4, 8 and 16 days. The next review day is \`today\` plus the gap for the card's **new** box.

Return a new object \`{ box, nextReview }\`. Do not change the \`card\` object you were given.

Example: \`reviewCard({ box: 3 }, true, 10)\` returns \`{ box: 4, nextReview: 18 }\`.`,
            starter: `function reviewCard(card, correct, today) {
  const intervals = [1, 2, 4, 8, 16]; // gaps in days for boxes 1 to 5
  // Work out the new box, then the next review day.
  return { box: card.box, nextReview: today };
}`,
            solution: `function reviewCard(card, correct, today) {
  const intervals = [1, 2, 4, 8, 16]; // gaps in days for boxes 1 to 5
  let box;
  if (correct) {
    box = Math.min(card.box + 1, 5);
  } else {
    box = 1;
  }
  return { box, nextReview: today + intervals[box - 1] };
}`,
            tests: [
              {
                name: "a correct card in box 1 moves to box 2 and returns in 2 days",
                check: "reviewCard({ box: 1 }, true, 10).box === 2 && reviewCard({ box: 1 }, true, 10).nextReview === 12",
              },
              {
                name: "a missed card goes back to box 1 and returns tomorrow, even from box 5",
                check: "reviewCard({ box: 3 }, false, 5).box === 1 && reviewCard({ box: 3 }, false, 5).nextReview === 6 && reviewCard({ box: 5 }, false, 20).box === 1 && reviewCard({ box: 5 }, false, 20).nextReview === 21",
              },
              {
                name: "a correct card in box 5 stays in box 5",
                check: "reviewCard({ box: 5 }, true, 20).box === 5 && reviewCard({ box: 5 }, true, 20).nextReview === 36",
              },
              {
                name: "a correct card in box 4 moves to box 5 with a 16-day gap",
                check: "reviewCard({ box: 4 }, true, 0).box === 5 && reviewCard({ box: 4 }, true, 0).nextReview === 16",
              },
              {
                name: "the original card object is not changed",
                check: "(() => { const c = { box: 2 }; reviewCard(c, true, 1); return c.box === 2; })()",
              },
            ],
            hints: [
              "Decide the new box first. Math.min(card.box + 1, 5) stops a correct card going above box 5.",
              "Box numbers start at 1 but array indexes start at 0, so the gap for box b is intervals[b - 1].",
              "Build and return a new object; don't assign to card.box.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Using this lesson's rules (gaps of 1, 2, 4, 8 and 16 days for boxes 1 to 5), a card in box 2 is answered wrongly on day 6. Where does it go, and when is it next reviewed?",
              options: [
                "Box 2, reviewed on day 8",
                "Box 1, reviewed on day 8",
                "Box 1, reviewed on day 7",
                "Box 3, reviewed on day 10",
              ],
              answer: 2,
              feedback: [
                "A wrong answer never leaves a card where it was; it goes back to box 1.",
                "The gap comes from the new box. Box 1's gap is 1 day, not 2.",
                "Correct: a miss sends the card to box 1, whose gap is 1 day, so 6 + 1 = 7.",
                "Moving up to box 3 would follow a correct answer, not a wrong one.",
              ],
              explain: "Wrong answers return the card to box 1, and the next review is today plus box 1's gap of 1 day.",
            },
            {
              type: "scenario",
              scenario: "A learner using Leitner boxes moves a card up whenever the answer \"looks right\" after she turns it over, even if she could not say it beforehand.",
              prompt: "What is the most likely consequence?",
              options: [
                "Most of her cards will soon pile up in box 1, and she will end up reviewing them every single day",
                "Cards will come back far too often, so she will waste review time on items she can already answer",
                "Cards reach long gaps before she can truly recall them, so many are forgotten between reviews",
                "Her results will be the same as if she had recalled every answer unaided before turning the card",
              ],
              answer: 2,
              feedback: [
                "Cards only return to box 1 when marked wrong, and she is marking them right, so they move up too fast, not down.",
                "The opposite happens: cards are promoted too readily, so they come back too rarely.",
                "Correct: counting recognition as recall promotes cards too fast, so they reach gaps their memory can't survive.",
                "Recognising an answer is much easier than producing it, and it builds less durable memory.",
              ],
              explain: "The Leitner system only works if 'correct' means unprompted recall. Otherwise the gaps grow faster than memory does.",
            },
          ],
          takeaways: [
            "Leitner boxes give each card a gap based on its recent history: up a box when recalled, back to box 1 when missed.",
            "The system combines retrieval, feedback and spacing, but its particular gaps are conventions.",
            "Only count a card as correct if you produced the answer before turning it over.",
          ],
        },
        {
          id: "algorithmic-spaced-repetition",
          title: "Algorithmic spaced repetition",
          objectives: [
            "Explain how adaptive spaced repetition software sets each item's next interval",
            "Calculate the next interval from the previous interval and a rating, using stated rules",
            "Evaluate the strengths and limits of algorithm-driven schedules",
          ],
          body: `The Leitner system adapts to each card, but only through a few fixed boxes. **Spaced repetition software** takes the idea further: every item carries its own interval, and the program recalculates it after each review. The [Spaced repetition](https://en.wikipedia.org/wiki/Spaced_repetition) article gives a general overview.

## From boxes to intervals

Instead of a box number, each item stores the interval it was last given, in days. When the item comes up, you try to recall it, see the answer, and rate how well you did. The program then:

1. Shrinks the interval sharply if you failed.
2. Grows it a little if recall was hard.
3. Grows it more if recall was good.
4. Grows it most if recall was easy.

Growth is usually by multiplication, so intervals stretch quickly for items you keep getting right: a few days, then weeks, then months.

## Ease: remembering how hard an item is

[SuperMemo](https://en.wikipedia.org/wiki/SuperMemo), an early spaced repetition program, used an algorithm known as SM-2 in which each item also has its own **ease** value. Your ratings nudge it up or down over time, so an item you often find hard grows its interval more slowly than one you find easy. Many later tools have built on this style of rule. The details vary between programs, and this course does not rely on any program's actual settings.

## Memory-model schedulers: FSRS and desired retention

Newer schedulers model memory more directly. The best known is **FSRS** (Free Spaced Repetition Scheduler), an alternative to the SM-2-style scheduler in the flashcard program Anki, described in the [Anki manual's FSRS section](https://docs.ankiweb.net/deck-options.html#fsrs). For each card it estimates **retrievability** (the chance you could recall it now), **stability** (roughly how many days until that chance falls to 90%) and **difficulty**.

You choose a **desired retention**, and the scheduler brings each card back when predicted recall falls to that level. Anki's default is 90%. Raising it gives shorter intervals and more reviews, steeply so near 100%; lowering it means fewer reviews and more forgetting. This describes software, not a research finding about learning.

## The rules for this lesson

To see the logic, the exercise uses simplified rules invented for teaching. They are **not** SM-2's real rules, and there is no ease value.

| Rating | Next interval |
|---|---|
| again | 1 day |
| hard | previous interval × 1.2, rounded, at least 1 day |
| good | previous interval × 2.5, rounded, at least 1 day |
| easy | previous interval × 3.5, rounded, at least 4 days |

No interval may exceed 180 days. A new item has a previous interval of 0, so "good" gives it 1 day and "easy" gives it 4.

## Worked example

Imagine Aiko, a dental student, meeting a new card on day 0. Here is its history under the rules above.

| Day | Previous interval | Rating | Calculation | Next interval | Next review |
|---|---|---|---|---|---|
| 0 | 0 | good | 0 × 2.5 = 0, raised to 1 | 1 | Day 1 |
| 1 | 1 | good | 1 × 2.5 = 2.5, rounded | 3 | Day 4 |
| 4 | 3 | good | 3 × 2.5 = 7.5, rounded | 8 | Day 12 |
| 12 | 8 | hard | 8 × 1.2 = 9.6, rounded | 10 | Day 22 |
| 22 | 10 | again | reset | 1 | Day 23 |

Two things stand out. Good ratings stretch the gap fast, from 1 day to 8 in three reviews. And one miss resets it to a day, just as a Leitner card returns to box 1.

Aiko also notices a habit. She rates cards "easy" when she merely recognises the answer after a moment's thought. Under these rules that multiplies the interval by 3.5, so a card she half knows can vanish for weeks. She decides to rate "easy" only for instant, confident recall.

## Strengths and limits

Software scales to thousands of items, focuses time on hard ones, and takes scheduling decisions off your hands. Its limits matter just as much.

- **It schedules items, not understanding.** It suits facts, vocabulary and definitions better than skills or deep concepts.
- **It depends on your ratings.** Bjork, Dunlosky and Kornell (2013) describe how learners often misjudge their own learning, for example by mistaking fluency for memory.
- **New items create future work.** Adding many cards a day builds a review load that keeps growing for weeks.

## Common misconceptions

- **"The algorithm knows what I remember."** It estimates from your answers and ratings. Inaccurate ratings give inaccurate schedules.
- **"Adaptive must beat a simple plan."** It can: in one classroom study, personalised review beat a generic spaced schedule (Lindsey et al., 2014). But such tests are few, and the result depends on the model, the material and the learner. A well-spaced fixed plan with honest retrieval is a strong baseline.
- **"More cards means more learning."** Every new card adds future reviews, and an overloaded plan tends to be abandoned.

## How strong is the evidence?

- **Established**: Spaced retrieval with feedback improves long-term retention (Cepeda et al., 2006; Rowland, 2014; Dunlosky et al., 2013).
- **Established**: Learners' judgements of their own learning are often inaccurate (Bjork et al., 2013), which limits any schedule driven by self-ratings.
- **Contested**: Whether the expanding intervals most algorithms produce beat equal spacing. A within-session study favoured equal spacing at a two-day test (Karpicke & Roediger, 2007), and a meta-analysis found no significant overall difference (Latimier et al., 2021).
- **Contested**: How much adaptive scheduling adds over a good fixed spaced plan. In a semester-long middle-school language course, personalised review beat a generic spaced schedule by about 10% and massed review by about 16.5% on a cumulative exam (Lindsey et al., 2014). Such classroom tests are few and depend on the model and the learners.
- FSRS and desired retention describe how one family of software schedules reviews. They are design choices, not research findings about learning.`,
          keyTerms: [
            {
              term: "Spaced repetition software",
              definition: "A program that schedules each item's next review from the learner's past answers.",
            },
            {
              term: "Ease",
              definition: "In some algorithms, a per-item value that controls how fast its interval grows, adjusted by the learner's ratings.",
            },
            {
              term: "Interval",
              definition: "In spaced repetition software, the number of days until an item's next review.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Compute the next interval",
            prompt: `Write a function \`nextInterval(previous, rating)\` that uses this lesson's teaching rules.

- \`previous\` is the item's last interval in days, a whole number. A new item has \`previous\` of \`0\`.
- \`rating\` is one of \`"again"\`, \`"hard"\`, \`"good"\` or \`"easy"\`.

Rules:

| rating | next interval |
|---|---|
| again | 1 |
| hard | \`Math.round(previous * 1.2)\`, but at least 1 |
| good | \`Math.round(previous * 2.5)\`, but at least 1 |
| easy | \`Math.round(previous * 3.5)\`, but at least 4 |

Finally, no interval may be more than 180. Return the next interval as a whole number of days.

Examples: \`nextInterval(10, "hard")\` returns 12. \`nextInterval(0, "easy")\` returns 4. \`nextInterval(100, "easy")\` returns 180.`,
            starter: `function nextInterval(previous, rating) {
  // Apply the rule for the rating, then the minimum, then the 180-day cap.
  return previous;
}`,
            solution: `function nextInterval(previous, rating) {
  let days;
  if (rating === "again") {
    days = 1;
  } else if (rating === "hard") {
    days = Math.max(1, Math.round(previous * 1.2));
  } else if (rating === "good") {
    days = Math.max(1, Math.round(previous * 2.5));
  } else {
    days = Math.max(4, Math.round(previous * 3.5));
  }
  return Math.min(days, 180);
}`,
            tests: [
              {
                name: "again resets any interval to 1 day",
                check: "nextInterval(40, 'again') === 1",
              },
              {
                name: "hard grows the interval slowly, rounding to the nearest day",
                check: "nextInterval(10, 'hard') === 12 && nextInterval(8, 'hard') === 10 && nextInterval(12, 'hard') === 14",
              },
              {
                name: "good and hard on a new item give at least 1 day, and good multiplies by 2.5 later",
                check: "nextInterval(0, 'good') === 1 && nextInterval(6, 'good') === 15 && nextInterval(0, 'hard') === 1",
              },
              {
                name: "easy on a new item gives at least 4 days",
                check: "nextInterval(0, 'easy') === 4 && nextInterval(10, 'easy') === 35",
              },
              {
                name: "no interval exceeds 180 days",
                check: "nextInterval(100, 'easy') === 180 && nextInterval(100, 'good') === 180 && nextInterval(160, 'hard') === 180",
              },
            ],
            hints: [
              "Use if / else if to pick the rule for each rating.",
              "Math.max(1, x) applies a minimum of 1; Math.max(4, x) applies a minimum of 4.",
              "Apply the 180-day cap last, with Math.min(days, 180).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Under this lesson's teaching rules, an item with a previous interval of 8 days is rated \"good\". What is its next interval?",
              options: ["20 days", "10 days", "28 days", "1 day"],
              answer: 0,
              feedback: [
                "Correct: 8 × 2.5 = 20, which is within the 180-day cap.",
                "10 days is the 'hard' result (8 × 1.2 = 9.6, rounded).",
                "28 days is the 'easy' result (8 × 3.5).",
                "1 day is the 'again' result, for a failed recall.",
              ],
              explain: "'Good' multiplies the previous interval by 2.5 and rounds, giving 20 days.",
            },
            {
              type: "scenario",
              scenario: "Callum adds 60 new vocabulary cards a day to a spaced repetition app for two weeks. In week three he finds hundreds of reviews due each day and stops using the app.",
              prompt: "What best explains what happened, and what should he change?",
              options: [
                "He should rate every card 'easy' so the reviews are pushed further out and the daily load goes away",
                "The algorithm is faulty, because a correctly working schedule never produces a backlog of hundreds of reviews",
                "He forgot the cards because spacing does not work well for vocabulary, so the reviews kept piling up",
                "Each new card brings several reviews over the next weeks, so the load built up; he should add far fewer new cards a day",
              ],
              answer: 3,
              feedback: [
                "False 'easy' ratings would push cards to long gaps they can't survive, so he would forget them.",
                "A backlog here is a predictable result of the intake rate, not a fault in the algorithm.",
                "Vocabulary is exactly where spacing has strong evidence. The issue is workload, not the method.",
                "Correct: new cards are cheap today and expensive later. The intake rate sets the future workload.",
              ],
              explain: "Algorithmic schedules respond to the cards you add. Controlling the intake of new items is the main lever on future workload.",
            },
            {
              type: "single",
              prompt: "A learner using an FSRS scheduler raises her desired retention from 90% to 97%. What should she expect?",
              options: [
                "Longer intervals between reviews and a lighter daily load",
                "Shorter intervals and many more reviews each day",
                "Roughly the same daily workload as at a 90% target",
                "Fewer reviews and early retirement of well-known cards",
              ],
              answer: 1,
              feedback: [
                "A higher target means reviewing before predicted recall drops far, so intervals get shorter and the daily load rises.",
                "Correct: a higher target means shorter intervals, and the workload climbs steeply as it nears 100%.",
                "The target sets the intervals, so changing it changes how many reviews fall due each day.",
                "Desired retention doesn't retire cards. A higher target brings every card back sooner.",
              ],
              explain: "Desired retention is a workload trade-off: a higher target means shorter intervals and more reviews, a lower one means fewer reviews and more forgetting. It is a software setting, not a research finding about learning.",
            },
          ],
          takeaways: [
            "Spaced repetition software grows each item's interval by multiplying it, faster for easier ratings, and resets it after a miss.",
            "The schedule is only as good as your ratings and your intake of new items.",
            "Algorithms schedule items well but don't replace practice with concepts and skills.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What did Karpicke and Roediger (2007) find when they compared expanding and equally spaced retrieval practice within one session?",
            options: [
              "Equal spacing did better on both the 10-minute and the two-day final tests",
              "There was no difference between the schedules on either of the final tests",
              "Expanding practice did better on both the 10-minute and the two-day final tests",
              "Expanding did better at the 10-minute test, equal spacing at the two-day test",
            ],
            answer: 3,
            feedback: [
              "Expanding practice did better on the 10-minute test, so 'both tests' is too strong.",
              "The study did find differences, in opposite directions on the two tests.",
              "That is the popular belief. The study did not support it at two days.",
              "Correct: this is the result in the paper's title. 'Long-term' there means two days, with gaps of a few items.",
            ],
            explain: "The study reversed the popular assumption at a two-day test. Its gaps were within one session, so it cannot settle day- or week-scale plans, and a later meta-analysis found no significant overall difference (Latimier et al., 2021). The shape of a schedule is therefore labelled contested.",
          },
          {
            type: "scenario",
            scenario: "Using the Leitner rules from this module (five boxes, gaps of 1, 2, 4, 8 and 16 days), a card in box 3 is answered correctly on day 14.",
            prompt: "What happens to the card?",
            options: [
              "It moves to box 4 and is next reviewed on day 22",
              "It stays in box 3 and is next reviewed on day 18",
              "It moves to box 5 and is next reviewed on day 30",
              "It moves to box 4 and is next reviewed on day 18",
            ],
            answer: 0,
            feedback: [
              "Correct: a correct answer moves it up one box, and box 4's gap is 8 days, so 14 + 8 = 22.",
              "A correct card always moves up one box unless it is already in box 5.",
              "Cards move up one box at a time, not two.",
              "Day 18 uses box 3's gap of 4 days. The gap comes from the new box.",
            ],
            explain: "Correct answers move the card up one box, and the next review is today plus the new box's gap.",
          },
          {
            type: "fill",
            prompt: "In this module's version of the Leitner system, a card that is answered wrongly goes back to box ____.",
            accept: ["1", "one", "box 1", "box one"],
            explain: "A miss sends the card back to box 1, the box with the shortest gap, whatever box it was in.",
          },
          {
            type: "multi",
            prompt: "Which of these are genuine limits of algorithm-driven spaced repetition? Select all that apply.",
            options: [
              "Adding many new items creates a growing backlog of future reviews",
              "It cannot involve retrieval, because the software shows the answer",
              "It suits discrete items better than complex skills or deep understanding",
              "The schedule depends on the learner's ratings, which may be inaccurate",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: every new item adds reviews over the following weeks.",
              "Well-designed software asks you to recall before showing the answer, so retrieval is central to it.",
              "Correct: it schedules items; it doesn't replace practice with concepts and skills.",
              "Correct: learners often misjudge their learning, so self-ratings can mislead the algorithm.",
            ],
            explain: "Adaptive schedules are powerful for items but depend on honest ratings, a controlled intake and material that suits item-by-item review.",
          },
          {
            type: "order",
            prompt: "Put the steps of one review in an adaptive spaced repetition program in order.",
            items: [
              "Show the prompt and let the learner try to recall the answer",
              "Reveal the answer so the learner gets feedback",
              "Record the learner's rating of how well they recalled it",
              "Calculate the next interval from the previous interval and the rating",
              "Set the next review day to today plus the new interval",
            ],
            explain: "Retrieval comes before feedback. The rating then drives the interval calculation, and the interval sets the next review day.",
          },
          {
            type: "scenario",
            scenario: "A head of department wants every class to revisit each unit every three weeks. A colleague objects that \"research shows expanding schedules are better, so equal gaps are wrong\".",
            prompt: "Which response is most accurate?",
            options: [
              "The colleague is right that research shows expanding gaps beat equal ones, so every class should switch over to them",
              "Equal gaps have now been proven best for every kind of material, so expanding schedules should be banned across the department",
              "Equal gaps are well supported; expanding versus uniform is contested, with no reliable overall difference found",
              "Only total teaching time per unit affects retention, so a three-week gap makes no difference",
            ],
            answer: 2,
            feedback: [
              "The research does not show expanding schedules are better; a meta-analysis found no reliable overall difference.",
              "One comparison favouring equal spacing at two days does not make expanding schedules wrong. The honest label is contested.",
              "Correct: a three-week uniform cycle is easy to timetable and has good support.",
              "Timing matters with total time held equal; that is the spacing effect.",
            ],
            explain: "Both shapes beat massing. The comparison between them is contested, so practicality can reasonably decide.",
          },
        ],
      },
    },
    {
      id: "planning-revision",
      title: "Planning revision",
      summary: "Working back from a test date, fitting several subjects into a daily budget, and deciding how to space facts, concepts and skills.",
      lessons: [
        {
          id: "working-back-from-a-test-date",
          title: "Working back from a test date",
          objectives: [
            "Plan review sessions backwards from a fixed test date",
            "Calculate review days from a test day and a list of gaps",
            "Recognise when a plan no longer fits and decide what to change",
          ],
          body: `In the previous course you planned reviews forwards: study a topic, then review it a set number of days later. That works when there is no deadline. Most learners, though, face a fixed date: an exam, a certification test, a performance review. For them it is often clearer to plan **backwards** from the test.

## Why plan backwards

Working back from the test makes you decide the most important interval first: the time between your last review and the test. That is the retention interval for the test, and it is easy to leave to chance. Planning forwards, the last review lands wherever the arithmetic puts it, sometimes weeks before the test, sometimes the night before.

Planning backwards also shows you, early, whether the plan fits at all. If the reviews you want stretch back before today, you have started too late for that plan, and it is better to know now than in the final week.

## The method

Number the days from today, which is day 0. Suppose the test is on day 40.

1. **Choose the final gap.** This is how many days before the test your last review falls. A last review a few days out leaves time to fix what it reveals. A quick check the evening before is fine, but it should not be the first time you have seen a topic in weeks.
2. **Choose the earlier gaps.** Each one is the distance from one review back to the one before it. Fit them to the horizon, as in Module 1: days for short horizons, a week or more for longer ones.
3. **Count back.** Subtract each gap in turn, starting from the test day.
4. **Stop at today.** Any review that would fall before day 0 cannot happen. If that cuts reviews you wanted, the plan needs changing.
5. **Learn before the first review.** The earliest review must come after you first study the material.

## Worked example

Imagine Grace, a sixth-form student with a chemistry exam on day 40. She chooses a final gap of 3 days, then equal gaps of 7 days: \`[3, 7, 7, 7, 7]\`.

| Step | Calculation | Review day |
|---|---|---|
| Final review | 40 − 3 | 37 |
| Previous | 37 − 7 | 30 |
| Previous | 30 − 7 | 23 |
| Previous | 23 − 7 | 16 |
| Earliest | 16 − 7 | 9 |

Her plan for each topic is days 9, 16, 23, 30 and 37, in that order. She must first learn each topic before day 9, so she schedules that for the first week.

Now the harder case. On day 1 Grace discovers a topic she has never covered, which is in a mock exam on day 12. She learns it that day. With the same gaps she gets 12 − 3 = 9, then 9 − 7 = 2, and then 2 − 7 = −5, which is before today. Only two reviews fit: days 2 and 9. She has three honest options:

- Accept two reviews and make both of them thorough retrieval sessions.
- Shorten the gaps for this topic, such as \`[3, 3, 3]\` to give days 3, 6 and 9, accepting gaps that may be on the short side.
- Treat the mock as practice and plan this topic properly back from the final exam.

The arithmetic doesn't decide for her, but it shows the trade-off clearly. Your function in the exercise does exactly this counting back.

## Real-world applications

- **Exam season:** Students count back from each paper's date to place the last review of every topic a few days before it.
- **Professional certification:** An adult learner counts back from a booked test and finds the plan needs eight weeks, so she moves the booking rather than cramming.
- **Workplace launches:** A trainer counts back from a product launch to schedule two refresher quizzes for the sales team.

## Common misconceptions

- **"The last review should be the night before."** A brief check is fine, but the last full retrieval session is better a few days earlier, leaving time to repair weak spots.
- **"If the plan doesn't fit, cram the rest."** Fewer, well-spaced reviews usually beat squeezing everything into the final days. Adjust the plan instead.
- **"Planning backwards means expanding gaps."** The gaps can be equal, as in Grace's plan. Counting back is a method, not a schedule shape.

## How strong is the evidence?

- **Established**: Spaced reviews beat massed ones for long-term retention, and the best gap depends on the retention interval (Cepeda et al., 2006; Cepeda et al., 2008).
- **Contested**: The ideal final gap before a test. It depends on the material and on how long you need to remember after the test, and no simple rule covers every case.
- **Unsupported**: The belief that it is never worth starting a spaced plan late. Even two well-spaced retrieval sessions are a better bet than a single cram, though fewer reviews mean less benefit.`,
          keyTerms: [
            {
              term: "Backward planning",
              definition: "Scheduling reviews by counting back from a fixed test date rather than forwards from first study.",
            },
            {
              term: "Final gap",
              definition: "The number of days between the last review and the test.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Count back from the test",
            prompt: `Write a function \`reviewDays(testDay, gaps)\` that returns the review days for one topic, working back from a test.

- Today is day 0. \`testDay\` is a positive whole number, such as \`40\`.
- \`gaps\` is an array of positive whole numbers, read from the test backwards. The first gap is how many days before the test the last review falls. Each later gap is how many days before the previous review the next one falls.

Rules:

1. Start at \`testDay\` and subtract each gap in turn to get each review day.
2. If a review day would be less than 0 (before today), stop. Leave out that review and any after it in the list.
3. Day 0 itself is allowed: a review today is fine.
4. Return the review days in ascending order, earliest first.

Examples:

- \`reviewDays(30, [2, 4, 7, 10])\` gives 28, 24, 17, 7, so it returns \`[7, 17, 24, 28]\`.
- \`reviewDays(10, [2, 4, 7, 10])\` gives 8, 4 and then −3, which is before today, so it returns \`[4, 8]\`.
- An empty \`gaps\` array returns \`[]\`.`,
            starter: `function reviewDays(testDay, gaps) {
  const days = [];
  // Count back from testDay, one gap at a time.
  // Stop if a day would fall before day 0.
  return days;
}`,
            solution: `function reviewDays(testDay, gaps) {
  const days = [];
  let day = testDay;
  for (const gap of gaps) {
    day = day - gap;
    if (day < 0) {
      break;
    }
    days.push(day);
  }
  return days.reverse();
}`,
            tests: [
              {
                name: "counts back through every gap and sorts earliest first",
                check: "JSON.stringify(reviewDays(30, [2, 4, 7, 10])) === JSON.stringify([7, 17, 24, 28])",
              },
              {
                name: "stops when a review would fall before today",
                check: "JSON.stringify(reviewDays(10, [2, 4, 7, 10])) === JSON.stringify([4, 8])",
              },
              {
                name: "allows a review on day 0",
                check: "JSON.stringify(reviewDays(14, [1, 3, 10])) === JSON.stringify([0, 10, 13])",
              },
              {
                name: "returns an empty list when no review fits",
                check: "JSON.stringify(reviewDays(3, [5])) === JSON.stringify([]) && JSON.stringify(reviewDays(5, [])) === JSON.stringify([])",
              },
            ],
            hints: [
              "Keep a running variable, starting at testDay, and subtract each gap from it.",
              "Use break to leave the loop as soon as the day is below 0.",
              "You collect days from latest to earliest, so reverse the array before returning it.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A test is on day 20. Working back with gaps [2, 5, 5], which review days do you get?",
              options: ["Days 8, 13 and 18", "Days 15, 18 and 20", "Days 15 and 18", "Days 2, 7 and 12"],
              answer: 0,
              feedback: [
                "Correct: 20 − 2 = 18, 18 − 5 = 13, 13 − 5 = 8.",
                "The test day itself is not a review day, and the gaps have been misapplied.",
                "This subtracts each gap from the test day (20 − 2 = 18, then 20 − 5 = 15 twice) instead of from the previous review.",
                "These count forwards from day 0. Backward planning starts at the test day.",
              ],
              explain: "Each gap is subtracted from the previous review day, starting from the test day, giving 18, 13 and 8.",
            },
            {
              type: "scenario",
              scenario: "Omar counts back from an exam using the gaps he planned and finds that his two earliest reviews would fall before today.",
              prompt: "What does this tell him, and what is a sensible response?",
              options: [
                "Spacing is now pointless for him, so he should abandon the plan and cram every topic on the night before the exam",
                "He should do every missing review today in one long sitting and then carry on with the rest of the plan unchanged",
                "He has made an arithmetic slip somewhere and should recount until the full plan fits between today and the exam",
                "He started too late for that plan; he should drop a review or shorten some gaps, accepting a smaller benefit",
              ],
              answer: 3,
              feedback: [
                "A few well-spaced retrieval sessions still beat a single cram, even when the full plan cannot fit.",
                "Several reviews on one day is massing, which wastes most of their value.",
                "Plans can easily fail to fit when the start is late; that is useful information, not an error.",
                "Correct: the arithmetic reveals the trade-off. Fewer or tighter reviews are a reasonable, honest adjustment.",
              ],
              explain: "Backward planning exposes a late start early. The fix is to adjust the plan rather than abandon spacing.",
            },
          ],
          takeaways: [
            "Planning backwards makes you choose the final gap before the test on purpose.",
            "Subtract each gap from the previous review; stop when you reach today.",
            "If the plan doesn't fit, adjust it with fewer or tighter reviews rather than cramming.",
          ],
        },
        {
          id: "workload-across-subjects",
          title: "Workload across several subjects",
          objectives: [
            "Combine review schedules for several subjects within a daily time budget",
            "Distinguish rotating subjects across days from interleaving within a subject",
            "Smooth an overloaded plan without shortening gaps",
          ],
          body: `A spaced plan for one subject is easy. Real learners revise four, eight or ten subjects at once, around work and family, with a fixed amount of time. Schedules that look sensible on their own pile up on the same days, and an overloaded day is the day a plan gets abandoned.

## Start with a budget

Decide how much revision you can really do on each kind of day, in minutes or in sessions. Be honest: a weekday after work is not a free Saturday. Then treat the budget as a hard limit. A plan that exceeds it on some days will not be followed on those days, and skipped sessions tend to snowball.

## Rotating subjects is mostly spacing

When you rotate subjects across the week, each subject's sessions are naturally separated by days. Biology on Monday and Thursday, history on Tuesday and Friday: each subject gets spaced practice. This is the main reason rotation works.

It is easy to confuse this with **interleaving**, which means mixing different types of problem or category within one practice session. Rohrer and Taylor (2007) found that shuffling different kinds of maths problems looked worse during practice but produced much better performance on a delayed test, and Rohrer, Dedrick and Stershic (2015) found a benefit for interleaved maths practice in real classrooms. But Brunmair and Richter (2019) found that the benefit varies a lot with the material. It is strongest when the categories are similar and hard to tell apart, and it may not help, or may even hurt, with some material such as word lists.

So switching from history to biology every 20 minutes is not the kind of interleaving those studies tested, and you shouldn't expect their benefit from it. Switching is not free either: Monsell (2003) describes measurable time and accuracy costs when people switch between tasks, although how much that matters between study blocks hasn't been tested directly. Mix similar problem types **within** a subject; rotate subjects **across** days.

## Smoothing the load

Once you have each subject's review days, add them up day by day.

1. **Tally reviews per day** across all subjects.
2. **Mark days over budget.**
3. **Move reviews later, not earlier, and shift that topic's later reviews too.** A slightly longer gap is the cheaper error, as Module 1 showed, and shifting the later reviews stops the next gap from shrinking.
4. **Stagger start dates** so the first, busiest weeks of each subject don't collide.
5. **Keep a buffer.** One light day a week absorbs slippage.

## Worked example

Imagine Jonah, a university student with three modules and a budget of two review sessions a day. His planned review days are:

| Subject | Review days |
|---|---|
| Biology | 1, 4, 8 |
| History | 2, 4, 8 |
| Spanish | 1, 2, 4, 8 |

He tallies them: days 1 and 2 have two sessions each, but days 4 and 8 have three, so both are over budget. He moves the history reviews from days 4 and 8 to days 5 and 9. If he moved only the day-4 review, history's next gap would shrink from four days to three, so he shifts the later one too. History's gaps become 3 and 4 days instead of 2 and 4: one is a day longer, none is shorter, and no day now has more than two sessions.

The exercise below is the tally Jonah did by hand, written as a few lines of JavaScript.

## Real-world applications

- **School exam season:** A student revising nine subjects uses a two-week rotation so each subject comes round every few days.
- **Working adults:** A learner sets 30 minutes on weekdays and 90 minutes on Sundays, and puts her heaviest subject's reviews on Sundays.
- **Schools:** Heads of department agree a homework calendar so that three cumulative quizzes don't land on the same night.

## Common misconceptions

- **"Switching subjects every 20 minutes is interleaving, so it boosts learning."** Interleaving evidence is about mixing similar categories within a subject. Those studies did not test frequent switching between unrelated subjects, so don't count on their benefit.
- **"An over-budget plan just needs more willpower."** Plans that ignore the budget get skipped. Fix the plan.
- **"Move a clashing review earlier to be safe."** Earlier means a shorter gap, which is the more costly error.

## How strong is the evidence?

- **Established**: Interleaving similar problem types can improve delayed test performance even though it looks worse during practice (Rohrer & Taylor, 2007; Rohrer et al., 2015).
- **Contested**: How widely interleaving helps. The benefit varies a lot with the material, and it may not help with some materials (Brunmair & Richter, 2019).
- **Established**: Switching between tasks has measurable time and accuracy costs (Monsell, 2003).
- How much switching costs matter when you change subject between study blocks hasn't been tested directly. Rotating subjects across days rather than every few minutes is reasoned advice, not a tested finding.
- **Unsupported**: The idea that rapidly switching between unrelated subjects within a session produces the interleaving benefit.`,
          keyTerms: [
            {
              term: "Daily budget",
              definition: "The realistic amount of revision time or number of sessions available on a given day.",
            },
            {
              term: "Interleaving",
              definition: "Mixing different types of problem or category within one practice session.",
            },
            {
              term: "Task switching cost",
              definition: "The time and accuracy lost when moving from one task to another.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Which days are over budget?",
            language: "javascript",
            code: `const plan = { Biology: [1, 4, 8], History: [2, 4, 8], Spanish: [1, 2, 4, 8] };
const budget = 2;
const load = {};
for (const subject in plan) {
  for (const day of plan[subject]) {
    load[day] = (load[day] || 0) + 1;
  }
}
const overBudget = Object.keys(load).filter((day) => load[day] > budget);
console.log("Over budget on day(s): " + overBudget.join(", "));`,
            prompt: "This code tallies Jonah's review sessions per day and reports days with more sessions than his budget. What does it print? (Object.keys lists whole-number keys in ascending order.)",
            accept: ["Over budget on day(s): 4, 8"],
            explain: "The tally is day 1: 2, day 2: 2, day 4: 3 and day 8: 3. Only days 4 and 8 exceed the budget of 2, so the output is \"Over budget on day(s): 4, 8\".",
          },
          check: [
            {
              type: "scenario",
              scenario: "Ella plans each evening as a mix: 15 minutes of Spanish vocabulary, 15 of chemistry calculations, 15 of history essay planning, then round again. She tells a friend this is interleaving and will boost her results.",
              prompt: "What is the most accurate evaluation?",
              options: [
                "She should do each subject in one long block per week instead, with no switching between subjects in an evening",
                "She is right: any mixing of material produces the interleaving benefit, whether or not the subjects are related",
                "Switching between subjects in one evening will confuse her and weaken her memory of each of the three subjects",
                "The rotation spaces each subject, but interleaving research mixed similar categories within one subject, not unrelated subjects",
              ],
              answer: 3,
              feedback: [
                "Blocking each subject into one weekly session would lose the spacing that rotation gives.",
                "The interleaving benefit varies with the material and is strongest for similar, confusable categories, not unrelated subjects.",
                "Spacing works across days as well as months; there is nothing harmful about a varied evening as such.",
                "Correct: keep the spacing across days, but don't expect an interleaving boost from switching between unrelated subjects.",
              ],
              explain: "Separate the two ideas: rotation across days provides spacing; interleaving is mixing similar problem types within a subject.",
            },
            {
              type: "single",
              prompt: "Your budget is three sessions a day, and Thursday now has five reviews. Which fix best fits the evidence?",
              options: [
                "Do all five on Thursday as planned and then take the whole of Friday off",
                "Delete the two hardest of Thursday's reviews and leave the other three exactly where they are",
                "Move two reviews to Friday or Saturday, shifting those topics' later reviews along with them",
                "Move two of Thursday's reviews forward to Tuesday and keep the other three on Thursday as planned",
              ],
              answer: 2,
              feedback: [
                "That breaks the budget, and overloaded days are the ones that get abandoned.",
                "Hard material is exactly what needs the review. Move reviews rather than dropping them.",
                "Correct: moving reviews later lengthens a gap a little, which is the cheaper error.",
                "Moving reviews earlier shortens their gaps, the more costly mistake.",
              ],
              explain: "When a day is over budget, push reviews later. Gaps that are a little too long cost less than gaps that are too short.",
            },
          ],
          takeaways: [
            "Set an honest daily budget and treat it as a hard limit.",
            "Rotate subjects across days for spacing; mix similar problem types within a subject for interleaving.",
            "Smooth an overloaded plan by moving reviews later, not earlier.",
          ],
        },
        {
          id: "what-to-space",
          title: "What to space: facts, concepts and skills",
          objectives: [
            "Choose a suitable form of spaced practice for facts, concepts and skills",
            "Explain successive relearning and plan a session that uses it",
            "Evaluate how strong the spacing evidence is for each kind of material",
          ],
          body: `Most spacing research uses verbal material, such as word lists, facts and vocabulary. Real courses also contain concepts and skills. The principle of returning after a gap still applies, but what you do in each spaced session needs to change with the material.

## Facts

Facts are discrete items: vocabulary, dates, formulas, definitions, drug names. They have the strongest evidence base, since most of the studies reviewed by Cepeda et al. (2006) used this kind of material. Flashcards, Leitner boxes and spaced repetition software all suit facts well, because each item can be retrieved and checked on its own.

## Concepts

Concepts are ideas with relationships, such as why raising interest rates tends to slow borrowing, or how natural selection works. Repeating the same definition question every two weeks risks training the wording of one answer rather than understanding.

A spaced session on a concept should ask you to explain, apply or compare, with **new** questions each time. There is encouraging evidence for this. Butler (2010) found that repeated testing improved performance on new inferential questions, including in a different knowledge domain, compared with repeated studying. Pan and Rickard (2018) found that the benefits of retrieval practice transfer to new questions to a moderate degree on average, more so with elaborated feedback and close overlap between practice and test.

## Skills

Skills are procedures: solving equations, writing code, taking a blood pressure reading, structuring an essay. Spaced practice for a skill means returning to it with fresh problems, not redoing the ones you solved last time. Mixing similar problem types within a session (interleaving) can help you learn to tell them apart (Rohrer & Taylor, 2007). The evidence for spacing complex skills is thinner and more varied than for facts, so the principle is a sensible guide rather than a guarantee.

## Successive relearning

**Successive relearning** combines retrieval and spacing in a particular way. Rawson and Dunlosky (2011) support practising retrieval until each item is answered correctly, then relearning the items in the same way in later, spaced sessions. Their own recommendation was stricter: recall each item correctly three times in the first session, then relearn it in three later sessions.

A simple version, using a criterion chosen for this course of one correct recall per session:

1. In session 1, test yourself on every item. Check each answer. Any missed item goes to the back of the queue and comes up again until you recall it correctly once.
2. A few days later, in session 2, do the same with every item, including those you got right last time.
3. Repeat in later sessions with growing or equal gaps.
4. Note how many attempts each session takes. It is a useful signal of what is sticking.

## Worked example

Imagine Priyanka, a trainee accountant with an exam in five weeks. Her topic has three kinds of material.

| Material | A spaced session looks like | How she checks |
|---|---|---|
| 25 definitions (facts) | Successive relearning with flashcards | Attempts needed to get every card right once |
| 4 principles (concepts) | A "why" question on each, then applying it to a new mini-case | Compares her answer with the textbook explanation |
| Journal entries (skills) | Three fresh problems, mixing entry types | Marks against worked solutions |

She plans three sessions a week apart for all three kinds of material. Only the activity inside each session changes.

## Real-world applications

- **Language learning:** Vocabulary goes into flashcards. Grammar is spaced by writing new sentences that use each structure.
- **Science classroom:** Weekly quizzes mix one-word definitions with "explain why" questions on earlier topics.
- **IT support training:** Command names are facts, troubleshooting logic is a concept and resetting a user account is a skill, and each is revisited in its own way.

## Common misconceptions

- **"Only facts can be spaced."** Concepts and skills can be too, using new questions and problems each time.
- **"Asking the same concept question repeatedly is enough."** That can train the wording of one answer. Vary the question.
- **"Successive relearning means studying until perfect in one long session."** The key word is "successive": relearning happens again in later, spaced sessions.

## How strong is the evidence?

- **Established**: Spacing improves long-term retention of verbal material such as facts and vocabulary (Cepeda et al., 2006).
- **Established**: Retrieval practice repeated across spaced sessions supports durable learning; Rawson and Dunlosky (2011) support successive relearning.
- **Established**: Retrieval practice can improve performance on new inferential questions (Butler, 2010), with moderate transfer on average (Pan & Rickard, 2018).
- **Contested**: How much spacing helps complex skills and deep conceptual understanding. The evidence is thinner and more varied than for facts.`,
          keyTerms: [
            {
              term: "Successive relearning",
              definition: "Practising retrieval until each item is correct, then relearning it the same way in later spaced sessions.",
            },
            {
              term: "Criterion",
              definition: "The standard an item must reach in a session, such as one correct recall, before you stop practising it.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Fact, concept or skill?",
            prompt: "Classify each piece of material so you can choose how to space it.",
            categories: ["Fact", "Concept", "Skill"],
            items: [
              {
                text: "The Spanish word for 'library'",
                category: "Fact",
              },
              {
                text: "Why raising interest rates tends to slow borrowing",
                category: "Concept",
              },
              {
                text: "Balancing a chemical equation",
                category: "Skill",
              },
              {
                text: "The year a particular treaty was signed",
                category: "Fact",
              },
              {
                text: "How natural selection can lead to antibiotic resistance",
                category: "Concept",
              },
              {
                text: "Writing a database query that joins two tables",
                category: "Skill",
              },
            ],
            explain: "Facts are single items you can check on a flashcard. Concepts are relationships you explain and apply, so they need new questions each time. Skills are procedures you practise on fresh problems. All three can be spaced; the activity changes.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A biology teacher spaces photosynthesis by asking \"Define photosynthesis\" every two weeks. Students now answer it perfectly, but they can't explain why a plant in a dark cupboard stops growing.",
              prompt: "What change would most improve the spaced questions?",
              options: [
                "Ask new explain-and-apply questions at each revisit, such as how a plant responds to changes in light or carbon dioxide",
                "Ask the same definition question more often, every week instead of every two weeks, until the wording is automatic",
                "Give students the definition on a card and have them reread it at the start of every lesson",
                "Stop spacing photosynthesis and reteach it as a single block just before the exam, when it will be freshest in their minds",
              ],
              answer: 0,
              feedback: [
                "Correct: concepts need varied questions that require explanation and application, so learning goes beyond one answer's wording.",
                "More of the same question trains the same wording, which is the problem.",
                "Rereading a definition is neither retrieval nor application.",
                "Dropping spacing loses its benefit. The fix is the content of the revisits.",
              ],
              explain: "For concepts, keep the spacing but vary the questions so that each revisit demands explanation or application.",
            },
            {
              type: "single",
              prompt: "Which description best matches successive relearning?",
              options: [
                "Study one subject in a single long block until it feels mastered, then start on the next one",
                "Reread your notes several times in a row until every page feels familiar and easy to follow",
                "Test yourself once on each item, then never return to the ones you got right the first time",
                "Practise retrieval until each item is correct, then repeat that in later, spaced sessions",
              ],
              answer: 3,
              feedback: [
                "That is blocked, massed study, the opposite of spacing.",
                "That is massed rereading, which involves no retrieval and no spacing.",
                "Dropping items you got right once removes the spaced relearning that makes the method durable.",
                "Correct: it combines retrieval to a criterion with relearning in spaced sessions (Rawson & Dunlosky, 2011).",
              ],
              explain: "Successive relearning means reaching a correct answer in each session and repeating that process in later spaced sessions.",
            },
          ],
          takeaways: [
            "Facts suit flashcards; concepts need new explain-and-apply questions; skills need fresh problems.",
            "Successive relearning means practising to a correct answer, then relearning in later spaced sessions.",
            "The evidence is strongest for facts and thinner for complex skills.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A test is on day 25. Working back with the gaps [4, 6, 6], which review days do you get?",
            options: ["Days 19, 21 and 25", "Days 9, 15 and 21", "Days 19 and 21", "Days 4, 10 and 16"],
            answer: 1,
            feedback: [
              "Day 25 is the test, not a review, and the gaps are applied wrongly.",
              "Correct: 25 − 4 = 21, 21 − 6 = 15, 15 − 6 = 9.",
              "This subtracts each gap from the test day (25 − 4 = 21, then 25 − 6 = 19 twice) instead of from the previous review.",
              "These count forwards from day 0, not back from the test.",
            ],
            explain: "Count back from the test, subtracting each gap from the previous review: 21, 15 and 9.",
          },
          {
            type: "scenario",
            scenario: "Sam's revision plan has six reviews on Wednesday, but his budget is three a day. Tuesday is empty, Thursday has two and Friday has one.",
            prompt: "Which adjustment best fits the evidence?",
            options: [
              "Move three of Wednesday's reviews forward to Tuesday and do them one day earlier than planned",
              "Keep all six reviews on Wednesday and leave every gap in the plan just the way it was set",
              "Move one review to Thursday and two to Friday, and shift their later reviews to match",
              "Delete three of Wednesday's reviews and leave the rest of the plan just the way it stands",
            ],
            answer: 2,
            feedback: [
              "Moving reviews earlier shortens their gaps, the more costly mistake.",
              "An overloaded day is likely to be skipped, and timing matters as well as total time.",
              "Correct: moving reviews later keeps within budget and only lengthens gaps, the cheaper error.",
              "Deleting reviews loses retrieval practice that could simply be moved.",
            ],
            explain: "Smooth overloaded days by pushing reviews later, staying within the budget.",
          },
          {
            type: "multi",
            prompt: "Which are good spaced activities for a concept, such as how vaccines produce immunity? Select all that apply.",
            options: [
              "Explaining, without notes, why a second exposure produces a faster immune response",
              "Applying the idea to a new case, such as why booster doses are given",
              "Copying out the textbook's table comparing vaccination with natural infection",
              "Rereading the same textbook paragraph at each revisit until it feels clear and familiar",
              "Answering the same five recall questions, word for word, at every revisit",
            ],
            answers: [0, 1],
            feedback: [
              "Correct: explaining from memory is retrieval of the relationships that make up the concept.",
              "Correct: applying the idea to a new case builds understanding beyond one answer's wording.",
              "Copying needs no retrieval. Writing the comparison from memory would be a good spaced activity.",
              "Rereading involves no retrieval and tends to create a feeling of familiarity rather than understanding.",
              "Identical questions can be learned as answers to those questions. Fresh questions each time test the concept itself.",
            ],
            explain: "Spaced revisits to concepts should demand explanation, application or comparison, with fresh questions each time.",
          },
          {
            type: "fill",
            prompt: "Practising retrieval until each item is correct, then relearning it in later spaced sessions, is called successive ____.",
            accept: ["relearning", "re-learning"],
            explain: "Successive relearning, supported by Rawson and Dunlosky (2011), combines retrieval to a criterion with spacing.",
          },
          {
            type: "order",
            prompt: "Put the steps of planning a topic back from a test date in order.",
            items: [
              "Fix the test day, counting today as day 0",
              "Choose the final gap before the test",
              "Choose the earlier gaps to fit the horizon",
              "Subtract each gap in turn from the previous review day",
              "Drop any review before today and adjust the plan if too few remain",
            ],
            explain: "The test day anchors the plan, the final gap sets the retention interval, the other gaps fill the period, and anything before today shows whether the plan still fits.",
          },
          {
            type: "scenario",
            scenario: "A study-skills leaflet says: \"Interleave! Swap between maths, French and geography every 15 minutes and you'll learn more, because research shows interleaving works.\"",
            prompt: "What is the most accurate critique?",
            options: [
              "The leaflet is right: research shows that mixing any subjects improves learning, however unrelated they are to each other",
              "The studies mixed similar problem types within one subject, and benefits varied; they did not test unrelated subjects",
              "Spacing and interleaving only help with learning vocabulary, so swapping between maths, French and geography cannot help",
              "Interleaving has never been shown to work in any subject, so this leaflet's advice cannot be right",
            ],
            answer: 1,
            feedback: [
              "The research does not show that; Brunmair and Richter (2019) found the benefit depends on the material.",
              "Correct: the leaflet stretches findings about mixing similar maths problems to unrelated subjects.",
              "Spacing applies well beyond vocabulary, and interleaving has been shown to help with similar types of maths problems.",
              "Interleaving has been shown to help with similar, confusable categories, such as types of maths problems.",
            ],
            explain: "Rotate subjects across days for spacing; save interleaving for similar problem types within a subject.",
          },
        ],
      },
    },
    {
      id: "spacing-in-teaching",
      title: "Spacing in teaching",
      summary: "How teachers and trainers build spacing into courses, lessons, homework and workplace programmes.",
      lessons: [
        {
          id: "spiral-curricula-and-cumulative-quizzes",
          title: "Spiral curricula and cumulative quizzes",
          objectives: [
            "Explain how course design decides whether learners meet material again",
            "Design a cumulative quiz that revisits earlier topics at sensible gaps",
            "Evaluate whether a spiral curriculum actually delivers spaced retrieval",
          ],
          body: `When you study alone, you decide when to come back to a topic. In a course, the design decides for you. If every unit is taught, tested and then never seen again, learners get massed practice however well each lesson is taught. Two course-level tools change that: spiral curricula and cumulative quizzes.

## Spiral curricula

A **spiral curriculum** returns to key ideas several times across a course or across years, each time at greater depth. Fractions might appear in three successive school years, each visit building on the last. In principle, this builds spacing into the course itself.

In practice, two things can stop a spiral from working.

- **Gaps that are too long.** If a year passes between visits with no retrieval in between, many learners start almost from scratch. The ridgeline from Module 1 suggests that, for knowledge needed for years, revisits every few weeks or months fit better than one a year.
- **Revisits that reteach instead of retrieve.** If each return begins by explaining the topic again, learners reread rather than recall. A good spiral starts each visit by asking learners what they remember, then builds on it.

Compare a **block** design, where each unit is taught, finished with an end-of-unit test and then left. The test comes straight after a period of massed practice, so it tends to show learning at its peak rather than what will last.

## Cumulative quizzes

A **cumulative quiz** includes questions on earlier topics as well as the current one. Each quiz becomes a spaced retrieval session for older material, at no extra cost in lesson time. It also signals to learners that earlier topics still matter.

Classroom guidance points the same way. The IES practice guide by Pashler et al. (2007) includes recommendations on spacing learning over time and on quizzing to promote retrieval. Rosenshine (2012) lists daily review and weekly and monthly review among his principles of instruction.

A few design choices make cumulative quizzes work.

1. **Mix current and earlier topics.** A split such as half current, half earlier is a reasonable starting point. It is a practical choice, not a figure from research.
2. **Sample earlier topics at different distances**, such as last week, last month and last term.
3. **Use new versions of questions**, so learners retrieve the idea rather than a remembered answer.
4. **Keep the stakes low** and give feedback straight away.
5. **Bring back what the class got wrong.** Tracking errors tells you which topics need a shorter gap.

## Worked example

Imagine Mr Okafor, a Year 8 science teacher. His term has three units: cells (weeks 1 to 3), forces (weeks 4 to 6) and particles (weeks 7 to 9). He gives a 10-question quiz every Friday.

| Week | Current unit questions | Earlier unit questions |
|---|---|---|
| 2 | 10 on cells | None yet |
| 5 | 6 on forces | 4 on cells |
| 8 | 5 on particles | 3 on forces, 2 on cells |
| 11 | None (review week) | 4 on particles, 3 on forces, 3 on cells |

He keeps a bank of questions for each unit, with several versions of each. When most of the class misses a cells question in week 5, he marks that idea and makes sure a new version of it appears in weeks 6 and 8, a shorter gap than other cells topics get.

## Real-world applications

- **Primary maths:** Mental arithmetic topics are revisited in short weekly quizzes all year, not only in the week they are taught.
- **University courses:** Each weekly online quiz includes two questions from earlier weeks, and the final exam is cumulative.
- **Online courses:** Every module quiz includes a couple of questions from previous modules.

## Common misconceptions

- **"A spiral curriculum spaces learning automatically."** Only if revisits involve retrieval and the gaps are not so long that learners start again.
- **"Cumulative quizzes are unfair because they test old material."** They reward durable learning. Tell learners in advance and keep the stakes low.
- **"End-of-unit test results show what students have learned."** They show performance straight after a block of practice. A delayed check shows retention.

## How strong is the evidence?

- **Established**: Retrieval practice benefits learning in real classrooms (Agarwal et al., 2021), and spaced practice beats massed practice for retention (Cepeda et al., 2006).
- **Established**: Classroom guidance recommends spacing learning over time and using quizzes for retrieval (Pashler et al., 2007; Rosenshine, 2012).
- Whether a spiral curriculum helps depends on its gaps and on whether revisits start with retrieval. That is reasoned from the spacing and retrieval evidence, not a tested finding about spiral designs as a whole.`,
          keyTerms: [
            {
              term: "Spiral curriculum",
              definition: "A course design that returns to key ideas several times, at greater depth each time.",
            },
            {
              term: "Cumulative quiz",
              definition: "A quiz that includes questions on earlier topics as well as the current one.",
            },
            {
              term: "Block design",
              definition: "A course design in which each unit is taught, tested and then left behind.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the course design to what it does",
            prompt: "Match each course-level design to the description that fits it.",
            pairs: [
              [
                "Spiral curriculum",
                "Returns to key ideas several times, at greater depth each time",
              ],
              [
                "Cumulative quiz",
                "Includes questions on earlier topics as well as the current one",
              ],
              ["End-of-unit test", "Measures performance straight after a block of teaching"],
              ["Error-driven revisit", "Brings back sooner the questions a class answered worst"],
              [
                "Delayed check",
                "Tests a topic weeks after it was last taught, to measure retention",
              ],
            ],
            explain: "Spiral curricula and cumulative quizzes build revisits into a course. End-of-unit tests measure performance at its peak, delayed checks measure retention, and error-driven revisits give weak topics shorter gaps.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A history department teaches six units a year. Each ends with a test, and results are good. Teachers then notice that students remember little of the early units by the summer exam.",
              prompt: "Which change best addresses the problem?",
              options: [
                "Make the end-of-unit tests harder and higher-stakes, so students study more thoroughly before each one",
                "Reteach all six units in the final fortnight before the summer exam, so every unit is fresh on the day",
                "Add earlier-unit questions to regular low-stakes quizzes, so each unit is retrieved weeks and months after teaching",
                "Move each end-of-unit test to the day after the unit finishes, so students sit it while the material is at its freshest",
              ],
              answer: 2,
              feedback: [
                "Harder unit tests may increase cramming before them but do not bring units back later.",
                "Reteaching everything at the end is massed, and it is rereading rather than retrieval.",
                "Correct: cumulative low-stakes quizzes turn a block design into spaced retrieval.",
                "A test straight after the unit is easy because the material is fresh, but it adds no spaced retrieval weeks or months later.",
              ],
              explain: "The block design never brings units back. Cumulative quizzes add spaced retrieval of earlier units within normal lesson time.",
            },
            {
              type: "single",
              prompt: "A school says its curriculum is spiral because each topic returns once a year, when it is retaught from the beginning. What is the main weakness?",
              options: [
                "Spiral curricula only work for mathematics, where each topic builds directly on the one before it",
                "The revisits reteach rather than retrieve, and a year with nothing in between is a very long gap",
                "Returning to a topic more than once confuses learners, who then mix up the old and new versions of it",
                "There is no weakness: any return to a topic gives the full benefit of spacing, however it is done",
              ],
              answer: 1,
              feedback: [
                "Spiral designs are used in many subjects. Nothing here limits them to maths.",
                "Correct: long gaps and reteaching both undercut the spacing a spiral is meant to provide.",
                "Returning to topics is the point of spacing. The problem is how and when they return.",
                "A revisit that reteaches after a year's gap is closer to starting again than to spaced retrieval.",
              ],
              explain: "A spiral delivers spacing only when revisits come at sensible gaps and start with retrieval.",
            },
          ],
          takeaways: [
            "Course design decides whether learners meet material again; block designs mass practice by default.",
            "Cumulative low-stakes quizzes add spaced retrieval of earlier topics within normal lesson time.",
            "A spiral only helps if revisits start with retrieval and come at sensible gaps.",
          ],
        },
        {
          id: "spacing-in-class-routines",
          title: "Spacing inside class routines",
          objectives: [
            "Design retrieval starters that sample earlier topics at different gaps",
            "Plan homework that mixes current and earlier material",
            "Keep spaced routines quick enough to sustain all year",
          ],
          body: `Course design sets the big pattern. Daily routines are where spacing actually happens: the first five minutes of a lesson, the homework set on Thursday, the review at the end of the week. Small, repeated routines can give learners dozens of spaced retrievals a term without extra lessons.

## Retrieval starters

A **retrieval starter** is a short set of questions at the start of a lesson, answered from memory. Instead of drawing all the questions from last lesson, spread them out in time:

- one from last lesson,
- one from last week,
- one from last month,
- one from last term.

This turns a settling activity into spaced retrieval across several horizons. Rosenshine (2012) lists daily review, and weekly and monthly review, among his principles of instruction. Agarwal, Nunes and Blunt (2021) found that most comparisons in applied classroom studies favoured retrieval practice.

Keep starters short: about five minutes, no notes, answers shown straight away, and a quick show of hands per question so you can see what needs reteaching.

## Spaced homework

Homework usually practises today's lesson. That is massed practice: learners do well on the homework because the method is fresh, then forget it. Two changes add spacing.

- **Mixed homework:** Include questions from earlier topics alongside today's.
- **Delayed homework:** Set practice on a topic a week or two after it was taught, rather than the same evening.

Interleaved practice has classroom support in mathematics. Rohrer, Dedrick and Stershic (2015) found that interleaved maths practice improved delayed test scores in a classroom study. Mixing earlier topics into homework also makes learners decide which method each question needs, which a set of identical questions never does.

## End-of-week reviews and exit questions

An exit question at the end of a lesson checks today's learning. It is useful feedback, but it measures learning at its peak. The more informative check is the end-of-week or end-of-month review, where you see what has survived a gap.

## Keeping it sustainable

Routines only work if they last. Build a question bank by topic as you teach, with several versions of each question. Reuse it rather than writing new starters every night. Don't record every score: the main job of these quizzes is retrieval and showing you what to reteach.

## Worked example

Imagine Ms Rossi, a maths teacher with a Year 10 class. In week 6, a Tuesday starter looks like this:

| Question | Drawn from | Answer |
|---|---|---|
| Expand 3(x + 4) | Last lesson | 3x + 12 |
| Find 15% of 80 | Last week | 12 |
| What do the interior angles of a triangle add up to? | Last month | 180 degrees |
| Write 0.375 as a fraction in its simplest form | Last term | 3/8 |

Pupils answer in silence for three minutes, then she shows the answers and asks for hands up per question. Most of the class misses the last-term question. She adds two fraction-decimal conversions to Thursday's homework and puts a new version in next Tuesday's starter.

Thursday's homework has six questions: two on this week's topic, two from three weeks ago and two from last term.

## Real-world applications

- **Secondary classrooms:** A four-question starter, drawn from different points in the course, opens every lesson.
- **University lectures:** Three quick poll questions on the previous week's content open each lecture.
- **Adult evening classes:** The first five minutes of each session is a short recap quiz on earlier sessions, done in pairs.

## Common misconceptions

- **"Starters are just a way to settle the class."** They are spaced retrieval sessions and deserve deliberate design.
- **"Homework should practise today's lesson."** Practising only today's lesson is massed. Mix in older topics.
- **"Low-stakes quizzes need to be graded to count."** Their value comes from retrieval and feedback; recording scores is optional.

## How strong is the evidence?

- **Established**: Retrieval practice benefits learning in real classrooms (Agarwal et al., 2021).
- **Established**: Interleaved maths practice improved delayed test scores in a classroom study (Rohrer et al., 2015).
- The specific routine formats here, such as a four-question starter spread across time or delayed homework, are reasoned design advice built on well-supported principles, not tested findings in their own right.`,
          keyTerms: [
            {
              term: "Retrieval starter",
              definition: "A short set of questions answered from memory at the start of a lesson.",
            },
            {
              term: "Delayed homework",
              definition: "Practice on a topic set a week or more after it was taught, rather than the same day.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Design two weeks of spaced routines",
            prompt: "Choose a class you teach, a group you train or your own study. Plan two weeks of retrieval starters (or daily self-quizzes) and one piece of spaced homework. For each starter, show where each question comes from in time. Then explain how you will use the answers to decide what to bring back sooner.",
            guidance: `A strong answer includes:

- **A clear source for every question.** Each starter draws questions from at least three distances in time, such as last lesson, last week, last month and last term, and the plan names the topic for each.
- **Retrieval, not rereading.** Questions are answered from memory, without notes, and are followed by immediate feedback.
- **New versions of questions.** The same idea comes back in a different form, so learners recall the idea rather than a remembered answer.
- **Spaced homework.** The homework mixes current and earlier topics, or practises a topic a week or more after it was taught.
- **A decision rule.** The plan says what happens when many learners miss a question, for example that the topic comes back in the next starter and in homework.
- **Sustainability.** The routine takes about five minutes and draws on a question bank, so it can run all term.

Weaker answers draw every question from last lesson, use the same wording each time, or have no plan for acting on the results.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "Mr Hughes opens every lesson with five questions, all on the previous lesson. Pupils score well, but end-of-term tests show they have forgotten work from earlier in the term.",
              prompt: "Which change best uses spacing?",
              options: [
                "Draw the starter questions from several points in time, such as last lesson, last week, last month and last term",
                "Add more questions on the previous lesson, so pupils practise it more thoroughly before the class moves on to new work",
                "Stop the starters and use the time saved for one longer revision lesson at the end of term, covering all the work",
                "Let pupils use their notes during the starter and praise every correct answer they give",
              ],
              answer: 0,
              feedback: [
                "Correct: questions from different distances in time turn the starter into spaced retrieval of older work.",
                "More questions on the last lesson still only revisits material after a short gap.",
                "One long revision lesson at the end is massed, and it removes regular retrieval.",
                "Using notes removes the retrieval that makes starters work.",
              ],
              explain: "Starters spread across time give earlier topics regular spaced retrieval, which last-lesson-only starters never do.",
            },
            {
              type: "single",
              prompt: "What is most likely to happen if homework always practises only that day's lesson?",
              options: [
                "Learners can no longer do the homework, because practising alone on the same day is too hard without support",
                "Homework scores look good because the method is fresh, but retention weeks later is weaker than with mixed or delayed homework",
                "Nothing, because the timing of homework has no effect on memory as long as the total practice is the same",
                "Learners retain more, because practice straight after teaching is the most effective timing for building memory",
              ],
              answer: 1,
              feedback: [
                "Same-day homework is usually easier, not harder, because the method is fresh.",
                "Correct: same-day practice is massed. It looks good at the time and fades later.",
                "Timing matters: that is the whole point of the spacing effect.",
                "Practice straight after teaching is easy and feels effective, but it is the short-gap case that spacing improves on.",
              ],
              explain: "Practising only today's lesson masses practice. Mixed and delayed homework add spaced retrieval.",
            },
          ],
          takeaways: [
            "Draw starter questions from several points in time, not just the last lesson.",
            "Mix earlier topics into homework, or set practice a week or two after teaching.",
            "Keep routines short and reuse a question bank so they last all year.",
          ],
        },
        {
          id: "spacing-in-workplace-training",
          title: "Spacing in workplace training",
          objectives: [
            "Explain why workplace training is so often massed",
            "Redesign a one-off training event into a spaced programme",
            "Distinguish evidence about transfer of training from evidence about spacing",
          ],
          body: `Workplace training is often the most massed learning people ever do: a one-day workshop, a week-long induction, an annual compliance module completed in one sitting. Staff leave knowing a lot, and much of it has gone by the time they need it.

## Why training is massed

The reasons are practical. It is easier to book a room once than six times. Travel and cover cost money. And training is often judged by a survey at the end of the day, which measures how people feel when their knowledge is at its peak. None of these reasons is about learning.

## What the transfer research says

Two well-known reviews look at whether training is used at work. Baldwin and Ford (1988) reviewed research on **transfer of training** and concluded that it depends on trainee characteristics, training design and the work environment, including support and the opportunity to apply what was learned. Blume et al. (2010), in a meta-analysis, found that trainee characteristics and the work environment, such as support, predicted transfer.

Neither is a study of spacing. Using spacing in workplace training is an extrapolation from the laboratory and classroom evidence in Modules 1 to 3. It is a reasonable extrapolation, because the same memory processes are at work, but you should say that it is one.

## Designs that add spacing

- **Split the event.** Replace one long day with shorter sessions over several weeks.
- **Follow up with retrieval.** Short scenario quizzes after a week, a few weeks and a couple of months, with gaps that fit how long staff need the knowledge.
- **Schedule application.** Set real tasks that use the training, with a manager checking in. This supports transfer as well as spacing.
- **Refresh before rare events.** Procedures used rarely, such as an evacuation or a system failover, need spaced drills more than daily routines do.
- **Use successive relearning for critical facts**, such as codes, limits or dosages that must be exact.

## Worked example

Imagine Rita, who leads learning and development at a retail chain. A new returns policy must reach 400 staff. The current plan is one three-hour session.

| When | Activity | Time per person |
|---|---|---|
| Week 0 | Core session with practice cases | 90 minutes |
| Week 1 | Five-question scenario quiz on their phones | 10 minutes |
| Week 3 | Manager-led huddle on two tricky cases | 15 minutes |
| Week 8 | Five new scenario questions | 10 minutes |

The total is about 125 minutes, less than the original three hours. Staff who miss a quiz question get one similar question a few days later. To judge the plan, Rita uses a short delayed check at week 12 and watches the error rate in processed returns, while remembering that other changes, such as a new till system, could also affect errors.

## Real-world applications

- **Healthcare:** Teams practise rarely used emergency procedures in short drills spread through the year, rather than relying on one annual course.
- **Software companies:** New starters get a weekly quiz on systems introduced in earlier weeks of onboarding.
- **Compliance:** An annual module is replaced by a short scenario question each month.

## Common misconceptions

- **"High satisfaction scores show the training worked."** A survey at the end of the day measures reactions, not retention or use. The [Kirkpatrick model](https://en.wikipedia.org/wiki/Donald_Kirkpatrick) separates these levels.
- **"Spacing means more training time."** Rita's plan uses less time. Spacing changes when time is spent.
- **"If people know it at the end of the day, they will use it."** Transfer also depends on support and opportunity at work (Baldwin & Ford, 1988).

## How strong is the evidence?

- **Established**: Spacing improves long-term retention in laboratory and educational studies (Cepeda et al., 2006).
- **Established**: Transfer of training depends on trainee characteristics, training design and the work environment, including support (Baldwin & Ford, 1988; Blume et al., 2010).
- Applying spacing to workplace training is reasoned advice: an extrapolation from laboratory and classroom evidence, not a finding of the transfer studies above.`,
          keyTerms: [
            {
              term: "Transfer of training",
              definition: "Using what was learned in training in real work, and keeping it over time.",
            },
            {
              term: "Follow-up retrieval",
              definition: "Short recall activities scheduled weeks after a training event to revisit its content.",
            },
          ],
          exercise: {
            type: "classify",
            title: "What does each design choice do?",
            prompt: "Sort each part of a redesigned training programme by its main job.",
            categories: ["Adds spacing", "Supports transfer", "Measures retention"],
            items: [
              {
                text: "Splitting a one-day course into shorter sessions over several weeks",
                category: "Adds spacing",
              },
              {
                text: "Short scenario quizzes a week, a few weeks and two months after the course",
                category: "Adds spacing",
              },
              {
                text: "Managers giving support and feedback when staff use the new procedure",
                category: "Supports transfer",
              },
              {
                text: "Making sure staff have the opportunity and equipment to apply the new procedure",
                category: "Supports transfer",
              },
              {
                text: "An unannounced short quiz on the content twelve weeks later",
                category: "Measures retention",
              },
              {
                text: "Comparing week-8 quiz scores with end-of-day scores",
                category: "Measures retention",
              },
            ],
            explain: "Splitting events and scheduling follow-up retrieval add spacing. Manager support and the opportunity to apply the training address the work environment that transfer research highlights. Delayed checks, rather than surveys on the day, show what was retained.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A compliance team runs a two-hour data protection module once a year. Nearly everyone passes the quiz at the end. Yet data-handling mistakes remain common through the year.",
              prompt: "What is the best diagnosis and redesign?",
              options: [
                "Staff are careless rather than forgetful, so adding more warnings and reminders to the module will solve the problem",
                "The quiz is too easy, so nearly everyone passes; making it harder will force staff to learn the rules properly first time",
                "The module should be made longer and more detailed, so staff learn more in the one sitting and leave with a larger store of knowledge for the year",
                "The quiz catches knowledge at its peak; spaced scenario questions through the year, with support to apply the rules, are likelier to keep it in use",
              ],
              answer: 3,
              feedback: [
                "Blaming carelessness ignores both forgetting and the work environment.",
                "A harder quiz on the same day still measures performance at its peak.",
                "A longer single sitting is still massed practice with a year-long gap.",
                "Correct: an immediate pass rate says little about retention, and transfer also depends on the work environment.",
              ],
              explain: "Annual massed training followed by an immediate quiz hides forgetting. Spaced follow-ups and support for application address both retention and transfer.",
            },
            {
              type: "single",
              prompt: "What can Baldwin and Ford (1988) and Blume et al. (2010) tell you about spaced workplace training?",
              options: [
                "That satisfaction surveys are the best measure of transfer, so trainees' reactions at the end of the day are what to track",
                "That transfer at work depends on the environment rather than on timing, so spacing training does not work outside schools",
                "That spaced training doubles transfer to the workplace, so a one-day block of the same content wastes half its value",
                "That transfer depends on trainee characteristics, design and the work environment; they are not studies of spacing",
              ],
              answer: 3,
              feedback: [
                "Neither recommends satisfaction surveys as a measure of transfer.",
                "They say nothing against spacing; they simply don't test it.",
                "Neither study measured spacing, so neither could support a figure like this.",
                "Correct: they support attention to the work environment, while the case for spacing at work is an extrapolation.",
              ],
              explain: "Keep the evidence separate: transfer research is about the conditions for using training at work, and spacing evidence comes mainly from laboratory and educational studies.",
            },
          ],
          takeaways: [
            "Workplace training is often massed for practical reasons, not learning reasons.",
            "Split events, follow up with spaced retrieval and support application on the job.",
            "Applying spacing at work is a reasonable extrapolation; say so, and measure retention with a delayed check.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A primary school describes its maths curriculum as spiral. Each topic returns once a year and is retaught from the start, with no quizzes on it in between.",
            prompt: "What is the strongest improvement?",
            options: [
              "Reteach each topic in full from the very start twice a year instead of once, using the same lessons and notes each time",
              "Add short retrieval quizzes on each topic every few weeks, and start each yearly return by asking what pupils remember",
              "Drop the spiral and teach each topic only once, in real depth, over one long and thorough block of lessons in a single term",
              "Keep the design: returning to each topic once a year already gives pupils the full benefit of spacing",
            ],
            answer: 1,
            feedback: [
              "More reteaching is still rereading rather than retrieval, though shorter gaps would help a little.",
              "Correct: regular retrieval shortens the gaps, and starting with recall turns each return into retrieval.",
              "Teaching each topic once removes spacing altogether.",
              "A year-long gap with no retrieval in between is very long, and reteaching is not retrieval.",
            ],
            explain: "A spiral delivers spacing only with sensible gaps and revisits that start with retrieval.",
          },
          {
            type: "single",
            prompt: "Which weekly quiz design best uses spacing?",
            options: [
              "Questions on earlier topics only, never the current one, so every question is spaced retrieval of older work",
              "All questions on this week's topic, matched closely to what was just taught in class",
              "The same ten questions every week, covering the whole course in identical form each time",
              "About half the questions on this week's topic and half drawn from last week, last month and last term, in new versions",
            ],
            answer: 3,
            feedback: [
              "Current material needs early retrieval too; a mix serves both.",
              "Current-topic-only quizzes give no spaced retrieval of earlier work.",
              "Identical questions train remembered answers rather than the ideas behind them.",
              "Correct: mixing current and earlier topics at several distances, with new versions, gives spaced retrieval.",
            ],
            explain: "Cumulative quizzes mix current and earlier topics, sampled at several distances in time, with fresh versions of questions.",
          },
          {
            type: "multi",
            prompt: "Which features make a lesson starter good spaced retrieval? Select all that apply.",
            options: [
              "Questions drawn from the lesson just before",
              "Answers shown straight away, so learners get feedback",
              "Questions drawn from several points in time, such as last week and last term",
              "Answered from memory, without notes",
              "Scores recorded in the gradebook so the starter counts",
            ],
            answers: [1, 2, 3],
            feedback: [
              "Questions only from the last lesson revisit material after one short gap.",
              "Correct: feedback corrects errors and strengthens the benefit of retrieval.",
              "Correct: different distances in time give retrieval across several gaps.",
              "Correct: using notes would remove the retrieval.",
              "Recording scores is optional. The value comes from retrieval and feedback, and raising the stakes can make learners anxious about a starter.",
            ],
            explain: "Good starters are spread across time, answered from memory and followed by immediate feedback.",
          },
          {
            type: "fill",
            prompt: "A quiz that includes questions on earlier topics as well as the current one is called a ____ quiz.",
            accept: ["cumulative"],
            explain: "Cumulative quizzes turn every quiz into spaced retrieval of earlier material.",
          },
          {
            type: "order",
            prompt: "Put the parts of Rita's spaced returns-policy programme in time order.",
            items: [
              "Core session with practice cases",
              "Scenario quiz one week later",
              "Manager-led huddle three weeks later",
              "New scenario questions eight weeks later",
              "Delayed check at twelve weeks",
            ],
            explain: "The programme starts with a shorter core session, adds spaced retrieval and application, and ends with a delayed check of retention.",
          },
          {
            type: "short",
            prompt: "Explain why end-of-unit test results can overstate what learners will remember, and what you could do to get a truer picture.",
            modelAnswer: "An end-of-unit test usually comes straight after a block of massed teaching and practice, when the material is as accessible as it will ever be. It measures short-term performance, not retention, and massed practice often looks good on immediate tests. To get a truer picture, check the same content again weeks later, for example in a cumulative quiz or a delayed test, without warning learners to revise it first.",
            keyPoints: [
              "End-of-unit tests come straight after massed practice, so they catch performance at its peak",
              "Immediate performance is a poor guide to long-term retention",
              "A delayed check, such as a cumulative quiz weeks later, gives a truer picture",
            ],
          },
        ],
      },
    },
    {
      id: "obstacles",
      title: "Obstacles",
      summary: "Why learners cram even when they know better, how to make a spaced plan survive real life, and how to recover from missed sessions and backlogs.",
      lessons: [
        {
          id: "why-learners-cram",
          title: "Why learners cram",
          objectives: [
            "Explain why massed study feels more effective than it is",
            "Distinguish misleading signals of learning from good evidence of retention",
            "Plan ways to help learners see the benefit of spacing for themselves",
          ],
          body: `Most students have heard that cramming is a poor way to learn. Most of them still cram. That is not simply laziness. Cramming is supported by strong feelings, real deadlines and, often, assessment systems that reward it in the short term.

## Cramming feels like it works

Bjork, Dunlosky and Kornell (2013) review evidence that learners' intuitions about how they learn are often wrong. A central reason is **fluency**: when material feels easy to process, we read that ease as a sign of learning. Massed repetition makes material feel more and more familiar. A spaced session, by contrast, starts with forgetting, and forgetting feels like failure.

Kornell (2009) showed this with flashcards. For most participants, spacing a stack of cards was more effective than massing it. Yet most participants believed massing had worked better. The same pattern appears elsewhere. In Kornell and Bjork (2008), interleaving paintings by different artists improved learners' ability to classify new paintings, but most participants believed blocking had helped more. And in Roediger and Karpicke (2006), recall practice beat restudying after two days and after a week. In a second experiment, students who only restudied predicted they would remember more than students who practised recall, yet they recalled less a week later.

Bjork and colleagues call conditions such as spacing, interleaving and retrieval **desirable difficulties**: they feel harder but produce more durable learning. The [Desirable difficulty](https://en.wikipedia.org/wiki/Desirable_difficulty) article gives an overview.

## Deadlines pull effort towards them

A test in three weeks feels distant. Today's other demands feel urgent. So effort drifts towards the deadline. Starting a spaced plan means doing work now whose payoff comes later, and nothing bad happens immediately if you put it off.

## Cramming can get the grade

Be honest with learners: if the goal is to pass tomorrow's quiz and never use the material again, cramming may get the mark. The cost is hidden. Later courses build on the material, it has to be relearned, and an exam at the end of the year tests it again. Assessment systems with unit tests straight after teaching reward cramming, which is one reason cumulative quizzes matter.

## Helping learners see it

Explaining the research is a start, but beliefs built on feelings are hard to shift with facts alone. Better options:

- **Use cold-start scores.** Score the first attempt at the start of each session, before any restudy, and track that number.
- **Run a small comparison.** Split matched material, mass half and space half, and test both after a delay. Module 6 shows how to do this fairly.
- **Predict, then check.** Ask learners to predict their delayed score before they see it, so the gap between feeling and result is visible.

## Worked example

Imagine Zara, a first-year law student who crams for every quiz and scores well. Her tutor suggests a small test.

1. She takes 20 legal terms and splits them at random into two sets of 10.
2. Set A gets one 30-minute session on day 7. Set B gets three 10-minute sessions on days 1, 4 and 7. Both use self-testing with feedback, so total time and method are equal.
3. On day 7 she predicts that Set A will do better: it feels much more familiar.
4. She tests both sets on day 21, two weeks after both sets' last session.
5. Imagine she recalls 4 terms from Set A and 7 from Set B. The result contradicts her prediction, and she sees her own fluency illusion in action.

One small comparison proves little on its own, as Module 6 explains, but it gives Zara a reason to question her feeling.

## Real-world applications

- **Self-study:** Rate your confidence before each delayed check and compare it with your score.
- **Classroom:** A teacher runs a short whole-class demonstration with two word lists, one massed and one spaced, and reveals the delayed results.
- **Workplace:** A trainer shows staff their week-8 quiz results next to their end-of-day scores.

## Common misconceptions

- **"If it feels easy, I've learned it."** Ease during study is a poor guide to retention.
- **"People who cram are lazy."** Diligent learners cram too, because massing feels effective and deadlines reward it.
- **"Some people are just cramming types."** See the evidence section: there is no good support for this.

## How strong is the evidence?

- **Established**: Learners often misjudge which study methods work, mistaking fluency for learning (Bjork et al., 2013).
- **Established**: In Kornell (2009), spacing beat massing for most participants, yet most believed massing had worked better. Similar mismatches appeared for interleaving (Kornell & Bjork, 2008) and restudying (Roediger & Karpicke, 2006).
- Procrastination is a plausible part of why people cram, alongside fluency and deadlines. That is reasoned from experience, not a tested finding.
- **Unsupported**: The idea that some people are "cramming types" who learn best that way. There is no good evidence for stable types like this, and the broader idea of matching study to a personal style lacks support (Pashler et al., 2008).`,
          keyTerms: [
            {
              term: "Fluency",
              definition: "The ease of processing material, which learners often mistake for evidence that they have learned it.",
            },
            {
              term: "Desirable difficulty",
              definition: "A condition that makes practice feel harder but produces more durable learning, such as spacing, interleaving or retrieval.",
            },
            {
              term: "Cold-start score",
              definition: "Your score on the first attempt at the start of a session, before any restudy.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Misleading signal or good evidence?",
            prompt: "Sort each observation by whether it is a misleading signal of learning or good evidence of retention.",
            categories: ["Misleading signal", "Good evidence of retention"],
            items: [
              {
                text: "Your notes look familiar on the third reread",
                category: "Misleading signal",
              },
              {
                text: "You recall 14 of 20 terms from memory, four days after your last session",
                category: "Good evidence of retention",
              },
              {
                text: "The explanation made perfect sense when the teacher gave it",
                category: "Misleading signal",
              },
              {
                text: "You score well on a quiz five minutes after cramming",
                category: "Misleading signal",
              },
              {
                text: "You answer a cumulative quiz question on a topic last studied a month ago",
                category: "Good evidence of retention",
              },
              {
                text: "Your cold-start score at the beginning of a spaced session",
                category: "Good evidence of retention",
              },
            ],
            explain: "Familiarity, understanding an explanation and scores straight after cramming all reflect what is briefly accessible. Recall from memory after a delay, with no restudy first, is the evidence that matters for retention.",
          },
          check: [
            {
              type: "scenario",
              scenario: "After trying both, a learner says: \"Cramming my flashcards in one go felt much better. By the end I knew them all. Spacing them out felt like I kept forgetting.\"",
              prompt: "What does the research suggest about her impression?",
              options: [
                "Her impression proves that she has a cramming learning style, so massed practice is the right method for someone like her",
                "Her impression is accurate, so knowing every card by the end of each massed session shows exactly how much she has learned",
                "Common but unreliable: in Kornell (2009) spacing worked better for most participants, yet most believed massing had",
                "Her impression shows that cramming suits her best, so she should keep cramming and give up spacing out her flashcards",
              ],
              answer: 2,
              feedback: [
                "There is no good evidence for 'cramming types', and the broader learning-styles idea is unsupported.",
                "End-of-session performance reflects what is briefly accessible, not what will last.",
                "Correct: the feeling of knowing at the end of a massed session is exactly the fluency that misleads learners.",
                "Her feeling is not evidence that cramming suits her. A delayed test would tell her more.",
              ],
              explain: "Spacing feels worse because it involves forgetting and effortful recall. That feeling does not track what is retained.",
            },
            {
              type: "single",
              prompt: "Why do spaced sessions often feel less effective than massed ones, even when they work better?",
              options: [
                "Forgetting between sessions makes recall effortful, which feels like failure, while massed repetition feels fluent",
                "Spacing only works when learners are told about it, so uninformed learners feel no benefit from it",
                "Spaced sessions are usually shorter, so many learners feel they have done less with the same total time",
                "Spaced sessions consist of passive rereading without retrieval, unlike massed sessions, which are full of self-testing",
              ],
              answer: 0,
              feedback: [
                "Correct: effortful recall is part of what makes spacing work, but learners read effort as a bad sign.",
                "The spacing effect does not depend on learners believing in it.",
                "Spaced sessions need not be shorter. Total time can be the same, and the feeling comes from effortful recall.",
                "Spaced sessions in this course always involve retrieval; spacing is about timing, not about rereading.",
              ],
              explain: "Desirable difficulties feel harder during practice. Fluency during massed practice feels like learning but fades.",
            },
          ],
          takeaways: [
            "Massed study feels effective because of fluency; spaced study feels harder because of forgetting.",
            "Most learners in Kornell (2009) believed massing worked better, even though spacing did.",
            "Help learners judge by delayed, cold-start evidence rather than by how a session felt.",
          ],
        },
        {
          id: "habits-and-planning",
          title: "Habits and planning",
          objectives: [
            "Diagnose the common reasons spaced plans collapse",
            "Rewrite a vague study intention as a specific, scheduled plan",
            "Use a weekly plan, do and review cycle to adjust a schedule",
          ],
          body: `A spaced plan asks for many small actions over weeks. That is harder to sustain than one heroic cram. Plans rarely fail because people stop believing in spacing. They fail because the plan was vague, too ambitious or fragile when life got in the way.

## How plans fail

- **Vague goals.** "Revise biology more" doesn't say what, when or how much.
- **Too ambitious.** Two hours every evening survives about a week.
- **No fixed time.** Sessions that happen "when I get a chance" rarely happen.
- **All or nothing.** If a session can't be done in full, it isn't done at all.
- **No review.** Nobody notices the plan is failing until the week before the test.

## Make goals specific

Locke and Latham (2002) summarise research showing that specific, challenging goals usually lead to higher performance than vague "do your best" goals, given commitment, feedback and ability. For a spaced plan, a specific goal names the activity, the amount and the time: "20 Spanish cards and one translation sentence before breakfast on weekdays" rather than "do more Spanish".

## Plan, do, review

Zimmerman (2002) describes self-regulated learning as a cycle of three phases: forethought, where you set goals and choose strategies; performance, where you carry out and monitor the work; and self-reflection, where you evaluate and adjust. Dignath and Büttner (2008) found that interventions fostering self-regulated learning had positive effects on achievement and strategy use in primary and secondary schools.

For a spaced plan, the cycle can be weekly:

1. **Forethought (Sunday, 10 minutes):** Check what is due, fit it to the week's budget and decide when each session happens.
2. **Performance (daily):** Do the session and log it in one line: date, minutes, score.
3. **Self-reflection (end of week):** Look at the log. What was missed, and why? Adjust next week.

## Practical habit tools

These are sensible, widely used tactics, but they haven't been tested directly for study schedules. Treat them as reasoned advice to try and evaluate.

- **Anchor sessions to something you already do**, such as breakfast or the commute.
- **Set a minimum.** Five flashcards counts as a session on a bad day.
- **Prepare the next step**, so the day's questions are ready before you sit down.
- **Write an if-then backup:** "If my morning session is missed, then I do the minimum before bed."

Small, completed sessions also build confidence. Bandura (1977) identified mastery experience, actually succeeding at something, as usually the strongest source of self-efficacy.

## Worked example

Imagine Marcus, a nurse on a part-time degree. His first plan, "revise two hours every evening", collapsed in week 2 when his shifts changed. He rewrites it.

| Element | Old plan | New plan |
|---|---|---|
| Goal | Revise more | 15 minutes of flashcards and one practice question on working days; 45 minutes on days off |
| When | Evenings | On the bus home after each shift |
| Minimum | None | Five cards counts as done |
| Backup | None | If a shift runs late, do the minimum before bed |
| Review | None | Sunday: check the log and adjust next week |

After the first week his log shows two missed bus sessions, both after late shifts, and two minimum sessions done before bed. He keeps the plan, but because late shifts caused both misses, he now plans only the five-card minimum on days with a late shift and saves the practice question for his next day off.

## Real-world applications

- **Self-study:** A learner ties a ten-minute card session to the morning train and sets a phone reminder for the backup.
- **Classroom:** A school builds retrieval homework into the homework timetable, so the routine belongs to the school rather than each pupil's willpower.
- **Workplace:** A team does a five-minute quiz at the start of every Monday meeting.

## Common misconceptions

- **"It takes 21 days to form a habit."** There is no good evidence for a fixed number.
- **"Missing one day ruins the habit."** What matters is resuming. The next lesson covers missed sessions.
- **"I need to feel motivated first."** Small sessions you actually complete tend to build the confidence that sustains a plan.

## How strong is the evidence?

- **Established**: Specific, challenging goals usually lead to higher performance than vague goals, given commitment, feedback and ability (Locke & Latham, 2002).
- **Established**: Interventions that foster self-regulated learning improved achievement and strategy use in school-level studies (Dignath & Büttner, 2008).
- Habit tactics such as anchoring sessions or if-then backups are reasoned advice, not tested findings for study plans, so evaluate them on yourself.
- **Unsupported**: A fixed habit-formation time, such as "21 days".`,
          keyTerms: [
            {
              term: "Self-regulated learning",
              definition: "Planning, monitoring and adjusting your own learning, often described as a forethought, performance and self-reflection cycle.",
            },
            {
              term: "Minimum session",
              definition: "The smallest amount of practice that still counts as doing the session, used to keep a plan going on bad days.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Rewrite your plan so it survives a bad week",
            prompt: "Take a spaced plan you have, or one you intend to start for the capstone. Rewrite it with a specific goal, a fixed time anchored to something you already do, a minimum session, an if-then backup and a weekly review. Then describe the most likely way your week could go wrong, and how the plan copes with it.",
            guidance: `A strong answer includes:

- **A specific goal** that names the activity, amount and days, for example "15 minutes of self-testing on chapter 3 cards on weekdays", not "study more".
- **A realistic budget.** The total fits the time actually available on ordinary days, not ideal ones.
- **An anchor.** Each session is tied to a time or an existing routine.
- **A minimum session** small enough to do on the worst day.
- **An if-then backup** for the most likely disruption.
- **A weekly review** using a simple log, with a rule for adjusting the plan.
- **An honest risk.** The answer names a specific likely failure, such as late shifts, a busy week or a holiday, and shows how the plan bends rather than breaks.

Weaker answers keep vague goals, plan for an ideal week, or treat a missed session as failure rather than something the plan expects.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A learner's plan for the term reads: \"Be more consistent with revision and stop leaving things to the last minute.\"",
              prompt: "Which rewrite best follows this lesson?",
              options: [
                "\"Weekdays after dinner: 15 minutes self-testing on this week's and last month's topics; at least five questions; log reviewed Sundays\"",
                "\"Try really hard to be consistent this time, so revision stops being left until the last minute before exams\"",
                "\"Do all revision in the final two weeks, but start earlier than last year and make each session much longer\"",
                "\"Revise as much as possible every day until the exams, and push on through even on the days when I feel tired\"",
              ],
              answer: 0,
              feedback: [
                "Correct: it is specific, scheduled, has a minimum and includes a weekly review.",
                "Trying hard is a 'do your best' goal; specific goals usually work better.",
                "That plans for massed revision near the deadline, which is what the learner wants to stop.",
                "'As much as possible' is vague and over-ambitious, the pattern that usually collapses.",
              ],
              explain: "Specific goals with a time, a minimum and a review step make a spaced plan far more likely to survive.",
            },
            {
              type: "single",
              prompt: "A friend says it takes exactly 21 days to form a study habit, so she will judge her plan after three weeks. What is the most accurate response?",
              options: [
                "There is no fixed habit-formation time in the evidence; judge the plan by a weekly review of what happened",
                "Habits form in 7 days, so she can judge her plan sooner and save herself two weeks of waiting",
                "Habits never form for study, so there is no point planning and she should revise whenever she feels like it",
                "She is right; 21 days is a well-established figure, so three weeks is exactly the right point to judge her plan",
              ],
              answer: 0,
              feedback: [
                "Correct: the 21-day figure is unsupported. A weekly log tells her far more.",
                "Replacing one unsupported number with another doesn't help.",
                "Nothing suggests study routines can't become habitual; the issue is only the fixed number.",
                "There is no good evidence for a fixed 21-day figure.",
              ],
              explain: "Fixed habit timescales are Unsupported. A plan, do and review cycle gives real feedback each week.",
            },
          ],
          takeaways: [
            "Plans fail when they are vague, over-ambitious, unscheduled or all-or-nothing.",
            "Specific goals and a weekly plan, do and review cycle keep a spaced plan on track.",
            "Habit tactics such as anchors, minimums and if-then backups are worth trying and evaluating on yourself.",
          ],
        },
        {
          id: "handling-missed-sessions",
          title: "Handling missed sessions and backlogs",
          objectives: [
            "Explain why a single missed session is usually a modest cost",
            "Plan a recovery from a review backlog without massing",
            "Adjust a test-date plan after a missed session",
          ],
          body: `Every spaced plan meets real life: illness, deadlines, holidays, a family emergency. Missing sessions is normal. What matters is how you respond, because the two most common responses, cramming to catch up and giving up, both throw away the benefits of spacing.

## What a missed session costs

A missed session lengthens a gap. Module 1 showed that gaps somewhat too long cost less than gaps that are too short (Cepeda et al., 2008). In a multi-year vocabulary study of four people, Bahrick et al. (1993) found that longer intervals between relearning sessions gave better long-term retention, even though relearning felt harder. So one missed session is usually a modest cost, not a disaster.

If the gap grows very long, more items will fail at the next session. That is not wasted effort. You see the correct answers, relearn them and continue. The real damage comes from the reactions: cramming every missed session into one sitting, or abandoning the plan.

## The backlog problem

In a Leitner box or spaced repetition app, missed days leave overdue reviews piling up. This is a **review backlog**. Opening an app to find 400 reviews due is demoralising, and it is one of the commonest reasons people abandon spaced repetition.

## Recovery heuristics

Specific recovery strategies haven't been tested directly, so treat these as practical heuristics reasoned from the principles you have learned.

1. **Pause new material.** New items add future reviews. Stop adding them until the backlog is under control.
2. **Work out your spare capacity.** Reviews keep falling due every day, so subtract them from your budget first. If your budget is 60 a day and about 30 reviews fall due daily anyway, you have about 30 spare, so 420 overdue reviews take about 14 days, not one.
3. **Prioritise.** Start with items you will need soonest, items you have recently got wrong, and foundations that other material depends on.
4. **Spread the backlog** across several days within your budget. Clearing it in one marathon is massed practice.
5. **Pick up the plan where it is.** Shift the remaining schedule rather than starting again from scratch.
6. **Fix the cause.** Ask whether the budget or the intake of new items was unrealistic, and change it.

## Near a test

When a missed session is close to a test date, protect the last full retrieval session. If the review planned for three days before the test is missed, move it to two days before rather than dropping it, and leave the earlier reviews where they were. Do not double up sessions on one day to "catch up".

## Worked example

Imagine Lena, who uses an app to learn 1,200 German words. After two weeks of illness she has 420 overdue reviews. Before she got ill she added 25 new words a day, and her realistic budget is about 60 reviews a day. With new words paused, about 25 reviews still fall due each day.

1. **Pause.** She adds no new words this week.
2. **Prioritise.** She asks the app to show the cards she missed most recently first.
3. **Spread.** After the 25 regular reviews, she has about 35 spare a day, so the 420 overdue reviews take about 12 days. She accepts that and does not try to finish in one weekend.
4. **Fix the cause.** When she restarts, she adds 10 new words a day instead of 25, because her old intake left no slack for a bad week.

Lena loses some ground on words she has to relearn, but she keeps going, which matters far more.

## Real-world applications

- **Self-study:** After a holiday, a learner spreads the overdue cards across five days and pauses new ones.
- **Classroom:** After a disrupted week, a teacher still runs the cumulative starters and moves the current unit's quiz back a week.
- **Workplace:** A follow-up quiz that staff missed during a busy period is sent a week later rather than cancelled.

## Common misconceptions

- **"Missing a session means starting again."** Pick up where you are and shift the rest of the plan.
- **"I can catch up by doing all the missed sessions at once."** That turns several spaced sessions into one massed one.
- **"A backlog means spaced repetition doesn't work for me."** It usually means the intake of new items or the budget was unrealistic.

## How strong is the evidence?

- **Established**: Gaps that are somewhat too long cost less than gaps that are too short (Cepeda et al., 2008), so a missed session that lengthens a gap is usually a modest cost.
- One multi-year study of vocabulary points the same way: longer intervals between relearning sessions gave better long-term retention, even though relearning felt harder (Bahrick et al., 1993). It is a single study of only four people (the authors themselves), so treat it as supporting the point rather than settling it.
- Specific backlog strategies, such as prioritising recent errors or pausing new items, are reasoned advice based on the principles above, not tested findings.
- **Unsupported**: The belief that doing all missed sessions in one day restores the plan. That is massed practice by another name.`,
          keyTerms: [
            {
              term: "Review backlog",
              definition: "A build-up of overdue reviews, usually after missed sessions or adding too many new items.",
            },
            {
              term: "Intake rate",
              definition: "How many new items you add to a review system each day, which sets your future workload.",
            },
          ],
          exercise: {
            type: "order",
            title: "Recover from a backlog",
            prompt: "Put these steps for recovering from a large review backlog in a sensible order.",
            items: [
              "Stop adding new material for now",
              "Compare the size of the backlog with your daily budget",
              "Prioritise overdue items: needed soonest, recently missed, foundational",
              "Spread the backlog over several days within your budget",
              "Resume new material at a lower rate and fix what caused the backlog",
            ],
            explain: "Pausing new items stops the backlog growing. Comparing it with the budget tells you how many days recovery will take. Prioritising and spreading avoid a massed marathon, and fixing the cause prevents the next backlog.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Kai has an exam in three weeks. Illness made him miss three planned review sessions for one module, so he plans to do all three, back to back, this afternoon.",
              prompt: "What is the best advice?",
              options: [
                "Do all three this afternoon, back to back, because the total time spent on the module is what counts",
                "Start the whole plan again from the first session, so every review happens in the order he originally intended",
                "Skip the missed sessions and review the whole module again in the final week, because reviews count most just before the exam",
                "Do one good retrieval session now, then spread the remaining reviews so the last one still falls a few days before the exam",
              ],
              answer: 3,
              feedback: [
                "Three sessions in a row is one massed session. Timing matters, not just total time.",
                "There is no need to restart; shift the rest of the plan forward.",
                "Waiting until the final week leaves a very long gap and then masses the reviews.",
                "Correct: one session now, then spaced reviews, keeps the plan spaced and protects the final gap.",
              ],
              explain: "Missed sessions lengthen gaps, which costs a little. Doubling up to catch up masses practice and wastes the sessions.",
            },
            {
              type: "single",
              prompt: "Why is a single missed session usually a modest cost?",
              options: [
                "It lengthens a gap, and gaps somewhat too long cost less than gaps that are too short",
                "Memory keeps on getting stronger all by itself on any of the days when you are not practising",
                "Missed sessions have no effect at all on memory provided the remaining sessions go ahead",
                "The next session will automatically be twice as effective, making up for the one that was lost",
              ],
              answer: 0,
              feedback: [
                "Correct: the ridgeline is gentler on the long side (Cepeda et al., 2008).",
                "Some forgetting happens; the point is that partial forgetting before a successful retrieval is not wasted.",
                "A much longer gap does lead to more forgetting; the cost is just usually modest for one session.",
                "There is no rule that the next session doubles in effect.",
              ],
              explain: "Too-long gaps are the cheaper error. One missed session usually means a slightly longer gap, not lost learning.",
            },
          ],
          takeaways: [
            "A missed session lengthens a gap, which is usually a modest cost.",
            "Never catch up by doubling sessions; pause new items and spread a backlog within your budget.",
            "Near a test, protect the last full retrieval session by moving it rather than dropping it.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What did Kornell (2009) find when learners studied flashcards spaced or massed?",
            options: [
              "Spacing was more effective for most participants, yet most believed massing had worked better",
              "There was no difference in learning between the two schedules, only a difference in confidence",
              "Massing was more effective for most participants, and most of them correctly believed that it was",
              "Spacing was more effective for most participants, and most of them correctly believed so",
            ],
            answer: 0,
            feedback: [
              "Correct: the mismatch between result and belief is the key finding.",
              "There was a difference in learning, in favour of spacing for most participants.",
              "Spacing, not massing, was more effective for most participants.",
              "Most participants believed massing worked better, despite the result.",
            ],
            explain: "Kornell (2009) shows both the spacing effect and learners' tendency to misjudge it.",
          },
          {
            type: "scenario",
            scenario: "A tutor notices that her students reread their notes until they \"look familiar\" and then stop, sure they are ready.",
            prompt: "Which explanation and response fit the evidence best?",
            options: [
              "They have a visual learning style, so rereading suits them, and the feeling of familiarity shows it is working",
              "They are ready: familiarity is a reliable sign of learning, so stopping once the notes look familiar is sensible",
              "They need to reread more times, until the notes look very familiar, so their memory of them lasts",
              "They are mistaking fluency for learning; have them recall from memory after a delay, and show them their cold-start scores",
            ],
            answer: 3,
            feedback: [
              "Learning-style matching is unsupported, and it doesn't explain the illusion.",
              "Familiarity is the classic misleading signal (Bjork et al., 2013).",
              "Familiarity is not lasting memory. More rereading deepens the illusion without building retrievable memory.",
              "Correct: familiarity is a fluency cue. Delayed recall gives honest evidence.",
            ],
            explain: "Fluency is misread as learning. Delayed retrieval reveals what has actually been retained.",
          },
          {
            type: "multi",
            prompt: "Which features make a spaced study plan more likely to survive a difficult week? Select all that apply.",
            options: [
              "A minimum session small enough for a bad day",
              "A specific goal naming the activity, amount and days",
              "An if-then backup for the most likely disruption",
              "A rule that a missed session means restarting the plan",
              "Moving the week's reviews to one weekend session",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Correct: a minimum keeps the routine going when time is short.",
              "Correct: specific goals usually beat vague ones (Locke & Latham, 2002).",
              "Correct: a planned backup turns a disruption into a smaller session rather than a missed one.",
              "Restarting after a miss is unnecessary and discouraging; pick up where you are.",
              "This masses the reviews into one sitting, which loses the spacing and makes the plan depend on a single block of time.",
            ],
            explain: "Specific, scheduled plans with minimums and backups bend rather than break.",
          },
          {
            type: "fill",
            prompt: "Learners often mistake the ease of processing familiar material, called ____, for evidence that they have learned it.",
            accept: ["fluency", "processing fluency"],
            explain: "Fluency during study feels like learning but is a poor guide to retention (Bjork et al., 2013).",
          },
          {
            type: "order",
            prompt: "Put the three phases of Zimmerman's (2002) self-regulated learning cycle in order.",
            items: ["Forethought", "Performance", "Self-reflection"],
            explain: "You plan goals and strategies (forethought), carry out and monitor the work (performance), then evaluate and adjust (self-reflection), before planning again.",
          },
          {
            type: "scenario",
            scenario: "After a two-week holiday, Ade opens his flashcard app to find 350 overdue reviews. His budget is about 50 reviews a day, about 25 reviews fall due each day anyway, and he usually adds 20 new cards a day.",
            prompt: "Which plan is most sensible?",
            options: [
              "Delete all 350 overdue cards and start again from scratch with a brand-new deck, adding 20 new cards a day just as he did before the holiday",
              "Pause new cards, do the most needed cards first, and spread the backlog over about two weeks using his roughly 25 spare reviews a day",
              "Clear all 350 overdue reviews this weekend in one long sitting, then carry on as before with 20 new cards a day",
              "Keep adding 20 new cards a day and do whatever overdue reviews he can fit in around them each day",
            ],
            answer: 1,
            feedback: [
              "Deleting cards throws away learning that a few relearning reviews could restore, and the old intake rate caused the backlog.",
              "Correct: with about 25 spare reviews a day, 350 overdue reviews take about 14 days; pausing, prioritising and spreading keep within budget and avoid massing.",
              "A 350-review marathon is massed and likely to be exhausting, and 'as before' ignores the cause.",
              "Adding new cards during a backlog makes it grow.",
            ],
            explain: "Treat a backlog as a planning problem: stop it growing, prioritise, and spread it within the budget.",
          },
        ],
      },
    },
    {
      id: "evaluating-a-schedule",
      title: "Evaluating a schedule",
      summary: "Measuring retention with delayed tests, running a fair personal spacing experiment, and a summary and revision plan for the whole course.",
      lessons: [
        {
          id: "measuring-retention-with-delayed-tests",
          title: "Measuring retention with delayed tests",
          objectives: [
            "Explain why the timing of a test changes which study method looks best",
            "Design a delayed test that measures retention rather than memory for practice questions",
            "Calculate and interpret simple retention scores",
          ],
          body: `You cannot judge a schedule by how a session felt, or by a quiz at the end of it. To know whether a plan worked, you need to measure what is left after a delay. This lesson shows how to build a delayed test that tells you something real.

## Timing changes the answer

Roediger and Karpicke (2006) compared students who restudied a prose passage with students who practised recalling it. On a test five minutes later, the restudy group did better. After two days, and after a week, the recall group did better. In a second experiment, students who only restudied were also more confident.

The ranking of the two methods flipped depending on when the test came. The timing of a test is part of what it measures. An immediate test measures what is accessible now. A **delayed test** measures retention. If your goal is retention, only the second answers your question.

## What a good delayed test looks like

1. **A real delay.** Leave days or weeks between your last session and the test, ideally similar to the retention interval you care about.
2. **No restudy beforehand.** Take it cold. Looking over notes on the morning of the test turns it into an immediate test.
3. **Questions not used in practice.** If you test with the exact questions you practised, you partly measure memory for those questions. Ask the same knowledge in a new way: reverse the direction for vocabulary, use new examples for concepts, use fresh problems for skills. Pan and Rickard (2018) found that retrieval practice transfers to new questions only to a moderate degree on average, so this choice matters.
4. **Written before you start practising,** then kept aside, so you are not tempted to practise towards it.
5. **Marking rules fixed in advance.** Decide now whether spelling counts or whether partial answers score.
6. **Results recorded per item,** so you can compare subsets later.

## Useful measures

- **Delayed score:** the percentage correct on the delayed test. This is the main number.
- **End-of-practice score:** the percentage correct at the end of your last session. Report it next to the delayed score, not instead of it.
- **Cold-start scores:** first-attempt scores at the start of each session, a running record of retention during the plan.
- **Prediction versus result:** write down your predicted score before the delayed test. Hacker et al. (2000) found that higher-performing students predicted their test scores fairly accurately, while lower-performing students tended to overestimate. Checking your predictions shows how well calibrated you are.

## Worked example

Imagine Noor, a trainee nurse learning 40 medical abbreviations. She splits them at random into two sets of 20. She spaces one set and masses the other, with equal practice and the same final day for both. She records two scores for each set: at the end of practice, and two weeks later.

\`\`\`javascript
const items = 20;
const results = {
  spaced: { endOfPractice: 15, twoWeeksLater: 12 },
  massed: { endOfPractice: 18, twoWeeksLater: 7 },
};
\`\`\`

At the end of practice the massed set looks better: 18 against 15. Two weeks later the picture reverses: 12 against 7. If Noor had judged by the end-of-practice scores, she would have chosen massing. The delayed test tells a different story, the same pattern Roediger and Karpicke found for restudy and recall. The exercise asks you to predict what the code prints when it turns the delayed scores into percentages.

These numbers are imaginary. Whether a comparison like Noor's is fair depends on details covered in the next lesson.

## Real-world applications

- **Self-study:** Book a "check day" two weeks after your final session, and keep the test sealed until then.
- **Classroom:** A teacher gives an unannounced, low-stakes quiz on a unit taught a month earlier, and uses the results to plan reteaching.
- **Workplace:** A training plan includes a short delayed check at twelve weeks, alongside the usual survey on the day.

## Common misconceptions

- **"My end-of-session score tells me how well I learned."** It tells you what you can access right now.
- **"It's fine to test with the questions I practised."** That partly measures memory for those questions. Use new forms of the same knowledge.
- **"A higher delayed score proves my method was better."** Only if the comparison was fair. The next lesson covers how.

## How strong is the evidence?

- **Established**: The ranking of study methods can reverse between immediate and delayed tests (Roediger & Karpicke, 2006).
- **Established**: Lower-performing students tended to overestimate their test scores (Hacker et al., 2000), so self-judgements need checking against real delayed tests.
- **Established**: The benefits of retrieval practice transfer to new questions to a moderate degree on average (Pan & Rickard, 2018), so delayed tests should not simply repeat practice items.`,
          keyTerms: [
            {
              term: "Delayed test",
              definition: "A test taken days or weeks after the last session, measuring retention rather than current access.",
            },
            {
              term: "Calibration",
              definition: "How closely your predictions of your own performance match your actual performance.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Turn delayed scores into percentages",
            language: "javascript",
            code: `const items = 20;
const results = {
  spaced: { endOfPractice: 15, twoWeeksLater: 12 },
  massed: { endOfPractice: 18, twoWeeksLater: 7 },
};
const pct = (score) => Math.round((score / items) * 100);
console.log("Spaced " + pct(results.spaced.twoWeeksLater) + "%, massed " + pct(results.massed.twoWeeksLater) + "%");`,
            prompt: "This code reports Noor's delayed scores as percentages of the 20 items in each set. What does it print?",
            accept: ["Spaced 60%, massed 35%"],
            explain: "12 out of 20 is 60% and 7 out of 20 is 35%. The end-of-practice scores are not used: on those, massing looked better (18 against 15), which is exactly why the delayed scores are the ones to report.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Felix wants to know whether flashcards or rereading works better for him. He tries each on a different chapter and compares his scores on a quiz taken straight after each session.",
              prompt: "What is the main problem with his comparison?",
              options: [
                "A quiz straight after studying measures current access; rankings can reverse on a delayed test",
                "He should have used the same chapter for both methods, so each method was tested on identical material",
                "He should have studied for much longer in each session before trying to compare the two methods at all",
                "Quizzes only test what can be recalled on the day, so no quiz is ever a valid measure of learning",
              ],
              answer: 0,
              feedback: [
                "Correct: Roediger and Karpicke (2006) found restudy ahead at five minutes and recall ahead after days.",
                "Using the same material twice would make the second method benefit from the first. Matched but different material is better.",
                "Session length is not the issue. The timing of the test is.",
                "Quizzes are fine; the problem is when this one is taken.",
              ],
              explain: "To compare methods for retention, test after a delay, without restudying first.",
            },
            {
              type: "single",
              prompt: "Why should you write your delayed test before you start practising, and keep it aside?",
              options: [
                "So you can't practise towards its exact questions, which would make it measure memory for those questions, not the material",
                "So that the test is easier to pass, because you will have forgotten which questions you wrote by the time you take it",
                "Because writing test questions is itself a form of cramming, which would add massed practice to the plan",
                "Because delayed tests must be at least 50 questions long, and writing that many takes time you won't have later",
              ],
              answer: 0,
              feedback: [
                "Correct: keeping it aside stops your practice drifting towards the test items.",
                "The aim is an honest measure, not an easy pass.",
                "Writing questions is not cramming. The issue is practising the test's own questions.",
                "There is no such length rule; a short, well-designed test can work well.",
              ],
              explain: "A delayed test written in advance and kept aside measures retention of the material, not memory for specific practised items.",
            },
          ],
          takeaways: [
            "Immediate and delayed tests can rank study methods differently; retention needs a delayed test.",
            "Write the delayed test in advance, use new forms of the knowledge, and take it cold.",
            "Report delayed scores alongside end-of-practice scores, and check your predictions against them.",
          ],
        },
        {
          id: "a-personal-spacing-experiment",
          title: "A personal spacing experiment",
          objectives: [
            "Design a fair comparison of spaced and massed practice on matched material",
            "Identify confounds such as unequal retention intervals and unequal practice",
            "State honestly what a small personal experiment can and cannot show",
          ],
          body: `The spacing effect is well established, so why test it on yourself? Because a result from your own material can change your habits in a way research summaries often don't, and designing a fair test teaches you to judge other people's claims. A careless experiment, though, can mislead you in either direction.

## The question

Write the question down precisely: "For this material, does spacing help me retain more than massing, with the same practice and the same delay before the test?" Each design choice below protects part of that sentence.

## A fair design

1. **One type of material.** Use items of the same kind, such as 40 vocabulary words or 30 definitions. Comparing vocabulary with essay skills tells you nothing about spacing.
2. **Check what you already know.** Test every item cold first. Remove items you already know, or make sure they are shared evenly between the sets.
3. **Split at random.** Shuffle the items and deal them alternately into two sets. If you choose yourself, you may put easier items in one set without meaning to.
4. **Equal practice.** Give both sets the same number of retrieval attempts with feedback, using the same method.
5. **Equal retention interval.** This is the step most often missed. Hold the massed session on the **same day** as the last spaced session. Then both sets have the same gap to the test. If you mass on day 1 and finish spacing on day 9, the massed set has eight extra days to be forgotten, and the comparison is unfair.
6. **No extra exposure.** Don't look at either set between practice and the test.
7. **One delayed test for both.** Test both sets together, in mixed order, cold, with the same marking rules.
8. **Record each item,** then compare the percentage correct for each set.

## Worked example

Imagine Tunde, a software developer preparing for a cloud certification. He has 40 terms. A cold pre-test shows he already knows 6, so he removes them, then drops 2 more at random to leave 32. He shuffles the cards and deals them into two sets of 16.

| Set | Practice | Retrievals per item | Last practice | Test |
|---|---|---|---|---|
| Spaced | Days 1, 5 and 9: two self-test passes each | 6 | Day 9 | Day 23 |
| Massed | Day 9: six self-test passes in one sitting | 6 | Day 9 | Day 23 |

Both sets get six retrievals per item and a 14-day retention interval. On day 23 he tests all 32 terms in mixed order. Imagine he scores 11 of 16 on the spaced set (69%) and 7 of 16 on the massed set (44%).

The result fits the spacing effect, but with 16 items per set a four-item difference could easily arise by chance or because one set was easier. Tunde treats it as suggestive, not proof, and plans a second round with new terms.

## Honest limits

- **A sample of one, with few items.** With 16 items per set, each item is worth about 6 percentage points. A difference of one or two items could easily be chance.
- **Set difficulty.** A random split helps but does not guarantee two equally hard sets. Repeating with new material helps.
- **Expectations.** If you expect spacing to win, you may try harder on the spaced set. The [Hawthorne effect](https://en.wikipedia.org/wiki/Hawthorne_effect), the idea that being observed changes behaviour, is often cited here, though the classic evidence for it is disputed.
- **Regression toward the mean.** Items picked because you did badly on them tend to improve anyway. A random split spreads this equally across both sets, so it doesn't threaten the spaced-versus-massed difference, though it inflates any before-and-after gain. [Regression toward the mean](https://en.wikipedia.org/wiki/Regression_toward_the_mean) explains why.
- **Narrow generalisation.** The result applies to this material, these gaps and you.

## Real-world applications

- **Self-study:** A language learner runs two rounds with different word lists before committing to a spaced routine.
- **Classroom:** Half a class spaces list A and masses list B; the other half does the reverse.
- **Workplace:** A training team pilots spaced follow-ups with one cohort and compares delayed checks with another.

## Common misconceptions

- **"If spacing won, it's proven for me."** One small experiment is suggestive. Repeat it.
- **"If massing won, spacing doesn't work for me."** Chance or set difficulty can do that. Repeat it.
- **"I can choose which items go in each set."** Choosing invites bias. Split at random.

## How strong is the evidence?

- **Established**: The spacing effect itself (Cepeda et al., 2006). Your experiment tests a well-supported effect on your own material.
- **Established**: Extreme scores tend to be followed by less extreme ones (regression toward the mean), so items chosen for low scores tend to improve anyway. Under a random split it affects both sets equally.
- **Contested**: The Hawthorne effect. The idea that being observed changes behaviour is widely cited, but the classic evidence is disputed.
- **Unsupported**: Treating one personal comparison as proof about spacing in general, or as proof that it doesn't work for you.`,
          keyTerms: [
            {
              term: "Confound",
              definition: "A difference between conditions, other than the one being tested, that could explain the result.",
            },
            {
              term: "Random split",
              definition: "Dividing items into sets by chance, such as shuffling and dealing alternately, so that neither set is systematically easier.",
            },
            {
              term: "Regression toward the mean",
              definition: "The tendency for extreme scores to be followed by less extreme ones, even with no intervention.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Design your own spacing experiment",
            prompt: "Design a spaced-versus-massed comparison you could run on material you are learning now. Describe the material, how you will remove items you already know, how you will split the rest, a schedule table for both sets, how you will equalise practice and the retention interval, your delayed test, and the limits you will report.",
            guidance: `A strong design includes:

- **One type of material**, with enough items for each set to have at least 10 to 15, and a cold pre-test to remove or balance items already known.
- **A random split**, such as shuffling and dealing alternately, rather than choosing items by hand.
- **Equal practice**: the same number of retrieval attempts with feedback per item, using the same method in both conditions.
- **An equal retention interval**: the massed session happens on the same day as the last spaced session, and both sets are tested together on the same later day.
- **A delayed test** at least a week after the last practice, taken cold, in mixed order, with marking rules fixed in advance and no peeking in between.
- **A results plan**: percentage correct for each set, recorded per item.
- **Honest limits**: a sample of one, few items, possible differences in set difficulty, expectations, and the narrow range of material and gaps tested.

A common flaw to avoid is massing early and spacing later, which gives the massed set a longer retention interval.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "Lily masses Set A on day 1. She studies Set B on days 1, 5 and 9 with the same total number of retrievals. She tests both sets on day 16 and finds Set B is much better.",
              prompt: "What is the main flaw, and how should she fix it?",
              options: [
                "She should have given Set A's single massed session more total practice time than Set B's three spaced sessions got",
                "She should have tested Set A on day 2 while it was still fresh, so each set was tested at its own best possible moment",
                "Set A had a 15-day retention interval and Set B 7; she should mass Set A on day 9, the day of Set B's last session",
                "The result is a flawless proof that spacing works for her with these word sets",
              ],
              answer: 2,
              feedback: [
                "Practice was already equal. Changing it would create a different confound.",
                "Testing the sets on different days makes the delays even more unequal.",
                "Correct: unequal retention intervals confound the comparison. Matching the last practice day fixes it.",
                "The spacing effect is real, but this design can't separate it from the longer delay for Set A.",
              ],
              explain: "A fair comparison holds the retention interval equal by finishing both conditions on the same day.",
            },
            {
              type: "single",
              prompt: "Why should you split your items into the two sets at random rather than choosing them?",
              options: [
                "Random splits make spacing itself more effective, so each spaced item gains more from every session",
                "Choosing may make one set easier without your noticing, which would bias the result",
                "Random splits always produce exactly equal difficulty in the two sets you compare",
                "Choosing items one by one is too slow when there are dozens of them to sort",
              ],
              answer: 1,
              feedback: [
                "The split doesn't change how well spacing works. It makes the comparison fairer.",
                "Correct: random assignment protects against unconscious bias in which items go where.",
                "Random splits reduce bias but don't guarantee equal difficulty, which is why repeating helps.",
                "Speed is not the reason. The reason is avoiding bias.",
              ],
              explain: "Random assignment removes one source of systematic difference between the sets.",
            },
          ],
          takeaways: [
            "Compare matched items of one type, split at random, with equal practice.",
            "Finish both conditions on the same day so the retention interval is equal, then test both together.",
            "Report the limits: one person, few items, possible set differences and expectations.",
          ],
        },
        {
          id: "course-summary-and-revision",
          title: "Course summary and revision",
          objectives: [
            "Connect the main ideas of the course into one planning approach",
            "Plan a spaced revision schedule for this course's content",
          ],
          body: `This lesson pulls the course together, gives you retrieval prompts for every module and suggests a spaced plan for revising them. Use it as the course intends: answer from memory first, then check.

## Course summary

The course rests on one established finding and a chain of planning decisions that follow from it.

**The finding.** Spaced practice produces better long-term retention than the same amount of massed practice (Cepeda et al., 2006). Massing often looks as good on an immediate test, which is why so many learners never notice. Why spacing works is still contested: study-phase retrieval, encoding variability, deficient processing and consolidation all compete. The planning advice doesn't depend on which one wins.

**The gap.** The best gap depends on the retention interval and grows with it, and too-short gaps cost more than somewhat-too-long ones (Cepeda et al., 2008). So the first planning question is always how long you need to remember.

**The shape.** Uniform and expanding schedules both beat massing. Which is better is contested: within one session, Karpicke and Roediger (2007) found expanding better at 10 minutes and equal spacing better at two days, and a meta-analysis found no reliable overall difference (Latimier et al., 2021). Leitner boxes and spaced repetition software adapt gaps to each item, which is efficient for large collections but only as good as your ratings and your intake of new items.

**The plan.** Working back from a test date fixes the final gap on purpose. A daily budget keeps several subjects workable, with reviews moved later, not earlier, when days overflow. Facts suit flashcards and successive relearning; concepts need new explain-and-apply questions; skills need fresh problems.

**The setting.** Teachers build spacing into courses with cumulative quizzes, spread-out starters and mixed homework. Trainers split events and add follow-up retrieval, while remembering that spacing at work is an extrapolation.

**The obstacles.** Learners cram because fluency feels like learning and most misjudge spacing (Kornell, 2009; Bjork et al., 2013). Specific plans with minimums, backups and weekly reviews survive real life. Missed sessions are modest costs; backlogs are planning problems.

**The check.** Only a delayed test shows whether a schedule worked, and only a fair comparison, with matched items and equal practice and retention intervals, can test spacing on yourself.

## Revision guide

Answer each prompt from memory, then check against the module.

**Module 1: The spacing effect**
1. Define the spacing effect, and explain why an immediate test can hide it.
2. Describe two competing accounts of why spacing works.
3. What happens to the best gap as the retention interval grows, and which error is cheaper?

**Module 2: Scheduling models**
1. What did Karpicke and Roediger (2007) find about expanding and equal spacing?
2. Trace a card in box 3 through a correct answer, then a wrong one, using the course's Leitner rules.
3. Name two limits of algorithm-driven schedules.

**Module 3: Planning revision**
1. Work back from a test on day 30 with gaps of 3, 7 and 7. Which review days do you get?
2. Why is rotating subjects across days mostly spacing rather than interleaving?
3. How would you space a fact, a concept and a skill differently?

**Module 4: Spacing in teaching**
1. What makes a spiral curriculum deliver real spacing?
2. Design a four-question starter drawn from different points in time.
3. What does transfer-of-training research add, and what doesn't it show?

**Module 5: Obstacles**
1. Why does cramming feel effective?
2. Rewrite "revise more" as a specific plan with a minimum and a backup.
3. List the steps for recovering from a review backlog.

**Module 6: Evaluating a schedule**
1. Name four features of a good delayed test.
2. Why must the massed session fall on the same day as the last spaced session?
3. Name three limits of a personal spacing experiment.

**A spaced plan for this course.** Work through all eighteen prompts today. Return to them after about three days, again after about ten days, and again after three to four weeks, each time from memory before checking. Equal gaps of about a week and a half are an equally defensible choice. Note any prompt you miss and bring it back sooner. If you have a deadline, count back from it with the function from Module 3.

## Recommended next courses

Continue the Learning Science track:

- [Misconception Diagnosis](#/course/misconception-diagnosis) shows how to find and fix the wrong ideas that spaced retrieval can reveal.
- [Learning Transfer Research](#/course/learning-transfer-research) goes deeper into when learning carries over to new problems and settings.
- [Evaluating Learning Interventions](#/course/evaluating-learning-interventions) extends Module 6 into proper study design and effect sizes.
- [Design an Evidence-Informed Lesson](#/course/design-an-evidence-informed-lesson) brings spacing, retrieval and feedback together in a complete lesson.

If you design or deliver learning, the [Instructional Design track](#/courses?track=Instructional%20Design), [Education & Learning Design](#/courses?school=education) and [Educational Technology](#/courses?track=Educational%20Technology) apply these ideas to courses, sessions and tools.`,
          keyTerms: [
            {
              term: "Revision guide",
              definition: "A set of retrieval prompts used to review a course from memory rather than by rereading.",
            },
            {
              term: "Spaced revision",
              definition: "Returning to material several times with gaps of days and then weeks.",
            },
          ],
          exercise: {
            type: "match",
            title: "Connect each module to its central idea",
            prompt: "Match each module to the idea at its centre.",
            pairs: [
              [
                "The spacing effect",
                "The best gap grows with the retention interval, and too short costs more than too long",
              ],
              [
                "Scheduling models",
                "Adaptive schedules set each item's gap from its history, but the expanding shape is contested",
              ],
              ["Planning revision", "Count back from the test and keep every day within budget"],
              [
                "Spacing in teaching",
                "Cumulative quizzes and spread-out starters bring earlier topics back",
              ],
              [
                "Obstacles",
                "Fluency makes cramming feel effective, and plans need minimums and backups",
              ],
              ["Evaluating a schedule", "Only a fair delayed test shows whether a schedule worked"],
            ],
            explain: "Each module answers one planning question: what spacing does, how to schedule it, how to fit it to real deadlines, how to build it into teaching, how to keep going, and how to check that it worked.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A friend has a professional exam in eight weeks and asks for one piece of advice about revision timing.",
              prompt: "Which advice best reflects the whole course?",
              options: [
                "Do all the revision in the final week, when it will be freshest, and spend the earlier weeks making thorough notes",
                "Use exactly the same expanding schedule of 1, 3, 7 and 14 days for every topic and every exam",
                "Count back from the exam, space retrieval on each topic a week or more apart, keep a daily budget, and check with a delayed self-test",
                "Review every topic every day for the whole eight weeks, keeping each gap as short as possible",
              ],
              answer: 2,
              feedback: [
                "Massing in the final week wastes the long lead time.",
                "No single sequence is proven best, and gaps this short don't suit every horizon; an eight-week exam calls for gaps of a week or more.",
                "Correct: it combines backward planning, gaps fitted to the horizon, a budget and honest measurement.",
                "Daily review spends many sessions on gaps that are too short for an eight-week horizon.",
              ],
              explain: "The course's planning approach: know the retention interval, space retrieval to fit it, keep it workable, and check with a delayed test.",
            },
            {
              type: "single",
              prompt: "Which pair correctly matches a claim to its evidence label in this course?",
              options: [
                "A fixed 21-day habit-formation period: Established.",
                "Expanding schedules beat uniform ones: Established.",
                "The spacing effect: Contested. Its mechanism: Established.",
                "The spacing effect: Established. Its mechanism: Contested.",
              ],
              answer: 3,
              feedback: [
                "There is no good evidence for a fixed habit-formation period; it is Unsupported.",
                "The evidence does not show expanding schedules are better, so this is Contested.",
                "This reverses the labels.",
                "Correct: the effect is well replicated, while the competing accounts of why it works remain debated.",
              ],
              explain: "Keep the effect and its explanation apart: the effect is Established and the mechanism is Contested.",
            },
          ],
          takeaways: [
            "Spacing is established; the planning decisions follow from the retention interval.",
            "Schedules, routines and plans only matter if they survive real life and are checked with delayed tests.",
            "Revise this course the way it teaches: from memory, at spaced intervals.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What did Roediger and Karpicke (2006) find when they compared restudying with recall practice?",
            options: [
              "There was no difference in test scores between the groups, but recall practice felt easier to the learners",
              "Restudy did better after five minutes, but recall practice did better after two days and a week",
              "Recall practice did better at every delay, from the five-minute test through to the one a week later",
              "Restudy did better at every delay, from the five-minute test right through to the test a week later",
            ],
            answer: 1,
            feedback: [
              "There were differences: the ranking depended on how long after study the test came.",
              "Correct: the ranking of the two methods flipped with the delay.",
              "Restudy was ahead on the five-minute test.",
              "Recall practice was ahead after two days and a week.",
            ],
            explain: "The timing of a test can reverse which method looks better, so retention must be measured after a delay.",
          },
          {
            type: "scenario",
            scenario: "Ravi tests spacing on himself. He masses Set A in one session on day 2. He spaces Set B on days 2, 6 and 10. He gives Set B more total practice and tests both sets on day 20.",
            prompt: "Which statement best describes the design?",
            options: [
              "Spacing always needs extra total practice to show its benefit, so giving the spaced set more practice is the standard and fair design",
              "Both sets are tested together on day 20 and have had exactly the same time in which to be forgotten",
              "It has two confounds: Set A has a longer retention interval and Set B gets more practice, so a Set B win can't be pinned on spacing",
              "It has one confound: the sets should have been tested on different days rather than both together on day 20",
            ],
            answer: 2,
            feedback: [
              "A fair comparison holds total practice equal; that is what makes the spacing effect meaningful.",
              "Testing on the same day is necessary but not enough. Set A's last practice was on day 2 and Set B's on day 10.",
              "Correct: equal practice and an equal retention interval are both needed for a fair comparison.",
              "Testing on different days would make the delays harder to match, not easier.",
            ],
            explain: "Fix both confounds: equal retrieval attempts, and mass Set A on day 10, the same day as Set B's last session.",
          },
          {
            type: "multi",
            prompt: "Which are features of a good delayed test? Select all that apply.",
            options: [
              "Taken straight after the final practice session, while the material is fresh",
              "Asks the knowledge in new forms rather than repeating practice questions",
              "Taken days or weeks after the last session, without restudy beforehand",
              "Written before practice starts and kept aside",
              "Taken from memory, with the practice notes put away",
            ],
            answers: [1, 2, 3, 4],
            feedback: [
              "That is an immediate test, which measures current access rather than retention.",
              "Correct: new forms test the knowledge rather than memory for specific items.",
              "Correct: a cold test after a real delay measures retention.",
              "Correct: writing it in advance stops practice drifting towards it.",
              "Correct: with notes open, the test would measure look-up rather than retrieval from memory.",
            ],
            explain: "Delayed, cold, closed-book, unseen and fixed in advance: these features make a test measure retention.",
          },
          {
            type: "fill",
            prompt: "The tendency for unusually high or low scores to be followed by less extreme ones is called regression toward the ____.",
            accept: ["mean", "the mean", "average"],
            explain: "Regression toward the mean can create apparent improvement in items chosen for low scores, even with no real effect.",
          },
          {
            type: "order",
            prompt: "Put the steps of a fair personal spacing experiment in order.",
            items: [
              "Pre-test all items cold and remove those you already know",
              "Shuffle the rest and split them at random into two sets",
              "Practise both sets equally, finishing both on the same day",
              "Take one delayed test on both sets together, cold and in mixed order",
              "Compare the percentages and write down the limits",
            ],
            explain: "Remove known items, split at random, equalise practice and the retention interval, test both together after a delay, then interpret with care.",
          },
          {
            type: "scenario",
            scenario: "In a fair personal experiment with 16 items per set, Mia scores 9 of 16 on the spaced set and 8 of 16 on the massed set.",
            prompt: "What is the most honest interpretation?",
            options: [
              "Spacing clearly works for her personally, so her spaced set's higher score in a fair experiment is all the evidence she needs",
              "The one-item difference could easily be chance or set difficulty; she should repeat the experiment with new material first",
              "Scores of about half marks on both sets show that the experiment failed and that neither set of words was ever learned properly",
              "A one-item difference is too small to count as a real benefit, so spacing does not work for her",
            ],
            answer: 1,
            feedback: [
              "A one-item difference is too small to support a confident conclusion.",
              "Correct: with 16 items, one item is about 6 percentage points, well within chance.",
              "Scores near half are not a failure. The experiment was fair and gives information; it just can't settle the question alone.",
              "A small difference in one small experiment cannot show that spacing doesn't work.",
            ],
            explain: "Small personal experiments are suggestive. Small differences need repeating before they mean much.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Design, run and evaluate a spaced revision plan",
    brief: `In this capstone you plan, run and judge a spaced revision plan for something real: a test, an exam, a certification or a skill check that is coming up. You will run the plan for at least two to three weeks, keep an honest log, measure what you retained with a delayed test and, if your material allows it, compare spaced and massed practice on matched items.

Choose material you genuinely need, with a date at least 21 days after your first session. Good examples are a unit of a course you are taking, a set of vocabulary, the facts and procedures for a professional exam, or the knowledge behind a work task. Aim for something you can test in about 15 to 20 minutes.

You need only paper or a spreadsheet and your usual learning materials. If you like, you can use the \`reviewDays\`, \`reviewCard\` or \`nextInterval\` functions from Modules 2 and 3 to plan reviews.

Your finished project has five parts:

1. **Materials and tests**: your topics or items, a question bank with answers, and a delayed test written before practice starts, using new forms of the knowledge rather than practice questions.
2. **A schedule**: review days counted back from your test date, within a daily budget, with the activity in each session matched to the kind of material.
3. **A log**: one line per planned session, including missed ones, with cold-start scores and any changes you made.
4. **Results**: your delayed test scores and, if you ran it, a fair spaced-versus-massed comparison on matched items, with equal practice and the same last practice day for both sets.
5. **An evaluation**: what your results do and do not show, your predictions against your actual scores, the limits of a study of one person, and what you will change.

Honesty matters more than a good result. If sessions were missed, record them. If massing matched spacing in your comparison, report it and discuss why. If a comparison wasn't feasible, for example because your material is a single complex skill, explain why and use your cold-start scores instead.

**Timing around your real test.** Your main delayed self-test will often fall after your real test, and that is fine: it shows what you kept. For the comparison, though, the real test would be an extra, uncontrolled retrieval. So either finish the comparison sets early enough that their delayed test comes before the real test, or use comparison items that won't appear on it. If neither is possible, log the real test as extra exposure and list it as a limit.

The Academy cannot see your work, so you check each milestone yourself against its checks and the rubric.`,
    requirements: [
      "The plan targets a real test or skill check at least 21 days after the first session, lists its topics or items, and includes a question bank with answers and a separate delayed test, written before practice begins, whose items are new forms of the knowledge rather than practice questions",
      "The schedule is counted back from the test date with a stated final gap, gives every topic or item set (except the massed comparison set) at least three spaced retrieval sessions across at least two weeks, stays within a stated daily budget, and matches the session activity to facts, concepts or skills",
      "The log has one entry per planned session, including missed ones, with the date, minutes, cold-start score and a short note, and records every adjustment to the schedule and the reason for it",
      "The delayed test is taken cold, at least 7 days after the last practice session on the material it covers, marked with rules fixed in advance and recorded item by item, with a score prediction written down beforehand",
      "Either a spaced-versus-massed comparison is run on randomly split, matched items with equal retrieval attempts, the massed session on the same day as the last spaced session and one shared delayed test, or the evaluation explains why it was not feasible and what was used instead",
      "The evaluation reports all scores, compares predicted with actual results, labels its conclusions honestly, names at least three limits, and lists at least two concrete changes for next time",
    ],
    milestones: [
      {
        id: "materials-and-tests",
        title: "Choose the target and build the materials and tests",
        description: "Choose your test or skill check and its date, list the topics or items, and sort them into facts, concepts and skills. Write a question bank with answers. Write your delayed test now, using new forms of the knowledge, and put it aside. If a comparison is feasible, pre-test the comparison items cold, remove the ones you already know, and split the rest at random into two sets. This takes about 60 minutes.",
        checks: [
          "The test date and the list of topics or items are written down, with each labelled fact, concept or skill",
          "The question bank has answers for every question",
          "The delayed test exists, is kept aside and contains no question from the practice bank",
          "If running a comparison, the two sets were split at random after removing known items",
        ],
      },
      {
        id: "schedule-and-log",
        title: "Build the schedule and the log",
        description: "Count back from the test date to place at least three retrieval sessions per topic (the massed comparison set is the exception), choosing the final gap on purpose. Tally sessions per day against your daily budget and move any overflow later, not earlier. Decide what each session does for each kind of material. If running a comparison, schedule the massed session on the same day as the last spaced session, and make sure the comparison's delayed test falls before your real test or uses items that won't appear on it. Set up a log with columns for date, minutes, cold-start score and notes, and write a minimum session and an if-then backup. This takes about 45 minutes.",
        checks: [
          "Every topic except the massed comparison set has at least three spaced sessions across at least two weeks, and no session falls before the start date",
          "No day exceeds the stated budget",
          "The comparison sets have equal retrieval attempts and the same last practice day",
          "The log, minimum session and backup are written down",
        ],
      },
      {
        id: "run-the-plan",
        title: "Run the plan",
        description: "Run the schedule for at least two to three weeks. A typical plan has 12 to 14 sessions of 10 to 15 minutes each, plus a 5-minute review of the log at the end of each week. Start every session with recall before checking answers, record the cold-start score, and log missed sessions honestly. When you miss one, move it later rather than doubling up. Over the whole plan this takes about 170 minutes.",
        checks: [
          "Every planned session has a log entry, with missed sessions marked as missed",
          "Each entry records a cold-start score taken before any restudy",
          "Every change to the schedule is logged with its reason",
          "No two sessions on the same material were doubled up to catch up",
        ],
      },
      {
        id: "delayed-test",
        title: "Take and mark the delayed test",
        description: "At least 7 days after the last practice session on the material, write down your predicted score, then take the delayed test cold, without restudying, and with both comparison sets mixed together if you ran a comparison. Mark it with the rules you fixed in advance and record each item. This takes about 40 minutes.",
        checks: [
          "A prediction was written down before the test",
          "The test was taken at least 7 days after the last practice, with no restudy beforehand",
          "Results are recorded item by item, with separate percentages for each comparison set",
        ],
      },
      {
        id: "evaluation",
        title: "Write the evaluation",
        description: "Write an evaluation of 600 to 900 words. Report your cold-start trend, your delayed scores and your comparison result. Compare your prediction with your actual score. Say what the results can and cannot show, labelling your conclusions Established, Contested or Unsupported where it helps. Name at least three limits, such as one learner, few items, set difficulty, expectations or extra exposure from the real test, and list at least two concrete changes for next time. This takes about 65 minutes.",
        checks: [
          "All scores are reported, including weak ones",
          "Prediction and actual score are compared",
          "At least three limits are named and explained",
          "At least two concrete changes for next time are listed",
        ],
      },
    ],
    testCases: [
      {
        name: "Schedule check",
        steps: "Recalculate each topic's review days from the test date and your gaps, then tally sessions per day.",
        expected: "Every topic except the massed comparison set has at least three sessions across at least two weeks, none falls before the start date, the final gap matches the plan and no day exceeds the budget.",
      },
      {
        name: "Fair comparison check",
        steps: "For the two comparison sets, compare the number of retrieval attempts per item, the last practice day and the test day.",
        expected: "Retrieval attempts are equal, both sets finish practice on the same day and both are tested together on the same later day.",
      },
      {
        name: "Delayed test independence",
        steps: "Place each delayed test item next to the practice bank and look for repeats.",
        expected: "No delayed test item is identical to a practice question; each tests the same knowledge in a new form.",
      },
      {
        name: "Log completeness",
        steps: "Compare the planned sessions in the schedule with the entries in the log.",
        expected: "Every planned session has an entry, missed sessions are marked, cold-start scores are recorded and every change has a reason.",
      },
      {
        name: "Evaluation honesty",
        steps: "Read the evaluation and look for the scores, the prediction, the limits and the changes.",
        expected: "All scores are reported, the prediction is compared with the result, at least three limits are named and no conclusion claims more than one person's small study can show.",
      },
    ],
    rubric: [
      {
        criterion: "Schedule design",
        levels: {
          excellent: "Counted back from the test with a deliberate final gap; gaps fit the retention interval; every topic except the massed comparison set gets at least three spaced sessions within budget; activities clearly match facts, concepts and skills.",
          proficient: "Spaced sessions for every topic except the massed comparison set, within budget, with a reasonable final gap, but gaps or activities are only partly justified.",
          developing: "Some topics get too few sessions, gaps are minutes or a day apart, the budget is ignored or sessions are rereading rather than retrieval.",
        },
      },
      {
        criterion: "Running and logging the plan",
        levels: {
          excellent: "Complete log with cold-start scores for every session, missed sessions recorded honestly, and sensible adjustments explained, such as moving reviews later.",
          proficient: "Mostly complete log with cold-start scores; a few gaps in notes or adjustments.",
          developing: "Sparse or reconstructed log, missing cold-start scores, or missed sessions hidden or doubled up.",
        },
      },
      {
        criterion: "Measurement",
        levels: {
          excellent: "Delayed test written in advance in new forms, taken cold at least 7 days after practice, marked by fixed rules, recorded per item, with a prediction recorded first.",
          proficient: "Delayed test taken cold after a real delay, but with some overlap with practice items or no recorded prediction.",
          developing: "Test taken straight after practice, after restudy, or using the practice questions.",
        },
      },
      {
        criterion: "Comparison design",
        levels: {
          excellent: "Random split of matched items, equal retrieval attempts, massed session on the same day as the last spaced session and one shared delayed test; or a convincing explanation of why a comparison was not feasible and a sound alternative.",
          proficient: "A comparison with one minor flaw, such as a small difference in practice, that is acknowledged in the evaluation.",
          developing: "Unequal retention intervals or practice, hand-picked sets, or no comparison and no explanation.",
        },
      },
      {
        criterion: "Evaluation and honesty",
        levels: {
          excellent: "Reports all results, compares prediction with outcome, names at least three specific limits, separates what is shown from what is suggested, and proposes concrete changes.",
          proficient: "Reports results and some limits, with mostly appropriate conclusions and at least two changes.",
          developing: "Overclaims from a small result, omits weak scores, or names no real limits.",
        },
      },
    ],
    estimatedMinutes: 380,
    stretch: [
      "Write a small JavaScript program that combines reviewDays and a daily budget to produce your whole multi-subject schedule automatically",
      "Run a second comparison round with new items, to see whether your first result holds",
      "Track your predicted and actual cold-start scores across the plan and describe how your calibration changed",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "Dana has a test on day 30. Her timetable gives three topics an equal number of 20-minute recall sessions. Topic A: days 1, 2 and 3. Topic B: days 5, 14 and 28. Topic C: days 1, 14 and 27.",
        prompt: "Which topic is she most likely to have forgotten by the test, and why?",
        options: [
          "Topic B, because its gaps are unequal and only evenly spaced sessions build lasting memory",
          "Topic C, because its 13-day gaps let her forget too much for the later sessions to help",
          "Topic A, because its sessions are a day apart and then nothing follows for 27 days",
          "None in particular, because each topic gets the same number of sessions of the same length",
        ],
        answer: 2,
        feedback: [
          "Even gaps are not required. Gaps of 9 and 14 days still spread the sessions, and the last one falls two days before the test.",
          "Some forgetting between sessions is expected. Gaps of about two weeks are long for this test, but they cost less than gaps of a single day.",
          "Correct: short gaps followed by a 27-day retention interval leave this topic with the weakest plan.",
          "Equal time does not mean equal retention. How the sessions are spread also matters.",
        ],
        explain: "Read a timetable for two things: the gaps between a topic's sessions, and the time from its last session to the test.",
      },
      {
        type: "single",
        prompt: "According to Cepeda et al. (2008), what happens to the best gap between sessions as the retention interval grows?",
        options: [
          "It shrinks steadily, getting shorter and shorter as the retention interval grows longer",
          "It stays fixed at about one day, whatever the retention interval",
          "It grows in length but shrinks as a proportion of the retention interval",
          "It grows in exact proportion to the retention interval, so doubling one doubles the other",
        ],
        answer: 2,
        feedback: [
          "Longer horizons called for longer gaps, not shorter ones.",
          "There is no single best gap; it depends on the retention interval.",
          "Correct: this is the temporal ridgeline.",
          "As a proportion of the retention interval, the best gap shrank, so no fixed ratio fits.",
        ],
        explain: "The best gap gets longer as the retention interval grows, but by less than a fixed ratio, and too-short gaps cost more than somewhat-too-long ones.",
      },
      {
        type: "multi",
        prompt: "Which statements about why spacing works are accurate? Select all that apply.",
        options: [
          "Study-phase retrieval suggests later sessions work because recalling the earlier one takes effort",
          "Encoding variability suggests keeping every session as similar as possible, so the cues match",
          "The mechanism is contested even though the effect is established",
          "Sleep consolidation is now the agreed explanation for the spacing effect",
        ],
        answers: [0, 2],
        feedback: [
          "Correct: effortful, successful retrieval strengthens memory.",
          "It suggests the opposite: varied contexts give more routes back to a memory.",
          "Correct: the effect and its explanation are separate questions.",
          "Consolidation is one of several competing accounts, and none has clearly won.",
        ],
        explain: "Several overlapping accounts compete; the planning advice does not depend on which one wins.",
      },
      {
        type: "scenario",
        scenario: "Using the course's Leitner rules (five boxes, gaps of 1, 2, 4, 8 and 16 days), a card in box 2 is answered correctly on day 3.",
        prompt: "Where does it go, and when is it next reviewed?",
        options: [
          "Box 3, reviewed on day 5",
          "Box 2, reviewed on day 5",
          "Box 1, reviewed on day 4",
          "Box 3, reviewed on day 7",
        ],
        answer: 3,
        feedback: [
          "Day 5 uses box 2's gap. The gap comes from the new box.",
          "A correct card moves up a box rather than staying put.",
          "Box 1 is for missed cards; this card was answered correctly.",
          "Correct: a correct card moves up one box, and box 3's gap is 4 days, so 3 + 4 = 7.",
        ],
        explain: "Correct answers move a card up one box, and the next review is today plus the new box's gap.",
      },
      {
        type: "single",
        prompt: "Under the course's teaching rules, hard multiplies the previous interval by 1.2, good by 2.5 and easy by 3.5, rounded to whole days. An item with a previous interval of 12 days is rated \"hard\". What is its next interval?",
        options: ["30 days", "42 days", "14 days", "1 day"],
        answer: 2,
        feedback: [
          "30 days is the 'good' result (12 × 2.5).",
          "42 days is the 'easy' result (12 × 3.5).",
          "Correct: 12 × 1.2 = 14.4, which rounds to 14.",
          "1 day is the 'again' result.",
        ],
        explain: "'Hard' multiplies the previous interval by 1.2 and rounds, giving 14 days.",
      },
      {
        type: "scenario",
        scenario: "A flashcard app advertises that its expanding schedule is \"scientifically proven to be the optimal way to remember anything\".",
        prompt: "Which response is most accurate?",
        options: [
          "Spacing is well supported, but whether expanding schedules beat uniform ones is contested, and no algorithm is proven optimal for everyone",
          "Expanding schedules like the app's have been shown to beat uniform ones for long-term retention",
          "Spacing does not work for flashcards at all, only for longer study sessions on whole topics",
          "Any schedule built on the established spacing effect, including this app's, is the best available",
        ],
        answer: 0,
        feedback: [
          "Correct: the app borrows the authority of the spacing effect for a much stronger claim.",
          "The evidence does not show expanding schedules are better: a meta-analysis found no reliable overall difference (Latimier et al., 2021).",
          "Flashcard spacing has good support, for example Kornell (2009).",
          "The spacing effect being established doesn't make any particular schedule optimal.",
        ],
        explain: "Separate the established effect from contested and unsupported claims about particular schedules.",
      },
      {
        type: "single",
        prompt: "A test is on day 16. Working back with gaps [2, 4, 8], which review days do you get?",
        options: ["Days 2, 6 and 14", "Days 2, 4 and 8", "Days 2, 10 and 14", "Days 8, 12 and 14"],
        answer: 2,
        feedback: [
          "Each gap is subtracted from the previous review, not added from day 0.",
          "These are the gaps themselves, not review days counted back from the test.",
          "Correct: 16 − 2 = 14, 14 − 4 = 10, 10 − 8 = 2, listed earliest first.",
          "Each gap is subtracted from the previous review day, not from the test day each time.",
        ],
        explain: "Count back from the test, subtracting each gap from the previous review: 14, 10 and 2.",
      },
      {
        type: "scenario",
        scenario: "A trainee nurse has a three-part week. Monday: she answers 20 drug-name flashcards from memory, then checks them. Wednesday: she rereads her notes on why fluid balance matters. Friday: she copies out last week's worked dose calculations.",
        prompt: "Which session already matches its activity to the material?",
        options: [
          "Wednesday, because rereading the same clear notes each week is the best way to build a concept",
          "Friday, because copying correct worked steps builds a calculation skill while avoiding errors",
          "Monday, because drug names are facts and she tries to recall each one before checking it",
          "Monday, because flashcards suit any material, including concepts and multi-step calculations",
        ],
        answer: 2,
        feedback: [
          "Concepts need explaining and applying from memory, not rereading.",
          "Skills need solving new problems unaided, not copying solutions.",
          "Correct: retrieval with feedback suits facts. The other two sessions need recall, explanation or fresh problems.",
          "Flashcards suit facts, but concepts need explaining and applying, and calculations need fresh problems.",
        ],
        explain: "Facts suit recall practice, concepts need new explain-or-apply questions, and skills need fresh problems solved without the answer in view.",
      },
      {
        type: "multi",
        prompt: "Your daily budget is three sessions. This Wednesday has five, and your plan shows similar clashes in the weeks ahead. Which adjustments fit the course's advice? Select all that apply.",
        options: [
          "Move two of this Wednesday's reviews to Thursday or Friday, shifting those topics' later reviews too",
          "Stagger the start dates of subjects so their busiest weeks don't overlap",
          "Move two reviews to Monday so they are done early",
          "Keep a light day each week as a buffer",
        ],
        answers: [0, 1, 3],
        feedback: [
          "Correct: moving reviews later lengthens gaps slightly, the cheaper error.",
          "Correct: staggering start dates prevents similar clashes in the weeks ahead.",
          "Moving reviews earlier shortens their gaps, the more costly error.",
          "Correct: a light buffer day each week absorbs future overflow and slippage.",
        ],
        explain: "Fix this Wednesday by moving reviews later; prevent future clashes by staggering starts and keeping a buffer day.",
      },
      {
        type: "scenario",
        scenario: "A company runs a one-day customer service course. Satisfaction scores are high, but managers see the same mistakes reappear within two months.",
        prompt: "Which redesign best fits the course?",
        options: [
          "Repeat the full day every two months, so staff go through the whole course again before the mistakes can return",
          "Make the day longer and more engaging, with more activities and discussion, so satisfaction rises further and staff remember what they enjoyed",
          "Shorten the day, add scenario quizzes at one, four and eight weeks, have managers coach staff on real cases, and test retention after a delay",
          "Replace the course with a printed manual that staff can reread at their own pace whenever they like",
        ],
        answer: 2,
        feedback: [
          "Repeating the full day is costly and still massed within each event.",
          "Satisfaction measures reactions on the day, not retention or use.",
          "Correct: it adds spaced retrieval, supports transfer and measures retention rather than reactions.",
          "Rereading a manual is neither spaced retrieval nor support for applying it.",
        ],
        explain: "Spaced follow-ups and support at work address both forgetting and transfer. Using spacing at work is a reasonable extrapolation from the evidence.",
      },
      {
        type: "fill",
        prompt: "A course design that returns to key ideas several times, at greater depth each time, is called a ____ curriculum.",
        accept: ["spiral"],
        explain: "A spiral curriculum builds in revisits, but it only delivers spacing if revisits come at sensible gaps and begin with retrieval.",
      },
      {
        type: "scenario",
        scenario: "Tom's test is on day 30. His cold-start scores for one topic read: day 3, 6 out of 10; day 7, 8 out of 10; day 12, session missed; day 18, 6 out of 10. Reviews are still planned for days 22 and 27.",
        prompt: "Which reading of the log, and next step, is best?",
        options: [
          "The fall shows spacing has failed for this topic, so he should swap both remaining reviews for one long session on day 29",
          "The fall follows a longer gap, so he should check the misses with feedback, keep days 22 and 27, and watch the next score",
          "The missed session has broken the schedule, so he should go back to the start and repeat the original gaps from day 19",
          "The fall follows a longer gap, so he should reread the topic on day 22 instead of testing himself, and keep day 27 for recall",
        ],
        answer: 1,
        feedback: [
          "One lower score after a long gap does not show that spacing failed, and one long session is massed practice.",
          "Correct: a lower cold-start score after a longer gap is expected, and the remaining spaced reviews can recover it.",
          "A missed session lengthens one gap. It does not undo the earlier reviews.",
          "The reading of the log is right, but the step is not: rereading gives up a retrieval session and hides whether the misses have been fixed.",
        ],
        explain: "Read a cold-start score against the gap before it. After a missed session, keep the remaining reviews spaced and keep testing from memory.",
      },
      {
        type: "scenario",
        scenario: "Jo's plan reads: \"Monday to Friday at 7pm, at my desk: ten minutes of self-testing.\" After four weeks, her log shows a session on every evening she got home on time, and none on the seven evenings she worked late.",
        prompt: "Which single change to the plan best fits what the log shows?",
        options: [
          "Add: \"If I work late, then I test myself on five cards on the train home.\"",
          "Add: \"On Saturdays, I make up every session I missed that week in one sitting.\"",
          "Change ten minutes to five, still at her desk at 7pm from Monday to Friday.",
          "Change ten minutes to twenty, so the evenings she does study make up for the rest.",
        ],
        answer: 0,
        feedback: [
          "Correct: the log points to one predictable obstacle, and an if-then backup gives her something to do when it happens.",
          "This bunches the missed reviews into one massed session and leaves the late evenings as they are.",
          "A smaller session helps when the session feels too big. Here she isn't at her desk at 7pm, so a shorter one would be missed too.",
          "Longer sessions on some days don't close the gaps left on the others, and the log shows no problem on those days.",
        ],
        explain: "Look for the pattern in the missed sessions before changing a plan. A miss with one clear trigger calls for a backup for that trigger, not a new plan.",
      },
      {
        type: "order",
        prompt: "Order these signals from least to most informative about long-term retention.",
        items: [
          "How confident you feel at the end of a session",
          "Your score on a quiz at the end of the session",
          "Your cold-start score at the start of the next session, days later",
          "Your score on a delayed test with new questions, a week or more after practice",
        ],
        explain: "Feelings reflect fluency. End-of-session scores reflect current access. Cold-start scores after a gap reflect retention. A delayed test with new questions is the best measure of durable, usable knowledge.",
      },
      {
        type: "scenario",
        scenario: "Nia splits 32 matched terms at random. Set A gets one massed session on day 9; Set B gets sessions on days 1, 5 and 9, with equal retrievals. At the end of day 9 she scores 15 of 16 on A and 13 of 16 on B. On day 20 she scores 7 on A and 11 on B.",
        prompt: "Which conclusion does her log support?",
        options: [
          "She learned more from the massed session, on the day 9 scores, though one small self-test is limited evidence",
          "Spacing is now proven to suit her for every kind of material, since Set B finished well ahead on day 20",
          "The two schedules cannot be compared, because the sets did not reach the same score at the end of day 9",
          "She recalled more of the spaced set after the delay, though one small self-test is limited evidence",
        ],
        answer: 3,
        feedback: [
          "The caution is right, but it rests on the wrong score. An end-of-session score shows what is accessible then, not what lasts.",
          "One person and one kind of material cannot show what works for all material.",
          "The sets need equal practice and timing, not equal scores. The delayed scores are the comparison.",
          "Correct: the delayed test answers the retention question, and the claim stays within what one small study can show.",
        ],
        explain: "Compare schedules on the delayed test, not on end-of-session scores, and keep the conclusion as small as the evidence.",
      },
    ],
  },
};
