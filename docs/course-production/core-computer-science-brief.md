# Core Computer Science expansion — authoring brief

Branch `courses/core-computer-science-expansion`. Four university-preparatory courses in School C (`school: "cs"`), track `"Core Computer Science"`. All four stay **`status: "draft"`**: the catalogue lists them as "In development" and the app never serves their lessons. They must nevertheless meet the full publication bar, so publishing later is a one-word change after human review.

| File | Title | Level | Prerequisite courses | Replaces |
|---|---|---|---|---|
| `operating-systems-fundamentals.js` | Operating Systems Fundamentals | intermediate | `programming-fundamentals`, `python-for-beginners` | the "Operating systems" unit of the `cs-fundamentals` outline |
| `computer-networks.js` | Computer Networking | intermediate | `programming-fundamentals`, `python-for-beginners` | the `computer-networks` draft outline (same id, so roster and pathway links keep working) |
| `compilers-interpreters.js` | Compiler and Interpreter Fundamentals | intermediate | `programming-fundamentals`, `python-for-beginners` | the "Compilers and interpreters" unit of the `cs-fundamentals` outline |
| `advanced-algorithms-data-structures.js` | Advanced Data Structures and Algorithms | advanced | `algorithms-data-structures` | — builds on the published intermediate course and must not repeat it |

No `code` field: the catalogue map's DFA codes for School C are not known here, and inventing one would collide later.

## Audience and voice

Learners moving from secondary school towards first-year university study. Assume they can write Python functions, loops, lists and dicts, and know school algebra. Do not assume calculus, discrete maths or C.

- Explain **how it works inside**, not just what it is called. Every lesson walks through a mechanism step by step (the state before, the operation, the state after).
- Each lesson states the **cost**: time/space complexity, latency, throughput or memory overhead, as relevant, and at least one **trade-off** ("X is faster but costs Y").
- Each lesson names at least one **real system** where the idea matters (Linux, CPython, V8, TCP in every browser, PostgreSQL B-trees, git, etc.). Only state facts you are sure of. No invented statistics, dates, versions or quotes.
- Name one common **misconception** and correct it.
- Plain English, "you", short sentences, define jargon on first use, no emoji, no "In this lesson we will…" padding.

## Lesson shape (checked by `check-core-cs-course.mjs`)

Every lesson has:

1. `objectives` (2–4, observable verbs), `keyTerms` (3–6), `takeaways` (2–4).
2. `body`: 650–1100 words of prose (hard limits 450–1300; code is not counted), starting at `##` headings. It must contain:
   - at least one **diagram** as a fenced ` ```text ` block (ASCII/box drawing: memory layouts, state machines, packet headers, trees, timelines, pipeline stages). Keep diagrams ≤ 72 characters wide.
   - a section headed exactly `## Worked example` that solves a concrete problem with real numbers, line by line.
   - code where the topic is technical. Fenced ` ```python ` and ` ```javascript ` blocks are **executed by the checker as standalone programs** (python3 -I / node, 5 s limit, exit code 0). So every such block must be complete and runnable: standard library only, no input(), no network beyond `127.0.0.1`, no files outside a `tempfile` directory, deterministic output (seed any randomness).
   - When you show what a program prints, put a ` ```output ` block **immediately after** it. The checker compares it to the real stdout, so never type outputs by hand: run the code and paste.
   - Fragments that cannot run standalone (C, shell sessions, pseudo-code, grammar notation, assembly, HTTP messages) use ` ```c `, ` ```bash `, ` ```text `, etc., which are not executed.
3. `exercise`: every lesson has one. Across a course aim for ≥ 50% runnable `code` exercises (mostly Python, some JavaScript), the rest `predict`, `order`, `match`, `classify`. `predict` code is executed and the accepted answer must equal its real output.
   - Code exercises run in the browser: Python in **Pyodide (CPython 3.12)**, JavaScript in a Web Worker. So: Python ≤ 3.12 syntax, standard library only, **no threading, multiprocessing, sockets, os.fork or subprocess** in exercises; JavaScript synchronous only (no timers, promises or DOM).
   - `tests` are Python/JS boolean expressions evaluated after the learner's code. Write 3–6 tests that check edge cases, not just the happy path. The starter must not already pass.
   - `hints`: 2–3 progressive hints.
4. `check`: 1–3 knowledge-check questions.

## Module and course shape

- 5 modules × 4 lessons = **20 lessons** (ADS may have 21; hard range 15–25).
- Module `assessment`: 6 questions, `passMark: 0.7`, ≥ 4 auto-scored, mix of `single`, `scenario`, `multi`, `fill`, `code`, `debug`, `order`, at most one `short`.
- `final`: 14 questions covering every module, `passMark: 0.7`, at least 5 question types.
- `project` (capstone): a substantial build with `requirements` (≥ 5), `milestones` (≥ 4, each with observable checks), `testCases` (≥ 5 with concrete inputs and expected results you have **computed by running code**), `rubric` (≥ 4 criteria), realistic `estimatedMinutes` (600–1000), `stretch` (2–3).
- Course fields: see `docs/CONTENT_SCHEMA.md`. `updated: "2026-12"`, `version: 1`, `track: "Core Computer Science"`, `school: "cs"`, 6–10 `tags`, 5–8 `skills`, 5–8 `objectives`, `glossary` 12–20 terms, `resources` 3–6.

## Answer-key integrity (enforced)

- Every `single`, `scenario` and `multi` question has a `feedback` entry per option explaining why that option is right or wrong. Options are shuffled on screen, so feedback and `explain` must **never** name an option by letter or position ("option B", "the first answer").
- **Length must not give the answer away.** Make distractors the same length and specificity as the key. Across a course the key must be the longest option in ≤ 40% of choice questions, and no assessment may be passable by always choosing one length rank. Vary which rank the key holds (sometimes shortest, sometimes middle).
- Avoid "all of the above"/"none of the above". Avoid absolute words (always/never) only in distractors.
- Distractors must be plausible misconceptions a real learner holds, not jokes.
- Every numeric answer (page-table sizes, subnet ranges, checksums, effective access times, DP table values, parse results) must be **computed by running code**, not mental arithmetic. `fill` and `code` questions list every reasonable accepted form (e.g. `"0x1F"`, `"31"`).

## References (only these kinds of URL)

Official docs and stable well-known references only. Suitable: docs.python.org, developer.mozilla.org, rfc-editor.org (RFC pages, e.g. `https://www.rfc-editor.org/rfc/rfc9293`), man7.org Linux man pages, kernel.org docs, pages.cs.wisc.edu/~remzi/OSTEP/ (Operating Systems: Three Easy Pieces, free), craftinginterpreters.com, en.wikipedia.org articles, postgresql.org docs, sqlite.org. Do not cite a URL you are not certain exists.

## Verification commands (run until both are clean)

```bash
node scripts/validate-content.mjs content/courses/<id>.js
node docs/course-production/check-core-cs-course.mjs content/courses/<id>.js
```

The first validates the schema and executes every code exercise (solution must pass, starter must not). The second applies this brief: publication bar with zero errors and zero warnings, lesson shape, executes every body program and compares shown outputs, verifies predict answers, and checks feedback and length cues.

## File rules

- One file per course in `content/courses/`, `export default { ... }`, data only, no imports or functions. Lesson bodies are template literals: escape backticks as `` \` `` and `${` as `\${`. Watch backslashes in regex/escape examples inside template literals (`\\n` in source to show `\n`).
- Writers touch only their own course file. Roster, drafts, pathways, the generated catalogue and tests are handled by the coordinator.
