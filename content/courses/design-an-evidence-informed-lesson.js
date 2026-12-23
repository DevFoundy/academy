export default {
  id: "design-an-evidence-informed-lesson",
  version: 1,
  status: "published",
  title: "Design an Evidence-Informed Lesson",
  subtitle: "Plan, teach and evaluate one lesson using the best evidence you have",
  summary: "The capstone of the Learning Science track: design one lesson from learner analysis to evaluation, justify every choice with labelled evidence, teach it to real learners and find out what they actually learned.",
  description: `Knowing that retrieval practice works or that feedback can backfire is not the same as designing a lesson that uses those ideas well. This course turns the findings from the whole Learning Science track into one practical process: work out what your learners already know, decide what they should learn and how you will see it, explain clearly, check understanding, build practice and retrieval, give useful feedback, and design for every learner in the room.

You will also learn to treat evidence honestly. Module 1 separates evidence-informed practice from slogans, and shows you how to weigh research, local data, practitioner knowledge and learner voice. Every teaching lesson labels its claims as **Established**, **Contested** or **Unsupported**, and you will write your own evidence rationale with the same labels.

The second half of the course is about doing it for real. You will write a lesson plan, rehearse it, teach it, collect evidence while you teach, run a delayed check several days later and analyse the results, including a short JavaScript exercise on learning gains. You will finish by reviewing a lesson design against a rubric and planning your next iteration.

The capstone asks you to design, teach and evaluate one evidence-informed lesson with at least one real learner. It is the culminating project of the track.`,
  school: "education",
  code: "DFA-0760",
  track: "Learning Science",
  level: "advanced",
  audience: "Teachers, trainers, tutors and learning designers who have met the core ideas of learning science and want to apply them to a real lesson and evaluate the result honestly.",
  updated: "2026-12",
  tags: [
    "learning science",
    "lesson design",
    "evidence-informed practice",
    "instructional design",
    "success criteria",
    "constructive alignment",
    "cognitive load",
    "worked examples",
    "retrieval practice",
    "feedback",
    "inclusive design",
    "lesson study",
    "evaluation",
    "capstone",
  ],
  skills: [
    "Distinguish evidence-informed practice from weak claims and neuromyths",
    "Analyse learners' prior knowledge with a short diagnostic",
    "Write aligned objectives, success criteria and assessment tasks",
    "Design explanations, worked examples and checks for understanding that respect cognitive load",
    "Plan retrieval, spaced review, guided practice and transfer tasks within a lesson sequence",
    "Plan feedback, motivation support and accessible materials for a whole group",
    "Collect and analyse immediate and delayed evidence of learning",
    "Write an evidence rationale with honest strength labels",
  ],
  objectives: [
    "Evaluate claims about teaching and learning by checking their source, mechanism and strength, and label them as established, contested or unsupported",
    "Diagnose what a specific learner or group already knows, using a short diagnostic and other sources of evidence",
    "Design a lesson whose objectives, success criteria, activities and assessment are aligned",
    "Plan explanations, worked examples, checks for understanding, practice, retrieval and feedback using findings from cognitive science",
    "Plan for motivation, inclusion and accessibility without relying on myths such as learning styles",
    "Calculate individual and mean learning gains, and the share of learners who met a success criterion, from immediate and delayed checks",
    "Evaluate a taught lesson honestly, distinguishing performance during the lesson from durable learning, and plan the next iteration",
  ],
  prerequisites: {
    courses: ["designing-practice-activities", "feedback-that-improves-learning"],
    knowledge: [
      "Access to at least one learner or a small group you can teach; volunteers such as friends, family members or colleagues count",
      "Optional: basic JavaScript reading and writing (variables, arrays, loops, functions) for one optional code exercise",
    ],
  },
  resources: [
    {
      title: "Rosenshine (2012), Principles of Instruction",
      url: "https://www.aft.org/sites/default/files/periodicals/Rosenshine.pdf",
      note: "A short, readable synthesis of ten research-based principles that maps closely onto a single lesson",
    },
    {
      title: "Pashler et al. (2007), IES Practice Guide: Organizing Instruction and Study to Improve Student Learning",
      url: "https://ies.ed.gov/ncee/wwc/PracticeGuide/1",
      note: "Seven classroom recommendations, each rated by the strength of its evidence: a model for labelling your own claims",
    },
    {
      title: "Hattie & Timperley (2007), The power of feedback",
      url: "https://doi.org/10.3102/003465430298487",
      note: "The three feedback questions and four levels you will use to plan feedback in your lesson",
    },
    {
      title: "Bjork, Dunlosky & Kornell (2013), Self-regulated learning: beliefs, techniques, and illusions",
      url: "https://doi.org/10.1146/annurev-psych-113011-143823",
      note: "Explains why performance during learning is a poor guide to durable learning, the key idea behind your delayed check",
    },
    {
      title: "EEF Teaching and Learning Toolkit",
      url: "https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit",
      note: "A practical evidence summary with cost, impact and evidence-strength ratings, best read alongside Simpson (2017)",
    },
    {
      title: "Simpson (2017), The misdirection of public policy: comparing and combining standardised effect sizes",
      url: "https://doi.org/10.1080/02680939.2017.1280183",
      note: "Why average effect sizes from different studies cannot simply be ranked, and why that matters for your rationale",
    },
    {
      title: "W3C WAI, Introduction to web accessibility",
      url: "https://www.w3.org/WAI/fundamentals/accessibility-intro/",
      note: "A clear starting point for making digital lesson materials usable by everyone",
    },
  ],
  glossary: [
    {
      term: "Evidence-informed practice",
      definition: "Making teaching decisions by combining the best available research with knowledge of your learners, subject and setting, then checking the result.",
    },
    {
      term: "Professional judgement",
      definition: "The skill of deciding whether, how and how much a research finding applies to a particular group of learners and context.",
    },
    {
      term: "Mechanism",
      definition: "The reason a strategy works, such as retrieval strengthening memory; knowing it tells you which features of the strategy matter.",
    },
    {
      term: "Neuromyth",
      definition: "A widely held but unsupported belief about the brain and learning, such as the idea that matching teaching to learning styles improves learning.",
    },
    {
      term: "Diagnostic assessment",
      definition: "A short check, usually before teaching, designed to reveal what learners already know and which misconceptions they hold.",
    },
    {
      term: "Learning objective",
      definition: "A statement of what learners should be able to do after the lesson, written with an observable verb.",
    },
    {
      term: "Success criteria",
      definition: "The specific features of good work that show an objective has been met, written so that learners can use them to judge their own work.",
    },
    {
      term: "Constructive alignment",
      definition: "Designing objectives, learning activities and assessment so that each one targets the same intended learning.",
    },
    {
      term: "Element interactivity",
      definition: "The number of elements a learner must hold and process together; high element interactivity makes material hard for novices.",
    },
    {
      term: "Worked example",
      definition: "A step-by-step demonstration of how to solve a problem or complete a task, studied before or alongside practice.",
    },
    {
      term: "Hinge question",
      definition: "A quick diagnostic question asked at a key point in a lesson, whose answers tell you whether the group is ready to move on.",
    },
    {
      term: "Retrieval practice",
      definition: "Deliberately recalling information from memory, for example in a short quiz, to strengthen learning.",
    },
    {
      term: "Spaced review",
      definition: "Returning to earlier material after gaps of days or weeks, rather than only practising it in one block.",
    },
    {
      term: "Scaffolding",
      definition: "Temporary support, such as prompts or partial solutions, that is reduced as learners become more capable.",
    },
    {
      term: "Transfer",
      definition: "Using what was learned in a new situation that differs from the one in which it was learned.",
    },
    {
      term: "Formative feedback",
      definition: "Information about the gap between current and desired performance that a learner can use to close that gap.",
    },
    {
      term: "Autonomy support",
      definition: "Teaching moves that give learners meaningful choice, explain the reasons for tasks and acknowledge their perspective.",
    },
    {
      term: "Universal Design for Learning (UDL)",
      definition: "A design framework that plans for learner variability from the start, for example through multiple means of representation; its evidence base is still developing.",
    },
    {
      term: "Lesson study",
      definition: "A collaborative cycle in which teachers plan a lesson together, observe it being taught with a focus on learners, and refine it.",
    },
    {
      term: "Learning gain",
      definition: "The change in a learner's score from a check before teaching to a check after it.",
    },
  ],
  modules: [
    {
      id: "evidence-informed-practice",
      title: "Evidence-informed practice",
      summary: "What it means to use evidence well, where evidence comes from, and how to spot weak claims and neuromyths before they reach your lesson.",
      lessons: [
        {
          id: "evidence-informed-not-evidence-based",
          title: "Evidence-informed, not evidence-based",
          objectives: [
            "Explain the difference between evidence-informed and recipe-style evidence-based practice",
            "Explain why average effects from evidence summaries need professional judgement",
            "Use the mechanism behind a finding to decide how to adapt it",
          ],
          body: `Imagine two teachers who read the same summary: retrieval practice helps learning. The first adds a twenty-question quiz to every lesson, including for a group of anxious adults who have never met the material. The second asks what the studies actually tested, who the learners were and what her own group needs. She starts with three low-stakes questions on content the group has already learned. Both say they use evidence. Only one is using it well.

## Evidence-based or evidence-informed?

The phrase **evidence-based** suggests a recipe: research has found the method that works, so you apply it. In teaching that picture rarely fits. Studies test particular methods with particular learners, materials and measures, and your lesson differs on all of them.

An **evidence-informed** approach treats research as a strong input to your decisions, not a replacement for them. You combine it with what you know about your learners, your subject and your setting. Then you check whether it worked. This is not a softer standard: you must understand *why* a strategy works before you can tell whether it applies to your learners. The [Wikipedia article on evidence-based education](https://en.wikipedia.org/wiki/Evidence-based_education) gives a broad orientation to the debate.

## Why averages need judgement

Evidence summaries such as the [EEF Teaching and Learning Toolkit](https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit) give each approach an estimated average impact, a cost and a rating for the strength of its evidence. They are useful starting points. But an average hides a spread.

Simpson (2017) argues that standardised effect sizes from different samples, measures and designs cannot be compared directly, so ranking approaches by their average effect can mislead. Kraft (2020) adds that you should weigh cost, scalability and the type of outcome alongside the size of an effect. Lortie-Forgues and Inglis (2019) found that many large, rigorous trials produced small effects with wide uncertainty, so they could not tell whether the interventions worked.

Research still tells you what tends to happen, and often why. **Professional judgement** is the skill of deciding whether, how and how much a finding applies to the people in front of you.

## Ask about the mechanism

The most useful question to ask of any finding is: *what is the mechanism?* Retrieval practice works largely because pulling information from memory strengthens it and shows learners what they do not yet know. Once you know that, you can see that a quiz on material that was never learned gives little to retrieve. The mechanism tells you which features to keep and which you can safely adapt.

## Worked example

Priya runs a monthly workshop that teaches volunteers to use a food bank's stock spreadsheet. She wants to use worked examples. Her decision process looks like this:

1. **What does the research say?** Studying worked examples can lead to better transfer than solving conventional problems (Paas, 1992). But guidance that helps novices can become redundant for people who already know the material: the expertise reversal effect (Kalyuga et al., 2003).
2. **Who are my learners?** A quick question at sign-up shows that six volunteers have never written a formula and two maintain spreadsheets at work.
3. **What is the mechanism?** Worked examples spare novices a slow, trial-and-error search, so their working memory can go on understanding the steps.
4. **Decision.** She models two worked examples for everyone. Then the experienced pair start a fresh problem while the others complete a partly worked example.
5. **Check.** At the end, everyone writes one new formula without help, so she can see whether her decision worked.

Her plan is not "what research says". It is research, interpreted through knowledge of her learners, with a check built in.

## Real-world applications

- **School department:** A team reads a toolkit entry on feedback, pilots one change with two classes and compares pupils' revised work before deciding whether to adopt it more widely.
- **Workplace training:** A learning and development lead asks what was measured, with whom and over what period before accepting a vendor's claim that a course is "evidence-based".

## Common misconceptions

- **"Evidence-informed means I can pick whatever evidence suits me."** It means applying the best available evidence carefully, including evidence that challenges your habits, and checking the result.
- **"If a strategy has a large average effect, it will work in my class."** An average describes many studies, not your setting. The mechanism and your context decide whether it carries over.

## How strong is the evidence?

- **Established**: Average effects in evidence summaries hide wide variation between studies, samples and measures (Simpson, 2017; Kraft, 2020).
- **Established**: Many large, rigorous education trials produce small or uncertain effects, which is why a single "proven" label rarely settles a decision (Lortie-Forgues & Inglis, 2019).
- **Contested**: Whether teaching can ever be evidence-based in the strict sense of following proven recipes. People disagree about how far findings generalise across settings.
- **Unsupported**: The idea that ranking strategies by average effect size reliably tells you which one will work best in your lesson.`,
          keyTerms: [
            {
              term: "Evidence-informed practice",
              definition: "Combining the best available research with knowledge of your learners and setting, then checking the result.",
            },
            {
              term: "Professional judgement",
              definition: "Deciding whether, how and how much a finding applies to a particular group and context.",
            },
            {
              term: "Mechanism",
              definition: "The reason a strategy works; it tells you which features of the strategy matter.",
            },
          ],
          exercise: {
            type: "classify",
            title: "What can research tell you?",
            prompt: "A trainer is planning a session on safe lifting for new warehouse staff. Sort each question by whether research findings can largely answer it, or whether it mainly needs the trainer's professional judgement and local knowledge.",
            categories: ["Research can largely answer this", "Needs professional judgement"],
            items: [
              {
                text: "Does spacing practice across sessions tend to improve long-term retention?",
                category: "Research can largely answer this",
              },
              {
                text: "Do these particular staff already know the basic lifting rules from previous jobs?",
                category: "Needs professional judgement",
              },
              {
                text: "Do worked examples tend to help novices more than unguided problem solving?",
                category: "Research can largely answer this",
              },
              {
                text: "Is ten minutes at the start of a shift a realistic slot for a retrieval quiz on this site?",
                category: "Needs professional judgement",
              },
              {
                text: "Does feedback that focuses on the task tend to work better than feedback about the person?",
                category: "Research can largely answer this",
              },
              {
                text: "Which two staff would be embarrassed to demonstrate in front of the group?",
                category: "Needs professional judgement",
              },
            ],
            explain: "Research is good at general patterns and their mechanisms: spacing, worked examples and task-focused feedback. It cannot tell you what these particular learners know, what fits this site's routine or how individuals will feel. An evidence-informed plan needs both kinds of answer.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A head of department reads that one approach has the highest average impact in an evidence summary. She proposes that every teacher adopt it next term, replacing whatever they currently do.",
              prompt: "What is the strongest evidence-informed response?",
              options: [
                "Reject it, because evidence summaries are averages across many settings and so tell you nothing about your own school",
                "Adopt it immediately, because the highest average impact in the summary means it is the best approach for every class",
                "Let each teacher decide based on whether they like the approach, since all published evidence is equally uncertain",
                "Check its mechanism, fit and cost, then pilot it with a learning check, since effects vary by setting",
              ],
              answer: 3,
              feedback: [
                "Averages are useful starting points. The problem is treating them as guarantees, not using them at all.",
                "Averages from different studies can't be ranked this simply (Simpson, 2017), and the effect varies by setting.",
                "Evidence differs in strength. Preference alone is not judgement; judgement weighs the evidence.",
                "Correct: an average is a starting point. Mechanism, context, cost and a local check turn it into a sound decision.",
              ],
              explain: "Evidence-informed practice uses summaries to shortlist options, then applies judgement about mechanism and context and checks the result locally.",
            },
            {
              type: "single",
              prompt: "A tutor knows that retrieval practice works partly because recalling information strengthens it. Which adaptation would most likely undermine that mechanism?",
              options: [
                "Moving the quiz from the end of the lesson to the start of the next one",
                "Changing the quiz from written answers to mini-whiteboards",
                "Quizzing learners on untaught material, with no feedback or follow-up",
                "Asking three questions instead of ten, so the quiz takes less of the lesson",
              ],
              answer: 2,
              feedback: [
                "This adds a delay, which keeps retrieval effortful. It does not remove recall.",
                "The format changes, but learners still recall answers from memory.",
                "Correct: with nothing learned, there is little to retrieve. Without feedback or a follow-up explanation, the attempt also does little to build the missing knowledge.",
                "Fewer questions still require recall. The number is a practical choice, not the mechanism.",
              ],
              explain: "Knowing the mechanism lets you separate surface features (format, length, timing) from the feature that matters: effortful recall of something learners have met.",
            },
          ],
          takeaways: [
            "Evidence-informed practice combines research with knowledge of your learners and setting, then checks the result.",
            "Average effects in evidence summaries hide wide variation, so they are starting points rather than guarantees.",
            "Asking what the mechanism is tells you which features of a strategy to keep and which you can adapt.",
          ],
        },
        {
          id: "sources-of-evidence",
          title: "Sources of evidence",
          objectives: [
            "Describe four sources of evidence for lesson design and what each is good for",
            "Evaluate the quality of research evidence using features such as sample size, measures and replication",
            "Explain why learner voice is valuable evidence about experience but weak evidence about what helped learning",
          ],
          body: `Imagine Tom, who teaches a small evening numeracy class for adults. He has a lesson on comparing fractions next week. He has a stack of research summaries, his own notes from last year, a colleague with twenty years of experience and six learners with opinions. All of these are evidence. They are evidence of different things.

## Four sources

| Source | What it is good for | Watch out for |
|---|---|---|
| Research | General patterns and the mechanisms behind them | Different learners, materials and measures from yours |
| Local data | What *your* learners know and can do right now | Small numbers, noisy scores, checks that miss the real goal |
| Practitioner knowledge | What is feasible, typical errors, how long things take | Memorable cases, habits mistaken for evidence |
| Learner voice | What the lesson was like: confusion, barriers, anxiety | Learners' judgements of what helped them learn |

No single source is enough. Research without local data cannot tell you where your learners start. Local data without research cannot tell you what to do about it.

## Weighing research quality

Not all research is equally trustworthy. Cheung and Slavin (2016) found that published articles, small samples, researcher-made measures and quasi-experimental designs were all associated with larger reported effects. So an impressive result from a tiny study with a test written by the developers deserves caution. When the Open Science Collaboration (2015) repeated 100 published psychology studies, the replications produced weaker effects on average.

You can protect yourself by starting from syntheses rather than single studies. Dunlosky et al. (2013) rated ten study techniques by the evidence for them. The IES practice guide by Pashler et al. (2007) rates each of its seven recommendations by strength of evidence, and the What Works Clearinghouse publishes reviews with explicit standards. These do the first round of weighing for you.

## Learner voice, honestly

Learner voice is essential evidence about experience. Learners can tell you that instructions were unclear, that a video had no captions or that they felt exposed when asked to answer aloud. You cannot get that information anywhere else.

It is much weaker evidence about which methods helped them learn. Kornell (2009) found that spacing a flashcard stack beat massing it for most participants, yet most of them believed massing had worked better. Bjork, Dunlosky and Kornell (2013) review many cases in which learners mistake the ease of studying for learning. So ask learners about their experience, and measure their learning separately.

## Practitioner knowledge

Experienced colleagues know which errors learners make, how long tasks really take and what goes wrong with equipment. Treat that as data, but ask what it rests on. "This always works" may mean "I remember the times it worked".

## Worked example

Tom gathers evidence for his fractions lesson:

1. **Research.** Retrieval practice and worked examples are well supported. Combining words with pictures can help (Clark & Paivio, 1991).
2. **Local data.** A five-question diagnostic shows that four of his six learners judge 1/8 to be larger than 1/6, because 8 is larger than 6. This is fictional data for illustration, but it is a common pattern.
3. **Practitioner knowledge.** His colleague says number lines work better than pizza diagrams for comparing fractions, and warns that adult learners often hide confusion.
4. **Learner voice.** Last term, learners said they hated being put on the spot.

**Decision.** Tom builds the explanation around number lines paired with the written fractions. He targets the denominator misconception directly with a worked example. He uses mini-whiteboards so that everyone answers at once and nobody is singled out. He will check learning with new items at the end and again next week, rather than asking learners whether it helped.

Each source shaped a different part of the plan. Where they agree, Tom can be more confident. Where they disagree, he looks closer.

## Real-world applications

- **Online course:** A designer reads completion data (local), forum posts (learner voice) and a review of multimedia design (research) before rewriting a module.
- **Corporate training:** A trainer asks the team leader which mistakes new starters actually make (practitioner knowledge) before choosing worked examples.

## Common misconceptions

- **"Research is the only real evidence."** Research cannot tell you what your learners know today. Local data and learner voice fill that gap.
- **"Learners know best what helps them learn."** Learners are the best source on their experience, but their judgements of what helped are often wrong.
- **"A published study proves a method works."** One study is one data point. Look for syntheses, larger samples and independent measures.

## How strong is the evidence?

- **Established**: Learners often misjudge which study methods help them most, for example preferring massed over spaced practice (Kornell, 2009; Bjork et al., 2013).
- **Established**: Small samples and researcher-made measures are associated with larger reported effects (Cheung & Slavin, 2016).
- **Contested**: How far replication problems apply to any particular education finding. Replications in psychology were weaker on average (Open Science Collaboration, 2015), but each finding needs checking on its own record.
- **Unsupported**: Choosing teaching methods mainly on the basis of learners' ratings of how much they think they learned.`,
          keyTerms: [
            {
              term: "Local data",
              definition: "Evidence about your own learners, such as diagnostic results, work samples and attendance.",
            },
            {
              term: "Learner voice",
              definition: "Learners' own accounts of their experience of a lesson or course.",
            },
            {
              term: "Synthesis",
              definition: "A review that combines many studies, often rating the strength of the evidence, such as a meta-analysis or practice guide.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the question to the best source",
            prompt: "Match each planning question to the source of evidence best placed to answer it.",
            pairs: [
              [
                "Does interleaving practice tend to help learners tell similar problem types apart?",
                "Research",
              ],
              [
                "Which of my learners can already convert between fractions and decimals?",
                "Local data",
              ],
              [
                "How long does this practical activity usually take with beginners?",
                "Practitioner knowledge",
              ],
              [
                "Were the instructions for the group task clear to the people doing it?",
                "Learner voice",
              ],
            ],
            explain: "Research answers general questions about mechanisms. Local data shows where your learners are now. Colleagues know what is feasible. Learners are the best source on their own experience, though not on what helped them learn.",
          },
          check: [
            {
              type: "scenario",
              scenario: "After a lesson, a trainer gives a feedback form. Most learners rate the rereading activity as 'very helpful' and the low-stakes quiz as 'stressful and less helpful'. The trainer considers dropping the quiz.",
              prompt: "What does the evidence suggest the trainer should do?",
              options: [
                "Ignore the ratings completely, because learner voice is never valid evidence about any part of a lesson",
                "Drop the quiz, because learners are the best judges of which activities actually helped them learn",
                "Replace the quiz with more rereading, because both activities cover the same content and rereading is less stressful",
                "Keep the quiz but ease its stress, since ratings show experience, not learning; check with a delayed test",
              ],
              answer: 3,
              feedback: [
                "Learner voice is strong evidence about experience. Here it tells you the quiz needs to feel lower-stakes.",
                "Learners often misjudge what helps; fluent rereading feels effective even when it isn't (Bjork et al., 2013).",
                "Rereading is rated low utility by Dunlosky et al. (2013); covering the same content isn't the same as practising recall.",
                "Correct: the ratings show the quiz felt stressful, which is worth acting on. Whether it helped learning needs a separate, delayed measure.",
              ],
              explain: "Separate the two questions: what was the experience like (ask learners) and what did they learn (measure it, ideally after a delay).",
            },
            {
              type: "single",
              prompt: "A vendor reports a very large effect for its maths app, from a four-week study with 30 pupils, using a test the vendor wrote. Which response is best supported by research on study features?",
              options: [
                "Accept it, because an effect that large is very unlikely to have arisen by chance in a study of 30 pupils",
                "Be cautious, as small samples and developer-made tests are linked to inflated effects",
                "Reject it outright, because any study funded by the company selling the product must be false",
                "Accept it if the pupils enjoyed the app, since enjoyment drives the effort that produces gains",
              ],
              answer: 1,
              feedback: [
                "Large effects are exactly what small studies with tailored tests tend to report.",
                "Correct: Cheung and Slavin (2016) linked each of these features to larger reported effects.",
                "Funding is worth noting, but the study's features are a better guide than a blanket rule.",
                "Enjoyment is evidence about experience, not about learning gains.",
              ],
              explain: "Methodological features predict effect size. Look for larger studies with independent measures before trusting a large effect.",
            },
          ],
          takeaways: [
            "Research, local data, practitioner knowledge and learner voice each answer different questions.",
            "Prefer syntheses and well-designed studies; small studies with developer-made tests tend to report inflated effects.",
            "Use learner voice for experience and barriers, and measure learning separately.",
          ],
        },
        {
          id: "spotting-weak-claims-and-neuromyths",
          title: "Spotting weak claims and neuromyths",
          objectives: [
            "Identify warning signs of weak claims about learning",
            "Explain why learning styles, the learning pyramid and 'brain-based' labels are not a sound basis for lesson design",
            "Distinguish multiple representations from the learning styles myth",
          ],
          body: `Imagine a training flyer that lands on your desk. It promises a "brain-based" programme that diagnoses each learner's style as visual, auditory or kinaesthetic and matches activities to it. It shows a pyramid with a retention percentage for each teaching method, and quotes three delighted customers. It sounds scientific. Almost none of it is.

## Warning signs of a weak claim

Use this checklist whenever a claim reaches your lesson planning:

- **No traceable source.** "Research shows" with no study you can find.
- **Suspiciously neat numbers.** Round percentages that nobody can trace to a real study.
- **Brain language doing the persuading.** Words like "neuro" and "brain-based" attached to ordinary advice.
- **One size fits all.** Large benefits for every learner, in every subject.
- **The wrong outcome.** Evidence based on satisfaction, or on improvement at the trained task only.
- **Testimonials instead of tests.** Stories from happy users, with no comparison group.

None of these signs proves a claim false, but each one shifts the burden onto the claimant to show the evidence.

## Learning styles

Many people believe that learners have a preferred style and learn better when teaching matches it. This is called the *meshing hypothesis*. Pashler, McDaniel, Rohrer and Bjork (2008) found no adequate evidence for it. Few studies used a design that could test it, and those that did contradicted it. The [APA's summary of learning styles](https://www.apa.org/ed/governance/bea/learning-styles) explains why in plain language.

People do have preferences. The unsupported part is the claim that matching teaching to them improves learning. The harm is practical: time spent diagnosing styles, and learners labelled "kinaesthetic" who come to believe they cannot learn from reading.

## Multiple representations are different

Rejecting learning styles does not mean rejecting pictures. Dual coding theory proposes that verbal and visual representations can support each other (Clark & Paivio, 1991). The IES practice guide recommends combining graphics with words (Pashler et al., 2007). The crucial difference is that you choose the representation to suit the *content* and give it to *everyone*. A diagram of the heart helps all learners understand blood flow. It does not help only "visual learners".

## The learning pyramid

The "learning pyramid", sometimes called the cone of learning, claims that people retain a fixed percentage of what they read, hear, see or teach. These percentages have no traceable research behind them, which is why this course does not repeat them. Retention depends on what you learn, how and when you are tested, and what you do while learning. The [Wikipedia article on the learning pyramid](https://en.wikipedia.org/wiki/Learning_pyramid) traces the history.

## "Brain-based" labels and brain training

Brain imagery and neuroscience terms can make ordinary advice look more authoritative. A label is not evidence. Ask what was tested, with whom and on what outcome. The [Wikipedia article on neuromyths](https://en.wikipedia.org/wiki/Neuromyth) lists common examples, including the claim that we use only 10% of our brains, which has no support.

Brain-training products are a related case. Simons et al. (2016) found that brain training improves performance on the trained tasks, with less evidence for near transfer and little for far transfer to everyday thinking. Sala and Gobet (2017) reached a similar conclusion for chess, music and working-memory training.

## Worked example

Amara, a training coordinator, applies the checklist to the flyer:

1. **Source?** The flyer cites "neuroscience" but no studies. Warning sign.
2. **Learning styles?** Matching activities to visual, auditory or kinaesthetic labels is the meshing hypothesis, which Pashler et al. (2008) found unsupported.
3. **Pyramid?** Untraceable retention percentages. Warning sign.
4. **Outcomes?** Testimonials mention enjoyment and confidence, not tested learning.
5. **Anything usable?** The flyer also recommends short quizzes at the start of sessions. That idea has strong support from retrieval practice research (Agarwal et al., 2021), so Amara keeps it, credited to the real evidence.

She declines the programme and adds retrieval starters to her existing sessions.

## Real-world applications

- **Teacher training:** Trainees sort a list of popular claims into established, contested and unsupported before planning their first lessons.
- **Procurement:** A college requires suppliers to name the studies behind any "evidence-based" claim and to say what outcome was measured.

## Common misconceptions

- **"If a claim mentions the brain, it must be scientific."** Neuroscience language can be attached to anything. Look for the test, not the vocabulary.
- **"Learners clearly have preferences, so styles must matter."** Preferences are real. The evidence that matching teaching to them improves learning is missing.
- **"Myths are harmless."** They cost planning time and can limit what learners believe they can do.

## How strong is the evidence?

- **Unsupported**: Matching teaching to a learner's preferred style improves learning (Pashler et al., 2008).
- **Unsupported**: The learning pyramid's fixed retention percentages for each teaching method.
- **Unsupported**: We only use 10% of our brains.
- **Established**: Brain training improves the trained tasks, with little evidence of far transfer to everyday cognition (Simons et al., 2016).
- **Established**: Combining well-chosen words and pictures can support understanding for learners in general (Clark & Paivio, 1991; Pashler et al., 2007).`,
          keyTerms: [
            {
              term: "Neuromyth",
              definition: "A widely held but unsupported belief about the brain and learning.",
            },
            {
              term: "Meshing hypothesis",
              definition: "The claim that matching instruction to a learner's preferred style improves learning; it lacks adequate evidence.",
            },
            {
              term: "Dual coding",
              definition: "Representing information in both words and images so that each can support the other.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Sort the claims",
            prompt: "Classify each claim using the labels from this course and the evidence summarised in this lesson and the rest of the track.",
            categories: ["Established", "Contested", "Unsupported"],
            items: [
              {
                text: "Teaching to a learner's preferred learning style improves how much they learn",
                category: "Unsupported",
              },
              {
                text: "Practice testing improves long-term retention compared with restudying",
                category: "Established",
              },
              {
                text: "People retain a fixed percentage of what they read, hear and teach others, as shown in the learning pyramid",
                category: "Unsupported",
              },
              {
                text: "Spacing study sessions improves long-term retention compared with massing them",
                category: "Established",
              },
              {
                text: "Expanding review intervals produce better long-term retention than equally spaced ones",
                category: "Contested",
              },
              {
                text: "Brain-training games raise general intelligence",
                category: "Unsupported",
              },
              {
                text: "People use only 10% of their brains",
                category: "Unsupported",
              },
            ],
            explain: "Retrieval and spacing have strong, repeated support. Expanding schedules have mixed evidence (Karpicke & Roediger, 2007). Learning styles, the learning pyramid, the idea that we use only 10% of our brains and general benefits from brain training lack support.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A colleague says: 'I've stopped using diagrams, because learning styles are a myth and only visual learners benefit from pictures.'",
              prompt: "What is the best response?",
              options: [
                "Diagrams are always better than text for every learner, so every slide should be redesigned as a picture",
                "They are right: rejecting learning styles means presenting content in words only, for everyone",
                "Keep them: the myth is matching teaching to styles; diagrams paired with words can help all learners",
                "They should keep diagrams but give them only to learners who say they prefer visual material",
              ],
              answer: 2,
              feedback: [
                "The right representation depends on the content. Pictures are not always better, and irrelevant images can distract.",
                "This throws away a well-supported practice along with the myth.",
                "Correct: dual coding and multiple representations are about the content and apply to everyone. The myth is the meshing claim.",
                "This is the meshing hypothesis again, which lacks evidence.",
              ],
              explain: "Separate the unsupported claim (matching to styles) from the supported practice (combining words and pictures where the content benefits).",
            },
            {
              type: "multi",
              prompt: "A product brochure makes several claims. Which are warning signs that the claim may be weak? Select all that apply.",
              options: [
                "It describes the method as 'brain-based' but cites no tests of learning",
                "It quotes retention percentages for each teaching method with no study named",
                "It reports a randomised trial with an independent, standardised test and a comparison group",
                "Its evidence is a set of customer testimonials about how much learners enjoyed it",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Yes: brain language is doing the persuading here, not evidence.",
                "Yes: untraceable, neat percentages are a classic warning sign.",
                "No: this is a strength. It still needs reading critically, but it is the kind of evidence you want.",
                "Yes: enjoyment is not evidence of learning, and testimonials have no comparison.",
              ],
              explain: "Weak claims rely on untraceable numbers, impressive vocabulary and satisfaction. Strong claims point to tests of learning with comparisons.",
            },
          ],
          takeaways: [
            "Check for a traceable source, the outcome measured and a comparison before trusting a claim about learning.",
            "Learning styles, learning-pyramid percentages and the 10% brain claim are unsupported.",
            "Multiple representations help because of the content, not because they match a learner's style.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A school leader reads that an approach has a high average impact in an evidence summary. A Year 7 teacher, a sixth-form teacher and a teacher of adult ESOL classes each wonder whether it applies to them.",
            prompt: "Which question best captures evidence-informed thinking?",
            options: [
              "Has a teacher I know tried it in a class like mine and seen good results there?",
              "What is its mechanism, and does it fit my learners, subject and setting?",
              "Was the average effect large enough to justify adopting it in every class?",
              "Do my learners say they would enjoy it and would like to try it next term?",
            ],
            answer: 1,
            feedback: [
              "A colleague's experience is one source of evidence, but on its own it is open to memorable-case bias.",
              "Correct: the mechanism and the fit with context decide whether the average carries over.",
              "An average across many studies does not guarantee the same effect in each setting.",
              "Learner voice is useful about experience, but it doesn't tell you whether the approach will improve learning.",
            ],
            explain: "Evidence-informed practice asks why a strategy works and whether those reasons hold in your context.",
          },
          {
            type: "multi",
            prompt: "Which study features did Cheung and Slavin (2016) associate with larger reported effect sizes? Select all that apply.",
            options: [
              "Researcher-made measures",
              "Small samples",
              "Unpublished reports",
              "Independent standardised tests",
              "Quasi-experimental designs",
            ],
            answers: [0, 1, 4],
            feedback: [
              "Yes: measures written by the researchers tended to show larger effects.",
              "Yes: small samples were associated with larger effects.",
              "No: published articles showed larger effects than unpublished documents.",
              "No: independent standardised tests tend to show smaller effects.",
              "Yes: quasi-experiments were associated with larger effects than randomised designs.",
            ],
            explain: "Small, quasi-experimental studies with tailored measures tend to report bigger effects, so treat such results with caution.",
          },
          {
            type: "single",
            prompt: "Which statement about learner voice is best supported by the research in this module?",
            options: [
              "It is strong evidence on experience, weak evidence on which methods helped learning",
              "It is only useful with adult learners, who can reflect accurately on how they themselves learn",
              "It should be set aside, because learners are biased towards the activities they enjoy most",
              "It is the most reliable guide to which study methods work, because learners feel the effects",
            ],
            answer: 0,
            feedback: [
              "Correct: learners can report confusion and barriers, but they often misjudge what helped (Kornell, 2009).",
              "The limits and value of learner voice apply at every age.",
              "Learner voice is the best source on experience and access barriers.",
              "Learners often prefer less effective methods, such as massing over spacing.",
            ],
            explain: "Ask learners about their experience; measure learning separately.",
          },
          {
            type: "fill",
            prompt: "The claim that matching instruction to a learner's preferred style improves learning is called the ____ hypothesis.",
            accept: ["meshing", "the meshing"],
            explain: "Pashler et al. (2008) found no adequate evidence for the meshing hypothesis.",
          },
          {
            type: "order",
            prompt: "Put these steps for evaluating a claim about learning in a sensible order.",
            items: [
              "Find the source: which study or synthesis supports the claim?",
              "Check what outcome was measured, with whom, and the proposed mechanism",
              "Judge whether that mechanism applies to your learners and setting",
              "Decide, and plan a local check of whether it worked",
              "Run the check and compare the results with what the claim predicted",
            ],
            explain: "Trace the source, check the outcome, sample and mechanism, judge the fit, then decide and plan a check, and only then run it and compare.",
          },
          {
            type: "short",
            prompt: "A colleague says, 'Evidence-informed just means using whatever research supports what I already do.' Explain why this is a misunderstanding.",
            modelAnswer: "Evidence-informed practice means using the best available evidence, including evidence that challenges current habits, and combining it with knowledge of your learners and setting. It involves weighing evidence by its strength, understanding the mechanism and checking locally whether a change worked. Selecting only supportive evidence is confirmation bias, not evidence-informed practice.",
            keyPoints: [
              "Use the best available evidence, not only supportive evidence",
              "Weigh evidence by its quality and strength",
              "Combine research with knowledge of learners and context",
              "Check locally whether the decision worked",
            ],
          },
        ],
      },
    },
    {
      id: "defining-the-lesson",
      title: "Defining the lesson",
      summary: "Find out what your learners already know, decide exactly what they should learn and how you will see it, and align every part of the lesson to that goal.",
      lessons: [
        {
          id: "learner-analysis-and-diagnostics",
          title: "Learner analysis and a quick diagnostic",
          objectives: [
            "Explain why prior knowledge shapes how learners respond to an explanation",
            "Design a short diagnostic whose wrong answers reveal specific misconceptions",
            "Use diagnostic results to make concrete planning decisions",
          ],
          body: `Imagine Dev, who is preparing a 45-minute lesson on percentage change for four apprentices on a bakery business course. He could start from the textbook chapter. Or he could spend ten minutes finding out what the four of them already know. The second choice will change almost every other decision he makes.

## Why prior knowledge matters

What learners already know shapes three things.

- **How much they can take in.** Working memory is small, roughly four chunks on Cowan's (2001) estimate. Prior knowledge lets learners treat several elements as one chunk, so the same explanation can be easy for one learner and overwhelming for another.
- **Whether your guidance helps.** Detailed guidance that helps novices can become redundant, or even harmful, for more knowledgeable learners. This is the *expertise reversal effect* (Kalyuga et al., 2003).
- **What they make of what you say.** Learners interpret new information through existing ideas. Vosniadou and Brewer (1992) showed children building "synthetic" models of the earth that blend what they are told with everyday experience. Your explanation lands on whatever is already there.

**Learner analysis** means finding out about prior knowledge and misconceptions first, then about goals, language, access needs and practical constraints such as time and equipment.

## Designing a quick diagnostic

A **diagnostic** is a short, low-stakes check before teaching. Good diagnostics share a few features:

- **Short:** four to eight items, five to ten minutes, never graded.
- **Targeted:** each item tests one prerequisite or one likely misconception.
- **Informative wrong answers:** each distractor matches a specific error. Brown and Burton (1978) showed that many errors are systematic "bugs" in a procedure rather than random slips, so a pattern of answers tells you what to teach.
- **At least one "explain why" item,** so you see reasoning as well as answers.

Avoid asking learners to rate their own knowledge instead. Hacker et al. (2000) found that lower-performing students tended to overestimate their test scores, so self-ratings are least accurate for the learners you most need to find.

A diagnostic can also help learning directly. Testing learners on material before they study it can improve later learning of it, even when they fail (Richland et al., 2009). Tell learners that getting items wrong is expected.

## Worked example

Dev writes six items. Here is one:

> A bag of flour rises in price from £40 to £50. What is the percentage increase?
> A) 25%  B) 20%  C) 10%  D) 125%

Each wrong answer is diagnostic. B means dividing by the new value. C means reading the £10 difference as 10%. D means reporting the ratio of new to old as the change. He also asks learners to show their working on items 3 and 4 and to give a reason in item 5, so he can see how far each one got. His fictional results for the four apprentices look like this:

| Item | Tests | Ali | Bea | Cal | Dee |
|---|---|---|---|---|---|
| 1 | Find 10% of an amount | yes | yes | yes | yes |
| 2 | Find 15% of an amount | yes | yes | no | yes |
| 3 | Percentage increase | B | A | C | B |
| 4 | Percentage decrease | no | no | no | no |
| 5 | Explain which value you divide by | no | yes | no | no |
| 6 | Reverse percentage | no | no | no | no |

Dev's decisions:

1. Items 1 and 2: the prerequisite is mostly secure, so a two-minute retrieval starter will do, with a quick check on Cal.
2. Item 3: two learners divide by the new value. He will build a worked example around exactly that error.
3. Item 4: nobody can yet, so his examples and practice must cover decreases as well as increases.
4. Item 5: only Bea can explain the rule, so the lesson must teach *why* you divide by the original value.
5. Item 6: nobody can do it, so he moves reverse percentages to the next lesson instead of rushing it.
6. Bea is ahead. He plans a harder extension problem for her during guided practice.

## Real-world applications

- **One-to-one tutoring:** A tutor opens each first session with five targeted questions rather than asking "What do you find hard?"
- **Online course:** A pre-quiz routes learners who already know the basics past the introductory video.
- **Workplace induction:** A trainer asks new staff to talk through how they would handle one realistic customer case before teaching the procedure.

## Common misconceptions

- **"I can just ask learners what they know."** Self-assessments are least accurate for those who know least.
- **"A diagnostic is a test, so it should be marked."** Its job is to inform your planning. Grading it adds stakes and hides honest errors.
- **"Diagnostics waste teaching time."** They stop you teaching what learners already know, and the attempt itself can aid later learning.

To go deeper into designing diagnostic items, see [Misconception Diagnosis](#/course/misconception-diagnosis).

## How strong is the evidence?

- **Established**: Guidance that helps novices can become redundant or harmful for more knowledgeable learners (Kalyuga et al., 2003).
- **Established**: Many errors are systematic rather than random, so patterns of wrong answers can be diagnosed (Brown & Burton, 1978).
- **Established**: Self-predictions are a poor substitute for a diagnostic; lower performers tended to overestimate their scores (Hacker et al., 2000).
- **Contested**: How much a diagnostic pretest itself improves learning in everyday lessons. Pretesting effects are real (Richland et al., 2009), but their size depends on the material and on what follows.`,
          keyTerms: [
            {
              term: "Learner analysis",
              definition: "Finding out about learners' prior knowledge, misconceptions, goals, needs and constraints before designing a lesson.",
            },
            {
              term: "Diagnostic assessment",
              definition: "A short, low-stakes check before teaching that reveals what learners know and which misconceptions they hold.",
            },
            {
              term: "Expertise reversal effect",
              definition: "The finding that guidance that helps novices can become redundant or harmful for more knowledgeable learners.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Draft your own diagnostic",
            prompt: "Think of the learner or small group you will teach in the capstone and a topic you could teach them in one lesson. Draft four to six diagnostic items. For each item, say which prerequisite or misconception it targets and what each likely wrong answer would tell you. Then write one planning decision you would make for each possible result.",
            guidance: `A strong answer:

- **Names the learner(s) and topic** specifically, for example "my 12-year-old neighbour, equivalent fractions, with her parent's consent", not "students, maths".
- **Covers consent and safeguarding:** for anyone under 18, a parent or guardian agrees first, and the session happens with a parent present or in a shared, visible space.
- **Targets one idea per item.** Each item tests a single prerequisite or misconception, so a wrong answer has one clear meaning.
- **Uses diagnostic distractors.** For multiple-choice items, each wrong option matches a known error, as in Dev's percentage example.
- **Includes at least one "explain why" item,** so you see reasoning as well as answers.
- **Avoids self-ratings as the main measure,** because learners who know least tend to overestimate most.
- **Links results to decisions:** "If they choose B, I will build my worked example around dividing by the new value."
- **Is short and low-stakes:** under ten minutes, with learners told that wrong answers are expected and useful.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A trainer's diagnostic shows that three of five learners can already complete the main task without help, while two cannot start it. The trainer planned a detailed step-by-step walkthrough for everyone.",
              prompt: "What does the research in this lesson suggest?",
              options: [
                "Ask the learners to rate their confidence and let each choose their route based on that alone",
                "Skip the walkthrough for everyone, because most of the group can already do the task unaided",
                "Give everyone the full walkthrough, because more guidance never hurts anyone's learning",
                "Give the walkthrough to the two who need it and a harder, less guided task to the rest",
              ],
              answer: 3,
              feedback: [
                "Self-ratings are least accurate for lower performers, so the diagnostic is a better guide than confidence alone.",
                "The two learners who cannot start the task would be left without the support they need.",
                "The expertise reversal effect shows that extra guidance can hinder learners who already know the material.",
                "Correct: detailed guidance helps novices but can become redundant or harmful for more knowledgeable learners (Kalyuga et al., 2003).",
              ],
              explain: "Use diagnostic results to match the level of guidance to each learner's prior knowledge.",
            },
            {
              type: "single",
              prompt: "In a diagnostic on subtraction, a learner answers 52 − 27 = 35 and 41 − 18 = 37. What does this pattern most likely tell you?",
              options: [
                "The learner was careless and made two unrelated slips while working quickly under time pressure",
                "The learner follows a faulty rule: in each column, subtract the smaller digit from the larger",
                "The learner needs more practice with addition, so they can check each answer by adding back",
                "The learner cannot yet recall basic subtraction facts such as 12 − 7 without counting",
              ],
              answer: 1,
              feedback: [
                "Two errors that follow the same rule are unlikely to be random.",
                "Correct: 5−2=3 and 7−2=5 give 35; 4−1=3 and 8−1=7 give 37. The same rule explains both errors, as Brown and Burton (1978) described.",
                "Nothing here points to addition; the error is in subtraction with regrouping.",
                "Each column's subtraction fact is correct; the problem is the procedure.",
              ],
              explain: "Consistent wrong answers often reveal a faulty procedure that you can target directly.",
            },
          ],
          takeaways: [
            "Prior knowledge decides how much learners can take in, whether guidance helps and how they interpret what you say.",
            "A good diagnostic is short, low-stakes and built so that each wrong answer points to a specific misconception.",
            "Turn every diagnostic result into a concrete planning decision.",
          ],
        },
        {
          id: "objectives-and-success-criteria",
          title: "Objectives and success criteria",
          objectives: [
            "Write lesson objectives with observable verbs and a realistic scope",
            "Write success criteria that describe the quality of learning rather than task completion",
            "Explain why learners need examples to understand success criteria",
          ],
          body: `"By the end of this lesson, learners will understand percentages." Most people have written an objective like this. The trouble is that nobody, including the learners, can tell whether it has been met. What would understanding look like? How would you see it?

## Objectives you can observe

A **learning objective** says what learners will be able to *do* after the lesson. It uses an observable verb such as calculate, explain, compare, diagnose, design or write. Verbs like "understand", "know" and "appreciate" describe states of mind that you cannot see directly, so they give you nothing to check.

Keep the scope realistic. One lesson usually supports one to three objectives. If you list six, you are describing a unit, and the lesson will race past most of them.

Compare:

| Vague | Observable |
|---|---|
| Understand percentage change | Calculate percentage increase and decrease from an original and a new value |
| Know about feedback | Rewrite a feedback comment so that it focuses on the task and says what to do next |
| Appreciate good customer service | Respond to a complaint email using the four steps of the service model |

## Success criteria

An objective names the goal. **Success criteria** describe the features of work that show the goal has been met. They answer the question a learner silently asks while working: what does good look like here?

Good success criteria describe the *quality of learning*, not just completion of the task. "Use three examples" is an instruction. "Each example supports the point it follows" is a criterion. The first can be ticked off without any learning.

Sadler (1989) argued that to improve, a learner needs three things: a concept of the standard being aimed for, a way to compare their own work with it, and a way to act to close the gap. Success criteria are one way to provide the first two. Hattie and Timperley (2007) call this *feed up*: answering the learner's question "Where am I going?"

Specific goals also help motivation and effort. Locke and Latham (2002) reviewed evidence that specific, challenging goals usually lead to higher performance than vague "do your best" goals, provided people are committed, get feedback and have the ability to reach them.

## Making criteria usable

Written criteria are often abstract to a beginner. "Explains clearly" means little until you have seen a clear explanation next to an unclear one. So pair criteria with examples: a strong piece of work, a weaker one, and a short discussion of what makes the difference. Then learners can apply the criteria to their own work.

## Worked example

Dev returns to his percentage-change lesson. His first draft read: "Understand percentage increase and decrease." His revised version:

**Objectives**
1. Calculate percentage increase and decrease from an original and a new value.
2. Explain why you divide by the original value.

**Success criteria**
- I find the difference between the two values.
- I divide the difference by the *original* value, not the new one.
- I can say in one sentence why the original value is the base.
- I check my answer by applying the percentage to the original value.

He then writes two short answers to the same problem: one correct, and one that divides by the new value. He plans to show both and ask, "Which meets the criteria, and which criterion does the other one miss?"

Notice that objective 2 needs a different kind of evidence from objective 1. A correct number will not show that a learner can explain *why*. Dev will need a task that asks for an explanation.

## Real-world applications

- **Workplace writing:** A manager's criteria for a project update say "states the decision needed in the first two lines", not "is well written".
- **Language class:** A teacher shows two recorded answers to the same speaking prompt so learners can hear what "uses linking words to connect ideas" sounds like.
- **Programming course:** Criteria for a function include "handles an empty list without crashing", which learners can test for themselves.

## Common misconceptions

- **"Success criteria are just the task instructions."** Instructions say what to do. Criteria say what good work looks like.
- **"Writing the criteria on the board is enough."** Learners need examples to grasp the standard and practice applying it.
- **"More objectives make a more ambitious lesson."** Too many objectives spread time thinly and make the lesson hard to evaluate.

## How strong is the evidence?

- **Established**: Specific, challenging goals usually lead to higher performance than vague goals, given commitment, feedback and ability (Locke & Latham, 2002).
- Reasoned advice, not a tested finding: success criteria help only when learners understand and use them, so pair them with examples rather than simply displaying them. The reasoning comes from Sadler (1989).
- Reasoned advice: copying objectives down word for word at the start of every lesson is a ritual, not a requirement. What matters is that learners know what good work looks like.`,
          keyTerms: [
            {
              term: "Learning objective",
              definition: "A statement, using an observable verb, of what learners will be able to do after the lesson.",
            },
            {
              term: "Success criteria",
              definition: "Features of work that show an objective has been met, written so learners can judge their own work.",
            },
            {
              term: "Feed up",
              definition: "Information that answers the learner's question 'Where am I going?'",
            },
          ],
          exercise: {
            type: "classify",
            title: "Criterion or instruction?",
            prompt: "For a lesson on writing a persuasive paragraph, sort each statement by whether it describes the quality of learning or only completion of the task.",
            categories: ["Describes quality of learning", "Describes task completion only"],
            items: [
              {
                text: "Each reason is backed by a specific piece of evidence",
                category: "Describes quality of learning",
              },
              {
                text: "Write at least eight sentences",
                category: "Describes task completion only",
              },
              {
                text: "The counter-argument is stated fairly before it is answered",
                category: "Describes quality of learning",
              },
              {
                text: "Use the template on the handout",
                category: "Describes task completion only",
              },
              {
                text: "The opening sentence states the position clearly",
                category: "Describes quality of learning",
              },
              {
                text: "Include three connectives from the word bank",
                category: "Describes task completion only",
              },
            ],
            explain: "Quality criteria describe what makes the work good, so they can't be met without the intended learning. Completion statements can be ticked off mechanically, for example eight weak sentences or three connectives used wrongly.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A trainer's objective is 'Learners will understand the new expenses policy.' At the end of the session, everyone says they understood it, but a week later many claims are filled in wrongly.",
              prompt: "Which rewrite would most improve the objective?",
              options: [
                "Learners will correctly complete claims for three realistic cases, including one the policy forbids",
                "Learners will feel confident applying the new expenses policy to the claims they submit",
                "Learners will fully understand every part of the new expenses policy, including its exceptions and limits",
                "Learners will read the whole policy document during the session and highlight key rules",
              ],
              answer: 0,
              feedback: [
                "Correct: it is observable, it matches the real task and it includes a case that tests judgement, not only recall.",
                "Confidence is not the same as competence, and self-judgements are often inaccurate.",
                "'Fully understand' is still not observable, so it gives no way to check.",
                "Reading is an activity, not an outcome; learners can read without learning to apply the policy.",
              ],
              explain: "Observable objectives name what learners will do and can be checked against real performance.",
            },
            {
              type: "single",
              prompt: "A teacher shares the criterion 'Explains clearly' but learners' explanations do not improve. What is the most likely reason, according to Sadler (1989)?",
              options: [
                "Learners lack a concept of the standard and need clear and unclear examples to compare",
                "Learners are not motivated by criteria unless the criteria are linked to a mark they care about",
                "The criterion should have been given as a grade, so learners could see how far they were from it",
                "The criterion was shared too early in the lesson to be remembered",
              ],
              answer: 0,
              feedback: [
                "Correct: an abstract criterion needs examples before learners can compare their own work with the standard.",
                "The problem is understanding the standard, not motivation.",
                "A grade does not show learners what clear explanation looks like.",
                "Timing matters less than whether learners understand the standard.",
              ],
              explain: "Learners need a concept of the standard, a way to compare their work with it and a way to act on the gap.",
            },
          ],
          takeaways: [
            "Write objectives with observable verbs and keep a single lesson to one to three of them.",
            "Success criteria describe what good work looks like, not just what to do.",
            "Pair criteria with contrasting examples so learners can grasp the standard.",
          ],
        },
        {
          id: "aligning-objectives-activities-assessment",
          title: "Aligning objectives, activities and assessment",
          objectives: [
            "Explain constructive alignment and why misalignment hides what learners have learned",
            "Build an alignment table that links each objective to an activity and an assessment",
            "Plan assessment that checks the intended learning without simply rehearsing the test",
          ],
          body: `Imagine a first-aid course whose objective is "Decide what to do when someone collapses". The session is a lively video and a slide deck. The assessment is a ten-question multiple-choice quiz on definitions. Learners pass easily. Have they met the objective? Nobody knows, because neither the activities nor the assessment asked them to decide anything.

## Constructive alignment

**Constructive alignment** is the idea that objectives, learning activities and assessment should all target the same intended learning. If the objective says "decide", learners should practise deciding, and the assessment should ask them to decide. The [Wikipedia article on constructive alignment](https://en.wikipedia.org/wiki/Constructive_alignment) gives an overview of the idea and its origins.

Alignment matters for two reasons.

1. **Learning follows activity.** Learners get better at what they actually practise. Practice that requires recall improves later recall more than restudying does (Rowland, 2014). The same logic applies to other kinds of thinking: if you want learners to explain, they need to practise explaining.
2. **Evidence follows assessment.** An assessment can only show what it asks learners to do. A recall quiz cannot tell you whether someone can apply a procedure.

## Building an alignment table

The simplest tool is a table with one row per objective.

| Objective | Activity that practises it | Assessment that shows it |
|---|---|---|
| ... | ... | ... |

Check each row for three things:

- **Same verb, same kind of thinking.** If the objective says "explain", the activity and the assessment both require explanation.
- **Nothing orphaned.** Every objective has an activity and an assessment, and every activity serves an objective.
- **Fresh items in the assessment.** The assessment uses new examples, not the ones from practice, so a correct answer shows learning rather than memory of a specific question.

## Alignment without teaching to the test

Alignment can be done badly. If practice and assessment use identical questions, learners may simply memorise answers. Pan and Rickard (2018) found that the benefits of retrieval practice transfer to new questions to a moderate degree on average, and more strongly when practice and test overlap closely. Overlap in the *kind of thinking* is what you want; overlap in the exact items is not. So align the type of task, and vary the specific content. Include at least one item that asks learners to use the idea in a slightly new context. Module 4 returns to this when it covers transfer tasks.

## Worked example

Dev builds an alignment table for his percentage lesson.

| Objective | Activity | Assessment |
|---|---|---|
| 1. Calculate percentage increase and decrease | Worked examples, then guided practice on six problems | Exit ticket: two new problems, one increase (gym membership £25 to £30) and one decrease (electricity bill £120 to £90) |
| 2. Explain why you divide by the original value | (none) | (none) |

The table exposes a gap at once. Objective 2 has no activity and no assessment. Dev adds a pair activity: learners compare a correct answer with one that divides by the new value and write one sentence explaining which is right and why. He adds a matching exit-ticket item: "Sam says a phone's price rise from £200 to £250 is 20%. Explain Sam's mistake."

He also checks the exit-ticket problems against the practice set. One reused numbers from a worked example, so he replaces it with a new context. The table above shows the revised problems. In Module 4 he adds a fourth, transfer item, so the final exit ticket has four items.

## Real-world applications

- **Online course:** A designer finds that a module on "evaluating sources" is assessed only by a quiz on definitions, and adds a task where learners judge two real web pages.
- **Compliance training:** A course on data protection adds realistic decision scenarios because the old quiz tested only recall of the rules.
- **University seminar:** A tutor realises that discussion practises arguing a case, but the exam rewards recall, and adds a short written argument to the assessment.

## Common misconceptions

- **"Alignment means teaching to the test."** Aligning the kind of thinking is different from rehearsing the exact items. Good alignment uses fresh items and some transfer.
- **"If activities are engaging, alignment doesn't matter."** An enjoyable activity that practises a different skill from the objective will not produce the intended learning.
- **"Alignment only concerns the final exam."** Checks within the lesson, such as hinge questions and exit tickets, need aligning too.

## How strong is the evidence?

- **Established**: Practising retrieval improves later retention more than restudying (Rowland, 2014), which supports making activities require the kind of thinking the objective names.
- **Established**: Benefits of retrieval practice transfer to new questions to a moderate degree, more strongly when practice and test overlap closely (Pan & Rickard, 2018).
- Reasoned advice, not a tested finding: constructive alignment is a widely used design framework. Its value depends on the quality of what you align, so use it as a planning check rather than a guarantee.`,
          keyTerms: [
            {
              term: "Constructive alignment",
              definition: "Designing objectives, activities and assessment so that each targets the same intended learning.",
            },
            {
              term: "Alignment table",
              definition: "A planning grid linking each objective to an activity that practises it and an assessment that shows it.",
            },
            {
              term: "Teaching to the test",
              definition: "Rehearsing the exact items that will be assessed, so that scores reflect memory of the items rather than the intended learning.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match objectives to aligned assessments",
            prompt: "Match each objective to the assessment task that best shows whether it has been met.",
            pairs: [
              [
                "Explain why a sample of 10 learners is too small to judge a new method",
                "Write a short paragraph explaining the problem to a colleague who wants to adopt the method",
              ],
              [
                "Calculate the mean of a set of scores",
                "Work out the mean of a new set of six scores",
              ],
              [
                "Diagnose a learner's misconception from their wrong answers",
                "Read a learner's answers to five items and name the likely misconception, with your reasoning",
              ],
              [
                "Design a retrieval starter for next week's lesson",
                "Write three starter questions on earlier content, with the answers and the gap since it was taught",
              ],
            ],
            explain: "Each assessment asks learners to do what the objective names: explain, calculate, diagnose or design. A recall quiz could not show any of these objectives.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A coding course's objective is 'Debug a function that returns the wrong result.' Learners watch a video about common bugs, then take a quiz asking them to define 'syntax error' and 'logic error'.",
              prompt: "What is the main alignment problem, and how would you fix it?",
              options: [
                "Nothing asks learners to debug; add practice fixing faulty functions and assess with a new faulty function",
                "The quiz is too easy; add harder definition questions covering more types of error",
                "The video is too short; make it longer, with more examples of bugs being fixed on screen",
                "The quiz on error types is already a fair test of whether learners can debug a function",
              ],
              answer: 0,
              feedback: [
                "Correct: the objective's verb is 'debug', so learners should practise debugging and be assessed on a fresh faulty function.",
                "More or harder definitions still don't show whether learners can debug a function.",
                "A longer video still doesn't let learners practise debugging.",
                "Defining error types is recall. It can't show whether learners can debug, which is what the objective asks for.",
              ],
              explain: "Align the kind of thinking across objective, activity and assessment, and use fresh items in the assessment.",
            },
            {
              type: "single",
              prompt: "A teacher's practice worksheet and exit ticket use exactly the same five questions. What is the main risk?",
              options: [
                "Correct answers may show memory of those five items rather than the ability to solve new ones",
                "Learners will find the exit ticket too hard after working through the same five questions twice",
                "The practice will no longer count as retrieval practice, because learners have seen the answers",
                "The exit ticket will take too long to mark",
              ],
              answer: 0,
              feedback: [
                "Correct: align the type of task but vary the items, so the assessment shows learning rather than memory of particular questions.",
                "Repeating items usually makes them easier, not harder.",
                "The practice still involves recall; the problem lies with the assessment.",
                "Marking time isn't the main problem; misleading evidence is.",
              ],
              explain: "Use the same kind of task with new content, and add a slightly unfamiliar item to test transfer.",
            },
          ],
          takeaways: [
            "Objectives, activities and assessment should all target the same kind of thinking.",
            "An alignment table quickly exposes objectives with no practice or no evidence.",
            "Align the type of task, not the exact items, so the assessment shows real learning.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A tutor plans to teach a teenager to solve linear equations. Before planning, she asks him, 'Are you OK with negative numbers?' He says yes. During the lesson he repeatedly gets −3 − 4 wrong.",
            prompt: "What would have been a better way to analyse his prior knowledge?",
            options: [
              "Asking him the same question more firmly, and asking him to rate his confidence out of ten",
              "Asking his previous teacher what grade he got in maths last year, and planning the lesson from that",
              "Skipping the analysis and reteaching all of negative numbers from scratch, just to be on the safe side",
              "A short diagnostic on negative-number operations, with distractors matching common errors",
            ],
            answer: 3,
            feedback: [
              "Self-reports are unreliable, particularly for learners who know less (Hacker et al., 2000).",
              "A grade is too coarse to show which specific skills are secure.",
              "This wastes time if he knows most of it, and still misses his specific error.",
              "Correct: targeted items reveal what he can actually do, and diagnostic distractors show which error he makes.",
            ],
            explain: "A diagnostic tests prior knowledge directly rather than relying on self-report.",
          },
          {
            type: "multi",
            prompt: "Which of these are well-written lesson objectives? Select all that apply.",
            options: [
              "Write a function that returns the largest number in a list",
              "Understand the main causes of the First World War and their relative importance",
              "Calculate the area of a compound shape made of rectangles",
              "Be aware of the health and safety rules that apply in the workshop",
              "Compare two sources and explain which is more reliable, giving two reasons",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Yes: 'write a function' produces checkable work.",
              "No: 'understand' is not observable.",
              "Yes: 'calculate' is observable and specific.",
              "No: 'be aware of' cannot be seen or checked.",
              "Yes: 'compare' and 'explain' are observable, and the task is checkable.",
            ],
            explain: "Good objectives use observable verbs and describe something you could check.",
          },
          {
            type: "single",
            prompt: "Which statement is a success criterion rather than a task instruction?",
            options: [
              "Work with a partner, then check each other's answers against the mark scheme",
              "Complete questions 1 to 6 before moving on to the harder extension task",
              "Each step of the calculation is shown so someone else could follow it",
              "Use the formula sheet provided whenever you need a reminder of a formula",
            ],
            answer: 2,
            feedback: [
              "This is an organisational instruction.",
              "This says what to do, not what good work looks like.",
              "Correct: it describes a feature of good work that learners can check for themselves.",
              "This is a resource instruction.",
            ],
            explain: "Success criteria describe the quality of the work that shows the objective has been met.",
          },
          {
            type: "fill",
            prompt: "Designing objectives, activities and assessment so that they all target the same intended learning is called constructive ____.",
            accept: ["alignment"],
            explain: "Constructive alignment links each objective to an activity that practises it and an assessment that shows it.",
          },
          {
            type: "scenario",
            scenario: "An alignment table shows: Objective 'Explain why spacing helps memory'. Activity: read a summary of spacing research. Assessment: a multiple-choice question asking which schedule is spaced.",
            prompt: "Which change would best align this lesson?",
            options: [
              "Make the reading longer and more detailed, covering more of the published research on spacing",
              "Add more multiple-choice questions on spacing schedules, across a much wider range of cases",
              "Add practice explaining spacing to a partner, and assess with a written explanation of a new example",
              "Change the objective to 'Read about spacing research' and keep the activity and the test",
            ],
            answer: 2,
            feedback: [
              "More reading still gives no practice at explaining.",
              "More recognition questions still don't show whether learners can explain.",
              "Correct: the objective's verb is 'explain', so learners should practise explaining and be assessed on an explanation.",
              "Lowering the objective to fit the activity gives up on the intended learning.",
            ],
            explain: "Match the kind of thinking: explanation needs explanation practice and an explanation-based assessment.",
          },
          {
            type: "order",
            prompt: "Put these steps for defining a lesson in a sensible order.",
            items: [
              "Run a short diagnostic to find out what learners know",
              "Write one to three objectives with observable verbs",
              "Write success criteria and prepare contrasting examples",
              "Build an alignment table linking each objective to an activity and an assessment",
              "Check that the assessment uses fresh items, including one transfer item",
            ],
            explain: "Start from what learners know, define the goal and what good looks like, then align activities and assessment, and finally check the assessment gives honest evidence.",
          },
        ],
      },
    },
    {
      id: "explanation",
      title: "Explanation",
      summary: "Design explanations that respect working memory, use modelling and worked examples well, and check understanding with every learner before moving on.",
      lessons: [
        {
          id: "managing-load-in-explanations",
          title: "Managing cognitive load in explanations",
          objectives: [
            "Distinguish intrinsic from extraneous load in an explanation",
            "Apply split-attention, redundancy, segmenting, signalling and weeding to redesign explanation materials",
            "Explain which parts of cognitive load theory are contested",
          ],
          body: `Imagine Kofi, a volunteer at a community repair café, explaining to two newcomers how bicycle gears work. His slide shows a photo of the gear mechanism with numbered parts and a separate legend underneath. Below that is a paragraph of text, which he reads aloud word for word. He opens with a lively story about the history of cycle racing. The newcomers nod politely. Ten minutes later neither can explain what happens when you change gear.

## Why explanations overload

Cognitive load theory (CLT) starts from the limits of working memory. Sweller (1988) showed that some ways of solving problems use working memory in ways that interfere with building lasting knowledge. Sweller, van Merriënboer and Paas (1998) set out the design effects that follow. The [Wikipedia article on cognitive load](https://en.wikipedia.org/wiki/Cognitive_load) gives an overview.

Two kinds of load matter most when you plan an explanation:

- **Intrinsic load** comes from the material itself. It is high when many elements must be processed together, which Sweller and Chandler (1994) called **element interactivity**. Gear ratios are intrinsically demanding for a beginner: chain, cogs, pedal turns and wheel turns all interact.
- **Extraneous load** comes from how the material is presented. Hunting between a diagram and a separate legend, or reading text while hearing the same words, uses working memory without helping learning.

Your job is to *manage* intrinsic load and *remove* extraneous load. The theory itself has changed over time. Sweller et al. (2019) centred element interactivity and reframed "germane load" as working-memory resources devoted to intrinsic load rather than a separate third type.

## Removing extraneous load

Several well-tested design effects help:

- **Split attention.** When learners must mentally combine a diagram with separate text, put the labels on the diagram itself (Chandler & Sweller, 1991).
- **Redundancy.** Do not present the same information twice in a way that must be processed twice, such as reading aloud text that is on screen (Mayer et al., 2001).
- **Modality and contiguity.** Narration with an animation can beat on-screen text with an animation, and related words and pictures work better placed together (Moreno & Mayer, 1999).
- **Weeding.** Interesting but irrelevant material, or *seductive details*, reduced transfer in Mayer, Heiser and Lonn (2001).
- **Signalling.** Highlight the essential parts, for example by arrows or headings (Mayer & Moreno, 2003).

## Managing intrinsic load

You cannot remove intrinsic load without changing what is learned, but you can sequence it:

- **Pre-training:** teach the names and roles of the parts before the full process (Mayer & Moreno, 2003).
- **Segmenting:** break the explanation into short steps and pause between them.
- **Isolated elements first:** show each part working on its own before showing how they interact.

## Worked example

Kofi redesigns his explanation:

1. **Pre-training.** He points to the chain, the front chainring and the rear cogs on a real bike and has newcomers name each one.
2. **Split attention fixed.** He replaces the legend with labels placed directly on the photo.
3. **Redundancy removed.** He deletes the paragraph and explains aloud while pointing, so words and picture arrive together.
4. **Weeding.** He drops the racing story. He might tell it during a break, because it is fun, but not in the middle of the explanation.
5. **Segmenting and signalling.** He shows one change at a time: "Watch the chain move to the bigger cog. Now count the pedal turns."

He then asks each newcomer to predict what happens when the chain moves to a smaller cog, which checks whether the explanation worked.

## Real-world applications

- **Slide design:** A trainer moves labels onto a process diagram and stops reading bullet points aloud.
- **Video lessons:** A course team cuts a recorded lecture into short segments with a question between each.
- **Science class:** A teacher teaches the names of circuit components before explaining how current flows through a complete circuit.

## Common misconceptions

- **"Low load is always better."** Intrinsic load is the learning itself. Remove waste, not the challenge.
- **"Saying and showing the same words uses two channels, so it doubles learning."** Reading and listening to identical text at once can add load rather than reduce it.
- **"Interesting details keep learners engaged, so add plenty."** Irrelevant details can pull attention away from the core ideas. Eitel et al. (2020) note that learners can learn to manage them, but that is no reason to add them.

For a full treatment, see [Attention and Cognitive Load](#/course/attention-and-cognitive-load).

## How strong is the evidence?

- **Established**: Integrating labels with diagrams and removing redundant text reduce extraneous load and help novices (Chandler & Sweller, 1991; Mayer & Moreno, 2003).
- **Established**: Material with high element interactivity is hard for novices because many elements must be processed together (Sweller & Chandler, 1994).
- **Contested**: Germane load as a separate, additive type of load. The theory's own authors have reframed it (Sweller et al., 2019).
- **Contested**: How to measure cognitive load accurately. Questionnaires such as Leppink et al. (2013) exist, but measurement remains debated.`,
          keyTerms: [
            {
              term: "Intrinsic load",
              definition: "Load that comes from the complexity of the material itself, especially from element interactivity.",
            },
            {
              term: "Extraneous load",
              definition: "Load that comes from how material is presented and does not help learning.",
            },
            {
              term: "Split-attention effect",
              definition: "The cost of mentally combining separate sources, such as a diagram and a separate legend, that could have been integrated.",
            },
            {
              term: "Seductive details",
              definition: "Interesting but irrelevant material that can draw attention away from the core ideas.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Waste or help?",
            prompt: "A trainer is redesigning a short explanation of how to read a payslip for new employees. Sort each change by its likely effect on extraneous load.",
            categories: ["Reduces extraneous load", "Adds extraneous load"],
            items: [
              {
                text: "Labelling each section directly on an image of a payslip",
                category: "Reduces extraneous load",
              },
              {
                text: "Reading aloud the full paragraph of text shown on the slide",
                category: "Adds extraneous load",
              },
              {
                text: "Removing a decorative background image that sits behind the payslip figures",
                category: "Reduces extraneous load",
              },
              {
                text: "Adding an amusing anecdote about tax history in the middle of the walkthrough",
                category: "Adds extraneous load",
              },
              {
                text: "Putting the key to abbreviations on a separate handout learners must cross-reference",
                category: "Adds extraneous load",
              },
              {
                text: "Highlighting the net pay figure with an arrow while you talk about it",
                category: "Reduces extraneous load",
              },
            ],
            explain: "Integrated labels, signalling and removing decorative clutter reduce wasted effort. Redundant read-aloud text, irrelevant anecdotes and separate keys that force cross-referencing add load without helping learners understand payslips.",
          },
          check: [
            {
              type: "scenario",
              scenario: "An online module shows an animated diagram of the water cycle with a block of explanatory text underneath. A voice-over reads the same text aloud while the animation plays.",
              prompt: "Which redesign is best supported by the research in this lesson?",
              options: [
                "Keep everything, because presenting the same information in three ways suits all learners",
                "Remove the narration and keep the on-screen text, because reading is more rigorous than listening",
                "Keep narration and animation, drop the text block, and label the diagram briefly",
                "Add a short video about a famous flood to make the topic more engaging and memorable",
              ],
              answer: 2,
              feedback: [
                "Duplicating the same words as text and speech adds load rather than suiting everyone.",
                "Reading text while watching an animation splits visual attention; narration usually works better here.",
                "Correct: narration with animation, and labels placed on the diagram, reflect the modality, redundancy and contiguity findings.",
                "An irrelevant but interesting video is a seductive detail and may reduce transfer.",
              ],
              explain: "Remove redundancy, integrate words with the picture and keep irrelevant material out of the explanation.",
            },
            {
              type: "single",
              prompt: "A teacher wants to reduce load when explaining how a bill becomes law, a process with many interacting stages. Which approach manages intrinsic load rather than simply removing content?",
              options: [
                "Skip the middle stages, because they are complicated and learners can look them up later",
                "Show the whole process at once on one detailed slide, so learners can see how it all connects",
                "Ask learners to discover the process themselves from the full text of a parliamentary record",
                "Teach each stage's name and role first, then show the stages interacting, one at a time",
              ],
              answer: 3,
              feedback: [
                "This reduces load by removing content the learners need.",
                "Everything at once maximises element interactivity for novices.",
                "Unguided search through complex material adds load for novices.",
                "Correct: pre-training and segmenting sequence the intrinsic load without dropping what must be learned.",
              ],
              explain: "You manage intrinsic load by sequencing it: parts first, then interactions, in short segments.",
            },
          ],
          takeaways: [
            "Manage intrinsic load by sequencing it, and remove extraneous load from how material is presented.",
            "Integrate labels with diagrams, avoid redundant read-aloud text and keep seductive details out of explanations.",
            "Cognitive load theory is useful but evolving; germane load and load measurement are contested.",
          ],
        },
        {
          id: "modelling-and-worked-examples",
          title: "Modelling and worked examples",
          objectives: [
            "Explain why worked examples help novices and when they stop helping",
            "Plan a sequence from a full worked example to independent practice using fading",
            "Use self-explanation prompts and think-aloud modelling to make learners process examples actively",
          ],
          body: `Imagine Hana, who teaches a small evening class for adults improving their written English. Tonight's goal is a formal complaint letter. Last term she handed out a model letter, told the class to "write one like this", and got back letters that copied the model's phrases but missed its structure. This term she plans the explanation differently.

## Why worked examples work

A **worked example** shows the steps for solving a problem or completing a task. Novices who try to solve unfamiliar problems often fall back on trial and error, searching for any move that gets closer to the goal. Sweller (1988) argued that this kind of search uses working memory in ways that interfere with learning the underlying pattern.

Studying worked examples avoids much of that search. Paas (1992) found that learners given worked examples and completion problems in statistics showed better transfer, with less reported effort, than learners who solved conventional problems. Atkinson, Derry, Renkl and Wortham (2000) set out principles for designing worked examples. Giving more than one example also lets learners compare them and see what stays the same. The [Wikipedia article on the worked-example effect](https://en.wikipedia.org/wiki/Worked-example_effect) summarises the idea.

## Modelling: making expert thinking visible

For tasks such as writing, design or diagnosis, the hardest part is often the decisions an expert makes without noticing. **Modelling** with think-aloud means doing the task live and saying those decisions out loud: "I start with the problem, not my feelings, because the reader needs to know what happened." Rosenshine (2012) lists providing models among his principles of instruction.

## Make learners process the example

A worked example only helps if learners think about it. Chi et al. (1989) found that students who learned more from worked examples generated more **self-explanations**, explaining to themselves why each step made sense. You can prompt this: "Why does the writer give the order number here?" "What would go wrong if this paragraph came first?"

Comparing two examples also helps. A strong example next to a weaker one shows which features matter.

## Fading the support

Worked examples are a starting point, not the whole lesson. Renkl and Atkinson (2003) describe **backward fading**: give a full example, then one with the last step missing, then one with the last two steps missing, until learners solve the whole problem. These partly completed problems are sometimes called completion problems.

Fade faster for learners who know more. The expertise reversal effect means full worked examples can become redundant, even unhelpful, once learners have the basics (Kalyuga et al., 2003).

## A live debate

How much guidance to give is argued over. Kirschner, Sweller and Clark (2006) argued that minimal guidance is less effective for novices. Hmelo-Silver, Duncan and Chinn (2007) replied that good problem-based and inquiry learning is heavily scaffolded. Alfieri et al. (2011) found unassisted discovery tended to be less effective than explicit instruction, while *guided* discovery tended to do well. The practical middle ground for a single lesson is clear guidance for novices, with structured opportunities to think.

## Worked example

Hana's revised sequence:

1. **Compare two letters.** A clear complaint letter and a rambling one. Learners spot three differences.
2. **Live modelling.** She writes a new letter on the board, thinking aloud about each decision: what goes first, which facts to include and how to state what she wants.
3. **Self-explanation prompts.** "Why did I put the date of purchase in the first paragraph?" Learners discuss in pairs.
4. **Completion example.** Learners get a letter with the opening and facts written but the request paragraph missing, and complete it.
5. **Second completion.** Only the opening is written. Learners write the rest.
6. **Independent task.** Learners write a full letter about a different problem.

Two learners who already write confident formal English skip step 4 and start at step 5.

## Real-world applications

- **Maths tuition:** A tutor alternates a worked example with a similar problem for the learner to solve, then fades steps.
- **Software training:** A trainer records herself completing a task while explaining each click, then gives learners a half-finished version.

## Common misconceptions

- **"Worked examples are spoon-feeding."** Studied actively, with self-explanation and fading, they build the knowledge learners need to solve problems alone.
- **"More examples are always better."** For more knowledgeable learners, examples can become redundant.
- **"Modelling means showing the finished product."** The value lies in showing the decisions, not just the result.

## How strong is the evidence?

- **Established**: Worked examples help novices more than unguided problem solving (Paas, 1992; Atkinson et al., 2000).
- **Established**: Learners who self-explain worked examples tend to learn more from them (Chi et al., 1989).
- **Established**: Guidance that helps novices can become redundant for more knowledgeable learners (Kalyuga et al., 2003).
- **Contested**: How much guidance is best across learning as a whole. The debate between Kirschner et al. (2006) and Hmelo-Silver et al. (2007) continues, though guided approaches tend to beat unassisted discovery (Alfieri et al., 2011).`,
          keyTerms: [
            {
              term: "Worked example",
              definition: "A step-by-step demonstration of how to solve a problem or complete a task.",
            },
            {
              term: "Backward fading",
              definition: "Removing worked-example steps one at a time, starting from the last, until learners solve whole problems.",
            },
            {
              term: "Self-explanation",
              definition: "Explaining to yourself why each step or idea makes sense while studying an example.",
            },
          ],
          exercise: {
            type: "order",
            title: "Sequence a faded explanation",
            prompt: "A trainer is teaching new staff to complete an incident report. Put these steps in the order that best follows the research on worked examples and fading.",
            items: [
              "Contrast a strong and a weak completed report, then complete a new report live, thinking aloud about each decision",
              "Ask staff to explain to a partner why each section of the model report contains what it does",
              "Give a report with every section filled in except the last, for staff to complete",
              "Give a report with only the first section filled in, for staff to complete",
              "Ask staff to write a full report on a new incident without support",
            ],
            explain: "Contrasting examples and live modelling show what matters and make decisions visible, self-explanation makes learners process the example, and backward fading moves step by step towards independent work.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A maths tutor gives a learner five fully worked examples of solving simultaneous equations in a row. The learner reads them quickly, says 'yep, got it', then cannot start a new problem.",
              prompt: "What change is most likely to help?",
              options: [
                "Ask the learner to copy out each example by hand",
                "Give ten worked examples instead of five, so the learner sees every variation",
                "Remove the worked examples and let the learner discover the method by trial and error on new problems",
                "Add self-explanation prompts and alternate examples with partly completed problems that fade support",
              ],
              answer: 3,
              feedback: [
                "Copying is shallow processing; it doesn't require understanding why each step works.",
                "More examples read passively will probably produce the same fluent but shallow reading.",
                "Unassisted discovery tends to be less effective for novices (Alfieri et al., 2011).",
                "Correct: self-explanation makes the learner process each step, and fading moves them towards solving alone.",
              ],
              explain: "Worked examples work when learners process them actively and support fades towards independence.",
            },
            {
              type: "single",
              prompt: "Why does live modelling with think-aloud help more than handing out a finished model answer?",
              options: [
                "It means learners can skip practice, because they have watched the full process",
                "It is quicker than preparing a handout and frees time for more explanation",
                "It makes visible the decisions an expert makes, which a finished answer hides",
                "It suits learners with an auditory learning style, who learn best by listening",
              ],
              answer: 2,
              feedback: [
                "Modelling is followed by practice, not a replacement for it.",
                "Speed is not the reason, and live modelling often takes longer.",
                "Correct: the finished product shows what, while think-aloud shows why and how.",
                "Matching to learning styles is unsupported; think-aloud helps because of what it shows, not who hears it.",
              ],
              explain: "Expert decisions are usually invisible. Thinking aloud makes them available for learners to study.",
            },
          ],
          takeaways: [
            "Worked examples spare novices unproductive search and help them learn the underlying pattern.",
            "Make learners process examples through self-explanation and comparison, and model decisions by thinking aloud.",
            "Fade support step by step, and faster for learners who already know more.",
          ],
        },
        {
          id: "checking-understanding-during-instruction",
          title: "Checking understanding during instruction",
          objectives: [
            "Explain why 'Any questions?' is a poor check of understanding",
            "Design a hinge question with diagnostic options and a decision rule",
            "Plan whole-class response so that every learner answers",
          ],
          body: `"Does that make sense? Any questions?" Silence, a few nods, and the teacher moves on. Twenty minutes later half the group is stuck. The question felt like a check, but it gathered almost no evidence. Learners who are confused often do not know it, and those who do know it may not want to say so in front of others.

## Why self-report fails

Learners are not reliable judges of their own understanding. Hacker et al. (2000) found that lower-performing students tended to overestimate how well they would do on a test. Bjork, Dunlosky and Kornell (2013) describe how the fluency of a clear explanation can feel like learning. Add social pressure, and "Any questions?" mostly measures confidence and willingness to speak.

## Ask many questions, and hear from everyone

Rosenshine (2012) lists asking many questions and checking the responses of all students among his principles of instruction. The words "all students" matter. If only volunteers answer, you hear from the learners who already know.

**Whole-class response** means every learner answers at the same moment, so you see the whole picture at a glance. Options include:

- **Mini-whiteboards:** everyone writes an answer and holds it up on a signal.
- **Letter cards or fingers:** learners show A, B, C or D for a multiple-choice question.
- **Online polls:** useful in remote sessions, as long as you look at the spread of answers and not just the top choice.

With a single learner, the same principle applies differently. Ask them to answer before you say anything, then to explain their reasoning.

## Hinge questions

A **hinge question** is a quick diagnostic question placed at a turning point in the lesson, where you decide whether to move on. A good hinge question:

- takes a minute or two to answer and seconds to read;
- targets the one idea the next part of the lesson depends on;
- has wrong options that each match a specific misconception, so an answer tells you *why* someone is wrong;
- comes with a **decision rule** written in advance, such as: "If most answer correctly, move on and support the few individually. If a cluster chooses B, reteach that error with a new example."

Writing the rule in advance matters. In the moment it is tempting to see what you hoped to see.

## The wider evidence

These techniques are applications of **formative assessment**: gathering evidence of learning during teaching and using it to adapt. Black and Wiliam (1998) reviewed the research and argued that formative assessment can produce substantial learning gains, though later critics questioned how precisely those gains could be measured. Wiliam et al. (2004) worked with teachers who developed formative assessment practices and found improved student achievement.

## Worked example

Ms Osei teaches 28 pupils in Year 8. After two worked examples on percentage decrease, she asks a hinge question:

> A coat is reduced from £80 to £60. What is the percentage decrease?
> A) 25%  B) 33%  C) 20%  D) 75%

A is correct. B means dividing by the new price. C means reading the £20 difference as 20%. D means reporting the new price as a percentage of the old.

Her decision rule, written on her plan: "Move on if at least four in five are right. Otherwise reteach the most common error." Pupils show their cards. Her fictional count is 17 A, 8 B, 2 C and 1 D. That is 61% correct, below her threshold, with B the main error. She gives one more worked example that sets the two divisions side by side, then asks a parallel question. This time almost every card shows the right answer, and she moves on, noting the three pupils to check during practice.

## Real-world applications

- **Online workshop:** A facilitator runs a one-question poll after each segment and shares the spread of answers before discussing it.
- **One-to-one tutoring:** A tutor asks the learner to predict the next step of a worked example before revealing it.

## Common misconceptions

- **"Nods and silence mean understanding."** They mean nobody wants to speak. Ask everyone a question that requires an answer.
- **"A hinge question is just a quiz question."** It is defined by its diagnostic options and a decision rule that changes what happens next.
- **"Checking understanding slows the lesson down."** A minute of checking can prevent twenty minutes of practice built on a misunderstanding.

## How strong is the evidence?

- **Established**: Learners, especially lower performers, often misjudge their own understanding, so self-report is a weak check (Hacker et al., 2000; Bjork et al., 2013).
- **Established**: Rosenshine (2012) synthesises research on instruction into principles that include asking many questions and checking the responses of all learners.
- **Contested**: The precise size of gains from formative assessment. The direction is supported (Black & Wiliam, 1998; Wiliam et al., 2004), but how precisely the gains can be quantified has been questioned.
- Reasoned advice, not a tested finding: hinge questions and mini-whiteboards are practical ways to apply formative assessment. Use them because they gather evidence from every learner, not because of a known effect size.`,
          keyTerms: [
            {
              term: "Hinge question",
              definition: "A quick diagnostic question at a turning point in a lesson, whose answers decide whether to move on.",
            },
            {
              term: "Whole-class response",
              definition: "A technique in which every learner answers at the same time, such as with mini-whiteboards or cards.",
            },
            {
              term: "Decision rule",
              definition: "A rule written in advance that says what you will do for each pattern of answers.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Tally a hinge question",
            language: "javascript",
            code: `const responses = ["A", "B", "A", "C", "B", "A", "B", "A", "D", "B", "A", "A"];
const counts = { A: 0, B: 0, C: 0, D: 0 };
for (const r of responses) counts[r] = counts[r] + 1;
const percentCorrect = Math.round((100 * counts.A) / responses.length);
const decision = percentCorrect >= 80 ? "move on" : "reteach the B error";
console.log(percentCorrect + "% correct, " + counts.B + " chose B: " + decision);`,
            prompt: "This code tallies twelve learners' answers to a hinge question where A is correct, and applies a decision rule written in advance. What does it print?",
            accept: ["50% correct, 4 chose B: reteach the B error"],
            explain: "Six of the twelve answers are A, so 100 × 6 / 12 = 50% correct. Four learners chose B. Because 50 is below the threshold of 80, the rule says to reteach the error behind option B rather than move on.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A trainer finishes explaining a new booking system and asks, 'Is everyone happy with that?' Everyone nods. During practice, most trainees make the same mistake with cancellations.",
              prompt: "Which change would most improve the trainer's check?",
              options: [
                "Skip the check and give more practice time instead, so trainees discover their own mistakes as they go",
                "Ask the question more warmly, and pause longer, so that trainees feel safe enough to admit they are confused",
                "Ask everyone a cancellation question at once, with error-matched options and planned responses",
                "Ask the most experienced trainee to summarise the process aloud for the whole group",
              ],
              answer: 2,
              feedback: [
                "Practice built on a misunderstanding can strengthen the wrong procedure.",
                "Warmth helps, but self-report is still unreliable because learners often don't know they are confused.",
                "Correct: a whole-class hinge question gathers evidence from everyone and links it to a decision.",
                "This hears from the learner least likely to be confused.",
              ],
              explain: "Gather an answer from every learner on the key idea, and plan in advance how you will respond.",
            },
            {
              type: "single",
              prompt: "Which feature most distinguishes a hinge question from an ordinary quiz question?",
              options: [
                "Each wrong option reveals a misconception, and a decision rule says what happens next",
                "It is harder than ordinary questions, so only learners who truly understand get it right",
                "It is answered by one learner chosen at random, so nobody can opt out of thinking",
                "It is asked at the very end of the lesson, so it captures everything learners have covered",
              ],
              answer: 0,
              feedback: [
                "Correct: diagnostic options plus a decision rule make the question a hinge.",
                "Difficulty isn't the point; diagnostic power is.",
                "Everyone should answer so the result reflects the whole group.",
                "A hinge question comes at a turning point during the lesson, when you can still change course.",
              ],
              explain: "A hinge question is built to inform a decision during the lesson.",
            },
          ],
          takeaways: [
            "'Any questions?' measures confidence, not understanding.",
            "Use whole-class response so every learner answers the key question at the same time.",
            "Build hinge questions with diagnostic options and a decision rule written in advance.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A health and safety slide shows a factory floor plan. Hazards are numbered on the plan, and a numbered list explaining each hazard appears on the following slide.",
            prompt: "Which change best reflects the research on cognitive load?",
            options: [
              "Read both slides aloud word for word so nobody misses a hazard",
              "Add a third slide repeating the hazard list in a larger, clearer font",
              "Put a short label next to each hazard on the plan itself",
              "Add photos of past accidents to make the slide more vivid and memorable",
            ],
            answer: 2,
            feedback: [
              "Reading text that is on screen adds redundancy.",
              "Duplicating the list adds redundancy.",
              "Correct: integrating the labels removes split attention.",
              "Vivid but loosely related images may act as seductive details.",
            ],
            explain: "When learners must combine two sources, integrate them physically.",
          },
          {
            type: "multi",
            prompt: "Which of these are ways to manage intrinsic load without removing essential content? Select all that apply.",
            options: [
              "Adding an entertaining story to keep learners interested",
              "Showing each element on its own before showing interactions",
              "Segmenting the explanation into short steps",
              "Leaving out the hardest step to keep the explanation short",
              "Pre-teaching the names and roles of the parts",
            ],
            answers: [1, 2, 4],
            feedback: [
              "No: this adds extraneous load.",
              "Yes: isolated elements first reduce element interactivity at the start.",
              "Yes: segmenting spreads the load over time.",
              "No: this removes content learners need.",
              "Yes: pre-training reduces what must be processed during the main explanation.",
            ],
            explain: "Sequence intrinsic load; don't cut the learning itself.",
          },
          {
            type: "single",
            prompt: "A learner who already solves these problems confidently is given a fully worked example for every step. What does research suggest?",
            options: [
              "The guidance may now be redundant or harmful, so fade it or give problems to solve",
              "The learner should study twice as many examples so the method becomes fully secure first",
              "The learner should switch to unguided discovery for all new topics, as they no longer need help",
              "Fully worked examples always help, whatever the learner already knows about the topic",
            ],
            answer: 0,
            feedback: [
              "Correct: this is the expertise reversal effect (Kalyuga et al., 2003).",
              "More of the same redundant guidance won't help.",
              "Guidance should match prior knowledge; for new topics the learner may again be a novice.",
              "The benefit of worked examples depends on prior knowledge.",
            ],
            explain: "Match guidance to prior knowledge and fade it as expertise grows.",
          },
          {
            type: "fill",
            prompt: "Removing worked-example steps one at a time, starting from the last step, is called backward ____.",
            accept: ["fading"],
            explain: "Renkl and Atkinson (2003) described backward fading as a bridge from example study to problem solving.",
          },
          {
            type: "scenario",
            scenario: "A teacher's hinge question has four options. Option B is chosen by a third of the class, and every learner who chose B made the same error: dividing by the new value.",
            prompt: "What should the teacher do, according to a well-designed decision rule?",
            options: [
              "Give the B group extra practice on the same type of problem, without any further explanation, until they get it right",
              "Repeat the original explanation word for word, more slowly this time, to the B group",
              "Reteach that error with an example contrasting the two divisions, then recheck with a parallel question",
              "Move on, because most learners got it right and the B group can catch up in homework",
            ],
            answer: 2,
            feedback: [
              "Practice without addressing the misconception may strengthen the wrong procedure.",
              "The same explanation produced the error; it needs a new angle aimed at the misconception.",
              "Correct: the diagnostic option points to a specific error, which can be targeted and then rechecked.",
              "A third of the group with the same misconception is too many to leave.",
            ],
            explain: "Diagnostic options tell you why learners are wrong, so you can target the reteach.",
          },
          {
            type: "order",
            prompt: "Put these steps in a sensible order for an explanation segment in a lesson.",
            items: [
              "Pre-teach the key terms the explanation will use",
              "Model a worked example while thinking aloud",
              "Prompt learners to self-explain a step of the example",
              "Ask a hinge question that every learner answers at once",
              "Apply the decision rule: move on or reteach",
            ],
            explain: "Prepare the ground, model, make learners process the model, then check everyone and act on the evidence.",
          },
        ],
      },
    },
    {
      id: "practice-and-retrieval",
      title: "Practice and retrieval",
      summary: "Open lessons with retrieval, plan spaced review beyond the lesson, move learners from guided to independent practice, and design tasks that test whether learning transfers.",
      lessons: [
        {
          id: "retrieval-starters-and-spaced-review",
          title: "Retrieval starters and spaced review",
          objectives: [
            "Design a low-stakes retrieval starter that mixes recent and older content",
            "Plan spaced review of a lesson's content across later lessons",
            "Explain why a retrieval starter feels harder but helps more than a recap",
          ],
          body: `Imagine Marta, who teaches a weekly beginners' Spanish class for adults. She opens each session by putting last week's slides back up and talking through them, "to refresh everyone's memory". Learners nod along. It feels efficient. Research suggests that a few questions answered from memory would do far more.

## Why start with retrieval

Pulling information out of memory strengthens it. Roediger and Karpicke (2006) found that students who restudied a passage did better on a test five minutes later, but students who practised recall did better after two days and after a week. The restudiers were also more confident. Rowland (2014) found the testing effect robust across many studies, and larger when tests are followed by feedback and when retrieval is more effortful. In real classrooms, Agarwal, Nunes and Blunt (2021) found that most comparisons favoured retrieval practice.

A recap gives learners the answers. A retrieval starter asks them to produce the answers. The second feels harder and shows gaps, which is exactly why it helps.

## Designing a retrieval starter

A good starter takes five to eight minutes and has these features:

- **Low stakes.** No grades and no public ranking. The aim is practice, not judgement.
- **From memory.** Notes closed. Looking things up turns retrieval back into rereading.
- **Mixed ages of content.** Rosenshine (2012) recommends daily review plus weekly and monthly review. Include something from last lesson, something from a few weeks ago and something older.
- **Effortful but achievable.** Learners should succeed on most questions, but not without thinking.
- **Feedback straight after.** Go through the answers so errors are corrected. Errors followed by corrective feedback are often beneficial, and confidently held errors that get corrected tend to be well remembered (Metcalfe, 2017).
- **Some explanation, not just facts.** "Why do we use *estar* here?" asks for more than a word.

A free-recall "brain dump", in which learners write everything they remember about a topic for two minutes, is a simple alternative.

## Spaced review beyond the lesson

A single lesson, however good, is followed by forgetting. Spacing practice over time produces better long-term retention than massing it (Cepeda et al., 2006). The best gap depends on how long you need learners to remember. In a large online study, Cepeda et al. (2008) found that the ideal gap grew as the retention interval grew, and that gaps that were too short hurt more than gaps that were somewhat too long.

Rawson and Dunlosky (2011) support **successive relearning**: practise until correct, then relearn in later spaced sessions. Whether gaps should expand or stay equal is **contested**. Karpicke and Roediger (2007) found that expanding schedules helped short-term retention, while equal spacing helped long-term retention. For one lesson, equal or roughly weekly gaps are a sensible default.

Your lesson plan should therefore include *where its content will reappear*: in which later starters, and when.

## Worked example

Marta redesigns her week 4 opening:

1. "Write three sentences in Spanish about your daily routine." (last week)
2. "Translate: *the shop is closed*. Why is it *está* and not *es*?" (two weeks ago)
3. "Write the numbers 20 to 25." (week 1)
4. Two-minute brain dump: everything you remember about ordering food. (week 3)

Learners write their answers, then compare with a partner. Marta goes through the answers, asks who wrote *es* in question 2 and explains the difference again with a new example.

She then plans where today's topic, the past tense, will reappear. Today is day 1 of her plan, and her review gaps are a week, a week and then two weeks:

\`\`\`javascript
const lessonDay = 1;
const gaps = [7, 7, 14];
\`\`\`

That puts past-tense questions in the starters on days 8, 15 and 29, which are the next two sessions and the one after the half-term break.

## Real-world applications

- **Workplace training:** A trainer sends three recall questions by email a week after a course, with answers revealed after learners respond.
- **Online course:** Each module opens with a short ungraded quiz that includes questions from two modules earlier.
- **One-to-one tutoring:** A tutor starts each session by asking the learner to explain last session's key idea before looking at any notes.

## Common misconceptions

- **"A recap does the same job as a quiz."** A recap provides answers. Retrieval asks learners to produce them, which is what strengthens memory.
- **"If learners get starter questions wrong, the starter has failed."** Errors followed by feedback are useful, and they show you what needs reteaching.
- **"Spacing means repeating the whole lesson later."** A few well-chosen retrieval questions in later lessons are enough.

For more, see [Memory and Retrieval Basics](#/course/memory-and-retrieval-basics) and [Spaced Practice Planning](#/course/spaced-practice-planning).

## How strong is the evidence?

- **Established**: Retrieval practice improves long-term retention more than restudying, in laboratories and classrooms (Roediger & Karpicke, 2006; Rowland, 2014; Agarwal et al., 2021).
- **Established**: Spaced practice produces better long-term retention than massed practice (Cepeda et al., 2006).
- **Established**: Errors made during retrieval, followed by corrective feedback, are often beneficial (Metcalfe, 2017).
- **Contested**: Whether expanding review gaps beat equal gaps. Equal spacing did better for long-term retention in Karpicke and Roediger (2007).`,
          keyTerms: [
            {
              term: "Retrieval starter",
              definition: "A short, low-stakes set of questions at the start of a lesson that learners answer from memory.",
            },
            {
              term: "Spaced review",
              definition: "Returning to earlier material after gaps of days or weeks rather than practising it all at once.",
            },
            {
              term: "Successive relearning",
              definition: "Practising until correct, then relearning the same material in later spaced sessions.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Plan the review days",
            language: "javascript",
            code: `const lessonDay = 1;
const gaps = [7, 7, 14];
const reviews = [];
let day = lessonDay;
for (const gap of gaps) {
  day = day + gap;
  reviews.push(day);
}
console.log(reviews.join(", "));`,
            prompt: "Marta teaches the past tense on day 1 and plans review gaps of 7, 7 and 14 days. What does this code print?",
            accept: ["8, 15, 29"],
            explain: "Each review day is the previous day plus the next gap: 1 + 7 = 8, 8 + 7 = 15 and 15 + 14 = 29. Notice that the gaps are measured from the previous review, not from the lesson.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A trainer opens each session by showing last week's key slides and summarising them for five minutes. Learners say they find it reassuring.",
              prompt: "Which change is best supported by the evidence in this lesson?",
              options: [
                "Replace the recap with four low-stakes recall questions, including one from weeks ago, then the answers",
                "Give learners the slides to reread at home instead, and spend the five minutes on new content",
                "Keep the recap but make it longer, covering more of last week's slides in detail",
                "Replace the recap with a graded test on last week's content at the start of each session",
              ],
              answer: 0,
              feedback: [
                "Correct: retrieval with mixed ages of content and feedback strengthens memory more than a recap.",
                "Rereading is rated low utility (Dunlosky et al., 2013). Recall with feedback does more for retention.",
                "A longer recap is still re-presentation, which feels fluent but does less for retention.",
                "Retrieval starters work best when low-stakes, which keeps the focus on recall rather than on the grade.",
              ],
              explain: "Replace re-presentation with low-stakes recall plus feedback, and mix recent and older content.",
            },
            {
              type: "single",
              prompt: "In Roediger and Karpicke (2006), restudying beat recall practice on an immediate test, but recall practice won after a delay. What does this mean for judging a retrieval starter?",
              options: [
                "Retrieval practice only works for prose passages like those used in the study",
                "Learners' confidence at the end of the starter is the best guide to whether it worked",
                "Restudying is better, because the immediate test came first",
                "Judge it by what learners remember days later, not by how smoothly it went",
              ],
              answer: 3,
              feedback: [
                "Retrieval benefits have been found across many materials and settings (Rowland, 2014).",
                "Restudiers were more confident yet remembered less after a delay.",
                "The immediate advantage of restudying reversed by two days.",
                "Correct: the benefit of retrieval shows up after a delay, so short-term smoothness is a poor guide.",
              ],
              explain: "Performance during or just after practice can mislead; delayed tests show durable learning.",
            },
          ],
          takeaways: [
            "Open lessons with low-stakes questions answered from memory, mixing recent and older content, followed by feedback.",
            "Plan where each lesson's content will reappear in later starters, with gaps of days to weeks.",
            "Equal spacing is a sound default; claims that expanding gaps are better are contested.",
          ],
        },
        {
          id: "guided-to-independent-practice",
          title: "From guided to independent practice",
          objectives: [
            "Plan guided practice that keeps success high while learners build skill",
            "Use success rates to decide when to reduce support",
            "Explain when interleaved practice helps and when it may not",
          ],
          body: `Imagine Ms Osei again. Her Year 8 class has just answered the hinge question on percentage decrease correctly. The temptation is to hand out a worksheet of twenty problems and let everyone work alone. Rosenshine's principles suggest a step in between, and the step is where much of the learning happens.

## Guided practice

Rosenshine (2012) describes **guided practice** as the stage where learners practise new material with the teacher's close support: working problems together, thinking aloud, getting feedback quickly and correcting errors before they settle in. He suggests that an optimal success rate during practice is about 80%. Below that, learners may be practising errors. Well above it, the work may be too easy to stretch them.

Guided practice usually includes:

- **Prompts and partial solutions**, which are a form of **scaffolding**: temporary support that is removed as learners improve. The [Wikipedia article on instructional scaffolding](https://en.wikipedia.org/wiki/Instructional_scaffolding) gives an overview.
- **Frequent checks**, so you see every learner's work, not just volunteers'.
- **Immediate correction** of systematic errors, ideally by asking learners to explain the step that went wrong.

## Independent practice

**Independent practice** comes once learners can succeed with little support. Rosenshine (2012) includes independent practice among his principles. It works best once learners can already succeed, and the teacher still monitors. Its job is to build fluency and confidence until the skill feels automatic.

Ericsson, Krampe and Tesch-Römer (1993) described *deliberate practice*: effortful, targeted practice with feedback, usually designed by a teacher. It is a useful model for what good practice looks like. But Macnamara, Hambrick and Oswald (2014) found that deliberate practice explained only part of the differences in performance, and a much smaller share in education than in some other domains. Practice matters a great deal, but it is not everything.

## Mixing problem types

Once learners have met several related problem types, consider **interleaving**: mixing them in one practice set instead of practising each type in its own block. Rohrer and Taylor (2007) found that shuffled maths practice looked worse during practice but produced much better delayed test performance. Rohrer, Dedrick and Stershic (2015) found a similar benefit in real classrooms.

Interleaving is not always better. Brunmair and Richter (2019) found the benefit is strongest when categories are similar and easy to confuse, and that it may not help, or may hurt, with some materials. It works because learners must decide *which* method a problem needs. So interleave problem types that learners mix up, not unrelated topics.

## Worked example

Ms Osei plans the twenty minutes after the hinge question:

1. **Guided, minutes 1 to 8.** Four problems on mini-whiteboards. For each, pupils write the answer, she scans the boards, and a pupil explains one correct method aloud. She counts correct boards each time.
2. **Decision.** Her rule: if at least four in five boards are correct on the last two problems, move on. Otherwise, do two more guided problems with a partial solution on the board.
3. **Partly faded, minutes 9 to 12.** Two problems with only the first step written.
4. **Independent and interleaved, minutes 13 to 20.** A set of eight problems mixing percentage increase, percentage decrease and finding a percentage of an amount, which pupils learned last month. The mix forces pupils to decide which calculation each problem needs.
5. **Monitoring.** She circulates, starting with the three pupils she noted after the hinge question.

## Real-world applications

- **Driving instruction:** An instructor talks a learner through junctions on a quiet road, then gradually stops prompting, then moves to busier roads.
- **Software training:** Trainees complete a task with a checklist on screen, then with the checklist hidden, then on a new type of record.
- **Music teaching:** A teacher plays a phrase with the student, then lets the student play alone, then mixes it with earlier phrases.

## Common misconceptions

- **"Independent practice should start as soon as the explanation ends."** Without guided practice, learners may rehearse errors.
- **"A 100% success rate means practice is going well."** It may mean the work is too easy to stretch learners.
- **"Interleaving always beats blocking."** It helps most when learners must tell similar problem types apart.

For more on designing practice, see [Designing Practice Activities](#/course/designing-practice-activities).

## How strong is the evidence?

- **Established**: Rosenshine (2012) synthesises research on instruction into principles that include guided practice with checks and feedback before independent work.
- **Established**: Interleaving similar problem types improves delayed performance in mathematics, in experiments and classrooms (Rohrer & Taylor, 2007; Rohrer et al., 2015).
- **Contested**: How widely interleaving helps. The benefit varies a lot with the material (Brunmair & Richter, 2019).
- **Unsupported**: The strong claim that practice alone explains expert performance (Macnamara et al., 2014).`,
          keyTerms: [
            {
              term: "Guided practice",
              definition: "Practice with close teacher support, frequent checks and quick correction, before learners work alone.",
            },
            {
              term: "Independent practice",
              definition: "Practice learners complete alone once they can succeed with little support, to build fluency.",
            },
            {
              term: "Interleaving",
              definition: "Mixing different but related problem types in one practice set, so learners must choose the right method.",
            },
          ],
          exercise: {
            type: "order",
            title: "Sequence the practice",
            prompt: "A trainer has just explained how to calculate a shift rota's total hours. Put these practice steps in the order that best follows this lesson.",
            items: [
              "Work two problems together, with trainees calling out each step",
              "Trainees solve two problems on whiteboards while the trainer checks every board",
              "Apply the decision rule: move on if most boards are correct, otherwise add a partly solved example",
              "Trainees solve problems with only the first step given",
              "Trainees work alone on a mixed set that includes overtime and break deductions from earlier sessions",
            ],
            explain: "Practice moves from joint work to supported individual work with checks, then a planned decision, then faded support, and finally independent, interleaved practice.",
          },
          check: [
            {
              type: "scenario",
              scenario: "During guided practice, a tutor notices that her learner is getting only about half of the problems right, mostly through the same error.",
              prompt: "What does Rosenshine's guidance suggest?",
              options: [
                "Move to independent practice so the learner can work out the error alone",
                "Give a longer set of the same problems for homework, so the method becomes automatic",
                "Switch to a new topic and come back to this one later, once the learner feels fresher",
                "Stay in guided practice: tackle the error with a new example and more support first",
              ],
              answer: 3,
              feedback: [
                "Independent practice with a systematic error is likely to strengthen the error.",
                "More unsupported practice risks embedding the mistake.",
                "Leaving the error unaddressed means it will still be there later.",
                "Correct: a success rate well below about 80% suggests the learner is practising errors and needs more support.",
              ],
              explain: "Use success rates during guided practice to decide when to reduce support.",
            },
            {
              type: "single",
              prompt: "Which practice set is the best candidate for interleaving?",
              options: [
                "A French vocabulary list and a set of algebra problems, mixed together in one session",
                "Problems on area of rectangles, triangles and trapeziums, which learners often confuse",
                "Questions on a topic learners have not yet been taught, mixed with familiar revision items",
                "Twenty identical long-division problems, set as a single block for homework",
              ],
              answer: 1,
              feedback: [
                "Mixing unrelated topics doesn't create the need to discriminate between methods.",
                "Correct: similar, easily confused problem types are where interleaving helps most (Brunmair & Richter, 2019).",
                "Interleaving is for practice on types learners have already met.",
                "Identical problems can't be interleaved and don't require choosing a method.",
              ],
              explain: "Interleave problem types learners must tell apart, after they have learned each one.",
            },
          ],
          takeaways: [
            "Guided practice with checks and quick correction comes before independent practice.",
            "Rosenshine suggests a success rate of about 80% during practice; use it to decide when to fade support.",
            "Interleave similar problem types that learners confuse, once each type has been taught.",
          ],
        },
        {
          id: "designing-transfer-tasks",
          title: "Designing transfer tasks",
          objectives: [
            "Describe how far a transfer task is from the learning context using Barnett and Ceci's dimensions",
            "Design a transfer task that keeps the deep structure but changes surface features",
            "Use comparison and bridging prompts to make transfer more likely",
          ],
          body: `Imagine Dev's apprentices at the end of his percentage lesson. They can calculate percentage increases on the worksheet without error. The next week, one of them reads a supplier's email: "Good news: butter is now 50% cheaper, down from £6 to £4 a pack." Will she notice that the supplier has made the very error she learned to avoid? Learning that only works in the setting where it was learned is fragile. **Transfer** is using it somewhere new.

## How far is the transfer?

Barnett and Ceci (2002) proposed a taxonomy for describing transfer. It has *content* dimensions (what is transferred, such as a procedure or a principle) and *context* dimensions: knowledge domain, physical context, time, function, social context and modality. A task is "near" when it differs on few dimensions and "far" when it differs on many.

For Dev's lesson, a new price problem on a worksheet is near transfer. Spotting the error in a supplier's email the following week differs in time, function and physical context, so it is farther.

## Why transfer often fails

People often fail to use what they know. Gick and Holyoak (1980) gave people a story whose solution was analogous to a medical problem. Few spontaneously used the story to solve the problem, but many more did once they were given a hint to use it. Chi, Feltovich and Glaser (1981) found that novices grouped physics problems by surface features, such as "inclined planes", while experts grouped them by underlying principles. Novices see the surface; transfer needs the structure.

## What helps

- **Compare cases.** Gick and Holyoak (1983) found that comparing two analogous stories helped people form an abstract schema and improved transfer. Gentner, Loewenstein and Thompson (2003) found that comparing two cases side by side improved transfer more than studying them separately.
- **Practise retrieval with new questions.** Butler (2010) found that repeated testing improved performance on new inferential questions, even in a different domain. Pan and Rickard (2018) found that retrieval practice benefits transfer to a moderate degree on average, more with elaborated feedback.
- **Bridge deliberately.** Salomon and Perkins (1989) called deliberate, mindful abstraction the "high road" to transfer. Prompts such as "What is the general rule here?" and "Where else might this come up?" push learners onto it.
- **Vary the surface.** Use several contexts that share the same structure, so learners see what stays the same.

Be realistic. Sala and Gobet (2017) found little evidence that training in chess, music or working memory transfers to general cognitive or academic abilities. Aim for transfer to related situations, not to everything.

## Designing a transfer task

A good transfer task for one lesson:

1. **Keeps the deep structure** of what was taught.
2. **Changes the surface:** a new context, format or purpose.
3. **Does not cue the method.** It does not say "use percentage change".
4. **Is scored against the same success criteria.**

## Worked example

Dev designs three tasks of increasing distance. The first two are in-lesson practice; the third is the transfer item on his exit ticket:

| Task | What changes | Distance |
|---|---|---|
| Find the percentage increase from £2.50 to £3.00 | New numbers only | Near |
| A recipe used 400 g of sugar and now uses 300 g. By what percentage has the sugar been reduced? | New context, decrease, grams not pounds | Moderate |
| The supplier's email claims butter is "50% cheaper", down from £6 to £4. Is the claim right? Explain. | New function (checking a claim), new format, no cue | Farther |

Before the final task, he has learners compare the flour and sugar problems and write one sentence describing what they have in common: "the change divided by the starting amount". The supplier question is the fourth exit-ticket item, so he can see whether transfer happened.

## Real-world applications

- **Workplace training:** A customer-service course ends with a realistic complaint in a format staff have not seen, such as a social-media post rather than an email.
- **Science teaching:** After learning about heat transfer with cooking examples, pupils explain why a coat keeps them warm.

## Common misconceptions

- **"If learners can do the practice problems, they can use the idea anywhere."** Transfer to new contexts often fails without comparison and bridging.
- **"Far transfer is easy to train with general brain exercises."** The evidence for broad far transfer from such training is weak.
- **"A transfer task should tell learners which method to use."** Cueing the method removes the hardest part: recognising when it applies.

For more, see [Learning Transfer Research](#/course/learning-transfer-research) and the [Wikipedia article on transfer of learning](https://en.wikipedia.org/wiki/Transfer_of_learning).

## How strong is the evidence?

- **Established**: Novices tend to focus on surface features and often fail to transfer spontaneously without hints (Chi et al., 1981; Gick & Holyoak, 1980).
- **Established**: Comparing analogous cases improves transfer (Gick & Holyoak, 1983; Gentner et al., 2003).
- **Established**: Retrieval practice benefits transfer to new questions, to a moderate degree on average (Butler, 2010; Pan & Rickard, 2018).
- **Unsupported**: Broad far transfer from brain-training, chess or music training to general academic ability (Sala & Gobet, 2017).`,
          keyTerms: [
            {
              term: "Transfer",
              definition: "Using what was learned in a situation that differs from the one in which it was learned.",
            },
            {
              term: "Near and far transfer",
              definition: "Transfer to situations that differ on few or on many dimensions from the learning context.",
            },
            {
              term: "Bridging prompt",
              definition: "A question that asks learners to state a general principle or think of where else it applies.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Near or far?",
            prompt: "A first-aid trainer has taught learners to place an unresponsive, breathing adult in the recovery position in a training room. Classify each later task as nearer or farther transfer.",
            categories: ["Nearer transfer", "Farther transfer"],
            items: [
              {
                text: "Place a different volunteer in the recovery position in the same room the next day",
                category: "Nearer transfer",
              },
              {
                text: "Decide what to do for a person collapsed in a narrow corridor where the usual position is awkward",
                category: "Farther transfer",
              },
              {
                text: "Repeat the procedure on the training mannequin at the end of the session",
                category: "Nearer transfer",
              },
              {
                text: "Explain to a worried bystander, months later, why the person is being turned on their side",
                category: "Farther transfer",
              },
              {
                text: "Place a volunteer in the position while the trainer talks them through it",
                category: "Nearer transfer",
              },
              {
                text: "Adapt the approach for a casualty with a suspected injury to one arm, without being told how",
                category: "Farther transfer",
              },
            ],
            explain: "Nearer tasks differ on few of Barnett and Ceci's dimensions: same context, same function, soon after. Farther tasks change several at once, such as physical setting, time, function (explaining rather than doing) or the need to adapt without a cue.",
          },
          check: [
            {
              type: "scenario",
              scenario: "After teaching how to calculate a mean, a teacher's 'transfer task' says: 'Use the mean formula to find the average of these five test scores.'",
              prompt: "What is the main weakness of this task as a test of transfer?",
              options: [
                "It names the method and keeps the context, so it can't show whether learners know when to use a mean",
                "It should ask for the median instead, which is a harder and more realistic statistic",
                "Test scores are not a realistic context, so learners can't see why the mean matters",
                "Five scores are too few for a meaningful mean, so the task can't show whether learners can really calculate one",
              ],
              answer: 0,
              feedback: [
                "Correct: naming the method and keeping the context removes the need to recognise when the idea applies.",
                "Switching to a different statistic doesn't test transfer of the mean.",
                "Test scores are realistic; the problem is that nothing about the task has changed.",
                "Five values are fine for practising a mean.",
              ],
              explain: "Transfer tasks change the surface, keep the structure and avoid naming the method.",
            },
            {
              type: "single",
              prompt: "Which activity is most likely to help learners transfer a principle, according to Gentner et al. (2003)?",
              options: [
                "Comparing two different cases side by side and stating what they share",
                "Memorising a precise definition of the principle and testing it from memory",
                "Studying one rich case in great detail, including all its specific features",
                "Studying two cases on separate days, so each gets full attention",
              ],
              answer: 0,
              feedback: [
                "Correct: side-by-side comparison helped learners abstract the shared principle.",
                "A definition alone doesn't help learners recognise the principle in new cases.",
                "One case makes it hard to separate the principle from the surface details.",
                "Separate study gave less transfer than direct comparison.",
              ],
              explain: "Comparison helps learners see the deep structure that cases share.",
            },
          ],
          takeaways: [
            "Describe how far a transfer task is by the dimensions it changes: domain, setting, time, function, social context and modality.",
            "Design transfer tasks that keep the deep structure, change the surface and don't name the method.",
            "Comparison, retrieval with new questions and bridging prompts make transfer more likely; broad far transfer is unlikely.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A course leader wants to compare two ways of opening sessions: a five-minute recap of last week's slides, or five retrieval questions with feedback. She plans to judge them by how confident learners feel at the end of each session.",
            prompt: "What is the main problem with her plan?",
            options: [
              "Five questions are too few to make any real difference compared with a five-minute recap",
              "Nothing major: confidence at the end of a session is the best available measure of how much was learned",
              "She should judge them by how long each opening takes, since lesson time is the scarcest resource",
              "End-of-session confidence misleads; retrieval feels worse but wins after a delay",
            ],
            answer: 3,
            feedback: [
              "Short, regular retrieval starters are a common and effective format.",
              "Confidence often misleads, especially after fluent restudying.",
              "Duration matters practically, but it isn't a measure of learning.",
              "Correct: Roediger and Karpicke (2006) found restudiers more confident but worse after a delay.",
            ],
            explain: "Use a delayed test of learning, not end-of-session confidence, to compare the two openings.",
          },
          {
            type: "multi",
            prompt: "Which features belong in a well-designed retrieval starter? Select all that apply.",
            options: [
              "A mix of content from last lesson and from several weeks ago",
              "Feedback on the answers straight afterwards",
              "Questions answered from memory, with notes closed",
              "Answers displayed on screen while learners write",
              "Grades recorded for each learner's score",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: daily, weekly and monthly review (Rosenshine, 2012).",
              "Yes: feedback corrects errors and strengthens the benefit (Rowland, 2014).",
              "Yes: recall from memory is the active ingredient.",
              "No: showing the answers turns retrieval back into reading.",
              "No: low stakes keeps the focus on recall rather than on the score.",
            ],
            explain: "Low-stakes recall of mixed-age content with prompt feedback.",
          },
          {
            type: "single",
            prompt: "During guided practice, nearly every learner is getting every problem right instantly. What does this suggest?",
            options: [
              "Guided practice is going perfectly, so it should continue exactly as planned to the end",
              "Learners should go back to studying worked examples to consolidate the method further",
              "The work may be too easy to stretch them, so reduce support or raise the challenge",
              "The success rate is too high; ideally it should be about 50% during guided practice",
            ],
            answer: 2,
            feedback: [
              "Near-perfect, effortless success suggests learners are ready for less support.",
              "Worked examples would add redundant guidance for learners who can already do this.",
              "Correct: Rosenshine suggests a high success rate of about 80%, not near-perfect ease.",
              "A 50% success rate risks practising errors.",
            ],
            explain: "A high but not perfect success rate keeps practice productive.",
          },
          {
            type: "fill",
            prompt: "Mixing different but related problem types in one practice set, so learners must choose the right method, is called ____.",
            accept: ["interleaving", "interleaved practice"],
            explain: "Interleaving helps most when the problem types are similar and easy to confuse (Brunmair & Richter, 2019).",
          },
          {
            type: "scenario",
            scenario: "A trainer teaches staff to spot phishing emails using five example emails from a fake bank. At the end, staff correctly flag five more fake-bank emails. A month later, many fall for a phishing message that looks like a delivery-company text.",
            prompt: "Which redesign would most improve transfer?",
            options: [
              "Use phishing examples from banks, couriers and workplace systems, have staff compare them, and test with a new format",
              "Use ten fake-bank emails instead of five, so staff see a wider range of bank scams",
              "Give staff a printed list of bank phishing examples to keep at their desks for reference",
              "Repeat the same session every month, so the warning signs stay fresh in staff memory",
            ],
            answer: 0,
            feedback: [
              "Correct: varied surfaces, comparison and a test in a new format target the deep structure.",
              "More examples with the same surface don't help learners see beyond it.",
              "A list of one type of example keeps attention on surface features.",
              "Repeating the same narrow examples spaces them but doesn't broaden transfer.",
            ],
            explain: "Vary the surface, prompt comparison and abstraction, and check transfer with an unfamiliar format.",
          },
          {
            type: "short",
            prompt: "Explain why a lesson plan should say where its content will reappear after the lesson, and give one example of how you would do this.",
            modelAnswer: "Forgetting begins after any single lesson, and spaced retrieval produces better long-term retention than practice in one block. Planning where content will reappear makes sure it is retrieved again after useful gaps. For example, I would add two questions on today's topic to the retrieval starters one week and three weeks later, with feedback, and note this in the plan.",
            keyPoints: [
              "Forgetting follows a single lesson",
              "Spaced retrieval improves long-term retention compared with massed practice",
              "A concrete plan: specific later lessons or dates, with retrieval questions and feedback",
            ],
          },
        ],
      },
    },
    {
      id: "feedback-motivation-inclusion",
      title: "Feedback, motivation and inclusion",
      summary: "Plan feedback that learners can use, support motivation and agency without bribes or slogans, and design materials that every learner can access.",
      lessons: [
        {
          id: "planning-feedback",
          title: "A feedback plan",
          objectives: [
            "Explain what makes feedback useful, using Ramaprasad, Sadler and Hattie and Timperley",
            "Explain why some feedback reduces performance",
            "Plan where, how and when feedback happens in a single lesson, including time for learners to act on it",
          ],
          body: `Imagine Lee, who teaches a small group of adult learners preparing for a writing qualification. He spends Sunday evening marking twelve paragraphs. Each gets a mark out of ten and a comment such as "Good effort! Watch your structure." On Monday, learners look at the mark, compare it with a neighbour's and put the sheet away. Nobody's next paragraph is any different.

## What feedback is for

Ramaprasad (1983) defined feedback as information about the gap between an actual and a reference level that is *used* to alter the gap. Information that nobody acts on is not yet feedback in this sense.

Sadler (1989) said a learner needs three things to improve: a concept of the standard, a way to compare their work with it and a way to act to close the gap. Hattie and Timperley (2007) turned this into three questions: *Where am I going?* (feed up), *How am I going?* (feed back) and *Where to next?* (feed forward). They also described four levels of feedback: about the **task**, the **process** used, the learner's **self-regulation**, and the **self** as a person. Praise directed at the self, such as "You're so clever", was the least effective.

## Feedback can backfire

Feedback is not automatically good. Kluger and DeNisi (1996) found that feedback improved performance on average, but over one third of feedback interventions reduced performance. Feedback that drew attention to the self, rather than the task, tended to be less effective. Wisniewski, Zierer and Hattie (2020) found a positive average effect with large variation, and that information-rich feedback worked better than simple rewards, punishment or praise.

Grades can crowd out comments. In one experiment with school pupils, Butler (1988) found that comments alone sustained interest and performance better than grades alone or grades with comments. It was a single study, so generalise with care.

## Designing feedback that gets used

Shute (2008) recommends feedback that is elaborated, specific and focused on the task, delivered in manageable units. She notes that the best timing depends on the task and the learner. Carless and Boud (2018) add that learners need **feedback literacy**: appreciating feedback, making judgements about quality, managing their feelings and, crucially, taking action.

Practical rules for one lesson:

- **Make it about the task or process,** and say what to do next.
- **Limit it to one or two points** a learner can act on now.
- **Build in time to act,** such as ten minutes to redraft one sentence.
- **Use whole-class feedback** for common errors, so individual comments can be brief.
- **Link it to the success criteria,** so learners can check their own work.

## A feedback plan

A feedback plan answers three questions for each point in the lesson: *What evidence will I see? What feedback will learners get? When will they act on it?* In a single lesson, the main feedback points are usually the retrieval starter, the hinge question, guided practice and the exit ticket.

## Worked example

Lee rewrites his plan for next week's lesson on paragraph structure.

| Point | Evidence | Feedback | Learners act by |
|---|---|---|---|
| Starter | Answers to three recall questions | Go through answers; correct errors | Fixing their own answers |
| Hinge question | Which of four topic sentences each learner picks | Discuss why the best option works | Answering a parallel question |
| Guided practice | Drafts of one paragraph | Spoken, task-level prompts while he circulates | Revising on the spot |
| Exit ticket | One new paragraph | Next lesson: whole-class sheet of the two most common issues, plus one coded comment each | Ten minutes of redrafting at the start of the next lesson |

His comments change too. "Good effort! Watch your structure" becomes "Your second sentence introduces a new point before you've finished the first. Move it to a new paragraph, then add one sentence of evidence for your first point." No mark out of ten this time: learners check their redraft against the success criteria instead.

## Real-world applications

- **Workplace coaching:** A manager gives one specific observation after a sales call and asks the trainee to try one change on the next call.
- **Online course:** Automated quiz feedback explains why each wrong option is wrong, then offers a similar question.

## Common misconceptions

- **"More feedback is better."** Too many comments overwhelm. One or two actionable points are more likely to be used.
- **"Praise motivates, so add plenty."** Praise about the person carries little information and is the least effective level.

For much more, see [Feedback That Improves Learning](#/course/feedback-that-improves-learning).

## How strong is the evidence?

- **Established**: Feedback improves performance on average, but over one third of feedback interventions reduced performance (Kluger & DeNisi, 1996), and effects vary widely (Wisniewski et al., 2020).
- **Established**: Information-rich, task-focused feedback tends to work better than praise, rewards or comments about the self (Hattie & Timperley, 2007; Wisniewski et al., 2020).
- **Unsupported**: That comments alone always beat grades with comments. One experiment found that comments alone sustained interest and performance better (Butler, 1988), but a single study cannot show "always".
- **Contested**: The best timing for feedback. Shute (2008) concludes that it depends on the task and the learner.`,
          keyTerms: [
            {
              term: "Formative feedback",
              definition: "Information about the gap between current and desired performance that a learner uses to close the gap.",
            },
            {
              term: "Feed forward",
              definition: "Feedback that answers 'Where to next?' by saying what to do to improve.",
            },
            {
              term: "Feedback literacy",
              definition: "Learners' capacity to appreciate feedback, judge quality, manage their feelings and act on it.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the comment to its level",
            prompt: "Match each feedback comment on a learner's science report to the level it works at, using Hattie and Timperley's (2007) four levels.",
            pairs: [
              ["Your results table is missing the units for temperature", "Task"],
              [
                "You drew your conclusion before checking whether the two trials agreed; compare them first next time",
                "Process",
              ],
              [
                "Before you hand in, check your report against the three success criteria and mark where each is met",
                "Self-regulation",
              ],
              ["You're a natural scientist!", "Self"],
            ],
            explain: "Task feedback addresses the work itself, process feedback the method used, self-regulation feedback how learners monitor their own work, and self feedback the person. Self-level praise carries the least usable information.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A trainer returns written assignments with a grade and a long paragraph of comments on each. Next week, the same problems appear in the next assignment.",
              prompt: "Which change is best supported by the evidence in this lesson?",
              options: [
                "Give grades only, because the long comments are clearly being ignored and take hours to write",
                "Give one or two task-focused comments on what to do next, drop this draft's grade, and give time to revise",
                "Write even longer, more detailed comments so that no problem in the assignment is missed",
                "Add praise at the start of every comment to boost motivation before the criticism lands",
              ],
              answer: 1,
              feedback: [
                "A grade alone tells learners nothing about what to change.",
                "Correct: brief, actionable comments, no competing grade and time to act make feedback more likely to be used.",
                "Long comments overwhelm, and without time to act they are still unlikely to be used.",
                "Praise about the person carries little information and is the least effective level.",
              ],
              explain: "Feedback works when learners use it: keep it focused, actionable and followed by time to act.",
            },
            {
              type: "single",
              prompt: "Kluger and DeNisi (1996) found that over one third of feedback interventions reduced performance. Which feature was associated with less effective feedback?",
              options: [
                "Being specific about what in the task needs to change",
                "Including a suggestion for the next step to take",
                "Being given soon after the task was completed",
                "Drawing attention to the self rather than the task",
              ],
              answer: 3,
              feedback: [
                "Specific, task-focused feedback tends to be more effective.",
                "Suggesting a next step is a feature of useful feedback.",
                "Timing effects depend on the task and learner; this was not the feature they highlighted.",
                "Correct: feedback that directs attention to the self tends to be less effective.",
              ],
              explain: "Keep feedback on the task and the process, not on the learner as a person.",
            },
          ],
          takeaways: [
            "Feedback is only feedback when learners use it to close a gap.",
            "Keep feedback task- or process-focused, brief and actionable; self-level praise is least effective.",
            "Plan where feedback happens in the lesson and when learners will act on it.",
          ],
        },
        {
          id: "motivation-and-agency-in-the-lesson",
          title: "Motivation and agency in the lesson",
          objectives: [
            "Use expectancy–value theory to diagnose why a learner may not engage",
            "Plan autonomy-supportive moves within a structured lesson",
            "Evaluate claims about rewards, praise and mindset interventions",
          ],
          body: `Imagine Claire, who teaches a compulsory spreadsheet course for office staff. Most of them did not choose to be there. Claire cannot make anyone want to learn. She can design a lesson that makes engagement more likely.

## Expectancy and value

Wigfield and Eccles (2000) describe motivation through two questions a learner asks, usually without noticing:

- **Can I do this?** This is *expectancy of success*.
- **Is it worth doing?** This is *subjective task value*, which has four parts: interest, attainment value (importance to who I am), utility value (usefulness for my goals) and cost (effort, time, anxiety or what I give up).

Both matter. A task that seems valuable but impossible is avoided, and so is one that seems easy but pointless. So diagnose before you design: is the problem low expectancy, low value, high cost or a mix?

## Raising expectancy

Bandura (1977) described four sources of **self-efficacy**: mastery experiences, vicarious experience (seeing similar people succeed), verbal persuasion and physiological or emotional states. Mastery experience is usually the strongest. That makes the lesson's structure a motivational tool. A well-pitched retrieval starter, a clear worked example and guided practice with a high success rate give learners early, genuine success.

## Raising value

In one study, Hulleman and Harackiewicz (2009) found that asking high-school science students to write about the relevance of course material to their own lives raised interest and grades, especially for students with low expectations of success. A short prompt, such as "Write two sentences about where you could use this in your job", is cheap to include.

Reduce cost where you can: clear instructions, no needless public exposure and enough time.

## Autonomy support

Self-determination theory (Ryan & Deci, 2000) proposes three basic needs: **autonomy**, **competence** and **relatedness**. Autonomy support does not mean letting learners do whatever they like. It means:

- offering meaningful choices within a clear structure, such as which of two problems to tackle first;
- explaining the reason for each task;
- acknowledging that a task may feel hard or dull;
- using invitational language ("You might try…") rather than controlling language ("You must…").

## Rewards, praise and mindset

Deci, Koestner and Ryan (1999) found that expected, tangible rewards that depend on doing a task tended to undermine free-choice intrinsic motivation, while positive verbal feedback tended to enhance it. The size and generality of undermining effects has been debated, so "rewards always backfire" goes too far. Kerr (1975) warned of a related trap: reward systems often reward the wrong behaviour. Give prizes for the fastest quiz answers and you reward speed, not thinking.

Mueller and Dweck (1998) found that children praised for intelligence persisted less after a setback than those praised for effort. "Praise the process, not the person" is plausible advice, but its effect size is contested. Growth-mindset interventions show a weak overall link to achievement and small average effects, possibly larger for some groups (Sisk et al., 2018). Yeager et al. (2019) found a small average improvement among lower-achieving students, which depended on school context.

Ames (1992) described classroom *goal structures*. A mastery structure, which emphasises improvement and understanding, encourages different behaviour from a performance structure, which emphasises ranking and comparison.

## Worked example

Claire's analysis: most staff value the skill (they use spreadsheets daily) but have low expectancy and high anxiety. Her plan:

1. **Early mastery.** The first task is one everyone can complete with a worked example beside it.
2. **Utility in their own words.** After the first formula: "Write one task in your own job where this would save time."
3. **Choice within structure.** Guided practice offers two datasets: sales figures or staff rotas.
4. **Lower cost.** Answers go on private mini-whiteboards, never read out by name.
5. **Mastery goal structure.** At the end, each learner compares their exit ticket with their own diagnostic, not with anyone else's.
6. **No prizes.** She drops the chocolate for the fastest answer.

## Real-world applications

- **Adult literacy:** A tutor lets learners choose between two real-world texts for practice, both chosen to fit the objective.
- **University lecture:** A lecturer adds a two-minute relevance-writing prompt after introducing a statistical method.

## Common misconceptions

- **"Motivation must come first, then learning."** Success builds motivation, so a well-structured lesson is itself motivating.
- **"Autonomy means no structure."** Autonomy support works within clear structure and expectations.

See also [Motivation and Learner Agency](#/course/motivation-and-learner-agency).

## How strong is the evidence?

- **Established**: Expectancy of success and subjective task value both shape learners' choices and persistence (Wigfield & Eccles, 2000).
- **Established**: Mastery experiences are usually the strongest source of self-efficacy (Bandura, 1977).
- **Contested**: That rewards always undermine motivation. Expected tangible rewards tended to, but the size and generality of the effect are debated (Deci et al., 1999).
- **Contested**: The size of growth-mindset intervention effects, which were small on average and context-dependent (Sisk et al., 2018; Yeager et al., 2019).
- One study found that asking learners to write about relevance raised interest and grades, especially for students with low expectations of success (Hulleman & Harackiewicz, 2009).`,
          keyTerms: [
            {
              term: "Expectancy–value theory",
              definition: "The view that choice and persistence depend on expecting success and valuing the task.",
            },
            {
              term: "Self-efficacy",
              definition: "A person's belief that they can succeed at a particular task.",
            },
            {
              term: "Autonomy support",
              definition: "Offering meaningful choice, explaining reasons and acknowledging learners' perspective, within clear structure.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Supportive or controlling?",
            prompt: "Sort each teacher move by whether it is more autonomy-supportive or more controlling.",
            categories: ["Autonomy-supportive", "Controlling"],
            items: [
              {
                text: "\"You can start with either problem A or problem B; both practise the same skill.\"",
                category: "Autonomy-supportive",
              },
              {
                text: "\"You must finish all ten questions or you'll stay behind.\"",
                category: "Controlling",
              },
              {
                text: "\"We're practising this because you'll need it to check your own payslips.\"",
                category: "Autonomy-supportive",
              },
              {
                text: "\"This part is tedious, I know. It gets quicker once the steps are familiar.\"",
                category: "Autonomy-supportive",
              },
              {
                text: "Offering a prize to whoever finishes first",
                category: "Controlling",
              },
              {
                text: "\"Do it my way, because I said so.\"",
                category: "Controlling",
              },
            ],
            explain: "Autonomy-supportive moves offer meaningful choice, give reasons and acknowledge feelings, within clear expectations. Controlling moves rely on pressure, threats, contingent prizes or authority without explanation.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A learner in an evening accounting class says: 'I can see why bookkeeping matters for my business, but I'm just no good with numbers, so there's no point trying.'",
              prompt: "Using expectancy–value theory, what is the main issue and the best response?",
              options: [
                "Low attainment value: tell them that good people are good at maths and should aim high",
                "Low expectancy: build early mastery experiences with a worked example and guided practice",
                "Low utility value: explain at length why bookkeeping matters for running their own business",
                "High interest: give harder problems to keep them engaged and stretch them further",
              ],
              answer: 1,
              feedback: [
                "This links worth to maths ability, which is unhelpful and inaccurate.",
                "Correct: the learner already sees the value; the barrier is expecting failure, and mastery experiences are the strongest source of self-efficacy.",
                "They already see the utility, so more explanation targets the wrong component.",
                "Harder problems would lower expectancy further.",
              ],
              explain: "Diagnose which component is low. Here it is expectancy, so build genuine early success.",
            },
            {
              type: "single",
              prompt: "A teacher plans to award points to the first learner to shout out each answer in a retrieval quiz. What is the main risk, given this lesson?",
              options: [
                "It rewards speed over careful recall and leaves slower learners out of the retrieval",
                "It will make the quiz too long, because play stops each time points are awarded and counted",
                "Points always destroy intrinsic motivation for every learner who receives them",
                "Retrieval quizzes should stay serious, so competitive games have no place in them",
              ],
              answer: 0,
              feedback: [
                "Correct: this rewards A (speed) while hoping for B (everyone retrieving), as Kerr (1975) warned.",
                "Length isn't the issue.",
                "Undermining effects are real for some expected rewards but not universal; the claim is contested.",
                "Enjoyment is fine; the problem is what the design rewards.",
              ],
              explain: "Check what a reward system actually rewards, and whether every learner still does the thinking.",
            },
          ],
          takeaways: [
            "Diagnose motivation with expectancy and value: can I do it, and is it worth it?",
            "Early mastery, learner-generated relevance and choice within structure support motivation.",
            "Treat claims that rewards always backfire, or that mindset interventions transform results, as contested.",
          ],
        },
        {
          id: "inclusive-and-accessible-design",
          title: "Inclusive and accessible design",
          objectives: [
            "Apply plain-language principles to lesson materials",
            "Use multiple representations without falling into the learning styles myth",
            "Apply basic accessibility checks and describe UDL accurately, including its developing evidence base",
          ],
          body: `Imagine a handout in small grey text on a coloured background, a video without captions and instructions such as "Utilise the aforementioned schema to operationalise your response." In the room are a learner with dyslexia, a learner who is hard of hearing and a learner who has been speaking English for two years. None of them is short of ability. All of them are blocked before learning starts. Inclusive design removes barriers that have nothing to do with what you are trying to teach.

## Plain language

Plain language means saying exactly what you mean in words your learners already know:

- Short sentences, one idea each.
- Common words, with technical terms defined the first time they appear.
- Numbered steps for instructions, one action per step.
- Headings that say what follows.

Plain language does not mean simpler content. A technical term your learners must learn stays in, with a definition. What goes is the wording that makes them work harder to understand *you* than to understand the idea. In cognitive load terms, unclear wording is extraneous load.

## Multiple representations

Presenting an idea in more than one form, such as words with a diagram, a worked example with a physical object or a table with a graph, can help all learners. Dual coding theory proposes that verbal and visual representations support each other (Clark & Paivio, 1991). Placing related words and pictures together helps, while redundant duplication can hurt (Moreno & Mayer, 1999; Mayer et al., 2001). **Concreteness fading**, moving from concrete to abstract representations, can support learning and transfer in maths and science (Fyfe et al., 2014).

This is not learning styles. You choose representations to suit the *content* and give them to *everyone*, not to a subgroup labelled "visual". Matching teaching to styles remains unsupported (Pashler et al., 2008).

## Accessibility basics

The [W3C WAI introduction to web accessibility](https://www.w3.org/WAI/fundamentals/accessibility-intro/) explains that accessible design lets people with disabilities perceive, understand, navigate and interact with content, and that it often benefits others too. For lesson materials, basic checks include:

- **Captions or transcripts** for audio and video.
- **Text alternatives** for images that carry meaning.
- **Good contrast**, and never using colour alone to carry information.
- **Real headings and lists** in documents, so screen readers can navigate them.
- **Digital activities that work with a keyboard** as well as a mouse or touch.
- **Asking learners** in advance what they need.

There is a tension here. On-screen text that duplicates narration can add load for some hearing learners (Mayer et al., 2001). For deaf and hard-of-hearing learners, captions are essential. Accessibility comes first. Provide captions, and where possible let learners switch them on or off.

## Universal Design for Learning

**Universal Design for Learning (UDL)** is a design framework that plans for learner variability from the start, rather than adding adjustments later. It is usually organised around multiple means of engagement, of representation, and of action and expression. The [Wikipedia article on UDL](https://en.wikipedia.org/wiki/Universal_Design_for_Learning) gives an overview. Treat it as a useful planning framework whose evidence base is still developing, and don't claim that applying it will raise achievement by a known amount.

## Worked example

Hana audits the materials for her complaint-letter lesson:

1. **Handout.** She rewrites the instructions as five numbered steps, defines "formal register" in one line and uses black text on white.
2. **Model letters.** She adds a simple labelled structure diagram beside each model: opening, facts, request, close. Words and diagram sit together.
3. **Video clip.** She adds captions and a transcript.
4. **Digital task.** She checks that the online form can be completed with a keyboard alone.
5. **Learner voice.** She asks, privately, whether anyone would like the handout in a larger font or on coloured paper, and prepares those versions.
6. **Output choice.** Learners may draft by hand or on a laptop. The success criteria stay the same.

None of these changes lowers the challenge. All of them remove barriers.

## Real-world applications

- **Online course:** A team adds captions, transcripts and alt text to every module, and tests navigation with a screen reader.
- **Science lab:** A teacher pairs every written instruction with a labelled photo of the apparatus.

## Common misconceptions

- **"Plain language means dumbing down."** It removes needless difficulty in the wording, not challenge in the content.
- **"Multiple representations means teaching to learning styles."** Representations are chosen for the content and offered to everyone.

## How strong is the evidence?

- **Established**: Combining well-chosen words and pictures, placed together, can support learning (Clark & Paivio, 1991; Moreno & Mayer, 1999).
- **Established**: Moving from concrete to abstract representations can support learning and transfer in maths and science (Fyfe et al., 2014).
- **Unsupported**: Matching representations to learners' preferred styles improves learning (Pashler et al., 2008).
- UDL is a widely used design framework whose evidence base is still developing. Use it as a planning lens, and check its effects locally rather than assuming them.`,
          keyTerms: [
            {
              term: "Plain language",
              definition: "Wording that says exactly what is meant in words the audience already knows, with technical terms defined.",
            },
            {
              term: "Concreteness fading",
              definition: "Moving from concrete representations, such as objects, to more abstract ones, such as symbols.",
            },
            {
              term: "Universal Design for Learning (UDL)",
              definition: "A framework for planning for learner variability from the start; its evidence base is still developing.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Audit your capstone materials",
            prompt: "Take one handout, slide set or digital activity you plan to use in your capstone lesson. Audit it against the checks in this lesson: plain language, multiple representations, captions or transcripts, text alternatives, contrast and colour, document structure and keyboard access. List each barrier you find and the change you will make. Then write two or three sentences explaining how you will find out about access needs you cannot predict.",
            guidance: `A strong audit:

- **Names a specific resource** and the learner(s) it is for.
- **Checks the wording:** long sentences, undefined jargon and multi-step instructions in one sentence are rewritten.
- **Checks representations:** where a diagram, example or object would help the content, it is added beside the words, not on a separate page. The reason is the content, not learning styles.
- **Checks access:** captions or a transcript for any audio or video, text alternatives for meaningful images, colour not used alone, real headings, and keyboard use for digital tasks.
- **Keeps the challenge:** none of the changes removes the thinking the objective requires.
- **Plans to ask:** a private, low-pressure way for learners to say what they need, such as a short message before the session.
- **Is honest about UDL:** if the answer mentions UDL, it describes it as a planning framework, not as a proven method with a known effect.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A trainer's video has narration and identical full-sentence subtitles burned into the image. A colleague cites the redundancy effect and suggests deleting the subtitles. One learner in the group is deaf.",
              prompt: "What is the best decision?",
              options: [
                "Delete the subtitles for everyone, because the redundancy effect shows they reduce learning",
                "Offer switchable captions and a transcript, so the deaf learner has access and others can choose",
                "Keep the burned-in subtitles and remove the narration for everyone instead",
                "Give the deaf learner a separate, simplified version of the content with no audio",
              ],
              answer: 1,
              feedback: [
                "This would exclude the deaf learner. Load findings don't override access.",
                "Correct: accessibility comes first, and switchable captions let others avoid redundancy if it hinders them.",
                "Removing narration creates new barriers and split attention for others.",
                "A simplified version lowers the challenge instead of removing the barrier.",
              ],
              explain: "Guarantee access, then use design to reduce unnecessary load for others where possible.",
            },
            {
              type: "single",
              prompt: "Which statement describes UDL accurately?",
              options: [
                "A legal standard that sets exact colour-contrast ratios and font sizes for materials",
                "A framework for planning for learner variability, whose evidence base is still developing",
                "A way of matching teaching to each learner's preferred learning style from the start",
                "A proven method that raises achievement by a known amount across all age groups",
              ],
              answer: 1,
              feedback: [
                "UDL is a design framework, not a technical accessibility standard.",
                "Correct: it is a useful design framework, but claims about its overall effect should be cautious.",
                "UDL is not the meshing hypothesis; learning styles remain unsupported.",
                "Its evidence base is still developing, so no known overall effect can be claimed.",
              ],
              explain: "Describe UDL as a planning framework and avoid claiming effects the evidence doesn't yet show.",
            },
          ],
          takeaways: [
            "Plain language removes needless difficulty in the wording, not challenge in the content.",
            "Offer multiple representations to everyone because of the content, never because of learning styles.",
            "Make materials accessible first, and describe UDL as a useful framework with a still-developing evidence base.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A tutor writes on a learner's essay: 'Brilliant! You're a really talented writer. 7/10.' The learner is pleased but makes the same paragraphing errors next time.",
            prompt: "Which rewrite best follows the research on feedback?",
            options: [
              "'Paragraph 3 makes two points. Split it, add evidence for the second, then check criterion 2.'",
              "'You're clearly talented, but you need to try harder with your paragraphs next time.'",
              "'7/10. Your paragraphing still needs work, so look at it again before your next essay.'",
              "'Brilliant work! Keep it up, and keep writing like this next time. 8/10.'",
            ],
            answer: 0,
            feedback: [
              "Correct: task- and process-focused, specific, actionable and linked to the criteria.",
              "This is still about the person, not the task.",
              "The mark adds little, and 'needs work' does not say what to do.",
              "Self-level praise and a mark give no information about what to change.",
            ],
            explain: "Useful feedback addresses the task or process and says what to do next.",
          },
          {
            type: "multi",
            prompt: "Which of these are autonomy-supportive moves? Select all that apply.",
            options: [
              "Explaining why a task is worth doing",
              "Praising some pupils publicly to push the others into line",
              "Offering a choice of two practice texts that meet the same objective",
              "Removing all structure so learners decide everything",
              "Acknowledging that a task feels difficult",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Yes: giving reasons supports autonomy.",
              "No: praise used as pressure is controlling, however friendly it sounds.",
              "Yes: meaningful choice within structure.",
              "No: autonomy support works within clear structure.",
              "Yes: acknowledging feelings is part of autonomy support.",
            ],
            explain: "Autonomy support means reasons, choice and acknowledgement within a clear structure.",
          },
          {
            type: "single",
            prompt: "According to Bandura (1977), which source of self-efficacy is usually the strongest?",
            options: [
              "Physiological states",
              "Verbal persuasion",
              "Vicarious experience",
              "Mastery experiences",
            ],
            answer: 3,
            feedback: [
              "Emotional states affect efficacy but are not usually the strongest source.",
              "Encouragement helps but is usually weaker than real success.",
              "Seeing similar people succeed helps, but less than doing it yourself.",
              "Correct: succeeding at the task yourself is usually the most powerful source.",
            ],
            explain: "Design early, genuine success into the lesson.",
          },
          {
            type: "fill",
            prompt: "Information about the gap between actual and desired performance that is used to close the gap is called ____.",
            accept: ["feedback", "formative feedback"],
            explain: "Ramaprasad (1983) stressed that feedback must be used to alter the gap.",
          },
          {
            type: "scenario",
            scenario: "A teacher says: 'I've redesigned my lesson using UDL, so I know attainment will rise.' Her redesign adds captions, a diagram beside each instruction and a choice of written or spoken responses.",
            prompt: "What is the most accurate comment on her claim?",
            options: [
              "Sensible changes, but UDL's evidence is still developing; she should check the effect",
              "She should give the diagrams only to visual learners, so the other learners aren't overloaded",
              "The changes are pointless, because UDL is a myth in exactly the same way as learning styles",
              "She is right: UDL guarantees higher attainment whenever it is applied to the whole of a lesson",
            ],
            answer: 0,
            feedback: [
              "Correct: good design choices, but the claim of a known effect goes beyond the evidence.",
              "This is the meshing hypothesis, which is unsupported.",
              "UDL isn't unsupported like learning styles; it's a framework whose evidence is still developing.",
              "No framework guarantees an outcome; the effect needs checking.",
            ],
            explain: "Keep design choices and claims about their effects separate, and check effects locally.",
          },
          {
            type: "order",
            prompt: "Put these steps for planning feedback in one lesson in a sensible order.",
            items: [
              "Identify the points where you will see evidence of learning",
              "Decide what feedback learners will get at each point, linked to the success criteria",
              "Build in time for learners to act on the feedback",
              "Check whether their revised work improved",
            ],
            explain: "Plan where evidence appears, what feedback follows and how it links to the standard, when learners use it and whether it worked.",
          },
        ],
      },
    },
    {
      id: "implementation",
      title: "Implementation",
      summary: "Turn the design into a usable lesson plan, rehearse it, teach and observe it with a focus on learners, and collect the evidence you will need to evaluate it.",
      lessons: [
        {
          id: "lesson-plan-and-rehearsal",
          title: "The lesson plan and rehearsal",
          objectives: [
            "Write a lesson plan that records timings, checks, decision rules and contingencies",
            "Rehearse a lesson to find timing, clarity and logistics problems before learners meet them",
            "Use a pre-mortem to plan for likely failures",
          ],
          body: `Imagine Priya the evening before her spreadsheet workshop. The design is good, but most of it lives in her head. Tomorrow she will be thinking about eight volunteers, a slow projector and a coffee urn that hisses. A plan on paper is what lets her keep the design intact when attention is scarce.

## What the plan is for

A lesson plan does three jobs:

- **A thinking tool.** Writing timings and checks forces decisions you might otherwise leave vague.
- **A communication tool.** An observer or colleague can see what you intended and what to look for.
- **An evaluation tool.** Afterwards, you compare what happened with what you planned. Without a written plan, you cannot tell a deliberate adaptation from drift.

## What goes in it

A one- or two-page plan usually has a header and a timed sequence.

The **header** records the learners and their prior knowledge (from your diagnostic), one to three objectives, the success criteria and the materials.

The **sequence** is a table:

| Time | Phase | Teacher does | Learners do | Check and decision rule |
|---|---|---|---|---|
| 0–6 | Retrieval starter | Reads 4 questions, then gives answers | Answer from memory on whiteboards | Note any question most get wrong; revisit at the end |
| 6–14 | Explanation | Two worked examples, thinking aloud | Self-explain step 2 to a partner | — |
| 14–16 | Hinge question | Asks the question; scans boards | Show A, B, C or D | Four in five correct: move on. Otherwise reteach option B's error |

This structure reflects Rosenshine's (2012) principles: review, small steps, models, checks, guided practice and independent practice. Add a short section on **where the content reappears** in later lessons and one on **what evidence you will collect**.

## Contingencies

Write "if… then…" plans for the things most likely to go wrong:

- If the hinge question goes badly, then use the second worked example (prepared in advance).
- If the explanation overruns, then cut guided practice from four problems to two but keep the exit ticket.
- If the projector fails, then use the printed worked examples.
- If a learner finishes early, then give the transfer problem.

Deciding in advance spares you a decision while teaching. Reducing in-the-moment load on the teacher is a sensible extension of cognitive load ideas. This is reasoned design advice, not a tested finding.

## Rehearsal

Rehearsal finds problems before learners do. Useful forms include:

1. **Talk-through with a timer.** Deliver the explanations aloud to an empty room. Most people discover that explanations take longer than planned.
2. **Do every task as a learner.** Solve every problem, answer every question and follow every instruction exactly as written.
3. **Try the hinge question on someone.** A friend or colleague can reveal an ambiguous option.
4. **Pre-mortem.** Imagine the lesson has gone badly, then list the most likely reasons. Each reason becomes a contingency or a revision.

## Worked example

Dev rehearses his percentage lesson at his kitchen table.

- **Timing.** The two worked examples take 11 minutes, not the 8 he planned. He cuts one aside about VAT and moves it to a later lesson.
- **Doing the tasks.** A spare practice problem about a sale has two defensible answers, because "the price" could mean before or after the discount. He rewrites it.
- **Hinge question.** His partner chooses option C because the wording "how much has it gone up" invites the £10 answer. He changes the question to ask explicitly for the percentage increase.
- **Pre-mortem.** "The lesson failed because Cal got lost early and stopped trying." Dev adds a contingency: sit with Cal during the first guided problem.

He updates the plan and saves the old version, so his evaluation can show what he changed and why.

## Real-world applications

- **New teachers:** Trainees rehearse the first ten minutes of a lesson with a mentor playing a learner.
- **Corporate training:** A facilitator runs a full dry run with two colleagues and times each segment.
- **Online live sessions:** A tutor tests screen-sharing, polls and breakout rooms with a friend the day before.

## Common misconceptions

- **"Experienced teachers don't need plans."** Experience shortens planning, but a written plan is still what makes evaluation possible.
- **"A longer, more detailed plan means a better lesson."** Clarity matters more than length. A plan you cannot follow while teaching is not useful.
- **"Rehearsal means memorising a script."** It means testing timing, clarity and logistics, so you can respond flexibly on the day.

## How strong is the evidence?

- **Established**: Rosenshine (2012) synthesises research on instruction into principles that include review, small steps, modelling, checking understanding and guided then independent practice.
- Reasoned advice, not a tested finding: rehearsal and contingency planning find timing, clarity and logistics problems before learners meet them.
- **Unsupported**: The idea that a longer, more detailed plan reliably produces a better lesson.`,
          keyTerms: [
            {
              term: "Lesson plan",
              definition: "A written record of a lesson's objectives, timed sequence, checks, decision rules and contingencies.",
            },
            {
              term: "Contingency",
              definition: "A planned 'if… then…' response to something likely to go wrong or differently.",
            },
            {
              term: "Pre-mortem",
              definition: "Imagining that a lesson has failed and listing the likely reasons, so they can be planned for.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Run a pre-mortem",
            prompt: "Imagine it is the day after your capstone lesson and it went badly. Write down the five most likely reasons. For each one, write either a revision to the plan or an 'if… then…' contingency. Then say which part of the lesson you will rehearse aloud with a timer, and why.",
            guidance: `A strong pre-mortem:

- **Lists specific, plausible failures,** such as "the worked example ran 5 minutes over", "learners misread question 3" or "the video had no sound", rather than "it was boring".
- **Covers different kinds of risk:** timing, clarity of explanation and instructions, misconceptions the diagnostic revealed, logistics and technology, and individual learners' needs.
- **Turns each failure into action:** a revision to the plan, or a contingency with a clear trigger ("If fewer than four in five boards are right, then…").
- **Protects the evidence:** at least one contingency keeps the exit ticket or other evidence collection even if time runs short.
- **Chooses a rehearsal focus with a reason,** usually the explanation or the hinge question, because those most often overrun or turn out ambiguous.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A trainer rehearses her session and finds that the explanation takes 15 minutes instead of 8. The session is 45 minutes long and ends with a short exit task.",
              prompt: "What is the best revision?",
              options: [
                "Speak faster on the day and fit the full explanation into its planned eight minutes",
                "Trim or segment the explanation, plan for overruns, and protect time for practice and the exit task",
                "Drop the exit task and move the practice to next time, keeping the full explanation",
                "Keep the timings but add more detail to the written plan for the explanation phase",
              ],
              answer: 1,
              feedback: [
                "Speaking faster adds load for learners and rarely saves much time.",
                "Correct: rehearsal has revealed a real problem, so revise the plan and protect practice and evidence.",
                "Without the exit task, you lose the evidence you need to evaluate the lesson, and practice is pushed out too.",
                "A longer, more detailed plan doesn't fix a timing problem. Rehearsal has shown the explanation overruns, and the plan's timings need revising.",
              ],
              explain: "Use rehearsal findings to revise the plan, keeping practice and evidence collection intact.",
            },
            {
              type: "single",
              prompt: "Why does a written lesson plan matter for evaluating the lesson afterwards?",
              options: [
                "It removes the need to collect evidence during the lesson",
                "It proves to observers that the lesson was good, because the plan shows careful thought throughout",
                "It guarantees that the lesson runs to time, because every phase has its minutes set",
                "It lets you compare what happened with what you intended, so you can tell adaptations from drift",
              ],
              answer: 3,
              feedback: [
                "A plan says what evidence to collect; it doesn't replace it.",
                "A plan shows intentions, not quality; evidence of learning shows quality.",
                "Plans help with timing but cannot guarantee it.",
                "Correct: the plan is a record of intentions that the evaluation compares against.",
              ],
              explain: "You can only evaluate a lesson against a clear record of what it was meant to do.",
            },
          ],
          takeaways: [
            "A written plan with timings, checks, decision rules and contingencies keeps the design intact under pressure.",
            "Rehearse aloud with a timer, do every task as a learner and test the hinge question on someone.",
            "Keep the original and revised plans so your evaluation can show what you changed and why.",
          ],
        },
        {
          id: "delivering-and-observing",
          title: "Delivering and observing the lesson",
          objectives: [
            "Distinguish deliberate adaptation from drift while teaching from a plan",
            "Write low-inference observation notes focused on learners",
            "Describe peer observation and lesson study, and the limits of what observation can show",
          ],
          body: `The lesson begins. Within five minutes something unexpected happens: a learner arrives late, the starter reveals a gap you did not predict or a question opens a better route than the one you planned. Teaching from a plan does not mean ignoring reality. It means knowing when you are departing from the plan, and why.

## Adaptation or drift?

A **deliberate adaptation** is a change you make because evidence in the lesson tells you to, ideally using a decision rule or contingency you prepared. **Drift** is a change that happens without a decision, such as an explanation that slowly expands until practice disappears.

A simple habit helps: when you depart from the plan, jot the time and a few words, such as "14:20 — extra example, half chose B." These notes become evidence for your evaluation.

## Observing learning, not performance

If a colleague or friend can observe, ask them to watch the **learners**, not you. Observations of teachers often slide into judgements of style. What you need is evidence of learning: what learners say, write and do.

Good observation notes are **low-inference**: they record what was seen or heard, with times, rather than interpretations.

| High-inference | Low-inference |
|---|---|
| "Cal was confused." | "10:14: Cal wrote 20% for the hinge question, then rubbed it out and wrote 25%." |
| "The group was engaged." | "10:20: all four wrote an answer within 30 seconds; two compared answers unprompted." |
| "The explanation was clear." | "10:12: Bea explained step 2 to Ali using the phrase 'divide by what you started with'." |

Ask the observer to follow two or three focus learners closely rather than trying to see everyone. If you teach alone, a short audio recording, with consent, or photographs of learners' work can partly stand in.

## Peer observation and lesson study

**Peer observation** is simply a colleague observing with an agreed focus, followed by a conversation about the evidence. **Lesson study** extends this into a cycle. A small group of teachers plans a lesson together around a question about learning. One teaches while the others observe learners. The group discusses the evidence and revises the lesson, which is often taught again. The [Wikipedia article on lesson study](https://en.wikipedia.org/wiki/Lesson_study) describes the approach and its history.

Guskey (2002) argued that teachers' beliefs often change *after* they see improved outcomes for learners, not before. That is one reason to keep observation conversations anchored in learner evidence rather than opinions about teaching.

## Observer effects

Being watched can change behaviour. Learners may try harder or freeze, and teachers may perform rather than teach. People often call this the "Hawthorne effect", but how large or general such effects are is debated, so don't assume a fixed effect either way. Practical steps reduce the problem: explain the observer's role to learners, keep the observer low-key and treat a single observation as one data point.

Always tell learners they are being observed and why. If you record audio or photograph work, ask permission first, and leave out faces and names.

## Worked example

Hana teaches her complaint-letter lesson while her colleague Sam observes. Before the lesson they agree on:

- **Focus question:** "Do learners use the four-part structure when writing independently?"
- **Focus learners:** three who struggled with structure last term.
- **Format:** timed, low-inference notes and photos of drafts, with permission.

During the lesson Hana departs from her plan once: the hinge question shows that most learners put the request before the facts, so she uses her prepared second example. She notes the time and reason.

Afterwards, Sam's notes show that two of the three focus learners used all four parts in their independent letters, and one left out the facts. Their conversation starts from those notes, not from "How do you think it went?"

## Real-world applications

- **School department:** Two teachers swap one observation each per term, each with a learner-focused question.
- **Training team:** A facilitator records a session, with consent, and a colleague reviews three segments against the plan.

## Common misconceptions

- **"Good teaching means sticking exactly to the plan."** Adapting to evidence is good teaching, as long as you know you are doing it and why.
- **"Observation is about judging the teacher."** For evaluation, the most useful focus is what learners do and produce.
- **"One observation tells you how good a lesson is."** One observation is one sample, and the observer's presence may change behaviour.

## How strong is the evidence?

- Reasoned advice: being observed may change how learners and teachers behave, so explain the observer's role and treat one observation as one sample.
- Guskey (2002) proposed that teachers' beliefs often change after they see improved outcomes for learners. Anchoring observation in learner evidence follows from that idea.
- Reasoned advice, not a tested finding: lesson study and peer observation are useful professional practices when they focus on what learners do and produce.
- **Unsupported**: The idea that a single observation gives a reliable judgement of teaching quality.`,
          keyTerms: [
            {
              term: "Low-inference note",
              definition: "An observation record of what was seen or heard, with times, rather than an interpretation.",
            },
            {
              term: "Lesson study",
              definition: "A collaborative cycle of planning, observing learners during a lesson, discussing evidence and revising.",
            },
            {
              term: "Drift",
              definition: "An unplanned departure from a lesson plan that happens without a deliberate decision.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Low or high inference?",
            prompt: "An observer took these notes during a lesson. Sort them by whether they record what was seen or heard, or an interpretation.",
            categories: ["Low-inference", "High-inference"],
            items: [
              {
                text: "11:05: Dee wrote 'divide by the new price' in her notes",
                category: "Low-inference",
              },
              {
                text: "The learners really enjoyed the starter",
                category: "High-inference",
              },
              {
                text: "11:12: three of four whiteboards showed 25%; Ali's showed 20%",
                category: "Low-inference",
              },
              {
                text: "Ali didn't understand the explanation",
                category: "High-inference",
              },
              {
                text: "11:18: Bea asked, 'Why not divide by the new one?'",
                category: "Low-inference",
              },
              {
                text: "The pace was too slow",
                category: "High-inference",
              },
            ],
            explain: "Low-inference notes record observable events with times, so they can be discussed and checked. High-inference notes are interpretations; they may be right, but they need the evidence behind them.",
          },
          check: [
            {
              type: "scenario",
              scenario: "After an observed lesson, the observer opens the conversation with: 'I thought it went really well. You have a lovely manner with the group.'",
              prompt: "Which opening would make the conversation more useful for evaluating learning?",
              options: [
                "'I'd have used more group work, because several learners seemed restless during the long explanation.'",
                "'How do you think it went? Talk me through the parts you were happiest with.'",
                "'Overall I'd grade it good, maybe even outstanding, mainly because of your warm manner.'",
                "'At 10:14, two of three focus learners used the structure in their drafts; one left out the facts.'",
              ],
              answer: 3,
              feedback: [
                "This leads with the observer's preference, and 'seemed restless' is an impression of behaviour, not low-inference evidence about the agreed learning focus.",
                "Self-assessment is useful later, but it is a weak starting point for evidence.",
                "A grade judges the teacher and gives nothing to act on.",
                "Correct: it starts from low-inference evidence about the agreed learning focus.",
              ],
              explain: "Anchor observation conversations in what learners did and produced, linked to an agreed focus.",
            },
            {
              type: "single",
              prompt: "During a lesson, a teacher spends twice as long on a worked example because learners keep asking good questions, and practice is cut to two minutes. No decision was made; it just happened. What is this?",
              options: [
                "Drift, because it was unplanned; note it and weigh it in the evaluation",
                "A deliberate adaptation, because the teacher was responding to learners' questions",
                "Good practice, because more explanation always helps learners more than practice",
                "Lesson study, since the teacher learned from how the lesson unfolded",
              ],
              answer: 0,
              feedback: [
                "Correct: without a decision, it is drift, and the lost practice will affect what learners can do.",
                "An adaptation is a decision made in response to evidence, ideally with a planned rule.",
                "Explanation at the expense of practice can leave learners unable to apply the idea.",
                "Lesson study is a collaborative planning and observation cycle.",
              ],
              explain: "Know when you are departing from the plan, decide deliberately, and record it.",
            },
          ],
          takeaways: [
            "Adapt to evidence deliberately, and note the time and reason whenever you depart from the plan.",
            "Ask observers to record low-inference notes about focus learners, not judgements of the teacher.",
            "Treat observation as one sample: being observed may change behaviour, so explain the observer's role.",
          ],
        },
        {
          id: "collecting-evidence-during-the-lesson",
          title: "Collecting evidence during the lesson",
          objectives: [
            "Plan which evidence to collect to answer specific evaluation questions",
            "Design an exit ticket aligned to the success criteria",
            "Collect evidence ethically: with consent, minimally and anonymously",
          ],
          body: `A week after a lesson, memory is a poor record. You will remember the learner who made a brilliant comment and the moment the projector failed, but not how many learners got the hinge question right. If you want to evaluate the lesson honestly, you need to collect evidence while it happens, and decide in advance what you are collecting and why.

## Start from your questions

Evidence is only useful if it answers a question. For a single lesson, four questions usually matter:

| Question | Evidence that answers it |
|---|---|
| Did learners meet the objectives by the end? | Exit ticket with new items aligned to the success criteria |
| Where did they struggle, and when? | Hinge-question tallies, whiteboard snapshots, samples of guided-practice work |
| Did the lesson run as planned? | Timings and a log of departures from the plan, observer notes |
| What was it like for learners? | Two or three short learner-voice questions |

Later you will add a fifth question, *Did they still know it days later?*, answered by a delayed check.

## Keep it light

Collecting evidence should not swallow the lesson. Prepare a one-page evidence sheet before you teach: a tally box for each check, space for timings and a column for departures from the plan. Photograph whiteboards or work samples, with permission and without faces. Time-stamp notes.

## Exit tickets

An **exit ticket** is a short task at the end of the lesson that shows whether learners can meet the objectives without help. Make it:

- **Aligned:** two to four items that require the same kind of thinking as the objectives.
- **Fresh:** new numbers or contexts, not items from practice.
- **Matched:** include items parallel to chosen diagnostic items, and use the same matched set in any delayed check. Mark them the same way each time. Calculate gains on that set only, and report other items, such as transfer, separately.
- **Slightly stretching:** include one transfer item if you can.
- **Independent:** done alone, without notes.

You can also ask learners to predict their score before marking. Treat that as evidence about their *calibration*, not about their learning. Lower performers tend to overestimate (Hacker et al., 2000).

## Learner voice, used well

Ask about experience: "Which part was most confusing?" "Was anything hard to see, hear or follow?" "What would you change?" Don't use ratings of "how much did you learn?" as evidence of learning. Learners often misjudge what helped them (Bjork et al., 2013).

## Ethics and privacy

Even a small lesson with volunteers involves other people's data. Good practice includes:

- **Consent.** Explain what you are collecting and why, and get agreement. For anyone under 18, also get a parent or guardian's consent. Follow your own organisation's rules, which may set further requirements.
- **Safeguarding.** If you teach someone else's child, teach with a parent present or in a shared, visible space.
- **Minimum data.** Collect only what answers your questions.
- **Anonymity.** Use labels such as Learner A in your records and report.
- **Choice.** Learners can opt out of the evaluation without any effect on their teaching.
- **Secure storage.** Keep records safe and delete them when you no longer need them.

## Performance is not yet learning

An exit ticket shows **performance** while the material is still fresh, which is not the same as durable learning; Module 7 explains why and adds a delayed check.

## Worked example

Dev's evidence sheet for his percentage lesson:

- **Starter tally:** questions 1 to 4, number correct out of 4 learners.
- **Hinge question:** count of A, B, C and D.
- **Guided practice:** photo of each whiteboard on problems 3 and 4.
- **Exit ticket:** four items, all with fresh numbers. One increase (gym membership £25 to £30), one decrease (electricity bill £120 to £90), one explanation (Sam's mistake with a phone price) and the transfer item (the supplier's "50% cheaper" claim).
- **Learner voice:** two questions on a slip: "What was the most confusing moment?" and "Was anything hard to see or follow?"
- **Plan log:** start and end time of each phase, and departures from the plan.

He tells the apprentices in advance what he is collecting and why, uses labels such as Learner A on his sheet and stores the photos in a private folder.

## Real-world applications

- **Online course:** A designer adds a two-question exit check to each live session and logs the poll results automatically.
- **Workplace training:** A trainer keeps a timing log and collects one work sample per participant, with names removed.

## Common misconceptions

- **"More data is always better."** Data you do not use costs time and privacy. Collect what answers your questions.
- **"A good exit ticket proves the lesson worked."** It shows performance at the end of the lesson. Durable learning needs a delayed check.

See [Evaluating Learning Interventions](#/course/evaluating-learning-interventions) for evaluation design in more depth.

## How strong is the evidence?

- **Established**: Performance during or just after learning can be a poor guide to durable learning (Bjork et al., 2013).
- **Established**: Learners' predictions of their own performance are often inaccurate, especially for lower performers (Hacker et al., 2000).
- **Unsupported**: Using learners' satisfaction ratings as a measure of how much they learned.`,
          keyTerms: [
            {
              term: "Exit ticket",
              definition: "A short, independent task at the end of a lesson, aligned to the objectives, that shows what learners can do without help.",
            },
            {
              term: "Evidence sheet",
              definition: "A one-page record prepared before a lesson for tallies, timings, departures from the plan and notes.",
            },
            {
              term: "Calibration",
              definition: "How closely a learner's prediction of their performance matches their actual performance.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the evidence to the question",
            prompt: "Match each evaluation question to the evidence best placed to answer it.",
            pairs: [
              [
                "Could learners meet the objective without help by the end of the lesson?",
                "Exit ticket with new, aligned items",
              ],
              [
                "At which point in the lesson did misunderstandings appear?",
                "Hinge-question tallies and whiteboard snapshots",
              ],
              [
                "Did the lesson run as planned, and where did it depart?",
                "Timing log and notes on departures from the plan",
              ],
              ["Was anything hard to see, hear or follow?", "Short learner-voice questions"],
            ],
            explain: "Each question needs different evidence. Exit tickets show end-of-lesson performance, in-lesson checks show where problems arose, logs show what actually happened and learner voice shows the experience.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A tutor plans to evaluate a lesson by asking the learner at the end, 'On a scale of 1 to 10, how much did you learn today?'",
              prompt: "What would most improve the evidence?",
              options: [
                "Add an exit task with new aligned items, keep a question on what was confusing, and plan a delayed check",
                "Ask the same question again a week later, to see whether the learner's rating has held up",
                "Use a 1-to-100 scale instead, so the rating is more precise and small changes show up",
                "Ask the learner's parent how much they think the learner learned, as an outside view",
              ],
              answer: 0,
              feedback: [
                "Correct: an aligned task measures performance, the learner-voice question captures experience and a delayed check tests durability.",
                "A delayed self-rating is still a self-rating, not a test of learning.",
                "A finer scale doesn't fix the problem that self-ratings are a poor measure of learning.",
                "A parent's impression is even further from the evidence.",
              ],
              explain: "Measure learning with aligned tasks; use learner voice for experience.",
            },
            {
              type: "multi",
              prompt: "Which practices reflect ethical evidence collection for a capstone lesson with volunteers? Select all that apply.",
              options: [
                "Letting learners opt out of the evaluation without any effect on their teaching",
                "Explaining what you will collect and why, and getting agreement first",
                "Collecting every piece of work in case it is useful later",
                "Using labels such as Learner A instead of names in your report",
                "Photographing learners' faces alongside their work to show engagement",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Yes: participation in the evaluation should be voluntary.",
                "Yes: informed consent comes first.",
                "No: collect the minimum that answers your questions.",
                "Yes: anonymise records and reports.",
                "No: faces aren't needed to evaluate learning and add privacy risk.",
              ],
              explain: "Consent, anonymity, voluntary participation and minimal data are the core of ethical practice.",
            },
          ],
          takeaways: [
            "Decide your evaluation questions first, then collect the evidence that answers each one.",
            "Use an independent, aligned exit ticket with fresh items, and learner voice for experience.",
            "Collect evidence with consent, minimally and anonymously; end-of-lesson performance is not yet durable learning.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A teacher's plan says: 'If fewer than four in five answer the hinge question correctly, use the second worked example.' Only half answer correctly, and she uses the second example.",
            prompt: "How should she record this in her evaluation?",
            options: [
              "As drift, because she departed from the main sequence of the lesson she had planned to teach",
              "As a deliberate adaptation, because her planned rule triggered it; note the time and the tally",
              "As evidence that the lesson failed, since only half the class could answer the hinge question correctly",
              "She doesn't need to record it, because the switch to the second example was already in the plan",
            ],
            answer: 1,
            feedback: [
              "Drift is unplanned. This followed a prepared contingency.",
              "Correct: a planned rule applied to evidence is a deliberate adaptation, and the tally is evidence.",
              "Reteaching in response to evidence is the system working, not failure.",
              "The fact that the rule fired, and why, is important evidence for the evaluation.",
            ],
            explain: "Record departures from the plan with their reasons; planned adaptations are part of good design.",
          },
          {
            type: "multi",
            prompt: "Which are low-inference observation notes? Select all that apply.",
            options: [
              "Learner C clearly understood the structure of a formal complaint letter",
              "09:45: two of three focus learners asked to see the model letter again",
              "The lesson had a good, purposeful atmosphere throughout the writing task",
              "09:42: Learner C wrote the facts paragraph before the request",
            ],
            answers: [1, 3],
            feedback: [
              "No: 'clearly understood' is an interpretation.",
              "Yes: a timed, observable event with a count.",
              "No: 'good atmosphere' is an interpretation.",
              "Yes: a timed, observable action.",
            ],
            explain: "Low-inference notes record what was seen or heard, with times.",
          },
          {
            type: "single",
            prompt: "Which is the best description of lesson study?",
            options: [
              "A cycle: teachers co-plan a lesson, observe learners as one teaches, discuss evidence and revise",
              "A teacher studying a video recording of their own lesson alone to spot what to improve",
              "A controlled trial comparing two versions of a lesson taught to different classes",
              "A formal inspection in which senior staff observe and grade a teacher's lesson",
            ],
            answer: 0,
            feedback: [
              "Correct: collaborative planning, learner-focused observation, discussion and revision.",
              "Solo review can be useful, but lesson study is collaborative.",
              "Lesson study is a professional learning cycle, not an experiment with a control group.",
              "Lesson study is collaborative and developmental, not a grading inspection.",
            ],
            explain: "Lesson study centres on learner evidence gathered by colleagues during a jointly planned lesson.",
          },
          {
            type: "fill",
            prompt: "Imagining that a lesson has already failed and listing the likely reasons, so they can be planned for, is called a ____.",
            accept: ["pre-mortem", "premortem", "pre mortem"],
            explain: "Each likely reason becomes a revision or a contingency.",
          },
          {
            type: "scenario",
            scenario: "A tutor's exit ticket uses the same three problems the learner solved during guided practice. The learner gets all three right.",
            prompt: "What can the tutor conclude?",
            options: [
              "The guided practice was unnecessary, since the learner could already solve these problems",
              "Little about new problems; the exit ticket needs fresh items aligned to the objective",
              "The learner has mastered the topic and will remember it for the long term",
              "The lesson is ready to be repeated unchanged with other learners next term",
            ],
            answer: 1,
            feedback: [
              "Nothing here shows that guided practice was unnecessary.",
              "Correct: repeated items may show memory of those items rather than the skill.",
              "Even with fresh items, end-of-lesson performance doesn't show long-term learning.",
              "One learner's performance on repeated items is weak evidence for any decision.",
            ],
            explain: "Exit tickets need fresh, aligned items, and durable learning needs a delayed check.",
          },
          {
            type: "short",
            prompt: "Explain why an observer is asked to watch learners rather than the teacher when the aim is to evaluate a lesson.",
            modelAnswer: "The aim is to find out whether and how learners learned, so the most relevant evidence is what learners say, write and do at each point in the lesson. Watching the teacher tends to produce judgements of style that are not linked to learning. Low-inference notes about focus learners can be compared with the plan and the success criteria, and they keep the post-lesson conversation anchored in evidence.",
            keyPoints: [
              "The goal is evidence of learning, which lies in learners' words, work and actions",
              "Watching the teacher drifts into judgements of style",
              "Low-inference notes about focus learners can be compared with the plan and criteria",
            ],
          },
        ],
      },
    },
    {
      id: "evaluation",
      title: "Evaluation",
      summary: "Separate performance in the lesson from durable learning, analyse pre, immediate and delayed results honestly, and turn the findings into a better next iteration.",
      lessons: [
        {
          id: "measuring-learning-not-performance",
          title: "Measuring learning, not just performance",
          objectives: [
            "Explain why performance during a lesson is not the same as learning",
            "Design a delayed check that is parallel to the diagnostic and uses new items",
            "Identify the limits of a simple before-and-after design",
          ],
          body: `At the end of Dev's lesson, all four apprentices got the percentage-increase item on the exit ticket right. It is tempting to write "objective met" and move on. But the exit ticket came minutes after two worked examples and twenty minutes of practice, with every cue still fresh. Would the same apprentices get a similar question right a week later, on a different day, with nothing to prompt them?

## Performance and learning are different

**Performance** is what learners can do during or just after a lesson. **Learning** is the more durable change that lets them do it later, in other settings. The two can come apart. Bjork, Dunlosky and Kornell (2013) review how learners and teachers misread smooth performance as learning. Some conditions that make performance look worse during practice, such as spacing, interleaving and retrieval, produce better learning. These are often called **desirable difficulties**; the [Wikipedia article on desirable difficulty](https://en.wikipedia.org/wiki/Desirable_difficulty) gives an overview.

The evidence is striking. Roediger and Karpicke (2006) found that restudying beat recall practice on a test after five minutes, but recall practice won after two days and after a week. Rohrer and Taylor (2007) found that interleaved maths practice looked worse during practice but produced much better performance on a delayed test. Judge those methods by the exit ticket alone and you would choose the wrong one.

## Immediate and delayed checks

An **immediate check**, such as an exit ticket, tells you whether learners could do it at the end of the lesson. That is useful: if they could not do it then, they are unlikely to do it later.

A **delayed check**, given several days later, tells you what has lasted. For a capstone lesson, a gap of about a week is practical. A good delayed check:

- is **parallel** to the diagnostic: the same objectives, structure and difficulty, with different numbers or contexts;
- uses **new items**, never the practice, retrieval or exit-ticket questions;
- includes at least one **transfer item**;
- is given under **similar conditions** to the diagnostic: alone, without notes and without a warning to revise.

Record anything that happened in between. If you ran a retrieval starter on the topic two days before, your delayed check measures lesson plus review. That is fine, as long as you say so.

## The limits of before-and-after designs

Comparing a diagnostic with a delayed check gives you a **learning gain** for each learner. Read it modestly:

- **No comparison group.** Learners may have improved because of other lessons, everyday experience or the diagnostic itself, which was a retrieval attempt.
- **Regression to the mean.** Learners selected because they scored unusually low tend to score higher next time anyway. The [Wikipedia article on regression toward the mean](https://en.wikipedia.org/wiki/Regression_toward_the_mean) explains why.
- **Ceiling effects.** A learner who scored nearly full marks on the diagnostic has little room to gain.
- **Your own test.** Cheung and Slavin (2016) found that researcher-made measures are associated with larger reported effects. Your diagnostic and delayed check are researcher-made, closely tied to what you taught. That is right for your purpose, but it makes gains look larger than a broad, independent test would.

## Worked example

Dev builds an item map so that his three measures are parallel:

| Objective | Diagnostic (before) | Exit ticket (end of lesson) | Delayed check (day 8) |
|---|---|---|---|
| Percentage increase | Flour £40 to £50 | Gym membership £25 to £30 | Rent £600 to £660 |
| Percentage decrease | Sale £80 to £60 | Electricity bill £120 to £90 | Staff hours 40 to 34 |
| Explain the base | Explain which value you divide by | Explain Sam's mistake with a phone price | Explain a colleague's error in a worked answer |
| Transfer | None | Supplier's "50% cheaper" claim | A news claim about a fall in sales |

The first three rows are the matched set. He marks them the same way each time, and only they make up the scores he compares. He reports the transfer item on its own.

He gives the delayed check at the start of the next session, a week later, before any review of percentages, and notes that no one had practised the topic since.

## Real-world applications

- **Workplace training:** A team runs a short scenario check two weeks after a course, rather than relying on the end-of-day quiz.
- **Online course:** A designer adds a review quiz a week after each module and compares it with module-end scores.

## Common misconceptions

- **"If they could do it at the end of the lesson, they've learned it."** End-of-lesson performance is inflated by fresh cues and recent practice.
- **"A delayed check should use the same questions, so it's fair."** Identical items test memory of those items. Parallel items test the skill.

## How strong is the evidence?

- **Established**: Performance during or soon after learning can be a poor guide to durable learning (Bjork et al., 2013; Roediger & Karpicke, 2006).
- **Established**: Some conditions that make practice look worse, such as interleaving, can produce better delayed performance (Rohrer & Taylor, 2007).
- **Established**: Researcher-made measures are associated with larger reported effects than independent measures (Cheung & Slavin, 2016).
- **Established**: Extreme scores tend to move towards the average on a second measurement, regardless of any teaching.`,
          keyTerms: [
            {
              term: "Performance",
              definition: "What learners can do during or just after instruction, which may be inflated by fresh cues.",
            },
            {
              term: "Delayed check",
              definition: "A test given days or weeks after a lesson, using new, parallel items, to measure what has lasted.",
            },
            {
              term: "Regression to the mean",
              definition: "The tendency of unusually high or low scores to move towards the average when measured again.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Performance or durable learning?",
            prompt: "Sort each piece of evidence by whether it mainly shows performance during or just after the lesson, or durable learning.",
            categories: ["Mainly performance", "Mainly durable learning"],
            items: [
              {
                text: "All learners solved the last guided-practice problem correctly",
                category: "Mainly performance",
              },
              {
                text: "Learners solved new, parallel problems a week later without notes",
                category: "Mainly durable learning",
              },
              {
                text: "Exit ticket scores at the end of the lesson",
                category: "Mainly performance",
              },
              {
                text: "A learner correctly used the idea in a different task a fortnight later, without being prompted",
                category: "Mainly durable learning",
              },
              {
                text: "Scores on a delayed transfer item given before any review",
                category: "Mainly durable learning",
              },
            ],
            explain: "Evidence collected during or right after the lesson reflects fresh cues and recent practice. Evidence from days later, with new items and no review, shows what has lasted.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A trainer compares two versions of a session. Version A uses blocked practice; version B interleaves similar problem types. At the end of each session, version A's group scores higher on the practice problems.",
              prompt: "What should the trainer conclude?",
              options: [
                "Version B failed and should be dropped, since its group struggled more throughout the practice",
                "Practice scores are the best measure of learning, so the end-of-session results settle it",
                "Nothing yet, since interleaving often looks worse in practice but wins on delayed tests",
                "Version A is better, because its group scored higher on the same practice problems",
              ],
              answer: 2,
              feedback: [
                "It is too early to judge; the delayed result may favour version B.",
                "Practice scores reflect performance, which can mislead.",
                "Correct: end-of-session performance can reverse on delayed tests (Rohrer & Taylor, 2007).",
                "Higher practice scores don't show more durable learning.",
              ],
              explain: "Judge methods on delayed, parallel checks rather than on performance during practice.",
            },
            {
              type: "single",
              prompt: "A teacher chooses the three lowest scorers on a diagnostic for a catch-up lesson. On a later test, all three improve noticeably. Which explanation must she rule out before crediting the lesson?",
              options: [
                "The expertise reversal effect: guidance helps less as learners gain more knowledge",
                "The split-attention effect: separated sources of information add to working-memory load",
                "Regression to the mean: unusually low scores tend to rise on retesting anyway",
                "The hypercorrection effect: confident errors are corrected more readily after feedback",
              ],
              answer: 2,
              feedback: [
                "Expertise reversal concerns guidance and prior knowledge, not test-score patterns.",
                "Split attention concerns presentation format.",
                "Correct: learners selected for extreme low scores will tend to score closer to average next time, regardless of teaching.",
                "Hypercorrection concerns corrected high-confidence errors.",
              ],
              explain: "Selection on extreme scores builds in some improvement, so a gain alone doesn't prove the lesson worked.",
            },
          ],
          takeaways: [
            "End-of-lesson performance is useful but inflated; durable learning needs a delayed check.",
            "Make the delayed check parallel to the diagnostic, with new items, a transfer item and similar conditions.",
            "Read before-and-after gains modestly: no comparison group, regression to the mean, ceilings and your own test all inflate them.",
          ],
        },
        {
          id: "analysing-results",
          title: "Analysing results",
          objectives: [
            "Calculate each learner's gain, the mean gain and the share of learners who met a success criterion",
            "Compare immediate and delayed results to estimate what was retained",
            "Interpret small-group results honestly, without borrowing effect-size benchmarks that do not apply",
          ],
          body: `Dev now has three sets of scores for his four apprentices, each out of 6. Every score counts the same three kinds of item: a percentage increase, a percentage decrease and explaining which value to divide by. Each is worth 2 marks. For a calculation, 1 mark is for finding the change and 1 for expressing it as a percentage of the original. For the explanation, 1 is for naming the original value and 1 for saying why. The transfer item is reported separately.

So the diagnostic score uses only items 3 to 5 from Module 2, marked from the working and reasons learners wrote. An answer that was not fully right can still earn 1 mark:

| Diagnostic item | Ali | Bea | Cal | Dee |
|---|---|---|---|---|
| 3. Percentage increase | 1 | 2 | 1 | 1 |
| 4. Percentage decrease | 1 | 0 | 0 | 1 |
| 5. Explain which value you divide by | 0 | 2 | 0 | 0 |
| **Total out of 6** | 2 | 4 | 1 | 2 |

On item 3, for example, Cal found the £10 change but wrote it as 10%, so he earned 1 mark of 2.

His success criterion is a score of at least 4, for example two items fully right. The data are fictional, for illustration.

| Learner | Diagnostic | Exit ticket | Delayed check |
|---|---|---|---|
| Ali | 2 | 5 | 4 |
| Bea | 4 | 6 | 6 |
| Cal | 1 | 4 | 2 |
| Dee | 2 | 5 | 4 |

What can he honestly say?

## Three simple calculations

1. **Each learner's gain:** delayed score minus diagnostic score. Ali 2, Bea 2, Cal 1, Dee 2.
2. **Mean gain:** the total of the gains divided by the number of learners. (2 + 2 + 1 + 2) ÷ 4 = 1.75 marks.
3. **Share meeting the criterion:** the number of learners at or above the threshold, divided by the number of learners, times 100. Three of four scored at least 4 on the delayed check, so 75%.

Do the same with the exit ticket and you get a mean gain of 2.75 and 100% meeting the criterion. The difference between immediate and delayed results is itself a finding: something was lost over the week, and Cal lost the most.

In code, the first calculation for one learner is a single subtraction:

\`\`\`javascript
const pre = [2, 4, 1, 2];
const post = [4, 6, 2, 4];
const aliGain = post[0] - pre[0]; // 2
\`\`\`

The exercise below asks you to write a function that does all three calculations for any group.

## Look at items, not just totals

Totals hide patterns. Dev looks at each item on the delayed check. Every apprentice got the percentage-increase item right. Three of four missed the transfer item about the news claim. That suggests the procedure has stuck but recognising when to use it has not, which points to more comparison and bridging next time.

## Reading small numbers honestly

With four learners, one person changes the share meeting the criterion by 25 percentage points. Treat these figures as descriptions of *this* group, not estimates of what would happen with others.

Avoid borrowing benchmarks that do not fit. You may know Cohen's (1992) conventional "small, medium, large" values for a standardised effect, d = 0.2, 0.5 and 0.8, which Cohen intended only as rough defaults. Kraft (2020) suggests different benchmarks for education: under 0.05 standard deviations small, 0.05 to 0.20 medium and over 0.20 large. Those benchmarks are for causal studies with standardised achievement outcomes. A one-lesson before-and-after comparison of four learners on your own test is neither causal nor standardised, so computing a "large effect" from it would mislead. Simpson (2017) makes the wider point: standardised effect sizes from different designs and measures are not directly comparable.

What you *can* do is describe clearly, look for patterns and generate hypotheses for the next iteration.

## Worked example

Dev's written analysis:

> All four apprentices improved from the diagnostic to the delayed check, with a mean gain of 1.75 marks out of 6. Three of four met the success criterion a week later, compared with four of four at the end of the lesson. One of the three, Bea, had already met it on the diagnostic. Cal, who began lowest, retained least. The procedure for percentage increase was secure for everyone; the transfer item was missed by three of four. With no comparison group and a test I wrote myself, I cannot say how much of the gain the lesson caused. Some may reflect practice from the diagnostic itself, and Cal's low starting score means part of his rise may be regression to the mean.

Notice what the analysis does: it reports numbers, compares immediate with delayed, looks at items and states its limits without apologising for them.

## Real-world applications

- **Tutoring:** A tutor tracks one learner's diagnostic, exit and delayed scores across five lessons to see which topics are retained.
- **Training team:** A team reports the share of participants meeting a competence threshold a month after training, rather than end-of-day scores.
- **School department:** Teachers compare item-level results on a shared delayed quiz to find a common misconception.

## Common misconceptions

- **"A big mean gain proves the lesson worked."** Without a comparison group, other explanations remain open.
- **"I should compute an effect size and call it large or small."** Benchmarks from causal studies with standardised measures do not apply to a tiny, uncontrolled comparison.
- **"Totals are enough."** Item-level patterns are often more useful for the next iteration than the totals.

## How strong is the evidence?

- **Established**: Cohen's small, medium and large values were intended as rough defaults, not universal benchmarks (Cohen, 1992).
- **Established**: Kraft's (2020) benchmarks apply to causal studies with standardised achievement outcomes, and should be weighed with cost and outcome type.
- **Established**: Standardised effect sizes from different samples, measures and designs are not directly comparable (Simpson, 2017).
- **Unsupported**: Treating a gain from a single uncontrolled lesson as proof that the method works in general.`,
          keyTerms: [
            {
              term: "Learning gain",
              definition: "The change in a learner's score from a check before teaching to a check after it.",
            },
            {
              term: "Mean gain",
              definition: "The average of all learners' gains: the total of the gains divided by the number of learners.",
            },
            {
              term: "Item-level analysis",
              definition: "Looking at results for each question, not just totals, to find patterns such as a common misconception.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Gains and the success criterion",
            prompt: `**Optional coding extension.** The same calculations can be done by hand or in a spreadsheet, and the capstone accepts either.

Write a function \`analyseResults(pre, post, threshold)\`. \`pre\` and \`post\` are arrays of scores for the same learners in the same order. \`threshold\` is the score that meets the success criterion.

Return an object with three properties:

- \`gains\`: an array with each learner's \`post\` score minus their \`pre\` score.
- \`meanGain\`: the average gain, rounded to 2 decimal places with \`Math.round(x * 100) / 100\`.
- \`percentMet\`: the percentage of learners whose \`post\` score is **at least** \`threshold\`, rounded to a whole number with \`Math.round\`.

If the arrays are empty, return \`{ gains: [], meanGain: 0, percentMet: 0 }\`.

For Dev's data, \`analyseResults([2, 4, 1, 2], [4, 6, 2, 4], 4)\` returns \`{ gains: [2, 2, 1, 2], meanGain: 1.75, percentMet: 75 }\`.`,
            starter: `function analyseResults(pre, post, threshold) {
  const gains = [];
  // 1. For each learner, push post[i] - pre[i] into gains
  // 2. Work out meanGain, rounded to 2 decimal places
  // 3. Work out percentMet: the % of learners with post >= threshold, rounded
  return { gains: gains, meanGain: 0, percentMet: 0 };
}`,
            solution: `function analyseResults(pre, post, threshold) {
  const gains = [];
  let met = 0;
  for (let i = 0; i < pre.length; i++) {
    gains.push(post[i] - pre[i]);
    if (post[i] >= threshold) met = met + 1;
  }
  const n = gains.length;
  if (n === 0) return { gains: gains, meanGain: 0, percentMet: 0 };
  let total = 0;
  for (const g of gains) total = total + g;
  const meanGain = Math.round((total / n) * 100) / 100;
  const percentMet = Math.round((100 * met) / n);
  return { gains: gains, meanGain: meanGain, percentMet: percentMet };
}`,
            tests: [
              {
                name: "computes each learner's gain",
                check: "JSON.stringify(analyseResults([2, 4, 1, 2], [4, 6, 2, 4], 4).gains) === JSON.stringify([2, 2, 1, 2])",
              },
              {
                name: "computes the mean gain",
                check: "analyseResults([2, 4, 1, 2], [4, 6, 2, 4], 4).meanGain === 1.75",
              },
              {
                name: "counts learners at or above the threshold",
                check: "analyseResults([2, 4, 1, 2], [4, 6, 2, 4], 4).percentMet === 75",
              },
              {
                name: "rounds the mean and the percentage",
                check: "analyseResults([3, 5, 2], [4, 5, 6], 5).meanGain === 1.67 && analyseResults([3, 5, 2], [4, 5, 6], 5).percentMet === 67",
              },
              {
                name: "handles negative gains and an empty group",
                check: "analyseResults([5, 3], [4, 3], 4).meanGain === -0.5 && JSON.stringify(analyseResults([], [], 4)) === JSON.stringify({ gains: [], meanGain: 0, percentMet: 0 })",
              },
            ],
            hints: [
              "Loop over the learners with an index i, so you can read pre[i] and post[i] together.",
              "Count how many post scores are >= threshold while you loop, then divide by the number of learners and multiply by 100.",
              "Check for an empty group before dividing, so you never divide by zero.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A tutor teaches one lesson to five learners. Pre-test scores average 3 out of 10 and delayed scores average 7. She computes a standardised effect size of 1.6 and writes that the method has a 'very large effect' by published benchmarks.",
              prompt: "What is the main problem with her conclusion?",
              options: [
                "Kraft's benchmarks come from causal studies with standardised tests, unlike her small, uncontrolled check",
                "She should have used Cohen's benchmarks instead, under which 1.6 would count as 'large'",
                "She should report the median instead of the mean, because five scores can be skewed by one learner",
                "Her arithmetic must be wrong, because a standardised effect size can never be larger than 1 in any study",
              ],
              answer: 0,
              feedback: [
                "Correct: the design and measure don't match the studies the benchmarks describe (Kraft, 2020; Simpson, 2017).",
                "Cohen's values are rough defaults and don't fix the mismatch in design.",
                "The choice of average isn't the main issue.",
                "Standardised effects can exceed 1; the problem is interpretation, not arithmetic.",
              ],
              explain: "Describe small-group results; don't borrow benchmarks from different designs.",
            },
            {
              type: "single",
              prompt: "On a delayed check, four of five learners score at least the threshold of 6. What percentage met the criterion, and what is the main caution?",
              options: [
                "80%, though each of the five learners is worth 20 percentage points",
                "60%, because the threshold of 6 sets the share that met the criterion",
                "80%, and this result shows the lesson will work for any similar group",
                "20%, which is the share of this group that needs more teaching",
              ],
              answer: 0,
              feedback: [
                "Correct: 100 × 4 / 5 = 80%. With so few learners, each one moves the figure a lot.",
                "The threshold sets who counts; the share is still four of five.",
                "A small group's result describes that group; it doesn't generalise on its own.",
                "20% is the share who did not meet the criterion: one of five.",
              ],
              explain: "Compute the share as 100 × met ÷ n, then remember how sensitive it is with small n.",
            },
          ],
          takeaways: [
            "Calculate each gain, the mean gain and the share meeting the criterion, for both immediate and delayed checks.",
            "Look at item-level patterns, which often matter more for the next iteration than totals.",
            "Describe small-group results honestly and don't judge them against effect-size benchmarks from different designs.",
          ],
        },
        {
          id: "reflection-and-iteration",
          title: "Reflection and iteration",
          objectives: [
            "Separate evidence, interpretation and alternative explanations when reflecting on a lesson",
            "Write a specific, testable change for the next iteration",
            "Report disappointing or mixed results honestly",
          ],
          body: `Dev's results are in. All four met the criterion at the end of the lesson; three of four met it a week later; three of four missed the transfer item. The lesson is over, but the work is not. Reflection is where this evidence turns into a better next lesson, or, if it goes badly, into a story that protects the original plan.

## Reflection as a cycle

Zimmerman (2002) described self-regulated learning as a cycle of **forethought** (setting goals and planning), **performance** (carrying out and monitoring) and **self-reflection** (evaluating and adapting). It was written about learners, but it fits a teacher evaluating a lesson. Your plan and predictions were forethought; teaching and collecting evidence were performance; this lesson is self-reflection, which feeds the next round of forethought.

## Separate evidence from interpretation

A strong reflection keeps three things apart:

1. **What happened**, in low-inference terms and numbers: "Three of four missed the transfer item on the delayed check."
2. **Your interpretation:** "Percentage increase is secure, but learners don't recognise when to use it."
3. **Alternative explanations:** "The transfer item was harder than the others", or "Cal was absent for the lesson's final practice, so had less practice than the others."

Writing alternatives forces you to ask what evidence would tell them apart. If the transfer item was simply harder, you would expect strong learners to miss it too. Bea answered it correctly, which weakens that explanation without ruling it out.

## Compare with your predictions

If you wrote down predictions before teaching, such as "I expect at least three of four to meet the criterion on the delayed check", compare them now. Committing to predictions before you see the results makes it harder to rationalise afterwards. Researchers formalise this as preregistration.

## Guard against comfortable stories

Several biases push reflection towards comfort:

- **Confirmation bias:** noticing evidence that the lesson worked and explaining away the rest.
- **Vivid moments:** one brilliant answer can outweigh a tally sheet in memory.
- **Silence about bad results:** across research, positive results are more likely to be published, a problem known as [publication bias](https://en.wikipedia.org/wiki/Publication_bias). Your own evaluation can suffer the same distortion if you report only what went well.

A mixed or disappointing result, reported honestly, is more useful than a glowing one that cannot be trusted.

## Iterate one change at a time

Decide what to **keep**, what to **change** and what to **test**. Make each change specific and testable, in the form "If I do X, I expect Y, which I will check with Z". Change one or two things at a time. If you change everything, you cannot tell which change mattered.

Guskey (2002) argued that teachers' beliefs often shift after they see improved outcomes for learners. Iteration with evidence is how you get to see those outcomes.

## Worked example

Dev's reflection table:

| Evidence | Interpretation | Alternative explanation | Next iteration |
|---|---|---|---|
| 4/4 met the criterion at the end of the lesson; 3/4 a week later | Some forgetting, as expected | Delayed check slightly harder | Add percentage questions to the next two retrieval starters |
| 3/4 missed the transfer item | Learners don't recognise when to apply the procedure | Transfer item harder for everyone; but Bea got it right | Add a comparison task: two contexts side by side, "What's the same?" |
| Cal retained least | Cal needed more guided practice | Cal was absent for the lesson's final practice | Sit with Cal for the first two guided problems; check attendance before interpreting |
| Worked examples overran by 4 minutes | Explanations too long | Learners asked useful questions | Keep the questions; cut the second example's aside |

His testable change: "If I add a side-by-side comparison of two percentage contexts before the transfer task, I expect at least three of four to solve a parallel transfer item on the next delayed check."

## Real-world applications

- **Lesson study group:** After a research lesson, teachers agree one change and reteach the lesson to another class.
- **Training team:** A facilitator changes only the practice activity in the next run and compares delayed scenario scores.

## Common misconceptions

- **"Reflection means writing about how it felt."** Feelings matter, but reflection that changes practice rests on evidence and alternatives.
- **"If the results were disappointing, the method doesn't work."** One small, uncontrolled lesson can't show that. It shows what to try next.
- **"Change everything that didn't work."** Changing one or two things at a time lets you learn which change mattered.

## How strong is the evidence?

- **Established**: Self-regulated learning can be described as a cycle of forethought, performance and self-reflection (Zimmerman, 2002), and interventions that develop it in pupils had positive effects (Dignath & Büttner, 2008).
- Reasoned advice, not a tested finding: structured reflection that separates evidence, interpretation and alternatives makes your next iteration more likely to improve. Guskey (2002) proposed that teachers' beliefs often shift after they see improved outcomes, which is one more reason to reflect on evidence.
- **Unsupported**: Concluding from one small, uncontrolled lesson that a method works, or fails, in general.`,
          keyTerms: [
            {
              term: "Alternative explanation",
              definition: "Another plausible reason for a result, which must be considered before crediting the lesson.",
            },
            {
              term: "Testable change",
              definition: "A specific change for the next iteration, with a prediction and a way to check it.",
            },
            {
              term: "Confirmation bias",
              definition: "The tendency to notice and favour evidence that supports what you already believe.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Reflect on a lesson you have taught",
            prompt: "Choose a lesson or training session you have taught recently, or your capstone lesson if you have taught it. Write a short reflection table with four rows. For each row, give one piece of evidence, your interpretation, at least one alternative explanation and a decision for the next iteration. Finish with one testable change in the form 'If I…, I expect…, which I will check by…'.",
            guidance: `A strong reflection:

- **Starts from evidence,** in low-inference terms and numbers where possible: tallies, scores, work samples, timings.
- **Separates interpretation from evidence.** Interpretations are labelled as such.
- **Offers real alternative explanations,** such as a harder item, absence, the diagnostic itself acting as practice, regression to the mean or a ceiling effect, and says what evidence would tell them apart.
- **Includes something that did not go well,** reported without excuses.
- **Makes one or two specific changes,** not a long list, and says what to keep.
- **Ends with a testable prediction** that names the evidence you will collect next time.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "After a lesson, a teacher writes: 'The lesson worked brilliantly. One learner gave a fantastic explanation, and everyone seemed engaged.' Her delayed check shows that half the group did not meet the criterion.",
              prompt: "What is the main weakness of her reflection?",
              options: [
                "It is too short to capture everything that happened in the lesson",
                "It rests on one vivid moment and impressions, and ignores the delayed results",
                "It should use more technical vocabulary, such as naming the effects behind each choice",
                "It should not mention engagement at all, because engagement plays no part in learning",
              ],
              answer: 1,
              feedback: [
                "Length is not the issue; the evidence base is.",
                "Correct: a memorable moment and an impression of engagement have outweighed the evidence, a classic comfortable story.",
                "Vocabulary doesn't make a reflection more accurate.",
                "Engagement can be noted, but it isn't evidence of learning and mustn't replace the delayed results.",
              ],
              explain: "Ground reflection in the evidence you collected, including disappointing results.",
            },
            {
              type: "single",
              prompt: "Which is the best example of a testable change for the next iteration?",
              options: [
                "If I add a side-by-side comparison of two contexts, I expect at least four of six to pass a delayed transfer item",
                "Make the lesson more engaging next time, so that more learners stay focused through the practice",
                "Change the explanation, the practice, the feedback and the exit ticket all at once next time",
                "Try harder to make sure everyone understands before moving on to the transfer task",
              ],
              answer: 0,
              feedback: [
                "Correct: it names one change, a prediction and the evidence that will test it.",
                "This is vague and gives nothing to check.",
                "Changing everything at once makes it impossible to tell which change mattered.",
                "Effort is not a design change and can't be tested.",
              ],
              explain: "A testable change has the form: if I do X, I expect Y, which I will check with Z.",
            },
          ],
          takeaways: [
            "Keep evidence, interpretation and alternative explanations separate.",
            "Compare results with predictions made in advance, and report disappointing results honestly.",
            "Change one or two things at a time, each with a testable prediction.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A lecturer runs a revision session. At the end, students score highly on a quiz made of the same questions they practised. She concludes that the session secured their learning for the exam in three weeks.",
            prompt: "Which change would give her the most trustworthy evidence?",
            options: [
              "A longer version of the end-of-session quiz, so that much more of the revised topic is sampled",
              "A parallel quiz with new items and a transfer item, given a week or more later unannounced",
              "A survey asking students how prepared they feel for the exam, item by item",
              "The same quiz again the next day, to check the scores hold up overnight",
            ],
            answer: 1,
            feedback: [
              "More immediate items still measure end-of-session performance.",
              "Correct: new, parallel items after a delay test durable learning rather than memory of specific items.",
              "Feelings of preparedness are often miscalibrated.",
              "Same items, one day later, still mostly test memory of those items.",
            ],
            explain: "Durable learning is shown by new, parallel items after a delay.",
          },
          {
            type: "fill",
            prompt: "Three learners' pre-test scores are 2, 3 and 5, and their delayed scores are 5, 4 and 8. Their mean gain, to 2 decimal places, is ____. Give a number.",
            accept: ["2.33", "2.33 marks", "7/3"],
            explain: "The gains are 3, 1 and 3. Their total is 7, and 7 ÷ 3 = 2.33 to 2 decimal places.",
          },
          {
            type: "single",
            prompt: "Six learners take a delayed check, and four score at or above the threshold. What percentage met the criterion, to the nearest whole number?",
            options: ["33%", "67%", "40%", "60%"],
            answer: 1,
            feedback: [
              "That is the share who did not meet the criterion: 2 of 6.",
              "Correct: 100 × 4 / 6 = 66.7, which rounds to 67%.",
              "40% is not 4 of 6; check the division.",
              "Check the division: 4 out of 6 is two thirds, which is more than 60%.",
            ],
            explain: "Share meeting the criterion = 100 × number met ÷ number of learners.",
          },
          {
            type: "multi",
            prompt: "A one-lesson before-and-after comparison shows a mean gain of 2 marks. Which alternative explanations should the evaluation consider? Select all that apply.",
            options: [
              "Regression to the mean for learners who scored unusually low",
              "The delayed check was easier than the diagnostic",
              "Each learner was compared with their own earlier score",
              "Learning from other lessons or experience in between",
              "The group was too small to calculate a mean gain",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: extreme low scores tend to rise on a second measurement.",
              "Yes: unequal difficulty between forms can create or hide a gain.",
              "No: that is how a gain is worked out, not a reason why scores rose.",
              "Yes: without a comparison group, outside learning can't be ruled out.",
              "No: you can calculate a mean gain for any group. Small numbers limit what it tells you about others.",
            ],
            explain: "Without a comparison group, several other explanations can produce a gain.",
          },
          {
            type: "scenario",
            scenario: "A teacher's delayed results are disappointing: only two of six learners met the criterion. She is tempted to leave this out of her report and describe the lesson's 'excellent engagement' instead.",
            prompt: "What is the best course of action?",
            options: [
              "Redo the delayed check until the scores improve, then report the best set of results",
              "Report it, but explain that the learners' lack of effort was what caused the poor result",
              "Leave it out, because one small lesson can't show anything worth reporting either way",
              "Report it honestly, weigh other explanations and plan a change from item patterns",
            ],
            answer: 3,
            feedback: [
              "Retesting until results look good distorts the evidence.",
              "Blaming learners skips the analysis of what the design can change.",
              "Selective reporting is the personal version of publication bias.",
              "Correct: honest, mixed results are useful and are what make an evaluation trustworthy.",
            ],
            explain: "Report what happened, consider explanations and turn the evidence into a testable change.",
          },
          {
            type: "order",
            prompt: "Put these steps for evaluating a taught lesson in a sensible order.",
            items: [
              "Give a parallel delayed check with new items several days later",
              "Calculate gains, the mean gain and the share meeting the criterion",
              "Look at item-level patterns and compare immediate with delayed results",
              "List interpretations and alternative explanations",
              "Write one or two testable changes for the next iteration",
            ],
            explain: "Collect delayed evidence, summarise it, look for patterns, interpret with alternatives in mind, then plan specific, testable changes.",
          },
        ],
      },
    },
    {
      id: "synthesis",
      title: "Synthesis",
      summary: "Write an honest evidence rationale for your lesson, review a lesson design against a rubric, and draw together the whole Learning Science track.",
      lessons: [
        {
          id: "writing-the-evidence-rationale",
          title: "Writing the evidence rationale",
          objectives: [
            "Write rationale entries in the form claim, evidence, design decision and strength label",
            "Match each claim's scope to what the cited evidence actually found",
            "Recognise and fix common forms of overclaiming",
          ],
          body: `Imagine a reviewer reading Dev's lesson plan. They see a retrieval starter, two worked examples, a hinge question and an interleaved practice set. A sceptical reviewer asks: why these choices, and how sure are you? The **evidence rationale** is your answer. It makes your reasoning visible and checkable, and it shows that you know the difference between what is well established, what is debated and what is your own judgement.

## The four-part entry

Each entry in a rationale has four parts:

1. **Claim:** the general idea your design relies on, stated no more broadly than the evidence allows.
2. **Evidence:** the source or sources, by author and year, with what they found in a phrase.
3. **Design decision:** how the claim shaped a specific part of *this* lesson.
4. **Strength label:** **Established**, **Contested** or **Unsupported**, with a short reason.

The third part is the one most often missing. A list of citations is not a rationale. The point is to connect each finding to a decision.

## Match the claim to the evidence

The most common error is a claim that is broader than its source. Roediger and Karpicke (2006) studied prose passages with students. "Retrieval practice improves all learning for everyone" goes far beyond that. Better: "Practising recall improves retention after a delay more than restudying (Roediger & Karpicke, 2006), and the effect is robust across many studies (Rowland, 2014)."

Other overclaiming patterns to avoid:

- **"Research proves…"** Research supports or suggests. A single study proves very little.
- **Borrowed numbers.** Quoting an effect size from one study as if it predicted your lesson. Simpson (2017) explains why effect sizes from different designs are not directly comparable.
- **Wrong source.** Citing a study for something it did not test.
- **Hidden judgement.** Presenting a practical choice, such as using mini-whiteboards, as if research had specifically tested it.

Not every decision needs a citation. Some choices rest on your learners, your setting or plain practicality. Say so: "Local decision: mini-whiteboards rather than a poll, because two learners have no phone." That honesty strengthens the rationale.

## Labelling strength honestly

Use the labels the way this track has:

- **Established** when several good studies or syntheses agree, such as retrieval practice or spacing.
- **Contested** when evidence is mixed, the effect varies a lot with conditions or experts disagree, such as expanding versus equal spacing, or how much guidance is best. It never means "I couldn't find a source".
- **Unsupported** for claims without adequate evidence, such as learning styles. You should rarely rely on an unsupported claim; if your rationale contains one, that is a reason to change the design.
- **No label** for reasoned design advice that no study has tested directly. Say so plainly: "This is reasoned design advice, not a tested finding."

The IES practice guide by Pashler et al. (2007) models this habit: each recommendation carries a rating of the strength of its evidence.

## Worked example

Part of Dev's rationale:

| Claim | Evidence | Design decision | Strength |
|---|---|---|---|
| Recall practice improves delayed retention more than restudying | Roediger & Karpicke (2006); Rowland (2014) | Four-question starter from memory, with answers given straight afterwards | **Established** |
| Worked examples help novices; guidance can become redundant for more knowledgeable learners | Paas (1992); Kalyuga et al. (2003) | Two worked examples for all; Bea skips the completion problem | **Established** |
| Interleaving similar maths problem types improves delayed performance | Rohrer & Taylor (2007); Rohrer et al. (2015) | Independent practice mixes increase, decrease and percentage-of problems | **Established** for this case; how widely it helps is contested (Brunmair & Richter, 2019) |
| Comparing cases supports transfer | Gentner et al. (2003) | Side-by-side comparison of flour and sugar problems before the transfer item | **Established** |
| Checking every learner at a turning point lets me adapt before practice | Reasoned from formative assessment research (Black & Wiliam, 1998) | Hinge question with diagnostic options and a decision rule | No label: reasoned advice, not a tested finding |

He adds one local decision with no citation: "Starter at the very beginning, because apprentices arrive at staggered times and need something to do immediately."

## Real-world applications

- **Curriculum review:** A department writes a one-page rationale for a new unit, so that new staff understand which parts are essential and which are flexible.
- **Funding bid:** A training team labels each claim in its proposal and avoids quoting effect sizes from unrelated studies.

## Common misconceptions

- **"More citations make a stronger rationale."** Relevance and fit matter more than number. One well-matched source beats five loosely related ones.
- **"Admitting a claim is contested weakens the design."** It shows judgement. Reviewers trust a rationale that knows its own limits.
- **"Every decision needs research behind it."** Many decisions are local and practical. Label them as such.

## How strong is the evidence?

- **Established**: Standardised effect sizes from different designs and measures are not directly comparable, so quoting them as predictions for your lesson misleads (Simpson, 2017).
- **Established**: Replications of published psychology studies produced weaker effects on average, which is one reason to prefer syntheses over single studies (Open Science Collaboration, 2015).
- **Unsupported**: Writing that research "proves" a teaching method will work in a particular lesson.`,
          keyTerms: [
            {
              term: "Evidence rationale",
              definition: "A structured explanation of a design, linking each claim to evidence, a design decision and a strength label.",
            },
            {
              term: "Overclaiming",
              definition: "Stating a claim more broadly or more confidently than the cited evidence supports.",
            },
            {
              term: "Local decision",
              definition: "A design choice based on the learners, setting or practicalities rather than on research.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Calibrated or overclaimed?",
            prompt: "Sort each rationale statement by whether it is well calibrated to the evidence or overclaims.",
            categories: ["Well calibrated", "Overclaims"],
            items: [
              {
                text: "Practising recall improved retention after a delay compared with restudying (Roediger & Karpicke, 2006), so the lesson opens with a recall starter",
                category: "Well calibrated",
              },
              {
                text: "Research proves that worked examples will double my learners' scores",
                category: "Overclaims",
              },
              {
                text: "Interleaving can help when problem types are easily confused, but the benefit varies with the material (Brunmair & Richter, 2019)",
                category: "Well calibrated",
              },
              {
                text: "Because of learning styles, I give diagrams to the visual learners",
                category: "Overclaims",
              },
              {
                text: "Local decision: answers on paper because the room has no projector",
                category: "Well calibrated",
              },
              {
                text: "Feedback always improves performance, so I give lots of it",
                category: "Overclaims",
              },
            ],
            explain: "Calibrated statements match the scope of their source, admit variation and label local choices honestly. Overclaims use 'proves' and invented numbers, rely on unsupported ideas such as learning styles, or ignore findings that feedback can reduce performance.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A rationale entry reads: 'Claim: spaced practice works. Evidence: Cepeda et al. (2006). Strength: Established.'",
              prompt: "What is the most important thing missing?",
              options: [
                "More citations on spacing, so the claim rests on more than a single study",
                "An effect size from the study, so readers can judge how large a benefit to expect in this lesson",
                "A note that spacing is contested, because its benefits often fail to replicate",
                "The design decision: how spacing shaped this lesson, such as which starters revisit it",
              ],
              answer: 3,
              feedback: [
                "More citations don't show how the evidence shaped the design.",
                "Quoting an effect size invites misleading comparisons with your lesson.",
                "Spacing itself is well established; what is contested is expanding versus equal gaps.",
                "Correct: the rationale must connect the finding to a concrete decision in this lesson.",
              ],
              explain: "Claim, evidence, design decision and strength: the decision is what makes it a rationale rather than a reading list.",
            },
            {
              type: "single",
              prompt: "A designer wants to include the claim 'Hinge questions improve learning' in a rationale. How should it be labelled?",
              options: [
                "Established, because Black and Wiliam (1998) proved that hinge questions work",
                "Unsupported, because there is no reason to think checking understanding helps",
                "Contested, because the technique has not been tested on its own",
                "No label; state it as reasoned advice from formative-assessment research",
              ],
              answer: 3,
              feedback: [
                "Black and Wiliam reviewed formative assessment broadly; they did not test hinge questions specifically, and research rarely 'proves' anything.",
                "Unsupported is for myths and claims that lack or contradict evidence. Checking understanding is well grounded in formative-assessment research.",
                "Contested means genuine disagreement or mixed results. A lack of direct tests is not disagreement.",
                "Correct: it is sensible advice reasoned from formative-assessment research, so state it plainly as reasoned advice rather than giving it a strength label.",
              ],
              explain: "Established, Contested and Unsupported describe the state of the evidence. Reasoned design advice that hasn't been tested directly gets no label and is said plainly.",
            },
          ],
          takeaways: [
            "Each rationale entry links a claim, its evidence, a specific design decision and an honest strength label.",
            "Keep each claim no broader than its source, avoid 'proves' and don't quote effect sizes as predictions.",
            "Label local, practical decisions as such; they don't need a citation.",
          ],
        },
        {
          id: "peer-reviewing-a-lesson-design",
          title: "Peer review of a lesson design",
          objectives: [
            "Review a lesson design against a rubric, citing evidence from the design for each judgement",
            "Write review comments that are task-focused and actionable",
            "Respond to a review by deciding what to change and why",
          ],
          body: `Imagine Hana sends her complaint-letter lesson design to her colleague Sam before teaching it. Sam replies: "Looks great! Lovely materials." Hana is pleased, and none the wiser. A week later, a learner points out that the exit task asks for something the lesson never practised. A structured review would have caught it.

## Why use a rubric

A **rubric** sets out criteria and describes what different levels of quality look like for each. In peer review it does two jobs. It gives the reviewer a concept of the standard, which Sadler (1989) argued anyone judging work needs. It also focuses the review on the design rather than on the designer.

A rubric for a lesson design might include these criteria:

| Criterion | Proficient looks like |
|---|---|
| Alignment | Each objective has an activity that practises it and an assessment that shows it |
| Explanation | Load is managed; worked examples or modelling; a hinge question with a decision rule |
| Practice and retrieval | Guided before independent practice; a retrieval starter; review planned in later lessons |
| Feedback | Feedback points identified, with time for learners to act |
| Inclusion | Plain language, multiple representations, basic accessibility checks |
| Evidence rationale | Claims matched to sources and honestly labelled |

## Writing useful comments

Feedback research applies to reviewers too. Kluger and DeNisi (1996) found that feedback focused on the self tends to be less effective than feedback on the task. Hattie and Timperley (2007) found self-level praise the least effective. So:

- **Anchor each judgement in the design:** quote or point to the part you are judging.
- **Comment on the task and process,** not the person.
- **Be specific and actionable:** say what to change or ask a question that prompts a change.
- **Limit the number:** two strengths and two or three priorities are more usable than twenty notes.

Compare "The checking is weak" with "Your hinge question has two options that both match the same error, so it can't tell you which misconception learners hold. Could option C target dividing by the new value instead?"

## Receiving a review

Carless and Boud (2018) describe feedback literacy as appreciating feedback, making judgements, managing feelings and taking action. For the person receiving a review, that means:

- reading the whole review before responding;
- separating comments you agree with, comments you need to think about and comments you will not act on;
- recording a decision and reason for each priority comment.

You do not have to accept every suggestion. You do have to decide, and say why.

## A simple protocol

1. **The designer states a focus question,** such as "Is my transfer task far enough from practice?"
2. **The reviewer reads** the plan, materials and rationale.
3. **The reviewer scores each criterion,** with one piece of evidence from the design for each.
4. **The reviewer writes two strengths and two or three priorities,** including an answer to the focus question.
5. **The designer responds** with a decision for each priority.

## Worked example

Sam reviews Hana's design using the rubric. Extracts from his review:

- **Alignment: Developing.** "Objective 2 is 'Adapt the letter's tone for a different reader', but no activity practises adapting tone, and the exit task doesn't ask for it."
- **Explanation: Proficient.** "The live modelling with think-aloud is clear. The second completion example is a good fade."
- **Inclusion: Proficient.** "Captions and a transcript are planned. The handout instructions are numbered and short."
- **Evidence rationale: Developing.** "The rationale cites Chi et al. (1989) for 'modelling is proven to double writing quality'. Chi et al. studied self-explanation of worked examples, not modelling, and the claim is far stronger than any source supports. Rosenshine (2012) includes providing models among his principles; cite that instead and drop 'proven' and 'double'."
- **Focus question.** "The transfer task, a complaint to a landlord, changes the context but uses the same structure as practice. That's reasonable near transfer. For farther transfer, you could ask for a reply to a complaint."

Hana's response: she drops objective 2 for this lesson rather than squeezing it in, rewrites the overclaimed rationale entry, and keeps the transfer task but adds the reply task as an extension.

## Real-world applications

- **Teacher training:** Trainees swap lesson plans and review each other's with a shared rubric before teaching.
- **Instructional design team:** A designer's storyboard is reviewed against alignment and accessibility criteria before production.

## Common misconceptions

- **"Being kind means only saying positive things."** Specific, task-focused comments are kinder, because they help the design improve.
- **"A rubric makes review mechanical."** The rubric sets the standard; the reviewer's evidence and suggestions carry the judgement.

## How strong is the evidence?

- **Established**: Feedback focused on the task tends to be more effective than feedback focused on the self, and self-level praise is least effective (Kluger & DeNisi, 1996; Hattie & Timperley, 2007).
- Reasoned advice, not a tested finding: a structured review against a rubric catches gaps, such as misalignment, before learners meet them.
- **Unsupported**: The idea that general praise such as "Looks great!" helps a designer improve a lesson.`,
          keyTerms: [
            {
              term: "Rubric",
              definition: "A set of criteria with descriptions of different levels of quality for each.",
            },
            {
              term: "Peer review",
              definition: "Structured evaluation of a piece of work by a colleague, using an agreed standard.",
            },
            {
              term: "Focus question",
              definition: "A specific question the designer asks the reviewer to answer about the design.",
            },
          ],
          exercise: {
            type: "order",
            title: "Run a review protocol",
            prompt: "Put the steps of a structured peer review of a lesson design in a sensible order.",
            items: [
              "The designer states a focus question for the reviewer",
              "The reviewer reads the plan, materials and evidence rationale",
              "The reviewer judges each rubric criterion, citing evidence from the design",
              "The reviewer writes two strengths and two or three priorities, including an answer to the focus question",
              "The designer records a decision and a reason for each priority",
            ],
            explain: "A focus question directs the review, reading comes before judging, judgements cite evidence, comments are limited and prioritised, and the designer closes the loop with decisions.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A reviewer's comments on a colleague's lesson design read: 'You're a natural teacher. The checking for understanding is weak. Overall 6/10.'",
              prompt: "Which rewrite would most help the designer?",
              options: [
                "'You're a natural teacher, so I'm sure the lesson will be fine on the day. 8/10.'",
                "'Two hinge-question options reflect the same error. Could one target forgetting to convert units?'",
                "'The checking for understanding is very weak and needs a lot more work before you teach it.'",
                "'I would have done the whole lesson differently, in a way that suits my own teaching style.'",
              ],
              answer: 1,
              feedback: [
                "Self-level praise and a score carry no usable information.",
                "Correct: it points to a specific part of the design, explains the problem and suggests an actionable change.",
                "Stronger wording still doesn't say what is wrong or what to change.",
                "This states a preference without evidence or a specific suggestion.",
              ],
              explain: "Useful review comments are anchored in the design, task-focused and actionable.",
            },
            {
              type: "single",
              prompt: "A designer disagrees with a reviewer's suggestion to add a second worked example, because the diagnostic showed the group already knows the procedure. What should the designer do?",
              options: [
                "Add it anyway, because reviewers see the lesson with fresh eyes and are always right",
                "Ignore the comment without responding, since the diagnostic already settles it",
                "Record the decision not to add it, citing the diagnostic evidence",
                "Ask a different reviewer, and keep asking until someone agrees with the design",
              ],
              answer: 2,
              feedback: [
                "Reviewers can be wrong; the designer weighs comments against evidence.",
                "Every priority comment deserves a recorded decision.",
                "Correct: a reasoned decision, grounded in evidence about the learners, is exactly what the response step is for.",
                "Shopping for agreement avoids the evidence.",
              ],
              explain: "Feedback literacy includes making judgements and acting on them, which can mean declining a suggestion with reasons.",
            },
          ],
          takeaways: [
            "A rubric gives the reviewer a concept of the standard and keeps the review on the design.",
            "Write few, specific, task-focused comments anchored in evidence from the design.",
            "Respond to each priority with a decision and a reason, including when you decline a suggestion.",
          ],
        },
        {
          id: "course-summary-and-revision",
          title: "Course summary and revision",
          objectives: [
            "Connect the main ideas of this course and the Learning Science track into one design process",
            "Plan spaced retrieval of the course's key ideas",
            "Choose next steps for continued development",
          ],
          body: `This lesson brings the course together, and with it the whole Learning Science track. Use the summary to see how the ideas connect, the revision guide to retrieve them, and the final section to decide where to go next.

## Course summary

Designing an evidence-informed lesson is one connected process, not a list of techniques.

**Evidence first, used with judgement.** Evidence-informed practice combines research with knowledge of your learners and setting, then checks the result. Averages hide variation, so you ask about mechanisms. You weigh research, local data, practitioner knowledge and learner voice for what each is good at, and you reject weak claims and neuromyths such as learning styles and the learning pyramid.

**Start from the learners and the goal.** A short diagnostic reveals prior knowledge and misconceptions, which decide how much learners can take in and how much guidance helps. Observable objectives and success criteria define the goal, and alignment makes sure activities practise it and assessment shows it.

**Explain, check, practise, retrieve.** Explanations manage intrinsic load and remove extraneous load. Worked examples and modelling show novices how, then fade. Hinge questions and whole-class response check everyone before you move on. Retrieval starters and spaced review fight forgetting. Guided practice leads to independent and interleaved practice, and transfer tasks test whether learning travels.

**Feedback, motivation and inclusion run through everything.** Feedback works when learners use it. Motivation grows from early success, learner-generated value and autonomy within structure. Plain language, multiple representations and accessible materials remove barriers without lowering the challenge.

**Then find out what happened.** A written plan, rehearsal, learner-focused observation and light evidence collection let you evaluate. Because performance in the lesson is not learning, a delayed check with new items tells you what lasted. Honest analysis and reflection turn the results into a testable next iteration, and an evidence rationale and peer review make your reasoning visible.

## Revision guide

Answer each prompt from memory before checking the lesson.

- **Module 1:** What is the difference between evidence-informed and recipe-style evidence-based practice? Name four sources of evidence and one limitation of each.
- **Module 2:** What makes a diagnostic item useful? Rewrite "understand fractions" as an observable objective with two success criteria.
- **Module 3:** Name three ways to reduce extraneous load. What makes a hinge question different from a quiz question?
- **Module 4:** Why does a retrieval starter beat a recap? What does Rosenshine suggest about success rates during practice? How would you make a transfer task farther?
- **Module 5:** What are Hattie and Timperley's three questions? Which source of self-efficacy is usually strongest? How should you describe UDL's evidence base?
- **Module 6:** What goes in a contingency? Give one low-inference and one high-inference note.
- **Module 7:** Why is an exit ticket not enough? Calculate the mean gain for pre scores 1, 3 and 4 and post scores 4, 5 and 6.
- **Module 8:** What are the four parts of a rationale entry? What makes a review comment useful?

A suggested spaced schedule: answer the prompts in about a week, again about a week after that, and again a week later. Roughly equal gaps are a sound choice. Each time, note which prompts you missed and reread only those lessons.

## Recommended next courses

You have reached the end of the Learning Science track. To revisit any part of it:

- [Memory and Retrieval Basics](#/course/memory-and-retrieval-basics)
- [Attention and Cognitive Load](#/course/attention-and-cognitive-load)
- [Motivation and Learner Agency](#/course/motivation-and-learner-agency)
- [Designing Practice Activities](#/course/designing-practice-activities)
- [Feedback That Improves Learning](#/course/feedback-that-improves-learning)
- [Spaced Practice Planning](#/course/spaced-practice-planning)
- [Misconception Diagnosis](#/course/misconception-diagnosis)
- [Learning Transfer Research](#/course/learning-transfer-research)
- [Evaluating Learning Interventions](#/course/evaluating-learning-interventions)

To keep going in neighbouring areas, explore the [Instructional Design track](#/courses?track=Instructional%20Design), [Education & Learning Design](#/courses?school=education), [Educational Technology](#/courses?track=Educational%20Technology) and [Learning Community Leadership](#/courses?track=Learning%20Community%20Leadership).

The best next step, though, is the next iteration of your own lesson.`,
          keyTerms: [
            {
              term: "Evidence-informed lesson design",
              definition: "A cycle of analysing learners, designing with labelled evidence, teaching, collecting evidence and evaluating durable learning.",
            },
            {
              term: "Iteration",
              definition: "A revised version of a lesson, changed in one or two specific ways in response to evidence.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Your next iteration",
            prompt: "Without looking back, list the stages of designing, teaching and evaluating an evidence-informed lesson, with one key idea and its strength label for each. Then check your list against the course summary. Finally, write a plan for your next lesson design: which learners, which objective, which one or two ideas from this track you most want to apply better, and how you will know whether they worked.",
            guidance: `A strong answer:

- **Retrieves before checking.** The first list is written from memory, and gaps are noted rather than filled in silently.
- **Covers the whole cycle:** evidence and judgement, learner analysis, objectives and alignment, explanation and checking, practice and retrieval, feedback, motivation and inclusion, implementation and evidence collection, evaluation and reflection, and the rationale.
- **Labels honestly:** for example, retrieval practice **Established**, expanding schedules **Contested**, learning styles **Unsupported**, UDL as a framework with a developing evidence base.
- **Plans specifically:** names learners, an observable objective and one or two ideas to improve, not a general intention to "use more research".
- **Includes evidence:** says what immediate and delayed evidence will show whether the changes worked.
- **Schedules review:** includes when you will revisit the revision prompts.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A colleague who has finished the course says: 'My lesson used retrieval practice and worked examples, so it was evidence-based and must have worked.'",
              prompt: "Which response best reflects the course as a whole?",
              options: [
                "Good techniques are a start, but only a delayed check with new items shows whether it worked",
                "It worked if the learners enjoyed it, because enjoyment shows they were engaged with the content",
                "Agreed: using established techniques like these guarantees a good result in any lesson",
                "Retrieval practice and worked examples are contested, so it probably didn't work",
              ],
              answer: 0,
              feedback: [
                "Correct: evidence-informed design includes checking what happened, not just choosing good techniques.",
                "Enjoyment is evidence about experience, not learning.",
                "No technique guarantees an outcome in a particular lesson.",
                "Both are well established, though how they are applied matters.",
              ],
              explain: "Design with evidence, then check the result with delayed evidence.",
            },
            {
              type: "single",
              prompt: "Which revision schedule for this course best reflects the track's evidence on spacing?",
              options: [
                "Highlight the summary and keep it on your desk, glancing at it whenever you have a spare minute",
                "Recall the key ideas in a week, then twice more at weekly gaps, rereading only what you miss",
                "Wait until you next need the material, then reread the whole course carefully in one go",
                "Reread the whole course tonight, twice, while the ideas are still fresh in your mind",
              ],
              answer: 1,
              feedback: [
                "Highlighting is rated low utility (Dunlosky et al., 2013).",
                "Correct: spaced retrieval with targeted review.",
                "One late, massed reread leaves a long gap with no retrieval.",
                "Massed rereading feels productive but does less for long-term retention.",
              ],
              explain: "Spread retrieval out over time and focus restudy on what you couldn't recall.",
            },
          ],
          takeaways: [
            "Evidence-informed lesson design is one cycle: learners, goals, explanation, checking, practice, feedback, inclusion, evidence and evaluation.",
            "Durable learning, shown by delayed checks with new items, is the test of a lesson.",
            "Keep iterating: one or two specific, testable changes at a time.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A rationale entry reads: 'Retrieval practice is proven to improve all learning by a large amount (Roediger & Karpicke, 2006), so I use it.'",
            prompt: "Which rewrite is best calibrated?",
            options: [
              "'Retrieval practice might work, but nobody really knows yet, so I include it now and then, in case it helps some of my learners. Unsupported.'",
              "'Recall practice has an effect size of 2.0, so my learners will improve by two standard deviations by the end of this term. Established.'",
              "'Retrieval practice beat restudy after a delay (Roediger & Karpicke, 2006), robustly (Rowland, 2014), so I open with a recall starter. Established.'",
              "'Retrieval practice is the best method ever studied, so it will work for every learner, every topic and every lesson I teach. Established.'",
            ],
            answer: 2,
            feedback: [
              "This underclaims; the evidence for retrieval practice is strong.",
              "This invents a figure and treats it as a prediction for one lesson.",
              "Correct: matched scope, supporting synthesis, a specific design decision and an honest label.",
              "This is overclaiming and gives no design decision.",
            ],
            explain: "Match the claim to what the source found, connect it to a decision and label it honestly.",
          },
          {
            type: "multi",
            prompt: "Which of these are forms of overclaiming in an evidence rationale? Select all that apply.",
            options: [
              "Quoting an effect size from another study as a prediction for your learners",
              "Labelling a practical choice as a local decision with no citation",
              "Citing a study for a finding it did not test",
              "Noting that interleaving's benefit varies with the material",
              "Writing that research 'proves' a method will work in your lesson",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Yes: effect sizes from different designs aren't directly comparable (Simpson, 2017).",
              "No: this is honest labelling.",
              "Yes: a wrong source misrepresents the evidence.",
              "No: this is accurate calibration (Brunmair & Richter, 2019).",
              "Yes: research supports or suggests; it doesn't prove outcomes for a particular lesson.",
            ],
            explain: "Overclaiming inflates certainty, scope or precision beyond what the sources show.",
          },
          {
            type: "single",
            prompt: "Which peer-review comment is most useful?",
            options: [
              "'Great lesson, you're clearly a born teacher, and your learners are lucky to have someone so enthusiastic!'",
              "'I'd teach this topic in a completely different way, much more like the way I was taught it myself at school.'",
              "'The assessment isn't very good and lets down an otherwise decent lesson, so I'd rethink it before teaching.'",
              "'Reusing two practice items may only test memory. Could you change the numbers and add a transfer item?'",
            ],
            answer: 3,
            feedback: [
              "Self-level praise carries no usable information.",
              "A preference without evidence or a specific suggestion.",
              "This judges without saying what is wrong or what to do.",
              "Correct: specific, anchored in the design, explains the problem and suggests an action.",
            ],
            explain: "Task-focused, specific, actionable comments help designers improve.",
          },
          {
            type: "fill",
            prompt: "The four parts of a rationale entry are the claim, the evidence, the design decision and the ____ label.",
            accept: ["strength", "evidence strength", "strength-of-evidence", "strength of evidence"],
            explain: "Each entry ends with an honest Established, Contested or Unsupported label, or states plainly that it is reasoned advice with no label.",
          },
          {
            type: "order",
            prompt: "Put these stages of the whole evidence-informed lesson cycle in order.",
            items: [
              "Analyse learners with a short diagnostic",
              "Write objectives and success criteria, and align activities and assessment",
              "Design explanation, checks, practice, retrieval, feedback and inclusion, with a rationale",
              "Rehearse, teach and collect evidence",
              "Run a delayed check, analyse the results and plan the next iteration",
            ],
            explain: "Learners, goals, design with evidence, implementation, then evaluation feeding the next iteration.",
          },
          {
            type: "short",
            prompt: "Explain why a designer may decline a reviewer's suggestion, and what they should do when they decline it.",
            modelAnswer: "Reviewers can be wrong or lack information, for example about the learners' prior knowledge. Feedback literacy involves making judgements, not accepting every comment. When a designer declines a suggestion, they should record the decision and the reason, ideally grounded in evidence such as diagnostic results, so that the decision is transparent and can be revisited after the lesson.",
            keyPoints: [
              "Reviewers may lack information or be mistaken",
              "Making judgements about feedback is part of feedback literacy",
              "Record the decision and the reason, grounded in evidence",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Design, teach and evaluate one evidence-informed lesson",
    brief: `This is the culminating project of the Learning Science track. You will design one lesson for real learners, justify it with labelled evidence, teach it, and find out honestly what they learned, both at the end of the lesson and several days later.

**Who you teach.** At least one learner, ideally a small group of two to six. Volunteers count: a friend, family member, colleague, club member or your own class. Choose a topic you know well that can be taught in a single session of 30 to 60 minutes, such as a maths skill, a spreadsheet technique, a grammar point, a first-aid procedure or a coding concept.

**What you produce.**

1. A learner analysis based on a short diagnostic.
2. A lesson design document: objectives, success criteria, an alignment table and a timed sequence covering explanation, checking, practice, retrieval and feedback, with inclusion and accessibility built in.
3. An evidence rationale with honest strength labels.
4. A rehearsed and revised plan.
5. The lesson itself, taught, with evidence collected during it.
6. A delayed check several days later, and an analysis of the results.
7. A reflective evaluation report and a plan for the next iteration.

**Ground rules.**

- **Ethics.** Explain to your learners what you are doing and why, and get their agreement before you collect anything. For anyone under 18, get a parent or guardian's consent too, and follow any rules where you teach. If you teach someone else's child, teach with a parent present or in a shared, visible space, never alone behind a closed door. Use labels such as Learner A, collect only what you need and let anyone opt out of the evaluation without affecting their teaching. Store records securely and delete them when you no longer need them.
- **Honest measurement.** The delayed check must use new items that are parallel to the diagnostic. Never reuse practice, retrieval or exit-ticket questions.
- **Honest reporting.** A disappointing or mixed result, analysed well, can earn full marks. An evaluation that hides problems cannot.
- **Citations.** Cite only research you have met in this track, by author and year, and describe what it found no more broadly than the course does.

You need only ordinary resources: paper or a document editor, something to write on during the lesson and, optionally, a spreadsheet or the analysis function from Module 7.`,
    requirements: [
      "A diagnostic of four to eight items is given before the lesson; each item is linked to a prerequisite or likely misconception, and the results lead to recorded planning decisions",
      "The lesson design document has one to three observable objectives, success criteria, an alignment table and a timed sequence that includes a retrieval starter, an explanation with modelling or worked examples, a hinge question with a decision rule, guided and independent practice, planned feedback points and accessibility checks",
      "The evidence rationale has at least six entries, each with a claim, evidence from the track's sources, a specific design decision and a correct strength label, with untested design advice and local decisions stated plainly with no label",
      "The lesson is taught to at least one real learner, and evidence is collected during it: in-lesson check tallies, an exit ticket with fresh items, a timing and departure log and short learner-voice questions, all with consent and anonymised",
      "A delayed check is given at least three days after the lesson, ideally about a week; it is parallel to the diagnostic, uses only new items and includes a transfer item",
      "The diagnostic, exit ticket and delayed check share a matched set of parallel items, marked the same way; each learner's gain, the mean gain and the share meeting the success criterion are calculated on that set for both immediate and delayed results, and transfer is reported separately",
      "A reflective evaluation report separates evidence, interpretation and alternative explanations, states the limits of the evidence and ends with a revised plan containing one or two testable changes",
    ],
    milestones: [
      {
        id: "learner-analysis",
        title: "Learner analysis and diagnostic",
        description: "Recruit your learner or group and get their agreement. For anyone under 18, also get a parent or guardian's consent, and plan to teach with a parent present or in a shared, visible space. Choose a topic that fits one session. Write a diagnostic of four to eight items, with distractors or prompts that reveal specific misconceptions and at least one 'explain why' item. Give it, record the results in a table and write one planning decision for each important result. This takes about 90 minutes.",
        checks: [
          "Consent is recorded, including parent or guardian consent for anyone under 18, and learners are identified only by labels",
          "Each diagnostic item names the prerequisite or misconception it targets",
          "At least three written planning decisions follow from specific results",
        ],
      },
      {
        id: "lesson-design-document",
        title: "Lesson design document",
        description: "Write one to three observable objectives and their success criteria, with a contrasting pair of examples. Build an alignment table. Write a timed sequence: retrieval starter, explanation managed for cognitive load, modelling or worked examples with fading, a hinge question with diagnostic options and a decision rule, guided then independent practice, a transfer task, feedback points with time to act, and an exit ticket with some items parallel to chosen diagnostic items, marked the same way. Audit your materials for plain language, multiple representations and accessibility, and note where the content will reappear in later sessions. This takes about 210 minutes.",
        checks: [
          "Every objective has an activity that practises it and an assessment that shows it",
          "The hinge question's wrong options each match a named misconception, and the decision rule is written down",
          "The exit ticket uses fresh items, and the accessibility audit lists specific changes",
        ],
      },
      {
        id: "evidence-rationale",
        title: "Evidence rationale",
        description: "Write at least six rationale entries in the form claim, evidence, design decision and strength label. Check that each claim is no broader than its source, avoid 'proves', quote no effect sizes as predictions and label local decisions honestly. Use the three labels correctly, and state untested design advice plainly with no label. If your design relies on a genuinely contested claim, such as expanding versus equal spacing, label it Contested and say what you will watch for. This takes about 100 minutes.",
        checks: [
          "Every cited source comes from the track and is described accurately",
          "Every entry names a specific decision in this lesson",
          "Strength labels are justified in a sentence each",
        ],
      },
      {
        id: "rehearsal-and-revision",
        title: "Rehearsal and revision",
        description: "Rehearse the explanation aloud with a timer, complete every task yourself as a learner would, and try the hinge question on someone. Run a pre-mortem and turn each likely failure into a revision or an 'if… then…' contingency. Save the original plan and the revised plan, with a short change log. This takes about 90 minutes.",
        checks: [
          "Rehearsal timings are recorded and compared with the plan",
          "At least three contingencies have clear triggers",
          "A change log shows what was revised and why",
        ],
      },
      {
        id: "teach-and-collect-evidence",
        title: "Teach the lesson and collect evidence",
        description: "Prepare the materials and an evidence sheet. Teach a lesson of 30 to 60 minutes to at least one learner. During it, record hinge-question and other check tallies, keep a timing and departure log, collect the exit tickets and ask two or three learner-voice questions. If an observer is available, agree a focus question and ask for low-inference notes on focus learners. Afterwards, compile the evidence into one anonymised record. This takes about 150 minutes.",
        checks: [
          "Every departure from the plan is logged with a time and a reason",
          "Exit tickets are collected from every learner who agreed to take part",
          "The compiled evidence uses labels, not names",
        ],
      },
      {
        id: "delayed-check-and-analysis",
        title: "Delayed check and analysis",
        description: "Write a delayed check parallel to the diagnostic, with new items and a transfer item, and give it at least three days after the lesson, ideally about a week, under similar conditions. Note any review that happened in between. On the items matched across the diagnostic, exit ticket and delayed check, calculate each learner's gain, the mean gain and the share meeting the success criterion for both the exit ticket and the delayed check. Report transfer separately and look at item-level patterns. Write a short analysis that states its limits. This takes about 110 minutes.",
        checks: [
          "No delayed-check item repeats a practice, retrieval or exit-ticket item",
          "Calculations can be reproduced from the raw scores",
          "The analysis names at least two limits, such as no comparison group or regression to the mean",
        ],
      },
      {
        id: "evaluation-report",
        title: "Reflective evaluation report and next iteration",
        description: "Write an evaluation report of 1,000 to 1,500 words. Compare results with your predictions, separate evidence from interpretation, give alternative explanations, report what went badly as well as what went well, and summarise learner voice. End with a revised plan for the next iteration containing one or two testable changes in the form 'If I…, I expect…, which I will check by…'. If you can, ask a colleague to review the design with the course rubric and record your response to their priorities. This takes about 130 minutes.",
        checks: [
          "Evidence, interpretation and alternative explanations are clearly separated",
          "At least one disappointing or mixed result is reported and analysed",
          "The next iteration has one or two testable changes with named evidence",
        ],
      },
    ],
    testCases: [
      {
        name: "Alignment trace",
        steps: "Pick any objective. Find it in the alignment table, then find the activity that practises it, the exit-ticket item and the delayed-check item that assess it.",
        expected: "All three exist and require the same kind of thinking as the objective's verb.",
      },
      {
        name: "Fresh items",
        steps: "Compare every delayed-check item with the practice problems, retrieval questions and exit-ticket items.",
        expected: "No item is reused; the delayed check is parallel in structure to the diagnostic and includes at least one transfer item.",
      },
      {
        name: "Rationale audit",
        steps: "Choose three rationale entries at random. Check each source against the track's courses and compare the claim's scope with what the source found.",
        expected: "Each source is from the track, the claim is no broader than the finding, each entry names a design decision, and the strength label is justified.",
      },
      {
        name: "Reproducible analysis",
        steps: "Recalculate each learner's gain, the mean gain and the share meeting the criterion from the raw scores on the matched items, by hand or with the Module 7 function.",
        expected: "The results match the report for both the exit ticket and the delayed check.",
      },
      {
        name: "Ethics check",
        steps: "Read the evidence record and the report looking for names, faces or unnecessary personal details, and for a note of how consent was obtained.",
        expected: "Only labels are used, no unnecessary data appears, and consent is recorded.",
      },
    ],
    rubric: [
      {
        criterion: "Learner analysis and alignment",
        levels: {
          excellent: "The diagnostic targets specific misconceptions and drives several clear decisions; objectives are observable, success criteria describe quality with contrasting examples, and alignment is complete with fresh assessment items.",
          proficient: "The diagnostic informs the plan; objectives are observable and aligned with activities and assessment, with minor gaps.",
          developing: "The diagnostic is missing or generic, objectives use unobservable verbs, or some objectives have no matching activity or assessment.",
        },
      },
      {
        criterion: "Evidence-informed lesson design",
        levels: {
          excellent: "Explanation manages load and uses modelling with fading; the hinge question has diagnostic options and a decision rule; practice moves from guided to independent with retrieval, planned spacing and a well-designed transfer task; feedback points include time to act.",
          proficient: "Most elements are present and sensibly designed, with one or two weaker parts, such as a hinge question without a decision rule.",
          developing: "Several elements are missing, or the design relies on recaps, unsupported ideas or unguided activities for novices.",
        },
      },
      {
        criterion: "Inclusion and accessibility",
        levels: {
          excellent: "Materials use plain language and well-chosen multiple representations, pass the basic accessibility checks, offer choice within structure, and include a way to learn about unforeseen needs; UDL, if mentioned, is described accurately.",
          proficient: "Materials are clear and mostly accessible, with minor omissions.",
          developing: "Barriers remain, such as uncaptioned video or dense jargon, or representations are assigned by learning style.",
        },
      },
      {
        criterion: "Evidence rationale",
        levels: {
          excellent: "Every entry links an accurately described source to a specific decision, claims match their sources, labels are justified, contested areas are flagged with what to watch for, and local decisions are labelled honestly.",
          proficient: "Entries are mostly accurate and linked to decisions, with occasional broad claims or thin justifications.",
          developing: "Entries list sources without decisions, overclaim, cite sources for things they did not test or omit strength labels.",
        },
      },
      {
        criterion: "Measurement and analysis",
        levels: {
          excellent: "Immediate and delayed checks are parallel and use fresh items with a transfer item; calculations are correct and reproducible; item-level patterns are used; limits such as the lack of a comparison group and regression to the mean are stated clearly.",
          proficient: "A delayed check with new items is analysed correctly, with some discussion of limits.",
          developing: "There is no delayed check, items are reused, calculations are wrong, or results are overinterpreted against effect-size benchmarks.",
        },
      },
      {
        criterion: "Reflection and iteration",
        levels: {
          excellent: "Evidence, interpretation and alternatives are clearly separated, disappointing results are reported candidly, and the next iteration has one or two well-reasoned, testable changes.",
          proficient: "The reflection is evidence-based and proposes sensible changes, though alternatives or testability are thin.",
          developing: "The reflection relies on impressions, omits problems, or proposes vague or wholesale changes.",
        },
      },
      {
        criterion: "Ethics and privacy",
        levels: {
          excellent: "Consent is explained and obtained, including a parent or guardian's for anyone under 18; only necessary data is collected, anonymised, stored securely and deleted when no longer needed; learners can opt out and safeguarding is addressed.",
          proficient: "Consent, anonymity and any safeguarding need are in place, with minor gaps in how storage, deletion or the choice to opt out are explained.",
          developing: "Consent is missing, learners are identifiable or a safeguarding need is ignored. Work at this level does not pass the capstone.",
        },
      },
    ],
    estimatedMinutes: 880,
    stretch: [
      "Teach the revised lesson to a new learner or group, collect the same evidence and compare the two iterations, stating why the comparison is still not a controlled trial.",
      "Run the lesson as a small lesson study: plan with a colleague around a shared focus question, have them observe learners with low-inference notes and revise together.",
      "Add a second delayed check about a month after the lesson, and analyse how retention changed between the two delayed checks.",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A training provider offers a 'brain-based' programme that diagnoses each learner's style and tailors activities to it. Its evidence is a set of satisfaction surveys in which learners rate the programme highly.",
        prompt: "What is the best evidence-informed response?",
        options: [
          "Decline it, because style matching is unsupported and satisfaction doesn't measure learning",
          "Ask the provider for more testimonials and satisfaction data from other schools before deciding",
          "Adopt it for visual learners only, since they are the group most likely to benefit from having activities tailored",
          "Adopt it, because learners rate it highly and satisfied learners are more likely to engage",
        ],
        answer: 0,
        feedback: [
          "Correct: the core claim is the meshing hypothesis, which lacks adequate evidence (Pashler et al., 2008), and the evidence offered doesn't test learning.",
          "More testimonials are the same weak kind of evidence; ask for tests of learning with comparisons instead.",
          "This still applies the unsupported meshing idea.",
          "Satisfaction is evidence about experience, not learning, and learners often misjudge what helps them.",
        ],
        explain: "Check the source, the outcome measured and the mechanism. Here the mechanism is unsupported and the outcome is satisfaction.",
      },
      {
        type: "scenario",
        scenario: "A diagnostic for four learners shows that all four can find a percentage of an amount, two divide by the new value when finding percentage change, and none can explain why the original value is the base.",
        prompt: "Which plan follows best from these results?",
        options: [
          "Teach percentages of amounts from scratch, then move on to percentage change once every learner is confident with the basics",
          "Briefly retrieve percentages of amounts, work an example on the 'new value' error, and teach why the original is the base",
          "Skip percentage change, because two learners can already do it and the other two can learn from them in pairs",
          "Ask the learners which parts of percentages they would like to cover, and build the lesson around their choices",
        ],
        answer: 1,
        feedback: [
          "The prerequisite is secure, so reteaching it from scratch wastes time.",
          "Correct: each decision follows from a specific result, and the worked example targets the diagnosed error.",
          "Two learners make a systematic error and nobody can explain the base, so the topic is needed.",
          "Learners' preferences are useful, but the diagnostic already shows what they need.",
        ],
        explain: "Turn each diagnostic result into a concrete planning decision.",
      },
      {
        type: "multi",
        prompt: "Which of these are well-formed success criteria for a lesson on writing a scientific conclusion? Select all that apply.",
        options: [
          "Use the conclusion template provided at the front of your book",
          "The conclusion states whether the results support the hypothesis",
          "Any limitation mentioned is linked to how it could affect the result",
          "Write at least 100 words",
          "The conclusion refers to specific data from the results table",
        ],
        answers: [1, 2, 4],
        feedback: [
          "No: this is a resource instruction.",
          "Yes: it describes a quality of good work.",
          "Yes: it describes the quality of reasoning about limitations.",
          "No: length is a task instruction and can be met without learning.",
          "Yes: it describes what good use of evidence looks like.",
        ],
        explain: "Success criteria describe the quality of the work, not just what to do or how much.",
      },
      {
        type: "scenario",
        scenario: "An online course's objective is 'Evaluate whether a website is a reliable source.' Learners watch a video about reliable sources, then answer a quiz asking them to define 'bias', 'authority' and 'currency'.",
        prompt: "What change would best align the course?",
        options: [
          "Change the objective to 'Define three terms about reliability' and leave the existing quiz unchanged",
          "Add more definition questions, including some harder ones on more of the vocabulary of reliability",
          "Make the video longer and more detailed, with many more worked examples of unreliable websites",
          "Add practice judging real sites against criteria, then assess with an unseen site to evaluate",
        ],
        answer: 3,
        feedback: [
          "Lowering the objective to fit the quiz abandons the intended learning.",
          "More definitions still don't show whether learners can evaluate a source.",
          "Watching more doesn't give practice at evaluating.",
          "Correct: activity and assessment now require the same thinking as the objective, with a fresh item.",
        ],
        explain: "Align the kind of thinking across objective, activity and assessment.",
      },
      {
        type: "scenario",
        scenario: "A trainer teaching a mixed group shows a slide with a machine diagram and a separate numbered key, and reads a paragraph of on-screen text aloud. Two experienced technicians in the group are given the same full step-by-step worked example as complete beginners.",
        prompt: "Which redesign is best supported by the course?",
        options: [
          "Give everyone two more full worked examples, so the beginners have extra support and nobody falls behind",
          "Label the diagram, explain aloud without on-screen text, and give the technicians a problem instead",
          "Add a second slide repeating the key in larger print, so everyone in the room can read it clearly",
          "Remove the diagram and use text only, so learners don't have to look in two places at once",
        ],
        answer: 1,
        feedback: [
          "More full examples would add redundant guidance for the experienced technicians.",
          "Correct: this removes split attention and redundancy, and matches guidance to prior knowledge (Kalyuga et al., 2003).",
          "Repeating the key adds redundancy rather than integrating it.",
          "A well-labelled diagram helps understanding; removing it loses that.",
        ],
        explain: "Remove extraneous load, and fade guidance for learners who already know more.",
      },
      {
        type: "single",
        prompt: "Why should a hinge question's decision rule be written before the lesson?",
        options: [
          "So that the question can be graded fairly and the marks recorded for each learner",
          "So the lesson always moves on at the same planned point, whatever the answers show",
          "Because learners need to see the rule before they answer, so they know what counts",
          "So the decision follows the evidence, not what you hope to see in the moment",
        ],
        answer: 3,
        feedback: [
          "Hinge questions inform decisions; they are not for grading.",
          "The rule exists precisely so that you might not move on.",
          "Learners don't need the rule; it guides the teacher.",
          "Correct: deciding in advance protects the decision from wishful thinking.",
        ],
        explain: "A pre-written rule ties the next step to the evidence.",
      },
      {
        type: "scenario",
        scenario: "A trainer needs apprentices to recall a food-safety procedure at an assessment about ten weeks away. Her draft plan teaches it, repeats recall practice the next morning and then stops.",
        prompt: "Which change to the review plan best fits the spacing research?",
        options: [
          "Add later recall reviews, with gaps of a week or more between them",
          "Fit several more recall reviews into the first two days, while the procedure is still fresh",
          "Replace the next-morning recall with one long rereading session the day before the assessment",
          "Keep the single next-morning review, since the shortest gap is always the safest choice",
        ],
        answer: 0,
        feedback: [
          "Correct: a longer retention interval calls for longer gaps (Cepeda et al., 2008), and each review still uses recall.",
          "Packing reviews together is massed practice, which is weaker for long-term retention.",
          "A single late reread is neither spaced nor recall practice.",
          "Cepeda et al. (2008) found that gaps that were too short hurt more than gaps somewhat too long.",
        ],
        explain: "Choose review gaps from how long learning must last: the longer the interval, the longer the gaps.",
      },
      {
        type: "single",
        prompt: "Which task best tests transfer after a lesson on calculating the mean of test scores?",
        options: [
          "Recite the definition of the mean and explain each step of the formula in your own words",
          "Judge whether a shop's 'two-day average' delivery claim is fair, from delivery times that include one long delay",
          "Calculate the mean of five new test scores using the mean formula, without a calculator",
          "Calculate the mean of the same scores used in the lesson, showing every step of the working",
        ],
        answer: 1,
        feedback: [
          "Recall of a definition doesn't test use in a new situation.",
          "Correct: a new context and purpose, no cue to the method, and it requires judging when the mean is appropriate.",
          "New numbers in the same context, with the method named, is near practice.",
          "Repeating lesson items tests memory of those items.",
        ],
        explain: "Transfer tasks change the surface, keep the structure and don't name the method.",
      },
      {
        type: "scenario",
        scenario: "A teacher has 30 short explanations of a percentage change to return. Most divide by the new value. Her plan for next lesson is already full.",
        prompt: "Which plan makes the feedback most likely to be used?",
        options: [
          "Write a detailed comment on every script and hand them back as pupils leave the room",
          "Cut some planned practice so pupils hear the common error and correct their own answer",
          "Read out the common error at the end of the lesson and ask pupils to fix it some other time",
          "Cut some planned practice so pupils can copy the correct worked method into their books",
        ],
        answer: 1,
        feedback: [
          "Long comments cost a lot of time, and pupils still have no chance to act on them.",
          "Correct: a brief whole-class comment on a shared error, followed at once by time to act.",
          "With no set time to act, most pupils are unlikely to go back to it.",
          "This makes time, but copying a method doesn't ask pupils to find or correct their own error.",
        ],
        explain: "Feedback is used when pupils have time to act on it and must work on their own error, so change a full plan to make that time.",
      },
      {
        type: "multi",
        prompt: "Which changes remove barriers to learning without lowering the challenge? Select all that apply.",
        options: [
          "Rewriting instructions as short numbered steps with key terms defined",
          "Removing the hardest problem from the task",
          "Giving diagrams only to learners identified as 'visual'",
          "Placing a labelled diagram beside the written explanation for everyone",
          "Adding captions and a transcript to a video",
        ],
        answers: [0, 3, 4],
        feedback: [
          "Yes: plain language removes needless difficulty in the wording.",
          "No: this lowers the challenge rather than removing a barrier.",
          "No: assigning representations by learning style is unsupported.",
          "Yes: multiple representations chosen for the content, offered to all.",
          "Yes: essential for some learners and helpful for many.",
        ],
        explain: "Inclusive design removes barriers that have nothing to do with the learning goal.",
      },
      {
        type: "scenario",
        scenario: "A volunteer observer writes during a lesson: 'Learners seemed bored. The explanation was too long. Learner B didn't get it.' The teacher also plans to photograph learners' faces to show engagement.",
        prompt: "What would most improve the evidence collection?",
        options: [
          "Rely on the teacher's memory of the lesson instead of notes, so learners aren't distracted by someone writing",
          "Keep the notes and add a video of the whole lesson, so nothing is missed when evaluating it",
          "Ask for timed, low-inference notes on focus learners, and photograph only work, with consent and no faces",
          "Ask the observer to give the lesson an overall grade, so the evidence is easy to summarise",
        ],
        answer: 2,
        feedback: [
          "Memory is a poor and selective record.",
          "Recording more than you need adds privacy risk without fixing the notes.",
          "Correct: low-inference notes give usable evidence, and photographing only work, with consent, minimises privacy risk.",
          "A grade judges rather than describes, and gives nothing to analyse.",
        ],
        explain: "Collect specific, low-inference evidence, with consent and the minimum personal data.",
      },
      {
        type: "order",
        prompt: "Put these phases of a single lesson in an order that follows the principles in this course.",
        items: [
          "Retrieval starter on earlier content, answered from memory",
          "Explanation with a worked example and think-aloud modelling",
          "Hinge question answered by every learner, with a decision rule",
          "Guided practice with checks and quick correction",
          "Independent practice that interleaves similar problem types",
          "Exit ticket with fresh items, including a transfer item",
        ],
        explain: "Review first, then explain and model, check everyone, practise with support, practise independently and finish with fresh evidence of what learners can do.",
      },
      {
        type: "fill",
        prompt: "Eight learners take a delayed check and six score at or above the success criterion. The percentage who met the criterion is ____%.",
        accept: ["75", "75%"],
        explain: "Six of the eight learners met the criterion: 6 ÷ 8 = 0.75, which is 75%.",
      },
      {
        type: "scenario",
        scenario: "A teacher teaches one lesson to her three lowest-scoring pupils. Their diagnostic scores average 2 out of 10, and their delayed-check scores average 6. She writes that the method 'has a very large effect and should be adopted across the school'.",
        prompt: "What is the most accurate comment?",
        options: [
          "Encouraging, but no comparison group, low-score selection and her own test rule out a school-wide claim",
          "She is right, because a four-mark gain on a ten-mark test is large enough to justify adopting the method",
          "She should first compute a standardised effect size and compare it with Kraft's benchmarks before deciding",
          "The result is meaningless because the group is so small, so it should not be reported at all",
        ],
        answer: 0,
        feedback: [
          "Correct: regression to the mean, the lack of a comparison group and a researcher-made test all limit the claim.",
          "A large gain in an uncontrolled design has other possible explanations.",
          "Kraft's benchmarks are for causal studies with standardised outcomes, not this design.",
          "Honest small-scale results are worth reporting with their limits.",
        ],
        explain: "Describe the result, state its limits and use it to plan the next, better test.",
      },
      {
        type: "short",
        prompt: "Write one evidence-rationale entry for using a retrieval starter in your lesson. Include all four parts.",
        modelAnswer: "Claim: practising recall improves retention after a delay more than restudying. Evidence: Roediger and Karpicke (2006) found recall practice beat restudying on tests two days and a week later; Rowland (2014) found the testing effect robust, and larger with feedback. Design decision: the lesson opens with four questions answered from memory, mixing last week's content and content from a month ago, followed immediately by the answers. Strength: Established, because many studies and classroom reviews agree.",
        keyPoints: [
          "A claim no broader than the evidence",
          "Named sources from the track, accurately described",
          "A specific design decision in this lesson",
          "An honest strength label with a reason",
        ],
      },
    ],
  },
};
