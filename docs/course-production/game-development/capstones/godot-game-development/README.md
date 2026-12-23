# Beacon Run: reference implementation (Godot 4.8)

This is the reference solution for the capstone of the **Godot Game Development** course (`godot-game-development`). It is an original game. A lamplighter crosses three short levels and touches every beacon to light it, which opens the exit gate. Patrolling drifters send the player back to the start of the level. Best times are saved between sessions.

> **Status: run headless on Godot 4.8-stable (2026-12-17); not yet played by a person.** The project imported with no errors and ran 600 frames from the title scene with no errors. A scratch-only test driver (`../../tools/godot-capstone-driver.gd`, added as a second autoload in a copy of the project) then played the full run: title, settings, all three TileMapLayer levels (landing on tiles, moving, jumping, pausing and resuming with the timer frozen, lighting every beacon through real physics overlaps, opening and entering each gate), the results screen, and saving best times to `user://`. Result: 26/26 checks passed and the log had no script errors. Still unverified: the drifters' threat and the respawn on a fall, how the levels feel to play, remapping through the settings UI, screen-shake visuals, audio, and desktop or Web exports.

## Requirements

- Godot **4.8-stable**, standard build. GDScript only, so the .NET build is not needed.
- No other assets or plugins. The project contains no image, audio or font files:
  - tiles are drawn into an `Image` at run time;
  - characters are `Polygon2D` shapes or custom `_draw()` code;
  - the chime is an `AudioStreamWAV` generated in code.

## How to open and run

1. Start Godot 4.8 and choose **Import** in the Project Manager.
2. Select this folder's `project.godot` and confirm.
3. On the first open, the editor imports the project and builds its class cache, which creates a `.godot/` folder (ignored by `.gitignore`).
4. Press **F5**, or the Run Project button. The main scene is `res://scenes/title.tscn`.
5. To check collision setup, turn on **Debug > Visible Collision Shapes** before running.

## Controls (defaults, remappable in Settings)

| Action | Keyboard | Gamepad |
|---|---|---|
| `move_left` / `move_right` | A / D, Left / Right | Left stick |
| `jump` | Space, W, Up | Bottom face button (button 0) |
| `pause` | Escape | Start (button 6) |

Menus use Godot's built-in `ui_*` actions: arrows or Tab to move, Enter or Space to activate, and the gamepad d-pad with the bottom face button.

When you remap a key in Settings, it replaces that action's **keyboard** bindings with a single key; gamepad bindings stay. While a rebind is waiting, Escape cancels it, except when you are rebinding `pause`. A key that another action already uses is refused, and a message says which action has it. **Reset controls** reloads the project defaults.

## Project structure

| Path | Purpose |
|---|---|
| `project.godot` | Input Map, Compatibility renderer, `Game` autoload, named physics layers, 960×540 `canvas_items` stretch |
| `scripts/game.gd` | Autoload. It holds level layouts as text rows, run state, scene changes, settings (`user://settings.cfg` via `ConfigFile`), key bindings, best times (`user://best_times.json` via `FileAccess` + `JSON`) and the generated chime |
| `scenes/title.tscn`, `scripts/title.gd` | Title menu: Start, Settings, Quit (hidden on Web), best times |
| `scenes/settings.tscn`, `scripts/settings.gd` | Volume, text size, screen shake, reduced motion and key remapping. Rows are built in code; every change applies and saves immediately |
| `scenes/level.tscn`, `scripts/level.gd` | One level scene, reused for all three levels. It builds a `TileSet` procedurally, fills the `TileMapLayer`, spawns beacons, drifters and the gate, counts lit beacons and times the level |
| `scenes/player.tscn`, `scripts/player.gd` | `CharacterBody2D`: velocity, `get_gravity()`, `move_and_slide()` and respawn |
| `scripts/shake_camera.gd` | `Camera2D` shake through `offset`, ignored when the screen-shake setting is off |
| `scenes/beacon.tscn`, `scripts/beacon.gd` | `Area2D` that emits `lit`. The lit and unlit states differ by shape and by a text label, not only by colour |
| `scenes/drifter.tscn`, `scripts/drifter.gd` | Patrolling hazard. It turns at walls (`is_on_wall()`) and at ledges (`RayCast2D`), and its hitbox `Area2D` respawns the player |
| `scenes/gate.tscn`, `scripts/gate.gd` | Exit `Area2D`. It shows LOCKED or OPEN as text and emits `entered` once open |
| `scenes/hud.tscn`, `scripts/hud.gd` | `CanvasLayer` HUD showing "Beacons n/m", the timer and a level banner (static when reduced motion is on) |
| `scenes/pause_menu.tscn`, `scripts/pause_menu.gd` | `CanvasLayer` with `process_mode = 3` (Always). It toggles `SceneTree.paused`; every exit path unpauses |
| `scenes/results.tscn`, `scripts/results.gd` | Per-level and total times, with new bests marked |

