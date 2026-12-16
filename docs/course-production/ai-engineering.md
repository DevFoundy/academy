# AI Engineering track: course production report

Track: **AI Engineering** · School A: Artificial Intelligence · no DFA codes (no AI-school course has one)
Branch: `courses/artificial-intelligence-expansion` (worktree `../academy-wt-ai-expansion`, cut from `origin/main` @ `79f17d5`)
Status: **all four courses are `status: "draft"` pending human review.** Nothing is merged, pushed or deployed.

## Summary

| Course id | Title | Level | Modules / lessons | Exercises | Questions (final) | Est. time | Prerequisites |
|---|---|---|---|---|---|---|---|
| `ai-agents-automation` | AI Agent Engineering | Intermediate | 5 / 19 | 19 (10 runnable code) | 87 (15) | ~15 h | llms-explained, prompt-engineering-fundamentals |
| `retrieval-augmented-generation` | Retrieval-Augmented Generation (RAG) | Intermediate | 5 / 20 | 20 (13 runnable code) | 89 (14) | ~15.5 h | llms-explained |
| `model-context-protocol` | Model Context Protocol (MCP) | Intermediate | 5 / 19 | 19 (11 runnable code) | 84 (13) | ~14 h | llms-explained |
| `llm-evaluation-observability` | LLM Evaluation and Observability | Advanced | 5 / 20 | 20 (12 runnable code) | 84 (14) | ~15 h | llms-explained, prompt-engineering-fundamentals |

Totals: 78 lessons, about 49,200 words of lesson prose, 78 exercises (46 runnable Python or JavaScript), 344 questions.
Each course has a module assessment of 6–7 questions per module, a final assessment, and a capstone project of 480–540 minutes. Each capstone has testable requirements, milestones, test cases and a rubric that includes a "security, privacy and responsible AI" criterion.

Every course contains:
- course and lesson objectives, plus prerequisites as courses and as knowledge;
- beginner-to-advanced progression;
- Python and TypeScript/JavaScript examples;
- a glossary;
- official documentation references.

Responsible AI, privacy and security are taught as a dedicated module or as at least three lessons in each course, and they recur in finals and capstones.

## Scope decisions

- **No proposed course already existed**, so none was replaced. One overlapped a planned outline:
  - `content/drafts.js` held an unwritten outline, `ai-agents-automation` ("AI Agents and Automation").
  - Rather than add a near-duplicate, AI Agent Engineering was written as that course, keeping its id. It keeps the outline's four themes and its capstone idea.
  - The outline entry was removed, as the drafts header instructs.
- **Partial overlaps, handled by prerequisite and in-app links rather than repetition:**
  - `llms-explained` module 5 (RAG, chunking, citations, evaluating LLM systems) overlaps RAG and Evaluation.
  - `prompt-engineering-fundamentals` (rubrics, evaluation sets) overlaps Evaluation.
  - The planned outlines `advanced-prompt-engineering` and `building-with-ai-apis` overlap Evaluation. When those are written, their evaluation sections should link to `llm-evaluation-observability` rather than re-teach it.
- **Shared files changed:**
  - `content/roster.js`: three new ids.
  - `content/drafts.js`: one outline removed.
  - `src/data/catalog.generated.js`: regenerated with `npm run build:catalog`.
  - `tests/ai-engineering.test.mjs`: new.
- **Not changed:** platform code, schema, styles and dependencies.
- **Track field:** `track: "AI Engineering"` lets the catalogue filter the four courses (`#/courses?track=AI%20Engineering`). The field already exists and is optional.

## Version-sensitive content (check before publishing)

- **MCP** is taught against specification **2026-07-28**, which `/specification/latest` resolves to as of 2026-12-16.
  - That revision removed the `initialize` handshake and protocol sessions (`Mcp-Session-Id`), added `server/discover`, and deprecated Roots, Sampling and Logging. These changes were confirmed in the official changelog.
  - Older, handshake-based revisions are taught as a compatibility topic.
  - The SDK snippets follow the official Python SDK v2 and TypeScript SDK documentation as read on 2026-12-16.
- **OpenTelemetry generative-AI semantic conventions:**
  - They now live in `open-telemetry/semantic-conventions-genai` and are marked Development.
  - Attribute names carry an "as of December 2026" note, and no quiz key depends on an exact `gen_ai.*` name.
- **OWASP Top 10 for LLM Applications:** the courses cite the **2025** edition's item numbers and say that a 2026 edition exists. Re-map the item numbers if the courses are moved to the 2026 list.
- **Anthropic SDK snippets:**
  - They use the model id `claude-opus-5-5` and the shapes from the current Claude API reference.
  - They avoid `temperature`, `budget_tokens`, assistant prefill and forced `tool_choice`, all of which are rejected on current models.

## Verification

All of the review below was done by AI agents and by automated checks. **No human expert has reviewed these courses yet.**

