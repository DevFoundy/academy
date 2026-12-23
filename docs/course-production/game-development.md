# Production checklist: Game Development expansion (draft)

- **Track:** Game Development (`track: "Game Development"`)
- **Platform school:** `creative` (School D, Creative Technology)
- **Branch:** `courses/game-development-expansion` (worktree `../academy-wt-gamedev`, cut from `origin/main` 79f17d5)
- **Status:** every course file is `status: "draft"`. The catalogue lists them as "In development" with their module outline; no lessons, assessments or certificates are exposed until the status changes. Nothing on this branch is merged or deployed.
- **Course codes:** no `DFA-` codes are assigned. The DevFoundy course map that allocates codes was not available to this work, and guessed codes could collide (the catalogue build throws on duplicates). Add codes when the map is consulted.

## Catalogue audit (2026-12-16)

The audit covered `content/courses/*.js`, `content/drafts.js`, `content/roster.js`, `src/data/pathways.js` and `docs/`, on `main` and on every local and remote branch (`git grep -il -E 'godot|three\.js|unity3d|game loop|gdscript'` per ref).

| Requested subject | Existing coverage found | Decision |
|---|---|---|
| Godot Game Development | None | New course `godot-game-development` |
| Unity Game Development with C# | None | New course `unity-game-development-csharp` |
| Three.js and Interactive 3D Web Development | None (no WebGL or 3D course on any branch) | New course `threejs-interactive-3d-web` |
| Game Design and Gameplay Programming | **Duplicate in part.** The planned draft `game-dev-fundamentals` (beginner, School D) owns the game loop, input and movement, collision and physics basics, game state and scenes, and playtesting and polish, built as small browser games. | **Substituted.** The course becomes `game-design-gameplay-programming` (intermediate). It does not re-teach the beginner loop, input or collision basics. Those subjects are replaced by design ownership: core loops and mechanics, balancing and tuning data, level design, feedback and game feel, playtesting method, and gameplay architecture (state machines, event buses, data-driven tuning, fixed-timestep determinism, input buffering). `game-dev-fundamentals` stays a draft outline and is untouched. |

The only match on any branch was the `game-dev-fundamentals` outline in `content/drafts.js`.

## Engine and library versions (pinned)

| Course | Version taught | How it was checked |
|---|---|---|
| Godot | **Godot 4.8-stable** (GDScript 2.0), released 2026-12-10 | GitHub releases API `godotengine/godot` latest = `4.8-stable` |
| Unity | **Unity 6.7 LTS (6000.7.0f1)**, Input System **6.7.0**, uGUI **2.7.0** | Installed editor `metadata.hub.json`; package versions from a local 6000.7.0f1 project's `packages-lock.json` |
| Three.js | **three r187 (`three@0.187.0`)** | `npm view three version` |
| Game design | Engine-agnostic; runnable examples are plain JavaScript (ES2022) | Exercises execute in the Academy's JS harness |

## Coverage map (who owns which topic)

Each required topic has one **concept owner**. Engine courses teach the engine's own API for every topic, recap the concept in a paragraph at most, and link to the owner with an in-app `#/course/<id>` link instead of re-teaching theory.

