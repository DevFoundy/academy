# Completion report: Game Development expansion

- **Date:** 2026-12-17
- **Branch:** `courses/game-development-expansion`, worktree `academy-wt-gamedev`, cut from `origin/main` 79f17d5
- **State:** committed locally only. **Not pushed, merged or deployed.** All four courses have `status: "draft"`, so the catalogue lists them as "In development" and exposes no lessons, assessments or certificates.

## 1. Catalogue audit and substitution

The audit covered `content/courses`, `content/drafts.js`, `content/roster.js`, `src/data/pathways.js` and `docs/`, on `main` and on every local and remote branch. The only existing game content is the planned draft outline `game-dev-fundamentals`: beginner level, browser game loop, input, collision, scenes and polish.

| Requested | Decision |
|---|---|
| Godot Game Development | New course: no overlap |
| Unity Game Development with C# | New course: no overlap |
| Three.js and Interactive 3D Web Development | New course: no 3D or WebGL course on any branch |
| Game Design and Gameplay Programming | **Substituted in part.** Beginner loop, input and collision basics belong to `game-dev-fundamentals` and are not re-taught. In their place the course owns design (core loops, balancing, level design, game feel, playtesting, accessibility principles) and gameplay architecture (fixed timestep and determinism, input buffering, state machines, event buses, data-driven tuning, pooling, debugging). |

A coverage map in `../game-development.md` gives each required topic one concept owner. The engine courses link to it rather than repeating theory.

## 2. Courses implemented

| Course (id) | Pinned version | Level | Lessons | Words | Questions | Exercises | Hours | Capstone |
|---|---|---|---|---|---|---|---|---|
| Godot Game Development (`godot-game-development`) | Godot 4.8-stable, GDScript | beginner | 18 | 15,593 | 108 | 18 | 15.5 | Beacon Run: 2D platformer, three TileMapLayer levels |
| Unity Game Development with C# (`unity-game-development-csharp`) | Unity 6.7 LTS (6000.7.0f1), Input System 6.7.0 | intermediate | 18 | 15,404 | 98 | 18 | 15.5 | Parcel Drift: 3D hover-courier delivery |
| Three.js and Interactive 3D Web Development (`threejs-interactive-3d-web`) | three r187 | intermediate | 18 | 13,087 | 90 | 18 | 17 | Tilt Labyrinth: tilt-board marble maze |
| Game Design and Gameplay Programming (`game-design-gameplay-programming`) | Engine-agnostic, JavaScript | intermediate | 18 | 13,343 | 90 | 18 | 16.5 | Lantern Drift: 2D canvas arena, with design document and playtest template |

Every course has:
- prerequisites and course-level learning objectives
- 6 modules of 3 lessons, each lesson with objectives, an original worked example, a `## Common mistakes` section, an interactive exercise and a knowledge check
- a 6-question assessment per module and a final assessment (pass mark 0.7)
- a capstone brief with requirements, milestones, test cases and a rubric
- a glossary and official-documentation references

Required topics are covered in every engine course: scene management, input, animation, collision, game loop, UI, state, level design, accessibility, performance and debugging.

## 3. Capstones and reference solutions

Each capstone is original and uses only primitives, procedural shapes and generated sound. No third-party assets are used, and no proprietary game is reproduced. Reference implementations are in `capstones/<id>/`.

| Capstone | How it was exercised | Result |
|---|---|---|
| Beacon Run (Godot) | Imported and run headless on Godot 4.8; an autoload driver played the title, settings and all three levels, including pause and resume, beacons lit by real overlaps, gates, results and saving to `user://` | 26/26 checks pass, no script errors |
| Parcel Drift (Unity) | Compiled with Unity's Roslyn; Edit Mode tests run with Unity 6.7 `-batchmode -runTests` | 30/30 tests pass |
| Tilt Labyrinth (three.js) | `node --test`; headless Playwright on WebGL (SwiftShader) with three r187 | 15/15 unit, 13/13 browser checks, no console errors |
| Lantern Drift (game design) | `node --test`; headless Playwright with real key input | 15/15 unit, 22/22 browser checks |

## 4. Tests and validators

