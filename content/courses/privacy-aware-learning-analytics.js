export default {
  id: "privacy-aware-learning-analytics",
  code: "DFA-0789",
  track: "Educational Technology",
  version: 1,
  status: "published",
  title: "Privacy Aware Learning Analytics",
  subtitle: "Turn learner data into support without turning school into surveillance",
  summary: "Design learning analytics that help learners while protecting them: map and minimise data, run a DPIA, pseudonymise, suppress small groups, add differential privacy, govern access and retention, and review predictive models for bias.",
  description: `Learning analytics can show a teacher which topic confused half the class, or tell a learner that they are falling behind while there is still time to catch up. The same data can also become a permanent behavioural record, a ranking that shames, or a model that quietly flags some groups more than others. The difference lies in design decisions that engineers, analysts and learning designers make every day.

This course teaches you to make those decisions deliberately. You start with what learning analytics is for and the harms it can cause, especially for children and other learners with little power to refuse. You turn data protection principles into testable engineering requirements, and you get an orientation to FERPA, COPPA and the GDPR and UK GDPR. The course is a technical course, not legal advice. Then you build the techniques: data inventories and purpose mapping, data protection impact assessments, keyed pseudonymisation, k-anonymity, small-cell suppression, the Laplace mechanism for differential privacy, access control, audit logs and retention rules.

Every exercise uses synthetic learners such as \`learner-0042\`, and most run for real in your browser in JavaScript, SQL or HTML. The capstone asks you to design a complete privacy-aware analytics dashboard for a fictional course, from purpose statement and DPIA to tested pipeline code, an access-control matrix and learner-facing transparency text.`,
  school: "education",
  level: "advanced",
  audience: "Developers, data analysts, learning technologists and learning designers who build or commission analytics on learner data and want to do it lawfully, securely and ethically.",
  updated: "2026-12",
  tags: [
    "learning analytics",
    "privacy",
    "data protection",
    "FERPA",
    "COPPA",
    "GDPR",
    "UK GDPR",
    "DPIA",
    "pseudonymisation",
    "k-anonymity",
    "differential privacy",
    "small-cell suppression",
    "data minimisation",
    "retention",
    "dashboards",
    "algorithmic bias",
    "educational technology",
  ],
  skills: [
    "Map learner data to declared purposes and remove fields that have none",
    "Carry out a data protection impact assessment with scored risks and mitigations",
    "Pseudonymise identifiers with keyed hashing and explain why plain hashes fail",
    "Measure k-anonymity and apply generalisation and suppression",
    "Suppress small cells, including complementary suppression, in dashboards and SQL",
    "Add Laplace noise to counts and manage a differential privacy budget",
    "Design access control, audit logging and retention rules for analytics data",
    "Audit an at-risk prediction model for unequal error rates across groups",
  ],
  objectives: [
    "Evaluate a learning analytics proposal for legitimate purpose, proportionality and likely harms to learners",
    "Translate data protection principles into testable engineering requirements and automated checks",
    "Design a data inventory, data-flow diagram and purpose-to-field map, and implement code that flags unjustified fields",
    "Conduct a DPIA for an analytics feature, scoring risks before and after mitigation",
    "Implement pseudonymisation, k-anonymity checks, small-cell suppression and a Laplace mechanism, and explain the limits of each",
    "Specify role-based access, audit logging, retention and incident procedures for an analytics service",
    "Design a learner-facing dashboard and transparency notice, and audit a predictive model for bias with synthetic data",
  ],
  prerequisites: {
    courses: ["learning-event-data-models"],
    knowledge: [
      "JavaScript: functions, arrays, objects and higher-order array methods such as map, filter and reduce",
      "Basic SQL aggregation: GROUP BY, COUNT and AVG (the Databases and SQL course covers this)",
      "Basic statistics: mean, spread and the idea of a probability distribution",
      "Helpful but optional: security basics such as authentication and encryption (the Cybersecurity Fundamentals course covers these)",
    ],
  },
  resources: [
    {
      title: "GDPR Article 5: Principles relating to processing of personal data",
      url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      note: "Official text on EUR-Lex; see Article 5. The principles the course turns into engineering requirements",
    },
    {
      title: "GDPR Article 35: Data protection impact assessment",
      url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      note: "Official text on EUR-Lex; see Article 35. When a DPIA is required and what it must contain",
    },
    {
      title: "ICO: Data protection impact assessments",
      url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/",
      note: "UK regulator guidance on DPIAs, with a process and template",
    },
    {
      title: "FERPA (U.S. Department of Education, Student Privacy Policy Office)",
      url: "https://studentprivacy.ed.gov/ferpa",
      note: "Official overview, statute and regulations for FERPA",
    },
    {
      title: "FTC: Complying with COPPA, Frequently Asked Questions",
      url: "https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions",
      note: "Official COPPA guidance, including the section on COPPA and schools",
    },
    {
      title: "NIST SP 800-188: De-Identifying Government Datasets",
      url: "https://csrc.nist.gov/pubs/sp/800/188/final",
      note: "Techniques and governance for de-identification, including formal methods",
    },
    {
      title: "NIST SP 800-226: Guidelines for Evaluating Differential Privacy Guarantees",
      url: "https://csrc.nist.gov/pubs/sp/800/226/final",
      note: "How to reason about and evaluate differential privacy claims",
    },
    {
      title: "NIST: Counting queries and differential privacy",
      url: "https://www.nist.gov/blogs/cybersecurity-insights/counting-queries-extracting-key-business-metrics-datasets",
      note: "Plain-language introduction to differentially private counts",
    },
  ],
  glossary: [
    {
      term: "Learning analytics",
      definition: "The measurement, collection, analysis and reporting of data about learners and their contexts, for the purpose of understanding and improving learning.",
    },
    {
      term: "Personal data",
      definition: "Under the GDPR, any information relating to an identified or identifiable living person, directly or indirectly.",
    },
    {
      term: "Direct identifier",
      definition: "A field that identifies a person on its own, such as a name, email address or student number.",
    },
    {
      term: "Quasi-identifier",
      definition: "A field that does not identify anyone alone but can single a person out when combined with others, such as birth date, postcode and gender.",
    },
    {
      term: "Special category data",
      definition: "The GDPR's more sensitive types of personal data, such as health, ethnic origin and religious beliefs, listed in Article 9(1).",
    },
    {
      term: "Purpose limitation",
      definition: "Collecting data for specified, explicit and legitimate purposes and not using it later in incompatible ways.",
    },
    {
      term: "Data minimisation",
      definition: "Keeping personal data adequate, relevant and limited to what is necessary for the purpose.",
    },
    {
      term: "Storage limitation",
      definition: "Keeping data in identifiable form for no longer than the purpose needs.",
    },
    {
      term: "Function creep",
      definition: "The gradual reuse of data or a system for purposes beyond the ones it was built and justified for.",
    },
    {
      term: "Controller",
      definition: "Under the GDPR, the organisation that determines the purposes and means of processing personal data.",
    },
    {
      term: "Processor",
      definition: "Under the GDPR, an organisation that processes personal data on behalf of, and on the instructions of, a controller.",
    },
    {
      term: "DPIA",
      definition: "Data protection impact assessment: a structured process to describe processing, assess its necessity and risks to people, and plan measures to reduce those risks.",
    },
    {
      term: "Pseudonymisation",
      definition: "Replacing identifiers so that data cannot be linked to a person without additional information that is kept separately and protected.",
    },
    {
      term: "Keyed hash (HMAC)",
      definition: "A hash computed with a secret key, so that someone without the key cannot recompute it from guessed inputs.",
    },
    {
      term: "Anonymisation",
      definition: "Processing data so that people are no longer identifiable by any means reasonably likely to be used. Truly anonymous data falls outside the GDPR.",
    },
    {
      term: "Re-identification",
      definition: "Linking supposedly de-identified data back to a specific person, often by matching quasi-identifiers with another dataset.",
    },
    {
      term: "k-anonymity",
      definition: "A property of a released table: every combination of quasi-identifier values is shared by at least k records.",
    },
    {
      term: "Small-cell suppression",
      definition: "Hiding aggregate values that are based on fewer than a threshold number of people.",
    },
    {
      term: "Complementary suppression",
      definition: "Hiding additional cells so that a suppressed value cannot be recalculated from totals and the remaining cells.",
    },
    {
      term: "Differential privacy",
      definition: "A mathematical guarantee that a computation's output is almost equally likely whether or not any one person's data is included.",
    },
    {
      term: "Epsilon (ε)",
      definition: "The privacy-loss parameter in differential privacy. Smaller values mean stronger privacy and more noise.",
    },
    {
      term: "Sensitivity",
      definition: "The most that one person's data can change the answer to a query. A count of people has sensitivity 1.",
    },
    {
      term: "Privacy budget",
      definition: "The total epsilon an organisation allows to be spent on queries about the same people. Each release uses part of it.",
    },
    {
      term: "Least privilege",
      definition: "Giving each person or system only the access it needs to do its job, and no more.",
    },
    {
      term: "Retention schedule",
      definition: "A documented rule set saying how long each type of record is kept and what happens to it afterwards.",
    },
  ],
  modules: [
    {
      id: "purposes-and-harms",
      title: "Learning analytics: purposes, power and harms",
      summary: "What learning analytics is for, the four kinds of analytic question, the harms analytics can cause, and why power and age change what is proportionate.",
      lessons: [
        {
          id: "what-learning-analytics-is",
          title: "What learning analytics is and what it is for",
          objectives: [
            "Define learning analytics and distinguish it from general data collection",
            "Classify analytic questions as descriptive, diagnostic, predictive or prescriptive",
            "Explain which purposes are legitimate and why the purpose must come first",
          ],
          body: `A widely used definition of **learning analytics** comes from the first International Conference on Learning Analytics and Knowledge in 2011: the measurement, collection, analysis and reporting of data about learners and their contexts, for the purpose of understanding and improving learning and the environments in which it occurs. Notice the last part. Learning analytics is defined by its purpose. Collecting clicks because the platform can is not learning analytics. It is just data collection, and this course will keep returning to that distinction.

Throughout the course you will follow **Larkspur College**, a fictional institution with an online learning platform, and its synthetic learners, such as \`learner-0042\`. Every dataset you touch is invented.

## Four kinds of analytic question

It helps to sort analytics by the question it answers, because each kind carries different risks.

| Kind | Question | Larkspur example | Typical risk level |
|---|---|---|---|
| **Descriptive** | What happened? | 38% of the cohort did not open the week 3 reading | Low if aggregated |
| **Diagnostic** | Why did it happen? | Learners who skipped the reading also failed quiz 3, mostly on one topic | Moderate: starts to explain individuals |
| **Predictive** | What is likely to happen? | This learner has a high estimated chance of not completing the module | High: a judgement about a person |
| **Prescriptive** | What should we do? | Automatically enrol flagged learners in a support session | Highest: it acts on people |

Moving down the table, the analysis makes stronger claims about individuals and acts on them more directly. A descriptive chart of quiz scores by topic rarely harms anyone. A prescriptive rule that changes what a learner sees, based on a prediction, can harm someone who was misclassified, and it does so automatically.

:::example Worked example: the same data, four questions
Larkspur's platform records quiz attempts as events like this:

\`\`\`json
{
  "learner": "learner-0042",
  "verb": "completed",
  "object": "quiz-03",
  "score": 0.45,
  "timestamp": "2026-10-14T19:32:00Z"
}
\`\`\`

- Descriptive: "What was the median quiz 3 score?" needs only scores, aggregated.
- Diagnostic: "Which questions drove low scores?" needs per-question results, still aggregated.
- Predictive: "Who is likely to fail?" needs per-learner history and a model.
- Prescriptive: "Send flagged learners a nudge" needs identity, contact details and an automated action.

Each step needs more identifiable data and more justification. If the descriptive question answers what the course team actually needs to decide, the other three are unnecessary.
:::

## Legitimate purposes

Learning analytics is justified when it serves learners and learning. Common legitimate purposes include:

- **Supporting learners**: noticing early that someone is struggling so a person can offer help.
- **Improving courses**: finding the quiz question that confuses everyone, or the video nobody finishes.
- **Giving learners insight**: showing a learner their own progress so they can plan.
- **Evaluating teaching changes**: checking whether a redesigned module improved outcomes, using aggregated data.

Each of these is a reason that someone could explain to the learner face to face. That is a useful test. If you would be uncomfortable telling learners why you collect something, the purpose is probably not legitimate, or not yet properly defined.

:::warning Common mistake
"Collect everything now, decide what it is for later" feels efficient, because storage is cheap and nobody wants to miss a future insight. It inverts the logic of data protection. Without a purpose you cannot judge what is necessary, who should see it, or when to delete it. Every later control in this course depends on a declared purpose.
:::

## Real-world application

Many institutions run analytics through their learning management system (LMS), a separate analytics warehouse fed by event data, or a vendor's dashboard. The event formats are often xAPI statements or Caliper events, which the course [Learning Event Data Models](#/course/learning-event-data-models) covers in depth. This course assumes you can read such events. It focuses on deciding which events to collect, how to protect them, and what to show to whom.

Start every analytics feature by writing the question in one sentence, naming who will act on the answer and how, and classifying the question with the table above. That one paragraph is the seed of the purpose statement, data map and impact assessment you will build later.`,
          keyTerms: [
            {
              term: "Learning analytics",
              definition: "Measuring, collecting, analysing and reporting data about learners and their contexts in order to understand and improve learning.",
            },
            {
              term: "Descriptive analytics",
              definition: "Analysis that summarises what happened, such as completion rates.",
            },
            {
              term: "Predictive analytics",
              definition: "Analysis that estimates what is likely to happen, such as a risk score for not completing.",
            },
            {
              term: "Prescriptive analytics",
              definition: "Analysis that recommends or triggers an action, such as automatically assigning support.",
            },
          ],
          exercise: {
            type: "classify",
            title: "What kind of analytic question is this?",
            prompt: "Sort each question from Larkspur College's course team into the kind of analytics it represents.",
            categories: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"],
            items: [
              {
                text: "How many learners submitted assignment 2 on time?",
                category: "Descriptive",
              },
              {
                text: "What share of the cohort watched at least half of each lecture video?",
                category: "Descriptive",
              },
              {
                text: "Why did average scores on quiz 4 drop compared with last year?",
                category: "Diagnostic",
              },
              {
                text: "Which quiz questions do learners who failed the unit most often get wrong?",
                category: "Diagnostic",
              },
              {
                text: "Which learners are likely to miss the next deadline?",
                category: "Predictive",
              },
              {
                text: "What final grade will this learner probably receive?",
                category: "Predictive",
              },
              {
                text: "Automatically unlock extra practice for learners predicted to struggle",
                category: "Prescriptive",
              },
              {
                text: "Recommend which revision topic each learner should study next",
                category: "Prescriptive",
              },
            ],
            explain: "Descriptive analytics reports what happened, diagnostic explains why, predictive estimates what will happen, and prescriptive recommends or triggers an action. Risk to individuals generally rises in that order, because the analysis makes stronger claims about people and acts on them more directly.",
          },
          check: [
            {
              type: "single",
              prompt: "Which feature of the 2011 definition most clearly separates learning analytics from ordinary data collection?",
              options: [
                "Its purpose: understanding and improving learning",
                "Its focus on clickstream events",
                "Its reliance on large datasets gathered across many courses and institutions",
                "Its use of machine learning",
              ],
              answer: 0,
              feedback: [
                "Correct: the definition is anchored in purpose. Data collected with no link to improving learning does not qualify.",
                "Events are one source among many. The definition is about purpose, not data type.",
                "Small datasets, such as one class's quiz results, are still learning analytics. Scale is not part of the definition.",
                "Most learning analytics uses simple counts and charts. Machine learning is not part of the definition.",
              ],
              explain: "The definition ties the activity to understanding and improving learning. That purpose is what makes it learning analytics, and what everything else in the course depends on.",
            },
            {
              type: "scenario",
              scenario: "A product manager proposes logging every mouse movement on the platform \"in case it is useful for analytics later\".",
              prompt: "What is the main problem with this proposal?",
              options: [
                "Mouse movements are too large to store at the scale of a whole platform",
                "No purpose is declared, so nothing limits what is kept",
                "Mouse data cannot be analysed with SQL",
                "It becomes a problem when the data is shared outside the college",
              ],
              answer: 1,
              feedback: [
                "Storage cost is not the issue; cheap storage is exactly why the proposal is tempting.",
                "Correct: without a purpose there is no way to decide what is necessary, who may see it or when to delete it.",
                "The analysis tool is irrelevant to whether the collection is justified.",
                "Collecting and holding data is itself processing, with risks such as breaches and function creep, whether or not it is shared.",
              ],
              explain: "Purpose comes first. Collecting data with no defined purpose fails the most basic test of legitimate learning analytics.",
            },
          ],
          takeaways: [
            "Learning analytics is defined by its purpose: understanding and improving learning.",
            "Descriptive, diagnostic, predictive and prescriptive analytics make progressively stronger claims about individuals.",
            "Choose the least intrusive kind of analysis that answers the real question.",
            "Write the question, the decision it informs and who acts on it before collecting anything.",
          ],
        },
        {
          id: "harms-of-learning-analytics",
          title: "How learning analytics can harm learners",
          objectives: [
            "Describe six categories of harm: surveillance, chilling effects, profiling, bias, function creep and breaches",
            "Recognise each harm in a realistic learning analytics scenario",
            "Explain why harms can arise even when every individual decision seems well-intentioned",
          ],
          body: `Most learning analytics projects start with good intentions. Harm usually arrives through small, reasonable-sounding decisions that add up. Naming the categories of harm lets you spot them early, in design reviews and impact assessments, rather than after a complaint.

## Six categories of harm

**1. Surveillance.** Continuous, detailed observation of behaviour changes the relationship between learner and institution. Logging every page view with a timestamp means the institution can reconstruct when a learner studied, for how long, and from which device. Even if nobody looks, the capability exists, and learners who know about it may feel watched.

**2. Chilling effects.** When people believe they are being measured, they change their behaviour. A learner who knows that "time on page" is reported to tutors may leave tabs open instead of reading carefully. A learner who knows forum posts are analysed for "engagement" may stop asking basic questions, which is the very behaviour that helps learning. The measurement distorts what it measures and discourages exploration and honest mistakes.

**3. Profiling and labelling.** A profile is an inference about a person, such as "at risk", "low engagement" or "weak at algebra". Labels are sticky. They can follow a learner across courses and years, shape how staff treat them and become self-fulfilling. A profile also contains information the learner never provided: it is derived, and often wrong.

**4. Bias and unequal error.** Models learn from historical data. If past support went mainly to some groups, or if some learners study at night because they work during the day, a model can treat those patterns as risk signals. The result is unequal error rates: one group is wrongly flagged more often, or genuinely struggling learners in another group are missed.

**5. Function creep.** Data collected to improve a course is later used for something else: disciplinary investigations, attendance enforcement, staff performance reviews or marketing. Each reuse can seem efficient, but learners agreed to, or were told about, the original purpose only.

**6. Breaches and misuse.** Every stored record is something that can leak, be stolen or be looked up by someone curious. A breach of a detailed analytics warehouse exposes far more than a breach of final grades, because it contains behaviour over time.

:::example Worked example: one feature, several harms
Larkspur's platform team proposes an "engagement score" from 0 to 100 for every learner, shown to all tutors and updated hourly. It combines log-ins, minutes active, forum posts and quiz attempts.

- **Surveillance:** hourly updates from activity logs mean continuous monitoring.
- **Chilling effects:** learners who learn offline from printed notes score low, so they may start clicking around just to raise the number.
- **Profiling:** the score becomes a label ("low-engagement learner") visible to every tutor, including ones who do not teach that learner.
- **Bias:** learners with caring responsibilities, unreliable internet or disabilities that make long sessions difficult may score lower without learning less.
- **Function creep:** within a term, someone asks whether the score could decide which learners get a deadline extension.

A redesign that serves the original goal of helping tutors spot learners who need support might show each tutor only their own learners, use a small number of clearly defined signals (missed deadlines, failed quizzes), update weekly and explain each signal to the learner.
:::

## Why good intentions are not enough

Each decision in the engagement-score story was locally sensible. Hourly updates are "more accurate". Showing all tutors is "simpler". Combining signals is "more holistic". Harms emerge from the system, not from any single bad actor. That is why this course relies on structured tools, such as purpose maps, impact assessments and testable requirements, rather than on everyone simply being careful.

:::warning Harm is not only a breach
Treating harm as only a security problem. Encryption and passwords prevent breaches, the sixth category. They do nothing about surveillance, chilling effects, profiling, bias or function creep, which all happen to data that is perfectly secure and used exactly as designed.
:::

## Real-world application

When you review an analytics proposal, go through the six categories one by one and write a sentence for each: "How could this feature cause surveillance? Chilling effects?" and so on. Some answers will be "not plausibly", which is a useful result. The answers that are plausible become rows in the risk register of your impact assessment in Module 5.`,
          keyTerms: [
            {
              term: "Chilling effect",
              definition: "A change in people's behaviour, often self-censorship or caution, caused by knowing they are being observed or measured.",
            },
            {
              term: "Profiling",
              definition: "Using data to evaluate or predict aspects of a person, such as performance, behaviour or reliability.",
            },
            {
              term: "Function creep",
              definition: "Reusing data or a system for purposes beyond those it was collected and justified for.",
            },
          ],
          exercise: {
            type: "match",
            title: "Name the harm",
            prompt: "Match each Larkspur College scenario to the category of harm it best illustrates.",
            pairs: [
              [
                "Course-improvement clickstream data is later requested to investigate a disciplinary complaint",
                "Function creep",
              ],
              [
                "Learners stop posting beginner questions after hearing that forum activity is scored",
                "Chilling effect",
              ],
              [
                "A model flags learners who study late at night, who are disproportionately part-time workers",
                "Bias and unequal error",
              ],
              [
                "A \"low engagement\" label stays on a learner's record into the next academic year",
                "Profiling and labelling",
              ],
              [
                "A minute-by-minute log of every page each learner views is kept indefinitely",
                "Surveillance",
              ],
              ["A misconfigured storage bucket exposes three years of activity logs", "Breach"],
            ],
            explain: "Function creep is reuse for a new purpose. A chilling effect is behaviour changing because of measurement. Bias is unequal error across groups. Profiling is a sticky inference about a person. Surveillance is detailed continuous observation. A breach is unauthorised exposure.",
          },
          check: [
            {
              type: "multi",
              prompt: "Which harms can occur even if the data is perfectly secure and never leaves the institution? Select all that apply.",
              options: [
                "External data breach",
                "Biased profiling",
                "Function creep",
                "Chilling effects",
                "Records lost when a server fails without a backup",
              ],
              answers: [1, 2, 3],
              feedback: [
                "A breach is, by definition, a failure of security, so it does not fit the condition.",
                "Correct: a biased model harms people through its normal, authorised use.",
                "Correct: reuse for a new purpose happens inside the institution.",
                "Correct: learners change behaviour because they know they are measured, regardless of security.",
                "Losing data through a hardware failure is a failure of security (availability), so it does not fit the condition.",
              ],
              explain: "Security controls address breaches. Surveillance, chilling effects, profiling, bias and function creep arise from authorised, intended use, so they need design and governance controls instead.",
            },
          ],
          takeaways: [
            "The six harm categories are surveillance, chilling effects, profiling, bias, function creep and breaches.",
            "Only breaches are mainly a security problem; the others arise from normal, authorised use.",
            "Harm usually emerges from many locally sensible decisions, so it needs structured review.",
            "Use the six categories as a checklist when reviewing any analytics proposal.",
          ],
        },
        {
          id: "power-minors-proportionality",
          title: "Power, minors and proportionate analytics",
          objectives: [
            "Explain why the power asymmetry between institutions and learners changes what is fair",
            "Describe additional considerations when learners are children",
            "Apply a necessity and proportionality test to a monitoring proposal and propose a less intrusive alternative",
          ],
          body: `A learner cannot easily refuse the platform their course runs on. Grades, progression and sometimes visas or funding depend on staying enrolled. That **power asymmetry** is the reason learning analytics needs stricter thinking than, say, analytics on a shopping website, where a customer can simply leave.

## Why power changes the rules

Three features make the learner–institution relationship unequal:

- **Learners depend on the institution.** Their qualification, and often their future, rests on it. "If you don't like it, don't use it" is not a real option.
- **The institution decides.** It sets grades, extensions, support and sometimes discipline. Data that informs those decisions directly affects learners' lives.
- **Information flows one way.** The institution can see detailed learner data; learners usually cannot see what is held about them, or how it is used.

Because of this imbalance, asking for consent is often not a meaningful safeguard in education. A learner who must click "I agree" to access their course has not chosen freely. You will see in Module 3 that the GDPR recognises this explicitly. The practical consequence is that institutions must justify analytics on its merits, through necessity and proportionality, rather than by pointing to a checkbox.

## Learners who are children

When learners are children, the imbalance is larger. Children are less able to understand how data is used, less able to object and more affected by labels that can follow them for years. Data protection law reflects this. The GDPR says children's personal data merits specific protection, and laws such as the US Children's Online Privacy Protection Act (COPPA) set rules for online services that collect personal information from children under 13. Practical implications for design:

- Default to the most protective settings, not the most data-rich ones.
- Avoid profiling and predictions about individual children unless there is a strong, documented justification and human review.
- Write notices that a child of the relevant age can understand.
- Involve parents or guardians where the law or the context requires it, without making them the only safeguard.

## Necessity and proportionality

Before building any monitoring or analytics feature, answer four questions in order:

1. **Is the purpose legitimate?** Would you explain it to learners face to face?
2. **Is it necessary?** Does it actually achieve the purpose, and is there evidence it works?
3. **Is there a less intrusive way?** Could aggregated data, a smaller set of fields, a shorter retention period or a voluntary tool achieve the same aim?
4. **Is it proportionate overall?** Do the benefits to learners clearly outweigh the intrusion and the risks?

:::example Worked example: exam integrity
Larkspur's online exams team is worried about cheating. A vendor offers webcam proctoring with continuous video recording, eye-tracking "suspicion scores" and keystroke logging, enabled by default for every learner.

- **Purpose:** protecting the fairness of assessment is legitimate.
- **Necessity:** the evidence that automated suspicion scores accurately detect cheating is contested, and false flags fall disproportionately on learners with disabilities, unusual environments or poor connections.
- **Less intrusive alternatives:** open-book exam design, question banks that randomise questions, timed release, oral follow-up for a sample of learners, and invigilated rooms on campus for high-stakes exams.
- **Proportionality:** recording learners' homes and logging every keystroke by default is a large intrusion for an uncertain benefit.

A proportionate design changes the assessment first, reserves any remote invigilation for specific high-stakes exams where alternatives are genuinely unavailable, uses human rather than automated judgement, explains the process in advance and offers an alternative arrangement on request.
:::

:::warning Common mistake
Treating "the vendor offers it" or "other institutions do it" as evidence of necessity. Necessity is about your purpose and your learners. A feature can be widespread and still disproportionate for your context.
:::

## The ethical alternative is usually available

Most invasive monitoring has a proportionate alternative that serves the same goal. Keystroke logging to detect disengagement can be replaced by a short weekly self-check. Covert tracking of reading time can be replaced by asking learners which materials were useful. Per-learner league tables can be replaced by showing each learner their own progress against the course's milestones. Your job as a designer is to find that alternative before anyone builds the intrusive version.`,
          keyTerms: [
            {
              term: "Power asymmetry",
              definition: "An imbalance in which one party, here the institution, holds much more control and information than the other, the learner.",
            },
            {
              term: "Necessity",
              definition: "Whether processing actually achieves a legitimate purpose and whether that purpose could reasonably be achieved with less data or intrusion.",
            },
            {
              term: "Proportionality",
              definition: "Whether the benefits of processing clearly outweigh its intrusion into people's lives and the risks to them.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Proportionate or invasive?",
            prompt: "Larkspur College staff have proposed eight practices. Classify each as a proportionate practice or an invasive one that should be replaced with a less intrusive alternative.",
            categories: ["Proportionate", "Invasive: replace it"],
            items: [
              {
                text: "Show each tutor how many of their own learners have missed two or more deadlines this term",
                category: "Proportionate",
              },
              {
                text: "Record all keystrokes during coursework to detect copy-pasting",
                category: "Invasive: replace it",
              },
              {
                text: "Report quiz pass rates per question to the course team so they can fix confusing items",
                category: "Proportionate",
              },
              {
                text: "Enable webcam recording with automated suspicion scores for every online quiz by default",
                category: "Invasive: replace it",
              },
              {
                text: "Let each learner see their own progress against course milestones",
                category: "Proportionate",
              },
              {
                text: "Track learners' location from their phones to verify attendance",
                category: "Invasive: replace it",
              },
              {
                text: "Publish a class leaderboard ranking every learner by time spent on the platform",
                category: "Invasive: replace it",
              },
              {
                text: "Delete raw clickstream events after 90 days and keep only weekly aggregates",
                category: "Proportionate",
              },
            ],
            explain: "Proportionate practices use the minimum data for a clear purpose, limit who sees it and keep it short-lived. Keystroke logging can be replaced by assessment design and plagiarism review of submitted work; default webcam scoring by assessment redesign and targeted, human-led invigilation; phone location tracking by a simple sign-in; and a public leaderboard by private progress views.",
          },
          check: [
            {
              type: "single",
              prompt: "Why is learner consent often a weak safeguard for compulsory learning analytics?",
              options: [
                "Consent forms are too long and too technical for most learners to read properly",
                "Consent can be withdrawn at any time, which would leave gaps in the analytics data",
                "Learners depend on the institution, so they cannot freely refuse",
                "Consent is a lawful basis reserved for special category data such as health",
              ],
              answer: 2,
              feedback: [
                "Long forms are a problem, but even a short, clear form cannot fix the imbalance of power.",
                "Withdrawal is a feature of valid consent, not the reason it is weak. The problem is that many learners cannot freely refuse in the first place.",
                "Correct: where refusing could affect their studies, a learner's agreement is not a free choice.",
                "Consent can be a basis for any personal data; that is not the reason it is weak here.",
              ],
              explain: "Consent must be freely given to be meaningful. When the learner depends on the institution, refusing carries a cost, so analytics must instead be justified as necessary and proportionate.",
            },
            {
              type: "order",
              prompt: "Put the necessity and proportionality questions in the order you should ask them.",
              items: [
                "Is the purpose legitimate?",
                "Is the processing necessary to achieve it?",
                "Is there a less intrusive way to achieve it?",
                "Do the benefits clearly outweigh the intrusion and risks?",
              ],
              explain: "You cannot judge necessity without a legitimate purpose, and you cannot judge overall proportionality until you have looked for less intrusive alternatives.",
            },
          ],
          takeaways: [
            "Learners depend on institutions and cannot easily refuse, so consent is a weak safeguard on its own.",
            "Children need stronger defaults, less profiling and notices they can understand.",
            "Test every feature for legitimacy, necessity, less intrusive alternatives and overall proportionality.",
            "Invasive monitoring almost always has a proportionate alternative that serves the same goal.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Larkspur's course team wants to know whether a redesigned week 2 video improved quiz 2 scores compared with last year. An analyst proposes building a per-learner model that predicts quiz 2 scores.",
            prompt: "What is the least intrusive analysis that answers the team's question?",
            options: [
              "Send each learner who scored low an automatic message",
              "Build the per-learner predictive model as proposed",
              "Collect video playback events for all learners at one-second resolution",
              "Compare this year's aggregated quiz 2 scores with last year's",
            ],
            answer: 3,
            feedback: [
              "This is prescriptive and acts on individuals, which the question does not require.",
              "A predictive model about individuals answers a different question and adds risk without need.",
              "Fine-grained playback events are far more than the question needs.",
              "Correct: a descriptive, aggregated comparison answers the course-improvement question without judging individuals.",
            ],
            explain: "Choose the least intrusive kind of analysis that answers the actual question. Here a descriptive aggregate comparison is enough.",
          },
          {
            type: "single",
            prompt: "Which harm is illustrated when attendance data collected to support learners is later used to decide disciplinary sanctions?",
            options: ["Function creep", "Chilling effect", "Statistical bias", "Breach"],
            answer: 0,
            feedback: [
              "Correct: the data is being reused for a purpose beyond the one it was collected for.",
              "A chilling effect is a change in learner behaviour caused by measurement. It may follow, but it is not what the scenario describes.",
              "Bias is about unequal error across groups, not reuse.",
              "No unauthorised access is described.",
            ],
            explain: "Function creep is the drift of data or systems into new purposes that were never justified or explained to learners.",
          },
          {
            type: "multi",
            prompt: "Which design choices reduce chilling effects on a course discussion forum? Select all that apply.",
            options: [
              "Report only aggregated topic trends to the course team",
              "Do not score or rank learners on the number of posts",
              "Tell learners the analysis covers topic trends, not individual scores",
              "Display each learner's post count next to their name",
              "Keep the forum analysis secret so learners do not change how they post",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Correct: aggregated topic trends help the course team without judging individuals.",
              "Correct: removing per-learner scoring removes the pressure to perform for the metric.",
              "Correct: saying what is and is not measured removes the uncertainty behind self-censorship, provided the analysis really is aggregate.",
              "Public post counts invite comparison and gaming, which increases chilling effects.",
              "Secret monitoring makes uncertainty worse, and learners who suspect it self-censor more. It also breaks transparency duties.",
            ],
            explain: "Chilling effects come from feeling individually measured. Aggregating, avoiding per-learner scores and telling learners that no individual is scored reduce them. Transparency about individual scoring alone could increase them.",
          },
          {
            type: "fill",
            prompt: "Analytics that recommends or automatically triggers an action, such as enrolling flagged learners in a support session, is called ____ analytics.",
            accept: ["prescriptive"],
            explain: "Prescriptive analytics answers \"what should we do?\" and often acts directly on people, which makes it the highest-risk kind.",
          },
          {
            type: "order",
            prompt: "Order these kinds of analytics from the weakest to the strongest claims about individual learners.",
            items: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"],
            explain: "Descriptive reports what happened, diagnostic explains why, predictive estimates future outcomes for people and prescriptive acts on them.",
          },
          {
            type: "short",
            prompt: "A vendor offers Larkspur default-on webcam proctoring with automated suspicion scores for all quizzes. In three or four sentences, explain how you would apply a necessity and proportionality test and what you would recommend.",
            modelAnswer: "The purpose, protecting assessment fairness, is legitimate. But the evidence that automated suspicion scores detect cheating accurately is contested, and false flags fall unequally on some learners, so necessity is doubtful. Less intrusive options exist: redesign assessments to be open-book or randomised, and use human-led invigilation only for specific high-stakes exams. Recording every learner's home by default is disproportionate, so I would recommend assessment redesign first, with targeted, explained, human-reviewed invigilation and an alternative arrangement on request.",
            keyPoints: [
              "Acknowledges the purpose is legitimate",
              "Questions necessity and accuracy of automated scoring",
              "Names less intrusive alternatives such as assessment redesign",
              "Concludes that default-on recording for all is disproportionate and recommends a targeted, human-reviewed approach",
            ],
          },
        ],
      },
    },
    {
      id: "principles-to-requirements",
      title: "From principles to engineering requirements",
      summary: "The data protection principles and privacy by design and by default, rewritten as testable requirements that code can enforce.",
      lessons: [
        {
          id: "data-protection-principles",
          title: "Data protection principles for analytics",
          objectives: [
            "Explain each principle in GDPR Article 5 in terms of learning analytics",
            "Describe what data protection by design and by default (Article 25) asks of engineers",
            "Match principles to concrete design decisions",
          ],
          body: `Data protection law in many countries rests on a short list of principles. The clearest statement is Article 5 of the EU General Data Protection Regulation (GDPR), which the UK keeps in its own UK GDPR. Even if your organisation is not subject to the GDPR, these principles are a well-tested checklist for any system that handles learner data. This lesson explains each one in analytics terms. Module 3 explains when the law itself applies.

## The principles in Article 5

Article 5(1) lists six principles and Article 5(2) adds accountability.

| Principle | What Article 5 requires (paraphrased) | What it means for learning analytics |
|---|---|---|
| **Lawfulness, fairness and transparency** | Process data lawfully, fairly and transparently in relation to the person | Have a lawful basis, avoid uses learners would not reasonably expect, and tell them clearly what happens |
| **Purpose limitation** | Collect for specified, explicit and legitimate purposes, and do not reuse in incompatible ways | Write down each purpose before collecting; block reuse such as discipline or marketing unless separately justified |
| **Data minimisation** | Adequate, relevant and limited to what is necessary | Collect the fields each purpose needs and nothing else |
| **Accuracy** | Accurate and, where necessary, kept up to date | Correct wrong records; label inferences and predictions as estimates, not facts |
| **Storage limitation** | Keep identifiable data no longer than necessary | Set retention periods per data type and delete or aggregate on schedule |
| **Integrity and confidentiality** | Appropriate security, including against unauthorised access and loss | Access control, encryption, audit logs and secure deletion |
| **Accountability** | The controller is responsible for, and must be able to demonstrate, compliance | Keep records: purpose maps, impact assessments, access reviews and test results |

Two words in that table deserve emphasis. **Necessary** in data minimisation and storage limitation is a high bar: "useful" or "interesting" is not the same as necessary. **Demonstrate** in accountability means you need evidence, not good intentions. A test suite that proves the dashboard never shows groups below five learners is evidence. A slide saying "we take privacy seriously" is not.

## Data protection by design and by default

Article 25 turns the principles into an engineering duty. **By design** (Article 25(1)) means building appropriate technical and organisational measures into the system from the start, taking into account the state of the art, cost and the risks to people. The Article gives pseudonymisation as an example of such a measure, and names data minimisation as a principle the measures should implement.

**By default** (Article 25(2)) means that, out of the box, only the personal data necessary for each specific purpose is processed. Article 25(2) applies this to four dimensions:

- the **amount** of data collected;
- the **extent** of processing;
- the **period** of storage;
- its **accessibility**. Personal data should not, by default, be made accessible to an indefinite number of people without the individual's intervention.

For an analytics product, "by default" is concrete. A new course should start with individual-level views switched off, the shortest sensible retention period, aggregate dashboards with small groups suppressed, and no third-party sharing. Anything more permissive should require a deliberate, recorded decision.

:::example Worked example: defaults on a new course dashboard
Larkspur's dashboard has these settings when a tutor creates a course:

\`\`\`json
{
  "individualViewsEnabled": true,
  "retentionDays": 1825,
  "minGroupSize": 1,
  "shareWithThirdParties": true
}
\`\`\`

Every one of these defaults favours data over learners. A privacy-by-default version is:

\`\`\`json
{
  "individualViewsEnabled": false,
  "retentionDays": 365,
  "minGroupSize": 5,
  "shareWithThirdParties": false
}
\`\`\`

A tutor who genuinely needs individual views can turn them on, but the decision is now visible, recorded and justified, rather than silently inherited. The threshold of 5 and the 365 days are Larkspur's own policy choices, not numbers set by any law.
:::

:::warning Common mistake
Reading "by default" as "a privacy setting exists somewhere". If the protective option has to be found and switched on by each user, the default is not protective. Most people never change defaults, so the default is the design.
:::

## Real-world application

Principles become useful when they produce decisions. In design reviews, take one principle at a time and ask what it changes in this feature. Purpose limitation might add a "purpose" field to every analytics query. Storage limitation might add a nightly retention job. Accountability might add a test that fails the build if a new event field has no declared purpose. The next lesson shows how to write those decisions as requirements that code can check.`,
          keyTerms: [
            {
              term: "Accountability",
              definition: "The duty to be responsible for compliance and to be able to demonstrate it with evidence.",
            },
            {
              term: "Data protection by design",
              definition: "Building technical and organisational measures that implement the principles into a system from the start (GDPR Article 25(1)).",
            },
            {
              term: "Data protection by default",
              definition: "Ensuring that, without user action, only the data necessary for each purpose is processed, stored and made accessible (GDPR Article 25(2)).",
            },
          ],
          exercise: {
            type: "match",
            title: "Principle to engineering decision",
            prompt: "Match each Article 5 principle to the engineering decision that most directly implements it.",
            pairs: [
              [
                "Purpose limitation",
                "Every analytics query must declare one of the registered purposes, and queries for other purposes are rejected",
              ],
              [
                "Data minimisation",
                "The event collector drops any field not listed in the schema for that event type",
              ],
              [
                "Storage limitation",
                "A nightly job deletes raw clickstream events older than 90 days",
              ],
              [
                "Accuracy",
                "Risk scores are labelled as estimates, and learners can ask for incorrect records to be corrected",
              ],
              [
                "Integrity and confidentiality",
                "Analytics data is encrypted at rest and access is restricted by role",
              ],
              [
                "Accountability",
                "The build fails if the purpose map, impact assessment or suppression tests are missing",
              ],
            ],
            explain: "Each principle maps to a mechanism: purpose checks on queries, allowlists at collection, scheduled deletion, labelled estimates with correction routes, security controls and evidence that the controls exist and work.",
          },
          check: [
            {
              type: "multi",
              prompt: "Article 25(2) applies data protection by default to which dimensions? Select all that apply.",
              options: [
                "The security of the data",
                "The lawful basis chosen for the processing",
                "The amount of data collected",
                "The period of storage",
                "The accuracy of the data",
              ],
              answers: [2, 3],
              feedback: [
                "Security is required by other provisions, such as Article 32. It is not one of the Article 25(2) dimensions.",
                "The lawful basis is chosen under Article 6. It is not one of the dimensions Article 25(2) names for defaults.",
                "Correct: only necessary data should be collected by default.",
                "Correct: storage should be no longer than necessary by default.",
                "Accuracy is an Article 5 principle, but it is not one of the dimensions Article 25(2) names for defaults.",
              ],
              explain: "Article 25(2) names four dimensions: the amount of data collected, the extent of processing, the period of storage and accessibility.",
            },
            {
              type: "single",
              prompt: "Which piece of evidence best demonstrates accountability for a dashboard's small-group rule?",
              options: [
                "The fact that nobody has complained",
                "An automated test that fails if a group below the threshold is rendered",
                "A verbal assurance from the developer who built it",
                "A statement in the privacy policy that the dashboard hides small groups of learners",
              ],
              answer: 1,
              feedback: [
                "Absence of complaints is not evidence: affected learners may not know.",
                "Correct: an automated, repeatable test is evidence that the control exists and works.",
                "Assurances cannot be checked and do not survive staff changes.",
                "A policy statement says what should happen; it is not evidence that the control works.",
              ],
              explain: "Accountability means being able to demonstrate compliance. Tests, logs and documented assessments are demonstrable; intentions are not.",
            },
          ],
          takeaways: [
            "Article 5 gives seven principles: lawfulness, fairness and transparency; purpose limitation; minimisation; accuracy; storage limitation; integrity and confidentiality; accountability.",
            "\"Necessary\" is a high bar: useful or interesting data is not automatically necessary.",
            "By default, only necessary data is collected, processed, stored and made accessible, without users having to opt in to protection.",
            "Accountability requires evidence, such as tests and documented assessments.",
          ],
          resources: [
            {
              title: "GDPR Article 25: Data protection by design and by default",
              url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
              note: "Official text on EUR-Lex; see Article 25. Full text of the by-design and by-default duty",
            },
          ],
        },
        {
          id: "testable-privacy-requirements",
          title: "Writing privacy requirements that code can test",
          objectives: [
            "Rewrite a vague privacy goal as a specific, testable requirement",
            "Implement an ingestion allowlist that enforces data minimisation",
            "Implement automated checks for privacy-protective defaults",
          ],
          body: `"The system shall respect learner privacy" cannot be tested, so it cannot be demonstrated, so it does not support accountability. Engineering teams already know how to turn fuzzy goals into precise ones: write requirements with a measurable condition and an acceptance test. Privacy goals deserve the same treatment.

## Anatomy of a testable requirement

A good privacy requirement names the **principle** it serves, a **specific condition** and a **test** that would fail if the condition is broken.

| Principle | Vague goal | Testable requirement | Acceptance test |
|---|---|---|---|
| Minimisation | Collect only what we need | The collector stores only fields listed in the event schema for that event type | Send an event with an extra \`ipAddress\` field; the stored record has no \`ipAddress\` |
| Minimisation | Do not collect odd events | Events of unregistered types are rejected | Send type \`"mouse.moved"\`; nothing is stored |
| Storage limitation | Do not keep data forever | Raw events older than 90 days are deleted daily | Insert an event dated 91 days ago, run the job, query returns 0 rows |
| By default | Protective settings | New courses start with individual views off and minimum group size 5 or more | Create a course; inspect its configuration |
| Confidentiality | Restrict access | Tutors can query only learners enrolled in courses they teach | Tutor A requests course B data; request is denied and logged |

Notice that the acceptance tests use synthetic data and can run automatically on every build. That turns a policy into a control.

## Enforcing minimisation at the front door

The most reliable place to enforce data minimisation is **ingestion**, where events enter your system. If a field is never stored, it can never leak, be reused or need deleting. An **allowlist** names the permitted fields for each event type; everything else is dropped. This is safer than a blocklist ("drop email and IP"), because a blocklist silently accepts new sensitive fields that someone adds later.

\`\`\`javascript
const SCHEMA = {
  "quiz.completed": ["learnerRef", "quizId", "score", "week"],
  "video.viewed": ["learnerRef", "videoId", "percentWatched", "week"],
};

function ingest(event) {
  // Object.hasOwn: a plain lookup would also find inherited names such as "constructor".
  const allowed = Object.hasOwn(SCHEMA, event.type) ? SCHEMA[event.type] : null;
  if (!allowed) return null; // unregistered event type: reject
  const stored = { type: event.type };
  for (const field of allowed) {
    if (Object.hasOwn(event, field)) stored[field] = event[field];
  }
  return stored;
}

const raw = {
  type: "quiz.completed",
  learnerRef: "p-7f3a",
  quizId: "quiz-03",
  score: 0.45,
  week: 3,
  ipAddress: "203.0.113.7",
  email: "learner-0042@example.edu",
};
console.log(ingest(raw));
// { type: 'quiz.completed', learnerRef: 'p-7f3a', quizId: 'quiz-03', score: 0.45, week: 3 }
\`\`\`

The incoming event carried an IP address and an email address. Neither is needed to analyse quiz difficulty, so neither is stored. \`learnerRef\` is a pseudonym rather than a name, which you will learn to generate in Module 6.

:::example Worked example: from goal to test
Goal: "Do not show tiny groups on the dashboard." Requirement: "Any dashboard cell computed from fewer than 5 distinct learners is displayed as 'suppressed' and its value is not sent to the browser." Test: build a synthetic course with a group of 3 learners, render the dashboard data, assert that the response contains no numeric value for that group. The phrase "not sent to the browser" matters: hiding a number with CSS still lets anyone read it from the network response.
:::

:::warning Requirements that stop at the screen
Writing requirements only about the user interface. Privacy requirements must hold at the data layer and the API, because people can bypass the interface. A suppressed cell that still arrives in the JSON response is not suppressed.
:::

## Checking defaults automatically

Defaults drift. A developer changes a constant for a demo and forgets to change it back. A test that inspects the default configuration catches that drift before it ships. The checker must also fail closed: a missing setting counts as a broken rule, because \`undefined > 365\` is false and a naive comparison would let it pass. Some teams write \`null\` to mean "no limit", and \`null <= 365\` is true in JavaScript, so check that the value is a number before you compare it. Your exercise asks you to write both pieces: the ingestion allowlist and a defaults checker that returns the list of rules a configuration breaks. Returning a list of named violations, rather than a single true or false, gives reviewers an actionable report.

## Real-world application

Keep privacy requirements in the same backlog and test suite as functional requirements, with the principle as a tag. When an auditor, a data protection officer or a worried parent asks how you know the dashboard protects small groups, you can point to the requirement, the test and the latest passing build. That is accountability in practice.`,
          keyTerms: [
            {
              term: "Testable requirement",
              definition: "A requirement with a specific condition and an acceptance test that fails when the condition is broken.",
            },
            {
              term: "Allowlist",
              definition: "An explicit list of permitted items; anything not listed is rejected. Safer than a blocklist for data minimisation.",
            },
            {
              term: "Ingestion",
              definition: "The point where data enters a system, such as an event collector or API endpoint.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Enforce minimisation and protective defaults",
            prompt: `Implement two functions for Larkspur's analytics service.

1. \`minimiseEvent(event, schema)\`: \`schema\` maps event types to arrays of allowed field names. If \`event.type\` is not in the schema, return \`null\`. Otherwise return a **new** object containing \`type\` plus only the allowed fields that are present on the event. Do not modify the input.
2. \`checkDefaults(config)\`: return an array of violation names, in this order, for each rule the configuration breaks:
   - \`"individual-views"\` if \`individualViewsEnabled\` is not \`false\`
   - \`"retention"\` unless \`retentionDays\` is a number that is 365 or less
   - \`"min-group-size"\` unless \`minGroupSize\` is a number that is 5 or more
   - \`"third-party-sharing"\` if \`shareWithThirdParties\` is not \`false\`

A missing or \`null\` setting breaks its rule. A fully compliant configuration returns an empty array.`,
            starter: `function minimiseEvent(event, schema) {
  // Return null for unknown types; otherwise keep type + allowed fields only
  return event;
}

function checkDefaults(config) {
  const violations = [];
  // Add a violation name for each broken rule, in the order listed
  return violations;
}`,
            solution: `function minimiseEvent(event, schema) {
  const allowed = Object.hasOwn(schema, event.type) ? schema[event.type] : null;
  if (!allowed) return null;
  const out = { type: event.type };
  for (const field of allowed) {
    if (Object.prototype.hasOwnProperty.call(event, field)) out[field] = event[field];
  }
  return out;
}

function checkDefaults(config) {
  const violations = [];
  if (config.individualViewsEnabled !== false) violations.push("individual-views");
  const { retentionDays, minGroupSize } = config;
  if (!(typeof retentionDays === "number" && retentionDays <= 365)) violations.push("retention");
  if (!(typeof minGroupSize === "number" && minGroupSize >= 5)) violations.push("min-group-size");
  if (config.shareWithThirdParties !== false) violations.push("third-party-sharing");
  return violations;
}`,
            tests: [
              {
                name: "drops fields that are not allowlisted",
                check: "(() => { const s = { \"quiz.completed\": [\"learnerRef\", \"quizId\", \"score\"] }; const r = minimiseEvent({ type: \"quiz.completed\", learnerRef: \"p-1\", quizId: \"q3\", score: 0.5, ipAddress: \"203.0.113.7\", email: \"learner-0042@example.edu\" }, s); return r && JSON.stringify(r) === JSON.stringify({ type: \"quiz.completed\", learnerRef: \"p-1\", quizId: \"q3\", score: 0.5 }); })()",
              },
              {
                name: "rejects unregistered event types",
                check: "minimiseEvent({ type: \"mouse.moved\", x: 10, y: 20 }, { \"quiz.completed\": [\"score\"] }) === null",
              },
              {
                name: "rejects inherited names such as constructor",
                check: "(() => { try { return minimiseEvent({ type: \"constructor\" }, {}) === null; } catch (e) { return false; } })()",
              },
              {
                name: "treats missing settings as violations",
                check: "JSON.stringify(checkDefaults({ individualViewsEnabled: false, shareWithThirdParties: false })) === JSON.stringify([\"retention\", \"min-group-size\"])",
              },
              {
                name: "treats null settings as violations",
                check: "JSON.stringify(checkDefaults({ individualViewsEnabled: false, retentionDays: null, minGroupSize: null, shareWithThirdParties: false })) === JSON.stringify([\"retention\", \"min-group-size\"])",
              },
              {
                name: "does not modify the original event",
                check: "(() => { const e = { type: \"video.viewed\", videoId: \"v1\", email: \"x@example.edu\" }; minimiseEvent(e, { \"video.viewed\": [\"videoId\"] }); return e.email === \"x@example.edu\"; })()",
              },
              {
                name: "reports every violation in order",
                check: "JSON.stringify(checkDefaults({ individualViewsEnabled: true, retentionDays: 1825, minGroupSize: 1, shareWithThirdParties: true })) === JSON.stringify([\"individual-views\", \"retention\", \"min-group-size\", \"third-party-sharing\"])",
              },
              {
                name: "accepts a protective configuration",
                check: "checkDefaults({ individualViewsEnabled: false, retentionDays: 365, minGroupSize: 5, shareWithThirdParties: false }).length === 0",
              },
            ],
            hints: [
              "Check Object.hasOwn(schema, event.type) before reading the allowed list; if it is false, return null.",
              "Build a fresh object starting with { type: event.type } and copy only fields that exist on the event.",
              "In checkDefaults, use four separate if statements so that every broken rule is reported, not just the first.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A collector uses a blocklist that drops `email` and `ipAddress`. Six months later, a front-end developer adds a `deviceLocation` field to every event for debugging.",
              prompt: "What happens, and what would have prevented it?",
              options: [
                "The collector crashes, so no data is stored",
                "Nothing changes, because location is not personal data",
                "deviceLocation is stored silently; an allowlist would have dropped it",
                "deviceLocation is dropped because blocklists reject unknown fields",
              ],
              answer: 2,
              feedback: [
                "Extra fields do not normally break a collector, which is why the problem goes unnoticed.",
                "Location linked to a learner is personal data, and often sensitive.",
                "Correct: a blocklist only drops what it names, so new fields pass through. An allowlist only keeps what it names.",
                "Blocklists do the opposite: they accept anything not explicitly listed.",
              ],
              explain: "Allowlists fail safe: a new, unreviewed field is dropped until someone deliberately adds it to the schema with a purpose.",
            },
          ],
          takeaways: [
            "A testable privacy requirement names the principle, a specific condition and an automated acceptance test.",
            "Enforce minimisation at ingestion with an allowlist so unneeded fields are never stored.",
            "Privacy requirements must hold at the data and API layers, not only in the interface.",
            "Automated checks on default configuration catch drift before it ships.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which Article 5 principle is most directly breached when a college keeps identifiable clickstream logs for ten years \"in case they are useful\"?",
            options: ["Accuracy", "Integrity and confidentiality", "Lawfulness", "Storage limitation"],
            answer: 3,
            feedback: [
              "Accuracy concerns whether data is correct, not how long it is kept.",
              "Security is a separate principle; the logs could be perfectly secure and still kept too long.",
              "Lawfulness may also be in doubt, but the most direct problem is the retention period.",
              "Correct: identifiable data is kept far longer than any defined purpose requires.",
            ],
            explain: "Storage limitation requires that identifiable data is kept no longer than necessary for its purposes.",
          },
          {
            type: "multi",
            prompt: "Which are good examples of privacy-protective defaults for a new course analytics dashboard? Select all that apply.",
            options: [
              "Groups smaller than the policy threshold suppressed",
              "Individual-learner views switched on, so tutors can find who needs help",
              "Every event field collected now, so later questions can be answered",
              "Sharing data with the analytics vendor switched off until approved",
            ],
            answers: [0, 3],
            feedback: [
              "Correct: small-cell suppression is on from the start.",
              "More intrusive views should be off until someone deliberately enables them for a stated purpose, not on by default.",
              "Collecting everything in case it is useful later is the opposite of a protective default: by default only necessary data is collected.",
              "Correct: data does not leave for a new recipient unless someone makes a deliberate, reviewed choice.",
            ],
            explain: "By default, only necessary data is collected, processed, stored and made accessible. Permissive settings, such as individual views or vendor sharing, should require an active choice.",
          },
          {
            type: "fill",
            prompt: "A list of permitted fields, where anything not listed is dropped, is called an ____.",
            accept: ["allowlist", "allow list", "allow-list", "whitelist"],
            explain: "An allowlist fails safe: new or unexpected fields are rejected until someone adds them deliberately with a purpose.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the condition so that the function rejects events whose type is not in the schema.",
            code: `function ingest(event, schema) {
  const allowed = Object.hasOwn(schema, event.type) ? schema[event.type] : undefined;
  if (____) return null;
  // ...copy allowed fields
}`,
            accept: [
              "!allowed",
              "allowed === undefined",
              "allowed == undefined",
              "allowed == null",
              "typeof allowed === \"undefined\"",
              "typeof allowed === 'undefined'",
              "!Object.hasOwn(schema, event.type)",
            ],
            explain: "If the type has no own entry in the schema, allowed is undefined, and the event should be rejected. Checking own properties matters: schema[event.type] or event.type in schema would treat inherited keys such as \"constructor\" as known types.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This defaults checker should report every broken rule, but it reports at most one. Click the line that causes the problem.",
            code: `function checkDefaults(c) {
  const v = [];
  if (c.individualViewsEnabled !== false) v.push("individual-views");
  else if (!(typeof c.retentionDays === "number" && c.retentionDays <= 365)) v.push("retention");
  if (!(typeof c.minGroupSize === "number" && c.minGroupSize >= 5)) v.push("min-group-size");
  return v;
}`,
            answerLine: 4,
            fix: "  if (!(typeof c.retentionDays === \"number\" && c.retentionDays <= 365)) v.push(\"retention\");",
            explain: "The else makes the retention check run only when individual views are already off, so a config that breaks both rules reports only one. Each rule needs its own independent if.",
          },
          {
            type: "scenario",
            scenario: "A dashboard hides groups of fewer than five learners by setting `display: none` on those table cells. The full counts are still included in the JSON the browser downloads.",
            prompt: "Does this meet the requirement \"groups below five are not disclosed\"?",
            options: [
              "No: the counts can still be read from the network response",
              "Yes, as long as the dashboard requires a log-in",
              "Yes: the numbers are not visible on screen",
              "No, because a screen reader would still announce the hidden numbers",
            ],
            answer: 0,
            feedback: [
              "Correct: anyone can read the counts from the network response or page source. Suppression must happen on the server, before data is sent.",
              "Logged-in users are exactly the people who could read the hidden numbers.",
              "Visibility on screen is not the same as non-disclosure; the data has been sent.",
              "display: none also hides content from screen readers. The real problem is that the data was sent at all.",
            ],
            explain: "Privacy requirements must be enforced at the data and API layers. Interface-only controls are bypassed by inspecting the response.",
          },
        ],
      },
    },
    {
      id: "legal-landscape",
      title: "The legal landscape: an engineer's orientation",
      summary: "What FERPA, COPPA and the GDPR and UK GDPR cover, the roles they define, and how to describe them accurately without overstating them. This is orientation, not legal advice.",
      lessons: [
        {
          id: "ferpa-orientation",
          title: "FERPA: student records in the United States",
          objectives: [
            "Describe which institutions FERPA applies to and what rights it gives parents and eligible students",
            "Explain the school official exception at a high level, including the conditions for outside providers",
            "Distinguish accurate statements about FERPA from overstatements",
          ],
          body: `:::key This is not legal advice
This module gives engineers and designers an accurate orientation to several laws so that you can ask the right questions and recognise when to involve experts. It is not legal advice. Laws change, apply differently to different organisations and depend on facts. For any real system, your organisation's legal counsel, data protection officer or privacy office makes the final call.
:::

The **Family Educational Rights and Privacy Act (FERPA)** is a US federal law about the privacy of student education records. Its statute is 20 U.S.C. § 1232g and its regulations are 34 CFR Part 99. The U.S. Department of Education's Student Privacy Policy Office publishes official guidance at studentprivacy.ed.gov, which is the best primary source for engineers.

## Who it applies to

According to the regulations (34 CFR 99.1), FERPA applies to educational agencies and institutions to which funds have been made available under programs administered by the U.S. Secretary of Education. In practice this covers most public schools and districts and most colleges and universities in the US. It is not a general privacy law for every education technology company. A vendor is affected because of its relationship with a school, which you will see below.

## What it protects and the rights it gives

FERPA protects **education records**: broadly, records directly related to a student and maintained by the institution or by a party acting for it. Learning analytics data held by or for a school, such as LMS activity linked to a student, can fall within this.

The Department describes three core rights for parents:

- to **inspect and review** the student's education records;
- to **seek to have the records amended**;
- to have **some control over the disclosure** of personally identifiable information (PII) from the records.

When a student turns 18 or attends a postsecondary institution at any age, these rights transfer to the student, who becomes an **eligible student**.

## Disclosure, consent and the school official exception

Generally, a school needs signed and dated written consent from a parent or eligible student before disclosing PII from education records (34 CFR 99.30). The regulations then list exceptions. The one that matters most for analytics vendors is the **school official exception**: schools may disclose to school officials with a **legitimate educational interest**. The school's annual notice of FERPA rights must set out its criteria for who counts as a school official and what counts as a legitimate educational interest.

Outside parties, such as a contractor running an analytics platform, can be treated as school officials only if, in the Department's words, they perform an institutional service or function for which the institution would otherwise use employees, are under the **direct control** of the institution with respect to the use and maintenance of education records, and use the PII only for the purposes of the disclosure, subject to FERPA's limits on redisclosure. Department guidance recommends a written agreement as best practice, and notes that appropriate contract terms can establish the required direct control.

:::example Worked example: what this means for a vendor's analytics
Larkspur has a sister campus in the US, which we will call Larkspur US (fictional). It uses a vendor's platform under the school official exception. The vendor's data team wants to use activity data from all its school customers to train a general engagement model that it will sell to other customers.

An engineer reading the guidance carefully would raise a flag: the data was disclosed for the school's purposes, under the school's direct control. Reusing it for the vendor's own product looks outside the purpose of the disclosure. The engineer's job is not to decide the legal answer but to stop the pipeline, describe the data flow precisely and route the question to the school's privacy office and the vendor's counsel.
:::

## Directory information and de-identified data

Schools may disclose **directory information**, such as a name or enrolment status, without consent if they have given public notice and allowed parents and eligible students to opt out (34 CFR 99.37). FERPA also allows release of records after removing PII, once a **reasonable determination** has been made that a student's identity is not personally identifiable, taking into account single or multiple releases and other reasonably available information (34 CFR 99.31(b)(1)). This is why small-cell suppression, covered in Module 7, matters to US institutions: a table with a cell of one student can identify that student.

:::warning Overstating FERPA
Overstating the law in either direction. "FERPA forbids all analytics" is false; schools routinely analyse their own records and use providers under the exceptions. "FERPA does not apply to us because we are a vendor" is also misleading; the vendor's use of the data is constrained by the conditions of the disclosure. Describe only what you can point to in the official guidance.
:::

## Real-world application

When you build analytics for a US school, ask early: are we acting as a school official, and under what written terms? What does the school's annual notice say? Will any output leave the school's direct control, and is it truly de-identified? Write down the answers, with links to the guidance you relied on, in your impact assessment.`,
          keyTerms: [
            {
              term: "Education records",
              definition: "Under FERPA, broadly, records directly related to a student and maintained by an educational agency or institution or a party acting for it.",
            },
            {
              term: "Eligible student",
              definition: "Under FERPA, a student who is 18 or attends a postsecondary institution; FERPA rights transfer from parents to them.",
            },
            {
              term: "School official exception",
              definition: "A FERPA exception allowing disclosure without consent to school officials with a legitimate educational interest, including qualifying outside providers.",
            },
            {
              term: "Directory information",
              definition: "Information such as a student's name that a school may disclose without consent after giving notice and an opportunity to opt out.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Accurate or overstated?",
            prompt: "Classify each statement about FERPA as accurate (supported by the Department of Education's guidance) or overstated or wrong.",
            categories: ["Accurate", "Overstated or wrong"],
            items: [
              {
                text: "FERPA rights transfer to the student when they turn 18 or attend a postsecondary institution",
                category: "Accurate",
              },
              {
                text: "Parents have a right to inspect and review their child's education records",
                category: "Accurate",
              },
              {
                text: "An outside provider can be a school official if, among other conditions, it is under the school's direct control regarding the records",
                category: "Accurate",
              },
              {
                text: "A school's annual notice must state its criteria for school officials and legitimate educational interest",
                category: "Accurate",
              },
              {
                text: "FERPA bans schools from analysing student data",
                category: "Overstated or wrong",
              },
              {
                text: "FERPA applies to every company that offers an education app, whether or not it works with a school",
                category: "Overstated or wrong",
              },
              {
                text: "Once a vendor receives data under the school official exception, it may use it for any product it likes",
                category: "Overstated or wrong",
              },
              {
                text: "FERPA requires every analytics dashboard to suppress counts below exactly 10",
                category: "Overstated or wrong",
              },
            ],
            explain: "FERPA gives parents and eligible students rights over education records and limits disclosure, with exceptions such as the school official exception. It does not ban analytics, it applies to funded agencies and institutions rather than all app makers, it limits providers to the purposes of the disclosure, and it does not set a fixed cell-size number.",
          },
          check: [
            {
              type: "single",
              prompt: "A 17-year-old high school student's mother asks to inspect the analytics records the school holds about her child. Under FERPA, who generally holds the right to inspect?",
              options: [
                "The vendor, because it hosts and maintains the analytics records",
                "The parent, as the student is not yet an eligible student",
                "The student, because the records are about the student",
                "Nobody, because analytics logs are not education records under FERPA",
              ],
              answer: 1,
              feedback: [
                "The rights belong to the parent or eligible student; the vendor acts for the school.",
                "Correct: rights transfer to the student only at 18 or on attending a postsecondary institution.",
                "Rights transfer to the student only when they become an eligible student.",
                "Analytics data linked to a student and maintained by or for the school can be an education record.",
              ],
              explain: "Before a student becomes an eligible student, FERPA rights, including inspection, belong to the parent.",
            },
          ],
          takeaways: [
            "FERPA applies to educational agencies and institutions that receive funds under Department of Education programs.",
            "Parents, and eligible students from 18 or postsecondary, can inspect records, seek amendment and control some disclosures.",
            "Providers acting as school officials must meet conditions including direct control and use only for the disclosure's purposes.",
            "Describe the law at the level you can verify, and route real decisions to legal or privacy experts.",
          ],
          resources: [
            {
              title: "Who is a school official under FERPA?",
              url: "https://studentprivacy.ed.gov/faq/who-school-official-under-ferpa",
              note: "Department of Education FAQ on the school official exception",
            },
          ],
        },
        {
          id: "coppa-orientation",
          title: "COPPA: children under 13 online",
          objectives: [
            "Describe which operators COPPA applies to and its core requirement of verifiable parental consent",
            "Explain when a school may consent on behalf of parents, and where that authority stops",
            "Apply the FTC's school guidance to analytics scenarios",
          ],
          body: `The **Children's Online Privacy Protection Act (COPPA)** is a US federal law enforced by the Federal Trade Commission (FTC) through the COPPA Rule. Where FERPA regulates schools, COPPA regulates **operators** of online services. For anyone building learning tools used by young children, it is essential context. As with the rest of this module, this is orientation, not legal advice.

## Who it applies to

According to the FTC's official guidance, COPPA applies to operators of commercial websites and online services, including mobile apps and connected devices, that are **directed to children under 13** and collect personal information from them. It also applies to operators of general-audience services that have **actual knowledge** that they are collecting personal information from children under 13, and to services with actual knowledge that they collect personal information directly from users of another service that is directed to children.

The core obligation is that operators must generally obtain **verifiable parental consent** before collecting personal information from a child, unless one of the Rule's exceptions applies. The Rule also covers notices, parents' ability to review and delete their child's information, data security and data retention.

The FTC amended the COPPA Rule in 2025. The amendments were published in the Federal Register on 22 April 2025 and took effect on 23 June 2025, and regulated operators had until **22 April 2026** to comply with most of them. Three changes matter most for learning analytics:

- **Separate consent for third-party disclosure.** Where disclosure to third parties is not integral to the service, parents must be able to consent to collection without consenting to disclosure, and the operator needs separate verifiable parental consent for the disclosure (16 CFR 312.5(a)(2)).
- **A written data retention policy.** Operators may keep a child's information only as long as reasonably necessary for the purposes it was collected for, not indefinitely, under a written policy stating those purposes, the business need and a deletion timeframe (16 CFR 312.10). Module 8's retention schedule applies the same discipline.
- **A written information security programme**, with safeguards appropriate to the sensitivity of children's information (16 CFR 312.8).

Before relying on any specific requirement, check the current Rule and the FTC's guidance pages, which the FTC itself recommends.

## COPPA and schools

The FTC's guidance has a section on schools that matters greatly for learning analytics. In summary:

- A school may act as the parent's agent and **consent on the parent's behalf** to an operator collecting students' personal information, where the service is provided for the **use and benefit of the school**. The FTC describes the school's ability to consent as limited to the educational context.
- If the operator uses or discloses the information for its **own commercial purposes**, the school cannot consent for that; the operator needs parental consent.
- The operator must give the school the same notice it would give a parent and, on request, describe the data collected, let the school review and delete a child's information, and let the school stop further collection or use.
- The FTC says operators should not shift COPPA responsibility to schools in their terms of service: the operator is responsible for complying with the Rule.
- The FTC recommends that the school or district, rather than an individual teacher, decides whether a service's practices are appropriate, and suggests, as a best practice, telling parents which services the school has consented to.

:::example Worked example: an analytics feature in a primary maths app
A maths practice app is used by Larkspur's (fictional) partner primary school with pupils aged 8 to 10. The school's district consented on parents' behalf for classroom use. The app team proposes three analytics features:

1. A teacher dashboard showing which skills the class has mastered. This serves the school's educational purpose, so it fits within the school's consent.
2. Using pupils' practice data to build a profile used to target advertisements for paid tutoring at families. This is the operator's own commercial purpose. The school cannot consent to it, and in a design review it should be stopped outright.
3. Pooling anonymised error patterns to improve the app's questions for all schools. This is a grey area that depends on how the data is processed, whether it is still personal information, and the current Rule. The engineer's job is to document the data flow precisely and escalate the question, not to decide it.
:::

:::warning Common mistake
Assuming that "the school signed up, so we have consent for everything". School consent is limited to the educational context and to the school's use and benefit. Any commercial reuse, such as advertising, building marketing profiles or selling insights, falls outside it.
:::

## How COPPA shapes design

Even where COPPA's precise application needs legal advice, its logic gives clear design defaults for services used by young children:

- Collect the minimum personal information the educational function needs.
- Separate educational processing from any commercial processing, technically and contractually.
- Build the tools that let a school review and delete a child's information and stop further collection, because the operator must provide them on request.
- Set and enforce retention limits.
- Never use pupils' data for behavioural advertising.

Many US states also have their own student privacy laws that add further limits. When you work in this space, ask your counsel which state laws apply in addition to COPPA and FERPA.`,
          keyTerms: [
            {
              term: "Operator",
              definition: "Under COPPA, a person or business that operates a commercial website or online service and collects personal information from users.",
            },
            {
              term: "Verifiable parental consent",
              definition: "Consent obtained by a method reasonably designed to ensure that the person consenting is the child's parent.",
            },
            {
              term: "School-authorised consent",
              definition: "FTC guidance that a school may consent on parents' behalf for a service used for the school's educational purposes, but not for the operator's own commercial purposes.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Within the school's consent, or not?",
            prompt: "An app directed to children under 13 is used by a school that has consented on parents' behalf for classroom use. Following the FTC's school guidance, classify each proposed use.",
            categories: [
              "Within the school's educational consent",
              "Outside it: school consent does not cover this",
            ],
            items: [
              {
                text: "Showing the teacher which spelling skills each pupil has practised",
                category: "Within the school's educational consent",
              },
              {
                text: "Storing pupils' spelling attempts so the teacher can see progress over the term",
                category: "Within the school's educational consent",
              },
              {
                text: "Producing a class-level report of common mistakes for the teacher",
                category: "Within the school's educational consent",
              },
              {
                text: "Adapting the next practice question to the pupil's previous answers for learning",
                category: "Within the school's educational consent",
              },
              {
                text: "Targeting advertisements for paid products at pupils based on their activity",
                category: "Outside it: school consent does not cover this",
              },
              {
                text: "Selling pupils' activity profiles to a marketing company",
                category: "Outside it: school consent does not cover this",
              },
              {
                text: "Building a marketing profile of each family from pupils' usage",
                category: "Outside it: school consent does not cover this",
              },
              {
                text: "Emailing pupils promotions for the operator's other apps",
                category: "Outside it: school consent does not cover this",
              },
            ],
            explain: "The FTC describes a school's ability to consent as limited to the educational context and the school's use and benefit. Advertising, selling profiles and marketing are the operator's own commercial purposes, which the school cannot consent to.",
          },
          check: [
            {
              type: "scenario",
              scenario: "An operator's terms of service say: \"The school is solely responsible for complying with COPPA.\"",
              prompt: "How does this compare with the FTC's guidance?",
              options: [
                "It is correct, because the school consented on parents' behalf, so the duty passes to it",
                "It does not matter, because COPPA does not apply to schools",
                "It conflicts: the FTC says the operator is responsible for compliance",
                "It is acceptable if the school agreed to the terms when signing up",
              ],
              answer: 2,
              feedback: [
                "COPPA regulates operators; a school consenting on parents' behalf does not take on the operator's duties.",
                "COPPA does apply to the operator; the school's role is about consent.",
                "Correct: the FTC's guidance says operators should not shift COPPA responsibility to schools.",
                "Contract terms cannot move the operator's duties under the Rule to the school; the FTC says the operator remains responsible.",
              ],
              explain: "Under COPPA the operator is responsible for compliance, including notices, review and deletion tools and limits on commercial use.",
            },
          ],
          takeaways: [
            "COPPA applies to operators of online services directed to children under 13, or with actual knowledge of collecting their personal information.",
            "Operators generally need verifiable parental consent before collecting a child's personal information.",
            "A school can consent on parents' behalf only within the educational context, never for the operator's commercial purposes.",
            "The 2025 amendments, with compliance required from 22 April 2026, add separate consent for third-party disclosure, a written retention policy and a written security programme; check the FTC's current guidance before relying on details.",
          ],
          resources: [
            {
              title: "Children's Online Privacy Protection Rule: final rule (Federal Register, 22 April 2025)",
              url: "https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule",
              note: "The 2025 amendments, with the effective and compliance dates and the amended text of 16 CFR Part 312",
            },
            {
              title: "FTC: Complying with COPPA, Frequently Asked Questions",
              url: "https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions",
              note: "See the section on COPPA and schools",
            },
          ],
        },
        {
          id: "gdpr-roles-and-lawful-basis",
          title: "GDPR and UK GDPR: roles, lawful basis and children",
          objectives: [
            "Explain the controller and processor roles and what a processor contract must cover",
            "Explain why consent is often not the right lawful basis for learning analytics",
            "Identify the GDPR provisions most relevant to children, special category data and automated decisions",
          ],
          body: `The **General Data Protection Regulation (GDPR)** applies across the European Union and the European Economic Area. The UK keeps its own version, the **UK GDPR**, alongside the Data Protection Act 2018, and amended it through the Data (Use and Access) Act 2025, so check the Information Commissioner's Office (ICO) for UK specifics. This is orientation, not legal advice.

The GDPR covers **personal data**: any information relating to an identified or identifiable living person. Learner ids, activity logs, grades and predictions are personal data, and so are pseudonymised records for anyone who holds the key or can otherwise re-identify them. **Processing** means any operation on it, from collecting to deleting.

## Controllers and processors

- A **controller** determines the purposes and means of the processing (Article 4(7)). A college that decides to run an early-warning dashboard is the controller.
- A **processor** processes personal data on behalf of the controller (Article 4(8)). A hosting company or an analytics vendor that works only on the college's documented instructions is typically a processor.

Article 28 requires a binding contract under which the processor, among other things, acts only on documented instructions, keeps the data secure, follows rules on sub-processors, deletes or returns the data at the end and allows audits. A vendor that decides its own purposes, such as training a product for other customers, may be acting as a controller for that processing.

FERPA's "school official" is a different concept in a different law; do not map it onto these roles.

## Lawful basis, and why consent is often the wrong one

The EU GDPR's Article 6(1) lists six lawful bases: consent, contract, legal obligation, vital interests, public task and legitimate interests. The UK GDPR now has a seventh: the Data (Use and Access) Act 2025 (section 70) added **recognised legitimate interests**, in force from 5 February 2026. It is limited to the conditions in the UK GDPR's Annex 1, so check the ICO before assuming it fits. Every processing activity needs a basis. Two points matter most.

First, **consent is often inappropriate in education**. Recital 43 says consent should not be relied on where a clear imbalance between the person and the controller makes it unlikely that consent is freely given, naming public authorities as a particular case. Public institutions usually rely on **public task** (Article 6(1)(e)). Article 6 also says legitimate interests cannot be used by public authorities in performing their tasks.

Second, **an opt-out is not consent**. Where processing relies on public task or legitimate interests, Article 21 gives people a **right to object**, and the controller must then stop unless it shows compelling legitimate grounds that override the person's interests. A clear way to object, or a voluntary opt-out from non-essential analytics, is good practice, but it does not make the processing consent-based.

Whatever the basis, **transparency** is required: Article 12 asks for concise, intelligible information in clear and plain language, particularly for children.

## Children, special category data and automated decisions

- **Children.** Article 8 sets an age for a child's own consent to online services offered directly to them: 16 by default, which member states may lower to no less than 13; the UK uses 13. Article 8 applies only when consent is the lawful basis, so it is often not engaged in school analytics. In the UK, the ICO's Children's code also sets standards for online services likely to be accessed by children.
- **Special category data.** Article 9(1) lists special categories such as racial or ethnic origin, religious beliefs, health data, biometric data used to identify someone and sexual orientation. Processing these is prohibited unless an Article 9(2) condition applies. Disability and support-plan data in education is often health data.
- **Automated decisions.** EU GDPR Article 22 gives people a right not to be subject to a decision based solely on automated processing, including profiling, that has legal or similarly significant effects, with safeguards such as human intervention and the right to contest. In the UK, the Data (Use and Access) Act 2025 (section 80) replaced Article 22 with new provisions (Articles 22A to 22D), in force from 5 February 2026, so check the ICO's current guidance.
- **AI systems (EU).** The AI Act (Regulation (EU) 2024/1689) makes AI systems that decide admission, evaluate learning outcomes, assess the level of education or monitor students during tests **high-risk** (Annex III, point 3), and Article 5(1)(f) **prohibits** inferring emotions in education institutions, except for medical or safety reasons. The Article 5 prohibitions have applied since 2 February 2025. The requirements for Annex III high-risk systems apply from 2 December 2027, moved from August 2026 by Regulation (EU) 2026/1744. Check Article 113 in the current text, and ask your legal adviser whether a system is in scope.

:::example Worked example: describing an early-warning system accurately
A careful summary for Larkspur's EU campus might read: "The college is the controller and the vendor a processor under an Article 28 contract. The proposed basis is public task, to be confirmed by the data protection officer. No special category data is used. A tutor reviews every flag before any action, so no decision is solely automated. Learners get a plain-language notice and can object." No sentence claims more than the facts support.
:::

:::warning Common mistake
Reaching for consent because it sounds respectful. Invalid consent gives false legitimacy and collapses when withdrawn. Choose the basis that fits, then add real transparency and choice.
:::

## Other jurisdictions

Laws such as Brazil's LGPD, India's DPDP Act 2023 and Canada's PIPEDA share these ideas but differ in detail, so confirm which apply with your legal team.`,
          keyTerms: [
            {
              term: "Controller",
              definition: "The organisation that determines the purposes and means of processing personal data (GDPR Article 4(7)).",
            },
            {
              term: "Processor",
              definition: "An organisation that processes personal data on behalf of a controller, under a binding contract (GDPR Articles 4(8) and 28).",
            },
            {
              term: "Lawful basis",
              definition: "One of the six grounds in GDPR Article 6(1) that makes processing lawful, such as public task or consent.",
            },
            {
              term: "Right to object",
              definition: "A person's right under GDPR Article 21 to object to processing based on public task or legitimate interests.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Controller or processor?",
            prompt: "For each organisation in Larkspur College's analytics set-up, decide whether, in the arrangement described, it acts as a controller or a processor for that processing.",
            categories: ["Controller", "Processor"],
            items: [
              {
                text: "Larkspur College, which decides to build an early-warning dashboard and what data it uses",
                category: "Controller",
              },
              {
                text: "A cloud hosting company storing the analytics database strictly under Larkspur's contract and instructions",
                category: "Processor",
              },
              {
                text: "An analytics vendor that computes dashboard figures only as Larkspur instructs",
                category: "Processor",
              },
              {
                text: "The same vendor when it decides to use Larkspur's data to train a product it sells to other colleges",
                category: "Controller",
              },
              {
                text: "An email delivery service sending Larkspur's support messages on Larkspur's instructions",
                category: "Processor",
              },
              {
                text: "A research partner that designs its own study using data Larkspur shares with it",
                category: "Controller",
              },
            ],
            explain: "Whoever decides why and how data is processed is a controller. An organisation acting only on another's documented instructions is a processor. A vendor that starts deciding its own purposes steps into a controller role for that processing.",
          },
          check: [
            {
              type: "multi",
              prompt: "Which statements about consent and learning analytics are accurate? Select all that apply.",
              options: [
                "Transparency is required whatever the lawful basis",
                "Consent is the safest basis, because learners can withdraw it whenever they like",
                "An opt-out from analytics is the same as asking for consent",
                "Recital 43 says consent should not be relied on where an imbalance of power makes it unlikely to be freely given",
              ],
              answers: [0, 3],
              feedback: [
                "Correct: Article 12 and the transparency principle apply regardless of basis.",
                "Being able to withdraw does not make consent free when learners depend on the institution. Public institutions often rely on public task instead.",
                "An opt-out relates to the right to object. Consent requires a freely given, specific, informed and unambiguous indication.",
                "Correct: this is why consent is often inappropriate in education.",
              ],
              explain: "Consent is often not freely given under a power imbalance. Public task is common for public institutions, opt-outs relate to objection rather than consent, and transparency always applies.",
            },
            {
              type: "single",
              prompt: "When is GDPR Article 8, on the age of a child's consent, engaged?",
              options: [
                "Whenever special category data about a child, such as health data, is processed",
                "For children aged 16 and over",
                "Whenever a school processes the personal data of any pupil under the age of 16",
                "When consent is the basis for an online service offered directly to a child",
              ],
              answer: 3,
              feedback: [
                "Special category data is governed by Article 9, not Article 8.",
                "Article 8 concerns children below the consent age, which is 16 by default and can be lowered to 13.",
                "Schools usually rely on other bases, so Article 8 is often not engaged, whatever the pupil's age.",
                "Correct: Article 8 applies only where consent is the lawful basis for such services.",
              ],
              explain: "Article 8 sets conditions for a child's consent to online services offered directly to them, so it only matters where consent is the lawful basis.",
            },
            {
              type: "scenario",
              scenario: "Larkspur's EU campus plans an AI system that predicts each learner's module grade and uses the prediction to choose which practice tasks they get next.",
              prompt: "How does the EU AI Act most likely classify this system?",
              options: [
                "As high-risk under Annex III, point 3, because it evaluates learning outcomes",
                "As a prohibited practice under Article 5, because it profiles learners",
                "As outside the Act, which in education targets emotion recognition",
                "As minimal risk, because a tutor reviews predictions before acting on them",
              ],
              answer: 0,
              feedback: [
                "Correct: Annex III, point 3, lists systems that evaluate learning outcomes, including when the outcomes steer the learning process. Confirm the classification with your legal adviser.",
                "Profiling alone is not one of the Article 5 prohibitions. The education prohibition concerns inferring emotions.",
                "The Act names several education uses as high-risk in Annex III, not only emotion recognition, which Article 5 prohibits.",
                "Human review is one of the duties for high-risk systems; it does not move the system out of Annex III.",
              ],
              explain: "Annex III, point 3, makes AI systems that determine admission, evaluate learning outcomes, assess the level of education or monitor students during tests high-risk. High-risk systems need risk management, data governance, human oversight and documentation.",
            },
          ],
          takeaways: [
            "Controllers decide purposes and means; processors act on documented instructions under an Article 28 contract.",
            "Consent is often unreliable in education because of the power imbalance; public task is common for public bodies.",
            "An opt-out is not consent; it relates to the right to object. Transparency is always required.",
            "Children, special category data and automated decisions carry extra rules, and UK rules now differ in places, so check the ICO.",
          ],
          resources: [
            {
              title: "GDPR Article 6: Lawfulness of processing",
              url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
              note: "Official text on EUR-Lex; see Article 6. The six lawful bases",
            },
            {
              title: "GDPR Article 28: Processor",
              url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
              note: "Official text on EUR-Lex; see Article 28. What a controller–processor contract must include",
            },
            {
              title: "UK GDPR (legislation.gov.uk)",
              url: "https://www.legislation.gov.uk/eur/2016/679/contents",
              note: "The UK GDPR as amended, including Article 6(1)(ea) recognised legitimate interests and Annex 1",
            },
            {
              title: "Data (Use and Access) Act 2025 (legislation.gov.uk)",
              url: "https://www.legislation.gov.uk/ukpga/2025/18/contents",
              note: "Section 70 (lawful processing) and section 80 (automated decision-making), with commencement notes",
            },
            {
              title: "EU AI Act, Regulation (EU) 2024/1689",
              url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
              note: "Official text on EUR-Lex; see Article 5(1)(f), Article 113 and Annex III, point 3",
            },
            {
              title: "Regulation (EU) 2026/1744 amending the AI Act",
              url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj",
              note: "Official text on EUR-Lex; moves the high-risk application dates and adds Article 4a on processing special category data for bias detection",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A US college uses an analytics vendor under FERPA's school official exception. The vendor proposes using the college's student activity data to train a model it will sell to other institutions.",
            prompt: "What is the most appropriate engineering response?",
            options: [
              "Pause and escalate: the use appears to exceed the disclosure's purpose",
              "Proceed, because the vendor already holds the data lawfully under its contract",
              "Proceed, because a school official may use the data for any service it provides",
              "Proceed after removing names, since de-identified data falls outside FERPA",
            ],
            answer: 0,
            feedback: [
              "Correct: outside parties acting as school officials may use PII only for the purposes of the disclosure. Engineers should document the flow, flag and escalate rather than decide.",
              "Holding data lawfully for one purpose does not authorise other uses.",
              "The school official exception limits the provider to the purposes of the disclosure, not any service it chooses to offer.",
              "Removing names alone often leaves data identifiable, and de-identification under FERPA requires a reasonable determination.",
            ],
            explain: "The school official exception limits the provider's use to the purposes of the disclosure. Reuse for the vendor's own product is a red flag to escalate.",
          },
          {
            type: "single",
            prompt: "Under the FTC's COPPA guidance, a school may consent on parents' behalf for which kind of use?",
            options: [
              "Any use the operator describes in its privacy policy",
              "Use for the school's educational purposes and benefit",
              "Any use that the class teacher has reviewed and agreed to",
              "Advertising to pupils, as long as it is age-appropriate",
            ],
            answer: 1,
            feedback: [
              "Describing a use in a policy does not bring it within the school's authority.",
              "Correct: school consent is limited to the educational context.",
              "The FTC recommends that the school or district, not individual teachers, decides, and the limit to educational use still applies.",
              "Advertising is a commercial purpose that the school cannot consent to.",
            ],
            explain: "A school can act as the parent's agent only for services provided for the school's use and benefit, within the educational context.",
          },
          {
            type: "multi",
            prompt: "Which of these are special category data under GDPR Article 9(1)? Select all that apply.",
            options: [
              "Data concerning health, such as a disability support plan",
              "Criminal convictions",
              "Quiz scores",
              "Ethnic origin",
              "Free school meal eligibility",
            ],
            answers: [0, 3],
            feedback: [
              "Correct: health data is special category data.",
              "Criminal offence data has its own rules in Article 10. It is not in the Article 9(1) list.",
              "Quiz scores are personal data but not special category data.",
              "Correct: racial or ethnic origin is listed.",
              "Free school meal eligibility is sensitive and needs care, but it is not in the Article 9(1) list.",
            ],
            explain: "Article 9(1) lists racial or ethnic origin, political opinions, religious or philosophical beliefs, trade union membership, genetic data, biometric data for identification, health data, and sex life or sexual orientation. Criminal offence data is covered separately by Article 10.",
          },
          {
            type: "fill",
            prompt: "Under the GDPR, the organisation that determines the purposes and means of processing is called the ____.",
            accept: ["controller", "data controller"],
            explain: "The controller decides why and how personal data is processed and is responsible for compliance (Article 4(7) and Article 5(2)).",
          },
          {
            type: "single",
            prompt: "Under FERPA, when do a student's rights transfer from the parents to the student?",
            options: [
              "When the student turns 13",
              "When the student turns 16 and can consent to online services",
              "At 18, or on entering postsecondary education at any age",
              "When the student leaves high school, whether or not they continue studying",
            ],
            answer: 2,
            feedback: [
              "13 is COPPA's age threshold, not FERPA's.",
              "16 is the GDPR's default age for a child's consent under Article 8, not a FERPA rule.",
              "Correct: the student then becomes an eligible student.",
              "Leaving school is not the trigger. Rights transfer at 18 or on attending a postsecondary institution.",
            ],
            explain: "FERPA rights transfer to an eligible student at 18 or on attending a postsecondary institution at any age.",
          },
          {
            type: "short",
            prompt: "Explain to a product manager, in three or four sentences, why the college should not rely on learner consent as the lawful basis for its compulsory early-warning analytics under the GDPR, and what it should do instead.",
            modelAnswer: "Consent must be freely given, and Recital 43 says it should not be relied on where a clear imbalance makes that unlikely, which is the risk when learners depend on the college for their studies. A public college would more likely rely on public task, confirmed with the data protection officer. It must still be fully transparent, with a plain-language notice, and should respect the right to object, for example by offering a clear route to object or opt out of non-essential analytics. That opt-out is not the same as consent.",
            keyPoints: [
              "Consent must be freely given and the power imbalance undermines it (Recital 43)",
              "Names an alternative basis such as public task, confirmed by the DPO",
              "Transparency is still required",
              "Mentions the right to object or opt-out and that it differs from consent",
            ],
          },
          {
            type: "single",
            prompt: "Which statement about the UK rules on automated decision-making is accurate?",
            options: [
              "UK rules on automated decisions stopped applying when the UK left the EU",
              "UK rules still match EU GDPR Article 22 word for word, so EU guidance applies",
              "Since 2025, solely automated decisions about learners are banned outright in the UK",
              "The Data (Use and Access) Act 2025 replaced UK GDPR Article 22; check ICO guidance",
            ],
            answer: 3,
            feedback: [
              "The UK GDPR kept Article 22 after the UK left the EU, until the 2025 changes.",
              "The UK text has diverged from the EU text: the Act's replacement articles have been in force since 5 February 2026.",
              "Neither the EU nor the UK rules impose a blanket ban; they set conditions and safeguards.",
              "Correct: the Act introduced Articles 22A to 22D, and the ICO has been updating its guidance, so engineers should check it.",
            ],
            explain: "The Data (Use and Access) Act 2025 changed UK law on automated decision-making, with the new articles in force from 5 February 2026. Describe it at the level you can verify and check the ICO for current detail.",
          },
          {
            type: "scenario",
            scenario: "A vendor offers Larkspur's EU campus a webcam add-on that infers each learner's emotions, such as boredom or frustration, from their facial expressions during live online classes, so tutors can see who is disengaged.",
            prompt: "How does the EU AI Act most likely treat this feature?",
            options: [
              "As a prohibited practice: it infers learners' emotions in education",
              "As allowed, if learners give consent before each class begins",
              "As high-risk, so allowed once the vendor completes its documentation",
              "As outside the Act, because a frown or a smile is just an expression",
            ],
            answer: 0,
            feedback: [
              "Correct: Article 5(1)(f) prohibits AI systems that infer emotions in education institutions, except for medical or safety reasons. Flag it and involve your legal adviser.",
              "Consent does not lift an Article 5 prohibition, and consent is a weak basis in education anyway.",
              "Prohibited practices are not high-risk systems that documentation can make acceptable; they are not allowed at all.",
              "The Act's recitals exclude the mere detection of expressions, but not their use to infer emotions, which is what this add-on does.",
            ],
            explain: "The AI Act's prohibitions, which have applied since 2 February 2025, include inferring emotions in workplaces and education institutions, except for medical or safety reasons.",
          },
        ],
      },
    },
    {
      id: "data-inventory-and-mapping",
      title: "Data inventory and mapping",
      summary: "Classify learner data by identifiability and sensitivity, draw data-flow diagrams with trust boundaries, and map every field to a declared purpose.",
      lessons: [
        {
          id: "classifying-learning-data",
          title: "Classifying learner data",
          objectives: [
            "Distinguish direct identifiers, quasi-identifiers, sensitive data and inferred data",
            "Explain why quasi-identifiers are dangerous even though each looks harmless",
            "Classify the fields of a learning analytics dataset",
          ],
          body: `You cannot protect data you have not described. The first step in any privacy-aware analytics project is an **inventory**: a list of every field you hold, where it came from, and how identifying and sensitive it is. The classification drives everything later: what you pseudonymise, what you generalise, who may see it and how long you keep it.

## Four useful classes

**Direct identifiers** identify a person on their own: name, email address, student number, username, phone number, a photo of the face. If one of these is present, the record is about a known person.

**Quasi-identifiers** do not identify anyone alone but can single a person out when combined with each other or with outside data. Examples are date of birth, postcode, gender, year of study, course combination, first language and the exact timestamp of a rare event. "A second-year learner taking both Mandarin and Statistics" might describe exactly one person.

**Sensitive data** is data whose exposure or misuse could cause particular harm. Under the GDPR, Article 9(1) defines **special category data**: racial or ethnic origin, political opinions, religious or philosophical beliefs, trade union membership, genetic data, biometric data used to identify someone, health data, and data concerning sex life or sexual orientation. In education, disability and support-plan records are typically health data. Other data is not legally special category but still sensitive in context: safeguarding notes, financial hardship, disciplinary records, and free-text messages where learners may disclose anything.

**Inferred or derived data** is created by your analysis rather than collected: a risk score, an engagement level, a predicted grade, a "learning style" label. It is still personal data when linked to a person. It is often less accurate than collected data, and learners usually do not know it exists, which makes transparency and accuracy especially important.

Other fields, such as quiz id, module week or the score on a single item, are personal data when linked to a learner but carry lower risk on their own.

:::example Worked example: classifying an export
Larkspur's LMS can export this record for each learner:

\`\`\`json
{
  "studentNumber": "LC-2026-0042",
  "fullName": "Amara Synthetic",
  "email": "learner-0042@example.edu",
  "dateOfBirth": "2007-03-14",
  "postcode": "LK4 7QX",
  "gender": "F",
  "programme": "BSc Data Science",
  "yearOfStudy": 1,
  "supportPlan": "extra time in assessments",
  "quiz03Score": 0.45,
  "forumPostText": "I've been ill this week so I'm behind...",
  "riskScore": 0.72
}
\`\`\`

- Direct identifiers: \`studentNumber\`, \`fullName\`, \`email\`.
- Quasi-identifiers: \`dateOfBirth\`, \`postcode\`, \`gender\`, \`programme\`, \`yearOfStudy\`.
- Special category: \`supportPlan\` (health). Sensitive in context: \`forumPostText\`, because free text can contain anything, and here it reveals illness.
- Inferred: \`riskScore\`.
- Lower risk alone: \`quiz03Score\`.

An analyst studying quiz difficulty needs \`quiz03Score\`, perhaps \`programme\`, and a pseudonymous learner reference. Everything else should stay out of the analytics dataset.
:::

## Why quasi-identifiers matter

Removing names and emails feels like anonymisation, but quasi-identifiers often remain. Each attribute splits the population into smaller groups, and a combination of several attributes can leave groups of one. In a cohort of 300 learners born in the same year, exact date of birth alone makes roughly two in five of them unique, because about 300 people share 365 possible dates. Add postcode and gender and very few records are shared with anyone else. You will measure this precisely with k-anonymity in Module 6.

:::warning Common mistake
Classifying free text as harmless "content". Forum posts, essay drafts and chat messages often contain names, health information, family circumstances and opinions. Treat free text as potentially sensitive by default, and avoid putting it into analytics pipelines unless a specific purpose needs it.
:::

## Recording the classification

Store the classification in a machine-readable data dictionary, not just a spreadsheet nobody updates. A simple format is enough:

\`\`\`json
[
  { "field": "email", "class": "direct-identifier", "source": "student record system" },
  { "field": "dateOfBirth", "class": "quasi-identifier", "source": "student record system" },
  { "field": "supportPlan", "class": "special-category", "source": "disability service" },
  { "field": "riskScore", "class": "inferred", "source": "early-warning model" }
]
\`\`\`

Code can then enforce rules such as "no direct identifiers in the analytics warehouse" or "special category fields require an approved purpose", which you will build in the rest of this module.`,
          keyTerms: [
            {
              term: "Data inventory",
              definition: "A maintained list of the data an organisation holds, with its source, classification, purpose and location.",
            },
            {
              term: "Quasi-identifier",
              definition: "An attribute that can identify a person when combined with others, such as date of birth, postcode and gender.",
            },
            {
              term: "Inferred data",
              definition: "Personal data created by analysis, such as a risk score or predicted grade, rather than collected directly.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Classify the fields",
            prompt: "Classify each field from Larkspur's learner data into its primary class.",
            categories: ["Direct identifier", "Quasi-identifier", "Special category or sensitive", "Inferred"],
            items: [
              {
                text: "Institutional email address",
                category: "Direct identifier",
              },
              {
                text: "Student number",
                category: "Direct identifier",
              },
              {
                text: "Date of birth",
                category: "Quasi-identifier",
              },
              {
                text: "Home postcode",
                category: "Quasi-identifier",
              },
              {
                text: "Recorded disability and reasonable adjustments",
                category: "Special category or sensitive",
              },
              {
                text: "Free-text messages sent to a wellbeing adviser",
                category: "Special category or sensitive",
              },
              {
                text: "Predicted probability of failing the module",
                category: "Inferred",
              },
              {
                text: "\"Low engagement\" label computed from log-ins",
                category: "Inferred",
              },
            ],
            explain: "Direct identifiers name a person outright. Quasi-identifiers identify in combination. Disability data is health data, a special category, and wellbeing messages are highly sensitive. Predictions and labels created by analysis are inferred data.",
          },
          check: [
            {
              type: "scenario",
              scenario: "An analyst removes name, email and student number from a dataset of 300 learners but keeps exact date of birth, postcode and gender.",
              prompt: "What is the most accurate description of the result?",
              options: [
                "Still identifiable, because the remaining fields combine to single people out",
                "Identifiable if it includes special category data, otherwise anonymous",
                "Anonymous, because all of the direct identifiers have been removed from the dataset",
                "Anonymous, as long as it is stored securely and access is logged",
              ],
              answer: 0,
              feedback: [
                "Correct: exact birth date, postcode and gender together leave most records unique in a group this size.",
                "Identifiability depends on the identifying fields, not on whether sensitive fields are present.",
                "Removing direct identifiers is not enough when strong quasi-identifiers remain.",
                "Security protects data from access; it does not change whether the data identifies people.",
              ],
              explain: "Quasi-identifiers in combination can identify people. Removing names is the beginning of de-identification, not the end.",
            },
          ],
          takeaways: [
            "Classify every field as a direct identifier, quasi-identifier, special category or sensitive, inferred, or lower-risk attribute.",
            "Quasi-identifiers combine to single people out, so removing names is not anonymisation.",
            "Inferred data such as risk scores is personal data and often less accurate than collected data.",
            "Keep the classification in a machine-readable data dictionary so code can enforce rules.",
          ],
          resources: [
            {
              title: "GDPR Article 9: Processing of special categories of personal data",
              url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
              note: "Official text on EUR-Lex; see Article 9. The list of special categories and the conditions for processing them",
            },
          ],
        },
        {
          id: "data-flow-diagrams",
          title: "Data-flow diagrams and trust boundaries",
          objectives: [
            "Draw a data-flow diagram with external entities, processes, stores, flows and trust boundaries",
            "Represent a data-flow diagram as structured data",
            "Implement a check that finds personal data flows crossing a trust boundary without an agreement",
          ],
          body: `An inventory says *what* you hold. A **data-flow diagram (DFD)** shows *how it moves*: from which source, through which processes, into which stores and out to which recipients. Privacy problems often live in the arrows, such as the nightly export to a vendor nobody remembers or the debug log that copies every event.

## The building blocks

A DFD uses a few element types:

- **External entities**: people or systems outside your control that send or receive data, such as learners, a parent, an awarding body.
- **Processes**: things that transform data, such as "pseudonymise events" or "compute weekly aggregates".
- **Data stores**: where data rests, such as the LMS database, the analytics warehouse or a backup bucket.
- **Data flows**: arrows labelled with the fields that move.
- **Trust boundaries**: lines around the parts controlled by one organisation or security zone. Every arrow that crosses a boundary is a place where control, law or contract changes.

A text sketch of part of Larkspur's analytics pipeline:

\`\`\`text
 [Learner browser]
        | events: learnerId, quizId, score, ipAddress
        v
 ( Collector + allowlist ) ---> [Raw event store, 90 days]
        |
        v
 ( Pseudonymise ) ---> [Analytics warehouse]
        |                    |
========|====================|======== trust boundary: Larkspur network
        v                    v
 [Vendor dashboard]    [Email service]
   aggregates only       learnerEmail, message
\`\`\`

Reading the diagram raises questions immediately. Why does the IP address reach the collector at all? Is the email service a processor with a contract? Does the vendor really receive only aggregates?

## Diagrams as data

Drawings go stale. A DFD stored as structured data can be checked by code and reviewed in pull requests alongside the pipeline it describes.

\`\`\`json
{
  "systems": {
    "collector": { "zone": "larkspur" },
    "warehouse": { "zone": "larkspur" },
    "vendorDashboard": { "zone": "vendor", "agreement": true },
    "emailService": { "zone": "email-co", "agreement": false }
  },
  "flows": [
    { "id": "f1", "from": "collector", "to": "warehouse", "fields": ["learnerRef", "quizId", "score"] },
    { "id": "f2", "from": "warehouse", "to": "vendorDashboard", "fields": ["courseId", "weeklyCount"] },
    { "id": "f3", "from": "warehouse", "to": "emailService", "fields": ["learnerEmail", "message"] }
  ]
}
\`\`\`

A flow **crosses a trust boundary** when its source and destination are in different zones. A crossing flow that carries personal data out to another organisation without a data processing agreement or equivalent contract is a governance gap. Flows coming into your own zone, such as events from a learner's browser to your collector, still need a purpose and minimised fields, but you do not sign an agreement with yourself. Showing learners their own data, such as a progress page on their device, needs no such agreement either, because the learner is not another organisation processing data for you. In the example, \`f3\` sends email addresses to a service with no agreement, so it must be fixed before launch. \`f2\` crosses a boundary but carries only aggregates; it still deserves a check that the aggregates are properly suppressed.

:::example Worked example: finding the gap
For each flow, ask three questions in order. Does it cross a boundary? Does it carry any field the data dictionary classes as personal? Does the destination, if outside your organisation, have an agreement? Only \`f3\` answers yes, yes, no. Your exercise automates exactly this review, so it can run every time someone adds a flow.
:::

:::warning Missing the side channels
Drawing only the intended flows. Real systems also copy data into logs, error trackers, analytics scripts in the browser, backups and test environments. Each copy is a flow and a store. Ask "where else does this field end up?" for every direct identifier.
:::

## Real-world application

Draw the DFD before building and keep it in the repository. Use it in your impact assessment to describe the processing, in vendor reviews to show exactly what leaves your organisation, and in incident response to know which systems to check when something goes wrong. Threat-modelling methods also start from DFDs, so the same diagram serves security and privacy reviews.`,
          keyTerms: [
            {
              term: "Data-flow diagram",
              definition: "A diagram of external entities, processes, data stores and the data flows between them.",
            },
            {
              term: "Trust boundary",
              definition: "A line separating parts of a system under different control, ownership or security assumptions.",
            },
            {
              term: "Data processing agreement",
              definition: "A contract between a controller and a processor setting out how personal data may be processed.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Find risky boundary crossings",
            prompt: `Implement \`flowsNeedingReview(systems, flows, personalFields)\`.

- \`systems\` maps a system name to \`{ zone, agreement }\` (\`agreement\` may be missing, which means \`false\`).
- \`flows\` is an array of \`{ id, from, to, fields }\`.
- \`personalFields\` is an array of field names classed as personal data.

Return an array of the \`id\`s of flows that (1) cross a trust boundary, meaning the \`from\` and \`to\` systems have different zones, (2) carry at least one personal field, and (3) go to a system that is outside your own organisation (its zone is not \`"larkspur"\`) and whose \`agreement\` is not \`true\`. Keep the order of \`flows\`.

You can assume that no flow in the data sends learners their own data, so you do not need to handle that case.`,
            starter: `function flowsNeedingReview(systems, flows, personalFields) {
  // Return ids of flows that cross a boundary, carry personal data
  // and go to an outside destination without an agreement
  return [];
}`,
            solution: `function flowsNeedingReview(systems, flows, personalFields) {
  const personal = new Set(personalFields);
  return flows
    .filter((f) => {
      const from = systems[f.from];
      const to = systems[f.to];
      const crosses = from.zone !== to.zone;
      const carriesPersonal = f.fields.some((field) => personal.has(field));
      const covered = to.agreement === true;
      const outside = to.zone !== "larkspur";
      return crosses && carriesPersonal && outside && !covered;
    })
    .map((f) => f.id);
}`,
            tests: [
              {
                name: "flags personal data sent across a boundary without an agreement",
                check: "JSON.stringify(flowsNeedingReview({ wh: { zone: \"larkspur\" }, mail: { zone: \"email-co\", agreement: false } }, [{ id: \"f3\", from: \"wh\", to: \"mail\", fields: [\"learnerEmail\", \"message\"] }], [\"learnerEmail\"])) === JSON.stringify([\"f3\"])",
              },
              {
                name: "ignores flows that stay inside one zone",
                check: "flowsNeedingReview({ a: { zone: \"larkspur\" }, b: { zone: \"larkspur\" } }, [{ id: \"f1\", from: \"a\", to: \"b\", fields: [\"learnerEmail\"] }], [\"learnerEmail\"]).length === 0",
              },
              {
                name: "ignores crossings that carry only non-personal aggregates",
                check: "flowsNeedingReview({ a: { zone: \"larkspur\" }, v: { zone: \"vendor\" } }, [{ id: \"f2\", from: \"a\", to: \"v\", fields: [\"courseId\", \"weeklyCount\"] }], [\"learnerEmail\", \"learnerRef\"]).length === 0",
              },
              {
                name: "accepts crossings to destinations with an agreement",
                check: "flowsNeedingReview({ a: { zone: \"larkspur\" }, v: { zone: \"vendor\", agreement: true } }, [{ id: \"f4\", from: \"a\", to: \"v\", fields: [\"learnerRef\"] }], [\"learnerRef\"]).length === 0",
              },
              {
                name: "treats a missing agreement as no agreement and keeps flow order",
                check: "JSON.stringify(flowsNeedingReview({ a: { zone: \"larkspur\" }, x: { zone: \"x-co\" }, y: { zone: \"y-co\", agreement: true } }, [{ id: \"g1\", from: \"a\", to: \"x\", fields: [\"learnerRef\"] }, { id: \"g2\", from: \"a\", to: \"y\", fields: [\"learnerRef\"] }, { id: \"g3\", from: \"x\", to: \"a\", fields: [\"learnerRef\"] }], [\"learnerRef\"])) === JSON.stringify([\"g1\"])",
              },
              {
                name: "does not ask for an agreement with your own organisation",
                check: "flowsNeedingReview({ b: { zone: \"learner-device\" }, c: { zone: \"larkspur\" } }, [{ id: \"h1\", from: \"b\", to: \"c\", fields: [\"learnerRef\"] }], [\"learnerRef\"]).length === 0",
              },
            ],
            hints: [
              "Look up both ends of the flow: systems[f.from] and systems[f.to].",
              "Use fields.some(...) with a Set of personal fields to test whether any personal field is carried.",
              "Compare to.agreement with true, so that a missing agreement counts as no agreement, and skip destinations in the larkspur zone.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why is a data-flow diagram stored as structured data more useful than a drawing alone?",
              options: [
                "A structured file is more accurate because it is generated from the live system",
                "Code can check it and it is reviewed with pipeline changes",
                "Regulators expect DFDs to be submitted as JSON",
                "It can replace the written impact assessment for routine flows",
              ],
              answer: 1,
              feedback: [
                "A structured file is written and maintained by people too, so it is only as accurate as its upkeep. What it adds is that code can check it.",
                "Correct: machine-readable flows can be validated on every change, so the diagram stays honest.",
                "No regulator requires a particular file format.",
                "The DFD feeds the impact assessment; it does not replace it, even for routine flows.",
              ],
              explain: "Diagrams-as-data can be version-controlled, reviewed and checked by code, so gaps are caught when flows change.",
            },
          ],
          takeaways: [
            "A DFD shows external entities, processes, stores, flows and trust boundaries.",
            "Every flow that crosses a trust boundary needs a reason and a minimal field list, plus an agreement where personal data goes to another organisation.",
            "Remember hidden flows: logs, error trackers, backups and test environments.",
            "Store DFDs as data so code can flag gaps whenever flows change.",
          ],
        },
        {
          id: "purpose-to-field-mapping",
          title: "Mapping every field to a purpose",
          objectives: [
            "Build a purpose register that lists the fields each purpose needs",
            "Implement code that maps fields to purposes and flags fields with no declared purpose",
            "Use the mapping to drive minimisation, access and retention decisions",
          ],
          body: `Purpose limitation and data minimisation meet in one simple artefact: a table that says, for every field you hold, which declared purposes need it. A field that no purpose needs should not be collected. A purpose that needs a sensitive field must justify it. This lesson builds that table and the code that keeps it honest.

## The purpose register

A **purpose register** lists each purpose with a short description, its legal or policy basis, who uses the output, and the fields it needs. For Larkspur's first-year Data Skills course:

\`\`\`json
[
  {
    "id": "course-improvement",
    "description": "Find quiz items and materials that confuse learners",
    "users": ["course team"],
    "fields": ["learnerRef", "quizId", "itemId", "itemCorrect", "week"]
  },
  {
    "id": "tutor-support",
    "description": "Help tutors notice their own learners who have missed deadlines",
    "users": ["personal tutor"],
    "fields": ["learnerRef", "assignmentId", "submittedOnTime", "week"]
  },
  {
    "id": "learner-progress",
    "description": "Show each learner their own progress against milestones",
    "users": ["the learner"],
    "fields": ["learnerRef", "milestoneId", "completed"]
  }
]
\`\`\`

Now compare the register with what the platform actually collects: \`learnerRef\`, \`quizId\`, \`itemId\`, \`itemCorrect\`, \`week\`, \`assignmentId\`, \`submittedOnTime\`, \`milestoneId\`, \`completed\`, \`ipAddress\`, \`deviceModel\`, \`secondsOnPage\`.

:::example Worked example: building the mapping
Walk through each collected field and list the purposes that use it.

| Field | Purposes |
|---|---|
| learnerRef | course-improvement, tutor-support, learner-progress |
| quizId, itemId, itemCorrect | course-improvement |
| week | course-improvement, tutor-support |
| assignmentId, submittedOnTime | tutor-support |
| milestoneId, completed | learner-progress |
| ipAddress | none |
| deviceModel | none |
| secondsOnPage | none |

Three fields have no purpose. The right default is to stop collecting them. If someone argues that \`secondsOnPage\` is needed, they must add a purpose to the register, with a description and users, and that purpose goes through review. That is purpose limitation working as a process, not a slogan.
:::

## What the mapping drives

The field-to-purpose table is not paperwork; it is input to other controls.

- **Minimisation**: fields with no purpose are removed from the ingestion allowlist you built in Module 2.
- **Access**: each purpose names its users, so a tutor's role grants access to the tutor-support fields only.
- **Retention**: each purpose has its own retention need. If learner-progress needs data only until the end of the course, that field can be deleted then, even if course-improvement keeps aggregates longer.
- **Transparency**: the register is the source for the learner-facing notice, so the notice matches reality.
- **Impact assessment**: the register is the "systematic description of the processing and its purposes" that a DPIA needs.

:::warning Common mistake
Writing purposes so broad that every field fits, such as "to improve the learning experience". A purpose that justifies everything limits nothing. A good purpose names the decision it informs and who makes it, narrowly enough that some fields clearly do not belong.
:::

## Keeping it honest with code

Registers drift when someone adds a field to the event schema and forgets the register. A check that runs in continuous integration can compare the collected fields with the register and fail the build if any field has no purpose. Your exercise implements that check and a mapping function that produces the table above.

## Real-world application

In code review, treat a new field the way you would treat a new dependency: it needs a reason. Pair the schema change with a register change that names the purpose, and let the automated check enforce the pairing. Over time the register becomes the most reliable description of what your analytics actually does.`,
          keyTerms: [
            {
              term: "Purpose register",
              definition: "A documented list of processing purposes, each with a description, users, basis and the fields it needs.",
            },
            {
              term: "Unjustified field",
              definition: "A collected field that no declared purpose needs, and which should therefore not be collected.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Flag fields with no declared purpose",
            prompt: `Implement two functions.

1. \`mapFieldsToPurposes(fields, purposes)\`: \`fields\` is an array of collected field names; \`purposes\` is an array of \`{ id, fields }\`. Return an object whose keys are the collected fields and whose values are arrays of the purpose \`id\`s that list that field, in the order the purposes appear. Fields used by no purpose map to an empty array.
2. \`unjustifiedFields(fields, purposes)\`: return the collected fields that no purpose lists, in the order they appear in \`fields\`.

Fields that a purpose lists but that are not collected are ignored.`,
            starter: `function mapFieldsToPurposes(fields, purposes) {
  const map = {};
  // For each collected field, list the ids of purposes that use it
  return map;
}

function unjustifiedFields(fields, purposes) {
  // Return collected fields that no purpose declares
  return [];
}`,
            solution: `function mapFieldsToPurposes(fields, purposes) {
  const map = {};
  for (const field of fields) {
    map[field] = purposes.filter((p) => p.fields.includes(field)).map((p) => p.id);
  }
  return map;
}

function unjustifiedFields(fields, purposes) {
  const map = mapFieldsToPurposes(fields, purposes);
  return fields.filter((field) => map[field].length === 0);
}`,
            tests: [
              {
                name: "maps a shared field to every purpose that uses it, in order",
                check: "JSON.stringify(mapFieldsToPurposes([\"learnerRef\"], [{ id: \"course-improvement\", fields: [\"learnerRef\", \"quizId\"] }, { id: \"tutor-support\", fields: [\"learnerRef\"] }]).learnerRef) === JSON.stringify([\"course-improvement\", \"tutor-support\"])",
              },
              {
                name: "maps an unused field to an empty array",
                check: "(() => { const m = mapFieldsToPurposes([\"ipAddress\"], [{ id: \"p\", fields: [\"score\"] }]); return Array.isArray(m.ipAddress) && m.ipAddress.length === 0; })()",
              },
              {
                name: "flags fields with no declared purpose, in collected order",
                check: "JSON.stringify(unjustifiedFields([\"learnerRef\", \"ipAddress\", \"quizId\", \"deviceModel\", \"secondsOnPage\"], [{ id: \"course-improvement\", fields: [\"learnerRef\", \"quizId\"] }])) === JSON.stringify([\"ipAddress\", \"deviceModel\", \"secondsOnPage\"])",
              },
              {
                name: "returns nothing when every field is justified",
                check: "unjustifiedFields([\"learnerRef\", \"milestoneId\"], [{ id: \"learner-progress\", fields: [\"learnerRef\", \"milestoneId\", \"completed\"] }]).length === 0",
              },
            ],
            hints: [
              "For each field, filter the purposes whose fields array includes it, then map to the purpose id.",
              "unjustifiedFields can reuse mapFieldsToPurposes and keep fields whose list is empty.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which purpose statement is specific enough to limit what data is collected?",
              options: [
                "Enable future innovation in teaching",
                "Support data-driven decision-making by tutors, managers and support services across the college",
                "Help personal tutors notice their own learners who have missed two or more deadlines",
                "Improve the learning experience",
              ],
              answer: 2,
              feedback: [
                "Future innovation is open-ended and justifies collecting everything.",
                "Listing several groups of staff does not make it specific: it names no decision and no signal, so it limits nothing.",
                "Correct: it names the decision, who makes it and the signal needed, so most fields clearly do not belong.",
                "Almost any field could be argued to improve the experience, so it limits nothing.",
              ],
              explain: "A useful purpose names a specific decision, the people who make it and therefore the data it needs.",
            },
          ],
          takeaways: [
            "A purpose register lists each purpose with its users and the fields it needs.",
            "Any collected field that no purpose needs should stop being collected.",
            "The field-to-purpose mapping drives minimisation, access, retention, notices and the DPIA.",
            "An automated check that fails on unjustified fields keeps the register and the schema in step.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "multi",
            prompt: "Which of these fields are quasi-identifiers in a learner dataset? Select all that apply.",
            options: [
              "Combination of optional modules taken",
              "Home postcode",
              "Institutional email address",
              "Date of birth",
              "Student number",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: a rare combination of modules can single out one learner.",
              "Correct: location fields are classic quasi-identifiers.",
              "An email address is a direct identifier: it identifies the person on its own.",
              "Correct: birth date narrows the population sharply, especially combined with other fields.",
              "A student number is a direct identifier: it points to one learner on its own, so it is removed rather than generalised.",
            ],
            explain: "Quasi-identifiers do not identify alone but combine to single people out. Email addresses and student numbers are direct identifiers.",
          },
          {
            type: "scenario",
            scenario: "Larkspur's DFD shows the analytics warehouse sending a nightly file of learnerEmail and riskScore to a text-messaging company. The DFD shows no agreement with that company.",
            prompt: "What should happen before this flow goes live?",
            options: [
              "Redraw the company inside the trust boundary, since it works for the college",
              "Nothing, because a risk score is an inference, not data supplied by the learner",
              "Nothing, because the file is sent over an encrypted connection each night",
              "Confirm the purpose and minimal fields, and sign a processor agreement or remove the flow",
            ],
            answer: 3,
            feedback: [
              "Redrawing the diagram does not change who controls the company's systems.",
              "A risk score linked to an email address is personal data, and inferred data is still personal data.",
              "Encryption in transit protects the transfer but does not provide a contract or a purpose.",
              "Correct: a personal data flow crossing a trust boundary needs a justified purpose, minimal fields and an agreement.",
            ],
            explain: "Boundary-crossing flows of personal data need purpose, minimisation and an appropriate agreement. Diagrams must reflect reality.",
          },
          {
            type: "fill",
            prompt: "A collected field that appears in no purpose in the purpose register should be ____ from collection.",
            accept: ["removed", "dropped", "excluded", "deleted"],
            explain: "If no declared purpose needs a field, collecting it fails data minimisation, so it should be removed unless a new purpose is reviewed and added.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This function should return collected fields that no purpose uses, but it returns fields that ARE used. Click the faulty line.",
            code: `function unjustifiedFields(fields, purposes) {
  const used = new Set(purposes.flatMap((p) => p.fields));
  return fields.filter((f) => used.has(f));
}`,
            answerLine: 3,
            fix: "  return fields.filter((f) => !used.has(f));",
            explain: "The filter keeps fields that are in the used set. It should keep fields that are NOT used, so the condition must be negated.",
          },
          {
            type: "single",
            prompt: "Which element of a data-flow diagram marks where control, law or contract changes?",
            options: ["A trust boundary", "A process", "A data store", "An external entity"],
            answer: 0,
            feedback: [
              "Correct: flows crossing a trust boundary are where governance gaps usually appear.",
              "A process transforms data within a zone.",
              "A data store is where data rests, not a change of control.",
              "An external entity is outside your control, but the boundary is what marks the change.",
            ],
            explain: "Trust boundaries separate zones of control. Every flow that crosses one needs particular scrutiny.",
          },
          {
            type: "order",
            prompt: "Order the steps for adding a new field to Larkspur's analytics events.",
            items: [
              "Write the purpose that needs the field and the decision it informs",
              "Classify the field and add it, with its purpose, to the purpose register",
              "Add the field to the ingestion allowlist",
              "Run the automated check that every collected field has a purpose",
            ],
            explain: "Purpose comes first, then classifying and registering the field (one step: the register entry records the classification), then the technical change, then the automated check that proves the register and schema agree.",
          },
        ],
      },
    },
    {
      id: "impact-assessment",
      title: "Data protection impact assessment",
      summary: "When a DPIA is needed, what it contains, how to score risks and mitigations, and a full worked example for an early-warning dashboard.",
      lessons: [
        {
          id: "dpia-structure",
          title: "When you need a DPIA and what goes in it",
          objectives: [
            "Identify when GDPR Article 35 requires a DPIA and when one is good practice",
            "List the minimum contents of a DPIA",
            "Order the steps of a DPIA process",
          ],
          body: `A **data protection impact assessment (DPIA)** is a structured way to describe a processing activity, check that it is necessary and proportionate, identify risks to people and decide how to reduce them. In engineering terms it is a design review focused on the people the data is about. Done early, it changes designs cheaply. Done after launch, it mostly documents regret.

## When a DPIA is required

Under GDPR Article 35(1), a controller must carry out a DPIA before processing that is likely to result in a **high risk** to people's rights and freedoms, taking into account the nature, scope, context and purposes of the processing, especially when using new technologies. Article 35(3) gives three cases where a DPIA is always required:

- **(a)** a systematic and extensive evaluation of personal aspects based on automated processing, including profiling, on which decisions with legal or similarly significant effects are based;
- **(b)** large-scale processing of special category data, or data about criminal convictions and offences;
- **(c)** systematic monitoring of a publicly accessible area on a large scale.

Supervisory authorities, such as the ICO in the UK, also publish lists of processing that needs a DPIA. Learning analytics often has several warning signs at once: children or other vulnerable people, profiling, prediction, new technology and data matched from several sources. The ICO describes a DPIA as good practice for any major project involving personal data, even where one is not strictly required. For an advanced analytics feature, assume you need one unless your data protection officer (DPO) advises otherwise.

## Minimum contents

Article 35(7) says a DPIA must contain at least:

1. a **systematic description** of the processing and its purposes, including any legitimate interest pursued;
2. an assessment of the **necessity and proportionality** of the processing in relation to its purposes;
3. an assessment of the **risks** to the rights and freedoms of the people concerned;
4. the **measures** envisaged to address the risks, including safeguards and security measures, and how compliance will be demonstrated.

Article 35(2) requires the controller to seek the advice of its DPO, where one is designated. If a high risk remains that cannot be mitigated, the controller must consult the supervisory authority before processing (Article 36; the ICO calls this prior consultation).

## A practical process

The ICO's guidance describes a process that maps well onto engineering work. In outline:

1. **Identify the need** for a DPIA, using a screening checklist.
2. **Describe the processing**: nature, scope, context and purposes. Your purpose register and data-flow diagram from Module 4 do most of this work.
3. **Consider consultation** with the people affected or their representatives, such as a learner panel or students' union, and with processors, security staff and the DPO.
4. **Assess necessity and proportionality**, including the lawful basis, minimisation, retention, transparency and how people's rights are supported.
5. **Identify and assess risks** to individuals, scoring likelihood and severity.
6. **Identify measures** to reduce each risk, and record the residual risk.
7. **Sign off and record outcomes**, including the DPO's advice and any decision to depart from it.
8. **Integrate the outcomes** into the project plan, as backlog items with owners.
9. **Keep it under review**, revisiting the DPIA when the processing changes.

The ICO has noted that its DPIA guidance is under review following the Data (Use and Access) Act 2025, so check its current pages for UK details.

:::example Worked example: screening a feature
Larkspur proposes a "study-time insights" feature that shows each learner how their weekly study time compares with the course median. Screening questions: Does it profile people? Mildly: it compares each person to a benchmark. Are children involved? Some first-year learners are 17. Is new technology used? No. Is data combined from several sources? No. Are decisions made about people? No: only the learner sees it. Result: the DPO advises a short DPIA as good practice, because of the minors and the comparison, rather than the full process needed for a predictive model.
:::

:::warning Common mistake
Writing the DPIA after the system is built, as a compliance document. A DPIA that cannot change the design is not doing its job. Start it when the purpose and data flow are first sketched, and update it as the design evolves.
:::

## Real-world application

Keep the DPIA in the same repository or wiki as the design docs, link each mitigation to a ticket and each ticket to a test where possible. When the feature changes, such as when a new data source is added, the DPIA review becomes part of the change, not an afterthought.`,
          keyTerms: [
            {
              term: "DPIA",
              definition: "Data protection impact assessment: a documented process to describe processing, assess necessity and proportionality, and identify and mitigate risks to people.",
            },
            {
              term: "Data protection officer (DPO)",
              definition: "A person who advises an organisation on data protection and monitors compliance; under the GDPR their advice must be sought on DPIAs where one is designated.",
            },
            {
              term: "Prior consultation",
              definition: "Consulting the supervisory authority before processing when a DPIA shows a high risk that cannot be mitigated (GDPR Article 36).",
            },
          ],
          exercise: {
            type: "order",
            title: "Run the DPIA process in order",
            prompt: "Put these DPIA steps in the order the process follows.",
            items: [
              "Identify the need for a DPIA with a screening checklist",
              "Describe the nature, scope, context and purposes of the processing",
              "Consult the people affected, processors and the DPO",
              "Assess necessity and proportionality",
              "Identify and assess risks to individuals",
              "Identify measures to reduce the risks",
              "Sign off and record outcomes, including the DPO's advice",
              "Integrate outcomes into the project plan and keep the DPIA under review",
            ],
            explain: "You must decide whether a DPIA is needed and describe the processing before you can consult meaningfully or judge necessity. Risks are assessed before measures are chosen, and sign-off records the residual risk before outcomes are built into the plan and reviewed over time.",
          },
          check: [
            {
              type: "multi",
              prompt: "Which items does GDPR Article 35(7) require a DPIA to contain at minimum? Select all that apply.",
              options: [
                "A cost-benefit analysis of the project's return on investment",
                "A systematic description of the processing and its purposes",
                "An assessment of necessity and proportionality",
                "An assessment of risks to people's rights and freedoms",
                "A record of the views of every learner affected",
              ],
              answers: [1, 2, 3],
              feedback: [
                "Financial return is not a DPIA requirement; the assessment is about risks to people.",
                "Correct: this is the first item Article 35(7) lists.",
                "Correct: this is the second item Article 35(7) lists.",
                "Correct: this is the third item Article 35(7) lists. The fourth required item is the measures to address the risks.",
                "Article 35(9) asks controllers to seek the views of the people affected where appropriate. It is not one of the Article 35(7) minimum contents.",
              ],
              explain: "Article 35(7) requires a description, a necessity and proportionality assessment, a risk assessment and the measures to address the risks.",
            },
          ],
          takeaways: [
            "A DPIA is required before processing likely to result in high risk, and always in the Article 35(3) cases.",
            "It must describe the processing, assess necessity and proportionality, assess risks and set out measures.",
            "Seek the DPO's advice, consult affected people where appropriate, and consult the regulator if high risk cannot be mitigated.",
            "Start early so the DPIA can change the design, and review it when the processing changes.",
          ],
          resources: [
            {
              title: "GDPR Article 35: Data protection impact assessment",
              url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
              note: "Official text on EUR-Lex; see Article 35. When a DPIA is required and its minimum contents",
            },
            {
              title: "ICO: Data protection impact assessments",
              url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/",
              note: "UK guidance, process and template",
            },
          ],
        },
        {
          id: "risk-scoring-and-mitigation",
          title: "Scoring risks and planning mitigations",
          objectives: [
            "Describe risks to individuals in terms of a source, an event and an impact",
            "Score inherent and residual risk with a likelihood and severity matrix",
            "Implement a risk register calculation that flags risks needing escalation",
          ],
          body: `The heart of a DPIA is its risk assessment. The risks in question are **risks to people**, the learners and others the data is about, not risks to the organisation's reputation or budget. A breach that would embarrass the college but not affect any learner is a low DPIA risk. A model that quietly lowers the expectations tutors have of some learners is a high one, even if nobody ever complains.

## Writing a risk statement

A useful risk statement has three parts: a **source**, an **event** and an **impact on people**.

> Because the early-warning list is visible to all tutors (source), a tutor who does not teach a learner could see that learner flagged as at risk (event), leading to stigma and unfair treatment in other courses (impact).

Vague risks such as "privacy breach" or "GDPR non-compliance" cannot be scored or mitigated precisely. Specific statements point directly at a mitigation, in this case restricting the list to each learner's own tutor.

## A simple scoring matrix

This course uses a 3 × 3 scheme. Your organisation's template may use different scales, which is fine as long as it is applied consistently.

| Likelihood | Score | Severity | Score |
|---|---|---|---|
| Remote | 1 | Minimal | 1 |
| Possible | 2 | Significant | 2 |
| Probable | 3 | Severe | 3 |

The **risk score** is likelihood × severity, giving 1, 2, 3, 4, 6 or 9. The rating bands used here are: 1–2 **low**, 3–4 **medium**, 6–9 **high**.

| | Minimal (1) | Significant (2) | Severe (3) |
|---|---|---|---|
| **Probable (3)** | 3 medium | 6 high | 9 high |
| **Possible (2)** | 2 low | 4 medium | 6 high |
| **Remote (1)** | 1 low | 2 low | 3 medium |

You score each risk twice. **Inherent risk** is the risk with the design as proposed. **Residual risk** is the risk after the planned measures are in place. A good mitigation changes at least one of the two factors, and you should be able to say which and why.

:::example Worked example: one risk, scored twice
Risk: a predictive flag is shown to learners' tutors, and learners from some groups are flagged wrongly more often, leading to lowered expectations and unequal treatment.

- Inherent: likelihood *probable* (3), because the training data reflects past inequalities; severity *significant* (2), because flags shape tutor behaviour but do not change grades directly. Score 6, **high**.
- Measures: audit error rates by group before launch and each term (Module 9), show tutors the flag's limitations, require a supportive conversation rather than any sanction, and let learners see and contest their flag.
- Residual: likelihood *possible* (2), severity *significant* (2). Score 4, **medium**. Recorded with an owner and a review date.

If a residual risk stays **high** after all reasonable measures, the DPIA must be escalated: the feature is redesigned or dropped, or, under the GDPR, the regulator is consulted before processing.
:::

:::warning Scoring the wrong likelihood
Scoring the likelihood of an incident happening anywhere, instead of its likelihood for this processing. Or the reverse: rating severity low because "only a few learners" are affected. Severity is about the impact on each affected person. A severe harm to five learners is still severe.
:::

## Turning the register into code

Risk registers live longest when they are data. A JSON register can be validated, totalled and reported automatically, for example to list every risk whose residual rating is still high. Your exercise implements the scoring and the escalation check:

\`\`\`json
{
  "id": "R3",
  "statement": "Flag visible to all tutors leads to stigma in other courses",
  "inherent": { "likelihood": 3, "severity": 2 },
  "residual": { "likelihood": 1, "severity": 2 },
  "owner": "Head of Digital Learning"
}
\`\`\`

## Real-world application

Run the risk workshop with a mixed group: an engineer who knows the data flows, a teacher who knows how flags will be used, a learner representative who knows how it feels to be flagged, and the DPO. Each sees different risks. The engineer's job is to turn every agreed measure into a concrete, testable change.`,
          keyTerms: [
            {
              term: "Inherent risk",
              definition: "The risk to people with the processing designed as proposed, before planned measures.",
            },
            {
              term: "Residual risk",
              definition: "The risk that remains after the planned measures are applied.",
            },
            {
              term: "Risk statement",
              definition: "A description of a risk as a source, an event and an impact on people.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Score a DPIA risk register",
            prompt: `Implement the scoring scheme from the lesson.

1. \`rateRisk(likelihood, severity)\`: both are integers from 1 to 3. Return \`{ score, rating }\` where \`score\` is likelihood × severity and \`rating\` is \`"low"\` for 1–2, \`"medium"\` for 3–4 and \`"high"\` for 6–9.
2. \`assessRegister(risks)\`: each risk has \`id\`, \`inherent\` and \`residual\`, each \`{ likelihood, severity }\`. Return \`{ rows, escalate }\` where \`rows\` is an array of \`{ id, inherent, residual }\` with each value replaced by its \`rateRisk\` result, and \`escalate\` is an array of the ids whose **residual** rating is \`"high"\`, in register order.`,
            starter: `function rateRisk(likelihood, severity) {
  // score = likelihood x severity; rating low (1-2), medium (3-4), high (6-9)
  return { score: 0, rating: "low" };
}

function assessRegister(risks) {
  return { rows: [], escalate: [] };
}`,
            solution: `function rateRisk(likelihood, severity) {
  const score = likelihood * severity;
  const rating = score >= 6 ? "high" : score >= 3 ? "medium" : "low";
  return { score, rating };
}

function assessRegister(risks) {
  const rows = risks.map((r) => ({
    id: r.id,
    inherent: rateRisk(r.inherent.likelihood, r.inherent.severity),
    residual: rateRisk(r.residual.likelihood, r.residual.severity),
  }));
  const escalate = rows.filter((row) => row.residual.rating === "high").map((row) => row.id);
  return { rows, escalate };
}`,
            tests: [
              {
                name: "scores and rates the matrix corners and middle",
                check: "rateRisk(1, 1).rating === \"low\" && rateRisk(3, 3).score === 9 && rateRisk(3, 3).rating === \"high\" && rateRisk(2, 2).rating === \"medium\"",
              },
              {
                name: "uses the band edges correctly",
                check: "rateRisk(1, 2).rating === \"low\" && rateRisk(1, 3).rating === \"medium\" && rateRisk(2, 3).rating === \"high\"",
              },
              {
                name: "computes inherent and residual ratings for each risk",
                check: "(() => { const out = assessRegister([{ id: \"R1\", inherent: { likelihood: 3, severity: 2 }, residual: { likelihood: 2, severity: 2 } }]); const r = out.rows[0]; return r.id === \"R1\" && r.inherent.score === 6 && r.inherent.rating === \"high\" && r.residual.score === 4 && r.residual.rating === \"medium\"; })()",
              },
              {
                name: "escalates only risks whose residual rating is high",
                check: "JSON.stringify(assessRegister([{ id: \"R1\", inherent: { likelihood: 3, severity: 3 }, residual: { likelihood: 1, severity: 3 } }, { id: \"R2\", inherent: { likelihood: 3, severity: 3 }, residual: { likelihood: 2, severity: 3 } }, { id: \"R3\", inherent: { likelihood: 2, severity: 3 }, residual: { likelihood: 3, severity: 3 } }]).escalate) === JSON.stringify([\"R2\", \"R3\"])",
              },
            ],
            hints: [
              "Compute the score first, then choose the rating with comparisons such as score >= 6.",
              "In assessRegister, map each risk to a row using rateRisk twice, then filter rows on residual.rating.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which is the best-formed DPIA risk statement?",
              options: [
                "GDPR non-compliance",
                "Flags visible to all tutors may lead tutors outside the course to stigmatise a learner",
                "A breach of the analytics warehouse could lead to regulatory fines and reputational damage for the college",
                "Learners may be harmed by the early-warning flags",
              ],
              answer: 1,
              feedback: [
                "Non-compliance is a consequence for the organisation, not a described harm to people.",
                "Correct: it names a source, an event and an impact on people, so it can be scored and mitigated.",
                "This describes consequences for the college. A DPIA assesses risks to the people the data is about.",
                "Too vague: it names no source or event, so it cannot be scored or pointed at a mitigation.",
              ],
              explain: "Risk statements should describe a source, an event and an impact on the people concerned.",
            },
            {
              type: "scenario",
              scenario: "After all reasonable measures, a risk in Larkspur's DPIA still scores likelihood 2 and severity 3.",
              prompt: "Using this lesson's bands, what is the residual rating and what should happen?",
              options: [
                "Medium (6): proceed once the DPO has been informed of the risk in writing",
                "Medium (5): proceed and review the risk at the next annual DPIA review",
                "High (6): escalate, redesign or drop it, or consult the regulator",
                "High (6): proceed, because all reasonable measures are already in place",
              ],
              answer: 2,
              feedback: [
                "6 is high, and informing the DPO is not a substitute for escalation.",
                "2 × 3 is 6, not 5, and 6 falls in the high band.",
                "Correct: 2 × 3 = 6, which is high. A residual high risk must be escalated before processing.",
                "The rating is right, but a residual high risk cannot simply be accepted because the measures are exhausted; it must be escalated.",
              ],
              explain: "Residual high risks require escalation: redesign, abandon, or prior consultation with the supervisory authority under the GDPR.",
            },
          ],
          takeaways: [
            "DPIA risks are risks to people, written as a source, an event and an impact.",
            "Score each risk as likelihood × severity, before and after mitigation.",
            "Each mitigation should reduce likelihood, severity or both, and you should say which.",
            "A residual high risk must be escalated, not accepted quietly.",
          ],
        },
        {
          id: "worked-dpia-early-warning",
          title: "Worked example: a DPIA for an early-warning dashboard",
          objectives: [
            "Follow a complete DPIA for a predictive learning analytics feature",
            "Judge necessity and proportionality using alternatives",
            "Write a DPIA section for a feature of your own",
          ],
          body: `This lesson walks through a condensed DPIA for a realistic, higher-risk feature. Use it as a model for the capstone. Names and data are synthetic.

## 1. Description of the processing

**Proposal.** Larkspur College wants an early-warning dashboard for first-year undergraduate courses. Each week it estimates, for every learner, the chance of not completing the module, and shows learners above a threshold to their personal tutor, who may offer a supportive conversation.

**Data.** From the purpose register: pseudonymous learner reference, weekly assignment submission status, quiz results, and a count of weeks with any LMS activity. Proposed but questioned: minutes active per day, forum post counts, disability status, and home postcode.

**Flows.** LMS events go through the allowlisted collector into the warehouse; a weekly batch job scores learners; flagged learners' names are shown only in the dashboard of their own personal tutor. A processor, the hosting provider, operates under an Article 28 contract.

**People affected.** About 1,200 first-year learners per year, some aged 17, and the personal tutors who see the flags.

## 2. Necessity and proportionality

**Purpose.** Help tutors offer support early enough to make a difference. Legitimate and explainable to learners.

**Is prediction necessary?** The team tested a simpler rule against two previous years of pseudonymised course records (invented for this example): "two or more missed submissions, or no LMS activity for 14 days". It identified almost as many of the learners who went on not to complete as the model did, with a similar number of false alarms, and it is transparent and easy to contest. The DPIA therefore recommends launching with the **rule first**, and using the model only if an evaluation shows it adds meaningful benefit.

**Minimisation.** Minutes active per day is dropped: it penalises learners who study offline and adds surveillance for little gain. Forum post counts are dropped because of chilling effects. Disability status and postcode are excluded from the model. A later bias audit may need protected characteristics, and that use must be justified in its own right, handled separately under strict access and documented in this DPIA.

**Lawful basis and transparency.** Public task, confirmed by the DPO. A plain-language notice explains the flag, what triggers it, who sees it and how to object or ask for it to be reviewed.

**Retention.** Weekly flags deleted at the end of the academic year; aggregate evaluation statistics kept for three years.

## 3. Risks and measures

| ID | Risk to learners | Inherent | Measures | Residual | Owner | Review |
|---|---|---|---|---|---|---|
| R1 | Unequal error: some groups flagged wrongly more often, lowering expectations | 3 × 2 = 6 high | Rule-based signals, bias audit each term, flags framed as "may benefit from a check-in" | 2 × 2 = 4 medium | Analytics lead | Each term |
| R2 | Flag seen by staff who do not teach the learner, causing stigma | 3 × 2 = 6 high | Role-based access: own tutees only; audit log of views | 1 × 2 = 2 low | Platform lead | Each term |
| R3 | Flag treated as a judgement and used for decisions such as extensions or discipline | 2 × 3 = 6 high | Written use policy: support only; technical separation from other systems; review of any new use | 1 × 3 = 3 medium | Head of student support | Each term |
| R4 | Chilling effects: learners game activity counts | 2 × 1 = 2 low | Use submission-based signals rather than click counts | 1 × 1 = 1 low | Analytics lead | Yearly |
| R5 | Breach of flagged-learner list | 2 × 2 = 4 medium | Encryption, least privilege, short retention | 1 × 2 = 2 low | Security lead | Yearly |
| R6 | Learners unaware, unable to contest | 3 × 2 = 6 high | Notice, learner-facing view of their own signals, contest route with human review | 1 × 2 = 2 low | Head of student support | Each term |

No residual risk is high, so no prior consultation with the supervisory authority is needed. R1 and R3 remain medium.

**Consultation.** A learner panel asked for plain wording and a way to see their own signals. Tutors asked for the reason behind each flag. The DPO reviewed the draft. The first two led to R6's measures and to showing the triggering rule to tutors.

## 4. Sign-off and integration

The DPO advised dropping the model unless evaluation justifies it; the project board accepted that advice. Every measure became a backlog item with an owner, and the access rule for R2 and the suppression rules for the aggregate views have automated tests.

:::example What changed because of the DPIA
The original proposal, an hourly-updated engagement score from click data visible to all staff, became a weekly, rule-based, tutor-only, contestable signal using a fraction of the data. That is a DPIA doing its job: the purpose stayed the same, and the design became proportionate.
:::

:::warning Common mistake
Treating the DPIA as approval for the original design with a few security measures added. The most valuable outcomes are usually changes to the purpose, the data and the decision flow, not extra encryption.
:::

## Real-world application

Keep the DPIA alive. Each term, re-run the bias audit, review the risk register, and check whether the processing has drifted, for example whether someone has started using flags for a new purpose. Record the review date and outcome in the DPIA itself.`,
          keyTerms: [
            {
              term: "Early-warning system",
              definition: "An analytics feature that identifies learners who may need support, using rules or predictive models.",
            },
            {
              term: "Rule-based signal",
              definition: "A transparent condition, such as two missed submissions, used instead of or before a predictive model.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write a DPIA section for a new feature",
            prompt: "Larkspur now proposes a \"peer comparison\" panel that shows each learner where their quiz average sits relative to their class, for example \"you are in the bottom 20%\". Write the necessity and proportionality section and two risk rows (risk statement, inherent score, measures, residual score) of a DPIA for this feature.",
            guidance: `A strong answer:

- States the purpose precisely (for example, helping learners calibrate their study effort) and checks whether it is legitimate and explainable.
- Asks whether comparison is necessary, and considers less intrusive alternatives, such as progress against course milestones or criterion-based feedback instead of rank.
- Considers small classes, where percentile positions can reveal others' results, and the effect of "bottom 20%" messages on motivation and wellbeing.
- Writes risk statements with a source, event and impact on learners, such as demotivation, anxiety or disclosure of classmates' results in small groups.
- Scores inherent and residual risk with likelihood × severity and names which factor each measure reduces.
- Proposes measures such as making the panel optional, using broad bands, suppressing comparison in small groups and framing messages supportively.`,
          },
          check: [
            {
              type: "single",
              prompt: "In the worked DPIA, why did the team launch with a rule rather than the predictive model?",
              options: [
                "The model needed more staff time to maintain than the college could provide",
                "Predictive models are banned in education under the GDPR's rules on profiling",
                "The rule uses more data and is therefore more accurate",
                "The rule met the purpose almost as well, so the model was not shown to be necessary",
              ],
              answer: 3,
              feedback: [
                "Running costs were not the reason given; necessity and proportionality were.",
                "Predictive models are not banned; they need stronger justification and safeguards.",
                "The rule uses less data, not more.",
                "Correct: necessity means using the less intrusive option when it achieves the purpose.",
              ],
              explain: "When a less intrusive approach achieves the purpose, the more intrusive one is not necessary.",
            },
          ],
          takeaways: [
            "A good DPIA describes the processing precisely, using the purpose register and data-flow diagram.",
            "Necessity testing often replaces a model with a simpler, transparent rule.",
            "Every high inherent risk needs specific measures and a scored residual risk with an owner.",
            "The best DPIA outcomes change the design, not just the security controls.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which situation does GDPR Article 35(3) list as always requiring a DPIA?",
            options: [
              "Systematic, extensive automated evaluation, including profiling, used for significant decisions",
              "Any processing of children's personal data by a school or college",
              "Processing that has already been running for more than a year",
              "Large-scale processing of any personal data for statistical or research purposes",
            ],
            answer: 0,
            feedback: [
              "Correct: this is the first case Article 35(3) lists: systematic and extensive automated evaluation, including profiling, on which decisions with legal or similarly significant effects are based.",
              "Children's data calls for care and may make a DPIA good practice, but it is not one of the cases Article 35(3) lists.",
              "Duration is not a trigger. A DPIA should come before processing starts.",
              "Article 35(3) lists large-scale processing of special category data, not of any personal data, and research use is not itself a trigger.",
            ],
            explain: "Article 35(3) covers significant automated evaluation including profiling, large-scale special category data, and large-scale systematic monitoring of public areas.",
          },
          {
            type: "fill",
            prompt: "The risk that remains after planned measures are applied is called ____ risk.",
            accept: ["residual"],
            explain: "Residual risk is scored after mitigation. Inherent risk is the risk with the design as originally proposed.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the expression so that the rating is \"high\" for scores of 6 or more.",
            code: "const rating = ____ ? \"high\" : score >= 3 ? \"medium\" : \"low\";",
            accept: ["score >= 6", "score>=6", "6 <= score", "score > 5", "score > 4"],
            explain: "Scores in the 3 × 3 matrix are 1, 2, 3, 4, 6 or 9, so score >= 6 (or score > 4) selects exactly the high band.",
          },
          {
            type: "scenario",
            scenario: "A DPIA risk reads: \"Risk: data breach. Likelihood 3, severity 3. Measure: encryption. Residual: likelihood 1, severity 1.\"",
            prompt: "What is the main weakness?",
            options: [
              "Likelihood and severity should be scored after the measures are chosen",
              "The risk is vague and the scores drop with no reasoning",
              "Breach risks belong in the security plan rather than in a DPIA",
              "Encryption cannot reduce a breach risk, so the residual score is wrong",
            ],
            answer: 1,
            feedback: [
              "A DPIA scores the risk before and after measures, so both sets of scores belong there.",
              "Correct: the statement lacks a source, event and impact, and the scores move without reasoning. Encryption may reduce the likelihood of exposure, but the impact on a person if data is exposed is unchanged.",
              "Breaches are a legitimate DPIA risk, alongside the security plan.",
              "Encryption can reduce the likelihood of exposure; the issue is the unexplained drop in both scores, especially severity.",
            ],
            explain: "Risks must be specific, and each measure should say which factor it reduces and why. Mitigations rarely reduce both factors to the minimum.",
          },
          {
            type: "multi",
            prompt: "In the worked early-warning DPIA, which measures reduced risk by changing the design rather than adding security? Select all that apply.",
            options: [
              "Showing flags only to each learner's own tutor",
              "Replacing minutes-active signals with submission-based signals",
              "Launching with a transparent rule instead of a predictive model",
              "Encrypting the warehouse",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Correct: an access design decision that limits who can see flags.",
              "Correct: this reduces surveillance and chilling effects at the source.",
              "Correct: this changes the nature of the processing to something less intrusive and easier to contest.",
              "Encryption is a security measure, valuable but not a design change to the processing.",
            ],
            explain: "The most effective DPIA outcomes change what data is used, who sees it and how decisions are made.",
          },
          {
            type: "order",
            prompt: "Order the parts of a DPIA risk row as you would complete them.",
            items: [
              "Risk statement",
              "Inherent likelihood and severity",
              "Measures",
              "Residual likelihood and severity",
              "Owner and review date",
            ],
            explain: "You describe the risk, score it as proposed, choose measures, re-score it with the measures in place and then assign ownership and review.",
          },
        ],
      },
    },
    {
      id: "de-identification",
      title: "De-identification: pseudonymisation, anonymisation and k-anonymity",
      summary: "Replace identifiers with keyed pseudonyms, understand why anonymisation is harder than it looks, and measure and improve k-anonymity with generalisation and suppression.",
      lessons: [
        {
          id: "keyed-pseudonymisation",
          title: "Pseudonymisation with keyed hashing",
          objectives: [
            "Explain what pseudonymisation is and why pseudonymised data is still personal data for the controller who holds the key",
            "Demonstrate why a plain hash of an email address can be reversed by guessing",
            "Describe how keyed hashing (HMAC) and key management prevent that attack",
          ],
          body: `Analysts rarely need to know *who* a learner is. They need to know that the quiz attempt and the assignment submission came from the *same* learner. **Pseudonymisation** gives you that: it replaces identifiers such as an email address with a consistent substitute, so records can still be linked to each other but not, without extra information, to a named person.

## What pseudonymisation is, legally and technically

GDPR Article 4(5) defines pseudonymisation as processing personal data so that it can no longer be attributed to a specific person **without the use of additional information**, provided that information is kept separately and protected by technical and organisational measures. Recital 26 adds the crucial consequence: pseudonymised data that could be attributed to a person using additional information is **still personal data**. Pseudonymisation is a valuable safety measure, explicitly mentioned in Article 25, but it does not take data outside data protection law.

That statement is about **you**, the controller who holds the key. In *EDPS v SRB* (Case C-413/23 P, judgment of 4 September 2025, decided under the parallel rules for EU institutions), the Court of Justice held that pseudonymised data is not personal data in every case and for every person: for a recipient who cannot lift the pseudonymisation or otherwise reasonably identify people, it may not be. For your team it stays personal data, and sharing it is still processing under the law. Whether it is personal data in a recipient's hands is a question for your data protection officer.

Technically there are two common approaches:

- **Tokenisation**: generate a random pseudonym for each learner and store the mapping in a protected lookup table.
- **Keyed hashing**: compute the pseudonym from the identifier with a secret key, so the same learner always gets the same pseudonym without storing a table.

## Why a plain hash is not enough

A cryptographic hash such as SHA-256 is one-way: you cannot run it backwards. It is tempting to think that \`sha256(email)\` is therefore safe. It is not, because the attacker does not need to run it backwards. The set of possible inputs is small and guessable. Larkspur's learner emails follow a pattern, and a class list, a staff directory or a leaked mailing list gives an attacker a list of candidates. The attacker hashes every candidate and looks for matches. This is a **dictionary attack**, and it re-identifies every learner whose email is in the candidate list.

:::example Worked example: reversing a plain hash
A dataset shared for research contains \`d22f60692264d05f...\`, the first 16 hex characters of SHA-256 of \`learner-0042@example.edu\`. An attacker with the class list computes SHA-256 for each of the 300 addresses on it, a task that takes a fraction of a second, and finds the one that matches. The hash hid nothing; it only slowed the attacker down by the time it takes to compute 300 hashes.
:::

## Keyed hashing with HMAC

The fix is to mix in a secret that the attacker does not have. **HMAC** (hash-based message authentication code) is a standard construction for computing a keyed hash. Without the key, an attacker cannot compute the pseudonym for a guessed email, so the dictionary attack fails. In Node.js:

\`\`\`javascript
const crypto = require("node:crypto");

// Load the key from a secrets manager or environment variable, never from source code.
const key = process.env.PSEUDONYM_KEY;

function pseudonym(email) {
  const normalised = email.trim().toLowerCase();
  return crypto.createHmac("sha256", key).update(normalised).digest("hex").slice(0, 16);
}
\`\`\`

Three details matter:

- **Normalise first.** Without trimming and lower-casing, \`Learner-0042@example.edu \` and \`learner-0042@example.edu\` would become two different learners.
- **Truncation.** Sixteen hex characters (64 bits) is plenty to avoid accidental collisions for a college-sized population. Do not truncate so far that different learners collide.
- **The key is the whole defence.** Store it separately from the data, restrict who can read it, and never commit it to a repository. Anyone with the key and a candidate list can run the dictionary attack again.

## Key management decisions

- **Per-purpose keys.** Using a different key for the research extract and the operational dashboard means the two datasets cannot be joined on the pseudonym. That enforces purpose limitation technically.
- **Rotation.** Changing the key changes every pseudonym, which breaks links to older data. Rotate when a key may be compromised, and plan how longitudinal analysis will cope.
- **Re-identification for support.** If tutors need to contact a flagged learner, a separate, access-controlled service holds the mapping or the key and logs every lookup. Analysts never get it.

:::warning Common mistake
Adding a fixed "salt" to the email and hashing it, then publishing the salt in the code repository or storing it next to the data. A salt that the attacker can read is not a secret. Use a keyed construction such as HMAC with a key protected like a password.
:::

## Real-world application

Pseudonymise at ingestion, as close to the source as possible, so the analytics warehouse never holds raw emails or student numbers. Keep the key in a secrets manager, with access limited to the ingestion service and the support lookup service. Your exercise uses a small, deliberately weak, non-cryptographic hash, because the browser sandbox has no synchronous cryptography. It is a model of the attack only: never use such a function for real pseudonyms.`,
          keyTerms: [
            {
              term: "Pseudonymisation",
              definition: "Processing data so it cannot be attributed to a person without additional information that is kept separately and protected (GDPR Article 4(5)).",
            },
            {
              term: "Dictionary attack",
              definition: "Reversing hashes by hashing every candidate input from a list and looking for matching outputs.",
            },
            {
              term: "HMAC",
              definition: "Hash-based message authentication code: a standard keyed-hash construction whose output cannot be computed without the secret key.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Run a dictionary attack on unkeyed pseudonyms",
            prompt: `A research extract replaced each learner's email with \`toyHash(email)\`. The function \`toyHash\` is provided. It is a fast, **non-cryptographic** 32-bit hash used here only to model the attack.

Implement \`reidentify(pseudonyms, candidates, hashFn)\`: \`pseudonyms\` is an array of pseudonym strings from the extract, \`candidates\` is an array of email addresses an attacker has guessed, and \`hashFn\` is the attacker's hash function. Return an object that maps each pseudonym that can be re-identified to the candidate email that produces it. Pseudonyms with no match are left out.

The tests also check that the attack **fails** when the extract was made with a keyed function whose secret the attacker does not have.`,
            starter: `// Provided: a fast, NON-cryptographic hash. Never use it for real pseudonyms.
function toyHash(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

// Provided: the keyed version the college should have used (modelled).
function toyKeyedHash(secret, s) {
  return toyHash(secret + "|" + s);
}

function reidentify(pseudonyms, candidates, hashFn) {
  const found = {};
  // Hash every candidate and record which pseudonyms it matches
  return found;
}`,
            solution: `// Provided: a fast, NON-cryptographic hash. Never use it for real pseudonyms.
function toyHash(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

// Provided: the keyed version the college should have used (modelled).
function toyKeyedHash(secret, s) {
  return toyHash(secret + "|" + s);
}

function reidentify(pseudonyms, candidates, hashFn) {
  const lookup = new Map();
  for (const email of candidates) lookup.set(hashFn(email), email);
  const found = {};
  for (const p of pseudonyms) {
    if (lookup.has(p)) found[p] = lookup.get(p);
  }
  return found;
}`,
            tests: [
              {
                name: "re-identifies every unkeyed pseudonym whose email is guessed",
                check: "(() => { const emails = [\"learner-0042@example.edu\", \"learner-0107@example.edu\", \"learner-0311@example.edu\"]; const ps = emails.map(toyHash); const r = reidentify(ps, [\"learner-0001@example.edu\"].concat(emails), toyHash); return Object.keys(r).length === 3 && r[toyHash(\"learner-0107@example.edu\")] === \"learner-0107@example.edu\"; })()",
              },
              {
                name: "leaves out pseudonyms with no matching candidate",
                check: "(() => { const ps = [toyHash(\"learner-0042@example.edu\"), toyHash(\"learner-9999@example.edu\")]; const r = reidentify(ps, [\"learner-0042@example.edu\"], toyHash); return Object.keys(r).length === 1 && r[ps[0]] === \"learner-0042@example.edu\"; })()",
              },
              {
                name: "fails against keyed pseudonyms when the attacker lacks the secret",
                check: "(() => { const emails = [\"learner-0042@example.edu\", \"learner-0107@example.edu\"]; const ps = emails.map((e) => toyKeyedHash(\"larkspur-secret-key\", e)); return Object.keys(reidentify(ps, emails, toyHash)).length === 0; })()",
              },
              {
                name: "succeeds again if the secret leaks, which is why the key must be protected",
                check: "(() => { const emails = [\"learner-0042@example.edu\", \"learner-0107@example.edu\"]; const ps = emails.map((e) => toyKeyedHash(\"larkspur-secret-key\", e)); return Object.keys(reidentify(ps, emails, (e) => toyKeyedHash(\"larkspur-secret-key\", e))).length === 2; })()",
              },
            ],
            hints: [
              "Build a lookup from hashFn(candidate) to candidate first.",
              "Then loop over the pseudonyms and copy any that appear in the lookup into the result object.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why does replacing emails with SHA-256 hashes fail to protect learners when the attacker has a class list?",
              options: [
                "SHA-256 is an old algorithm with known collisions, so hashes can be decoded",
                "SHA-256 outputs contain the original email in plain text",
                "The attacker can hash every email on the list and match the results",
                "The hashes are shorter than the emails, so different learners can end up sharing one",
              ],
              answer: 2,
              feedback: [
                "SHA-256 has no known practical collisions and cannot be inverted; it does not need to be for this attack to work.",
                "Hash outputs do not contain the input.",
                "Correct: this is a dictionary attack. A small, guessable input space defeats an unkeyed hash.",
                "Accidental collisions between learners are vanishingly unlikely with SHA-256. The problem is that guessed emails can be hashed and matched.",
              ],
              explain: "One-way functions do not help when the inputs are guessable. A secret key is needed so that the attacker cannot compute pseudonyms for guesses.",
            },
            {
              type: "multi",
              prompt: "Which practices strengthen keyed pseudonymisation? Select all that apply.",
              options: [
                "Normalise identifiers before hashing",
                "Store the key in a secrets manager, separate from the data",
                "Commit the key to the repository so every service uses the same value",
                "Use different keys for datasets that should not be joinable",
                "Use a short key that staff can remember and type in",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct: normalising prevents one learner from receiving several pseudonyms.",
                "Correct: the key is the whole defence, so it must be protected and separated.",
                "A key in a repository is readable by anyone with repository access, which defeats the purpose.",
                "Correct: per-purpose keys prevent linking datasets on the pseudonym.",
                "A short, memorable key can be guessed, which brings back the dictionary attack. Use a long random key held in a secrets manager.",
              ],
              explain: "Protect and separate the key, scope keys to purposes and normalise inputs for consistent pseudonyms.",
            },
          ],
          takeaways: [
            "Pseudonymisation keeps records linkable without names, but pseudonymised data remains personal data for the controller who holds the key.",
            "Plain hashes of guessable identifiers such as emails are reversed by dictionary attacks.",
            "Use a keyed construction such as HMAC and protect the key like a password.",
            "Per-purpose keys and logged re-identification services enforce purpose limitation technically.",
          ],
          resources: [
            {
              title: "GDPR Recital 26: Not applicable to anonymous data",
              url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
              note: "Official text on EUR-Lex; see Recital 26. Why pseudonymised data is personal data for anyone who can re-attribute it",
            },
            {
              title: "Node.js crypto.createHmac",
              url: "https://nodejs.org/api/crypto.html#cryptocreatehmacalgorithm-key-options",
              note: "Official API reference for HMAC in Node.js",
            },
          ],
        },
        {
          id: "reidentification-and-k-anonymity",
          title: "Re-identification risk and k-anonymity",
          objectives: [
            "Explain how linkage attacks re-identify supposedly anonymous records",
            "Define k-anonymity and compute it for a table",
            "Describe the limits of k-anonymity, including attribute disclosure",
          ],
          body: `**Anonymisation** is a much stronger claim than pseudonymisation. According to GDPR Recital 26, data is anonymous only if a person can no longer be identified by any means **reasonably likely to be used**, by the controller or anyone else, taking into account cost, time, available technology and future developments. Anonymous data falls outside the GDPR. That is exactly why the claim must be tested rather than assumed.

## How re-identification happens

Most real re-identifications are **linkage attacks**. The attacker has a second dataset that contains names *and* some of the same quasi-identifiers: a published graduation list, a sports team roster, social media profiles, a class photo caption, or simply knowledge of a classmate. Matching on the shared quasi-identifiers links the "anonymous" record to a name.

:::example Worked example: a linkage attack on a released table
Larkspur publishes a "de-identified" table of first-year outcomes with names removed:

| ageBand | district | programme | outcome |
|---|---|---|---|
| 16-19 | LK4 | Data Science | pass |
| 16-19 | LK4 | Data Science | fail |
| 16-19 | LK4 | Data Science | pass |
| 20-24 | LK7 | Data Science | pass |
| 35+ | LK9 | Data Science | fail |

A classmate knows that Ola (synthetic) is a mature student in her forties from district LK9 on the Data Science programme. Only one row matches, so the classmate learns Ola failed. Nothing in the release was a name; the combination of quasi-identifiers did the identifying.
:::

## k-anonymity

**k-anonymity**, introduced by Pierangela Samarati and Latanya Sweeney in the late 1990s, gives a measurable defence against this kind of linkage. Choose the quasi-identifier columns. Group the records that share exactly the same values for all of them; each group is an **equivalence class**. The table is **k-anonymous** if every equivalence class contains at least k records. The table's k is the size of its smallest class.

In the example, with quasi-identifiers \`ageBand\`, \`district\` and \`programme\`, the classes have sizes 3, 1 and 1, so the table is only 1-anonymous: at least one person is unique.

Computing k is a grouping problem:

\`\`\`javascript
function classSizes(records, qids) {
  const sizes = new Map();
  for (const r of records) {
    const key = JSON.stringify(qids.map((q) => r[q]));
    sizes.set(key, (sizes.get(key) || 0) + 1);
  }
  return sizes;
}

const rows = [
  { ageBand: "16-19", district: "LK4" },
  { ageBand: "16-19", district: "LK4" },
  { ageBand: "35+", district: "LK9" },
];
const sizes = classSizes(rows, ["ageBand", "district"]);
console.log(Math.min(...sizes.values())); // 1
\`\`\`

Using \`JSON.stringify\` on the array of values as the group key avoids a subtle bug: joining with a separator such as "|" can merge different combinations if a value itself contains that separator.

## The limits of k-anonymity

k-anonymity protects against being **singled out by quasi-identifiers**. It does not protect against everything.

- **Homogeneity (attribute disclosure).** If all three learners in a class have \`outcome = fail\`, an attacker who knows a learner is in that class learns their outcome without knowing which row is theirs. A refinement called **l-diversity** asks each class to contain several distinct sensitive values.
- **Background knowledge.** An attacker who knows extra facts can rule out rows within a class.
- **Choosing the quasi-identifiers.** If you forget a column an attacker could use, such as enrolment date, k is overstated.
- **Multiple releases.** Two releases that are each k-anonymous can be combined to narrow classes down. FERPA's de-identification standard explicitly asks institutions to take into account single or multiple releases.

:::warning k is not a certificate
Treating "k = 5" as a certificate of anonymity. k-anonymity is one measurable property of one table under one choice of quasi-identifiers. It is a useful check and a good release gate, but it is not proof that nobody can be identified.
:::

## Real-world application

Make k-anonymity a gate in any pipeline that releases record-level data: compute k for the declared quasi-identifiers and refuse to release if k is below the policy threshold. Log the k value and the quasi-identifier list with each release, so that later reviews can see exactly what was checked.`,
          keyTerms: [
            {
              term: "Linkage attack",
              definition: "Re-identifying records by matching their quasi-identifiers with another dataset that contains names.",
            },
            {
              term: "Equivalence class",
              definition: "A group of records that share identical values for all chosen quasi-identifiers.",
            },
            {
              term: "k-anonymity",
              definition: "The property that every equivalence class in a table contains at least k records.",
            },
            {
              term: "l-diversity",
              definition: "A refinement of k-anonymity requiring each equivalence class to contain several distinct values of the sensitive attribute.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build a k-anonymity checker",
            prompt: `Implement three functions for checking synthetic learner records.

1. \`classSizes(records, qids)\`: return a \`Map\` from a group key to the number of records with exactly those quasi-identifier values. Use \`JSON.stringify(qids.map((q) => r[q]))\` as the key.
2. \`kLevel(records, qids)\`: return the size of the smallest equivalence class, or \`0\` if there are no records.
3. \`riskyRecords(records, qids, k)\`: return the **indexes** of records that sit in a class smaller than \`k\`, in ascending order.`,
            starter: `function classSizes(records, qids) {
  return new Map();
}

function kLevel(records, qids) {
  return Infinity;
}

function riskyRecords(records, qids, k) {
  return [];
}`,
            solution: `function classSizes(records, qids) {
  const sizes = new Map();
  for (const r of records) {
    const key = JSON.stringify(qids.map((q) => r[q]));
    sizes.set(key, (sizes.get(key) || 0) + 1);
  }
  return sizes;
}

function kLevel(records, qids) {
  if (records.length === 0) return 0;
  return Math.min(...classSizes(records, qids).values());
}

function riskyRecords(records, qids, k) {
  const sizes = classSizes(records, qids);
  const out = [];
  records.forEach((r, i) => {
    if (sizes.get(JSON.stringify(qids.map((q) => r[q]))) < k) out.push(i);
  });
  return out;
}`,
            tests: [
              {
                name: "counts equivalence classes",
                check: "(() => { const rs = [{ a: \"16-19\", d: \"LK4\" }, { a: \"16-19\", d: \"LK4\" }, { a: \"35+\", d: \"LK9\" }]; const m = classSizes(rs, [\"a\", \"d\"]); return m.size === 2 && [...m.values()].sort().join(\",\") === \"1,2\"; })()",
              },
              {
                name: "finds k as the smallest class size",
                check: "kLevel([{ a: 1, d: \"x\" }, { a: 1, d: \"x\" }, { a: 1, d: \"x\" }, { a: 2, d: \"y\" }, { a: 2, d: \"y\" }], [\"a\", \"d\"]) === 2",
              },
              {
                name: "returns 0 for an empty table",
                check: "kLevel([], [\"a\"]) === 0",
              },
              {
                name: "does not merge values that contain separator characters",
                check: "kLevel([{ x: \"a|b\", y: \"c\" }, { x: \"a\", y: \"b|c\" }], [\"x\", \"y\"]) === 1",
              },
              {
                name: "lists indexes of records in classes smaller than k",
                check: "JSON.stringify(riskyRecords([{ p: \"Data\", y: 1 }, { p: \"Data\", y: 1 }, { p: \"Maths\", y: 2 }, { p: \"Data\", y: 1 }, { p: \"Art\", y: 1 }], [\"p\", \"y\"], 3)) === JSON.stringify([2, 4])",
              },
            ],
            hints: [
              "Group with a Map: increment the count for each record's key.",
              "Math.min(...map.values()) gives the smallest class size; handle the empty case first.",
              "For riskyRecords, compute the sizes once, then check each record's own class size.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A released table is 4-anonymous on ageBand, district and programme. In one class of four learners, all four have outcome = fail.",
              prompt: "What can an attacker learn about a known learner who belongs to that class?",
              options: [
                "Their name, from the table itself",
                "Their age band, which the table shows",
                "Nothing, because at least four learners share each combination of values",
                "That they failed, without knowing which row is theirs",
              ],
              answer: 3,
              feedback: [
                "The table has no names; the leak is the outcome.",
                "The attacker already knows the age band; the outcome is what leaks.",
                "k-anonymity prevents singling out a row, not learning an attribute shared by the whole class.",
                "Correct: this is a homogeneity attack. k-anonymity does not protect the sensitive attribute when a class has one value.",
              ],
              explain: "Attribute disclosure through homogeneous classes is a known limit of k-anonymity. l-diversity addresses it by requiring variety in sensitive values.",
            },
          ],
          takeaways: [
            "Anonymisation means people cannot be identified by any means reasonably likely to be used; it must be tested, not assumed.",
            "Linkage attacks match quasi-identifiers against outside data that includes names.",
            "A table is k-anonymous when every equivalence class has at least k records; k is the smallest class size.",
            "k-anonymity does not stop homogeneity attacks, background knowledge or combining multiple releases.",
          ],
        },
        {
          id: "generalisation-and-suppression",
          title: "Generalisation and suppression",
          objectives: [
            "Apply generalisation hierarchies to quasi-identifiers",
            "Suppress records that remain in small equivalence classes",
            "Evaluate the trade-off between privacy protection and analytic usefulness",
          ],
          body: `Once you can measure k, you need ways to raise it. The two classic tools are **generalisation**, which makes values less precise so more records share them, and **suppression**, which removes the records or values that still stand out. Both lose information, so the skill is choosing the least damaging combination for the analysis you need to support.

## Generalisation hierarchies

A **generalisation hierarchy** defines levels of precision for a quasi-identifier:

| Attribute | Level 0 (exact) | Level 1 | Level 2 |
|---|---|---|---|
| Age | 17 | 16-19 | Under 25 |
| Postcode | LK4 7QX | LK4 (district) | LK (area) |
| Enrolment date | 2026-09-14 | 2026-09 | 2026 |
| Programme | BSc Data Science | Computing and Data | Science |

Each step up the hierarchy makes classes larger. You generalise the attributes the analysis cares least about first. If the research question is about programmes, keep programme precise and generalise postcode harder.

\`\`\`javascript
function generalise(r) {
  const ageBand = r.age < 20 ? "16-19" : r.age < 25 ? "20-24" : r.age < 35 ? "25-34" : "35+";
  return {
    ageBand,
    district: r.postcode.split(" ")[0],
    programme: r.programme,
    outcome: r.outcome,
  };
}

console.log(generalise({ name: "Amara Synthetic", age: 17, postcode: "LK4 7QX", programme: "Data", outcome: "pass" }));
// { ageBand: '16-19', district: 'LK4', programme: 'Data', outcome: 'pass' }
\`\`\`

Notice that \`generalise\` also drops \`name\`. Generalising quasi-identifiers is pointless if direct identifiers are still present, so removal of direct identifiers always comes first.

## Suppression

After generalisation, some records may still sit in tiny classes: the one mature student, the only learner from a distant district. **Record suppression** removes them from the release. **Cell suppression** blanks just the identifying value, for example replacing a rare district with "other". Suppression is targeted, so it often preserves more information than generalising everything further, but it can introduce bias: if the suppressed records are all mature students, the released table under-represents them.

:::example Worked example: reaching k = 3
Seven synthetic learners, with quasi-identifiers ageBand, district and programme after generalisation:

| Learner | ageBand | district | programme | outcome |
|---|---|---|---|---|
| A | 16-19 | LK4 | Data | pass |
| B | 16-19 | LK4 | Data | fail |
| C | 16-19 | LK4 | Data | pass |
| D | 20-24 | LK7 | Data | pass |
| E | 20-24 | LK7 | Data | pass |
| G | 20-24 | LK7 | Data | fail |
| F | 35+ | LK9 | Data | fail |

Classes: (16-19, LK4) has 3, (20-24, LK7) has 3, (35+, LK9) has 1. With k = 3, learner F is suppressed and six records are released. Report the suppression: "1 record suppressed to meet k = 3". Analysts need to know the release is incomplete, and in which direction it may be biased.
:::

## Measuring the cost

Track two numbers for every release: the achieved **k** and the **information loss**, for example how many records were suppressed and how many levels each attribute was generalised. If reaching k = 5 requires suppressing 30% of records, the release may no longer support the analysis, and an aggregate table or a differentially private statistic (Module 7) may serve better than record-level data.

:::warning Common mistake
Generalising until k is high and declaring the data anonymous, without checking the sensitive attribute. If the generalised class "35+, LK9" contains three learners who all failed, everyone in it is exposed. Check the diversity of sensitive values within classes as well as k.
:::

## Real-world application

Before releasing record-level learner data, for example to a research partner, write the release rule down: direct identifiers removed, which attributes are generalised to which level, the target k, the suppression rule, and who reviewed it. Run it as code, so the same rule applies every time, and record the achieved k and suppression count with the release. Often the better answer is not to release record-level data at all, and to answer the partner's questions with aggregates instead.`,
          keyTerms: [
            {
              term: "Generalisation",
              definition: "Replacing a value with a less precise one, such as an exact age with an age band.",
            },
            {
              term: "Generalisation hierarchy",
              definition: "Ordered levels of precision for an attribute, from exact values to broad categories.",
            },
            {
              term: "Suppression",
              definition: "Removing records or values that would otherwise stand out in small equivalence classes.",
            },
            {
              term: "Information loss",
              definition: "The reduction in analytic usefulness caused by generalisation and suppression.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Generalise and suppress to reach k",
            prompt: `Implement two functions.

1. \`generalise(r)\`: return a **new** object with exactly four fields: \`ageBand\` (\`"16-19"\` if age < 20, \`"20-24"\` if age < 25, \`"25-34"\` if age < 35, otherwise \`"35+"\`), \`district\` (the part of \`postcode\` before the space), \`programme\` and \`outcome\` unchanged. Direct identifiers such as \`name\` must not appear.
2. \`releaseWithK(records, k)\`: generalise every record, then remove any generalised record whose equivalence class on \`ageBand\`, \`district\` and \`programme\` has fewer than \`k\` members. Return \`{ released, suppressed }\` where \`released\` is the array of remaining generalised records in original order and \`suppressed\` is how many were removed.`,
            starter: `function generalise(r) {
  return r;
}

function releaseWithK(records, k) {
  return { released: records, suppressed: 0 };
}`,
            solution: `function generalise(r) {
  const ageBand = r.age < 20 ? "16-19" : r.age < 25 ? "20-24" : r.age < 35 ? "25-34" : "35+";
  return { ageBand, district: r.postcode.split(" ")[0], programme: r.programme, outcome: r.outcome };
}

function releaseWithK(records, k) {
  const gen = records.map(generalise);
  const key = (g) => JSON.stringify([g.ageBand, g.district, g.programme]);
  const sizes = new Map();
  for (const g of gen) sizes.set(key(g), (sizes.get(key(g)) || 0) + 1);
  const released = gen.filter((g) => sizes.get(key(g)) >= k);
  return { released, suppressed: gen.length - released.length };
}`,
            tests: [
              {
                name: "generalises age and postcode and drops the name",
                check: "(() => { const g = generalise({ name: \"Amara Synthetic\", age: 17, postcode: \"LK4 7QX\", programme: \"Data\", outcome: \"pass\" }); return JSON.stringify(g) === JSON.stringify({ ageBand: \"16-19\", district: \"LK4\", programme: \"Data\", outcome: \"pass\" }); })()",
              },
              {
                name: "uses the band edges correctly",
                check: "generalise({ age: 20, postcode: \"A1 1AA\", programme: \"p\", outcome: \"o\" }).ageBand === \"20-24\" && generalise({ age: 34, postcode: \"A1 1AA\", programme: \"p\", outcome: \"o\" }).ageBand === \"25-34\" && generalise({ age: 35, postcode: \"A1 1AA\", programme: \"p\", outcome: \"o\" }).ageBand === \"35+\"",
              },
              {
                name: "suppresses the record left in a class smaller than k",
                check: "(() => { const rs = [[17, \"LK4 7QX\", \"pass\"], [18, \"LK4 2AB\", \"fail\"], [19, \"LK4 9ZZ\", \"pass\"], [22, \"LK7 1AA\", \"pass\"], [23, \"LK7 3CD\", \"pass\"], [41, \"LK9 5EF\", \"fail\"], [21, \"LK7 8GH\", \"fail\"]].map(([age, postcode, outcome], i) => ({ name: \"learner-\" + i, age, postcode, programme: \"Data\", outcome })); const out = releaseWithK(rs, 3); return out.suppressed === 1 && out.released.length === 6 && out.released.every((g) => g.ageBand !== \"35+\"); })()",
              },
              {
                name: "released records contain no direct identifiers",
                check: "(() => { const rs = [1, 2, 3].map((i) => ({ name: \"learner-\" + i, age: 18, postcode: \"LK4 1AA\", programme: \"Data\", outcome: \"pass\" })); return releaseWithK(rs, 3).released.every((g) => !(\"name\" in g)); })()",
              },
            ],
            hints: [
              "Build the age band with a chain of conditional (ternary) expressions, checking the smallest upper bound first.",
              "postcode.split(\" \")[0] gives the district part.",
              "Count class sizes over the generalised records, then filter to classes with at least k members.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why must direct identifiers be removed before generalising quasi-identifiers?",
              options: [
                "The records would still identify people directly",
                "Direct identifiers are needed to compute equivalence classes",
                "Generalisation functions fail on text fields such as names and emails",
                "Removing them first raises k, so less generalisation is needed later",
              ],
              answer: 0,
              feedback: [
                "Correct: a name in the record identifies the person however vague the age band is, so generalisation achieves nothing.",
                "Classes are computed on quasi-identifiers only.",
                "Generalisation works on text too, such as postcodes; direct identifiers are removed, not generalised.",
                "Removing direct identifiers does not change the quasi-identifier classes, so k is unchanged.",
              ],
              explain: "De-identification starts by removing direct identifiers. Generalisation then addresses the quasi-identifiers that remain.",
            },
          ],
          takeaways: [
            "Generalisation makes quasi-identifiers less precise so that more records share each combination.",
            "Suppression removes records or values that still stand out, but can bias the release.",
            "Report achieved k and the amount suppressed with every release.",
            "If reaching the target k destroys usefulness, release aggregates or differentially private statistics instead.",
          ],
          resources: [
            {
              title: "NIST SP 800-188: De-Identifying Government Datasets",
              url: "https://csrc.nist.gov/pubs/sp/800/188/final",
              note: "Techniques and governance for de-identification",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Under GDPR Recital 26, how is pseudonymised data that could be re-attributed with additional information treated?",
            options: [
              "It is anonymous data outside the GDPR",
              "It is still personal data",
              "It is special category data",
              "It is personal data if the key is stored on the same server, anonymous otherwise",
            ],
            answer: 1,
            feedback: [
              "Only data that is truly anonymous, by means reasonably likely to be used, falls outside the GDPR.",
              "Correct: pseudonymisation reduces risk but the data remains personal data.",
              "Pseudonymisation does not change whether data is special category.",
              "Where the key is stored affects risk, not the legal status of the data.",
            ],
            explain: "Recital 26 says pseudonymised data that could be attributed to a person with additional information should be considered information on an identifiable person.",
          },
          {
            type: "scenario",
            scenario: "A team shares a dataset where each learner id is `sha256(\"larkspur\" + email)`. The string \"larkspur\" is a constant in the public GitHub repository of the pipeline.",
            prompt: "How well does this protect learners?",
            options: [
              "Well: prefixing the constant turns the hash into a keyed hash",
              "Well enough, provided emails are lower-cased and trimmed first",
              "Poorly: the public constant lets anyone hash guessed emails",
              "Well: SHA-256 cannot be reversed, so no email can be recovered",
            ],
            answer: 2,
            feedback: [
              "A keyed hash needs a secret key; a published constant is not one.",
              "Normalisation helps consistency, not secrecy.",
              "Correct: a public 'salt' is not a secret, so anyone with the repository and a list of emails can run a dictionary attack.",
              "Irreversibility does not help when inputs can be guessed and hashed.",
            ],
            explain: "Keyed pseudonymisation is only as strong as the secrecy of the key. Use HMAC with a protected key.",
          },
          {
            type: "fill",
            prompt: "A table in which every combination of quasi-identifier values is shared by at least k records is called ____.",
            accept: ["k-anonymous", "k anonymous", "kanonymous", "k-anonymity", "k anonymity"],
            explain: "k-anonymity is measured by the size of the smallest equivalence class.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This k checker reports the wrong value: it returns the size of the LARGEST class. Click the faulty line.",
            code: `function kLevel(records, qids) {
  const sizes = new Map();
  for (const r of records) {
    const key = JSON.stringify(qids.map((q) => r[q]));
    sizes.set(key, (sizes.get(key) || 0) + 1);
  }
  return Math.max(...sizes.values());
}`,
            answerLine: 7,
            fix: "  return Math.min(...sizes.values());",
            explain: "k is the size of the smallest equivalence class, because the weakest class determines how well the most exposed person is protected.",
          },
          {
            type: "multi",
            prompt: "Which are known limits of k-anonymity? Select all that apply.",
            options: [
              "A class where every record has the same sensitive value reveals that value",
              "Forgetting a quasi-identifier column overstates k",
              "Combining several separately k-anonymous releases can narrow classes",
              "It offers no protection once an attacker knows a learner's quasi-identifiers",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Correct: this is the homogeneity attack that l-diversity addresses.",
              "Correct: k depends on the chosen quasi-identifiers.",
              "Correct: multiple releases can be combined, which is why FERPA's standard considers them.",
              "Knowing a learner's quasi-identifiers is exactly the attack k-anonymity is designed for: it still leaves at least k candidate rows.",
            ],
            explain: "k-anonymity protects against singling out on the chosen quasi-identifiers, not against attribute disclosure, multiple releases or unmodelled knowledge.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the line so that it keeps only generalised records whose class has at least k members.",
            code: "const released = gen.filter((g) => sizes.get(key(g)) ____ k);",
            accept: [">="],
            explain: "Records in classes of size k or more are released; those in smaller classes are suppressed.",
          },
        ],
      },
    },
    {
      id: "safe-aggregates",
      title: "Safe aggregates: small cells and differential privacy",
      summary: "Protect dashboards and reports with small-cell and complementary suppression, enforce thresholds in SQL, and add calibrated noise with the Laplace mechanism under a privacy budget.",
      lessons: [
        {
          id: "small-cell-suppression",
          title: "Small-cell and complementary suppression",
          objectives: [
            "Explain why small groups in aggregate tables can disclose individuals",
            "Implement primary and complementary suppression for a table with a published total",
            "Recognise differencing attacks across filters and over time",
          ],
          body: `Aggregates feel safe: no names, no rows, just counts and averages. But an average of one person *is* that person's value, and a count of one tells you something about a specific individual. Dashboards are full of small groups once someone filters by course, week, gender and age band at the same time. **Small-cell suppression** is the standard defence, and it has a few traps that catch almost every first implementation.

## Primary suppression

Pick a **threshold** k. Any cell computed from fewer than k people is not shown; the dashboard displays a neutral marker, "suppressed", instead, and the server never sends the value. That is **primary suppression**. The threshold is a policy decision: no law covered in this course sets a universal number, and organisations commonly choose values somewhere around 5 to 10 depending on sensitivity. Write yours down and test it.

## Why primary suppression is not enough

Suppose Larkspur's dashboard shows learners per grade band for a module, with a total:

| Grade band | Learners |
|---|---|
| A | 12 |
| B | 3 |
| C | 9 |
| D | 15 |
| **Total** | **39** |

With k = 5, B is suppressed. But anyone can compute B = 39 − 12 − 9 − 15 = 3. The suppression achieved nothing. **Complementary (secondary) suppression** hides at least one more cell, so the suppressed values cannot be recovered from the total. The usual choice is the smallest remaining cell, because it loses the least information. Hiding C as well means a reader can work out only that B + C = 12.

There is a second subtlety. If two small cells are suppressed, say counts of 1 and 2, a reader can still compute their sum, 3, which is itself below the threshold. A safer rule keeps suppressing the next smallest cell until **at least two cells are hidden and the hidden cells together cover at least k people**.

:::example Worked example: applying both rules
Counts A 2, B 1, C 20, D 30, total 53, k = 5.

1. Primary: A (2) and B (1) are below 5.
2. Two cells are hidden, but their recoverable sum is 3, below k.
3. Secondary: hide the smallest remaining cell, C (20). Hidden cells now total 23.
4. Display: A "suppressed", B "suppressed", C "suppressed", D 30, total 53.

This loses a lot of information, which is the honest cost of publishing a total over small groups. Often the better design is to merge small categories ("A or B") before publishing.
:::

Sometimes there is nothing left to hide. Take passed 0, failed 3, total 3, k = 5. "Failed" is suppressed, but the only other cell is a zero, so a reader computes failed = 3 − 0 = 3, and the zero itself says that nobody passed. When the non-zero cells run out before the rule is met, hide the zero cells as well. If that leaves every cell hidden, the table is too small to publish safely: withhold the total too, or merge the group into a larger one before publishing.

## Zeros, rounding and attribute disclosure

A zero can disclose too. "Learners who passed: 0" for a group tells you that every member failed, even though no single person is named. Whether to suppress zeros depends on what the count means; for counts of an outcome within a known group, treat zeros with the same care as small counts. Some organisations also round published counts, for example to the nearest 5, to blur differences, but rounding alone can often be undone with enough related tables.

## Differencing attacks

Thresholds protect each table, not combinations of tables.

- **Across filters**: "Learners in Data Science: 41" and "Learners in Data Science, excluding those aged 35+: 40" reveal one mature learner, even though both numbers are far above k. Interactive dashboards with overlapping filters invite this.
- **Over time**: a weekly count that goes from 41 to 40 when one known learner withdraws reveals that learner's status.

Defences include limiting which filter combinations are available, applying thresholds to the *differences* between related cells, refreshing published figures less often, and, most robustly, adding calibrated noise with differential privacy, covered later in this module.

:::warning Common mistake
Suppressing small cells in the chart but sending the full unsuppressed data to the browser, or exporting it to CSV. Suppression must happen on the server, before any data leaves it, and must apply to every output path: charts, tables, exports and APIs.
:::

## Real-world application

Implement suppression in one shared server-side function that every dashboard, export and API uses, with tests based on synthetic tables that contain small cells, zeros and totals. Your exercise builds that function.

Do not tell readers which cells were primary and which were complementary. With k = 5, suppose B = 1, C = 5 and D = 30. B is primary and C is secondary. A reader who knows those labels, the total of 36 and your rule can work out that B + C = 6, so B = 1 and C = 5. A label such as "fewer than 5" on B alone gives the same clue. Show every hidden cell as "suppressed".`,
          keyTerms: [
            {
              term: "Primary suppression",
              definition: "Hiding cells computed from fewer people than the policy threshold.",
            },
            {
              term: "Complementary suppression",
              definition: "Hiding additional cells so that primary-suppressed values cannot be recovered from totals or other cells.",
            },
            {
              term: "Differencing attack",
              definition: "Recovering information about individuals by subtracting overlapping aggregates, such as two filtered counts or two snapshots.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Suppress small cells, including complementary suppression",
            prompt: `A dashboard shows counts per category plus a published total. Implement \`suppressCells(cells, k)\` where \`cells\` is an array of \`{ label, count }\`.

Return a new array in the **same order**, each item \`{ label, count, status }\`:

1. **Primary**: any cell with \`0 < count < k\` gets \`status: "primary"\`.
2. **Complementary**: if at least one cell is primary-suppressed, keep adding the **smallest** remaining shown cell with \`count > 0\` (the first one if tied) as \`status: "secondary"\`, until at least two cells are suppressed **and** the suppressed counts add up to at least \`k\`.
3. **Fallback**: if no non-zero shown cell is left before rule 2 is met, mark every remaining shown cell (these are zeros) as \`"secondary"\` too, so no hidden value can be worked out from the total.
4. Every other cell has \`status: "shown"\`.
5. Suppressed cells must have \`count: null\` in the output, so the value is never sent.

The \`status\` field is for your tests and server logs only. Before data goes to a browser or export, replace \`"primary"\` and \`"secondary"\` with one label, \`"suppressed"\`, because the difference can reveal hidden values.`,
            starter: `function suppressCells(cells, k) {
  return cells.map((c) => ({ label: c.label, count: c.count, status: "shown" }));
}`,
            solution: `function suppressCells(cells, k) {
  const out = cells.map((c) => ({ label: c.label, count: c.count, status: "shown" }));
  for (const c of out) if (c.count > 0 && c.count < k) c.status = "primary";
  const hidden = () => out.filter((c) => c.status !== "shown");
  if (hidden().length > 0) {
    const total = () => hidden().reduce((s, c) => s + c.count, 0);
    while (hidden().length < 2 || total() < k) {
      let pick = null;
      for (const c of out) {
        if (c.status === "shown" && c.count > 0 && (pick === null || c.count < pick.count)) pick = c;
      }
      if (pick === null) {
        // Fallback: nothing non-zero is left, so hide the zeros too.
        for (const c of out) if (c.status === "shown") c.status = "secondary";
        break;
      }
      pick.status = "secondary";
    }
  }
  return out.map((c) => ({ label: c.label, count: c.status === "shown" ? c.count : null, status: c.status }));
}`,
            tests: [
              {
                name: "leaves a table with no small cells unchanged",
                check: "JSON.stringify(suppressCells([{ label: \"A\", count: 12 }, { label: \"B\", count: 7 }], 5).map((c) => c.status)) === JSON.stringify([\"shown\", \"shown\"])",
              },
              {
                name: "adds a complementary cell when one cell is suppressed",
                check: "JSON.stringify(suppressCells([{ label: \"A\", count: 12 }, { label: \"B\", count: 3 }, { label: \"C\", count: 9 }, { label: \"D\", count: 15 }], 5).map((c) => c.status)) === JSON.stringify([\"shown\", \"primary\", \"secondary\", \"shown\"])",
              },
              {
                name: "keeps suppressing until the hidden total reaches k",
                check: "JSON.stringify(suppressCells([{ label: \"A\", count: 2 }, { label: \"B\", count: 1 }, { label: \"C\", count: 20 }, { label: \"D\", count: 30 }], 5).map((c) => c.status)) === JSON.stringify([\"primary\", \"primary\", \"secondary\", \"shown\"])",
              },
              {
                name: "never outputs a suppressed value",
                check: "suppressCells([{ label: \"A\", count: 12 }, { label: \"B\", count: 3 }, { label: \"C\", count: 9 }], 5).filter((c) => c.status !== \"shown\").every((c) => c.count === null)",
              },
              {
                name: "hides zero cells when nothing else is left, so a hidden value cannot be derived from the total",
                check: "JSON.stringify(suppressCells([{ label: \"passed\", count: 0 }, { label: \"failed\", count: 3 }], 5).map((c) => c.status)) === JSON.stringify([\"secondary\", \"primary\"])",
              },
              {
                name: "two small cells are hidden together with enough people to reach k",
                check: "JSON.stringify(suppressCells([{ label: \"A\", count: 20 }, { label: \"B\", count: 1 }, { label: \"C\", count: 2 }], 5).map((c) => c.status)) === JSON.stringify([\"secondary\", \"primary\", \"primary\"])",
              },
              {
                name: "does not choose zero cells as complementary cells while a non-zero cell is available",
                check: "JSON.stringify(suppressCells([{ label: \"A\", count: 0 }, { label: \"B\", count: 4 }, { label: \"C\", count: 6 }, { label: \"D\", count: 8 }], 5).map((c) => c.status)) === JSON.stringify([\"shown\", \"primary\", \"secondary\", \"shown\"])",
              },
            ],
            hints: [
              "Work on a copy of the cells with a status field, then null out suppressed counts at the end.",
              "Use a loop: while fewer than two cells are hidden or their total is below k, mark the smallest shown non-zero cell as secondary.",
              "If no non-zero shown cell remains, hide the remaining zero cells and stop, so the loop always ends.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A dashboard suppresses one grade band of 3 learners but still shows the other bands and the module total.",
              prompt: "What is the problem?",
              options: [
                "Grade bands are aggregate statistics, so they are not personal data",
                "The total should be suppressed instead of the small cell",
                "There is no problem, because the small cell is below the threshold and hidden",
                "Subtracting the shown bands from the total reveals it",
              ],
              answer: 3,
              feedback: [
                "Counts about small groups of identifiable learners can disclose personal information, even though they are aggregates.",
                "Hiding the total is one possible fix, but the problem is that the hidden value can be derived.",
                "Hiding one cell is pointless if arithmetic recovers it.",
                "Correct: complementary suppression is needed so the value cannot be derived.",
              ],
              explain: "With a published total, a single suppressed cell can be recovered by subtraction. Suppress at least one more cell, or do not publish the total.",
            },
          ],
          takeaways: [
            "Cells computed from fewer people than a policy threshold must not be sent or shown.",
            "With a total, suppress complementary cells so hidden values cannot be derived by subtraction.",
            "Zeros and differences between related aggregates can disclose information too.",
            "Apply suppression on the server in one shared, tested function used by every output.",
          ],
        },
        {
          id: "thresholds-in-sql",
          title: "Enforcing thresholds in SQL",
          objectives: [
            "Write aggregate queries that suppress groups below a threshold with HAVING",
            "Explain why COUNT(*) can overstate the number of people behind an average",
            "Choose between dropping suppressed groups and labelling them",
          ],
          body: `Much learning analytics is SQL over a warehouse. The safest place to enforce a minimum group size is in the query that produces the aggregate, so that small groups never leave the database. This lesson uses the shared \`school\` dataset, a fictional college with tables \`students\`, \`courses\` and \`enrollments\`, where \`enrollments.grade\` is \`NULL\` for courses still in progress.

## HAVING as a privacy control

\`WHERE\` filters rows before grouping. \`HAVING\` filters groups after aggregation, so it is the natural place for a minimum group size:

\`\`\`sql
SELECT c.department,
       COUNT(e.grade) AS graded,
       ROUND(AVG(e.grade), 1) AS avg_grade
FROM enrollments e
JOIN courses c ON c.id = e.course_id
GROUP BY c.department
HAVING COUNT(e.grade) >= 3;
\`\`\`

Groups with fewer than three graded enrolments are dropped entirely. Use a threshold that matches your policy; the small \`school\` dataset needs a small one for any rows to survive, which is exactly the situation where suppression matters most.

## The COUNT(*) trap

\`COUNT(*)\` counts rows. \`COUNT(e.grade)\` counts rows where \`grade\` is not \`NULL\`. \`AVG(e.grade)\` ignores \`NULL\`s. If you suppress on \`COUNT(*)\` but publish \`AVG(e.grade)\`, the threshold checks a different population from the one the average describes.

In the \`school\` data, course CS201 has three enrolments but only two grades, because one learner's grade is still pending. \`HAVING COUNT(*) >= 3\` lets CS201 through, and its "average" is built from two people. Anyone who knows one of those two grades can compute the other exactly. The threshold must count **the people who contributed to the published statistic**.

:::example Worked example: counting the right population
\`\`\`sql
SELECT c.code,
       COUNT(*) AS enrolled,
       COUNT(e.grade) AS graded
FROM enrollments e
JOIN courses c ON c.id = e.course_id
GROUP BY c.code;
\`\`\`

The result shows, among others, CS101 with 4 enrolled and 3 graded, CS201 with 3 and 2, and DS150 with 2 and 1. With a threshold of 3 on the right count, only CS101 and CS310 can publish an average grade. If one learner could have several rows in a group, for example retaking a course, use \`COUNT(DISTINCT e.student_id)\` so the threshold counts people rather than rows.
:::

## Dropping versus labelling

Dropping suppressed groups is simple, but a reader cannot tell whether a course was suppressed or simply has no data. Labelling keeps every group visible and withholds the value:

\`\`\`sql
SELECT c.code,
       CASE WHEN COUNT(e.grade) >= 3 THEN ROUND(AVG(e.grade), 1) END AS avg_grade,
       CASE WHEN COUNT(e.grade) >= 3 THEN 'shown' ELSE 'suppressed' END AS status
FROM enrollments e
JOIN courses c ON c.id = e.course_id
GROUP BY c.code;
\`\`\`

A \`CASE\` with no \`ELSE\` returns \`NULL\`, so suppressed groups carry no value. The front end shows "suppressed" for those rows. Remember the previous lesson: if this table also publishes a total, complementary suppression is still needed.

:::warning Filtering too late
Applying the threshold in application code after fetching every group's value. The values have then left the database, can appear in logs and caches, and depend on every caller remembering the rule. Put the rule in the query or in a database view that analysts are required to use.
:::

## Real-world application

Wrap thresholded aggregates in views, such as \`course_grade_summary\`, and grant analysts access to the views rather than the base tables. The next module shows how views implement least privilege more generally.`,
          keyTerms: [
            {
              term: "HAVING",
              definition: "A SQL clause that filters groups after aggregation, useful for enforcing minimum group sizes.",
            },
            {
              term: "COUNT(column)",
              definition: "Counts rows where the column is not NULL, unlike COUNT(*), which counts all rows.",
            },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "school",
            title: "Publish course averages only for groups of 3 or more",
            prompt: `Larkspur's policy is to publish a course's average grade only when at least **3 learners have a recorded grade** in it.

Write a query on the \`school\` dataset that returns, for each course that meets the policy, three columns:

1. the course \`code\`;
2. the number of enrolments with a non-NULL grade;
3. the average grade rounded to 1 decimal place with \`ROUND(AVG(...), 1)\`.

Courses below the threshold must not appear. Be careful: some enrolments have a NULL grade, and the threshold must count graded enrolments, not all enrolments.`,
            starter: `SELECT c.code,
       COUNT(*) AS graded,
       ROUND(AVG(e.grade), 1) AS avg_grade
FROM enrollments e
JOIN courses c ON c.id = e.course_id
GROUP BY c.code
HAVING COUNT(*) >= 3;`,
            solution: `SELECT c.code,
       COUNT(e.grade) AS graded,
       ROUND(AVG(e.grade), 1) AS avg_grade
FROM enrollments e
JOIN courses c ON c.id = e.course_id
GROUP BY c.code
HAVING COUNT(e.grade) >= 3;`,
            hints: [
              "COUNT(*) counts every enrolment, including those with NULL grades.",
              "COUNT(e.grade) counts only enrolments with a grade, which is the population behind AVG(e.grade).",
              "Use the same COUNT(e.grade) in both the SELECT list and the HAVING clause.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A course has 4 enrolments, 2 of them with NULL grades. Which threshold check correctly protects its published AVG(grade) with k = 3?",
              options: [
                "HAVING COUNT(grade) >= 3, which suppresses it because only 2 grades exist",
                "WHERE grade >= 3",
                "No check is needed because AVG ignores NULLs",
                "HAVING COUNT(*) >= 3, which publishes it because there are 4 enrolments",
              ],
              answer: 0,
              feedback: [
                "Correct: the average describes 2 people, so the course must be suppressed.",
                "This filters out low grades; it is not a group-size check.",
                "AVG ignoring NULLs is exactly why the count must also ignore them.",
                "COUNT(*) counts the NULL rows too, so it checks the wrong population.",
              ],
              explain: "The threshold must count the people who contribute to the published statistic. For AVG(grade), that is COUNT(grade).",
            },
          ],
          takeaways: [
            "Enforce minimum group sizes in SQL with HAVING, so small groups never leave the database.",
            "Count the population behind the statistic: COUNT(column) for averages, COUNT(DISTINCT person) when people can repeat.",
            "Labelling suppressed groups with CASE keeps them visible without disclosing values.",
            "Thresholded views give analysts safe aggregates without access to base tables.",
          ],
        },
        {
          id: "differential-privacy-intuition",
          title: "Differential privacy: the idea, epsilon and sensitivity",
          objectives: [
            "Explain the intuition behind differential privacy and the role of epsilon",
            "Define sensitivity and the unit of privacy, and bound a learner's contribution",
            "Calculate the Laplace noise scale and a 95% noise bound for a count",
          ],
          body: `Suppression and k-anonymity are rules about the *output*: "do not show small groups". They cannot promise anything about combinations of outputs, which is why differencing attacks work. **Differential privacy (DP)** takes a different approach. It is a property of the *process* that produces outputs, and it gives a mathematical guarantee that holds however outputs are combined, as long as every release is accounted for.

## The intuition

NIST's introduction to differential privacy describes the idea informally: the output of an analysis should be roughly the same whether or not you contribute your data. If the published statistic is almost equally likely with or without learner-0042 in the data, then nobody can learn much about learner-0042 specifically from it, whatever else they know.

More formally, a randomised mechanism M is ε-differentially private if, for any two **neighbouring** datasets D and D′ that differ only in one person's data, and any set of outputs S:

\`\`\`text
P[ M(D) in S ]  <=  e^epsilon * P[ M(D') in S ]
\`\`\`

**Epsilon (ε)** bounds how much one person's presence can change the probability of any output. Smaller ε means outputs with and without the person are harder to tell apart: stronger privacy, and more noise. There is no single "safe" value; choosing ε is a policy decision that weighs privacy against accuracy, and it should be documented and reviewed.

## Sensitivity and the unit of privacy

To make a count private, you add random noise. How much depends on the query's **sensitivity**: the most that one person's data can change the answer. NIST's guidance on counting queries notes that for a count of people, the sensitivity is 1: adding or removing one person changes the count by at most 1.

That depends on what "one person's data" means, the **unit of privacy**. In learning analytics the unit should almost always be the **learner**, not the event. A learner can generate hundreds of clickstream events, so "number of video-play events this week" has no fixed sensitivity: one learner could change it by 500. Two fixes:

- **Count learners, not events**: "number of learners who played at least one video" has sensitivity 1.
- **Bound contributions**: keep at most m events per learner before counting. The sensitivity is then m.

## The Laplace mechanism

The **Laplace mechanism** adds noise drawn from a Laplace distribution centred on zero, with scale **b = sensitivity / ε**. The distribution has variance 2b². A useful property for planning: the noise falls within ±b·ln(1/(1 − c)) with probability c. For 95%, that is ±b·ln(20), about ±3.0·b.

:::example Worked example: is the noise acceptable?
Larkspur wants to publish weekly counts of learners who submitted an assignment, per course, with ε = 0.5 per release.

\`\`\`javascript
const sensitivity = 1;            // a learner is counted at most once
const epsilon = 0.5;
const b = sensitivity / epsilon;  // 2
const bound95 = b * Math.log(20); // about 5.99
console.log(b, bound95.toFixed(2)); // 2 5.99
\`\`\`

For a course of 400 learners, ±6 is negligible. For a seminar group of 8, ±6 swamps the signal: the published count could plausibly be anything from 2 to 14. DP is protecting the small group, as it should, but the statistic is no longer useful at that level. The right design publishes the small group's figure only within a larger aggregate.
:::

:::warning Common mistake
Calling a dataset "differentially private". DP is a property of the mechanism that produced a released output, under a stated ε and unit of privacy. A table is not differentially private on its own, and claims that omit ε and the unit of privacy cannot be evaluated.
:::

## Real-world application

Before adding DP to any statistic, write down three things: the unit of privacy (the learner), the sensitivity of the query under that unit, including any contribution bound, and the ε for this release. Then check the 95% noise bound against the smallest group you intend to publish. If the noise is too large, change the design, for example by aggregating more broadly or publishing less often, rather than quietly raising ε. NIST SP 800-226 provides detailed guidance on evaluating DP guarantees.`,
          keyTerms: [
            {
              term: "Neighbouring datasets",
              definition: "Two datasets that differ only in one person's data, the comparison used to define differential privacy.",
            },
            {
              term: "Unit of privacy",
              definition: "What differential privacy protects: one person's entire data (the learner), or a single event. For learners it should be the person.",
            },
            {
              term: "Laplace mechanism",
              definition: "Adding Laplace-distributed noise with scale sensitivity / ε to a numeric query result.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Plan the noise: sensitivity, scale and bounds",
            prompt: `Implement three deterministic helpers.

1. \`boundContributions(events, maxPerLearner)\`: \`events\` is an array of \`{ learner, ... }\` objects. Return a new array keeping, for each learner, only their first \`maxPerLearner\` events, in the original order.
2. \`laplaceScale(sensitivity, epsilon)\`: return the Laplace scale b = sensitivity / epsilon.
3. \`noiseBound(scale, confidence)\`: return the value t such that Laplace noise with this scale lies within ±t with probability \`confidence\`, using t = scale × ln(1 / (1 − confidence)).`,
            starter: `function boundContributions(events, maxPerLearner) {
  return events;
}

function laplaceScale(sensitivity, epsilon) {
  return epsilon / sensitivity;
}

function noiseBound(scale, confidence) {
  return scale;
}`,
            solution: `function boundContributions(events, maxPerLearner) {
  const seen = new Map();
  const out = [];
  for (const e of events) {
    const n = seen.get(e.learner) || 0;
    if (n < maxPerLearner) {
      out.push(e);
      seen.set(e.learner, n + 1);
    }
  }
  return out;
}

function laplaceScale(sensitivity, epsilon) {
  return sensitivity / epsilon;
}

function noiseBound(scale, confidence) {
  return scale * Math.log(1 / (1 - confidence));
}`,
            tests: [
              {
                name: "keeps at most maxPerLearner events per learner, in order",
                check: "JSON.stringify(boundContributions([{ learner: \"a\", v: 1 }, { learner: \"a\", v: 2 }, { learner: \"b\", v: 3 }, { learner: \"a\", v: 4 }, { learner: \"b\", v: 5 }], 2).map((e) => e.v)) === JSON.stringify([1, 2, 3, 5])",
              },
              {
                name: "computes the scale as sensitivity / epsilon",
                check: "laplaceScale(1, 0.5) === 2 && Math.abs(laplaceScale(3, 0.1) - 30) < 1e-9",
              },
              {
                name: "gives a 95% bound of about 3 times the scale",
                check: "Math.abs(noiseBound(2, 0.95) - 2 * Math.log(20)) < 1e-9 && Math.abs(noiseBound(1, 0.95) - 2.9957) < 1e-3",
              },
              {
                name: "bounding contributions caps the count's sensitivity",
                check: "(() => { const ev = []; for (let i = 0; i < 500; i++) ev.push({ learner: \"learner-0042\" }); ev.push({ learner: \"learner-0107\" }); return boundContributions(ev, 3).length === 4; })()",
              },
            ],
            hints: [
              "Track how many events you have kept per learner with a Map.",
              "The scale is sensitivity divided by epsilon, so a smaller epsilon gives a larger scale.",
              "Math.log is the natural logarithm; ln(1 / (1 - 0.95)) is ln(20).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What happens to the Laplace noise scale for a count if epsilon is halved from 1 to 0.5?",
              options: [
                "It halves, so the counts become more accurate and privacy weaker",
                "It doubles, giving stronger privacy and less accurate counts",
                "It stays the same, because sensitivity is unchanged",
                "It doubles, giving weaker privacy and more accurate counts",
              ],
              answer: 1,
              feedback: [
                "That is the effect of doubling ε, not halving it.",
                "Correct: b = sensitivity / ε, so halving ε doubles b.",
                "ε is in the formula, so the scale changes.",
                "The scale does double, but more noise means stronger privacy and less accurate counts, not the reverse.",
              ],
              explain: "The scale is inversely proportional to ε. Smaller ε means more noise and stronger privacy.",
            },
            {
              type: "scenario",
              scenario: "An analyst adds Laplace noise with scale 1/ε to the weekly count of clickstream events in a course, reasoning that \"counts have sensitivity 1\".",
              prompt: "What is wrong?",
              options: [
                "Laplace noise suits averages; counts need the Gaussian mechanism instead",
                "The scale should be ε rather than 1/ε, because smaller ε means less noise",
                "Each learner can add many events, so sensitivity is not 1 without a cap",
                "Nothing: a count has sensitivity 1, so a Laplace scale of 1/ε is right",
              ],
              answer: 2,
              feedback: [
                "Counts are the classic use of the Laplace mechanism.",
                "The scale is sensitivity / ε, and smaller ε means more noise, not less.",
                "Correct: the unit of privacy is the learner, and an unbounded number of events per learner means unbounded sensitivity.",
                "Only counts where each person contributes at most 1 have sensitivity 1. This counts events, not learners.",
              ],
              explain: "Count learners, not events, or cap each learner's contribution. The sensitivity is then 1 or the cap respectively.",
            },
          ],
          takeaways: [
            "Differential privacy is a property of the release process: outputs are nearly as likely with or without any one person.",
            "Smaller ε means stronger privacy and more noise; choosing ε is a documented policy decision.",
            "The unit of privacy should be the learner; bound per-learner contributions to fix sensitivity.",
            "Laplace scale is sensitivity / ε, and 95% of the noise lies within about ±3 times the scale.",
          ],
          resources: [
            {
              title: "NIST: Counting queries and differential privacy",
              url: "https://www.nist.gov/blogs/cybersecurity-insights/counting-queries-extracting-key-business-metrics-datasets",
              note: "Sensitivity of counts and the Laplace mechanism, explained",
            },
          ],
        },
        {
          id: "laplace-mechanism-and-budget",
          title: "The Laplace mechanism in code and the privacy budget",
          objectives: [
            "Implement a Laplace sampler and a noisy count, and test their statistical properties",
            "Explain composition and manage a privacy budget across releases",
            "Describe the practical limits of hand-written DP code and when to use a vetted library",
          ],
          body: `You now know how much noise a count needs. This lesson turns that into code, explains why every release spends part of a finite **privacy budget**, and is honest about what a classroom implementation does not cover.

## Sampling Laplace noise

A standard way to sample from a Laplace distribution is the **inverse transform**: take a uniform random number u between −0.5 and 0.5, and return −b · sign(u) · ln(1 − 2|u|). The exercise sandbox has no secure random source, so the exercise uses a small seeded generator (\`mulberry32\`) to make results reproducible for testing.

\`\`\`javascript
function laplaceSample(rng, scale) {
  let u = rng() - 0.5;               // uniform in [-0.5, 0.5)
  while (u === -0.5) u = rng() - 0.5; // avoid ln(0)
  return -scale * Math.sign(u) * Math.log(1 - 2 * Math.abs(u));
}

function noisyCount(trueCount, epsilon, rng) {
  const noisy = trueCount + laplaceSample(rng, 1 / epsilon); // sensitivity 1
  return Math.max(0, Math.round(noisy));                     // post-processing
}
\`\`\`

The last line rounds and clamps the result to a non-negative integer. That is **post-processing**: any computation on a DP output that does not touch the original data again keeps the same guarantee. You can round, clamp, sort or chart DP outputs freely.

## Testing random code

You cannot test a random function against one exact value, but you can test its **properties** over many samples. For Laplace noise with scale b, the mean is 0, the mean absolute value is b and the variance is 2b². With 20,000 samples at b = 2, the sample mean should be very close to 0 and the mean absolute value very close to 2. A seeded generator makes such tests reproducible, so they do not fail randomly in continuous integration.

:::warning Common mistake
Using a fixed, known seed, or \`Math.random\`, in production DP code. Anyone who knows the seed can regenerate the noise and subtract it, removing all protection. Even with a secure random source, naive floating-point sampling has known weaknesses that can leak information. The seeded version here is for learning and testing only. Production systems should use a vetted, maintained DP library, such as OpenDP, and follow guidance such as NIST SP 800-226.
:::

## Composition and the privacy budget

Every DP release about the same learners leaks a little. Under basic **sequential composition**, the ε values of releases add up: two releases at ε = 0.5 together give ε = 1. NIST's introductory material describes systems that set a cap on total privacy loss, the **privacy budget**, and stop answering once it is spent.

This has direct design consequences for dashboards:

- **Refreshing is spending.** If a dashboard recomputes a noisy count every time someone loads the page, each load spends budget, and averaging many noisy answers recovers the true value. Compute each release once, store it and serve the stored value.
- **Plan the release schedule.** Decide in advance which statistics are published how often, and divide the budget across them.
- **Budget belongs to the dataset, not the user.** Two analysts querying the same learners draw from the same budget.

:::example Worked example: a term's budget
Larkspur allows ε = 2 per course per term for its public course-level statistics. It publishes one weekly count of active learners for 12 weeks at ε = 0.1 each (total 1.2), and one end-of-term completion count at ε = 0.5. Total spent: 1.7, leaving 0.3 in reserve for an approved ad hoc request. An accountant object enforces the cap: a request that would exceed 2 is refused, logged and escalated rather than answered.
:::

## The trade-offs, stated plainly

- DP gives a precise, composable guarantee that suppression cannot, including against differencing attacks.
- It costs accuracy, most visibly for small groups, which are exactly the groups suppression would hide.
- Choosing ε and the unit of privacy is a policy decision with real consequences, and should be recorded in the DPIA.
- Implementation details matter: randomness, floating point, contribution bounds and budget accounting are all places where real systems have gone wrong.

For many learning analytics dashboards, thresholds plus careful design are adequate. DP becomes valuable when statistics are published widely, repeatedly or about small populations, and when you need a defensible, quantified guarantee.`,
          keyTerms: [
            {
              term: "Post-processing",
              definition: "Any computation on a differentially private output that does not access the original data; it keeps the same privacy guarantee.",
            },
            {
              term: "Sequential composition",
              definition: "The property that the ε values of several DP releases about the same people add up.",
            },
            {
              term: "Privacy budget",
              definition: "A cap on the total ε that may be spent on releases about the same people.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Noisy counts with a privacy budget",
            prompt: `The seeded generator \`mulberry32(seed)\` is provided; calling the function it returns gives numbers in [0, 1). Implement:

1. \`laplaceSample(rng, scale)\` using the inverse transform from the lesson, guarding against \`ln(0)\`.
2. \`noisyCount(trueCount, epsilon, rng)\`: add Laplace noise with scale \`1 / epsilon\` (sensitivity 1), then round and clamp to a non-negative integer.
3. \`createBudget(total)\`: return an object with \`spend(epsilon)\`, which returns \`true\` and records the spend if it fits within the remaining budget (allow a tolerance of 1e-9 for floating-point error) and otherwise returns \`false\` without spending, and \`remaining()\`, which returns the unspent budget.

The tests check statistical properties over 20,000 seeded samples.`,
            starter: `// Provided: a small seeded PRNG for reproducible tests. Not for production use.
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function laplaceSample(rng, scale) {
  return 0;
}

function noisyCount(trueCount, epsilon, rng) {
  return trueCount;
}

function createBudget(total) {
  return {
    spend(epsilon) { return true; },
    remaining() { return total; },
  };
}`,
            solution: `// Provided: a small seeded PRNG for reproducible tests. Not for production use.
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function laplaceSample(rng, scale) {
  let u = rng() - 0.5;
  while (u === -0.5) u = rng() - 0.5;
  return -scale * Math.sign(u) * Math.log(1 - 2 * Math.abs(u));
}

function noisyCount(trueCount, epsilon, rng) {
  const noisy = trueCount + laplaceSample(rng, 1 / epsilon);
  return Math.max(0, Math.round(noisy));
}

function createBudget(total) {
  let spent = 0;
  return {
    spend(epsilon) {
      if (spent + epsilon > total + 1e-9) return false;
      spent += epsilon;
      return true;
    },
    remaining() {
      return total - spent;
    },
  };
}`,
            tests: [
              {
                name: "noise is centred on zero (mean of 20,000 samples near 0)",
                check: "(() => { const rng = mulberry32(42); let s = 0; for (let i = 0; i < 20000; i++) s += laplaceSample(rng, 2); return Math.abs(s / 20000) < 0.1; })()",
              },
              {
                name: "mean absolute noise is close to the scale",
                check: "(() => { const rng = mulberry32(7); let s = 0; for (let i = 0; i < 20000; i++) s += Math.abs(laplaceSample(rng, 2)); return Math.abs(s / 20000 - 2) < 0.1; })()",
              },
              {
                name: "noisy counts are non-negative integers that vary",
                check: "(() => { const rng = mulberry32(3); const xs = []; for (let i = 0; i < 50; i++) xs.push(noisyCount(4, 0.5, rng)); return xs.every((x) => Number.isInteger(x) && x >= 0) && new Set(xs).size > 3; })()",
              },
              {
                name: "the budget refuses a spend that would exceed it",
                check: "(() => { const b = createBudget(1); return b.spend(0.5) === true && b.spend(0.3) === true && b.spend(0.3) === false && Math.abs(b.remaining() - 0.2) < 1e-9; })()",
              },
              {
                name: "the budget allows spending exactly the remainder",
                check: "(() => { const b = createBudget(1); for (let i = 0; i < 10; i++) if (!b.spend(0.1)) return false; return b.spend(0.01) === false; })()",
              },
            ],
            hints: [
              "u = rng() - 0.5; if u is exactly -0.5, draw again. Then return -scale * Math.sign(u) * Math.log(1 - 2 * Math.abs(u)).",
              "noisyCount uses scale 1 / epsilon, then Math.round and Math.max(0, ...).",
              "In createBudget, keep a spent variable in the closure and compare spent + epsilon with total + 1e-9.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A dashboard recomputes a Laplace-noised count every time the page loads, with ε = 0.1 each time. A user reloads the page 200 times and averages the results.",
              prompt: "What has happened?",
              options: [
                "The user has spent their personal budget, but other users are unaffected",
                "The noise grows with each reload, so the average drifts further from the truth",
                "Nothing: each answer is private, so the average is private",
                "About ε = 20 has been spent, and the average is near the true count",
              ],
              answer: 3,
              feedback: [
                "The budget protects the learners in the data, so it is shared, not per viewer.",
                "The noise scale is fixed; averaging reduces its effect.",
                "Each release spends budget; many releases add up.",
                "Correct: under sequential composition, 200 releases at 0.1 add up to 20, and averaging cancels the noise.",
              ],
              explain: "Compute each DP release once and serve the stored value. Repeated fresh noise spends budget and can be averaged away.",
            },
          ],
          takeaways: [
            "The Laplace mechanism adds noise with scale sensitivity / ε; rounding and clamping afterwards is safe post-processing.",
            "Test random code by its properties over many seeded samples.",
            "ε values add up across releases, so cap them with a privacy budget and cache released values.",
            "Classroom DP code is not production DP code: use a vetted library and secure randomness.",
          ],
          resources: [
            {
              title: "NIST SP 800-226: Guidelines for Evaluating Differential Privacy Guarantees",
              url: "https://csrc.nist.gov/pubs/sp/800/226/final",
              note: "Factors and common pitfalls when evaluating DP claims",
            },
            {
              title: "OpenDP",
              url: "https://opendp.org/",
              note: "An open-source project building vetted differential privacy tools",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A dashboard shows \"Learners in Data Science: 41\" and, with a filter, \"Learners in Data Science aged under 35: 40\". Both are above the threshold of 5. What can a viewer learn?",
            options: [
              "That exactly one Data Science learner is 35 or over",
              "The average age of the cohort",
              "Nothing, because both counts are above the threshold",
              "That most Data Science learners are under 35, but nobody in particular",
            ],
            answer: 0,
            feedback: [
              "Correct: this is a differencing attack across overlapping filters, and the one learner may be identifiable.",
              "No average is published; the difference reveals a group of one.",
              "Thresholds protect each cell, not the difference between related cells.",
              "The difference is not harmless: it singles out one learner aged 35 or over.",
            ],
            explain: "Overlapping filters let viewers subtract counts. Limit filter combinations, check differences or use differential privacy.",
          },
          {
            type: "fill",
            prompt: "Hiding additional cells so that a suppressed value cannot be recalculated from the total is called ____ suppression.",
            accept: ["complementary", "secondary", "complementary or secondary"],
            explain: "Complementary (secondary) suppression prevents recovery of primary-suppressed cells by subtraction.",
          },
          {
            type: "code",
            language: "sql",
            prompt: "Complete the HAVING clause so that a course's average grade is published only when at least 3 learners have a recorded grade.",
            code: `SELECT course_id, ROUND(AVG(grade), 1)
FROM enrollments
GROUP BY course_id
HAVING ____ >= 3;`,
            accept: ["COUNT(grade)", "count(grade)"],
            explain: "COUNT(grade) counts the non-NULL grades that AVG(grade) actually uses. COUNT(*) would include ungraded enrolments.",
          },
          {
            type: "multi",
            prompt: "Which statements about differential privacy are correct? Select all that apply.",
            options: [
              "It is a property of the mechanism that produces releases, not of a dataset",
              "Rounding or clamping its output afterwards does not weaken the guarantee",
              "Adding noise once makes every later query on the data private",
              "A smaller ε gives more accurate releases",
            ],
            answers: [0, 1],
            feedback: [
              "Correct: DP describes how outputs are produced.",
              "Correct: this is the post-processing property. Further work on a released value cannot reveal more about the data.",
              "Each new noisy release spends more budget, and ε values for the same people add up under sequential composition.",
              "Smaller ε means more noise: stronger privacy and less accurate releases.",
            ],
            explain: "DP is a mechanism property; post-processing is free; each fresh release spends budget because ε composes; smaller ε trades accuracy for privacy.",
          },
          {
            type: "single",
            prompt: "Using scale b = sensitivity / ε, what is the Laplace scale for a count with sensitivity 1 at ε = 0.25?",
            options: ["1", "4", "0.5", "0.25"],
            answer: 1,
            feedback: [
              "That is the sensitivity.",
              "Correct: 1 / 0.25 = 4.",
              "That would be the scale at ε = 2.",
              "That is ε itself, not the scale.",
            ],
            explain: "b = 1 / 0.25 = 4. The 95% noise bound is then about 4 × 3.0 = 12.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This Laplace sampler is meant to use scale = sensitivity / epsilon, but it adds far too little noise when epsilon is small. Click the faulty line.",
            code: `function noisyCount(trueCount, epsilon, rng) {
  const sensitivity = 1;
  const scale = epsilon / sensitivity;
  const noisy = trueCount + laplaceSample(rng, scale);
  return Math.max(0, Math.round(noisy));
}`,
            answerLine: 3,
            fix: "  const scale = sensitivity / epsilon;",
            explain: "The scale is inverted. With ε = 0.1 it should be 10, but this code uses 0.1, which gives almost no protection.",
          },
          {
            type: "short",
            prompt: "Explain why a dashboard that adds fresh Laplace noise on every page load undermines differential privacy, and how to fix it.",
            modelAnswer: "Each page load is a new release that spends ε, and under sequential composition the ε values add up, so after many loads the total privacy loss is large. A viewer can also average many noisy answers, which cancels the noise and recovers a value close to the true count. The fix is to compute each release once per planned period, store it and serve the stored value, tracking all releases against a fixed privacy budget.",
            keyPoints: [
              "Each recomputation is a new release that spends budget",
              "Composition: ε adds up across releases",
              "Averaging many noisy answers recovers the true value",
              "Fix: compute once, cache and serve, with a budget",
            ],
          },
        ],
      },
    },
    {
      id: "security-and-governance",
      title: "Security and governance",
      summary: "Least-privilege access and pseudonymised views, audit logs, encryption, retention and deletion, vendor assessment and incident response for analytics data.",
      lessons: [
        {
          id: "access-control-and-audit",
          title: "Least privilege, pseudonymised views and audit logs",
          objectives: [
            "Design role-based access for analytics data using the principle of least privilege",
            "Implement a pseudonymised SQL view that exposes only the fields a role needs",
            "Specify what an audit log should record, and what it should not",
          ],
          body: `Most misuse of learner data is not a dramatic external attack. It is a staff account that can see far more than its owner needs, a curious look at a classmate's record, or a shared analyst login nobody can trace. **Access control** and **audit logging** address these directly, and they are the controls that make the purpose register enforceable.

## Role-based access and least privilege

In **role-based access control (RBAC)**, permissions are attached to roles, and people are given roles. The **principle of least privilege** says each role gets only what its tasks require. Derive the roles and their permissions from the purpose register: each purpose names its users, and those users get the fields that purpose needs.

| Role | Can see | Cannot see |
|---|---|---|
| Learner | Their own records and signals | Anyone else's data |
| Personal tutor | Flags and deadline status for their own tutees | Other tutors' learners, raw clickstream |
| Course team | Aggregated, suppressed course statistics | Individual learners' records |
| Analyst | Pseudonymised records, no direct identifiers | Names, emails, the pseudonym key |
| Support lookup service | Pseudonym-to-identity mapping, with every use logged | Analytics results |

Two related ideas complete the picture. **Separation of duties** means no single role can both re-identify data and analyse it, so the analyst never holds the key. **Access reviews** mean someone checks, each term, that every account's roles still match its owner's job, because people change jobs and roles accumulate.

## Views as an access boundary

Databases let you enforce least privilege with **views**: saved queries that present a restricted shape of the data. Grant analysts access to the view, not the base tables, and the view becomes the boundary.

\`\`\`sql
CREATE VIEW course_summary AS
SELECT c.code, e.term,
       COUNT(e.grade) AS graded,
       ROUND(AVG(e.grade), 1) AS avg_grade
FROM enrollments e
JOIN courses c ON c.id = e.course_id
GROUP BY c.code, e.term
HAVING COUNT(e.grade) >= 3;
\`\`\`

For record-level analysis, a **pseudonymised view** joins the records to a pseudonym table and leaves out direct identifiers and unneeded quasi-identifiers. In production the pseudonym table, or the key that generates pseudonyms, lives in a separate, more tightly controlled schema; analysts can query the view but cannot read the mapping. SQLite, used in the exercise, has no user permissions, so there the view simply demonstrates the shape. In a server database such as PostgreSQL you would grant \`SELECT\` on the view only.

:::example Worked example: what the analyst sees
Larkspur's analyst studies grade distributions by course and term. The pseudonymised view gives each row as \`pseudonym, course code, term, grade\`. The analyst can still follow one learner across courses, because the pseudonym is consistent, but sees no name, email or city. If a tutor needs to contact a learner the analysis highlights, the request goes to the support lookup service, which logs who asked, when and why.
:::

## Audit logs

An **audit log** records who accessed or changed what, when and for which purpose. Good analytics audit logs:

- record the **actor**, the **action**, the **resource** (for example, "flag list, course DS-101"), the **time**, and the **declared purpose**;
- record **access to individual records** and **exports**, not just changes;
- avoid copying the sensitive data itself into the log: log that a tutor viewed learner-0042's flag, not the flag's contents;
- are **append-only** and protected from alteration by the people being logged;
- are **reviewed**, with alerts for unusual patterns such as a tutor viewing learners outside their tutor group or a bulk export at night.

:::warning Common mistake
Logging everything, including request bodies, "for debugging", and then keeping the logs forever. Logs become a second, unprotected copy of learner data. Log the minimum needed for accountability, apply a retention period to logs too, and protect them like the data they describe.
:::

## Real-world application

When an incident or complaint occurs, the first questions are "who could see this?" and "who did look at it?". Least privilege answers the first; the audit log answers the second. Without them, an institution often cannot say whether a suspected misuse happened at all.`,
          keyTerms: [
            {
              term: "Role-based access control (RBAC)",
              definition: "Granting permissions to roles and assigning people to roles, rather than granting permissions to individuals directly.",
            },
            {
              term: "Separation of duties",
              definition: "Splitting sensitive capabilities, such as re-identification and analysis, across different roles so no one role holds both.",
            },
            {
              term: "Audit log",
              definition: "An append-only record of who accessed or changed which data, when and for what purpose.",
            },
            {
              term: "Pseudonymised view",
              definition: "A database view that replaces direct identifiers with pseudonyms and exposes only the fields a role needs.",
            },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "school",
            title: "Build a pseudonymised analyst view",
            prompt: `The starter creates a \`pseudonyms\` table mapping each \`student_id\` to a pseudonym. (In production this mapping would live in a separate, restricted schema.)

Replace the starter's view so that \`analyst_grades\` returns exactly four columns, in this order: the student's \`pseudonym\`, the course \`code\`, the \`term\` and the \`grade\`. It must not expose names, emails or cities.

Then finish with \`SELECT * FROM analyst_grades WHERE grade IS NOT NULL;\` so the result lists every graded enrolment.`,
            starter: `CREATE TABLE pseudonyms (student_id INTEGER PRIMARY KEY, pseudonym TEXT NOT NULL UNIQUE);
INSERT INTO pseudonyms (student_id, pseudonym) VALUES
 (1, 'p-3f9a'), (2, 'p-81c2'), (3, 'p-0d7e'), (4, 'p-b46f'), (5, 'p-5a10'),
 (6, 'p-e2c9'), (7, 'p-77d3'), (8, 'p-c05b'), (9, 'p-19ef'), (10, 'p-a8d4');

CREATE VIEW analyst_grades AS
SELECT s.name, s.email, c.code, e.term, e.grade
FROM enrollments e
JOIN students s ON s.id = e.student_id
JOIN courses c ON c.id = e.course_id;

SELECT * FROM analyst_grades WHERE grade IS NOT NULL;`,
            solution: `CREATE TABLE pseudonyms (student_id INTEGER PRIMARY KEY, pseudonym TEXT NOT NULL UNIQUE);
INSERT INTO pseudonyms (student_id, pseudonym) VALUES
 (1, 'p-3f9a'), (2, 'p-81c2'), (3, 'p-0d7e'), (4, 'p-b46f'), (5, 'p-5a10'),
 (6, 'p-e2c9'), (7, 'p-77d3'), (8, 'p-c05b'), (9, 'p-19ef'), (10, 'p-a8d4');

CREATE VIEW analyst_grades AS
SELECT p.pseudonym, c.code, e.term, e.grade
FROM enrollments e
JOIN pseudonyms p ON p.student_id = e.student_id
JOIN courses c ON c.id = e.course_id;

SELECT * FROM analyst_grades WHERE grade IS NOT NULL;`,
            hints: [
              "Join enrollments to pseudonyms on student_id instead of joining to students.",
              "Select exactly p.pseudonym, c.code, e.term and e.grade, in that order.",
              "Leave the final SELECT unchanged; the view decides which columns exist.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which should an analytics audit log record? Select all that apply.",
              options: [
                "Failed attempts to access data outside a user's role",
                "The full contents of every record viewed",
                "A copy of each exported file, kept in the log for review",
                "Which user viewed a learner's flag, and when",
              ],
              answers: [0, 3],
              feedback: [
                "Correct: denied attempts can reveal misuse or misconfiguration.",
                "Copying the data into the log creates a second, often less protected, copy.",
                "Storing the exported data in the log duplicates it. Record who exported what, when and for which declared purpose instead.",
                "Correct: individual record access is exactly what accountability needs.",
              ],
              explain: "Log actor, action, resource, time and purpose, including denied attempts, without duplicating the sensitive data itself.",
            },
          ],
          takeaways: [
            "Derive roles from the purpose register and give each only what its purpose needs.",
            "Separate re-identification from analysis, and review access every term.",
            "Views, including pseudonymised views, enforce least privilege inside the database.",
            "Audit logs record who accessed what, when and why, without copying the data, and are reviewed.",
          ],
        },
        {
          id: "encryption-retention-deletion",
          title: "Encryption, retention schedules and deletion",
          objectives: [
            "Explain the roles of encryption in transit and at rest, and the importance of key management",
            "Design a retention schedule for learning analytics data",
            "Implement a retention filter that respects legal holds and flags unclassified records",
          ],
          body: `Storage limitation says identifiable data should be kept no longer than necessary. Security says that while you keep it, it must be protected. This lesson covers both: the encryption concepts an analytics engineer needs, and the retention machinery that makes "no longer than necessary" real.

## Encryption concepts

- **Encryption in transit** protects data moving between systems, for example with TLS for every connection from browser to collector and from warehouse to dashboard. Without it, anyone on the network path can read or alter events.
- **Encryption at rest** protects stored data if disks, backups or storage buckets are stolen or exposed. It can be applied to a whole disk, a database, or individual fields such as a support-plan column.
- **Key management** decides how strong encryption really is. Keys should be stored separately from the data, in a key management service, with access limited and logged, and rotated according to policy.

Encryption has limits. Data at rest encryption does nothing against an authorised user who misuses their access, or a compromised application that decrypts data in the normal course of work. It is one control among several, not a substitute for minimisation and access control.

## Retention schedules

A **retention schedule** states, for each type of record, how long it is kept, why, and what happens at the end. Derive it from the purpose register.

| Record type | Retention | Reason | At the end |
|---|---|---|---|
| Raw clickstream events | 90 days | Debugging and building weekly aggregates | Delete |
| Weekly per-learner activity summaries | End of academic year | Tutor support during the year | Delete |
| Early-warning flags | End of academic year | Support conversations | Delete |
| Suppressed course-level aggregates | 3 years | Course evaluation and improvement | Review: delete, or keep longer only if confirmed anonymous |
| Access audit logs | 2 years | Accountability and investigations | Delete |

These periods are Larkspur's policy choices for illustration. Your organisation's legal, records-management and data protection staff set the real ones.

## Deletion in practice

Deleting a row from the primary database is the easy part. A real deletion plan also covers:

- **Derived data**: features, model training sets and cached dashboard values built from the deleted records.
- **Backups**: usually not edited in place; instead, backups themselves have a retention period, so deleted data ages out, and restores re-apply deletions.
- **Copies elsewhere**: exports, logs, test environments and vendors. The data-flow diagram tells you where to look, and processor contracts should require deletion at the end of the service.
- **Aggregation as an alternative**: replacing records with suppressed aggregates can preserve analytic value while removing personal data.
- **Legal holds**: when records are needed for a complaint, investigation or legal claim, a documented hold pauses deletion for those records only.

:::example Worked example: a nightly retention job
The job reads each record's type and creation date, looks up the retention period, and sorts records into three lists: keep, delete and review. Records under a legal hold are always kept. Records whose type has no schedule entry go to **review** rather than being silently kept forever or silently deleted, because an unclassified record type is a gap in the inventory that a person must resolve.

\`\`\`javascript
const DAY_MS = 24 * 60 * 60 * 1000;
const ageInDays = (createdAt, today) => (Date.parse(today) - Date.parse(createdAt)) / DAY_MS;

console.log(ageInDays("2026-09-01", "2026-12-01")); // 91
\`\`\`

With a 90-day schedule for raw events, a record created on 1 September is 91 days old on 1 December, so it is deleted.
:::

:::warning A gap that defaults to keep
Defaulting to "keep" when the schedule has no entry for a record type. That turns every gap in the inventory into indefinite retention. Unclassified data should raise a flag for review, not quietly survive.
:::

## Real-world application

Run retention as automated, logged jobs, not as a manual clean-up that happens when someone remembers. Report the counts deleted, kept under hold and flagged for review each night, and treat a growing review list as an inventory problem to fix.`,
          keyTerms: [
            {
              term: "Encryption in transit",
              definition: "Protecting data while it moves between systems, for example with TLS.",
            },
            {
              term: "Encryption at rest",
              definition: "Protecting stored data, such as disks, databases or fields, so it is unreadable without the key.",
            },
            {
              term: "Legal hold",
              definition: "A documented instruction to preserve specific records, pausing normal deletion, because they are needed for a complaint, investigation or claim.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Implement a retention filter",
            prompt: `Implement \`applyRetention(records, schedule, today)\`.

- \`records\` is an array of \`{ id, type, createdAt, legalHold }\` where \`createdAt\` and \`today\` are ISO dates such as \`"2026-09-01"\` and \`legalHold\` may be missing.
- \`schedule\` maps a record type to its retention period in days.

Return \`{ keep, remove, review }\`, three arrays of record ids in input order:

1. Records with \`legalHold === true\` are always kept.
2. Records whose type is not in the schedule go to \`review\`.
3. Otherwise, a record is removed if its age in whole days (today minus createdAt) is **greater than** the retention period, and kept if not.`,
            starter: `function applyRetention(records, schedule, today) {
  return { keep: records.map((r) => r.id), remove: [], review: [] };
}`,
            solution: `function applyRetention(records, schedule, today) {
  const DAY_MS = 24 * 60 * 60 * 1000;
  const result = { keep: [], remove: [], review: [] };
  for (const r of records) {
    if (r.legalHold === true) {
      result.keep.push(r.id);
    } else if (!Object.hasOwn(schedule, r.type)) {
      result.review.push(r.id);
    } else {
      const age = Math.floor((Date.parse(today) - Date.parse(r.createdAt)) / DAY_MS);
      if (age > schedule[r.type]) result.remove.push(r.id);
      else result.keep.push(r.id);
    }
  }
  return result;
}`,
            tests: [
              {
                name: "removes records older than their retention period",
                check: "JSON.stringify(applyRetention([{ id: \"e1\", type: \"raw-event\", createdAt: \"2026-09-01\" }, { id: \"e2\", type: \"raw-event\", createdAt: \"2026-11-20\" }], { \"raw-event\": 90 }, \"2026-12-01\")) === JSON.stringify({ keep: [\"e2\"], remove: [\"e1\"], review: [] })",
              },
              {
                name: "keeps a record exactly at the limit",
                check: "applyRetention([{ id: \"e3\", type: \"raw-event\", createdAt: \"2026-09-02\" }], { \"raw-event\": 90 }, \"2026-12-01\").keep[0] === \"e3\"",
              },
              {
                name: "never removes a record under legal hold",
                check: "applyRetention([{ id: \"f1\", type: \"flag\", createdAt: \"2020-01-01\", legalHold: true }], { flag: 300 }, \"2026-12-01\").keep[0] === \"f1\"",
              },
              {
                name: "sends unscheduled record types to review",
                check: "JSON.stringify(applyRetention([{ id: \"x1\", type: \"mystery-export\", createdAt: \"2026-11-30\" }, { id: \"x2\", type: \"raw-event\", createdAt: \"2026-11-30\" }], { \"raw-event\": 90 }, \"2026-12-01\")) === JSON.stringify({ keep: [\"x2\"], remove: [], review: [\"x1\"] })",
              },
              {
                name: "treats inherited names such as constructor as unscheduled",
                check: "applyRetention([{ id: \"x3\", type: \"constructor\", createdAt: \"2020-01-01\" }], { \"raw-event\": 90 }, \"2026-12-01\").review[0] === \"x3\"",
              },
            ],
            hints: [
              "Check the legal hold first, then whether the type exists in the schedule with Object.hasOwn (not `in`), then the age.",
              "Date.parse on a date-only ISO string gives milliseconds since 1970 in UTC; divide the difference by 86,400,000.",
              "Use > rather than >= so a record exactly at the limit is kept.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which threat does encryption at rest mainly address?",
              options: [
                "Data kept longer than necessary",
                "A tutor misusing their authorised access to view learners",
                "Stolen or exposed disks, backups and storage buckets",
                "A biased early-warning model",
              ],
              answer: 2,
              feedback: [
                "Retention is addressed by schedules and deletion, not encryption.",
                "An authorised user sees decrypted data; access control and audit logs address misuse.",
                "Correct: it makes stored data unreadable to someone who obtains the storage without the key.",
                "Bias is a modelling and governance problem, not a storage one.",
              ],
              explain: "Encryption at rest protects against loss or exposure of storage. It does not stop authorised misuse, bias or over-retention.",
            },
          ],
          takeaways: [
            "Encrypt in transit and at rest, and treat key management as the real strength of encryption.",
            "A retention schedule gives each record type a period, a reason and an end-of-life action.",
            "Deletion must reach derived data, backups, copies and vendors, with legal holds as documented exceptions.",
            "Unscheduled record types should be flagged for review, never kept by default.",
          ],
        },
        {
          id: "vendors-and-incidents",
          title: "Vendor assessment and incident response",
          objectives: [
            "Assess an analytics vendor's data practices with a structured set of questions",
            "Describe the stages of a personal data incident response",
            "State the GDPR breach notification timings accurately",
          ],
          body: `Most institutions run learning analytics on platforms they did not build: the LMS, a vendor dashboard, a cloud warehouse. Your privacy design is only as strong as the weakest party in the data-flow diagram. And however good the design, you need a plan for when something goes wrong.

## Assessing a vendor

Before signing, ask questions whose answers you can check against the contract and the vendor's documentation:

1. **Data and purpose.** Exactly which fields will the vendor receive, and for which purposes? Does that match your purpose register?
2. **Role.** Will the vendor act only on your instructions, as a processor, or does it use the data for its own purposes, such as product improvement, benchmarking or training models offered to others?
3. **Sub-processors.** Which other companies will handle the data, and will you be told about changes?
4. **Location and transfers.** Where is the data stored and accessed from? Cross-border transfers can carry extra legal requirements.
5. **Security.** What controls are in place: encryption, access control, audit logging, independent certifications or audit reports?
6. **Retention and deletion.** How long is data kept, can you delete individual learners' data, and is everything deleted or returned at the end of the contract?
7. **Incidents.** How quickly will the vendor tell you about a breach, and what information will it provide?
8. **Rights and transparency.** Can the vendor help you respond to access, correction and objection requests?
9. **Analytics features.** Does the product rank learners, compute opaque scores or enable individual tracking by default? Can those features be switched off?

Under the GDPR, Article 28 requires that a processor's contract covers many of these points. In the US, school contracts and state laws often cover similar ground. Your organisation's legal and procurement teams own the contract; the engineer's contribution is an accurate data-flow diagram and precise questions.

:::example Worked example: a red flag in the terms
A dashboard vendor's terms say it may use "de-identified customer data to improve and develop our services". Questions to ask: what does the vendor mean by de-identified, and by what method? Would the result meet your own standards from Module 6? Does "develop our services" include training models sold to other institutions? Can you opt out? Until those are answered in writing, record the issue in the DPIA as an open risk.
:::

## Incident response basics

A **personal data breach** is a security incident that leads to the accidental or unlawful destruction, loss, alteration, unauthorised disclosure of, or access to, personal data. A response typically runs through these stages:

1. **Prepare**: have a plan, named contacts, and the data-flow diagram and inventory ready before anything happens.
2. **Detect and report internally**: anyone who suspects a breach reports it at once, without fear of blame.
3. **Contain**: stop the exposure, for example by revoking a leaked credential or closing a public bucket.
4. **Assess**: what data, about whom, how sensitive, how likely and how severe the impact on people is.
5. **Notify** where required.
6. **Remediate and review**: fix the root cause, update the DPIA and controls, and record lessons learned.

On notification, the GDPR is specific. Article 33 requires the controller to notify the supervisory authority **without undue delay and, where feasible, not later than 72 hours** after becoming aware of a breach, unless the breach is unlikely to result in a risk to people's rights and freedoms. A processor must notify the controller without undue delay. Article 34 requires the controller to inform the affected people without undue delay when a breach is likely to result in a **high risk** to them. Controllers should also document breaches, including ones that were not notified. In the US, breach notification duties come mainly from state laws and contracts, so check with counsel.

:::warning Common mistake
Waiting until the investigation is complete before starting the notification clock. The 72 hours run from becoming aware of the breach, and the GDPR allows information to be provided in phases. Escalate early and refine the details later.
:::

## Real-world application

Run a tabletop exercise each year: "an analyst's laptop with a pseudonymised extract and the pseudonym key is stolen". Walk through each stage with the real people involved. You will discover gaps, such as nobody knowing where the key is stored, while the stakes are low.`,
          keyTerms: [
            {
              term: "Personal data breach",
              definition: "A security incident leading to accidental or unlawful destruction, loss, alteration, unauthorised disclosure of, or access to, personal data.",
            },
            {
              term: "Sub-processor",
              definition: "Another company engaged by a processor to help process the controller's personal data.",
            },
            {
              term: "Tabletop exercise",
              definition: "A rehearsal in which the people involved talk through their response to a simulated incident.",
            },
          ],
          exercise: {
            type: "order",
            title: "Respond to an analytics data breach",
            prompt: "A storage bucket containing an export of pseudonymised learner activity, together with the pseudonym key, is found publicly readable. Put the response steps in order.",
            items: [
              "Report the suspected breach internally to the incident lead and DPO",
              "Contain it by removing public access and revoking the exposed key",
              "Assess what data was exposed, about whom, and the likely impact on learners",
              "Notify the supervisory authority within 72 hours where required, and affected learners if the risk is high",
              "Fix the root cause, rotate keys and update the DPIA and controls",
              "Review lessons learned and rehearse the improved plan",
            ],
            explain: "Internal reporting starts the response. Containment limits harm, assessment determines whether and whom to notify, notification follows the legal timelines, and remediation and review prevent recurrence.",
          },
          check: [
            {
              type: "single",
              prompt: "Under GDPR Article 33, when must a controller generally notify the supervisory authority of a personal data breach?",
              options: [
                "Within 72 hours, where more than 1,000 people's records are affected by the breach",
                "Within 30 days of discovering it, once the internal investigation is complete and the facts are confirmed",
                "Within 72 hours of the breach itself happening, whether or not the controller has yet become aware of it",
                "Without undue delay and within 72 hours of awareness where feasible, unless risk is unlikely",
              ],
              answer: 3,
              feedback: [
                "There is no numeric threshold; the test is risk to people.",
                "The clock runs from awareness, not from the end of the investigation, and the deadline is 72 hours where feasible.",
                "The 72-hour clock runs from when the controller becomes aware of the breach, not from when it happened.",
                "Correct: this is the Article 33(1) rule. Notification is not needed if the breach is unlikely to result in a risk to people.",
              ],
              explain: "Article 33 sets the 72-hour expectation from awareness, with an exception for breaches unlikely to result in risk. Article 34 covers telling the people affected when the risk is high.",
            },
          ],
          takeaways: [
            "Assess vendors on data, role, sub-processors, location, security, retention, incidents, rights and analytics features.",
            "A vendor that uses your data for its own purposes may be acting beyond a processor role.",
            "Incident response runs from preparation through containment, assessment, notification and review.",
            "Under the GDPR, notify the regulator within 72 hours where feasible, and affected people when the risk is high.",
          ],
          resources: [
            {
              title: "GDPR Article 33: Notification of a personal data breach to the supervisory authority",
              url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
              note: "Official text on EUR-Lex; see Article 33. The 72-hour notification rule",
            },
            {
              title: "GDPR Article 34: Communication of a personal data breach to the data subject",
              url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
              note: "Official text on EUR-Lex; see Article 34. When affected people must be told",
            },
          ],
        },
        {
          id: "access-function-and-audit-entries",
          title: "Coding an access check that logs every decision",
          objectives: [
            "Implement a deny-by-default access check for individual learner data from a role table",
            "Write an audit entry for every access decision, including refusals, without copying record contents",
            "Test access rules with both permitted and refused cases",
          ],
          body: `Lesson 8.1 described least privilege and audit logs as policy. The capstone asks you to prove them in code: a tutor who requests a learner outside their tutor group must be refused, and the refusal must be logged without copying the learner's data. This lesson turns the role table into a small function you can test.

## One function, two outputs

Put every request for individual learner data through a single **access function**. Given who is asking, what they ask for and the tutor-group roster, it returns two things:

- **allowed**: a yes or no decision;
- **logEntry**: an audit record of the decision, written whether the answer is yes or no.

Keeping the decision and the log in one place means no code path can grant access without leaving a trace. If the dashboard, the export job and the support lookup each made their own check, one of them would eventually forget to log.

## Rules from the role table

Derive the rules from the purpose register and Lesson 8.1's role table, and **deny by default**:

- A **tutor** may view a learner only if the learner is in that tutor's own group on the roster.
- A **learner** may view only their own records.
- Every other role is refused here. The course team works with suppressed aggregates and the analyst with the pseudonymised view, so neither should come through a record-level route at all.
- A request with no declared purpose is refused, because the audit trail could not show why the access was needed.

Two details make the rules robust. First, look up the roster with an **own-property check** such as \`Object.hasOwn(roster, user.id)\`. A plain \`roster[user.id]\` treats inherited keys such as \`"constructor"\` as if they were tutors, the same trap as the ingestion allowlist in Module 2. Second, write the rule as "allowed only when a condition is met", not "denied when something looks wrong", so a role you forgot is refused rather than admitted.

## What goes in the log entry

Record the **actor**, their **role**, the **action**, the **resource**, the **learner reference**, the **declared purpose**, the **decision** and the **time**. Pass the time into the function as \`now\`, so that tests give the same result on every run. Record the learner as a reference or pseudonym, never as the record itself. The request may arrive with the flag, the grade or the notes attached; none of that belongs in the log. Denied attempts are the most important entries of all: they are how a review spots a tutor browsing other groups or a misconfigured role.

:::example Worked example: a denied request
Tutor t-07 teaches group B. A request arrives for learner-0042, who is in group A, to view the at-risk flag "for support". The function finds that learner-0042 is not in t-07's group and refuses. It returns \`allowed: false\` and a log entry naming t-07, the tutor role, the view action, the flag resource, learner-0042, the purpose "for support", the denial and the time. The flag's value never appears in the entry. The weekly access review later asks t-07's manager whether the request made sense.
:::

:::warning Common mistake
Logging only successful views. A log that records grants but not refusals cannot show who tried to look where they should not, which is often the first sign of misuse or of a role that has been set up wrongly.
:::

## Testing it

Write tests for the refusals as well as the grants: a tutor viewing their own tutee, a tutor viewing another group, a missing purpose, an unexpected role, an inherited key used as a user id, and a check that no record contents appear in the log. These are exactly the cases the capstone's access test asks you to demonstrate.`,
          keyTerms: [
            {
              term: "Access function",
              definition: "A single function that every request for individual learner data passes through, returning a decision and an audit entry.",
            },
            {
              term: "Deny by default",
              definition: "Writing access rules so that anything not explicitly allowed is refused, including roles nobody thought about.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Deny, log, never copy",
            prompt: `Implement \`canAccess(user, request, roster, now)\` for Larkspur's tutor dashboard. \`now\` is an ISO timestamp string.

- \`user\` is \`{ id, role }\`. \`request\` is \`{ learnerRef, resource, purpose }\` and may also carry a \`record\` with the learner's data. \`roster\` maps each tutor's id to an array of the learner references in their group.
- Allow a \`"tutor"\` only if \`roster\` has an **own** entry for the tutor's id that includes \`request.learnerRef\`. Allow a \`"learner"\` only if \`user.id === request.learnerRef\`. Refuse every other role.
- Refuse any request whose \`purpose\` is missing or blank.
- Return \`{ allowed, logEntry }\`, where \`logEntry\` is \`{ actor, role, action: "view", resource, learnerRef, purpose, allowed, at }\`, with \`at\` set to \`now\`. The log entry must never contain the record or any of its contents.`,
            starter: `function canAccess(user, request, roster, now) {
  // 1. Work out the purpose; refuse if it is missing or blank
  // 2. Decide: tutors see their own group, learners see themselves, everyone else is refused
  // 3. Build the log entry from the request's reference fields, never from request.record
  return { allowed: false, logEntry: {} };
}`,
            solution: `function canAccess(user, request, roster, now) {
  const purpose = typeof request.purpose === "string" ? request.purpose.trim() : "";
  let allowed = false;
  if (purpose) {
    if (user.role === "tutor") {
      allowed = Object.hasOwn(roster, user.id) && roster[user.id].includes(request.learnerRef);
    } else if (user.role === "learner") {
      allowed = user.id === request.learnerRef;
    }
  }
  const logEntry = {
    actor: user.id,
    role: user.role,
    action: "view",
    resource: request.resource,
    learnerRef: request.learnerRef,
    purpose,
    allowed,
    at: now,
  };
  return { allowed, logEntry };
}`,
            tests: [
              {
                name: "a tutor can view their own tutee",
                check: "canAccess({ id: \"t-07\", role: \"tutor\" }, { learnerRef: \"learner-0042\", resource: \"flag\", purpose: \"support\" }, { \"t-07\": [\"learner-0042\"] }).allowed === true",
              },
              {
                name: "a tutor is refused a learner in another group",
                check: "canAccess({ id: \"t-07\", role: \"tutor\" }, { learnerRef: \"learner-0099\", resource: \"flag\", purpose: \"support\" }, { \"t-07\": [\"learner-0042\"], \"t-08\": [\"learner-0099\"] }).allowed === false",
              },
              {
                name: "a refusal is still logged with actor, learner and decision",
                check: "(() => { const r = canAccess({ id: \"t-07\", role: \"tutor\" }, { learnerRef: \"learner-0099\", resource: \"flag\", purpose: \"support\" }, { \"t-07\": [\"learner-0042\"] }); const e = r.logEntry; return e.actor === \"t-07\" && e.role === \"tutor\" && e.action === \"view\" && e.resource === \"flag\" && e.learnerRef === \"learner-0099\" && e.purpose === \"support\" && e.allowed === false; })()",
              },
              {
                name: "the log entry records when the access was requested",
                check: "canAccess({ id: \"t-07\", role: \"tutor\" }, { learnerRef: \"learner-0099\", resource: \"flag\", purpose: \"support\" }, { \"t-07\": [\"learner-0042\"] }, \"2026-12-01T09:00:00Z\").logEntry.at === \"2026-12-01T09:00:00Z\"",
              },
              {
                name: "the log entry never contains the record's contents",
                check: "(() => { const r = canAccess({ id: \"t-07\", role: \"tutor\" }, { learnerRef: \"learner-0042\", resource: \"flag\", purpose: \"support\", record: { flag: \"at risk\", grade: 41 } }, { \"t-07\": [\"learner-0042\"] }); const s = JSON.stringify(r.logEntry); return r.allowed === true && !s.includes(\"at risk\") && !s.includes(\"41\") && !Object.hasOwn(r.logEntry, \"record\"); })()",
              },
              {
                name: "a missing or blank purpose is refused",
                check: "canAccess({ id: \"t-07\", role: \"tutor\" }, { learnerRef: \"learner-0042\", resource: \"flag\", purpose: \"  \" }, { \"t-07\": [\"learner-0042\"] }).allowed === false && canAccess({ id: \"t-07\", role: \"tutor\" }, { learnerRef: \"learner-0042\", resource: \"flag\" }, { \"t-07\": [\"learner-0042\"] }).allowed === false",
              },
              {
                name: "learners see only themselves and other roles are refused",
                check: "canAccess({ id: \"learner-0042\", role: \"learner\" }, { learnerRef: \"learner-0042\", resource: \"flag\", purpose: \"own view\" }, {}).allowed === true && canAccess({ id: \"learner-0042\", role: \"learner\" }, { learnerRef: \"learner-0043\", resource: \"flag\", purpose: \"own view\" }, {}).allowed === false && canAccess({ id: \"a-01\", role: \"analyst\" }, { learnerRef: \"learner-0042\", resource: \"flag\", purpose: \"analysis\" }, {}).allowed === false",
              },
              {
                name: "inherited keys such as constructor are not treated as tutors",
                check: "(() => { try { return [\"constructor\", \"toString\", \"__proto__\"].every((id) => canAccess({ id, role: \"tutor\" }, { learnerRef: \"learner-0042\", resource: \"flag\", purpose: \"support\" }, { \"t-07\": [\"learner-0042\"] }).allowed === false); } catch (e) { return false; } })()",
              },
            ],
            hints: [
              "Start with allowed = false and only set it to true inside the two permitted branches.",
              "Object.hasOwn(roster, user.id) is false for \"constructor\" even though roster.constructor exists.",
              "Build logEntry field by field from user and request; do not spread the request into it.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A tutor asks the dashboard for the at-risk flag of a learner who is not in their tutor group. The access function refuses the request.",
              prompt: "What should the access function write to the audit log?",
              options: [
                "An entry with the tutor, learner reference, resource, purpose, time and refusal",
                "Nothing, because the refusal means no data was disclosed",
                "A copy of the requested record, so reviewers can see exactly what was at risk",
                "An entry once the same tutor has been refused three times in one day",
              ],
              answer: 0,
              feedback: [
                "Correct: refusals are how reviews spot browsing or misconfigured roles, and the entry needs references, not contents.",
                "Refused attempts are among the most useful entries: they can reveal misuse or a role set up wrongly.",
                "Copying the record into the log creates a second, often less protected, copy of learner data.",
                "Waiting for repeats hides single attempts that a review should see; log every decision.",
              ],
              explain: "Log every access decision, granted or refused, with actor, role, action, resource, learner reference, purpose, time and outcome, and never the record's contents.",
            },
          ],
          takeaways: [
            "Route every request for individual learner data through one access function that returns a decision and an audit entry.",
            "Deny by default: allow only the cases the role table permits, and refuse requests with no declared purpose.",
            "Log refusals as well as grants, using references rather than record contents.",
            "Use own-property checks for lookups such as rosters so inherited keys cannot pass.",
          ],
          resources: [
            {
              title: "GDPR Article 32: Security of processing",
              url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
              note: "Official text on EUR-Lex; see Article 32 on appropriate technical and organisational measures",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Larkspur's analysts have read access to the base `students` table \"in case they need it\", although their purpose needs only pseudonymised grades.",
            prompt: "Which change best applies least privilege?",
            options: [
              "Give analysts a pseudonymised view only and remove base-table access",
              "Ask analysts to promise not to look at names",
              "Encrypt the students table at rest and rotate the key regularly",
              "Give each analyst a filtered copy of the table without names",
            ],
            answer: 0,
            feedback: [
              "Correct: the view exposes exactly what the purpose needs and nothing else.",
              "A promise is not a technical control and cannot be audited.",
              "Encryption at rest does not restrict what authorised users can see.",
              "Copies multiply the exposure, and removing names alone leaves other identifiers in place.",
            ],
            explain: "Least privilege means granting only what the role's purpose needs. A pseudonymised view enforces that inside the database.",
          },
          {
            type: "multi",
            prompt: "Which locations must a deletion plan for learner analytics data cover? Select all that apply.",
            options: [
              "The retention schedule document itself",
              "Derived datasets and model training sets",
              "Copies held by vendors",
              "Backups, through their own retention period",
            ],
            answers: [1, 2, 3],
            feedback: [
              "The schedule is a policy document; it is not learner data to delete.",
              "Correct: data derived from deleted records must be handled too.",
              "Correct: processor contracts should require deletion or return.",
              "Correct: backups age out under their own schedule and restores re-apply deletions.",
            ],
            explain: "Deletion must follow the data everywhere it flows, as shown on the data-flow diagram.",
          },
          {
            type: "fill",
            prompt: "Under GDPR Article 33, a controller should notify the supervisory authority of a breach, where feasible, within ____ hours of becoming aware of it.",
            accept: ["72", "seventy-two", "seventy two"],
            explain: "Article 33(1) says without undue delay and, where feasible, not later than 72 hours after becoming aware, unless the breach is unlikely to result in a risk.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This retention filter should send records with no schedule entry to review, but it keeps them forever. Click the faulty line.",
            code: `function decide(record, schedule, ageDays) {
  if (record.legalHold === true) return "keep";
  const limit = schedule[record.type] ?? Infinity;
  return ageDays > limit ? "remove" : "keep";
}`,
            answerLine: 3,
            fix: "  if (!Object.hasOwn(schedule, record.type)) return \"review\"; const limit = schedule[record.type];",
            explain: "Defaulting a missing period to Infinity silently keeps unclassified records forever. Unscheduled types should be flagged for review, and the corrected line must still define limit for the next line. Object.hasOwn also stops inherited keys such as \"constructor\" from counting as scheduled.",
          },
          {
            type: "single",
            prompt: "A vendor's terms allow it to use your learners' data to train models it sells to other institutions. What does this suggest?",
            options: [
              "Model training is a normal processor service that improves the dashboard",
              "The vendor sets its own purposes, beyond acting on your instructions",
              "The vendor remains a processor, because it uses just the data you gave it",
              "It is acceptable if the data is pseudonymised before the vendor trains on it",
            ],
            answer: 1,
            feedback: [
              "Your dashboard does not need models trained for other customers; that serves the vendor's own product.",
              "Correct: deciding its own purposes points towards a controller role for that processing, which needs scrutiny and may be unacceptable.",
              "A processor acts only on documented instructions; product training for others is the vendor's own purpose, whatever data it uses.",
              "Pseudonymising first does not change whether the purpose is legitimate, and for you, holding the key, the data is still personal data.",
            ],
            explain: "Under Article 28 a processor acts on documented instructions. Using data for its own products is a red flag to resolve in the contract and the DPIA.",
          },
          {
            type: "order",
            prompt: "Order the stages of a personal data incident response.",
            items: [
              "Prepare",
              "Detect and report internally",
              "Contain",
              "Assess",
              "Notify where required",
              "Remediate and review",
            ],
            explain: "Preparation comes before any incident. After detection, containment limits harm, assessment decides on notification, and remediation and review close the loop.",
          },
        ],
      },
    },
    {
      id: "transparency-and-dashboards",
      title: "Transparency, learner agency and privacy-aware dashboards",
      summary: "Notices learners can understand, opt-outs and contestability, dashboard design that aggregates by default and communicates uncertainty, ethics review and bias auditing for at-risk models, and a course summary.",
      lessons: [
        {
          id: "notices-agency-contestability",
          title: "Notices, learner agency and contestability",
          objectives: [
            "Write a layered, plain-language analytics notice that learners can understand",
            "Decide where an opt-out or objection route is appropriate",
            "Design a contestability process for flags and inferences",
          ],
          body: `Transparency is required whatever the lawful basis, and it is also the foundation of trust. Learners who understand what is collected and why are less likely to feel watched, more likely to use learner-facing tools, and better able to spot mistakes. A notice nobody can understand fails all three goals.

## Notices learners can understand

GDPR Article 12 asks for information that is concise, transparent, intelligible and easily accessible, in clear and plain language, particularly when it is addressed to a child. In practice:

- **Layer it.** Lead with a short summary of what matters most, then let readers expand sections for detail. A long legal policy can sit behind the summary, but it cannot replace it.
- **Answer the learner's questions**, not the institution's: What do you collect about me? Why? Who can see it? How long do you keep it? What can I do about it?
- **Be specific.** "We use your data to improve learning" says nothing. "Your tutor sees whether you have submitted assignments on time, so they can offer help if you fall behind" says something.
- **Match the reader.** Write for the youngest learners who will read it. Test drafts with real learners and fix what confuses them.
- **Put it where decisions happen.** Show a short note next to the dashboard or flag it explains, not only in a policy page.
- **Make it accessible**: real headings, lists, sufficient contrast and a language attribute, so screen readers and translation tools work. The course [Digital Classroom Accessibility](#/course/digital-classroom-accessibility) covers this in depth.

## Learner-facing analytics

The most respectful analytics often goes to the learner first. A learner dashboard that shows their own progress against course milestones, which assignments are outstanding and which topics they found hard turns analytics from surveillance into a tool the learner controls. Design it to support self-regulation, not comparison: show progress against criteria, not rank against classmates.

## Opt-outs and objection

Where analytics is not essential to running the course, such as an optional study-time insights feature, offer a clear **opt-out** that actually stops the processing, not just the display. Where processing is based on public task or legitimate interests, learners in GDPR jurisdictions have a **right to object** on grounds relating to their situation. Make the route easy to find and respond to objections promptly. Some processing, such as recording grades, is essential and cannot be opted out of; say so plainly rather than hiding it.

## Contestability

Any flag, label or prediction about a learner should be **contestable**:

1. The learner can see the flag and the signals behind it, in plain language.
2. They can ask for a **human review** through a simple route.
3. A named role reviews the request within a stated time, can correct or remove the flag, and records the outcome.
4. Corrections flow back, for example by fixing a mis-recorded submission, and patterns of successful challenges trigger a review of the rule or model.

:::example Worked example: a short layered notice
**Your learning data in Data Skills 101 (summary)**

- We record when you submit assignments and your quiz results.
- Your personal tutor sees if you miss two or more deadlines, so they can check in with you. Nobody else sees this about you.
- The course team sees only group totals, never your name.
- We delete weekly records at the end of the academic year.
- You can see everything we show your tutor in "My progress", and ask for a review of anything you think is wrong.

*More detail: what we collect, why, our lawful basis, who can see it, how long we keep it, your rights and how to contact the data protection officer.*
:::

:::warning Common mistake
Treating a click-through notice at log-in as transparency. Learners click past it to reach their course. Put short, specific explanations where the analytics appears, and make the full notice easy to find later.
:::

## Real-world application

Generate the notice from the purpose register and retention schedule, so that it changes when the processing changes. Your exercise builds the accessible structure of a layered notice in HTML.`,
          keyTerms: [
            {
              term: "Layered notice",
              definition: "A privacy notice with a short summary first and expandable detail, so readers get the essentials quickly.",
            },
            {
              term: "Contestability",
              definition: "The ability of a person to see, challenge and obtain human review of a decision, flag or inference about them.",
            },
            {
              term: "Learner-facing analytics",
              definition: "Analytics shown to learners about their own learning, to support their own decisions.",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Build an accessible layered analytics notice",
            prompt: `Rewrite the starter's single paragraph of legal text as an accessible, layered notice for Larkspur learners. Your page must:

- declare the page language with a \`lang\` attribute on \`<html>\`;
- wrap the content in a \`<main>\` element with exactly one \`<h1>\`;
- have at least four \`<h2>\` sections answering: what we collect, why, who can see it, and how long we keep it;
- list the collected data items in a \`<ul>\` with at least three \`<li>\` items;
- use at least one \`<details>\` element with a \`<summary>\` for the extra layer of detail;
- include a link (\`<a href="...">\`) whose text contains the word "review", for asking for a review of a flag.`,
            starter: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Learning analytics notice</title>
</head>
<body>
  <p>Pursuant to the College's data processing activities, personal data including but not limited to interaction logs, assessment outcomes and derived indicators may be processed for purposes connected with the provision of educational services, retained in accordance with applicable schedules and disclosed to authorised personnel.</p>
</body>
</html>`,
            solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Your learning data in Data Skills 101</title>
</head>
<body>
  <main>
    <h1>Your learning data in Data Skills 101</h1>
    <h2>What we collect</h2>
    <ul>
      <li>When you submit each assignment</li>
      <li>Your quiz results</li>
      <li>Which course milestones you have completed</li>
    </ul>
    <h2>Why we collect it</h2>
    <p>So your personal tutor can check in if you miss two or more deadlines, and so the course team can improve confusing quizzes.</p>
    <h2>Who can see it</h2>
    <p>Your personal tutor sees your deadline status. The course team sees only group totals, never your name.</p>
    <h2>How long we keep it</h2>
    <p>We delete weekly records at the end of the academic year.</p>
    <details>
      <summary>More detail: lawful basis, your rights and contacts</summary>
      <p>The college processes this data as part of its public task. You can object, ask for a copy of your data or contact the data protection officer.</p>
    </details>
    <p><a href="/my-progress/review">Ask for a review of a flag about you</a></p>
  </main>
</body>
</html>`,
            checks: [
              {
                description: "The html element declares a language",
                selector: "html",
                attr: {
                  name: "lang",
                  nonEmpty: true,
                },
              },
              {
                description: "Content is inside a main landmark with exactly one h1",
                selector: "main h1",
                min: 1,
                max: 1,
              },
              {
                description: "At least four h2 sections",
                selector: "main h2",
                min: 4,
              },
              {
                description: "Collected data is listed with at least three items",
                selector: "main ul li",
                min: 3,
              },
              {
                description: "A details element with a summary provides the extra layer",
                selector: "details summary",
                min: 1,
              },
              {
                description: "A link lets learners ask for a review",
                selector: "a[href]",
                text: "review",
                min: 1,
              },
            ],
            hints: [
              "Start with <html lang=\"en\"> and wrap everything visible in <main>.",
              "Use one <h1> for the title and an <h2> for each question learners ask.",
              "Put the long legal detail inside <details><summary>...</summary>...</details>.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A college offers an \"opt out of analytics\" switch that hides the learner's dashboard but keeps collecting and processing the same data for tutors.",
              prompt: "What is wrong with this design?",
              options: [
                "Opt-outs are not appropriate for analytics run under public task",
                "The switch should be on by default",
                "It does not stop the processing it appears to control",
                "Nothing, because the learner no longer sees the dashboard they opted out of",
              ],
              answer: 2,
              feedback: [
                "Opt-outs are appropriate for non-essential analytics, whatever the lawful basis.",
                "The default is not the core problem; the switch does not do what it says.",
                "Correct: an opt-out must change the processing, and the notice must say exactly what it covers. Otherwise it is misleading.",
                "Learners reasonably expect opting out to stop the analytics, not only the display.",
              ],
              explain: "Choices must be real: an opt-out should stop the relevant processing, and the notice must be honest about what remains essential.",
            },
          ],
          takeaways: [
            "Notices should be layered, specific, plain-language and placed where analytics appears.",
            "Show learners their own data first, to support self-regulation rather than comparison.",
            "Offer real opt-outs for non-essential analytics and an easy route to object.",
            "Every flag or inference needs a contest route with human review and a recorded outcome.",
          ],
          resources: [
            {
              title: "GDPR Article 12: Transparent information, communication and modalities",
              url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
              note: "Official text on EUR-Lex; see Article 12. Clear and plain language, especially for children",
            },
          ],
        },
        {
          id: "privacy-aware-dashboard-design",
          title: "Designing a privacy-aware analytics dashboard",
          objectives: [
            "Design dashboard views starting from the questions and decisions they support",
            "Apply aggregate-by-default, no-ranking and small-group rules to dashboard specifications",
            "Communicate uncertainty and suppression accessibly",
          ],
          body: `Dashboards are where all the earlier modules become visible. A well-designed analytics dashboard answers specific questions for specific people with the least personal data that will do. A badly designed one invites surveillance, comparison and misreading. This lesson turns the course's principles into dashboard design rules.

## Start from questions, not data

For each panel, write the **question**, the **decision** it informs, the **audience** and the **minimum data**:

| Panel | Question | Decision | Audience | Data |
|---|---|---|---|---|
| Quiz item difficulty | Which quiz items do most learners get wrong? | Rewrite or re-teach those items | Course team | Per-item correct rates, aggregated and suppressed |
| My progress | What have I completed, and what is next? | Plan my week | The learner | Own milestones and submissions |
| Tutor check-ins | Which of my tutees have missed two or more deadlines? | Offer a supportive conversation | Personal tutor | Own tutees' submission status only |

If a proposed panel has no decision or no audience, drop it. If it needs individual data for an audience that only makes group-level decisions, aggregate it.

## Design rules

1. **Aggregate by default.** Staff views show groups; individual views exist only where a purpose and role require them, and the default is off.
2. **No leaderboards of individuals.** Ranking learners by activity, time on platform or grades invites comparison and gaming, and exposes everyone near the bottom. Show progress against criteria and milestones instead.
3. **Suppress small groups everywhere.** Every chart, table, filter, tooltip and export uses the shared suppression function, with complementary suppression where totals appear.
4. **Limit filter combinations.** Restrict filters that can isolate individuals, such as stacking age band, postcode district and programme, to prevent differencing.
5. **Communicate uncertainty.** Show group sizes, label noisy or estimated values, and avoid false precision. "About 40% (based on 23 learners)" is more honest than "41.3%".
6. **Explain each signal.** Every flag or metric links to a plain explanation of what it means and what it does not mean.
7. **Make it accessible.** Do not rely on colour alone, provide text summaries and data tables behind charts, label axes and units, and support keyboard and screen reader use.
8. **Log access to individual views**, and show learners what their tutors can see.

:::example Worked example: one panel, before and after
**Before:** "Engagement leaderboard": all 180 learners ranked by minutes active, colour-coded red to green, visible to all staff, updated hourly.

**After:** "Weekly submissions" for the course team: the percentage of learners who submitted each assignment on time, per tutorial group, with groups of fewer than 5, and any further groups hidden to protect them, all shown as "suppressed for privacy", a text summary such as "Week 6: 82% on time (about 148 of 180), down from 90% in week 5", and a link to "how this is calculated". Tutors separately see only their own tutees who have missed two or more deadlines, with a suggested supportive message.

The redesign answers the actual teaching question, which is whether learners are keeping up, without ranking anyone.
:::

## Showing uncertainty and suppression accessibly

Suppressed cells need an explicit, accessible label, not an empty space, so screen reader users and people reading exports understand that the value is withheld for privacy rather than missing. Where values are noisy, say so in the legend, and avoid charts that imply precision, such as many decimal places or tiny differences shown with strong colour contrasts. Where you show a range, show it in text as well as visually.

:::warning The convenience toggle
Adding a "show individual learners" toggle to every aggregate chart "for convenience". It turns every group view into an individual view for every user with access to the chart. Individual views should be separate, role-restricted and logged.
:::

## Real-world application

Write the dashboard specification as a table of panels with question, decision, audience, data, suppression rule and accessibility notes, and review it alongside the DPIA. In the capstone you will produce exactly this, plus a wireframe and learner-facing transparency text.`,
          keyTerms: [
            {
              term: "Aggregate by default",
              definition: "A design rule where views show group-level statistics unless a specific purpose and role require individual data.",
            },
            {
              term: "Leaderboard",
              definition: "A ranking of individuals by a metric; in learning analytics it invites comparison, gaming and exposure.",
            },
            {
              term: "False precision",
              definition: "Presenting a value with more precision than the data supports, such as decimals on small or noisy counts.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Privacy-aware or risky dashboard choice?",
            prompt: "Classify each proposed dashboard design choice for Larkspur College.",
            categories: ["Privacy-aware", "Risky: redesign it"],
            items: [
              {
                text: "Show each learner their own progress against course milestones",
                category: "Privacy-aware",
              },
              {
                text: "Label every hidden cell \"suppressed for privacy\" in text that screen readers announce",
                category: "Privacy-aware",
              },
              {
                text: "Show \"about 40% (based on 23 learners)\" rather than \"41.3%\"",
                category: "Privacy-aware",
              },
              {
                text: "Show tutors only their own tutees' deadline status",
                category: "Privacy-aware",
              },
              {
                text: "Rank all learners in a course by minutes active",
                category: "Risky: redesign it",
              },
              {
                text: "Let staff stack filters for age band, postcode district and programme freely",
                category: "Risky: redesign it",
              },
              {
                text: "Colour-code learners red or green with no text label",
                category: "Risky: redesign it",
              },
              {
                text: "Add a \"show individual learners\" toggle to every aggregate chart",
                category: "Risky: redesign it",
              },
            ],
            explain: "Privacy-aware choices give learners their own data, aggregate and label suppression accessibly, communicate uncertainty honestly and restrict individual views. Rankings, unrestricted filter stacking, colour-only coding and blanket individual toggles create exposure, differencing risks and accessibility barriers.",
          },
          check: [
            {
              type: "single",
              prompt: "Why replace an \"engagement leaderboard\" with on-time submission rates per tutorial group?",
              options: [
                "Submission rates per group can be published without any small-cell checks",
                "Submission data is more accurate than clickstream engagement data",
                "Leaderboards are technically harder to build",
                "It answers the teaching question without ranking or exposing individuals",
              ],
              answer: 3,
              feedback: [
                "Groups can be small, so suppression still applies.",
                "Accuracy is not the point; the redesign keeps the purpose and removes the ranking.",
                "Leaderboards are easy to build; the problem is their effect on learners.",
                "Correct: the redesign keeps the purpose and removes the harm of ranking.",
              ],
              explain: "Design from the question. Aggregated, criterion-based views usually answer it without the harms of individual rankings.",
            },
          ],
          takeaways: [
            "Every panel needs a question, a decision, an audience and the minimum data.",
            "Aggregate by default, avoid individual rankings and apply suppression to every output.",
            "Communicate uncertainty and group sizes honestly, without false precision.",
            "Make suppression and charts accessible with text labels, summaries and data tables.",
          ],
        },
        {
          id: "ethics-review-at-risk-models",
          title: "Ethics review and bias auditing for at-risk models",
          objectives: [
            "Describe what an ethics review of a predictive at-risk model should cover",
            "Calculate flag rates, false positive rates and false negative rates by group on synthetic data",
            "Design human-in-the-loop safeguards and ongoing monitoring",
          ],
          body: `Predictive "at-risk" models are the highest-risk part of most learning analytics programmes. They make inferences about individuals, they learn from historical data that may reflect past inequalities, and their outputs shape how staff treat learners. Before such a model is used, it needs an **ethics review** that goes beyond accuracy.

## What the review covers

- **Purpose and necessity.** What decision will the prediction support? Is a transparent rule good enough, as in the Module 5 DPIA?
- **Data and features.** Which inputs are used, and could any act as proxies for protected characteristics? Study times, postcodes and device types can all correlate with income, caring responsibilities or disability.
- **Performance by group.** Does the model make more errors, or different kinds of errors, for some groups?
- **Use and safeguards.** Who sees the output, what they may and may not do with it, and how learners can contest it.
- **Legal context.** Under EU GDPR Article 22, decisions based solely on automated processing with legal or similarly significant effects carry specific restrictions and safeguards; in the UK, the Data (Use and Access) Act 2025 replaced Article 22 with Articles 22A to 22D from 5 February 2026. A human-in-the-loop design keeps the model's output as one input into a human decision.
- **EU AI Act.** An AI system that evaluates learning outcomes, or steers learning with them, is listed as high-risk in Annex III, point 3, of the AI Act (Regulation (EU) 2024/1689), which brings duties such as risk management, data governance, human oversight and documentation. Inferring learners' emotions in an education institution is prohibited by Article 5(1)(f), except for medical or safety reasons. The prohibition has applied since 2 February 2025; the Annex III high-risk requirements apply from 2 December 2027. Ask your legal adviser whether your model is in scope.
- **Monitoring.** How performance and fairness will be checked each term, and what triggers a pause.

## Auditing for unequal error

Accuracy averaged over everyone can hide large differences between groups. A bias audit compares, per group:

- **Flag rate**: the share of the group that is flagged;
- **False positive rate (FPR)**: of learners who did *not* need support, the share flagged anyway. False positives bring unnecessary interventions and stigma;
- **False negative rate (FNR)**: of learners who *did* need support, the share not flagged. False negatives mean missed help.

:::example Worked example: same recall, unequal false alarms
Synthetic historical data for 100 learners, comparing full-time and part-time learners:

| Group | Needed support, flagged | Did not need support, flagged | Needed support, not flagged | Did not need support, not flagged |
|---|---|---|---|---|
| Full-time (50) | 8 | 4 | 2 | 36 |
| Part-time (50) | 8 | 12 | 2 | 28 |

- Full-time: FPR = 4 / 40 = 0.10, FNR = 2 / 10 = 0.20, flag rate = 12 / 50 = 0.24.
- Part-time: FPR = 12 / 40 = 0.30, FNR = 2 / 10 = 0.20, flag rate = 20 / 50 = 0.40.

The model finds struggling learners equally well in both groups (same FNR), but wrongly flags part-time learners three times as often, perhaps because it treats evening study as a risk signal. That is a disparity to fix before launch, for example by removing time-of-day features.
:::

The audit code is a grouped count:

\`\`\`javascript
function rates(rows) {
  const neg = rows.filter((r) => !r.neededSupport);
  const pos = rows.filter((r) => r.neededSupport);
  return {
    fpr: neg.length ? neg.filter((r) => r.flagged).length / neg.length : null,
    fnr: pos.length ? pos.filter((r) => !r.flagged).length / pos.length : null,
  };
}
\`\`\`

## Trade-offs and limits

When groups have different underlying rates of needing support, it is generally not possible to equalise every fairness metric at once. Teams must decide which errors matter most in their context, for example avoiding stigmatising false positives, and document that choice. Small groups make rates unstable, so report group sizes and treat differences in tiny groups with caution.

Auditing for bias may itself require processing data about protected characteristics, some of it special category data. Recording a reason in the DPIA is not enough on its own: the Article 9(1) prohibition still applies, so the processing needs one of the Article 9(2) conditions. In the UK, the Data Protection Act 2018 sets out conditions such as "equality of opportunity or treatment" (Schedule 1, paragraph 8), which covers data on racial or ethnic origin, religious or philosophical beliefs, health and sexual orientation. In the EU, Article 4a of the AI Act, added by Regulation (EU) 2026/1744 in place of the old Article 10(5), lets providers and deployers of AI systems exceptionally process special category data for bias detection and correction, only where strictly necessary and under strict conditions. Which condition fits is a question for your data protection officer. Record it in the DPIA, keep the audit data under strict access control and separate from the operational model, and use the minimum data the audit needs.

:::warning Common mistake
Removing protected characteristics from the model's inputs and declaring it fair. Other features can act as proxies, and without group data you cannot even measure whether the model treats groups differently. "Fairness through unawareness" is not an audit.
:::

## Human in the loop

A meaningful human-in-the-loop design gives the reviewer time, context and authority to disagree with the model; tells them its known error rates; restricts outputs to supportive actions; and records overrides, which then feed back into monitoring. A human who clicks "approve" on every flag provides no safeguard.`,
          keyTerms: [
            {
              term: "False positive rate",
              definition: "Of the people who did not have the outcome, the share the model wrongly flagged.",
            },
            {
              term: "False negative rate",
              definition: "Of the people who did have the outcome, the share the model failed to flag.",
            },
            {
              term: "Proxy variable",
              definition: "A feature that correlates with a protected characteristic and can reintroduce bias even when the characteristic is excluded.",
            },
            {
              term: "Human in the loop",
              definition: "A design in which a person with time, context and authority reviews model outputs before any action is taken.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Audit an at-risk model by group",
            prompt: `Each synthetic record is \`{ group, flagged, neededSupport }\` with boolean \`flagged\` and \`neededSupport\`.

1. \`auditByGroup(records)\`: return an object keyed by group name. Each value is \`{ n, flagRate, falsePositiveRate, falseNegativeRate }\` where \`flagRate\` = flagged / n, \`falsePositiveRate\` = flagged among those who did not need support / number who did not need support, and \`falseNegativeRate\` = not flagged among those who needed support / number who needed support. Use \`null\` for a rate whose denominator is 0.
2. \`maxGap(audit, metric)\`: return the difference between the largest and smallest non-null values of \`metric\` across groups, or \`0\` if fewer than two groups have a value.`,
            starter: `function auditByGroup(records) {
  return {};
}

function maxGap(audit, metric) {
  return 0;
}`,
            solution: `function auditByGroup(records) {
  const groups = {};
  for (const r of records) {
    if (!groups[r.group]) groups[r.group] = { n: 0, flagged: 0, pos: 0, neg: 0, fp: 0, fn: 0 };
    const g = groups[r.group];
    g.n++;
    if (r.flagged) g.flagged++;
    if (r.neededSupport) {
      g.pos++;
      if (!r.flagged) g.fn++;
    } else {
      g.neg++;
      if (r.flagged) g.fp++;
    }
  }
  const out = {};
  for (const name of Object.keys(groups)) {
    const g = groups[name];
    out[name] = {
      n: g.n,
      flagRate: g.flagged / g.n,
      falsePositiveRate: g.neg ? g.fp / g.neg : null,
      falseNegativeRate: g.pos ? g.fn / g.pos : null,
    };
  }
  return out;
}

function maxGap(audit, metric) {
  const values = Object.values(audit).map((a) => a[metric]).filter((v) => v !== null);
  if (values.length < 2) return 0;
  return Math.max(...values) - Math.min(...values);
}`,
            tests: [
              {
                name: "computes rates for the worked example",
                check: "(() => { const mk = (g, tp, fp, fn, tn) => [].concat(Array(tp).fill({ group: g, flagged: true, neededSupport: true }), Array(fp).fill({ group: g, flagged: true, neededSupport: false }), Array(fn).fill({ group: g, flagged: false, neededSupport: true }), Array(tn).fill({ group: g, flagged: false, neededSupport: false })); const a = auditByGroup(mk(\"full-time\", 8, 4, 2, 36).concat(mk(\"part-time\", 8, 12, 2, 28))); return a[\"full-time\"].n === 50 && Math.abs(a[\"full-time\"].falsePositiveRate - 0.1) < 1e-9 && Math.abs(a[\"part-time\"].falsePositiveRate - 0.3) < 1e-9 && Math.abs(a[\"part-time\"].flagRate - 0.4) < 1e-9 && Math.abs(a[\"part-time\"].falseNegativeRate - 0.2) < 1e-9; })()",
              },
              {
                name: "finds the false positive gap and no false negative gap",
                check: "(() => { const a = { x: { falsePositiveRate: 0.1, falseNegativeRate: 0.2 }, y: { falsePositiveRate: 0.3, falseNegativeRate: 0.2 } }; return Math.abs(maxGap(a, \"falsePositiveRate\") - 0.2) < 1e-9 && maxGap(a, \"falseNegativeRate\") === 0; })()",
              },
              {
                name: "uses null when a rate has no denominator",
                check: "(() => { const a = auditByGroup([{ group: \"evening\", flagged: true, neededSupport: true }]); return a.evening.falsePositiveRate === null && a.evening.falseNegativeRate === 0; })()",
              },
              {
                name: "ignores null values when computing gaps",
                check: "maxGap({ a: { falsePositiveRate: null }, b: { falsePositiveRate: 0.2 } }, \"falsePositiveRate\") === 0",
              },
            ],
            hints: [
              "Accumulate counts per group first: n, flagged, positives, negatives, false positives and false negatives.",
              "False positives are flagged learners who did not need support; false negatives are unflagged learners who did.",
              "In maxGap, filter out nulls before taking Math.max and Math.min.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "An at-risk model has the same false negative rate for two groups, but a false positive rate of 0.10 for one and 0.30 for the other.",
              prompt: "What does this mean for learners?",
              options: [
                "Struggling learners are found equally, but the second group gets three times the false alarms",
                "The model is fair because overall accuracy is the same",
                "There is no disparity, because false positives lead to supportive contact",
                "The second group's struggling learners are missed three times as often as the first group's",
              ],
              answer: 0,
              feedback: [
                "Correct: equal FNR, unequal FPR means unequal false alarms and the stigma that comes with them.",
                "Equal overall accuracy can hide very different error patterns by group.",
                "False positives bring unnecessary interventions, labels and changed expectations, even when the contact is supportive.",
                "Missed learners are measured by FNR, which is equal here. The threefold gap is in false positives.",
              ],
              explain: "Compare error types by group. Unequal false positive rates mean some learners bear more of the cost of wrong flags.",
            },
          ],
          takeaways: [
            "Ethics review covers purpose, features and proxies, group performance, safeguards, legal context and monitoring.",
            "Audit flag rate, false positive rate and false negative rate by group, and report group sizes.",
            "Not every fairness metric can be equalised at once; document which errors matter most and why.",
            "Human review must have time, context and authority, and overrides should feed monitoring.",
          ],
          resources: [
            {
              title: "GDPR Article 22: Automated individual decision-making, including profiling",
              url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
              note: "Official text on EUR-Lex; see Article 22. EU rules on solely automated decisions with significant effects",
            },
          ],
        },
        {
          id: "course-summary-and-revision",
          title: "Course summary and revision",
          objectives: [
            "Recall the main ideas and techniques from every module",
            "Use a revision checklist and self-test prompts to find gaps in your understanding",
            "Choose a next course that builds on this one",
          ],
          body: `Privacy-aware learning analytics is not one technique. It is a chain of decisions, from "why are we collecting this?" to "who may see this chart?", where each link protects learners and each weak link undoes the others. Use this summary to revise, then test yourself with the prompts at the end.

## Module recap

**1. Purposes, power and harms.** Learning analytics is defined by its purpose: understanding and improving learning. Descriptive, diagnostic, predictive and prescriptive analytics make progressively stronger claims about individuals. Six harms recur: surveillance, chilling effects, profiling, bias, function creep and breaches. Learners, especially children, cannot easily refuse, so analytics must pass a test of legitimacy, necessity, less intrusive alternatives and proportionality.

**2. Principles to requirements.** Article 5 gives lawfulness, fairness and transparency, purpose limitation, minimisation, accuracy, storage limitation, integrity and confidentiality, and accountability. Article 25 asks for protection by design and by default. Write testable requirements, enforce minimisation with ingestion allowlists, and check defaults automatically.

**3. Legal landscape.** FERPA governs education records at funded US institutions, with rights for parents and eligible students and a school official exception with conditions. COPPA governs operators of services for children under 13; school consent is limited to the educational context. The GDPR and UK GDPR define controllers and processors, lawful bases (consent is often wrong in education), special category data, children's protections and rules on automated decisions. This is orientation, not legal advice.

**4. Inventory and mapping.** Classify fields as direct identifiers, quasi-identifiers, special category or sensitive, and inferred. Draw data-flow diagrams with trust boundaries, stored as data. Map every field to a declared purpose, and flag fields with none.

**5. DPIA.** Required for likely high-risk processing; contains a description, necessity and proportionality, risks and measures. Score risks as likelihood × severity before and after mitigation, and escalate residual high risks. The best outcomes change the design.

**6. De-identification.** Pseudonymise with a keyed hash such as HMAC; plain hashes of emails fall to dictionary attacks, and pseudonymised data remains personal data for you as the key holder. Measure k-anonymity, know its limits, and improve it with generalisation and suppression.

**7. Safe aggregates.** Suppress small cells, with complementary suppression where totals appear, and watch for differencing. Enforce thresholds in SQL on the right count. Differential privacy adds Laplace noise with scale sensitivity / ε, with the learner as the unit of privacy, under a privacy budget.

**8. Security and governance.** Least privilege through roles and views, audit logs without data copies, encryption with good key management, retention schedules with deletion that reaches every copy, vendor assessment, and incident response with the GDPR's 72-hour notification rule.

**9. Transparency and dashboards.** Layered plain-language notices, learner-facing analytics, real opt-outs and contest routes. Dashboards that start from questions, aggregate by default, avoid rankings, communicate uncertainty and stay accessible. Ethics review and group-level bias audits for at-risk models, with meaningful human review.

## Revision checklist

- I can classify an analytics question and choose the least intrusive kind of analysis.
- I can name the six harms and give an example of each.
- I can turn a principle into a testable requirement with an acceptance test.
- I can describe FERPA, COPPA and the GDPR accurately without overstating them.
- I can build a purpose register and flag unjustified fields in code.
- I can write and score DPIA risks, and know when to escalate.
- I can explain why plain hashes fail and implement a k-anonymity check.
- I can implement small-cell and complementary suppression, in JavaScript and SQL.
- I can calculate a Laplace scale and explain the privacy budget.
- I can specify roles, audit logs, retention and incident steps for an analytics service.
- I can design a dashboard panel and a notice, and audit a model's error rates by group.

## Self-test prompts

1. A colleague says hashing student numbers makes the data anonymous. Explain, in three sentences, why they are wrong twice over.
2. Your dashboard has a group of 4 learners and shows the total. What exactly must you hide, and why?
3. Why is the event count of a clickstream not a sensitivity-1 query, and how do you fix it?
4. Which GDPR article sets the minimum contents of a DPIA, and what are they?
5. A model has equal accuracy for two groups. What else must you check before calling it fair?

## Where to go next

- [Build an Educational Tool Pilot](#/course/build-an-educational-tool-pilot): apply these privacy practices while piloting a real tool end to end.
- [Adaptive Learning Prototype Design](#/course/adaptive-learning-prototype-design): design adaptive systems whose learner models need the same safeguards.
- [Learning Event Data Models](#/course/learning-event-data-models): revisit xAPI and Caliper events with minimisation in mind.
- [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals): deepen the security controls behind integrity and confidentiality.
- [Databases and SQL](#/course/databases-sql): strengthen the SQL behind views, thresholds and retention jobs.`,
          keyTerms: [
            {
              term: "Privacy by design",
              definition: "Building protections into a system from the start, so privacy does not depend on later fixes or user effort.",
            },
            {
              term: "Defence in depth",
              definition: "Layering several independent controls so that one failure does not expose learners.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Your privacy-aware analytics plan",
            prompt: "Pick one analytics feature you have built, used or seen in an educational setting. Using the course's tools, write a one-page plan to make it privacy-aware: its purpose and decision, the fields it truly needs, the main harms, two scored DPIA risks, the de-identification or aggregation technique you would use, the access roles and retention period, and the one sentence you would put in a learner-facing notice.",
            guidance: `A strong plan:

- States a specific purpose, the decision it informs and who makes it.
- Lists the minimum fields and drops any without a purpose.
- Names the most plausible harms from the six categories.
- Scores two risks with likelihood × severity before and after named measures.
- Chooses an appropriate technique (pseudonymisation, k-anonymity, suppression or differential privacy) and explains why it fits.
- Specifies roles under least privilege and a justified retention period.
- Writes a notice sentence that a learner could understand on first reading.`,
          },
          check: [
            {
              type: "multi",
              prompt: "Which statements summarise the course's approach correctly? Select all that apply.",
              options: [
                "Differential privacy protects a dataset once noise has been added to it",
                "Consent is usually the strongest lawful basis for compulsory analytics",
                "An opt-out serves the right to object, but it is not the same as consent",
                "Purpose comes first and drives minimisation, access, retention and transparency",
              ],
              answers: [2, 3],
              feedback: [
                "Differential privacy is a property of the mechanism that produces releases, and its guarantee depends on the unit of privacy, ε and budget accounting. It is not a state a dataset reaches.",
                "The course argues the opposite: where learners depend on the institution, consent is often not freely given, so another basis is usually more appropriate.",
                "Correct: offering an opt-out is good practice, but it does not make processing consent-based.",
                "Correct: every control in the course depends on a declared purpose.",
              ],
              explain: "Purpose drives everything; consent is often a weak basis where learners depend on the institution; an opt-out is not consent; DP is a property of a release mechanism and depends on its parameters.",
            },
          ],
          takeaways: [
            "Privacy-aware analytics is a chain of decisions from purpose to presentation.",
            "Every technique has limits, so layer controls and document your choices.",
            "Use the checklist and self-test prompts to find and close gaps.",
            "Build on this course with pilots, adaptive systems, data models and security.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which notice sentence best meets Article 12's call for clear and plain language?",
            options: [
              "Data may be processed for purposes connected with the provision of educational services",
              "Your tutor sees if you submit on time, so they can offer help if you fall behind",
              "Personal data is processed in accordance with applicable legislation",
              "We use your data to improve learning",
            ],
            answer: 1,
            feedback: [
              "Vague and legalistic: the learner cannot tell what happens.",
              "Correct: it says what is seen, by whom and why, in plain words.",
              "States compliance without saying anything about the processing.",
              "Too general to inform anyone.",
            ],
            explain: "Plain-language notices name the data, the audience and the purpose specifically.",
          },
          {
            type: "multi",
            prompt: "Which are features of a meaningful contest route for an at-risk flag? Select all that apply.",
            options: [
              "Successful challenges feed into reviewing the rule or model",
              "A named role reviews the request within a stated time",
              "The learner is shown the flag once the review has finished",
              "Learners must first get their tutor's permission to complain",
              "An automatic reply confirms the flag once the system rechecks it",
            ],
            answers: [0, 1],
            feedback: [
              "Correct: patterns of errors should improve the system.",
              "Correct: accountability needs an owner and a timescale.",
              "Learners need to see the flag and the signals behind it before the review, because you cannot contest what you cannot see.",
              "A gatekeeper discourages challenges, especially when the tutor is involved.",
              "Re-running the same system is not a review. A contest route needs a human who can overturn the flag.",
            ],
            explain: "Contestability needs visibility, an accessible route, timely human review and a feedback loop.",
          },
          {
            type: "scenario",
            scenario: "A model is 85% accurate for both full-time and part-time learners. Its false positive rate is 0.08 for full-time and 0.24 for part-time learners.",
            prompt: "What should the ethics review conclude?",
            options: [
              "Launch, then monitor the false positive gap and review it after a year",
              "Wrong flags matter little here, because the interventions are supportive",
              "Part-time learners get three times the wrong flags; investigate features first",
              "The model is fair because accuracy is equal",
            ],
            answer: 2,
            feedback: [
              "A known disparity should be addressed before launch, not after a year of harm.",
              "Wrong flags bring stigma and changed expectations even when the intervention is supportive.",
              "Correct: equal accuracy hides unequal error types, and proxy features such as time-of-day are a likely cause. Investigate before any launch.",
              "Equal accuracy does not imply equal treatment.",
            ],
            explain: "Audit error types by group. A large false positive disparity is a reason to fix the model before use.",
          },
          {
            type: "fill",
            prompt: "A feature such as evening study time that correlates with a protected characteristic and reintroduces bias is called a ____ variable.",
            accept: ["proxy"],
            explain: "Proxy variables can reintroduce bias even when protected characteristics are excluded from the model.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the false positive rate: of the learners who did NOT need support, the share who were flagged.",
            code: `const neg = rows.filter((r) => !r.neededSupport);
const fpr = neg.filter((r) => ____).length / neg.length;`,
            accept: ["r.flagged", "r.flagged === true", "r.flagged == true"],
            explain: "Among learners who did not need support, the flagged ones are the false positives.",
          },
          {
            type: "order",
            prompt: "Order the steps for designing a privacy-aware dashboard panel.",
            items: [
              "Write the question, the decision it informs and who makes it",
              "Choose the minimum data and the aggregation level",
              "Apply suppression, uncertainty labels and accessibility rules",
              "Review the panel against the DPIA and test it with synthetic data",
            ],
            explain: "Start from the question and who it serves, minimise data, apply protective presentation rules, then review and test.",
          },
          {
            type: "short",
            prompt: "Describe what makes a human-in-the-loop safeguard meaningful for an at-risk model, rather than a rubber stamp.",
            modelAnswer: "The reviewer must have the time, context and authority to disagree with the model, and know its limitations and error rates. Outputs should be restricted to supportive actions, and reviewers should see the signals behind each flag. Overrides should be recorded and fed into monitoring, and learners should be able to contest the outcome. A reviewer who approves every flag without information or authority provides no real safeguard.",
            keyPoints: [
              "Reviewer has time, context and authority to disagree",
              "Reviewer knows the model's error rates and limitations",
              "Actions limited to support, with overrides recorded and monitored",
              "Learners can contest outcomes",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Privacy-aware analytics dashboard for a fictional course",
    brief: `Larkspur College (fictional) runs **STAT-110 Introductory Statistics Online**, a 12-week course with about 240 learners a year, spread across 12 tutorial groups. Some learners are 16 or 17, enrolled early through a partnership with local schools; most are adults, and many study part-time. The course team wants an analytics dashboard with three audiences: the **course team** (which topics and materials are causing difficulty), **personal tutors** (which of their own tutees may need a check-in) and **learners** (their own progress).

Your job is to design that dashboard so it is useful *and* privacy-aware, and to build and test the data pipeline behind it. Work only with **synthetic data** that you generate, with ids such as \`learner-0042\`. Never use real learner data, and do not design invasive monitoring such as keystroke logging, webcam analysis or covert tracking.

Deliver a single repository or folder containing:

1. \`purpose-and-data-map.md\`: purpose statement, purpose register, data dictionary with classifications, and a data-flow diagram stored as JSON.
2. \`dpia.md\`: a DPIA with description, necessity and proportionality, a scored risk register (inherent and residual) and sign-off notes.
3. \`event-schema.json\`: the minimised event schema used by the ingestion allowlist.
4. \`pipeline/\`: JavaScript (or Python) code that minimises events, pseudonymises learner ids with a keyed hash (HMAC with a key loaded from configuration, never hard-coded), aggregates, and applies k-threshold suppression with complementary suppression, **with automated tests**. Optionally, a differential privacy layer with a privacy budget.
5. \`governance.md\`: an access-control matrix by role, an audit-logging specification, a retention schedule and an incident response outline.
6. \`dashboard-spec.md\`: a wireframe (image or ASCII) and a panel-by-panel specification, plus learner-facing transparency text.
7. \`ethics-review.md\`: a bias and ethics review of any at-risk signal, including a group-level error audit on synthetic data and the human-in-the-loop design.

This is a design and engineering exercise, not legal advice. Where a legal question arises, write down the question you would ask your data protection officer or counsel.`,
    requirements: [
      "The purpose register lists at least three purposes, each with a decision, an audience and its fields, and an automated check reports any collected field with no declared purpose",
      "The data dictionary classifies every field as a direct identifier, quasi-identifier, special category or sensitive, inferred, or other, and no direct identifier reaches the analytics store",
      "The DPIA covers all four Article 35(7) elements and scores at least six risks before and after mitigation, with every residual high risk escalated or designed out",
      "The ingestion step drops non-allowlisted fields and rejects unregistered event types, with tests proving both",
      "Learner ids are pseudonymised with a keyed hash whose key is loaded from configuration, and a test shows that a dictionary attack without the key re-identifies nobody",
      "Every aggregate output applies a documented k threshold to the count of contributing learners, plus complementary suppression wherever a total is shown, with tests on synthetic tables containing small cells",
      "The access-control matrix grants each role only the data its purpose needs, and the audit-logging specification records actor, action, resource, time and purpose without copying record contents",
      "The retention schedule gives each record type a period, reason and end-of-life action, and an implemented retention filter handles legal holds and unscheduled types",
      "The dashboard specification aggregates by default, contains no ranking of individual learners, labels suppression and uncertainty accessibly, and includes a layered learner-facing notice",
      "The ethics review reports flag rate, false positive rate and false negative rate by group on synthetic data and describes a meaningful human-in-the-loop and contest process",
    ],
    milestones: [
      {
        id: "purpose-and-map",
        title: "Purpose statement and data map",
        description: "Write the purpose statement and purpose register, classify every field in a data dictionary, draw the data-flow diagram as JSON and implement the unjustified-field check.",
        checks: [
          "Each purpose names a decision, an audience and its fields",
          "The unjustified-field check fails when you add a field with no purpose",
          "The data-flow diagram marks every trust boundary and every personal-data flow to another organisation has an agreement or is removed",
        ],
      },
      {
        id: "impact-assessment",
        title: "DPIA",
        description: "Complete the DPIA using your data map, including a necessity test that compares any predictive signal with a simpler rule.",
        checks: [
          "All four Article 35(7) elements are present",
          "At least six risks are written as source, event and impact, and scored before and after measures",
          "No residual risk is high without a recorded escalation decision",
        ],
      },
      {
        id: "pipeline",
        title: "Minimisation, pseudonymisation and aggregation pipeline",
        description: "Build and test the pipeline: allowlist ingestion, keyed pseudonymisation, aggregation with k-threshold and complementary suppression, and optionally a Laplace noise layer with a privacy budget.",
        checks: [
          "All pipeline tests pass on freshly generated synthetic data",
          "No suppressed value appears in any output file or API response",
          "If the DP layer is included, a test confirms the budget refuses an over-spend and released values are cached rather than recomputed",
        ],
      },
      {
        id: "governance",
        title: "Access, logging, retention and incidents",
        description: "Write the access-control matrix, audit-log specification, retention schedule and incident outline, and implement the retention filter.",
        checks: [
          "A tutor role cannot access learners outside their tutor group in the matrix or the pipeline's access function",
          "The retention filter's tests cover expiry, the exact limit, legal holds and unscheduled types",
          "The incident outline states who is notified, by whom and within what time",
        ],
      },
      {
        id: "dashboard-and-ethics",
        title: "Dashboard specification, transparency and ethics review",
        description: "Produce the wireframe, panel specification, learner-facing notice and the ethics review with a group-level bias audit.",
        checks: [
          "Every panel lists its question, decision, audience, data and suppression rule",
          "The learner-facing notice answers what, why, who sees it, how long and what learners can do, in plain language",
          "The bias audit reports error rates by group with group sizes, and states what was changed in response",
        ],
      },
    ],
    testCases: [
      {
        name: "Unjustified field is flagged",
        steps: "Add a `deviceModel` field to the collected fields without adding it to any purpose, then run the purpose check.",
        expected: "The check fails and names deviceModel as a field with no declared purpose.",
      },
      {
        name: "Small groups and complements are suppressed",
        steps: "Run the aggregation on a synthetic course where one tutorial group has 3 learners and a course total is displayed, with k = 5.",
        expected: "The small group is shown as suppressed, at least one further group is suppressed so the value cannot be derived from the total, and no suppressed number appears in the output.",
      },
      {
        name: "Dictionary attack fails without the key",
        steps: "Pseudonymise 50 synthetic emails, then hash the same 50 emails with an unkeyed hash and with a wrong key, and look for matches.",
        expected: "Zero pseudonyms are matched in both cases; using the correct key reproduces all 50.",
      },
      {
        name: "Retention removes expired data but respects holds",
        steps: "Run the retention filter on records older and younger than their periods, one record under legal hold and one record of an unscheduled type.",
        expected: "Expired records are removed, younger ones kept, the held record kept and the unscheduled record sent to review.",
      },
      {
        name: "Tutor access is limited to own tutees",
        steps: "Request flag data for a learner outside the requesting tutor's group through the pipeline's access function.",
        expected: "The request is denied and an audit-log entry records the denied attempt without the flag's contents.",
      },
    ],
    rubric: [
      {
        criterion: "Purpose and minimisation",
        levels: {
          excellent: "Purposes are specific and decision-based, every field is justified and classified, unjustified fields are blocked automatically, and the data map matches the pipeline exactly.",
          proficient: "Purposes and data map are sound with minor gaps, such as one vaguely worded purpose or a missing classification.",
          developing: "Purposes are broad enough to justify anything, or fields are collected with no purpose and no automated check.",
        },
      },
      {
        criterion: "DPIA quality",
        levels: {
          excellent: "The DPIA describes the processing precisely, tests necessity against less intrusive alternatives, scores well-formed risks before and after specific measures, and visibly changed the design.",
          proficient: "All required elements are present and risks are scored, but some measures are generic or the necessity test is thin.",
          developing: "The DPIA is a formality: vague risks, unexplained scores, or written after the design without affecting it.",
        },
      },
      {
        criterion: "De-identification and aggregation code",
        levels: {
          excellent: "Keyed pseudonymisation with a protected key, correct k-threshold and complementary suppression on the right population, and thorough tests including edge cases such as zeros and NULLs.",
          proficient: "Pseudonymisation and suppression work and are tested, with a gap such as missing complementary suppression in one output.",
          developing: "Plain hashes, hard-coded keys, suppression only in the interface, or no tests.",
        },
      },
      {
        criterion: "Governance controls",
        levels: {
          excellent: "Roles follow least privilege and separation of duties, audit logging is specific and minimal, retention is implemented and tested, and incident steps are concrete.",
          proficient: "Controls are sensible and mostly specified, with one area left general.",
          developing: "Broad access for convenience, logs that copy data, or no working retention.",
        },
      },
      {
        criterion: "Dashboard design and transparency",
        levels: {
          excellent: "Every panel starts from a question, aggregates by default, avoids rankings, communicates uncertainty and suppression accessibly, and the layered notice is clear to a 16-year-old.",
          proficient: "The design is privacy-aware with minor issues, such as an unexplained metric or a notice with some jargon.",
          developing: "Individual rankings, unlabelled suppression, colour-only encoding or a legalistic notice.",
        },
      },
      {
        criterion: "Ethics review and bias audit",
        levels: {
          excellent: "Error rates are compared by group with sizes reported, likely proxies are investigated, trade-offs are explained, and human review and contest routes are meaningful.",
          proficient: "A group audit is present and reasonable but trade-offs or human-review design are thinly argued.",
          developing: "Only overall accuracy is reported, or the review relies on removing protected attributes as proof of fairness.",
        },
      },
    ],
    estimatedMinutes: 1200,
    stretch: [
      "Add a differential privacy layer to the course-team panels with a documented ε per release, a term budget and cached releases, and compare utility with plain suppression",
      "Simulate a differencing attack on your own dashboard filters and redesign the filter options to prevent it",
      "Write a vendor assessment for a fictional dashboard provider using the nine questions from Module 8",
      "Run a tabletop incident exercise with a peer and update your incident outline from what you learn",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A course team asks which lecture videos learners abandon early so they can re-edit them. An engineer proposes per-learner viewing histories visible to all tutors.",
        prompt: "What is the most proportionate design?",
        options: [
          "Automatic daily emails prompting learners who stop videos early to return",
          "A leaderboard of learners by minutes watched",
          "Per-learner viewing histories, visible to each learner's own tutor",
          "Aggregated per-video completion rates, with small groups suppressed",
        ],
        answer: 3,
        feedback: [
          "This is prescriptive action on individuals that the purpose does not require.",
          "Rankings answer no course-improvement question and expose individuals.",
          "Limiting who sees them helps, but individual histories still exceed what a re-editing question needs.",
          "Correct: a descriptive aggregate for the course team answers the course-improvement question.",
        ],
        explain: "Choose the least intrusive analysis that answers the actual question; here, aggregated descriptive statistics.",
      },
      {
        type: "multi",
        prompt: "Which of these risks do security controls such as encryption and access logging mainly address? Select all that apply.",
        options: [
          "A stolen laptop holding an unencrypted export",
          "An attacker reading the warehouse with a leaked password",
          "Learners posting less because they feel watched",
          "Attendance data later reused for discipline",
          "A model that wrongly flags one group more often",
        ],
        answers: [0, 1],
        feedback: [
          "Correct: this is a breach, and encryption at rest and access controls reduce it.",
          "Correct: this is unauthorised access, which access control, monitoring and logging address.",
          "A chilling effect comes from authorised, intended measurement, so security controls do not remove it.",
          "Function creep happens inside the institution through authorised use; it needs purpose limits and governance.",
          "Bias arises from normal use of the model; it needs fairness audits, not security controls.",
        ],
        explain: "Only breaches are mainly a security problem. Chilling effects, function creep and biased profiling come from authorised, intended use, so they need design and governance controls.",
      },
      {
        type: "single",
        prompt: "Which GDPR article requires data protection by design and by default?",
        options: ["Article 25", "Article 33", "Article 9", "Article 5"],
        answer: 0,
        feedback: [
          "Correct: Article 25 sets the by-design and by-default duty.",
          "Article 33 concerns breach notification to the supervisory authority.",
          "Article 9 concerns special category data.",
          "Article 5 lists the principles that Article 25 asks you to implement.",
        ],
        explain: "Article 25(1) covers by design and Article 25(2) by default, including amount, extent, storage period and accessibility.",
      },
      {
        type: "scenario",
        scenario: "A vendor provides a reading app to a primary school whose district consented on parents' behalf for classroom use. The vendor wants to use pupils' activity to target ads for its paid tutoring at families.",
        prompt: "According to the FTC's COPPA guidance on schools, what is the position?",
        options: [
          "The school's consent covers any use the vendor lists in its terms",
          "School consent covers only the educational context, not the operator's commercial use",
          "COPPA does not apply because a school is involved",
          "It is allowed if the ads are age-appropriate",
        ],
        answer: 1,
        feedback: [
          "Listing a use in terms does not bring it within the school's authority.",
          "Correct: commercial uses need parental consent, which the school cannot give.",
          "COPPA still applies to the operator; the school's role concerns consent.",
          "Advertising is a commercial purpose regardless of content.",
        ],
        explain: "Under the FTC's guidance, a school can consent only for the school's educational use and benefit.",
      },
      {
        type: "single",
        prompt: "A 16-year-old takes a dual-enrolment course at a community college while still attending high school. Under FERPA, who generally holds the rights over the college's records of that course?",
        options: [
          "Her parents, because she is still under 18",
          "The college, because it maintains the records",
          "The student, as she is attending a postsecondary institution",
          "Her parents, because she is also still enrolled at her high school",
        ],
        answer: 2,
        feedback: [
          "Age is not the only trigger: rights transfer at 18 or on attending a postsecondary institution at any age.",
          "The institution maintains the records, but the FERPA rights belong to the parent or eligible student.",
          "Correct: attending a postsecondary institution makes her an eligible student for those records, whatever her age.",
          "Her high school enrolment does not change who holds rights over the college's records; attending the college makes her an eligible student for them.",
        ],
        explain: "A student becomes an eligible student at 18 or on attending a postsecondary institution at any age. Check how your institution handles dual enrolment with its FERPA lead.",
      },
      {
        type: "fill",
        prompt: "An organisation that processes personal data only on a controller's documented instructions is called a ____.",
        accept: ["processor", "data processor"],
        explain: "Processors act on behalf of controllers under an Article 28 contract.",
      },
      {
        type: "debug",
        language: "javascript",
        prompt: "A group may be shown when it has at least k learners, but a group of exactly k is being hidden. Click the faulty line.",
        code: `function visibleGroups(groups, k) {
  return groups
    .filter((g) => g.learners > k)
    .map((g) => g.name);
}`,
        answerLine: 3,
        fix: "    .filter((g) => g.learners >= k)",
        explain: "The policy suppresses groups smaller than k, so a group of exactly k may be shown. `>` is one too strict; `>=` matches the rule.",
      },
      {
        type: "order",
        prompt: "Order these DPIA activities.",
        items: [
          "Describe the processing and its purposes",
          "Assess necessity and proportionality",
          "Identify and score risks to individuals",
          "Plan measures and re-score residual risk",
          "Sign off, integrate into the plan and keep under review",
        ],
        explain: "Description comes first, then necessity, risks, measures and residual scoring, then sign-off and ongoing review.",
      },
      {
        type: "single",
        prompt: "Why does keyed hashing (HMAC) protect pseudonyms where a plain SHA-256 hash of an email does not?",
        options: [
          "HMAC encrypts the email, so the key holder can read it back",
          "SHA-256 has known collisions that let attackers reverse it",
          "HMAC adds a random salt to each email, so equal emails produce different outputs",
          "Without the key, an attacker cannot hash guessed emails to match",
        ],
        answer: 3,
        feedback: [
          "HMAC is not encryption and cannot be decrypted.",
          "SHA-256 has no known practical collisions and cannot be reversed; the issue is guessable inputs.",
          "HMAC is deterministic: the same email and key always give the same pseudonym, which is what makes joins possible.",
          "Correct: the dictionary attack needs the ability to hash guesses, which the secret key prevents.",
        ],
        explain: "Keyed hashing defeats dictionary attacks as long as the key stays secret.",
      },
      {
        type: "scenario",
        scenario: "A college releases a table of support uptake that is 3-anonymous on programme and age band. In the class for Nursing learners aged 40 and over, all three learners receive mental-health support.",
        prompt: "Which change most directly addresses this weakness?",
        options: [
          "Require at least two distinct support values in every class",
          "Raise k from 3 to 5 and change nothing else",
          "Encrypt the released file before publishing it",
          "Replace programme names with codes in the released table",
        ],
        answer: 0,
        feedback: [
          "Correct: this is l-diversity. Requiring variety in the sensitive value stops a class from revealing it for everyone in it.",
          "A larger class can still share one sensitive value, so raising k does not guarantee protection against homogeneity.",
          "Encryption protects the file in storage and transit, not what its intended readers can infer from it.",
          "Codes hide labels, not the pattern: anyone who knows a learner's programme and age band still learns their support status.",
        ],
        explain: "k-anonymity prevents singling out a row, not learning a value shared by a whole class. l-diversity, which requires variety in sensitive values within each class, addresses homogeneity.",
      },
      {
        type: "fill",
        prompt: "Recovering one learner's value by subtracting two overlapping published totals is called a ____ attack.",
        accept: ["differencing", "difference"],
        explain: "In a differencing attack, two totals that each look safe are subtracted to isolate a small group or one person.",
      },
      {
        type: "single",
        prompt: "A count of events is published where each learner's contribution is capped at 3 events. Using b = sensitivity / ε, what Laplace scale does it need at ε = 0.5?",
        options: [
          "2",
          "6",
          "1.5",
          "0.17",
        ],
        answer: 1,
        feedback: [
          "That is 1 / 0.5, which assumes sensitivity 1. With a cap of 3, one learner can change the count by up to 3.",
          "Correct: the cap makes the sensitivity 3, so b = 3 / 0.5 = 6.",
          "That multiplies the cap by ε instead of dividing by it.",
          "That divides ε by the sensitivity, which inverts the formula.",
        ],
        explain: "Capping each learner's contribution bounds the sensitivity at the cap. Here b = 3 / 0.5 = 6.",
      },
      {
        type: "multi",
        prompt: "Which belong in an analytics retention and deletion plan? Select all that apply.",
        options: [
          "A period, reason and end-of-life action for each record type",
          "Legal holds as documented exceptions",
          "Deletion that reaches derived data, backups and vendor copies",
          "Keeping unscheduled record types indefinitely by default",
          "Immediate deletion when a learner leaves, even if a legal hold applies",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Correct: this is the core of a retention schedule.",
          "Correct: holds pause deletion for specific records only.",
          "Correct: deletion must follow the data wherever it went.",
          "Unscheduled types should be flagged for review, not kept by default.",
          "A legal hold pauses deletion for the records it covers; deleting them anyway can breach the hold.",
        ],
        explain: "Retention needs a schedule, full-reach deletion, documented holds and review of unclassified data.",
      },
      {
        type: "scenario",
        scenario: "An at-risk model has the same false positive rate for learners with and without a declared disability, but it misses 40% of struggling disabled learners and 15% of other struggling learners.",
        prompt: "What should happen before launch?",
        options: [
          "Launch, because the false positive rates are equal across both groups",
          "Find out why disabled learners are missed, and fix it first",
          "Launch, because missed learners are not flagged, so they come to no harm",
          "Remove disability from the model's inputs, then launch without more checks",
        ],
        answer: 1,
        feedback: [
          "Equal false positive rates can hide unequal false negative rates; this model fails one group far more often.",
          "Correct: missed learners lose support they need, and the gap falls on disabled learners. Investigate proxies and data quality, address the gap and record the trade-offs before use.",
          "Being missed is a harm: those learners do not get the support the system exists to offer.",
          "Dropping the attribute does not remove proxies for it, and it makes the gap harder to audit. Re-audit after any change.",
        ],
        explain: "Audit both error types by group. A large false negative gap means one group is denied support, so fix it before deployment. Using disability data for the audit itself needs an Article 9(2) condition.",
      },
      {
        type: "short",
        prompt: "Summarise, in four or five sentences, how you would make an early-warning dashboard privacy-aware from purpose to presentation.",
        modelAnswer: "Start with a specific purpose, such as helping tutors offer support, and map only the fields that purpose needs, removing anything without a purpose. Run a DPIA that tests a simple transparent rule before any model, and score risks such as unequal error and stigma before and after measures. Pseudonymise learner ids with a keyed hash, show flags only to each learner's own tutor under least privilege, log access and delete flags at the end of the year. Aggregate course-team views with small-cell and complementary suppression, avoid rankings, and give learners a plain notice, a view of their own signals and a route to contest. Audit error rates by group each term and keep a meaningful human in the loop.",
        keyPoints: [
          "Specific purpose and minimised fields",
          "DPIA with necessity test and scored risks",
          "Pseudonymisation, least-privilege access, audit logging and retention",
          "Aggregation with suppression and no rankings",
          "Transparency, contestability and group bias audits with human review",
        ],
      },
    ],
  },
};