### Physics layers

| Layer | Name | Who is on it | Who scans it |
|---|---|---|---|
| 1 | world | `TileMapLayer` tiles (`TileSet` physics layer 0) | player, drifters, ledge rays |
| 2 | player | player | beacons, gate, drifter hitboxes |
| 3 | hazards | drifter bodies and hitboxes | nobody |
| 4 | pickups | beacons and gate | nobody |

### Design choices worth reading

- **Levels are text.** `Game.LEVELS` holds three 40×17 layouts. In each one, `#` is ground, `P` the start, `B` a beacon, `D` a drifter and `G` the gate. `level.gd` turns each `#` into a cell with `TileMapLayer.set_cell()`, so no `tile_map_data` is written by hand.
- **Call down, signal up.** Beacons and the gate only emit signals. The level connects to those signals, then calls the HUD and the gate. Only the level and the menus talk to the `Game` autoload.
- **Deferred work in physics callbacks.** The drifter hitbox respawns the player with `call_deferred("respawn")`, and the level finishes with `Game.complete_level.call_deferred(...)`. Neither moves bodies nor swaps scenes in the middle of a physics step.
- **Saves are defensive.** Missing or unreadable files fall back to defaults with a `push_warning()`. Loaded values are type-checked and clamped.

## Web export notes

- The project already uses the **Compatibility** renderer, which Web export requires.
- `user://` is stored in the browser's IndexedDB, so settings and best times persist only if the browser keeps site data.
- The chime is a generated `AudioStreamWAV` (sample data), not an `AudioStreamGenerator`. That matters because Web exports use sample playback by default, and sample playback does not support procedural audio generation. The chime plays only after player input (lighting a beacon or moving the volume slider), which fits browser autoplay rules.
- Quit is hidden on Web because a page cannot close its own tab.

## What was checked (static only)

A Python script, kept outside this folder, checked the following:

- every `.tscn` starts with `[gd_scene format=3]`;
- every `ext_resource` path exists;
- every `SubResource` is defined before it is used;
- every node's `parent` path exists;
- every `$NodePath` used in a script exists in that script's scene;
- every `res://` path in `project.godot` exists;
- every input action used in code is defined in the Input Map;
- every `Game.<member>` reference exists in `game.gd`;
- scripts are indented with tabs only and their brackets are balanced.

The `project.godot` input-event serialisation was copied from the format used by the official Godot demo projects.

API names and signatures were checked against the Godot 4.8 class reference, including `TileMapLayer`, `TileSet`, `TileSetAtlasSource`, `TileData`, `Image`, `ImageTexture`, `InputMap`, `InputEventKey`, `ConfigFile`, `FileAccess`, `JSON`, `AudioStreamWAV`, `PackedByteArray.encode_s16`, `RayCast2D`, `Area2D`, `Camera2D`, `CanvasLayer`, `CanvasItem` drawing and `SceneTree`.

## Not verified

These have **not** been confirmed, because nothing was run:

- that the GDScript parses without errors or warnings in 4.8;
- that the level layouts feel right. Jump height is about 117 px (`JUMP_VELOCITY` -480 with the default gravity of 980), so platforms are at most 3 tiles above the surface below them, but this is untested;
- drifter ledge turning, the timing of the pause menu and transitions, and remapping edge cases;
- desktop and Web exports.

If something fails on first open, check the Debugger's **Errors** tab. Likely spots are static-typing complaints in `settings.gd` and `game.gd`, and the procedural `TileSet` set-up in `level.gd`.
