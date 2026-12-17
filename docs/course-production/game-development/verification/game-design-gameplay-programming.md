# Verification log: game-design-gameplay-programming

Course is engine-agnostic. Engine APIs are not taught (engines are only named in the description and the last lesson's in-app links), so the APIs verified are the browser and JavaScript APIs the lessons and the capstone use, plus the external frameworks/guidelines cited. Checked 2026-12-16.

## APIs and facts

| API / fact | Doc URL | What was confirmed | Date |
|---|---|---|---|
| `requestAnimationFrame` | https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame | Callback gets a DOMHighResTimeStamp; calls are paused in most browsers in background tabs / hidden iframes (lesson 5.1 claim) | 2026-12-16 |
| `KeyboardEvent.code` | https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code | Represents the physical key, not altered by layout or modifiers (lesson 4.3, capstone bindings) | 2026-12-16 |
| Key code values `Space`, `Escape`, `KeyE`, `KeyP`, `F3`, `ArrowLeft` | https://developer.mozilla.org/en-US/docs/Web/API/UI_Events/Keyboard_event_code_values | Exact strings confirmed | 2026-12-16 |
| `KeyboardEvent.repeat` | https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/repeat | Page exists (HTTP 200); used to ignore auto-repeat for dash/pulse | 2026-12-16 |
| `BaseAudioContext.createStereoPanner` / `StereoPannerNode.pan` | https://developer.mozilla.org/en-US/docs/Web/API/BaseAudioContext/createStereoPanner , https://developer.mozilla.org/en-US/docs/Web/API/StereoPannerNode/pan | Method exists, Baseline widely available; pan ranges -1 to 1 | 2026-12-16 |
| `AudioParam.exponentialRampToValueAtTime` | https://developer.mozilla.org/en-US/docs/Web/API/AudioParam/exponentialRampToValueAtTime | Target must be positive (capstone ramps to 0.0001, never 0) | 2026-12-16 |
| `createOscillator`, `createGain`, `AudioContext()` | https://developer.mozilla.org/en-US/docs/Web/API/BaseAudioContext/createOscillator (and createGain, AudioContext/AudioContext) | Pages exist (HTTP 200); AudioContext created lazily inside a keydown/pointerdown handler (user gesture) | 2026-12-16 |
| Web Audio API overview | https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API | HTTP 200; course resource | 2026-12-16 |
| Canvas 2D: `createRadialGradient`, `setLineDash`, Canvas API | https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/createRadialGradient , .../setLineDash , https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API | Pages exist (HTTP 200); exercised without errors in the headless run | 2026-12-16 |
| `prefers-reduced-motion` + `window.matchMedia` | https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion , https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia | Values `no-preference` / `reduce`; queried via matchMedia (ran without error headless) | 2026-12-16 |
| `localStorage` | https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage | HTTP 200; capstone wraps access in try/catch with in-memory fallback | 2026-12-16 |
| `performance.now()` | https://developer.mozilla.org/en-US/docs/Web/API/Performance/now | HTTP 200; lesson 6.1 says it gives high-resolution timestamps | 2026-12-16 |
| `Math.imul` (mulberry32) | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/imul | HTTP 200; outputs of mulberry32 for seeds 7 and 42 computed by running the code in Node (exercise 6.2 test values) | 2026-12-16 |
| MDN "Anatomy of a video game" | https://developer.mozilla.org/en-US/docs/Games/Anatomy | HTTP 200; course resource | 2026-12-16 |
| Node test runner (`node --test`) | https://nodejs.org/api/test.html | HTTP 200; tests run on Node v26.12.1 | 2026-12-16 |
| Playwright `chromium.launch({ headless: true })` | https://playwright.dev/docs/api/class-browsertype | HTTP 200; local install at a local Playwright install used | 2026-12-16 |

## Cited frameworks and guidelines

| Source | URL | What was confirmed | Date |
|---|---|---|---|
| MDA paper | https://users.cs.northwestern.edu/~hunicke/MDA.pdf | HTTP 200. Title "MDA: A Formal Approach to Game Design and Game Research", authors Robin Hunicke, Marc LeBlanc, Robert Zubek; MDA = Mechanics, Dynamics, Aesthetics; developed/taught in the GDC Game Design and Tuning Workshop 2001-2004; the extracted text says designers benefit from approaching the task from both perspectives (analysing the result to refine the implementation and vice versa) and that games are created by designers and consumed by players. Only about the first page of text could be extracted from the PDF streams, so the lesson sentence was worded to match exactly that ("analysing a game in both directions, from the implementation towards the experience and back"); the more specific designer-lens / player-lens passage of the paper was NOT verified and is not claimed. Course explains MDA in its own words; no quotes. | 2026-12-16 |
| Game Accessibility Guidelines | https://gameaccessibilityguidelines.com/full-list/ | HTTP 200. Categories motor, cognitive, vision, hearing, speech, general; tiers basic, intermediate, advanced. Guideline titles confirmed: "Allow controls to be remapped / reconfigured" (Motor, Basic); "Avoid flickering images and repetitive patterns" (Cognitive, Basic); "Ensure no essential information is conveyed by a fixed colour alone" (Vision, Basic); "Provide subtitles for all important speech" (Hearing, Basic); "Offer a wide choice of difficulty levels" (General, Basic); "Allow difficulty level to be altered during gameplay, either through settings or adaptive difficulty" (General, Intermediate); "Include an option to adjust the game speed" (Motor Basic / Cognitive Intermediate). Two titles quoted verbatim in lesson 3.3. | 2026-12-16 |
| WCAG 2.2 SC 2.3.1 Three Flashes or Below Threshold | https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html | HTTP 200. Level A; no more than three flashes in any one-second period unless below the general flash and red flash thresholds (lesson 4.3 body and fill question use this wording) | 2026-12-16 |
| WCAG 2.2 SC 2.3.3 Animation from Interactions | https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html | HTTP 200 (background only; not cited in the course) | 2026-12-16 |

## Resource links in the course file (all HTTP 200 on 2026-12-16)

gameaccessibilityguidelines.com/full-list/, MDN Games/Anatomy, MDN Canvas_API, MDN Web_Audio_API, W3C three-flashes Understanding page, MDA PDF, MDN prefers-reduced-motion. Also https://gameaccessibilityguidelines.com/ (200).

## Not verified / deliberately avoided

- No engine API (Godot, Unity, three.js) is taught; engine names appear only as links. Nothing engine-specific to verify.
- Removed an unverified legal claim about mandatory drop-rate disclosure; replaced with a general instruction to check legal/ethical requirements per market.
- No statistics, studies or quotes beyond two short GAG guideline titles.
- `git bisect` mentioned by name only (lesson 6.2); not documented here beyond general knowledge.
- Floating-point determinism across machines is described cautiously ("can occasionally differ ... networked lockstep games need extra care"), not as a precise claim.
- Playwright run uses the cached headless Chromium; no visible browser was opened.
