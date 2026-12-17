# Verification record: Game Development expansion

Run on 2026-12-17 in the `courses/game-development-expansion` worktree. All browser runs were headless. Each course writer's per-API log (official doc URL, claim confirmed, date) is in `verification/<course-id>.md`. Reproduction scripts are in `tools/`.

## Engines and downloads

| Tool | Version | Source |
|---|---|---|
| Godot | 4.8.stable.official.6b1d9928d | `Godot_v4.8-stable_macos.arm64.zip` from the official GitHub release; SHA-512 matched the release's `SHA512-SUMS.txt`. Downloaded with the owner's approval into a temporary folder and used headless only. |
| Unity | 6.7 LTS (6000.7.0f1), Input System 6.7.0, uGUI 2.7.0, Test Framework 1.9.0 | Locally installed editor. Run in `-batchmode -nographics` against a throwaway project; no existing project was touched. |
| three | r187 (`three@0.187.0`) | npm tarball (approved) for symbol checks; the capstone loads the same version from jsDelivr through its import map. |
| Chromium | Playwright headless shell 1259 | Existing local cache. |

## Platform checks

| Check | Result |
|---|---|
| `npm run check` (catalogue in sync, schema and exercise execution for all 58 course files, 106 unit tests) | **Pass**: 58/58 files valid, 106/106 tests |
| `tools/strict-gate.mjs` (published-level schema, 350+ word lessons, 4+ question types, every answer-length rank within 10–40%, letter/position references) | **Pass** for all four courses |
| `fix/audit-remediation` `scripts/assessment-lint.mjs`, run read-only on a copy with status flipped to published | **0 failing checks** for all four courses (after the fixes in COMPLETION_REPORT.md section 5) |
| `tools/app-draft-check.mjs`: catalogue lists the four courses under the Game Development track; each course page shows "In development"; no console errors; no horizontal overflow at 375 px | **14/14 pass** (Firebase config stubbed, as for all headless Academy QA) |

## Per-course results

| Course | Lessons / words | Questions / exercises | Hours | Correct option is the longest |
|---|---|---|---|---|
| godot-game-development | 18 / 15,593 | 108 / 18 | 15.5 | 20% |
| unity-game-development-csharp | 18 / 15,404 | 98 / 18 | 15.5 | 25% |
| threejs-interactive-3d-web | 18 / 13,087 | 90 / 18 | 17 | 17% |
| game-design-gameplay-programming | 18 / 13,343 | 90 / 18 | 16.5 | 16% |

### Godot (4.8-stable)

- **Lesson code:** all **59/59** `gdscript` blocks parse and type-check with `--check-only` (`tools/godot-snippet-check.mjs`). Fragments were wrapped in an `extends` line or a function where needed. The only stubs added were names that the lesson itself defines elsewhere or assumes: local helpers such as `try_interact`, `load_progress` and `turn_around`; the `Settings` autoload; and the `LevelData` and `WispStats` resource classes. No engine API was stubbed.
- **Predict exercises:** all **7/7** answer keys match what Godot 4.8 actually prints (`tools/godot-predict-runner.gd`).
- **Capstone "Beacon Run":**
  - It imports with no errors and runs headless.
  - `tools/godot-capstone-driver.gd` played the whole run: title, settings, three levels, pause, beacon overlaps, gates, results and saving to `user://`. **26/26 checks passed.**
- **Not executed:** debug and code-blank questions (deliberately broken or partial code), the Web and desktop export steps, and the editor workflow (inspector, TileSet painting).

### Unity (6.7 LTS)

- **Lesson code:** 59 C# snippets were compiled with Unity's bundled Roslyn against the 6000.7.0f1 engine, Input System, uGUI and TMP assemblies (`tools/csc-check.sh`).
  - 50 are meant to compile, and all 50 do.
  - 9 are deliberately buggy debug versions. Each compiles and carries the intended logic bug.
- **Predict key:** the `JsonUtility` predict answer was confirmed by running it as an Edit Mode test in Unity 6.7 batchmode (1/1 pass).
- **Capstone "Parcel Drift":**
  - 24 runtime scripts compile with Roslyn and in Unity itself.
  - Edit Mode tests run with `Unity -batchmode -runTests`: **30/30 pass.**
- **Doc check:** the course teaches Panel Renderer rather than UI Document. The local 6.7 Manual confirms "UI Document components is obsolete and superseded by the Panel Renderer component".
- **Not executed:**
  - Play mode
  - scene, prefab, Animator and UI Toolkit layout setup
  - rebinding UI at runtime
  - builds

### Three.js (r187)

- **Lesson code:**
  - every `THREE.*` symbol and named import used in lessons exists in r187
  - every `three/addons/...` import resolves and exports the named symbol
  - the three exceptions are deliberate wrong answers: a debug question about the removed `mergeBufferGeometries`, and two distractors
- **Exercises:** 15 auto-graded JavaScript exercises. Every solution passes its tests and every starter fails (`validate-content`).
- **Capstone "Tilt Labyrinth":**
  - `node --test`: 15/15 pass.
  - `test/play.spec.mjs` run headless on WebGL (SwiftShader): **13/13 pass**, no console errors, 11 draw calls.
  - The screenshot shows the board, the marble, gems, the locked-exit label and the HUD.
- **Not executed:** a real GPU or frame-rate measurement, a real gamepad, pointer-lock behaviour, and real WebGL context loss.

### Game Design and Gameplay Programming

- **Exercises:** 13 auto-graded JavaScript exercises; every solution passes and every starter fails.
- **Capstone "Lantern Drift":**
  - `node --test`: 15/15 pass.
  - `test/play.mjs` run headless: **22/22 pass**, including real key input, rebinding, same-seed determinism and the live animation loop.
  - A scripted bot cleared the three arenas on 19, 19 and 20 of 20 seeds.
- **Not executed:** a human playtest. The design document and playtest template are untested with players.

## Review status

Every check above is automated or **AI self-review**. No human subject-matter expert, accessibility specialist or playtester has reviewed these courses. That is required before any of them changes from `draft` to `published`.
