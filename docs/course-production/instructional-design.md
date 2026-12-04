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

## Shared integration

- [x] Shared `education` school + `code`/`track` fields merged from `infra/education-school` (coordinated with the Learning Science agent; not re-implemented here)
- [x] Course ids added to `content/roster.js`
- [ ] `instructional-designer` pathway added to `src/data/pathways.js`
- [x] Catalogue regenerated (`npm run build:catalog`)
- [ ] Latest `main` merged, conflicts resolved without dropping other tracks
- [ ] Pull request opened
- [ ] Pull request merged (requires authorisation)
- [ ] Production deployment verified; previously published courses still load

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
- [ ] Deployment verified on live site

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
- [ ] Deployment verified on live site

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
- [ ] Deployment verified on live site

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
- [ ] Deployment verified on live site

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
- [ ] Deployment verified on live site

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
- [ ] Deployment verified on live site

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
- [ ] Deployment verified on live site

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
- [ ] Deployment verified on live site

### DFA-0769 — Instructional Quality Reviews

Advanced · `content/courses/instructional-quality-reviews.js` · route `#/course/instructional-quality-reviews`

- [ ] Course metadata completed
- [ ] Curriculum and module structure completed
- [ ] All lessons fully written
- [ ] Examples and exercises completed
- [ ] Knowledge checks completed
- [ ] Module assessments completed
- [ ] Final assessment completed
- [ ] Answer explanations completed
- [ ] Capstone project completed
- [ ] References verified
- [ ] Course registered in Academy
- [ ] Navigation and routing verified
- [ ] Progress tracking tested
- [ ] Responsive layout tested
- [ ] Content quality reviewed
- [ ] Build and validation passed
- [ ] Course ready for release
- [ ] Deployment verified on live site

### DFA-0770 — Create a Complete Mini Course

Advanced · `content/courses/create-a-complete-mini-course.js` · route `#/course/create-a-complete-mini-course`

- [ ] Course metadata completed
- [ ] Curriculum and module structure completed
- [ ] All lessons fully written
- [ ] Examples and exercises completed
- [ ] Knowledge checks completed
- [ ] Module assessments completed
- [ ] Final assessment completed
- [ ] Answer explanations completed
- [ ] Capstone project completed
- [ ] References verified
- [ ] Course registered in Academy
- [ ] Navigation and routing verified
- [ ] Progress tracking tested
- [ ] Responsive layout tested
- [ ] Content quality reviewed
- [ ] Build and validation passed
- [ ] Course ready for release
- [ ] Deployment verified on live site
