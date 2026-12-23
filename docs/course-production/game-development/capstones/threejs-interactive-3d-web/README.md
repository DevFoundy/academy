# Tilt Labyrinth (reference capstone)

> **Verification update 2026-12-17:** `test/play.spec.mjs` was run headless against three r187 from the CDN in the import map: 13/13 checks passed with no console errors (start, roll, tilt, HUD, pause and resume, 11 draw calls). `node --test test/` passes 15/15. Not yet checked: a real GPU, a real gamepad, and a human play-through.


Reference implementation for the capstone of `threejs-interactive-3d-web`. It's an original marble-board game: tilt a floating board to roll a marble, collect every gem to open the exit, and keep out of the holes. Three levels come from text grids, and best times are saved in `localStorage`.

three.js r187 (`three@0.187.0`) is loaded from jsDelivr through the import map in `index.html`. There is no build step. Loading the page needs network access to `cdn.jsdelivr.net`.

## Layout

| Path | What it is |
| --- | --- |
| `index.html`, `styles.css` | Page, import map, HUD, menus as real buttons, settings form, `aria-live` announcer, canvas fallback text |
| `src/logic/*.js` | Pure game logic, with no three.js and no DOM: level parser and validator, fixed-step accumulator, sphere-vs-box collision, action map and dead zone, screen state machine, save data, and `game.js` (the model) |
| `src/render.js` | three.js view: InstancedMesh floor and walls, shared geometries and materials, level disposal, CSS2D goal label, damped camera, `?debug` helpers (AxesHelper, Box3Helper, CameraHelper, lil-gui, `renderer.info`) |
| `src/ui.js`, `src/input.js`, `src/main.js` | DOM UI and focus management; keyboard, pointer-drag and gamepad input; bootstrap with `THREE.Timer` and `setAnimationLoop` |
| `test/logic.test.mjs` | `node --test` unit tests, including a scripted player that finishes all three levels with the real physics |
| `test/play.spec.mjs` | Headless Playwright end-to-end check |

## Run locally

From this folder, serve it with any static server, for example `python3 -m http.server 8080`, and then go to `http://localhost:8080/`. Add `?debug` to the URL to get the helpers and the tuning panel.

## Tests

```sh
node --test test/                      # pure logic, no browser, no network
node test/play.spec.mjs                # headless Chromium; needs network for jsDelivr
node test/play.spec.mjs /path/to/node_modules/playwright   # or set PLAYWRIGHT_PATH
```

`play.spec.mjs` starts its own static server on `127.0.0.1` with an ephemeral port. It launches Chromium with `headless: true` and SwiftShader, so it never opens a visible window. The script fails on any console error. It starts level 1 from the keyboard, holds ArrowRight and checks that the marble moved, then checks pause and resume with Escape. It saves a screenshot to `<os tmpdir>/tilt-labyrinth-play/play.png`, outside the repository. It loads Playwright from `PLAYWRIGHT_PATH` (or a `playwright` package on the resolve path).

`window.__game` exposes `snapshot()`, `step(seconds)`, `send(event)`, `webgl` and `renderInfo()` for tests.

## Controls

- Keyboard: arrow keys or WASD tilt the board. Escape or P pauses.
- Pointer: press on the board and drag.
- Gamepad (standard mapping): the left stick tilts and Start pauses. In menus, the d-pad moves focus and the bottom face button activates.

Settings cover reduced motion, tilt sensitivity, inverting forward and back, and shadows. The reduced-motion default follows `prefers-reduced-motion` until the player saves a choice.
