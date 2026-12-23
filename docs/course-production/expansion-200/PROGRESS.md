# Progress and resume notes

Branch `courses/expansion-200`, worktree `academy-wt-expansion`, cut from Academy 3.0. Merging to `main` deploys the live site.

## State

- [x] Baseline verified (PLAN.md)
- [x] Six finished branches merged, 103 courses set to published
- [x] Founder's note merged from `feat/professional-disclaimer` (keyed on `school === "professional"`)
- [x] Review and repair of those 30 courses (AI review; see below)
- [ ] Remaining planned courses (14)
- [ ] New courses (83 needed)

## How to continue

1. Pick the next ids from PLAN.md. One writer agent per course with BRIEF.md, then a different reviewer agent.
2. Coordinator only: add ids to `content/roster.js`, remove outlines from `content/drafts.js`, update `src/data/pathways.js` and `src/data/covers.js`, run `npm run build:catalog`, then `npm run check`, then commit.
3. Gate: `node scripts/course-gate.mjs content/courses/<id>.js` with Python 3.12 first on PATH.

## Known constraints

- Go, Rust, .NET, Java, Kotlin, PHP, Dart, Lua, R, Docker, Terraform and kubectl are not installed here. Courses on them cannot meet the "code must be real" rule until they are.
- The parallel audit branch `audit/curriculum-qa-2026-12` owns the 73 earlier courses and adds a readiness check that will want one review record per course.

## Review record for the 30 courses (milestone 1)

Every course passes `node scripts/course-gate.mjs --legacy`. Another AI agent answered the questions without the key, disagreements were resolved against sources, and errors were corrected. Edited questions were re-solved, but not blind. No human expert has reviewed them.

What was never executed:

- Linux, Docker, CI/CD, open source: shell blocks, Docker commands, Compose files, workflow YAML and Git labs were checked by reading.
- Firebase and Cloudflare: security rules, the emulator and Workers code.
- PostgreSQL: two-session timelines, `pg_dump` and `pg_basebackup`.
- Godot, Unity, three.js: engine projects were not run again in this review, and the new setup steps come from documentation.

## Incident, 2026-12-23

A review agent ran the shell blocks of the Linux lessons in bulk, without a sandbox. A "dangerous example" ran as `rm -rf /*` and deleted applications from the owner's Mac. Lesson code now runs only through `scripts/sandbox-run.sh`, and the example is commented out. The rule is in `BRIEF.md`; it has no exceptions.
