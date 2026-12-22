# Mascot companion and student profiles

This document covers the DevFoundy asterisk mascot, the study helper, the student profile (`#/profile`) and where each piece of data lives.

## Mascot source

The character, its rig and all 20 library motions (DF-01 to DF-20) are vendored from the official mascot repository:

- Source: `IntouchKtakizawa/Devfoundy-mascot-assets`, branch `feat/mascot-lab` at commit `4cafe42`, files `site/js/model.js`, `engine.js` and `motions.js`.
- In this repo: `src/mascot/model.js`, `engine.js` and `motions.js`. Each file has a provenance header.
- Academy-only changes are marked `ACADEMY:`. So far there is one: two extra role costumes, `scientist` (goggles and flask) and `musician` (beanie and ukulele). They come from the character bible's costume list and use the same rig and silhouette.
- Colours are the official tokens recorded in that repo: orange `#fb633e`, night `#0d0c11`, cream `#f7f2e4`. The official DevFoundy logo (the square mark in the header) is separate and unchanged.

To update the art, copy the three files from the mascot repo, keep the `ACADEMY:` blocks, then run `npm run build:mascot`. That regenerates `assets/mascot/*.svg`, and `npm run check` fails if those files are stale.

| Outfit (profile label) | Rig costume | Source                       |
| ---------------------- | ----------- | ---------------------------- |
| Classic DevFoundy      | `core`      | official                     |
| Coding companion       | `coder`     | official                     |
| Student                | `student`   | official                     |
| Creative designer      | `creator`   | official (headphones + camera) |
| Scientist              | `scientist` | Academy addition             |
| Musician               | `musician`  | Academy addition             |

## Runtime pieces

| File | Role |
| --- | --- |
| `src/mascot/player.js` | Drives one inline `<svg>`. One shared `requestAnimationFrame` loop, which stops when no player needs frames. Pauses offscreen and in hidden tabs. Idle loops settle to a still pose after 14 s. Follows `prefers-reduced-motion` live, plus a user "still" mode. `destroy()` disconnects everything. |
| `src/mascot/events.js` | Pure map from app event to `{motion, expression, line}`, plus a celebration throttle (one big celebration per 45 s; other correct answers get a small nod). Unit-tested. |
| `src/components/companion.js` | Fixed dock: mascot, speech bubble and study-helper panel. Mounted by views and destroyed in their cleanup. |
| `src/components/study-helper.js` | Panel content for lessons, assessments, the capstone page, home and the dashboard. |
| `assets/mascot/outfit-*.svg`, `loading.svg` | Static files generated from the rig. Avatars and pickers use them, so the header never loads rig code. |

### Event wiring (all from real, verified events)

| Situation | Where | Motion |
| --- | --- | --- |
| Opens Academy (first page of the session, home or dashboard) | `mountWelcomeCompanion` | DF-04 hello peek (new learner) or DF-03 wave (has progress) |
| Starts a lesson | `views/learn/lesson.js` | DF-09 reading. The line is spoken once per session. |
| Reaches a coding / interactive exercise | IntersectionObserver on the exercise | DF-08 typing / DF-07 thinking |
| Opens a hint | exercise Hint button or helper | DF-13 point |
| Knowledge check answered | after `showFeedback()` grades it | DF-05 (rationed) or DF-14 nod with a happy face; DF-10 encourage when wrong; nothing if unanswered |
| Exercise graded | `onResult(passed)` (graded types only) | DF-18 / DF-14, or DF-10 |
| Assessment opened | assessment view | DF-07 thinking |
| Assessment submitted | after `gradeAssessment()` | DF-06 confetti / DF-19 trophy (final), or DF-10 |
| Lesson marked complete | "Mark as complete" | DF-05 |
| Course completed | `maybeCompleteCourse()` returns true | DF-19 trophy |
| Loading | router loading state | `loading.svg` (DF-11). A spinner is used when the mascot is set to still or hidden. |

During assessments the mascot reacts only to the submitted result, never to selections, so it can't leak answers. Lines never name an option by letter or position (options are shuffled), and they never explain an answer themselves: they point to the course's own feedback. When the page already announces the news (quiz feedback, assessment result), the mascot line is not sent to the screen-reader live region again.

## Study helper (no AI)

Every panel action is assembled from validated course data. No model is called, and the panel says where each item comes from.

- **Explain simply**: the module summary, the lesson objectives and its key terms.
- **Key takeaway**: the lesson's `takeaways`.
- **Give me a hint**: shown only when the exercise has `hints`. It presses the exercise's own Hint button, so both stay in step.
- **Quick check**: a knowledge-check question from the previous lesson (spaced review), or from this one. It is graded by the existing question component.
- **Next step**: the next lesson or the module assessment.
- **Assessments**: how grading works and links to the lessons covered. There are no hints there.

