# Completion report: Software Engineering expansion (draft)

- **Branch:** `courses/software-engineering-expansion`, in worktree `../academy-wt-swe`, cut from `origin/main` 79f17d5. It is local only: nothing has been pushed, merged or deployed.
- **Status:** all four courses are `status: "draft"`. The catalogue lists them as "In development" and shows only the module outline. Lesson URLs return "still in development".
- **Authoring brief:** [software-engineering-brief.md](software-engineering-brief.md). It records scope ownership, structure, code rules and question-writing rules.
- **Checker:** [check-swe-course.mjs](check-swe-course.mjs).

## Changes to shared files (only what integration needs)

| File | Change |
|---|---|
| `content/roster.js` | Added 4 ids: 3 in School B, 1 in School C |
| `src/data/catalog.generated.js` | Regenerated with `npm run build:catalog` |
| `content/courses/*.js` | 4 new course files |
| `docs/course-production/` | This report, the brief and the track checker |

Not changed: app code, schema, tests, pathways, drafts, other courses, Firebase. No `code` (DFA) field was set because no DFA course map was available and codes must not be invented. Every course has `track: "Software Engineering"`.

## Duplicate subject resolved

"Software Testing and Quality Assurance" duplicated the planned course `testing-debugging` ("Software Testing and Debugging", School B, in development). Its outline covers unit, integration and end-to-end testing, TDD and debugging. That subject was replaced with **Refactoring and Legacy Code**. The reasons, and the two alternatives that were rejected (Code Review and Engineering Collaboration; Domain-Driven Design), are in the brief. Testing appears in the new courses only where it serves another topic: characterisation tests and seams for legacy code, and fakes and contract tests at architectural boundaries. General test technique stays with `testing-debugging`.

The other three requested subjects have no duplicate among the 54 published courses or the 19 drafts.

## Course coverage

| Course | School / level | Prerequisites | Lessons | Prose words (per lesson) | Questions (final) | Exercises | Hours* | Capstone |
|---|---|---|---|---|---|---|---|---|
| `software-architecture-system-design` | cs / advanced | javascript-fundamentals, databases-sql | 18 | 11,339 (583–707) | 93 (13) | 7 code, 2 predict, 2 classify, 2 match, 2 order, 3 reflect | 21 | Architecture design package (900 min) |
| `object-oriented-design-patterns` | programming / intermediate | javascript-fundamentals | 18 | 10,746 (559–689) | 86 (14) | 8 code, 4 predict, 2 classify, 2 match, 1 order, 1 reflect | 21 | Sketchboard, an extensible whiteboard editor core (900 min) |
| `refactoring-legacy-code` | programming / intermediate | javascript-fundamentals, git-and-github | 18 | 10,692 (551–671) | 88 (15) | 7 code, 3 predict, 3 classify, 2 match, 2 order, 1 reflect | 18 | Rescue a legacy module (720 min) |
| `clean-architecture-maintainable-code` | programming / intermediate | object-oriented-design-patterns | 18 | 10,655 (555–705) | 88 (14) | 8 code, 1 predict, 5 classify, 2 match, 1 order, 1 reflect | 21 | A clean application core for a small product (900 min) |

\*Hours come from `courseStats`: content time plus the capstone. Totals: 72 lessons, 43,432 prose words, 355 questions, 72 exercises (30 runnable code exercises).

Every course has 6 modules of 3 lessons. Each lesson has objectives, key terms, takeaways, 2–3 knowledge checks and one exercise. Each module assessment has 5–8 questions of at least 3 types. The final covers every module. Every choice question has feedback for each option. Each course uses all 8 question types. The courses have between 12 and 16 ASCII diagrams each, none wider than 64 characters.

### Syllabi

**Software Architecture and System Design**
1. What architecture is for: decisions and trade-offs; quality-attribute scenarios, latency budgets and availability; back-of-the-envelope capacity estimation
2. Architectural styles: layered and modular monoliths; microservices (real costs, boundaries); event-driven systems and messaging
3. Data at scale: choosing storage by access pattern; replication, partitioning and consistency; caching
4. Communication and reliability: timeouts, retries and idempotency keys; circuit breakers, bulkheads and rate limits; outboxes, sagas and effectively-once processing
5. Running systems in production: observability, SLIs, SLOs and error budgets; debugging distributed systems and incident response; security boundaries and deployment strategies
6. Documenting and evolving architecture: ADRs and C4 diagrams; fitness functions; a full design walkthrough and review

**Object-Oriented Design Patterns**
1. Principles: responsibilities and encapsulation; composition over inheritance; SOLID in practice
2. Creational: factories and registries; Builder and value objects; Singleton vs dependency injection
3. Structural: Adapter and Facade; Decorator and Proxy; Composite
4. Behavioural I: Strategy; Observer; Command (undo/redo)
5. Behavioural II: State vs state machines; Template Method, hooks and generators; Chain of Responsibility and middleware
6. In practice: anti-patterns and over-engineering; refactoring toward and away from a pattern; text UML, reviews and design decisions

**Refactoring and Legacy Code**
1. Understanding legacy code: what makes code legacy; reading an unfamiliar codebase; code smells
2. Safety net: characterisation and golden-master tests; seams; sprout and wrap
3. Mechanics: small safe steps; simplifying conditionals; taming data and state
4. Debugging: a scientific method; `git bisect` and history as evidence; logging and assertions
5. Large-scale change: strangler fig and branch by abstraction; expand/contract; feature flags and deleting dead code
6. Team: tech-debt hotspots; reviewing and landing refactors; documenting what you learned

