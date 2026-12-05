# Instructional Design track — curriculum map

Ten courses, DFA-0761 to DFA-0770, track "Instructional Design" in the Education & Learning Design school (`school: "education"`). Every course is one data file in `content/courses/<slug>.js` and follows `docs/CONTENT_SCHEMA.md`.

Levels map to the Academy schema as Foundation → `beginner`, Builder → `intermediate`, Advanced → `advanced`. Durations are computed by the Academy time model from the real content; they are never typed by hand.

## Concept ownership (avoid duplication)

Each big idea is taught in depth in exactly one course. Other courses recap it in a sentence or two and link to the owner with `[course title](#/course/<slug>)`.

| Concept | Taught in depth in | Recapped / applied in |
|---|---|---|
| Revised Bloom's taxonomy, measurable verbs, ABCD/Mager outcome format | 0761 | 0763, 0764, 0768, 0770 |
| Backward design (Wiggins and McTighe, *Understanding by Design*) | 0761 (intro), 0763 (stage 2 evidence) | 0767, 0770 |
| Constructive alignment (Biggs), assessment alignment matrix | 0763 | 0768, 0769, 0770 |
| Formative/summative assessment, validity, reliability, item writing, rubrics | 0763 | 0766, 0769, 0770 |
| Gagné's nine events, Merrill's First Principles, chunking, cognitive load, Mayer's multimedia principles | 0762 | 0764, 0765, 0770 |
| Storyboard and lesson-plan templates | 0762 | 0764, 0765, 0770 |
| Action mapping (Cathy Moore), performance vs information problems, job aids | 0764 | 0766, 0770 |
| ICAP framework (Chi), worked examples and fading, feedback design | 0765 | 0766, 0770 |
| Branching scenarios, decision-based assessment | 0766 | 0770 |
| Blended models (rotation/flipped/flex/enriched virtual), Community of Inquiry | 0767 | 0770 |
| Curriculum maps, I/R/M coding, horizontal/vertical alignment | 0768 | 0770 |
| ADDIE, SAM and iterative design; Kirkpatrick levels; quality rubrics; review process | 0769 | 0764 (Kirkpatrick named only), 0770 |
| UDL (CAST guidelines) and WCAG for learning content | every course, one focused lesson each from a different angle | — |

## DFA-0761 — Writing Measurable Learning Outcomes (Foundation, 5 modules)

1. **Why outcomes come first** — goals, outcomes and objectives; learner-centred statements; backward design on one page
2. **Bloom's revised taxonomy** — the cognitive process dimension; the knowledge dimension and the taxonomy table; choosing the right level
3. **Anatomy of a measurable outcome** — observable verbs and the "understand" problem; conditions and criteria (ABCD); rewriting vague outcomes
4. **Outcomes beyond knowledge recall** — skill and performance outcomes; attitudes and the affective domain; inclusive outcomes (separate the goal from the means, UDL)
5. **Outcome sets and quality checks** — course, module and lesson outcomes; the outcome quality checklist; the learning outcome worksheet (template)
- Capstone: an outcome set for a short course, written and self-reviewed with the worksheet.

## DFA-0762 — Lesson Storyboarding (Foundation, 5 modules)

