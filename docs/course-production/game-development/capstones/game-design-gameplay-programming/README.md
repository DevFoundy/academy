# Lantern Drift: reference capstone for `game-design-gameplay-programming`

An original 2D canvas arena game, built as the reference implementation for the course capstone. A lantern-bearer gathers drifting sparks to keep the light alive while shadow wisps, driven by a finite state machine (wander, chase, flee), roam three hand-designed arenas defined as data.

No dependencies, no build step and no downloaded assets: plain ES modules, Canvas 2D, and sound generated with the Web Audio API.

## Run it

Module scripts do not load from `file://` URLs, so serve the folder locally, for example:

```bash
python3 -m http.server 8000   # then open http://localhost:8000/ in a browser
```

Controls (all remappable in Settings > Controls): arrows or WASD to move, Space to dash, E to pulse light (makes nearby wisps flee, costs light), Esc or P to pause. F3 toggles the debug overlay (FSM states, sense radii, colliders, seed and step).

## Files

| Path | What it is |
|---|---|
| `src/sim.js` | Pure, deterministic simulation (fixed step, seeded RNG, no DOM) |
| `src/fsm.js` | Table-driven state machine and the wisp transition table |
| `src/input-buffer.js` | Input buffer with expiry and consumption (dash and pulse) |
| `src/stepper.js` | Fixed-step accumulator with a spiral-of-death clamp |
| `src/tuning.js` | Tuning table, schema, cross-value invariants, override layers, validation |
| `src/arenas.js` | Three arenas as text grids, parser, reachability (gating) check |
| `src/collision.js` | Circle overlap, spatial-hash broad phase, circle versus tile grid |
| `src/juice.js` | Trauma shake, flash limiter, flash-rate audit |
| `src/events.js`, `src/stack.js` | Event bus and pushdown screen stack |
| `src/telemetry.js` | Local-only telemetry log, viewable and clearable |
| `src/settings.js` | Settings, remappable bindings with conflict swap, safe load/save |
| `src/render.js`, `src/audio.js`, `src/main.js` | Browser layer: drawing, generated sound, menus, input, loop, `window.__game` |
| `design-document.md` | One-page design document |
| `playtest-report-template.md` | Playtest report template |
| `test/logic.test.mjs` | Unit tests for the DOM-free modules (`node --test test/logic.test.mjs`) |
| `test/play.mjs` | Headless Chromium check (`node test/play.mjs [screenshotDir]`) |

## Accessibility features

Remappable controls with conflict swapping; reduced motion (defaults from `prefers-reduced-motion`; removes shake and animates the pulse ring statically); reduce flashing (no full-screen flashes, outline cue instead; full-screen flashes are otherwise limited to one per 0.4 s); screen shake 0 to 100 percent; high-contrast mode; sound captions; assist game speed 100, 85, 70 or 50 percent; shape-coded sparks (stars) and wisp states (round, spiked, dashed) so nothing relies on colour alone; menus fully keyboard operable with visible focus, wrap-around arrow navigation, Back that only pops, and confirmations with Cancel focused.

## Testing

```bash
node --test test/logic.test.mjs     # 15 unit tests
node test/play.mjs /tmp/shots       # headless browser run, 22 checks, screenshots
```

`play.mjs` starts its own static server on a free port, launches headless Chromium (Playwright), loads `index.html?test=1` (auto-run off so `window.__game.step(dt)` drives the simulation deterministically), presses keys, asserts state changes, checks for console errors and saves screenshots. Set `PLAYWRIGHT_PATH` to point at a different Playwright install.

`window.__game` exposes `snapshot()`, `step(dt)`, `start(arenaIndex, seed)` and `setAutoRun(bool)` for tests and replays.
