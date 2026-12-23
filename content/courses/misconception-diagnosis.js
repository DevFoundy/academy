export default {
  id: "misconception-diagnosis",
  version: 1,
  status: "published",
  title: "Misconception Diagnosis",
  subtitle: "Find, analyse and fix the wrong ideas that block learning",
  summary: "Learn to tell misconceptions from gaps and slips, write diagnostic questions whose wrong answers reveal specific wrong ideas, analyse responses, and design and check interventions that make conceptual change last.",
  description: `A learner who simply doesn't know something is easy to help: you teach it. A learner who confidently "knows" something that is wrong is harder. Their wrong idea often makes sense to them, it may have served them well for years, and it can quietly survive a perfectly good explanation. Teachers, trainers and tutors who can spot these ideas early, and name them precisely, can teach far more efficiently.

This course treats misconception diagnosis as a practical craft. Module 1 explains what misconceptions are, where they come from and why they resist change. Module 2 shows how to find them with diagnostic and hinge questions, distractors built from known errors, and two-tier items with confidence ratings. Module 3 turns to analysis: you will write a small JavaScript function that tallies distractor choices by misconception, run diagnostic interviews and think-alouds, and read systematic "bugs" in written work.

Module 4 covers what to do next: refutation texts, cognitive conflict and predict-observe-explain tasks, bridging analogies and contrasting cases, each with its limits. Module 5 works through well-documented cases in science, mathematics and programming. Module 6 brings it together in a reusable misconception inventory and shows how to check that change lasts. Every teaching lesson labels its claims as **Established**, **Contested** or **Unsupported**.

The capstone asks you to build a diagnostic assessment for one topic, use it with real learners or volunteers, analyse the results, run a targeted intervention and re-check after a delay.`,
  school: "education",
  code: "DFA-0757",
  track: "Learning Science",
  level: "intermediate",
  audience: "Teachers, trainers, tutors and instructional designers who want to find and fix the specific wrong ideas that stop their learners from understanding.",
  updated: "2026-12",
  tags: [
    "learning science",
    "misconceptions",
    "conceptual change",
    "diagnostic assessment",
    "hinge questions",
    "distractor analysis",
    "formative assessment",
    "refutation text",
    "predict-observe-explain",
    "think-aloud",
    "procedural bugs",
    "science education",
    "mathematics education",
    "computing education",
  ],
  skills: [
    "Distinguish misconceptions from knowledge gaps and slips",
    "Explain where misconceptions come from and why they persist",
    "Write diagnostic and hinge questions with misconception-mapped distractors",
    "Analyse response patterns, confidence ratings and interview evidence",
    "Design refutation texts, predict-observe-explain tasks and bridging analogies",
    "Plan delayed re-checks and transfer items to test whether change lasts",
    "Build and maintain a misconception inventory for a topic",
  ],
  objectives: [
    "Diagnose whether a learner's error is most likely a misconception, a knowledge gap or a slip, using the pattern of their answers and explanations",
    "Explain why misconceptions persist, using the conditions for conceptual change and the idea of ontological categories",
    "Design diagnostic items, including hinge and two-tier questions, whose distractors each map to a named misconception",
    "Calculate how often each misconception appears in a set of responses and decide what the pattern means for teaching",
    "Plan an intervention, such as a refutation text or predict-observe-explain task, that targets a specific misconception, and state its limits",
    "Evaluate whether conceptual change has lasted by using delayed re-checks and transfer items that do not reuse practice questions",
  ],
  prerequisites: {
    courses: ["memory-and-retrieval-basics"],
    knowledge: [
      "Experience teaching, training or tutoring a topic, or access to someone who does",
      "Basic JavaScript reading for one code exercise (variables, arrays, objects and loops)",
    ],
  },
  resources: [
    {
      title: "Posner, Strike, Hewson & Gertzog (1982), Accommodation of a scientific conception",
      url: "https://doi.org/10.1002/sce.3730660207",
      note: "The classic account of the conditions under which learners give up one conception for another",
    },
    {
      title: "Chi, Slotta & de Leeuw (1994), From things to processes",
      url: "https://doi.org/10.1016/0959-4752(94)90017-5",
      note: "Argues that some misconceptions, such as heat as a substance, are robust because they sit in the wrong kind of category",
    },
    {
      title: "Gupta, Hammer & Redish (2010), The case for dynamic models of learners' ontologies in physics",
      url: "https://doi.org/10.1080/10508406.2010.491751",
      note: "A challenge to the fixed-category account: people's categories shift with context",
    },
    {
      title: "Vosniadou & Brewer (1992), Mental models of the earth",
      url: "https://doi.org/10.1016/0010-0285(92)90018-W",
      note: "Shows how children build synthetic models that blend what they are told with everyday experience",
    },
    {
      title: "Brown & Burton (1978), Diagnostic models for procedural bugs in basic mathematical skills",
      url: "https://doi.org/10.1016/S0364-0213(78)80004-4",
      note: "The origin of the idea that many arithmetic errors are systematic bugs you can diagnose from answer patterns",
    },
    {
      title: "Tippett (2010), Refutation text in science education",
      url: "https://doi.org/10.1007/s10763-010-9203-x",
      note: "A review of two decades of research on texts that state, refute and replace a misconception",
    },
    {
      title: "Schwartz & Bransford (1998), A time for telling",
      url: "https://doi.org/10.1207/s1532690xci1604_4",
      note: "Shows how analysing contrasting cases can prepare learners to get more from an explanation",
    },
    {
      title: "Metcalfe (2017), Learning from errors",
      url: "https://doi.org/10.1146/annurev-psych-010416-044022",
      note: "Reviews when errors followed by feedback help learning, including the hypercorrection of confident errors",
    },
  ],
  glossary: [
    {
      term: "Misconception",
      definition: "A stable, coherent idea that conflicts with the accepted view of a topic and that a learner uses consistently to reason and answer questions.",
    },
    {
      term: "Knowledge gap",
      definition: "Missing knowledge: the learner has not yet met or learned the idea, so there is nothing wrong to replace, only something to add.",
    },
    {
      term: "Slip",
      definition: "A one-off error made by someone who knows and normally applies the correct idea, often caused by haste, fatigue or distraction.",
    },
    {
      term: "Synthetic model",
      definition: "A mental model that blends instruction with everyday experience, such as a flattened or hollow earth, so that both seem true at once.",
    },
    {
      term: "Conceptual change",
      definition: "The process of restructuring or replacing an existing conception, rather than simply adding new facts to it.",
    },
    {
      term: "Ontological category",
      definition: "The basic kind of thing a concept is taken to be, such as a substance, an object or a process.",
    },
    {
      term: "Diagnostic question",
      definition: "A question designed so that each wrong answer points to a specific misconception or error, not just to 'wrong'.",
    },
    {
      term: "Hinge question",
      definition: "A quick diagnostic question asked at the pivot point of a lesson, whose results decide what the teacher does next.",
    },
    {
      term: "Distractor",
      definition: "A wrong option in a multiple-choice question; in a diagnostic item, each distractor is built from a known error.",
    },
    {
      term: "Two-tier item",
      definition: "A question with an answer tier and a reasoning tier, so that you can see why a learner chose an answer as well as which answer they chose.",
    },
    {
      term: "Confidence rating",
      definition: "A learner's report of how sure they are of an answer, used to tell confident misconceptions from guesses.",
    },
    {
      term: "Distractor analysis",
      definition: "Counting which wrong options learners chose, and grouping them by the misconception each represents.",
    },
    {
      term: "Think-aloud",
      definition: "A method in which a learner says what they are thinking while solving a problem, without being prompted to explain or justify.",
    },
    {
      term: "Diagnostic interview",
      definition: "A one-to-one conversation built around a task, in which the interviewer probes a learner's reasoning with neutral follow-up questions.",
    },
    {
      term: "Procedural bug",
      definition: "A systematic flaw in a procedure that produces predictable wrong answers on some problems and correct answers on others.",
    },
    {
      term: "Refutation text",
      definition: "A text that states a common misconception, explicitly says it is wrong, and explains the accepted view and why it is better.",
    },
    {
      term: "Cognitive conflict",
      definition: "The tension a learner feels when evidence they trust contradicts what they expected, used as a lever for conceptual change.",
    },
    {
      term: "Predict-observe-explain",
      definition: "A task sequence in which learners commit to a prediction, observe what happens, then explain any difference between the two.",
    },
    {
      term: "Bridging analogy",
      definition: "An intermediate case that connects a situation learners already reason about correctly to a target situation they find hard.",
    },
    {
      term: "Misconception inventory",
      definition: "A maintained record, for one topic, of known misconceptions, how to detect each one, what to do about it and what has happened when you tried.",
    },
  ],
  modules: [
    {
      id: "what-misconceptions-are",
      title: "What misconceptions are",
      summary: "How misconceptions differ from gaps and slips, where they come from, and why they survive good teaching.",
      lessons: [
        {
          id: "misconceptions-gaps-and-slips",
          title: "Misconceptions, gaps and slips",
          objectives: [
            "Distinguish a misconception from a knowledge gap and a slip",
            "Use patterns across several answers to decide which kind of error is most likely",
            "Explain why the three kinds of error call for different responses",
          ],
          body: `Three learners answer the same question wrongly: "Which is larger, 0.25 or 0.3?" All three write 0.25. On paper they look identical. They are not. One has barely met decimals. One believes a longer decimal is always larger. One knows perfectly well but misread the question. Each needs something different from you.

## Three kinds of error

A **knowledge gap** is missing knowledge. The learner has not yet met the idea, or met it too briefly to keep it. There is nothing wrong to remove, only something to add. Gaps often show up as blanks, "I don't know", or guesses that vary from item to item.

A **slip** is a one-off error by someone who knows the right idea and normally uses it, caused by haste, fatigue or a misread word. Slips are inconsistent, and the learner usually spots the error when asked to check.

A **misconception** is a stable idea that conflicts with the accepted view, and that the learner uses consistently to reason. "A longer decimal is a larger number" is a rule. It produces the same kind of wrong answer every time it applies, and the learner can often explain it with confidence. Many misconceptions also give correct answers on some items: 0.45 really is larger than 0.3, for example. That partial success is part of why they survive.

## Telling them apart

You can rarely classify an error from one answer. You need a pattern. Three questions help:

1. **Is it consistent?** Does the learner make the same kind of error on parallel items? Consistency points to a misconception; one stray error among correct answers points to a slip.
2. **Is it predictable?** Can you name a rule that would produce exactly these wrong answers and these right ones? If so, you have a candidate misconception.
3. **What does the learner say?** A misconception usually comes with a confident reason. A gap comes with uncertainty. A slip is often corrected on the spot.

## Why the distinction matters

For a gap, you teach. For a slip, a prompt to check is usually enough; re-teaching wastes time. For a misconception, teaching the correct idea is often not enough, because the learner may file it alongside the old idea instead of replacing it. You need to bring the wrong idea into the open and show where it fails.

## Worked example

Imagine Ms Okafor, who teaches a Year 7 maths class. She sets six comparison items:

| Item | Correct | Jade | Sam | Leo |
|---|---|---|---|---|
| 0.25 or 0.3 | 0.3 | 0.25 | 0.25 | 0.25 |
| 0.4 or 0.36 | 0.4 | 0.36 | blank | 0.4 |
| 0.5 or 0.125 | 0.5 | 0.125 | 0.5 | 0.5 |
| 0.7 or 0.65 | 0.7 | 0.65 | 0.65 | 0.7 |
| 0.8 or 0.81 | 0.81 | 0.81 | blank | 0.81 |
| 0.09 or 0.1 | 0.1 | 0.09 | 0.1 | 0.1 |

She reasons through each learner:

1. **Jade** chooses the longer decimal every time. That is one rule, applied consistently, and it explains every answer, including the one she gets right (0.81). This is a likely misconception: "longer means larger".
2. **Sam** leaves two blanks and gets others both right and wrong with no rule that fits them all. This looks like a gap: he is unsure how decimal places work at all.
3. **Leo** gets five of six right. His one error matches Jade's rule, but he doesn't apply it anywhere else. When asked, he says "Oh, I thought it asked which was smaller." This is a slip.

She plans three responses: a word with Leo about checking, a place-value re-teach for Sam's group, and a task for Jade's group that confronts the "longer means larger" rule.

## Real-world applications

- **Classroom:** A science teacher sets three parallel questions on one idea, so a single error can't be mistaken for a stable belief.
- **Workplace training:** A trainer sees several staff consistently treat "anonymised" and "pseudonymised" data as the same, and plans a targeted contrast rather than repeating the module.
- **Tutoring:** A programming tutor asks a student to talk through a failing loop, to hear whether the problem is a wrong model or a typo.

## Common misconceptions

- **"Every wrong answer reveals a misconception."** Many errors are slips or gaps. Treating them all as deep misconceptions wastes time.
- **"Misconceptions are a sign of low ability."** Capable learners hold them too, often because the wrong idea is a sensible generalisation.
- **"If the learner gets some items right, they can't have a misconception."** Many misconceptions give correct answers on some items. Look at the pattern, not the score.

## How strong is the evidence?

- **Established**: Many errors are systematic rather than random, so patterns of answers can reveal the rule a learner is using (Brown & Burton, 1978).
- **Established**: Some learners hold stable, coherent wrong ideas that they combine with what they are taught (Vosniadou & Brewer, 1992).
- **Contested**: That the three categories are always cleanly separable. In practice, a learner can have a partial gap and a fragile wrong rule at once, so treat the categories as working hypotheses to test, not fixed labels.`,
          keyTerms: [
            {
              term: "Misconception",
              definition: "A stable wrong idea that a learner uses consistently to reason and answer.",
            },
            {
              term: "Knowledge gap",
              definition: "Missing knowledge that needs to be taught, with no wrong idea to replace.",
            },
            {
              term: "Slip",
              definition: "A one-off error by someone who knows and normally applies the correct idea.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Misconception, gap or slip?",
            prompt: "Read each short description of a learner's errors and decide which kind of error is most likely.",
            categories: ["Misconception", "Knowledge gap", "Slip"],
            items: [
              {
                text: "On five force questions, a student always draws a force in the direction of motion, even for a ball rising after it leaves the hand",
                category: "Misconception",
              },
              {
                text: "A trainee leaves every question on VAT rates blank and says the topic wasn't in her induction",
                category: "Knowledge gap",
              },
              {
                text: "A strong student writes 7 x 8 = 54 on one item, gets every other times-table item right, and corrects it at once when asked to check",
                category: "Slip",
              },
              {
                text: "A child says that 3 x 0.5 must be bigger than 3, and gives the same reason on three similar items",
                category: "Misconception",
              },
              {
                text: "A new coder asks what a 'return value' is when shown a function",
                category: "Knowledge gap",
              },
              {
                text: "A nurse who calculates doses correctly every day misplaces a decimal point during a rushed end-of-shift quiz",
                category: "Slip",
              },
            ],
            explain: "Misconceptions are consistent and come with a reason. Gaps show up as blanks, guesses or 'I haven't met this'. Slips are isolated errors that the learner usually corrects when prompted, among otherwise correct work.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A trainer gives new support staff eight questions on a ticketing system's priority rules. Ravi gets two wrong. Both times he ranks a customer's complaint about slow loading as top priority, ahead of a full outage. When asked, he explains: \"The customer was angrier, so it's more urgent.\"",
              prompt: "What is the best interpretation, and what should the trainer do?",
              options: [
                "Not enough evidence yet: two errors on eight items are too few to support any interpretation, so the trainer should wait",
                "A slip: two errors out of eight is a good score, so the trainer should just remind Ravi to check each ticket more carefully",
                "A likely misconception: Ravi applies one consistent rule (anger equals urgency); surface it and show where it fails",
                "A knowledge gap: Ravi has never properly met the priority rules, so the trainer should re-teach the whole module",
              ],
              answer: 2,
              feedback: [
                "Two consistent errors plus an explanation are enough to form a working hypothesis, which further items can test.",
                "The score is good, but both errors follow one rule and Ravi gives a reason. That is not the pattern of a slip.",
                "Correct: both errors follow the same rule, and Ravi explains it confidently. That points to a misconception worth targeting directly.",
                "Ravi gets six of eight right, so he has learned most of the rules. A full re-teach misses the specific wrong idea.",
              ],
              explain: "Consistency plus a confident reason is the signature of a misconception. A small score loss can hide a wrong idea that will cause bigger problems later.",
            },
            {
              type: "single",
              prompt: "A learner's misconception produces correct answers on some items. Why does this matter for diagnosis?",
              options: [
                "It means the learner mostly understands the topic, so the few wrong answers can safely be ignored",
                "It shows that misconceptions produce random errors, so no pattern can be diagnosed from the learner's answers",
                "It means you should use only one question per idea, so that correct answers on other items can't dilute the evidence",
                "A total score can hide the misconception, so check which items are wrong and whether one rule explains them",
              ],
              answer: 3,
              feedback: [
                "A rule that happens to give some right answers is still wrong, and it will fail whenever the cases change.",
                "The opposite: because the errors follow a rule, they are predictable and diagnosable.",
                "One question can't show a pattern. You need several parallel items to see a rule.",
                "Correct: partial success hides wrong rules in a score. The pattern of right and wrong answers is what reveals them.",
              ],
              explain: "Diagnosis looks at the pattern of answers. A misconception gives a recognisable mix of right and wrong answers, which a single score blurs.",
            },
          ],
          takeaways: [
            "Gaps need teaching, slips need checking routines, and misconceptions need to be surfaced and confronted.",
            "A misconception is a wrong idea that produces predictable wrong answers, and often some right ones.",
            "Diagnose from a pattern across parallel items plus the learner's own explanation, never from one answer.",
          ],
        },
        {
          id: "where-misconceptions-come-from",
          title: "Where misconceptions come from",
          objectives: [
            "Describe four common sources of misconceptions: everyday experience, language, prior instruction and overgeneralisation",
            "Explain what a synthetic model is and why it is a sign of active sense-making",
            "Predict likely misconceptions in a topic by asking where learners' ideas might have come from",
          ],
          body: `Misconceptions are rarely random. Most are sensible conclusions drawn from limited evidence. If you know where a wrong idea comes from, you can predict it before it appears, explain it with respect, and choose evidence that speaks to its source.

## Everyday experience

Learners build theories from what they see long before anyone teaches them. A pushed trolley stops when you stop pushing, so moving things seem to need a force to keep moving. A coat seems to add warmth. These ideas work in daily life and fail only in cases daily life rarely tests, which is why they last.

## Language

Words carry meanings from ordinary speech into technical subjects. In everyday English, "heat" is something you can let in or keep out, and "energy" is something you run out of. In everyday speech "difference" means any contrast; in maths it means the result of a subtraction. In computing, "=" looks like the equals sign from arithmetic. When the everyday meaning and the technical meaning differ, learners often keep the everyday one.

## Prior instruction

Some misconceptions are taught, usually by accident. A simplification that was helpful at one stage becomes wrong at the next. "You can't take a bigger number from a smaller one" is a useful rule for early subtraction, and a barrier when negative numbers arrive. "Multiplying makes things bigger" is true when you multiply by a number greater than one, and false when you multiply by a number between 0 and 1 (or by a negative number). Diagrams can also mislead: textbook drawings of the solar system often exaggerate the oval shape of Earth's orbit, which supports the idea that distance causes the seasons.

## Overgeneralisation

Learners extend a rule beyond the cases where it holds. Having learned that "longer whole numbers are larger", they apply the same rule to decimals. Having learned that adding "-ed" makes a past tense, a child says "goed". Overgeneralisation is a sign that the learner is looking for patterns, which is a good habit. The fault lies in the boundary of the rule, not in the reasoning.

## Synthetic models

Vosniadou and Brewer (1992) asked children about the shape of the earth. Many had been told that the earth is round, but they also saw that the ground looks flat and that people don't fall off. Some reconciled the two by building **synthetic models**: for example, a hollow sphere with people living on a flat surface inside it, or a flattened disc. These models blend instruction with everyday experience so that both seem true at once.

Synthetic models look like progress. A child who says "the earth is round" may still hold a model you wouldn't recognise as correct. You find it only with questions the words alone can't answer, such as "If you walked for days in a straight line, where would you end up?"

## Worked example

Imagine Daniel, who designs an introductory electricity course for apprentice electricians. Before writing any material, he lists likely misconceptions by source:

| Source | Likely misconception | Where it might come from |
|---|---|---|
| Everyday experience | Current is "used up" by a bulb, so less comes out than goes in | Batteries run flat, and current is confused with the energy the bulb transfers |
| Language | "Charging" a battery fills it with electricity | Everyday talk of "full" and "empty" batteries |
| Prior instruction | Current flows from the battery to the bulb and stops there | Simple one-wire drawings in earlier lessons |
| Overgeneralisation | Adding more bulbs always makes each one brighter | "More of something gives more effect" |

He then writes one probe for each row, such as asking apprentices to compare the current in the wire before and after a bulb. These probes become his first diagnostic questions, which Module 2 shows you how to build.

## Real-world applications

- **Classroom:** A history teacher expects pupils to assume people in the past thought as we do, and builds in a source that contradicts it.
- **Online course:** A statistics designer adds an early question to check whether learners read "significant" as "important".
- **Workplace training:** A safety trainer extends a rule an earlier course taught as the whole story, rather than contradicting it outright.

## Common misconceptions

- **"Misconceptions come from careless or inattentive learners."** Most come from careful reasoning on limited evidence. Attentive learners are just as likely to hold them.
- **"Good teaching never creates misconceptions."** Every simplification has a boundary. The fix is to flag the boundary when you teach the rule, for example "this works for whole numbers; we'll see later where it stops working".
- **"A learner who repeats the correct words has the correct idea."** Synthetic models show that learners can say the right words while holding a different model.

## How strong is the evidence?

- **Established**: Children can build synthetic models that combine instruction with everyday observation (Vosniadou & Brewer, 1992).
- **Established**: Everyday experience, everyday language and earlier simplified instruction are widely reported sources of misconceptions across subjects. This is a strong consensus in the conceptual change literature, though the mix of sources varies by topic.
- **Contested**: Whether learners' everyday ideas form coherent theories or loose fragments that are assembled on the spot. Researchers disagree, and the answer may differ by topic and by learner. For practice, test for consistency rather than assume it.`,
          keyTerms: [
            {
              term: "Synthetic model",
              definition: "A mental model that blends instruction with everyday experience so that both seem true.",
            },
            {
              term: "Overgeneralisation",
              definition: "Extending a rule beyond the cases where it holds.",
            },
            {
              term: "Prior instruction",
              definition: "Earlier teaching, including simplifications, that can leave a learner with a rule that later becomes wrong.",
            },
          ],
          exercise: {
            type: "match",
            title: "Trace the source",
            prompt: "Match each misconception to its most likely source.",
            pairs: [
              [
                "\"A heavy jumper makes you warmer by adding heat to your body\"",
                "Everyday experience",
              ],
              ["\"In statistics, a significant result means an important one\"", "Language"],
              ["\"You can't subtract 7 from 3; the answer is impossible\"", "Prior instruction"],
              ["\"0.125 is bigger than 0.5 because 125 is bigger than 5\"", "Overgeneralisation"],
            ],
            explain: "A jumper seems to warm you, so experience suggests it adds heat. 'Significant' carries its everyday meaning into statistics. 'You can't take a bigger number from a smaller one' was taught as a rule for early subtraction. Comparing digit strings as whole numbers extends a rule that works for whole numbers to decimals.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A child tells you confidently that the earth is round. When you ask them to draw where people live, they draw a large circle with a flat line across the middle and stick figures standing on the line inside the circle.",
              prompt: "What is the best interpretation?",
              options: [
                "The child holds a synthetic model, blending 'the earth is round' with experience of flat ground",
                "The child is only repeating the word 'round' and has no idea of their own about the earth's shape",
                "The child has made a slip: they drew carelessly and would correct the picture if asked to check it",
                "The child has fully understood the shape of the earth, since they said confidently that it is round",
              ],
              answer: 0,
              feedback: [
                "Correct: this matches the hollow-earth kind of synthetic model that Vosniadou and Brewer (1992) described.",
                "The drawing shows an idea of their own: the earth is round, fitted into a model that also keeps the ground flat.",
                "The drawing is deliberate and coherent. It reflects a model, not carelessness.",
                "The words are correct but the model is not. That gap between words and model is why you ask more than one question.",
              ],
              explain: "Synthetic models reconcile what learners are told with what they experience. Saying the right words is not evidence of the right model.",
            },
            {
              type: "multi",
              prompt: "Which of these teaching moves could reduce misconceptions created by earlier simplified instruction? Select all that apply.",
              options: [
                "Postponing each rule until learners can handle its full, complex version",
                "Flagging the limits of a rule when you first teach it, such as \"this works for whole numbers\"",
                "Asking learners to predict whether the old rule will work on a new kind of example",
                "Returning to the rule later and showing a case where it fails",
                "Telling learners the earlier rule was wrong and should be forgotten",
              ],
              answers: [1, 2, 3],
              feedback: [
                "Beginners need simplifications. The problem is unflagged ones, not simplification itself.",
                "Correct: naming the boundary early makes the later extension feel expected rather than contradictory.",
                "Correct: a prediction brings the old rule into the open, so you can see whether learners still rely on it.",
                "Correct: an explicit counterexample shows learners where the old rule stops working.",
                "The earlier rule is valid inside its boundary. Show where it stops working rather than asking learners to discard it.",
              ],
              explain: "Simplifications are necessary, and the old rule still holds inside its boundary. What helps is making that boundary visible, both when you teach the rule and when you move beyond it.",
            },
          ],
          takeaways: [
            "Most misconceptions are sensible conclusions from experience, everyday language, earlier simplified teaching or rules stretched too far.",
            "Synthetic models blend what learners are told with what they see, so correct words can hide an incorrect model.",
            "Knowing the likely source of a misconception lets you predict it and choose evidence that speaks to it.",
          ],
        },
        {
          id: "why-misconceptions-persist",
          title: "Why misconceptions persist",
          objectives: [
            "Explain the four conditions for conceptual change proposed by Posner and colleagues",
            "Describe Chi and colleagues' account of how a wrong ontological category could make a misconception robust",
            "Diagnose why a particular explanation failed to change a learner's idea",
          ],
          body: `You explain the correct idea clearly. Learners answer the follow-up question correctly. A month later, the old idea is back. This is frustrating, and it has well-studied causes.

## The old idea still works for the learner

Posner, Strike, Hewson and Gertzog (1982) offered an influential framework that treats conceptual change as something like a change of theory. They proposed that a learner is likely to give up an existing conception for a new one only when four conditions hold:

1. **Dissatisfaction.** The learner must be dissatisfied with the current conception. If the old idea still explains everything they care about, there is no reason to drop it.
2. **Intelligible.** The new conception must make sense to the learner. They need to understand what it says, not just repeat it.
3. **Plausible.** The new conception must seem believable and fit with other things the learner accepts.
4. **Fruitful.** The new conception should do something useful: explain new cases, solve problems or open up new questions.

A typical explanation provides only the second condition. The learner understands it, but feels no dissatisfaction with their own idea. So they keep both: the new idea for school questions, the old one for everything else.

## Some ideas may sit in the wrong category

Chi, Slotta and de Leeuw (1994) offered a second explanation for why some misconceptions are especially robust. It is influential but contested, as the evidence section below explains. On their account, every concept is understood as a kind of thing, its **ontological category**. Some things are material substances: they have mass, take up space and can be stored or used up. Other things are processes: they happen over time and have no substance.

Many science concepts, such as heat, are processes. Learners often treat them as substances. Heat "flows in", "gets trapped" and "builds up". If heat is a kind of stuff, then all of these claims make sense. On this account, correcting one of them, such as "the coat doesn't add heat", leaves the underlying category untouched, so the misconception reappears in a new form.

It also implies that changing a concept's category is harder than revising a belief within one. Learners may first need to understand the target category, such as what a process is.

Chi and colleagues also discussed electric current, but that case is more debated. The common idea that a bulb "uses up" current is often better described as confusing current with energy. The charge flowing round a circuit is not used up; the bulb does transfer energy to its surroundings.

## Other reasons for persistence

- **Partial success.** Many misconceptions give correct answers on many items, so they are rarely challenged.
- **Context-switching.** Learners may use the taught idea in class and the everyday one outside.
- **Fluency.** Hearing a clear explanation can feel like understanding it, so learners stop questioning.

## Worked example

Imagine Mr Hughes, who teaches a Year 10 physics class about insulation. He explains that a coat slows the transfer of energy from a warm body to cold air. His class answers the end-of-lesson question correctly. Two weeks later, he asks: "A snowman is wrapped in a coat. Will it melt faster or slower than one without a coat?" Most of the class say faster, because "coats make things warm".

He diagnoses the failure using the four conditions:

- **Dissatisfaction:** He never gave the class a case where "coats add warmth" fails.
- **Intelligible:** The class could repeat "slows energy transfer", but several couldn't say what was being transferred or in which direction.
- **Plausible and fruitful:** The new idea was never used to explain anything except the one question.

He also sees what Chi and colleagues would call a category problem: the class treat heat as a substance a coat supplies. He first runs the snowman question as a prediction, then shows the result, which creates dissatisfaction. He then works on what "transfer" means as a process, with new cases (a cool box, a flask of hot tea, a flask of iced water), so the new idea becomes intelligible, plausible and fruitful.

## Real-world applications

- **Classroom:** A biology teacher whose pupils think plants get their mass from soil plans a case the soil idea can't explain before teaching photosynthesis.
- **Workplace training:** A trainer replaces a slide stating the security policy with a scenario in which staff's existing habit leads to a breach.

## Common misconceptions

- **"A clear explanation is enough to change a misconception."** Clarity provides intelligibility, which is only one condition. Without dissatisfaction, the old idea usually survives.
- **"Correct end-of-lesson answers mean the misconception is gone."** Learners may keep the old idea outside class. Check later and in new contexts.
- **"Learners are just stubborn."** Persistence is usually rational: the old idea mostly works.

## How strong is the evidence?

- Posner et al.'s (1982) four conditions are an influential framework for thinking about conceptual change, not a tested effect in themselves. Use them as a lens for working out why teaching didn't stick.
- **Contested**: Chi, Slotta and de Leeuw (1994) argue that some misconceptions are robust because a process such as heat is placed in the substance category. The account is influential, but others (Gupta, Hammer & Redish, 2010) argue that the way people categorise an idea shifts with context.
- **Contested**: Whether the same category account explains ideas about electric current. Charge is not used up in a circuit, and "used up" ideas may come more from confusing current with the energy the bulb transfers.
- **Contested**: Whether every misconception is a category error, and how strictly the four conditions must all hold. Both are frameworks for thinking, not precise laws. Many researchers argue that motivation and context also shape whether change happens.`,
          keyTerms: [
            {
              term: "Conceptual change",
              definition: "Restructuring or replacing an existing conception rather than adding facts to it.",
            },
            {
              term: "Ontological category",
              definition: "The basic kind of thing a concept is taken to be, such as a substance or a process.",
            },
            {
              term: "Dissatisfaction",
              definition: "A learner's sense that their current idea does not work, the first of Posner et al.'s conditions.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Why didn't it stick?",
            prompt: "Think of an idea you taught, or were taught, that didn't stick: learners seemed to understand but later returned to an old idea. Describe the old idea and the explanation that was given. Then use Posner et al.'s four conditions, and the idea of ontological categories, to explain why the change did not last. Finish by proposing one change to the teaching.",
            guidance: `A strong answer:

- States the old idea precisely, in the learner's own terms, not just "they got it wrong".
- Checks each condition in turn: was there any **dissatisfaction** with the old idea? Was the new one **intelligible**, or only repeatable? Was it **plausible** alongside other things the learner believed? Was it **fruitful** beyond the original question?
- Considers whether the concept was placed in the wrong category, for example a process treated as a substance.
- Proposes a specific change tied to the weakest condition, such as a case the old idea cannot explain, or several new problems the new idea solves.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A trainer explains to new managers that praising effort, not just results, supports their team. The managers agree and pass a quiz. A month later, observations show they still praise only results. In interviews they say: \"Results are what get us promoted, so results are what matter.\"",
              prompt: "Which of Posner et al.'s conditions was most clearly missing?",
              options: [
                "Dissatisfaction: their existing idea still works for them, so they have no reason to drop it",
                "None is missing: passing the quiz shows that the conceptual change has already happened",
                "Fruitfulness only: the trainer never applied the idea to an example from the managers' own work",
                "Intelligibility: the managers didn't really understand what praising effort means in practice",
              ],
              answer: 0,
              feedback: [
                "Correct: the managers' current idea still serves them. Without dissatisfaction, a new idea tends to be added alongside the old one, not substituted for it.",
                "Quiz success in the training room is not the same as change in practice. The interviews show the old idea is intact.",
                "Fruitfulness may also be weak, but the interviews point most clearly to the old idea still feeling better to them.",
                "Passing the quiz suggests they understood the idea. The problem is that it did not displace what they already believed.",
              ],
              explain: "Learners keep an idea that works for them. Creating dissatisfaction, for example with a case where results-only praise backfires, is usually the first job.",
            },
            {
              type: "single",
              prompt: "A pupil says, \"When you open the freezer, the cold comes out.\" Using Chi, Slotta and de Leeuw's (1994) idea, what is the underlying problem?",
              options: [
                "The pupil treats cold, like heat, as a moving substance, not as a process of energy transfer",
                "The pupil has made a one-off slip of the tongue and really meant to say that the warm air flows in",
                "The pupil has a knowledge gap about how freezers are built and how they keep food cold",
                "The pupil's statement is accurate physics, so it needs no correction or follow-up from the teacher",
              ],
              answer: 0,
              feedback: [
                "Correct: talking about \"cold\" flowing out treats it as stuff. The process view is that energy transfers from the warmer room air into the colder freezer.",
                "This is a common, consistent way of talking and thinking, not a one-off mistake.",
                "The pupil doesn't need to know how freezers are built. The issue is what kind of thing heat and cold are.",
                "It matches everyday talk, but in physics energy moves from the warmer room into the freezer, not \"cold\" out of it.",
              ],
              explain: "On Chi and colleagues' account, placing heat or cold in the substance category makes statements like this feel natural. Correcting one statement leaves the category unchanged, so the idea can keep resurfacing.",
            },
          ],
          takeaways: [
            "Learners tend to give up an idea only when they are dissatisfied with it and the new one is intelligible, plausible and fruitful.",
            "On Chi and colleagues' influential but contested account, treating a process such as heat as a substance makes a misconception robust, because correcting one claim leaves the category intact.",
            "End-of-lesson success can hide an old idea kept for use outside the classroom; check later and in new contexts.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "On a ten-item fractions quiz, Amira gets three items wrong. On all three, she adds numerators and denominators separately (1/2 + 1/3 = 2/5). On the seven others, which did not involve adding fractions, she is correct. Asked about one error, she explains her method confidently.",
            prompt: "What is the most likely diagnosis?",
            options: [
              "A slip: she was rushing on three items and would spot the errors if asked to check",
              "Random guessing on the items she found hardest, which happened to look similar",
              "A knowledge gap: she has never met fractions, so she is inventing an answer each time",
              "A misconception: a consistent rule for adding fractions, explained with confidence",
            ],
            answer: 3,
            feedback: [
              "Slips are inconsistent and usually corrected when checked. Here the same method appears every time.",
              "Guesses vary. Her errors follow one predictable rule.",
              "She handles seven other fraction items correctly, so she clearly knows a lot about fractions.",
              "Correct: one rule explains every error, and she can state it. That is the signature of a misconception.",
            ],
            explain: "Consistency across parallel items plus a confident explanation points to a misconception rather than a gap or slip.",
          },
          {
            type: "multi",
            prompt: "Which of these are widely reported sources of misconceptions? Select all that apply.",
            options: [
              "Simplified rules taught at an earlier stage",
              "Extending a rule beyond where it holds",
              "Everyday experience, such as seeing moving objects slow down when nobody pushes them",
              "Everyday meanings of technical words",
              "Not paying attention when the idea was first taught",
            ],
            answers: [0, 1, 2, 3],
            feedback: [
              "Correct: helpful simplifications can become wrong rules at a later stage.",
              "Correct: overgeneralisation stretches a valid rule past its boundary.",
              "Correct: everyday experience supports many intuitive theories that work in daily life.",
              "Correct: words such as heat, energy and significant carry everyday meanings into technical subjects.",
              "Not a source of misconceptions: inattention causes gaps and slips, whereas a misconception is a stable, coherent belief that often comes from careful reasoning about experience.",
            ],
            explain: "Simplified earlier rules, overgeneralisation, everyday experience and everyday word meanings are common sources. Inattention leaves gaps rather than building the stable wrong beliefs that make misconceptions persist.",
          },
          {
            type: "order",
            prompt: "Put Posner et al.'s (1982) conditions for conceptual change in the order in which they are usually presented.",
            items: [
              "The learner is dissatisfied with their current conception",
              "The new conception is intelligible",
              "The new conception is plausible",
              "The new conception is fruitful",
            ],
            explain: "Posner and colleagues listed dissatisfaction first, then a new conception that is intelligible, plausible and fruitful. Dissatisfaction is often the missing piece in ordinary teaching.",
          },
          {
            type: "single",
            prompt: "Vosniadou and Brewer (1992) described children's synthetic models of the earth. What makes these models important for diagnosis?",
            options: [
              "Children can say the earth is round without picturing a sphere we live on the outside of, so probe the model, not the words",
              "They show that children ignore what they are taught and rely only on what they see in the world around them",
              "They show that children's everyday experience is always correct, so teaching should build on it unchanged",
              "They prove that young children cannot learn astronomy, however carefully it is taught to them",
            ],
            answer: 0,
            feedback: [
              "Correct: correct words can hide an incorrect model, so diagnostic questions must probe the model itself.",
              "The opposite: the models include what children were taught, blended with experience.",
              "Synthetic models arise because experience and instruction seem to conflict; neither is simply 'correct' in the child's mind.",
              "The study described how children's models change, not that learning is impossible.",
            ],
            explain: "Synthetic models blend instruction and experience. Diagnosis needs tasks, such as drawings or 'what if you walked for days' questions, that reveal the model.",
          },
          {
            type: "scenario",
            scenario: "After a clear lesson on electric circuits, a class answers every end-of-lesson question correctly. Three weeks later, most say that a bulb \"uses up\" current, so less current flows back to the battery.",
            prompt: "Which explanation best accounts for this?",
            options: [
              "The class forgot everything from the lesson, because three weeks is too long for an unrevised topic",
              "The end-of-lesson questions were too hard, so the class lost confidence in what the lesson taught them",
              "The class confused current with energy, which the bulb does transfer, and was never made dissatisfied with the \"used up\" idea",
              "The class made a slip on the later question because it was worded differently from the lesson's",
            ],
            answer: 2,
            feedback: [
              "They did not forget everything: they returned to a specific, consistent wrong idea.",
              "They answered those correctly. The issue is what happened afterwards.",
              "Correct: charge is not used up, but the bulb does transfer energy. Confusing the two, with no dissatisfaction, lets the old idea return.",
              "Most of the class gave the same answer, which is not the pattern of a slip.",
            ],
            explain: "The current is the same either side of the bulb; what the bulb transfers is energy. Posner et al.'s framework suggests why the \"used up\" idea survived: nothing made the class dissatisfied with it.",
          },
          {
            type: "fill",
            prompt: "An error made once by someone who knows the correct idea, and who corrects it when asked to check, is called a ____.",
            accept: ["slip", "a slip"],
            explain: "A slip is a one-off error, often from haste or distraction, made by someone who normally applies the correct idea.",
          },
        ],
      },
    },
    {
      id: "finding-misconceptions",
      title: "Finding them",
      summary: "Diagnostic and hinge questions, distractors built from known errors, and two-tier items with confidence ratings.",
      lessons: [
        {
          id: "diagnostic-and-hinge-questions",
          title: "Diagnostic and hinge questions",
          objectives: [
            "Explain what makes a question diagnostic rather than merely evaluative",
            "Describe how practitioners use a hinge question at a lesson's pivot point",
            "Design a hinge question with a clear decision rule for what happens next",
          ],
          body: `Most questions tell you whether a learner is right. A diagnostic question also tells you *why* they are wrong. That difference turns a question from a score into information you can act on.

## What makes a question diagnostic

Compare two questions about photosynthesis.

- "Explain where a plant gets its food from." Answers vary in length and quality, and take minutes to read.
- "A small tree grows into a large one. Where does most of the material in its wood come from? (A) the soil (B) water (C) carbon dioxide from the air (D) sunlight."

The second is diagnostic. The carbon in wood comes from carbon dioxide taken in from the air, so C is correct. Each wrong option points to a specific idea: A suggests "plants eat soil", B suggests "the water becomes the wood", and D suggests that light, which supplies energy, is itself a material. A glance at the answers tells you which ideas are in the room.

A diagnostic question has three features:

1. **It targets one idea**, so a wrong answer can't be blamed on something unrelated, such as hard vocabulary.
2. **Each wrong answer maps to a known misconception**, so the answer pattern is interpretable.
3. **It is hard to answer correctly with the wrong idea.** If a learner with the misconception can still pick the right option, the question can't detect it.

## Hinge questions

Teachers who use formative assessment often describe a **hinge question**: a single diagnostic question asked at the pivot point of a lesson, where the next step depends on whether the class has grasped a key idea. This is a practitioner technique, not a specific research finding, but it fits a broad body of work. Black and Wiliam (1998) argued that formative assessment, meaning assessment used to adjust teaching, can produce substantial learning gains. Rosenshine (2012) included checking for understanding among his principles of instruction.

Practitioners commonly suggest that a hinge question should:

- take about a minute or two to answer, so the lesson keeps moving;
- let you see every learner's answer at once, for example with mini-whiteboards, voting cards or a quick poll;
- come with a **decision rule** written in advance, such as "If most choose C, move on and support the rest during practice; if not, re-teach with a new example."

The decision rule is what makes it a hinge. Without one, the question is just a check that changes nothing.

## Worked example

Imagine Ms Chen, teaching a Year 9 lesson on density. The pivot point comes after she explains that density depends on the material, not on the size of the object. Before pupils start practice questions, she asks:

"A large block of wax floats in water. Sam cuts a small piece off it. What happens when Sam puts the small piece in water? (A) It sinks, because it is lighter and has less push. (B) It floats, because it is the same material. (C) It sinks, because small things sink. (D) It floats only if it is flat."

She maps each option. B is correct. A suggests confusion between weight and density. C suggests "size decides". D suggests "shape decides" for solid pieces. Her decision rule, written in her plan: "If most pupils choose B, start practice and talk to those who chose A, C or D. If many choose A or C, re-teach with two pieces of the same material and two of different materials."

Pupils hold up cards. About a third choose A or C. Ms Chen follows her rule and re-teaches before practice, rather than discovering the problem in the homework.

## Real-world applications

- **Workplace training:** Before a role-play on handling complaints, a trainer asks one scenario question whose options map to common wrong habits.
- **Online course:** A single question after a key video unlocks either the next section or a short alternative explanation, depending on the answer.
- **Tutoring:** A maths tutor asks one well-chosen question before setting homework, so the homework practises the right idea.

## Common misconceptions

- **"Any multiple-choice question is diagnostic."** Only if each wrong option maps to a specific error. Random wrong options tell you little.
- **"Hinge questions must be multiple choice."** Many are, because answers are quick to scan. A short numerical answer can work too, if the likely wrong answers are known in advance.
- **"The point is to grade the class."** The point is to decide what to do next. A hinge question that changes no decision has failed.

## How strong is the evidence?

- **Established**: Formative assessment, meaning evidence of learning used to adjust teaching, can improve achievement (Black & Wiliam, 1998), though critics have questioned how precisely the size of the gains can be stated.
- **Established**: Checking for understanding during a lesson is a widely recommended principle of instruction (Rosenshine, 2012).
- Specific recommendations about hinge questions, such as timings or thresholds for moving on, come from practitioner experience. This is reasoned advice, not a tested finding, so treat it as sensible defaults to adapt.`,
          keyTerms: [
            {
              term: "Diagnostic question",
              definition: "A question whose wrong answers each point to a specific misconception or error.",
            },
            {
              term: "Hinge question",
              definition: "A quick diagnostic question at a lesson's pivot point, with a planned decision about what to do next.",
            },
            {
              term: "Decision rule",
              definition: "A plan, written before asking, that says what you will do for each likely pattern of answers.",
            },
          ],
          exercise: {
            type: "order",
            title: "Running a hinge question",
            prompt: "Put these steps for using a hinge question in a sensible order.",
            items: [
              "Identify the key idea the rest of the lesson depends on",
              "Write a question whose wrong options each map to a known misconception",
              "Write a decision rule for each likely pattern of answers",
              "Ask the question so that every learner answers at once",
              "Scan the answers and act on the decision rule",
            ],
            explain: "The key idea comes first, because it defines what the question must test. The decision rule is written before asking, so that the answers trigger a planned response rather than an improvised one.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A trainer asks new pharmacy assistants, \"Which of these is a safe maximum daily dose of paracetamol for an adult?\" Options: (A) the correct figure from the guidance, (B) a figure that is far too high, (C) a figure that is far too low, (D) \"there is no maximum\". Most choose A. Two choose D.",
              prompt: "What is the most useful next step if the question was a hinge question?",
              options: [
                "Ignore the two wrong answers, because most of the group was correct and the hinge rule follows the majority",
                "Follow the pre-planned rule: move on, and follow up with the two who chose D, which suggests a specific dangerous belief",
                "Re-teach the whole topic to everyone, since some learners got it wrong and the stakes are high",
                "Give everyone a score for the question, record it and move on to the next topic as planned",
              ],
              answer: 1,
              feedback: [
                "D signals a belief that could cause real harm. It needs follow-up, even if few hold it.",
                "Correct: the answer pattern shows most of the group is ready, and D points to a specific idea worth addressing with the people who hold it.",
                "Re-teaching everyone wastes time for the majority who already understand.",
                "A hinge question is for deciding what to do next, not for grading.",
              ],
              explain: "A hinge question's value lies in the decision it triggers. Here it supports moving on while targeting a specific, important wrong idea.",
            },
            {
              type: "single",
              prompt: "Which change would make the question \"What is density?\" more diagnostic?",
              options: [
                "Turn it into a short scenario whose options each match a known error, like \"bigger objects are denser\"",
                "Add a fifth option, \"all of the above\", so learners who are unsure of the answer still have somewhere to go",
                "Ask learners to write a longer, more detailed definition of density from their notes",
                "Make the wording harder, so only strong learners get it right and the weaker learners stand out clearly",
              ],
              answer: 0,
              feedback: [
                "Correct: mapping options to known errors lets the answers reveal which idea each learner holds.",
                "\"All of the above\" maps to no particular misconception, so it adds noise.",
                "Longer answers take more time to read and are harder to compare across a class.",
                "Hard wording makes errors harder to interpret, because a wrong answer might reflect the wording rather than the idea.",
              ],
              explain: "A diagnostic question targets one idea and makes each wrong answer interpretable. Mapping options to known errors is the key move.",
            },
          ],
          takeaways: [
            "A diagnostic question tells you why a learner is wrong, because each wrong answer maps to a known error.",
            "A hinge question is a quick diagnostic question at a lesson's pivot point, with a decision rule written in advance.",
            "Formative assessment and checking for understanding are well supported; specific hinge-question rules of thumb come from practice.",
          ],
        },
        {
          id: "distractors-from-known-errors",
          title: "Writing distractors from known errors",
          objectives: [
            "Write distractors that each represent one named misconception",
            "Check a multiple-choice item for clues that let learners guess without understanding",
            "Explain why a 'don't know' option can improve diagnostic information",
          ],
          body: `A **distractor** is a wrong option in a multiple-choice question. In an ordinary test, distractors exist to make the question harder. In a diagnostic item, each distractor has a job: to attract learners who hold one particular wrong idea and nobody else. Writing good distractors is the core skill of diagnostic assessment.

## Start from errors, not from options

The usual way to write a multiple-choice question is to write the correct answer and then invent some wrong ones. The diagnostic way runs in reverse:

1. **List the known errors** for the idea, from your own experience, learners' past work, colleagues and published research.
2. **Pick the most important two to four**, by how common and how damaging they seem.
3. **Write a question stem** in which each of those errors leads to a different, specific answer.
4. **Label every option** with the misconception it represents. Keep this "key" with the question.

The best source of distractors is real learners' wrong answers. Open-ended answers from a previous group are excellent raw material: the most common wrong responses become your distractors, in your learners' own words.

## Rules for fair, informative items

Diagnostic items must still be fair. Learners should choose an option because of what they think, not because of clues in the wording. Check that:

- **All options are plausible.** A distractor nobody chooses tells you nothing. If an option is chosen by no one across several groups, replace it.
- **Options are similar in length and grammar.** The correct answer is often the longest and most carefully qualified one. Learners notice.
- **Each option maps to one idea.** An option that could come from two different misconceptions can't tell you which one is present.
- **There is one defensible correct answer.** If an expert could argue for a distractor, fix the item.
- **"All of the above" and "none of the above" are avoided.** They map to no particular idea.

## The "don't know" option

Adding "I don't know yet" can make diagnosis sharper. Without it, a learner with a gap must guess, and a guess on a distractor looks exactly like a misconception. With it, you can separate learners who are uncertain from those who confidently hold a wrong idea. The trade-off is that some learners use it to avoid effort. Telling them the question is not graded, and that "don't know" helps you teach them, usually reduces this.

## Worked example

Imagine Kofi, who trains customer service staff at an energy supplier. He wants to know whether new staff understand how a customer's bill is calculated. From six months of call reviews he has a list of errors staff make when explaining bills. He picks three:

- Error 1: thinking the standing charge depends on how much energy is used.
- Error 2: treating the latest meter reading as the units used.
- Error 3: adding units from two readings instead of subtracting them.

He writes the stem: "A customer's meter read 12,400 units on 1 March and 12,650 units on 1 April. The unit rate is 30p and the standing charge is 50p a day. Which calculation gives the energy part of the April bill?"

His options and key:

| Option | Maps to |
|---|---|
| A. 250 units x 30p | Correct |
| B. 250 units x 80p | Error 1: adds the 50p to the unit rate |
| C. 12,650 units x 30p | Error 2 |
| D. 25,050 units x 30p | Error 3 |

He checks the rules. All options have the same form and a similar length. Each maps to one error. An expert would accept only A. One clue remains: "250 units" and "30p" are the parts that appear most often, so a test-wise learner could piece A together without understanding the bill. He can't remove that clue and still give each option a single error, so he asks for a one-line reason with every answer. After piloting, nobody chooses D, so he replaces it with a newer error from recent calls.

## Real-world applications

- **Classroom:** A teacher keeps a file of pupils' most common wrong answers to open questions and uses them as next year's distractors.
- **Online course:** A course team reviews which options learners choose each term and replaces distractors that attract nobody.
- **Workplace training:** A safety trainer builds options from errors found in incident reports, so the quiz detects the habits that actually cause harm.

## Common misconceptions

- **"Good distractors are tricky."** Diagnostic distractors should be attractive only to learners who hold a specific wrong idea. Trick wording muddies the signal.
- **"More options are always better."** Three or four well-mapped options give clearer information than six weak ones.
- **"A distractor nobody chose is a sign of a good class."** It may be. It may also be an implausible option that was never a real test. Check it with another group.

## How strong is the evidence?

- **Established**: Many errors are systematic, so known error patterns can be used to predict and diagnose what learners will get wrong (Brown & Burton, 1978).
- **Established**: Formative assessment that reveals specific errors gives teachers information they can act on (Black & Wiliam, 1998).
- Item-writing rules such as the number of options or whether to include "don't know" are reasoned design advice from assessment practice, not tested findings. Try them with your own learners.`,
          keyTerms: [
            {
              term: "Distractor",
              definition: "A wrong option in a multiple-choice question, built in diagnostic items from a known error.",
            },
            {
              term: "Answer key",
              definition: "A record, kept with the item, of which misconception each option represents.",
            },
            {
              term: "Item clue",
              definition: "A feature of wording or format, such as length, that lets a learner pick the right option without understanding.",
            },
          ],
          exercise: {
            type: "match",
            title: "Map each distractor",
            prompt: "The item asks: \"Which number is equal to 3/4?\" Match each wrong option to the misconception it most likely represents. (The correct option is 0.75.)",
            pairs: [
              ["3.4", "Fraction notation read as a decimal point between the numbers"],
              ["0.34", "Numerator and denominator written as digits after the point"],
              ["1.33", "Dividing the denominator by the numerator"],
              ["0.25", "Calculating the part that is left over instead of the fraction given"],
            ],
            explain: "Each option comes from a different error. 3.4 and 0.34 treat the fraction bar as a separator between digits. 1.33 reverses the division (4 divided by 3). 0.25 is 1/4, the complement of 3/4, which can come from focusing on the missing part.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A diagnostic item has four options. The correct answer is a full sentence with a careful qualification. The three distractors are each three or four words long. 90% of the class choose the correct answer.",
              prompt: "What is the main concern?",
              options: [
                "The item has too few options, so a learner who guesses has a one-in-four chance",
                "The correct option may stand out because of its length, so the result may overstate understanding",
                "There is no real concern: 90% choosing the correct answer proves that the class understands the idea",
                "The distractors are too plausible, so even strong learners may be tempted away from the right answer",
              ],
              answer: 1,
              feedback: [
                "Four options are enough. The issue is a clue in the format.",
                "Correct: learners often pick the longest, most qualified option. Make all options similar in length and form.",
                "A high score can reflect an item clue rather than understanding. Fix the clue before trusting the result.",
                "Short, unqualified distractors usually look less plausible, not more.",
              ],
              explain: "A diagnostic item must be answerable only by understanding. Length and grammar clues let learners guess correctly, which hides misconceptions.",
            },
            {
              type: "multi",
              prompt: "Which are good sources of distractors for a diagnostic item? Select all that apply.",
              options: [
                "Errors seen in real work, such as incident reports or call reviews",
                "Errors described in research or by experienced colleagues",
                "Common wrong answers from open-ended questions given to a previous group",
                "Errors the writer made up without checking that learners hold them",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Correct: errors in real work show which wrong ideas matter most.",
                "Correct: published research and colleagues' experience extend your own list.",
                "Correct: real wrong answers, in learners' own words, are the best raw material.",
                "Invented errors may attract nobody, or attract learners for reasons you can't interpret. Check that real learners hold them first.",
              ],
              explain: "Distractors should come from real errors. That is what makes each option diagnostic rather than decorative.",
            },
          ],
          takeaways: [
            "Write diagnostic items from a list of known errors, and label every option with the misconception it represents.",
            "Remove clues such as unequal length, and replace distractors that nobody chooses.",
            "A \"don't know\" option helps separate learners who are guessing from those who confidently hold a wrong idea.",
          ],
        },
        {
          id: "two-tier-items-and-confidence",
          title: "Two-tier items and confidence ratings",
          objectives: [
            "Design a two-tier item with an answer tier and a reasoning tier",
            "Interpret combinations of correctness and confidence",
            "Explain why high-confidence errors deserve special attention",
          ],
          body: `A single answer leaves two questions open. Did the learner choose it for the right reason? And how sure were they? Two-tier items and confidence ratings are simple ways to find out, and they turn one question into much richer evidence.

## Two-tier items

A **two-tier item** has two parts. The first tier asks for an answer. The second tier asks for the reason, usually as a second set of options. Each reason option is mapped to an idea, just like a distractor.

For example:

- **Tier 1.** A metal spoon and a wooden spoon have been in the same room all day. Which feels colder to touch? (A) Metal (B) Wood (C) They feel the same.
- **Tier 2.** Why? (1) Metal is colder than wood. (2) Metal transfers energy away from your hand faster. (3) Wood holds heat inside it. (4) Metal attracts cold.

The correct pair is A with reason 2. Both spoons are at room temperature, but metal conducts energy away from your hand faster, so it *feels* colder. A learner who chooses A with reason 1 gets the first tier right for the wrong reason: they think the metal really is at a lower temperature. A one-tier item would have marked them correct and missed the misconception completely.

Reasons can also be open: "Explain your choice in one sentence." Open reasons give richer evidence, but take longer to read. A common approach is to use open reasons with a pilot group, then turn the most frequent reasons into options.

## Confidence ratings

A **confidence rating** asks learners how sure they are, for example on a three-point scale: "guessing", "fairly sure", "certain". Combined with correctness, it gives four broad patterns:

| | Confident | Unsure |
|---|---|---|
| **Correct** | Likely secure knowledge | Fragile knowledge or a lucky guess |
| **Wrong** | Likely misconception | Likely gap or guess |

The most important cell for diagnosis is the bottom left. A learner who is confidently wrong probably holds a wrong idea that they believe. A learner who is wrong and unsure may simply lack knowledge.

Treat these as starting hypotheses. Confidence ratings are self-reports, and people differ in how they use scales. Hacker, Bol, Horgan and Rakow (2000) found that lower-performing students tended to overestimate their test scores, while higher performers predicted fairly accurately. So confidence is most useful when compared within the same learner across items, and alongside other evidence.

## Why confident errors matter

Metcalfe (2017) reviewed research on learning from errors. Errors made during learning, followed by corrective feedback, are often beneficial rather than harmful. With corrective feedback, errors made with high confidence are more likely to be corrected than errors made with low confidence. This is known as the **hypercorrection effect**. This suggests that finding a confident error is an opportunity, not just a problem, provided the learner gets clear correction.

## Worked example

Imagine Lena, who teaches an evening course in statistics for adults. She writes a two-tier item with a confidence rating:

- **Tier 1.** A study finds that people who drink more coffee live longer. Can we conclude that coffee causes longer life? (A) Yes (B) No (C) Only if the sample is large.
- **Tier 2.** Why? (1) The link is strong. (2) Something else, such as wealth, could cause both. (3) Large samples prove causation. (4) Studies never prove anything.
- **Confidence:** guessing, fairly sure, certain.

Of 20 learners, 9 choose B with reason 2. Five choose C with reason 3, and four of those say "certain". Lena reads this as a confident misconception: "a big enough sample turns correlation into causation". She plans a short task contrasting two large studies, one an experiment and one an observation, so the group can see that sample size and design answer different questions.

## Real-world applications

- **Classroom:** A science teacher adds a one-line "why?" to every hinge question for a term, and finds several "right answer, wrong reason" responses she had missed.
- **Workplace training:** A data-protection course asks for confidence after each scenario and flags confident wrong answers for a follow-up session.
- **Self-study:** You rate your confidence before checking flashcard answers, and give extra review to cards you got wrong while certain.

## Common misconceptions

- **"A correct answer means correct understanding."** Two-tier items regularly reveal right answers given for wrong reasons.
- **"Low confidence means low knowledge."** Some knowledgeable learners routinely under-rate themselves. Compare each learner's confidence across items, not just against others.
- **"Confident errors are the hardest to fix."** They can be persistent if left alone, but with corrective feedback they are more likely to be corrected than unsure ones.

## How strong is the evidence?

- **Established**: Errors followed by corrective feedback are often beneficial, and high-confidence errors are more likely to be corrected than low-confidence ones (Metcalfe, 2017).
- **Established**: Lower-performing students tend to overestimate their performance, while higher performers are more accurate (Hacker et al., 2000).
- **Contested**: The popular "Dunning-Kruger" claim that the least skilled are always the most confident. Kruger and Dunning (1999) found the lowest performers overestimated their relative performance, but popular versions go further than the data, and parts of the pattern may be statistical artefacts.
- **Contested**: That hypercorrection findings, mostly from factual questions, apply equally to deep misconceptions. A misconception connected to many other ideas may need more than one correction.`,
          keyTerms: [
            {
              term: "Two-tier item",
              definition: "A question with an answer tier and a reasoning tier.",
            },
            {
              term: "Confidence rating",
              definition: "A learner's report of how sure they are of an answer.",
            },
            {
              term: "Hypercorrection effect",
              definition: "The finding that, with corrective feedback, high-confidence errors are more likely to be corrected than low-confidence errors.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Read the response pattern",
            prompt: "Each learner answered a two-tier item and rated their confidence. Classify the most likely interpretation.",
            categories: [
              "Likely secure understanding",
              "Right answer, wrong reason",
              "Likely misconception",
              "Likely gap or guess",
            ],
            items: [
              {
                text: "Correct answer, correct reason, rated \"certain\"",
                category: "Likely secure understanding",
              },
              {
                text: "Correct answer, but chose the reason \"metal is colder than wood\"",
                category: "Right answer, wrong reason",
              },
              {
                text: "Wrong answer, the reason that matches a known misconception, rated \"certain\"",
                category: "Likely misconception",
              },
              {
                text: "Wrong answer, chose \"I don't know\" for the reason, rated \"guessing\"",
                category: "Likely gap or guess",
              },
              {
                text: "Correct answer (\"No\"), reason \"Studies never prove anything\"",
                category: "Right answer, wrong reason",
              },
              {
                text: "Wrong answer on three parallel items, the same reason each time, rated \"fairly sure\"",
                category: "Likely misconception",
              },
            ],
            explain: "The reasoning tier separates right-for-the-right-reason from right-for-the-wrong-reason. Confidence and consistency across items separate a held wrong idea from a guess.",
          },
          check: [
            {
              type: "scenario",
              scenario: "On a two-tier item about why ice cubes melt faster on a metal tray than on a plastic one, a learner chooses the right answer (metal) but gives the reason \"metal is warmer than plastic\". Both trays have been on the same kitchen counter for hours.",
              prompt: "What does the second tier reveal?",
              options: [
                "Nothing new: the answer is correct, so the reason is just extra detail that doesn't matter",
                "The learner has a complete gap about heat and is guessing at both the answer and the reason",
                "The learner has made a slip in the first tier and really meant to choose the plastic tray",
                "A likely belief that materials left in the same room are at different temperatures",
              ],
              answer: 3,
              feedback: [
                "The reason matters: the same wrong idea will give wrong answers in other situations.",
                "The learner knows metal melts ice faster, so this is not a complete gap. The reason shows a specific wrong idea.",
                "The first tier is correct. The issue is the reason.",
                "Correct: both trays are at the same temperature; metal transfers energy to the ice faster. The reason tier exposes a wrong idea about temperature.",
              ],
              explain: "Two-tier items catch right answers given for wrong reasons, which a single-tier item would mark as correct.",
            },
            {
              type: "single",
              prompt: "After a quiz with confidence ratings, a tutor has time to follow up with only some learners. Based on this lesson, which group is the highest priority for a targeted conversation?",
              options: [
                "Learners who were wrong and unsure, because they know the least and have the most ground to make up",
                "Learners who were right and certain, to praise them and confirm that their reasoning is secure",
                "Learners who were wrong and certain: they probably hold a wrong idea, and confident errors respond well to feedback",
                "Learners who were right and guessing, because they are the least confident and may lose the idea",
              ],
              answer: 2,
              feedback: [
                "They probably have a gap, which ordinary teaching can fill. A targeted conversation is most useful where a wrong idea is held.",
                "They need the least help. Praise is fine, but it isn't the diagnostic priority.",
                "Correct: confident errors suggest a held misconception, and they are a strong opportunity for correction.",
                "These learners need consolidation, but their uncertainty suggests they are open to the right idea.",
              ],
              explain: "Confidently wrong learners are the most likely to hold a misconception, and Metcalfe (2017) reviews evidence that, with feedback, high-confidence errors are more likely to be corrected than low-confidence ones.",
            },
          ],
          takeaways: [
            "Two-tier items reveal right answers given for wrong reasons, which single answers hide.",
            "Confident wrong answers are the clearest sign of a misconception; unsure wrong answers suggest a gap.",
            "With feedback, confident errors are more likely to be corrected than unsure ones, but confidence ratings are self-reports, so use them with other evidence.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What turns a multiple-choice question into a diagnostic question?",
            options: [
              "Each wrong option maps to a specific, known misconception",
              "It is marked and recorded, so you can track each learner's progress",
              "It is harder than other questions, so only real understanding succeeds",
              "It has at least six options, which makes guessing less likely",
            ],
            answer: 0,
            feedback: [
              "Correct: mapped distractors let the answer pattern reveal which wrong ideas are present.",
              "Recording a score is evaluation, not diagnosis.",
              "Difficulty is not the point. A diagnostic question can be easy for those who understand.",
              "More options do not help if they are not mapped to real errors.",
            ],
            explain: "Diagnostic value comes from mapping each wrong option to a specific error, so that answers can be interpreted.",
          },
          {
            type: "scenario",
            scenario: "Halfway through a lesson on fractions, a teacher asks one question with four options and has every pupil hold up a card. She has written: \"If most choose B, start the practice task; otherwise re-teach with a fraction wall.\"",
            prompt: "What feature makes this a hinge question rather than an ordinary check?",
            options: [
              "The decision rule written in advance, linking the answers to what happens next",
              "The use of cards, which keeps the whole class active and engaged",
              "The four options, which give enough choices to spread the class's answers out",
              "The topic of fractions, which has well-known errors that suit a single quick check",
            ],
            answer: 0,
            feedback: [
              "Correct: a planned decision about what to do next is what makes the question a hinge.",
              "Cards help you see all answers at once, but without a decision rule nothing changes.",
              "The number of options doesn't make a question a hinge.",
              "Any topic can have a hinge question.",
            ],
            explain: "A hinge question sits at a pivot point and comes with a decision rule, so the answers determine the next step.",
          },
          {
            type: "multi",
            prompt: "Which of these are problems with a diagnostic multiple-choice item? Select all that apply.",
            options: [
              "Each distractor was taken from real learners' common wrong answers",
              "One option is \"all of the above\"",
              "One distractor could result from either of two different misconceptions",
              "The correct answer is much longer than the distractors",
              "Each option is about the same length and style",
            ],
            answers: [1, 2, 3],
            feedback: [
              "This is a strength, not a problem: real wrong answers make the best distractors.",
              "Correct: \"all of the above\" maps to no particular idea.",
              "Correct: an option that maps to two ideas can't tell you which one a learner holds.",
              "Correct: length is a clue that lets learners guess.",
              "This is a strength: matched options remove a clue that lets learners guess.",
            ],
            explain: "Diagnostic items need clue-free options, such as options of similar length and style, that each map to one idea, ideally taken from real errors.",
          },
          {
            type: "scenario",
            scenario: "A two-tier item asks which feels colder, a metal or a wooden spoon left in the same room. Tier 2 asks why. A learner chooses \"metal\" and the reason \"metal is colder than wood\", rated \"certain\".",
            prompt: "How should you interpret this response?",
            options: [
              "A slip: the learner knows why metal feels colder but ticked the wrong reason in a hurry",
              "Secure understanding, because both the answer is correct and the learner is certain of it",
              "A right answer for a wrong reason, held confidently: likely a temperature misconception",
              "A knowledge gap, because the learner has never studied how metal and wood conduct",
            ],
            answer: 2,
            feedback: [
              "A slip is a one-off error by someone who knows. The learner's reason shows they believe something wrong.",
              "The reason shows the learner's model is wrong, despite the correct answer.",
              "Correct: both spoons are at room temperature; the learner believes the metal is actually colder.",
              "The learner has a confident, specific idea, which is not the pattern of a gap.",
            ],
            explain: "The reasoning tier exposes the wrong idea; the confidence rating suggests it is firmly held.",
          },
          {
            type: "single",
            prompt: "Hacker et al. (2000) studied how well students predicted their test scores. What does this imply for using confidence ratings?",
            options: [
              "Confidence ratings should never be used, because students cannot judge their own performance at all",
              "Lower performers tend to overestimate, so treat confidence as one piece of evidence and compare within each learner",
              "Higher performers are always underconfident, so their low ratings should simply be ignored",
              "Confidence ratings are accurate for all learners, so they can replace a test of the idea itself",
            ],
            answer: 1,
            feedback: [
              "Ratings are still useful, especially to find confident errors. They just need interpreting with care.",
              "Correct: since calibration differs between learners, confidence is best used alongside other evidence.",
              "The study found higher performers predicted fairly accurately, not that they were always underconfident.",
              "The study found that accuracy differed between learners, so ratings are not accurate enough to replace other evidence.",
            ],
            explain: "Self-reports are imperfect. Confidence helps flag likely misconceptions, but it should be combined with patterns across items and learners' explanations.",
          },
          {
            type: "fill",
            prompt: "The finding that, with feedback, high-confidence errors are more likely to be corrected than low-confidence errors is called the ____ effect.",
            accept: ["hypercorrection", "hyper-correction"],
            explain: "Metcalfe (2017) reviews the hypercorrection effect: with corrective feedback, errors held with high confidence are corrected more readily.",
          },
        ],
      },
    },
    {
      id: "analysing-responses",
      title: "Analysing responses",
      summary: "Tallying distractor choices by misconception, probing reasoning with interviews and think-alouds, and reading systematic bugs in written work.",
      lessons: [
        {
          id: "distractor-analysis",
          title: "Distractor analysis",
          objectives: [
            "Tally a set of responses by the misconception each option represents",
            "Calculate the share of learners holding each misconception and apply a decision rule",
            "Explain the limits of what one item's counts can tell you",
          ],
          body: `Once a diagnostic item has been answered, you have a pile of letters. **Distractor analysis** turns that pile into a picture of which wrong ideas are present and how common each one is. It is the step where diagnosis becomes a teaching decision.

## From letters to misconceptions

The key you wrote with the item, mapping each wrong option to a misconception, does most of the work. The analysis has four steps:

1. **Clean the responses.** Learners write "b", " B" or leave a blank. Treat these consistently.
2. **Count each option.** How many chose A, B, C and D?
3. **Group by misconception.** Use the key to turn option counts into misconception counts. If two options map to the same misconception, add them together.
4. **Compare with your decision rule.** For example: "If 5 or more learners hold the same misconception, re-teach it to the whole class; otherwise work with them in a small group."

Counting by misconception rather than by option matters. Imagine two items on the same idea, where "size decides" is option C on the first item and option A on the second. Option counts look different, but the misconception counts can be compared and combined directly.

## A small function to do the counting

Counting by hand is fine for one item and one class. With several items, classes or terms, a few lines of code save time and avoid mistakes. Here is how such a function behaves:

\`\`\`javascript
const key = { A: "weight not density", C: "size decides", D: "shape decides" };
const answers = ["B", "A", "c", "B", " C", "D", "B", ""];
tallyMisconceptions(answers, key);
// { "weight not density": 1, "size decides": 2, "shape decides": 1 }
\`\`\`

The correct option, B, isn't in the key, so it is not counted as a misconception. Blanks are ignored. Every misconception in the key appears in the result, even with a count of zero, so that "nobody chose it" is visible rather than missing. The exercise asks you to write this function. It is optional: if you don't code, read the solution to see how the counting works, or tally by hand. Nothing later depends on it.

## Reading the numbers

Counts need interpreting with care.

- **Look at shares, not just counts.** Three learners out of 8 is very different from three out of 30.
- **Look across items.** One item can be answered wrongly for many reasons. The same misconception showing up on two or three parallel items is much stronger evidence.
- **Check for dead distractors.** A misconception with zero across several groups may be rare, or the distractor may be implausible.
- **Remember the guessers.** Without a "don't know" option or confidence ratings, some distractor choices are guesses.

## Worked example

Imagine Mr Adeyemi, who teaches 28 pupils in a Year 9 science class. He asks the density hinge question from Module 2. The key is: A = "weight not density", C = "size decides", D = "shape decides". B is correct.

Results: B 15, A 7, C 4, D 1, blank 1.

He works through it:

1. **Group by misconception.** Weight not density: 7. Size decides: 4. Shape decides: 1.
2. **Calculate shares.** 7 of 28 is 25%. 4 of 28 is about 14%. 1 of 28 is about 4%. 15 of 28, about 54%, are correct.
3. **Apply his rule.** His rule was: "If 70% or more are correct, move on and support small groups. Otherwise re-teach the most common misconception to everyone." Only 54% are correct, so he re-teaches.
4. **Target the re-teach.** The most common misconception is "weight not density", so his new example compares a heavy log, which floats, with a light pebble, which sinks.

He also notes that "shape decides" attracted one pupil. He keeps that distractor for now, to see whether it attracts anyone in his other classes.

## Real-world applications

- **Online course:** A course platform exports option counts per item; a short script groups them by misconception across all learners each month.
- **Department planning:** A team of teachers pools hinge question results across classes to see which misconceptions are common across the year group.
- **Workplace training:** A compliance team tallies scenario answers by wrong belief and finds that one belief accounts for most errors, so it rewrites one module rather than the whole course.

## Common misconceptions

- **"The most popular wrong option is the biggest problem."** Not always. A less common misconception may be more damaging, for example in safety training.
- **"Counts from one item show how common a misconception is."** One item is a noisy measure. Use several items before drawing firm conclusions.
- **"If two options map to the same misconception, the item is badly designed."** Sometimes a misconception predicts two answers. Grouping them in the analysis is exactly what the key is for.

## How strong is the evidence?

- **Established**: Patterns of wrong answers can reveal systematic errors, which makes them diagnosable (Brown & Burton, 1978).
- **Established**: Using evidence of learning to adjust teaching is the core of formative assessment, which can improve achievement (Black & Wiliam, 1998).
- Thresholds for re-teaching, such as "70% correct", are practical rules of thumb, not tested findings. Choose them in advance and adjust them for the stakes and your context.`,
          keyTerms: [
            {
              term: "Distractor analysis",
              definition: "Counting which wrong options learners chose, grouped by the misconception each represents.",
            },
            {
              term: "Answer key",
              definition: "The mapping from each wrong option to the misconception it represents.",
            },
            {
              term: "Dead distractor",
              definition: "A wrong option that almost nobody chooses, which may need replacing.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Optional: tally responses by misconception",
            prompt: `Write \`tallyMisconceptions(responses, key)\`.

- \`responses\` is an array of answer letters, such as \`["B", "a", " C", ""]\`.
- \`key\` is an object mapping each **wrong** option letter (in capitals) to a misconception label, for example \`{ A: "weight not density", C: "size decides" }\`. The correct option is not in the key.

Return an object with one property per misconception label and the number of responses for that misconception.

- Every label in the key must appear, even with a count of 0.
- Ignore case and surrounding spaces in responses.
- Ignore responses that are not in the key (the correct answer, blanks, other letters).
- If two letters share a label, add their counts together.`,
            starter: `function tallyMisconceptions(responses, key) {
  const counts = {};
  // 1. Start every misconception label in the key at 0.
  // 2. For each response, tidy it (trim spaces, make it upper case).
  // 3. If the letter is in the key, add 1 to that label's count.
  return counts;
}`,
            solution: `function tallyMisconceptions(responses, key) {
  const counts = {};
  for (const label of Object.values(key)) counts[label] = 0;
  for (const response of responses) {
    const letter = String(response).trim().toUpperCase();
    if (Object.prototype.hasOwnProperty.call(key, letter)) {
      counts[key[letter]] += 1;
    }
  }
  return counts;
}`,
            tests: [
              {
                name: "counts each misconception",
                check: "tallyMisconceptions([\"A\", \"C\", \"C\", \"B\"], { A: \"weight\", C: \"size\" }).size === 2",
              },
              {
                name: "lists labels nobody chose with a count of 0",
                check: "tallyMisconceptions([\"B\", \"B\"], { A: \"weight\", C: \"size\", D: \"shape\" }).shape === 0",
              },
              {
                name: "ignores case and spaces",
                check: "tallyMisconceptions([\"a\", \" A \", \"c\"], { A: \"weight\", C: \"size\" }).weight === 2",
              },
              {
                name: "ignores the correct answer and blanks",
                check: "Object.keys(tallyMisconceptions([\"B\", \"\", \"E\"], { A: \"weight\", C: \"size\" })).length === 2",
              },
              {
                name: "adds together letters that share a label",
                check: "tallyMisconceptions([\"A\", \"D\", \"C\"], { A: \"size\", C: \"weight\", D: \"size\" }).size === 2",
              },
            ],
            hints: [
              "Object.values(key) gives you every label, so you can start each at 0.",
              "String(r).trim().toUpperCase() turns \" a \" into \"A\".",
              "Check whether the tidied letter is a key before counting, so the correct answer and blanks are skipped.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A trainer asks 40 new staff one diagnostic question. Results: correct 22, option A (\"misconception X\") 12, option C (\"misconception Y\") 4, option D (\"misconception Z\") 2. Misconception Z, if acted on, could cause a serious data breach; X and Y would cause minor delays.",
              prompt: "What is the most sensible conclusion?",
              options: [
                "Conclude that 30% of all staff in the company hold misconception X, and plan training to match",
                "Re-teach everything to the whole group, because only 55% of them chose the correct answer",
                "Ignore Z, because only 2 of 40 chose it, and spend the time re-teaching X and Y instead",
                "Re-teach X to the group and follow up with the two who chose D, since Z is high-stakes",
              ],
              answer: 3,
              feedback: [
                "One item with one group is a noisy measure and does not justify a company-wide estimate.",
                "Re-teaching everything ignores the information the analysis gives you about which ideas need work.",
                "Rare misconceptions can still matter a great deal when the consequences are serious.",
                "Correct: frequency and stakes both matter. X is common; Z is rare but dangerous.",
              ],
              explain: "Distractor analysis tells you how common each misconception is, but your decision should also weigh how damaging each one is.",
            },
            {
              type: "single",
              prompt: "Two items test the same idea. On item 1, \"size decides\" is option C (6 learners). On item 2, it is option A (5 learners). Why is grouping by misconception rather than by option useful here?",
              options: [
                "It shows that option C on item 1 is a stronger distractor than option A on item 2",
                "It hides which option each learner chose, which is the most useful detail to keep for follow-up",
                "It lets you combine evidence for the same idea across items, whatever letter it was given",
                "It shows that 11 different learners hold the idea, which is enough to re-teach it",
              ],
              answer: 2,
              feedback: [
                "That compares options, not ideas, and 6 against 5 is too close to rank them.",
                "You can still keep the option counts. Grouping adds a view; it doesn't remove one.",
                "Correct: the misconception is what you care about, and its letter changes from item to item.",
                "There are 11 answers, not necessarily 11 learners: the same person may have shown the idea on both items.",
              ],
              explain: "Option letters are arbitrary. Grouping by misconception lets several items build up evidence about the same idea.",
            },
          ],
          takeaways: [
            "Distractor analysis groups responses by misconception using the item's key, then compares the result with a decision rule.",
            "Look at shares, at patterns across several items and at the stakes of each misconception, not just the biggest count.",
            "A short function makes the tallying reliable across many items, classes and terms.",
          ],
        },
        {
          id: "interviews-and-think-alouds",
          title: "Diagnostic interviews and think-alouds",
          objectives: [
            "Plan a short diagnostic interview around a task",
            "Distinguish neutral probing questions from leading or teaching questions",
            "Explain the limits of what learners can report about their own thinking",
          ],
          body: `Multiple-choice items tell you which wrong idea a learner picked from your list. They can't tell you about wrong ideas you didn't think of, or how the learner actually reasoned. For that, you need to hear them think.

## Two methods

In a **diagnostic interview**, you sit with one learner, give them a task and ask them about it. The task does the work: a problem to solve, a prediction to make or a set of cards to sort. You ask neutral follow-up questions to understand their reasoning.

In a **think-aloud**, you ask the learner to say what they are thinking while they work, without explaining or justifying it, and you mostly stay quiet. A think-aloud captures reasoning as it happens. An interview lets you probe things the learner says.

Both are slow: ten to twenty minutes per learner. Use them with a few learners to find misconceptions you didn't know about, to check what a puzzling answer pattern means, or to write better distractors.

## Asking without teaching

The hardest part is not to teach. Your instinct when a learner says something wrong is to correct it. In a diagnostic interview, that destroys the evidence. Once you have hinted at the right answer, you can't tell what the learner thought before.

**Neutral probes** invite more thinking without signalling what is right:

- "Can you tell me more about that?"
- "How did you decide?"
- "What would happen if...?"
- "Is there another way to think about it?"

**Leading or teaching prompts** give the game away:

- "Are you sure about that?" (signals that it is wrong)
- "Don't you think the bigger one would...?"
- "Remember what we said about density?"

Also watch your face and tone. Nodding at right answers and pausing at wrong ones teaches the learner which answers you want.

## Setting up a think-aloud

Before the real task, give a short warm-up, such as "Think aloud while you work out how many windows are in your home." This lets the learner practise talking while thinking. During the task, if they fall silent, use a short, neutral reminder: "Keep talking." Record the session if the learner agrees, or take close notes of their exact words.

## Worked example

Imagine Priti, a computing teacher who sees a puzzling pattern. On a hinge question, several students choose the right answer for what \`b\` holds after this code, but then fail similar items:

\`\`\`javascript
let a = 5;
let b = a;
a = 8;
\`\`\`

She interviews one student, Tom. Her plan has three parts: a task, a list of neutral probes and a note sheet.

- **Task:** "Here is some code. Tell me what is in \`a\` and \`b\` at the end."
- **Tom:** "a is 8. b is 5... wait, or maybe b is 8 too, because b equals a."
- **Priti (neutral):** "Tell me more about 'b equals a'."
- **Tom:** "Well, it says b equals a, so they're the same. But I've seen the answer is 5, so maybe b remembers the old one."
- **Priti (neutral):** "What do you think the line \`b = a\` does when the program runs it?"
- **Tom:** "It sort of links them? Like in maths."

Priti now has a much clearer picture. Tom reads \`=\` as a lasting equation, not a one-off copy of a value, and his correct answers came from remembering a rule rather than understanding it. She adds a new distractor and a new item to her inventory, which Module 5 returns to.

## Real-world applications

- **Classroom:** A teacher interviews three pupils who chose an unexpected option, to find out what they meant.
- **Course design:** An instructional designer runs think-alouds with five learners on a draft quiz, and rewrites two items that learners misread.
- **Workplace training:** A trainer asks new staff to talk through how they would handle a tricky customer email, and hears assumptions the quiz never revealed.

## Common misconceptions

- **"A good interview corrects errors as they come up."** Correcting during a diagnostic interview contaminates the evidence. Teach afterwards.
- **"What learners say is exactly how they think."** Asking "why?" can make learners build explanations on the spot. Treat explanations as evidence to weigh, not a perfect window.
- **"Interviews must involve many learners to be useful."** A few well-chosen interviews often reveal misconceptions that no quiz was designed to detect.

## How strong is the evidence?

- **Established**: Learners' answers alone can hide the models behind them; asking learners to draw, predict and explain can reveal models, such as the synthetic models of the earth described by Vosniadou and Brewer (1992).
- **Contested**: How far thinking aloud changes the thinking it reports. Researchers debate this, and prompts that ask for explanations are generally thought more likely to change reasoning than plain "keep talking" reminders.
- **Unsupported**: The belief that an interviewer can probe without any influence. Your questions, tone and choice of task always shape what learners say, so plan probes carefully.`,
          keyTerms: [
            {
              term: "Diagnostic interview",
              definition: "A one-to-one conversation around a task, using neutral probes to understand a learner's reasoning.",
            },
            {
              term: "Think-aloud",
              definition: "A method in which a learner says what they are thinking while they work, with minimal prompting.",
            },
            {
              term: "Neutral probe",
              definition: "A follow-up question that invites more thinking without signalling the right answer.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Neutral or leading?",
            prompt: "Sort each interviewer prompt by whether it keeps the evidence clean.",
            categories: ["Neutral probe", "Leading or teaching"],
            items: [
              {
                text: "\"Can you tell me more about how you got that?\"",
                category: "Neutral probe",
              },
              {
                text: "\"Are you sure? Look again at the first line.\"",
                category: "Leading or teaching",
              },
              {
                text: "\"What would happen if the number were negative?\"",
                category: "Neutral probe",
              },
              {
                text: "\"Remember, the equals sign means 'is the same as'.\"",
                category: "Leading or teaching",
              },
              {
                text: "\"Keep talking.\"",
                category: "Neutral probe",
              },
              {
                text: "\"Don't you think the heavier one would fall at the same speed?\"",
                category: "Leading or teaching",
              },
            ],
            explain: "Neutral probes ask for more of the learner's own thinking. Leading prompts hint that something is wrong, or supply the right idea, so you can no longer tell what the learner believed.",
          },
          check: [
            {
              type: "scenario",
              scenario: "During a diagnostic interview, a learner says that a coat makes you warmer because it \"adds heat\". The interviewer replies, \"Well, actually, a coat slows down heat loss. So what does that mean for a snowman in a coat?\"",
              prompt: "What is the main problem with this response?",
              options: [
                "It is too long, so the learner may lose track of the original question about the coat",
                "It teaches mid-interview, so the learner's next answer reflects the correction, not their own idea",
                "There is no problem: correcting errors immediately is always best, in diagnostic interviews as in lessons",
                "It uses a snowman scenario, which is too far from coats for the learner to connect",
              ],
              answer: 1,
              feedback: [
                "Length is not the issue. The content gives away the answer.",
                "Correct: once the interviewer supplies the right idea, the evidence about the learner's original model is lost.",
                "In teaching, prompt correction helps. In a diagnostic interview, it destroys the evidence you came to gather.",
                "Scenarios are a good way to probe, and this one is close enough. The problem is that it follows a correction.",
              ],
              explain: "A neutral follow-up, such as \"What would happen to a snowman in a coat?\" without the correction, would have tested the learner's own idea.",
            },
            {
              type: "single",
              prompt: "Several learners choose an option on a quiz that you did not expect anyone to choose. What is the best next step?",
              options: [
                "Remove the option from the quiz, since it was not meant to attract anyone and confuses the results",
                "Interview two or three of them, using a related task and neutral probes, to find the idea behind it",
                "Re-teach the whole topic to the class, since an unexpected answer means the lesson itself was unclear",
                "Assume they guessed, since the option was written to sound wrong and nobody was expected to hold that idea",
              ],
              answer: 1,
              feedback: [
                "Removing it throws away the clue that something unexpected is going on.",
                "Correct: an unexpected pattern is exactly when a short interview pays off.",
                "You don't yet know what to re-teach. Diagnose first.",
                "Several learners choosing the same unexpected option suggests a shared idea, not random guessing.",
              ],
              explain: "Interviews and think-alouds are slow, so use them where they add most: explaining puzzling patterns and finding misconceptions you didn't anticipate.",
            },
          ],
          takeaways: [
            "Interviews and think-alouds reveal reasoning and unexpected misconceptions that multiple-choice items cannot.",
            "Use neutral probes and teach only afterwards; correcting mid-interview contaminates the evidence.",
            "Learners' explanations are valuable but imperfect evidence, because questions can shape the reasoning they report.",
          ],
        },
        {
          id: "error-patterns-and-procedural-bugs",
          title: "Error patterns in written work",
          objectives: [
            "Explain what a procedural bug is and how it differs from a random error",
            "Diagnose a bug, such as smaller-from-larger in subtraction, from a set of answers",
            "Design test items that separate one bug from another",
          ],
          body: `Written work is a free source of diagnostic evidence. Every page of exercises contains patterns, if you look for them. One of the clearest kinds of pattern is the systematic "bug".

## Bugs, not random errors

Brown and Burton (1978) studied children's subtraction errors. They argued that many errors are not random slips but systematic **bugs**: small, consistent flaws in an otherwise sensible procedure. A learner with a bug follows the procedure faithfully, but one step is wrong. Because the bug is applied consistently, it produces predictable wrong answers on some problems and correct answers on others. That predictability is what makes bugs diagnosable from patterns of answers.

The analogy with computer programs is deliberate. A program with a bug runs correctly on many inputs and fails only on inputs that trigger the faulty step. To find the bug, you look at which inputs fail.

## The smaller-from-larger bug

A well-known example in column subtraction is **smaller-from-larger**. In each column, the learner subtracts the smaller digit from the larger one, whichever is on top. There is no regrouping (borrowing), because the learner never needs it.

\`\`\`
   52        64
 - 27      - 31
 ----      ----
   35        33
\`\`\`

In 52 - 27, the ones column has 2 on top and 7 below. The learner computes 7 - 2 = 5 instead of regrouping. The tens give 5 - 2 = 3. The answer is 35, not 25. In 64 - 31, no regrouping is needed, so the same procedure gives the correct 33.

Notice what this means. The learner's answers are wrong *only* when a column needs regrouping. A score alone would show "some wrong". The pattern shows exactly which step is faulty.

## Designing items that separate bugs

To confirm a bug, choose items deliberately:

- **Items that trigger it**, where a bottom digit is larger than the top digit in some column.
- **Items that don't**, where no regrouping is needed. A learner with the bug gets these right.
- **Items that separate it from other bugs**, such as problems with a zero on top (403 - 158), where different faulty procedures give different wrong answers.

Then write down, for each item, the answer the bug would produce. If the learner's answers match the predicted wrong answers, you have strong evidence.

## Worked example

Imagine Mrs Patel marking a worksheet from Ellie, aged 8:

| Problem | Correct | Ellie's answer |
|---|---|---|
| 52 - 27 | 25 | 35 |
| 64 - 31 | 33 | 33 |
| 83 - 48 | 35 | 45 |
| 70 - 26 | 44 | 56 |
| 95 - 42 | 53 | 53 |
| 41 - 19 | 22 | 38 |

1. **Find the pattern.** Ellie is right on 64 - 31 and 95 - 42, the only two problems with no regrouping. She is wrong on all four that need it.
2. **Form a hypothesis.** Smaller-from-larger predicts 35, 45, 56 and 38 for the four regrouping items. All four match exactly.
3. **Test it.** Mrs Patel writes three new items: 62 - 38 (bug predicts 36), 75 - 23 (no regrouping; bug gives the correct 52) and 300 - 145 (bug predicts 245).
4. **Act.** Ellie's answers match. Mrs Patel works with Ellie using place-value equipment, showing why a ten must be exchanged for ten ones, rather than simply re-teaching the steps.

## Real-world applications

- **Primary classroom:** A teacher sorts a class's wrong answers by the bug they match, and groups pupils by bug for the next lesson.
- **Adult numeracy:** A tutor finds that a learner calculating percentages always divides by the larger number, whatever the question asks.
- **Workplace:** A finance trainer notices a trainee's spreadsheet formulas fail only when a range includes blank cells, a "bug" in their mental model of how the function works.

## Common misconceptions

- **"Wrong answers in arithmetic are just carelessness."** Many follow a consistent faulty rule, which careful analysis can identify.
- **"If a learner gets some regrouping-free items right, they understand subtraction."** Smaller-from-larger gets every no-regrouping item right. You need items that trigger the bug.
- **"Re-teaching the steps fixes a bug."** A bug often comes from a procedure without understanding. Rebuilding the meaning behind the step tends to work better than repeating the steps.

## How strong is the evidence?

- **Established**: Many subtraction errors are systematic bugs in a procedure, and they can be diagnosed from patterns of answers (Brown & Burton, 1978).
- **Established**: Smaller-from-larger is a widely documented example of such a bug in column subtraction.
- **Contested**: How stable bugs are over time. Learners may show one bug on one day and a different one later, so confirm a diagnosis with fresh items before acting on it at length.`,
          keyTerms: [
            {
              term: "Procedural bug",
              definition: "A systematic flaw in one step of a procedure that produces predictable wrong answers.",
            },
            {
              term: "Smaller-from-larger",
              definition: "A subtraction bug in which the learner subtracts the smaller digit from the larger in each column, whichever is on top.",
            },
            {
              term: "Regrouping",
              definition: "Exchanging one unit of a higher place value for ten of the next lower, often called borrowing.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Run the bug",
            language: "javascript",
            code: `function buggySubtract(top, bottom) {
  const a = String(top).split("").reverse();
  const b = String(bottom).split("").reverse();
  const digits = [];
  for (let i = 0; i < a.length; i++) {
    const t = Number(a[i]);
    const u = Number(b[i] || 0);
    digits.push(Math.abs(t - u)); // smaller from larger
  }
  return Number(digits.reverse().join(""));
}

console.log(buggySubtract(52, 27), buggySubtract(403, 158));`,
            prompt: "This function simulates the smaller-from-larger bug. What does the last line print?",
            accept: ["35 355"],
            explain: "For 52 - 27, the ones column gives |2 - 7| = 5 and the tens give 5 - 2 = 3, so 35. For 403 - 158, the ones give |3 - 8| = 5, the tens give |0 - 5| = 5 and the hundreds give 4 - 1 = 3, so 355. The correct answers are 25 and 245. Simulating a bug like this lets you predict a learner's exact wrong answers before you see them.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A pupil answers: 73 - 45 = 32, 86 - 24 = 62, 91 - 37 = 66, 58 - 33 = 25.",
              prompt: "Which interpretation fits best?",
              options: [
                "Incomplete regrouping: the pupil borrows a ten but forgets to take it off the tens column",
                "Random slips: the pupil is rushing, and the two errors don't follow any single pattern",
                "The pupil understands subtraction fully and has simply copied two answers wrongly",
                "Smaller-from-larger: wrong only where regrouping is needed, with answers that match the bug's predictions",
              ],
              answer: 3,
              feedback: [
                "That bug would give 38 for 73 - 45 and 64 for 91 - 37. The pupil wrote 32 and 66.",
                "The errors are exactly those the bug predicts, so they are not random.",
                "Two of four are wrong, in a systematic way.",
                "Correct: 73 - 45 gives 32 and 91 - 37 gives 66 under the bug; 86 - 24 and 58 - 33 need no regrouping and are right.",
              ],
              explain: "Check each answer against the bug: |3 - 5| = 2 and 7 - 4 = 3 gives 32; |1 - 7| = 6 and 9 - 3 = 6 gives 66. The correct answers are 28 and 54.",
            },
            {
              type: "single",
              prompt: "You suspect a learner has the smaller-from-larger bug. Which set of new items gives the best test?",
              options: [
                "Ten items that need no regrouping, so the bug's effect can be seen clearly on each one",
                "A mix of items with and without regrouping, with the bug's predicted answer noted for each",
                "One very hard item with five digits, so that several columns need regrouping at the same time",
                "Items the learner has already done, to see whether exactly the same wrong answers come back",
              ],
              answer: 1,
              feedback: [
                "The bug gives correct answers to all of these, so they can't detect it.",
                "Correct: a mix lets you check that the learner fails exactly where the bug predicts and succeeds elsewhere.",
                "One item gives little evidence, and a hard item adds other possible errors.",
                "Repeated items may be remembered. Fresh items are better evidence.",
              ],
              explain: "A diagnostic test for a bug includes items that trigger it and items that don't, with predicted answers written in advance.",
            },
          ],
          takeaways: [
            "Many errors in written work are systematic bugs: one faulty step applied consistently.",
            "Smaller-from-larger gets every no-regrouping item right and every regrouping item predictably wrong.",
            "Confirm a bug with fresh items that trigger it and items that don't, and predict the wrong answers in advance.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "On a hinge question answered by 25 learners, the key is A = \"size decides\", C = \"weight not density\", D = \"size decides\". Responses: B (correct) 12, A 6, C 3, D 4.",
            prompt: "How many learners chose an option linked to \"size decides\"?",
            options: ["6", "4", "13", "10"],
            answer: 3,
            feedback: [
              "That counts the A responses only. D also maps to the same misconception.",
              "That counts the D responses only.",
              "That is the number of learners who got it wrong in total.",
              "Correct: A (6) and D (4) both map to \"size decides\", so 6 + 4 = 10.",
            ],
            explain: "Group by misconception using the key: two options map to \"size decides\", so add them.",
          },
          {
            type: "multi",
            prompt: "Which are sound cautions when interpreting distractor counts? Select all that apply.",
            options: [
              "A rare misconception can matter more than a common one if its consequences are serious",
              "One item is a noisy measure; look for the same misconception across several items",
              "Some distractor choices may be guesses unless you have \"don't know\" or confidence data",
              "Rank misconceptions by how many chose each distractor, and reteach in that order",
              "A learner who picks the correct option has shown that they hold the correct idea and can move on",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Correct: stakes matter as well as frequency.",
              "Correct: parallel items give stronger evidence than one item.",
              "Correct: guesses look like misconceptions on a single-tier item.",
              "Frequency is one factor. Importance also depends on the stakes, and one item's counts are noisy.",
              "A correct choice can be a guess or come from a wrong reason. A reason tier or confidence rating tells you more.",
            ],
            explain: "Counts are evidence, not verdicts. Combine items, account for guessing (including lucky correct answers) and weigh the stakes.",
          },
          {
            type: "single",
            prompt: "In a diagnostic interview, a learner gives a wrong explanation. Which follow-up keeps the evidence clean?",
            options: [
              "\"Actually, it's the other way round.\"",
              "\"Remember what we said in class about this.\"",
              "\"Are you sure? Think again.\"",
              "\"How did you decide that?\"",
            ],
            answer: 3,
            feedback: [
              "This teaches mid-interview and loses the evidence.",
              "This cues a taught answer instead of revealing the learner's own idea.",
              "This signals that the answer is wrong, so the next answer reflects your hint.",
              "Correct: a neutral probe invites more of the learner's own reasoning.",
            ],
            explain: "Neutral probes gather evidence; leading or correcting prompts change what you are trying to observe.",
          },
          {
            type: "scenario",
            scenario: "A pupil's answers: 62 - 38 = 36, 75 - 23 = 52, 81 - 56 = 35, 44 - 21 = 23.",
            prompt: "What do these answers show?",
            options: [
              "Slips on two items, caused by rushing the subtractions that looked harder",
              "A smaller-from-larger bug: wrong only where regrouping is needed, as the bug predicts",
              "A misconception about addition that carries over when the pupil checks subtraction answers",
              "Correct understanding of subtraction, since every answer is a plausible size for the question",
            ],
            answer: 1,
            feedback: [
              "The two errors follow one rule exactly, so they are not slips.",
              "Correct: 62 - 38 and 81 - 56 need regrouping and give the bug's answers (36 and 35); the other two need none and are right.",
              "The errors come from the subtraction procedure, not from addition.",
              "62 - 38 is 24 and 81 - 56 is 25, so two answers are wrong.",
            ],
            explain: "Under the bug, |2 - 8| = 6 and 6 - 3 = 3 gives 36; |1 - 6| = 5 and 8 - 5 = 3 gives 35.",
          },
          {
            type: "order",
            prompt: "Put these steps of distractor analysis in order.",
            items: [
              "Clean the responses so case and spaces are consistent",
              "Count how many learners chose each option",
              "Use the key to group option counts by misconception",
              "Compare the result with your decision rule and act",
            ],
            explain: "Clean, count, group, decide. Grouping by misconception before deciding means the decision is about ideas, not letters.",
          },
          {
            type: "short",
            prompt: "Explain why a learner with a procedural bug can get many items right, and what this means for how you choose diagnostic items.",
            modelAnswer: "A bug is a consistent flaw in one step of a procedure, so the learner only goes wrong on items that trigger that step. On other items the procedure works and the answers are correct. To diagnose a bug you must deliberately include items that trigger it and items that don't, and predict the bug's wrong answers in advance, so you can check whether the learner's answers match.",
            keyPoints: [
              "A bug affects only one step, so it only shows on items that need that step",
              "Items that don't trigger the bug are answered correctly, which can hide it in a score",
              "Diagnostic sets should mix items that trigger the bug and items that don't",
              "Predict the bug's wrong answers in advance and compare",
            ],
          },
        ],
      },
    },
    {
      id: "addressing-misconceptions",
      title: "Addressing them",
      summary: "Refutation texts, cognitive conflict and predict-observe-explain, and bridging analogies and contrasting cases, each with its limits.",
      lessons: [
        {
          id: "refutation-texts",
          title: "Refutation texts",
          objectives: [
            "Describe the parts of a refutation text and the job each part does",
            "Write a short refutation text for a specific misconception",
            "Explain when a refutation text is likely to be enough and when it is not",
          ],
          body: `The simplest way to address a misconception is to tell learners the right idea. As Module 1 showed, this often fails: the right idea gets filed next to the wrong one. A **refutation text** is a small but important change. It names the wrong idea out loud, says plainly that it is wrong, and explains why the accepted idea is better.

## The four parts

A refutation text usually has four parts:

1. **State the misconception.** "Many people think that a plant's wood comes mainly from the soil."
2. **Refute it explicitly.** "This is not the case."
3. **Explain the accepted view.** "Most of the material in wood is built from carbon dioxide that the plant takes in from the air. Using energy from light, the plant combines it with water to make sugars, and uses those to build new material."
4. **Show why it is better.** "If wood came mainly from soil, a tree grown in a pot would use up roughly as much soil as the wood it adds. In fact the soil loses very little. The carbon in wood has to come from somewhere, and the air supplies it."

Compare this with an ordinary expository text, which would explain photosynthesis without mentioning the soil idea. Readers who hold the soil idea may read the explanation, understand it and still believe that the bulk of the wood comes from soil. Nothing in the text told them their own idea was in question.

## Why it can work

Tippett (2010) reviewed two decades of research on refutation texts in science education and concluded that they are generally effective at promoting conceptual change. You can see why using the conditions from Module 1. Stating and refuting the misconception creates **dissatisfaction**: the reader learns that their idea is the one under discussion and that it fails. The explanation makes the new idea **intelligible**. The "why it is better" part makes it **plausible**, and if it explains new cases, **fruitful**.

A refutation text also brings the two ideas into the same moment of thought. Learners who keep the school idea and the everyday idea in separate compartments are forced to compare them.

## Writing a good one

- **Name the misconception in learners' own words.** Use the phrasing from your diagnostic items or interviews. If learners don't recognise the idea as theirs, the refutation misses.
- **Keep the misconception short and the explanation long.** The wrong idea should be stated once, clearly. Most of the text should build the right one.
- **Give evidence the old idea can't explain.** A refutation without a reason is just an instruction to change your mind.
- **Follow up with a question.** A short diagnostic item after reading shows whether the text worked.

## Worked example

Imagine Hana, who writes an induction module on information security for a hospital. Her diagnostic quiz shows that many staff believe "a strong password is one with lots of special characters, even if it is short". She writes:

> Many people believe that a short password full of symbols, such as "P@5!", is strong. It is not. Password-cracking software tries enormous numbers of combinations very quickly, and short passwords have relatively few possible combinations, whatever characters they use. Length adds far more combinations than swapping letters for symbols. A passphrase of several words picked at random from a large list has many more possible combinations than a short password, and it is easier to remember. That is why our policy asks for a long passphrase of random words.

She checks her text against the four parts. It states the belief in staff's words, refutes it, explains the accepted view, and says why it is better. She follows it with a two-option question: "Which is harder to crack: 'Tr0ub!' or 'violet harbour pencil mango'?"

## Real-world applications

- **Classroom:** A science teacher adds a short "Many people think..." box to the start of each textbook section that targets a known misconception.
- **Online course:** A course replaces a plain explanation video with one that opens by showing a common wrong prediction and explaining why it fails.
- **Health communication:** A clinic leaflet on antibiotics opens with "Many people think antibiotics cure colds" before explaining the difference between bacteria and viruses.

## Common misconceptions

- **"Mentioning the misconception will spread it."** Tippett's review found refutation texts generally effective. Keep the wrong idea brief and the explanation prominent.
- **"A refutation is just saying 'that's wrong'."** Refuting without explaining and justifying the accepted view leaves learners with nothing to replace the old idea.
- **"One refutation text fixes a misconception for good."** Robust misconceptions often need several encounters and later checks.

## How strong is the evidence?

- **Established**: Texts that state a misconception, refute it and explain the scientific view are generally effective at promoting conceptual change in science education (Tippett, 2010).
- Posner et al.'s (1982) conditions, including dissatisfaction, are an influential framework rather than a tested effect. They suggest why refutation texts might work, but the evidence that they do work comes from the studies Tippett reviewed.
- **Contested**: How long the effects last, and whether refutation texts work as well for every topic and every learner. Effects vary, so check with a delayed question rather than assume success.`,
          keyTerms: [
            {
              term: "Refutation text",
              definition: "A text that states a misconception, refutes it and explains the accepted view and why it is better.",
            },
            {
              term: "Expository text",
              definition: "A text that explains the accepted view without mentioning the misconception.",
            },
            {
              term: "Explicit refutation",
              definition: "A direct statement that an idea is wrong, placed next to the idea itself.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write a refutation text",
            prompt: "Choose one misconception you have met in your own subject or workplace. Write a refutation text of 80 to 150 words with all four parts. Then write one short diagnostic question you would use straight afterwards to check whether it worked.",
            guidance: `A strong answer:

- **States the misconception** in the words learners actually use, once and briefly.
- **Refutes it explicitly**, for example "This is not the case."
- **Explains the accepted view** clearly, defining any term the learner may not know.
- **Gives a reason the old idea fails**, ideally a case it cannot explain, so the new idea is plausible as well as intelligible.
- Keeps most of the words on the correct explanation, not the misconception.
- Ends with a **diagnostic question** whose distractor reflects the original misconception, so that the result is interpretable.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A teacher's handout on the seasons says: \"Earth's axis is tilted. As Earth orbits the Sun, each hemisphere is tilted towards the Sun for part of the year, so it receives more direct sunlight and longer days. This causes summer.\" A diagnostic quiz shows that many pupils believe seasons are caused by Earth being closer to the Sun in summer.",
              prompt: "What single change would turn the handout into a refutation text?",
              options: [
                "Name the distance idea, say it is wrong, and show why it fails: the hemispheres have opposite seasons at once",
                "Make the explanation of tilt longer and more detailed, adding the angle of the axis and day lengths",
                "Add a diagram of Earth's orbit, so pupils can see the path it takes around the Sun",
                "Add a list of key words for pupils to learn, such as axis, tilt, hemisphere and direct sunlight",
              ],
              answer: 0,
              feedback: [
                "Correct: naming and refuting the distance idea, with evidence it can't explain, is what makes the text a refutation.",
                "More detail on the right idea still leaves the pupils' own idea unchallenged.",
                "A diagram may help, and an exaggerated oval orbit could even support the wrong idea. It doesn't refute anything.",
                "Key words don't address the misconception.",
              ],
              explain: "A refutation text states and refutes the misconception and explains why the accepted view is better. Opposite seasons in the two hemispheres are a strong reason the distance idea fails.",
            },
            {
              type: "single",
              prompt: "Why does a refutation text tend to work better than a plain explanation for learners who hold a misconception?",
              options: [
                "It sets learners' idea beside the accepted one and shows why theirs fails, creating dissatisfaction",
                "It is shorter than a full explanation, so learners are more likely to read it to the end and remember it",
                "It avoids technical words, so the accepted idea is easier for learners to follow",
                "It gives more evidence for the accepted idea, so the weight of facts persuades learners",
              ],
              answer: 0,
              feedback: [
                "Correct: naming and refuting the idea puts the two ideas side by side and gives a reason to change.",
                "Refutation texts are not necessarily shorter.",
                "They may still need technical words, defined clearly.",
                "Extra evidence can still leave learners unaware that their own idea is in question.",
              ],
              explain: "A plain explanation can be understood without the learner noticing that their own idea is in question. A refutation text makes that explicit.",
            },
          ],
          takeaways: [
            "A refutation text states the misconception, refutes it, explains the accepted view and shows why it is better.",
            "Refutation texts are generally effective in science education (Tippett, 2010), partly because they create dissatisfaction with the old idea.",
            "Use learners' own words for the misconception, keep it brief, and check the effect with a question afterwards and again later.",
          ],
        },
        {
          id: "cognitive-conflict-and-poe",
          title: "Cognitive conflict and predict-observe-explain",
          objectives: [
            "Plan a predict-observe-explain task for a specific misconception",
            "Explain why committing to a prediction matters",
            "Describe the limits of cognitive conflict and how to reduce them",
          ],
          body: `Telling learners their idea is wrong is one way to create dissatisfaction. Letting them see it fail is often more persuasive. **Cognitive conflict** is the tension a learner feels when evidence they trust contradicts what they expected. Used carefully, it is a strong lever for conceptual change. Used carelessly, it can confuse, embarrass or simply be explained away.

## Predict-observe-explain

**Predict-observe-explain (POE)** is a widely used way to structure cognitive conflict. It has three stages:

1. **Predict.** Learners see a situation and write down what they think will happen, and why, before anything happens. Each learner commits individually.
2. **Observe.** They watch what actually happens: a demonstration, a simulation, a short video or the output of a program.
3. **Explain.** They compare the observation with their prediction and try to explain any difference. The teacher then helps the group build the accepted explanation and test it on a new case.

The prediction is the crucial step. Without it, learners watch the demonstration and think "I knew that". Hindsight makes the result feel obvious. A written prediction with a reason makes the learner's own idea visible to them, and makes the surprise real.

Prediction is also a retrieval attempt. Research on pretesting suggests that trying to answer before seeing the answer, even wrongly, can improve later memory for the answer (Kornell, Hays & Bjork, 2009; Richland, Kornell & Kao, 2009). Those studies mostly used factual material, so treat this as a plausible bonus rather than the main reason to use POE.

## The limits of conflict

Cognitive conflict often fails, and it helps to know why.

- **Learners don't see a conflict.** If their prediction was vague, any result seems to fit. Ask for specific predictions.
- **They explain it away.** "The tray was warmer." "The equipment is faulty." "That's a special case." Learners protect a useful idea, which is rational. Use clean demonstrations, and let learners suggest checks.
- **The observation is ambiguous.** Small differences, noisy data or a demonstration that half works give the old idea room to survive.
- **Conflict doesn't supply the new idea.** Dissatisfaction is only the first of Posner et al.'s (1982) conditions. Learners still need an intelligible, plausible and fruitful replacement, which the explain stage must build.
- **It can feel bad.** Being publicly wrong is uncomfortable. Private written predictions, and a classroom norm that wrong predictions are useful, help.

## Worked example

Imagine Mr Osei, who teaches a Year 8 class that believes "metal is colder than plastic". He sets up two trays, one metal and one plastic, both left on the bench since the morning, and an ice cube for each.

1. **Predict.** "Which ice cube will melt first? Write your answer and one reason." Most pupils predict the plastic tray, because "metal is cold". He tallies the predictions on the board without comment.
2. **Observe.** The ice on the metal tray melts visibly faster. A pupil suggests the metal tray was warmer, so Mr Osei measures both trays with a thermometer: they are at the same temperature.
3. **Explain.** In pairs, pupils try to explain the result. He then builds the explanation with the class. Both trays are at room temperature. Metal transfers energy to the ice much faster than plastic does, so the ice melts sooner. For the same reason, metal transfers energy away from your hand faster, which is why it *feels* colder.
4. **Apply.** He finishes with a new case: "Why does a tiled bathroom floor feel colder than a carpet in the same room?"

Notice how he handled the "explain away" move. Instead of dismissing it, he let the class test it.

## Real-world applications

- **Programming:** Before running a short program, students write down what it will print, then run it and explain any difference.
- **Workplace training:** Before revealing the results of a phishing test, staff predict which of three emails was clicked most, then discuss why.
- **Statistics course:** Learners predict the result of a simulation, such as how often a fair coin gives five heads in a row in many runs, then run it and explain.

## Common misconceptions

- **"Showing learners the right result is enough."** Without a prior prediction, learners often see the result as obvious and keep their idea.
- **"Conflict alone causes change."** Conflict creates dissatisfaction. The explain stage must still build an intelligible, plausible and fruitful alternative.
- **"If a learner rejects the evidence, they are being unreasonable."** Protecting a useful idea is normal. Make the observation clean and let learners test their objections.

## How strong is the evidence?

- Posner et al.'s (1982) influential framework treats dissatisfaction as one condition for conceptual change. It is a framework, not a tested effect, and using cognitive conflict to create dissatisfaction is reasoned teaching advice.
- **Contested**: How reliably cognitive conflict produces lasting change. Many teachers report that learners often explain away or ignore anomalous results, so conflict works best inside a sequence that also builds the new idea.
- **Contested**: That the pretesting benefit applies to POE. The studies by Kornell et al. (2009) and Richland et al. (2009) concerned memory for answers, which is related to, but not the same as, conceptual change.`,
          keyTerms: [
            {
              term: "Cognitive conflict",
              definition: "The tension a learner feels when trusted evidence contradicts what they expected.",
            },
            {
              term: "Predict-observe-explain",
              definition: "A sequence in which learners commit to a prediction, observe the outcome and explain any difference.",
            },
            {
              term: "Explaining away",
              definition: "Dismissing an observation that conflicts with an existing idea, for example by blaming the equipment.",
            },
          ],
          exercise: {
            type: "order",
            title: "Sequence a POE task",
            prompt: "Put the steps of a predict-observe-explain task in a sensible order.",
            items: [
              "Present the situation without revealing what will happen",
              "Each learner writes a specific prediction and a reason",
              "Run the demonstration and let learners test any objections",
              "Learners compare their prediction with what happened and try to explain the difference",
              "Build the accepted explanation together",
              "Apply the explanation to a new case",
            ],
            explain: "Individual written predictions come before the observation so that learners' own ideas are visible. The explanation is built after learners have tried to explain the result, and a new case checks that the explanation is fruitful, not just accepted.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A teacher runs a POE task: two balls of the same size but very different masses are dropped together from shoulder height. Most pupils predicted that the heavy ball would land well before the light one. Both land at almost the same moment. One pupil says, \"You let go of the heavy one late.\"",
              prompt: "What is the best response?",
              options: [
                "Abandon the demonstration, because a disputed result can no longer change anyone's thinking",
                "Take the objection seriously and repeat the drop with a fair release, perhaps by a pupil",
                "Accept the objection and conclude that the heavy ball does fall faster when released fairly",
                "Tell the pupil they are wrong and move straight on to the explanation of why the balls land together",
              ],
              answer: 1,
              feedback: [
                "The demonstration has worked; the objection is a normal reaction that you can test.",
                "Correct: letting learners test their objection keeps the conflict real and the evidence trusted.",
                "The objection is untested, and with a fair release the balls land together.",
                "Dismissing the objection leaves room for the old idea to survive.",
              ],
              explain: "Explaining away is a common response to conflict. A clean, repeatable observation is your best answer to it.",
            },
            {
              type: "single",
              prompt: "Why do POE tasks ask each learner to write a prediction before the observation?",
              options: [
                "A prediction lets learners rehearse the correct answer, so they recognise it when they see it",
                "It gives the teacher marks to record, showing which learners understood the topic before the lesson",
                "It lets the class compare predictions and agree on the most popular one before they watch",
                "A committed prediction makes learners' own idea visible, so a surprise creates real dissatisfaction",
              ],
              answer: 3,
              feedback: [
                "Learners do not yet know the answer. The prediction records their own idea, right or wrong.",
                "Predictions are for learning, not grading.",
                "Settling on the popular prediction hides what each learner thinks, which is what the written one is there to show.",
                "Correct: without a prior commitment, hindsight makes results feel obvious and the conflict disappears.",
              ],
              explain: "A specific, written prediction with a reason is what turns an observation into a test of the learner's own idea.",
            },
          ],
          takeaways: [
            "Predict-observe-explain makes learners commit to an idea before they see evidence, so conflicts are real.",
            "Learners often explain away surprising results; clean observations and testing their objections help.",
            "Conflict only creates dissatisfaction; the explain stage must still build a better idea and apply it to new cases.",
          ],
        },
        {
          id: "bridging-analogies-and-contrasting-cases",
          title: "Bridging analogies and contrasting cases",
          objectives: [
            "Explain how a bridging analogy connects a correct intuition to a hard target case",
            "Design a pair of contrasting cases that isolates the feature behind a misconception",
            "Describe the risks of analogies and how to reduce them",
          ],
          body: `Refutation and conflict show learners that their idea fails. They don't always show the way to a better one. Analogies and contrasting cases build that way from what learners already understand.

## Anchors and bridges

Learners usually reason correctly about some situations. An **anchor** is a case where their intuition already matches the accepted view. A **target** is a case where it doesn't. A **bridging analogy** is an intermediate case that shares features with both, so that learners can carry their correct reasoning across step by step.

A well-known example from physics teaching concerns a book resting on a table. Many learners deny that the table pushes up on the book, because tables are not springy and don't seem to "do" anything.

- **Anchor:** You press down on a spring with your hand. Almost everyone agrees the spring pushes back up.
- **Bridge:** A book rests on a thin, flexible plank that bends slightly. Most learners agree the plank pushes up, a bit like the spring.
- **Target:** The book on a solid table. If the plank pushes up, and the table is like a very stiff plank that bends a tiny amount, then the table pushes up too.

The bridge makes the analogy believable. Jumping straight from spring to table feels like a trick. The plank makes each step small.

## Why analogies need support

Analogies are powerful, but learners often don't use them unprompted. Gick and Holyoak (1980) gave people a story that was analogous to a hard problem. Few used it spontaneously to solve the problem, but many more did once given a hint to use the story. Gick and Holyoak (1983) found that comparing two analogous stories helped people form an abstract schema, which improved transfer. So say explicitly how the cases map onto each other, and use more than one.

Every analogy also has features that don't carry over. A spring is visibly elastic; a table looks rigid. Ask learners where the analogy breaks down, so they don't import the wrong features.

## Contrasting cases

**Contrasting cases** are pairs or sets of examples that differ in one key feature and are alike in others. Comparing them draws attention to the feature that matters. Schwartz and Bransford (1998) found that analysing contrasting cases before a lecture helped students learn more from the lecture. Gentner, Loewenstein and Thompson (2003) found that comparing two cases side by side improved transfer of a principle more than studying the same cases one at a time.

For misconceptions, contrasting cases are useful when learners attend to the wrong feature. Choose cases where the misleading feature stays the same and the important one changes, or the other way round.

## Worked example

Imagine Lena, the statistics tutor from Module 2. Her group believes "a big enough sample proves causation". She designs two contrasting cases with the same, very large sample size:

| | Study 1 | Study 2 |
|---|---|---|
| Sample | 50,000 adults | 50,000 adults |
| Design | People report how much coffee they drink; researchers record their health | People are randomly assigned to drink coffee or not for a year |
| Finding | Coffee drinkers are healthier | The coffee group is healthier |

She asks: "Both samples are huge. Which study gives stronger evidence that coffee *causes* better health, and what is the difference between them?" Because sample size is held constant, learners must look elsewhere. Most notice random assignment. She then asks: "In Study 1, what else might differ between coffee drinkers and non-drinkers?" Learners suggest income, age and job.

Finally she gives a new case with a smaller randomised study and a larger observational one, to check whether the group now attends to design rather than size.

## Real-world applications

- **Maths classroom:** A teacher shows 3 x 0.5 and 3 x 5 side by side, so that pupils see that multiplying by a number less than 1 makes the result smaller.
- **Programming course:** Two short programs differ only in the order of two lines; students predict and compare their outputs.
- **Workplace training:** Two customer emails look equally urgent but differ in one feature, such as a legal deadline, so staff learn what actually sets priority.

## Common misconceptions

- **"One good analogy is enough."** Learners often don't apply analogies without explicit mapping, and comparing more than one case tends to work better.
- **"Analogies are always helpful."** They can import features that don't carry over. Discuss where the analogy breaks down.
- **"Contrasting cases are just more examples."** Their power comes from holding most features constant so that the key one stands out.

## How strong is the evidence?

- **Established**: People often fail to use a relevant analogy without a hint (Gick & Holyoak, 1980), and comparing analogous cases supports transfer (Gick & Holyoak, 1983; Gentner, Loewenstein & Thompson, 2003).
- **Established**: Analysing contrasting cases can prepare students to learn more from later explanation (Schwartz & Bransford, 1998).
- **Promising, with limits**: The spring-plank-table sequence comes from Clement's work on bridging analogies and anchoring intuitions (1993), which reported larger gains than usual teaching in high-school physics classes. How well it carries over to other topics is less clear. It only works if learners accept the anchor and the bridge, so check both.`,
          keyTerms: [
            {
              term: "Anchor",
              definition: "A case where a learner's intuition already matches the accepted view.",
            },
            {
              term: "Bridging analogy",
              definition: "An intermediate case linking an anchor to a target the learner finds hard.",
            },
            {
              term: "Contrasting cases",
              definition: "Examples that differ in one key feature and are alike in others, so comparison highlights what matters.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the move to the misconception",
            prompt: "Match each misconception to the analogy or contrast best designed to address it.",
            pairs: [
              [
                "\"Tables can't push up on things\"",
                "A spring pushed by hand, then a book on a bending plank, then a book on a table",
              ],
              [
                "\"Big samples prove causation\"",
                "Two studies of equal size, one randomised and one observational",
              ],
              ["\"Multiplying always makes a number bigger\"", "3 x 5 and 3 x 0.5 side by side"],
              [
                "\"Program lines run in any order\"",
                "Two programs that differ only in the order of two lines",
              ],
            ],
            explain: "The bridging sequence carries the correct intuition about springs to tables. The other three are contrasting cases: each holds the misleading feature constant (sample size, the first number, the lines used) and varies the feature that matters (design, the multiplier, the order).",
          },
          check: [
            {
              type: "scenario",
              scenario: "A trainer explains a principle with one analogy and then asks learners to solve a new problem that the analogy fits closely. Few learners use the analogy.",
              prompt: "Based on Gick and Holyoak's work, what is the most likely fix?",
              options: [
                "Repeat the same analogy more slowly, so learners remember it in detail",
                "Prompt learners to use the analogy and give them two analogous cases to compare",
                "Remove the analogy, since analogies confuse learners more than they help",
                "Make the new problem harder, so that learners search their memory for help more thoroughly",
              ],
              answer: 1,
              feedback: [
                "Repetition doesn't address the lack of explicit mapping or comparison.",
                "Correct: a hint greatly increased use of an analogy (1980), and comparing two analogues supported a schema that transferred (1983).",
                "Analogies can work well; the problem is that people rarely use them spontaneously.",
                "Difficulty isn't the issue. Noticing the link is.",
              ],
              explain: "People often fail to apply analogies without prompting. Explicit hints and comparison of multiple cases help.",
            },
            {
              type: "single",
              prompt: "Pupils think that the longer a decimal is, the larger it is. Which pair of contrasting cases best isolates the misleading feature?",
              options: [
                "0.45 and 0.3: the longer decimal is larger",
                "4 and 35: two whole numbers of different lengths",
                "0.4 and 0.5: both the same length",
                "0.4 and 0.35: the shorter decimal is larger",
              ],
              answer: 3,
              feedback: [
                "Here the rule happens to give the right answer, so it confirms the misconception.",
                "Whole numbers follow the 'longer is larger' rule, which is why the misconception exists.",
                "Same length means the misleading feature doesn't appear, so the pair can't challenge it.",
                "Correct: here length points the wrong way, so pupils must attend to place value.",
              ],
              explain: "A good contrast makes the misconception give the wrong answer, so learners must look at the feature that really matters.",
            },
          ],
          takeaways: [
            "Bridging analogies carry a correct intuition from an anchor case to a hard target in small steps.",
            "People often don't use analogies unprompted, so map them explicitly and compare more than one case.",
            "Contrasting cases hold the misleading feature constant, or make it point the wrong way, so the key feature stands out.",
          ],
          resources: [
            { title: "Clement (1993), Using bridging analogies and anchoring intuitions", url: "https://doi.org/10.1002/tea.3660301007", note: "Physics lessons built on chains of bridging analogies, compared with usual teaching" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Put the parts of a refutation text in the usual order.",
            items: [
              "State the misconception",
              "Say explicitly that it is wrong",
              "Explain the accepted view",
              "Show why the accepted view is better, with evidence the old idea can't explain",
            ],
            explain: "Naming and refuting the misconception first puts the learner's idea in question; the explanation and justification then supply a better alternative.",
          },
          {
            type: "single",
            prompt: "What did Tippett's (2010) review conclude about refutation texts in science education?",
            options: [
              "They are no better than any other well-written explanatory text",
              "They work only for young children, not for older students",
              "They are generally effective at promoting conceptual change",
              "They usually strengthen the misconception they mention",
            ],
            answer: 2,
            feedback: [
              "The review found refutation texts generally effective at promoting conceptual change.",
              "The review was not limited to young children.",
              "Correct: the review of two decades of research found them generally effective.",
              "The review found them generally effective, not harmful.",
            ],
            explain: "Tippett (2010) concluded that refutation texts are generally effective, though effects vary and are worth checking later.",
          },
          {
            type: "scenario",
            scenario: "In a POE task, learners watched a demonstration without making predictions first. Afterwards, most say, \"I knew that would happen.\" A week later, many still hold the original misconception.",
            prompt: "What is the most likely reason the task failed?",
            options: [
              "The demonstration was too short for learners to notice and remember what actually happened",
              "A week is too long for anyone to remember anything they saw in a single, short demonstration",
              "Without committed predictions, hindsight made the result feel obvious, so learners' ideas were never challenged",
              "POE never works, because watching a demonstration can't change ideas learners already hold firmly",
            ],
            answer: 2,
            feedback: [
              "Length isn't the issue; the missing prediction is.",
              "The learners didn't forget everything; they kept a specific old idea.",
              "Correct: the predict step makes learners' own ideas visible, which is what makes the observation surprising.",
              "POE can work well when learners commit to predictions and the explanation is built afterwards.",
            ],
            explain: "Committing to a specific prediction is what turns an observation into a test of the learner's own idea.",
          },
          {
            type: "multi",
            prompt: "Which are known limits of cognitive conflict? Select all that apply.",
            options: [
              "Learners who see a surprising result usually change their idea at once",
              "Learners may explain away a surprising result",
              "Conflict supplies the better idea, so no explain stage is needed afterwards",
              "Ambiguous observations leave room for the old idea",
            ],
            answers: [1,  3],
            feedback: [
              "Learners often keep the old idea, explaining the result away. Conflict works best inside a sequence that builds and applies the new idea.",
              "Correct: blaming the equipment or calling it a special case is common.",
              "Conflict creates dissatisfaction with the old idea but doesn't supply a new one. The new idea must still be made intelligible, plausible and fruitful.",
              "Correct: noisy or half-working demonstrations let the old idea survive.",
            ],
            explain: "Cognitive conflict is a lever, not a cure. Learners may explain away the result and ambiguous evidence lets the old idea survive. Conflict creates dissatisfaction, so a strong explain stage must still supply the new idea.",
          },
          {
            type: "scenario",
            scenario: "Learners believe that heavier objects always fall faster. A teacher considers two demonstrations: (1) a feather and a hammer dropped in the classroom; (2) two balls of the same size and shape but very different masses, dropped together.",
            prompt: "Which demonstration is the better contrasting case, and why?",
            options: [
              "Neither, because falling objects move too fast for learners to see any difference in a classroom",
              "Demonstration 1, because the difference in mass is bigger, so any effect of mass is easier to see",
              "Both are equally good, since each one compares a heavier object with a lighter one dropped together",
              "Demonstration 2: same size and shape, so air resistance affects both alike and only mass differs",
            ],
            answer: 3,
            feedback: [
              "Simple drops from shoulder height work well, as long as the cases are chosen carefully.",
              "In air the feather falls slowly because of air resistance, which seems to confirm the misconception.",
              "Demonstration 1 mixes mass with shape and air resistance, so it can't isolate mass.",
              "Correct: with shape held constant, the comparison isolates mass, and the near-simultaneous landing challenges the misconception.",
            ],
            explain: "Good contrasting cases vary the feature you care about and hold misleading ones constant.",
          },
          {
            type: "single",
            prompt: "In a bridging analogy, what is the role of the bridge?",
            options: [
              "The starting case, where learners' intuitions are already correct, so they feel sure of the answer",
              "A summary of the correct answer, given once learners have reasoned through the cases",
              "An intermediate case sharing features with both anchor and target, so reasoning can cross in small steps",
              "The difficult case the lesson is building towards, which learners currently get wrong",
            ],
            answer: 2,
            feedback: [
              "That is the anchor.",
              "A bridging analogy builds understanding step by step; it isn't a summary.",
              "Correct: the bridge makes the step from anchor to target small enough to be believable.",
              "That is the target.",
            ],
            explain: "Anchor, bridge, target: the bridge links a correct intuition to a hard case.",
          },
        ],
      },
    },
    {
      id: "domain-cases",
      title: "Domain cases",
      summary: "Well-documented misconception patterns in science, mathematics and programming, with diagnostic items and teaching moves for each.",
      lessons: [
        {
          id: "science-misconceptions",
          title: "Science: seasons, falling objects and heat",
          objectives: [
            "Explain three common science misconceptions accurately, with their likely sources",
            "Write a diagnostic item whose distractors target each misconception",
            "Choose a teaching move suited to each misconception",
          ],
          body: `This module applies the course to well-known cases. Each is a commonly documented pattern. How common it is in your group only your own diagnosis can tell you, so no figures are given. For each, ask: what is the wrong idea, where does it come from, what is the accepted view, and how would you detect and address it?

## Seasons caused by distance

**The misconception.** Summer happens when Earth is closer to the Sun, and winter when it is further away.

**Likely sources.** Everyday experience: you feel warmer nearer a fire. Diagrams that draw Earth's orbit as a strongly stretched oval.

**The accepted view.** Earth's orbit is nearly circular, and the change in distance over a year is not what causes the seasons. Earth's axis is tilted. For part of the year, one hemisphere is tilted towards the Sun, so sunlight there arrives more directly and days are longer. That hemisphere has summer while the other has winter. In fact, Earth is closest to the Sun in early January, during the northern winter.

**Diagnostic clue.** If distance caused the seasons, both hemispheres would have summer together. They don't. Ask: "When it is summer in the UK, what season is it in Australia, and why?"

## Heavier objects fall faster

**The misconception.** A heavier object always falls faster than a lighter one, roughly in proportion to its weight.

**Likely sources.** Everyday experience: feathers, leaves and paper drift down slowly.

**The accepted view.** Without air resistance, all objects fall with the same acceleration, whatever their mass. In air, objects that meet a lot of air resistance for their weight, like a feather or a sheet of paper, fall more slowly. Two compact objects of the same size and shape but different masses, dropped from shoulder height, land at almost the same moment.

**Teaching move.** Contrasting cases, as in Module 4: two balls of the same size but very different masses, then a flat sheet of paper against the same sheet crumpled. Together they show that shape and air, not mass, cause the everyday differences.

## Heat as a substance

**The misconception.** Heat is a kind of stuff that flows, gets trapped and is stored in hot objects. "Cold" is stuff too, coming in through open windows.

**Likely sources.** Language ("let the heat out", "keep the cold out") and the way heat seems to move from place to place.

**The accepted view.** Heat is energy transferred from a hotter region to a cooler one because of a temperature difference. Chi, Slotta and de Leeuw (1994) used heat as a key example in their argument that learners place some concepts in the wrong ontological category: here, a process treated as a substance. Learners also confuse heat with temperature.

**Teaching move.** On that account, correcting single statements leaves the category intact. So work on what a process is, and ask learners to describe situations as energy moving from hotter to cooler.

## Worked example

Imagine Ms Ruiz, planning Year 10 revision. She writes one item per case, with mapped distractors:

- **Seasons.** "Why is it colder in the UK in January?" (A) Earth is further from the Sun (*distance*); (B) the UK is tilted away from the Sun, so sunlight is less direct and days shorter (*correct*); (C) the Sun gives out less energy in winter (*Sun changes*).
- **Falling.** "A tennis ball and a solid rubber ball of the same size are dropped together from 2 metres. What happens?" (A) The heavier one lands well before the other (*mass decides*); (B) they land at almost the same moment (*correct*); (C) the lighter one lands first (*light things are faster*).
- **Heat.** "Why does a wool hat help keep your head warm?" (A) Wool is a warm material that gives heat to your head (*heat as substance*); (B) it slows the transfer of energy from your head to the cold air (*correct*); (C) it stops cold getting in (*cold as substance*).

She adds confidence ratings, and a decision rule: re-teach to everyone any misconception chosen by a quarter of pupils or more.

## Real-world applications

- **Primary classroom:** A teacher uses a lamp and a tilted globe after hearing pupils say summer is when "we're nearer the Sun".
- **Adult education:** A home-energy course asks whether a duvet "makes heat", then teaches insulation as slowing energy transfer.
- **Museum:** A science centre places a feather-and-coin vacuum tube next to an ordinary drop.

## Common misconceptions

- **"These misconceptions only affect children."** All three are reported among adults too.
- **"Telling learners the correct fact fixes them."** The old idea often survives, because nothing has shown learners where it fails.
- **"A demonstration speaks for itself."** A feather-and-hammer drop in air seems to *confirm* the falling misconception. Choose cases carefully.

## How strong is the evidence?

- **Established**: The physics: seasons are caused by the tilt of Earth's axis, not mainly by changing distance; without air resistance, objects fall with the same acceleration; heat is energy transferred because of a temperature difference.
- **Contested**: That treating heat as a substance is robust because a process is placed in the wrong category (Chi, Slotta & de Leeuw, 1994). The account is influential, but others (Gupta, Hammer & Redish, 2010) argue that the way people categorise an idea shifts with context.
- **Contested**: How common each misconception is in a given group. All three are widely reported, but prevalence varies by age, background and teaching, which is why you diagnose your own learners.`,
          keyTerms: [
            {
              term: "Axial tilt",
              definition: "The tilt of Earth's axis relative to its orbit, which causes the seasons.",
            },
            {
              term: "Air resistance",
              definition: "The force from air that opposes an object's motion through it, larger for light, broad objects relative to their weight.",
            },
            {
              term: "Heat",
              definition: "Energy transferred from a hotter region to a cooler one because of a temperature difference.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Misconception or accepted view?",
            prompt: "Sort each statement.",
            categories: ["Common misconception", "Accepted view"],
            items: [
              {
                text: "It is summer when Earth is nearest the Sun",
                category: "Common misconception",
              },
              {
                text: "When it is summer in one hemisphere, it is winter in the other",
                category: "Accepted view",
              },
              {
                text: "A ball twice as heavy falls twice as fast",
                category: "Common misconception",
              },
              {
                text: "A crumpled sheet of paper falls faster than the same sheet held flat",
                category: "Accepted view",
              },
              {
                text: "A blanket keeps you warm by adding heat to your body",
                category: "Common misconception",
              },
              {
                text: "Energy moves from a hotter object to a cooler one",
                category: "Accepted view",
              },
            ],
            explain: "The misconceptions each match a pattern from the lesson: distance causes seasons, mass decides falling speed, and heat is a substance. The accepted statements describe the tilt, air resistance and heat as a transfer of energy.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A pupil says, \"It's warmer in summer because Earth is closer to the Sun.\" You want one follow-up question that makes the distance idea fail by its own logic.",
              prompt: "Which question is best?",
              options: [
                "\"What is the tilt of Earth's axis, and how does that tilt change the angle of sunlight?\"",
                "\"If that's right, what season would you expect in Australia when it's summer here?\"",
                "\"Are you sure about that? Think again about what really causes the seasons.\"",
                "\"How far is the Sun from Earth, in kilometres, at this time of year?\"",
              ],
              answer: 1,
              feedback: [
                "This asks for a fact the pupil may not know, and doesn't show why distance fails.",
                "Correct: the distance idea predicts summer in both hemispheres at once, which is false, so the pupil can see the problem for themselves.",
                "This signals the answer is wrong without giving the pupil a reason to doubt it.",
                "The distance itself doesn't test the idea; the pattern across hemispheres does.",
              ],
              explain: "A question that follows the misconception to a false prediction creates dissatisfaction without simply telling the pupil they are wrong.",
            },
            {
              type: "single",
              prompt: "Why might a teacher who corrects \"close the window, you're letting the cold in\" each time it is said still see the heat-as-substance misconception return?",
              options: [
                "Because pupils weren't paying attention to the corrections, so they never heard them properly",
                "Single corrections leave the underlying category, heat and cold as substances, unchanged",
                "Because the statement is actually correct physics, so pupils have no reason to stop saying it",
                "Because the misconception is just a slip, which pupils make again whenever they speak quickly",
              ],
              answer: 1,
              feedback: [
                "Pupils who hear every correction can still keep the idea, because each one deals with a single statement.",
                "Correct: Chi, Slotta and de Leeuw (1994) argue that robust misconceptions like this sit in the wrong category, which one-off corrections don't change.",
                "In physics terms, energy is transferred out through the window; no 'cold' substance comes in.",
                "It is consistent and widespread, which is not the pattern of a slip.",
              ],
              explain: "On Chi and colleagues' account, which others contest, learners need work on what kind of thing heat is, not just corrections of individual statements.",
            },
          ],
          takeaways: [
            "Seasons come from the tilt of Earth's axis; opposite seasons in the two hemispheres are strong evidence against the distance idea.",
            "Without air resistance, objects fall with the same acceleration; shape and air explain the everyday differences.",
            "Heat is a transfer of energy, not a substance; work on that idea as a whole, not on a list of wrong statements.",
          ],
        },
        {
          id: "mathematics-misconceptions",
          title: "Mathematics: multiplication, decimals and the equals sign",
          objectives: [
            "Explain three common mathematics misconceptions and the earlier learning they come from",
            "Interpret specific wrong answers as evidence of each misconception",
            "Plan items and tasks that make each misconception give the wrong answer",
          ],
          body: `Mathematics misconceptions are often overgeneralisations: a rule true for every number a learner has met becomes false when the number system expands. The reasoning is usually sound; only the rule's boundary is wrong.

## "Multiplication makes bigger"

**The misconception.** Multiplying always gives a larger result, and dividing always gives a smaller one.

**Where it comes from.** Prior instruction and overgeneralisation. For whole numbers greater than 1, it is true. Learners meet thousands of examples before they meet a counterexample.

**The accepted view.** Multiplying by a number between 0 and 1 gives a smaller result: 12 x 0.5 = 6. Dividing by a number between 0 and 1 gives a larger one: 12 / 0.5 = 24.

**How it shows up.** Learners refuse to multiply when the answer "should be smaller". Asked for the cost of 0.4 kg of cheese at £8 per kg, some divide (8 / 0.4 = 20) because multiplying "can't" give an answer below £8. They may also say that 12 x 0.8 is bigger than 12 without calculating.

## "Longer decimals are larger"

**The misconception.** A decimal with more digits after the point is larger: 0.25 is bigger than 0.3, and 0.125 is bigger than 0.5.

**Where it comes from.** Overgeneralisation from whole numbers, where more digits does mean larger. Learners read the digits after the point as a whole number: 25 is bigger than 3.

**The accepted view.** Place value decides. 0.3 is three tenths, which is thirty hundredths, and that is more than twenty-five hundredths.

**A related pattern.** Some learners show the reverse rule: "shorter is larger", reasoning that hundredths are smaller than tenths, so 0.3 must beat 0.45. Both rules fail on some items and succeed on others, so you need a set of items designed to separate them, as in Module 1.

## "The equals sign means 'the answer comes next'"

**The misconception.** The equals sign is an instruction to calculate, and the answer goes on the right. This is often called an **operational** view, as opposed to a **relational** view, in which "=" means both sides have the same value.

**Where it comes from.** Years of examples laid out as "sum = answer", and calculators where "=" means "work it out".

**How it shows up.** For 8 + 4 = __ + 5, learners write 12 (the answer to the left-hand side) or 17 (adding every number in sight). The correct answer is 7. They also write running chains such as 3 + 4 = 7 + 2 = 9, which say that 7 equals 9. Later, the operational view makes algebra hard, because an equation like 3x + 2 = 2x + 7 has no "answer slot".

**Teaching move.** Use true-or-false number sentences, such as 7 = 3 + 4, 5 + 2 = 4 + 3, and 6 + 1 = 7 + 2. Equations with operations on both sides, or with the "answer" on the left, break the operational rule.

## Worked example

Imagine Mr Lewis, who teaches an adult numeracy class preparing for a functional skills exam. He builds a five-item diagnostic check:

| Item | Correct | Answer that signals a misconception |
|---|---|---|
| Which is larger, 0.4 or 0.35? | 0.4 | 0.35: longer is larger |
| Which is larger, 0.3 or 0.45? | 0.45 | 0.3: shorter is larger |
| Without calculating: is 20 x 0.9 more or less than 20? | Less | More: multiplication makes bigger |
| 0.4 kg of cheese at £8 per kg: which calculation? (a) 8 x 0.4 (b) 8 / 0.4 | (a) | (b): multiplication makes bigger |
| 9 + 6 = __ + 7 | 8 | 15 or 22: the equals sign as "answer next" |

One learner, Dev, chooses 0.35, "more" and (b). Mr Lewis sees a coherent cluster: Dev's ideas about numbers come from whole numbers. Rather than three separate fixes, he plans one sequence on decimals as parts of a whole, using a metre stick: 0.4 m against 0.35 m, then 0.9 of 20 cm. Dev answers the equals-sign item correctly, so that needs no work for him.

## Real-world applications

- **Primary classroom:** A teacher includes one "answer on the left" equation, such as __ = 4 + 5, in every arithmetic set.
- **Workplace numeracy:** A pharmacy course checks that trainees know when a dose calculation should give a smaller number.
- **Self-study:** You estimate whether each answer should be larger or smaller than the starting number, which catches operation errors.

## Common misconceptions

- **"These are just careless errors."** They are consistent rules that give predictable wrong answers, often alongside correct ones.
- **"Older learners don't have them."** Adults returning to maths often show all three.
- **"Teaching the rule 'compare digit by digit' fixes decimal misconceptions."** It may produce correct answers without understanding. Build the meaning of place value too.

## How strong is the evidence?

- **Established**: The mathematics: multiplying by a number between 0 and 1 gives a smaller result, place value decides decimal size, and "=" states that both sides have the same value.
- **Established**: All three are widely documented patterns, and each can be understood as a reasonable rule extended beyond its range, which fits the view that many errors are systematic rather than random (Brown & Burton, 1978).
- **Contested**: How common each is at a given age, and which teaching sequence works best. Practice and published accounts vary, so test your choice with delayed checks, as Module 6 shows.`,
          keyTerms: [
            {
              term: "Operational view of equals",
              definition: "Reading \"=\" as an instruction to calculate, with the answer on the right.",
            },
            {
              term: "Relational view of equals",
              definition: "Reading \"=\" as a statement that both sides have the same value.",
            },
            {
              term: "Place value",
              definition: "The value of a digit given by its position, such as tenths or hundredths.",
            },
          ],
          exercise: {
            type: "match",
            title: "Read the wrong answer",
            prompt: "Match each wrong answer to the misconception it most likely signals.",
            pairs: [
              ["7 + 5 = __ + 3, answered 12", "The equals sign means 'the answer comes next'"],
              ["7 + 5 = __ + 3, answered 15", "Add every number you can see"],
              ["0.125 is larger than 0.5", "Longer decimals are larger"],
              [
                "0.6 kg of apples at £2 per kg calculated as 2 / 0.6",
                "Multiplication always makes bigger",
              ],
            ],
            explain: "12 is the answer to the left side, written in the blank as if \"=\" meant \"the answer is\". 15 adds 7, 5 and 3. Treating 125 as bigger than 5 applies the whole-number length rule to decimals. Dividing instead of multiplying avoids an answer smaller than £2, which only makes sense if multiplication must make bigger. The correct answers are 9, 0.5 and 2 x 0.6.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A learner answers: 0.5 vs 0.45 → 0.45 larger; 0.3 vs 0.31 → 0.31 larger; 0.7 vs 0.65 → 0.65 larger; 0.2 vs 0.125 → 0.125 larger.",
              prompt: "What is the best diagnosis?",
              options: [
                "\"Shorter is larger\": the learner prefers tenths, treating them as bigger than hundredths and thousandths",
                "Secure understanding of place value, as shown by getting the comparison with 0.31 right",
                "\"Longer is larger\": the learner always picks the longer decimal, which is right only for 0.31",
                "A slip on one item, with the other three answers showing sound place-value reasoning",
              ],
              answer: 2,
              feedback: [
                "The learner never picks the shorter decimal, so this rule doesn't fit.",
                "Three of the four answers are wrong.",
                "Correct: one rule explains every answer, including the one that is right by chance.",
                "Three errors follow one rule, which is not the pattern of a slip.",
              ],
              explain: "Check each answer against each candidate rule. Only 'longer is larger' predicts all four.",
            },
            {
              type: "single",
              prompt: "Which item would best reveal an operational view of the equals sign?",
              options: ["What is 6 + 3?", "6 + 3 = __ + 4", "6 x 3 = __", "6 + 3 = __"],
              answer: 1,
              feedback: [
                "This asks for a calculation and doesn't test the meaning of \"=\".",
                "Correct: with an operation on both sides, the operational view gives 9 or 13, not 5.",
                "The answer slot is on the right, so the operational view gives the correct answer.",
                "Here the operational and relational views give the same answer, 9, so the item can't separate them.",
              ],
              explain: "A diagnostic item must make the misconception give a wrong answer. Operations on both sides do that for the equals sign.",
            },
          ],
          takeaways: [
            "Many maths misconceptions are whole-number rules extended to decimals, fractions or equations.",
            "Each one gives predictable wrong answers, so specific answers such as 12 or 17 for 8 + 4 = __ + 5 are diagnostic.",
            "Use items where the misconception gives the wrong answer, and rebuild meaning rather than only adding rules.",
          ],
        },
        {
          id: "programming-misconceptions",
          title: "Programming: variables, assignment and order",
          objectives: [
            "Explain three common misconceptions novice programmers hold about variables, assignment and statement order",
            "Predict the output of short programs and identify the misconception behind each wrong prediction",
            "Design tracing tasks that make each misconception visible",
          ],
          body: `Programming is a good place to see misconceptions clearly, because the computer gives an exact answer every time. A learner's wrong prediction about a three-line program is a precise piece of evidence about their mental model of how programs run.

## A variable as a box holding a history

**The misconception.** A variable is a box that collects values: after \`x = 3\` and then \`x = 7\`, the box contains both, or remembers the earlier value somehow.

**Where it comes from.** The common teaching metaphor of a "box" with a label. Real boxes can hold several things, so the metaphor invites the idea that values pile up.

**The accepted view.** In languages like JavaScript and Python, a variable holds one current value at a time. Assigning a new value replaces the old one. If you need a history, you must store it explicitly, for example in a list.

## Assignment read as equality

**The misconception.** \`=\` in code means the same as \`=\` in maths: a lasting statement that two things are equal, or a link between them.

**Where it comes from.** Language and prior instruction: the symbol is the same one learners used for years in maths.

**How it shows up.** Learners think \`a = b\` and \`b = a\` do the same thing. They think \`x = x + 1\` is impossible, because no number equals itself plus one. Or, as in Module 3, they think that after \`b = a\`, changing \`a\` also changes \`b\`, because the two are "linked".

**The accepted view.** \`=\` is an assignment: "work out the value on the right, then store it in the variable on the left". It happens once, when the line runs. \`b = a\` copies the current value of \`a\` into \`b\`. Later changes to \`a\` don't affect \`b\`.

One subtlety for JavaScript and Python: when the value can be changed in place, such as an array or list, assignment does not copy it. Both names refer to the same value, so if you change its contents through one name, the other name sees the change. That is a different, more advanced idea. Teach it separately, after learners are secure with simple values.

## The order of statements

**The misconception.** A program is a set of facts that are all true at once, like a spreadsheet, so the order of lines doesn't matter, or a later line can change the result of an earlier one.

**The accepted view.** Statements run one after another, top to bottom, unless control structures such as loops or function calls change the flow. A \`console.log\` shows the value at the moment that line runs. A later assignment can't reach back and change what was already printed.

## Diagnosing with tracing tasks

Short programs with a single question, "What does this print?", are natural diagnostic items. Each wrong prediction maps to a misconception:

\`\`\`javascript
let a = 4;
let b = a;
a = 9;
console.log(a, b);
\`\`\`

The correct output is \`9 4\`. \`9 9\` suggests "assignment links variables". \`4 4\` suggests the idea that a variable keeps its first value, so a later assignment doesn't change it. Asking for a one-line reason turns it into a two-tier item.

## Worked example

Imagine Anya, who runs a coding club for 14-year-olds. She suspects order misconceptions, so she writes:

\`\`\`javascript
let total = 0;
console.log(total);
total = total + 10;
\`\`\`

"What does this print?" Several students answer 10. In a short interview, one explains: "Total ends up as 10, so it prints 10." This is the spreadsheet model: the student expects the print to show the final value, as a spreadsheet cell would.

Anya uses predict-observe-explain. Students write a prediction, run the program, then explain. She follows with a contrast: the same three lines with the print moved to the end. Students predict both, run both and explain the difference in terms of when each line runs. Finally she asks them to trace a new program with a table: one row per line, one column per variable.

## Real-world applications

- **University course:** A lecturer opens each week with one tracing question, and tallies wrong answers by misconception using a key.
- **Bootcamp:** A tutor asks students to draw variables as name tags pointing at values, then compares their drawings with the program's actual behaviour.
- **Self-study:** You predict the output of every example before running it, and keep a log of each wrong prediction and the model behind it.

## Common misconceptions

- **"If the program runs, the student understands it."** Students can produce working code by copying patterns while holding a wrong model. Prediction tasks reveal the model.
- **"These are beginner problems only."** Experienced programmers new to a language can carry assumptions about assignment or evaluation order across.
- **"Any metaphor for variables is harmless."** Metaphors shape models. Discuss where the box metaphor breaks down.

## How strong is the evidence?

- **Established**: How the language works: in JavaScript and Python, assignment stores the current value of the right-hand side in the variable on the left, once, and statements run in order unless control flow changes it.
- Reading "=" in code with its maths meaning fits the broader pattern of language as a source of misconceptions from Module 1. This is a reasoned link, not a separately tested finding.
- **Contested**: Whether the box metaphor itself causes these misconceptions, and which metaphor works best. Educators disagree, and the evidence is mixed, so check your learners' models directly with tracing tasks.`,
          keyTerms: [
            {
              term: "Assignment",
              definition: "Storing the value of an expression in a variable at the moment the line runs.",
            },
            {
              term: "Tracing",
              definition: "Following a program line by line and recording the value of each variable after each step.",
            },
            {
              term: "Mental model",
              definition: "A learner's internal picture of how a system, such as a program, works.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Predict, then diagnose",
            language: "javascript",
            code: `let score = 10;
let bonus = score;
score = score + 5;
console.log(score, bonus);`,
            prompt: "What does this program print? Then ask yourself which misconception would lead to the answer \"15 15\".",
            accept: ["15 10"],
            explain: "Line 2 copies the current value of score (10) into bonus. Line 3 changes score to 15 but doesn't touch bonus. So the output is 15 10. The answer \"15 15\" signals the idea that assignment creates a lasting link between variables, as in a maths equation.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A student says that the line `count = count + 1` \"can't be right, because no number equals itself plus one.\"",
              prompt: "Which misconception does this most likely reveal, and what is a good response?",
              options: [
                "A gap in arithmetic; set the student practice in adding 1 to different numbers until it is automatic",
                "Assignment read as equality; trace it: evaluate the right side with the current value, then store it on the left",
                "A slip; tell the student to read the line more carefully and check which symbols it actually uses",
                "The variable as a box with a history; show a list of every value the variable has held so far",
              ],
              answer: 1,
              feedback: [
                "The student's arithmetic is fine. The problem is the meaning of \"=\".",
                "Correct: the student reads \"=\" as a lasting equation. Tracing shows assignment as a one-off action.",
                "The student gives a clear reason, so this is a consistent idea, not a slip.",
                "The student hasn't mentioned old values, so this isn't the history misconception.",
              ],
              explain: "Reading code \"=\" as maths \"=\" makes `count = count + 1` look impossible. Step-by-step tracing shows what the computer actually does.",
            },
            {
              type: "single",
              prompt: "Which tracing item best separates the \"order doesn't matter\" misconception from correct understanding?",
              options: [
                "A program with one assignment and one print of that variable at the end",
                "A program that prints a variable before a later line changes it",
                "A program with no variables, only printed calculations",
                "A program that prints a fixed message several times in a loop",
              ],
              answer: 1,
              feedback: [
                "Both models predict the same output, so the item can't separate them.",
                "Correct: the spreadsheet model predicts the final value; the correct model predicts the value at the moment of printing.",
                "With no variables, order misconceptions about values can't appear.",
                "A fixed message doesn't depend on order.",
              ],
              explain: "As with any diagnostic item, choose a case where the misconception and the correct model predict different answers.",
            },
          ],
          takeaways: [
            "Prediction tasks expose novice programmers' mental models precisely, because the program's output is exact.",
            "Common misconceptions include variables holding a history, assignment as a lasting equation and order not mattering.",
            "Design tracing items where each misconception predicts a different output, and treat reference behaviour for objects as a separate, later idea.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which observation is the strongest single piece of evidence against \"seasons are caused by distance from the Sun\"?",
            options: [
              "The Sun is very far away, so its light takes several minutes to reach Earth",
              "Some summers are noticeably hotter than others in the same place",
              "The two hemispheres have opposite seasons at the same time",
              "It is colder at night than during the day, whatever the season",
            ],
            answer: 2,
            feedback: [
              "The size of the distance doesn't test the idea.",
              "Year-to-year variation doesn't separate the distance idea from the tilt idea.",
              "Correct: if distance caused seasons, both hemispheres would have summer together.",
              "Day and night are caused by rotation, not the seasons.",
            ],
            explain: "Opposite seasons in the two hemispheres are what the tilt explains and the distance idea can't.",
          },
          {
            type: "scenario",
            scenario: "Asked to find the cost of 0.25 kg of tea at £12 per kg, a learner divides 12 by 0.25 and gets £48. Asked why, she says, \"Multiplying would make it bigger, and it should be less than £12.\"",
            prompt: "What is the most accurate diagnosis?",
            options: [
              "She has made a slip in her division; the method is right but the sum is wrong",
              "Her reasoning is correct: dividing by 0.25 is the right way to scale down, so the answer is £48",
              "She has no knowledge of money, so she can't judge what a sensible price for the tea would be",
              "She believes \"multiplication makes bigger\", so she avoids multiplying; 12 x 0.25 gives £3",
            ],
            answer: 3,
            feedback: [
              "Her division is accurate; the choice of operation is the problem.",
              "12 x 0.25 = 3, so the cost is £3.",
              "She correctly expects an answer below £12, so she understands the money context.",
              "Correct: her expectation (less than £12) is right, but her belief about multiplication leads her to divide, which gives a larger answer.",
            ],
            explain: "\"Multiplication makes bigger\" is true only for multipliers greater than 1. Here it pushes her into the wrong operation.",
          },
          {
            type: "fill",
            prompt: "For 8 + 4 = __ + 5, the correct number for the blank is ____.",
            accept: ["7"],
            explain: "Both sides must have the same value: 8 + 4 = 12, so the blank plus 5 must equal 12, giving 7. Answers of 12 or 17 signal an operational view of the equals sign.",
          },
          {
            type: "multi",
            prompt: "A student predicts that this program prints `9 9` for `let a = 4; let b = a; a = 9; console.log(a, b);`. Which statements are true? Select all that apply.",
            options: [
              "Asking the student for a one-line reason would turn this into a two-tier item",
              "The correct output is 9 4",
              "The prediction suggests the student thinks assignment links the two variables",
              "The student probably has a slip in reading the number 4",
              "The prediction shows the student does not know what `console.log` does",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Correct: a reasoning tier shows why the student predicted what they did.",
              "Correct: b receives a copy of 4 on line 2, and line 3 changes only a.",
              "Correct: \"9 9\" fits the idea that b = a creates a lasting link.",
              "\"9 9\" follows a coherent model, so a slip is not the best explanation.",
              "The student printed two values in the right order, so `console.log` is not the problem. The prediction is about what assignment does.",
            ],
            explain: "Tracing items give exact evidence, and a reason tier tells you which model produced the prediction.",
          },
          {
            type: "single",
            prompt: "Why do Chi, Slotta and de Leeuw (1994) use heat as an example of a robust misconception?",
            options: [
              "Heat cannot be measured directly, so learners never see clear evidence of what it really is",
              "Learners have no direct experience of heat, so they have nothing concrete to build an idea from",
              "Learners treat heat, a process, as a substance, so single corrections leave the idea intact",
              "Heat is too complicated for most learners to understand until they study it at an advanced level",
            ],
            answer: 2,
            feedback: [
              "Temperature and energy transfer can be measured; that isn't the point.",
              "Learners have plenty of experience of heat; that experience supports the substance view.",
              "Correct: they argue that the misconception lives at the level of category, so it reappears in new statements.",
              "The issue is the category learners use, not difficulty in general.",
            ],
            explain: "On Chi and colleagues' account, category errors make misconceptions robust, because fixing one claim leaves the category intact. Other researchers argue that categories shift with context.",
          },
          {
            type: "scenario",
            scenario: "A teacher wants to show that mass alone doesn't decide falling speed. She has a feather, a coin, two balls of the same size but different masses, and two identical sheets of paper.",
            prompt: "Which pair of comparisons gives the clearest evidence?",
            options: [
              "The two balls dropped together, then a flat and a crumpled sheet of paper dropped together",
              "The coin and one ball, since both are solid objects that fall without fluttering",
              "Only the feather, dropped twice from different heights so the two fall times can be compared",
              "The feather and the coin dropped together, since that pair has the biggest difference in mass",
            ],
            answer: 0,
            feedback: [
              "Correct: the balls show different masses landing together; the paper shows the same mass falling differently because of air resistance.",
              "These differ in size, shape and mass at once, so the comparison is unclear.",
              "One object can't show the effect of mass.",
              "In air, the feather falls slowly, which seems to confirm the misconception.",
            ],
            explain: "Two contrasts, one varying mass with shape fixed and one varying shape with mass fixed, separate the real cause from the apparent one.",
          },
        ],
      },
    },
    {
      id: "diagnostic-practice",
      title: "A diagnostic practice",
      summary: "Building a misconception inventory, checking that conceptual change lasts, and a summary and revision plan for the course.",
      lessons: [
        {
          id: "building-a-misconception-inventory",
          title: "Building a misconception inventory",
          objectives: [
            "Design a misconception inventory with fields that support diagnosis and teaching",
            "Plan how to gather and update entries from research, colleagues and your own learners",
            "Evaluate an inventory entry for precision and usefulness",
          ],
          body: `Every lesson in this course produces something worth keeping: a misconception you noticed, an item that detected it, a distractor nobody chose, an intervention that worked or didn't. Without a system, that knowledge stays in your head or disappears at the end of the year. A **misconception inventory** is a simple, maintained record that turns it into a shared, improving resource.

## What an inventory contains

An inventory covers one topic, such as fractions, forces or variables, and has one entry per misconception. A useful entry has these fields:

| Field | What it holds |
|---|---|
| Misconception | The wrong idea, stated precisely and in learners' own words |
| Likely source | Everyday experience, language, prior instruction or overgeneralisation |
| Detection | Diagnostic items, with the distractor or answer that signals this idea |
| Evidence seen | When and where you found it, and how often, from your own data |
| Responses tried | Refutation text, POE task, contrast, bridging analogy and so on |
| Outcome | What happened immediately and at a delayed re-check |
| Notes | Related misconceptions, dead distractors, open questions |

Two fields matter most. **Misconception** must be precise: "doesn't understand decimals" is a gap in your diagnosis, not an entry. "Thinks a longer decimal is always larger" is an entry. **Detection** must point to a specific answer: "chooses 0.35 over 0.4" is usable by anyone.

## Where entries come from

- **Research and professional literature.** Many misconceptions in common topics have been documented. Use these as a starting list, then check them against your learners.
- **Colleagues.** Experienced teachers often know the common errors in a topic well. A short meeting can produce a first draft.
- **Your own data.** Distractor counts, two-tier reasons, interviews and written work. This is the most important source, because it tells you what your learners actually think.

## Keeping it alive

An inventory is only useful if it changes. Three habits help:

1. **Update after each use.** Add counts to "evidence seen" and results to "outcome".
2. **Retire and replace.** Distractors that nobody chooses over several groups get replaced. Misconceptions you never find get moved to a "not seen" list rather than deleted.
3. **Add surprises.** When an interview or an unexpected answer pattern reveals a new idea, write it down at once in learners' words, then write an item to detect it.

## Worked example

Imagine the computing department at a sixth-form college. Priti, from Module 3, proposes an inventory for "variables and assignment". In a 40-minute meeting, three teachers draft six entries. One of them:

| Field | Entry |
|---|---|
| Misconception | "After \`b = a\`, changing \`a\` also changes \`b\`" |
| Likely source | Reading \`=\` as a lasting maths equation |
| Detection | Tracing item: \`let a = 4; let b = a; a = 9; console.log(a, b);\` Answer \`9 9\` signals this idea |
| Evidence seen | Autumn term, Year 12 group A: 6 of 22. Group B: 3 of 19 |
| Responses tried | POE with the tracing item, then a trace table on three new programs |
| Outcome | Immediate re-check: 1 of 22 in group A. Delayed re-check: not yet done |
| Notes | Keep separate from object references, taught later |

At the end of term they review the inventory. Two entries have strong evidence and tested responses. One has never been seen and goes to the "not seen" list. One new entry, "a variable's name must describe its value or the program fails", came from an interview and gets a new item.

## Real-world applications

- **School department:** Teachers share one inventory per topic, so a new colleague inherits years of diagnostic experience.
- **Online course team:** The team links each item in the question bank to an inventory entry, so item statistics update the inventory automatically each term.
- **Corporate training:** A learning team keeps an inventory of mistaken beliefs about a product, fed by support tickets, and uses it to update onboarding.

## Common misconceptions

- **"An inventory is a list of things learners get wrong."** A list of errors is a start. An inventory also says how to detect each idea, what has been tried and what happened.
- **"Published lists are enough."** They are a good starting point, but your learners may hold different ideas, or the same ones in different proportions.
- **"Once written, it is finished."** An inventory that isn't updated quickly goes out of date and stops being trusted.

## How strong is the evidence?

- **Established**: Many errors are systematic and can be diagnosed from answer patterns (Brown & Burton, 1978), which is what makes a reusable record of errors and their signals possible.
- **Established**: Teachers who developed formative assessment practices together saw improved student achievement in a school-based project (Wiliam, Lee, Harrison & Black, 2004).
- A misconception inventory is reasoned design advice: a practical way to organise formative assessment, not a tool that has been tested as an intervention. Judge it by whether it improves your decisions.`,
          keyTerms: [
            {
              term: "Misconception inventory",
              definition: "A maintained record, for one topic, of misconceptions, how to detect them, what was tried and what happened.",
            },
            {
              term: "Detection signal",
              definition: "The specific answer, distractor or explanation that indicates a particular misconception.",
            },
            {
              term: "Not-seen list",
              definition: "Misconceptions from the literature or colleagues that you have looked for but not found in your learners.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Draft three inventory entries",
            prompt: "Choose a topic you teach or know well. Draft three inventory entries using the fields from this lesson: misconception (in learners' words), likely source, detection, evidence seen (or \"not yet checked\"), responses tried, outcome and notes. For each, say how you would gather your first evidence.",
            guidance: `A strong answer:

- States each misconception as a **specific wrong idea** in learners' words, not as a topic or a gap ("thinks X", not "weak on X").
- Names a **plausible source** for each: everyday experience, language, prior instruction or overgeneralisation.
- Gives a **detection signal** that someone else could use: an actual item with the answer that signals the idea.
- Is honest about evidence: "not yet checked" is better than an invented figure.
- Plans a realistic way to gather first evidence, such as a hinge question next week, a two-tier item or three short interviews.
- Notes at least one possible response, such as a refutation text or contrasting cases, matched to the misconception's source.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A colleague's inventory entry reads: \"Misconception: students are weak on forces. Detection: they do badly on the forces test. Response: more practice.\"",
              prompt: "What is the most important improvement?",
              options: [
                "Add the date the entry was written, so colleagues can tell how current the evidence in it is",
                "Set a target score on the forces test, so colleagues can tell when the difficulty has been dealt with",
                "State a specific wrong idea, such as \"a moving object needs a force to keep moving\", and the answer that detects it",
                "Make the entry longer, adding a fuller account of how the class did on each part of the test",
              ],
              answer: 2,
              feedback: [
                "Dates are useful, but the entry's main problem is that it names no misconception.",
                "A target score still says nothing about which wrong idea learners hold or how to spot it.",
                "Correct: a precise misconception and a specific detection signal make the entry usable for diagnosis and teaching.",
                "Length doesn't help if the content stays vague.",
              ],
              explain: "\"Weak on forces\" describes a score, not an idea. An inventory entry needs a precise misconception and a detection signal that anyone could use.",
            },
            {
              type: "single",
              prompt: "Over three terms, a distractor linked to an inventory entry has attracted no learners. What should you do?",
              options: [
                "Delete the entry and all record of it, since the idea no longer seems to occur anywhere",
                "Assume the misconception has been cured everywhere and tell colleagues to stop checking for it",
                "Keep the distractor unchanged indefinitely, in case the idea turns up again in a future group",
                "Replace the distractor and move the idea to a \"not seen\" list unless other evidence shows it",
              ],
              answer: 3,
              feedback: [
                "Deleting loses information that colleagues might need if the idea appears later.",
                "No evidence in your groups is not evidence that the idea is absent everywhere.",
                "A distractor nobody chooses tells you nothing, so it wastes space in the item.",
                "Correct: a dead distractor gives no information, and the \"not seen\" list keeps the record without cluttering active entries.",
              ],
              explain: "Inventories improve by retiring what doesn't work and recording what you have looked for and not found.",
            },
          ],
          takeaways: [
            "A misconception inventory records, per topic, precise misconceptions, detection signals, responses tried and outcomes.",
            "Start from research and colleagues, but your own learners' data is the most important source.",
            "Keep it alive: update after each use, retire dead distractors and add surprises in learners' own words.",
          ],
        },
        {
          id: "checking-that-change-lasts",
          title: "Checking that change lasts",
          objectives: [
            "Explain why immediate post-teaching performance can overstate lasting change",
            "Design a delayed re-check with fresh items that do not reuse practice questions",
            "Write near and more distant transfer items that test whether a new idea is used in new contexts",
          ],
          body: `The most common mistake in addressing misconceptions is to stop checking too soon. Learners answer correctly at the end of the lesson, the teacher moves on, and the old idea quietly returns. To know whether conceptual change has happened, you need two kinds of evidence: performance after a delay, and performance in new situations.

## Why immediate success misleads

Performance straight after teaching is a poor guide to lasting learning. Roediger and Karpicke (2006) showed this in a different setting. Students who restudied a passage did better on a test five minutes later, but students who practised recall did better after two days and after a week. The immediate test pointed the wrong way. Bjork, Dunlosky and Kornell (2013) explain that learners, and teachers, often misread the fluency of recent study as durable learning.

For misconceptions, there is an extra reason. A learner may hold the new idea for classroom questions, while the old one survives for everything else. At the end of the lesson, the classroom context is strong. A few weeks later, or in a different context, the old idea may win again.

## Delayed re-checks

A **delayed re-check** repeats the diagnosis after a gap, for example a few weeks later. Good practice:

- **Use fresh items.** If you reuse the practice questions, learners may remember the answers rather than reason. Write parallel items that test the same idea with different numbers, objects or wording.
- **Keep the distractors mapped.** Use the same misconception key, so you can compare the share of learners holding each idea before, straight after and later.
- **Don't announce it as a test of the lesson.** If you say "remember the lesson on density?", you cue the classroom idea. A plain question is a better test of what learners use by default.

## Transfer items

A **transfer item** asks learners to use the idea in a situation that differs from the one they were taught in. Barnett and Ceci (2002) proposed a taxonomy for describing how far a transfer is, including differences in knowledge domain, physical context, time, function, social setting and modality. You don't need the full taxonomy. Just vary one or two dimensions on purpose.

- **Near transfer:** same domain, a new surface. Taught decimals with money; test with lengths in metres.
- **More distant transfer:** a new physical context or setting. Taught heat transfer with trays and ice; test with why a metal park bench feels colder than a wooden one in winter. This stays in the same knowledge domain, so by Barnett and Ceci's dimensions it is not far transfer. Far transfer would change several dimensions at once, such as the domain and the purpose, and is much harder to achieve.

Pan and Rickard (2018) found that the benefits of retrieval practice transfer to new questions to a moderate degree on average, more strongly under some conditions, such as close overlap between practice and test. Expect transfer to be weaker than performance on familiar items, and design for it rather than assume it.

## Worked example

Imagine Ms Okafor again, from Module 1. Before teaching, 9 of her 28 pupils chose answers matching "longer is larger". She ran a contrasting-cases lesson with a metre stick. Here is her checking plan, with the (fictional) results:

| Check | Items | Pupils matching "longer is larger" |
|---|---|---|
| Before | Six comparison items | 9 of 28 |
| End of lesson | Four new comparison items | 2 of 28 |
| Three weeks later | Four fresh items, no mention of the lesson | 5 of 28 |
| Transfer, three weeks later | Four mass comparisons, such as "Which bag is heavier: 1.35 kg or 1.4 kg?" | 7 of 28 |

She interprets it carefully. The lesson used numbers and lengths, so mass is a new context. The end-of-lesson result probably overstated the change: 2 pupils matched the rule then, and 5 did three weeks later. The mass items found 7. That fits the idea that some pupils use the new rule only in the lesson's context, but a gap of two pupils in a class of 28 is only suggestive and could be chance. She can't yet say that the change has lasted. Her next step is a short, spaced series of mixed-context items over the following weeks, with metres, kilograms and money, and a refutation text for the pupils who still match the misconception on either set.

## Real-world applications

- **Classroom:** A teacher adds one item from an earlier misconception to each weekly quiz, using new contexts each time.
- **Workplace training:** A safety team re-checks a mistaken belief a month after training with a new scenario, not the training's examples.
- **Online course:** A course places a transfer question in a later module, linked to an earlier inventory entry, and reports the results to the course team.

## Common misconceptions

- **"If they get it right at the end of the lesson, it has worked."** Immediate performance can overstate lasting learning, and misconceptions can return.
- **"Reusing the practice questions makes a fair re-check."** Learners may remember answers. Use fresh, parallel items.
- **"Transfer either happens or it doesn't."** Transfer varies with how different the new context is, so test at more than one distance.

## How strong is the evidence?

- **Established**: Immediate performance can be a misleading guide to long-term retention (Roediger & Karpicke, 2006), and fluency during study is often mistaken for learning (Bjork, Dunlosky & Kornell, 2013).
- **Established**: Benefits of retrieval practice transfer to new questions to a moderate degree on average, with stronger transfer under some conditions (Pan & Rickard, 2018).
- There is no single correct delay for a re-check. Longer delays are a stricter test; choosing one that matches when learners will need the idea is reasoned advice, not a tested rule.`,
          keyTerms: [
            {
              term: "Delayed re-check",
              definition: "Repeating a diagnosis after a gap, with fresh items, to see whether change has lasted.",
            },
            {
              term: "Transfer item",
              definition: "An item that asks learners to use an idea in a context different from the one they were taught in.",
            },
            {
              term: "Parallel item",
              definition: "A new item that tests the same idea as an earlier one, with different surface details.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Is this a fair check of lasting change?",
            prompt: "A teacher taught \"multiplying by a number less than 1 makes the result smaller\" using prices in pounds, with the practice item \"Is 30 x 0.6 more or less than 30?\". Classify each proposed check item.",
            categories: ["Reused practice item", "Fresh parallel item", "Transfer item"],
            items: [
              {
                text: "\"Is 30 x 0.6 more or less than 30?\"",
                category: "Reused practice item",
              },
              {
                text: "\"Is 45 x 0.8 more or less than 45?\"",
                category: "Fresh parallel item",
              },
              {
                text: "\"A recipe for 4 people uses 500 g of flour. You make 0.75 of the recipe. More or less than 500 g?\"",
                category: "Transfer item",
              },
              {
                text: "\"Is 18 x 0.3 more or less than 18?\"",
                category: "Fresh parallel item",
              },
              {
                text: "\"On a map, each distance is the real distance multiplied by 0.001. Is the map distance more or less than the real one?\"",
                category: "Transfer item",
              },
            ],
            explain: "The reused item may be answered from memory. Parallel items test the same idea with new numbers. Transfer items move the idea into new contexts, such as recipes and maps, where the old 'multiplication makes bigger' rule might quietly return.",
          },
          check: [
            {
              type: "scenario",
              scenario: "After a refutation-text lesson on seasons, 25 of 26 pupils answer the end-of-lesson question correctly. The teacher plans to record the misconception as \"fixed\" in the department's inventory.",
              prompt: "What should the teacher do first?",
              options: [
                "Record it as fixed; 25 of 26 correct straight after the lesson is excellent evidence of change",
                "Run a delayed re-check with fresh items, and a transfer item, before recording an outcome",
                "Repeat the same end-of-lesson question tomorrow to confirm the result holds",
                "Remove the misconception from the inventory, since the lesson has dealt with it",
              ],
              answer: 1,
              feedback: [
                "Immediate performance can mislead; the old idea may return after a delay or in a new context.",
                "Correct: immediate success can overstate lasting change, so the outcome field needs delayed and transfer evidence.",
                "The same question tests memory of the answer, and one day is a short delay.",
                "The misconception may well return, and other groups will need the entry.",
              ],
              explain: "Record outcomes only after a delayed re-check with fresh items and, ideally, a transfer item.",
            },
            {
              type: "single",
              prompt: "A trainer taught that \"anonymised\" and \"pseudonymised\" data differ, using examples from customer records. Which item is the best check of more distant transfer, in a new setting?",
              options: [
                "A scenario on a research study's patient data: does a coded dataset count as anonymised?",
                "A definition-matching question that uses the training's exact wording for both of the terms",
                "A new question on customer records asking which of two listed files counts as anonymised",
                "The same customer-record example used in training, with only the customers' names changed",
              ],
              answer: 0,
              feedback: [
                "Correct: it moves the idea to a new setting, research rather than customer service, while testing the same distinction. It stays within data protection, so it is more distant transfer rather than far transfer.",
                "Exact wording can be answered by recognition.",
                "This is a good fresh parallel item, but the setting is the one used in training.",
                "This reuses a practice item and tests memory, not transfer.",
              ],
              explain: "Transfer items vary the context, such as the physical or social setting, while keeping the underlying idea the same.",
            },
          ],
          takeaways: [
            "End-of-lesson success can overstate lasting change; old ideas often return after a delay or in new contexts.",
            "Re-check after a delay with fresh, parallel items mapped to the same misconception key, without cueing the lesson.",
            "Add near and more distant transfer items, and expect transfer to be weaker than performance on familiar items.",
          ],
        },
        {
          id: "course-summary-and-revision",
          title: "Course summary and revision",
          objectives: [
            "Connect the course's main ideas into one diagnostic cycle",
            "Plan a spaced retrieval schedule to revise the course",
          ],
          body: `This lesson pulls the course together and gives you a plan for keeping it. Use the revision guide as retrieval practice, not as reading: try each prompt from memory before you look back.

## Course summary

Misconception diagnosis is a cycle with five stages, and each module of the course covered one or two of them.

**Understand what you are looking for.** A misconception is a stable, coherent wrong idea that produces predictable wrong answers, often with some right ones. It differs from a gap, which needs teaching, and a slip, which needs a checking routine. Misconceptions come from everyday experience, language, earlier simplified teaching and overgeneralisation, and learners can blend instruction and experience into synthetic models (Vosniadou & Brewer, 1992). They often persist because learners are not dissatisfied with them (Posner et al., 1982). Chi, Slotta and de Leeuw (1994) argue that some also sit in the wrong ontological category, such as heat treated as a substance, though that account is contested.

**Find them.** Diagnostic questions map every wrong option to a known error. A hinge question puts one at a lesson's pivot point with a decision rule. Two-tier items and confidence ratings separate right-for-the-wrong-reason answers and confident wrong ideas from guesses.

**Analyse the evidence.** Distractor analysis groups responses by misconception, not by letter. Interviews and think-alouds reveal ideas no item anticipated, if you probe without teaching. Written work shows systematic bugs, such as smaller-from-larger in subtraction (Brown & Burton, 1978).

**Address them.** Refutation texts state, refute and replace (Tippett, 2010). Predict-observe-explain creates dissatisfaction through committed predictions, but conflict must be followed by a better idea. Bridging analogies and contrasting cases build that idea from what learners already reason about correctly.

**Check that change lasts.** End-of-lesson success can mislead. Delayed re-checks with fresh items and transfer items show whether the new idea has really replaced the old one. A misconception inventory keeps all of this, so each cycle starts from a better place than the last.

## Revision guide

Answer each prompt from memory, out loud or on paper. Then check against the module.

| Module | Retrieval prompts |
|---|---|
| 1. What misconceptions are | How would you tell a misconception from a slip using three parallel items? What are Posner et al.'s four conditions? How do Chi and colleagues explain why heat-as-substance is robust, and who disagrees? |
| 2. Finding them | What makes a question diagnostic? What turns it into a hinge question? What does "right answer, wrong reason, certain" suggest? |
| 3. Analysing responses | Why group counts by misconception rather than by option? Name two neutral probes and one leading one. What answer does smaller-from-larger give for 52 - 27? |
| 4. Addressing them | What are the four parts of a refutation text? Why must POE predictions be written first? What does a bridge do in a bridging analogy? |
| 5. Domain cases | What evidence best refutes the distance theory of seasons? What answers to 8 + 4 = __ + 5 signal an operational view? What does \`let b = a\` do? |
| 6. A diagnostic practice | What fields does an inventory entry need? Why must a delayed re-check use fresh items? Give one near and one more distant transfer item for a topic you teach. |

**A suggested spaced schedule.** Spread your revision rather than doing it all at once, as the prerequisite course on memory and retrieval explains.

- **Day 1:** Answer all the prompts. Mark any you couldn't answer.
- **Day 3:** Answer the marked prompts again, and two unmarked ones from each module.
- **Day 10:** Answer all prompts again without looking. Write one new diagnostic item for your own topic.
- **Day 30:** Answer all prompts, then review your capstone inventory and update one entry.

Exact intervals matter less than spacing them out and retrieving rather than rereading. Researchers still debate whether expanding or equal gaps work best.

## Recommended next courses

- [Learning Transfer Research](#/course/learning-transfer-research) goes deeper into why ideas fail to carry over to new contexts, and how to design and measure transfer.
- [Evaluating Learning Interventions](#/course/evaluating-learning-interventions) shows how to judge whether an intervention, such as a refutation text, really worked.
- [Design an Evidence-Informed Lesson](#/course/design-an-evidence-informed-lesson) brings diagnosis together with other evidence-informed principles in a full lesson design.
- For classroom technique, browse the [Education & Learning Design](#/courses?school=education) track. For course and item design, see the [Instructional Design track](#/courses?track=Instructional%20Design).`,
          keyTerms: [
            {
              term: "Diagnostic cycle",
              definition: "Understand, find, analyse, address and re-check: the repeating process of misconception diagnosis.",
            },
            {
              term: "Spaced revision",
              definition: "Retrieving the same material on several separated days rather than in one session.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the tool to its job",
            prompt: "Match each technique from the course to the job it does best.",
            pairs: [
              ["Hinge question", "Decide at a lesson's pivot point whether to move on or re-teach"],
              ["Two-tier item", "Reveal right answers given for wrong reasons"],
              ["Diagnostic interview", "Find misconceptions no existing item anticipated"],
              ["Refutation text", "Name a misconception, refute it and explain a better idea"],
              ["Delayed re-check", "Test whether conceptual change has lasted"],
            ],
            explain: "Each tool fits a stage of the cycle: hinge questions and two-tier items find misconceptions, interviews explore unexpected ones, refutation texts address them, and delayed re-checks show whether the change lasted.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A tutor notices that several adult learners seem to think percentages can never exceed 100. She has one hour next week with the group.",
              prompt: "Which plan best follows the full diagnostic cycle from this course?",
              options: [
                "A two-tier item to confirm the idea, a contrasting-cases task (a price rising by 150%), then a fresh-item re-check later",
                "Give a refutation text to everyone straight away, without first checking who actually holds the idea",
                "Re-teach the whole percentages unit in the hour, so that every learner hears the correct rules again",
                "Mark it in the inventory as a known misconception, then wait to see whether it comes up again next term",
              ],
              answer: 0,
              feedback: [
                "Correct: diagnose, address with a targeted move and re-check later with fresh items.",
                "Addressing without diagnosing may target the wrong learners or the wrong idea.",
                "Re-teaching everything ignores the specific idea and wastes time for those who don't hold it.",
                "Recording is useful, but the cycle also includes finding, addressing and re-checking.",
              ],
              explain: "The course's cycle runs from diagnosis to a targeted response to a delayed check, with the inventory recording each step.",
            },
            {
              type: "single",
              prompt: "Which pair of ideas from the course best explains why a clear explanation alone often fails to change a misconception?",
              options: [
                "Learners don't pay attention during explanations, and most explanations are too short to cover the idea properly",
                "Learners aren't dissatisfied with their idea (Posner et al., 1982), and some ideas may sit in the wrong category (Chi et al., 1994)",
                "Misconceptions are random rather than systematic, and teachers' explanations are almost always unclear",
                "Learners forget most explanations within days, and old ideas come back only because the new ones have faded",
              ],
              answer: 1,
              feedback: [
                "Attention matters, but attentive learners keep misconceptions after clear explanations too.",
                "Correct: without dissatisfaction, the new idea is filed alongside the old one, and on Chi and colleagues' account category errors survive single corrections.",
                "Misconceptions are systematic, not random, and clear explanations still often fail.",
                "Forgetting plays a part, but learners can remember the new idea and still use the old one, because it works for them.",
              ],
              explain: "The conditions for conceptual change and the idea of ontological categories are two frameworks that suggest why intelligibility alone is not enough.",
            },
          ],
          takeaways: [
            "Misconception diagnosis is a cycle: understand, find, analyse, address and re-check, recorded in an inventory.",
            "Each stage has specific tools, and each tool's evidence base and limits are worth remembering.",
            "Revise by retrieving, spaced over several weeks, and apply the cycle to your own topic.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "multi",
            prompt: "Which fields make a misconception inventory entry usable by a colleague? Select all that apply.",
            options: [
              "The outcome of responses tried, including a delayed re-check",
              "A general note such as \"students find this hard\", with the class and date it was observed",
              "The misconception stated precisely in learners' words",
              "A detection signal, such as the specific answer that indicates the idea",
              "The name of the learner who first showed the misconception",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: outcomes show what works over time.",
              "A vague note describes difficulty, not a misconception, and can't guide diagnosis.",
              "Correct: precision lets others recognise the same idea.",
              "Correct: a specific signal makes detection repeatable.",
              "A learner's name adds nothing a colleague can use and raises privacy concerns. Describe the idea, not the person.",
            ],
            explain: "Useful entries are precise, detectable and connected to outcomes.",
          },
          {
            type: "single",
            prompt: "What did Roediger and Karpicke (2006) find that is relevant to checking whether teaching has worked?",
            options: [
              "Immediate tests always predict long-term learning accurately, so delayed tests add little to the picture",
              "Rereading is the best way to learn, so learners should restudy rather than test themselves",
              "Restudying did better on an immediate test, but recall practice did better after two days and a week",
              "Delayed tests are unreliable, because learners forget at different rates, so the scores mostly reflect noise",
            ],
            answer: 2,
            feedback: [
              "The study shows the opposite: immediate tests can mislead.",
              "Rereading did better only on the immediate test.",
              "Correct: the immediate test pointed the wrong way, which is why delayed checks matter.",
              "The delayed tests were the ones that revealed the more durable learning.",
            ],
            explain: "Immediate performance can mislead. Delayed checks give a truer picture of lasting learning.",
          },
          {
            type: "scenario",
            scenario: "A teacher re-checks a misconception three weeks after teaching. She uses the exact practice questions from the lesson and begins by saying, \"Remember our lesson on forces? Let's see what you remember.\"",
            prompt: "What are the two main weaknesses of this re-check?",
            options: [
              "Three weeks is too long a delay, and the practice questions are too easy to give a fair test",
              "It is too short to be reliable, and it has no multiple-choice questions to diagnose specific wrong ideas",
              "It reuses practice items, answerable from memory, and cues the lesson, which favours the classroom idea",
              "There are no real weaknesses, because three weeks is a sensible delay for a re-check",
            ],
            answer: 2,
            feedback: [
              "Three weeks is a reasonable delay; difficulty isn't the main problem.",
              "Length and format are not the main issues here.",
              "Correct: fresh items and a plain, uncued question give a better test of what learners use by default.",
              "Reused items and cueing both weaken the evidence.",
            ],
            explain: "Use fresh parallel items and avoid cueing the lesson, so the re-check shows what learners think without prompting.",
          },
          {
            type: "single",
            prompt: "Which is the best example of a more distant transfer item (a new physical context) for a misconception taught with ice melting on metal and plastic trays?",
            options: [
              "What is the definition of conduction, and which materials are good conductors?",
              "Which ice cube melts first, on the metal tray or the plastic tray, if both start frozen?",
              "Why does a metal park bench feel colder than a wooden one on a winter morning?",
              "Which melts an ice cube faster, a metal plate or a plastic plate at room temperature?",
            ],
            answer: 2,
            feedback: [
              "A definition can be recalled without applying the idea.",
              "This repeats the taught situation.",
              "Correct: it uses the same idea, energy transfer at different rates, in a new physical context. It stays in the same domain, so it is more distant rather than far transfer.",
              "Plates instead of trays change only the surface, so this is near transfer at most.",
            ],
            explain: "Transfer items keep the idea and change the context, such as the physical setting.",
          },
          {
            type: "order",
            prompt: "Put the stages of the diagnostic cycle in order.",
            items: [
              "Identify likely misconceptions in the topic",
              "Find them with diagnostic items",
              "Analyse the responses",
              "Address them with a targeted intervention",
              "Re-check after a delay and in new contexts",
            ],
            explain: "The cycle moves from knowing what to look for, to finding and analysing it, to addressing it and checking that change lasts. The inventory records each stage.",
          },
          {
            type: "fill",
            prompt: "A new item that tests the same idea as an earlier one, with different numbers or surface details, is called a ____ item.",
            accept: ["parallel", "parallel item", "isomorphic", "isomorphic item"],
            explain: "Parallel items let you re-check an idea without learners simply remembering earlier answers.",
          },
        ],
      },
    },
  ],
  project: {
    title: "A diagnostic assessment and follow-up intervention for one topic",
    brief: `In this capstone you run the whole diagnostic cycle for one topic you teach, train or know well. You will research likely misconceptions, write a short diagnostic assessment, use it with real learners or volunteers, analyse the results, design a targeted intervention, and check after a delay whether the change lasted.

Choose a topic narrow enough to diagnose in 8 to 12 items: for example, comparing decimals, the causes of the seasons, variables and assignment, or a specific policy that new staff often misunderstand. You need ordinary resources only: a document or spreadsheet, the learners you already work with, and, if you like, the \`tallyMisconceptions\` function from Module 3.

**If you have no learners of your own,** recruit three or more willing adult volunteers, such as friends, family or colleagues, and run documented think-alouds with your items instead. Explain what you are doing, ask for their consent, keep the session short and stop if anyone is uncomfortable.

**Privacy and ethics.** Collect no names or personal details: use codes such as L1, L2. If you work in a school or organisation, follow its policies on assessment and data. Nothing here should feel like a high-stakes test: tell participants that the purpose is to improve teaching.

Your finished project has five parts:

1. **A starter inventory** of at least five candidate misconceptions for the topic.
2. **A diagnostic assessment** of 8 to 12 items with a misconception key and confidence ratings, plus separate re-check and transfer items held back for later.
3. **A response record and analysis** showing counts by misconception, confidence patterns and your chosen target.
4. **An intervention**, such as a refutation text, a predict-observe-explain task, contrasting cases or a bridging analogy, with an immediate check.
5. **A delayed re-check report** comparing before, immediately after and later, with an honest discussion of what the evidence can and cannot show.

The Academy can't see your work, so you check each milestone yourself against its checks and the rubric.`,
    requirements: [
      "A starter inventory lists at least five candidate misconceptions, each stated in learners' words with a likely source (experience, language, prior instruction or overgeneralisation) and where the idea was found (research, colleagues or your own learners)",
      "The diagnostic assessment has 8 to 12 items; every distractor is mapped to a named misconception in a written key, at least two items are two-tier, every item has a confidence rating, and the items have been checked for clues such as unequal option length",
      "The assessment is given to at least six learners, or used in documented think-alouds with at least three consenting volunteers using neutral probes, and every response is recorded under an anonymous code",
      "The analysis reports counts and shares for each misconception, separates confident from unsure errors, and justifies the choice of one target misconception by frequency, stakes or both",
      "The intervention targets the chosen misconception with a refutation text (all four parts), a predict-observe-explain task (written predictions first), or contrasting cases or a bridging analogy (with the mapping made explicit and the reason the accepted idea works), followed by an immediate check using items not in the original assessment",
      "A delayed re-check at least two weeks later uses fresh parallel items and at least one transfer item, none reused from the assessment or intervention, and the report compares before, immediate and delayed results and discusses at least two limits of the evidence",
    ],
    milestones: [
      {
        id: "research-and-inventory",
        title: "Research likely misconceptions and draft the inventory",
        description: "Choose the topic and learners. Gather candidate misconceptions from research and professional sources, colleagues and your own experience, then draft at least five inventory entries with sources and planned detection signals. This takes about 60 minutes.",
        checks: [
          "The topic and target learners are stated in one or two sentences",
          "At least five candidate misconceptions are written in learners' own words",
          "Each entry names a likely source and where the idea was found",
          "Each entry has a planned detection signal: the answer or explanation that would reveal it",
        ],
      },
      {
        id: "write-diagnostic-items",
        title: "Write the diagnostic items, key and held-back checks",
        description: "Write 8 to 12 diagnostic items with misconception-mapped distractors, at least two of them two-tier, and add a confidence scale. Write the answer key. Then write, and set aside, parallel re-check items and at least one transfer item for the delayed check. Ask one colleague or volunteer to read the items for clues and ambiguity, and revise. This takes about 90 minutes.",
        checks: [
          "There are 8 to 12 items, each targeting one idea",
          "The key maps every distractor to a named misconception, and each misconception appears in at least one item",
          "At least two items have a reasoning tier, and every item has a confidence rating",
          "Options are similar in length and form, and an expert would accept only one answer",
          "Re-check and transfer items exist, differ from every assessment item, and are stored separately",
        ],
      },
      {
        id: "administer",
        title: "Administer the assessment or run think-alouds",
        description: "Give the assessment to at least six learners as a low-stakes task, or run think-alouds with at least three consenting volunteers using a warm-up, the items and neutral probes. Record answers, confidence ratings and, for think-alouds, close notes of what each person said. This takes about 60 minutes.",
        checks: [
          "Every participant is recorded under an anonymous code",
          "Every answer and confidence rating is recorded",
          "For think-alouds, notes include participants' exact words at key moments, and no teaching happened during the session",
        ],
      },
      {
        id: "analyse-responses",
        title: "Analyse the responses and choose a target",
        description: "Tally responses by misconception using your key, by hand or with code. Calculate shares, separate confident from unsure errors, and look for the same misconception across items. Update the inventory's evidence field. Choose one target misconception and justify the choice. This takes about 60 minutes.",
        checks: [
          "A table shows counts and shares for each misconception",
          "Confident and unsure errors are reported separately",
          "At least one misconception is supported by evidence from more than one item, or the report says that none was",
          "The target misconception is chosen with a stated reason: frequency, stakes or both",
        ],
      },
      {
        id: "intervene-and-check",
        title: "Design and run a targeted intervention",
        description: "Write a refutation text, a predict-observe-explain task, a set of contrasting cases or a bridging analogy aimed at the target misconception, using learners' own words for the wrong idea. Use it with the learners or volunteers, then give an immediate check with two or three items that were not in the original assessment. Record the results. This takes about 70 minutes.",
        checks: [
          "A refutation text has all four parts, a POE task collects written predictions before the observation, or contrasting cases or a bridging analogy make the mapping explicit and say why the accepted idea works",
          "The intervention explains why the accepted idea is better, not only that the old one is wrong",
          "The immediate check uses new items mapped to the same misconception key",
          "Immediate results are recorded per participant",
        ],
      },
      {
        id: "delayed-recheck-and-report",
        title: "Run the delayed re-check and write the report",
        description: "At least two weeks later, without mentioning the earlier session, give the held-back parallel items and transfer item. Compare before, immediate and delayed results for the target misconception. Update the inventory's outcome field, and write a short report that interprets the results and discusses the limits of the evidence. This takes about 60 minutes.",
        checks: [
          "The re-check happened at least two weeks after the intervention and did not cue the earlier session",
          "No re-check or transfer item was used earlier in the project",
          "A table compares before, immediate and delayed results for the target misconception",
          "The report discusses at least two limits, such as small numbers, no comparison group or self-reported confidence",
          "The inventory is updated with evidence and outcome",
        ],
      },
    ],
    testCases: [
      {
        name: "Every distractor is interpretable",
        steps: "Pick any three items at random. For each wrong option, look it up in the key.",
        expected: "Every wrong option maps to exactly one named misconception that also appears in the inventory.",
      },
      {
        name: "Re-check items are genuinely fresh",
        steps: "Compare every delayed re-check and transfer item with every item used in the assessment, intervention and immediate check.",
        expected: "No item is repeated, but each re-check item targets the same misconception, with a mapped distractor.",
      },
      {
        name: "The analysis can be reproduced",
        steps: "Give your raw response record and key to someone else, and ask them to tally responses by misconception.",
        expected: "Their counts match the counts in your analysis table.",
      },
      {
        name: "The report is honest about evidence",
        steps: "Read the report's conclusion and compare it with the before, immediate and delayed figures.",
        expected: "The conclusion matches the figures, including any relapse, and does not claim that the intervention alone caused the change.",
      },
      {
        name: "The intervention has every part its method needs",
        steps: "Give someone else your intervention and the parts for your method. Refutation text: misconception stated, refuted, accepted view explained, why it is better. POE: written prediction, observation, explanation. Contrasting cases or bridging analogy: the cases, the mapping between them, why the accepted idea works. Ask them to mark where each part is.",
        expected: "They find every part without your help, and can say in one sentence why the accepted idea is better than the misconception.",
      },
    ],
    rubric: [
      {
        criterion: "Misconception research and inventory",
        levels: {
          excellent: "Five or more precise misconceptions in learners' words, each with a plausible source, a clear detection signal and a note of where it was found; the inventory is updated with real evidence and outcomes.",
          proficient: "Five misconceptions with sources and detection signals; some are stated a little generally, or updates are incomplete.",
          developing: "Fewer than five entries, or entries describe topics or difficulties (\"weak on X\") rather than specific wrong ideas.",
        },
      },
      {
        criterion: "Diagnostic item quality",
        levels: {
          excellent: "8 to 12 clue-free items, each targeting one idea, with every distractor mapped; two-tier items and confidence ratings are used well; held-back items are genuinely parallel.",
          proficient: "Items are mostly well mapped and fair, with minor clues or one or two distractors that map loosely.",
          developing: "Several distractors are unmapped or implausible, items test more than one idea, or confidence ratings are missing.",
        },
      },
      {
        criterion: "Data collection and ethics",
        levels: {
          excellent: "Responses from at least six learners, or three well-documented think-alouds, collected anonymously and low-stakes, with neutral probes and no mid-session teaching.",
          proficient: "Adequate data, anonymously collected, with minor lapses such as an occasional leading prompt.",
          developing: "Too few participants, identifiable data, or teaching during think-alouds that contaminates the evidence.",
        },
      },
      {
        criterion: "Analysis and choice of target",
        levels: {
          excellent: "Counts and shares by misconception, confidence patterns and cross-item evidence are all reported accurately; the target is justified by both frequency and stakes.",
          proficient: "Counts by misconception are accurate and the target is justified, but confidence or cross-item evidence is thin.",
          developing: "Counts are by option only, contain errors, or the target is chosen without a stated reason.",
        },
      },
      {
        criterion: "Intervention design",
        levels: {
          excellent: "The intervention targets the chosen misconception in learners' words, follows the full structure of the chosen method (refutation text, POE task, contrasting cases or bridging analogy), explains why the accepted idea is better and anticipates explaining-away.",
          proficient: "The intervention is targeted and mostly complete, with one weaker part, such as a thin explanation of why the new idea is better.",
          developing: "The intervention is generic re-teaching, or it states the right answer without addressing the misconception.",
        },
      },
      {
        criterion: "Checking that change lasts",
        levels: {
          excellent: "An uncued delayed re-check of at least two weeks with fresh parallel and transfer items; results are compared honestly across three time points, with at least two limits discussed.",
          proficient: "A delayed re-check with fresh items and a fair comparison, but limited transfer evidence or discussion of limits.",
          developing: "No delay, reused items, or conclusions that go beyond the evidence.",
        },
      },
    ],
    estimatedMinutes: 400,
    stretch: [
      "Run a second, different intervention for another misconception with part of the group, and compare the delayed results, noting why the comparison is still only suggestive.",
      "Turn your items into a reusable hinge-question bank for the topic and share it, with your inventory, with a colleague who teaches it.",
      "Interview two learners whose delayed answers relapsed, using neutral probes, and add what you learn to the inventory.",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A young child learning English says \"I goed to the park\", \"she runned\" and \"we eated\" over several days, and explains, \"You add -ed when it already happened.\"",
        prompt: "What is the best description of this error?",
        options: [
          "A misconception from overgeneralisation: a valid rule applied beyond its range",
          "A knowledge gap: the child has not yet learned how to talk about past events",
          "A series of slips caused by tiredness, which the child would correct if asked to repeat",
          "Random errors with no pattern, typical of a child's early speech",
        ],
        answer: 0,
        feedback: [
          "Correct: the child applies a real rule consistently and can explain it; the fault is in the rule's boundary.",
          "The child clearly knows how to talk about the past; they are applying a rule.",
          "The errors are consistent across days and come with a reason, so they are not slips.",
          "The errors follow one rule exactly.",
        ],
        explain: "Overgeneralisation produces consistent, explainable errors, which is the signature of a misconception rather than a slip or gap.",
      },
      {
        type: "single",
        prompt: "A learner understands a teacher's explanation that Earth spins on its axis and can restate it, but says it can't be true because she would feel the ground moving. Which of Posner et al.'s (1982) conditions is most clearly missing?",
        options: ["Plausibility", "Fruitfulness", "None; conceptual change is complete", "Intelligibility"],
        answer: 0,
        feedback: [
          "Correct: she understands the idea but finds it unbelievable alongside her everyday experience.",
          "Fruitfulness may also be weak, but the main barrier is that the idea doesn't seem believable to her.",
          "She rejects the idea, so change has not happened.",
          "She can restate it, so it is intelligible to her.",
        ],
        explain: "Intelligible means understood; plausible means believable alongside other things the learner accepts. Here the second condition fails.",
      },
      {
        type: "single",
        prompt: "An apprentice says that a bulb \"uses up\" some of the current, so less comes back to the battery. What is the best account of this idea?",
        options: [
          "The apprentice lacks any knowledge of circuits and is simply guessing at how a bulb gives light",
          "The apprentice pictures current leaving both ends of the battery and meeting at the bulb",
          "Current is confused with energy: the charge is not used up, but the bulb does transfer energy",
          "The apprentice has made a slip of the tongue that they would correct if asked again",
        ],
        answer: 2,
        feedback: [
          "The apprentice knows a good deal about circuits; the problem is mixing up current and energy.",
          "That would be a different wrong idea. This apprentice says current goes round the circuit and that less of it comes back.",
          "Correct: the current is the same either side of the bulb; what the bulb transfers to its surroundings is energy.",
          "The idea is consistent and common, which is not the pattern of a slip.",
        ],
        explain: "Current is the same all round a simple series circuit. Saying it is used up usually reflects confusing it with energy, so a good follow-up probes both ideas.",
      },
      {
        type: "scenario",
        scenario: "A teacher is about to move from explaining equivalent fractions to independent practice. She wants one hinge question.",
        prompt: "Which plan best fits a hinge question?",
        options: [
          "Ask one confident pupil to explain the idea aloud, so the rest of the class hears a good model answer",
          "Set a ten-question quiz on equivalent fractions, then mark it carefully after the lesson to plan the next one",
          "One item with options mapped to fraction errors, answered by every pupil at once, with a decision rule set in advance",
          "Ask \"Does everyone understand?\" and look around the room for nods before moving on to the practice",
        ],
        answer: 2,
        feedback: [
          "One pupil's answer tells you nothing about the rest of the class.",
          "Marking after the lesson is too late to change what happens at the pivot point.",
          "Correct: quick, diagnostic, whole-class and tied to a planned decision.",
          "Nods are not evidence of understanding, and they reveal no specific misconceptions.",
        ],
        explain: "A hinge question is a quick diagnostic item at a pivot point, seen for every learner, with a decision rule written beforehand.",
      },
      {
        type: "multi",
        prompt: "You are reviewing a colleague's diagnostic item. Which features are strengths? Select all that apply.",
        options: [
          "The correct option is the only one with a careful qualification, so it reads as the most precise answer",
          "The distractors were taken from learners' wrong answers on an open version of the question",
          "A \"don't know yet\" option is included, and learners are told the item is not graded",
          "The answer key records which misconception each wrong option represents",
          "The distractors are made obviously wrong so the item is quick to mark",
        ],
        answers: [1, 2, 3],
        feedback: [
          "This is a clue: learners can pick the qualified option without understanding.",
          "Correct: real wrong answers make the most plausible, informative distractors.",
          "Correct: it separates guesses from held ideas, and low stakes reduce misuse.",
          "Correct: a key makes the answers interpretable.",
          "Obviously wrong options attract nobody, so they tell you nothing about what learners believe.",
        ],
        explain: "Mapped, realistic, clue-free options, plus a way to separate guesses from beliefs, make an item diagnostic.",
      },
      {
        type: "scenario",
        scenario: "After a two-tier item on photosynthesis, 8 learners chose \"the wood comes mainly from the soil\" and rated themselves \"certain\". Another 6 chose the same option but rated themselves \"guessing\".",
        prompt: "What is the most sensible interpretation?",
        options: [
          "Confidence ratings are meaningless self-reports, so ignore them and treat all 14 wrong answers in the same way",
          "The certain group probably holds the soil misconception, while the guessing group may have a gap needing a different response",
          "The guessing group is the bigger concern, because unsure learners are more likely to hold the misconception",
          "All 14 hold the same misconception equally firmly, since they all chose exactly the same wrong option",
        ],
        answer: 1,
        feedback: [
          "Ratings are imperfect self-reports, but still useful when combined with other evidence.",
          "Correct: confident errors suggest a held idea; unsure errors suggest a gap or guess.",
          "Uncertain learners need teaching, but confident errors are the clearer sign of a misconception.",
          "Confidence ratings suggest the two groups differ, so treating them the same loses information.",
        ],
        explain: "Correctness plus confidence gives four patterns; confidently wrong is the clearest sign of a misconception.",
      },
      {
        type: "fill",
        prompt: "A key maps options A and C to misconception X and option D to misconception Y. Of 30 learners, 13 chose the correct option B, 5 chose A, 4 chose C and 8 chose D. The number of learners whose answers point to misconception X is ____.",
        accept: ["9", "nine"],
        explain: "Responses A (5) and C (4) both map to X, so 5 + 4 = 9. Misconception Y, from D alone, accounts for 8. Grouping by misconception rather than by option is the core of distractor analysis.",
      },
      {
        type: "scenario",
        scenario: "In a think-aloud, a learner solving a ratio problem says, \"I'll just add 4 to both numbers, because they need to go up the same.\"",
        prompt: "Which interviewer response keeps the evidence clean?",
        options: [
          "\"Remember, with ratios we multiply both numbers by the same amount.\"",
          "\"Are you sure adding is right for ratios? Think about what you did in class.\"",
          "\"Good thinking, that's a sensible way to start. Carry on.\"",
          "Stay quiet, or say \"Keep talking\", and note the exact words",
        ],
        answer: 3,
        feedback: [
          "This teaches during the session and destroys the evidence.",
          "This signals that adding is wrong and changes what the learner does next.",
          "Praise signals approval and can reinforce the strategy you are trying to observe.",
          "Correct: in a think-aloud, minimal neutral prompts preserve the learner's own reasoning.",
        ],
        explain: "Record the learner's idea in their own words; teach after the session.",
      },
      {
        type: "single",
        prompt: "Under the smaller-from-larger subtraction bug, what answer would a learner give for 300 - 145?",
        options: ["155", "245", "145", "255"],
        answer: 1,
        feedback: [
          "155 is the correct answer, which the bug does not produce.",
          "Correct: |0 - 5| = 5, |0 - 4| = 4 and 3 - 1 = 2, giving 245.",
          "This repeats the bottom number and doesn't follow the bug.",
          "Check the tens column: the bug gives |0 - 4| = 4, not 5.",
        ],
        explain: "Predicting a bug's exact wrong answers lets you test a diagnosis with fresh items (Brown & Burton, 1978).",
      },
      {
        type: "scenario",
        scenario: "A diagnostic quiz shows that most staff believe \"if an email shows the company logo, it must be genuine\". When asked, most did not realise anyone thought differently. You have ten minutes of written material to address it.",
        prompt: "Which approach best fits?",
        options: [
          "A list of past phishing emails, without comment, so staff can learn to spot the warning signs themselves",
          "A clear, plain explanation of how to check sender addresses and links, without mentioning logos",
          "A firm reminder that phishing is serious and that every staff member is responsible for stopping it",
          "A refutation text: state the belief, say it is wrong, explain that logos are easy to copy, and say what to check instead",
        ],
        answer: 3,
        feedback: [
          "Without explanation, staff may not notice that the logos were copied.",
          "Staff could understand this and still trust logos, because nothing says their idea is in question.",
          "A general warning doesn't address the specific belief.",
          "Correct: naming and refuting the belief makes staff compare it with the better idea.",
        ],
        explain: "Refutation texts are generally effective at promoting conceptual change (Tippett, 2010), partly because they put the learner's own idea in question.",
      },
      {
        type: "order",
        prompt: "Put the stages of a predict-observe-explain task in order.",
        items: [
          "Learners write a specific prediction and a reason",
          "Learners observe what actually happens",
          "Learners try to explain any difference between prediction and observation",
          "The accepted explanation is built together and applied to a new case",
        ],
        explain: "The written prediction must come first so that the observation tests the learner's own idea; the explanation and a new case then build a better idea.",
      },
      {
        type: "single",
        prompt: "A team's inventory records a misconception's prevalence: before teaching 10 of 30 learners, immediately after 2 of 30, three weeks later with fresh items 7 of 30. What is the most reasonable conclusion?",
        options: [
          "The misconception has grown since the lesson, so the intervention has done more harm than good",
          "The intervention worked, because the immediate result was so good that the delayed result can be set aside",
          "The delayed check must be faulty, because a real result would agree with the immediate one",
          "Immediate success overstated lasting change; the idea has returned for many and needs more spaced work",
        ],
        answer: 3,
        feedback: [
          "7 of 30 is lower than 10 of 30, so there is no evidence of harm.",
          "Immediate success is exactly what the delayed check shows to be misleading here.",
          "Delayed checks are expected to be lower; that is why they are informative.",
          "Correct: the delayed result is closer to the starting point than the immediate one, which suggests relapse.",
        ],
        explain: "Immediate performance can overstate lasting learning (Roediger & Karpicke, 2006). Delayed checks with fresh items give a truer picture.",
      },
      {
        type: "scenario",
        scenario: `A student predicts that this program prints 7:

\`let x = 5; console.log(x); x = 7;\``,
        prompt: "Which misconception does this prediction most likely reveal?",
        options: [
          "A slip in reading the code: the student glanced at the first line and misread the 5 as a 7",
          "That order doesn't matter, so the print shows the final value, as a spreadsheet would",
          "That variables can hold only numbers, which is why the program gives x the values 5 and then 7",
          "That console.log changes the value of x, so x no longer holds 5 once the print has run",
        ],
        answer: 1,
        feedback: [
          "The prediction fits a coherent model, so a slip is not the best explanation.",
          "Correct: the program prints 5, because the print runs before x changes.",
          "The prediction doesn't involve the type of value.",
          "The student expects the print to show 7, not to change x.",
        ],
        explain: "Tracing items where order changes the output reveal the spreadsheet model of programs.",
      },
      {
        type: "single",
        prompt: "Which item would best detect the misconception that \"multiplication always makes bigger\"?",
        options: [
          "\"What is 40 x 7? Show each step of how you worked it out.\"",
          "\"Without calculating, is 40 x 0.7 more or less than 40?\"",
          "\"What is 7 x 40, and is the answer bigger than 40?\"",
          "\"Without calculating, is 40 x 2 more or less than 40?\"",
        ],
        answer: 1,
        feedback: [
          "Multiplying by 7 does make bigger, so this can't detect the misconception.",
          "Correct: the misconception predicts \"more\", but the answer is less (28).",
          "Multiplying 40 by 7 does make it bigger, so the misconception gives the right answer here too.",
          "The misconception gives the right answer here.",
        ],
        explain: "A diagnostic item must be one the misconception gets wrong: a multiplier between 0 and 1.",
      },
      {
        type: "short",
        prompt: "You taught a group that \"a heavier object does not fall faster when air resistance is small\" using two balls of the same size. Describe how you would check, three weeks later, whether the change has lasted, including at least one transfer item.",
        modelAnswer: "Three weeks later, without mentioning the lesson, I would give fresh parallel items, for example two bottles of the same shape, one full of water and one empty, dropped from a table, with distractors mapped to \"heavier falls faster\" and \"lighter falls faster\", plus confidence ratings. I would add a transfer item in a different context, such as asking whether a large and a small stone dropped together from a bridge would land at about the same time, and why. I would compare the share choosing the misconception before, immediately after and at the delayed check, and avoid reusing any lesson items.",
        keyPoints: [
          "The re-check is delayed and does not cue the lesson",
          "Items are fresh and parallel, not reused from teaching",
          "Distractors stay mapped to the same misconception",
          "At least one transfer item uses a different context",
          "Results are compared across before, immediate and delayed checks",
        ],
      },
    ],
  },
};
