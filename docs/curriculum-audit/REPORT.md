# DevFoundy Academy curriculum audit, December 2026

All reviews and scores here are AI reviews. No human expert has checked this work. "Passed" means a course met the 90-point bar with no open critical finding in an AI review and in the automated checks listed below.

## Summary

| | |
|---|---|
| Courses audited | 103, every course published at commit 7f496f0 on 23 December 2026 |
| Courses passed after correction | 103 |
| Courses that needed revision | 103. Every course was changed |
| Courses still below 90 | 0 |
| Average score, first review | 83.6 |
| Average score, final | 95.8 (see "How to read the scores") |
| Critical findings | 53 found, all corrected |
| Other findings | 784 major, 1905 minor, and 36 whose severity was lost with a temporary file |
| Findings corrected | 2774; none was rejected; 4 open, none critical |
| Code examples | 3,344 found; 1,749 run, 873 checked for syntax only, 722 not run; 0 failed |
| Automatically marked questions | 8,747 in the 103 courses; all were answered without the key (see "What was checked") |

## How to read the scores

Two groups went through different rounds.

| Group | Courses | First review | Second full review | Final |
|---|---|---|---|---|
| Published before 23 December | 73 | 84.9 | 91.7 | 97.0 |
| Published on 23 December | 30 | 80.3 | not done | 92.7 |

A final score comes from checking whether known findings were settled. Such checks score about 5 points higher than a fresh read by someone who has not seen the course. **For the earlier courses, the second full review is the fairer figure.** At that review 17 of the 73 were still below 90 (lowest 85). They passed only after another round of corrections, which was checked but, for most, not followed by a third full read. The 30 newer courses had one full review and then checks by the same reviewer, so a fresh read would probably find more. Scores were not raised for small fixes made after a review.

## Open findings

- `compilers-interpreters` (minor): There is a question on closures in the VM now, but still no coding exercise on CALL, RETURN or CLOSURE before the capstone asks for them.
- `cybersecurity-fundamentals` (minor): 'Prioritise problems by likelihood and impact' is an objective of this lesson, but its exercise still sorts incidents by CIA goal. The only practice is this one row, with the answer in the next sentence.
- `html-css-foundations` (major): CSS exercise checks are substring searches: broken work passes, some valid CSS fails.
- `javascript-fundamentals` (minor): The loadBoth tests check only that a promise is returned and both calls start; an implementation that resolves to an array, or returns the unawaited promises, passes all eight tests (run). The prompt says so, but the learner can pass with a wrong result.

## Critical findings

53 critical findings are listed in [critical-findings.md](critical-findings.md). The ones that could have hurt someone or destroyed work:

- `supporting-struggling-learners`: a possible suicide risk could be left until the next morning.
- `facilitator-training-program-design`, `lead-a-project-based-learning-session` and `running-a-beginner-workshop`: unvetted adults alone with children, private contact between adults and under-18s, and a child sent out of the room alone.
- `rest-api-design`: the same seat could be booked twice, and a replayed webhook was accepted.
- `unity-game-development-csharp`: a crash while saving could destroy the player's last good save.
- `postgresql-engineering`: advice to drop unused indexes would have dropped indexes that enforce a rule.

**These faults are in the live courses until this branch is merged and deployed.**

The audit also found that the live site had lost the "Defend Software and Systems" pathway in the 23 December merge. It was restored on main in pull request 27 on the same day.

## What was checked

| Check | Result |
|---|---|
| Unit and content tests (`npm run check`) | 387 tests, all pass |
| Static audit of 103 courses | 0 errors, 0 warnings |
| Code examples | 3,344 found, 1,749 run, 0 failed |
| Python exercises | 264 exercises: every model answer passes and every untouched starter fails |
| React and TypeScript examples | 116 tests pass; 167 code blocks type-checked. Run in a scratch copy, not in CI |
| Answer keys, answered without the key | 8,680 of 8,734 first answers matched the key. Each difference was judged: a few keys were wrong and were corrected, and the rest were ambiguous wording, answers that were too strict, or the reader's own mistake. `study-group-conflict-resolution` was answered this way only after its corrections. The questions changed by the corrections were then answered again without the key: 1,486 of 1,492 matched. Of the other six, two were reworded and four keys were confirmed against the lesson. In 59 courses the first answers were given with the options in their written order, which can hint at the key |
| External links | 1,673 links: 1,661 work, 12 could not be checked because the site refuses automated visits or has an expired certificate, none broken |
| Browser tests, headless Chromium | 189 tests, all pass. They include a sweep of every page of 103 courses at phone size, for layout and serious accessibility problems |
| Saved progress | Every course, module, lesson and milestone id unchanged |
| Publication readiness gate | 0 errors, 0 warnings |