| Check | Result |
|---|---|
| `npm run check` (catalogue in sync, schema and exercise execution for 58 course files, unit tests) | Pass, 106/106 tests |
| `tools/strict-gate.mjs` (published-level schema; every answer-length rank holds 10–40% of keys; no letter or position references) | Pass for all four |
| `fix/audit-remediation` `scripts/assessment-lint.mjs`, run read-only on a copy (justification cue, reason gap, test-wise learner, multi-select exclusion and one-wrong, all/none) | Pass for all four after fixes (see 5) |
| Headless app check: catalogue listing, draft pages, no console errors, 375 px layout | 14/14 |
| Godot: lesson GDScript `--check-only` | 59/59 |
| Godot: predict exercises executed | 7/7 answer keys match engine output |
| Unity: lesson C# compiled | 50/50 valid snippets compile; 9 deliberately buggy snippets behave as intended |
| Unity: predict exercises | `JsonUtility` key confirmed by running it in Unity 6.7 batchmode; the other predict keys were run on .NET |
| three.js: lesson symbols and addon imports against r187 | All exist; the 3 exceptions are deliberate wrong answers |
| JS exercises (three.js and game design) | Every solution passes and every starter fails |
| Reference URLs | HTTP 200 (logged per course in `verification/`) |

## 5. Fixes made during verification

- **Godot:** the correct answer was second-longest in 57% of questions. 10 option texts were rebalanced, and the strict gate now enforces the 10–40% band for every length rank.
- **Remediation lint:**
  - Godot: all multi-selects had exactly one wrong option, so a distractor was added to each.
  - Unity: one "all of them" option was rewritten and three multi-select distractors were varied.
  - three.js and game design: multi-select distractors were added, and the test-wise pass in one game design module was fixed.
- **Unity:** the course teaches Panel Renderer, because the 6.7 Manual marks UI Document obsolete.

## 6. Engine-specific examples not executed

- **Godot:**
  - debug and fill-in questions (deliberately broken or partial code)
  - the Web and desktop export steps
  - editor-only workflows (Inspector, TileSet painting, AnimationTree editor)
  - in the capstone: the drifter hazard and respawn, the remapping UI, screen shake and audio
- **Unity:**
  - Play mode
  - scene, prefab, Animator and UI Toolkit setup (the README gives steps but they have not been clicked through)
  - runtime rebinding
  - builds
  - the Escape key bound to both Pause and UI Cancel: the single-frame guard against a double toggle has never been observed
- **three.js:**
  - a real GPU and frame-rate measurement
  - a real gamepad
  - pointer-lock behaviour
  - real WebGL context loss
- **Game design:** no human playtest of Lantern Drift. The design document and playtest template have not been used with players.

## 7. Remaining limitations and owner decisions

1. **Review status:** all review so far is automated or AI self-review. Before any course changes to `published`, it needs:
   - a human subject-matter expert for each engine
   - an accessibility specialist
   - capstone playtests
2. **No `DFA-` codes:** the course map was not available. Codes must be unique, so assign them from the map.
3. **Public capstones:** the reference solutions sit under `docs/`. Pages deploys from the repository root, so after a merge they would be served publicly as playable pages and full solutions. Decide whether that is wanted, or move them out of the deployed tree.
4. **Godot capstone size:** about 825 lines of GDScript, more than the "few hundred" first planned. Much of it is the settings and remapping screen.
5. **Hours:** Godot and Unity sit at about 15.5 h, near the bottom of the 15–35 h band, and about 10 h of that is the capstone.
6. **Merging:** other expansion branches also edit `content/roster.js` and `src/data/catalog.generated.js`. Keep both sides of the roster, then regenerate the catalogue with `npm run build:catalog`; don't pick a side.
7. **Source of truth:** the writers' generator scripts lived in a temporary folder, so the committed course `.js` files are now the source of truth.
8. **Platform:** no runners or languages were added. Godot and Unity code is not runnable in the Academy, so those courses use predict, order, match, classify and reflect exercises, plus `text` code questions.
9. **Highlighting:** `csharp` and `gdscript` code blocks display escaped but without syntax highlighting, because the Academy highlighter does not know those languages.