| Check | Result |
|---|---|
| `npm run check` (catalogue sync, `validate-content` on all 58 courses, all tests) | pass: 112/112 tests, 0 errors |
| Published bar for draft courses: `validateCourse({...c, status: "published"})` gives zero errors and zero warnings, with 15–25 lessons and under 40 h each (`tests/ai-engineering.test.mjs`, 6 tests) | pass |
| Every runnable code exercise: reference solution passes its own tests, and the starter fails them (`validate-content`) | pass, 46/46 |
| Code exercises re-validated with Python 3.12.16 as `python3` (matching Pyodide's 3.12) | pass |
| Every `predict` exercise run under `python3`/`node`, with output matching `accept` | pass |
| Every `code` question run once with each accepted answer substituted | pass |
| Every `debug` question run before and after the fix, with a visible change in output | pass |
| Every fenced code block in lesson bodies parsed; self-contained ones executed and their printed output compared with the lesson text | pass. Blocks that need an SDK (`anthropic`, `mcp`, `voyageai`, `opentelemetry`, Node MCP SDK) are syntax-checked only. |
| Answer-cue lint (port of the remediation `assessment-lint`: length-rank balance, justification cue, multi-select exclusion, letter references, feedback coverage) | 0 failing checks in all four courses. Key-is-longest share is 0.21–0.27. |
| Blind answer-key review, round 1: an independent agent answered every auto-scored question from the lesson text only, with keys stripped and options shuffled | 85/85, 84/84, 84/84 and 77/78 agreement. The one disagreement (an ordering item) was rewritten. |
| Blind review, round 2: a separate agent re-answered the 88 questions rewritten after round 1 | 88/88 agreement |
| Blind review of exercise keys and short answers: a third pass answered the 17 keyed classify/match/order exercises and reviewed 13 short-answer model answers, keys withheld | 88/88 item placements agree. 13/13 model answers judged correct. Items with a second defensible answer (eval x5.3, x1.3; RAG x1.1, x4.3; agents x1.1; several role items) were reworded afterwards. |
| Fixes from the blind reviews | Round 1 and round 2 findings resolved: ambiguous items, about 10 lesson-text errors (including a misstated latency share, an inverted sentence and an OpenTelemetry requirement level), sourcing of 3 claims attributed to Anthropic, and giveaway distractors in about 70 questions replaced with real misconceptions. Edits made after round 2 passed the gate, validation and lint. |
| Blind review, round 3: a fresh agent re-answered the 25 questions and 10 exercises changed after round 2 and the exercise review, against the current lesson text | 79/80 agreement. The disagreement (agents m5.2: duration appears on both model and tool spans) was fixed by narrowing the option to retries. A conflict between an SDK rule of thumb and the spec's explicit error list (MCP lesson 2.3) was resolved in favour of the spec, which was re-checked against the 2026-07-28 tools page. The RRF arithmetic in RAG m2.3 was recomputed independently. These last two fixes passed the gate and lint, and were not re-reviewed blind. |
| External links: 98 distinct reference URLs, fetched 2026-12-16 | 98/98 return 200. A further 13 `*.example` addresses inside code samples are illustrative by design. |
| Headless browser (Playwright, Chromium headless shell), live catalogue | all four courses are listed under the track, labelled "In development", and their lesson routes expose no lesson text. No page errors. |
| Headless render of all 106 pages (lessons, module assessments, finals, projects) in a throwaway copy with status set to published | no page errors. The one flag is a false positive: a markdown sample shown inside a code block. |

Not run: `npm run test:rules`. These are Firestore emulator tests that need a JDK, and these content-only changes don't touch Firestore.

## Limitations

- **AI review only.** Keys, facts and pedagogy were checked by independent AI agents and by execution, not by subject-matter experts or real learners. Treat the blind-review agreement as strong evidence that the keys are consistent, not as proof that they are correct.
- **SDK code is not executed.** Lesson snippets that call real SDKs or networks were parsed but not run. Installing the SDKs was out of scope. Their APIs were checked against the official READMEs and docs on 2026-12-16.
- **Exercises use mocks.** Browser exercises can't make network calls, so agent loops, MCP servers and retrievers in exercises are scripted or stdlib-only. Learners meet real models only in the capstones.
- **Python version.** Browser exercises run on Pyodide 0.27 (Python 3.12). Validation was re-run under CPython 3.12.16, but not inside Pyodide itself.
- **Fast-moving specifications.** MCP, OpenTelemetry's generative-AI conventions and the OWASP list are all changing. Content is dated where it matters.
- **Self-assessed parts.** Capstones and `short`/`reflect` items are self-assessed, as everywhere in the Academy.
- **Lesson length.** Lesson bodies are about 530–750 words, at the lower end of the 450–900 house range.

## Recommended improvements before publishing

1. Have a human subject-matter reviewer for each course read it, focusing on the MCP authorization lessons, the evaluation statistics (Wilson interval, Cohen's kappa, sign test) and the security lessons.
2. Run every SDK snippet once in a real environment with the Anthropic, MCP Python v2 and TypeScript SDKs and OpenTelemetry installed. Record the package versions in the lessons.
3. Run each exercise once in the browser on Pyodide 0.27 (the Labs runner) to confirm it works there, not only under CPython 3.12.
4. Pilot each course with a few learners and check timing against the computed hours.
5. Add an `ai-engineering` pathway to `src/data/pathways.js`, in the order agents → RAG → MCP → evaluation, once the courses are published.
6. Re-verify the MCP specification revision, the OpenTelemetry convention status and the OWASP edition on the day of publication.

## Publishing (after review)

For each approved course:
1. Change `status: "draft"` to `"published"`.
2. Run `npm run build:catalog` and then `npm run check`.
3. Update `tests/ai-engineering.test.mjs`, which currently asserts draft status: change it to assert `published`.

Merging to `main` deploys GitHub Pages, so merge only with the owner's approval. Drafts are hidden in the UI, but once on `main` the raw `content/courses/<id>.js` files are publicly fetchable, so merging before review exposes unreviewed text.
