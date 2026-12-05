# Instructional Design track — production checklist

Agent 02 · branch `courses/instructional-design` · courses DFA-0761 to DFA-0770 (School 16, Education & Learning Design).

Tick an item only after it has been done **and verified**. The curriculum map these courses are written against is in [instructional-design-outline.md](instructional-design-outline.md).

## Resume notes (for another session)

- Branch `courses/instructional-design`; worktree used: `academy-instructional-design` next to the main `academy` checkout.
- Shared infra is merged unchanged from other tracks: `6bab798` (education school, `code`/`track`), `ccef387`, `9940cc6`, `3dd126c` (phone overflow fixes). Never rebase or cherry-pick these.
- Writers follow `instructional-design-writer-brief.md`; the curriculum map and concept ownership are in `instructional-design-outline.md`; cite only URLs in `instructional-design-references.md`.
- Advanced courses (0768–0770) are written in two parts: Part 1 = metadata + modules 1–5 with `status: "draft"` and a `// PART 2 ...` marker line; Part 2 = remaining modules, `project`, `final`, `status: "published"`.
- Landing a course: validate it, add its id under the Instructional Design block in `content/roster.js`, regenerate `src/data/catalog.generated.js` in a clean worktree (half-written files in `content/courses/` must not leak into the catalogue), run `npm run check` there, commit only explicit paths.
- Still to do after the last course: `instructional-designer` pathway in `src/data/pathways.js`, merge latest `origin/main`, open the PR, verify live deployment after merge.

## How items were verified

- **Build and validation:** `npm run check` on a clean checkout of the branch (catalogue in sync, every course validates and every code-exercise solution runs, 58/58 tests).
- **Navigation and routing:** every lesson, module assessment, capstone and final route of each course opened in a browser (24–45 routes per course); every JavaScript exercise solution re-run in the in-browser runner.
- **Progress tracking:** lesson completion, knowledge-check feedback and final-assessment locking exercised on DFA-0761; all courses use the same unmodified progress system.
- **Responsive layout:** course and capstone pages of every course, lesson pages and the pathway pages measured at 375px (scrollWidth = viewport).
- **References:** every URL in every course is on `instructional-design-references.md` (each returned HTTP 200 on 2026-12-04); every in-app course link resolves.
- **Content quality review was sampled, not exhaustive:** the coordinator read one or two full lessons per course plus selected questions, and checked every factual claim the writers flagged as uncertain; writers self-checked every lesson against the brief. Answer-position and answer-length cues were audited across every single/scenario/multi question; no module assessment or final can be passed by always choosing the option at any one length rank (best case 64% against a 70% pass mark).

## Live deployment verification (2026-12-05)

PR DevFoundy/academy#6 merged as `03c1cb9`; GitHub Pages built `03c1cb9`. On https://devfoundy.github.io/academy/ :
- The catalogue's Instructional Design track filter lists all 10 courses as published (44 published courses site-wide).
- Every course page shows its title and DFA code; every lesson, module assessment, capstone and final route opened (24–45 per course, none broken); one JavaScript exercise per course run in the live runner, all tests passing.
- A module assessment answered through the real controls scored "Passed — 5 of 5 correct" and was saved to progress; lesson completion is saved and shown in the syllabus.
- The `instructional-designer` pathway is live; all 34 previously published courses still open.

## Shared integration

- [x] Shared `education` school + `code`/`track` fields merged from `infra/education-school` (coordinated with the Learning Science agent; not re-implemented here)
- [x] Course ids added to `content/roster.js`
- [x] `instructional-designer` pathway added to `src/data/pathways.js`
- [x] Catalogue regenerated (`npm run build:catalog`)
- [x] Latest `main` merged, conflicts resolved without dropping other tracks
- [x] Pull request opened
- [x] Pull request merged (requires authorisation)
- [x] Production deployment verified; previously published courses still load

## Courses

### DFA-0761 — Writing Measurable Learning Outcomes

Foundation · `content/courses/writing-measurable-learning-outcomes.js` · route `#/course/writing-measurable-learning-outcomes`

- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on live site

### DFA-0762 — Lesson Storyboarding

Foundation · `content/courses/lesson-storyboarding.js` · route `#/course/lesson-storyboarding`

- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on live site

### DFA-0763 — Aligning Practice and Assessment

Foundation · `content/courses/aligning-practice-and-assessment.js` · route `#/course/aligning-practice-and-assessment`

- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on live site

### DFA-0764 — Microlearning Production

Builder · `content/courses/microlearning-production.js` · route `#/course/microlearning-production`

- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on live site

### DFA-0765 — Interactive Tutorial Authoring

Builder · `content/courses/interactive-tutorial-authoring.js` · route `#/course/interactive-tutorial-authoring`

- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on live site

### DFA-0766 — Scenario Based Learning Design

Builder · `content/courses/scenario-based-learning-design.js` · route `#/course/scenario-based-learning-design`

- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on live site

### DFA-0767 — Blended Learning Journeys

Builder · `content/courses/blended-learning-journeys.js` · route `#/course/blended-learning-journeys`

- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on live site

### DFA-0768 — Curriculum Mapping Studio

Advanced · `content/courses/curriculum-mapping-studio.js` · route `#/course/curriculum-mapping-studio`

- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on live site

### DFA-0769 — Instructional Quality Reviews

Advanced · `content/courses/instructional-quality-reviews.js` · route `#/course/instructional-quality-reviews`

- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on live site

### DFA-0770 — Create a Complete Mini Course

Advanced · `content/courses/create-a-complete-mini-course.js` · route `#/course/create-a-complete-mini-course`

- [x] Course metadata completed
- [x] Curriculum and module structure completed
- [x] All lessons fully written
- [x] Examples and exercises completed
- [x] Knowledge checks completed
- [x] Module assessments completed
- [x] Final assessment completed
- [x] Answer explanations completed
- [x] Capstone project completed
- [x] References verified
- [x] Course registered in Academy
- [x] Navigation and routing verified
- [x] Progress tracking tested
- [x] Responsive layout tested
- [x] Content quality reviewed
- [x] Build and validation passed
- [x] Course ready for release
- [x] Deployment verified on live site
