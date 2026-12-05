# Learning Science track: authoring brief

This brief is for anyone writing a course in the Learning Science track (DFA-0751 to DFA-0760). It sits alongside `docs/CONTENT_SCHEMA.md`, which defines the data format. This file adds the track's quality bar.

## Your job

Write **one** course file, `content/courses/<id>.js`. It must be a complete, genuinely educational course, not a summary or a placeholder. Do not touch any other file: no roster, no catalogue, no pathways, no git. The track owner handles registration and commits.

## Read first

1. `docs/CONTENT_SCHEMA.md`: the format, the question types, the exercise types and the Markdown subset.
2. `src/core/schema.js`: the validator. Notice the time model, because course hours are computed from content.
3. Part of an existing course for tone and density, e.g. the first 350 lines of `content/courses/technical-documentation.js`.
4. `docs/course-production/learning-science-references.md`: the **only** research you may cite by name.
5. Your course outline in the appendix of `docs/course-production/learning-science.md`.

## Course object

- `school: "education"`, `track: "Learning Science"`, `code: "DFA-07xx"`, `version: 1`, `status: "published"`, `updated: "2026-12"`.
- `level`: Foundation is `beginner`, Builder is `intermediate`, Advanced is `advanced`.
- `prerequisites.courses` may name only Learning Science course IDs that come earlier in the track, or courses already published in the Academy. Keep `knowledge` prerequisites honest and short.
- 6 to 8 `skills` and 5 to 8 measurable `objectives`. Objectives start with an observable verb: explain, design, diagnose, evaluate, calculate, plan.
- `glossary`: 10 to 20 terms, with precise definitions.
- `resources`: 4 to 8 entries, taken only from the references file, with a one-line `note` on why each is worth reading.

## Lessons

Each module has 3 lessons. Lesson bodies are **550 to 850 words**, measured by `countWords` in `src/core/schema.js`. That counter includes headings and table cells but not fenced code. The checker fails anything under 450 words and warns above 950. Write in plain UK English, address the reader as "you", keep sentences short, define jargon on first use, and use no emoji. Don't pad with lines like "In this lesson we will…".

Every teaching lesson follows this shape:

1. One or more topic sections, with your own `##` headings, that teach the idea and the reasoning behind it.
2. `## Worked example`: one concrete, realistic case the reader can follow step by step. Name the learner or setting, show the actual material (a quiz item, a schedule, a feedback comment), and show the decision process.
3. `## Real-world applications`: two or three short, specific settings, such as a classroom, self-study, workplace training or an online course.
4. `## Common misconceptions`: two or three misconceptions, each stated and then corrected.
5. `## How strong is the evidence?`: label each main claim from the lesson in bold as **Established**, **Contested** or **Unsupported**, with one or two sentences on why. Keep established findings, contested theories and myths clearly apart. This is a core requirement of the track.
   Use the labels consistently:
   - **Established** means the cited evidence is strong and consistent.
   - **Contested** means credible evidence or researchers genuinely disagree, or results are mixed. It does not mean "our reading list doesn't cover it".
   - **Unsupported** means the claim is asserted without good evidence, or the evidence contradicts it (myths).
   - Design advice the course reasons towards but no cited source tested gets no label. Say so plainly, e.g. "This is reasoned design advice, not a tested finding."
   - Learner-facing text never mentions "the reference list" or "this course's sources". Learners can't see them, so phrase everything as statements about the evidence.

Each required `##` heading must be on a line of its own, spelled exactly as shown.

Callouts such as `:::key`, `:::tip`, `:::warning` and `:::example` are welcome, but use them sparingly.

Per lesson you also need:

- 2 to 4 `objectives` and 3 `takeaways`.
- 2 to 4 `keyTerms`.
- Exactly 2 `check` questions that test understanding, not recall: use scenarios, application and "what happens if" prompts. Give single, multi and scenario questions a `feedback` entry for **every** option.
- An `exercise` in nearly every lesson. Vary the types: `classify`, `match`, `order`, `reflect` and `predict`. Use a `code` exercise in JavaScript or Python where computation is part of the skill, such as scheduling intervals, tallying distractors or computing effect sizes. Code exercises must be small, deterministic and synchronous, with 3 to 5 tests, and the starter must not already pass. `reflect` exercises need a substantive `guidance`.

The **last lesson of the course** must have the id `course-summary-and-revision`. Its body has these sections in this order:

- `## Course summary`: the big ideas, connected to each other.
- `## Revision guide`: retrieval prompts per module, plus a suggested spaced revision schedule. Practise what the track teaches.
- `## Recommended next courses`: in-app links to later Learning Science courses as `[Title](#/course/<id>)`, using only the track's own IDs. For sibling tracks, link to filtered catalogue views, e.g. `[Instructional Design track](#/courses?track=Instructional%20Design)`, `[Teaching & Facilitation](#/courses?track=Teaching%20%26%20Facilitation)`, `[Educational Technology](#/courses?track=Educational%20Technology)` or `[Learning Community Leadership](#/courses?track=Learning%20Community%20Leadership)`.