1. **What a storyboard is for** — storyboard vs script vs lesson plan; audiences of a storyboard; choosing fidelity
2. **Structuring a lesson** — Gagné's nine events and Merrill's First Principles; chunking and sequencing; cognitive load in practice
3. **Writing the screens** — narration vs on-screen text (Mayer's modality and redundancy principles); conversational writing; visuals with a purpose
4. **Interactions and feedback on paper** — specifying interactions; writing feedback in the storyboard; branching notation
5. **Accessibility and handoff** — accessibility annotations; lesson planning and storyboard templates; SME review cycles and versioning
- Capstone: a complete storyboard for a ten-minute lesson.

## DFA-0763 — Aligning Practice and Assessment (Foundation, 5 modules)

1. **Constructive alignment** — what alignment means; symptoms of misalignment; the alignment matrix
2. **Purposes of assessment** — formative and summative; validity; reliability and fairness
3. **Designing practice** — matching practice to the outcome; retrieval and spaced practice; scaffolding and fading
4. **Writing assessment items** — selected-response items; performance tasks; rubrics (analytic and holistic)
5. **Auditing alignment** — building an assessment alignment matrix; finding and fixing gaps; accessible and inclusive assessment
- Capstone: alignment matrix, practice activities and assessment for one module.

## DFA-0764 — Microlearning Production (Builder, 7 modules)

1. **What microlearning is** · 2. **Performance-first analysis** (action mapping, job aids) · 3. **Designing a single-objective unit** · 4. **Writing for small screens** · 5. **Producing media** (short video scripts, graphics, narration, captions) · 6. **Mobile and accessible delivery** · 7. **Series, spacing and measurement**
- Capstone: a three-unit microlearning series with a release and measurement plan.

## DFA-0765 — Interactive Tutorial Authoring (Builder, 7 modules)

1. **Interactivity with a purpose** (ICAP) · 2. **Worked examples and faded guidance** · 3. **Choosing interaction types** · 4. **Feedback that teaches** · 5. **Tutorial logic** (state, variables, conditions; includes guided JavaScript exercises) · 6. **Accessible interactions** (keyboard, screen readers, drag alternatives) · 7. **Testing with learners**
- Capstone: a working interactive tutorial with a design rationale and test notes.

## DFA-0766 — Scenario Based Learning Design (Builder, 7 modules)

1. **Why scenarios** · 2. **Finding the decisions** (SME interviews, critical incidents) · 3. **Scenario structures** (mini, branching, consequences) · 4. **Characters, dialogue and options** · 5. **Branching architecture** · 6. **Scenario-based assessment** · 7. **Playtesting, accessibility and cultural review**
- Capstone: a branching scenario design document and a playable prototype.

## DFA-0767 — Blended Learning Journeys (Builder, 7 modules)

1. **Blended learning models** · 2. **Learners and context** (personas, constraints, journey maps) · 3. **Allocating learning to modes** · 4. **Designing live sessions** · 5. **Designing the online path** (Community of Inquiry, pacing) · 6. **Inclusion across modes** · 7. **Running and improving a blend**
- Capstone: a blended learning journey map with a facilitator guide.

## DFA-0768 — Curriculum Mapping Studio (Advanced, 9 modules)

1. **What curriculum mapping is for** · 2. **Programme outcomes** · 3. **Building the map** (I/R/M coding) · 4. **Analysing coverage and sequence** (includes guided JavaScript analysis of map data) · 5. **Mapping assessment** · 6. **Mapping inclusion and accessibility** · 7. **Working with stakeholders** · 8. **Tools, data and visualisation** · 9. **Using maps for review and change**
- Capstone: a full programme curriculum map with an analysis report and recommendations.

## DFA-0769 — Instructional Quality Reviews (Advanced, 9 modules)

1. **What quality means** · 2. **ADDIE, SAM and iterative design** · 3. **Designing review rubrics** · 4. **Alignment and accuracy reviews** · 5. **Accessibility and UDL reviews** · 6. **Usability and learner testing** · 7. **Evaluation models** (Kirkpatrick) · 8. **Running a review process** (roles, severity, issue logs, feedback) · 9. **Case studies and continuous improvement**
- Capstone: a full quality review of a real lesson or course, with rubric, issue log and report.

## DFA-0770 — Create a Complete Mini Course (Advanced, 10 modules)

A guided studio course. Lessons teach how to *apply* the earlier courses to one project, with new material on project planning, needs analysis, design documents, piloting and launch.

1. **Scoping the project** · 2. **Needs and learner analysis** · 3. **Outcomes and alignment** · 4. **The design document** · 5. **Prototype and early test** · 6. **Developing content** · 7. **Developing assessment** · 8. **Quality and accessibility review** · 9. **Pilot and evaluation** · 10. **Launch, maintenance and portfolio**
- Capstone: a complete, piloted mini-course (learner analysis to evaluation report).

## Recommended path

`instructional-designer` pathway: 0761 → 0762 → 0763 → 0764 → 0765 → 0766 → 0767 → 0768 → 0769 → 0770. Courses from the Learning Science track (DFA-0751 to 0760) are natural companions but are not hard prerequisites.