## The validation pipeline

It runs in CI on every pull request. See `.github/workflows` and the npm scripts `audit:static`, `audit:examples` and `audit:readiness`.

- **Static:** schema, duplicate ids, broken internal references, prerequisites, duplicate lessons, assessment consistency and answer cues.
- **Examples:** runs Python, JavaScript, and SQL (PostgreSQL through PGlite), and compares the printed output with the course. On a Mac, Python runs in the system sandbox and JavaScript under Node's permission model. Shell examples are never run, only checked for syntax. Unsupported examples are listed as not run, never as passed.
- **Readiness:** a course needs a review record that matches its current content. A new course is blocked below 90 or with any open critical finding. A changed course needs a new record.
- **Links:** a separate command, because other sites' failures should not block a merge.

The pipeline ran on this Mac. It has not yet run on GitHub.

## User data

No user record, account, certificate or authentication file was touched. Course, module, lesson and milestone ids are unchanged in all 103 courses. Review cards depend on the wording of lesson check questions. Two of the 3,868 changed, one each in `microlearning-production` and `python-for-beginners`, so a learner may see those two cards as new. Two questions were added in `writing-measurable-learning-outcomes`.

Some exercises now have stricter tests, so code a learner saved earlier may fail when they run it again. Their completion stays recorded. Examples are the IPv4 and HTTP parsers in `computer-networks`, the parser and constant folding in `compilers-interpreters`, and the Karatsuba exercise in `advanced-algorithms-data-structures`.

## Changes to shared app code

These affect every page, not only the courses:

- `src/core/markdown.js`: a code block can now be reached by keyboard when a line is longer than 28 characters (before: 40), because such lines scroll on a 320-pixel phone.
- `assets/css/base.css`: long web addresses and identifiers wrap instead of widening the page.
- `src/data/pathways.js`: in the security pathway, JavaScript now comes before cryptography, which requires it.
- `scripts/cyber-track-lint.mjs`: a developer check, updated for the corrected security courses.

## Remaining limitations

**A qualified person must still approve the safeguarding and legal passages.** They are listed in [human-review.md](human-review.md). The most important is the suicide-risk lesson.

Still open from the earlier December audit, and not closed by this one:

- A-06: at that audit, 27 courses had at least one module without an exercise in which the learner produces something. This was not counted again.
- A-03, A-04: a person should reread the distractors and the questions once marked ambiguous. So far only AI has.
- A-07: the `javascript-fundamentals` capstone item was only partly done.
- D5: assessment feedback rules in the app were only partly done.

Not run, because the tool was not available or the action was out of scope:

- Unity C# and Godot GDScript. Both editors are no longer on this Mac. Changes were checked against documentation and engine source.
- Docker commands and GitHub Actions workflows. Parts were modelled locally.
- Commands that need Linux, and examples that call the Anthropic or Voyage APIs.
- Firebase Cloud Functions and web SDK samples. The Firestore and Storage rules did run in the local emulator or a local rules check.
- MySQL variants. PostgreSQL examples ran on version 17.5, not 19.

Not tested: Safari, Firefox, Windows and real screen readers.

Other limits:

- Research claims were mostly checked against abstracts and search extracts, not full papers.
- Time estimates are judgements. 28 project estimates changed.
- The site cannot check everything: CSS checks match text, the JavaScript runner cannot await, and SQL exercises pass without `BEGIN` and `COMMIT`. Six TypeScript and four React exercises are self-checked.
- The authors' old backend builds in `docs/course-production/backend-cloud-verification` do not match the corrected courses. A README there says so.
- Commits in this repository use the placeholder author email `YOUR_GITHUB_EMAIL`, from the existing git configuration.

## Scores by course

