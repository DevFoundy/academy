# Teaching & Facilitation track — curriculum blueprint

School 16, Education & Learning Design (`school: "education"`), track **Teaching & Facilitation**, DFA-0771 to DFA-0780.
Audience: educators, peer mentors, workshop leaders and technical instructors.

This blueprint is the single source of truth for what each course covers, so that ten courses written in parallel do not overlap or leave gaps. The production checklist lives next to it in `teaching-facilitation.md`.

## Course map

| Code | Slug | Level | Modules × lessons | Prerequisites (course ids) |
|---|---|---|---|---|
| DFA-0771 | `explaining-concepts-with-examples` | beginner (Foundation) | 4 × 3 | none |
| DFA-0772 | `asking-better-teaching-questions` | beginner (Foundation) | 4 × 3 | none |
| DFA-0773 | `running-a-beginner-workshop` | beginner (Foundation) | 4 × 3 | `explaining-concepts-with-examples` |
| DFA-0774 | `peer-instruction-techniques` | intermediate (Builder) | 6 × 3 | `asking-better-teaching-questions` |
| DFA-0775 | `supporting-struggling-learners` | intermediate (Builder) | 6 × 3 | `explaining-concepts-with-examples` |
| DFA-0776 | `online-classroom-facilitation` | intermediate (Builder) | 6 × 3 | `running-a-beginner-workshop` |
| DFA-0777 | `inclusive-group-learning` | intermediate (Builder) | 6 × 3 | `running-a-beginner-workshop` |
| DFA-0778 | `mentor-feedback-calibration` | advanced | 8 × 3 | `supporting-struggling-learners` |
| DFA-0779 | `facilitator-training-program-design` | advanced | 8 × 3 | `running-a-beginner-workshop`, `inclusive-group-learning` |
| DFA-0780 | `lead-a-project-based-learning-session` | advanced | 8 × 3 | `running-a-beginner-workshop`, `peer-instruction-techniques` |

Durations are never written by hand: the Academy computes them from content (`src/core/schema.js`). The only authored number is `project.estimatedMinutes`, which each brief justifies with a time breakdown.

## Coverage map (track requirement → where it is taught)

| Track requirement | Primary home | Reinforced in |
|---|---|---|
| Explaining complex concepts clearly | 0771 M1–M2 | 0773 M2, 0779 M3 |
| Worked examples and scaffolding | 0771 M3 | 0775 M3, 0780 M5 |
| Effective questioning | 0772 M1–M2, M4 | 0774 M2, 0780 M5 |
| Socratic questioning | 0772 M3 | 0777 M5 (dialogue about harm), 0780 M5 |
| Workshop planning | 0773 M1 | 0776 M2, 0779 M2, 0780 M3 |
| Peer instruction | 0774 | 0776 M4 (online), 0780 M6 (critique) |
| Differentiated teaching | 0775 M3 | 0773 M3 (mixed pace), 0777 M2 |
| Supporting learners with different needs | 0775 M5 | 0776 M2 (accessibility online), 0777 M2–M3 |
| Online classroom engagement | 0776 | 0774 M6 |
| Inclusive learning environments | 0777 | 0773 M2, 0779 M5 |
| Constructive feedback | 0778 M1–M2, M6 | 0773 M4 (light), 0779 M4, 0780 M6 |
| Mentor training | 0778 M5, M8; 0779 | — |
| Project-based learning | 0780 | — |
| Professional boundaries | 0775 M6, 0778 M7 | 0773 M3, 0779 M5 |
| Learner safeguarding | 0773 M3 (basics), 0775 M6, 0776 M6 (online) | 0778 M7, 0779 M5 |
| Inclusive communication | 0777 M3 | 0773 M2, 0776 M3 |
| Scenarios with multiple responses and consequences | every module (scenario questions with consequence feedback on every option) | — |
| Workshop planning exercises | 0773, 0776, 0779, 0780 | — |
| Facilitation simulations | 0774 M5, 0776 M4, 0777 M5, 0780 M5 (chained scenario sets + reflect) | — |
| Reflection activities | every course (`reflect` exercises) | — |
| Assessment rubrics | every capstone; 0778 M3 and 0780 M6 teach rubric design | — |

How track activities map onto the existing Academy interaction types (no new components):

