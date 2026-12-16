# Frontend & Design expansion: completion report

Branch `courses/frontend-design-expansion` (worktree `academy-wt-frontend-design`, based on `origin/main` 79f17d5). Date: 2026-12-16. **All four courses are `status: "draft"`. Nothing is merged, pushed or deployed.**

Related files:
- Authoring brief: [`frontend-design-brief.md`](frontend-design-brief.md)
- Sourced version facts: [`frontend-design-version-facts.md`](frontend-design-version-facts.md) (every claim has its official URL)
- Per-course checker: [`check-frontend-course.mjs`](check-frontend-course.mjs)
- Track test: `tests/frontend-design.test.mjs`
- Off-app example harness: `tests/frontend-examples/`

## 1. Catalogue changes (overlap replacement)

| Before | After | Why |
|---|---|---|
| Draft outline `typescript-app-development` (TypeScript for Application Development) | Removed; replaced by the course `typescript-professional-development` | Same subject |
| Draft outline `modern-frontend` (components, state, routing, a11y, perf budgets) | Removed; replaced by `advanced-react-state-management` (components, state) and `web-accessibility-performance` (a11y, performance) | Its whole outline is covered by the two new courses |
| Draft outline `digital-product-design`: outline item "Design systems" | Item replaced by "Product strategy and roadmaps"; the outline stays | Only its design-systems strand overlapped; `uiux-design-systems` now covers it |
| Pathway `full-stack-web`: step `modern-frontend` | Steps `typescript-professional-development`, `advanced-react-state-management` | The old ID no longer exists |
| — | New pathway `frontend-engineer`: html-css-foundations → javascript-fundamentals → uiux-fundamentals → typescript-professional-development → uiux-design-systems → advanced-react-state-management → web-accessibility-performance | Gives the four courses a learning path |

**Published courses were not replaced.** `html-css-foundations`, `javascript-fundamentals`, `uiux-fundamentals` and `digital-classroom-accessibility` are beginner (or educator-focused) courses with learners' saved progress and certificates keyed to their IDs, and merging to main deploys. The new courses are intermediate or advanced, list them as prerequisites, and link to them instead of re-teaching. Deleting or merging a published course would need an explicit decision.

No `code` (DFA number) or `track` was assigned: the programming and creative schools have no codes in the catalogue, and inventing them would be wrong. Add them when the course map assigns numbers.

## 2. The four courses

| | TypeScript for Professional Development | Advanced React and State Management | UI/UX and Design Systems | Web Accessibility and Performance Engineering |
|---|---|---|---|---|
| id | `typescript-professional-development` | `advanced-react-state-management` | `uiux-design-systems` | `web-accessibility-performance` |
| School / level | programming / intermediate | programming / advanced | creative / intermediate | programming / advanced |
| Prerequisites | javascript-fundamentals | javascript-fundamentals, typescript-professional-development | uiux-fundamentals, html-css-foundations | html-css-foundations, javascript-fundamentals |
| Modules / lessons | 5 / 22 | 5 / 21 | 5 / 22 | 5 / 21 |
| Prose words | 12,429 | 13,080 | 12,211 | 15,372 |
| Questions (checks + assessments + final) | 77 (final 13) | 85 (final 13) | 64 (final 12) | 73 (final 13) |
| Question types | 8 | 8 | 8 | 8 |
| Exercises / runnable in app | 22 / 10 JS | 21 / 9 JS | 22 / 9 JS + 3 HTML | 21 / 10 JS + 6 HTML |
| Marked example blocks (`// file:`) | 76 | 45 | 28 (5 TS/TSX, 17 CSS, 6 HTML) | 4 |
| Of which type-checked by `tsc` | 75 TS (+1 JS parsed) | 45 | 5 | 4 |
| Unmarked JS/TS blocks (syntax-checked only) | 0 | 1 | 6 | 14 |
| Vitest spec tests | 28 | 37 (+1 lesson test file) | 7 | 14 |
| Computed hours | 17 | 23 | 22 | 22 |
| Capstone | Migrate a tool-lending library module to strict TypeScript (600 min) | Repair café booking board (960 min) | Ashgrove Valley Libraries: an original design system (960 min) | Audit and remediate a community events listing (900 min) |

Every course has objectives, skills, prerequisites, course resources (6 each), a glossary (16–23 terms), lesson objectives, key terms, takeaways, knowledge checks, a module assessment per module (5–8 questions), a final covering every module, and a capstone with requirements, milestones, test cases, rubric and stretch goals.

