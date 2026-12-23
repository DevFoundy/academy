export default {
  id: "learning-transfer-research",
  version: 1,
  status: "published",
  title: "Learning Transfer Research",
  subtitle: "When learning carries over to new problems, and how to tell",
  summary: "An advanced look at learning transfer: what it is, the classic and modern research, the mechanisms that support it, how to design for it, how to measure it, and how to read and run transfer studies honestly.",
  description: `Transfer is the point of most education. You teach fractions so that learners can use them in recipes and budgets, not only on the worksheet. You train staff on a new procedure so that they use it on a busy Tuesday, not only in the training room. Yet transfer is surprisingly hard to produce and even harder to measure, and the research on it is full of striking claims that did not survive closer inspection.

This course takes you from definitions to research practice. You start with what transfer means (near and far, low road and high road) and a taxonomy for describing how far a transfer really is. You then work through the classic studies of analogical problem solving and expertise, the long debate about "training the mind" through Latin, chess or brain-training games, and the mechanisms that seem to help: comparing cases, preparing for future learning, and retrieval practice.

The second half is about evidence. You learn to design near and far transfer measures, choose experimental designs, spot threats to validity, read meta-analyses and single studies critically, and think about replication and publication bias. Case studies cover programming, workplace training and study skills. Every teaching lesson labels its claims as **Established**, **Contested** or **Unsupported**.

The capstone asks you to write a transfer study proposal for a skill you care about, build the instruction and the measures, run a small pilot, and write up what you found with its limits stated plainly.`,
  school: "education",
  code: "DFA-0758",
  track: "Learning Science",
  level: "advanced",
  audience: "Teachers, trainers, instructional designers and education researchers who want to design for transfer and judge transfer claims with a researcher's eye.",
  updated: "2026-12",
  tags: [
    "learning science",
    "transfer of learning",
    "far transfer",
    "near transfer",
    "analogical reasoning",
    "brain training",
    "expertise",
    "preparation for future learning",
    "interleaving",
    "research methods",
    "meta-analysis",
    "replication",
    "training transfer",
  ],
  skills: [
    "Classify transfer claims using near/far, low road/high road and a context taxonomy",
    "Explain the classic evidence on analogical transfer, expertise and brain training",
    "Design instruction that uses comparison, variation, bridging and concreteness fading",
    "Write near and far transfer measures with a scoring guide",
    "Plan transfer experiments with appropriate controls, delays and counterbalancing",
    "Critically appraise transfer studies, meta-analyses and replication evidence",
    "Run a small transfer pilot and report it with honest limitations",
  ],
  objectives: [
    "Explain what counts as transfer and classify a given transfer claim along content and context dimensions",
    "Evaluate claims of far transfer from brain training, chess, music and similar programmes against the research evidence",
    "Design instruction intended to promote transfer, justifying each design choice with mechanisms from the research",
    "Design near and far transfer measures, including isomorphic items and preparation-for-future-learning measures, with a scoring guide",
    "Plan an experimental design for a transfer study, including control conditions, delays, counterbalancing and threats to validity",
    "Calculate group means and standardised effect sizes for near and far transfer scores, and interpret them with appropriate caution",
    "Diagnose weaknesses in a transfer study or meta-analysis, including publication bias and methodological features that inflate effects",
  ],
  prerequisites: {
    courses: ["designing-practice-activities"],
    knowledge: [
      "Comfortable reading research summaries and basic descriptive statistics (means, standard deviations, percentages)",
      "Some experience of teaching, training or designing learning activities, formally or informally",
      "For the three coding exercises (two in JavaScript, one in Python): writing short functions with loops, arrays or lists, and objects or dictionaries, as taught in Programming Fundamentals. If you don't code, use the hints and the Show a solution button, and do the same calculations by hand or in a spreadsheet",
    ],
  },
  resources: [
    {
      title: "Barnett & Ceci (2002), When and where do we apply what we learn? A taxonomy for far transfer",
      url: "https://doi.org/10.1037/0033-2909.128.4.612",
      note: "The standard framework for describing how far a transfer really is; essential before judging any far-transfer claim",
    },
    {
      title: "Salomon & Perkins (1989), Rocky roads to transfer",
      url: "https://doi.org/10.1207/s15326985ep2402_1",
      note: "Introduces low-road and high-road transfer, a distinction that shapes how you design for transfer",
    },
    {
      title: "Bransford & Schwartz (1999), Rethinking transfer: a simple proposal with multiple implications",
      url: "https://doi.org/10.3102/0091732X024001061",
      note: "Proposes preparation for future learning as a fairer and more useful way to measure transfer",
    },
    {
      title: "Simons et al. (2016), Do \"brain-training\" programs work?",
      url: "https://doi.org/10.1177/1529100616661983",
      note: "A careful review of brain-training evidence and a model of how to judge transfer claims",
    },
    {
      title: "Pan & Rickard (2018), Transfer of test-enhanced learning",
      url: "https://doi.org/10.1037/bul0000151",
      note: "A meta-analysis of when retrieval practice transfers to new questions, and when it does not",
    },
    {
      title: "Blume, Ford, Baldwin & Huang (2010), Transfer of training: a meta-analytic review",
      url: "https://doi.org/10.1177/0149206309352880",
      note: "The workplace view of transfer: what predicts whether training is used on the job",
    },
    {
      title: "Cheung & Slavin (2016), How methodological features affect effect sizes in education",
      url: "https://doi.org/10.3102/0013189X16656615",
      note: "Shows which study features tend to inflate reported effects, a vital lens for reading transfer research",
    },
    {
      title: "Scherer, Siddiq & Sánchez Viveros (2019), The cognitive benefits of learning computer programming: a meta-analysis of transfer effects",
      url: "https://doi.org/10.1037/edu0000314",
      note: "The most direct evidence on programming transfer: positive near and far effects on average, smaller against active controls and in unpublished studies",
    },
    {
      title: "Bediou et al. (2018), Meta-analysis of action video game impact on perceptual, attentional, and cognitive skills",
      url: "https://doi.org/10.1037/bul0000130",
      note: "Reports positive intervention effects of action video games on attention and spatial skills; read alongside Sala, Tatlidil and Gobet (2018)",
    },
    {
      title: "Sala, Tatlidil & Gobet (2018), Video game training does not enhance cognitive ability: a comprehensive meta-analytic investigation",
      url: "https://doi.org/10.1037/bul0000139",
      note: "The sceptical meta-analysis on video-game training and far transfer",
    },
    {
      title: "Wikipedia: Transfer of learning",
      url: "https://en.wikipedia.org/wiki/Transfer_of_learning",
      note: "General orientation to the history and vocabulary of transfer research",
    },
  ],
  glossary: [
    {
      term: "Transfer of learning",
      definition: "Using knowledge or skill learned in one situation to perform or learn in a different situation.",
    },
    {
      term: "Near transfer",
      definition: "Transfer to a situation that closely resembles the one where learning happened, in content and context.",
    },
    {
      term: "Far transfer",
      definition: "Transfer to a situation that differs substantially from the learning situation, for example in domain, setting, time or purpose.",
    },
    {
      term: "Low-road transfer",
      definition: "Largely automatic transfer that comes from extensive, varied practice until a skill is triggered by similar situations.",
    },
    {
      term: "High-road transfer",
      definition: "Deliberate transfer in which the learner mindfully abstracts a principle and looks for places to apply it.",
    },
    {
      term: "Inert knowledge",
      definition: "Knowledge a person has and can recall when asked, but does not use in situations where it would help.",
    },
    {
      term: "Surface features",
      definition: "The concrete details of a problem, such as its objects, wording or setting, which may not matter to how it is solved.",
    },
    {
      term: "Structural (deep) features",
      definition: "The underlying principles or relations that determine how a problem is solved.",
    },
    {
      term: "Analogical transfer",
      definition: "Solving a new problem by mapping its structure onto a known problem or story with the same underlying relations.",
    },
    {
      term: "Schema",
      definition: "An abstract mental representation of a type of situation or problem that captures its shared structure.",
    },
    {
      term: "Analogical encoding",
      definition: "Comparing two cases side by side while learning, so that their common structure becomes explicit.",
    },
    {
      term: "Preparation for future learning (PFL)",
      definition: "A view of transfer that asks whether earlier learning helps people learn new material more effectively, not only solve problems unaided.",
    },
    {
      term: "Isomorphic problem",
      definition: "A problem with the same underlying structure as another but different surface features.",
    },
    {
      term: "Concreteness fading",
      definition: "An instructional sequence that moves from concrete representations through intermediate ones to abstract ones.",
    },
    {
      term: "Formal discipline",
      definition: "The historical doctrine that studying demanding subjects, such as Latin or geometry, trains general mental faculties.",
    },
    {
      term: "Identical elements",
      definition: "The historical view that transfer happens only to the extent that two tasks share specific elements.",
    },
    {
      term: "Counterbalancing",
      definition: "Varying the order of conditions or test forms across participants so that order effects do not masquerade as treatment effects.",
    },
    {
      term: "Publication bias",
      definition: "The tendency for studies with positive or significant results to be published more often than studies with null results.",
    },
    {
      term: "Effect size",
      definition: "A standardised measure of the size of a difference or relationship, such as Cohen's d.",
    },
    {
      term: "Threat to validity",
      definition: "Any feature of a study that offers a plausible alternative explanation for its results or limits how far they generalise.",
    },
  ],
  modules: [
    {
      id: "what-transfer-is",
      title: "What transfer is",
      summary: "Definitions of transfer, near and far, low road and high road, a taxonomy for describing how far a transfer is, and why knowledge so often stays inert.",
      lessons: [
        {
          id: "defining-transfer",
          title: "What counts as transfer",
          objectives: [
            "Explain what transfer of learning is and why it is the goal of most teaching",
            "Distinguish near from far transfer, and low-road from high-road transfer",
            "Classify a learning outcome as evidence of retention, near transfer or far transfer",
          ],
          body: `A class learns to calculate percentages from a textbook exercise. A month later, one pupil works out whether a "30% off" sale beats a "buy two, get one free" offer in a shop. That second moment is what most teachers are really aiming for. Learning that stays attached to the textbook is fragile. Learning that carries over to new situations is the point.

## Transfer, retention and performance

**Transfer of learning** is the use of something learned in one situation to perform, or to learn, in a different situation. The key word is *different*. If you practise a set of questions and then answer the same questions again, that is **retention**, not transfer. If you answer new questions of exactly the same type and format, that is the smallest possible step of transfer. If you use the idea in a new setting, with new materials, weeks later and without being told to, that is a much bigger step.

This matters because many claims about learning blur the two. A training programme that shows big gains on its own practice tasks has shown retention or, at best, very near transfer. Whether people use the skill elsewhere is a separate question that needs separate evidence.

## Near and far transfer

Researchers usually describe transfer on a continuum from **near** to **far**. Near transfer is to a situation that closely resembles the learning situation: similar content, similar format, similar setting. Far transfer is to a situation that differs a lot, for example in subject, physical setting, time delay or purpose.

The labels are relative. "Far" in one study can be quite near in another, which is why module 1 later introduces a more precise taxonomy. For now, keep two questions in mind whenever you meet a transfer claim: *what exactly was learned?* and *how different was the situation where it was used?*

## Low road and high road

Salomon and Perkins (1989) drew a second, influential distinction, about *how* transfer happens.

- **Low-road transfer** is largely automatic. It comes from extensive, varied practice, until a skill is so well developed that similar situations trigger it with little thought. An experienced driver adapts to an unfamiliar hire car without reflecting on it.
- **High-road transfer** is deliberate. The learner consciously abstracts a principle from one situation and looks for places to apply it. A manager who has learned the idea of "opportunity cost" in an economics course and asks, during a staffing decision, "what are we giving up by doing this?" is taking the high road.

The two roads suggest different designs. Low-road transfer needs lots of varied practice. High-road transfer needs explicit abstraction and prompts to look for connections. Later modules return to both.

## Worked example

Imagine Amara, a nurse educator, who runs a session on drug dosage calculations for student nurses. Her end-of-session quiz has this item:

> A patient is prescribed 250 mg. The tablets contain 125 mg each. How many tablets do you give?

Every student gets it right. Amara's manager asks whether the session "transfers to the ward". Amara works through the question step by step.

1. **What did the quiz show?** The item has the same structure, wording and setting as the practice questions. Strong scores show retention and very near transfer.
2. **What does the ward demand?** A liquid medicine prescribed per kilogram of body weight, a chart with a different layout, a noisy environment and no prompt saying "this is a calculation problem". The underlying principle (required dose divided by stock strength) is the same, but almost everything else differs.
3. **Which road?** Recognising a weight-based liquid dose as "the same kind of problem" needs either a lot of varied practice (low road) or an explicit grasp of the principle (high road).
4. **What evidence would answer the manager?** A delayed task, weeks later, using a realistic chart, a different medicine form and no hint that a calculation is needed.

Amara concludes that she can honestly claim retention and near transfer, but not yet transfer to the ward.

## Real-world applications

- **Classroom:** A science teacher adds a "same idea, new context" question to each unit test, so she can see whether pupils recognise a principle outside its original setting.
- **Workplace training:** A customer-service trainer distinguishes "can complete the role-play" from "uses the technique with real customers a month later", and reports them separately.
- **Self-study:** A language learner checks whether they can use new grammar in an unscripted conversation, not just in the textbook drills.

## Common misconceptions

- **"If learners score well on the test, they can transfer."** A test made of practice-like items measures retention or near transfer. Far transfer needs its own evidence.
- **"Transfer is all-or-nothing."** It is a matter of degree. The same learning can transfer well to near situations and poorly to far ones.
- **"High-road transfer is always better."** The two roads suit different goals. Fluent, automatic skills often depend on the low road.

## How strong is the evidence?

- **Established**: Performance on practised items is not the same as transfer. Gains on trained tasks often shrink as test situations become less similar, a pattern that recurs across transfer research.
- **Established**: The near/far distinction is a widely used, useful description. It is a continuum, not two neat categories.
- **Contested**: Exactly how separate the low and high roads are. Salomon and Perkins (1989) offered them as two mechanisms, and real transfer probably often mixes both. Treat the distinction as a design lens, not a proven split in the mind.`,
          keyTerms: [
            {
              term: "Transfer of learning",
              definition: "Using what was learned in one situation to perform or learn in a different situation.",
            },
            {
              term: "Near transfer",
              definition: "Transfer to a situation closely resembling the learning situation.",
            },
            {
              term: "Far transfer",
              definition: "Transfer to a situation that differs substantially from the learning situation.",
            },
            {
              term: "High-road transfer",
              definition: "Deliberate transfer through mindful abstraction of a principle.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Retention, near transfer or far transfer?",
            prompt: "A first-aid course teaches adults how to treat a burn. Sort each piece of evidence by what it mainly shows.",
            categories: ["Retention", "Near transfer", "Far transfer"],
            items: [
              {
                text: "Repeating the exact burn scenario from the course and scoring the same steps",
                category: "Retention",
              },
              {
                text: "Answering the course quiz questions again a week later",
                category: "Retention",
              },
              {
                text: "Treating a written scenario about a scald from a kettle instead of a pan",
                category: "Near transfer",
              },
              {
                text: "Applying the same steps in a new role-play with a different trainer",
                category: "Near transfer",
              },
              {
                text: "Calmly managing a real chemical burn at work months later, with no prompt",
                category: "Far transfer",
              },
              {
                text: "Using the course's 'cool, cover, call' principle to plan first aid for a hiking club",
                category: "Far transfer",
              },
            ],
            explain: "Retention repeats what was practised. Near transfer changes a few surface details but keeps the format and setting. Far transfer changes several dimensions at once: the setting, the time, the type of injury and the presence of prompts.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A coding bootcamp reports that 95% of graduates pass its final exam, which uses problems similar to the weekly exercises. Its advert says the course \"builds problem-solving skills you will use in any job\".",
              prompt: "What is the most accurate description of what the exam result shows?",
              options: [
                "Far transfer, because graduates solved exam problems they had never seen before during the course",
                "No learning at all, because a pass rate on a course's own exam cannot measure skill",
                "Retention and near transfer within coding, since the exam problems resemble the weekly exercises",
                "High-road transfer, because programming requires abstract thinking that carries over to any job",
              ],
              answer: 2,
              feedback: [
                "New problems of the same type and format are near, not far, transfer. Nothing was tested outside coding.",
                "The exam does show learning; it just doesn't show the broad transfer the advert claims.",
                "Correct: exam items resembling the exercises measure retention and near transfer; the advert's claim needs different evidence.",
                "The road describes how transfer happens, and nothing here shows learners abstracting and applying a principle elsewhere.",
              ],
              explain: "The evidence and the claim are at different distances. Similar exam items support near transfer within coding; 'any job' is a far-transfer claim with no supporting data.",
            },
            {
              type: "single",
              prompt: "A chess coach wants pupils to recognise a tactical pattern instantly during fast games. Which approach best matches low-road transfer?",
              options: [
                "Asking pupils to write an essay comparing the pattern with military strategy, to deepen their understanding",
                "Extensive, varied practice with positions containing the pattern until spotting it is automatic",
                "One long session studying a single example position in depth, so the pattern is remembered precisely",
                "A lecture on the abstract principle behind the pattern, followed by a written summary of it",
              ],
              answer: 1,
              feedback: [
                "Mindful comparison across domains is high-road work, and it is unlikely to produce instant recognition in play.",
                "Correct: low-road transfer comes from extensive, varied practice that makes recognition automatic.",
                "One example gives no variation, so pupils may tie the pattern to that single position.",
                "Explaining the principle supports the high road, which is slower and deliberate.",
              ],
              explain: "Salomon and Perkins (1989) linked the low road to varied, extensive practice that makes a response automatic. Fast games leave no time for deliberate abstraction.",
            },
          ],
          takeaways: [
            "Transfer means using learning in a different situation; repeating practised items is retention.",
            "Near and far describe how different the new situation is, on a continuum.",
            "Low-road transfer comes from varied practice; high-road transfer comes from deliberate abstraction.",
          ],
        },
        {
          id: "a-taxonomy-of-transfer",
          title: "A taxonomy of transfer",
          objectives: [
            "Describe the context dimensions in Barnett and Ceci's (2002) taxonomy",
            "Use the taxonomy to judge how far a claimed transfer really is",
            "Explain why a single near/far label hides important differences between studies",
          ],
          body: `Two researchers both report "far transfer". One taught a reasoning strategy in a maths lesson and tested it the next day on a science worksheet in the same room. The other taught it at school and observed adults using it at work years later. Calling both "far" hides almost everything that matters. You need a finer instrument.

## Content and context

Barnett and Ceci (2002) proposed a taxonomy for describing transfer that separates two questions.

The **content** side asks *what* is being transferred. A specific procedure, such as a formula, is different from a general principle or a broad strategy, such as "check your assumptions". Claims about transferring broad strategies are usually much more ambitious than claims about transferring a specific procedure. This course keeps the content side simple: always name precisely what learners are supposed to carry over.

The **context** side asks *where and when* it is transferred, and here the taxonomy is more detailed. It lists six dimensions on which the learning and transfer situations can differ:

| Dimension | The question it asks |
|---|---|
| Knowledge domain | Is the transfer task in the same subject or a different one? |
| Physical context | Is it in the same place (the same classroom, lab or screen) or a different one? |
| Temporal context | How long after learning: minutes, days, months or years? |
| Functional context | Is the purpose the same (for example, academic) or different (for example, at work or at play)? |
| Social context | Is the learner working in the same way, for example alone or with others, as during learning? |
| Modality | Is the response in the same form, such as written, spoken or hands-on, as during learning? |

On each dimension, a transfer situation can sit close to or far from the learning situation. A study can be "far" on one dimension and "near" on all the others.

## Why this helps

The taxonomy turns a vague label into a profile. Instead of arguing whether a result counts as far transfer, you can say, for example: "different knowledge domain, but same room, next day, same academic purpose, same individual written format". That description lets you compare studies fairly and spot claims that outrun the evidence.

It also guards against a common trick of language. A study can honestly report "transfer to an untrained task" while that task is near on five of the six context dimensions. When a press release turns that into "improves everyday thinking", the profile shows the gap.

## Worked example

Imagine a fictional study. Year 8 pupils learn a "draw a bar model" strategy for word problems about fractions in their maths lessons. The next day, in the same classroom and with the same teacher, they solve written word problems about ratios in a science context. The researchers call this "far transfer to science".

You profile it using the taxonomy, with your own judgement of near or far on each dimension:

| Dimension | Learning situation | Test situation | Judgement |
|---|---|---|---|
| Knowledge domain | Maths, fractions | Science word problems using ratio | Moderately far |
| Physical context | Maths classroom | Same classroom | Near |
| Temporal context | Day 1 | Day 2 | Near |
| Functional context | Academic task | Academic task | Near |
| Social context | Individual work | Individual work | Near |
| Modality | Written | Written | Near |

The profile shows one moderately far dimension and five near ones. A fair summary would be: "transfer to a related problem type with a science cover story, tested the next day under the same conditions". That is a worthwhile finding, but it is not evidence that pupils will use bar models to plan a household budget next year.

## Real-world applications

- **Reading research:** Before you accept "far transfer", fill in the six rows. Most inflated claims are far on one dimension and near on the rest.
- **Workplace training:** A compliance course tested by an online quiz the same afternoon is near on time, place, purpose and modality. Transfer to the shop floor sits far on several of them.
- **Curriculum design:** A teacher can deliberately vary one or two dimensions in practice, such as a different setting or a spoken format, to prepare for later transfer.

## Common misconceptions

- **"Far transfer is one thing."** It is a profile across several dimensions. Two "far transfer" studies can be completely different.
- **"A different subject automatically makes it far."** Knowledge domain is only one dimension. If time, place, purpose and format stay the same, the overall distance can still be small.
- **"The taxonomy measures distance precisely."** It gives a structured description, not a numerical scale. Judgements of near or far on each row still need argument.

## How strong is the evidence?

- **Established**: Transfer claims differ along several separate dimensions, and describing them explicitly makes studies easier to compare. The taxonomy is widely used for this reason.
- **Contested**: Where exactly the line between "near" and "far" falls on each dimension. Barnett and Ceci (2002) offered a framework for description, not agreed cut-off points, so researchers still disagree about borderline cases.
- **Unsupported**: Treating any transfer to an "untrained task" as evidence of broad, real-world improvement. The profile usually shows that the untrained task sat close to training on most dimensions.`,
          keyTerms: [
            {
              term: "Context dimensions",
              definition: "The ways a transfer situation can differ from the learning situation: knowledge domain, physical, temporal, functional and social context, and modality.",
            },
            {
              term: "Functional context",
              definition: "The purpose a task serves, such as academic, work or everyday use.",
            },
            {
              term: "Transfer profile",
              definition: "A description of a transfer claim across each context dimension, rather than a single near or far label.",
            },
          ],
          exercise: {
            type: "match",
            title: "Name the dimension",
            prompt: "Each change describes one way a transfer test differs from the learning situation. Match it to the context dimension it varies.",
            pairs: [
              ["Learned in a history lesson, tested in a geography lesson", "Knowledge domain"],
              ["Learned in a computer lab, tested on a field trip", "Physical context"],
              ["Tested one year after the course instead of one day", "Temporal context"],
              ["Learned for an exam, used when choosing a phone contract", "Functional context"],
              ["Practised alone, used during a team meeting", "Social context"],
              ["Practised in writing, tested in a spoken interview", "Modality"],
            ],
            explain: "Each dimension isolates one kind of difference. Real transfer situations usually change several at once, which is why a profile is more informative than a single near or far label.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A company sells a memory game for tablets. Its study trained adults on the game for four weeks, then, in the same lab and on the same tablet, tested them on a different memory game. It reports 'transfer to untrained tasks'.",
              prompt: "Using the taxonomy, what is the most accurate description of this transfer?",
              options: [
                "Impossible to describe without knowing the effect size, because distance depends on how large the gain was",
                "Near on the physical, functional, social and modality dimensions, since only the task itself changed",
                "Far transfer, because the test game had not been trained and so measures a different ability",
                "Far on the temporal dimension, because training lasted four weeks before the test was given",
              ],
              answer: 1,
              feedback: [
                "You can profile the distance from the design alone. Effect size answers a different question.",
                "Correct: same lab, same device, same purpose and same solo format; only the task changed, and it was still a memory game.",
                "Being untrained does not make a task far. The profile shows it is close on most dimensions.",
                "The temporal dimension concerns the delay between learning and testing, not how long training lasted.",
              ],
              explain: "The taxonomy describes distance from the design. Here almost every dimension stays the same, so 'untrained task' does not justify a far-transfer claim.",
            },
            {
              type: "multi",
              prompt: "A trainer wants to change the transfer test for a negotiation workshop so that it sits farther from the training. Which changes increase the distance? Select all that apply.",
              options: [
                "Using a spoken negotiation rather than a written plan, when training used written plans",
                "Assessing a real conversation with a supplier rather than a role-play",
                "Using the same role-play script with the names changed",
                "Testing three months later rather than the same day",
                "Giving trainees more time to complete the same written plan",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct: switching from written to spoken changes the modality.",
                "Correct: a real supplier changes the functional and social context.",
                "Changing names alters a surface detail only. Every dimension stays near.",
                "Correct: a longer delay moves the temporal dimension farther away.",
                "Extra time changes the conditions of the same task, not its context. The test stays near on every dimension.",
              ],
              explain: "Distance increases when you change the time, purpose, setting, social arrangement or response form. Cosmetic changes to the same script, or more time on the same task, leave the test near.",
            },
          ],
          takeaways: [
            "Barnett and Ceci (2002) separate what is transferred (content) from where and when it is transferred (context).",
            "Six context dimensions turn a vague 'far transfer' label into a profile you can compare.",
            "Most inflated transfer claims are far on one dimension and near on the others.",
          ],
        },
        {
          id: "why-transfer-is-hard",
          title: "Why transfer is hard",
          objectives: [
            "Explain inert knowledge and why it is common",
            "Distinguish surface features from structural features of a problem",
            "Diagnose whether a transfer failure is a failure to notice, to retrieve or to apply",
          ],
          body: `A student can state Newton's third law perfectly in an exam. Asked why a rowing boat moves forward, they talk vaguely about "the oars pushing the water" and never mention the law. They know it. They just don't use it. This gap between having knowledge and using it is the central puzzle of transfer.

## Inert knowledge

**Inert knowledge** is knowledge you can recall when asked directly but do not use in situations where it would help. The term has a long history in education writing. It describes something every teacher has seen: pupils who can define a concept on a test but never think of it in a project, a discussion or a different subject.

Knowledge tends to be inert when it was learned in one narrow setting, in one form and for one purpose: answering questions in that unit. It becomes bound to its context. The cue that brings it to mind is "this is the Newton's laws worksheet", and that cue is missing from the rowing boat.

## Surface and structural features

Every problem has two kinds of features.

- **Surface features** are the concrete details: the objects, characters, wording, numbers and setting. A problem about trains and one about cyclists differ on the surface.
- **Structural features**, sometimes called deep features, are the relations that determine how it is solved. A train problem and a cyclist problem that both involve "distance equals speed times time" share their structure.

People, especially beginners, tend to notice surface features first. When they meet a new problem, what it *looks like* decides what it reminds them of. If the surface matches an earlier example, they may retrieve the right knowledge. If the surface differs, they often retrieve nothing, even when the structure is identical. Module 2 shows this pattern in the classic studies of analogy and expertise.

## Three places transfer can fail

It helps to separate three steps, as a working model rather than a proven theory:

1. **Noticing.** The learner must recognise that the new situation calls for something they know. Laboratory studies of analogy suggest noticing is often the bottleneck.
2. **Retrieving.** They must bring the relevant knowledge to mind.
3. **Applying.** They must map it onto the new situation and adapt it, because new situations never match exactly.

Each step suggests a different remedy. Noticing improves when learners have abstracted the structure. Retrieval improves with practice in recalling the idea. Application improves with varied practice in adapting it.

## Worked example

Imagine Tomás, who teaches a statistics module to psychology undergraduates. Students learn that comparing two group means requires attention to variability, using examples about reaction times. In a later research-methods project, a student compares exam scores from two tutorial groups by looking only at the means.

Tomás diagnoses the failure step by step.

1. **Can the student recall the principle when asked?** In a quick conversation the student explains correctly why variability matters. So the knowledge exists: it was inert, not absent.
2. **Why didn't they notice?** Every taught example concerned reaction times in experiments. Exam scores in tutorial groups look like a different topic. The surface differed and the structure went unrecognised.
3. **Redesign.** Next year Tomás teaches the principle with three examples that differ on the surface (reaction times, exam scores, plant growth) and asks students to state what they share. He also adds a project checklist question: "Are you comparing groups? What does the spread look like?"

The redesign targets noticing, the step where the failure happened.

## Real-world applications

- **Classroom:** A maths teacher mixes problem types with different cover stories, so pupils must identify the structure rather than relying on the chapter heading.
- **Workplace training:** A safety course shows the same hazard principle in an office, a warehouse and a vehicle, so staff recognise it wherever it appears.
- **Self-study:** After learning a concept, you write two examples from your own life that look different but share its structure.

## Common misconceptions

- **"If they know it, they'll use it."** Knowing and using are different. Inert knowledge is common even among strong students.
- **"Transfer fails because learners didn't understand."** Sometimes. Often the understanding is there but the cue to retrieve it is missing.
- **"Making examples more vivid and realistic guarantees transfer."** Rich surface detail can tie knowledge more tightly to one context. What matters is helping learners see the shared structure.

## How strong is the evidence?

- **Established**: Beginners rely heavily on surface features when deciding what a new problem resembles, so knowledge often fails to come to mind when the surface changes. Module 2 presents the classic evidence.
- **Established**: Learners frequently possess relevant knowledge without using it spontaneously, and a simple hint to use it can change performance a great deal.

The notice, retrieve and apply model is a useful simplification for diagnosis. Real transfer is less tidy, and the steps overlap.`,
          keyTerms: [
            {
              term: "Inert knowledge",
              definition: "Knowledge that can be recalled on request but is not used where it would help.",
            },
            {
              term: "Surface features",
              definition: "The concrete details of a problem that may not affect how it is solved.",
            },
            {
              term: "Structural features",
              definition: "The underlying relations that determine how a problem is solved.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Surface or structure?",
            prompt: "A word problem reads: 'A bakery sells 120 loaves on Monday and 150 on Tuesday. By what percentage did sales rise?' Sort each feature of the problem.",
            categories: ["Surface feature", "Structural feature"],
            items: [
              {
                text: "It is about a bakery",
                category: "Surface feature",
              },
              {
                text: "The items sold are loaves",
                category: "Surface feature",
              },
              {
                text: "The days are Monday and Tuesday",
                category: "Surface feature",
              },
              {
                text: "The change is compared with the original amount",
                category: "Structural feature",
              },
              {
                text: "Percentage change = (new − old) ÷ old × 100",
                category: "Structural feature",
              },
              {
                text: "One amount is measured relative to another, reference amount",
                category: "Structural feature",
              },
            ],
            explain: "You could change the bakery, the loaves and the days without changing how the problem is solved. The relation between an old and a new amount, and the formula that follows, is the structure. Learners who notice the structure can recognise the same problem in sports results, prices or populations.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Pupils learned to calculate area using carpet-fitting problems. Asked in a design-technology lesson how much paint a wall needs, most say they have 'never done anything like this'. When the teacher says 'think about the carpet problems', most solve it.",
              prompt: "Where did transfer break down?",
              options: [
                "Retrieving: they had forgotten how to calculate area since the carpet lessons and could not recall the method",
                "Noticing: they had the knowledge but did not see that the paint problem shared its structure",
                "Applying: they recognised the link but could not adapt the area method from floors to vertical walls",
                "Learning: they never understood area in the first place and had only memorised the carpet procedure",
              ],
              answer: 1,
              feedback: [
                "If they had forgotten, a hint pointing to the carpet problems would not have been enough.",
                "Correct: the hint worked immediately, so the knowledge existed; the different surface stopped them noticing it applied.",
                "Once prompted they solved it, so applying the method to walls was not the main barrier.",
                "Success after a simple hint shows the understanding was there.",
              ],
              explain: "When a hint alone unlocks performance, the knowledge was inert. The failure was in noticing that a different-looking problem had the same structure.",
            },
            {
              type: "single",
              prompt: "Which teaching change is most likely to reduce inert knowledge of a statistical principle?",
              options: [
                "Testing it only with items in the textbook's wording, so learners are never confused by phrasing",
                "Using varied examples and asking what they share, so learners recognise it in new settings",
                "Using one highly detailed, memorable example that learners can easily picture",
                "Drilling the definition until learners can recite it word for word whenever asked",
              ],
              answer: 1,
              feedback: [
                "Textbook-worded items keep the cue the same, so they don't train recognition in new contexts.",
                "Correct: varied surfaces with an explicit focus on shared structure help learners recognise the principle in new contexts.",
                "One vivid example can tie the principle to that single context.",
                "Reciting the definition builds recall on request, which inert knowledge already has.",
              ],
              explain: "Inert knowledge is tied to one context. Varying the surface while drawing attention to the structure gives learners more ways to recognise when the knowledge applies.",
            },
          ],
          takeaways: [
            "Inert knowledge is known but not used; it is common and often tied to the context of learning.",
            "Beginners judge similarity by surface features, so knowledge fails to come to mind when the surface changes.",
            "Diagnose transfer failures as failures to notice, retrieve or apply, and target the right step.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A school introduces a thinking-skills programme. Pupils practise sorting puzzles for ten weeks. At the end they take a sorting-puzzle test with new puzzles, in the same room, in the same format. The head teacher announces that 'thinking skills have improved across the curriculum'.",
            prompt: "Which statement best judges this claim?",
            options: [
              "Nothing can be concluded, because sorting puzzles are not real learning and so any gain on them is meaningless",
              "The claim is justified, because the puzzles on the final test were new ones the pupils had never practised",
              "The claim is justified, because ten weeks is long enough for a general thinking skill to develop and spread",
              "It shows near transfer to similar puzzles; a curriculum-wide claim needs tests in other subjects, settings and formats",
            ],
            answer: 3,
            feedback: [
              "Improvement on the puzzles is real learning; it just doesn't support the broader claim.",
              "New items are the minimum for any transfer claim. They don't make the transfer far.",
              "Programme length says nothing about how far the learning carried over.",
              "Correct: new items of the same type, place and format sit near on every dimension except the specific items.",
            ],
            explain: "The evidence and the claim sit at very different distances. Profiling the test shows it is near on almost every dimension.",
          },
          {
            type: "single",
            prompt: "Which situation is the clearest example of high-road transfer?",
            options: [
              "A cyclist rides a friend's unfamiliar bike smoothly on the first try without thinking about it",
              "A project manager deliberately applies the 'critical path' idea from a course to planning a family wedding",
              "A touch typist adapts instantly to an unfamiliar laptop keyboard after years of daily typing",
              "A pupil answers the same quiz question correctly a week later, without looking at their notes",
            ],
            answer: 1,
            feedback: [
              "Effortless adaptation of a well-practised skill is low-road transfer.",
              "Correct: the manager consciously abstracts a principle and looks for a new place to apply it.",
              "Automatic adaptation after extensive practice is low-road transfer.",
              "Answering the same question again is retention, not transfer.",
            ],
            explain: "High-road transfer, in Salomon and Perkins's (1989) terms, is deliberate and mindful: the learner abstracts a principle and seeks applications.",
          },
          {
            type: "multi",
            prompt: "Which are context dimensions in Barnett and Ceci's (2002) taxonomy? Select all that apply.",
            options: [
              "Learner motivation",
              "Temporal context",
              "Modality",
              "Functional context",
              "Social context",
              "Task difficulty",
            ],
            answers: [1, 2, 3, 4],
            feedback: [
              "Motivation matters for learning, but it is not one of the taxonomy's context dimensions.",
              "Correct: how long after learning the transfer happens.",
              "Correct: the form of the response, such as written or spoken.",
              "Correct: the purpose the task serves, such as academic or everyday.",
              "Correct: whether the learner works alone or with others, as during learning.",
              "Difficulty describes how demanding the task is, not the context it is tested in, so it is not one of the six context dimensions.",
            ],
            explain: "The six context dimensions are knowledge domain, physical, temporal, functional and social context, and modality. They describe the situation, not the learner or how hard the task is.",
          },
          {
            type: "order",
            prompt: "Put these test situations in order from nearest to farthest from a lesson in which pupils practised converting units on a worksheet in class.",
            items: [
              "The same worksheet questions the next day",
              "New conversion questions on a similar worksheet the next day",
              "Conversion questions in a science practical the following week",
              "Converting a recipe's units at home, unprompted, months later",
            ],
            explain: "Distance grows as more dimensions change. The same questions are retention; new similar items are near transfer; a science practical changes domain, setting and modality; the recipe months later changes almost everything, including the need to notice unprompted.",
          },
          {
            type: "fill",
            prompt: "Knowledge that learners can recall when asked but do not use in situations where it would help is called ____ knowledge.",
            accept: ["inert"],
            explain: "Inert knowledge is available on request but stays unused, often because it is tied to the context where it was learned.",
          },
          {
            type: "short",
            prompt: "A colleague says: 'Our pupils clearly understand ratio, because they ace the unit test. If they don't use it in science, that's the science teacher's problem.' Explain, using ideas from this module, why the test result does not settle the question.",
            modelAnswer: "A unit test made of items like the practice questions shows retention or near transfer. Using ratio in science is farther transfer: different domain, setting and purpose, with no cue that ratio is needed. Pupils may have the knowledge but leave it inert, because they judge new problems by surface features and don't notice the shared structure. Evidence of transfer to science needs a test in that context, and teaching can help by varying contexts and making the structure explicit.",
            keyPoints: [
              "A practice-like test measures retention or near transfer, not far transfer",
              "Science use differs on several context dimensions",
              "Knowledge can be present but inert, because learners don't notice the shared structure",
              "Transfer needs its own evidence and can be supported by teaching",
            ],
          },
        ],
      },
    },
    {
      id: "classic-transfer-research",
      title: "Classic research",
      summary: "Analogical problem solving, the long debate from formal discipline to brain training, and how expertise changes what people see in a problem.",
      lessons: [
        {
          id: "analogical-transfer",
          title: "Analogical transfer: the radiation problem",
          objectives: [
            "Describe the design and main findings of Gick and Holyoak's (1980, 1983) studies of analogical transfer",
            "Explain why a hint to use a known analogy changes performance so much",
            "Evaluate what these laboratory findings do and do not imply for teaching",
          ],
          body: `Some of the most cited evidence about transfer comes from a puzzle about a tumour and a story about a fortress. The studies are old, small in scale and set in laboratories, yet their pattern has been found again and again. They show, in miniature, why people so often fail to use what they know.

## The radiation problem

In the "radiation problem", a doctor faces a patient with an inoperable stomach tumour. A type of ray can destroy the tumour, but at the strength needed it also destroys the healthy tissue it passes through. At a lower strength it harms nothing, but it also fails to affect the tumour. How can the doctor destroy the tumour without harming the patient?

The solution most people find hard is to aim several weak rays at the tumour from different directions, so that they converge. Each ray alone is harmless, but where they meet, their combined strength destroys the tumour.

## What Gick and Holyoak did

Gick and Holyoak (1980) gave participants a story to read before the problem. In the story, a general must capture a fortress. Many roads lead to it, but each is mined so that a large force would set off the mines. The general splits his army into small groups, sends them down different roads, and has them converge on the fortress at the same moment.

The story and the problem share their structure (a large force is needed, but it cannot travel along a single route; split it and converge) while differing completely on the surface (armies and fortresses versus rays and tumours).

The striking finding was that **few people spontaneously used the story** to solve the problem, even though they had just read it. When they were **given a hint to use the story, many more solved it**. The knowledge was available. People simply didn't notice that it applied.

## Schema induction

In a follow-up, Gick and Holyoak (1983) asked whether people could be helped to notice. Participants who **compared two analogous stories**, each with the same convergence structure, were more likely to form an abstract idea of the solution, a **schema**, and then more likely to transfer it to the radiation problem. Reading a single story was not enough. Comparison made the shared structure visible.

## Interpreting the evidence

Two interpretations are worth separating.

- **The cautious reading:** Spontaneous analogical transfer across very different surfaces is hard, and comparing examples helps. This is well supported by these and later studies.
- **The overreaching reading:** "Transfer never happens without a hint." The studies used short sessions, unfamiliar materials and adults with no expertise in the domain. In real life, people with deep knowledge often do notice analogies. The laboratory set-up is a stress test, not a full picture.

## Worked example

Imagine Priya, a secondary chemistry teacher, introducing the idea of a limiting factor: the reactant that runs out first decides how much product you get. She plans to use one analogy, a sandwich shop that runs out of bread. Applying the findings, she redesigns.

1. **One source is weak.** A single story is unlikely to transfer spontaneously. She adds a second analogy with a different surface: a car factory with plenty of engines but few wheels.
2. **Make comparison explicit.** She asks pupils, in pairs: "What do the sandwich shop and the factory have in common? Write one sentence that would be true of both."
3. **Bridge to the target.** Only then does she present a reaction with given amounts of two reactants, and asks: "Which of our two stories is this like, and why?"
4. **Check without a hint later.** In the next lesson's starter, she gives a new reaction with no mention of the stories, to see whether pupils notice the structure unprompted.

## Real-world applications

- **Classroom:** Teach a new principle with two contrasting analogies and ask learners to state what they share before applying it.
- **Workplace training:** Present two incident reports from different departments that share a root cause, and ask staff to name the cause before discussing a third case.
- **Self-study:** When a textbook gives one worked example, find or invent a second with a different surface, and write down what the two share.

## Common misconceptions

- **"A good analogy explains itself."** Even an apt analogy often goes unused unless learners are prompted to map it onto the target.
- **"The studies show that people can't reason by analogy."** People reason by analogy constantly, especially when they have a hint or relevant expertise. The studies show that *noticing* a distant analogy is the bottleneck.
- **"More vivid stories transfer better."** What helped was comparing structures, not making one story more memorable.

## How strong is the evidence?

- **Established**: Spontaneous transfer from one analogous story to a problem with a different surface is often low, and a hint to use the story raises it substantially (Gick & Holyoak, 1980). The pattern has been widely discussed and built upon.
- **Established**: Comparing two analogous examples supports forming an abstract schema and improves transfer, compared with a single example (Gick & Holyoak, 1983). Module 3 shows related evidence from Gentner and colleagues.
- **Contested**: How far these laboratory findings describe everyday reasoning, where people have more time, more knowledge and more reasons to look for connections.`,
          keyTerms: [
            {
              term: "Source analogue",
              definition: "The known story or problem from which a solution might be transferred.",
            },
            {
              term: "Target problem",
              definition: "The new problem to which a known solution might be applied.",
            },
            {
              term: "Schema",
              definition: "An abstract representation of the structure shared by a class of situations.",
            },
          ],
          exercise: {
            type: "order",
            title: "The steps of analogical transfer",
            prompt: "Put the steps a solver must go through to use the fortress story to solve the radiation problem in order.",
            items: [
              "Read and understand the fortress story",
              "Recognise that the radiation problem resembles the story",
              "Map the elements: army to rays, fortress to tumour, mined roads to healthy tissue",
              "Adapt the solution: send several weak rays from different directions to converge",
              "Check that the converging rays destroy the tumour without harming the tissue",
            ],
            explain: "The studies suggest the second step, recognising that the story applies, is where most people stop. Once prompted, most can map and adapt the solution. That is why hints and comparison of examples made such a difference.",
          },
          check: [
            {
              type: "scenario",
              scenario: "In a replication run as a class demonstration, students are randomly assigned to two groups. Both read the fortress story, do an unrelated puzzle, then attempt the radiation problem. Few in the first group solve it. The second group is told 'the story you read earlier may help'. Many more solve it.",
              prompt: "What is the best interpretation of the difference between the groups?",
              options: [
                "Both groups could use the story, but only the hinted group noticed that it applied",
                "The hinted group were cleverer on average, so they were more likely to solve it",
                "The radiation problem is too hard to solve without a hint, so the story played no part",
                "The unrelated puzzle erased the story from memory in the first group but not the second",
              ],
              answer: 0,
              feedback: [
                "Correct: the hint changed noticing, not knowledge. This mirrors the original findings.",
                "With random assignment, the hint is the only systematic difference between the groups.",
                "The hint worked by pointing to the story, so the story clearly played a part.",
                "If the story were lost, a hint alone would not help so much.",
              ],
              explain: "The groups differed only in the hint. A large gain from a hint shows the knowledge was there but inert, which is the core message of Gick and Holyoak (1980).",
            },
            {
              type: "single",
              prompt: "Which design best applies Gick and Holyoak's (1983) finding to teaching a new principle?",
              options: [
                "Give the abstract principle only, with no examples, so learners are not distracted by surface details",
                "Give two examples with the same surface so learners are not confused by irrelevant differences",
                "Give two examples with different surfaces and ask learners what they have in common",
                "Give one very detailed example and ask learners to memorise it until they can retell it",
              ],
              answer: 2,
              feedback: [
                "The finding was about inducing a schema from examples; a principle stated alone was not what was tested here.",
                "Identical surfaces hide which features are structural, so comparison reveals less.",
                "Correct: comparing two analogues with different surfaces helps learners abstract a schema.",
                "A single example, however detailed, supported less transfer than comparing two.",
              ],
              explain: "Schema induction depends on comparing cases that share a structure but differ on the surface, so the common structure stands out.",
            },
          ],
          takeaways: [
            "Few people spontaneously used an analogous story to solve the radiation problem, but many did when hinted (Gick & Holyoak, 1980).",
            "Comparing two analogues promoted an abstract schema and better transfer (Gick & Holyoak, 1983).",
            "Noticing that knowledge applies is usually the bottleneck, not the ability to use it.",
          ],
        },
        {
          id: "formal-discipline-and-brain-training",
          title: "Formal discipline, identical elements and brain training",
          objectives: [
            "Describe the historical doctrine of formal discipline and the identical-elements challenge to it",
            "Summarise what reviews of brain training, chess, music and video-game training conclude about far transfer",
            "Evaluate a commercial far-transfer claim against this evidence",
          ],
          body: `For centuries, schools justified Latin and geometry by saying they "trained the mind". Today, apps make a similar promise about memory games. The idea is the same: exercise a general mental faculty on one task and it will be stronger for everything else. It is one of the oldest claims in education, and one of the most tested.

## Formal discipline

The doctrine of **formal discipline** held that the mind is made of general faculties, such as memory, reasoning and attention, which can be strengthened like muscles. Hard subjects were valued less for their content than for the exercise they gave these faculties. A pupil who struggled through Latin grammar would, it was argued, reason better in law, science or business.

## Identical elements

In the early twentieth century, psychologists began to test this idea directly. Work associated with Edward Thorndike suggested that practice on one task improved another only to the extent that the two shared specific features, an idea known as **identical elements**. Practice on one narrow judgement task, for example, tended to help most on tasks that closely resembled it. On this view there is no general "mind muscle", only specific skills that overlap more or less.

Later researchers argued that identical elements was too narrow, because people can transfer shared principles, not just shared surface elements. But the core challenge to formal discipline stuck: general improvement has to be demonstrated, not assumed.

## The modern version: brain training

The same question returned with commercial brain-training games, working-memory training, and claims that chess or music lessons raise general intelligence or school achievement. Three reviews are central.

- **Simons et al. (2016)** reviewed the evidence on brain-training programmes. They found that training improves performance on the **trained tasks**, gives **less evidence for near transfer** to similar tasks, and **little evidence for far transfer** to everyday cognition.
- **Sala and Gobet (2017)** examined chess, music and working-memory training. Once **study quality** was taken into account, they found little evidence that these trainings transfer to general cognitive or academic abilities.
- **Sala, Tatlidil and Gobet (2018)**, in a meta-analysis whose title states its conclusion, reported that video-game training does not enhance cognitive ability. For action video games, Bediou et al. (2018) disagreed: intervention studies showed a modest benefit, mainly for attention and spatial skills, though publication bias inflated published effects. This disagreement is live.

The repeated pattern is a gradient: strong gains on the trained task, smaller gains on close variants, and little or nothing at a distance, especially in the better-designed studies.

## Competing interpretations

Not everyone reads this evidence the same way. Some researchers argue that particular training regimes, populations or outcome measures might still show far transfer, and that averaging across very different programmes can hide genuine effects. Others reply that better-designed studies tend to show smaller effects, which is what you would expect if early positive findings came from expectations, motivation or practice with test-like tasks. As a reader, you should notice that the burden of proof lies with the far-transfer claim, and that it has not yet been met for these programmes.

## Worked example

Imagine an advert for a fictional app, "NeuroBoost": "Ten minutes a day sharpens your memory, focus and grades. Proven in clinical studies." A parent asks Leo, a school's learning lead, whether to buy it. Leo works through it.

1. **What is the trained task?** Short memory and attention games on a phone.
2. **What are the claimed outcomes?** Memory, focus and grades: far on domain, function and setting.
3. **What does the review evidence say about such claims?** Gains on the games themselves are expected; far transfer to everyday cognition and school results is poorly supported (Simons et al., 2016).
4. **What would convince him?** An independent randomised trial with an active control group, testing school outcomes after a delay. "Proven in clinical studies" without that detail is not enough.
5. **Advice:** If the child enjoys the games, fine; but don't expect better grades. Time spent on retrieval practice in actual school subjects has much better support.

## Common misconceptions

- **"Getting better at the game means my brain is better."** Improvement on a trained task is expected and tells you little about other tasks.
- **"Latin and chess build general reasoning."** This is the formal-discipline claim, and the modern evidence does not support it for chess.
- **"No far transfer means the training is useless."** The skills can be valuable in themselves. The point is only about what else they improve.

## How strong is the evidence?

- **Established**: Brain-training improves performance on the trained tasks, with weaker evidence for near transfer (Simons et al., 2016).
- **Unsupported**: Claims that brain-training games, chess or music produce broad improvements in general cognitive ability or academic achievement. Reviews that take study quality into account find little evidence for them (Sala & Gobet, 2017; Simons et al., 2016).
- **Contested**: Whether action video games improve specific skills such as attention and spatial cognition. Bediou et al. (2018) reported positive effects; Sala, Tatlidil and Gobet (2018) found no evidence that video-game training enhances cognitive ability.
- **Contested**: Whether any specific training regime or population might show modest far transfer. The debate continues, but current reviews put the burden of proof firmly on the claimant.`,
          keyTerms: [
            {
              term: "Formal discipline",
              definition: "The historical doctrine that demanding subjects train general mental faculties.",
            },
            {
              term: "Identical elements",
              definition: "The view that transfer depends on specific elements shared by two tasks.",
            },
            {
              term: "Active control group",
              definition: "A comparison group that does an engaging alternative activity, so that expectations and effort are matched.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Label the claim",
            prompt: "Classify each claim using the evidence discussed in this lesson.",
            categories: ["Established", "Contested", "Unsupported"],
            items: [
              {
                text: "Practising a memory game makes you better at that memory game",
                category: "Established",
              },
              {
                text: "Chess lessons raise children's general intelligence",
                category: "Unsupported",
              },
              {
                text: "Commercial brain-training games raise general intelligence and school grades",
                category: "Unsupported",
              },
              {
                text: "Some specific training regimes may show modest transfer in some populations",
                category: "Contested",
              },
              {
                text: "Brain-training gains shrink as tests become less similar to the trained tasks",
                category: "Established",
              },
              {
                text: "Studying Latin strengthens a general reasoning faculty",
                category: "Unsupported",
              },
            ],
            explain: "Trained-task gains and their shrinking with distance are well documented. Broad claims about chess, brain training or Latin improving general ability lack good support. Whether narrower effects exist for particular programmes remains debated.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A working-memory training study reports large gains on an untrained memory test for the trained group, compared with a control group that did nothing. A second study by different researchers uses a control group that plays engaging quiz games and finds a much smaller difference.",
              prompt: "Which explanation fits the reviews discussed in this lesson best?",
              options: [
                "A do-nothing control lets expectation and engagement inflate the gain, so the active control gave a fairer test",
                "The difference shows that the second study was badly run, since a well-run replication should reproduce the effect",
                "Working-memory training only works when run by the original researchers, who know how to deliver it properly",
                "The quiz games also trained working memory, so the second study proves far transfer from both kinds of activity",
              ],
              answer: 0,
              feedback: [
                "Correct: a do-nothing control lets motivation, expectation and test practice inflate the apparent effect; an active control helps remove them.",
                "Nothing suggests poor conduct; a stronger control group is a better design.",
                "Researcher loyalty may matter, but the design difference is a clearer, testable explanation.",
                "That would make the comparison uninformative, not prove far transfer.",
              ],
              explain: "Weak control groups are a recurring concern in this literature, and Sala and Gobet (2017) found little evidence of far transfer once study quality was taken into account. When the comparison is better matched, apparent effects tend to shrink.",
            },
            {
              type: "single",
              prompt: "What was the central challenge that the identical-elements view posed to formal discipline?",
              options: [
                "Latin was too difficult for most pupils to learn well enough to gain any of its mental benefits",
                "Geometry transfers to other subjects because it trains logical reasoning, but Latin does not",
                "Faculties of the mind can be trained only in childhood, so adult study brings no general benefit",
                "Improvement on one task carried over only as far as tasks shared specific elements, not to a general faculty",
              ],
              answer: 3,
              feedback: [
                "Difficulty was not the point; formal discipline actually valued difficulty.",
                "The challenge applied to all subjects claimed to train general faculties.",
                "The challenge was about specificity, not age.",
                "Correct: transfer depended on shared elements, which undermined the idea of a general mental muscle.",
              ],
              explain: "The identical-elements view replaced 'general faculties' with 'specific overlapping skills', so general improvement became something to demonstrate, not assume.",
            },
          ],
          takeaways: [
            "Formal discipline claimed that hard subjects train general faculties; the identical-elements view challenged it.",
            "Reviews find brain training improves trained tasks, with little far transfer (Simons et al., 2016).",
            "Accounting for study quality, chess, music and working-memory training show little far transfer (Sala & Gobet, 2017); for action video games the meta-analyses disagree.",
          ],
        },
        {
          id: "expertise-and-deep-features",
          title: "Expertise and deep features",
          objectives: [
            "Describe the card-sorting method and findings of Chi, Feltovich and Glaser (1981)",
            "Explain why expertise supports transfer within a domain but not automatically beyond it",
            "Design a problem-sorting task to diagnose whether learners see surface or deep features",
          ],
          body: `Show a novice and an expert the same set of problems, and ask them to sort the problems into groups that "go together". What they produce tells you a great deal about what they see, and therefore about what they are likely to transfer.

## The card-sorting study

Chi, Feltovich and Glaser (1981) gave physics problems, each on a card, to physics novices and to physics experts. Participants sorted the problems into groups that would be solved in a similar way, and explained their groupings.

The contrast was clear. **Novices grouped problems by surface features**, such as the objects and set-ups the problems described. **Experts grouped problems by underlying principles**, such as the physical law needed to solve them. To picture it: a novice might put every problem that mentions a ramp in one pile, while an expert puts together problems that can be solved by the same conservation principle, whatever objects they contain.

## Why this matters for transfer

This finding links directly to module 1. If a learner's knowledge is organised around surface features, a new problem with unfamiliar objects will not remind them of the right principle. If their knowledge is organised around principles, they can recognise a principle even when it appears in a new form. Experts transfer within their domain partly because they *see* problems differently.

Two cautions follow.

- **Expertise is mostly domain-specific.** A physicist's deep representation of physics problems does not make them see the deep structure of a legal case or a chess position. Organising knowledge around principles happens one domain at a time, through extensive experience.
- **Seeing deep features is an outcome, not a shortcut.** You can't simply tell novices to "look for principles". They need enough knowledge of the principles to recognise them. Teaching can, however, make structure more visible, for example through comparison and varied examples.

## A diagnostic you can use

The card-sort method is a practical classroom tool. Give learners eight to twelve problems that cross surface and structure: some share a cover story but need different principles, and others look different but need the same principle. Ask them to sort the problems and name each group. Groups named after objects or topics ("the ones about cars") suggest a surface-level organisation. Groups named after principles ("the ones where something is conserved") suggest deeper understanding.

## Worked example

Imagine Kemi, a business-studies lecturer, who wants to know whether her students see the structure of financial problems. She writes eight short problems in a two-by-two design:

| | Cover story: a café | Cover story: a software firm |
|---|---|---|
| Principle: break-even | 2 problems | 2 problems |
| Principle: opportunity cost | 2 problems | 2 problems |

She asks thirty students to sort the problems into groups that "would be solved the same way" and to name each group.

1. **Scoring.** A group containing a single cell (say, only café break-even problems) can't tell her which feature the student used, so she scores two things: groups that span cells, either the same principle across both cover stories or the same cover story across both principles, and the names students give their groups ("the café ones" versus "break-even problems").
2. **Result.** Most students sort by cover story ("the café ones", "the tech ones"). A few sort by principle.
3. **Interpretation.** Most students currently organise their knowledge around contexts, so they are unlikely to recognise break-even reasoning in an unfamiliar industry.
4. **Action.** She starts each new topic by presenting two problems from different industries side by side and asking what they share. She repeats the sort at the end of term, using new problems, to see whether the pattern shifts.

## Real-world applications

- **Classroom:** A maths teacher uses a quick card sort at the start of a revision unit to see whether pupils recognise problem types across different cover stories.
- **Professional education:** A medical educator asks trainees to group case descriptions, checking whether they group by underlying mechanism or by the presenting complaint.
- **Workplace training:** An IT support lead asks new staff to sort past tickets by root cause, revealing whether they still group by the software product involved.

## Common misconceptions

- **"Experts are just faster novices."** The study suggests experts represent problems differently, not just more quickly.
- **"Expertise in one field makes you a better thinker everywhere."** Expert representations are tied to their domain. A strong physicist can be a novice in economics.
- **"Telling novices about deep features is enough."** Recognising a principle requires knowing it well. Instruction helps, but the shift usually comes with practice across varied examples.

## How strong is the evidence?

- **Established**: In physics, novices grouped problems by surface features and experts by underlying principles (Chi, Feltovich & Glaser, 1981). Sorting tasks are now widely used to study how knowledge is organised.
- **Established**: Expertise supports recognising structure and transferring within a domain. It is built through extensive domain experience.
- **Contested**: How quickly and by what means novices can be moved towards principle-based organisation. Comparison and varied practice are promising (see modules 3 and 4), but how much they speed up this shift is still debated.
- **Unsupported**: The idea that expertise in one domain produces general expert-like thinking in unrelated domains.`,
          keyTerms: [
            {
              term: "Card sort",
              definition: "A task in which participants group problems or items, revealing how they organise their knowledge.",
            },
            {
              term: "Problem representation",
              definition: "How a person mentally describes a problem, for example by its objects or by its principles.",
            },
            {
              term: "Domain-specific expertise",
              definition: "Advanced knowledge and skill that is organised around one field and does not automatically extend to others.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Design a card sort for your subject",
            prompt: "Choose a topic you teach or are learning. Design a card-sort task of 8 problems in a 2 × 2 layout (two principles × two cover stories). Write one example problem for each cell, then describe how you would score the sorts and what you would do with the results.",
            guidance: `A strong answer:

- Names two principles that a learner could confuse, and two cover stories that are genuinely different on the surface.
- Gives a problem for each cell that really requires that cell's principle, and checks that no problem can be solved by the other principle.
- Explains a scoring rule that can tell the two patterns apart, such as counting groups that span cells (one principle across both cover stories, or one cover story across both principles), or coding the names learners give their groups.
- Says what each pattern would mean for transfer, and plans a teaching response, such as side-by-side comparison of problems from different cover stories.
- Plans a re-sort later with new problems, rather than the same cards, so improvement is not just memory of the first sort.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "In a card sort of eight economics problems, a student makes two groups: 'problems about farms' and 'problems about factories'. Each group mixes supply-and-demand problems with elasticity problems.",
              prompt: "What does this most likely tell you about the student's transfer prospects?",
              options: [
                "They have no knowledge of economics, because their groups ignore the economic content entirely",
                "They will transfer well, because farms and factories between them cover most of the economy they will meet",
                "They are an expert, because they found a consistent grouping that covers every problem in the set",
                "They group problems by surface context, so they may miss supply-and-demand reasoning in an unfamiliar industry",
              ],
              answer: 3,
              feedback: [
                "The sort shows how knowledge is organised, not whether any exists.",
                "Covering many contexts is not the same as seeing the principle that cuts across them.",
                "Experts sorted by principle. A consistent grouping by context is the novice pattern.",
                "Correct: grouping by context, not principle, mirrors the novice pattern in Chi, Feltovich and Glaser (1981).",
              ],
              explain: "A context-based sort suggests the learner's knowledge is cued by surface features, which predicts poor transfer to new contexts.",
            },
            {
              type: "single",
              prompt: "A hospital wants senior nurses to 'think like experts' in hospital finance meetings. What does the expertise research suggest?",
              options: [
                "Expertise prevents learning in new domains, because experts rely on habits formed in their own field",
                "Expertise is a general trait, so the nurses who are the best clinicians will also be the best at hospital finance",
                "Senior nurses will automatically see the deep structure of financial problems, just as they do with clinical ones",
                "Clinical expertise is domain-specific; nurses need finance knowledge before its deep features become visible",
              ],
              answer: 3,
              feedback: [
                "Expertise doesn't block new learning; it just doesn't transfer automatically.",
                "The evidence points to domain-specific organisation, not a general expert trait.",
                "Seeing deep structure depends on knowing the domain's principles, which clinical training does not provide for finance.",
                "Correct: expert representations are domain-specific and are built through experience in that domain.",
              ],
              explain: "The novice and expert differences were within physics. Expertise in one field does not provide the principle-based representations needed in another.",
            },
          ],
          takeaways: [
            "Novices sorted physics problems by surface features; experts sorted by underlying principles (Chi, Feltovich & Glaser, 1981).",
            "Principle-based organisation supports transfer within a domain but does not carry over to unrelated domains.",
            "A card sort that crosses principles with cover stories is a practical diagnostic of how learners see problems.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A trainer tells a group of new managers a story about a ship's captain who avoided a mutiny by sharing decisions with the crew. Later the same day, the managers discuss a case about a team resisting a new rota. Almost nobody mentions the captain's story until the trainer asks, 'Does this remind you of anything?'",
            prompt: "Which classic finding does this most closely mirror?",
            options: [
              "Transfer of training depends on support in the work environment (Baldwin & Ford, 1988)",
              "A known analogy often goes unused until a hint points to it (Gick & Holyoak, 1980)",
              "Experts sort problems by principle and novices by surface (Chi, Feltovich & Glaser, 1981)",
              "Brain training improves trained tasks but rarely distant ones (Simons et al., 2016)",
            ],
            answer: 1,
            feedback: [
              "This is about noticing an analogy within the session, not using training back at work.",
              "Correct: the analogy was available but went unused until a hint, just as in the radiation-problem studies.",
              "That finding concerns how problems are categorised, not the effect of a hint.",
              "This scenario involves analogy, not repeated training on a task.",
            ],
            explain: "Surface differences between the story and the case stopped people noticing the shared structure. A hint unlocked it, which is the core pattern in Gick and Holyoak (1980).",
          },
          {
            type: "single",
            prompt: "In Gick and Holyoak (1983), what helped people form an abstract schema that transferred to the radiation problem?",
            options: [
              "Comparing two analogous stories with the same solution structure",
              "Reading a single story several times until its solution was memorised",
              "Being told the answer to the radiation problem in advance",
              "Solving many unrelated puzzles first to warm up general reasoning",
            ],
            answer: 0,
            feedback: [
              "Correct: comparison of two analogues promoted the schema and improved transfer.",
              "Repetition of one story doesn't reveal which features are structural.",
              "That would be retention of an answer, not schema induction.",
              "Unrelated practice doesn't build the relevant schema.",
            ],
            explain: "Comparing two cases that share structure but differ on the surface makes the common structure stand out, so it can be abstracted and applied.",
          },
          {
            type: "multi",
            prompt: "Which conclusions are consistent with the reviews of brain training, chess, music and video-game training discussed in this module? Select all that apply.",
            options: [
              "Training reliably improves performance on the trained task",
              "Chess lessons are a proven way to raise pupils' mathematics grades across the school years",
              "Evidence for transfer weakens as test tasks become less similar to training",
              "Accounting for study quality leaves little evidence of far transfer to general cognitive or academic abilities",
              "Action video-game training raises pupils' grades across their school subjects",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: trained-task gains are the most consistent finding.",
              "This is a far-transfer claim that the reviews do not support.",
              "Correct: the gradient from trained to near to far is a repeated pattern.",
              "Correct: this was Sala and Gobet's (2017) conclusion for chess, music and working-memory training.",
              "This is a far-transfer claim to academic achievement. Even Bediou et al. (2018) reported benefits only for specific skills such as attention and spatial cognition.",
            ],
            explain: "Simons et al. (2016) and Sala and Gobet (2017) describe strong trained-task gains, weaker near transfer and little far transfer once study quality is considered. For action video games, the meta-analyses disagree.",
          },
          {
            type: "order",
            prompt: "Put these ideas in historical order, earliest first.",
            items: [
              "Formal discipline: hard subjects such as Latin train general mental faculties",
              "Identical elements: transfer depends on specific shared features of tasks",
              "Commercial brain-training games promise general cognitive improvement",
              "Reviews of brain training conclude that far transfer is poorly supported",
            ],
            explain: "Formal discipline came first. The identical-elements view challenged it in the early twentieth century. The same promise returned with commercial brain training, and reviews such as Simons et al. (2016) then assessed it.",
          },
          {
            type: "scenario",
            scenario: "A teacher gives pupils ten algebra word problems to sort. One pupil makes groups called 'shopping problems', 'travel problems' and 'age problems'. Another makes 'problems where two rates are combined' and 'problems where a total is shared in a ratio'.",
            prompt: "What is the most reasonable inference?",
            options: [
              "The second pupil has memorised the worked answers, which is why their groups match the solution methods",
              "Both pupils are equally likely to transfer, because both made consistent, clearly labelled groups",
              "The first pupil is more creative and will transfer better, because everyday labels show real-world thinking",
              "The second pupil sorts by structure, so they are more likely to recognise the problems in new contexts",
            ],
            answer: 3,
            feedback: [
              "Sorting by principle reflects how problems are represented, not memorised answers.",
              "Consistency isn't the point. What the groups are based on matters.",
              "Grouping by cover story mirrors the novice pattern, which predicts weaker transfer to new contexts.",
              "Correct: structure-based groups mirror the expert pattern and predict better within-domain transfer.",
            ],
            explain: "Sorting tasks reveal whether learners represent problems by surface context or by underlying structure, and structure-based representation supports transfer within the domain.",
          },
          {
            type: "fill",
            prompt: "The historical doctrine that studying demanding subjects such as Latin strengthens general mental faculties is called formal ____.",
            accept: ["discipline"],
            explain: "Formal discipline treated the mind as a set of general faculties that could be exercised like muscles.",
          },
        ],
      },
    },
    {
      id: "transfer-mechanisms",
      title: "Mechanisms",
      summary: "How comparison builds transferable schemas, how preparation for future learning changes what counts as transfer, and when retrieval practice transfers to new questions.",
      lessons: [
        {
          id: "schema-abstraction-and-comparison",
          title: "Schema abstraction and comparison",
          objectives: [
            "Explain how comparing cases supports the abstraction of a transferable schema",
            "Describe the finding of Gentner, Loewenstein and Thompson (2003) on analogical encoding",
            "Design a comparison activity with well-chosen cases and prompts",
          ],
          body: `Module 2 showed that a single example often stays tied to its surface, while comparing two analogous examples helped people abstract a usable schema. That mechanism is one of the most practical levers you have for designing transfer.

## From cases to schemas

A **schema** is an abstract representation of a type of situation: what roles it contains, how they relate and what tends to work. When you learn from one case, it is hard to tell which features belong to the schema and which are incidental. Was the solution about armies, or about splitting and converging? Was the negotiation about salaries, or about trading on differences in what each side values?

Comparing two cases with the same structure and different surfaces answers that question. Features that differ between the cases are probably incidental. Relations that hold in both are probably the point. Comparison does some of the abstraction work for the learner.

## Analogical encoding

Gentner, Loewenstein and Thompson (2003) called this **analogical encoding**: learning by comparing cases while you study them, rather than only using an analogy later to solve a problem. In their studies, participants learned a negotiation principle from two short case descriptions. Those who **compared the two cases side by side** transferred the principle to a new negotiation more than those who **studied the same two cases separately**. Both groups had the same cases. What changed was the instruction to compare.

This builds on the schema-induction finding of Gick and Holyoak (1983) and extends it from puzzles to a realistic professional skill.

## Why does comparison help?

There are two main interpretations, and they are not mutually exclusive.

- **Structural alignment.** Comparing forces you to line up the parts of one case with the parts of the other. Lining them up highlights relations, which are exactly what transfers.
- **General active processing.** Any task that makes learners work harder on the material might help. On this reading, comparison is one good way to induce deep processing, but not uniquely special.

Because both groups saw the same cases, the finding shows that how learners process the cases matters. It does not by itself separate alignment from the extra effort that comparing demands, and researchers still debate how much of the benefit is specific to alignment.

## Designing comparisons that work

A few practical principles follow from the mechanism.

1. **Same structure, different surface.** If the cases share surface features too, learners may abstract the wrong thing.
2. **Ask for the comparison explicitly.** Putting two cases on the same page is not enough. A prompt such as "Write one rule that explains what happened in both cases" makes learners do the alignment.
3. **Check the abstraction.** Read what learners write. A rule that mentions surface details ("in both, the manager was polite") shows the schema hasn't formed yet.
4. **Then test on a third case.** The real test of the schema is a new case with yet another surface.

## Worked example

Imagine Hannah, a university writing tutor, teaching first-year students how an argument links a claim to evidence through a "warrant", the reasoning that explains why the evidence supports the claim. Students keep writing paragraphs that list evidence without explaining its relevance.

1. **Choose two cases.** She picks a paragraph from a history essay (a claim about a policy's cause, supported by a letter) and one from a biology report (a claim about plant growth, supported by measurements). Both state a claim, give evidence and explain why the evidence supports the claim.
2. **Prompt the comparison.** "Highlight the sentence in each paragraph that explains *why* the evidence supports the claim. What job does that sentence do in both?"
3. **Collect the abstraction.** Students write a one-sentence rule. Hannah sorts the rules: those mentioning "dates" or "measurements" are surface-level; those saying "a sentence that connects the evidence to the claim" have captured the structure.
4. **Transfer task.** Students then revise a paragraph from their own sociology essay, adding a warrant.

## Real-world applications

- **Professional training:** A sales course shows two successful deals from different industries and asks trainees to name the shared move before practising it.
- **Classroom:** A geography teacher compares two river floods on different continents to draw out the causal chain they share.
- **Self-study:** When revising, pair two examples from different chapters that use the same idea and write down the common rule.

## Common misconceptions

- **"More examples always help."** Examples help when learners compare them. Studying many cases one at a time can leave each one stuck to its own surface.
- **"Similar examples make comparison easier, so they are better."** Examples that share both structure and surface make it hard to tell which features matter.
- **"Once learners have the rule, the cases are no longer needed."** An abstract rule stated without cases is often hard to apply. The cases anchor the rule.

## How strong is the evidence?

- **Established**: Comparing two cases side by side improved transfer of a negotiation principle more than studying the same cases separately (Gentner, Loewenstein & Thompson, 2003). This is consistent with the schema-induction findings of Gick and Holyoak (1983).
- **Contested**: How much of the benefit comes specifically from structural alignment, rather than from comparison being a demanding, active task.
- **Contested**: How well comparison works when learners lack the background knowledge to understand either case. Comparison probably needs a basic grasp of each case to succeed.`,
          keyTerms: [
            {
              term: "Analogical encoding",
              definition: "Learning by comparing two cases during study so that their shared structure becomes explicit.",
            },
            {
              term: "Structural alignment",
              definition: "Mapping the parts and relations of one case onto another, which highlights what they have in common.",
            },
            {
              term: "Schema",
              definition: "An abstract representation of a type of situation that can be applied to new cases.",
            },
          ],
          exercise: {
            type: "match",
            title: "Comparison design choices",
            prompt: "Match each design choice for a comparison activity to the reason it matters.",
            pairs: [
              [
                "Cases share structure but differ on the surface",
                "Shows learners which features are incidental and which are the point",
              ],
              [
                "An explicit prompt to write a rule for both cases",
                "Makes learners actually do the alignment rather than read the cases separately",
              ],
              [
                "Reading learners' rules before moving on",
                "Reveals whether the abstraction captured structure or surface",
              ],
              [
                "Testing on a third case with a new surface",
                "Checks that the schema transfers rather than the cases being remembered",
              ],
            ],
            explain: "Each choice follows from the mechanism. Comparison works by alignment, so the cases must differ on the surface, learners must be prompted to compare, the abstraction must be checked, and only a new case shows whether it transfers.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Two groups of trainee managers study the same two case studies about resolving a conflict over shared resources. Group A reads each case and answers questions about it. Group B reads both cases and writes down what the solutions have in common. A week later, both groups face a new conflict scenario from a different industry.",
              prompt: "Based on Gentner, Loewenstein and Thompson (2003), what do you predict?",
              options: [
                "Group A is more likely to apply the shared principle to the new conflict scenario",
                "Group B is more likely to apply the shared principle to the new conflict scenario",
                "Both groups apply the shared principle about equally well to the new conflict",
                "Group B recalls more details of the two cases but transfers no better than Group A",
              ],
              answer: 1,
              feedback: [
                "Questions about each case keep attention on that case. Gentner, Loewenstein and Thompson found that comparing the cases, not studying each separately, improved transfer.",
                "Correct: explicit comparison during study improved transfer compared with studying the same cases separately.",
                "The cases were the same, but the processing was not. Comparison changed what was learned.",
                "Comparison targets the shared structure, not case details, and the finding was better transfer to new cases.",
              ],
              explain: "The key manipulation in analogical encoding is comparing cases during study. Same material, different processing, better transfer.",
            },
            {
              type: "single",
              prompt: "A teacher wants pupils to abstract the idea of 'feedback loops'. Which pair of cases is best for a comparison activity?",
              options: [
                "A thermostat heating a room and a light switch controlling the room's lighting",
                "Two different brands of thermostat, each regulating the temperature of a room",
                "A thermostat regulating room temperature and sweating regulating body temperature",
                "Sweating and shivering as two ways the body regulates its temperature, shown in one diagram",
              ],
              answer: 2,
              feedback: [
                "A light switch has no feedback loop, so the cases don't share the target structure.",
                "The cases share surface as well as structure, so learners may abstract 'thermostats' rather than 'feedback loops'.",
                "Correct: same regulatory structure, very different surfaces, so the loop itself stands out.",
                "Both are body temperature responses shown together, so the surface is shared and the contrast is weak.",
              ],
              explain: "Good comparison pairs share the target structure but differ on the surface, so alignment highlights the structure.",
            },
          ],
          takeaways: [
            "Comparing cases with shared structure and different surfaces helps learners abstract a transferable schema.",
            "Side-by-side comparison improved transfer more than studying the same cases separately (Gentner, Loewenstein & Thompson, 2003).",
            "Prompt the comparison explicitly, check the abstraction, and test on a new case.",
          ],
        },
        {
          id: "preparation-for-future-learning",
          title: "Preparation for future learning",
          objectives: [
            "Explain the preparation-for-future-learning (PFL) view of transfer",
            "Describe how analysing contrasting cases before instruction helped students learn from a lecture (Schwartz & Bransford, 1998)",
            "Design a PFL-style assessment with a learning resource embedded in the test",
          ],
          body: `Traditional transfer tests ask a stark question: after instruction, can learners solve a new problem on their own, without notes, help or time to learn more? Many interventions look like failures on that test. Bransford and Schwartz (1999) argued that the question itself is too narrow, and proposed a different one.

## A different question

In everyday life, people rarely face a new problem cold and alone. They read, ask, search and try things. What their earlier learning gives them is often not a ready-made solution, but a better starting point for learning what the new situation requires.

**Preparation for future learning (PFL)** asks whether earlier learning helps people *learn* something new more effectively, not only whether it lets them solve a new problem unaided. Bransford and Schwartz (1999) proposed it as a way to measure transfer that can detect benefits that traditional tests miss.

The difference matters for how you judge instruction. Two teaching approaches might produce the same score on an unaided test. But if learners from one approach then learn much more from the next textbook chapter, lecture or worked example, that approach has prepared them better, and a traditional test would never show it.

## A time for telling

Schwartz and Bransford (1998) provided a concrete example of the idea. Students who **analysed sets of contrasting cases before a lecture**, cases that differed in carefully chosen ways, **learned more from the lecture** than students who did not have that preparation. The idea is that the cases on their own did not teach the theory. Instead, they sharpened students' sense of what needed explaining, so that when the lecture arrived they could make use of it.

The paper's title, "A time for telling", captures the point. Telling (lectures, explanations, reading) is not bad. It works better when learners have first noticed the features and puzzles that the explanation resolves.

## How PFL studies are designed

A common design has three steps, sometimes called a double-transfer design:

1. **Different preparation.** Groups receive different first activities, for example analysing contrasting cases versus reading a summary.
2. **The same learning resource.** All groups then receive the same resource, such as a lecture, a worked example or a short text, which is embedded in the assessment or delivered just before it.
3. **A transfer test.** All groups attempt problems that need the new material. Differences now reflect how well each preparation helped students learn from the shared resource.

Because every group gets the resource, the test measures readiness to learn, not just prior knowledge.

## Competing interpretations

The PFL view is influential but not uncontroversial. Supporters argue that it captures what education is for. Sceptics point out that PFL measures are harder to standardise and compare across studies, and that effects can depend heavily on the specific cases and resource used. There is also debate about how far "explore first, then tell" generalises. Many teachers and researchers worry that beginners with little background knowledge may flounder in open exploration. Treat PFL as a powerful measurement idea, and "explore before telling" as a promising but conditional design choice.

## Worked example

Imagine Marcus, who runs an online course on data visualisation for analysts. He wants to know whether a "spot the difference" activity, in which learners compare pairs of charts showing the same data in different ways, prepares them to learn from a short guide on choosing chart types.

1. **Groups.** Half the learners (randomly assigned) compare six chart pairs and note what each version makes easy or hard to see. The other half read a summary of chart types for the same time.
2. **Shared resource.** Both groups then read the same two-page guide.
3. **PFL test.** Learners choose and justify a chart for four new datasets, including one type the guide covers but neither activity showed.
4. **Interpretation.** If the group that compared charts does better, the activity helped them learn from the guide. Marcus also gives a short unaided test before the guide, to see whether the groups already differed before the shared resource.

## Real-world applications

- **University teaching:** A lecturer gives students contrasting data sets to analyse before a lecture on a statistical concept, then teaches the concept.
- **Workplace onboarding:** New staff try to sort real customer requests before learning the official triage rules, so the rules answer questions they already have.
- **Assessment design:** A course includes a short new reading inside the final assessment and tests whether learners can use it.

## Common misconceptions

- **"If an intervention doesn't improve unaided problem solving, it failed."** It may have prepared learners to learn more next time. Only a PFL measure can tell.
- **"PFL means never telling learners anything."** The original point is about timing. Telling works better after preparation.
- **"Exploration first is always better."** It depends on the learners' prior knowledge and the design of the cases.

## How strong is the evidence?

- **Established**: Preparation for future learning is a well-recognised proposal for measuring transfer, which can detect benefits that unaided tests miss (Bransford & Schwartz, 1999).
- **Established**: Analysing contrasting cases before a lecture helped students learn more from the lecture (Schwartz & Bransford, 1998).
- **Contested**: How widely "explore first, then tell" generalises across learners, subjects and levels of prior knowledge.`,
          keyTerms: [
            {
              term: "Preparation for future learning (PFL)",
              definition: "A view of transfer that asks whether earlier learning helps people learn new material more effectively.",
            },
            {
              term: "Contrasting cases",
              definition: "Examples chosen to differ in specific ways so that learners notice the features that matter.",
            },
            {
              term: "Double-transfer design",
              definition: "A PFL design in which groups get different preparation, then the same learning resource, then a transfer test.",
            },
          ],
          exercise: {
            type: "order",
            title: "Build a PFL assessment",
            prompt: "Put the steps of a preparation-for-future-learning study in a sensible order.",
            items: [
              "Randomly assign learners to two different preparation activities",
              "Run the preparation activities for equal time",
              "Give every learner the same learning resource, such as a short lecture or text",
              "Test all learners on new problems that require the content of the resource",
              "Compare groups to see which preparation helped learners learn more from the resource",
            ],
            explain: "The defining feature is the shared resource between preparation and test. Without it, you are measuring unaided transfer, not preparation for learning.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Two teaching approaches to probability produce the same scores on an unaided end-of-unit test. In the next unit, pupils from approach A learn much more from a textbook chapter on statistics than pupils from approach B.",
              prompt: "What does this pattern suggest?",
              options: [
                "Approach A prepared pupils better for future learning, which the unaided test could not detect",
                "The textbook chapter was easier for group A by chance, so nothing can be concluded from the pattern",
                "The approaches were equally effective, because their unaided end-of-unit test scores matched exactly",
                "Approach B was better, because its pupils reached the same score with less later effort",
              ],
              answer: 0,
              feedback: [
                "Correct: this is exactly the kind of difference a PFL measure is designed to reveal.",
                "Chance is possible, which is why random assignment and replication matter, but the pattern is what PFL predicts.",
                "The unaided test captures only one kind of transfer; the later learning difference is evidence too.",
                "Nothing suggests less effort. Approach B's pupils simply learned less from the same resource.",
              ],
              explain: "Bransford and Schwartz (1999) argued that readiness to learn from new resources is a form of transfer. Equal unaided scores can hide unequal preparation.",
            },
            {
              type: "single",
              prompt: "What is the essential difference between a PFL test and a traditional transfer test?",
              options: [
                "A PFL test uses only multiple-choice questions so that it can be scored objectively",
                "A PFL test includes a learning resource and measures how well learners use it",
                "A PFL test only uses problems seen during instruction, to check what was retained",
                "A PFL test is given immediately after instruction, before any forgetting can occur",
              ],
              answer: 1,
              feedback: [
                "Item format is not the defining feature.",
                "Correct: the embedded resource is what lets the test measure readiness to learn.",
                "That would be retention, not transfer of any kind.",
                "Timing is not the defining feature.",
              ],
              explain: "PFL asks whether prior learning helps people learn new material, so the test must give them new material to learn from.",
            },
          ],
          takeaways: [
            "Preparation for future learning asks whether earlier learning helps people learn new things, not just solve problems unaided (Bransford & Schwartz, 1999).",
            "Analysing contrasting cases before a lecture helped students learn more from it (Schwartz & Bransford, 1998).",
            "PFL designs give all groups the same learning resource after different preparation, then test.",
          ],
        },
        {
          id: "retrieval-practice-and-transfer",
          title: "Retrieval practice and transfer",
          objectives: [
            "Summarise the evidence that retrieval practice can transfer to new questions (Butler, 2010; Pan & Rickard, 2018)",
            "Identify conditions under which test-enhanced learning transfers more or less",
            "Design retrieval practice that targets transfer rather than only verbatim recall",
          ],
          body: `Retrieval practice, learning by recalling information from memory, has some of the strongest evidence in learning science. Practising recall beats restudying on delayed tests of the same material. But a fair objection is that this might only show retention: learners get better at answering the questions they practised. Does retrieval practice help people use knowledge in new ways?

## Butler (2010): beyond the practised questions

Butler (2010) tested this directly. Participants studied texts and then either **repeatedly took tests** on them or **repeatedly restudied** them. The final test did not repeat the practice questions. It asked **new inferential questions**, which required using the concepts in new ways, including applying them in a **different knowledge domain**.

The repeated-testing group did better on these new inferential questions than the restudy group. In other words, the benefit of retrieval practice was not limited to recalling the same facts. It extended to using them.

## Pan and Rickard (2018): how much, and when?

One study can't tell you how general a finding is. Pan and Rickard (2018) brought together many experiments on whether test-enhanced learning transfers. Their meta-analysis concluded that retrieval-practice benefits **transfer to new questions to a moderate degree on average**, but that the amount of transfer varies a lot. Three conditions mattered most:

- **Elaborated retrieval practice**, such as explanatory feedback after practice or prompts to explain your answers.
- **Response congruency**: practice and the final test call for the same answers.
- **High success on the practice tests**, so learners retrieved most answers correctly.

When none of these was present, predicted transfer was weak, and often absent once the authors adjusted for publication bias.

So the honest summary is neither "retrieval practice only helps memorise" nor "retrieval practice builds general transfer". How much it transfers depends on how you practise, what the test asks for and how well practice goes.

## Why might retrieval support transfer?

Several explanations are plausible, and they are still debated.

- Retrieval strengthens access to the knowledge, so it is more likely to come to mind in a new situation, which addresses the "noticing" problem from module 1.
- Effortful retrieval, especially with explanatory feedback, may encourage learners to organise what they know.
- Practice questions that ask for application rather than recall may simply be practising the transfer task itself.

The last point is important for interpreting studies. If practice questions resemble the transfer questions, part of the "transfer" may be near transfer from practice. Pan and Rickard's finding about response congruency is consistent with this.

## Worked example

Imagine Sofia, a training lead in a pharmacy chain, who runs weekly retrieval quizzes on drug interactions for new pharmacy assistants. The quizzes ask: "Which drug interacts with warfarin?" Assistants score well, but managers report that they rarely spot interaction risks when a real customer asks about over-the-counter products.

Sofia redesigns the quizzes in three steps.

1. **Add application items.** Alongside recall items, she adds short scenarios: "A customer taking warfarin asks for a painkiller. What do you ask and recommend?"
2. **Use elaborated feedback.** After each answer, the quiz explains the mechanism: why the interaction matters and what principle it illustrates.
3. **Measure transfer separately.** Each month she includes two new scenarios that have never appeared in practice, with different products and customer situations, and tracks those scores apart from the practised items.

She expects the practised scenarios to improve fastest. The new scenarios are her real transfer measure.

## Real-world applications

- **Classroom:** A history teacher's low-stakes quizzes include "how would this cause apply to a different revolution?" items, with explanations in the feedback.
- **Self-study:** After recalling a definition from a flashcard, you write a new example of it in a different context and check it against your notes.
- **Professional training:** Compliance refreshers mix recall items with novel case scenarios and give reasons in the feedback.

## Common misconceptions

- **"Retrieval practice only helps rote memory."** Butler (2010) found benefits on new inferential questions, including in a different domain.
- **"Retrieval practice automatically produces far transfer."** On average transfer is moderate and depends on conditions, including whether practice and test call for the same answers (Pan & Rickard, 2018).
- **"Any feedback will do."** Elaborated feedback was associated with stronger transfer than simply giving the right answer.

## How strong is the evidence?

- **Established**: Retrieval practice improves long-term retention compared with restudying, and the effect is robust across many studies (Rowland, 2014).
- **Established**: Retrieval-practice benefits transfer to new questions to a moderate degree on average, more with elaborated retrieval practice, response congruency and high success in practice (Pan & Rickard, 2018).
- **Contested**: Why retrieval supports transfer, and how far it extends. The mechanisms are debated, and evidence for far transfer from retrieval practice alone is limited.`,
          keyTerms: [
            {
              term: "Retrieval practice",
              definition: "Learning by recalling information from memory, for example through quizzes or flashcards.",
            },
            {
              term: "Elaborated feedback",
              definition: "Feedback that explains why an answer is right or wrong, not just what the right answer is.",
            },
            {
              term: "Inferential question",
              definition: "A question that requires using knowledge to draw a conclusion that was not stated directly.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Where does retrieval practice help most?",
            language: "javascript",
            prompt: "This fictional dataset gives the proportion correct on four final-test items for a retrieval-practice group and a restudy group. Two items call for the same answers as the practice questions (sameAnswer is true) and two do not. What does the code print?",
            code: `const items = [
  { sameAnswer: true, retrieval: 0.80, restudy: 0.62 },
  { sameAnswer: true, retrieval: 0.74, restudy: 0.60 },
  { sameAnswer: false, retrieval: 0.55, restudy: 0.50 },
  { sameAnswer: false, retrieval: 0.48, restudy: 0.47 },
];
function benefit(sameAnswer) {
  const sel = items.filter((i) => i.sameAnswer === sameAnswer);
  const total = sel.reduce((s, i) => s + (i.retrieval - i.restudy), 0);
  return (total / sel.length).toFixed(2);
}
console.log("same " + benefit(true) + ", different " + benefit(false));`,
            accept: ["same 0.16, different 0.03"],
            explain: "The items with the same answers as practice show advantages of 0.18 and 0.14 (mean 0.16). The items with different answers show 0.05 and 0.01 (mean 0.03). This invented pattern mirrors the moderator reported by Pan and Rickard (2018): the retrieval benefit is larger when the final test calls for the same answers as practice (response congruency).",
          },
          check: [
            {
              type: "scenario",
              scenario: "A study finds that students who practised answering application questions about a biology topic did better than restudiers on a final test of application questions. The final questions were the practice questions with the numbers changed.",
              prompt: "What is the most careful interpretation?",
              options: [
                "It shows a benefit of retrieval practice, but the overlap makes it mainly near transfer to practised question types",
                "It shows far transfer, because application questions require reasoning rather than recall of facts",
                "It shows that restudying is harmful, because restudiers did worse than students who practised",
                "It shows no benefit, because the questions were too similar for the result to count as transfer",
              ],
              answer: 0,
              feedback: [
                "Correct: changing only the numbers keeps the items near; the result is real but should not be described as far transfer.",
                "Reasoning was required, but the same reasoning on nearly identical items is near transfer.",
                "Restudy simply produced less benefit. Nothing suggests it caused harm.",
                "The benefit is real; it just has a limited reach.",
              ],
              explain: "Items that differ from practice only in their numbers are near transfer. Profile the distance before naming the kind of transfer.",
            },
            {
              type: "single",
              prompt: "Which change to a retrieval-practice routine is most likely to strengthen transfer to new questions?",
              options: [
                "Replace quizzes with rereading the explanations, which is quicker and calmer",
                "Remove feedback so that learners struggle and remember answers better",
                "Give explanatory feedback after each attempt, not just the correct answer",
                "Repeat the identical questions more often until they are mastered",
              ],
              answer: 2,
              feedback: [
                "Rereading is restudy, which Butler (2010) found to transfer less well than testing.",
                "Feedback, especially explanatory feedback, supports transfer rather than undermining it.",
                "Correct: elaborated feedback was associated with stronger transfer in Pan and Rickard's (2018) meta-analysis.",
                "Repeating identical items mainly strengthens retention of those items.",
              ],
              explain: "Explanations in feedback help learners understand why an answer works, which supports using the idea in new questions.",
            },
          ],
          takeaways: [
            "Repeated testing improved performance on new inferential questions, including in a different domain, compared with restudying (Butler, 2010).",
            "Retrieval-practice benefits transfer moderately on average, more with elaborated retrieval practice, matching answers and high practice success (Pan & Rickard, 2018).",
            "Measure transfer with items that never appeared in practice, and report them separately.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A law tutor gives students two contract disputes from different industries. Group A reads each dispute and answers questions about it. Group B reads both and writes a single rule that explains how both were resolved. Both groups spend the same time with the same cases.",
            prompt: "Which outcome does the research on analogical encoding predict on a new dispute from a third industry?",
            options: [
              "Group B does worse, because writing a rule takes time from the cases",
              "No difference, because both groups saw the same cases for the same time",
              "Group A transfers better, because answering questions is retrieval practice",
              "Group B does better, since comparing makes the shared rule explicit",
            ],
            answer: 3,
            feedback: [
              "Writing the rule is the comparison, which is what produced the benefit.",
              "The material was the same, but the processing differed, and processing is what the research manipulated.",
              "Separate questions keep attention on each case's details rather than the shared structure.",
              "Correct: comparing cases during study improved transfer compared with studying them separately (Gentner, Loewenstein & Thompson, 2003).",
            ],
            explain: "Analogical encoding works because comparison makes shared structure explicit. Same material with different processing can lead to different transfer.",
          },
          {
            type: "single",
            prompt: "What feature defines a preparation-for-future-learning assessment?",
            options: [
              "It repeats the instruction just before the test so that learners start fresh",
              "It asks learners to predict how well they will do in future courses and tests",
              "It tests learners several months after instruction, to see what they can still do unaided",
              "It gives learners a new learning resource and measures how well they learn from it",
            ],
            answer: 3,
            feedback: [
              "Repeating instruction tests retention, not readiness to learn new material.",
              "Predicting future performance is a judgement of learning, not PFL.",
              "A long delay alone makes a test delayed, not PFL.",
              "Correct: PFL asks whether earlier learning helps people learn new material (Bransford & Schwartz, 1999).",
            ],
            explain: "The embedded resource is what lets a PFL test measure readiness to learn rather than unaided problem solving.",
          },
          {
            type: "multi",
            prompt: "According to Pan and Rickard (2018), which conditions were associated with stronger transfer of retrieval-practice benefits? Select all that apply.",
            options: [
              "Removing feedback so that practice is harder",
              "Practice and final test call for the same answers",
              "Testing only after a very short delay",
              "Elaborated retrieval practice, such as explanatory feedback",
              "High success on the practice tests",
            ],
            answers: [1, 3, 4],
            feedback: [
              "Feedback supports, rather than undermines, transfer.",
              "Correct: this is response congruency.",
              "Short delays were not among the three conditions.",
              "Correct: explaining and elaborating during practice was associated with stronger transfer.",
              "Correct: higher performance on the practice tests was associated with stronger transfer.",
            ],
            explain: "Pan and Rickard found moderate transfer on average, stronger with elaborated retrieval practice, response congruency and high success in practice.",
          },
          {
            type: "order",
            prompt: "Put the stages of Schwartz and Bransford's (1998) style of instruction in order.",
            items: [
              "Students analyse contrasting cases that differ in carefully chosen ways",
              "Students notice features and puzzles that need explaining",
              "The teacher gives a lecture that explains the underlying theory",
              "Students apply the theory to new problems",
            ],
            explain: "Analysing contrasting cases first prepares students to learn from the later explanation. That is the 'time for telling'.",
          },
          {
            type: "scenario",
            scenario: "Two maths teaching approaches give identical scores on an unaided end-of-term test. In the following term, pupils taught with approach X learn much more from a new textbook chapter than pupils taught with approach Y.",
            prompt: "Which conclusion is best supported?",
            options: [
              "Approach Y left its pupils less dependent on new resources such as the textbook chapter",
              "The two approaches prepared pupils equally well for learning from new material later on",
              "Approach X prepared pupils better for future learning, which the unaided test did not capture",
              "The textbook chapter itself, not the earlier teaching approach, caused the difference",
            ],
            answer: 2,
            feedback: [
              "Pupils from approach Y learned less from the same chapter. That is weaker preparation for future learning, not independence.",
              "Equal unaided scores can hide differences in readiness to learn, and the later chapter revealed one.",
              "Correct: this is the kind of benefit preparation-for-future-learning measures are designed to reveal.",
              "Both groups had the same chapter, so it cannot explain the difference between them.",
            ],
            explain: "When groups learn differently from the same resource, the difference reflects their earlier preparation.",
          },
          {
            type: "fill",
            prompt: "Learning by comparing two cases during study, so that their shared structure becomes explicit, is called analogical ____.",
            accept: ["encoding"],
            explain: "Gentner, Loewenstein and Thompson (2003) used this term for comparison at the time of learning.",
          },
        ],
      },
    },
    {
      id: "designing-for-transfer",
      title: "Designing for transfer",
      summary: "Varied and interleaved practice, bridging and abstraction prompts, concreteness fading, and how to use authentic tasks without binding knowledge to one context.",
      lessons: [
        {
          id: "varied-practice-and-interleaving",
          title: "Varied practice and interleaving",
          objectives: [
            "Distinguish blocked, varied and interleaved practice",
            "Explain why interleaving can improve transfer by training learners to choose a strategy",
            "Evaluate when interleaving is likely to help and when it may not",
          ],
          body: `Most textbooks organise practice in blocks: twenty problems on one method, then twenty on the next. Every problem in a block uses the method of that block, so learners never have to decide *which* method to use. Yet deciding which method applies is exactly what transfer demands. Two ways of scheduling practice put that decision back in.

## Three ways to schedule practice

- **Blocked practice** groups problems by type: AAAA, BBBB, CCCC. Learners know the method before they read the problem.
- **Varied practice** keeps one type but varies its surface and parameters: problems about area might use rooms, gardens and posters, with different units and shapes. The idea has a long history in motor and verbal learning. It fits Salomon and Perkins's (1989) account of low-road transfer, which comes from extensive, varied practice.
- **Interleaved practice** mixes problem types: ABCBACCAB. Learners must identify the type of each problem before solving it.

Varied practice widens the range of situations a skill is linked to. Interleaving adds something extra: practice in **discriminating** between problem types, which is the noticing step where transfer usually fails.

## What the research shows

Several studies show the interleaving pattern.

- Kornell and Bjork (2008) had people learn painters' styles. Interleaving paintings by different artists improved their ability to **classify new paintings** by artist, yet **most participants believed blocking had helped more**.
- Rohrer and Taylor (2007) found that shuffled (interleaved) mathematics practice **looked worse during practice** but produced **much better performance on a delayed test**.
- Rohrer, Dedrick and Stershic (2015) took the idea into real classrooms and found that interleaved mathematics practice improved delayed test scores.

The first study is itself a transfer result: learners classified paintings they had never seen. The others show that interleaving helps learners pick the right method on a later test, when no chapter heading tells them which to use.

## Limits and moderators

Interleaving is not a universal fix. Brunmair and Richter (2019) brought together many interleaving studies and found that the benefit is **real but varies a lot with the material**. It is strongest when categories are **similar and hard to tell apart**, which is when discrimination matters most. With some materials, such as word lists, it may not help, or may even hurt.

Interleaving also feels harder. Bjork, Dunlosky and Kornell (2013) describe it as a "desirable difficulty": learners misread the fluency of blocked practice as learning. This creates a design problem. Learners, and sometimes teachers, may abandon interleaving because it feels less successful.

## Worked example

Imagine Daniel, who teaches a GCSE maths group revising for exams. Pupils can solve each type of geometry problem in its own worksheet, but in mixed past papers they often pick the wrong method. He has four types: Pythagoras, trigonometry, area of compound shapes and angle rules.

1. **Diagnose.** The failure is choosing a method, not executing it. That points to interleaving.
2. **Keep a little blocking first.** For the newest type (trigonometry), he gives one short blocked set so pupils can execute the method at all.
3. **Interleave the rest.** Homework sets now contain two problems of each type in a shuffled order, with varied diagrams and contexts.
4. **Add a choosing step.** Before solving, pupils write the name of the method and one feature of the problem that told them. This makes the discrimination explicit.
5. **Warn about the feeling.** He tells the class that mixed sets will feel harder and that this is expected.
6. **Measure on new problems.** A delayed quiz three weeks later uses new mixed problems, not homework items.

## Real-world applications

- **Workplace training:** A fault-diagnosis course mixes faults from different systems in each practice round, rather than one system per day.
- **Language learning:** A learner mixes similar verb tenses in practice, rather than drilling one tense at a time.
- **Medical education:** Trainees review mixed sets of images showing conditions that are easily confused.

## Common misconceptions

- **"If practice feels smooth, it is working."** Blocked practice feels fluent, but fluency during practice is a poor guide to later performance.
- **"Interleaving always helps."** The benefit depends on the material. It is strongest for similar, confusable categories (Brunmair & Richter, 2019).
- **"Varied practice and interleaving are the same."** Varied practice changes the surface within one type. Interleaving mixes types, so learners must choose between them.

## How strong is the evidence?

- **Established**: Interleaving similar problem types or categories can improve delayed performance and classification of new examples, even though it feels harder (Kornell & Bjork, 2008; Rohrer & Taylor, 2007; Rohrer, Dedrick & Stershic, 2015).
- **Established**: The size of the interleaving benefit varies with the material, and it is strongest for similar categories (Brunmair & Richter, 2019).
- **Contested**: Exactly why interleaving helps. Discrimination between categories is a leading explanation, but other factors, such as the spacing that interleaving creates, may contribute.`,
          keyTerms: [
            {
              term: "Blocked practice",
              definition: "Practice grouped by type, so every item in a block uses the same method.",
            },
            {
              term: "Interleaved practice",
              definition: "Practice that mixes problem types, so learners must identify each type before solving it.",
            },
            {
              term: "Varied practice",
              definition: "Practice of one skill across different surfaces, settings or parameters.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Blocked, varied or interleaved?",
            prompt: "Classify each practice plan.",
            categories: ["Blocked", "Blocked by type, varied surface", "Interleaved"],
            items: [
              {
                text: "Twenty percentage-increase problems, all about shop prices",
                category: "Blocked",
              },
              {
                text: "Percentage-increase problems about prices, populations, salaries and test scores",
                category: "Blocked by type, varied surface",
              },
              {
                text: "A mixed set of percentage-increase, ratio and fraction problems in random order",
                category: "Interleaved",
              },
              {
                text: "A tennis drill hitting forehands from the same spot, again and again",
                category: "Blocked",
              },
              {
                text: "A tennis drill hitting forehands from different positions, heights and speeds",
                category: "Blocked by type, varied surface",
              },
              {
                text: "A tennis drill where the coach randomly feeds forehands, backhands and volleys",
                category: "Interleaved",
              },
            ],
            explain: "Blocked practice repeats one type in one form. Varied practice keeps one type (so it is still blocked by type) but changes its surface or parameters. Interleaved practice mixes types, so learners must decide which response fits each item.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A teacher switches her class from blocked to interleaved homework. After two weeks, pupils say the homework is harder and their homework scores have dropped. Several parents complain.",
              prompt: "What is the best response, based on this lesson?",
              options: [
                "Keep interleaving but stop all testing for a term, so that pupils' confidence is protected while they adjust",
                "Switch to varied practice within each problem type, because it gives the same benefit with less frustration",
                "Return to blocked homework, because the drop in homework scores shows that interleaving is not working for this class",
                "Keep interleaving, since lower practice scores are expected, and judge it by a delayed test on new mixed problems",
              ],
              answer: 3,
              feedback: [
                "Without a delayed test, nobody will know whether it helped.",
                "Varied practice does not train choosing between types, which is the point of interleaving.",
                "Practice scores are a poor guide; interleaving looked worse during practice but did better later.",
                "Correct: lower practice performance is expected with interleaving (Rohrer & Taylor, 2007); the delayed test is the fair measure.",
              ],
              explain: "Interleaving is a desirable difficulty: it feels worse during practice and helps on delayed tests. Judge it on the outcome that matters.",
            },
            {
              type: "single",
              prompt: "For which material is interleaving most likely to give a clear benefit?",
              options: [
                "A single procedure with only one type of problem, practised until pupils are fluent",
                "A list of unrelated vocabulary words that pupils must memorise for a weekly test",
                "Similar, easily confused categories, such as related types of geometry problem",
                "Material learners already know perfectly and can classify without errors",
              ],
              answer: 2,
              feedback: [
                "With only one type, there is nothing to interleave or discriminate.",
                "Word lists are an example where interleaving may not help or may hurt.",
                "Correct: the benefit is strongest when categories are similar and hard to tell apart (Brunmair & Richter, 2019).",
                "If learners already discriminate perfectly, there is little left to gain.",
              ],
              explain: "Interleaving trains discrimination, so it helps most when discrimination is hard.",
            },
          ],
          takeaways: [
            "Varied practice changes the surface within a type; interleaving mixes types so learners must choose a method.",
            "Interleaving can feel harder yet improve delayed performance and classification of new examples.",
            "The benefit is strongest for similar, confusable categories and may vanish for some materials (Brunmair & Richter, 2019).",
          ],
        },
        {
          id: "bridging-abstraction-and-concreteness-fading",
          title: "Bridging, abstraction prompts and concreteness fading",
          objectives: [
            "Design bridging and abstraction prompts that encourage high-road transfer",
            "Explain concreteness fading and the evidence for it (Fyfe et al., 2014)",
            "Plan a concrete-to-abstract sequence for a topic you teach",
          ],
          body: `Low-road transfer comes from varied practice. High-road transfer needs something more deliberate: the learner must abstract a principle and look for places to use it. Bridging, abstraction prompts and concreteness fading are three practical ways to build that into teaching.

## Bridging

**Bridging** means explicitly connecting what is being learned to other situations where it applies. It is the instructional counterpart of Salomon and Perkins's (1989) high road. Instead of hoping learners will notice a connection, you ask them to make it.

Bridging prompts look forward or sideways:

- "Where else in your life, or in other subjects, does this idea apply?"
- "Which other problem we've solved is secretly the same as this one?"
- "If you were teaching this to someone in a different job, what example would you use?"

Bridging addresses the noticing problem from module 1. It also creates more retrieval cues: an idea linked to several contexts has more routes back into mind.

## Abstraction prompts

**Abstraction prompts** ask learners to state the general principle behind a specific case. "Write a rule that would explain this example and the last one" is an abstraction prompt. So is "What is this an example of?"

These prompts overlap with **self-explanation**, explaining to yourself why each step of an example makes sense. Chi and colleagues (1989) found that students who learned more from worked examples generated more self-explanations while studying them. Abstraction and self-explanation both push learners to represent the structure, not just the steps.

A caution: an abstraction stated too early, before learners understand any concrete case, can become an empty phrase that they recite but cannot apply. That is where the order of representations matters.

## Concreteness fading

**Concreteness fading** is a sequence that moves from concrete to abstract in steps. A typical progression has three stages:

1. **Concrete (enactive):** physical objects or a meaningful real-world situation.
2. **Intermediate (iconic):** a simplified picture or diagram that keeps the structure but drops irrelevant detail.
3. **Abstract (symbolic):** formal notation, such as an equation.

Fyfe, McNeil, Son and Goldstone (2014) reviewed this approach in mathematics and science teaching. They concluded that moving from concrete to abstract representations **can support learning and transfer**. The logic combines two concerns. Concrete materials help learners grasp what an idea means. Abstract representations are less tied to any one context, so they transfer more readily. Fading connects the two, so the abstract form keeps its meaning.

The word "can" matters. The review supports the approach in principle. How well it works depends on implementation: how closely the stages are linked, and whether learners see how each representation maps onto the next.

## Worked example

Imagine Aisha, a Year 7 teacher introducing solving equations like 3x + 2 = 11.

1. **Concrete.** Pupils use a balance with three identical bags of counters and two loose counters on one side, eleven loose counters on the other. They remove two counters from each side, then share what remains equally among the bags. They discover that each bag holds three.
2. **Intermediate.** Pupils draw the same situation as a bar model: three equal boxes and a short bar for 2, matching a long bar for 11. They record each step as an action on the drawing.
3. **Abstract.** Aisha writes 3x + 2 = 11, then x for "one bag", and pupils match each line of algebra to a step on the balance and the bar model.
4. **Bridge and abstract.** She asks: "What rule did we follow every time we changed one side?" Pupils write: "Whatever you do to one side, do to the other." She then asks where else a "keep it balanced" rule applies, and a pupil mentions a see-saw: whatever weight you add to one side must be matched on the other to keep it level.
5. **Check transfer.** A later task gives equations with different numbers and a word problem about ticket prices, without the balance.

## Real-world applications

- **Science teaching:** Start with a hands-on circuit, move to a circuit diagram, then to equations relating voltage, current and resistance.
- **Workplace training:** Start a spreadsheet course with a real budget, move to a template with labelled cells, then to formulas with cell references.
- **Self-study:** After a worked example, write the general rule in one sentence, then list two other places it applies.

## Common misconceptions

- **"Concrete examples are for weaker learners only."** Concrete starting points help most learners make sense of a new idea. The aim is to fade them, not to avoid them.
- **"Abstract is always better for transfer."** Abstraction without meaning tends to produce inert knowledge. The sequence matters.
- **"Bridging happens naturally."** Learners rarely make distant connections on their own. You usually have to prompt them.

## How strong is the evidence?

- **Established**: Learners who generate more self-explanations while studying worked examples tend to learn more from them (Chi, Bassok, Lewis, Reimann & Glaser, 1989).
- **Established**: Moving from concrete to abstract representations can support learning and transfer in mathematics and science (Fyfe et al., 2014). The approach has a coherent rationale and a supportive review.

Bridging prompts follow from the high-road account: if high-road transfer depends on deliberately abstracting a principle and looking for places to use it, prompting learners to do exactly that is a sensible design choice. This is reasoned design advice, not a tested finding about how much bridging alone improves far transfer.`,
          keyTerms: [
            {
              term: "Bridging",
              definition: "Explicitly connecting what is learned to other situations where it applies.",
            },
            {
              term: "Abstraction prompt",
              definition: "A question that asks learners to state the general principle behind a specific case.",
            },
            {
              term: "Concreteness fading",
              definition: "A sequence moving from concrete, through intermediate, to abstract representations.",
            },
          ],
          exercise: {
            type: "order",
            title: "Fade the concreteness",
            prompt: "A trainer is teaching new warehouse staff how stock levels trigger reorders. Put the activities in a concreteness-fading order.",
            items: [
              "Staff physically remove boxes from a real shelf until a marked line is reached, then place a reorder card",
              "Staff use a simplified shelf diagram with a reorder line drawn on it, marking when to reorder",
              "Staff work with a table of stock numbers and a reorder threshold",
              "Staff apply the rule 'reorder when stock ≤ threshold' in the stock system for new products",
              "Staff explain where else a threshold rule applies, such as fuel in a vehicle",
            ],
            explain: "The sequence moves from physical, meaningful action, through a simplified diagram, to numbers and a formal rule. It ends with bridging to new situations, which encourages high-road transfer.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A physics teacher introduces Ohm's law by writing V = IR on the board and having pupils practise substitution. Pupils can calculate values, but when asked why a dimmer switch makes a bulb dimmer, they cannot explain it.",
              prompt: "Which redesign best applies concreteness fading?",
              options: [
                "Teach the formula first and drill it, then show pupils a real circuit with a dimmer at the end of the unit",
                "Practise more substitution problems, with harder numbers, until pupils are fluent with the formula",
                "Start with a real circuit and a variable resistor, move to a circuit diagram, then link each part of the diagram to V = IR",
                "Replace the equation with a story about water flowing through pipes, and never introduce the formula",
              ],
              answer: 2,
              feedback: [
                "Concrete-last reverses the sequence and leaves the formula without meaning when it is first learned.",
                "More symbolic practice builds fluency, not meaning.",
                "Correct: concrete, then intermediate, then abstract, with links between each stage.",
                "Staying concrete gives meaning but limits transfer. Fading means reaching the abstract form.",
              ],
              explain: "Fyfe et al. (2014) describe moving from concrete to abstract. The concrete stage gives meaning and the abstract stage supports transfer.",
            },
            {
              type: "multi",
              prompt: "Which of these are bridging or abstraction prompts? Select all that apply.",
              options: [
                "What is this example an example of?",
                "Where else outside this lesson could you use this idea?",
                "Write down the answer to question 4.",
                "Which earlier problem has the same structure as this one, and why?",
                "Copy the worked example into your notes.",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct: this is an abstraction prompt that asks for the general principle.",
                "Correct: this is a bridging prompt that asks learners to connect the idea to new contexts.",
                "This asks for an answer, not a connection or a principle.",
                "Correct: this asks learners to recognise shared structure across problems.",
                "Copying records the example but asks for no principle and no connection to other contexts.",
              ],
              explain: "Bridging and abstraction prompts push learners towards the principle and its range of application, which supports high-road transfer.",
            },
          ],
          takeaways: [
            "Bridging prompts ask learners to connect an idea to other contexts, supporting high-road transfer.",
            "Abstraction and self-explanation prompts make learners represent the structure, not just the steps.",
            "Concreteness fading moves from concrete to abstract and can support learning and transfer (Fyfe et al., 2014).",
          ],
        },
        {
          id: "authentic-and-situated-tasks",
          title: "Authentic and situated tasks",
          objectives: [
            "Explain the situated view of learning and how it challenges a purely cognitive account of transfer",
            "Evaluate the benefits and risks of authentic tasks for transfer",
            "Redesign a learning task so it is authentic in the ways that matter without tying knowledge to one context",
          ],
          body: `If transfer to real situations is the goal, why not teach in real situations from the start? Apprentices learn on the job, medical students learn on wards, and many courses now use "authentic" projects.

## The situated view

Most of this course so far has taken a **cognitive** view: knowledge is represented in the mind, and transfer happens when a learner retrieves and applies that representation in a new situation.

A family of **situated** perspectives challenges this. On a situated view, knowing is not just something in the head. It is part of how people act within particular settings, with particular tools, people and purposes. Learning to do arithmetic in a market stall and learning to do it on a school worksheet are, on this view, different practices, not one skill used in two places. Transfer is then less about carrying a fixed item from A to B and more about how people take part in new activities, which may or may not resemble old ones.

The debate between these views has been long and sometimes heated. In broad terms:

- **Situated critics** argued that classroom learning is often cut off from the activities where knowledge is used, which is why it stays inert. They called for learning embedded in authentic practice.
- **Cognitive critics** replied that abstract, decontextualised instruction can transfer well when it is designed for it, and that some situated claims were overstated or poorly tested.

Many researchers now see the views as complementary. Context clearly shapes learning, as the Barnett and Ceci (2002) dimensions imply, and abstraction clearly helps transfer, as the comparison research shows. The practical question is how to combine them.

## What authenticity buys you

Authentic tasks can bring the learning situation closer to the target situation on several context dimensions: **functional** (the same purpose), **physical** (similar tools and settings), **social** (working with others) and **modality** (doing, not only writing). That reduces the distance transfer has to travel, which is useful when the target situation is known.

Authentic tasks can also increase motivation and show learners why an idea matters, which may make them more likely to look for uses later.

## What authenticity can cost you

Two risks follow from earlier lessons.

- **Context binding.** A single rich, realistic context can tie knowledge to its surface. Learners may then recognise the idea only in that context.
- **Irrelevant detail.** Realism often brings interesting but irrelevant material. Mayer, Heiser and Lonn (2001) found that adding interesting but irrelevant material ("seductive details") to a lesson **reduced transfer performance**. Authenticity that distracts from the structure can backfire.

## A combined design

A practical synthesis is to use **several authentic contexts, with explicit abstraction**:

1. Choose two or three realistic tasks that share the target structure but differ in context.
2. Strip out detail that is realistic but irrelevant to the structure.
3. After each task, prompt learners to compare and state the principle.
4. Finish with a task in a context they haven't seen.

## Worked example

Imagine Ravi, who runs a data-literacy course for council staff. His current capstone asks each learner to analyse one real spreadsheet of library visits. Learners do well, but managers say they don't apply the skills to their own departments' data.

1. **Diagnose.** One authentic context, with lots of library-specific detail, has tied the skills to libraries.
2. **Multiply contexts.** He adds short tasks on parking permits and waste collection data, each needing the same core moves: check for missing data, compare groups fairly, and chart a trend.
3. **Trim the detail.** He removes columns that are realistic but irrelevant, such as branch phone numbers.
4. **Prompt abstraction.** After each task, learners complete: "In every dataset, before comparing groups, I need to…"
5. **Test in a new context.** The final task uses each learner's own department data, which is the real target.

## Real-world applications

- **Vocational education:** Apprentices rotate across several workplaces and keep a log of how the same technique adapts to each.
- **Classroom projects:** A science project is paired with a short second project in a different context, and pupils write what the two had in common.
- **Corporate training:** A leadership programme uses participants' real challenges but adds structured comparison across participants' cases.

## Common misconceptions

- **"Authentic tasks guarantee transfer."** They reduce the distance to one target context, but can bind knowledge to it.
- **"More realistic detail is always better."** Irrelevant detail can distract from the structure and reduce transfer.
- **"The situated view means abstraction is pointless."** Most researchers now combine context-rich learning with explicit abstraction.

## How strong is the evidence?

- **Established**: Adding interesting but irrelevant material reduced transfer performance (Mayer, Heiser & Lonn, 2001). Realism that distracts from the structure carries a real risk.
- **Contested**: The situated critique of cognitive accounts of transfer. It raised important points about context and activity, but researchers still disagree about how far it undermines the idea of transferable knowledge.

As design advice: authentic tasks plausibly help transfer to the specific target context they resemble. Whether authenticity as such improves far transfer is not something you should assume, so pair authentic tasks with several contexts and explicit abstraction, as described above.`,
          keyTerms: [
            {
              term: "Situated perspective",
              definition: "A view of learning in which knowing is part of activity in particular settings, tools and communities.",
            },
            {
              term: "Authentic task",
              definition: "A learning task that resembles the real situations in which the knowledge will be used.",
            },
            {
              term: "Seductive details",
              definition: "Interesting but irrelevant material added to a lesson, which can reduce understanding and transfer.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Redesign an authentic task",
            prompt: "Choose an authentic task you use or have experienced, such as a project, case study or simulation. Identify what it makes authentic, what it may bind knowledge to, and redesign it using several contexts and explicit abstraction.",
            guidance: `A strong answer:

- Names the target situations where the learning should eventually be used.
- Identifies which context dimensions (functional, physical, social, modality) the task already matches.
- Points out irrelevant but realistic detail that could distract from the structure.
- Adds at least one more context that shares the structure but differs on the surface.
- Includes a comparison or abstraction prompt and a final task in an unseen context.
- Treats any benefit for far transfer as something to check, not assume, since authenticity mainly brings learning closer to one target context.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A financial-literacy course uses one long, detailed simulation of running a fictional surf shop, complete with weather, staff gossip and customer stories. Learners enjoy it, but they struggle to apply cash-flow ideas to a household budget.",
              prompt: "Which redesign is most consistent with this lesson?",
              options: [
                "Remove all realistic contexts and teach only the cash-flow formulas, so nothing distracts from the maths",
                "Make the surf-shop simulation longer and more detailed, so learners meet more cash-flow situations within it",
                "Add tasks in two other contexts, cut irrelevant story detail, and ask learners to state the shared cash-flow principle",
                "Replace the simulation with a lecture on household budgets, since that is the exact context learners struggled with",
              ],
              answer: 2,
              feedback: [
                "Pure abstraction risks inert knowledge without meaning.",
                "More detail risks deeper binding and more seductive details.",
                "Correct: several contexts plus abstraction reduces context binding, and trimming detail reduces distraction.",
                "This swaps one context for another without building a transferable principle.",
              ],
              explain: "Authenticity helps when it brings learning closer to target use without binding it to one surface or burying the structure in irrelevant detail.",
            },
            {
              type: "single",
              prompt: "Which statement best represents the current state of the situated versus cognitive debate?",
              options: [
                "The cognitive view has been proven wrong by studies showing that learning is tied to its context",
                "The debate showed that transfer does not exist, since all learning is bound to its setting",
                "The situated view has been proven wrong by laboratory studies showing that abstract schemas transfer",
                "Many see the views as complementary: context shapes learning, and abstraction supports transfer",
              ],
              answer: 3,
              feedback: [
                "Evidence on comparison and abstraction supports parts of the cognitive view.",
                "Neither side claimed that; they disagreed about how to describe and promote it.",
                "Its points about context and activity remain influential.",
                "Correct: most practical designs now combine context-rich learning with explicit abstraction.",
              ],
              explain: "The debate is best seen as unresolved in theory but converging in practice on designs that combine both insights.",
            },
          ],
          takeaways: [
            "Situated views argue that knowing is part of activity in context; cognitive views focus on transferable representations.",
            "Authentic tasks reduce distance to a target context but can bind knowledge to it and add distracting detail.",
            "Combine several authentic contexts with explicit abstraction and a final unseen context.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Nurses on a training course can calculate each type of drip rate on its own worksheet, but on mixed cases they often choose the wrong formula.",
            prompt: "Which change targets the actual problem most directly?",
            options: [
              "Remove calculations from the course and rely on the hospital's infusion software to work out drip rates",
              "Add more blocked worksheets for each formula until nurses are fully fluent with every one",
              "Give a lecture on the history of drip-rate formulas and how each one was first developed",
              "Interleave the calculation types and ask nurses to name the formula, and why, before calculating",
            ],
            answer: 3,
            feedback: [
              "This avoids rather than solves the transfer problem.",
              "More blocked practice keeps the choice hidden, which is the skill they lack.",
              "History does not train the choice of formula.",
              "Correct: the failure is in choosing a method, and interleaving trains that discrimination.",
            ],
            explain: "Blocked practice never asks learners to choose. Interleaving does, which is why it helps with mixed, real-world cases.",
          },
          {
            type: "single",
            prompt: "In Kornell and Bjork (2008), what did most participants believe about their learning of painters' styles?",
            options: [
              "That interleaving had helped more, which matched their scores on the new paintings",
              "That they had learned little from either schedule, as the styles were too alike",
              "That blocking had helped more, though interleaving gave better classification of new paintings",
              "That neither schedule made any difference to how well they learned the styles",
            ],
            answer: 2,
            feedback: [
              "Their beliefs favoured blocking, not interleaving.",
              "They learned under both, and their beliefs favoured blocking.",
              "Correct: learners' beliefs ran opposite to their performance.",
              "Their beliefs clearly favoured blocking.",
            ],
            explain: "This mismatch is why learners and teachers often abandon interleaving: fluency during blocked practice is mistaken for learning.",
          },
          {
            type: "order",
            prompt: "Put these representations of fractions in a concreteness-fading order.",
            items: [
              "Cutting real pizzas into equal slices and sharing them",
              "Drawing circles divided into equal sectors",
              "Using a number line with fractions marked on it",
              "Writing and comparing fractions such as 3/4 and 2/3 in symbols",
            ],
            explain: "The sequence moves from physical, meaningful objects through simplified diagrams to formal symbols, keeping each step linked to the last.",
          },
          {
            type: "multi",
            prompt: "Which design choices reduce the risk that an authentic task binds knowledge to a single context? Select all that apply.",
            options: [
              "Ending with a task in a context learners haven't seen",
              "Using two or three contexts that share the target structure",
              "Adding more realistic but irrelevant detail to increase engagement",
              "Prompting learners to state the shared principle after each task",
              "Using one rich context throughout so learners know it deeply",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: an unseen context tests and practises transfer.",
              "Correct: several contexts separate the structure from any one surface.",
              "Irrelevant detail can distract and reduce transfer (Mayer, Heiser & Lonn, 2001).",
              "Correct: explicit abstraction helps learners represent the structure.",
              "A single rich context is exactly what can bind knowledge to that context. Varying contexts separates structure from surface.",
            ],
            explain: "Several contexts, explicit abstraction and an unseen final context keep authenticity's benefits while limiting context binding. Irrelevant detail and a single context work against this.",
          },
          {
            type: "scenario",
            scenario: "Brunmair and Richter's (2019) meta-analysis is cited in a staff meeting as proof that 'interleaving works for everything'.",
            prompt: "Which correction is most accurate?",
            options: [
              "The meta-analysis found that interleaving helps only with word lists, and not with maths problems or visual categories",
              "The meta-analysis found that interleaving never helps once the quality of the included studies is accounted for",
              "The meta-analysis was about spacing out study sessions over time, and did not test interleaving at all",
              "It found a real but variable benefit: strongest for similar categories, possibly absent or negative for others",
            ],
            answer: 3,
            feedback: [
              "Word lists were an example where it may not help.",
              "It found a real benefit on average.",
              "It was specifically about interleaved learning and its moderators.",
              "Correct: the benefit depends on the material.",
            ],
            explain: "Meta-analyses of moderators are useful precisely because they show where an effect is strong and where it is weak.",
          },
          {
            type: "fill",
            prompt: "Interesting but irrelevant material added to a lesson, which can reduce transfer, is often called ____ details.",
            accept: ["seductive"],
            explain: "Mayer, Heiser and Lonn (2001) found that seductive details reduced transfer performance.",
          },
        ],
      },
    },
    {
      id: "measuring-transfer",
      title: "Measuring transfer",
      summary: "Writing near, far and preparation-for-future-learning items, choosing controls, delays and counterbalancing, computing effect sizes, and spotting threats to validity.",
      lessons: [
        {
          id: "designing-transfer-measures",
          title: "Designing transfer measures",
          objectives: [
            "Design isomorphic near-transfer items and far-transfer items for a given learning goal",
            "Write a scoring guide for open-ended transfer responses",
            "Calculate separate near and far transfer scores from item-level data",
          ],
          body: `A transfer study is only as good as its transfer test. If the "far" items are really practice items in disguise, the study will overstate transfer. If they are so far that they need knowledge nobody taught, it will understate it. Designing the measure is where most of the intellectual work of a transfer study happens.

## Start with a blueprint

Before writing items, write a **test blueprint**: a table listing what was taught, what each item requires, and where each item sits on the transfer continuum. A minimal blueprint has four columns: item, target principle, distance (retention, near or far), and how it differs from the instruction. That last column forces you to say exactly why an item counts as near or far, using the context dimensions from module 1.

## Near-transfer items: isomorphs

An **isomorphic problem** has the same underlying structure as a practised problem but different surface features. Isomorphs are the standard near-transfer item. To write one:

1. Take a practised problem and identify its structure: the relations, not the numbers or objects.
2. Change the cover story, the quantities and the wording.
3. Keep the structure and the required method identical.
4. Check that no sentence or number is copied from the practice materials.

## Far-transfer items

Far-transfer items change more dimensions. They might use the principle in a different domain, require learners to recognise that the principle applies without any cue, ask for a different response format such as an explanation or a design, or come after a long delay. Good far items share three properties:

- **They need the target principle.** Someone who has not learned it should not be able to solve the item by general knowledge or common sense.
- **They are solvable.** They don't depend on extra knowledge the instruction didn't provide, unless you are deliberately measuring preparation for future learning.
- **They don't cue the method.** No chapter titles, no keywords copied from the lessons.

## PFL items

As module 3 showed, a **preparation-for-future-learning** item embeds a short resource, such as a worked example or half a page of text, and asks learners to use it on a new problem. It measures how well prior instruction prepared them to learn the new content.

## Scoring guides

Far-transfer responses are often open-ended, so you need a **scoring guide** that two raters can apply consistently. A good guide gives full credit for using the target principle correctly, partial credit for recognising the principle but misapplying it, and no credit for surface-level or unrelated reasoning, with an anchor example for each level. Have a second person score a sample independently and compare. Disagreements usually reveal a vague criterion.

## Score near and far separately

Always report near and far scores separately. A combined score lets strong near-transfer performance hide weak far transfer. The code exercise below asks you to compute both.

## Worked example

Imagine Kai, who has taught a workshop on "fair comparison" to junior analysts: before comparing two groups, check that they are measured the same way and over the same period.

His blueprint has eight items:

| Item | Distance | How it differs from instruction |
|---|---|---|
| N1–N4 | Near | Isomorphs: sales figures by region, same format, new numbers |
| F1 | Far | Compares hospital waiting times; different domain, no cue |
| F2 | Far | Asks for a written critique of a news headline |
| F3 | Far | Embedded in a project brief two months later |
| F4 | Far (PFL) | Includes a short text on seasonal adjustment, then a new problem needing it |

For F2 his scoring guide awards 2 points for identifying that the groups were measured differently, 1 point for a vague concern about fairness, and 0 for comments on the topic only. A colleague double-scores ten responses, and they agree on nine.

## Real-world applications

- **Classroom assessment:** A teacher tags each end-of-unit question as near or far and reports both scores to the department.
- **Workplace evaluation:** A training team adds two unseen, realistic scenarios to its post-course check, scored with a shared guide.
- **Research:** A study preregisters which items are near and which are far before collecting data.

## Common misconceptions

- **"Changing the numbers makes it a far item."** Changing numbers or names makes an isomorph at most: near transfer.
- **"A harder item is a farther item."** Difficulty and distance are different. A far item can be easy if learners notice the principle.
- **"One total score is enough."** Combining near and far scores hides the pattern that matters most.

## How strong is the evidence?

- **Established**: Gains tend to shrink as test items become less similar to training, so the distance of each item strongly affects conclusions. This pattern recurs across the research in modules 2 and 3.
- **Established**: Measures made by researchers tend to be associated with larger reported effects than independent measures (Cheung & Slavin, 2016). Close alignment between instruction and test is one plausible reason.
- **Contested**: There is no agreed standard for how different an item must be to count as "far". Make your criteria explicit so readers can judge.`,
          keyTerms: [
            {
              term: "Isomorphic problem",
              definition: "A problem with the same structure as a practised one but different surface features.",
            },
            {
              term: "Test blueprint",
              definition: "A table mapping each test item to the principle it measures and its transfer distance.",
            },
            {
              term: "Scoring guide",
              definition: "Criteria and anchor examples that let different raters score open responses consistently.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Score near and far transfer separately",
            prompt: "Each item in `items` has an `id`, a `type` (`\"near\"` or `\"far\"`) and a correct `key`. A learner's answers are an object mapping item ids to their answer. Write `scoreTransfer(items, answers)` that returns an object `{ near, far }` giving the **proportion correct** for each type. A missing answer counts as wrong. The fictional learner `ana` is provided for testing.",
            starter: `const items = [
  { id: "n1", type: "near", key: "B" },
  { id: "n2", type: "near", key: "D" },
  { id: "n3", type: "near", key: "A" },
  { id: "n4", type: "near", key: "C" },
  { id: "f1", type: "far", key: "A" },
  { id: "f2", type: "far", key: "C" },
  { id: "f3", type: "far", key: "D" },
  { id: "f4", type: "far", key: "B" },
];
const ana = { n1: "B", n2: "D", n3: "A", n4: "B", f1: "A", f2: "B", f4: "B" };

function scoreTransfer(items, answers) {
  // Count correct answers and totals for each type, then divide.
  return { near: 0, far: 0 };
}
`,
            solution: `const items = [
  { id: "n1", type: "near", key: "B" },
  { id: "n2", type: "near", key: "D" },
  { id: "n3", type: "near", key: "A" },
  { id: "n4", type: "near", key: "C" },
  { id: "f1", type: "far", key: "A" },
  { id: "f2", type: "far", key: "C" },
  { id: "f3", type: "far", key: "D" },
  { id: "f4", type: "far", key: "B" },
];
const ana = { n1: "B", n2: "D", n3: "A", n4: "B", f1: "A", f2: "B", f4: "B" };

function scoreTransfer(items, answers) {
  const correct = { near: 0, far: 0 };
  const total = { near: 0, far: 0 };
  for (const item of items) {
    total[item.type] += 1;
    if (answers[item.id] === item.key) correct[item.type] += 1;
  }
  return { near: correct.near / total.near, far: correct.far / total.far };
}
`,
            tests: [
              {
                name: "Ana's near score is 0.75",
                check: "scoreTransfer(items, ana).near === 0.75",
              },
              {
                name: "Ana's far score is 0.5 (missing f3 counts as wrong)",
                check: "scoreTransfer(items, ana).far === 0.5",
              },
              {
                name: "A perfect learner scores 1 on both",
                check: "(() => { const p = { n1: 'B', n2: 'D', n3: 'A', n4: 'C', f1: 'A', f2: 'C', f3: 'D', f4: 'B' }; const s = scoreTransfer(items, p); return s.near === 1 && s.far === 1; })()",
              },
              {
                name: "A blank answer sheet scores 0 on both",
                check: "(() => { const s = scoreTransfer(items, {}); return s.near === 0 && s.far === 0; })()",
              },
              {
                name: "Works when near and far item counts differ (3 near, 2 far)",
                check: "(() => { const it = [{ id: 'a', type: 'near', key: 'A' }, { id: 'b', type: 'near', key: 'B' }, { id: 'c', type: 'near', key: 'C' }, { id: 'd', type: 'far', key: 'D' }, { id: 'e', type: 'far', key: 'E' }]; const s = scoreTransfer(it, { a: 'A', d: 'D' }); return Math.abs(s.near - 1 / 3) < 1e-9 && s.far === 0.5; })()",
              },
            ],
            hints: [
              "Keep two small objects, one for correct counts and one for totals, both keyed by type.",
              "Loop over the items, not the answers, so that missing answers are still counted in the total.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A researcher writes a 'far-transfer' item by taking a practice problem about mixing paint, changing it to mixing concrete with new quantities and new wording, but the same structure and method.",
              prompt: "How should this item be classified?",
              options: [
                "A PFL item: it requires learning about the properties of concrete",
                "Far transfer: it is about a different material in a different trade",
                "Retention: it is the same problem, just set in a different trade",
                "Near transfer: it is an isomorph with a changed cover story",
              ],
              answer: 3,
              feedback: [
                "Nothing new needs to be learned; no resource is embedded.",
                "A different material is a surface change. Every context dimension stays near.",
                "The numbers, wording and cover story all changed, so it is not the same problem, though its structure is.",
                "Correct: the surface details changed while the structure and method stayed the same, which is what makes an isomorph.",
              ],
              explain: "Changing the cover story, numbers and wording while keeping the structure and method makes an isomorph, the standard near-transfer item. Keeping the original numbers and wording would make it closer to retention.",
            },
            {
              type: "single",
              prompt: "Why should near and far transfer scores be reported separately?",
              options: [
                "Journals require separate scores for every transfer study they publish",
                "Reporting separately makes the results look more impressive to readers",
                "A combined score can let strong near transfer hide weak or absent far transfer",
                "Far items are always harder, so they must be weighted more in a total",
              ],
              answer: 2,
              feedback: [
                "The reason is about interpretation, not a universal rule.",
                "Separate reporting is about honesty, and it often makes results look less impressive.",
                "Correct: separate scores show the gradient across distance, which is often the key finding.",
                "Distance and difficulty are different; weighting is a separate decision.",
              ],
              explain: "Gains usually shrink with distance. Only separate scores reveal that pattern.",
            },
          ],
          takeaways: [
            "Start with a blueprint stating each item's principle, distance and how it differs from instruction.",
            "Isomorphs measure near transfer; far items need the principle, must be solvable and must not cue the method.",
            "Use a scoring guide with anchor examples, double-score a sample, and report near and far scores separately.",
          ],
        },
        {
          id: "experimental-designs-for-transfer",
          title: "Experimental designs for transfer",
          objectives: [
            "Choose an appropriate control condition for a transfer study",
            "Plan delays and counterbalanced test forms",
            "Calculate group means and Cohen's d for near and far transfer scores",
          ],
          body: `Suppose your redesigned unit uses comparison and interleaving, and you want to know whether it improves transfer. "Pupils did well on the far items" is not enough. Did they do *better* than they would have otherwise? Answering that needs a design.

## Control conditions

A transfer claim is always comparative. The **control condition** defines what you are comparing against, and it shapes what the result means.

- **No-contact control:** the comparison group receives nothing. This shows whether the intervention beats doing nothing, which is rarely the real question, and it leaves expectation, novelty and extra practice uncontrolled.
- **Business-as-usual control:** the comparison group receives normal teaching. This answers a practical question: is the new approach better than what we already do?
- **Active control:** the comparison group receives an alternative of similar time, effort and appeal, differing only in the feature you are testing. For example, both groups study the same two cases, but only one compares them. This isolates the mechanism.

Module 2 showed how much this matters in brain training. Weak controls make interventions look better than they are.

## Assignment

**Random assignment** of learners, or of whole classes, to conditions is the strongest way to make groups comparable at the start. If you can't randomise, a pre-test helps you check whether groups started at similar levels. But it cannot rule out every difference between them. Assigning whole classes but analysing individual pupils also overstates precision, because pupils in a class share a teacher and environment. With a small number of classes, be cautious.

## Delays

Many transfer benefits, like those of interleaving and retrieval practice, appear on **delayed tests** and may be absent or reversed on immediate tests. A good transfer study includes at least one delayed test, chosen to match how long the learning needs to last. If you can, include both an immediate and a delayed test, and report both.

## Counterbalancing

If you use a pre-test and a post-test, the two forms will never be exactly equally hard. If everyone gets form A first, a gain might just mean that form B was easier. **Counterbalancing** solves this. Half the learners in each condition take form A first and form B second, and the other half take the reverse. Differences between forms then cancel out across the design instead of masquerading as learning.

The same logic applies to within-subject designs, where each learner experiences both conditions. For example, a learner might study topic 1 with interleaving and topic 2 with blocking. Counterbalance which topic gets which condition, and which comes first.

## Analysing the results

For each group, compute the **mean** and **standard deviation** of near and far scores separately. Then compute a standardised effect size such as **Cohen's d**: the difference between group means divided by the pooled standard deviation. Cohen (1992) suggested 0.2, 0.5 and 0.8 as rough conventions for small, medium and large effects, and intended them as defaults, not universal benchmarks. Kraft (2020) argued that, for causal studies of education interventions with standardised achievement outcomes, much smaller effects matter: roughly under 0.05 is small, 0.05 to under 0.20 medium, and 0.20 or more large. Interpret d in light of the design, the measure and the cost, not against a single table.

## Worked example

Imagine a fictional pilot with eight learners per group. The case-comparison group studied two cases side by side; an active control group studied the same cases separately. Each learner sat a near test (10 points) and a far test (10 points) one week later.

| Group | Near scores | Far scores |
|---|---|---|
| Case comparison | 8, 9, 7, 10, 9, 8, 9, 10 | 5, 6, 4, 7, 5, 6, 3, 4 |
| Control | 6, 7, 6, 8, 7, 6, 8, 8 | 4, 5, 3, 6, 5, 4, 3, 2 |

The near means are 8.75 and 7; the far means are 5 and 4. The code exercise asks you to compute d for both. You should find a much larger d for near than for far transfer. Two cautions apply. With eight per group, estimates are very imprecise. And researcher-made tests and small samples tend to produce larger effects (Cheung & Slavin, 2016), so these values would probably shrink in a bigger study with an independent measure.

## Real-world applications

- **School department trial:** Two teachers swap which of their classes gets interleaved homework in each half-term, counterbalancing class and topic.
- **Corporate training:** A new module is rolled out to half of the regions first, with the others continuing the old module, and both are tested on the same unseen scenarios a month later.
- **Online course:** Learners are randomly shown either a comparison activity or a matched reading, with a delayed far-transfer quiz.

## Common misconceptions

- **"A pre-test/post-test gain shows the intervention worked."** Without a control group, gains could come from maturation, practice with the test, or other teaching.
- **"Any control group will do."** A no-contact control answers a different, weaker question than an active control.
- **"A d of 0.8 is always large."** Cohen's labels were rough defaults. In real education settings, much smaller effects can be important (Kraft, 2020).

## How strong is the evidence?

- **Established**: Random assignment with an appropriate control is the strongest basis for causal claims about an intervention, and weak controls inflate apparent effects.
- **Established**: Published articles, small-scale trials, researcher-made measures and quasi-experimental designs are associated with larger reported effect sizes (Cheung & Slavin, 2016).
- **Contested**: How to interpret effect-size magnitudes. Cohen's (1992) conventions and Kraft's (2020) education benchmarks give very different answers, and both authors stress context.`,
          keyTerms: [
            {
              term: "Active control",
              definition: "A comparison condition matched for time, effort and appeal, differing only in the feature being tested.",
            },
            {
              term: "Counterbalancing",
              definition: "Varying the order of conditions or test forms so order effects cancel out across the design.",
            },
            {
              term: "Cohen's d",
              definition: "The difference between two group means divided by their pooled standard deviation.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Compare groups with Cohen's d",
            prompt: `Complete three functions for the fictional pilot in the lesson.

- \`mean(xs)\` returns the average.
- \`sd(xs)\` returns the **sample** standard deviation, dividing the sum of squared deviations by \`n − 1\`.
- \`cohensD(a, b)\` returns \`(mean(a) − mean(b)) / pooled\`, where \`pooled = sqrt(((na − 1)·sd(a)² + (nb − 1)·sd(b)²) / (na + nb − 2))\`.

The tests round to two decimal places. Compare the near and far effect sizes when you are done.`,
            starter: `const comparisonNear = [8, 9, 7, 10, 9, 8, 9, 10];
const controlNear = [6, 7, 6, 8, 7, 6, 8, 8];
const comparisonFar = [5, 6, 4, 7, 5, 6, 3, 4];
const controlFar = [4, 5, 3, 6, 5, 4, 3, 2];

function mean(xs) {
  // your code
}

function sd(xs) {
  // sample standard deviation (divide by n - 1)
}

function cohensD(a, b) {
  // difference in means divided by the pooled standard deviation
}
`,
            solution: `const comparisonNear = [8, 9, 7, 10, 9, 8, 9, 10];
const controlNear = [6, 7, 6, 8, 7, 6, 8, 8];
const comparisonFar = [5, 6, 4, 7, 5, 6, 3, 4];
const controlFar = [4, 5, 3, 6, 5, 4, 3, 2];

function mean(xs) {
  return xs.reduce((s, x) => s + x, 0) / xs.length;
}

function sd(xs) {
  const m = mean(xs);
  const ss = xs.reduce((s, x) => s + (x - m) ** 2, 0);
  return Math.sqrt(ss / (xs.length - 1));
}

function cohensD(a, b) {
  const na = a.length;
  const nb = b.length;
  const pooled = Math.sqrt(((na - 1) * sd(a) ** 2 + (nb - 1) * sd(b) ** 2) / (na + nb - 2));
  return (mean(a) - mean(b)) / pooled;
}
`,
            tests: [
              {
                name: "Near means are 8.75 and 7",
                check: "mean(comparisonNear) === 8.75 && mean(controlNear) === 7",
              },
              {
                name: "Sample SD of controlNear is about 0.93",
                check: "Math.abs(sd(controlNear) - 0.926) < 0.001",
              },
              {
                name: "Near-transfer d is 1.78",
                check: "cohensD(comparisonNear, controlNear).toFixed(2) === '1.78'",
              },
              {
                name: "Far-transfer d is 0.76",
                check: "cohensD(comparisonFar, controlFar).toFixed(2) === '0.76'",
              },
              {
                name: "Pools correctly with unequal group sizes and SDs (d = 0.23)",
                check: "cohensD([2, 4, 6, 8, 10, 12, 14, 16], [7, 8, 9]).toFixed(2) === '0.23'",
              },
            ],
            hints: [
              "For sd, first compute the mean, then sum (x − mean)² over all values.",
              "Remember to divide by xs.length − 1, not xs.length.",
              "In cohensD, square each SD before weighting it by (n − 1).",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A study gives all learners test form A before an intervention and form B afterwards. There is no control group. Scores rise sharply from A to B, and the authors conclude the intervention worked.",
              prompt: "What is one important problem with the test forms, and the fix?",
              options: [
                "Pre-tests always cause gains, so drop the pre-test and compare post-test scores only",
                "Form difficulty can't matter, because both forms were written to test the same topic",
                "Form B may be easier than form A; counterbalance the forms so half the learners take B first",
                "The rise proves the intervention worked, because every learner improved from form A to form B",
              ],
              answer: 2,
              feedback: [
                "Pre-test practice can contribute, but the form order is the clearer flaw here, and pre-tests have value.",
                "Two forms on the same topic are never exactly equally hard.",
                "Correct: with everyone taking A then B, any difference in form difficulty is mixed up with the effect of time and the intervention. Counterbalancing separates them. A control group would also be needed for a causal claim.",
                "A rise for everyone fits an easier form B, practice with the test, or ordinary learning over time just as well.",
              ],
              explain: "When everyone takes the same form first, form difficulty is confounded with time. Counterbalancing removes that confound; adding a control group would address the other alternative explanations.",
            },
            {
              type: "single",
              prompt: "Which control condition best isolates whether *comparing* cases, rather than simply seeing them, improves transfer?",
              options: [
                "A group that studies two different cases for exactly the same amount of time",
                "A group that receives no instruction and simply takes the transfer test",
                "A group that studies the same cases for the same time but separately",
                "A group that does an unrelated puzzle for the same time instead",
              ],
              answer: 2,
              feedback: [
                "Different cases add a second difference, so you can't attribute the effect to comparison.",
                "A no-contact group tests comparison plus content against nothing.",
                "Correct: an active control matched on material and time, differing only in comparison, isolates the mechanism.",
                "An unrelated task doesn't control for exposure to the cases.",
              ],
              explain: "An active control should differ from the treatment in one feature only: the feature you want to test.",
            },
          ],
          takeaways: [
            "Choose the control condition to match your question; active controls isolate mechanisms.",
            "Include delayed tests and counterbalance test forms and orders.",
            "Report means, SDs and Cohen's d for near and far scores separately, and interpret d in context (Cohen, 1992; Kraft, 2020).",
          ],
        },
        {
          id: "threats-to-validity",
          title: "Threats to validity in transfer studies",
          objectives: [
            "Identify common threats to internal, construct and external validity in transfer studies",
            "Explain how practice–test overlap and researcher-made measures can inflate transfer claims",
            "Propose design changes that reduce specific threats",
          ],
          body: `A **threat to validity** is any feature of a study that offers a plausible alternative explanation for its results, or limits how far they generalise. Transfer studies are especially exposed, because the claim they make, that learning carried over to something *different*, is easy to overstate. A checklist helps.

## Internal validity: did the intervention cause the difference?

- **Selection.** If groups differ at the start, for example because a keen teacher volunteered her class, differences at the end may reflect that. Random assignment is the main defence.
- **Attrition.** If more learners drop out of one condition, especially weaker ones, the remaining group looks better. Report how many started and finished in each group.
- **Regression to the mean.** Learners chosen because they scored unusually low will, on average, score higher next time even without help, because part of any extreme score is chance. A study that selects low scorers and reports their gains without a comparable control group will overstate the effect.
- **Testing effects.** Taking a pre-test is itself practice and a hint about what matters. If the pre-test resembles the far items, it may teach what the post-test then measures.
- **Expectation and novelty.** Learners and teachers who know they are trying something new may work harder. The "Hawthorne effect" is the popular name for this, although the original evidence for it is disputed. Active controls help regardless.

## Construct validity: is it really transfer?

These threats are specific to transfer research.

- **Practice–test overlap.** If far items share wording, numbers, cover story or surface layout with practice items (the target principle is shared by design), the "transfer" is partly retention. Pan and Rickard (2018) found retrieval-practice transfer was stronger when the final test called for the same answers as practice, which is a different kind of similarity but another reason to compare test items with practice items.
- **Teaching to the far test.** Instructors who know the far items may, without intending to, give examples that resemble them.
- **Mislabelled distance.** Items called "far" that sit near on most context dimensions. Profile each item with the taxonomy from module 1.
- **Researcher-made measures.** Measures built by the people who built the intervention tend to align closely with it. Cheung and Slavin (2016) found that researcher-made measures, along with small samples, quasi-experimental designs and publication in journals, are associated with larger reported effect sizes.

## External validity: does it generalise?

A laboratory study with university students, short materials and an immediate test tells you something real. It doesn't tell you what happens with thirteen-year-olds over a term, or with nurses on a ward. Gick and Holyoak's studies (module 2) are an example. They were powerful demonstrations, but their setting limits how far they can be generalised.

## Worked example

Imagine a fictional report from a training company: "Our negotiation workshop produced a 40% improvement in far transfer." You are asked to review it. You work through the checklist.

1. **Selection.** Participants were volunteers; the comparison group was colleagues who did not volunteer. *Threat: keen volunteers may differ.*
2. **Attrition.** Thirty started the workshop, eighteen completed the transfer test at the end of the day, and the report doesn't say who left early. *Threat: unknown attrition pattern.*
3. **Measure.** The far test was written by the workshop designers and used a negotiation scenario "from a different industry", but with the same structure and similar wording to the final practice case. *Threat: overlap and a researcher-made measure; this is closer to near transfer.*
4. **Delay.** The test was given the same afternoon. *Threat: no evidence of durability.*
5. **Your verdict.** Plausible near-transfer gains under favourable conditions; the far-transfer claim is not supported. You suggest an independent measure, a delayed test, random assignment where possible, and full reporting of attrition.

## Real-world applications

- **Reviewing vendor claims:** Use the checklist to question an education product's transfer evidence before buying.
- **Planning your own study:** Write a threats section before collecting any data, listing each threat and how you'll reduce it.
- **Peer review:** When reviewing a colleague's action-research report, ask for the item blueprint and attrition numbers.

## Common misconceptions

- **"Randomisation solves everything."** It helps with selection but not with overlap, mislabelled distance, attrition or researcher-made measures.
- **"Low scorers improving proves the support worked."** Regression to the mean predicts improvement anyway. You need a comparable control.
- **"A study can be free of threats."** Every study has some. The goal is to reduce the important ones and report the rest honestly.

## How strong is the evidence?

- **Established**: Regression to the mean, attrition and selection are well-understood sources of bias in intervention studies.
- **Established**: Researcher-made measures, small-scale trials, quasi-experimental designs and published articles are associated with larger effect sizes (Cheung & Slavin, 2016).
- **Contested**: The size and even the existence of a general "Hawthorne effect". The popular story has been questioned, so treat expectation effects as a reason for active controls rather than as a well-measured phenomenon.`,
          keyTerms: [
            {
              term: "Threat to validity",
              definition: "A plausible alternative explanation for a study's results, or a limit on how far they generalise.",
            },
            {
              term: "Regression to the mean",
              definition: "The tendency of extreme scores to be followed by less extreme ones, because part of any extreme score is chance.",
            },
            {
              term: "Practice–test overlap",
              definition: "Shared wording, numbers, cover story or surface layout between practice and test items, which can make retention look like transfer.",
            },
          ],
          resources: [
            {
              title: "Wikipedia: Internal validity",
              url: "https://en.wikipedia.org/wiki/Internal_validity",
              note: "Orientation to common threats to causal inference",
            },
            {
              title: "Wikipedia: Regression toward the mean",
              url: "https://en.wikipedia.org/wiki/Regression_toward_the_mean",
              note: "Why extreme scores drift back",
            },
          ],
          exercise: {
            type: "classify",
            title: "Name the threat",
            prompt: "Classify each problem from fictional transfer studies by the kind of validity it mainly threatens.",
            categories: ["Internal validity", "Construct validity", "External validity"],
            items: [
              {
                text: "Only the lowest-scoring pupils were selected, and their gains were reported without a control group",
                category: "Internal validity",
              },
              {
                text: "Twice as many learners dropped out of the control group as the intervention group",
                category: "Internal validity",
              },
              {
                text: "The 'far' items used the same numbers and wording as the practice items",
                category: "Construct validity",
              },
              {
                text: "The transfer test was written by the intervention's designers and closely mirrored the training",
                category: "Construct validity",
              },
              {
                text: "The study used university volunteers and 20-minute materials, and the claims are about secondary schools over a year",
                category: "External validity",
              },
              {
                text: "Results from one highly motivated school are presented as applying to all schools",
                category: "External validity",
              },
            ],
            explain: "Internal validity asks whether the intervention caused the difference. Construct validity asks whether the measure really captures transfer. External validity asks whether the result generalises to other people, settings and timescales.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A school selects the 30 pupils with the lowest reading-comprehension scores in autumn for a transfer-focused reading programme. In spring, their average score has risen markedly. There is no comparison group.",
              prompt: "What is the strongest alternative explanation for the rise?",
              options: [
                "Comprehension tests cannot measure transfer, so the spring scores must reflect something else entirely",
                "The pupils were cheating in spring, because they knew the programme was being evaluated",
                "The programme definitely worked, because scores rose markedly with no other change in teaching",
                "Regression to the mean, since pupils picked for very low scores tend to score higher next time anyway",
              ],
              answer: 3,
              feedback: [
                "Whether the test measures transfer is a separate question; the rise has a simpler explanation.",
                "There is no evidence of cheating. Regression to the mean, and ordinary growth from autumn to spring, are predictable alternative explanations.",
                "A rise alone can't separate the programme from regression, maturation and ordinary teaching.",
                "Correct: selecting on extreme scores makes some upward drift likely, depending on how reliable the test is, and there is no control to compare against.",
              ],
              explain: "Regression to the mean is a classic threat whenever participants are selected for extreme scores and there is no comparable control group.",
            },
            {
              type: "multi",
              prompt: "Which changes would reduce construct-validity threats in a transfer study? Select all that apply.",
              options: [
                "Profiling each item on the context dimensions and publishing the blueprint",
                "Checking that no far item shares wording, numbers, cover story or layout with practice",
                "Having an independent person write the far items, blind to the training materials",
                "Increasing the sample size so that the far-transfer estimate is more precise",
                "Adding a no-training control group to the same study",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Correct: an explicit profile shows whether 'far' items are really far.",
                "Correct: removing overlap stops retention from masquerading as transfer.",
                "Correct: independent items reduce alignment with the training.",
                "A larger sample improves precision but doesn't change what the items measure.",
                "A control group strengthens the causal claim, which is internal validity. It doesn't change whether the items measure transfer.",
              ],
              explain: "Construct validity is about whether the measure captures transfer. Independent items, explicit profiles and removing overlap address that directly. Sample size and control groups address other threats.",
            },
          ],
          takeaways: [
            "Check internal validity: selection, attrition, regression to the mean, testing and expectation effects.",
            "Check construct validity: practice–test overlap, mislabelled distance and researcher-made measures (Cheung & Slavin, 2016).",
            "Check external validity: who, what setting and what timescale the result really applies to.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A teacher's 'far-transfer' question asks pupils to calculate the speed of a cyclist. The practice questions asked for the speed of trains, using the same formula, units and layout.",
            prompt: "How should the item be described in a test blueprint?",
            options: [
              "Near transfer: an isomorph with a new cover story",
              "Retention: it is identical to the practice questions",
              "PFL: it requires pupils to learn about cycling first",
              "Far transfer: a different vehicle in a different setting",
            ],
            answer: 0,
            feedback: [
              "Correct: only the surface changed.",
              "The cover story differs, so it is not identical, but it is very close.",
              "There is no embedded resource or new content to learn.",
              "A new vehicle is a surface change; every context dimension stays near.",
            ],
            explain: "Isomorphs keep the structure and format and change the surface. They are the standard near-transfer item.",
          },
          {
            type: "single",
            prompt: "Why include a delayed test in a transfer study of interleaving?",
            options: [
              "Delayed tests are always easier, because learners have had time to consolidate what they learned",
              "Delays remove the need for a control group, because time itself acts as the comparison",
              "Immediate tests cannot measure transfer at all, only learners' short-term memory of the practice items",
              "Interleaving benefits often appear on delayed tests and can be absent or reversed immediately",
            ],
            answer: 3,
            feedback: [
              "Delayed tests are usually harder, because forgetting has occurred.",
              "Delays and controls address different questions; you need both.",
              "Immediate tests can measure transfer; they may just miss durable effects.",
              "Correct: Rohrer and Taylor (2007) found that interleaving looked worse during practice but better on a delayed test.",
            ],
            explain: "The outcome that matters is usually durable learning, so the test should come after a delay that matches how long learning must last.",
          },
          {
            type: "code",
            prompt: "Complete the last line so that `d` is Cohen's d.",
            language: "javascript",
            code: `const pooled = Math.sqrt(((na - 1) * sdA ** 2 + (nb - 1) * sdB ** 2) / (na + nb - 2));
const d = (meanA - meanB) / ____;`,
            accept: ["pooled"],
            explain: "Cohen's d divides the difference in means by the pooled standard deviation, which is computed on the line above.",
          },
          {
            type: "multi",
            prompt: "Which are threats to internal validity? Select all that apply.",
            options: [
              "More learners dropping out of one condition than the other",
              "Far items that share wording with practice items",
              "Selecting participants because of very low scores and reporting their gains without a control",
              "Comparing a volunteer group with non-volunteers",
              "Testing university students when the claim is about schools",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: differential attrition can make one group look better.",
              "This mainly threatens construct validity: the measure may not capture transfer.",
              "Correct: regression to the mean threatens the causal claim.",
              "Correct: selection differences can explain the outcome.",
              "This is a question of external validity: whether the result generalises to other people and settings.",
            ],
            explain: "Internal validity concerns whether the intervention caused the difference. Overlap between items is mainly a construct-validity problem, and testing an unrepresentative sample is an external-validity problem.",
          },
          {
            type: "order",
            prompt: "Put these steps for building a transfer test in a sensible order.",
            items: [
              "List the target principles taught",
              "Write a blueprint stating each item's distance and how it differs from instruction",
              "Write isomorphs and far items, checking for overlap with practice materials",
              "Write a scoring guide with anchor examples for open responses",
              "Have a second person double-score a sample and refine the guide",
            ],
            explain: "Principles come first, then the blueprint, then items, then scoring criteria, then a reliability check.",
          },
          {
            type: "short",
            prompt: "Explain what counterbalancing is and why a pre-test/post-test transfer study needs it.",
            modelAnswer: "Counterbalancing means varying the order of test forms (or conditions) across participants, so that half of each group takes form A first and form B second, and half the reverse. Two forms are never exactly equally hard. If everyone takes A first, a gain might reflect B being easier rather than learning. Counterbalancing spreads form difficulty evenly across the design so it can't masquerade as a treatment effect.",
            keyPoints: [
              "Varying the order of forms or conditions across participants",
              "Test forms differ in difficulty",
              "Without it, form difficulty is confounded with time or treatment",
              "Counterbalancing lets differences between forms cancel out",
            ],
          },
        ],
      },
    },
    {
      id: "reading-transfer-evidence",
      title: "Reading the evidence",
      summary: "How meta-analyses work and mislead, the far-transfer debate, a routine for appraising a single study, and how replication failures and publication bias distort the record.",
      lessons: [
        {
          id: "meta-analyses-and-the-far-transfer-debate",
          title: "Meta-analyses and the far-transfer debate",
          objectives: [
            "Explain what a meta-analysis does and the main ways it can mislead",
            "Interpret moderator findings such as those in Pan and Rickard (2018) and Brunmair and Richter (2019)",
            "Evaluate competing positions in the far-transfer debate",
          ],
          body: `Single studies are noisy. A **meta-analysis** combines the results of many studies on the same question into an overall estimate, usually an average effect size, and examines what makes effects larger or smaller. Several of the most important studies of transfer are meta-analyses. Reading them well is a core research skill.

## What a meta-analysis does

A meta-analysis typically:

1. **Searches** systematically for all relevant studies, published and, ideally, unpublished.
2. **Codes** each study: its design, sample, measures and outcomes.
3. **Computes** a standardised effect size for each study, such as Cohen's d.
4. **Combines** them into a weighted average, giving more weight to more precise studies, usually larger ones.
5. **Examines heterogeneity**: how much the effects vary beyond what chance would produce.
6. **Tests moderators**: features that predict larger or smaller effects, such as type of feedback or study quality.

Weighting matters. A tiny study with a huge effect should count for less than a large study with a modest one. The predict exercise below shows how much an average can change when studies are weighted by size.

## How meta-analyses can mislead

- **Garbage in, garbage out.** Averaging many weak studies produces a precise-looking estimate of a biased quantity. This is why Sala and Gobet (2017) stressed taking **study quality** into account.
- **Apples and oranges.** Standardised effect sizes from different samples, measures and designs are not directly comparable. Simpson (2017) warned that ranking interventions by their average effect size can mislead policy for exactly this reason.
- **Publication bias.** If null results are less likely to be published, the studies available to combine overstate the true effect. The next lessons return to this.
- **Hidden heterogeneity.** An average can conceal that an approach helps a lot in some conditions and not at all, or harms, in others.

## Moderators are often the real finding

For transfer, the average effect is often less useful than the moderators. Two examples from this course:

- Pan and Rickard (2018) found that retrieval-practice transfer was **moderate on average**, but stronger with **elaborated retrieval practice**, **response congruency** and **high success in practice**.
- Brunmair and Richter (2019) found that interleaving's benefit **varies a lot with the material**: strongest for similar categories, possibly absent or negative for others.

Each tells a designer what conditions to create, which the average alone cannot.

## The far-transfer debate

Meta-analyses sit at the centre of an ongoing argument.

- **The sceptical position.** Reviews of brain training, chess, music, working-memory and video-game training find little far transfer once study quality is considered (Sala & Gobet, 2017; Simons et al., 2016; Sala, Tatlidil & Gobet, 2018). On this view, far transfer of general cognitive skills is rare, and positive findings usually reflect weak designs.
- **The qualified position.** Others argue that far transfer may occur under specific conditions, such as long training, particular populations or particular outcomes, and that pooling very different programmes can hide this. They point to moderator analyses as the place to look.
- **The reframing position.** Some argue that the question is badly posed. Transfer is a matter of degree across many dimensions (Barnett & Ceci, 2002), and measures such as preparation for future learning (Bransford & Schwartz, 1999) may detect benefits that traditional far-transfer tests miss.

A defensible summary: strong claims of broad far transfer from general cognitive training are unsupported; narrower transfer of specific principles, under designed conditions, is well documented; and how to define and measure "far" remains contested.

## Worked example

Imagine Noor, a policy adviser, reading two fictional summaries. One says "Meta-analysis shows thinking-skills programmes have an average effect of 0.4." Another says "Effects were larger in studies with researcher-made measures and small samples, and near zero in large trials with standardised tests."

1. **Average versus moderators.** The second sentence matters more. It suggests the average is inflated by weaker studies, consistent with Cheung and Slavin (2016).
2. **What kind of outcome?** Were the outcomes near or far? She checks the coding and finds most outcomes were tasks similar to the programme's exercises.
3. **Comparability.** She avoids ranking this "0.4" against other interventions' averages, following Simpson (2017).
4. **Decision.** She recommends funding only a large trial with independent, far-transfer outcomes before any wider rollout.

## Real-world applications

- **School leadership:** When an evidence summary reports an average impact, look for the moderators and the quality of the underlying studies.
- **Training procurement:** Ask whether a vendor's cited meta-analysis separates near and far outcomes.
- **Research:** When planning a study, use meta-analytic moderators to choose conditions most likely to produce transfer.

## Common misconceptions

- **"A meta-analysis is the final word."** It is only as good as the studies it combines and the choices its authors make.
- **"A bigger average effect means a better intervention."** Effect sizes from different designs and measures aren't directly comparable (Simpson, 2017).
- **"Averaging cancels out bias."** If the bias runs in one direction, such as publication bias, averaging preserves it.

## How strong is the evidence?

- **Established**: Study features such as small samples and researcher-made measures are associated with larger effects, which can inflate meta-analytic averages (Cheung & Slavin, 2016).
- **Unsupported**: Broad far transfer from general cognitive training, such as brain training, chess or music, to general cognitive or academic ability. The quality-adjusted evidence does not support it.
- **Contested**: Whether far transfer occurs under specific, narrower conditions, and how "far" should be defined and measured.`,
          keyTerms: [
            {
              term: "Meta-analysis",
              definition: "A statistical synthesis of many studies on the same question, producing an overall effect estimate and testing moderators.",
            },
            {
              term: "Heterogeneity",
              definition: "Variation in effect sizes across studies beyond what chance alone would produce.",
            },
            {
              term: "Moderator",
              definition: "A study or participant feature that predicts larger or smaller effects.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Weighting changes the picture",
            language: "javascript",
            prompt: "Three fictional transfer studies report effect sizes and sample sizes. The code computes a simple average and an average weighted by sample size (a simplification; real meta-analyses weight by precision). What does it print?",
            code: `const studies = [
  { name: "A", d: 0.9, n: 20 },
  { name: "B", d: 0.3, n: 200 },
  { name: "C", d: 0.1, n: 400 },
];
const unweighted = studies.reduce((s, x) => s + x.d, 0) / studies.length;
const totalN = studies.reduce((s, x) => s + x.n, 0);
const weighted = studies.reduce((s, x) => s + x.d * x.n, 0) / totalN;
console.log("unweighted " + unweighted.toFixed(2) + ", weighted " + weighted.toFixed(2));`,
            accept: ["unweighted 0.43, weighted 0.19"],
            explain: "The simple average is (0.9 + 0.3 + 0.1) / 3 = 0.43. Weighted by sample size it is (18 + 60 + 40) / 620 = 0.19. The tiny study with the huge effect dominates the simple average but counts for little when precision is respected.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A meta-analysis of 'critical-thinking games' reports a medium average effect on 'transfer'. Most included studies were small, used tests written by the game designers, and tested immediately after play.",
              prompt: "What is the most appropriate reading?",
              options: [
                "The games reliably improve general critical thinking across subjects, settings and ages",
                "The games teach nothing that lasts beyond play, whatever the meta-analysis may report",
                "The average is likely inflated by features linked to larger effects, and the 'transfer' may be mostly near",
                "The biases of the individual studies cancel each other out in a pooled average like this",
              ],
              answer: 2,
              feedback: [
                "That leap ignores study quality and how close the outcomes were to the games themselves.",
                "The games may teach something; the question is what, and how far it carries.",
                "Correct: small samples and researcher-made measures are associated with larger effects (Cheung & Slavin, 2016), and immediate, designer-written tests are likely near.",
                "Combining many biased studies yields a precise estimate of a biased quantity. Biases that run the same way do not cancel.",
              ],
              explain: "Check the quality and distance of what was combined before trusting an average.",
            },
            {
              type: "single",
              prompt: "Why are moderator findings often more useful than the average effect for designing for transfer?",
              options: [
                "They always produce larger effects than the overall average, which makes the best designs look better",
                "They show when transfer is stronger or weaker, which tells a designer what conditions to create",
                "They remove publication bias, by separating the results of published and unpublished studies",
                "They make effect sizes from studies with different designs and measures directly comparable",
              ],
              answer: 1,
              feedback: [
                "Moderators can show smaller effects too.",
                "Correct: for example, elaborated retrieval practice and response congruency moderated retrieval-practice transfer (Pan & Rickard, 2018).",
                "Moderator analysis doesn't correct publication bias.",
                "Comparability problems remain (Simpson, 2017).",
              ],
              explain: "Averages tell you roughly how much on average; moderators tell you when, which is what a designer needs.",
            },
          ],
          takeaways: [
            "Meta-analyses combine weighted effect sizes and test moderators, but inherit the biases of the studies they include.",
            "For transfer, moderators such as response congruency, success during practice and type of material are often the most useful findings.",
            "Broad far transfer from general cognitive training is unsupported; how to define 'far' remains contested.",
          ],
        },
        {
          id: "reading-a-transfer-study-critically",
          title: "Reading a transfer study critically",
          objectives: [
            "Apply a structured set of questions to appraise a single transfer study",
            "Separate what a study shows from what its abstract or press coverage claims",
            "Write a balanced appraisal that names strengths, weaknesses and a calibrated conclusion",
          ],
          body: `Most people meet research through abstracts, press releases and summaries. Each step away from the method section tends to make claims bigger and caveats smaller. A fixed routine of questions protects you from that drift.

## Ten questions for a transfer study

1. **What exactly is claimed?** Write the claim in one sentence, including what transferred and to where.
2. **What was learned?** Name the specific content: a procedure, a principle or a strategy.
3. **What was the comparison?** No control, business as usual, or an active control?
4. **How were people assigned?** Randomly, by class, or by choice?
5. **How far were the transfer measures?** Profile them on the context dimensions. Look for overlap with practice materials.
6. **Who made the measures?** The intervention's designers, or someone independent?
7. **When was transfer tested?** Immediately, or after a meaningful delay?
8. **How big were the effects, separately for near and far?** Look at means, SDs, effect sizes and their uncertainty, not just p-values.
9. **Who dropped out?** Compare numbers at the start and at the end in each group.
10. **What was planned in advance?** Was the study preregistered? Were some outcomes reported and others not?

## A fictional study

The following study is **invented for teaching**. Any resemblance to a real paper is unintended.

> **"Learning to code improves mathematical reasoning: a transfer study."** Abstract: Sixty Year 6 pupils from two schools took part. School A's pupils (n = 32) completed a ten-week block-based coding course. School B's pupils (n = 28) continued normal lessons. Both schools took a mathematical reasoning test before and after. School A pupils improved significantly more (p = .03, d = 0.58). We conclude that coding instruction transfers to mathematical reasoning and recommend coding for all primary pupils.

The method section reveals more. The reasoning test was written by the research team and included items on sequences and patterns similar to coding puzzles. It was given in the final week of the course. Four of the 32 pupils in School A missed the post-test. School A's coding lessons replaced one weekly maths lesson, taught by an enthusiastic visiting specialist.

## Worked example

You apply the ten questions.

1. **Claim:** coding instruction transfers to mathematical reasoning, enough to justify coding for all primary pupils.
2. **Learned:** block-based coding skills, especially sequencing and pattern use.
3. **Comparison:** business as usual in a different school. The schools may differ in many ways.
4. **Assignment:** by school, not random. With one school per condition, school and treatment are completely confounded.
5. **Distance:** the test included sequence and pattern items resembling coding puzzles, so it is near on structure and close on several context dimensions. It is not clearly far.
6. **Measure:** researcher-made, which tends to inflate effects (Cheung & Slavin, 2016).
7. **Delay:** the final week of the course. There is no evidence of durability.
8. **Effect size:** d = 0.58 on a small, non-random comparison. There is no separate near and far breakdown, and no confidence interval is reported.
9. **Attrition:** four of 32 missing in one group, unexplained.
10. **Preregistration:** none mentioned.

Also note an **alternative explanation**: an enthusiastic specialist, novelty, and a swap that replaced a maths lesson with an activity that practised sequences.

**Balanced appraisal.** "This small, non-randomised two-school comparison found larger gains on a researcher-made reasoning test, given at the end of the course, for pupils who received coding instruction. Because school and treatment are confounded, the test overlaps with coding content and there is no delayed measure, the study is consistent with near transfer to pattern-based items but does not establish transfer to mathematical reasoning in general. A recommendation for all primary pupils is not supported. A randomised, multi-school trial with an independent, delayed far-transfer measure would be needed."

## Real-world applications

- **Staff briefings:** Before sharing a study with colleagues, write a two-sentence calibrated summary like the one above.
- **Journal clubs:** Assign each person two of the ten questions, then combine the answers.
- **Procurement:** Ask suppliers for the method section, not just the abstract.

## Common misconceptions

- **"Statistically significant means important and real."** A p-value below .05 in a small, confounded study says little about whether the claimed cause produced the effect.
- **"Peer review means the conclusions are sound."** Reviewers miss things, and abstracts often go beyond the data.
- **"If I can find flaws, the study is worthless."** All studies have limits. Calibrate: say what it does support.

## How strong is the evidence?

- **Established**: Non-random designs, researcher-made measures and small samples are associated with inflated effect sizes in education research (Cheung & Slavin, 2016).
- **Contested**: Whether learning to code transfers to mathematical reasoning. The fictional study above is no evidence either way, and module 7 shows how to judge such claims.`,
          keyTerms: [
            {
              term: "Confounding",
              definition: "When the treatment is mixed up with another factor, such as school, so their effects can't be separated.",
            },
            {
              term: "Calibrated conclusion",
              definition: "A conclusion stated with the strength the evidence justifies, no stronger and no weaker.",
            },
            {
              term: "Preregistration",
              definition: "Publicly recording a study's hypotheses, design and analysis plan before collecting data.",
            },
          ],
          resources: [
            {
              title: "Wikipedia: Preregistration",
              url: "https://en.wikipedia.org/wiki/Preregistration_(science)",
              note: "Orientation to why planning analyses in advance matters",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Appraise a second fictional study",
            prompt: `Read this invented abstract and write a balanced appraisal of 150–250 words using the ten questions.

> *"Mindful problem solving transfers to the workplace."* 120 new call-centre staff were randomly assigned to a two-day 'mindful problem solving' course or a two-day product-knowledge course. Three months later, supervisors rated each employee's problem solving on a 1–5 scale. The mindful group was rated higher (d = 0.35). Supervisors knew which course each employee had taken. 22 employees had left the company by the three-month point.`,
            guidance: `A strong appraisal:

- Notes the real strengths: random assignment, an active control (product knowledge), and a meaningful three-month delay in the real workplace, which makes this a genuinely far context on several dimensions.
- Identifies the main threat: supervisors were not blind to condition, so their ratings could reflect expectations rather than behaviour.
- Asks how the 22 leavers were distributed across groups and whether leavers differed, an attrition threat.
- Questions the construct: what does a single 1–5 rating of 'problem solving' capture?
- Interprets d = 0.35 cautiously, noting that the effect is between small and medium by Cohen's (1992) rough conventions but that rater bias could account for some or all of it.
- Ends with a calibrated conclusion and a concrete improvement, such as blind raters or objective performance indicators.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A study randomly assigns 40 classes to a transfer-focused science programme or business as usual. It reports a far-transfer effect but analyses 1,000 individual pupils as if they had been randomised one by one.",
              prompt: "What is the main concern?",
              options: [
                "Forty classes is too many for a transfer study, because differences between teachers will swamp any effect",
                "Business as usual is never an acceptable control, because the programme group always gets extra attention",
                "Classmates share a teacher and setting, which means treating them as independent overstates precision",
                "Far transfer can't be measured in science lessons, because science tasks are always close to what was taught",
              ],
              answer: 2,
              feedback: [
                "More classes improve the design; the issue is the analysis.",
                "Business as usual answers a practical question and is often appropriate.",
                "Correct: the unit of assignment was the class, so the analysis should account for clustering.",
                "Far transfer can be measured in any domain with suitable items.",
              ],
              explain: "When whole groups are assigned, the effective sample size can be much smaller than the number of pupils, depending on how similar pupils within a class are.",
            },
            {
              type: "single",
              prompt: "Which is the best calibrated summary of a small, non-random study with a researcher-made, immediate transfer test showing d = 0.6?",
              options: [
                "Strong evidence of a substantial transfer effect, of medium size on Cohen's benchmarks",
                "Consistent with a benefit on closely related tasks; broad transfer needs stronger designs",
                "Shows a medium transfer effect that will generalise to most other learners and settings",
                "Counts as fair evidence that the intervention has no real effect on transfer to later tasks",
              ],
              answer: 1,
              feedback: [
                "This is not strong evidence. Small samples, non-random groups and researcher-made, immediate tests all tend to inflate effects, whatever benchmark the size is compared with.",
                "Correct: it says what the study supports and what it doesn't.",
                "Nothing in a small, non-random study supports generalising to most learners or settings.",
                "A weak design makes the study weak evidence for a benefit. It is not evidence of no benefit.",
              ],
              explain: "Calibration means matching the strength of the claim to the strength of the design.",
            },
          ],
          takeaways: [
            "Use ten questions: claim, content, comparison, assignment, distance, measure maker, delay, effect sizes, attrition and preregistration.",
            "Abstracts and recommendations often outrun the method; read the method section.",
            "Write a calibrated appraisal: what the study supports, what it doesn't, and what would settle it.",
          ],
        },
        {
          id: "replication-and-publication-bias",
          title: "Replication and publication bias",
          objectives: [
            "Explain what the Open Science Collaboration (2015) found and what it implies for transfer research",
            "Describe how publication bias and small-study effects inflate the published evidence",
            "Calculate how filtering studies by significance changes an average effect",
          ],
          body: `Imagine twenty labs each test the same transfer intervention, and it truly has no effect. By chance, one or two will find a "significant" result. If those are the studies that get published, the literature will show a consistent positive effect that does not exist.

## Replication

A **replication** repeats a study, as closely as possible, to see whether its result holds. The Open Science Collaboration (2015) attempted replications of **100 published psychology studies**. The replications produced **weaker effects on average**, and **fewer than half were statistically significant**.

This does not mean the original studies were fraudulent, or that every non-replicated finding is false. A replication can fail by chance, or because of real differences in samples and settings. But the pattern shows that published effects, taken as a whole, tend to be larger than the effects that later studies find.

For transfer research the lesson is direct. Many transfer claims rest on one or two striking studies. Before building a curriculum on one, ask whether it has been independently replicated, with the same kind of far measure.

## Publication bias

**Publication bias** is the tendency for studies with positive or significant results to be published more often than studies with null results. It can happen because authors don't write up null results (the "file drawer"), because journals prefer striking findings, or because researchers choose which outcomes to report.

The effect on the evidence is systematic, not random. If only "successes" are visible, any average of the visible studies is pushed upwards. Meta-analysts try to detect and adjust for this, but no method can fully recover studies that were never reported.

## Small studies and big effects

Publication bias interacts with sample size. Small studies give noisy estimates. Only the ones that happen to overestimate the effect reach significance, so the small studies that get published tend to show large effects. This is one reason why Cheung and Slavin (2016) found that **small samples** are associated with **larger reported effect sizes** in education, alongside researcher-made measures, quasi-experimental designs and publication in journals.

## Reforms

Several practices aim to make the evidence more trustworthy:

- **Preregistration:** recording hypotheses, outcomes and analyses before data collection, so that readers can see which results were planned.
- **Registered reports:** journals agree to publish a study based on its design, before the results are known.
- **Open data and materials:** others can check analyses and reuse transfer measures.
- **Large, multi-site replications:** these reduce the noise that makes small-study effects possible.

## Worked example

Imagine Ines, who is reviewing a fictional literature on a "transfer through puzzles" programme. She finds eight studies: three published, with significant positive effects, and five in theses and conference papers, mostly null. The code exercise uses this fictional set.

1. **All eight studies.** The mean effect is about 0.24.
2. **Published only.** The three significant studies average 0.55.
3. **Interpretation.** Relying on the published studies alone would more than double the apparent effect. And this is with the unpublished studies found. In a real review, some would never be found at all.
4. **Conclusion.** Ines reports the full set, notes the gap, and calls the effect uncertain and probably small.

## Real-world applications

- **Evidence summaries:** Prefer reviews that search for unpublished studies and test for publication bias.
- **Your own work:** Preregister a simple plan for your capstone pilot, and report all outcomes, including the disappointing ones.
- **Staff training:** When a single dramatic study circulates, ask whether it has been replicated.

## Common misconceptions

- **"A failed replication proves the original was wrong."** One replication can also fail by chance or because of real differences. Patterns across replications are what count.
- **"Publication bias only matters in fraudulent research."** It arises from ordinary choices by authors and journals.
- **"Larger effects in small studies show small groups learn better."** The pattern more likely reflects noise plus selective publication.

## How strong is the evidence?

- **Established**: Replications of 100 published psychology studies found weaker effects on average, and fewer than half were statistically significant (Open Science Collaboration, 2015).
- **Established**: Small samples and other methodological features are associated with larger reported effects in education research (Cheung & Slavin, 2016).
- **Contested**: How far these replication rates apply to any particular field, such as transfer research, and how best to adjust meta-analyses for publication bias. Different methods give different answers.`,
          keyTerms: [
            {
              term: "Replication",
              definition: "Repeating a study as closely as possible to see whether its result holds.",
            },
            {
              term: "Publication bias",
              definition: "The tendency for significant or positive results to be published more often than null results.",
            },
            {
              term: "File drawer problem",
              definition: "Null results that are never written up or published, so they are missing from the evidence.",
            },
          ],
          resources: [
            {
              title: "Wikipedia: Publication bias",
              url: "https://en.wikipedia.org/wiki/Publication_bias",
              note: "Orientation to how and why publication bias arises",
            },
            {
              title: "Wikipedia: Replication crisis",
              url: "https://en.wikipedia.org/wiki/Replication_crisis",
              note: "Background to the wider debate about reproducibility",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "How much does publication bias inflate the average?",
            prompt: `Each fictional study has an effect size \`d\` and a p-value \`p\`. Write three functions:

- \`mean_d(studies)\` returns the mean \`d\`, rounded to 2 decimal places.
- \`published(studies)\` returns only the studies with \`p < 0.05\`, as if only those were published.
- \`inflation(studies)\` returns \`mean_d(published(studies)) - mean_d(studies)\`, rounded to 2 decimal places.`,
            starter: `studies = [
    {"id": 1, "d": 0.62, "p": 0.01},
    {"id": 2, "d": 0.05, "p": 0.70},
    {"id": 3, "d": 0.48, "p": 0.03},
    {"id": 4, "d": -0.10, "p": 0.55},
    {"id": 5, "d": 0.12, "p": 0.40},
    {"id": 6, "d": 0.55, "p": 0.04},
    {"id": 7, "d": 0.00, "p": 0.98},
    {"id": 8, "d": 0.18, "p": 0.20},
]

def mean_d(studies):
    # mean of d, rounded to 2 decimals
    pass

def published(studies):
    # keep only studies with p < 0.05
    pass

def inflation(studies):
    # published mean minus overall mean, rounded to 2 decimals
    pass
`,
            solution: `studies = [
    {"id": 1, "d": 0.62, "p": 0.01},
    {"id": 2, "d": 0.05, "p": 0.70},
    {"id": 3, "d": 0.48, "p": 0.03},
    {"id": 4, "d": -0.10, "p": 0.55},
    {"id": 5, "d": 0.12, "p": 0.40},
    {"id": 6, "d": 0.55, "p": 0.04},
    {"id": 7, "d": 0.00, "p": 0.98},
    {"id": 8, "d": 0.18, "p": 0.20},
]

def mean_d(studies):
    return round(sum(s["d"] for s in studies) / len(studies), 2)

def published(studies):
    return [s for s in studies if s["p"] < 0.05]

def inflation(studies):
    return round(mean_d(published(studies)) - mean_d(studies), 2)
`,
            tests: [
              {
                name: "Mean of all eight studies is 0.24",
                check: "mean_d(studies) == 0.24",
              },
              {
                name: "Three studies are 'published'",
                check: "len(published(studies)) == 3",
              },
              {
                name: "Published studies average 0.55",
                check: "mean_d(published(studies)) == 0.55",
              },
              {
                name: "Inflation is 0.31",
                check: "inflation(studies) == 0.31",
              },
            ],
            hints: [
              "Use sum(s[\"d\"] for s in studies) / len(studies), then round(..., 2).",
              "A list comprehension with if s[\"p\"] < 0.05 keeps the significant studies.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A widely shared study reports that a ten-minute 'analogy warm-up' doubles far transfer in maths. It had 24 participants. Two later studies with 300 participants each find small, non-significant effects.",
              prompt: "What is the most reasonable conclusion?",
              options: [
                "The original effect was probably an overestimate; the true effect, if any, is likely small",
                "The later studies prove that the warm-up has exactly zero effect on far transfer in maths",
                "The original study is correct, and the two later studies must have been badly run",
                "The studies cancel each other out, so the true effect is probably somewhere in the medium range",
              ],
              answer: 0,
              feedback: [
                "Correct: a small study with a dramatic effect, followed by larger studies with small effects, fits the pattern of inflated initial findings.",
                "Non-significant isn't the same as zero; a small effect remains possible.",
                "Nothing suggests the larger studies were flawed, and they are more precise.",
                "Precision matters; you can't just average a tiny study with two large ones equally.",
              ],
              explain: "Small initial studies tend to overestimate effects, and replications tend to find weaker effects (Open Science Collaboration, 2015).",
            },
            {
              type: "single",
              prompt: "How does preregistration help with the problems discussed in this lesson?",
              options: [
                "It shows which outcomes and analyses were planned, so it limits selective reporting",
                "It removes the need for replication, because the plan is checked before data collection",
                "It makes small samples as precise as large ones, because the analysis is fixed in advance",
                "It guarantees significant results, because the hypotheses are fixed before any data are seen",
              ],
              answer: 0,
              feedback: [
                "Correct: readers can compare what was planned with what was reported.",
                "Replication remains essential.",
                "Precision depends on sample size, not registration.",
                "Preregistration says nothing about the result.",
              ],
              explain: "Preregistration addresses selective reporting, one of the routes by which published evidence becomes biased.",
            },
          ],
          takeaways: [
            "Replications of 100 psychology studies found weaker effects on average, and fewer than half were significant (Open Science Collaboration, 2015).",
            "Publication bias and small-study effects push published averages upwards.",
            "Look for replications, unpublished studies and preregistration before trusting a transfer claim.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Why did Simpson (2017) warn against ranking interventions by their average effect sizes?",
            options: [
              "Averages are mathematically invalid whenever the studies being combined differ in sample size",
              "Only randomised trials report effect sizes, so most interventions cannot be ranked at all",
              "Effect sizes in education are always too small to matter for practical decisions",
              "Effect sizes from different samples, measures and designs are not directly comparable",
            ],
            answer: 3,
            feedback: [
              "Averages are valid calculations; comparing them across unlike studies is the problem.",
              "Many designs report effect sizes.",
              "Size isn't the issue; comparability is.",
              "Correct: differences in samples, measures and designs change effect sizes independently of how well an intervention works.",
            ],
            explain: "An effect of 0.4 on a researcher-made test in a small study is not the same as 0.4 on a standardised test in a large trial.",
          },
          {
            type: "scenario",
            scenario: "A review of a thinking-skills programme finds that effects are large in small studies with designer-made tests and near zero in large trials with independent standardised tests.",
            prompt: "What does this pattern most likely indicate?",
            options: [
              "The large trials were badly run, so their results can be ignored",
              "Standardised tests cannot detect the thinking skills the programme teaches",
              "Methodological features are inflating effects in the weaker studies",
              "The programme works only in small schools, where it is easier to run",
            ],
            answer: 2,
            feedback: [
              "Nothing suggests that; large independent trials are usually more trustworthy.",
              "Possible in principle, but the simpler explanation is study quality.",
              "Correct: this matches the pattern described by Cheung and Slavin (2016).",
              "Study size, not school size, is what differs.",
            ],
            explain: "When effects shrink as design quality rises, the best estimate is the one from the better designs.",
          },
          {
            type: "multi",
            prompt: "Which positions are part of the far-transfer debate as described in this module? Select all that apply.",
            options: [
              "Far transfer from brain training is well established by large independent trials",
              "Far transfer might occur under specific conditions that pooled averages hide",
              "Quality-adjusted reviews find little far transfer from general cognitive training",
              "Transfer is a matter of degree, so 'far' needs careful definition and measurement",
            ],
            answers: [1, 2, 3],
            feedback: [
              "This is not supported by the reviews discussed.",
              "Correct: this is the qualified position, looking to moderators.",
              "Correct: this is the sceptical position (Sala & Gobet, 2017; Simons et al., 2016).",
              "Correct: this is the reframing position, drawing on Barnett and Ceci (2002) and PFL.",
            ],
            explain: "The debate has sceptical, qualified and reframing positions. Broad far transfer from cognitive training is not supported.",
          },
          {
            type: "order",
            prompt: "Put these steps of a meta-analysis in order.",
            items: [
              "Search systematically for published and unpublished studies",
              "Code each study's design, sample and measures",
              "Compute an effect size for each study",
              "Combine effect sizes into a weighted average",
              "Examine heterogeneity and test moderators",
            ],
            explain: "Search, code, compute, combine, then examine variation and moderators.",
          },
          {
            type: "fill",
            prompt: "The tendency for studies with significant results to be published more often than studies with null results is called ____ bias.",
            accept: ["publication"],
            explain: "Publication bias pushes the visible evidence towards positive results.",
          },
          {
            type: "scenario",
            scenario: "A study randomly assigns employees to a problem-solving course or an active control, measures transfer at work three months later using supervisor ratings, and the supervisors know who took which course.",
            prompt: "What is the most important weakness?",
            options: [
              "An active control hides real effects, making them impossible to detect",
              "Random assignment makes workplace studies invalid, because jobs differ",
              "Three months is too long a delay, because other training intervenes",
              "Raters were not blind to condition, so expectations could shape the ratings",
            ],
            answer: 3,
            feedback: [
              "An active control makes the comparison fairer.",
              "Random assignment is a strength.",
              "A meaningful delay is a strength.",
              "Correct: unblinded ratings are a serious threat when the outcome is a judgement.",
            ],
            explain: "When outcomes are judgements, raters who know the condition can introduce bias. Blind raters or objective measures reduce it.",
          },
        ],
      },
    },
    {
      id: "transfer-case-studies",
      title: "Case studies",
      summary: "Three domains where transfer claims matter: programming and computational thinking, workplace training, and study skills.",
      lessons: [
        {
          id: "programming-and-computational-thinking",
          title: "Case study: programming and computational thinking",
          objectives: [
            "Distinguish near-transfer claims within computing from far-transfer claims about general thinking",
            "Evaluate claims that learning to code improves general problem solving, using the tools from this course",
            "Design a study that could test a programming transfer claim fairly",
          ],
          body: `"Coding teaches you how to think." The claim appears in school policy documents, bootcamp adverts and speeches about the future of work. It is a modern version of formal discipline from module 2, with programming in place of Latin. This case study applies the course's tools to it.

## What is being claimed?

Claims about programming transfer vary enormously in distance. Profiling them is the first step.

- **Within programming:** learning one language makes learning a second easier; debugging skill learned in one project helps in another.
- **To closely related reasoning:** practising sequencing, loops and conditionals helps with step-by-step procedures in maths or with following algorithms in science.
- **To general problem solving:** coding improves "computational thinking", described as decomposing problems, recognising patterns, abstracting and designing algorithms, which then improves problem solving in any field.
- **To general cognitive ability or achievement:** coding raises intelligence, creativity or school grades across subjects.

The first two are near or moderately far transfer. The last two are far-transfer claims of the kind that, for chess, music and brain training, have not held up well once study quality was considered (Sala & Gobet, 2017; Simons et al., 2016). Programming was not part of those reviews. The most direct evidence is a meta-analysis of 105 studies by Scherer, Siddiq and Sánchez Viveros (2019). It reported a large average effect of learning to program on near outcomes (g = 0.75) and a moderate one on far outcomes (g = 0.47), strongest for creative thinking, mathematical skills and metacognition and weakest for school achievement and literacy. Its own moderator analyses call for caution: effects were larger against untreated control groups than against active ones, and larger in published than in unpublished studies, both signs that weaker designs inflate the average. So moderately far transfer from programming is contested rather than ruled out, while broad claims about intelligence or achievement across all subjects still need strong evidence.

## Computational thinking as a target

"Computational thinking" is often presented as a general skill that coding develops. Two questions help.

1. **Is it one skill?** Decomposition, abstraction and pattern recognition are described in general terms, but applying them depends heavily on domain knowledge, as the expertise research in module 2 suggests. Decomposing a software problem and decomposing a legal problem may share a name more than a mechanism.
2. **Is it taught for transfer?** Module 4 suggested that transfer is more likely when instruction varies contexts and prompts abstraction. A coding course that never asks "where else does this idea apply?" relies on spontaneous transfer, which modules 1 and 2 showed is unreliable.

## Worked example

Imagine Zara, a primary head teacher, who is asked to replace one maths lesson a week with coding "because it improves mathematical thinking". She profiles the claim.

1. **Content:** block-based programming, mainly sequencing, loops and simple conditionals.
2. **Target:** mathematical reasoning in general, measured by end-of-year maths results.
3. **Distance:** different domain, different modality (screen versus paper), different purpose (making a program versus answering maths questions), delay of several months.
4. **Mechanism:** spontaneous far transfer, unless the coding lessons explicitly bridge to maths.
5. **Opportunity cost:** one fewer maths lesson. Even a modest transfer benefit would have to outweigh losing direct maths teaching.
6. **Decision:** she keeps coding as a subject valuable in itself, does not cut maths time, and asks the coding teacher to add explicit bridges, such as comparing a loop to a repeated pattern in a number sequence. She plans to compare end-of-year maths results with a neighbouring school only as a rough signal, not as proof.

## Designing a fair test

A fair study of programming transfer would use random assignment to coding or an equally engaging active control, measure both near outcomes (a new programming task) and far outcomes (independent, unseen problem-solving tasks in other domains), include a delayed test, use independent measures, and preregister the outcomes. It should also report near and far effects separately, because a strong near effect could easily be mistaken for evidence of broad transfer.

## Common misconceptions

- **"Programmers are good problem solvers, so programming makes good problem solvers."** People who choose and persist with programming may already differ. Correlation isn't transfer.
- **"Computational thinking is a single, general skill."** Its components depend heavily on domain knowledge.
- **"If the claim is unsupported, coding isn't worth teaching."** Programming is valuable in itself. The question is only what else it improves.

## How strong is the evidence?

- **Established**: Learning tends to transfer most readily to tasks that closely resemble what was practised, a pattern that recurs throughout transfer research. It is reasonable to expect near transfer within programming.
- **Contested**: Whether programming instruction transfers to related reasoning, creativity or mathematics. A meta-analysis reported moderate average far-transfer effects (Scherer et al., 2019), but effects were smaller against active controls and in unpublished studies, so check the design of any study making this claim.
- **Unsupported**: That learning to code raises general intelligence or achievement across all subjects. School achievement benefited least in the meta-analysis, and analogous claims for chess, music and brain training have not held up once study quality was considered (Sala & Gobet, 2017; Simons et al., 2016).`,
          keyTerms: [
            {
              term: "Computational thinking",
              definition: "A loosely defined set of problem-solving practices associated with computing, such as decomposition, abstraction and algorithm design.",
            },
            {
              term: "Opportunity cost",
              definition: "What is given up when time or resources are used for one activity rather than another.",
            },
            {
              term: "Prior (expectation)",
              definition: "The degree of belief in a claim before considering new evidence, shaped by evidence on similar claims.",
            },
          ],
          exercise: {
            type: "classify",
            title: "How far is the programming claim?",
            prompt: "Classify each claim about learning to program by its transfer distance.",
            categories: ["Near transfer", "Moderately far transfer", "Far transfer"],
            items: [
              {
                text: "After learning Python, learners pick up JavaScript loops faster",
                category: "Near transfer",
              },
              {
                text: "Debugging practice in one project helps learners debug a different project",
                category: "Near transfer",
              },
              {
                text: "Writing loops helps pupils describe repeating patterns in number sequences",
                category: "Moderately far transfer",
              },
              {
                text: "Writing algorithms helps pupils follow multi-step science practical instructions",
                category: "Moderately far transfer",
              },
              {
                text: "Coding makes children more creative in art and writing",
                category: "Far transfer",
              },
              {
                text: "Coding raises general intelligence test scores",
                category: "Far transfer",
              },
            ],
            explain: "Distance grows as the domain, purpose and modality move away from programming. Near claims stay within computing; moderately far claims target closely related reasoning; far claims target unrelated domains or general ability, which need the strongest evidence.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A study finds that adults who work as programmers score higher on a logic test than adults in other jobs. A newspaper reports: 'Coding makes you more logical'.",
              prompt: "What is the main problem with the newspaper's conclusion?",
              options: [
                "Logic tests cannot be scored reliably, so the difference may be measurement error",
                "The study proves the reverse: being logical makes people choose to become programmers",
                "The sample of programmers was too large, which makes a correlation look stronger than it is",
                "It is a correlation; people already good at logic may be more likely to become programmers",
              ],
              answer: 3,
              feedback: [
                "Reliability of the test isn't the main issue.",
                "The study can't establish the direction of cause either way.",
                "A large sample doesn't inflate a correlation or make it causal.",
                "Correct: without random assignment, selection into programming explains the difference just as well.",
              ],
              explain: "Transfer claims are causal. A comparison of self-selected groups cannot separate the effect of programming from who chooses it.",
            },
            {
              type: "single",
              prompt: "Which design would best test whether a coding course transfers to general problem solving?",
              options: [
                "Asking pupils at the end of the course whether they feel better at solving problems in general",
                "Comparing coding-club members with non-members on a problem-solving test at the end of the year",
                "Random assignment to coding or an engaging active control, with independent, delayed, unseen tasks in other domains",
                "Measuring how many coding puzzles pupils can solve at the end of the course compared with the start",
              ],
              answer: 2,
              feedback: [
                "Self-reports are a weak measure of transfer, and learners' beliefs about learning are often wrong.",
                "Club members self-select, so differences may predate the club.",
                "Correct: randomisation, an active control and independent far measures after a delay address the main threats.",
                "This measures near transfer within coding.",
              ],
              explain: "A fair test needs a fair comparison and a genuinely far, independent, delayed measure.",
            },
          ],
          takeaways: [
            "Profile programming claims: near transfer within computing is plausible; broad far transfer needs strong evidence.",
            "'Computational thinking' is not obviously a single general skill, and transfer is more likely when it is taught with bridging.",
            "Controlled evidence on programming transfer is positive on average but weaker against active controls; broad claims about intelligence or achievement remain unsupported. Test them with randomised, independent, delayed far measures.",
          ],
        },
        {
          id: "workplace-training-transfer",
          title: "Case study: workplace training transfer",
          objectives: [
            "Describe Baldwin and Ford's (1988) three groups of factors that affect training transfer",
            "Summarise what Blume et al. (2010) found about predictors of transfer",
            "Plan support before, during and after training to improve transfer to the job",
          ],
          body: `Organisations spend heavily on training, and the question everyone eventually asks is whether it changes what people do at work. In the workplace literature, "transfer of training" means applying what was learned in training on the job, and keeping it up over time. It is a demanding version of far transfer: a different setting, a different purpose, a different social context and a delay.

## Baldwin and Ford's model

Baldwin and Ford (1988) reviewed research on training transfer and proposed that it depends on three groups of factors.

- **Trainee characteristics:** for example ability, motivation and confidence.
- **Training design:** how the training is structured, for example the principles taught, the practice provided and how closely it resembles the job.
- **Work environment:** above all, **support** from managers and colleagues and the **opportunity to apply** what was learned.

The model's key insight is that transfer isn't only a property of the training. A well-designed course can fail to transfer if trainees return to a workplace that gives them no chance or no encouragement to use it.

## What the meta-analysis found

Blume, Ford, Baldwin and Huang (2010) combined studies of training transfer. They found that **trainee characteristics** and the **work environment, such as support**, predicted transfer. This confirms that what happens after training matters, not just what happens during it.

As with any meta-analysis, read the findings as relationships across many studies, not as guarantees for one programme. Many workplace transfer studies rely on self-reports or supervisor ratings, which have their own biases, as module 6 discussed.

## Linking to the rest of the course

The workplace literature uses different words, but its ideas connect closely to the cognitive research.

- **Training design** includes the mechanisms from modules 3 and 4: varied practice, comparison of cases, retrieval practice with explanatory feedback, and bridging to real job situations.
- **Opportunity to apply** addresses temporal distance and forgetting: a skill not used soon after training is likely to fade.
- **Support** addresses the noticing problem: a manager who asks "how could you use the new approach on this account?" is providing a bridging prompt on the job.

Evaluation frameworks often distinguish reactions, learning, behaviour and results, an approach associated with Donald Kirkpatrick. Transfer corresponds to the behaviour level: changes in what people do at work.

## Worked example

Imagine Grace, a learning and development manager in a logistics company. A two-day course on handling difficult customer calls gets excellent feedback and good end-of-course role-play scores. Three months later, call recordings show little change.

She maps the problem onto Baldwin and Ford's model.

1. **Trainee characteristics.** Many staff were sent without being told why. Motivation to apply was low. *Action:* managers brief each trainee beforehand on what they should be able to do differently.
2. **Training design.** Role-plays used one scripted scenario. *Action:* add varied scenarios drawn from real calls, a comparison of two calls with the same underlying problem, and short follow-up retrieval quizzes with explanatory feedback.
3. **Work environment.** Back at work, call targets left no time to try the new techniques, and team leaders hadn't attended. *Action:* team leaders take a short version of the course, hold a weekly five-minute review of one call, and protect time for practice in the first month.
4. **Measurement.** Instead of relying only on reaction forms, she samples call recordings before and three months after, scored blind with a rubric.

## Real-world applications

- **Before training:** Agree with each trainee and their manager what will change, and when they will first apply it.
- **During training:** Use realistic, varied cases and practise retrieving and adapting the skill.
- **After training:** Build in early opportunities to apply, manager follow-up and refresher retrieval.

## Common misconceptions

- **"Good feedback forms mean good transfer."** Reactions are a different level from behaviour. Liking a course doesn't show it changed practice.
- **"Transfer is the trainer's responsibility."** Baldwin and Ford (1988) show it depends on the workplace too.
- **"More training days produce more transfer."** Without support and opportunity to apply, extra days may change little.

## How strong is the evidence?

- **Established**: Training transfer depends on trainee characteristics, training design and the work environment, including support and opportunity to apply (Baldwin & Ford, 1988).
- **Established**: Across studies, trainee characteristics and work environment factors such as support predict transfer (Blume et al., 2010).
- **Contested**: How large these effects are for any single organisation, given that many studies rely on self-reported or supervisor-rated transfer.`,
          keyTerms: [
            {
              term: "Transfer of training",
              definition: "Applying what was learned in training on the job, and maintaining it over time.",
            },
            {
              term: "Work environment",
              definition: "Factors in the workplace that affect transfer, such as support and the opportunity to apply new skills.",
            },
            {
              term: "Behaviour level",
              definition: "In training evaluation, the level concerned with changes in what people actually do at work.",
            },
          ],
          resources: [
            {
              title: "Wikipedia: Donald Kirkpatrick (four-level model)",
              url: "https://en.wikipedia.org/wiki/Donald_Kirkpatrick",
              note: "Orientation to the reactions, learning, behaviour and results levels",
            },
          ],
          exercise: {
            type: "match",
            title: "Which factor is it?",
            prompt: "Match each observation from a training evaluation to the group of factors in Baldwin and Ford's (1988) model it mainly concerns.",
            pairs: [
              [
                "Trainees were unsure why they had been sent and saw little point in the course",
                "Trainee characteristics",
              ],
              ["All practice used one scripted scenario unlike real calls", "Training design"],
              [
                "Managers never asked about the course and targets left no time to try new skills",
                "Work environment",
              ],
              [
                "New staff with low confidence avoided using the technique with real customers",
                "Trainee characteristics",
              ],
              [
                "The course included varied real cases and spaced follow-up quizzes",
                "Training design",
              ],
              [
                "Colleagues who had also attended encouraged each other to use the approach",
                "Work environment",
              ],
            ],
            explain: "Trainee characteristics concern the people trained; training design concerns the course itself; the work environment concerns what happens back at work, especially support and opportunity to apply.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A hospital trains nurses in a new handover protocol. The course is well rated and nurses pass a role-play assessment. On the wards, senior staff keep using the old handover format, and nurses quickly revert.",
              prompt: "Which factor most explains the failure to transfer?",
              options: [
                "Work environment: lack of support and opportunity to use the new protocol",
                "Measurement: role-plays can't assess whether nurses really learned the protocol",
                "Trainee characteristics: the nurses lacked the ability to learn the protocol",
                "Training design: the course was too short to change established habits",
              ],
              answer: 0,
              feedback: [
                "Correct: without senior support and a chance to use the protocol, the skill isn't applied.",
                "Role-plays show learning; the problem is behaviour on the job.",
                "They passed the assessment, so ability isn't the main issue.",
                "The course was well rated and nurses passed the assessment, so the design did teach the protocol.",
              ],
              explain: "Baldwin and Ford (1988) and Blume et al. (2010) both highlight the work environment, including support, as a key influence on transfer.",
            },
            {
              type: "single",
              prompt: "Which measure best captures training transfer at the behaviour level?",
              options: [
                "End-of-course satisfaction scores collected from every participant on the last day",
                "Blind ratings of real work samples before and some months after training",
                "A quiz on the last day of the course covering each of the procedures that were taught",
                "The number of people who completed the whole course within the planned time",
              ],
              answer: 1,
              feedback: [
                "Satisfaction is the reaction level.",
                "Correct: real work samples after a delay, rated blind, measure behaviour on the job.",
                "An end-of-course quiz is the learning level.",
                "Completion counts measure participation, not transfer.",
              ],
              explain: "Transfer of training is about what people do at work after a delay, so the measure should come from the job.",
            },
          ],
          takeaways: [
            "Training transfer depends on trainee characteristics, training design and the work environment (Baldwin & Ford, 1988).",
            "Trainee characteristics and workplace support predict transfer across studies (Blume et al., 2010).",
            "Plan support before, during and after training, and measure behaviour on the job, not just reactions.",
          ],
        },
        {
          id: "study-skills-transfer",
          title: "Case study: study-skills transfer",
          objectives: [
            "Summarise what Hattie, Biggs and Purdie (1996) found about embedded versus isolated study-skills training",
            "Explain why stand-alone study-skills courses often fail to transfer",
            "Design an embedded study-skills unit for a specific subject",
          ],
          body: `Many schools and universities run study-skills sessions: how to take notes, plan revision, read a textbook or manage time. They are usually taught as general skills that students will then apply in every subject. That makes them a clear test case for transfer.

## The meta-analysis

Hattie, Biggs and Purdie (1996) combined studies of interventions designed to improve students' learning skills. Their central conclusion was that **study-skills training worked best when it was embedded in subject content and context**, rather than taught in isolation as a general skill.

This fits the pattern of this whole course. A strategy taught in a stand-alone session, with generic examples, is learned in one context and expected to transfer to many others, often without prompts. Modules 1 and 2 predict that it will often stay inert. A strategy taught inside a subject, practised on that subject's real tasks and linked to its goals, has a much shorter distance to travel.

## Which strategies are worth transferring?

Embedding a weak strategy well doesn't help much. Dunlosky and colleagues (2013) rated ten common study techniques. **Practice testing** and **distributed practice** had high utility. **Elaborative interrogation**, **self-explanation** and **interleaved practice** were rated moderate. **Summarisation**, **highlighting**, the **keyword mnemonic**, **imagery for text** and **rereading** were rated low.

Many traditional study-skills sessions teach highlighting, rereading and making summaries, which are among the techniques rated least useful. Combine that with isolated teaching and the poor transfer of many programmes is not surprising.

## Why do students not use good strategies?

Bjork, Dunlosky and Kornell (2013) showed that learners' intuitions about how they learn are often wrong. Fluency during study is misread as learning, and desirable difficulties such as spacing, interleaving and retrieval feel harder even when they work better. So even students who *know* about retrieval practice may not *use* it, because it feels less effective. Transfer of a strategy is partly a motivational and metacognitive problem, not only a cognitive one.

Interventions that help students regulate their own learning can work. Dignath and Büttner (2008) found that self-regulated learning interventions in schools had positive effects on achievement and strategy use. Such interventions typically combine strategy teaching with planning, monitoring and reflection.

## Worked example

Imagine Mr Okafor, head of Year 10 at a secondary school. The school runs a two-hour study-skills afternoon in September, covering highlighting, mind maps and making revision notes. Teachers report no change in how pupils revise.

He redesigns it in five steps.

1. **Choose high-utility strategies.** He replaces highlighting and note-making with retrieval practice and spacing.
2. **Embed in subjects.** Instead of one afternoon, each subject department spends ten minutes a week for six weeks modelling the strategy on its own content: self-quizzing on key terms in biology, retrieving dates and causes in history, recalling worked steps in maths.
3. **Address beliefs.** In the first session, pupils try a short demonstration. One set of words is reread, another self-tested, and both are checked two days later. Pupils see for themselves which worked better, which counters the fluency illusion.
4. **Bridge across subjects.** Every form tutor asks once a week: "Which subject did you use retrieval practice in this week? Where else could you use it?"
5. **Measure.** He compares pupils' reported strategy use and end-of-term results with the previous year, while noting that this is not a controlled comparison.

## Real-world applications

- **Universities:** Academic-skills staff co-teach with subject lecturers, using the module's own readings and assignments.
- **Workplace learning:** Instead of a generic "learning how to learn" course, managers model retrieval and spacing using the team's actual procedures.
- **Self-study:** Apply a new strategy immediately to the subject you're studying now, then deliberately try it in a second subject.

## Common misconceptions

- **"General study skills transfer automatically to every subject."** Isolated training tends to work less well than embedded training (Hattie, Biggs & Purdie, 1996).
- **"Any study skill is worth teaching."** Some popular techniques, such as highlighting and rereading, have low rated utility (Dunlosky et al., 2013).
- **"If students know a strategy works, they'll use it."** Beliefs and the feeling of fluency often override knowledge (Bjork, Dunlosky & Kornell, 2013).

## How strong is the evidence?

- **Established**: Study-skills training works best when embedded in subject content and context rather than taught in isolation (Hattie, Biggs & Purdie, 1996).
- **Established**: Practice testing and distributed practice are rated high-utility techniques; highlighting and rereading are rated low (Dunlosky et al., 2013).
- **Contested**: How best to balance embedded teaching with some explicit, cross-subject strategy instruction. Embedding is better supported, but bridging across subjects is probably still needed for strategies to spread.`,
          keyTerms: [
            {
              term: "Embedded skills training",
              definition: "Teaching learning strategies within a subject, using its content and tasks.",
            },
            {
              term: "Isolated skills training",
              definition: "Teaching learning strategies in stand-alone sessions with generic content.",
            },
            {
              term: "Self-regulated learning",
              definition: "Learners planning, monitoring and adjusting their own learning and strategy use.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Embed a study strategy",
            prompt: "Choose one high-utility strategy (practice testing or distributed practice) and one subject or job area. Plan a four-week embedded unit that teaches the strategy using that subject's content. Include how you will address learners' beliefs, how you will bridge to a second subject, and how you will check whether the strategy transfers.",
            guidance: `A strong plan:

- Chooses a strategy rated high utility (Dunlosky et al., 2013) and explains why it suits the subject.
- Uses the subject's own content and tasks every week, not generic examples.
- Includes a short activity that lets learners experience the benefit after a delay, to counter fluency illusions (Bjork, Dunlosky & Kornell, 2013).
- Adds explicit bridging prompts to a second subject or area.
- Measures transfer by checking whether learners use the strategy, unprompted, in the second subject. For example, use a brief strategy-use log or an observation, not only a self-rating.
- Acknowledges what the measurement can and cannot show.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A university offers an optional one-day 'study smarter' workshop in week 1 for all first-years, covering highlighting, colour-coded notes and mind maps, with examples about generic topics. Tutors see no change in students' study habits.",
              prompt: "Which redesign is best supported by this lesson?",
              options: [
                "Replace the workshop with a reading list on learning strategies that students can consult whenever they need it",
                "Make the workshop compulsory and two days long, so that every first-year gets more practice with the techniques",
                "Teach retrieval practice and spacing within each module, using its content, with prompts to use them elsewhere",
                "Add more colour-coding and highlighting techniques to the workshop, with examples from each subject",
              ],
              answer: 2,
              feedback: [
                "Reading about strategies is even further from use in context.",
                "More of an isolated workshop teaching low-utility techniques is unlikely to help.",
                "Correct: high-utility strategies, embedded in subject content, with bridging.",
                "Highlighting-style techniques are rated low utility.",
              ],
              explain: "Hattie, Biggs and Purdie (1996) found embedded training works best, and Dunlosky et al. (2013) identify which strategies are worth embedding.",
            },
            {
              type: "single",
              prompt: "Why might students who know about retrieval practice still not use it?",
              options: [
                "Knowing about a strategy always leads to using it, so they must not really know it",
                "It feels harder and less fluent than rereading, so they misjudge it as less effective",
                "Retrieval practice only works in laboratories, not with real course material",
                "Students are not capable of testing themselves accurately without a teacher there to check",
              ],
              answer: 1,
              feedback: [
                "Knowledge and use often diverge, as the lesson explains.",
                "Correct: learners misread fluency as learning (Bjork, Dunlosky & Kornell, 2013).",
                "Retrieval practice benefits are documented beyond laboratories.",
                "Self-testing is easy to do; the barrier is belief and habit.",
              ],
              explain: "Transfer of a strategy depends on beliefs and habits as well as knowledge.",
            },
          ],
          takeaways: [
            "Study-skills training works best when embedded in subject content and context (Hattie, Biggs & Purdie, 1996).",
            "Embed high-utility strategies such as practice testing and spacing, not low-utility ones such as highlighting (Dunlosky et al., 2013).",
            "Address learners' beliefs and bridge explicitly across subjects so strategies spread.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A council funds a coding club for teenagers on the basis that it will 'improve their problem solving in all school subjects'. After a year, club members have higher grades than non-members.",
            prompt: "What is the strongest objection to concluding that coding caused the higher grades?",
            options: [
              "Coding clubs only teach near transfer, so they cannot affect grades in other subjects at all",
              "Members chose to join, so they may have differed from non-members before the club",
              "One year is too short for the effects of any club to show up in pupils' school grades",
              "Grades cannot measure problem solving, so the higher grades must come from something else",
            ],
            answer: 1,
            feedback: [
              "This assumes the conclusion; the design can't tell what transferred.",
              "Correct: self-selection means the groups may have differed from the start.",
              "A year is plenty of time for learning; the issue is the comparison.",
              "Grades are an imperfect measure, but selection is the bigger problem.",
            ],
            explain: "Without random assignment, differences between self-selected groups can't be attributed to the activity.",
          },
          {
            type: "single",
            prompt: "Which statement about programming transfer is most consistent with this course?",
            options: [
              "Computational thinking is a single, domain-general skill that programming strengthens directly",
              "Programming has no value unless it transfers to other subjects and to thinking in general",
              "Coding is proven to raise general intelligence, especially when it is taught from an early age",
              "Near transfer within computing is plausible; claims of broad transfer to general thinking need much stronger evidence",
            ],
            answer: 3,
            feedback: [
              "Its components depend heavily on domain knowledge.",
              "Programming is valuable in its own right.",
              "No good evidence shows this: school achievement benefited least in the programming meta-analysis, and similar claims for other cognitive training have failed.",
              "Correct: this distinguishes claims by distance. Moderately far effects are contested (Scherer et al., 2019), and broad claims are unsupported.",
            ],
            explain: "Profile the claim's distance. The broader the claim, the stronger the evidence it needs.",
          },
          {
            type: "multi",
            prompt: "Which are among the factor groups in Baldwin and Ford's (1988) model of training transfer? Select all that apply.",
            options: [
              "The trainer's job title",
              "Work environment",
              "Training design",
              "Trainee characteristics",
            ],
            answers: [1, 2, 3],
            feedback: [
              "This is not one of the model's factor groups.",
              "Correct: especially support and opportunity to apply.",
              "Correct: for example, the practice provided.",
              "Correct: for example, motivation and confidence.",
            ],
            explain: "Baldwin and Ford (1988) argued that transfer depends on the trainee, the training and the workplace.",
          },
          {
            type: "scenario",
            scenario: "A bank's compliance course is rated highly and almost everyone passes the end-of-course quiz. Audits six months later show staff still skip a key check when branches are busy.",
            prompt: "Which next step does the training-transfer research most support?",
            options: [
              "Stop measuring behaviour in audits and rely on the quiz, since nearly everyone passes it",
              "Run the same course again for all branch staff, with extra emphasis on why the key check must never be skipped",
              "Work with branch managers to create support and protected time for the check, and measure behaviour in audits",
              "Make the end-of-course quiz harder, so that only staff who truly know the check can pass",
            ],
            answer: 2,
            feedback: [
              "That hides the transfer problem rather than solving it.",
              "Repeating training without changing the environment is unlikely to change behaviour.",
              "Correct: work-environment factors such as support predict transfer (Blume et al., 2010).",
              "A harder quiz still measures learning, not behaviour at work.",
            ],
            explain: "Learning was shown; behaviour didn't follow. The environment is the most likely missing piece.",
          },
          {
            type: "single",
            prompt: "What did Hattie, Biggs and Purdie (1996) conclude about study-skills training?",
            options: [
              "It worked best as a stand-alone general course taught early on",
              "It worked best when embedded in subject content and context",
              "It worked only for university students, not for school pupils",
              "It never improved learning, whatever form the training took",
            ],
            answer: 1,
            feedback: [
              "This is the opposite of their conclusion.",
              "Correct: embedded training worked better than isolated training.",
              "Their conclusion was about embedding, not a particular age group.",
              "They found positive effects, especially for embedded training.",
            ],
            explain: "Strategies taught in context have a shorter transfer distance to the tasks where they are needed.",
          },
          {
            type: "short",
            prompt: "Using ideas from at least two modules, explain why a one-off, generic study-skills workshop often fails to change how students study in their subjects.",
            modelAnswer: "A generic workshop teaches strategies in one context with generic examples, so the knowledge is likely to stay inert: students don't notice that it applies when they face their own subjects, which differ on several context dimensions. Hattie, Biggs and Purdie (1996) found embedded training works better. Workshops often teach low-utility techniques such as highlighting (Dunlosky et al., 2013). And students may not use effective strategies because they feel harder, as fluency is misread as learning (Bjork, Dunlosky & Kornell, 2013). Embedding high-utility strategies in subjects, with bridging prompts and repeated practice, addresses these problems.",
            keyPoints: [
              "Isolated teaching makes strategies inert or context-bound; the distance to subjects is large",
              "Embedded training works better (Hattie, Biggs & Purdie, 1996)",
              "Workshops often teach low-utility techniques",
              "Beliefs and fluency illusions stop students using effective strategies",
            ],
          },
        ],
      },
    },
    {
      id: "transfer-synthesis",
      title: "Synthesis",
      summary: "Writing a transfer study proposal, piloting it sensibly, communicating findings with calibration, and revising the whole course.",
      lessons: [
        {
          id: "writing-a-transfer-study-proposal",
          title: "Writing a transfer study proposal",
          objectives: [
            "Plan the sections of a transfer study proposal and what each must contain",
            "Distinguish the purpose of a small pilot from the purpose of a full study",
            "Write a proposal that states its transfer claim, design, measures, analysis and threats explicitly",
          ],
          body: `Everything in this course comes together in a proposal: a document that says what transfer you expect, how you will try to produce it, how you will measure it and how you will judge the result. Writing it before you collect any data is itself a guard against the problems in module 6. The capstone uses the same ten-section structure.

## The sections

1. **Research question.** One sentence naming the skill, the instructional variants and the transfer outcomes. "Does comparing two worked examples, rather than studying them separately, improve near and far transfer of the break-even principle among first-year business students, one week later?"
2. **Transfer profile.** What exactly should transfer (content), and to where (the six context dimensions from module 1)? State which outcomes are near and which are far, and why.
3. **Instructional variants.** Describe the intervention and the comparison condition in enough detail that someone else could run them. The comparison should differ in the feature you are testing and as little else as possible, so module 5's active-control logic applies.
4. **Mechanism.** Which ideas from modules 3 and 4 justify the design: comparison, varied practice, interleaving, bridging, concreteness fading, retrieval with feedback? Say what you expect and why.
5. **Participants and ethics.** Who will take part, how they will be recruited, how consent will be obtained, and how data will be kept anonymous. Even an informal pilot with colleagues needs consent and anonymity.
6. **Measures.** Include the blueprint, the items and a scoring guide, plus a plan for checking scoring consistency. Make sure no transfer item is reused from instruction or practice.
7. **Design.** Cover assignment (random if possible), timing of tests, delays, and counterbalancing of forms or orders.
8. **Analysis plan.** Report means and standard deviations for near and far scores separately, effect sizes where meaningful, and what result would count as support, as no support, or as inconclusive.
9. **Threats to validity.** List the main internal, construct and external threats from module 5 and say how the design reduces each one, or why it can't.
10. **Limitations and next steps.** Say what this study cannot show, and what a stronger follow-up would look like.

## Pilots versus full studies

A **pilot** is a small trial run of the procedures. Its purpose is to check **feasibility**: do the materials make sense, does the timing work, are any items confusing, too easy or impossible, can two people score the open responses consistently? A pilot with three to six people cannot estimate an effect size with any useful precision. With so few people, one unusual participant can reverse the pattern.

So a pilot report should say things like "item F3 was misunderstood by three of five participants and has been rewritten", not "the intervention improved far transfer by d = 0.9". If you report group means from a pilot, label them as descriptive and say explicitly that they are not evidence of an effect.

A **self-pilot** (you work through the materials yourself) is a legitimate option when you can't recruit participants. Pair it with an **expert review**: someone with knowledge of the subject checks that the far items really need the principle, are solvable, and don't cue the method.

## Worked example

Imagine Ana, a maths teacher planning a capstone-style proposal. Her skill is "recognising proportional relationships".

- **Question:** Does interleaving a practice set improve near and far transfer of proportional reasoning, compared with the same set in blocked order, two weeks later?
- **Profile:** Near items are isomorphs with new contexts. Far items move to a science practical (domain, modality), a shopping decision written as a story with no cue (functional context), and a PFL item with a short text on a new kind of rate.
- **Variants:** Both groups get the same twelve problems, the same timing and the same "which method applies, and why?" prompt after every problem. The only difference is order: one group gets the problems blocked by type, the other interleaved. Testing one feature at a time means any difference can be attributed to it.
- **Pilot:** Six adult volunteers, randomly assigned, three to each variant, with written consent and anonymous IDs. A colleague reviews the far items.
- **Pilot findings she expects to report:** timing, item clarity, scoring agreement and participant comments. Group means are reported as descriptive only.

## Real-world applications

- **Departmental trials:** A proposal like this turns "let's try something new" into a test the whole department can learn from.
- **Postgraduate research:** The same template scales up to a dissertation study.
- **Training evaluation:** A learning team uses it to agree in advance what will count as evidence that a new course transfers.

## Common misconceptions

- **"A pilot shows whether it works."** A pilot shows whether the study is workable. Effects need a properly powered study.
- **"The analysis can be decided after seeing the data."** Deciding afterwards invites selective reporting. Plan it in advance.
- **"Ethics only matter for formal research."** Anyone who asks people to take part should obtain consent and protect their data.

## How strong is the evidence?

- **Established**: Small samples produce imprecise estimates and are associated with inflated reported effects (Cheung & Slavin, 2016). This is why pilots are for feasibility, not effect estimation.
- **Established**: Planning outcomes and analyses in advance reduces the scope for selective reporting, one route by which published effects become inflated.

How much detail a small, informal proposal needs is a judgement call. Writing all ten sections exposes problems early, but it is reasonable to scale them to the stakes.`,
          keyTerms: [
            {
              term: "Pilot study",
              definition: "A small trial run that checks whether a study's procedures and materials are workable.",
            },
            {
              term: "Analysis plan",
              definition: "A description, written in advance, of how data will be summarised and what results would count as support.",
            },
            {
              term: "Expert review",
              definition: "Checking materials with someone knowledgeable, for example to confirm that far items need the target principle.",
            },
          ],
          exercise: {
            type: "order",
            title: "Assemble the proposal",
            prompt: "Put these proposal sections in the order used in this lesson.",
            items: [
              "Research question",
              "Transfer profile",
              "Instructional variants",
              "Mechanism",
              "Participants and ethics",
              "Measures",
              "Design",
              "Analysis plan",
              "Threats to validity",
              "Limitations and next steps",
            ],
            explain: "The proposal moves from what you are asking, to what you'll do and why, to who takes part, how you measure and design, how you'll analyse, and finally what could go wrong and what the study can't show.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A trainer pilots a new transfer activity with four colleagues: two do the new activity and two do the old one. The new-activity pair score higher on far items. She writes: 'The pilot demonstrates a large far-transfer effect.'",
              prompt: "What should she write instead?",
              options: [
                "The pilot proves the old activity is useless, because both colleagues who used it scored lower on far items",
                "Four people can't yield an effect estimate; report what the pilot showed about materials, timing and scoring",
                "The pilot demonstrates a small far-transfer effect, which is the more cautious claim to make",
                "Nothing at all, because pilots should never be reported, in case readers mistake them for real studies",
              ],
              answer: 1,
              feedback: [
                "Nothing here could support that.",
                "Correct: a pilot's value is in feasibility findings; group differences with two people per group are not evidence of an effect.",
                "Any effect-size claim from four people is unwarranted, whatever its size.",
                "Pilots are worth reporting, for what they can show.",
              ],
              explain: "With tiny samples, one unusual participant can create or reverse a difference. Pilots test procedures, not effects.",
            },
            {
              type: "single",
              prompt: "Which comparison condition best fits a proposal asking whether interleaving improves far transfer?",
              options: [
                "The same problems, for the same time, in a blocked order",
                "Different, easier problems in a blocked order, for the same time",
                "No practice at all, just the final transfer test at the end",
                "Interleaved practice with explanatory feedback added",
              ],
              answer: 0,
              feedback: [
                "Correct: it differs only in order, so any difference can be attributed to interleaving.",
                "Changing the problems adds a second difference.",
                "That compares practice with no practice, not interleaving with blocking.",
                "That changes feedback, not the order.",
              ],
              explain: "An active control matched on everything except the feature of interest isolates its effect.",
            },
          ],
          takeaways: [
            "A transfer proposal states the question, profile, variants, mechanism, ethics, measures, design, analysis, threats and limitations.",
            "Pilots with a few people test feasibility (materials, timing, scoring), not effects.",
            "A self-pilot plus expert review is a legitimate route when participants are hard to recruit.",
          ],
        },
        {
          id: "communicating-findings-honestly",
          title: "Communicating findings honestly",
          objectives: [
            "Write calibrated statements about transfer findings for different audiences",
            "Report near and far results, null results and limitations without spin",
            "Diagnose overclaiming and underclaiming in summaries of transfer research",
          ],
          body: `A careful study can be undone by a careless summary. Most people will read your one-paragraph conclusion, a slide title or an email, not your method section. Those few sentences need to carry exactly the weight the evidence can bear.

## Calibration

A **calibrated** statement claims as much as the evidence supports, no more and no less. Overclaiming is the familiar failure: "proves", "transforms", "works for all learners". Underclaiming is rarer but real: dismissing a well-designed positive result because it is modest, or treating "not significant" in a tiny study as proof of no effect.

Calibration has a few ingredients.

- **Name the distance.** Say "near transfer to new problems of the same type" or "transfer to a science task the next day", not just "transfer".
- **Separate near and far.** If near transfer was strong and far transfer weak or absent, say both. The contrast is often the most useful finding.
- **Give sizes with context.** Report means and effect sizes, and interpret them for the setting. Kraft (2020) suggests that for causal studies with standardised achievement outcomes, effects of 0.20 or more are large; Cohen's (1992) conventions were rough defaults. Say which frame you are using and why.
- **State the design.** "In a randomised comparison with an active control" and "in a pilot with five volunteers" lead to very different conclusions.
- **Name the main limitations.** Don't bury them. Two or three specific limitations are more honest than a generic sentence.

## Words that carry weight

Some words imply more than most studies can deliver. Replace them.

| Avoid | Prefer |
|---|---|
| proves | supports, is consistent with |
| transforms, revolutionises | improved, by [size], on [measure] |
| works | improved [outcome] for [whom] under [conditions] |
| no effect | no clear difference; the study could not rule out a small effect |
| far transfer (unqualified) | transfer to [task], differing in [dimensions] |

## Reporting null and mixed results

A null or mixed result is still a finding. "Comparison improved near transfer but we found no clear difference in far transfer" tells designers something. Reporting it helps counter the publication bias described in module 6. In your own work, commit in advance to reporting every planned outcome.

## Different audiences

The same finding needs different framing for different readers, but never different substance.

- **Colleagues and leaders** need the decision-relevant core: what was tried, what changed, how confident you are, and what it would cost to adopt.
- **Learners** need practical advice that doesn't overstate the evidence.
- **Researchers** need the full method, measures, data and limitations.

## Worked example

Imagine Jonas, who has run a capstone-style pilot with five colleagues on comparison-based training in writing incident reports. His first draft summary says:

> "Our new comparison method dramatically improves far transfer of report-writing skills and should be rolled out across the organisation."

He revises it step by step.

1. **Design.** Five volunteers, assigned by coin toss either to compare two sample reports side by side or to study the same reports separately, but far too few for randomisation to balance the groups. One 40-minute session, after which participants rated the instructions for clarity. This is a pilot.
2. **Distance.** The "far" task was a report on a different type of incident, written the same day. This is moderately far on one dimension only.
3. **Results.** On near items, the mean was higher in the group that compared reports than in the group that studied them separately. On the far items, scores overlapped completely: one participant in each group scored full marks.
4. **What the pilot showed.** Two far items were ambiguous and have been rewritten. Scoring agreement between two raters was good once the guide was clarified.

His revised summary:

> "In a five-person pilot, the comparison activity ran smoothly in 40 minutes and was rated clear. The pilot was too small to estimate effects. Descriptively, near-item scores were higher in the group that compared reports than in the group that studied them separately, and far-item scores overlapped completely. We rewrote two ambiguous far-transfer items and clarified the scoring guide. We propose a randomised comparison, assigning individual staff to conditions, with enough participants to estimate an effect and a delayed far-transfer task, before any wider rollout."

## Real-world applications

- **School reports:** A department summarises an action-research cycle with a calibrated paragraph and a short limitations list.
- **Vendor evaluation:** A training team rewrites a supplier's claims into calibrated language before presenting them to leadership.
- **Social media and newsletters:** A researcher posts "small pilot, promising feasibility" rather than "breakthrough".

## Common misconceptions

- **"Honest reporting makes results look weak."** It makes them credible. Overclaims tend to be discovered, and they damage trust in later work.
- **"Not significant means no effect."** Especially in small studies, it often means the study couldn't tell.
- **"Limitations sections are a formality."** Specific limitations tell readers how to use the finding.

## How strong is the evidence?

- **Established**: Published effects tend to be larger than replications find (Open Science Collaboration, 2015), so cautious, calibrated reporting of single studies is warranted.
- **Established**: Effect-size benchmarks depend on context. Cohen (1992) offered rough defaults, and Kraft (2020) proposed education-specific benchmarks.

A practical caution: too many caveats can obscure useful findings. The aim is calibration, not hedging everything.`,
          keyTerms: [
            {
              term: "Calibrated statement",
              definition: "A claim stated with the strength that the evidence justifies.",
            },
            {
              term: "Overclaiming",
              definition: "Stating findings more strongly or more broadly than the evidence supports.",
            },
            {
              term: "Null result",
              definition: "A finding of no clear difference, which may reflect no effect or a study unable to detect one.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Calibrated or not?",
            prompt: "Classify each summary sentence.",
            categories: ["Calibrated", "Overclaims", "Underclaims"],
            items: [
              {
                text: "In a randomised study with an active control, comparison improved near transfer one week later; we found no clear difference in far transfer.",
                category: "Calibrated",
              },
              {
                text: "Our pilot of six people proves the method transforms far transfer.",
                category: "Overclaims",
              },
              {
                text: "The large preregistered trial found a positive effect of 0.15 on a standardised test, but this is too small to matter, so the approach failed.",
                category: "Underclaims",
              },
              {
                text: "Interleaving works for every subject.",
                category: "Overclaims",
              },
              {
                text: "With eight learners per group, the study could not rule out a small effect or a null effect on the far items.",
                category: "Calibrated",
              },
              {
                text: "Our ten-person pilot found no significant difference, so we will leave it out of the department report.",
                category: "Underclaims",
              },
            ],
            explain: "Calibrated statements name the design, the distance and the uncertainty. Overclaims stretch small or near results into broad conclusions. Underclaims dismiss real findings, for example by applying Cohen's rough labels where Kraft (2020) would call 0.15 a meaningful effect in education, or by leaving a small non-significant study unreported.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A study finds a clear effect on near-transfer items and a small, uncertain effect on far-transfer items. The headline in the school newsletter reads: 'New method boosts transfer'.",
              prompt: "Which revision is best calibrated?",
              options: [
                "'New method boosts far transfer, helping pupils solve problems unlike any they practised'",
                "'New method fails to produce transfer', since the far-transfer effect was not clear",
                "'New method helped on similar problems; effects on more distant problems were small and uncertain'",
                "'New method has mixed results; more research needed', with no detail on which results",
              ],
              answer: 2,
              feedback: [
                "This overclaims the weakest part of the evidence.",
                "This underclaims a clear near-transfer effect.",
                "Correct: it names the distance and separates the clear finding from the uncertain one.",
                "Vague hedging hides the useful contrast between near and far.",
              ],
              explain: "Separating near and far, and stating uncertainty specifically, is more useful than a vague headline in either direction.",
            },
            {
              type: "single",
              prompt: "A ten-person pilot finds no significant difference between conditions. What is the most accurate statement?",
              options: [
                "The study was a failure and should not be reported, because it found no difference at all",
                "The intervention has no effect, since the difference between groups was not significant",
                "The pilot was too small to detect any but a very large effect, so the question remains open",
                "The intervention has a hidden large effect, which a sample of ten was simply unable to reveal",
              ],
              answer: 2,
              feedback: [
                "Pilots are worth reporting for their feasibility findings.",
                "Absence of evidence in a tiny study is not evidence of absence.",
                "Correct: with so few participants, a non-significant result is uninformative about moderate or small effects.",
                "Nothing supports that either.",
              ],
              explain: "Calibration applies to null results too: say what the study could and couldn't detect.",
            },
          ],
          takeaways: [
            "Calibrate: name the distance, separate near and far, give sizes in context, state the design and the main limitations.",
            "Replace weighty words such as 'proves' and 'works' with specific, bounded statements.",
            "Report null and mixed results; adapt framing for different audiences but never the substance.",
          ],
        },
        {
          id: "course-summary-and-revision",
          title: "Course summary and revision",
          objectives: [
            "Connect the course's main ideas into a single account of how transfer is produced and judged",
            "Plan a spaced retrieval schedule to revise the course",
            "Choose a next step in the Learning Science track or a related track",
          ],
          body: `This final lesson draws the course together, gives you retrieval prompts for every module, and suggests a spaced schedule for revising them. Use it as the course intends: try to answer each prompt from memory before looking anything up.

## Course summary

**Transfer is a matter of degree.** Using learning in a new situation ranges from near (new numbers, same format) to far (different domain, setting, purpose, people, format and time). Barnett and Ceci's (2002) taxonomy turns a vague "far transfer" label into a profile across dimensions. Salomon and Perkins (1989) add two routes: the low road of varied, extensive practice and the high road of deliberate abstraction.

**Noticing is the bottleneck.** Knowledge often stays inert because learners judge new problems by surface features. Gick and Holyoak (1980) showed that few people used a known analogy until hinted; Chi, Feltovich and Glaser (1981) showed that novices see surface where experts see principles.

**General training rarely transfers far.** The old promise of formal discipline returned in brain training, chess and music. Quality-adjusted reviews find trained-task gains, weaker near transfer and little far transfer (Simons et al., 2016; Sala & Gobet, 2017; Sala, Tatlidil & Gobet, 2018).

**Specific principles can be taught for transfer.** Comparing cases builds schemas (Gick & Holyoak, 1983; Gentner, Loewenstein & Thompson, 2003). Contrasting cases prepare learners to learn from later instruction (Schwartz & Bransford, 1998). Retrieval practice transfers moderately, more with elaborated retrieval, matching answers and high practice success (Butler, 2010; Pan & Rickard, 2018). Interleaving helps most with similar, confusable categories (Brunmair & Richter, 2019), and concreteness fading links meaning to abstraction (Fyfe et al., 2014).

**Measurement decides the conclusion.** Isomorphs, far items and PFL items measure different things. Report near and far separately, use active controls, delays and counterbalancing, and watch for overlap and researcher-made measures (Cheung & Slavin, 2016).

**The published record is optimistic.** Replications find weaker effects (Open Science Collaboration, 2015), and publication bias inflates averages. Calibrated reporting is part of the research, not an afterthought.

**Context matters in practice.** Training transfer depends on the workplace as well as the course (Baldwin & Ford, 1988; Blume et al., 2010), and study skills work best when embedded in subjects (Hattie, Biggs & Purdie, 1996).

## Revision guide

Answer each prompt from memory, then check the module.

1. **What transfer is:** Define near and far transfer. Name the six context dimensions. Explain inert knowledge with an example.
2. **Classic research:** What did a hint change in the radiation-problem studies? Why did formal discipline lose support? How did experts and novices sort physics problems?
3. **Mechanisms:** Why does comparing two cases help more than studying them separately? What makes a test a PFL test? Which conditions strengthen retrieval-practice transfer?
4. **Designing for transfer:** When does interleaving help most? Describe a concreteness-fading sequence. What are two risks of authentic tasks?
5. **Measuring transfer:** Write an isomorph for a problem you know. Why counterbalance test forms? Name three threats to validity.
6. **Reading the evidence:** How can a meta-analysis mislead? List five of the ten appraisal questions. How does publication bias inflate averages?
7. **Case studies:** Profile a programming transfer claim. Name Baldwin and Ford's three factor groups. Why does embedded study-skills training work better?
8. **Synthesis:** What can a pilot show and not show? Rewrite an overclaiming sentence in calibrated form.

**Suggested schedule.** Do a first pass through all eight prompts within two days of finishing, then again after about a week, again after about three weeks, and once more after about two months. At each pass, spend longer on prompts you couldn't answer. Mix modules within each session rather than revising one at a time. These widening gaps are one reasonable pattern: whether expanding or equal gaps work better is debated, and spacing your revision at all matters far more than the exact pattern.

## Recommended next courses

- [Evaluating Learning Interventions](#/course/evaluating-learning-interventions) takes the design and analysis skills from modules 5 and 6 further, including effect sizes, power and implementation.
- [Design an Evidence-Informed Lesson](#/course/design-an-evidence-informed-lesson) asks you to combine transfer design with the rest of the track in a complete lesson.
- The [Instructional Design track](#/courses?track=Instructional%20Design) applies these ideas to whole courses and programmes.
- [Education & Learning Design](#/courses?school=education) focuses on putting comparison, bridging and retrieval into live teaching.`,
          keyTerms: [
            {
              term: "Transfer profile",
              definition: "A description of a transfer claim across content and context dimensions.",
            },
            {
              term: "Calibration",
              definition: "Matching the strength of a claim to the strength of the evidence.",
            },
          ],
          exercise: {
            type: "match",
            title: "From finding to design",
            prompt: "Match each research finding to the design decision it most directly supports.",
            pairs: [
              [
                "Few people used a known analogy until hinted (Gick & Holyoak, 1980)",
                "Prompt learners explicitly to look for connections",
              ],
              [
                "Comparing two cases improved transfer (Gentner, Loewenstein & Thompson, 2003)",
                "Present cases side by side and ask what they share",
              ],
              [
                "Contrasting cases before a lecture improved learning from it (Schwartz & Bransford, 1998)",
                "Let learners analyse cases before explaining the theory",
              ],
              [
                "Retrieval transfer is stronger with elaborated feedback (Pan & Rickard, 2018)",
                "Explain why answers are right in quiz feedback",
              ],
              [
                "Work-environment support predicts training transfer (Blume et al., 2010)",
                "Involve managers and create early chances to apply",
              ],
              [
                "Small samples and researcher-made measures inflate effects (Cheung & Slavin, 2016)",
                "Use independent measures and treat small pilots as feasibility checks",
              ],
            ],
            explain: "Each finding becomes a design or research decision. Being able to make that move, from evidence to practice, with the evidence's limits in mind, is the core skill of the course.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A colleague plans to promote 'transfer' by adding one vivid, realistic case study to each unit and measuring success with end-of-unit quizzes made of questions like the practice questions.",
              prompt: "Which two changes would the course most strongly recommend?",
              options: [
                "Remove the cases to save time, and test only the key definitions so the quiz measures core knowledge",
                "Two contrasting cases with a comparison prompt, plus unseen, delayed far items reported separately",
                "Keep the design as it is, but add a satisfaction survey to check that learners found the cases useful",
                "Make each case more vivid and memorable, and make the quiz longer so it covers more practice questions",
              ],
              answer: 1,
              feedback: [
                "Removing cases loses meaning, and definitions test recall.",
                "Correct: comparison targets schema formation, and separate far items actually measure transfer.",
                "Satisfaction measures reactions, not transfer.",
                "Vividness can add seductive detail, and a longer practice-like quiz still measures near transfer.",
              ],
              explain: "The design and the measure both need to change: comparison to promote transfer, and far items to detect it.",
            },
            {
              type: "single",
              prompt: "Which statement best summarises the course's view of far transfer?",
              options: [
                "Far transfer is well established for brain training, thanks to large commercial and laboratory studies",
                "Far transfer is impossible, because all learning stays bound to the context in which it happened",
                "General training rarely yields broad far transfer; transfer of specific principles can be designed for and measured",
                "Far transfer happens automatically once learners have had enough practice, so design and prompts add little to it",
              ],
              answer: 2,
              feedback: [
                "The reviews do not support this.",
                "Designed transfer of specific principles is documented.",
                "Correct: this combines the sceptical evidence on general training with the positive evidence on designed transfer.",
                "Spontaneous transfer is often weak; design and prompts matter.",
              ],
              explain: "Transfer is real but bounded. Its distance, conditions and evidence all need stating.",
            },
          ],
          takeaways: [
            "Transfer is a matter of degree; noticing is the usual bottleneck; general training rarely transfers far.",
            "Comparison, preparation, retrieval with feedback, interleaving and concreteness fading can support transfer of specific principles.",
            "Measure near and far separately, read evidence critically, and report findings with calibration.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A proposal states: 'We will pilot the intervention with five colleagues and use the results to decide whether it improves far transfer.'",
            prompt: "What is the main problem?",
            options: [
              "Pilots should always have at least 100 participants to give usable results",
              "Colleagues should never take part in pilots, because they know too much about the aims",
              "Far transfer cannot be measured in a pilot, because far items need a large sample",
              "A five-person pilot can test feasibility, but it cannot estimate an effect on far transfer",
            ],
            answer: 3,
            feedback: [
              "A large sample makes it a study, not a pilot; pilots are small by design.",
              "Colleagues can take part with consent; the problem is the intended inference.",
              "Far items can be trialled in a pilot; their scores just can't estimate an effect.",
              "Correct: the pilot's role is to check materials, timing and scoring, not to estimate effects.",
            ],
            explain: "Match the purpose to the design: small pilots answer 'is this workable?', not 'does this work?'",
          },
          {
            type: "order",
            prompt: "Put these proposal sections in the order used in this course's ten-section template.",
            items: [
              "Research question and transfer profile",
              "Instructional variants and mechanism",
              "Participants, consent and anonymity",
              "Measures and scoring guide",
              "Design and analysis plan",
              "Threats to validity and limitations",
            ],
            explain: "This is this course's template order, a convention rather than a rule: question, variants, participants, measures, design and analysis, then threats. Other templates may place measures after design.",
          },
          {
            type: "multi",
            prompt: "Which features make a summary of a transfer study well calibrated? Select all that apply.",
            options: [
              "It reports near and far results separately",
              "It states the design, such as 'randomised with an active control'",
              "It names the distance of the transfer measured",
              "It describes a single positive study as strong evidence of transfer",
              "It leads with the far-transfer result and leaves out the near result",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Correct: the contrast is often the key finding.",
              "Correct: the design determines how much weight the result can bear.",
              "Correct: 'transfer' alone hides how far it reached.",
              "One study, however clear, is limited evidence. Calling it strong evidence overclaims.",
              "Dropping the near result hides the contrast between near and far, which is often the key finding.",
            ],
            explain: "Calibration means stating distance, separating outcomes, naming the design and giving the main limitations.",
          },
          {
            type: "single",
            prompt: "A large randomised trial with a standardised achievement test finds d = 0.12 for a transfer-focused maths programme. Using Kraft's (2020) benchmarks, how should this be described?",
            options: [
              "A medium effect for this kind of study",
              "A trivial effect, because it is below Cohen's 0.2",
              "A large effect by the standards of such trials",
              "No effect, because it is so close to zero",
            ],
            answer: 0,
            feedback: [
              "Correct: Kraft (2020) treats 0.05 to under 0.20 as medium for causal studies with standardised achievement outcomes.",
              "Cohen's conventions were rough defaults, not benchmarks for large education trials.",
              "Kraft's large band starts at 0.20.",
              "A positive effect of 0.12 is not 'no effect'.",
            ],
            explain: "Benchmarks depend on context. For large causal education studies with standardised outcomes, 0.12 is meaningful.",
          },
          {
            type: "fill",
            prompt: "When no participants are available, a ____-pilot combined with expert review is a legitimate way to check materials.",
            accept: ["self", "self-"],
            explain: "Working through the materials yourself and having an expert check the far items catches many problems before real participants are involved.",
          },
          {
            type: "scenario",
            scenario: "A ten-person pilot finds no significant difference on far-transfer items. The author writes: 'Comparison activities do not improve far transfer.'",
            prompt: "Which revision is best?",
            options: [
              "'Comparison activities harm far transfer, so they should be removed from every unit of the whole course'",
              "'Comparison activities improve far transfer, so they should be added to every unit of the course'",
              "'The pilot was too small to estimate far-transfer effects; it showed items F2 and F3 need rewording'",
              "Delete the far-transfer results from the final report, since they showed no significant difference at all",
            ],
            answer: 2,
            feedback: [
              "Nothing in the data supports harm.",
              "Nothing in the data supports benefit.",
              "Correct: it avoids treating a tiny null result as evidence of no effect, and reports what the pilot did show.",
              "Dropping results is selective reporting.",
            ],
            explain: "Calibration applies to null results: say what the study could detect, and report every planned outcome.",
          },
        ],
      },
    },
  ],
  project: {
    title: "A transfer study proposal and pilot",
    brief: `Design, pilot and report a small transfer study for a skill you care about.

You will choose a skill that you teach, train or are learning, and a principle within it that learners should be able to use beyond the situations where they practise it. You will design two versions of instruction: one built to promote transfer using mechanisms from this course (for example comparison of cases, interleaving, bridging prompts, concreteness fading or retrieval practice with explanatory feedback), and a comparison version that differs only in the feature you are testing. You will write near- and far-transfer measures with a scoring guide, and plan the design, analysis and threats to validity in a written proposal.

You will then run a **pilot**: either with 3–6 consenting participants, such as colleagues, friends, learners or family members, or, if that isn't possible, a documented **self-pilot plus an expert review** by someone who knows the subject. The pilot tests whether your materials, timing and scoring work. It is not expected to show whether the instruction works, and your write-up must say so.

The finished portfolio has five parts: the proposal (about 1,500–2,500 words), both instruction variants, the measures and scoring guide, the pilot data in an anonymised table, and a short findings report with explicit limitations and a revised plan.`,
    requirements: [
      "The proposal states a one-sentence research question, profiles every transfer outcome on the content and context dimensions, and labels each as near, far or preparation for future learning.",
      "Two instruction variants are fully written: a transfer-promoting version justified by at least two named mechanisms from modules 3 and 4, and a comparison version that shares all but the one mechanism being tested.",
      "The measures include at least four near-transfer isomorphs and at least three far-transfer items (one may be a PFL item), none reused from instruction or practice materials, with a scoring guide that has anchor examples for each score level.",
      "The design and analysis plan specifies assignment, test timing including a delay, counterbalancing where relevant, separate near and far summaries, and a threats-to-validity section covering internal, construct and external validity.",
      "The pilot involves 3–6 participants who gave informed consent and are identified only by anonymous codes, or a documented self-pilot plus a written expert review of the far items.",
      "The findings report presents pilot results descriptively, states explicitly that the pilot cannot estimate effects, lists at least three specific limitations, and describes the changes made as a result of the pilot.",
    ],
    milestones: [
      {
        id: "choose-skill-and-profile",
        title: "Choose the skill and profile the transfer you want",
        description: "Choose a skill and a specific principle within it. Write the research question. Describe the learning situation and two or three target situations where the principle should transfer, and profile each on the six context dimensions. Decide which outcomes will be near, far and PFL. This takes about 90 minutes.",
        checks: [
          "The research question names the skill, the two variants and the transfer outcomes in one sentence",
          "Each target situation has a six-row profile with a near or far judgement and a reason",
        ],
      },
      {
        id: "design-instruction-variants",
        title: "Design the two instruction variants",
        description: "Write both versions of the instruction in full: materials, examples, practice items, prompts and timings. Make the transfer-promoting version use at least two mechanisms from modules 3 and 4, and justify each with research covered in the course. Test one of them: build the others into both versions, so the versions differ only in the tested feature. Match them in content, time and effort. Ask someone to read both and confirm that they look equally engaging. This takes about 150 minutes.",
        checks: [
          "Both variants could be delivered by another person from your materials alone",
          "A table lists every difference between the variants, and only the tested feature differs",
          "Each mechanism used is linked to research covered in the course",
        ],
      },
      {
        id: "write-measures-and-scoring-guide",
        title: "Write the measures and scoring guide",
        description: "Build a test blueprint, then write at least four near isomorphs and at least three far items, one of which may be a PFL item with an embedded resource. Check every item against your instruction and practice materials for reused wording, numbers, cover stories or surface layout (near isomorphs keep the required method, and far items the target principle, by design). Write a scoring guide with full, partial and no-credit anchor examples for open responses. If you use a pre-test, write two parallel forms. This takes about 160 minutes.",
        checks: [
          "The blueprint lists each item's principle, distance and how it differs from instruction",
          "No transfer item shares wording, numbers, cover story or surface layout with instruction or practice items",
          "The scoring guide has anchor examples for each score level",
        ],
      },
      {
        id: "plan-design-analysis-threats",
        title: "Plan the design, analysis and threats to validity",
        description: "Complete the proposal. Specify how participants will be assigned, when each test happens (include at least one delayed test), and how forms or orders will be counterbalanced. Write the analysis plan: means and standard deviations for near and far scores separately, and what a full study would need in order to estimate an effect size. Write a threats-to-validity section with at least two internal, two construct and one external threat, and how you reduce each. Add a consent and anonymity statement. This takes about 130 minutes.",
        checks: [
          "The proposal contains all ten sections from the course template",
          "The threats section names specific threats and specific mitigations",
          "The consent and anonymity procedure is written out",
        ],
      },
      {
        id: "run-the-pilot",
        title: "Run the pilot",
        description: "Recruit 3–6 participants, obtain informed consent and assign each an anonymous code. Assign them to variants, for example by coin toss, deliver the instruction, then give the near and far measures, including the delayed test. Record timings, questions participants ask and any items that cause confusion. Score all responses with your guide and have a second person score at least a sample independently. If you can't recruit participants, complete a documented self-pilot under realistic timing and obtain a written expert review of the far items instead. This takes about 190 minutes.",
        checks: [
          "An anonymised table records each participant's variant and item-level scores",
          "Notes record timings, confusions and participant comments",
          "Scoring agreement on the double-scored sample is reported, or the expert review is attached",
        ],
      },
      {
        id: "analyse-and-write-up",
        title: "Analyse and write up the findings",
        description: "Summarise the pilot descriptively: near and far means and standard deviations by variant, item-level problems, scoring agreement and feasibility findings. State plainly that the pilot cannot estimate effects. List at least three specific limitations. Describe every change you made to materials, measures or design as a result, and write a calibrated two-sentence summary suitable for a colleague. This takes about 120 minutes.",
        checks: [
          "Near and far results are reported separately and described as descriptive only",
          "At least three specific limitations are listed",
          "A revised plan and a calibrated summary are included",
        ],
      },
    ],
    testCases: [
      {
        name: "Far items are genuinely far",
        steps: "Pick any far item. Compare it line by line with every instruction and practice item, then fill in its six-dimension profile.",
        expected: "No wording, numbers, cover story or surface layout are copied (the target principle is shared by design); the item differs from instruction on at least two context dimensions; it needs the target principle and is solvable without untaught knowledge.",
      },
      {
        name: "The comparison isolates one feature",
        steps: "List every difference between the two instruction variants, including content, time, number of examples and prompts.",
        expected: "Only the feature being tested differs. Time and content are matched.",
      },
      {
        name: "Scoring is reproducible",
        steps: "Give the scoring guide and three anonymised far-item responses to someone who has not seen your project, and ask them to score them.",
        expected: "Their scores match yours on at least two of three responses, and any disagreement leads to a clarified criterion.",
      },
      {
        name: "The write-up is calibrated",
        steps: "Read the findings report and highlight every claim about whether the instruction 'works', 'improves' or 'transfers'.",
        expected: "No claim of effect is made from pilot data; results are described as descriptive, with feasibility findings and limitations stated explicitly.",
      },
    ],
    rubric: [
      {
        criterion: "Transfer profile and research question",
        levels: {
          excellent: "A precise question, with every outcome profiled on all six context dimensions and convincingly labelled near, far or PFL.",
          proficient: "A clear question and outcomes labelled near or far with reasons, though some dimensions are thinly justified.",
          developing: "The question is vague, or 'transfer' is used without saying what transfers or how far.",
        },
      },
      {
        criterion: "Instruction design",
        levels: {
          excellent: "Two complete variants differing only in the tested feature, with mechanisms clearly justified from the research covered in the course.",
          proficient: "Two usable variants with justified mechanisms, but with minor unintended differences between them.",
          developing: "Variants differ in several ways, or the transfer-promoting design is not linked to any mechanism.",
        },
      },
      {
        criterion: "Measures and scoring",
        levels: {
          excellent: "A full blueprint; near isomorphs and far items free of overlap; a scoring guide with clear anchors and a reliability check.",
          proficient: "Sound near and far items with a usable scoring guide, though anchors or the overlap check are incomplete.",
          developing: "'Far' items are really isomorphs, or open responses lack a scoring guide.",
        },
      },
      {
        criterion: "Design, analysis and threats to validity",
        levels: {
          excellent: "Assignment, delay, counterbalancing and separate near/far analysis are planned; threats are specific and mitigations are realistic.",
          proficient: "Most design elements are planned and the main threats are identified, with some generic mitigations.",
          developing: "No delay or comparison is planned, or threats are listed without connection to the design.",
        },
      },
      {
        criterion: "Pilot conduct and ethics",
        levels: {
          excellent: "Consent and anonymity are documented, the procedure is followed and recorded in detail, and scoring agreement or expert review is reported.",
          proficient: "The pilot was run ethically and recorded, with limited evidence on scoring consistency.",
          developing: "Consent or anonymity is missing, or the pilot is too poorly recorded to learn from.",
        },
      },
      {
        criterion: "Honest reporting",
        levels: {
          excellent: "Results are descriptive and separated by near and far; there are no effect claims, specific limitations, and a clear revised plan with a calibrated summary.",
          proficient: "Results are reported honestly with limitations, but the summary or revised plan is general.",
          developing: "The report claims the instruction works on the basis of pilot data, or omits limitations.",
        },
      },
    ],
    estimatedMinutes: 840,
    stretch: [
      "Preregister your full-study plan in a dated document before running a larger version, listing every outcome you will report.",
      "Run the full study with at least two groups of learners and compute Cohen's d for near and far outcomes, interpreting it with both Cohen's (1992) and Kraft's (2020) frames.",
      "Add a preparation-for-future-learning measure and compare what it shows with your traditional far items.",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "An app company reports that users who played its reasoning game for six weeks improved on 'untrained reasoning puzzles' given in the same app, compared with users who did nothing.",
        prompt: "Which description of this evidence is most accurate?",
        options: [
          "Strong evidence of far transfer to everyday reasoning, because the test puzzles were ones users had never trained on",
          "High-road transfer, because reasoning is abstract and the game trains general reasoning principles",
          "No evidence of learning at all, because a do-nothing comparison group makes the result meaningless",
          "Near transfer under similar conditions with a weak control, so it says little about everyday reasoning",
        ],
        answer: 3,
        feedback: [
          "The test sits near on almost every context dimension, and reviews find little far transfer from such training (Simons et al., 2016).",
          "The road describes the mechanism; nothing here shows deliberate abstraction.",
          "There is evidence of learning on closely related tasks.",
          "Correct: same app, format and purpose; only the puzzles changed, and a do-nothing control leaves expectation uncontrolled.",
        ],
        explain: "Profile the distance and check the control. Untrained puzzles in the same app are near, and no-contact controls inflate effects.",
      },
      {
        type: "multi",
        prompt: "Which are context dimensions in Barnett and Ceci's (2002) taxonomy? Select all that apply.",
        options: ["Temporal context", "Knowledge domain", "Physical context", "Learner age", "Modality"],
        answers: [0, 1, 2, 4],
        feedback: [
          "Correct: how long after learning.",
          "Correct: same or different subject.",
          "Correct: same or different place.",
          "Learner age is a participant feature, not a context dimension.",
          "Correct: the form of the response.",
        ],
        explain: "The six context dimensions are knowledge domain, physical, temporal, functional and social context, and modality.",
      },
      {
        type: "single",
        prompt: "In the radiation-problem studies, what most increased the number of people who solved the problem after reading the fortress story?",
        options: [
          "Removing the story from the materials",
          "A longer time limit for the problem",
          "A hint that the earlier story might help",
          "Reading the story a second time first",
        ],
        answer: 2,
        feedback: [
          "Without the story, the analogy isn't available at all.",
          "Time was not the reported key factor.",
          "Correct: many more solved it once hinted (Gick & Holyoak, 1980).",
          "The key manipulation was the hint, not repetition.",
        ],
        explain: "The knowledge was available but inert; a hint solved the noticing problem.",
      },
      {
        type: "scenario",
        scenario: "In a card sort of twelve chemistry problems, a student groups them as 'problems with gases', 'problems with acids' and 'problems with metals'. The teacher designed the set so that each group mixes problems needing different principles.",
        prompt: "What does this suggest, and what should the teacher do?",
        options: [
          "The student has no real chemistry knowledge, so restart the course from the beginning and reteach the basics",
          "The student sorts by surface features; compare problems sharing a principle side by side across substances",
          "The student has expert-like understanding, because the groups are consistent; move on to new content",
          "The sort shows nothing, because card sorts measure only memory; give a written test of principles instead",
        ],
        answer: 1,
        feedback: [
          "The sort shows how knowledge is organised, not that it is absent.",
          "Correct: surface-based grouping mirrors the novice pattern (Chi, Feltovich & Glaser, 1981), and comparison helps make structure visible.",
          "Experts group by principle, not by substance.",
          "Sorting tasks reveal problem representation.",
        ],
        explain: "Grouping by substance rather than principle predicts poor transfer to new contexts; comparison across surfaces targets that.",
      },
      {
        type: "scenario",
        scenario: "A sales trainer has two short case studies in which a stalled deal was rescued by offering a free trial period: one with a hospital, one with a building firm. She can either present each case in a separate session with questions about it, or put both cases on one page and ask trainees to write the single move that rescued both deals. Time and cases are the same either way.",
        prompt: "Which option is more likely to help trainees use the move with a new kind of client, and why?",
        options: [
          "Separate sessions, because each case gets more focused attention and is less likely to be confused with the other",
          "Either option, because the cases and the time spent on them are identical, so trainees learn the same thing",
          "Both cases on one page, with a prompt to name the shared move, because comparison exposes the common structure",
          "Separate sessions, because answering questions is retrieval practice, which always beats comparison for transfer",
        ],
        answer: 2,
        feedback: [
          "Focused attention on each case keeps the principle tied to that case's surface.",
          "The material is identical, but the processing differs, and that is what changed transfer in the research.",
          "Correct: side-by-side comparison improved transfer of a negotiation principle more than studying the same cases separately (Gentner, Loewenstein & Thompson, 2003).",
          "Retrieval practice is valuable, but here the question is whether learners abstract the shared structure; comparison targets that directly.",
        ],
        explain: "Analogical encoding: the same cases, compared rather than studied separately, lead to better transfer of the shared principle.",
      },
      {
        type: "order",
        prompt: "Put the stages of a preparation-for-future-learning study in order.",
        items: [
          "Assign learners to different preparation activities",
          "Run the preparation activities",
          "Give every learner the same new learning resource",
          "Test everyone on new problems that need the resource's content",
        ],
        explain: "The shared resource between preparation and test is what makes it a PFL design (Bransford & Schwartz, 1999).",
      },
      {
        type: "scenario",
        scenario: "A trainer's retrieval quizzes ask only for definitions. Staff score well but rarely apply the ideas to new customer situations.",
        prompt: "Which change is best supported by Pan and Rickard (2018)?",
        options: [
          "Replace quizzes with rereading the definitions, which takes less time and causes less anxiety",
          "Remove feedback from the quizzes so they are harder, since struggling makes answers more memorable",
          "Repeat the definition quizzes more often until every member of staff scores full marks",
          "Add application questions with explanatory feedback, and track unseen scenarios separately",
        ],
        answer: 3,
        feedback: [
          "Restudy transferred less well than testing (Butler, 2010).",
          "Explanatory feedback supports transfer.",
          "More of the same strengthens recall of definitions.",
          "Correct: transfer was stronger with elaborated retrieval practice and when practice and the target task call for the same responses.",
        ],
        explain: "Make practice resemble the target use and explain answers; then measure transfer on items never practised.",
      },
      {
        type: "multi",
        prompt: "Which statements about interleaving are supported by the research evidence? Select all that apply.",
        options: [
          "It tends to help as much with word lists as with similar categories",
          "Its benefit is strongest for similar, easily confused categories",
          "Learners often believe blocking helped them more",
          "It can look worse during practice but produce better delayed performance",
        ],
        answers: [1, 2, 3],
        feedback: [
          "Brunmair and Richter (2019) found it may not help, or may hurt, with some materials such as word lists.",
          "Correct: Brunmair and Richter (2019).",
          "Correct: Kornell and Bjork (2008).",
          "Correct: Rohrer and Taylor (2007).",
        ],
        explain: "Interleaving is a real but conditional benefit that learners tend to underrate.",
      },
      {
        type: "fill",
        prompt: "A sequence that moves from concrete objects, through simplified diagrams, to abstract symbols is called concreteness ____.",
        accept: ["fading"],
        explain: "Fyfe et al. (2014) reviewed concreteness fading and concluded it can support learning and transfer.",
      },
      {
        type: "scenario",
        scenario: "A study selects the 20 lowest-scoring pupils on an autumn reasoning test, gives them a transfer-focused programme, and reports large gains in spring. There is no comparison group.",
        prompt: "What is the strongest alternative explanation?",
        options: [
          "Regression to the mean",
          "Preparation for future learning",
          "Counterbalanced test forms",
          "Mindful high-road transfer",
        ],
        answer: 0,
        feedback: [
          "Correct: extreme low scorers tend to score higher next time even without help.",
          "PFL is a way of measuring transfer, not an alternative explanation here.",
          "Counterbalancing is a design remedy, not an explanation for gains.",
          "This describes a transfer mechanism, not a threat to validity.",
        ],
        explain: "Selecting on extreme scores with no comparable control invites regression to the mean.",
      },
      {
        type: "code",
        prompt: "Complete the line so that `sd` is the sample standard deviation, where `ss` is the sum of squared deviations from the mean.",
        language: "javascript",
        code: `const n = xs.length;
const sd = Math.sqrt(ss / (____));`,
        accept: ["xs.length - 1", "n - 1", "xs.length-1", "n-1"],
        explain: "The sample standard deviation divides the sum of squared deviations by n − 1.",
      },
      {
        type: "single",
        prompt: "Which study features did Cheung and Slavin (2016) associate with larger reported effect sizes?",
        options: [
          "Random assignment, active control groups and outcome assessors blind to condition",
          "Preregistration, open data and independent replication of results by other teams",
          "Large samples, standardised achievement tests and longer programme durations",
          "Published articles, small-scale trials, researcher-made measures and quasi-experimental designs",
        ],
        answer: 3,
        feedback: [
          "Random assignment is not among the features linked to inflation.",
          "These are reforms aimed at reducing bias.",
          "Large samples and standardised tests go with smaller effects, and longer duration was not one of the features they linked to larger effects.",
          "Correct: these features tend to inflate effects.",
        ],
        explain: "When reading transfer research, expect smaller effects from stronger designs.",
      },
      {
        type: "scenario",
        scenario: "A literature on a transfer intervention contains six published studies, all significant, averaging d = 0.6. A search of theses finds eight unpublished studies, mostly null.",
        prompt: "What is the most reasonable conclusion?",
        options: [
          "The true effect is exactly 0.6, because all six published studies were significant and agree with each other",
          "The intervention is harmful, because most of the unpublished studies found no benefit for pupils at all",
          "The true effect is likely smaller, because publication bias has probably inflated the published average",
          "The unpublished studies should be ignored, because theses are not peer reviewed in the way journal articles are",
        ],
        answer: 2,
        feedback: [
          "The published average is unlikely to be the true effect.",
          "Null results don't indicate harm.",
          "Correct: including unpublished studies typically lowers the estimate.",
          "Ignoring them recreates the bias.",
        ],
        explain: "Publication bias pushes visible evidence upwards; replications also tend to find weaker effects (Open Science Collaboration, 2015).",
      },
      {
        type: "scenario",
        scenario: "Staff from two branches attend the same coaching-skills course and get similar ratings and end-of-course scores. In branch X, managers discuss the course with each person and schedule two coaching conversations in the following fortnight. In branch Y, managers are not involved and workloads are unchanged.",
        prompt: "What does the training-transfer research predict six months later?",
        options: [
          "No difference, because the course and end-of-course scores were the same in both branches",
          "Neither branch will use the skills at work, because training never transfers",
          "Branch X staff are more likely to be coaching at work, thanks to their managers' support",
          "Branch Y will do better, because staff were left to apply the skills in their own way",
        ],
        answer: 2,
        feedback: [
          "Equal learning at the end of a course does not guarantee equal use at work; the environment differs.",
          "Training can transfer; whether it does depends partly on the work environment.",
          "Correct: work-environment factors such as support predict transfer (Blume et al., 2010), and branch X adds support and an early opportunity to apply.",
          "Lack of support and opportunity is associated with weaker transfer, not stronger.",
        ],
        explain: "Transfer of training depends on what happens back at work, not only in the course (Baldwin & Ford, 1988; Blume et al., 2010).",
      },
      {
        type: "short",
        prompt: "A colleague piloted a new comparison-based activity with five people and writes: 'Our pilot proves the activity improves far transfer, so we should adopt it across the organisation.' Rewrite the conclusion in calibrated form and explain two reasons for your changes.",
        modelAnswer: "Calibrated version: 'In a five-person pilot, the comparison activity was feasible and the materials worked after we revised two unclear items. The pilot was too small to estimate effects on transfer. We propose a randomised comparison with an active control and a delayed far-transfer measure before any wider adoption.' Reasons: with five people, group differences are dominated by individual variation, so a pilot tests feasibility, not effects; small samples are associated with inflated effects (Cheung & Slavin, 2016); 'far' should be profiled rather than asserted; and 'proves' overclaims for any single study.",
        keyPoints: [
          "States that a five-person pilot tests feasibility and cannot estimate effects",
          "Removes 'proves' and the adoption recommendation, or makes it conditional",
          "Proposes a stronger study, such as randomised, active control, delayed far measure",
          "Names the distance of transfer, or notes that small samples inflate effects",
        ],
      },
    ],
  },
};
