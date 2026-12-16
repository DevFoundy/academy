# Authoring brief: Software Engineering expansion

- **Branch:** `courses/software-engineering-expansion` (worktree `../academy-wt-swe`), cut from `origin/main` 79f17d5
- **Status:** every course stays `status: "draft"`. The catalogue then shows each one as "In development" with its module outline, and the app never serves its lessons. Publishing is a separate, reviewed step.
- **Course fields:** `track: "Software Engineering"`. There is no `code`: the DFA course map was not available, and codes must not be invented.
- **Checker:** `docs/course-production/check-swe-course.mjs`. It applies the *published* bar to these drafts and executes every snippet. See "Definition of done".

## Why these four courses

The request asked for Software Architecture and System Design, Object-Oriented Design Patterns, Software Testing and Quality Assurance, and Clean Architecture and Maintainable Code. The planned library (`content/roster.js`, `content/drafts.js`) already contains `testing-debugging`, "Software Testing and Debugging" (School B, in development). Its outline covers unit, integration and end-to-end tests, TDD and debugging. A testing and QA course would duplicate it. As instructed, that subject was replaced with an equally valuable one:

- **Chosen:** Refactoring and Legacy Code (`refactoring-legacy-code`). Most professional work changes existing code. This course owns characterisation tests, seams, safe refactoring, debugging unfamiliar code, and incremental migration. No other planned course covers that ground. The only shared idea with `testing-debugging` is characterisation testing, which is a legacy-specific technique.
- **Rejected:** Code Review and Engineering Collaboration. It overlaps `git-and-github` (pull requests) and `open-source-collaboration`. Code review is taught inside the four courses instead.
- **Rejected:** Domain-Driven Design. It is valuable, but more theoretical. It also overlaps the boundary material in both architecture courses.

| id | Title | School | Level | Prerequisites (roster ids) |
|---|---|---|---|---|
| `software-architecture-system-design` | Software Architecture and System Design | cs | advanced | `javascript-fundamentals`, `databases-sql` |
| `object-oriented-design-patterns` | Object-Oriented Design Patterns | programming | intermediate | `javascript-fundamentals` |
| `refactoring-legacy-code` | Refactoring and Legacy Code | programming | intermediate | `javascript-fundamentals`, `git-and-github` |
| `clean-architecture-maintainable-code` | Clean Architecture and Maintainable Code | programming | intermediate | `object-oriented-design-patterns` |

## Topic ownership (teach once, link elsewhere)

Each topic has one owning course. The others may mention it in a sentence and link with `[title](#/course/<id>)`, but they must not re-teach it.

| Topic | Owner | Others mention |
|---|---|---|
| Quality attributes, trade-off analysis, capacity estimation | Architecture | Clean (maintainability as one attribute) |
| Monolith / microservices / event-driven styles | Architecture | Clean (modular monolith inside one codebase) |
| Data: replication, partitioning, consistency, caching | Architecture | none |
| Retries, idempotency, circuit breakers, rate limiting, outbox, sagas | Architecture | none |
| Observability, SLOs, incident response, postmortems | Architecture | Refactoring (logging to understand legacy behaviour) |
| ADRs and C4 diagrams | Architecture | Refactoring, Clean (link to it) |
| SOLID and composition over inheritance | Patterns | Clean (applies it at module level) |
| GoF-style patterns and anti-patterns | Patterns | Refactoring ("replace conditional with polymorphism" links to Strategy/State) |
| Text UML (class/sequence) for communicating designs | Patterns | none |
| Code smells, refactoring mechanics, characterisation tests, seams | Refactoring | Clean (links to it) |
| Debugging method, `git bisect`, history as evidence | Refactoring | Architecture (debugging *distributed* systems only) |
| Strangler fig, branch by abstraction, expand/contract, feature flags | Refactoring | Architecture (evolution, one paragraph) |
| Tech-debt prioritisation (hotspots) | Refactoring | Clean |
| Naming, functions, error-handling design, comments and code-level docs | Clean | Refactoring |
| Cohesion/coupling, module boundaries, dependency rule, ports and adapters | Clean | Architecture (system level only) |
| Designing for testability (pure core, fakes at boundaries) | Clean | Refactoring (seams) |
| Linters, formatters, conventions, review checklists | Clean | Refactoring (landing refactor PRs) |

