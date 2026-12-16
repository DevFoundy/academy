# Frontend & Design expansion: authoring brief

Branch `courses/frontend-design-expansion`. Four courses, all `status: "draft"`:

| id | title | school | level |
|---|---|---|---|
| `typescript-professional-development` | TypeScript for Professional Development | programming | intermediate |
| `advanced-react-state-management` | Advanced React and State Management | programming | advanced |
| `uiux-design-systems` | UI/UX and Design Systems | creative | intermediate |
| `web-accessibility-performance` | Web Accessibility and Performance Engineering | programming | advanced |

They replace the draft outlines `typescript-app-development` and `modern-frontend`, and absorb the "Design systems" strand of `digital-product-design`. Published beginner courses (`html-css-foundations`, `javascript-fundamentals`, `uiux-fundamentals`, `digital-classroom-accessibility`) are prerequisites or cross-links: link to them with `[title](#/course/<id>)` instead of re-teaching them.

Read `docs/CONTENT_SCHEMA.md` first. Everything below is in addition to it.

## Shape (enforced by `tests/frontend-design.test.mjs`)

- 4–5 modules, 4–5 lessons each: **15–25 lessons** in total.
- Each lesson body **450–900 words** of prose (code blocks do not count), with code wherever the topic is technical.
- Each lesson: 2–4 objectives, 2–4 takeaways, `keyTerms`, 1–3 `check` questions, lesson `resources` where a precise official page exists.
- An **exercise in at least 75% of lessons**, and **at least 5 runnable `code` exercises** per course (JavaScript or HTML).
- Module assessments: **5–8 questions**; final: **10–15 questions covering every module**. Use **5+ question types** across the course; mostly auto-scored.
- Every `single`/`scenario`/`multi` question has `feedback` for every option. Feedback and `explain` never name an option by letter or position ("option B", "the first answer"): options are shuffled on screen.
- Capstone `project`: portfolio-ready, with ≥5 testable requirements, 4–6 milestones, ≥4 test cases, ≥4 rubric criteria, realistic `estimatedMinutes`, and stretch goals.
- `prerequisites`, `objectives` (3–8), `skills` (3–8), ≥4 course `resources`, a glossary (12+ terms). No `code` or `track` field.

## Assessment cues (the Academy has been audited for these; do not reintroduce them)

- **Length cue.** Do not make the correct option the longest (or, after fixing that, the second longest). Within each course, the key must hold each length rank (1 = longest … 4) in **10–40%** of choice questions, and no assessment may be passable by always picking one length rank. Write options of similar length; vary which one is longest.
- **Justification cue.** Do not attach a reason ("because…", "so that…", "to avoid…") only to the correct option. Either give wrong options equally reasoned (but wrong) rationales, or give none to any option.
- **Absolute-word cue.** Do not put "always/never/only" only in wrong options.
- **Implausible distractors.** Every wrong option must be a mistake a real practitioner makes. No joke options, no "all of the above".
- Questions test understanding: scenarios, code reading, debugging, "what happens if". Not recall of trivia.

## Executable examples

The app runs only JavaScript (Web Worker, no DOM, synchronous: no timers, no `await`), Python, SQL and HTML (structural `checks`). There is **no TypeScript or React runner in the app, and none may be added.**

1. **In-app exercises** (graded in the browser, executed by `npm run validate`):
   - `code` + `javascript`: pure logic — reducers, selectors, state machines, immutable updates, memoisation, a tiny store's subscribe/notify, token resolution, contrast-ratio maths, CLS/INP calculations, runtime type guards and validators, Result types. Tests are JS boolean expressions. The starter must fail at least one test; the solution must pass all.
   - `code` + `html`: semantics, forms, ARIA, landmarks, responsive images. `checks` are CSS selectors (`selector`, `min`, `max`, `text`, `attr: {name, value?, nonEmpty?}`). The solution must pass every check and the starter must fail at least one (verified in `tests/frontend-examples/specs/html-exercises.test.mjs` with the app's own `runHtmlChecks`).
   - `predict`, `debug`-style `code` questions, `classify`, `match`, `order`, `reflect` for type-level and design material.
2. **Lesson code blocks** that teach TypeScript or React: start the block's first line with a file marker so the harness can extract and verify it:

   ````
   ```typescript
   // file: useCart.ts
   import { useReducer } from "react";
   ...
   ```
   ````

   - Use the fence language `typescript` for `.ts`/`.tsx` and `javascript` for `.js`/`.jsx` (the app highlights `ts`/`typescript`/`js`; `tsx` would render unhighlighted). The marker line is visible to learners; it doubles as the file name.
   - Every marked block must **type-check under `strict` + `noUncheckedIndexedAccess`** with TypeScript 7.0.2, React 19.3.1 and `@types/react` 19.3.4. Blocks in the same lesson share a folder and can `import` each other (`./useCart`). Only `react` and `react-dom` are installed.
   - To *show* a type error, put `// @ts-expect-error <why>` on the line above it. The harness fails if the expected error does not occur, so the lesson's claim is verified.
   - Unmarked blocks are fine for short fragments, but anything a learner might copy and run should be marked.
   - For React behaviour (state updates, effects, rendering), add Vitest + Testing Library specs in `tests/frontend-examples/specs/<course-id>.test.tsx` that import the extracted files from `../generated/<course-id>/<lesson-id>/<file>` and assert what the lesson claims.
   - Run: `cd tests/frontend-examples && npm install && npm test` (extract → tsc → vitest).

## Accuracy and versions

- Facts with a version attached come from `version-facts.md` (research notes in the coordinator's scratchpad, summarised in your brief) or from official docs you fetch: react.dev, typescriptlang.org and the TypeScript blog, w3.org/WAI, web.dev, MDN, developer.chrome.com, designtokens.org. Never invent APIs, statistics, studies, quotes, dates or URLs.
- Mark every version-dependent claim in the lesson with a callout:

  ```
  :::note Version note
  As of React 19.2, `useEffectEvent` is stable. On earlier versions ...
  :::
  ```

- `updated: "2026-12"`. Teach the current stable behaviour and say what changed from the previous major when learners will meet older code.

## Originality

Use original interfaces and scenarios. Do not recreate, name or imitate proprietary products, their UIs or their design systems (no "build a clone of X"). Public standards (WCAG, ARIA APG, DTCG tokens) and open-source libraries may be named and linked as references.

## Style

Plain British English as in the existing courses ("colour", "behaviour"), "you", short sentences, define jargon on first use, no emoji, no filler ("In this lesson we will…"). Teach the reasoning: show a misconception and correct it; prefer one worked example the learner can follow line by line. Inside template literals escape backticks as `` \` `` and `${` as `\${`.
