# Progress and resume notes

Branch `courses/expansion-200`, worktree `academy-wt-expansion`, cut from `feat/next-gen-platform` a7fb169 (PR 23). Not pushed, not merged, not deployed. Merging to `main` deploys the live site, so the owner decides.

## State

- [x] Baseline verified (PLAN.md)
- [x] Six finished branches merged, 103 courses set to published
- [x] Founder's note merged from `feat/professional-disclaimer` (keyed on `school === "professional"`)
- [ ] Review and repair of those 30 courses (agents, wave 1)
- [ ] Remaining planned courses (14)
- [ ] New courses (83 needed)

## How to continue

1. Pick the next ids from PLAN.md. One writer agent per course with BRIEF.md, then a different reviewer agent.
2. Coordinator only: add ids to `content/roster.js`, remove outlines from `content/drafts.js`, update `src/data/pathways.js` and `src/data/covers.js`, run `npm run build:catalog`, then `npm run check`, then commit.
3. Gate: `node scripts/course-gate.mjs content/courses/<id>.js` with Python 3.12 first on PATH.

## Known constraints

- Go, Rust, .NET, Java, Kotlin, PHP, Dart, Lua, R, Docker, Terraform and kubectl are not installed here. Courses on them cannot meet the "code must be real" rule until they are.
- The parallel audit branch `audit/curriculum-qa-2026-12` owns the 73 earlier courses and adds a readiness check that will want one review record per course.
