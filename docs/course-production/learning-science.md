# Learning Science track — course production checklist

Track: **Learning Science** · School F: Education & Learning Design · Codes **DFA-0751 – DFA-0760**
Branch: `courses/learning-science` · Shared infra: `infra/education-school` @ `6bab798`
Owner: Agent 01 (Learning Science). Other School F tracks (DFA-0761 – 0800) belong to other agents; do not edit their files.

Tick an item only after it has actually been done **and** verified. A landing page or metadata alone never completes a course.

## How to resume this work

1. `git fetch origin && git checkout courses/learning-science` (worktree used so far: `../academy-wt-learning-science`).
2. Read this file top to bottom: the first unticked item is the next job.
3. Course outlines are in the appendix below. Lesson-writing rules are in "Authoring conventions".
4. Per course: write `content/courses/<id>.js`, add its id to `content/roster.js` (after the School F header), run `npm run build:catalog`, then `npm run check`, then commit that course alone.
5. Never resolve a conflict in `src/data/catalog.generated.js` by picking a side: re-run `npm run build:catalog`.

## Authoring conventions (all ten courses)

- `school: "education"`, `code: "DFA-07xx"`, `track: "Learning Science"`. Level map: Foundation → `beginner`, Builder → `intermediate`, Advanced → `advanced`.
- Every teaching lesson uses these `##` sections, in this order, plus any topic headings before them:
  - `## Worked example`
  - `## Real-world applications`
  - `## Common misconceptions`
  - `## How strong is the evidence?`, which labels each claim **Established**, **Contested** or **Unsupported** (myth).
- The last lesson of every course is `course-summary-and-revision`. It has the sections `## Course summary`, `## Revision guide` and `## Recommended next courses`.
- Research may be cited by author and year only if it appears in the verified citation list (`docs/course-production/learning-science-references.md`). Specific numbers (effect sizes, percentages, sample sizes) are given only where the figure has been checked against the source; otherwise the wording stays qualitative.
- Links to sibling tracks use catalogue filters (e.g. `#/courses?track=Instructional%20Design`), never `#/course/<id>` for courses on other branches.
- Durations come from the time model in `src/core/schema.js`. The capstone `estimatedMinutes` equals the sum of its milestone estimates, which are written in each milestone description.

## Track summary

| Code | Course id | Level | Status |
|---|---|---|---|
| DFA-0751 | memory-and-retrieval-basics | Foundation | live and verified (~6 h, 12 lessons) |
| DFA-0752 | attention-and-cognitive-load | Foundation | live and verified (~6 h, 12 lessons) |
| DFA-0753 | motivation-and-learner-agency | Foundation | live and verified (~6 h, 12 lessons) |
| DFA-0754 | designing-practice-activities | Builder | live and verified (~10.5 h, 18 lessons) |
| DFA-0755 | feedback-that-improves-learning | Builder | live and verified (~10.5 h, 18 lessons) |
| DFA-0756 | spaced-practice-planning | Builder | live and verified (~11 h, 18 lessons) |
| DFA-0757 | misconception-diagnosis | Builder | live and verified (~11.5 h, 18 lessons) |
| DFA-0758 | learning-transfer-research | Advanced | live and verified (~20 h, 24 lessons) |
| DFA-0759 | evaluating-learning-interventions | Advanced | live and verified (~20 h, 24 lessons) |
| DFA-0760 | design-an-evidence-informed-lesson | Advanced | live and verified (~20.5 h, 24 lessons) |

## Track-level tasks