The summary lesson still needs 2 checks, an exercise and at least 450 words.

## Assessments

**Option length must not give the answer away.** Options are shuffled on screen, so position is never a cue, but length can be. Write every option of a question at a similar length and level of specificity:
- Give wrong options a believable reason, not a bare claim.
- Don't pad the correct option with qualifiers.

Across a course, the correct option must hold each length rank (longest to shortest) in 10–40% of choice questions. No assessment may be passable by always picking one length rank. `tests/learning-science.test.mjs` enforces both rules.


- **Module assessment**: 6 questions, `passMark: 0.7`, mostly auto-scored. Mix the types (single, multi, scenario, order, fill and at most one short). Every option question carries per-option `feedback`. `explain` says why the right answer is right.
- **Final assessment**: 12 to 15 questions covering every module, `passMark: 0.7`, at least 4 question types, with feedback on every option. Use more scenario and application items than recall items.

## Capstone project

- A realistic project the learner can actually carry out alone with ordinary resources.
- 4 to 6 testable `requirements`.
- 4 to 6 `milestones`. Each `description` must state its time estimate with the phrase "about N minutes". The checker reads the **last** such phrase in each description, so put the estimate at the end, e.g. "This takes about 40 minutes." The N values must add up exactly to `estimatedMinutes`. Make the estimates honest: they set the course duration.
- If the capstone has a before/after test, the after-test must not reuse practice questions.
- 3 to 5 `testCases`.
- A `rubric` with 4 to 6 criteria, each with `excellent`, `proficient` and `developing` levels.
- 2 or 3 `stretch` goals.

## Duration bands (computed: check them with the checker)

| Level | Modules | Lessons | Target hours | Capstone minutes (typical) |
|---|---|---|---|---|
| Foundation | 4 | 12 | 4–8 (aim ~5–6) | 120–240 |
| Builder | 6 | 18 | 8–16 (aim ~10–12) | 240–420 |
| Advanced | 8 | 24 | 16–30 (aim ~18–22) | 600–1000 |

Never inflate. If a course falls short of its band, add real substance: a better exercise, a richer worked example or a more complete capstone.

## Accuracy rules (non-negotiable)

- Cite research by author and year **only** if it is in the references file. Describe what a study did and found in qualitative terms, and only as the references file describes it.
- Don't state a specific statistic (an effect size, percentage, sample size or number of studies) unless the references file gives that figure.
- No invented studies, quotes, dates, organisations or URLs. Every URL comes from the references file, or is an in-app `#/` link.
- Flag contested areas honestly. Examples: germane load, ego depletion, mindset intervention size, the Hawthorne effect, expanding versus uniform spacing, "digital natives", learning styles (unsupported), "learning pyramid" retention percentages (unsupported).
- Common-knowledge myths with no source in the references file ("we only use 10% of our brain", photographic memory, learning-pyramid percentages) are labelled **Unsupported**. Cite nothing for them, and for orientation link only the Wikipedia pages listed in the references file (e.g. Neuromyth, Learning pyramid).
- Historical background, such as Ebbinghaus and the forgetting curve, may be described without a citation. Keep it general and link only the listed Wikipedia page.
- Fictional examples are fine and encouraged, but they must read as illustrations ("Imagine a Year 9 class…"), never as real data.

## Technical rules

- The file is `export default { ... };` with plain data only: no imports and no functions.
- Bodies are template literals. Inside them, escape backticks as `` \` `` and `${` as `\${`.
- Write the file in parts. Large single writes fail. A method that works:
  1. Write the course header, module 1, a stub `project` and a stub `final`, plus a marker comment `/* NEXT-MODULE */` where the next module goes. The file then always imports, and the scripts can run on it.
  2. Write each further module to a scratch file, then splice it in at the marker with a short script or a targeted edit.
  3. Replace the stubs with the real project and final last.
- When you finish, run both checks from the repo root:

```bash
node scripts/validate-content.mjs content/courses/<id>.js
node /private/tmp/claude-501/-Users-epikkenta-Claude-code/6647b0d9-6554-4e61-b879-c67097659b35/scratchpad/check-ls-course.mjs content/courses/<id>.js
```

The validator must report zero errors. Its only acceptable warning is "not listed in content/roster.js", which the track owner fixes at registration. The checker must report "track conventions satisfied". It enforces the minimums in this brief (6 module-assessment questions, 12+ final questions, 10+ glossary terms, feedback on every option question, and URLs only from the references file), so treat it as a floor, not a target.

## Report back (keep it short)

- The stats line printed by the checker.
- The validator result, including any warnings.
- The citations you used, by author and year.
- Any claim you were unsure about, and what you did with it.

Do not paste the course content into your report.