| Topic | Concept owner | Engine-API coverage |
|---|---|---|
| Game loop and timesteps (variable vs fixed, determinism) | game-design (gameplay programming module) | Godot `_process`/`_physics_process`; Unity `Update`/`FixedUpdate`/`LateUpdate`; Three.js `setAnimationLoop` + fixed-step accumulator |
| Scene management | each engine course (engine-specific) | Godot scenes, `SceneTree.change_scene_to_*`, autoloads; Unity `SceneManager`, additive loading; Three.js multiple `Scene` objects, loading, disposal |
| Input systems (actions, remapping, buffering) | game-design owns buffering and coyote time; engines own their input API | Godot InputMap and `InputEvent`; Unity Input System actions and rebinding; Three.js DOM pointer/keyboard/Gamepad API |
| Animation | each engine course | Godot `AnimationPlayer`, `AnimationTree`, `Tween`; Unity Animator, blend trees; Three.js `AnimationMixer` |
| Collision detection | game-design owns collision as a design tool (layers, triggers, response choices) | Godot bodies/areas/layers; Unity colliders/triggers/layer matrix; Three.js `Box3`/`Sphere`/`Raycaster` + hand-written response |
| User interfaces | game-design owns HUD and menu UX | Godot `Control`/containers/themes/focus; Unity UI Toolkit or uGUI; Three.js HTML overlay HUD |
| State management | game-design owns FSMs, event buses, data-driven tuning | Godot signals, Resources, autoloads; Unity ScriptableObjects, C# events; Three.js plain-JS store |
| Level design | game-design owns principles (pacing, teaching through layout, gating) | Godot `TileMapLayer`; Unity greyboxing with prefabs/Tilemap; Three.js levels from data grids |
| Accessibility | game-design owns the principles (remapping, readability, motion, difficulty options, captions) | engine-specific implementation in each course |
| Performance optimisation | game-design owns budgets and the measure-first method | Godot profiler/monitors; Unity Profiler/Frame Debugger/`ObjectPool<T>`; Three.js `renderer.info`, `InstancedMesh`, disposal |
| Debugging | game-design owns debug overlays, deterministic replays, bisecting | Godot debugger/remote tree; Unity Console, Gizmos, Test Framework; Three.js helpers, DevTools |

## Conventions used in every course

- **Structure:** 6 modules × 3 lessons = 18 lessons; every lesson has objectives, takeaways, a `## Common mistakes` section, an original worked example, an interactive exercise and a knowledge check. Every module has an assessment (pass mark 0.7). One final assessment. One capstone project.
- **Draft does not mean thin:** the schema relaxes the 350-word lesson minimum and the 4-question-type check for drafts. Every course here is checked with the published-level gate as well (see "Validation").
- **Runnable code:** the Academy runs JavaScript, Python, SQL and HTML only. Three.js and game-design exercises are auto-graded JavaScript (engine-free logic). Godot and Unity exercises use predict, order, match, classify and reflect types, and `code`/`debug` questions with `language: "text"`. No new runners or languages were added to the platform.
- **Answer quality:** the correct option is not systematically the longest; no assessment can be passed by always choosing one length rank; feedback never names an option by letter or position; no "all/none of the above".
- **Originality:** every example, level and capstone is original. No proprietary game is reproduced and no tutorial is copied. Commercial games are not used as templates. Assets are primitives, procedural shapes and generated sound only; the only third-party asset source mentioned is CC0.
- **Honesty:** no invented statistics, studies or quotes.
- **References:** official documentation only, each link checked for HTTP 200.

## Validation

Run from the worktree root:

```bash
npm run check                       # catalogue in sync, schema, exercise execution, unit tests
node docs/course-production/game-development/tools/strict-gate.mjs . <course-id>   # published-level gate + answer-cue lint
```

Engine-specific verification is recorded per course in `docs/course-production/game-development/verification.md`.

## Per-course checklist

Legend: `[x]` done and verified, `[ ]` not yet.

The same items apply to all four courses: `godot-game-development`, `unity-game-development-csharp`, `threejs-interactive-3d-web` and `game-design-gameplay-programming`. Evidence is in `game-development/verification.md`.

- [x] Course metadata completed (draft, track, school, pinned version in the description)
- [x] Curriculum and module structure completed (6 × 3 = 18 lessons each)
- [x] All lessons fully written (650–1,100 words, each with a `## Common mistakes` section)
- [x] Examples and exercises completed (one per lesson)
- [x] Knowledge checks, module assessments and final assessment completed
- [x] Answer explanations completed (every auto-scored question has an `explain`)
- [x] Capstone project completed, with a reference implementation in `game-development/capstones/<id>/`
- [x] Engine examples checked against official docs (per-API logs in `game-development/verification/`)
- [x] Engine examples executed where possible (see "Not executed" in the verification record)
- [x] References verified (HTTP 200)
- [x] Course registered in `content/roster.js`; catalogue regenerated
- [x] Draft page and catalogue listing verified headless (desktop and 375 px)
- [x] Build and validation passed (`npm run check`, strict gate)
- [ ] Human subject-matter review (Godot, Unity, three.js, game design)
- [ ] Accessibility review of the course pages and capstones by a specialist
- [ ] Human playtest of each capstone
- [ ] `DFA-` course codes assigned from the course map
- [ ] Course ready for release: blocked on the items above. **Not published, merged or deployed.**