### Module outlines

**TypeScript for Professional Development**
1. Foundations for professionals: what TypeScript is (erasure, structural typing); toolchain and tsconfig (TS 6.0 defaults, TS 7.0 native compiler, Node type stripping); inference and annotations; `unknown` and narrowing.
2. Modelling domains: discriminated unions and exhaustiveness; object types and interfaces; literal types, `as const`, `satisfies`; branded types and "parse, don't validate".
3. Generics: generic functions and constraints (`const` type parameters, `NoInfer`); generic types and defaults; utility types; `keyof`, indexed access, mapped types.
4. Type-level programming with restraint: conditional types and `infer`; template literal types; overloads vs unions vs generics; type predicates and assertion functions; when type-level cleverness hurts.
5. Professional practice: async code and errors (Result types); DOM, events and `fetch` with runtime validation; migrating from JavaScript; declaration files and publishing; testing types and CI.

**Advanced React and State Management**
1. Component architecture: render/commit and identity; composition patterns; compound and controlled components; custom hooks.
2. Where state lives: classifying state; colocate, lift, derive; reducers and state machines; immutable nested updates; Context and performance.
3. Effects and external systems: you might not need an effect; cleanup and races; `useEffectEvent`; external stores with `useSyncExternalStore`.
4. Async and server state: a server-state cache; Suspense, `use()` and error boundaries; Actions and forms; optimistic updates with rollback.
5. Performance and scale: measure first (Profiler, Performance Tracks); memoisation and React Compiler 1.0; transitions, deferred values and `<Activity>`; state architecture decisions and testing.

**UI/UX and Design Systems**
1. From UX practice to a system: when you need a system; interface inventory and audit; principles and decision records; measuring UX and system impact; content design and voice.
2. Design tokens: tiers and aliasing; colour systems and themes (`oklch()`, `color-mix()`); type scales and fluid type; space, size, elevation and motion; DTCG 2025.10 format to CSS.
3. Responsive layout systems: intrinsic layout; layout primitives; container queries and subgrid; responsive images and media.
4. Components and maintainable styling: component API design; CSS architecture with cascade layers; interaction states and motion; native accessible patterns (`<dialog>`, `<details>`, `popover`).
5. Governance and adoption: documentation people use; versioning and deprecation; contribution and handoff; testing and measuring adoption.

**Web Accessibility and Performance Engineering**
1. Accessibility engineering foundations: the accessibility tree; WCAG 2.2 conformance; semantic HTML and ARIA; testing strategy.
2. Accessible interaction: keyboard and focus management; forms and authentication; live regions and status messages; custom widgets with APG patterns.
3. Inclusive visual and content design: contrast and colour; resize, reflow and text spacing; motion and pointer (2.5.7, 2.5.8); media, cognitive accessibility and consistent help.
4. Performance fundamentals: how browsers render; Core Web Vitals at the 75th percentile; lab vs field data; performance budgets.
5. Optimisation engineering: images, fonts and resource hints; JavaScript cost and INP (`scheduler.yield()` with fallback); CLS and `content-visibility`; caching and delivery; an audit workflow and CI gate.

### Practical projects (capstones)

- **TypeScript:** the brief contains a starter JavaScript module for a fictional community tool-lending library with five planted bugs. The learner migrates it to strict TypeScript: discriminated-union domain model, branded IDs, typed `fetch` client with runtime validation, a Result-based error model, declaration output, type tests and a migration log.
- **React:** a booking board for a fictional community repair café: a state machine for the repair-item lifecycle, a server-state cache with optimistic updates and rollback against an in-memory mock API, URL state for filters, accessible loading/error/empty states, profiling notes, an architecture decision record and Testing Library tests.
- **Design systems:** a complete design system for a fictional library network (Ashgrove Valley Libraries): audit, principles, a three-tier DTCG token file with two themes, generated CSS custom properties, documented components with states, layout primitives, cascade-layer architecture, an accessibility and usability test plan, and versioning and contribution policy.
- **Accessibility & performance:** a seeded community events listing page (HTML included in the brief) with accessibility and performance defects: a WCAG 2.2 AA audit (issue, criterion, severity, evidence, fix), keyboard and screen-reader test scripts, before/after lab metrics and a field-measurement plan, a performance budget, fixed code and a CI check plan.

All scenarios and organisations are invented; no proprietary product, UI or design system is recreated.

## 3. Version-dependent behaviour