The brief's cross-cutting requirements are met as follows:
- **Debugging:** Architecture M5, Refactoring M4.
- **Refactoring:** Refactoring M3, Patterns M6.
- **Documentation:** Architecture M6, Clean M2, Refactoring M6, Patterns M6.
- **Collaboration:** Architecture M6 (design review), Refactoring M6, Clean M6, Patterns M6.
- **Trade-offs:** every course. Each lesson that teaches a technique states when *not* to use it.

## Structure (all four courses)

- **Modules and lessons:** 6 modules of 3 lessons, so 18 lessons. A module may have 2–4 lessons when the topic demands it, but the course must have 15–25 lessons in total.
- **Lessons:** 550–850 words of prose (the checker allows 450–950), plus code.
  - Structure: a concrete problem, then the idea, then a worked example, then trade-offs. Include a `## Common mistakes` or `## When not to use it` section where it fits.
  - Each lesson has 2–4 objectives, 2–4 takeaways and at least 2 keyTerms.
  - Each lesson has 2–3 `check` questions, each choice question with per-option `feedback`.
  - Each lesson has one exercise. Across the course, use at least 4 runnable `code` exercises (6+ is better). Mix in `predict`, `classify`, `match`, `order` and `reflect`.
- **Diagrams:** at least 5 per course, as ` ```text ` fences of ASCII boxes and arrows, at most 64 characters wide so they fit on mobile. Raw HTML and images are not available.
- **Module assessments:** 5–8 questions, at least 3 types each, mostly auto-scored. The course as a whole must use at least 5 question types, including `debug` and `code` where the topic is code.
- **Final assessment:** 12–15 questions covering every module.
- **Capstone:** a portfolio piece.
  - At least 6 testable requirements, at least 4 milestones with observable checks, at least 4 test cases and a rubric with at least 5 criteria.
  - 2–4 stretch goals.
  - `estimatedMinutes` between 600 and 1200.
  - Each capstone must produce something the learner can show: a repository with tests, plus a design document, ADRs or a README.
- **Supporting material:** at least 12 glossary terms. At least 4 resources, from the allowed domains in `docs/CONTENT_SCHEMA.md`, plus martinfowler.com, refactoring.com, c4model.com, adr.github.io, sre.google and the official docs of named tools. Every URL is fetched before commit, and dead links are removed.

## Code rules (everything must run)

- **Language:** JavaScript, which runs in a Web Worker in the app and in `node:vm` in the checker. Python and SQL are allowed where they teach better.
- **Browser-safe JS only:**
  - no `require` or `import`/`export`, no `fetch`, timers, `process` or DOM;
  - code is synchronous;
  - simulate time with an injected clock object rather than using timers. This also teaches a good design habit.
- **Python:** standard library only, and syntax that works on 3.11 (Pyodide).
- **Body fences:** every ` ```javascript ` or ` ```python ` fence in a body must run on its own.
  - When a fence prints, end it with an `// Output:` comment block. The checker compares it exactly with what the code prints.
  - Deliberately broken or partial fences must be listed in `docs/course-production/swe-snippets/<id>.json` with a reason, or with `{ "prepend": [n] }` to run them after an earlier fence. Keep that list short.
- **Questions:**
  - `predict` exercises are executed. The real output must equal an `accept` entry.
  - `code` questions are executed with each accepted answer substituted, so make the snippet a complete program.
  - `debug` questions are executed with `fix` applied.
- **Code exercises:** the validator runs the solution against its tests. The starter must *fail* at least one test.

## Question-writing rules (answer-cue lint)

The app shuffles options, so position does not matter. Length and wording do, and the lint enforces these limits:

- The correct option is the strict longest in at most 40% of choice questions. Each length rank holds 10–40% of keys. Write distractors of similar length and detail, and sometimes make the key the shortest.
- Do not attach a reason ("because…", "so that…", "to avoid…") only to the key. Either give reasons to several options or to none.
- Multi-selects:
  - have 4–6 options, and usually 2–3 of them are correct;
  - the wrong options must not be exactly the longest or exactly the shortest ones;
  - no more than 40% may have exactly one wrong option.
- Never name an option by letter or position in `feedback`/`explain`, and never use "all/none of the above".
- Distractors are real misconceptions practitioners hold, not jokes.

## Definition of done (per course)

```bash
node scripts/validate-content.mjs content/courses/<id>.js
ASSESSMENT_LINT=<copy of remediation scripts/assessment-lint.mjs> node docs/course-production/check-swe-course.mjs content/courses/<id>.js
```

Both commands must report zero errors. After that, the coordinator rebuilds the catalogue and runs `npm run check` on the whole tree.
