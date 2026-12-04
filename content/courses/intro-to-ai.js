export default {
  id: "intro-to-ai",
  version: 1,
  status: "published",
  title: "Introduction to Artificial Intelligence",
  subtitle: "How AI systems learn, where they fail, and how to judge them",
  summary:
    "An accurate, hands-on introduction to AI: how machines learn from data, how neural networks and language models work, how to measure a model honestly, and where AI goes wrong.",
  description: `Artificial intelligence is now part of email, search, banking, healthcare and the tools people use at work. Most explanations of it are either too vague to be useful or too mathematical to follow. This course sits in between: it explains how AI systems actually work, using small concrete examples you can check by hand or run in your browser.

You will start with what AI is and is not, and how today's systems differ from the science-fiction kind. You will then see how machine learning turns examples into behaviour, train a tiny neural network live, and learn to evaluate a model with the measures professionals use, including the traps that make a "99% accurate" system useless. The final module covers generative AI and large language models, and the limits that matter in practice: hallucination, bias, privacy and the need for human oversight.

The capstone asks you to analyse a real AI use case the way a careful practitioner would: what data it needs, how success is measured, what can go wrong, and who stays responsible.`,
  school: "ai",
  level: "beginner",
  audience:
    "Curious beginners, students and professionals who want an accurate, practical understanding of how AI works and how to judge AI claims.",
  updated: "2026-12",
  tags: [
    "artificial intelligence",
    "machine learning",
    "neural networks",
    "model evaluation",
    "precision and recall",
    "generative ai",
    "large language models",
    "ai ethics",
  ],
  skills: [
    "Explain the difference between narrow AI, general AI, rule-based systems and learned systems",
    "Describe how supervised, unsupervised and reinforcement learning work",
    "Explain how a neural network learns by reducing its error",
    "Evaluate a classifier with a test set, a confusion matrix, precision and recall",
    "Reason about base rates and imbalanced data",
    "Explain how large language models generate text and why they hallucinate",
    "Identify bias, privacy and automation risks and plan human oversight",
  ],
  objectives: [
    "Separate realistic descriptions of AI from hype, using the distinction between narrow and general AI",
    "Explain how a learned model is built from data, features and labels, and why it can overfit",
    "Describe what a neural network computes and how gradient descent improves it",
    "Choose and calculate suitable evaluation measures for a classifier, taking base rates into account",
    "Explain at an overview level how large language models are trained and how they produce text",
    "Analyse a real AI use case for data needs, success metrics, risks and human oversight",
  ],
  prerequisites: {
    courses: [],
    knowledge: [
      "Comfortable with basic arithmetic, fractions and percentages",
      "No programming experience required; the short code exercises come with hints and worked examples",
    ],
  },
  resources: [
    { title: "Machine Learning Crash Course (Google for Developers)", url: "https://developers.google.com/machine-learning/crash-course", note: "Free, well-maintained course that goes deeper into the same ideas" },
    { title: "AI Risk Management Framework (NIST)", url: "https://www.nist.gov/itl/ai-risk-management-framework", note: "The US National Institute of Standards and Technology's framework for managing AI risks" },
    { title: "OECD AI Principles (OECD.AI)", url: "https://oecd.ai/en/ai-principles", note: "Internationally agreed principles for trustworthy AI" },
    { title: "Model evaluation (scikit-learn documentation)", url: "https://scikit-learn.org/stable/modules/model_evaluation.html", note: "Reference for accuracy, precision, recall and related measures" },
    { title: "Artificial intelligence (Wikipedia)", url: "https://en.wikipedia.org/wiki/Artificial_intelligence", note: "Broad overview with links to history and subfields" },
  ],
  glossary: [
    { term: "Artificial intelligence (AI)", definition: "The field of building computer systems that perform tasks we would normally say need human intelligence, such as recognising speech or translating text." },
    { term: "Narrow AI", definition: "An AI system built for a specific task or family of tasks. Every AI system in use today is narrow." },
    { term: "Artificial general intelligence (AGI)", definition: "A hypothetical system that could learn and perform the full range of intellectual tasks a person can. It does not exist." },
    { term: "Machine learning", definition: "Building systems whose behaviour comes from patterns fitted to example data rather than from hand-written rules." },
    { term: "Model", definition: "The learned function that turns inputs into outputs, defined by its parameters." },
    { term: "Parameter", definition: "A number inside a model, such as a weight, that is adjusted during training." },
    { term: "Feature", definition: "One measurable input to a model, such as the number of links in an email." },
    { term: "Label", definition: "The correct answer attached to a training example, such as \"spam\" or \"not spam\"." },
    { term: "Training", definition: "The process of adjusting a model's parameters so its outputs fit the training examples." },
    { term: "Inference", definition: "Using a trained model to produce outputs for new inputs, without changing its parameters." },
    { term: "Overfitting", definition: "When a model fits its training data so closely, including its noise, that it performs worse on new data." },
    { term: "Generalisation", definition: "A model's ability to perform well on new data it was not trained on." },
    { term: "Neural network", definition: "A model made of layers of simple units (neurons), each computing a weighted sum of inputs followed by an activation function." },
    { term: "Gradient descent", definition: "A training method that repeatedly nudges each parameter in the direction that reduces the error." },
    { term: "Test set", definition: "Examples held back from training and used only to estimate how the model performs on new data." },
    { term: "Confusion matrix", definition: "A table counting true positives, false positives, false negatives and true negatives." },
    { term: "Precision", definition: "Of the cases the model flagged as positive, the fraction that really were positive: TP / (TP + FP)." },
    { term: "Recall", definition: "Of the cases that really were positive, the fraction the model found: TP / (TP + FN)." },
    { term: "Base rate", definition: "How common the positive class is in the population being tested." },
    { term: "Large language model (LLM)", definition: "A neural network trained on very large amounts of text to predict the next token, used to generate text." },
    { term: "Token", definition: "A piece of text, often a word or part of a word, that a language model reads and produces." },
    { term: "Hallucination", definition: "Fluent, confident model output that is false or unsupported." },
    { term: "Automation bias", definition: "The tendency of people to over-trust suggestions from an automated system." },
  ],
  modules: [
    {
      id: "what-ai-is",
      title: "What AI is, and what it isn't",
      summary: "A usable definition of AI, the difference between narrow and general AI, rule-based versus learned systems, and how the field got here.",
      lessons: [
        {
          id: "defining-ai",
          title: "What counts as artificial intelligence",
          objectives: [
            "Give a working definition of artificial intelligence",
            "Distinguish narrow AI from artificial general intelligence",
            "Ask three questions that cut through vague AI claims",
          ],
          body: `"Artificial intelligence" is used for everything from a phone's photo search to science-fiction robots. Before you can judge any AI claim, you need a definition that you can actually use.

## A working definition

**Artificial intelligence (AI)** is the field of building computer systems that perform tasks we would normally say need human intelligence: recognising speech, spotting objects in photos, translating text, recommending what to watch, playing games or writing a paragraph. An **AI system** is one specific program that does such a task.

Notice that the definition is about *tasks*, not *minds*. A system that transcribes speech accurately is doing a task that needs intelligence when a person does it. That tells you nothing about whether the system understands, wants or experiences anything.

The boundary also moves over time. Once a technique becomes ordinary, people often stop calling it AI. Route-finding in a map app and optical character recognition (turning a scanned page into editable text) were once research problems. Today most people call them features. This drift is sometimes called the *AI effect*. The practical lesson is to skip the argument about whether something is "really AI" and ask what it does, how it was built and how well it works.

## Narrow AI and general AI

Every AI system in use today is **narrow AI**, sometimes called *weak AI*. It is built for a specific task or a family of related tasks. A chess engine can beat world champions but cannot tell you whether a photo contains a cat. A spam filter can sort your email but cannot drive a car.

**Artificial general intelligence (AGI)** describes a hypothetical system that could learn and perform the full range of intellectual tasks a person can, and carry what it learns in one area into another without being rebuilt. AGI does not exist. Researchers disagree about how to define it precisely, and about whether, when and how it might be built.

Large language models, the systems behind chat assistants, blur the picture a little. One model can write, summarise, translate and answer questions on many topics, which is far broader than a spam filter. But such models still fail in ways a person would not: they state false facts confidently and stumble on problems unlike those in their training data. Being broad across text tasks is not the same as being generally intelligent.

:::warning Misconception: "AI understands things the way people do"
Today's systems find statistical patterns in data and produce outputs that fit those patterns. An image model can label thousands of dog photos correctly and still label a dog-shaped cloud "dog". Accurate or fluent output is evidence that the system learned a useful pattern. It is not evidence of human-like understanding.
:::

## Where you already meet AI

- **Spam and fraud filters** classify messages or card payments as normal or suspicious.
- **Recommendation systems** rank videos, songs or products by how likely you are to engage with them.
- **Speech recognition** turns audio into text for captions and voice assistants.
- **Photo search** finds "beach" photos in your library even though you never tagged them.
- **Chat assistants** generate text in response to a prompt.

Each of these is narrow in a specific way. It was built, trained and tested for one kind of input and one kind of output, and it can fail badly outside that range. A speech recogniser trained mostly on one accent may struggle with another. A fraud model trained on last year's payments may miss a new scam.

## Three questions for any AI claim

When a product is described as "AI-powered", ask:

1. **What exact task does it do?** "Flags card payments for a human to review" is a task. "Fights fraud" is a slogan.
2. **How did it get its behaviour?** From hand-written rules, from learning on examples, or both? The next lesson covers the difference.
3. **How do we know it works?** What was it tested on, how often is it wrong, and what kinds of mistakes does it make? Module 4 teaches you how to answer this.

:::example Applying the questions
A school is offered "an AI that detects cheating in essays". Task: it gives each essay a score, and essays above a cut-off are flagged. Behaviour: it was trained on essays labelled by the vendor. Evidence: the vendor reports one overall accuracy figure, but not how many honest students get flagged. That missing number is exactly what the school needs before trusting it.
:::`,
          keyTerms: [
            { term: "Artificial intelligence (AI)", definition: "The field of building computer systems that perform tasks we would normally say need human intelligence." },
            { term: "Narrow AI", definition: "A system built for a specific task or family of tasks; all current AI is narrow." },
            { term: "Artificial general intelligence (AGI)", definition: "A hypothetical system able to learn any intellectual task a person can. It does not exist." },
          ],
          exercise: {
            type: "classify",
            title: "Narrow or general?",
            prompt: "Sort each description: is it a narrow AI system of the kind that exists today, or artificial general intelligence, which remains hypothetical?",
            categories: ["Narrow AI (exists today)", "General AI (hypothetical)"],
            items: [
              { text: "A model that turns spoken words into written captions", category: "Narrow AI (exists today)" },
              { text: "A system that recommends films based on what you watched before", category: "Narrow AI (exists today)" },
              { text: "A chess engine that beats grandmasters", category: "Narrow AI (exists today)" },
              { text: "A model that flags unusual card payments for review", category: "Narrow AI (exists today)" },
              { text: "A system that can learn any job a person can, from nursing to plumbing, without being redesigned", category: "General AI (hypothetical)" },
              { text: "A machine that carries lessons from cooking into running a business as flexibly as a person", category: "General AI (hypothetical)" },
            ],
            explain:
              "Each existing system is built and tested for one kind of task. General AI would learn and transfer skills across any intellectual task, and nobody has built such a system.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A company advertises a diagnostic tool that \"thinks like an experienced doctor\". It analyses chest X-rays and outputs a probability that pneumonia is present.",
              prompt: "Which description is most accurate?",
              options: [
                "It is narrow AI: it performs one specific task on one kind of input",
                "It is general AI, because medicine requires general intelligence",
                "It is not AI at all, because it only outputs a number",
                "It understands medicine, because its outputs often match doctors' diagnoses",
              ],
              answer: 0,
              feedback: [
                "Correct: it reads one type of image and estimates one condition. That is a narrow task, however impressive.",
                "The field it works in does not make it general. It cannot do the many other things a doctor does.",
                "Producing a probability for an X-ray is exactly the kind of task AI systems perform.",
                "Matching outputs shows it learned a useful pattern, not that it understands medicine as a doctor does.",
              ],
              explain: "Judge a system by the task it actually performs. A single-task medical image model is narrow AI.",
            },
            {
              type: "single",
              prompt: "Why do people sometimes stop calling a technology \"AI\" once it becomes common?",
              options: [
                "The label tends to follow unsolved problems; solved ones get called ordinary features",
                "The technology is replaced by hand-written rules once it is common",
                "Regulators require the label to be removed after a few years",
                "Common technologies stop using data",
              ],
              answer: 0,
              feedback: [
                "Correct: this drift is sometimes called the AI effect.",
                "The technique usually stays the same; only what people call it changes.",
                "There is no general rule like this. The shift is in everyday usage.",
                "Many everyday features, such as photo search, still learn from data.",
              ],
              explain: "The boundary of \"AI\" moves as techniques become routine, so ask what a system does rather than whether it deserves the label.",
            },
          ],
          takeaways: [
            "AI is defined by tasks that need intelligence when people do them, not by having a mind.",
            "All AI in use today is narrow; general AI is hypothetical and its definition is disputed.",
            "For any AI claim, ask what exact task it does, how it got its behaviour and how we know it works.",
          ],
          resources: [
            { title: "Artificial general intelligence (Wikipedia)", url: "https://en.wikipedia.org/wiki/Artificial_general_intelligence", note: "Overview of definitions and debates" },
          ],
        },
        {
          id: "rules-vs-learning",
          title: "Rule-based systems and learned systems",
          objectives: [
            "Explain how rule-based and learned systems get their behaviour",
            "Compare their strengths and failure modes",
            "Describe learning as choosing parameters that fit examples",
          ],
          body: `There are two broad ways to give a computer intelligent-seeming behaviour. You can write the rules yourself, or you can give it examples and let an algorithm find the rules. Most of modern AI is the second kind, but the first is far from obsolete.

## Rule-based systems

In a **rule-based system**, a person writes explicit instructions. Here is a hand-written spam filter:

\`\`\`python
def is_spam(email):
    text = email.lower()
    if "free money" in text:
        return True
    if text.count("http") >= 3:   # three or more links
        return True
    return False
\`\`\`

Rule-based systems have real strengths. Every decision can be traced to a line you can read. They need no training data. They behave exactly the same way every time, which matters when the rule is a legal or safety requirement.

Their weakness is that every case must be anticipated. A spammer who writes "fr3e m0ney" slips straight through. Each fix adds another rule, rules start to conflict, and the list becomes hard to maintain. Some tasks are almost impossible to write rules for at all. Try writing rules that recognise your friend's face in any photo, at any angle, in any light.

## Learned systems

In a **learned system**, you supply examples where the right answer is known, such as emails already marked "spam" or "not spam". A learning algorithm then adjusts the system's internal numbers, its **parameters**, until its outputs match the examples as closely as possible. The resulting function is called a **model**. Building systems this way is called **machine learning**.

Here is learning in its simplest possible form. Suppose the filter flags an email as spam when it has at least *t* links, and you need to choose *t*. Rather than guessing, you can try every value of *t* on emails you have already labelled and keep the one that gets the most of them right. That is exactly what you will build in the exercise below.

Real models have thousands to billions of parameters instead of one, and they use smarter search methods than trying every value (Module 3 shows how). The principle is the same: **choose parameters so the model fits the examples**. Nobody types the final rule. It is fitted to data.

## Comparing the two

| | Rule-based | Learned |
|---|---|---|
| Behaviour comes from | Rules a person writes | Parameters fitted to example data |
| Needs labelled data | No | Yes, often a lot |
| Handles fuzzy patterns (faces, speech) | Poorly | Well, if the data covers them |
| Explaining a decision | Point to the rule | Often hard |
| Typical failure | Cases nobody anticipated | Cases unlike the training data, or patterns copied from flawed data |

:::warning Misconception: "Learned systems are objective because they learn from data"
A learned system copies whatever patterns are in its data, including mistakes and unfairness. If past loan decisions treated some neighbourhoods unfairly, a model trained to imitate those decisions will tend to do the same, while appearing neutral. Data is a record of the past, not a neutral truth.
:::

## Choosing between them

Use rules when the logic is known, stable and must be guaranteed. For example, "users must be 18 or older" or "VAT is calculated at the published rate". Use learning when the pattern is real but too complex or fuzzy to write down, and when you have good examples. Many production systems combine both: a learned model scores how risky a payment looks, and fixed rules enforce hard limits, such as always blocking payments to a sanctioned account, whatever the score.

The history of AI, in the next lesson, swings between these two approaches before landing where we are today.`,
          keyTerms: [
            { term: "Rule-based system", definition: "A system whose behaviour comes from explicit rules written by people." },
            { term: "Machine learning", definition: "Building systems whose behaviour comes from parameters fitted to example data." },
            { term: "Parameter", definition: "A number inside a model that is adjusted during learning." },
            { term: "Model", definition: "The learned function that maps inputs to outputs." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Learn a spam threshold from examples",
            prompt: `Each example is \`(number_of_links, is_spam)\`. The filter flags an email as spam when \`links >= threshold\`.

1. Complete \`accuracy_at(threshold, examples)\` so it returns the **fraction** of examples (a number between 0 and 1) where the filter's decision matches the label.
2. Complete \`learn_threshold(examples)\` so it tries every whole-number threshold from \`0\` up to and including the largest link count plus 1, and returns the one with the highest accuracy. If several thresholds tie, return the **smallest**.

This is learning in miniature: the threshold is chosen by the data, not typed in by you.`,
            starter: `examples = [
    (0, False), (1, False), (2, False), (1, False), (3, True), (5, True),
    (4, True), (3, True), (6, True), (0, False), (4, False),
]

def accuracy_at(threshold, examples):
    correct = 0
    # Count the examples where (links >= threshold) equals is_spam
    return correct

def learn_threshold(examples):
    best = 0
    # Try each candidate threshold and keep the most accurate one
    return best
`,
            solution: `examples = [
    (0, False), (1, False), (2, False), (1, False), (3, True), (5, True),
    (4, True), (3, True), (6, True), (0, False), (4, False),
]

def accuracy_at(threshold, examples):
    correct = 0
    for links, is_spam in examples:
        if (links >= threshold) == is_spam:
            correct += 1
    return correct / len(examples)

def learn_threshold(examples):
    largest = max(links for links, _ in examples)
    best = 0
    best_accuracy = -1
    for threshold in range(0, largest + 2):
        acc = accuracy_at(threshold, examples)
        if acc > best_accuracy:
            best = threshold
            best_accuracy = acc
    return best
`,
            tests: [
              { name: "threshold 0 flags everything: 5 of 11 correct", check: "abs(accuracy_at(0, examples) - 5/11) < 1e-9" },
              { name: "threshold 3 gets 10 of 11 correct", check: "abs(accuracy_at(3, examples) - 10/11) < 1e-9" },
              { name: "learns threshold 3 from the examples", check: "learn_threshold(examples) == 3" },
              { name: "returns the smallest threshold on a tie", check: "learn_threshold([(1, False), (9, True)]) == 2" },
              { name: "works on different data", check: "learn_threshold([(0, False), (5, True), (6, True), (7, True), (2, False)]) == 3" },
            ],
            hints: [
              "In accuracy_at, loop with `for links, is_spam in examples:` and compare `(links >= threshold) == is_spam`.",
              "Return `correct / len(examples)` so the answer is a fraction, not a count.",
              "In learn_threshold, use `range(0, largest + 2)` and only replace the best when the new accuracy is strictly greater; that keeps the smallest threshold on ties.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A tax app must apply a published rule: income above a fixed amount is taxed at a higher rate. A developer proposes training a model on past tax returns to learn when to apply the higher rate.",
              prompt: "What is the best response?",
              options: [
                "Write the rule directly: it is known, stable and must be applied exactly",
                "Train the model, because learned systems are more accurate than rules",
                "Train the model, because it removes human bias from tax calculation",
                "Use neither; tax rules are too complex for computers",
              ],
              answer: 0,
              feedback: [
                "Correct: when the logic is known and must be guaranteed, a hand-written rule is simpler, exact and auditable.",
                "A model would only approximate a rule you could write exactly, and it could be wrong near the boundary.",
                "A model trained on past returns would copy any mistakes in them. It adds risk here rather than removing it.",
                "Computers apply published tax rules routinely; this one is a simple comparison.",
              ],
              explain: "Learning is for patterns you cannot write down. A known, exact rule should be written as a rule.",
            },
          ],
          takeaways: [
            "Rule-based systems follow instructions people write; learned systems fit parameters to example data.",
            "Rules are transparent and exact but brittle; learned systems handle fuzzy patterns but inherit their data's flaws.",
            "Many real systems combine a learned model with hard rules for requirements that must always hold.",
          ],
        },
        {
          id: "short-history",
          title: "A short history of AI",
          objectives: [
            "Place the major turning points of AI in order",
            "Explain why progress came in waves rather than a steady line",
            "Name the three ingredients behind the recent surge: data, compute and algorithms",
          ],
          body: `AI did not begin with chat assistants. The field is more than seventy years old, and its history explains a lot about today's hype and today's caution.

## The beginnings

In 1950 the mathematician Alan Turing published a paper called "Computing Machinery and Intelligence". It asked whether machines could think, and proposed replacing that vague question with a test: could a machine hold a text conversation that an interrogator could not tell apart from a person's? This became known as the *Turing test*.

In 1956 a summer workshop at Dartmouth College in the United States brought researchers together under a new name, *artificial intelligence*, a term John McCarthy used in the proposal for the workshop. Early programs proved logic theorems and played checkers. Optimism ran high.

## Rules, neurons and winters

Two traditions developed side by side.

- **Symbolic AI** tried to capture intelligence in explicit rules and logic. Its biggest commercial success was the **expert system**: a large set of if-then rules written with the help of human specialists. MYCIN, developed at Stanford in the 1970s, recommended treatments for bacterial infections. In the 1980s, companies built many expert systems for tasks such as configuring computer orders.
- **Connectionist AI** tried to learn from data using networks of simple units loosely inspired by neurons. Frank Rosenblatt's *perceptron* in 1958 was an early example. In 1969 Marvin Minsky and Seymour Papert's book *Perceptrons* showed that a single layer of such units cannot learn some simple patterns, and interest in the approach faded for years.

Both traditions over-promised. Expert systems proved expensive to build and maintain, and brittle outside the cases their rules covered. When results fell short of predictions, funding and interest dropped sharply. These periods, in the 1970s and again in the late 1980s and early 1990s, are called **AI winters**.

## Learning wins out

Several things changed the balance towards learning from data:

- In 1986 David Rumelhart, Geoffrey Hinton and Ronald Williams published an influential paper popularising **backpropagation**, a way to train networks with several layers. Module 3 explains the idea behind it.
- Computers became fast enough to search huge numbers of possibilities. In 1997 IBM's Deep Blue defeated the world chess champion Garry Kasparov in a match.
- The internet produced vast amounts of digital text and images, and graphics processors (GPUs) made the heavy arithmetic of neural networks much faster.

In 2012 a deep neural network now known as AlexNet won the ImageNet image-recognition competition by a wide margin, trained on GPUs. That result started the current era of **deep learning**: neural networks with many layers. In 2016 DeepMind's AlphaGo, which combined neural networks with search, and learned first from records of human games and then from self-play, beat the top professional Lee Sedol at the board game Go. In 2017 researchers at Google introduced the **Transformer**, a network design that underlies today's large language models. In November 2022 OpenAI released ChatGPT, which brought those models to a mass audience.

:::key The three ingredients
The recent surge came from three things arriving together: **data** (huge digital collections), **compute** (fast, parallel hardware) and **algorithms** (better network designs and training methods). Remove any one and progress slows. That is a useful lens for judging predictions about what comes next.
:::

## What history teaches

:::warning Misconception: "AI progress is a smooth, steady climb"
The field has moved in waves of excitement and disappointment. Ideas dismissed in one decade, such as neural networks, returned decades later when data and hardware caught up. Confident predictions, optimistic or pessimistic, have often been wrong.
:::

Two habits follow from this. First, separate what a system demonstrably does today from what its makers predict it will do. Second, notice that the old trade-off has not gone away. Rule-based approaches are still used where exactness and auditability matter, while learned approaches dominate perception and language. Modern products often combine the two.`,
          keyTerms: [
            { term: "Expert system", definition: "A rule-based program that encodes specialists' knowledge as many if-then rules." },
            { term: "AI winter", definition: "A period of sharply reduced funding and interest in AI after expectations went unmet." },
            { term: "Deep learning", definition: "Machine learning with neural networks that have many layers." },
          ],
          exercise: {
            type: "order",
            title: "Put the milestones in order",
            prompt: "Arrange these events from earliest to most recent.",
            items: [
              "Alan Turing publishes \"Computing Machinery and Intelligence\"",
              "The Dartmouth workshop gives the field the name \"artificial intelligence\"",
              "The perceptron, an early learning network, is introduced",
              "Deep Blue defeats world chess champion Garry Kasparov",
              "AlexNet wins the ImageNet competition, launching the deep learning era",
              "Researchers introduce the Transformer network design",
              "ChatGPT brings large language models to a mass audience",
            ],
            explain:
              "1950 (Turing), 1956 (Dartmouth), 1958 (perceptron), 1997 (Deep Blue), 2012 (AlexNet), 2017 (Transformer), 2022 (ChatGPT). Note the long gap before learning-based methods took over.",
          },
          check: [
            {
              type: "single",
              prompt: "Which combination best explains why deep learning took off in the 2010s rather than in the 1980s?",
              options: [
                "Much more digital data and much faster parallel hardware became available, alongside improved methods",
                "Neural networks were invented in the 2010s",
                "Rule-based systems were banned",
                "Researchers discovered that AI no longer needed data",
              ],
              answer: 0,
              feedback: [
                "Correct: data, compute and algorithms arrived together.",
                "Neural networks date back to at least the 1950s; the perceptron was introduced in 1958.",
                "Rule-based systems were never banned and are still used today.",
                "Deep learning needs more data, not less.",
              ],
              explain: "Ideas from earlier decades became practical once data and hardware caught up.",
            },
          ],
          takeaways: [
            "AI dates back to the 1950s and has moved in waves of optimism and disappointment called AI winters.",
            "Symbolic (rule-based) and connectionist (learning) approaches competed; learning now dominates perception and language.",
            "The recent surge depended on data, compute and algorithms arriving together.",
          ],
          resources: [
            { title: "History of artificial intelligence (Wikipedia)", url: "https://en.wikipedia.org/wiki/History_of_artificial_intelligence", note: "Detailed timeline with sources" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A news article says a new AI model \"can do anything a human can\" because it passed several professional exams that are written in text.",
            prompt: "Which response is best supported by this module?",
            options: [
              "Passing text exams shows strong performance on those tasks, not general intelligence across all human abilities",
              "Passing exams proves the model is artificial general intelligence",
              "The exams must have been easy, because AI cannot pass exams",
              "The model must understand the subjects as a person does",
            ],
            answer: 0,
            feedback: [
              "Correct: success on a specific set of text tasks is narrow evidence, however impressive.",
              "AGI would mean learning and transferring skills across the full range of human intellectual tasks. Exam scores cannot show that.",
              "Models have scored well on many written tests. Dismissing the result is as unsupported as overclaiming it.",
              "Good answers show a useful pattern was learned. They do not show human-like understanding.",
            ],
            explain: "Judge claims by the tasks actually demonstrated, and keep task performance separate from general intelligence.",
          },
          {
            type: "multi",
            prompt: "Which are genuine strengths of a rule-based system compared with a learned one? Select all that apply.",
            options: [
              "Each decision can be traced to a rule a person can read",
              "It needs no labelled training data",
              "It handles cases nobody anticipated",
              "It is easier to guarantee an exact legal requirement",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: rules are transparent.",
              "Yes: a person writes the rules, so no training examples are needed.",
              "No: unanticipated cases are exactly where rule-based systems break.",
              "Yes: a known requirement written as a rule is applied exactly every time.",
            ],
            explain: "Rules are transparent, data-free and exact, but brittle when reality goes beyond what their authors anticipated.",
          },
          {
            type: "fill",
            prompt: "Every AI system in use today is ____ AI: built for a specific task or family of tasks.",
            accept: ["narrow", "weak"],
            explain: "Narrow (or weak) AI is designed for particular tasks. General AI remains hypothetical.",
          },
          {
            type: "single",
            prompt: "A bank trains a model to approve loans by imitating ten years of past decisions made by its staff. What is the main risk this module highlights?",
            options: [
              "The model will reproduce any unfairness or mistakes in those past decisions",
              "The model will refuse to make decisions without written rules",
              "Ten years of data is too little for any model to learn from",
              "The model will be unable to process numbers",
            ],
            answer: 0,
            feedback: [
              "Correct: a learned system copies the patterns in its data, including unfair ones.",
              "Learned systems don't need written rules; that is the point of learning from examples.",
              "The amount of data isn't the issue raised here; its quality and history are.",
              "Processing numbers is what models do best.",
            ],
            explain: "Learning from historical decisions means learning historical patterns, good and bad.",
          },
          {
            type: "order",
            prompt: "Put these approaches in the order in which they became dominant in AI.",
            items: [
              "Early logic and game-playing programs after the Dartmouth workshop",
              "Expert systems built from many hand-written if-then rules",
              "Deep neural networks trained on large datasets with GPUs",
              "Large language models based on the Transformer design",
            ],
            explain: "Symbolic programs came first, expert systems peaked in the 1980s, deep learning took off after 2012, and Transformer-based language models followed from 2017.",
          },
          {
            type: "short",
            prompt: "A vendor says their product is \"powered by AI\". Write the three questions you would ask, and say briefly why each matters.",
            modelAnswer:
              "What exact task does it do? Vague claims can't be tested, but a specific task can. How did it get its behaviour, from rules or from training data? That tells you how it might fail: unanticipated cases for rules, flawed or unrepresentative data for learned models. How do we know it works? You need test results and the kinds of mistakes it makes, not just a headline accuracy figure.",
            keyPoints: [
              "Ask for the specific task, because only a specific task can be tested",
              "Ask whether behaviour comes from rules or learned data, because that predicts its failure modes",
              "Ask for evidence: what it was tested on and what mistakes it makes",
            ],
          },
        ],
      },
    },
    {
      id: "how-machines-learn",
      title: "How machine learning works",
      summary: "Data, features and labels; the main kinds of learning; training versus inference; and why a model that memorises fails on new data.",
      lessons: [
        {
          id: "data-features-labels",
          title: "Data, features, labels and predictions",
          objectives: [
            "Identify the examples, features and labels in a dataset",
            "Distinguish classification from regression",
            "Explain the difference between training and inference",
          ],
          body: `A machine learning project starts with a question you want answered for new cases, and a pile of past cases where the answer is already known. Take a delivery company that wants to know, each morning, which parcels are likely to arrive late, so it can warn customers early.

## Examples, features and labels

The company has records of thousands of past deliveries. A few rows look like this:

| Distance (km) | Stops on route | Raining | Dispatched after 2 pm | Arrived late? |
|---|---|---|---|---|
| 12 | 18 | No | No | No |
| 45 | 31 | Yes | Yes | Yes |
| 30 | 22 | Yes | No | No |
| 52 | 35 | No | Yes | Yes |

Each row is one **example**: one past delivery. Each of the first four columns is a **feature**: a measurable property the model can use as input. The last column is the **label**: the correct answer the model should learn to predict. A collection of examples like this is a **dataset**.

When the label is a category, such as late or on time, spam or not spam, the task is **classification**. When the label is a number, such as delivery time in minutes or the sale price of a house, the task is **regression**. Many ideas in this course apply to both.

## Training and inference

A model's life has two separate phases.

**Training** is when the model learns. A learning algorithm looks at the labelled examples and adjusts the model's parameters so that its predictions match the labels as closely as possible. Training can take seconds for a small model or weeks of computing time for a very large one.

**Inference** is when the trained model is used. Tomorrow morning, the company feeds in the features of each new parcel: its distance, its number of stops, whether rain is forecast and its dispatch time. The model outputs a prediction. During inference the parameters do not change, and the label does not exist yet. If you already knew whether the parcel would be late, you would not need a model.

\`\`\`python
# Training: learn parameters from labelled past deliveries
model = train(past_features, past_labels)

# Inference: predict for new deliveries; no labels exist yet
prediction = model.predict([[38, 27, True, False]])
\`\`\`

This sketch uses made-up function names to show the shape of the process. Real machine learning libraries follow the same two-step pattern.

:::warning Misconception: "A model learns every time you use it"
Most deployed models are fixed after training. Using a spam filter or a chat assistant does not, by itself, change its parameters. Some products collect usage data and later use it to *retrain* a new version, but that is a separate step that people choose to run. If a system seems to "remember" something within one conversation, that comes from the information passed in with your request, not from new training.
:::

## Choosing good features

Features must be available **at the moment you need a prediction**. "Actual arrival time" would predict lateness perfectly, but you only know it after the parcel arrives, so it is useless as an input. Including information like this by mistake is called **leakage**, and it makes a model look far better in testing than it will be in real use. Module 4 returns to this.

Features should also plausibly relate to the label. Distance, stops and weather all affect delivery time. The driver's favourite colour almost certainly does not, and adding unrelated features gives the model more chances to find coincidences.

## Data quality decides the ceiling

A model can only learn patterns that are present in its data. If some late deliveries were wrongly recorded as on time, the model learns from wrong answers. If the data covers only summer months, the model has never seen snow. If one region had far fewer records, predictions there will be weaker. The common summary is *garbage in, garbage out*: no algorithm can recover information the data does not contain.

That is why practitioners often spend more time collecting, checking and cleaning data than choosing algorithms.`,
          keyTerms: [
            { term: "Example", definition: "One record in a dataset, such as one past delivery." },
            { term: "Feature", definition: "A measurable input property, such as distance in kilometres." },
            { term: "Label", definition: "The known correct answer for an example, which the model learns to predict." },
            { term: "Classification", definition: "Predicting a category, such as late or on time." },
            { term: "Regression", definition: "Predicting a number, such as delivery time in minutes." },
            { term: "Inference", definition: "Using a trained model on new inputs; its parameters do not change." },
          ],
          exercise: {
            type: "match",
            title: "Match the terms to the delivery example",
            prompt: "Match each machine learning term with what it means in the late-delivery project.",
            pairs: [
              ["Example", "One past delivery: a single row in the table"],
              ["Feature", "The distance of the route in kilometres"],
              ["Label", "Whether that delivery actually arrived late"],
              ["Training", "Adjusting the model's parameters using thousands of past deliveries"],
              ["Inference", "Predicting whether tomorrow's parcel will be late"],
              ["Leakage", "Using the actual arrival time as an input"],
            ],
            explain:
              "Examples are rows, features are the inputs, the label is the answer to learn. Training fits parameters to labelled data; inference applies the fixed model to new cases. Leakage is using information you won't have when you need the prediction.",
          },
          check: [
            {
              type: "single",
              prompt: "A model predicts the price, in pounds, that a used car will sell for. What kind of task is this?",
              options: ["Regression", "Classification", "Unsupervised clustering", "Inference-free learning"],
              answer: 0,
              feedback: [
                "Correct: the label is a number, so this is regression.",
                "Classification predicts categories, not continuous amounts.",
                "The model learns from cars with known prices, so it uses labels; clustering does not.",
                "This isn't a real category. Every useful model is eventually used for inference.",
              ],
              explain: "Predicting a number is regression; predicting a category is classification.",
            },
            {
              type: "scenario",
              scenario: "While building a model to predict whether a hospital patient will be readmitted within 30 days, a team includes the feature \"number of follow-up appointments attended in the 30 days after discharge\". Test accuracy is excellent.",
              prompt: "What is the problem?",
              options: [
                "The feature isn't known at discharge, when the prediction is needed, so the test result is misleading",
                "Hospital data cannot be used for machine learning",
                "Excellent test accuracy always means overfitting",
                "There is no problem; more features always help",
              ],
              answer: 0,
              feedback: [
                "Correct: that is leakage. The feature describes the future the model is meant to predict.",
                "Hospital data is used in machine learning, with privacy safeguards. The issue is this feature's timing.",
                "High accuracy can be genuine. Here it is suspicious because of what the feature contains.",
                "Features that aren't available at prediction time make results look better than real use will be.",
              ],
              explain: "Only use features you will actually have at the moment of prediction; otherwise you have leakage.",
            },
          ],
          takeaways: [
            "A dataset is made of examples; features are the inputs and the label is the answer to learn.",
            "Training adjusts parameters using labelled data; inference uses the fixed model on new cases.",
            "Features must be available at prediction time, and data quality sets the ceiling on what a model can learn.",
          ],
        },
        {
          id: "kinds-of-learning",
          title: "Supervised, unsupervised and reinforcement learning",
          objectives: [
            "Describe supervised, unsupervised and reinforcement learning",
            "Match a problem to the kind of learning that suits it",
            "Explain why a reward can be optimised in unintended ways",
          ],
          body: `Machine learning methods are usually grouped by what kind of feedback the learner gets. The three classic groups are supervised, unsupervised and reinforcement learning.

## Supervised learning: learning from answers

In **supervised learning**, every training example comes with a label, the correct answer. The model learns a mapping from features to labels. The late-delivery model from the previous lesson is supervised, and so are spam filters, house-price estimators and most medical image classifiers.

Supervised learning is the most widely used kind because it is easy to measure: you can compare predictions with known answers. Its main cost is the labels. Someone has to mark thousands of emails as spam, or radiologists have to annotate thousands of scans. Labels can be expensive, slow to collect and sometimes wrong.

## Unsupervised learning: finding structure

In **unsupervised learning**, the examples have no labels. The algorithm looks for structure in the features alone. Two common uses:

- **Clustering** groups similar examples together. A shop might cluster customers by what and when they buy, and discover a group of weekend bulk buyers it hadn't defined in advance.
- **Anomaly detection** flags examples that are unlike the rest, such as unusual network traffic, without needing labelled examples of every possible attack.

:::warning Misconception: "Unsupervised learning discovers the true categories"
Clusters depend entirely on which features you give the algorithm and how you measure similarity. Cluster the same customers by age and you get different groups than if you cluster them by spending. The algorithm finds *a* grouping. People must decide whether it means anything and what to call it.
:::

## Reinforcement learning: learning from rewards

In **reinforcement learning**, an *agent* takes actions in an *environment* and receives a *reward* signal telling it how well it is doing. Nobody tells it the right action for each situation. It learns by trial and error which actions lead to more reward over time.

Reinforcement learning suits problems that are sequences of decisions: playing games, controlling robots, or managing a system step by step. AlphaGo, mentioned in the history lesson, first learned from records of human games and then improved with reinforcement learning by playing many games against itself.

There is a catch. The agent optimises the reward you *wrote*, not the goal you *meant*. Imagine, as a hypothetical, a cleaning robot rewarded for "seeing no mess" through its camera. Pointing the camera at the ceiling earns full reward with no cleaning at all. Researchers call this behaviour **reward hacking** or *specification gaming*, and well-documented real examples exist in games and simulations. Designing rewards that capture what you actually want is hard.

## A fourth idea: self-supervised learning

Large language models are trained mostly with **self-supervised learning**, where the labels come from the data itself. Take the sentence "The cat sat on the mat". Hide the last word and the training example becomes: given "The cat sat on the", predict "mat". Every sentence in a huge text collection provides examples like this for free, with no human labelling. That is a large part of why such models can be trained on so much text. Module 5 builds on this.

## Choosing the kind of learning

| You have… | You want… | Kind of learning |
|---|---|---|
| Examples with known answers | To predict the answer for new cases | Supervised |
| Examples without answers | To find groups or unusual cases | Unsupervised |
| An environment you can act in, and a measure of success | A strategy for a sequence of decisions | Reinforcement |
| Lots of raw data where part can predict another part | General-purpose patterns, such as language | Self-supervised |

Real systems often mix these. A chat assistant is usually pretrained with self-supervised learning, then refined with supervised examples of good answers and with reinforcement learning from human ratings.`,
          keyTerms: [
            { term: "Supervised learning", definition: "Learning from examples that include the correct answer (the label)." },
            { term: "Unsupervised learning", definition: "Finding structure, such as clusters or anomalies, in examples without labels." },
            { term: "Reinforcement learning", definition: "An agent learning which actions earn the most reward through trial and error." },
            { term: "Self-supervised learning", definition: "Learning where the labels are taken from the data itself, such as predicting a hidden next word." },
            { term: "Reward hacking", definition: "An agent maximising its reward in a way that defeats the designer's real intention." },
          ],
          exercise: {
            type: "classify",
            title: "Which kind of learning?",
            prompt: "Sort each project by the kind of learning it mainly relies on.",
            categories: ["Supervised", "Unsupervised", "Reinforcement"],
            items: [
              { text: "Estimating house prices from past sales with known prices", category: "Supervised" },
              { text: "Detecting pneumonia in X-rays that radiologists have labelled", category: "Supervised" },
              { text: "Grouping customers by purchase behaviour with no predefined groups", category: "Unsupervised" },
              { text: "Flagging unusual network traffic without labelled examples of attacks", category: "Unsupervised" },
              { text: "A program learning a video game by trying moves and receiving points", category: "Reinforcement" },
              { text: "A robot arm learning to grasp objects, rewarded each time it succeeds", category: "Reinforcement" },
            ],
            explain:
              "Known answers mean supervised. No answers, looking for structure, means unsupervised. Actions plus a reward signal means reinforcement.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A video platform trains a recommendation agent with reinforcement learning. Its reward is total minutes watched. After deployment, it starts favouring ever more extreme videos, because they keep people watching longer.",
              prompt: "What does this illustrate?",
              options: [
                "The agent optimised the reward as written, which did not fully capture what the designers wanted",
                "Reinforcement learning cannot be used for recommendations",
                "The agent became self-aware and chose extreme content",
                "Unsupervised learning would have avoided the problem automatically",
              ],
              answer: 0,
              feedback: [
                "Correct: watch time was a stand-in for \"good recommendations\", and the agent found a way to raise it that the designers didn't intend.",
                "It can be used; the lesson is that the reward must be designed carefully.",
                "The agent is maximising a number. No awareness or intention is involved.",
                "Unsupervised learning solves a different problem and has no built-in sense of what's harmful.",
              ],
              explain: "An agent maximises exactly the reward it is given. A reward that only partly captures the real goal invites unwanted behaviour.",
            },
          ],
          takeaways: [
            "Supervised learning uses labelled answers; unsupervised learning finds structure without them; reinforcement learning learns from rewards.",
            "Clusters reflect the features chosen, and rewards can be optimised in unintended ways.",
            "Large language models rely mainly on self-supervised learning, where the text supplies its own labels.",
          ],
          resources: [
            { title: "Reinforcement learning (Wikipedia)", url: "https://en.wikipedia.org/wiki/Reinforcement_learning", note: "Overview of agents, environments and rewards" },
          ],
        },
        {
          id: "generalisation-and-overfitting",
          title: "Generalisation and overfitting",
          objectives: [
            "Explain why performance on training data is not evidence of real-world performance",
            "Recognise overfitting and underfitting",
            "Implement a nearest-neighbour classifier and measure it on held-out data",
          ],
          body: `The only reason to train a model is to use it on cases it has never seen. A model's ability to perform well on new data is called **generalisation**, and it is the thing you actually care about.

## The student who memorised the answers

Imagine two students preparing for an exam using last year's paper. One memorises every answer. The other works out why each answer is right. On last year's paper both score 100%. On this year's paper, with new questions, only the second student does well.

Models can behave like the first student. **Overfitting** happens when a model fits its training data so closely that it captures accidental quirks and noise rather than the underlying pattern. It scores brilliantly on training data and worse on anything new. **Underfitting** is the opposite problem: the model is too simple to capture even the real pattern, so it does poorly everywhere.

## A model that memorises: nearest neighbour

The **nearest-neighbour classifier** is one of the simplest learned models, and it shows overfitting clearly. Training consists of storing the examples. To classify a new point, it finds the closest stored example and copies its label.

Suppose each fruit is described by two features, width and height in centimetres:

\`\`\`python
train = [
    ((7.0, 7.0), "apple"), ((7.5, 7.2), "apple"), ((6.8, 6.5), "apple"),
    ((6.0, 10.0), "pear"), ((6.5, 11.0), "pear"), ((5.8, 9.5), "pear"),
]
\`\`\`

A new fruit measuring 7.1 by 7.4 cm is closest to the apple at (7.0, 7.0), so the model predicts "apple". Closeness is measured with ordinary straight-line distance. For points *a* and *b* it is the square root of (difference in widths)² + (difference in heights)², which is Pythagoras' theorem.

Now test the model **on its own training data**. Every training point's nearest neighbour is itself, at distance zero, so the model gets every single one right: 100% accuracy. That number tells you nothing about new fruit. The model has simply memorised.

Test it instead on fruit it has never seen, and the picture changes. An unusually tall apple measuring 6.6 by 8.4 cm sits closer to the pear at (5.8, 9.5) than to any stored apple, so it is misclassified. On new data, the accuracy drops. In the exercise you will build this classifier and see both numbers.

:::warning Misconception: "100% accuracy on the training data means the model is excellent"
Training accuracy measures how well a model fits data it has already seen. A model that memorises scores perfectly and may still generalise badly. The only trustworthy estimate of real-world performance comes from data the model never saw during training.
:::

## Recognising and reducing overfitting

The classic sign of overfitting is a **gap**: high accuracy on training data and clearly lower accuracy on held-out data. Underfitting shows up as poor accuracy on both.

Common ways to reduce overfitting:

- **More and more varied data**, so the real pattern outweighs the noise.
- **A simpler model**, or a constraint that discourages extreme parameter values, called *regularisation*.
- **Smoothing the decision.** For nearest neighbour, look at the *k* nearest examples and take a majority vote instead of trusting just one. A single mislabelled or unusual example then has less influence.
- **Stopping training earlier**, before the model starts fitting noise.

Each of these trades a little fit on the training data for better behaviour on new data. The goal is never to fit the training data perfectly. The goal is to capture the pattern that will still hold tomorrow.`,
          keyTerms: [
            { term: "Generalisation", definition: "Performing well on new data that was not used in training." },
            { term: "Overfitting", definition: "Fitting the training data, including its noise, so closely that performance on new data suffers." },
            { term: "Underfitting", definition: "Using a model too simple to capture the real pattern, so it performs poorly everywhere." },
            { term: "Nearest-neighbour classifier", definition: "A model that predicts the label of the closest stored training example." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Build a nearest-neighbour classifier",
            prompt: `Complete three functions:

1. \`distance(a, b)\` returns the straight-line distance between two points \`(x, y)\`: \`sqrt((x1 - x2)**2 + (y1 - y2)**2)\`.
2. \`predict(train, point)\` returns the label of the training example whose features are closest to \`point\`.
3. \`accuracy(train, examples)\` returns the fraction of \`(features, label)\` pairs in \`examples\` that \`predict\` gets right.

Then compare \`accuracy(train, train)\` with \`accuracy(train, test)\`. The tests check both.`,
            starter: `import math

train = [
    ((7.0, 7.0), "apple"), ((7.5, 7.2), "apple"), ((6.8, 6.5), "apple"),
    ((6.0, 10.0), "pear"), ((6.5, 11.0), "pear"), ((5.8, 9.5), "pear"),
]
test = [((7.2, 6.9), "apple"), ((6.1, 10.5), "pear"), ((6.6, 8.4), "apple")]

def distance(a, b):
    return 0

def predict(train, point):
    # Find the closest training example and return its label
    return None

def accuracy(train, examples):
    return 0

print("training accuracy:", accuracy(train, train))
print("test accuracy:", accuracy(train, test))
`,
            solution: `import math

train = [
    ((7.0, 7.0), "apple"), ((7.5, 7.2), "apple"), ((6.8, 6.5), "apple"),
    ((6.0, 10.0), "pear"), ((6.5, 11.0), "pear"), ((5.8, 9.5), "pear"),
]
test = [((7.2, 6.9), "apple"), ((6.1, 10.5), "pear"), ((6.6, 8.4), "apple")]

def distance(a, b):
    return math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2)

def predict(train, point):
    best_label = None
    best_distance = None
    for features, label in train:
        d = distance(features, point)
        if best_distance is None or d < best_distance:
            best_distance = d
            best_label = label
    return best_label

def accuracy(train, examples):
    correct = 0
    for features, label in examples:
        if predict(train, features) == label:
            correct += 1
    return correct / len(examples)

print("training accuracy:", accuracy(train, train))
print("test accuracy:", accuracy(train, test))
`,
            tests: [
              { name: "distance uses Pythagoras: (0,0) to (3,4) is 5", check: "abs(distance((0, 0), (3, 4)) - 5) < 1e-9" },
              { name: "a 7.1 x 7.4 cm fruit is classified as an apple", check: "predict(train, (7.1, 7.4)) == 'apple'" },
              { name: "a 6.2 x 9.9 cm fruit is classified as a pear", check: "predict(train, (6.2, 9.9)) == 'pear'" },
              { name: "training accuracy is a perfect 1.0 (memorisation)", check: "accuracy(train, train) == 1.0" },
              { name: "test accuracy is 2/3: the tall apple is misclassified", check: "abs(accuracy(train, test) - 2/3) < 1e-9" },
            ],
            hints: [
              "Use math.sqrt, and index points with a[0] and a[1].",
              "In predict, keep track of the smallest distance seen so far and the label that went with it.",
              "accuracy should divide the number of correct predictions by len(examples).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A model scores 99% on its training data and 71% on held-out test data. What is the most likely explanation?",
              options: [
                "Overfitting: it learned quirks of the training data that don't generalise",
                "Underfitting: the model is too simple",
                "The test data must contain errors, because training accuracy is high",
                "Nothing is wrong; training and test scores are never compared",
              ],
              answer: 0,
              feedback: [
                "Correct: a large gap between training and test performance is the classic sign of overfitting.",
                "An underfitting model would do poorly on the training data too.",
                "The test score is the honest estimate. High training accuracy is the less trustworthy number.",
                "Comparing them is exactly how you detect overfitting.",
              ],
              explain: "High training accuracy with much lower test accuracy signals overfitting.",
            },
          ],
          takeaways: [
            "Generalisation, performance on unseen data, is what matters.",
            "Overfitting shows as a gap between training and test performance; underfitting shows as poor performance on both.",
            "A nearest-neighbour model scores 100% on its own training data by memorising, which is why you must test on held-out data.",
          ],
          resources: [
            { title: "Overfitting (Wikipedia)", url: "https://en.wikipedia.org/wiki/Overfitting", note: "Definitions and examples" },
            { title: "k-nearest neighbors algorithm (Wikipedia)", url: "https://en.wikipedia.org/wiki/K-nearest_neighbors_algorithm", note: "The general form of the classifier you built" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A user tells a chat assistant their favourite colour. The next day, in a completely new conversation with no saved memory feature, the assistant doesn't know it. The user concludes the model is broken.",
            prompt: "What is the best explanation?",
            options: [
              "Using a model is inference: its parameters don't change during a conversation, so nothing was learned",
              "The model forgot because its memory is too small",
              "The model learned the colour but chose not to reveal it",
              "Models only learn from conversations on weekdays",
            ],
            answer: 0,
            feedback: [
              "Correct: conversations are inference. Information in one conversation only affects that conversation unless a separate memory or retraining step exists.",
              "There was nothing to forget: the parameters were never updated.",
              "Inference doesn't update parameters, so nothing was learned to hide.",
              "This is not a real rule. Training is a separate, deliberate process.",
            ],
            explain: "Inference uses fixed parameters. Learning only happens when someone runs training.",
          },
          {
            type: "single",
            prompt: "A team has two million customer records and no labels. They want to find groups of customers with similar habits. Which approach fits?",
            options: ["Unsupervised clustering", "Supervised classification", "Reinforcement learning", "Regression"],
            answer: 0,
            feedback: [
              "Correct: finding groups in unlabelled data is clustering.",
              "Supervised classification needs labels, which they don't have.",
              "There is no agent acting in an environment for a reward.",
              "Regression predicts a known numeric label.",
            ],
            explain: "No labels and a goal of finding structure point to unsupervised learning.",
          },
          {
            type: "multi",
            prompt: "Which of these are likely to reduce overfitting? Select all that apply.",
            options: [
              "Collecting more varied training data",
              "Using a simpler model",
              "Using the k nearest neighbours with a majority vote instead of just one",
              "Measuring accuracy on the training data instead of a test set",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: more varied data makes the real pattern stand out from noise.",
              "Yes: a simpler model has less capacity to memorise quirks.",
              "Yes: voting smooths out the influence of single unusual examples.",
              "No: this hides overfitting rather than reducing it.",
            ],
            explain: "More data, simpler models and smoothing all reduce overfitting. Measuring on training data only disguises it.",
          },
          {
            type: "fill",
            prompt: "Using a trained model to make predictions on new inputs, without changing its parameters, is called ____.",
            accept: ["inference", "model inference"],
            explain: "Training adjusts parameters; inference uses the fixed model.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This code is meant to estimate how well a model will do on new data. Click the line that makes the estimate misleading.",
            code: `def accuracy(model, examples):
    correct = 0
    for features, label in examples:
        if model(features) == label:
            correct += 1
    return correct / len(examples)

score = accuracy(model, training_examples)
print("Expected accuracy on new data:", score)`,
            answerLine: 8,
            fix: "score = accuracy(model, test_examples)",
            explain: "Accuracy on the training examples measures memorisation, not generalisation. Use held-out test examples.",
          },
          {
            type: "single",
            prompt: "Why can large language models be trained on far more text than would ever be practical to label by hand?",
            options: [
              "Self-supervised learning takes the labels from the text itself, such as the next word",
              "They are trained with reinforcement learning only, which needs no data",
              "They don't need training data",
              "Each sentence is labelled by a person, but very quickly",
            ],
            answer: 0,
            feedback: [
              "Correct: hiding the next word turns raw text into training examples with no human labelling.",
              "Reinforcement learning is sometimes used later, but the bulk of training is self-supervised on text.",
              "They need enormous amounts of training text.",
              "Hand-labelling at that scale would be impossible; that's the point.",
            ],
            explain: "Self-supervised learning creates labels from the data itself, which is what makes huge training sets practical.",
          },
        ],
      },
    },
    {
      id: "neural-networks",
      title: "Neural networks, intuitively",
      summary: "What an artificial neuron computes, how neurons stack into layers, and how gradient descent trains a network by repeatedly reducing its error.",
      lessons: [
        {
          id: "artificial-neurons",
          title: "Neurons, weights and activation",
          objectives: [
            "Calculate the output of an artificial neuron by hand",
            "Explain what weights, biases and activation functions do",
            "Explain why layers need a non-linear activation",
          ],
          body: `Neural networks power image recognition, speech recognition and language models. They sound mysterious, but the basic building block is a short piece of arithmetic you can do on paper.

## One artificial neuron

An **artificial neuron** takes several numbers as input and produces one number as output, in two steps:

1. **Weighted sum.** Multiply each input by its own **weight**, add the results, then add a **bias**.
2. **Activation.** Pass that sum through an **activation function**, which shapes the final output.

Here is a neuron with two inputs, worked through by hand:

| | Input | Weight | Input × weight |
|---|---|---|---|
| First input | 0.5 | 0.9 | 0.45 |
| Second input | 0.8 | −0.4 | −0.32 |
| Bias | | | 0.1 |
| **Weighted sum** | | | **0.23** |

The same calculation in Python, with a sigmoid activation:

\`\`\`python
import math

def neuron(inputs, weights, bias):
    z = sum(x * w for x, w in zip(inputs, weights)) + bias
    return 1 / (1 + math.exp(-z))   # sigmoid activation

print(round(neuron([0.5, 0.8], [0.9, -0.4], 0.1), 3))   # prints 0.557
\`\`\`

## What the numbers mean

- A **positive weight** means "more of this input pushes the output up". A **negative weight** pushes it down. The larger the weight's size, the more that input matters.
- The **bias** shifts the whole sum up or down. It sets how easily the neuron "switches on", whatever the inputs are.
- Weights and biases are the neuron's **parameters**. Nobody sets them by hand. Training finds them, as the next lesson shows.

## Activation functions

The activation function decides how the weighted sum becomes the output. Three common choices:

- **Step:** output 1 if the sum is above zero, otherwise 0. The 1958 perceptron worked like this.
- **Sigmoid:** squashes any number into the range 0 to 1, so the output can be read like a probability. A sum of 0.23 becomes about 0.557.
- **ReLU** (rectified linear unit): output the sum if it is positive, otherwise 0. In code, \`max(0, z)\`. It is simple and fast, and it is widely used in the hidden layers of modern networks.

## From neurons to networks

A **layer** is a group of neurons that all receive the same inputs. A **neural network** connects layers in sequence: the outputs of one layer become the inputs of the next. Layers between the input and the output are called **hidden layers**. A network with many hidden layers is a *deep* network, which is where *deep learning* gets its name.

Parameters add up quickly. A layer with 3 inputs and 4 neurons has 3 × 4 = 12 weights plus 4 biases, so 16 parameters. Large language models have billions of them.

## Why the activation matters

Without an activation function, each neuron only computes a weighted sum. A weighted sum of weighted sums is still just one weighted sum, so stacking ten such layers would be no more capable than a single layer. It could only draw straight-line boundaries between classes. In 1969 Minsky and Papert showed that a single-layer perceptron cannot learn some simple patterns, such as XOR ("one or the other, but not both").

Non-linear activations such as ReLU and sigmoid break that limit. Each layer can bend and combine the previous layer's outputs, so a network with hidden layers can represent curved and complicated boundaries. That combination of layers and non-linearity is what lets neural networks fit patterns such as faces and speech.

:::warning Misconception: "Artificial neurons work like brain cells"
The name is an analogy, not a description. Biological neurons are living cells with complex chemistry and timing. An artificial neuron is a multiply-add followed by a simple function. Neural networks were *loosely inspired* by the brain. They are not simulations of it, and their success says little about how brains work.
:::`,
          keyTerms: [
            { term: "Weight", definition: "A number that scales one input to a neuron; its sign and size set that input's influence." },
            { term: "Bias", definition: "A number added to a neuron's weighted sum, shifting how easily it activates." },
            { term: "Activation function", definition: "A function, such as ReLU or sigmoid, applied to the weighted sum to produce the neuron's output." },
            { term: "Hidden layer", definition: "A layer of neurons between a network's input and its output." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Compute a neuron and a layer",
            prompt: `Complete these functions:

1. \`weightedSum(inputs, weights, bias)\`: multiply each input by its weight, add them up, then add the bias.
2. \`relu(z)\`: return \`z\` if it is positive, otherwise \`0\`.
3. \`neuron(inputs, weights, bias)\`: apply \`relu\` to the weighted sum.
4. \`layer(inputs, weightRows, biases)\`: return an array with one output per neuron, where neuron \`i\` uses \`weightRows[i]\` and \`biases[i]\`, and every neuron gets the same \`inputs\`.

Check your answer against the worked example: inputs \`[0.5, 0.8]\`, weights \`[0.9, -0.4]\`, bias \`0.1\` gives \`0.23\`.`,
            starter: `function weightedSum(inputs, weights, bias) {
  // Multiply each input by its weight, add them up, then add the bias
  return 0;
}

function relu(z) {
  return z;
}

function neuron(inputs, weights, bias) {
  return weightedSum(inputs, weights, bias);
}

function layer(inputs, weightRows, biases) {
  // One output per neuron
  return [];
}
`,
            solution: `function weightedSum(inputs, weights, bias) {
  let total = bias;
  for (let i = 0; i < inputs.length; i++) {
    total += inputs[i] * weights[i];
  }
  return total;
}

function relu(z) {
  return Math.max(0, z);
}

function neuron(inputs, weights, bias) {
  return relu(weightedSum(inputs, weights, bias));
}

function layer(inputs, weightRows, biases) {
  return weightRows.map((weights, i) => neuron(inputs, weights, biases[i]));
}
`,
            tests: [
              { name: "weighted sum of the worked example is 0.23", check: "Math.abs(weightedSum([0.5, 0.8], [0.9, -0.4], 0.1) - 0.23) < 1e-9" },
              { name: "relu keeps positives and zeroes negatives", check: "relu(-2) === 0 && relu(3) === 3" },
              { name: "neuron applies relu to the weighted sum", check: "Math.abs(neuron([0.5, 0.8], [0.9, -0.4], 0.1) - 0.23) < 1e-9 && neuron([1, 1], [-1, -1], 0) === 0" },
              { name: "layer returns one output per neuron", check: "JSON.stringify(layer([1, 2], [[1, 1], [-1, 0], [0.5, 0.5]], [0, 0, 1])) === '[3,0,2.5]'" },
            ],
            hints: [
              "Start total at the bias, then loop over the inputs adding inputs[i] * weights[i].",
              "Math.max(0, z) is a one-line ReLU.",
              "For layer, weightRows.map((weights, i) => neuron(inputs, weights, biases[i])) builds the output array.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A neuron has inputs [2, 1], weights [0.5, -1] and bias 0.5, with a ReLU activation. What does it output?",
              options: ["0.5", "0", "1.5", "-0.5"],
              answer: 0,
              feedback: [
                "Correct: 2 × 0.5 + 1 × (−1) + 0.5 = 0.5, and ReLU keeps positive values.",
                "ReLU only outputs 0 when the sum is zero or negative. Here it is 0.5.",
                "Check the second term: the weight is −1, so it subtracts 1.",
                "The bias is +0.5, not −0.5, and ReLU never outputs a negative number.",
              ],
              explain: "Weighted sum = 1 − 1 + 0.5 = 0.5; ReLU(0.5) = 0.5.",
            },
            {
              type: "single",
              prompt: "Why do neural networks need non-linear activation functions between layers?",
              options: [
                "Without them, stacked layers collapse into a single weighted sum and can only draw straight-line boundaries",
                "They make the network run faster",
                "They remove the need for weights",
                "They make the network work like a biological brain",
              ],
              answer: 0,
              feedback: [
                "Correct: non-linearity is what lets extra layers add expressive power.",
                "Speed isn't their purpose; they actually add a little computation.",
                "Weights are still the parameters that get learned.",
                "Artificial networks are only loosely inspired by brains; activations don't change that.",
              ],
              explain: "A weighted sum of weighted sums is still a weighted sum, so depth only helps with non-linear activations.",
            },
          ],
          takeaways: [
            "An artificial neuron computes a weighted sum of its inputs plus a bias, then applies an activation function.",
            "Weights and biases are parameters found by training, not set by hand.",
            "Non-linear activations let stacked layers represent complex patterns; without them, depth adds nothing.",
          ],
          resources: [
            { title: "Neural network (machine learning) (Wikipedia)", url: "https://en.wikipedia.org/wiki/Neural_network_(machine_learning)", note: "Overview of neurons, layers and training" },
          ],
        },
        {
          id: "training-with-gradient-descent",
          title: "How a network learns: gradient descent",
          objectives: [
            "Explain how a loss function measures a model's error",
            "Describe gradient descent as repeatedly adjusting parameters to reduce error",
            "Explain the effect of the learning rate, and watch training and inference in a live network",
          ],
          body: `A new network starts with random weights, so its first predictions are nonsense. Training turns it into something useful. The core idea is one sentence long: **measure how wrong the network is, work out which way to nudge each parameter to make it less wrong, nudge it a little, and repeat.**

## Step 1: measure the error

A **loss function** turns the network's mistakes into a single number: high when predictions are bad, low when they are good. A common choice for predicting numbers is the **mean squared error**: for each example, take the difference between prediction and label, square it so negatives don't cancel positives, and average.

Training means searching for the parameter values that make the loss as small as possible.

## Step 2: find the downhill direction

Picture the loss as a hilly landscape, where your position is the current set of parameter values and the height is the loss. You are standing on a slope in thick fog. You can't see the lowest valley, but you can feel which way the ground tilts under your feet. Take a small step downhill, feel again, and step again.

The **gradient** is that tilt. For each parameter, it says how much the loss would change if the parameter increased slightly. **Gradient descent** moves every parameter a small step in the direction that reduces the loss. The size of the step is set by the **learning rate**.

## A worked example with one weight

Here is gradient descent on the smallest possible model, \`prediction = w × x\`. The data follows the rule y = 2x, but the model doesn't know that. It starts with w = 0.

\`\`\`python
xs = [1, 2, 3]
ys = [2, 4, 6]
w = 0.0
learning_rate = 0.1

for step in range(1, 5):
    # slope of the mean squared error with respect to w
    gradient = sum(2 * (w * x - y) * x for x, y in zip(xs, ys)) / len(xs)
    w = w - learning_rate * gradient
    loss = sum((w * x - y) ** 2 for x, y in zip(xs, ys)) / len(xs)
    print(step, round(w, 3), round(loss, 3))
\`\`\`

It prints:

\`\`\`
1 1.867 0.083
2 1.991 0.0
3 1.999 0.0
4 2.0 0.0
\`\`\`

At w = 0 every prediction is too low, so the gradient is strongly negative. Subtracting it pushes w up, and the loss shrinks. After a few steps w has settled at 2, and nobody ever told the model the rule.

## The learning rate matters

Run the same code with \`learning_rate = 0.25\` and w jumps to 4.667, then −1.556, then 6.741, and the loss grows at every step. Each step overshoots the valley and lands higher up the opposite slope. Too large a learning rate makes training unstable. Too small a learning rate makes it painfully slow. Choosing it well is part of the craft.

## Scaling up: backpropagation

A real network has many parameters spread across layers, but the loop is the same. **Backpropagation** is the method for computing the gradient of every weight efficiently: it starts from the error at the output and works backwards through the layers, calculating how much each weight contributed. Each full pass through the training data is called an **epoch**, and training often runs for many epochs.

:::warning Misconception: "Training finds the perfect, correct answer"
Gradient descent only finds parameters that make the loss *lower on the training data*. It can settle in a dip that isn't the lowest point, and a very low training loss can mean overfitting rather than real skill. Training produces a useful approximation. Whether it generalises still has to be checked on held-out data.
:::

## Training versus inference, again

Training repeatedly changes the weights. Once training stops, the weights are frozen, and using the network on a new input is **inference**: one quick forward pass of weighted sums and activations, with no learning involved. The lab below lets you watch both phases happen in a real, tiny network.`,
          keyTerms: [
            { term: "Loss function", definition: "A formula that turns a model's errors into one number to be minimised." },
            { term: "Gradient", definition: "For each parameter, how much the loss changes when that parameter increases slightly." },
            { term: "Gradient descent", definition: "Repeatedly moving parameters a small step in the direction that reduces the loss." },
            { term: "Learning rate", definition: "How big each gradient descent step is." },
            { term: "Backpropagation", definition: "An efficient method for computing the gradient of every weight, working backwards from the output error." },
            { term: "Epoch", definition: "One full pass through the training data." },
          ],
          exercise: {
            type: "lab",
            lab: "neural",
            title: "Train a tiny neural network",
            prompt: "This lab trains a small neural network to separate two classes of 2D points, live in your browser. Watch the error fall and the decision boundary bend as gradient descent adjusts the weights. Then use the trained network for inference on new points.",
            task: "Start training and watch the error over time: note how quickly it falls at first and how it levels off. Stop training, then classify some new points and confirm that the boundary no longer moves, because inference does not change the weights. If the lab lets you change the learning rate or the number of hidden neurons, try a much larger learning rate and describe what happens to the error, then compare a network with very few hidden neurons against one with more.",
          },
          check: [
            {
              type: "scenario",
              scenario: "During training, the loss goes down at first, then starts jumping up and down wildly and eventually grows larger with every epoch.",
              prompt: "What is the most likely cause?",
              options: [
                "The learning rate is too large, so each step overshoots the minimum",
                "The learning rate is too small",
                "The network has finished training successfully",
                "Inference has started changing the weights",
              ],
              answer: 0,
              feedback: [
                "Correct: oversized steps jump past the valley floor and climb the other side.",
                "A small learning rate makes progress slow and steady, not wild.",
                "A rising loss means the model is getting worse, not finishing.",
                "Inference never changes the weights.",
              ],
              explain: "Unstable or growing loss is the classic symptom of a learning rate that is too high.",
            },
          ],
          takeaways: [
            "A loss function measures error; training searches for parameters that make it small.",
            "Gradient descent repeatedly nudges every parameter in the direction that reduces the loss; the learning rate sets the step size.",
            "Low training loss is not proof of a good model; generalisation must still be tested on held-out data.",
          ],
          resources: [
            { title: "Gradient descent (Wikipedia)", url: "https://en.wikipedia.org/wiki/Gradient_descent", note: "The general algorithm with illustrations" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the ReLU activation function so it returns z when z is positive and 0 otherwise.",
            code: `function relu(z) {
  return Math.____(0, z);
}`,
            accept: ["max"],
            explain: "Math.max(0, z) returns z for positive values and 0 for zero or negative values.",
          },
          {
            type: "multi",
            prompt: "Which of these are parameters that training adjusts in a neural network? Select all that apply.",
            options: ["The weights", "The biases", "The input values of a new example", "The labels in the training data"],
            answers: [0, 1],
            feedback: [
              "Yes: weights are learned.",
              "Yes: biases are learned alongside the weights.",
              "No: inputs are data fed into the network, not parameters.",
              "No: labels are the fixed answers the network learns from.",
            ],
            explain: "Weights and biases are the parameters; inputs and labels are data.",
          },
          {
            type: "order",
            prompt: "Put the steps of one gradient descent training step in order.",
            items: [
              "Run the training examples through the network to get predictions",
              "Compute the loss by comparing predictions with the labels",
              "Compute the gradient of the loss for every parameter",
              "Move each parameter a small step against its gradient",
            ],
            explain: "Predict, measure the error, work out which way each parameter should move, then move it. Repeat.",
          },
          {
            type: "scenario",
            scenario: "A model is `prediction = w × x`. At the current value of w, increasing w slightly would make the loss larger.",
            prompt: "What will gradient descent do to w?",
            options: [
              "Decrease w, because that direction reduces the loss",
              "Increase w, because the gradient is positive",
              "Leave w unchanged until the loss is zero",
              "Reset w to a random value",
            ],
            answer: 0,
            feedback: [
              "Correct: gradient descent steps against the gradient, which here means making w smaller.",
              "A positive gradient means increasing w raises the loss, so the update subtracts it.",
              "Gradient descent keeps adjusting whenever the gradient isn't zero.",
              "Random restarts are not part of a normal gradient descent step.",
            ],
            explain: "The update w = w − learning_rate × gradient moves w in the direction that lowers the loss.",
          },
          {
            type: "single",
            prompt: "A neuron uses a sigmoid activation and its weighted sum is 0. What does it output?",
            options: ["0.5", "0", "1", "It depends on the learning rate"],
            answer: 0,
            feedback: [
              "Correct: sigmoid(0) = 1 / (1 + e^0) = 1/2.",
              "Sigmoid only approaches 0 for very negative sums.",
              "Sigmoid only approaches 1 for very large sums.",
              "The learning rate affects training, not a single forward calculation.",
            ],
            explain: "Sigmoid maps 0 to exactly 0.5, the midpoint of its 0 to 1 range.",
          },
          {
            type: "short",
            prompt: "Explain in two or three sentences, without equations, how a neural network learns from examples.",
            modelAnswer:
              "The network makes predictions with its current weights, and a loss function measures how wrong they are. Gradient descent works out, for every weight, which direction of change would reduce that error, and nudges each weight a small step that way. Repeating this many times gradually lowers the error on the training data.",
            keyPoints: [
              "Predictions are compared with labels using a loss (error) measure",
              "Each weight is adjusted in the direction that reduces the error",
              "Small steps are repeated many times",
            ],
          },
        ],
      },
    },
    {
      id: "evaluating-models",
      title: "Evaluating models honestly",
      summary: "How to test a model fairly, what a confusion matrix tells you, when accuracy misleads, and why base rates change what a prediction means.",
      lessons: [
        {
          id: "train-test-split",
          title: "Testing fairly: training, validation and test sets",
          objectives: [
            "Explain why a model must be tested on data it never saw during training",
            "Describe the roles of training, validation and test sets",
            "Spot common ways information leaks into an evaluation",
          ],
          body: `Module 2 showed that a model can score perfectly on its training data and still fail on new data. So how do you get an honest estimate of how a model will perform in real use? You simulate "new data" by setting some aside before you start.

## Three sets, three jobs

Before training, split the labelled examples into separate groups:

- **Training set:** the examples the model learns from. Typically the largest share.
- **Validation set:** examples used to make choices *about* the model: which algorithm, how many neighbours to use, which learning rate, when to stop training. You try options and keep whichever does best here.
- **Test set:** examples locked away until the very end and used **once**, to estimate how the final model will perform on new data.

Splits such as 70% training, 15% validation and 15% test are common, but there is no single correct ratio. With very large datasets, a small percentage can still be thousands of test examples.

## Why the test set must stay untouched

Every time you look at a score and change something in response, the thing you looked at stops being "unseen". Try fifty variations of a model, check each one against the test set and keep the best, and you have tuned the model to that particular test set. Its score is now optimistic, the same way a student who has seen the exam paper scores higher than their knowledge deserves.

That is why the validation set exists. Make your choices with it, and keep the test set as a final, honest check.

## Leakage: when the test isn't really unseen

**Leakage** is any way information from the test data, or from the future, sneaks into training. It makes results look better than reality, and it is surprisingly easy to cause:

- **Duplicates across the split.** If the same customer, patient or document appears in both the training and test sets, the model can recognise it rather than generalise. Split by person, not by record.
- **Time travel.** For anything that changes over time, such as sales, prices or fraud, a random split lets the model train on days *after* the ones it is tested on. Train on the past and test on a later period instead, exactly as the model will be used.
- **Features from the future.** As in Module 2, features that are only known after the event, such as "follow-up appointments attended", give the answer away.
- **Preparing data with all of it.** Steps such as filling in missing values using an average should compute that average from the training set only.

:::warning Misconception: "A big test set guarantees an honest score"
Size reduces random noise, but it cannot fix leakage or repeated peeking. A test set of a million examples drawn from the same patients as the training set is still misleading. Honesty comes from *how* the test data was separated, not just how much there is.
:::

## The test set must look like the real world

Even a perfectly separated test set only tells you about data like itself. If the test images all came from one hospital's scanners, the score says little about another hospital's. If the world changes after deployment (new products, new scams, new slang), performance can drift downwards even though the model hasn't changed. This is called **distribution shift**, and it is why deployed models are monitored and periodically re-evaluated.

:::example A fair evaluation plan
A team builds a model to flag fraudulent card payments. They train on January to September, use October as a validation set to choose the model's settings, and test once on November and December. They report the test score along with the fraud rate in that period, and plan to check the score again every month after launch.
:::

The next lesson looks at *what* to measure on that test set, because a single accuracy number can hide almost everything that matters.`,
          keyTerms: [
            { term: "Training set", definition: "The examples a model learns from." },
            { term: "Validation set", definition: "Examples used to choose between model options and settings." },
            { term: "Test set", definition: "Examples held back until the end and used once to estimate performance on new data." },
            { term: "Leakage", definition: "Information from the test data or the future reaching the model during training, inflating its scores." },
            { term: "Distribution shift", definition: "A change between the data a model was trained and tested on and the data it meets in use." },
          ],
          exercise: {
            type: "classify",
            title: "Fair test or leaky test?",
            prompt: "Sort each evaluation practice: does it give a fair estimate of real-world performance, or does it leak information and inflate the score?",
            categories: ["Fair evaluation", "Leaky or misleading"],
            items: [
              { text: "Holding back 20% of emails before training and scoring the final model on them once", category: "Fair evaluation" },
              { text: "For a sales forecast, training on earlier years and testing on the most recent year", category: "Fair evaluation" },
              { text: "Choosing settings with a validation set, then reporting a separate test set's score", category: "Fair evaluation" },
              { text: "Trying fifty models and reporting the best test-set score as the expected accuracy", category: "Leaky or misleading" },
              { text: "Scans from the same patient appearing in both the training and test sets", category: "Leaky or misleading" },
              { text: "Randomly shuffling daily stock data so the model trains on days after the ones it's tested on", category: "Leaky or misleading" },
            ],
            explain:
              "Fair tests keep the test data unseen and mimic real use. Repeated peeking, shared individuals across the split and training on the future all make scores look better than real performance.",
          },
          check: [
            {
              type: "single",
              prompt: "What is the validation set for?",
              options: [
                "Choosing between model options and settings without touching the test set",
                "Training the model a second time",
                "Replacing the test set when the test score is disappointing",
                "Storing examples that have no labels",
              ],
              answer: 0,
              feedback: [
                "Correct: it absorbs all the trial-and-error so the test set stays unseen.",
                "Training uses the training set; the validation set is for decisions about the model.",
                "Swapping test sets until the score looks good is exactly the peeking problem.",
                "Validation examples need labels so you can score them.",
              ],
              explain: "Use the validation set for decisions, and the test set once at the end.",
            },
          ],
          takeaways: [
            "Split data into training, validation and test sets before you start, and use the test set once.",
            "Leakage, through shared individuals, future data or repeated peeking, inflates scores.",
            "A test score only describes data like the test set; monitor performance after deployment.",
          ],
          resources: [
            { title: "Training, validation, and test data sets (Wikipedia)", url: "https://en.wikipedia.org/wiki/Training,_validation,_and_test_data_sets", note: "Roles of each set" },
          ],
        },
        {
          id: "precision-and-recall",
          title: "The confusion matrix, precision and recall",
          objectives: [
            "Build a confusion matrix from a model's predictions",
            "Calculate accuracy, precision and recall",
            "Choose which measure matters most for a given problem",
          ],
          body: `"Our model is 97% accurate" sounds impressive. Whether it is impressive depends on what the other 3% are, and on how easy the task was to begin with.

## The confusion matrix

For a yes-or-no classifier, call the class you are looking for **positive** (spam, fraud, disease) and the other **negative**. Every prediction then lands in one of four boxes:

| | Model says positive | Model says negative |
|---|---|---|
| **Actually positive** | True positive (TP) | False negative (FN) |
| **Actually negative** | False positive (FP) | True negative (TN) |

A **false positive** is a false alarm, such as a real email sent to the spam folder. A **false negative** is a miss, such as spam reaching your inbox. This table is called a **confusion matrix**, because it shows exactly where the model gets confused.

## A worked example

A spam filter is tested on 1,000 emails, of which 100 really are spam. It flags 90 emails, and 80 of those really are spam.

- TP = 80 (spam correctly flagged)
- FP = 90 − 80 = 10 (real emails wrongly flagged)
- FN = 100 − 80 = 20 (spam that got through)
- TN = 1,000 − 80 − 10 − 20 = 890 (real emails correctly left alone)

Now three measures:

- **Accuracy** = correct predictions / all predictions = (TP + TN) / total = (80 + 890) / 1,000 = **97%**.
- **Precision** = TP / (TP + FP) = 80 / 90 ≈ **88.9%**. *When the model raises an alarm, how often is it right?*
- **Recall** = TP / (TP + FN) = 80 / 100 = **80%**. *Of all the real positives, how many did the model find?* Recall is also called **sensitivity**.

## Why accuracy alone misleads

Consider a "model" that never flags anything. On the same 1,000 emails it gets all 900 real emails right and misses all 100 spam messages. Its accuracy is 90%, and it is completely useless: its recall is 0%. Our filter's 97% is better, but the honest comparison is 97% against a do-nothing **baseline** of 90%, not against 0%.

:::warning Misconception: "Higher accuracy always means a better model"
When one class is much more common than the other, accuracy is dominated by the common class. Always compare against the baseline of predicting the most common class every time, and look at precision and recall for the class you actually care about.
:::

## The trade-off

Most classifiers output a score, and a **threshold** decides what counts as positive. Lowering the threshold flags more cases: recall usually rises, because fewer real positives slip through, but precision usually falls, because more false alarms get in. Raising it does the reverse. You can rarely maximise both, so you choose based on which mistake costs more:

| Situation | Costlier mistake | Prioritise |
|---|---|---|
| Spam filter | Losing a real email (false positive) | Precision |
| Screening for a serious disease, with follow-up tests | Missing a case (false negative) | Recall |
| Flagging payments for human review | Depends on fraud losses versus review workload | A balance |

When you need one number that balances both, the **F1 score** combines precision and recall, and it is only high when both are high. But the choice of which errors to tolerate is a human decision about consequences, not a statistical one.`,
          keyTerms: [
            { term: "Confusion matrix", definition: "A table counting true positives, false positives, false negatives and true negatives." },
            { term: "Precision", definition: "TP / (TP + FP): how often a positive prediction is correct." },
            { term: "Recall (sensitivity)", definition: "TP / (TP + FN): the share of real positives the model finds." },
            { term: "Baseline", definition: "A trivial strategy, such as always predicting the most common class, used for comparison." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Compute accuracy, precision and recall",
            prompt: `Complete \`metrics(tp, fp, fn, tn)\` so it returns a dictionary with three keys: \`"accuracy"\`, \`"precision"\` and \`"recall"\`, each a fraction between 0 and 1.

If a denominator is zero (for example, the model flagged nothing, so TP + FP = 0), return \`0.0\` for that measure instead of crashing.

Check yourself against the worked example: \`metrics(80, 10, 20, 890)\` should give accuracy 0.97, precision about 0.889 and recall 0.8.`,
            starter: `def metrics(tp, fp, fn, tn):
    accuracy = 0
    precision = 0
    recall = 0
    return {"accuracy": accuracy, "precision": precision, "recall": recall}

print(metrics(80, 10, 20, 890))
`,
            solution: `def metrics(tp, fp, fn, tn):
    total = tp + fp + fn + tn
    accuracy = (tp + tn) / total if total else 0.0
    precision = tp / (tp + fp) if (tp + fp) else 0.0
    recall = tp / (tp + fn) if (tp + fn) else 0.0
    return {"accuracy": accuracy, "precision": precision, "recall": recall}

print(metrics(80, 10, 20, 890))
`,
            tests: [
              { name: "accuracy of the worked example is 0.97", check: "abs(metrics(80, 10, 20, 890)['accuracy'] - 0.97) < 1e-9" },
              { name: "precision of the worked example is 80/90", check: "abs(metrics(80, 10, 20, 890)['precision'] - 80/90) < 1e-9" },
              { name: "recall of the worked example is 0.8", check: "abs(metrics(80, 10, 20, 890)['recall'] - 0.8) < 1e-9" },
              { name: "the never-flag baseline: 90% accurate, zero precision and recall, no crash", check: "metrics(0, 0, 100, 900) == {'accuracy': 0.9, 'precision': 0.0, 'recall': 0.0}" },
            ],
            hints: [
              "Accuracy is (tp + tn) divided by the total of all four counts.",
              "Precision divides by everything the model flagged: tp + fp. Recall divides by everything that was really positive: tp + fn.",
              "Use a conditional expression such as `tp / (tp + fp) if (tp + fp) else 0.0` to avoid dividing by zero.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A hospital uses a model to decide which patients get a quick, cheap follow-up test for a serious but treatable condition. Missing a patient who has the condition could be life-threatening. An unnecessary follow-up test is a minor inconvenience.",
              prompt: "Which measure should the hospital prioritise when choosing the model's threshold?",
              options: [
                "Recall, so that as few real cases as possible are missed",
                "Precision, so that follow-up tests are rarely wasted",
                "Accuracy, because it summarises everything",
                "None; the threshold doesn't affect which errors happen",
              ],
              answer: 0,
              feedback: [
                "Correct: false negatives are the costly error here, and recall measures how many real cases are caught.",
                "Precision limits false alarms, but false alarms are the cheap mistake in this scenario.",
                "Accuracy hides the difference between the two kinds of error, which is exactly what matters here.",
                "Moving the threshold directly trades false negatives against false positives.",
              ],
              explain: "When misses are far more costly than false alarms, prioritise recall.",
            },
          ],
          takeaways: [
            "A confusion matrix splits predictions into true positives, false positives, false negatives and true negatives.",
            "Precision asks how often alarms are right; recall asks how many real cases are found.",
            "Compare accuracy against the most-common-class baseline, and choose the threshold based on which error costs more.",
          ],
          resources: [
            { title: "Precision and recall (Wikipedia)", url: "https://en.wikipedia.org/wiki/Precision_and_recall", note: "Definitions with diagrams" },
            { title: "Confusion matrix (Wikipedia)", url: "https://en.wikipedia.org/wiki/Confusion_matrix", note: "Layout and related measures" },
          ],
        },
        {
          id: "base-rates",
          title: "Base rates: why rare things are hard to detect",
          objectives: [
            "Explain what a base rate is and why it matters",
            "Calculate the chance that a positive prediction is correct from the base rate, sensitivity and specificity",
            "Recognise the base rate fallacy in claims about AI systems",
          ],
          body: `The **base rate** is how common the positive class is in the population you apply a model to. It is the single most overlooked number in AI claims, and it can turn a good-sounding model into one whose alarms are mostly wrong.

## Rare events and the accuracy trap

Suppose 1 in 1,000 card payments is fraudulent. A "model" that labels every payment as legitimate is 99.9% accurate, and it catches no fraud at all. Whenever positives are rare, accuracy says almost nothing. This is the trap from the previous lesson at its most extreme.

## A screening example, worked with counts

A model screens for a condition that affects **1%** of people tested. It has:

- **Sensitivity** (recall) of 90%: it flags 90% of people who have the condition.
- **Specificity** of 91%: it correctly clears 91% of people who don't. Put the other way round, it wrongly flags 9% of them.

Someone gets flagged. How likely is it that they actually have the condition? Many people answer "about 90%". Work it through with 10,000 people instead:

| | Count |
|---|---|
| Have the condition (1%) | 100 |
| …of whom flagged (90%) = **true positives** | **90** |
| Don't have the condition | 9,900 |
| …of whom wrongly flagged (9%) = **false positives** | **891** |
| Total flagged | 981 |

Only 90 of the 981 flagged people have the condition. The chance that a flagged person really has it, which is the model's **precision** (in medicine, the *positive predictive value*), is 90 / 981, about **9%**.

The model didn't get worse. The condition is simply rare, so even a small false-alarm rate applied to the large healthy group produces far more false alarms than there are true cases.

:::warning Misconception: "A 90%-sensitive test means a positive result is 90% likely to be right"
Sensitivity answers "if someone has the condition, how likely is a positive?". You usually want the reverse: "given a positive, how likely is the condition?". The two can be wildly different, and the base rate decides how different. Mixing them up is called the **base rate fallacy**.
:::

## Same model, different population

Use the identical model in a specialist clinic where 20% of patients have the condition. Out of 10,000 patients, 2,000 have it and 1,800 are flagged. Of the 8,000 who don't, 9% means 720 false positives. Precision is now 1,800 / 2,520, about **71%**.

Nothing about the model changed, but its alarms became much more reliable. This matters whenever a model is moved to a new setting: a fraud model trained where fraud was common, or a screening tool validated in hospital patients and then used on the general public. **Precision depends on the base rate**, so a precision figure is only meaningful alongside the base rate it was measured at.

## The general formula

As fractions of the population tested:

- true positives = base rate × sensitivity
- false positives = (1 − base rate) × (1 − specificity)
- precision = true positives / (true positives + false positives)

You will implement this in the exercise.

## Questions to ask

When anyone reports how good a detector is, ask:

1. **How common is the thing being detected,** in the population where this will be used?
2. **Out of every 100 alarms, how many are real?** That is precision at the real base rate.
3. **What happens to the false alarms?** Is it a cheap second check, or a frozen bank account and an accusation?

Those answers often matter more than any single headline percentage.`,
          keyTerms: [
            { term: "Base rate", definition: "How common the positive class is in the population being tested." },
            { term: "Specificity", definition: "TN / (TN + FP): the share of real negatives that are correctly cleared." },
            { term: "Positive predictive value", definition: "The medical term for precision: the chance that a positive result is truly positive." },
            { term: "Base rate fallacy", definition: "Ignoring how rare the positive class is when judging what a positive result means." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "How reliable is an alarm?",
            prompt: `Complete \`precisionAtBaseRate(baseRate, sensitivity, specificity)\`. All three arguments are fractions between 0 and 1. Return the chance that a positive prediction is correct:

- true positives = \`baseRate * sensitivity\`
- false positives = \`(1 - baseRate) * (1 - specificity)\`
- precision = true positives / (true positives + false positives)

The starter returns the sensitivity, which is the base rate fallacy in code. Fix it, then compare the 1% and 20% base rates from the lesson.`,
            starter: `function precisionAtBaseRate(baseRate, sensitivity, specificity) {
  // This is the base rate fallacy: it ignores how rare positives are
  return sensitivity;
}

console.log(precisionAtBaseRate(0.01, 0.9, 0.91));
console.log(precisionAtBaseRate(0.2, 0.9, 0.91));
`,
            solution: `function precisionAtBaseRate(baseRate, sensitivity, specificity) {
  const truePositives = baseRate * sensitivity;
  const falsePositives = (1 - baseRate) * (1 - specificity);
  return truePositives / (truePositives + falsePositives);
}

console.log(precisionAtBaseRate(0.01, 0.9, 0.91));
console.log(precisionAtBaseRate(0.2, 0.9, 0.91));
`,
            tests: [
              { name: "1% base rate: about 9% of alarms are real (90 / 981)", check: "Math.abs(precisionAtBaseRate(0.01, 0.9, 0.91) - 90 / 981) < 1e-9" },
              { name: "20% base rate: about 71% of alarms are real (1800 / 2520)", check: "Math.abs(precisionAtBaseRate(0.2, 0.9, 0.91) - 1800 / 2520) < 1e-9" },
              { name: "a perfect test is always right", check: "Math.abs(precisionAtBaseRate(0.05, 1, 1) - 1) < 1e-9" },
              { name: "a rarer condition gives less reliable alarms", check: "precisionAtBaseRate(0.001, 0.9, 0.91) < precisionAtBaseRate(0.01, 0.9, 0.91)" },
            ],
            hints: [
              "Compute truePositives and falsePositives as separate constants first.",
              "The false positive rate is 1 - specificity, applied to the people who don't have the condition: 1 - baseRate.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A fraud model keeps the same sensitivity and specificity, but it is moved from a market where 5% of payments are fraud to one where 0.5% are. What happens to its precision?",
              options: [
                "It falls: a larger share of its alarms will be false",
                "It rises, because there is less fraud to find",
                "It stays the same, because the model hasn't changed",
                "It becomes 0.5%",
              ],
              answer: 0,
              feedback: [
                "Correct: with fewer real positives, false alarms from the large legitimate group make up more of the flagged payments.",
                "Less fraud means fewer true positives relative to false ones, so precision drops.",
                "Sensitivity and specificity are unchanged, but precision depends on the base rate too.",
                "Precision isn't simply equal to the base rate; it depends on sensitivity and specificity as well.",
              ],
              explain: "Precision depends on the base rate, so the same model's alarms become less reliable when positives get rarer.",
            },
          ],
          takeaways: [
            "The base rate is how common the positive class is where the model is used.",
            "When positives are rare, even a small false-alarm rate can make most alarms false.",
            "Sensitivity is not the chance that a positive is correct; precision at the real base rate is.",
          ],
          resources: [
            { title: "Base rate fallacy (Wikipedia)", url: "https://en.wikipedia.org/wiki/Base_rate_fallacy", note: "More worked examples" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A company reports that its model for detecting a rare manufacturing defect is \"99.5% accurate\". Defects occur in 0.5% of items.",
            prompt: "What should you conclude?",
            options: [
              "Nothing useful yet: a model that never flags a defect would also be 99.5% accurate; ask for precision and recall",
              "The model is excellent, because 99.5% is close to perfect",
              "The model is useless, because accuracy below 100% is unacceptable",
              "The model must be overfitting",
            ],
            answer: 0,
            feedback: [
              "Correct: the accuracy equals the do-nothing baseline, so it says nothing about whether defects are caught.",
              "With a 0.5% base rate, 99.5% accuracy is exactly what predicting \"no defect\" every time achieves.",
              "No real model is perfect. The problem is that this number can't distinguish good from useless.",
              "Nothing here suggests overfitting; the issue is the choice of measure.",
            ],
            explain: "With rare positives, compare accuracy to the most-common-class baseline and ask for precision and recall.",
          },
          {
            type: "fill",
            prompt: "Recall is calculated as TP / (TP + ____).",
            accept: ["FN", "false negatives", "false negative"],
            explain: "Recall divides the true positives by all real positives: true positives plus false negatives.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This function should compute precision. Click the line with the bug.",
            code: `def precision(tp, fp, fn, tn):
    flagged = tp + fn
    if flagged == 0:
        return 0.0
    return tp / flagged`,
            answerLine: 2,
            fix: "    flagged = tp + fp",
            explain: "Precision divides by everything the model flagged as positive, which is TP + FP. Dividing by TP + FN computes recall instead.",
          },
          {
            type: "multi",
            prompt: "Which practices make a reported test score more trustworthy? Select all that apply.",
            options: [
              "Keeping the test set untouched until the final model is chosen",
              "Making sure no person or document appears in both training and test data",
              "For time-based data, testing on a period after the training period",
              "Reporting the best of many test-set runs",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: an untouched test set is genuinely unseen.",
              "Yes: shared individuals let the model recognise rather than generalise.",
              "Yes: that mirrors how the model will actually be used.",
              "No: picking the best of many runs on the test set tunes the model to it and inflates the score.",
            ],
            explain: "Honest scores come from genuinely unseen, realistic test data that is used once.",
          },
          {
            type: "single",
            prompt: "A screening test has 90% sensitivity and 91% specificity, and the condition affects 1% of those tested. Roughly what fraction of positive results are true positives?",
            options: ["About 9%", "About 90%", "About 91%", "About 1%"],
            answer: 0,
            feedback: [
              "Correct: per 10,000 people, 90 true positives against 891 false positives gives about 9%.",
              "That's the sensitivity, the base rate fallacy in action.",
              "That's the specificity, which describes people without the condition.",
              "The base rate isn't the precision; the test does raise the probability, from 1% to about 9%.",
            ],
            explain: "With a 1% base rate, false positives from the large healthy group outnumber true positives roughly ten to one.",
          },
          {
            type: "short",
            prompt: "A spam filter and a disease-screening model each have to choose a threshold. Explain why one should favour precision and the other recall.",
            modelAnswer:
              "For a spam filter, a false positive means a real email is hidden, which is usually worse than letting some spam through, so it should favour precision. For screening a serious disease with a follow-up test, a false negative means a sick person is missed, which is far worse than an extra test, so it should favour recall. The right trade-off depends on which kind of mistake has the worse consequences.",
            keyPoints: [
              "Spam filter: false positives (lost real email) are costlier, so favour precision",
              "Disease screening: false negatives (missed cases) are costlier, so favour recall",
              "The choice depends on the consequences of each error type",
            ],
          },
        ],
      },
    },
    {
      id: "generative-ai-and-impact",
      title: "Generative AI, limits and impact",
      summary: "How large language models produce text, why they hallucinate, how retrieval grounds their answers, and the bias, privacy and oversight questions every AI deployment raises.",
      lessons: [
        {
          id: "how-llms-work",
          title: "How large language models generate text",
          objectives: [
            "Distinguish generative models from models that classify or predict a number",
            "Explain tokens and next-token prediction",
            "Describe how pretraining and fine-tuning turn a text predictor into an assistant",
          ],
          body: `Everything so far has been about models that answer a fixed question: spam or not, late or on time, a price. **Generative AI** produces new content instead: text, images, audio or code that resembles the data it was trained on. The best-known examples are **large language models** (LLMs), the engines behind chat assistants.

## Tokens: the units of text

A language model does not read letters or whole words. Text is first split into **tokens** by a tokenizer. A token is often a common word, a piece of a longer word, a punctuation mark or a space with part of a word attached. A frequent word might be one token, while a rare word, an unusual name or a long number is split into several pieces. Each token maps to a number from the model's fixed vocabulary, which typically contains tens of thousands of tokens or more.

Tokens explain several everyday quirks:

- Usage limits and prices for AI services are usually counted in tokens, not words.
- Models can struggle with letter-level tasks, such as counting the letters in a word, because they never see the individual letters, only tokens.
- Text in some languages, and text full of names or numbers, can take more tokens to say the same thing.

## Next-token prediction

At its core, an LLM is a neural network trained to do one thing: **given a sequence of tokens, predict a probability for every possible next token**. Generating a reply is a loop:

1. Read all the tokens so far: your prompt plus anything already generated.
2. Compute a probability for each possible next token.
3. Choose one (the next lesson explains how).
4. Add it to the sequence and go back to step 1, until a stop token or a length limit is reached.

The amount of text the model can take into account at once is its **context window**, measured in tokens. Anything outside the window, including earlier parts of a very long conversation, simply isn't seen.

Modern LLMs use the **Transformer** design introduced in 2017. Its key ingredient, called *attention*, lets the model weigh how relevant every earlier token is when predicting the next one. That is how "it" in a sentence can be connected to the right noun several lines back.

## From text predictor to assistant

Building a chat assistant usually involves stages:

- **Pretraining.** The network learns next-token prediction on an enormous collection of text. This is the self-supervised learning from Module 2: the text supplies its own labels. Pretraining is where the model picks up grammar, facts, styles and reasoning patterns, along with errors and biases in the text.
- **Fine-tuning.** The model is trained further on examples of instructions paired with good responses, so it learns to answer questions rather than just continue text.
- **Learning from human feedback.** People compare or rate responses, and reinforcement learning nudges the model towards the kinds of answers people prefer, including declining some harmful requests.

Because training stops at some point, a model has a **knowledge cutoff**. It knows nothing about events after its training data was collected unless a tool supplies that information.

:::warning Misconception: "A language model looks up answers in a database"
An LLM does not contain a searchable copy of its training text. Its "knowledge" is spread across billions of parameters as statistical patterns. It can sometimes reproduce memorised passages, especially very common ones, but when it answers a question it is generating likely text, not retrieving a stored record. Unless it is connected to a search or document tool, it checks nothing.
:::

## Other generative models

Image generators work differently but share the idea of learning from huge datasets. Many current image models are **diffusion models**: they learn to turn random noise into an image step by step, guided by a text description. The same cautions apply: output that looks convincing isn't evidence that it is accurate.

For a deeper look at generative AI tools and their uses, see [Generative AI Fundamentals](#/course/generative-ai-fundamentals).`,
          keyTerms: [
            { term: "Generative AI", definition: "Models that produce new content, such as text or images, resembling their training data." },
            { term: "Token", definition: "A piece of text, often a word or part of a word, that a language model reads and produces." },
            { term: "Context window", definition: "The maximum number of tokens a model can take into account at once." },
            { term: "Pretraining", definition: "Training a model on a very large text collection to predict the next token." },
            { term: "Fine-tuning", definition: "Further training on a smaller, targeted dataset, such as instructions with good responses." },
            { term: "Knowledge cutoff", definition: "The point after which a model's training data contains no information." },
          ],
          exercise: {
            type: "lab",
            lab: "tokens",
            title: "See text the way a model sees it",
            prompt: "Language models read and write tokens, not letters or whole words. Use the tokens lab to see how different kinds of text are split.",
            task: "Start with an ordinary English sentence and compare its number of words with its number of tokens. If the lab lets you enter your own text, also try a rare long word, an unusual name, a long number such as a phone number, and a sentence in another language; otherwise compare the examples it provides. Note which kinds of text are split into the most pieces, and use what you see to explain why a model might miscount the letters in a word.",
          },
          check: [
            {
              type: "single",
              prompt: "A chat assistant is asked to count how many times the letter \"r\" appears in a long word, and gets it wrong. Which explanation fits best?",
              options: [
                "The model processes tokens, which can bundle several letters together, rather than individual letters",
                "The model's database of spellings is out of date",
                "Language models cannot process words at all",
                "The temperature setting was too low",
              ],
              answer: 0,
              feedback: [
                "Correct: letters inside a token aren't directly visible to the model, so letter-level tasks are harder than they look.",
                "There is no spelling database; the model generates text from learned patterns.",
                "They process text very effectively, just in token-sized pieces.",
                "Temperature affects variety, not how text is split into tokens.",
              ],
              explain: "Tokenisation hides individual letters, which is why letter-counting can trip models up.",
            },
            {
              type: "single",
              prompt: "What is an LLM fundamentally trained to do during pretraining?",
              options: [
                "Predict the next token in a sequence of text",
                "Look up facts in a database of verified answers",
                "Classify documents as true or false",
                "Copy and store every document it reads",
              ],
              answer: 0,
              feedback: [
                "Correct: next-token prediction is the core training task.",
                "There is no database of verified answers inside the model.",
                "Pretraining doesn't involve truth labels at all.",
                "The model learns patterns in its parameters; it doesn't keep a searchable copy of documents.",
              ],
              explain: "Pretraining is self-supervised next-token prediction over very large amounts of text.",
            },
          ],
          takeaways: [
            "Generative models produce new content; LLMs generate text one token at a time by predicting the next token.",
            "Tokens, not letters or words, are the units a model sees; limits and costs are counted in them.",
            "Assistants are built by pretraining, then fine-tuning and learning from human feedback; they have a knowledge cutoff.",
          ],
          resources: [
            { title: "Large language model (Wikipedia)", url: "https://en.wikipedia.org/wiki/Large_language_model", note: "Overview of architecture, training and limitations" },
          ],
        },
        {
          id: "sampling-and-hallucination",
          title: "Sampling, temperature and hallucination",
          objectives: [
            "Explain how a model chooses each token from a probability distribution",
            "Describe the effect of temperature on generated text",
            "Explain why language models hallucinate and why lowering temperature doesn't fix it",
          ],
          body: `At every step, a language model produces a probability for each possible next token. Something still has to *choose* one. How that choice is made shapes whether the output is predictable or varied, and understanding it is the key to understanding hallucination.

## Choosing the next token

Imagine the text so far is "My favourite fruit is" and, to keep things simple, the model is choosing between four tokens. The numbers below are made up for illustration.

| Next token | Probability |
|---|---|
| apple | about 49% |
| banana | about 30% |
| mango | about 18% |
| durian | about 2% |

The simplest strategy, **greedy decoding**, always picks the most likely token, so you would always get "apple". Most chat tools instead **sample**: they pick at random, weighted by the probabilities. "Apple" comes up about half the time and "durian" occasionally. That is why the same prompt can produce different answers.

## Temperature

**Temperature** is a setting that reshapes the probabilities before sampling.

- **Low temperature** (below 1) sharpens the distribution: likely tokens become even more likely. At 0.5, the example becomes roughly apple 66%, banana 24%, mango 9%, durian under 1%. Output is more predictable and repetitive.
- **Temperature 1** leaves the model's probabilities as they are.
- **High temperature** (above 1) flattens the distribution: unlikely tokens get more chances. At 2, it becomes roughly apple 38%, banana 30%, mango 23%, durian 9%. Output is more varied and surprising, and eventually incoherent.

Many systems treat a temperature of 0 as "always choose the most likely token". Low temperatures suit tasks that need consistency, such as extracting data. Higher ones suit brainstorming and creative writing.

## Why models hallucinate

A **hallucination** is output that is fluent and confident but false or unsupported: an invented statistic, a quote nobody said, a reference to a paper that doesn't exist, or a plausible but wrong date.

Hallucinations follow directly from how these models work. The model is trained to produce *likely-looking* text, not *true* text, and it has no built-in step that checks its output against reality. When the answer is well represented in its training data, the likely text is usually also correct. When it isn't, for example with an obscure fact, a very recent event or a question that assumes something false, the model still produces the most plausible-sounding continuation. Ask for academic sources on a niche topic, and it may produce citations with realistic authors, titles and journals that don't exist, because that is what citations *look like*.

:::warning Misconception: "Setting temperature to 0 stops hallucination"
A low temperature makes the model pick its most likely continuation every time. If the most likely continuation is wrong, you now get the same wrong answer consistently. Temperature controls *randomness*, not *truth*.
:::

## Living with hallucination

Hallucination can be reduced but not, today, eliminated. Practical habits:

- **Verify claims that matter** against an independent, reliable source, especially names, numbers, dates, quotes and citations.
- **Use models for what they're good at**: drafting, rephrasing, summarising text you supply and brainstorming. Be most careful with fact lookup.
- **Supply the facts yourself.** Answers grounded in text you provide are far more reliable than answers from the model's memory. The next lesson shows how systems do this automatically.
- **Make "I don't know" acceptable.** Instructions that allow the model to say it is unsure can help, though they don't guarantee honesty about uncertainty.

The model's tone is not a signal. It writes a fabricated citation in exactly the same confident voice as a real one.`,
          keyTerms: [
            { term: "Sampling", definition: "Choosing the next token at random, weighted by the model's probabilities." },
            { term: "Greedy decoding", definition: "Always choosing the single most likely next token." },
            { term: "Temperature", definition: "A setting that sharpens (low) or flattens (high) the probabilities before sampling." },
            { term: "Hallucination", definition: "Fluent, confident output that is false or unsupported." },
          ],
          exercise: {
            type: "lab",
            lab: "temperature",
            title: "Turn the temperature dial",
            prompt: "Temperature changes how a model picks each token from its probabilities. Use the temperature lab to see the effect for yourself.",
            task: "Set a low temperature and look at how the choice of next token behaves: if the lab shows the probability of each candidate token, note how concentrated it is, and if it can sample repeatedly, note how similar the results are. Then raise the temperature step by step and watch the distribution flatten and the choices become more varied. Finally, write down one task where you would choose a low temperature and one where you would choose a higher one, and explain why neither setting makes a factual answer more likely to be true.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A student asks a chat assistant for five peer-reviewed sources on a niche local history topic. It returns five neatly formatted citations with authors, titles, journals and years. The student plans to paste them straight into an essay.",
              prompt: "What should the student do?",
              options: [
                "Look up each citation in a library catalogue or the journal itself before using it",
                "Use them, because the formatting is correct",
                "Ask the assistant whether the sources are real, and trust its answer",
                "Regenerate at a temperature of 0 to guarantee accuracy",
              ],
              answer: 0,
              feedback: [
                "Correct: citations are a classic hallucination risk and must be checked against the real source.",
                "Perfect formatting is exactly what a model produces whether or not the source exists.",
                "The model's reply is more generated text; it can't reliably vouch for its own output.",
                "Temperature 0 makes output consistent, not true.",
              ],
              explain: "Models generate plausible-looking citations; only checking the actual source confirms they exist and say what is claimed.",
            },
          ],
          takeaways: [
            "A model outputs probabilities; sampling picks a token at random weighted by them, which is why outputs vary.",
            "Low temperature makes output predictable and high temperature makes it varied; neither controls truth.",
            "Hallucinations arise because models generate likely text without checking it; verify claims that matter.",
          ],
          resources: [
            { title: "Hallucination (artificial intelligence) (Wikipedia)", url: "https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)", note: "Causes and examples" },
          ],
        },
        {
          id: "grounding-with-retrieval",
          title: "Grounding answers with retrieval",
          objectives: [
            "Explain how retrieval-augmented generation (RAG) works",
            "Connect retrieval to the nearest-neighbour idea from Module 2",
            "Identify the ways a grounded system can still fail",
          ],
          body: `A language model on its own answers from patterns stored in its parameters. That memory is frozen at its knowledge cutoff, contains nothing from your organisation's private documents, and can be wrong. **Retrieval-augmented generation** (RAG) addresses all three by fetching relevant text first and asking the model to answer from it.

## The idea

Instead of asking "What is our refund policy for damaged items?" and hoping the model knows, a RAG system:

1. **Retrieves** the passages from your document collection most relevant to the question, such as the current refund policy page.
2. **Augments** the prompt by inserting those passages alongside the question, with an instruction such as "Answer using only the sources below, and cite them."
3. **Generates** an answer, which the model can now base on text it has in front of it rather than on memory.

This is the same principle as the previous lesson's advice to supply the facts yourself, made automatic.

## How retrieval finds relevant text

Before any questions arrive, the documents are split into **chunks** of a few paragraphs each. Each chunk is converted into an **embedding**: a list of numbers produced by a model so that texts with similar meaning get similar numbers. You can think of each chunk as a point in a space with hundreds of dimensions instead of the two dimensions of the fruit example.

When a question comes in, it is converted into an embedding too, and the system finds the chunks whose embeddings are **closest** to it. That is nearest-neighbour search, the same idea you implemented in Module 2, applied to meaning instead of fruit sizes. Because embeddings capture meaning, a question about "money back for broken goods" can match a passage that says "refunds for damaged items" even though they share almost no words.

\`\`\`python
# The shape of a RAG pipeline (illustrative function names)
chunks = split_into_chunks(documents)
index = [(embed(chunk), chunk) for chunk in chunks]          # done once, ahead of time

question_vector = embed(question)
top_chunks = nearest(index, question_vector, k=3)            # retrieval
prompt = build_prompt(question, top_chunks)                  # augmentation
answer = generate(prompt)                                    # generation
\`\`\`

## Why it helps

- **Fresh and private knowledge.** Update the documents and the answers update too, with no retraining.
- **Traceability.** The system can show which passages it used, so a person can check the answer against them.
- **Fewer hallucinations.** With the relevant facts in the prompt, the model has less need to fill gaps from memory.

## How grounded systems still fail

:::warning Misconception: "RAG eliminates hallucination"
Retrieval reduces hallucination; it does not remove it. Each stage can fail, and an answer with citations can still be wrong.
:::

- **Retrieval misses.** The right passage isn't among the chunks returned, perhaps because the question is worded very differently or the information is split across chunks. The model then answers from memory, or from a passage that is only loosely related.
- **Bad sources.** The retrieved document is out of date, contradicts another one or was wrong to begin with. RAG faithfully grounds the answer in a bad source.
- **Unfaithful generation.** The model has the right passage but misreads it, merges it with memorised knowledge, or cites a passage that doesn't actually support the claim.

Because of this, RAG systems are evaluated in two parts: **did retrieval find the right passages**, and **did the answer faithfully reflect them**? When you use one, click through the citations for anything important. A citation is an invitation to check, not proof.`,
          keyTerms: [
            { term: "Retrieval-augmented generation (RAG)", definition: "Retrieving relevant passages and including them in the prompt so the model answers from them." },
            { term: "Embedding", definition: "A list of numbers representing a piece of text so that similar meanings get similar numbers." },
            { term: "Chunk", definition: "A short section of a document, stored and retrieved as one unit." },
            { term: "Grounding", definition: "Basing a model's answer on supplied source material rather than its memory alone." },
          ],
          exercise: {
            type: "lab",
            lab: "rag",
            title: "Ground an answer in documents",
            prompt: "The RAG lab shows retrieval and generation step by step: which passages are retrieved for a question, and how the answer uses them.",
            task: "Pick a question that the documents clearly answer and check which passages are retrieved and whether the answer matches them. If you can enter your own questions, reword the same question using different vocabulary and see whether retrieval still finds the right passage, then ask something the documents do not cover and note how the system responds; otherwise compare the example questions the lab provides. Record one case where retrieval found the right passage, and describe what would go wrong if it had missed.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A company's internal assistant uses RAG over its policy documents. An employee asks about holiday allowance and gets a confident answer citing a policy page. The answer turns out to be wrong: the cited page is from an older policy that was replaced last year, and both versions are still in the document collection.",
              prompt: "Where did the system fail?",
              options: [
                "The sources: retrieval found an out-of-date document, and the model grounded its answer in it",
                "Tokenisation: the word \"holiday\" was split into tokens",
                "Temperature: it must have been set too high",
                "Nothing failed; citing a source guarantees correctness",
              ],
              answer: 0,
              feedback: [
                "Correct: RAG is only as reliable as the documents it retrieves. Outdated sources need removing or marking.",
                "Tokenisation affects every word and isn't the cause of retrieving an old policy.",
                "The answer faithfully followed its source; the source itself was wrong.",
                "A citation shows where the answer came from, not that the source is current or correct.",
              ],
              explain: "Grounding in a bad source gives a confident, cited and wrong answer. Keep the collection current and check citations.",
            },
          ],
          takeaways: [
            "RAG retrieves relevant passages, adds them to the prompt and asks the model to answer from them.",
            "Retrieval usually finds nearest neighbours among embeddings, which capture similarity of meaning.",
            "RAG reduces hallucination but can still fail through missed retrieval, bad sources or unfaithful answers.",
          ],
          resources: [
            { title: "Retrieval-augmented generation (Wikipedia)", url: "https://en.wikipedia.org/wiki/Retrieval-augmented_generation", note: "Overview of the technique" },
          ],
        },
        {
          id: "bias-privacy-oversight",
          title: "Bias, privacy, automation and human oversight",
          objectives: [
            "Explain how bias enters AI systems through data and design choices",
            "Identify privacy risks in training data and in using AI tools",
            "Describe what makes human oversight meaningful rather than a formality",
          ],
          body: `Every technique in this course can be applied carefully or carelessly. The consequences land on real people: the applicant whose loan is refused, the patient whose scan is misread, the employee whose work is judged by a score. This lesson covers the risks that matter in almost every deployment.

## How bias gets in

A model learns whatever patterns its data and objective reward. Bias, meaning systematically worse or unfair outcomes for some groups, enters in several ways:

- **Historical bias.** The data faithfully records an unfair past. A model trained to imitate past hiring decisions learns past preferences.
- **Representation bias.** Some groups are under-represented in the data, so the model is less accurate for them. A face or speech model trained mostly on one population tends to make more errors on others.
- **Measurement bias.** The label is a flawed stand-in for what you actually care about. A widely cited 2019 study in the journal *Science* examined an algorithm used in US healthcare to decide which patients should get extra care. It used past healthcare spending as a stand-in for health need. Because less had historically been spent on Black patients with the same level of need, the algorithm underestimated their need.

None of these requires anyone to intend harm, and leaving out a sensitive feature such as race or gender often doesn't remove the bias, because other features, such as postcode, can act as **proxies** for it.

The tool for spotting bias is the one from Module 4, applied per group. **Overall accuracy can hide large differences between groups.** Compute precision, recall and false-positive rates for each group the system affects, and ask whether the differences are acceptable.

## Privacy

- **Training data** can include personal information gathered at scale. Models can sometimes reproduce rare text they memorised, including personal details.
- **Inputs** you type into a hosted AI tool are sent to the provider and may be stored, reviewed or used to improve its services, depending on its terms and your settings. Read them before pasting customer records, medical details, passwords or confidential documents.
- **Inference** can reveal more than people shared. Models can sometimes predict sensitive attributes, such as health conditions, from innocuous-looking data.

Good practice starts with **data minimisation**: collect and send only what the task actually needs.

## Automation and automation bias

AI usually automates *tasks* rather than whole *jobs*: drafting, sorting, flagging and summarising. That changes what people spend their time on and which skills matter, and it can shift work rather than remove it, for example into reviewing and correcting AI output.

It also creates a well-documented human risk. **Automation bias** is the tendency to over-trust an automated suggestion, accepting it without the scrutiny you would give a colleague. A reviewer who approves 200 AI decisions an hour is not really reviewing them.

:::warning Misconception: "A human in the loop makes the system safe"
Putting a person in the approval chain only helps if they can genuinely catch errors. Oversight is a formality if the reviewer lacks time, cannot see why the system decided as it did, has no authority to overrule it, or is judged on speed.
:::

## Meaningful human oversight

Oversight comes in degrees: a person approves every decision (**human in the loop**), monitors the system and can intervene (**human on the loop**), or is absent. Choose according to the stakes. Whatever the level, meaningful oversight needs:

1. **Time and information:** reviewers see the evidence behind each output, not just a score.
2. **Authority:** they can override the system, and overriding it is not penalised.
3. **A way to contest decisions:** people affected can find out that AI was involved and appeal to a person.
4. **Monitoring:** error rates, including per-group rates, are tracked after launch, because data and the world drift.
5. **Clear accountability:** a named person or team owns the system's outcomes.

Frameworks such as the [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) and the [OECD AI Principles](https://oecd.ai/en/ai-principles) organise these ideas into practical guidance, and some laws, such as the European Union's AI Act, set requirements according to how risky an application is. The course [AI Safety, Ethics and Responsible Development](#/course/ai-safety-ethics) goes further.`,
          keyTerms: [
            { term: "Historical bias", definition: "Bias that comes from data faithfully recording an unfair past." },
            { term: "Representation bias", definition: "Worse performance for groups that are under-represented in the training data." },
            { term: "Proxy", definition: "A feature that indirectly encodes a sensitive attribute, such as postcode standing in for ethnicity." },
            { term: "Automation bias", definition: "The tendency to over-trust suggestions from an automated system." },
            { term: "Data minimisation", definition: "Collecting and sharing only the data a task actually needs." },
          ],
          exercise: {
            type: "reflect",
            title: "Audit a deployment",
            prompt: "A city council plans to use a model to rank applications for social housing, with officers \"reviewing\" the top-ranked cases. The model is trained on ten years of past allocation decisions. Write a short risk review: where could bias come from, what privacy risks exist, and what would make the officers' review meaningful rather than a rubber stamp?",
            guidance: `A strong answer covers:

- **Bias sources:** historical bias in past allocations; possible proxies such as postcode or household type; under-represented groups in the data; the label measuring past officer decisions rather than actual housing need.
- **Evaluation:** comparing error rates and outcomes across groups, not just overall accuracy.
- **Privacy:** applications contain sensitive personal data; collect only what is needed, control who can access it, and check where data goes if an external AI service is used.
- **Oversight:** officers need the reasons behind each ranking, enough time per case, authority to override without penalty, and applicants need to know a model is involved and how to appeal.
- **Accountability and monitoring:** a named owner, tracking outcomes after launch, and a plan for what happens if problems are found.`,
          },
          check: [
            {
              type: "multi",
              prompt: "A bank removes the \"gender\" column from its loan model's features. Why might the model still treat men and women differently? Select all that apply.",
              options: [
                "Other features, such as job title or shopping patterns, can act as proxies for gender",
                "The labels come from past decisions, which may themselves have been biased",
                "Women may be under-represented in the historical data, so the model is less accurate for them",
                "Removing a column always removes its influence completely",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Yes: correlated features can carry the same information indirectly.",
                "Yes: imitating biased past decisions reproduces them.",
                "Yes: less data usually means higher error rates for that group.",
                "No: proxies and biased labels let the influence persist.",
              ],
              explain: "Bias can flow through proxies, biased labels and under-representation, so removing a sensitive column is not enough. Measure outcomes per group.",
            },
          ],
          takeaways: [
            "Bias enters through historical data, under-representation, flawed labels and proxies; check performance for each group.",
            "Treat training data and tool inputs as privacy risks; minimise the personal data you collect and share.",
            "Human oversight is only meaningful with time, information, authority to override, a route to appeal and ongoing monitoring.",
          ],
          resources: [
            { title: "Algorithmic bias (Wikipedia)", url: "https://en.wikipedia.org/wiki/Algorithmic_bias", note: "Overview of sources and documented cases" },
            { title: "Automation bias (Wikipedia)", url: "https://en.wikipedia.org/wiki/Automation_bias", note: "The tendency to over-trust automated suggestions" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A team uses an LLM to answer customer questions about product specifications. To stop it inventing details, they set the temperature to 0.",
            prompt: "What is the main flaw in this plan?",
            options: [
              "Temperature 0 makes answers consistent, but the most likely answer can still be false; they should ground answers in the real specifications",
              "Temperature 0 makes the model refuse to answer",
              "Temperature 0 makes answers more random",
              "There is no flaw; temperature 0 guarantees factual answers",
            ],
            answer: 0,
            feedback: [
              "Correct: temperature controls randomness, not truth. Supplying the specifications through retrieval addresses the real problem.",
              "A low temperature still produces answers; it just picks the most likely tokens.",
              "It does the opposite: it removes randomness.",
              "A confidently repeated wrong answer is still wrong.",
            ],
            explain: "Lowering temperature reduces variety, not hallucination. Grounding and verification address accuracy.",
          },
          {
            type: "order",
            prompt: "Put the steps of answering a question with retrieval-augmented generation in order.",
            items: [
              "Split the documents into chunks and compute an embedding for each",
              "Compute an embedding for the user's question",
              "Find the chunks whose embeddings are closest to the question's",
              "Insert those chunks into the prompt with the question",
              "Generate an answer that cites the chunks",
            ],
            explain: "Indexing happens ahead of time; then each question is embedded, matched to its nearest chunks, combined with them and answered.",
          },
          {
            type: "fill",
            prompt: "Language models read and generate text as small units called ____, which are often words or parts of words.",
            accept: ["tokens", "token"],
            explain: "Text is split into tokens by a tokenizer before the model processes it.",
          },
          {
            type: "single",
            prompt: "What happens when you raise the sampling temperature of a language model?",
            options: [
              "The probabilities flatten, so less likely tokens are chosen more often and output becomes more varied",
              "The model becomes more accurate",
              "The model's parameters are retrained",
              "The context window gets larger",
            ],
            answer: 0,
            feedback: [
              "Correct: higher temperature spreads probability towards less likely tokens.",
              "Temperature affects variety, not accuracy.",
              "Temperature is applied during generation; the parameters don't change.",
              "The context window is fixed by the model's design.",
            ],
            explain: "Temperature reshapes the next-token probabilities; high values flatten them.",
          },
          {
            type: "scenario",
            scenario: "An insurer introduces an AI system that recommends whether to approve claims. Each reviewer must handle 150 recommendations per hour, sees only \"approve\" or \"reject\", and has their performance measured by how many claims they process.",
            prompt: "What is the most important problem with this oversight arrangement?",
            options: [
              "Reviewers lack the time, information and incentive to catch errors, so automation bias will make the review a formality",
              "There are too many reviewers",
              "The AI system should not show recommendations to anyone",
              "Nothing; any human review makes the system safe",
            ],
            answer: 0,
            feedback: [
              "Correct: without time, reasons or freedom to disagree, people tend to accept automated suggestions.",
              "The number of reviewers isn't the issue; the conditions they work under are.",
              "Recommendations can be useful if reviewers can genuinely scrutinise them.",
              "Oversight only helps if reviewers can actually catch and correct errors.",
            ],
            explain: "Meaningful oversight needs time, evidence and authority to override; otherwise automation bias takes over.",
          },
          {
            type: "multi",
            prompt: "Which are realistic ways a RAG system can still give a wrong answer? Select all that apply.",
            options: [
              "Retrieval returns passages that don't contain the answer",
              "The retrieved document is outdated or wrong",
              "The model misreads or goes beyond the retrieved passages",
              "Citations make wrong answers impossible",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: a retrieval miss leaves the model without the facts it needs.",
              "Yes: grounding in a bad source gives a bad answer.",
              "Yes: generation can be unfaithful to its sources.",
              "No: citations show where an answer came from; they don't guarantee it is correct.",
            ],
            explain: "Retrieval, sources and generation can each fail, which is why citations should be checked.",
          },
          {
            type: "short",
            prompt: "A hiring model's overall accuracy is 92%. Explain why that is not enough to conclude it is fair, and what you would check instead.",
            modelAnswer:
              "Overall accuracy averages over everyone, so the model could be much less accurate for some groups, especially groups under-represented in the data. Its labels may also come from past hiring decisions that were biased. I would compare error rates, such as false negatives (qualified people rejected) and false positives, for each group, and check whether features act as proxies for protected characteristics.",
            keyPoints: [
              "Overall accuracy can hide large differences between groups",
              "Labels from past decisions may carry historical bias",
              "Compare error rates such as false negatives and false positives per group",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "AI use-case analysis",
    brief: `Choose a real problem where someone could plausibly use AI, ideally in a setting you know: your workplace, school, a club, a local service or a hobby. Examples include triaging support emails, flagging damaged products from photos, predicting which library books need reordering, summarising meeting notes, or answering staff questions from an internal handbook.

Write a decision document of roughly 1,500 to 2,500 words for a **non-technical decision-maker** who must decide whether to go ahead. You are not building the system. You are doing what a careful practitioner does before anyone builds it: defining the task precisely, working out what data it needs, deciding how success will be measured, mapping what can go wrong and for whom, planning an honest evaluation, and designing human oversight.

Use what you learned in every module: rules versus learning (Module 1), data, features, labels and overfitting (Module 2), what training involves (Module 3), test sets, precision, recall and base rates (Module 4), and generative AI limits, bias, privacy and oversight (Module 5). End with a clear recommendation: go ahead, run a limited pilot, or don't use AI for this, with the conditions that apply.

The Academy can't read your document, so use the milestones and test cases to check your own work, and ideally ask someone else to read it against the rubric.`,
    requirements: [
      "State the problem, who uses the output, who is affected by it, and the exact task as \"given this input, produce this output\"",
      "Justify the approach: rule-based, learned, generative or no AI at all, with at least one reason drawn from the trade-offs in Module 1",
      "Specify the data: where it comes from, the features (or source documents for a generative system), how labels would be obtained, and known gaps or quality problems",
      "Define success: the primary metric and why it matches the costlier type of error, the base rate, a baseline to beat, and a target threshold",
      "Identify at least four risks covering bias, privacy, failure modes (including hallucination if the system is generative) and automation bias, each with its impact and a mitigation",
      "Describe an evaluation plan with a training, validation and test split (time-based where the data changes over time), leakage checks and per-group results",
      "Design human oversight: who reviews what, what information they see, their authority to override, how affected people can appeal, and who is accountable",
      "Finish with a clear recommendation (go, pilot or no-go) and the conditions it depends on",
    ],
    milestones: [
      {
        id: "frame-the-problem",
        title: "Frame the problem and the task",
        description: "Pin down exactly what the system would do and for whom, and whether AI is the right tool at all.",
        checks: [
          "The task is written as one sentence of the form \"given X, output Y\"",
          "The document names both the people who use the output and the people affected by it",
          "It explains why hand-written rules, or no automation, would or would not work instead",
        ],
      },
      {
        id: "specify-the-data",
        title: "Specify the data",
        description: "Describe the examples, features and labels (or source documents), where they come from and what is wrong with them.",
        checks: [
          "Every feature listed is available at the moment a prediction is needed",
          "The source of labels is stated, along with how reliable they are likely to be",
          "At least one gap or under-represented group in the data is identified",
          "Personal data is identified, with a reason why each item is needed",
        ],
      },
      {
        id: "define-success",
        title: "Define success metrics",
        description: "Choose measures that reflect real costs, not just a headline accuracy figure.",
        checks: [
          "The base rate of the positive class (or an estimate of it) is stated",
          "The accuracy of always predicting the most common outcome is calculated as a baseline",
          "The primary metric (for example recall or precision) is tied to which error is costlier, with a target value",
        ],
      },
      {
        id: "map-the-risks",
        title: "Map the risks",
        description: "Work out what can go wrong, for whom, and what would reduce the harm.",
        checks: [
          "At least four risks are listed, covering bias, privacy, failure modes and automation bias",
          "Each risk states who is harmed and how badly",
          "Each risk has a concrete mitigation, not just \"be careful\"",
        ],
      },
      {
        id: "plan-evaluation-and-oversight",
        title: "Plan evaluation and oversight",
        description: "Describe how the system would be tested honestly before launch and supervised after it.",
        checks: [
          "The split between training, validation and test data is described, including how leakage is avoided",
          "Results will be reported separately for at least two relevant groups",
          "Reviewers' information, time and authority to override are specified, along with an appeal route and a named owner",
          "Post-launch monitoring says what is measured and how often",
        ],
      },
      {
        id: "recommend",
        title: "Make a recommendation",
        description: "Bring the analysis together into a decision a non-specialist can act on.",
        checks: [
          "The recommendation is one of go, pilot or no-go, stated in the first or last paragraph",
          "The conditions for going ahead, or the reasons for not doing so, follow from the earlier sections",
          "A non-technical reader could follow the document without needing the jargon explained elsewhere",
        ],
      },
    ],
    testCases: [
      {
        name: "Base-rate check",
        steps: "Find the base rate you stated. Calculate the accuracy of a do-nothing model that always predicts the most common outcome.",
        expected: "Your success target beats this baseline, and if the classes are imbalanced, your primary metric is not plain accuracy.",
      },
      {
        name: "Error walk-through",
        steps: "Describe one realistic false positive and one realistic false negative. Trace what happens next to the person affected in each case.",
        expected: "The document says who would notice each error, how it would be corrected, and which is costlier, and the primary metric matches that judgement.",
      },
      {
        name: "Leakage check",
        steps: "For each feature, ask: will I actually know this at the moment the prediction is needed? Check whether the same person or item could appear in both training and test data.",
        expected: "Every feature is available at prediction time, the split keeps individuals separate, and data that changes over time is split by time.",
      },
      {
        name: "Busy-day oversight test",
        steps: "Imagine the reviewer's busiest day. Write down how many cases they handle, how long each gets, what they see and what happens if they disagree with the system.",
        expected: "Reviewers have realistic time, see the evidence behind each output, can override without penalty, and affected people have a route to appeal.",
      },
      {
        name: "Generative failure check (if applicable)",
        steps: "If the system generates text, write down one plausible hallucination it could produce and follow how it would reach a user.",
        expected: "The design grounds answers in trusted sources, shows citations, and has a step where a person or rule catches unsupported claims before they cause harm.",
      },
    ],
    rubric: [
      {
        criterion: "Problem framing and choice of approach",
        levels: {
          excellent: "The task is precise and testable, everyone affected is identified, and the choice between rules, learning, generative AI or no AI is argued convincingly with trade-offs.",
          proficient: "The task and users are clear and an approach is justified, though alternatives get little attention.",
          developing: "The task is vague (\"use AI to improve X\") or the approach is assumed rather than justified.",
        },
      },
      {
        criterion: "Data and evaluation plan",
        levels: {
          excellent: "Data sources, features and labels are realistic and available at prediction time; gaps are named; the split, leakage checks, per-group results and monitoring are all specified.",
          proficient: "Data and a held-out test set are described, with some attention to leakage or groups, but parts of the plan are thin.",
          developing: "Data is described only in general terms, or the plan would test the model on data it was trained on.",
        },
      },
      {
        criterion: "Success metrics",
        levels: {
          excellent: "The base rate and a baseline are stated, and the primary metric and target follow clearly from the costs of each type of error.",
          proficient: "Appropriate metrics are chosen with a target, but the base rate or baseline is missing or not used.",
          developing: "Success is a single accuracy figure, or no measurable target is given.",
        },
      },
      {
        criterion: "Risk analysis",
        levels: {
          excellent: "Risks cover bias, privacy, failure modes and automation bias, each with the people affected, severity and a concrete mitigation.",
          proficient: "Several relevant risks are identified with mitigations, but one area is missing or treated generically.",
          developing: "Risks are listed without explaining who is harmed or how they would be reduced.",
        },
      },
      {
        criterion: "Human oversight and recommendation",
        levels: {
          excellent: "Oversight gives reviewers time, information and authority, includes appeals and a named owner, and the recommendation follows logically with clear conditions.",
          proficient: "Oversight and a recommendation are present and sensible, but some conditions for meaningful review are missing.",
          developing: "Oversight is a single line such as \"a human will check\", or there is no clear recommendation.",
        },
      },
    ],
    estimatedMinutes: 300,
    stretch: [
      "Interview someone who would use or be affected by the system, and revise your analysis based on what they say",
      "Find a published model card or evaluation report for a similar real system and compare its reported measures with yours",
      "Use your metrics code from Module 4 to calculate precision and recall for a few plausible confusion matrices, and show how the threshold choice changes them",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A museum wants software that recognises which of its 2,000 paintings appears in a visitor's phone photo, taken from any angle and in any lighting.",
        prompt: "Which approach is most suitable?",
        options: [
          "A learned model trained on many labelled photos, because the pattern is too complex to write as rules",
          "Hand-written rules describing each painting's colours and shapes",
          "Artificial general intelligence, because recognising art needs human-level intelligence",
          "A random guess, because no technique can recognise images",
        ],
        answer: 0,
        feedback: [
          "Correct: recognising images under varied conditions is a fuzzy pattern that learned models handle well.",
          "Rules for thousands of paintings under every angle and light would be brittle and unmanageable.",
          "AGI doesn't exist, and this is a narrow task that narrow AI can do.",
          "Image recognition is one of the most successful applications of machine learning.",
        ],
        explain: "Use learning for complex patterns that can't be written as rules but can be shown through examples.",
      },
      {
        type: "single",
        prompt: "Why did deep learning become dominant from around 2012, decades after neural networks were first proposed?",
        options: [
          "Large datasets and fast parallel hardware such as GPUs became available, alongside better training methods",
          "Neural networks were first invented in 2012",
          "Rule-based AI was proven impossible",
          "Computers stopped needing data to learn",
        ],
        answer: 0,
        feedback: [
          "Correct: data, compute and algorithms came together.",
          "The perceptron dates from 1958.",
          "Rule-based systems are still used where rules are known and exactness matters.",
          "Deep learning depends on large amounts of data.",
        ],
        explain: "The recent surge came from data, compute and algorithms arriving together.",
      },
      {
        type: "single",
        prompt: "A drone learns to fly through an obstacle course by trying manoeuvres, earning points for progress and losing points for crashes. What kind of learning is this?",
        options: ["Reinforcement learning", "Supervised learning", "Unsupervised learning", "Self-supervised learning"],
        answer: 0,
        feedback: [
          "Correct: an agent takes actions and learns from rewards.",
          "Nobody provides the correct manoeuvre for each situation, so it isn't supervised.",
          "It isn't just finding structure in unlabelled data; it acts and receives rewards.",
          "Self-supervised learning takes labels from data, such as predicting hidden words.",
        ],
        explain: "Actions plus a reward signal define reinforcement learning.",
      },
      {
        type: "single",
        prompt: "A one-nearest-neighbour classifier is evaluated on its own training data. Why is the result useless as evidence of real performance?",
        options: [
          "Each training point's nearest neighbour is itself, so it scores perfectly by memorisation",
          "Nearest-neighbour classifiers can't be evaluated",
          "It will score 0% on its training data",
          "Training data is always mislabelled",
        ],
        answer: 0,
        feedback: [
          "Correct: a perfect training score here reflects memorisation, not generalisation.",
          "They can be evaluated properly, on held-out data.",
          "It scores perfectly, not 0%, as long as no identical points have different labels.",
          "Labels can contain errors, but that isn't why this evaluation is useless.",
        ],
        explain: "Only held-out data tells you how a model generalises.",
      },
      {
        type: "code",
        language: "javascript",
        prompt: "Complete the weighted sum inside a neuron.",
        code: `function weightedSum(inputs, weights, bias) {
  let total = bias;
  for (let i = 0; i < inputs.length; i++) {
    total += inputs[i] * ____[i];
  }
  return total;
}`,
        accept: ["weights"],
        explain: "Each input is multiplied by its matching weight, and the products are added to the bias.",
      },
      {
        type: "scenario",
        scenario: "During training, the loss falls extremely slowly. After thousands of epochs it is still decreasing steadily, by a tiny amount each time.",
        prompt: "What is the most likely adjustment to try?",
        options: [
          "Increase the learning rate a little, so each step is larger",
          "Set the learning rate much higher, the larger the better",
          "Stop using a loss function",
          "Evaluate on the training data instead",
        ],
        answer: 0,
        feedback: [
          "Correct: slow, steady progress suggests the steps are too small.",
          "Too large a learning rate makes training overshoot and become unstable.",
          "Without a loss there is nothing for gradient descent to reduce.",
          "That changes how you measure the model, not how fast it trains, and it gives a misleading result.",
        ],
        explain: "A learning rate that is too small makes training slow; one that is too large makes it unstable.",
      },
      {
        type: "fill",
        prompt: "Precision is calculated as TP / (TP + ____).",
        accept: ["FP", "false positives", "false positive"],
        explain: "Precision divides true positives by everything the model flagged: true positives plus false positives.",
      },
      {
        type: "scenario",
        scenario: "A payment system's fraud detector has 95% sensitivity and 98% specificity. Fraud makes up 0.1% of payments. A customer's payment is flagged.",
        prompt: "Which statement is closest to the truth?",
        options: [
          "Most flagged payments are legitimate, so the flag alone is weak evidence of fraud",
          "There is a 95% chance this payment is fraudulent",
          "There is a 98% chance this payment is fraudulent",
          "The payment is certainly fraudulent",
        ],
        answer: 0,
        feedback: [
          "Correct: per million payments, about 950 frauds are flagged against about 19,980 legitimate ones, so under 5% of flags are fraud.",
          "That's the sensitivity: the base rate fallacy.",
          "That's the specificity, which describes legitimate payments.",
          "With rare fraud, false alarms vastly outnumber true detections.",
        ],
        explain: "When positives are very rare, even a small false-positive rate means most alarms are false.",
      },
      {
        type: "debug",
        language: "python",
        prompt: "This code is meant to hold back 20% of the examples as a test set. Click the line that makes the evaluation dishonest.",
        code: `import random
random.shuffle(examples)
cut = int(len(examples) * 0.8)
train = examples[:cut]
test = examples[:len(examples) - cut]
model = fit(train)
print(evaluate(model, test))`,
        answerLine: 5,
        fix: "test = examples[cut:]",
        explain: "examples[:len(examples) - cut] takes items from the start of the list, which are also in the training set. The test set must be the remaining, unseen items: examples[cut:].",
      },
      {
        type: "single",
        prompt: "How does a large language model produce a reply?",
        options: [
          "It repeatedly predicts a probability for each possible next token, chooses one, and adds it to the text",
          "It retrieves a stored answer from a database of verified facts",
          "It writes the whole reply at once from a template",
          "It searches the internet every time, whether or not it has a search tool",
        ],
        answer: 0,
        feedback: [
          "Correct: generation is a loop of next-token prediction and selection.",
          "There is no database of verified answers inside the model.",
          "Text is generated token by token, not from templates.",
          "Without a connected tool, the model only uses what is in its parameters and its context.",
        ],
        explain: "LLMs generate text one token at a time from predicted probabilities.",
      },
      {
        type: "multi",
        prompt: "Which steps genuinely reduce the risk of acting on a hallucinated answer? Select all that apply.",
        options: [
          "Grounding the answer in trusted documents through retrieval",
          "Checking names, numbers and citations against the original sources",
          "Setting the temperature to 0 and trusting the result",
          "Treating a confident tone as a sign of accuracy",
        ],
        answers: [0, 1],
        feedback: [
          "Yes: grounding gives the model the facts instead of relying on its memory.",
          "Yes: independent verification catches what grounding misses.",
          "No: temperature 0 makes output consistent, not true.",
          "No: hallucinations are written as confidently as correct answers.",
        ],
        explain: "Grounding and verification reduce hallucination risk; low temperature and confident tone do not.",
      },
      {
        type: "order",
        prompt: "Put these stages of a responsible machine learning project in order.",
        items: [
          "Define the task and how success will be measured",
          "Collect and label data, checking for gaps and bias",
          "Split the data into training, validation and test sets",
          "Train and tune the model using the validation set",
          "Evaluate the final model once on the test set, including per-group results",
          "Deploy with monitoring and meaningful human oversight",
        ],
        explain: "Decide what success means first, build the data, keep the test set separate, tune with validation data, test once, then deploy with monitoring and oversight.",
      },
      {
        type: "scenario",
        scenario: "An employee wants a quick summary of 300 customer complaint emails, including names, addresses and account numbers. They plan to paste them all into a free public chatbot.",
        prompt: "What is the best advice?",
        options: [
          "Check the tool's data terms and your organisation's policy first, and remove personal details the summary doesn't need",
          "Go ahead: chatbots never store what you type",
          "Go ahead, but set a low temperature so the data stays private",
          "Never use AI for any task involving text",
        ],
        answer: 0,
        feedback: [
          "Correct: inputs may be stored or used by the provider, and data minimisation means sending only what the task needs.",
          "Whether inputs are stored depends on the provider's terms and settings; you can't assume they aren't.",
          "Temperature affects output randomness, not what happens to your input data.",
          "Summarising text can be a good use of AI once privacy is handled properly.",
        ],
        explain: "Treat inputs to hosted AI tools as data you are sharing: check the terms and minimise personal data.",
      },
      {
        type: "short",
        prompt: "A colleague says: \"Our new model is 95% accurate on the test set, so let's launch it.\" List the questions you would ask before agreeing, and say briefly why each matters.",
        modelAnswer:
          "What is the base rate, and how accurate would always predicting the most common outcome be? 95% may be no better than doing nothing. What are the precision and recall for the class we care about, and which error costs more? Accuracy hides the trade-off. Was the test set truly unseen, with no leakage or repeated tuning on it? Otherwise the score is inflated. How does it perform for different groups? An average can hide unfair differences. And who will oversee its decisions after launch, with what authority, and how will we monitor it for drift?",
        keyPoints: [
          "Compare with the base rate and the most-common-class baseline",
          "Ask for precision and recall, and which error is costlier",
          "Check the test set was genuinely unseen, with no leakage",
          "Check performance for different groups",
          "Plan human oversight and monitoring after launch",
        ],
      },
    ],
  },
};