Every version claim sits in a `:::note Version note` callout and comes from `frontend-design-version-facts.md` (official sources, read 2026-12-16) or from an official page the author fetched. Pinned versions verified in the harness: **TypeScript 7.0.2, React/React DOM 19.3.1, @types/react 19.3.4**.

- **TypeScript:** 6.0 default changes (`strict`, `module: esnext`, `target: es2025`, `types: []`) and deprecations; 7.0 is the Go-native compiler (still `tsc`, no compiler API until 7.1, 6.0 deprecations become errors); `satisfies` 4.9, `const` type parameters 5.0, `NoInfer` 5.4, inferred type predicates 5.5, `erasableSyntaxOnly` 5.8; Node type stripping versions and unsupported syntax.
- **React:** 19.0 (Actions, `useActionState`, `useOptimistic`, `use`, `<Context value>`, ref as a prop), 19.2 (`useEffectEvent`, `<Activity>`, Performance Tracks), 19.3 (StrictMode double-invokes effects during hydration, independent transitions, `useSyncExternalStore` fix in hidden Activity trees); React Compiler 1.0 (stable since 7 Oct 2025) and its memoisation guidance.
- **WCAG / ARIA:** the nine WCAG 2.2 criteria, 4.1.1 Parsing removed, WCAG 3 still a Working Draft; "Using ARIA" (source of the first rule of ARIA) is a Discontinued Draft and is cited as such.
- **Core Web Vitals:** thresholds (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at p75), INP replaced FID on 12 Mar 2024, LCP/INP Baseline Newly available with Safari 26.2, CLS still Chromium-only, CrUX soft-navigation plans.
- **CSS Baseline:** container queries, `:has()`, `@layer`, `oklch()`, `color-mix()`, subgrid, `popover`, `:focus-visible`, `prefers-reduced-motion` (widely available); `content-visibility`, view transitions, anchor positioning, `field-sizing` (newly available); `scheduler.yield()` limited availability (taught with feature detection and a fallback).
- **DTCG:** Format 2025.10 is a Final Community Group Report, not a W3C Standard.

## 4. Validation results