**Clean Architecture and Maintainable Code**
1. What maintainable means: cost of change and measurement; names; functions
2. Errors, state and documentation: error-handling design; immutability; comments and code-level docs
3. Modules and boundaries: cohesion, coupling and information hiding; package by feature vs by layer; dependency direction and cycles
4. Clean Architecture: the dependency rule; ports and adapters; when it is overkill
5. Testability: functional core, imperative shell; fakes and contract tests; tests that survive design changes
6. Team practice: formatters, linters and static analysis; code review; sustaining quality in CI

### How the brief's cross-cutting requirements are covered

- **Trade-offs:** every lesson, usually in a "When not to use it" section.
- **Debugging:** Architecture M5 (distributed systems); Legacy M4 (method, `git bisect`, logging); `debug` questions in all four courses.
- **Refactoring:** Legacy M3–M5; Patterns M6.
- **Documentation:** Architecture M6 (ADRs, C4); Clean M2 (code-level docs); Legacy M6 (READMEs, decision logs, runbooks); Patterns M6 (text UML).
- **Maintainability:** all of Clean; Legacy M6 (hotspots).
- **Collaboration:** Architecture M6 (design review); Patterns M6 (pattern names in review); Legacy M6 (landing refactors); Clean M6 (review checklists, conventions).

## Validation results (final run)

| Check | Result |
|---|---|
| `npm run check`: catalogue `--check`, `validate-content` (all 58 files), `node --test` | Catalogue up to date; 58/58 course files valid; **106/106 tests pass** (baseline on `origin/main` was also 106/106) |
| `check-swe-course.mjs` with the published bar applied to the drafts | 4/4 pass, 0 errors, 0 warnings |
| Lesson-body code fences executed | 122 JS/Python fences run (120 with exact `// Output:` comparison); 0 allow-listed |
| `predict` exercises executed | 10/10 outputs match an accepted answer |
| `code` questions run with each accepted answer | 16/16 pass |
| `debug` questions run with the fix applied | 22/22 run |
| Code-exercise solutions vs tests (validator) | 30/30 pass; every starter fails at least one test |
| Answer-cue lint (`scripts/assessment-lint.mjs` from unmerged `fix/audit-remediation`, run from a scratch copy) | All checks pass for all 4: length rank, test-wise learner, justification and reason gap, multi-exclusion, feedback coverage, letter references, duplicates |
| Markdown render (app renderer, `src/core/markdown.js`) | 158 blocks render with no leftover syntax after fixing 6 bold-plus-code bullets |
| External links | 30 unique URLs, all HTTP 200 (curl, 2026-12-16) |
| Headless browser (Playwright, Firebase config stubbed) | Draft course page renders with the "In development" banner and syllabus; lesson route blocked; no console errors; no horizontal overflow at 375 px |

### Independent accuracy review

After authoring, a separate reviewer re-ran all code in each course and checked its facts, arithmetic, attributions and answer keys. Findings:

| Course | High | Medium | Low | Fixed | Left (reason in review) |
|---|---|---|---|---|---|
| Architecture | 0 | 2 | 5 | 4 | 3 low: illustrative simplifications |
| Patterns | 0 | 2 | 7 | 6 | 3 low: loose paraphrase, test strength |
| Legacy | 0 | 3 | 3 | 6 | 0 |
| Clean | 1 | 2 | 8 | 8 | 3 low |

**Notable fixes:**
- **Clean:** a "behaviour-preserving" refactor example had in fact changed behaviour (high).
- **Legacy:** a `git bisect` diagram showed an impossible search; the expand/contract lesson backfilled before the dual-write deploy, which leaves stale rows; a bisect ordering key was not the only valid order.
- **Architecture:** two ordering keys contradicted their lessons.
- **Patterns:** a Liskov multi-select had a defensibly correct distractor; the course said listener order is never guaranteed.

## Remaining issues and limits

1. **No human review yet.** Authoring and review were both done by AI agents, so this is AI self-review and must not count as expert review. The courses should stay in draft until a human engineer has read them. Before publishing, prioritise the attributions:
   - Feathers, Fowler, Martin, Cockburn, Nygard, Brewer and Abadi were checked from the reviewers' knowledge, not against the primary books;
   - for the Norvig talk, the course says only "a well-known talk".
2. **No DFA codes.** Assign codes from the course map before publishing.
3. **Unmerged lint.** The answer-cue lint lives on the unmerged `fix/audit-remediation` branch. If that branch merges, `tests/assessment-cues.test.mjs` will start covering these courses, but only once they are published, because it filters on status.
4. **Draft status hides most of the content.** The validator and tests do not apply the 350-word or question-type rules to drafts. `check-swe-course.mjs` is the only gate that holds these courses to the published bar. Re-run it after any edit.
5. **Snippets run in Node, not in the app.** The checker runs them in Node `vm` and in local Python 3.15. The app runs exercises in a Web Worker and in Pyodide. Every snippet is synchronous, uses no imports, and uses no Python syntax newer than 3.11. Even so, nothing has run in Pyodide.
6. **Capstones are self-checked by learners,** as for every Academy course.
7. **Known low-severity items were left alone** (see the review table). For example, Clean M1's `returnTool` throws on a precondition, while later modules return a result object for the same case. That inconsistency is defensible but could be harmonised.
8. **Pathways not changed.** Adding these courses to the "Become a Software Developer" pathway (or a new one) is a separate decision.

## Reproduce

```bash
npm run build:catalog && npm run check
ASSESSMENT_LINT=/path/to/assessment-lint.mjs node docs/course-production/check-swe-course.mjs content/courses/<id>.js
```

`assessment-lint.mjs` comes from `git show fix/audit-remediation:scripts/assessment-lint.mjs`. Its import must point at this tree's `scripts/validate-content.mjs`.
