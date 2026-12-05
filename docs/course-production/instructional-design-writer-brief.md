# Writer brief — Instructional Design track (DFA-0761 to DFA-0770)

You are writing ONE complete, published course for DevFoundy Academy. Work only in the worktree
`/Users/epikkenta/Claude code/academy-instructional-design`.

## Read first

1. `docs/CONTENT_SCHEMA.md` — the schema, Markdown subset, question and exercise types, time model. Follow it exactly.
2. `docs/course-production/instructional-design-outline.md` — the track's curriculum map and the concept-ownership table. Your course's modules are listed there. Teach in depth only the concepts your course owns; for concepts owned by another course, recap in one or two sentences and link to it with `[Course title](#/course/<slug>)`.
3. `docs/course-production/instructional-design-references.md` — the ONLY URLs you may cite (course `resources`, lesson `resources`, inline links). Every one was checked. Do not cite any other URL.
4. An exemplar for tone and structure: the first two lessons of `content/courses/technical-documentation.js` (and, once it exists, `content/courses/writing-measurable-learning-outcomes.js`, the track's pilot).

## Hard rules

- Create exactly one file: `content/courses/<slug>.js`. Do not edit any other file. Do not run `npm run build:catalog`, do not commit, do not touch git.
- Data only: `export default { ... };` with no imports or functions.
- Required top-level fields: `id` (= slug), `version: 1`, `status: "published"`, `code: "DFA-07xx"`, `track: "Instructional Design"`, `school: "education"`, `level` (Foundation → `beginner`, Builder → `intermediate`, Advanced → `advanced`), `title`, `subtitle` (≤ 70 chars), `summary`, `description`, `audience`, `updated: "2026-12"`, `tags`, `skills` (3–8), `objectives` (3–8, measurable — this is an instructional design track, so the course's own outcomes must model good practice: observable verbs, no "understand"/"know"/"learn about"), `prerequisites` ({ courses: [...track slugs], knowledge: [...] }), `resources` (≥ 4, from the verified list), `glossary` (≥ 12 terms), `modules`, `project`, `final`.
- Course slugs in this track (use for prerequisites and links): `writing-measurable-learning-outcomes` (0761), `lesson-storyboarding` (0762), `aligning-practice-and-assessment` (0763), `microlearning-production` (0764), `interactive-tutorial-authoring` (0765), `scenario-based-learning-design` (0766), `blended-learning-journeys` (0767), `curriculum-mapping-studio` (0768), `instructional-quality-reviews` (0769), `create-a-complete-mini-course` (0770). Prerequisites: Foundation courses have none or an earlier Foundation course; Builder courses list `writing-measurable-learning-outcomes` and `aligning-practice-and-assessment` (plus `lesson-storyboarding` where storyboards are used); Advanced courses list the relevant Builder courses. Only use these slugs or existing published course ids (e.g. `technical-documentation`, `uiux-fundamentals`).
- Escape backticks inside template literals as `` \` `` and `${` as `\${`.
- British spelling (organisation, behaviour, programme, catalogue). Plain English, "you", short sentences, no emoji, no filler ("In this lesson we will…").
- Accuracy: do not invent statistics, percentages, study results, quotes, dates or named studies. Name real frameworks and authors only where well established (e.g. Anderson and Krathwohl's 2001 revision of Bloom's taxonomy; Wiggins and McTighe's *Understanding by Design*; Biggs's constructive alignment; Gagné's nine events; Merrill's First Principles of Instruction; Mayer's multimedia principles; Sweller's cognitive load theory; Chi's ICAP framework; Kirkpatrick's four levels; ADDIE; Michael Allen's SAM; Cathy Moore's action mapping; CAST's UDL guidelines; W3C WCAG 2.2; Garrison, Anderson and Archer's Community of Inquiry; the Christensen Institute's blended-learning models). When unsure of a detail, leave it out. "Learning styles" is a myth to correct, never a design basis.

## What every lesson contains

Lessons are 500–850 words of prose in `body` (the validator rejects < 350; fenced code does not count). Structure each body with `##` headings and include ALL of:

- A worked example the learner can follow step by step, set in a concrete, realistic context (vary contexts: hospital onboarding, a coding bootcamp, a retail induction, a university first-year module, a charity volunteer training, a software product tutorial, a secondary-school science class…). Use a `:::example` callout or a pipe table.
- A real-world application paragraph: where and how practitioners use this.
- A `## Misconception: …` section (or a `:::warning` callout) that states a common mistake and corrects it.
- Templates and worksheets as **pipe tables**, never inside fenced code (fenced code doesn't count as words and isn't the right format).
- `objectives` (2–4, measurable), `keyTerms` (2–5), `takeaways` (2–4), `check` (2 questions, at least one scenario or applied question, each with `explain` and per-option `feedback`).
- An `exercise` in almost every lesson. Prefer auto-graded, functional activities: `classify` (≥ 6 items), `match` (≥ 4 pairs), `order` (≥ 4 items), `predict`, and — only where the outline says so — JavaScript `code` exercises with a clear starter, solution, ≥ 3 tests and progressive hints. Use `reflect` (with rich `guidance` describing what a strong answer covers) for at most a quarter of lessons, typically where the learner fills in a template.

## Module assessments and final

- Each module: `assessment` with `passMark: 0.7` and 6 questions mixing `single`, `multi`, `scenario`, `order`, `fill`, and occasionally `short` (≤ 1 per module). Every `single`/`multi`/`scenario` has `feedback` for every option. Questions test application, not recall of wording.
- `final`: `passMark: 0.7`, 12 questions (Foundation), 14 (Builder) or 15 (Advanced), covering every module, mostly scenario-based, at least 4 question types.

## Course summary, revision and next steps

The LAST lesson of the LAST module is a course review lesson (id `course-review`, title "Course review and next steps"): a structured summary of the whole course, a revision checklist (pipe table: "I can…" | "Where it was taught"), the three most important ideas restated, and "Where to go next" naming the recommended next courses in this track as in-app links. It still has objectives, keyTerms, takeaways, 2 checks and an exercise (a `match` or `classify` spanning the whole course works well).

## Capstone project

`project` with: a realistic `brief` (Markdown, a named fictional organisation and audience), ≥ 5 testable `requirements`, ≥ 4 `milestones` (each with a slug id, title, description stating the time it takes, and ≥ 2 observable `checks`), ≥ 4 `testCases` (name, steps, expected), a `rubric` of ≥ 5 criteria each with `excellent`/`proficient`/`developing` descriptors, `stretch` goals, and an honest `estimatedMinutes`: Foundation 150–240, Builder 360–540, Advanced 720–1200. The milestone descriptions' times must add up to `estimatedMinutes`.

## Duration bands (check before you finish)

Hours are computed from content. Run:

```bash
node scripts/validate-content.mjs content/courses/<slug>.js
node -e 'import("./src/core/schema.js").then(async s=>{const c=(await import("./content/courses/<slug>.js")).default;console.log(JSON.stringify(s.courseStats(c)))})'
```

Required: zero errors, zero warnings, and `hours` within Foundation 4–8, Builder 8–16, Advanced 16–30. Do not pad text or inflate project minutes to hit the band; if short, the course is missing substance — add a lesson or a richer exercise.

## How to work

Write the file module by module: create the skeleton (metadata, glossary, first module), validate, then append each further module with an Edit and validate again, then the project and final. This keeps partial work durable. When finished, report: the stats JSON, the validator output, the list of module and lesson titles, and anything you were unsure about.

## Lessons from the pilot (DFA-0761)

- `content/courses/writing-measurable-learning-outcomes.js` is complete and reviewed: use it as the primary exemplar for structure, tone, question style and exercise design. Do not copy its examples or contexts; invent your own.
- The app shows options in authored order. Spread correct answers across positions (A–D), and recheck that every `feedback` entry still matches its option after reordering.
- The validator prints `warn: <slug> is not listed in content/roster.js` for a new course. That one warning is expected; the coordinator adds roster entries. Every other warning must be fixed.
- Keep section headings consistent within your course (for example `## Worked example: …`, `## Misconception: …`, `## In practice`).
- Use `predict` exercises ONLY for the real printed output of a code snippet: the app labels them "Predict the output" with the placeholder "Exactly what is printed". For "which principle / level / category is this?" use `classify`, `match` or `order`.
- Length must not be a cue: the correct option should not be noticeably longer than the distractors. In `multi` questions, vary how many options are correct.
- The scratchpad is shared between parallel writers: put your course code in every scratch filename.
- The app renders `single`, `scenario` and `multi` options in authored order (only `order` items are shuffled). For `multi`, option A must not be a correct answer in every question: vary which positions are correct, and how many.