| Check | Result |
|---|---|
| `npm run check` (catalogue `--check`, `validate-content`, all root tests) | **115/115 pass**; 58 course files valid. Baseline on main is 106 tests; +9 new frontend tests. |
| `tests/frontend-design.test.mjs` (drafts held to the published bar: zero schema errors/warnings in published mode, 15–25 lessons, ≥ 450 words per lesson, ≥ 75% lessons with exercises, ≥ 5 runnable code exercises, 5–8 / 10–15 questions, ≥ 5 question types, per-option feedback, no letter references, length-rank cues, roster/drafts replacement) | **9/9 pass** (also: no Markdown in plain-text fields, no double-backtick code spans) |
| In-app exercises (validator executes every JS solution against its tests; starters must fail) | **38 JS exercises pass**, no "starter already passes" warnings |
| HTML exercises graded with the app's own `runHtmlChecks` in jsdom (solutions pass all checks, starters fail at least one) | **9/9 pass** |
| Off-app harness `tests/frontend-examples` (`npm test`): 153 marked code blocks extracted, `tsc` strict + `noUncheckedIndexedAccess` with TS 7.0.2 and React 19.3 types; every `@ts-expect-error` demonstration must actually error | **tsc clean**; **97/97 vitest tests pass** (5 spec files) |
| Assessment-cue lint `scripts/assessment-lint.mjs` from the unmerged `fix/audit-remediation` branch, run with drafts included (not committed here) | **All four courses pass every check** (length strategies, justification/reason gap, multi-select one-wrong and exclusion, feedback coverage). An initial run found multi-select cues in three courses; fixed in 6a2874b. |
| Course checker: key length-rank shares (ranks 1–4) | TS 29/28/17/26%; React 25/29/25/20%; DS 26/24/29/21%; A11y-Perf 20/29/20/31% (all within 10–40%) |
| Links | **162 unique URLs** (course resources, lesson resources and inline Markdown links) checked by the coordinator with `fetch` on 2026-12-16: **all HTTP 200** |
| Unmarked JS/TS lesson blocks (not in the harness) | 21 blocks parsed with `node --check`: 19 parse; 2 are deliberate fragments (a two-line JSX excerpt; a type-alias-only snippet), read and confirmed correct by hand |
| Headless UI check (Playwright, headless Chromium, Firebase config stubbed to guest mode) | **Pass.** (1) Draft build: all four course pages say "In development" and offer no Start button; lesson routes return "Not available … still in development". (2) A scratch copy with the four flipped to `published`: all **118 pages** (course page, every lesson, every module assessment, final, capstone) render with an h1, no console errors, no raw Markdown/template artefacts in prose, and no horizontal overflow at 1280 px; a code-heavy lesson per course has no overflow at 375 px. The first run caught one rendering bug (a double-backtick code span, unsupported by the app's inline renderer) and four key-term definitions with backticks (key terms are plain text); both fixed and now guarded by the track test. |

## 5. Remaining issues and risks

1. **Human expert review is still needed.** All content and all reviews so far are AI-authored and AI-checked. The courses should stay in draft until a frontend engineer and an accessibility specialist review them. Then flip `status` to `"published"` (the track test then needs its "stay in draft" assertion inverted).
2. **Claims the authors could not confirm from a fetched page** (worded cautiously in the lessons, but worth a reviewer's eye):
   - React: the compiler memoising at a finer grain than manual memoisation; Zustand/React Redux sharing the subscribe-and-select mechanism of `useSyncExternalStore`; TanStack Query feature names (refetch on focus, cancellation, GC, `onMutate`/`onError`/`onSettled`); the development warning for an optimistic update outside an Action or transition; how `useEffectEvent` shipped before 19.2.
   - TypeScript: typescript-eslint rule names and the TS2775 message text (the error itself is verified by tsc); "node10 is deprecated in 6.0 and an error in 7.0" is inferred from the general 6.0→7.0 rule.
   - Design systems: earlier DTCG drafts writing dimensions as `"16px"` strings; browsers returning focus to the opener when a modal `<dialog>` closes (the lesson says to test it); `@scope`, `forced-colors` and `prefers-color-scheme` carry no Baseline claim.
   - Accessibility & performance: whether a same-page "confirm email" field is in scope for 3.3.7 (the lesson uses the Understanding document's "same activity" wording); the 2.5.2 summary, `<output>`'s implicit status role and "`fetchpriority` is ignored where unsupported" were written from knowledge; `scheduler.yield()` browser list not checked (MDN table did not load).
3. **What the harness cannot verify.** CSS and HTML blocks in lessons get no automated checking at all: 29 CSS blocks (17 marked + 12 unmarked) and 19 HTML blocks (6 marked + 13 unmarked), mostly in the design-systems and accessibility courses. 21 unmarked JS/TS blocks (14 of them in the accessibility course: browser APIs such as `PerformanceObserver` and focus management that need a real browser) are syntax-checked only. Also: jsdom has no layout, so performance metrics and visual claims (contrast in context, reflow, CLS) are verified only as maths in exercises; jsdom has no `showModal()`, so the dialog spec checks the component's focus logic, not native modal behaviour. The accessibility course has only 4 type-checked blocks because most of its code is HTML/CSS.
4. **Some lesson blocks throw on import by design** (TypeScript lessons showing that `any`/`as` compile and then fail). The specs assert the throws; don't import those files elsewhere.
5. **Merge coordination (checked 2026-12-16).** Eight sibling branches (software engineering, backend/cloud, core CS, AI, cybersecurity, data science, DevOps, mathematics) and the game-dev worktree have work in progress. **None of them touches** `modern-frontend`, `typescript-app-development`, `digital-product-design`, `full-stack-web`, `frontend-engineer` or any of the four new IDs, so there is no semantic collision. But all eight edit `content/roster.js` and `src/data/catalog.generated.js`, three also edit `content/drafts.js` (AI, core CS, DevOps) and two edit `src/data/pathways.js` (core CS, DevOps), so textual conflicts are certain. When branches meet: keep both sides of roster/drafts/pathways edits, make sure each removed draft ID is claimed by exactly one course, and regenerate `src/data/catalog.generated.js` with `npm run build:catalog` from a clean tree instead of picking a side.
6. **Pre-existing, not changed here:** on main, `uiux-fundamentals` has the longest-option cue (key is the longest option in 86% of choice questions); this is the audit's P0 and is handled on `fix/audit-remediation`. The assessment-lint script itself is not on main, so the cue checks for these drafts are enforced on this branch only by `tests/frontend-design.test.mjs` (length ranks, letter references, feedback coverage), not by the justification and multi-select checks.
7. **Harness dependencies** live in `tests/frontend-examples/package.json` (like `tests/rules/`), outside the app and the root `npm test`; CI does not run them yet. Run with `cd tests/frontend-examples && npm install && npm test`.