- **Realistic scenarios with several possible responses**: `scenario` questions whose `feedback` entry for *every* option describes what would happen next and why.
- **Facilitation simulations**: a sequence of 2–3 chained `scenario` questions in one lesson check or module assessment that follow one session as it unfolds, plus a `reflect` exercise.
- **Workshop planning exercises**: `order` (sequence a session), `classify` (sort activities or decisions), `reflect` (draft a plan section), and capstone milestones.
- **Rubrics**: in-lesson pipe tables plus `project.rubric`.

## Course outlines

### DFA-0771 Explaining Concepts with Examples (Foundation)

1. **How explanations work**: what makes an explanation land (prior knowledge, the curse of knowledge); finding the core of a concept (essential vs incidental features); cognitive load in explanations (intrinsic vs extraneous load, chunking, split attention).
2. **Examples, non-examples and analogies**: choosing examples that vary the right features (examples, non-examples, near misses); analogies and where they break; moving from concrete to abstract (concreteness fading).
3. **Worked examples and scaffolding**: why worked examples help novices (and the expertise reversal effect); fading and completion problems; modelling expert thinking aloud.
4. **Checking and repairing understanding**: asking learners to explain back; diagnosing and repairing misconceptions in your own explanations; course summary, revision and next steps.

Capstone: an explanation pack for one concept from your field, delivered to a real learner and revised from explain-back evidence.

### DFA-0772 Asking Better Teaching Questions (Foundation)

1. **What questions are for**: purposes (diagnose, deepen, retrieve, manage); open vs closed and cognitive demand (revised Bloom's taxonomy as a tool, not a ladder); habits that backfire ("Any questions?", guess-what-I'm-thinking, the initiate–respond–evaluate loop).
2. **Techniques that include everyone**: wait time and think time; hands-down, cold call with care, all-response methods; hinge questions and diagnostic multiple choice built from misconceptions.
3. **Socratic questioning**: what it is and is not; question families (clarifying, assumptions, evidence, viewpoints, implications); running a respectful Socratic dialogue.
4. **Responding and planning**: responding to wrong and partial answers; planning question sequences; course summary, revision and next steps.

Capstone: a questioning plan for a 30–45 minute session, delivered and analysed from a question log.

### DFA-0773 Running a Beginner Workshop (Foundation)

1. **Planning the workshop**: audience and one clear outcome; designing the session arc (short explanation, long practice); logistics, setup and accessibility checklist.
2. **Opening and teaching**: opening with expectations, a code of conduct and inclusive language; live demonstration and participatory live coding; running hands-on practice (helpers, stuck signals, circulating).
3. **Handling the room safely**: mixed pace (early finishers and people falling behind); difficult moments (dominant participant, technical failure, off-topic); conduct, boundaries and safeguarding basics (when to escalate, working with minors or vulnerable adults).
4. **Closing and improving**: closing with recap and next steps; collecting feedback and evaluating; course summary, revision and next steps.

Capstone: plan, run (or rehearse with at least three people) and evaluate a 90–120 minute beginner workshop.

### DFA-0774 Peer Instruction Techniques (Builder)

1. Why peer learning works and when it fails. 2. The Peer Instruction cycle (question, vote, discuss, revote, explain; reading vote distributions). 3. Writing ConcepTests from misconceptions. 4. Structured peer formats (think-pair-share, jigsaw, peer review, pair programming roles). 5. Facilitating peer discussion (grouping, listening in, status and equity; facilitation simulation). 6. Accountability, scaling (large and online groups), summary and next steps.

Capstone: design and run a peer instruction sequence of at least four ConcepTests and analyse the vote data.

### DFA-0775 Supporting Struggling Learners (Builder)

1. Understanding struggle (productive vs unproductive; causes; avoiding labels). 2. Diagnosing difficulty (noticing signals, diagnostic conversations, error analysis). 3. Scaffolding and differentiation (scaffolds that fade, one goal with several routes, high expectations; the learning-styles myth). 4. Motivation and self-regulation (attributions, metacognitive strategies, study planning). 5. Learners with different needs (accessibility and adjustments, neurodivergent learners, language learners, handling disclosures and confidentiality). 6. Boundaries, wellbeing and safeguarding (limits of your role, signposting, raising a concern), summary and next steps.

Capstone: a support case study with diagnosis, plan, interventions, progress evidence and a boundaries and referral plan.

