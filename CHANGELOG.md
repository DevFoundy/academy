# Changelog

## 3.0.0 (unreleased)

Existing progress, notes, bookmarks and certificates carry over. No lesson, course or question ID was removed.

### Changed for learners

- **"Complete lesson" completes a lesson.** "Next" now only moves on. Before, "Next" also completed the lesson.
- New design for every page, with a phone tab bar and a lesson reader with a focus mode. The orange DevFoundy identity stays.
- The dashboard shows the next step, learning days and items due for review.
- Each course has a roadmap, and there are 13 learning pathways (3 new).

### Added

- Optional spaced repetition of questions from completed lessons.
- Learning days with rest days built in, a weekly goal you choose, and achievements. Nothing is taken away for a break.
- Offline use of opened pages and saved courses.
- Drafts of unfinished assessments, code and reflections, kept in the open tab.
- Clearer errors for code exercises, a Stop button, and a preview before a backup is imported.
- The mascot companion and profile customisation. Photos stay on the device.
- Certificates list each requirement and what was observed.
- Headless browser tests in `tests/e2e`.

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