| Course | First | Final | Critical | Major | Minor |
|---|---|---|---|---|---|
| [adaptive-learning-prototype-design](reviews/adaptive-learning-prototype-design.json) | 87 | 99 | 1 | 4 | 12 |
| [advanced-algorithms-data-structures](reviews/advanced-algorithms-data-structures.json) (new) | 75 | 94 | 1 | 18 | 23 |
| [advanced-react-state-management](reviews/advanced-react-state-management.json) | 86.5 | 94 | 1 | 7 | 18 |
| [ai-agents-automation](reviews/ai-agents-automation.json) | 85.0 | 100 | 1 | 10 | 19 |
| [ai-assisted-development](reviews/ai-assisted-development.json) | 85 | 98 | 0 | 5 | 15 |
| [algorithms-data-structures](reviews/algorithms-data-structures.json) | 88 | 98 | 1 | 1 | 14 |
| [aligning-practice-and-assessment](reviews/aligning-practice-and-assessment.json) | 87 | 99 | 0 | 5 | 16 |
| [applied-cryptography-fundamentals](reviews/applied-cryptography-fundamentals.json) | 82 | 97 | 0 | 9 | 21 |
| [asking-better-teaching-questions](reviews/asking-better-teaching-questions.json) (new) | 84 | 92 | 0 | 8 | 24 |
| [attention-and-cognitive-load](reviews/attention-and-cognitive-load.json) | 77 | 98 | 0 | 5 | 13 |
| [blended-learning-journeys](reviews/blended-learning-journeys.json) | 80 | 99 | 0 | 4 | 17 |
| [build-an-educational-tool-pilot](reviews/build-an-educational-tool-pilot.json) | 80 | 95 | 1 | 10 | 18 |
| [calculus-for-machine-learning](reviews/calculus-for-machine-learning.json) (new) | 84 | 94 | 0 | 5 | 18 |
| [cicd-github-actions](reviews/cicd-github-actions.json) (new) | 76 | 92 | 2 | 16 | 25 |
| [clean-architecture-maintainable-code](reviews/clean-architecture-maintainable-code.json) | 84 | 93.0 | 0 | 9 | 16 |
| [cloudflare-workers-edge](reviews/cloudflare-workers-edge.json) (new) | 80 | 93 | 0 | 16 | 31 |
| [community-challenge-design](reviews/community-challenge-design.json) | 88 | 97 | 0 | 5 | 16 |
| [community-knowledge-sharing](reviews/community-knowledge-sharing.json) | 82 | 99 | 0 | 5 | 16 |
| [compilers-interpreters](reviews/compilers-interpreters.json) (new) | 81 | 96 | 0 | 17 | 29 |
| [computer-networks](reviews/computer-networks.json) (new) | 82 | 94 | 0 | 8 | 37 |
| [create-a-complete-mini-course](reviews/create-a-complete-mini-course.json) | 82 | 94 | 0 | 8 | 14 |
| [curriculum-mapping-studio](reviews/curriculum-mapping-studio.json) | 81 | 99 | 0 | 8 | 13 |
| [cybersecurity-fundamentals](reviews/cybersecurity-fundamentals.json) | 83 | 98 | 0 | 6 | 21 |
| [data-engineering-fundamentals](reviews/data-engineering-fundamentals.json) | 81 | 99 | 1 | 11 | 18 |
| [data-visualisation-eda](reviews/data-visualisation-eda.json) | 83 | 99 | 0 | 4 | 22 |
| [databases-sql](reviews/databases-sql.json) | 79 | 99 | 1 | 9 | 14 |
| [design-an-evidence-informed-lesson](reviews/design-an-evidence-informed-lesson.json) | 82 | 99 | 1 | 2 | 17 |
| [designing-practice-activities](reviews/designing-practice-activities.json) | 89 | 100 | 0 | 2 | 11 |
| [digital-classroom-accessibility](reviews/digital-classroom-accessibility.json) | 88 | 98 | 0 | 2 | 23 |
| [digital-forensics-incident-response](reviews/digital-forensics-incident-response.json) | 85 | 98 | 0 | 1 | 11 |
| [discrete-mathematics](reviews/discrete-mathematics.json) (new) | 83 | 92 | 0 | 9 | 26 |
| [docker-containerisation](reviews/docker-containerisation.json) (new) | 80 | 93 | 1 | 10 | 36 |
| [educational-app-usability-testing](reviews/educational-app-usability-testing.json) | 87 | 100 | 0 | 3 | 6 |
| [evaluating-learning-interventions](reviews/evaluating-learning-interventions.json) | 84 | 94 | 1 | 9 | 13 |
| [explaining-concepts-with-examples](reviews/explaining-concepts-with-examples.json) (new) | 81 | 91 | 0 | 7 | 29 |
| [facilitator-training-program-design](reviews/facilitator-training-program-design.json) (new) | 81 | 91 | 1 | 14 | 24 |
| [feedback-that-improves-learning](reviews/feedback-that-improves-learning.json) | 84 | 100 | 0 | 4 | 10 |
| [firebase-app-development](reviews/firebase-app-development.json) (new) | 77 | 92 | 2 | 12 | 29 |
| [game-design-gameplay-programming](reviews/game-design-gameplay-programming.json) (new) | 75 | 94 | 1 | 13 | 23 |
| [git-and-github](reviews/git-and-github.json) | 91 | 98 | 0 | 2 | 14 |
| [godot-game-development](reviews/godot-game-development.json) (new) | 75 | 92 | 1 | 13 | 22 |
| [gradebook-workflow-design](reviews/gradebook-workflow-design.json) | 78 | 94 | 4 | 8 | 9 |
| [healthy-participation-metrics](reviews/healthy-participation-metrics.json) | 86 | 100 | 0 | 5 | 9 |
| [html-css-foundations](reviews/html-css-foundations.json) | 82 | 96 | 2 | 3 | 12 |
| [inclusive-group-learning](reviews/inclusive-group-learning.json) (new) | 80 | 92 | 1 | 13 | 32 |
| [instructional-quality-reviews](reviews/instructional-quality-reviews.json) | 80 | 99 | 2 | 5 | 10 |
| [interactive-quiz-authoring](reviews/interactive-quiz-authoring.json) | 88 | 99 | 0 | 2 | 13 |
| [interactive-tutorial-authoring](reviews/interactive-tutorial-authoring.json) | 83 | 100 | 0 | 6 | 13 |
| [intro-to-ai](reviews/intro-to-ai.json) | 91 | 94 | 0 | 4 | 9 |
| [javascript-fundamentals](reviews/javascript-fundamentals.json) | 82 | 98 | 0 | 5 | 13 |
| [launch-supportive-learning-club](reviews/launch-supportive-learning-club.json) | 89 | 92 | 0 | 2 | 17 |
| [lead-a-project-based-learning-session](reviews/lead-a-project-based-learning-session.json) (new) | 83 | 93 | 1 | 14 | 23 |
| [learner-showcase-organization](reviews/learner-showcase-organization.json) | 89 | 97 | 0 | 2 | 13 |
| [learning-content-interoperability](reviews/learning-content-interoperability.json) | 78 | 99 | 1 | 7 | 13 |
| [learning-event-data-models](reviews/learning-event-data-models.json) | 83 | 100 | 0 | 9 | 10 |
| [learning-platform-basics](reviews/learning-platform-basics.json) | 89 | 96 | 0 | 3 | 13 |
| [learning-transfer-research](reviews/learning-transfer-research.json) | 84 | 97 | 5 | 7 | 12 |
| [lesson-storyboarding](reviews/lesson-storyboarding.json) | 85 | 99 | 0 | 3 | 16 |
| [linear-algebra-for-computing-and-ai](reviews/linear-algebra-for-computing-and-ai.json) (new) | 82 | 92 | 0 | 10 | 16 |
| [linux-command-line](reviews/linux-command-line.json) (new) | 79 | 92 | 1 | 15 | 27 |
| [llm-evaluation-observability](reviews/llm-evaluation-observability.json) | 88 | 99 | 0 | 5 | 22 |
| [llms-explained](reviews/llms-explained.json) | 90 | 98 | 0 | 2 | 18 |
| [machine-learning-engineering](reviews/machine-learning-engineering.json) | 88 | 91 | 0 | 8 | 19 |
| [memory-and-retrieval-basics](reviews/memory-and-retrieval-basics.json) | 88 | 99 | 0 | 3 | 15 |
| [mentor-feedback-calibration](reviews/mentor-feedback-calibration.json) (new) | 87 | 93 | 0 | 8 | 23 |
| [microlearning-production](reviews/microlearning-production.json) | 88 | 92 | 0 | 3 | 7 |
| [misconception-diagnosis](reviews/misconception-diagnosis.json) | 91 | 99 | 0 | 3 | 14 |
| [model-context-protocol](reviews/model-context-protocol.json) | 82 | 98 | 2 | 6 | 15 |
| [motivation-and-learner-agency](reviews/motivation-and-learner-agency.json) | 79 | 92 | 0 | 7 | 15 |
| [neural-networks-deep-learning](reviews/neural-networks-deep-learning.json) | 83 | 92 | 1 | 11 | 26 |
| [object-oriented-design-patterns](reviews/object-oriented-design-patterns.json) | 85 | 98 | 1 | 7 | 24 |
| [online-classroom-facilitation](reviews/online-classroom-facilitation.json) (new) | 78 | 92 | 1 | 12 | 22 |
| [open-source-collaboration](reviews/open-source-collaboration.json) (new) | 83 | 94 | 0 | 15 | 24 |
| [operating-systems-fundamentals](reviews/operating-systems-fundamentals.json) (new) | 84 | 93 | 0 | 6 | 30 |
| [peer-instruction-techniques](reviews/peer-instruction-techniques.json) (new) | 80 | 93 | 1 | 11 | 18 |
| [peer-mentor-program-basics](reviews/peer-mentor-program-basics.json) | 87 | 96 | 0 | 9 | 15 |
| [postgresql-engineering](reviews/postgresql-engineering.json) (new) | 81 | 94 | 1 | 16 | 25 |
| [privacy-aware-learning-analytics](reviews/privacy-aware-learning-analytics.json) | 84 | 100 | 0 | 8 | 12 |
| [probability-and-statistics-for-cs](reviews/probability-and-statistics-for-cs.json) (new) | 83 | 92 | 0 | 9 | 33 |
| [programming-fundamentals](reviews/programming-fundamentals.json) | 88 | 100 | 0 | 2 | 10 |
| [prompt-engineering-fundamentals](reviews/prompt-engineering-fundamentals.json) | 90 | 98 | 0 | 3 | 13 |
| [python-for-beginners](reviews/python-for-beginners.json) | 93 | 100 | 0 | 0 | 9 |
| [refactoring-legacy-code](reviews/refactoring-legacy-code.json) | 79 | 92 | 1 | 15 | 31 |
| [rest-api-design](reviews/rest-api-design.json) (new) | 77 | 94 | 2 | 16 | 41 |
| [retrieval-augmented-generation](reviews/retrieval-augmented-generation.json) | 87 | 98 | 0 | 6 | 21 |
| [running-a-beginner-workshop](reviews/running-a-beginner-workshop.json) (new) | 83 | 92 | 1 | 14 | 20 |
| [scaling-mentor-communities](reviews/scaling-mentor-communities.json) | 83 | 91 | 0 | 8 | 21 |
| [scenario-based-learning-design](reviews/scenario-based-learning-design.json) | 85 | 95 | 0 | 5 | 19 |
| [secure-software-development](reviews/secure-software-development.json) | 86.5 | 96 | 0 | 8 | 27 |
| [software-architecture-system-design](reviews/software-architecture-system-design.json) | 81 | 96 | 0 | 11 | 25 |
| [spaced-practice-planning](reviews/spaced-practice-planning.json) | 88 | 98 | 0 | 1 | 15 |
| [study-group-agreements](reviews/study-group-agreements.json) | 85 | 99 | 1 | 3 | 8 |
| [study-group-conflict-resolution](reviews/study-group-conflict-resolution.json) | 87 | 94 | 0 | 2 | 7 |
| [supporting-struggling-learners](reviews/supporting-struggling-learners.json) (new) | 82 | 92 | 2 | 18 | 22 |
| [technical-documentation](reviews/technical-documentation.json) | 89 | 99 | 0 | 0 | 5 |
| [threejs-interactive-3d-web](reviews/threejs-interactive-3d-web.json) (new) | 75 | 93 | 1 | 22 | 32 |
| [typescript-professional-development](reviews/typescript-professional-development.json) | 83 | 94 | 0 | 16 | 17 |
| [uiux-design-systems](reviews/uiux-design-systems.json) | 83 | 93 | 0 | 8 | 26 |
| [uiux-fundamentals](reviews/uiux-fundamentals.json) | 81 | 97 | 0 | 7 | 16 |
| [unity-game-development-csharp](reviews/unity-game-development-csharp.json) (new) | 79 | 91 | 1 | 18 | 21 |
| [web-accessibility-performance](reviews/web-accessibility-performance.json) | 81 | 91 | 2 | 10 | 19 |
| [welcoming-new-learners](reviews/welcoming-new-learners.json) | 90 | 99 | 0 | 2 | 13 |
| [writing-measurable-learning-outcomes](reviews/writing-measurable-learning-outcomes.json) | 90 | 99 | 0 | 1 | 16 |