- [x] Shared infra (education school, DFA codes, tracks, track filter) pushed as `infra/education-school` and agreed with the four other School F agents
- [x] Isolated worktree and branch `courses/learning-science` created from latest `main`
- [x] Verified citation list written (`learning-science-references.md`)
- [x] "Learning Science" pathway added to `src/data/pathways.js` ("Apply the Science of Learning", 10 courses in DFA order; renders at #/paths/learning-science)
- [x] Latest `main` merged in, conflicts resolved without dropping other agents' work (main e4d9890 included; roster keeps the EdTech block; catalogue regenerated, never hand-merged)
- [x] Final branch pushed, PR opened against `main`
- [x] PR merged (only with authorisation and green checks): DevFoundy/academy#5 merged as b9ce1da after the user approved and CI passed
- [x] Production deployment verified; previously published courses still load (Pages build for b9ce1da 'built'; all 14 original courses load)

## Shared infrastructure landed by this track (merged unchanged by all School F tracks)

- `6bab798`: Education & Learning Design school, optional `code`/`track` fields, track filter, duplicate-code guard
- `ccef387`: phone overflow on lesson pages (closed drawers) and the header
- `9940cc6`: phone overflow on course overview pages
- `3dd126c`: phone overflow on the pathways page

## Track totals (computed from content)

10 courses · 60 modules · 180 lessons · ~148,000 words of lesson prose · 864 questions · 70 assessments (60 module, 10 final) · 180 exercises (23 executed code exercises) · ~122 estimated hours

## Live verification (2026-12-05, https://devfoundy.github.io/academy/, viewport 375px)

- The catalogue lists 54 published courses. The Learning Science track filter shows all 10 cards, each with the correct DFA code. The course-page cover shows the code.
- All 258 Learning Science routes render with scrollWidth 375 (lessons, module assessments, capstones and finals for every course).
- On every course, module 1 was failed (0/N with feedback) and then passed (N/N). Lesson and assessment progress survived a full reload for all 10.
- All 14 original courses, home, catalogue, #/paths, #/paths/learning-science, labs, about and an EdTech course page load at 375 with no overflow.

## Answer-length cue removed (2026-12-05)

The release review found that the correct option was the longest one in 88–97% of each course's choice questions. Always picking the longest option would have passed four of the finals.

- **Rewrite:** about 620 questions across all ten courses. Wrong options were made as specific and believable as the correct one, and correct options were tightened. No answer key, option order or explanation changed.
- **Meaning review:** five independent reviewers checked every changed question. That review led to 26 fixes, all made before release.
- **Result:** the correct option now holds each length rank in 10–40% of each course's choice questions. No assessment can be passed by always picking one length rank.
- **Regression test:** `tests/learning-science.test.mjs` enforces this.

## Per-course checklists

### DFA-0751 — Memory and Retrieval Basics (`memory-and-retrieval-basics`)
- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on the live website

QA notes (2026-12-04): all 18 routes render (12 lessons, 4 module assessments, capstone, final) at 375px with no horizontal overflow; the catalogue card shows DFA-0751 and the Track filter works; module 1 assessment fails with 0/5 and per-question feedback, then passes with 5/5 and the result persists; lesson completion, a capstone milestone and the in-browser JavaScript exercise (starter fails, solution passes 6/6) all work; progress survives a reload (1/12 lessons, 1/5 assessments); desktop 1400px three-pane layout checked in the dark theme.

### DFA-0752 — Attention and Cognitive Load (`attention-and-cognitive-load`)
- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on the live website

QA notes (2026-12-04): independent accuracy review (about a dozen findings: overstated labels, unsupported citation details, ambiguous order/classify keys, weak switchCost tests, a ceiling-effect scenario) fixed; answer positions permuted (A–D spread); all 18 routes render at 375px with no overflow; module 1 assessment 0/6 then 6/6 and persisted; lesson completion, capstone milestone and progress persist across reload; switchCost exercise passes 6/6 in the browser (starter fails in the validator).

### DFA-0753 — Motivation and Learner Agency (`motivation-and-learner-agency`)
- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on the live website

QA notes (2026-12-04): independent accuracy review (8 findings: an over-reaching Bandura citation, Butler/Kerr/Alfieri misuse, label consistency, calibrationLabel boundary tests, autonomy missing from the diagnostic routine) fixed; answer positions permuted; all 18 routes render at 375px with no overflow; module 1 assessment 0/6 then 6/6; lesson, assessment and milestone progress persist across reload (13% complete); calibrationLabel exercise passes 10/10 in the browser.

### DFA-0754 — Designing Practice Activities (`designing-practice-activities`)
- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on the live website

QA notes (2026-12-04): independent accuracy review (an explanation pointing at the wrong option, a wrong forced-repeat rule, an ambiguous order key, a flagItems boundary gap, two over-reaching citations, label fixes) all fixed; answer positions permuted; all 26 routes render at 375px with no overflow; course overview page fixed via shared commit 9940cc6 (375/375); module 1 assessment 0/6 then 6/6; progress persists across reload (10%); both JavaScript exercises pass in the browser (interleave 5/5, flagItems 5/5); desktop 1400px course layout checked.

### DFA-0755 — Feedback that Improves Learning (`feedback-that-improves-learning`)
- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on the live website

QA notes (2026-12-04): independent accuracy review (15 findings: Locke & Latham direction, Sadler/Rowland/Wisniewski over-reach, frameworks mislabelled Established, a truncated feedback line, a feedbackFor test gap that let 3 wrong solutions pass, spec/body mismatch) all fixed; answer positions permuted; all 26 routes and the course page render at 375px with no overflow; module 1 assessment 0/6 then 6/6; progress persists across reload (10%); feedbackFor exercise passes 5/5 in the browser.

### DFA-0756 — Spaced Practice Planning (`spaced-practice-planning`)
- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on the live website

QA notes (2026-12-04): independent accuracy review (15 findings: 'Contested' used for untested advice, wrong schedule arithmetic in the Jonah, Grace and backlog examples, test gaps in nextInterval and reviewCard, an overclaimed personal experiment, references wording) all fixed; answer positions permuted; all 26 routes and the course page render at 375px with no overflow; module 1 assessment 0/6 then 6/6; progress persists across reload (10%); all three JavaScript exercises pass in the browser (Leitner 5/5, nextInterval 5/5, reviewDays 4/4).

### DFA-0757 — Misconception Diagnosis (`misconception-diagnosis`)
- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on the live website

QA notes (2026-12-04): independent accuracy review (11 findings: 'difference' and multiplication domain errors, current-as-substance physics, Posner framed as a finding, a final fill question with two equal totals, a slip example that was really the misconception, mismapped tracing outputs, transfer mislabelled as far) all fixed; answer positions permuted; all 26 routes and the course page render at 375px with no overflow; module 1 assessment 0/6 then 6/6; progress persists across reload (10%); tallyMisconceptions exercise passes 5/5 in the browser.

### DFA-0758 — Learning Transfer Research (`learning-transfer-research`)
- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on the live website

QA notes (2026-12-04): independent accuracy review (20 findings: 'Contested' used for untested advice, references wording, a counterbalancing key that ignored the control group, overclaimed regression-to-the-mean wording, Cohen's d and scoreTransfer test gaps, design flaws in four worked examples) all fixed; answer positions permuted; all 34 routes and the course page render at 375px with no overflow; module 1 assessment 0/5 then 5/5; progress persists across reload (8%); all three code exercises pass in the browser, including Python via Pyodide (5/5, 5/5, 4/4).

### DFA-0759 — Evaluating Learning Interventions (`evaluating-learning-interventions`)
- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on the live website

QA notes (2026-12-04): independent statistics and methods review (17 findings: a reversed regression-to-the-mean claim, an over-broad unmeasured-confounder claim, class-level confounding in two examples, an interval computed with the wrong n, a mismatched selection scenario, pooled-SD test gaps in two exercises, labels on definitions, no auto-scored final items for modules 7 and 8) all fixed and every number recomputed in node; answer positions permuted; all 34 routes and the course page render at 375px with no overflow; module 1 assessment 0/6 then 6/6; progress persists across reload (8%); all three JavaScript exercises pass 5/5 in the browser.

### DFA-0760 — Design an Evidence Informed Lesson (`design-an-evidence-informed-lesson`)
- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on the live website

## Appendix: course outlines

These outlines show the planned structure. Lesson ids are given in brackets. Every course ends with `course-summary-and-revision`.

QA notes (2026-12-04): independent accuracy review (18 findings: a check question that taught the labelling rule backwards, 'Contested' used for untested techniques, Hulleman/Chi/Kluger citation over-reach, a wrong percentage in feedback, mis-keyed load items, an analyseResults test gap, consent and safeguarding gaps for minors, inconsistent worked examples) all fixed; answer positions permuted; all 34 routes and the course page render at 375px with no overflow; module 1 assessment 0/5 then 5/5; progress persists across reload (8%); analyseResults exercise passes 5/5 in the browser.

### DFA-0751 Memory and Retrieval Basics (Foundation, 4 modules)
1. **How memory works**: working memory and long-term memory; encoding through meaning; forgetting and retrieval failure
2. **Retrieval practice**: the testing effect; forms of retrieval practice; retrieval with feedback and pretesting
3. **Studying effectively**: why rereading feels effective (fluency illusions); elaboration and self-explanation; spacing and desirable difficulties
4. **Myths and application**: memory myths (learning styles and others); building a personal retrieval routine; course summary and revision
- Capstone: a two-week retrieval-based study plan, run and logged

### DFA-0752 Attention and Cognitive Load (Foundation, 4 modules)
1. **Attention and its limits**: selective attention; multitasking and task switching; attention in learning environments
2. **Cognitive load theory**: working memory as the bottleneck and element interactivity; intrinsic and extraneous load; measuring load
3. **Design that reduces load**: worked examples and completion problems; split attention, redundancy, modality and coherence; segmenting and pre-training
4. **Expertise and limits**: expertise reversal and fading; critiques and boundaries of CLT; course summary and revision
- Capstone: a cognitive load audit and redesign of real learning material

### DFA-0753 Motivation and Learner Agency (Foundation, 4 modules)
1. **What drives motivation**: expectancy–value theory; self-determination theory; self-efficacy
2. **Rewards, goals and mindsets**: rewards and the overjustification effect; goals and achievement goal orientations; growth mindset evidence and limits
3. **Agency and self-regulation**: the self-regulated learning cycle; metacognition and calibration; meaningful choice and autonomy support
4. **Motivation in practice**: diagnosing motivation problems; motivation myths; course summary and revision
- Capstone: a motivation diagnosis and support plan for a real learner group

### DFA-0754 Designing Practice Activities (Builder, 6 modules)
1. **What makes practice work**: practice vs exposure (deliberate practice and its limits); alignment; difficulty and success rate
2. **Retrieval-based activities**: quizzes that teach; writing recall prompts; generative activities
3. **From examples to independence**: worked example design; completion problems and fading; variation and contrasting cases
4. **Mixing practice**: blocked vs interleaved; building interleaved sets (code exercise); varied practice
5. **Practice with feedback loops**: feedback timing in practice; hints and scaffolds; self-checking
6. **Sequencing a practice plan**: designing a unit practice sequence; piloting and evaluating activities; course summary and revision
- Capstone: a complete practice-activity set for one unit, piloted

### DFA-0755 Feedback that Improves Learning (Builder, 6 modules)
1. **What feedback is**: closing a gap; what the research says (variable effects); levels of feedback
2. **Designing messages**: feed up, feed back, feed forward; specificity and actionability; grades and comments
3. **Timing and form**: immediate vs delayed; written, spoken and automated feedback; novices and experts
4. **Feedback learners use**: feedback literacy; designing for uptake; emotion and trust
5. **Peer and self feedback**: peer feedback design; self-assessment and calibration; rubrics and exemplars
6. **Feedback systems**: whole-class feedback at scale; automated feedback rules (code exercise); course summary and revision
- Capstone: a feedback audit, redesign and pilot

### DFA-0756 Spaced Practice Planning (Builder, 6 modules)
1. **The spacing effect**: what it is; why it works; gaps and retention intervals
2. **Scheduling models**: expanding vs uniform intervals; the Leitner system (code exercise); algorithmic spaced repetition (code exercise)
3. **Planning revision**: working back from a test date (code exercise); workload across subjects; what to space
4. **Spacing in teaching**: spiral curricula and cumulative quizzes; spacing in class routines; spacing in workplace training
5. **Obstacles**: why learners cram; habits and motivation; handling missed sessions
6. **Evaluating a schedule**: measuring retention; a personal spacing experiment; course summary and revision
- Capstone: design, run and evaluate a spaced revision plan

### DFA-0757 Misconception Diagnosis (Builder, 6 modules)
1. **What misconceptions are**: misconceptions, gaps and slips; where they come from; why they persist
2. **Finding them**: diagnostic questions and hinge questions; distractors built from known errors; two-tier and confidence-weighted items
3. **Analysing responses**: distractor analysis (code exercise); interviews and think-alouds; error patterns in written work
4. **Addressing them**: refutation texts; cognitive conflict and predict-observe-explain; bridging analogies and contrasting cases
5. **Domain cases**: science; mathematics; programming and computing
6. **A diagnostic practice**: building a misconception inventory; checking that change lasts; course summary and revision
- Capstone: a diagnostic assessment and follow-up intervention for one topic

### DFA-0758 Learning Transfer Research (Advanced, 8 modules)
1. **What transfer is**: definitions and kinds; a taxonomy of transfer; why transfer is hard
2. **Classic research**: analogical transfer; formal discipline and brain training; expertise and deep features
3. **Mechanisms**: schema abstraction and comparison; preparation for future learning; retrieval practice and transfer
4. **Designing for transfer**: varied practice and interleaving; bridging and abstraction prompts; authentic tasks
5. **Measuring transfer**: designing transfer measures; experimental designs; threats to validity
6. **Reading the evidence**: meta-analyses and the far-transfer debate; reading a transfer study critically; replication and publication bias
7. **Case studies**: programming and computational thinking; workplace training transfer; study-skills transfer
8. **Synthesis**: writing a transfer study proposal; communicating findings honestly; course summary and revision
- Capstone: a transfer study proposal plus a small pilot

### DFA-0759 Evaluating Learning Interventions (Advanced, 8 modules)
1. **What evaluation is**: evaluation questions; logic models; levels of outcome
2. **Designs for causal claims**: counterfactuals; randomised trials; quasi-experimental designs
3. **Measuring outcomes**: choosing measures; reliability and validity; gain scores and regression to the mean
4. **Effect sizes**: standardised mean differences (code exercise); interpreting effect sizes; uncertainty, power and sample size (code exercise)
5. **Reading research critically**: threats to validity; meta-analysis pitfalls; evidence summaries and their limits
6. **Implementation**: fidelity and adaptation; cost and cost-effectiveness; scaling and heterogeneity
7. **Running an evaluation**: a small-scale design; ethics and consent; analysis and reporting (code exercise)
8. **Synthesis**: a worked case study with synthetic data; decisions under uncertainty; course summary and revision
- Capstone: an evaluation plan, analysis of a provided synthetic dataset and a written report

### DFA-0760 Design an Evidence Informed Lesson (Advanced, 8 modules)
1. **Evidence-informed practice**: evidence-informed vs evidence-based; sources of evidence; spotting weak claims
2. **Defining the lesson**: learner analysis and prior knowledge; objectives and success criteria; alignment
3. **Explanation**: managing load in explanations; modelling and worked examples; checking understanding
4. **Practice and retrieval**: retrieval starters and spaced review; guided to independent practice; transfer tasks
5. **Feedback, motivation and inclusion**: a feedback plan; motivation and agency; inclusive and accessible design
6. **Implementation**: the lesson plan and rehearsal; delivering and observing; collecting evidence during the lesson
7. **Evaluation**: measuring learning; analysing results (code exercise); reflection and iteration
8. **Synthesis**: writing the evidence rationale; peer review of a lesson design; course summary and revision
- Capstone: design, teach and evaluate one evidence-informed lesson