With the mascot hidden, the dock becomes a plain "Study helper" button and every action still works.

## Profile data and persistence

| Data | Stored in | Syncs across devices? |
| --- | --- | --- |
| Display name, bio, accent, avatar choice, banner choice, interests, outfit, favourite expression | `state.profile` (normalised by `core/profile.js`) | Yes, through the existing learner-state document, when sign-in is configured |
| Mascot mode (`full` / `still` / `off`) | `state.prefs.mascot` | Yes |
| Uploaded profile photo and banner image | IndexedDB `devfoundy-academy-media`, keyed by store bucket (guest or `…:u:<uid>`) | **No**: device only |

Notes:

- The Firestore rules allow only fixed top-level state keys (`hasOnly([...])`). All new fields therefore live **inside** the existing `profile` and `prefs` maps, and `firestore.rules` is unchanged. `tests/rules.test.mjs` still checks that the rules and the client agree.
- Every profile field is whitelisted:
  - accent, outfit, expression and banner come from fixed lists;
  - interests must be school ids;
  - the bio is capped at 240 characters;
  - the avatar must be `""`, `initial`, `google`, `photo` or `mascot:<outfit>`.
  
  Data URLs can't get into any field (see `tests/profile.test.mjs`).
- Merging between devices uses the existing newest-wins rule on `profile.updatedAt` and `prefs.updatedAt`.
- A `photo` choice made on another device falls back on this device to the Google photo, then to the initial.
- Header avatar order: local photo, then mascot, then Google photo, then initial.

### Image pipeline (`services/profile-media.js`)

1. The file type is sniffed from its first bytes. Only JPEG, PNG and WebP pass, whatever the file name or MIME type says. Input limit: 10 MB.
2. The image is decoded with `createImageBitmap` (EXIF orientation applied). Damaged files and images smaller than 64 px are rejected.
3. The learner crops it: drag, or use the arrow keys; zoom with the slider or `+` and `−`. The avatar crop is round; the banner is 3:1.
4. The crop is resized to 480×480 (avatar) or 1500×500 (banner) and compressed to WebP, falling back to JPEG, at 900 KB or less.
5. Nothing is written until **Save profile**. Replacing an image overwrites the same IndexedDB key, and the old object URL is revoked. "Remove" deletes the key.
6. "Delete my data" on the account page also clears this bucket's images.

## Not done: cross-device photos (Firebase left untouched on purpose)

Firebase configuration was deliberately left alone for this change: no Storage bucket, no new rules, no config. Photos therefore stay on the device they were uploaded from. To make them follow the learner:

1. Enable Firebase Storage on the project and add `storage.rules`. Allow reads and writes only to `request.auth.uid == uid` under `users/{uid}/profile/{avatar|banner}`, with `request.resource.size < 1 * 1024 * 1024` and `request.resource.contentType.matches('image/(jpeg|png|webp)')`.
2. Add `"storage": { "rules": "storage.rules" }` to `firebase.json`. Deploy the rules before shipping the client.
3. In `profile-media.js`, after the IndexedDB write, upload with `uploadBytesResumable`. That gives real upload progress. Then store a version counter (not the URL or bytes) in `profile`, for example `photoRev`. Other devices fetch with `getDownloadURL` when `photoRev` changes, and delete the old object on replace.
4. Extend `tests/rules` with Storage emulator tests. These need a JDK on the machine.

## Testing

- `npm run check` covers catalogue, mascot assets, content validation and all unit tests. New test files:
  - `tests/profile.test.mjs`: whitelisting, setters that don't wipe fields, two-device merge, sync-safety;
  - `tests/mascot.test.mjs`: every reaction uses a real motion, outfits render, line rules, rationing, player loop start/stop/destroy;
  - `tests/profile-media.test.mjs`: byte sniffing, validation messages, crop maths, avatar fallback.
- Browser checks were run headless with Playwright against `npm run serve`. They covered:
  - welcome, lesson, knowledge checks (wrong then right), every helper action, Esc and focus return;
  - lesson completion, assessment submit and retake;
  - no leaked docks or players after navigation;
  - profile edit, rejected fake image, crop, save, reload persistence, replace and remove (IndexedDB keys checked), mascot hidden mode;
  - 390 px, 820 px and 1360 px layouts with no horizontal overflow;
  - reduced motion (mascot static), lesson CLS 0, no console errors.
- Not verified here: Google sign-in and a real second device. No Firebase project exists yet, so sync was checked only through the merge tests.