### DFA-0776 Online Classroom Facilitation (Builder)

1. What changes online (synchronous, asynchronous, hybrid; presence; fatigue and load). 2. Preparing (platform, co-host and producer roles, tech checks, accessibility, run sheet). 3. Engagement techniques (chat, polls, annotation, cameras-optional norms, inclusive communication online). 4. Discussion and breakout rooms (facilitation simulation). 5. Asynchronous and hybrid learning (forums, async video, hybrid equity). 6. Safety, privacy and troubleshooting (recording consent, disruption, online safeguarding, failure playbook), summary and next steps.

Capstone: design, facilitate and evaluate a 60-minute live online session with an asynchronous follow-up.

### DFA-0777 Inclusive Group Learning (Builder)

1. What inclusion means (belonging, equity and equality, assumptions). 2. Universal Design for Learning in practice. 3. Inclusive communication (plain language, names and pronouns, accessible materials, language learners). 4. Group dynamics and equitable participation (structures, roles, status, group formation). 5. Responding to exclusion and harm (community agreements, harmful remarks, repair; facilitation simulation). 6. Auditing and improving your practice (learner voice, bias in assessment), summary and next steps.

Capstone: an inclusion audit of an existing session, a redesign, a facilitated run and learner-voice evidence.

### DFA-0778 Mentor Feedback Calibration (Advanced)

1. What feedback is for (feedback vs grading vs praise; task, process and self-regulation levels). 2. Constructive feedback craft (specific, criteria-referenced, actionable; feedforward; hard messages). 3. Criteria, rubrics and anchor examples. 4. Why mentors disagree (severity, leniency, halo, central tendency, drift, bias). 5. Running calibration sessions and measuring agreement (exact and adjacent agreement; Cohen's kappa conceptually). 6. Feedback conversations and learner feedback literacy. 7. Boundaries and ethics in mentoring (power, confidentiality, dual relationships, safeguarding, mentor wellbeing). 8. Running calibration as an ongoing programme, summary and next steps.

Capstone: run a calibration exercise with at least three mentors on at least six work samples and report agreement before and after.

### DFA-0779 Facilitator Training Program Design (Advanced)

1. Needs analysis and a facilitator competency framework. 2. Outcomes and programme structure (backward design). 3. Teaching facilitation skills (modelling, microteaching, deliberate practice). 4. Observation and coaching feedback for trainee facilitators. 5. Training for safety, boundaries and inclusion (codes of conduct, safeguarding, escalation routes). 6. Assessing readiness (observed practice, criteria, sign-off). 7. Ongoing support (co-facilitation, communities of practice, refreshers). 8. Evaluating and improving the programme (Kirkpatrick's four levels, data collection), summary and next steps.

Capstone: a complete facilitator training programme design with one piloted session.

### DFA-0780 Lead a Project Based Learning Session (Advanced)

1. What project-based learning is (and is not; when it fits). 2. Designing the project (driving question, authentic product, learning goals, scope). 3. Planning (milestones, scaffolds, resources, risk assessment). 4. Launching (entry event, need-to-know list, team formation and agreements). 5. Facilitating inquiry (facilitator stance, conferencing, stuck teams; facilitation simulation). 6. Assessment in PBL (checkpoints, critique protocols, rubrics, individual accountability). 7. Public product and reflection. 8. Evaluating the session and iterating, summary and next steps.

Capstone (the track's culminating project): plan, facilitate and evaluate a complete project-based learning session.

## Content rules every course follows

- Teach as misconceptions, never as fact: matching teaching to "learning styles" (for example VARK), the "learning pyramid" or "cone of experience" retention percentages, "people only remember 10% of what they read", fixed short attention spans, and Mehrabian's 7-38-55 rule applied to teaching.
- No invented statistics, effect sizes, studies, quotes or dates. Name a well-known idea (for example the worked-example effect or Peer Instruction) only where it is accurate, and do not attach numbers to it.
- Safeguarding and boundaries are taught as principles plus "follow your organisation's policy and the law where you work". UK-specific sources are labelled as UK-specific. No legal duty is presented as universal.
- Every scenario question gives feedback on every option, describing the consequence of that choice.
- Every course ends with a summary and revision lesson that links to recommended next courses using in-app links, only to courses in this track or already published.
