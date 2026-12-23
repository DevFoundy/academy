# Changelog

## Course expansion, milestone 1

- 30 new courses, 103 in total: backend and cloud (4), core computer science (4), DevOps (4), game development (4), mathematics (4) and teaching and facilitation (10). They were reviewed by AI, not by subject experts.
- The founder's note and permanent notices appear on every Professional Development course.
- Checks that run lesson code do so in a sandbox on macOS (`scripts/sandbox-run.sh`).
- No existing course, lesson or question ID changed, and saved progress is not touched.

## 3.0.0 (unreleased)

Existing progress, notes, bookmarks and certificates carry over. No lesson, course or question ID was removed.

### Changed for learners

- **"Complete lesson" completes a lesson.** "Next" now only moves on. Before, "Next" also completed the lesson.
- New design for every page, with a phone tab bar and a lesson reader with a focus mode. The orange DevFoundy identity stays.
- The dashboard shows the next step, learning days and items due for review.
- Each course has a roadmap, and there are 13 learning pathways (3 new).

- **Seven courses gained a lesson or two, and two gained a project milestone.** If you finished one of these but never issued its certificate, the new part comes first. Certificates already issued stay valid. The courses with new lessons are AI-Assisted Software Development, Algorithms and Data Structures, Databases and SQL, Interactive Tutorial Authoring, Large Language Models Explained, Privacy-Aware Learning Analytics, and Prompt Engineering Fundamentals. The two with a new milestone are Aligning Practice and Assessment, and Community Knowledge Sharing.

### Added

- Optional spaced repetition of questions from completed lessons.
- Learning days with rest days built in, a weekly goal you choose, and achievements. Nothing is taken away for a break.
- Offline use of opened pages and saved courses.
- Drafts of unfinished assessments, code and reflections, kept in the open tab.
- Clearer errors for code exercises, a Stop button, and a preview before a backup is imported.
- The mascot companion and profile customisation. Photos stay on the device.
- Certificates list each requirement and what was observed.
- Headless browser tests in `tests/e2e`.
- A note from the founder on entering Professional Development, once per browsing session, with a "Don't show this again" choice. A short permanent notice stays on those courses' pages and lessons, and the About page explains it.

### Fixed

- 45 verified content errors in 16 courses. See `docs/content-review-2026-12/`.
- The correct answer is no longer recognisable by its length.
- An edited backup file could place markup on the page.
- A page that loaded slowly could replace the one opened after it.
- Combining work from two devices could leave a finished course marked as unfinished.
- Sync keeps unsaved notes when a newer copy arrives from another device.
- Nine catalogue links that led nowhere.

## 2.0.0

Rebuilt platform with several schools, labs, optional accounts and certificates. This is the first version covered here.
