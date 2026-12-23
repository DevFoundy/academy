# Architecture and decisions

## Goals and constraints

- **Static hosting:** it must keep working on GitHub Pages under `/academy/`, with no server we have to run.
- **Content growth:** many courses, with no application rewrite when one is added.
- **Real interactivity:** every advertised tool genuinely works.
- **Correctness:** learner progress is never lost, and content is never rendered unsafely.

## Key decisions

| Decision | Why | Trade-off |
|---|---|---|
| **Native ES modules with no bundler and zero npm dependencies** | GitHub Pages serves the repo as-is. There's no build to break, no dependency supply chain, and contributors can read the source directly. Modules load in parallel and views are lazy-loaded with `import()`. | No minification. Mitigated by lazy loading and `modulepreload` for the shell. |
| **Hash routing** (`#/course/x`) | Deep links work on a Pages project site without a 404 redirect hack, and the `/academy/` base path never matters because every asset URL is relative. | URLs contain `#`. Each published course also has a generated static page at `course/<id>/` for search engines and link previews. Old `#/lesson/1-1` links stay valid (see `legacyRedirect`). |
| **One data-only module per course** (`content/courses/<id>.js`) | Courses lazy-load only when opened. They're reviewable in PRs, and the same file is imported by the app, the validator and the tests. | The catalogue index has to be generated: `scripts/build-catalog.mjs`, checked in CI. |
| **Computed durations** (`courseStats`) | Estimates come from real content: words, code lines, questions, exercises and the authored project time. They can't drift from the material. | Reading-speed assumptions are documented in `CONTENT_SCHEMA.md`. |
| **Escape-first Markdown subset** (`core/markdown.js`) | Content can never inject HTML or script. Links are limited to `https:` and in-app `#/` routes. | Authors get a deliberately small syntax. |
| **Draft vs published** | Courses being written appear as outlines and never expose lessons or certificates. `build-catalog` only publishes a course that is `status: "published"` **and** schema-valid. | |
| **Shared execution harness** (`core/harness.js`) | "The solution passes its tests" means exactly the same thing in the browser runners and in the Node validator, so CI catches a broken exercise before learners do. | |

## Runtime overview

```
index.html ─► src/main.js ─► router (hash) ─► views/* (lazy) ─► components/*
                   │                                  │
                   ├─ core/store.js  ◄── localStorage  ├─ data/loader.js ─► content/courses/<id>.js (lazy)
                   └─ services/account.js (optional) ──► Firebase Auth + Firestore (users/{uid})
```

- **Theme:** read from the `devfoundy-theme` key that the main DevFoundy site also uses. Both live on the same origin, so the choice follows the learner across sites. An inline script applies it before first paint.
- **Accessibility:**
  - On each navigation after the first load, focus moves to the new page's `h1`.
  - There is a skip link and semantic landmarks.
  - Every interactive exercise has a keyboard path: ordering uses up/down buttons and matching uses selects.
  - Drawers close on Escape.
  - `prefers-reduced-motion` disables animation.
  - Colour tokens are chosen for WCAG AA contrast in both themes.

## Founder's note on Professional Development

`src/data/professional-notice.js` holds the words and decides where they apply: any course whose `school` is `professional`, so new courses in that school are covered without a list to update. `src/components/founder-note.js` is the modal.

- **When it opens:** the router offers it after the page is drawn, for the filtered catalogue (`#/courses?school=professional`), course pages and everything under `#/learn/`. The catalogue also offers it when the subject is picked there, because filtering changes the address without a navigation. It never covers the sign-in or migration screens.
- **What is remembered:** `devfoundy-academy:founder-note` is set in `sessionStorage` once the note is answered or closed with Escape, and in `localStorage` only when "Don't show this again" is ticked. Both stay out of the learner's saved state, so they are not synced, exported or covered by the Firestore rules. `sessionStorage` belongs to one tab: a new tab shows the note again. Leaving with the browser's Back button is not an answer.
- **Permanent notice:** `professionalNotice()` is used by the course page, the planned course page, the lesson frame and the static page generator. The text on the About page is in `views/about.js`.

## Learner state (`core/state.js`, `core/store.js`)

- **Storage:** saved under `devfoundy-academy:v2` in localStorage and namespaced because other DevFoundy projects share the origin.
- **Shape:** each fact carries a timestamp: lesson completions, assessment bests and attempts, milestones, notes, bookmarks (with tombstones), recently viewed lessons, practice history, certificates and lab state.
- **Legacy migration:** on first load, the original single-course save (`devfoundy-academy-v1`) is mapped to the rebuilt flagship course through each lesson's `legacyId`, then merged in.
  - The v1 key is never deleted.
  - Old quiz passes aren't copied because the assessments changed. The count is reported instead.
- **Cross-device merge** (`mergeStates`) works field by field:
  - completions are a union, keeping the earliest completion time
  - assessment scores keep the best score, and attempts add up
  - notes, bookmarks and milestones take the newest change
  - for certificates, the earliest issue wins

  This means a stale device can't erase newer progress, and syncing is safe to repeat.

- **Learning days and review:** kept inside `labs.activity` and `labs.review`, because the Firestore rules fix the top-level keys. A run of learning days allows two rest days, and nothing is taken away when it ends.
- **Imported and synced saves are not trusted:** `normalizeState` drops text found in fields that only hold numbers, and pages escape those values too.
- **Completing a course:** `noteCompletion` runs on the course, certificate and learning pages, so a course finished by merging two devices is recorded.

## Offline copies

`sw.js` asks the network first and uses a saved copy only when that fails, so a deploy reaches learners at once. `src/services/offline.js` registers it and saves whole courses on request. It is off at localhost unless the address has `?sw=1`. To withdraw it, set `ENABLED = false` in `sw.js` and deploy: each browser then removes the worker and its caches on the next visit.

## Slow pages

A view that waits for a course must check `isCurrent()` before it draws, saves or navigates. Otherwise a page that loads late replaces the one the learner has moved to. `getCourse` in `views/learn/shell.js` does this for the learning pages.

## Sandboxing learner code

No learner code ever runs on a server.

| Language | Where | Isolation |
|---|---|---|
| JavaScript | Disposable Web Worker from a Blob URL | No DOM. `fetch`, `XMLHttpRequest`, `WebSocket`, `importScripts` and related APIs are removed before user code runs. Terminated after 3 s, so infinite loops can't freeze the page. |
| Python | Pyodide 0.27.7 (pinned) in a Worker | WebAssembly CPython. Terminated on timeout, and a fresh worker starts next time. `input()` is disabled. |
| SQL | sql.js 1.13.0 (pinned) in a Worker | Each run uses a fresh in-memory copy of the sample database. |
| HTML/CSS/JS | `iframe` with `sandbox="allow-scripts allow-modals"` (opaque origin) plus a restrictive CSP meta tag | It can't reach the Academy's DOM, cookies or storage, and `form-action 'none'` blocks form submissions. Console output reaches the parent via `postMessage`, and the parent checks that the message came from that frame. HTML grading parses the learner's markup with `DOMParser`, which never executes scripts. |

The Pyodide and sql.js runtimes come from jsDelivr at pinned versions and are cached by the browser. If the network is unavailable, learners see a clear "couldn't download" message.

## Rendering safety

Every dynamic value is inserted through `esc()` or the escape-first Markdown renderer. The highlighter escapes each token before wrapping it. There are no inline event handlers, and no user or content string is ever passed to `eval`. The exception is the deliberately sandboxed runners described above.

## Performance

- The first paint needs `index.html`, the CSS and the shell modules. The catalogue index is about 63 KB uncompressed (smaller with the gzip that GitHub Pages applies), and course content and lab modules load on demand.
- Cover art is generated SVG, so no image downloads are needed.
- Layout shift is avoided: the header and footer are in the HTML, and covers have fixed aspect ratios.

## Deploys and the module cache

GitHub Pages serves every file with `max-age=600`, and each file expires on its own. Right after a deploy, a browser can therefore combine a fresh module with a cached old one. If the fresh module imports an export the old one doesn't have yet, linking fails with a `SyntaxError` such as "does not provide an export named". A plain reload doesn't fix this, because browsers only revalidate the page itself.

`core/stale-modules.js` recognises these link errors, re-downloads every same-origin script the page has loaded with `cache: "reload"`, and reloads once. A sessionStorage timestamp allows one attempt per minute, so a real bug shows the normal error page instead of looping. It runs from the `route()` error handler in `main.js`, and from an inline guard in `index.html` for the case where `main.js` itself fails to link. Modules imported outside `route()`, such as the code runners loaded when a learner clicks Run, aren't covered.

When you change shared modules, you don't need to bump anything. Keep `core/stale-modules.js` free of imports, and keep its exports backward compatible.

## Adding things

- **Course:** follow `docs/CONTENT_SCHEMA.md`, add the ID to `content/roster.js`, remove its outline from `content/drafts.js`, then run `npm run build:catalog` and `npm run check`.
- **Lab:** add an entry to `src/labs/registry.js` and a module exporting `mount(root, ctx)` to `MODULES` in `src/views/labs.js`.
- **Pathway:** edit `src/data/pathways.js`. The tests verify that every course ID exists.
- **Mascot reaction or profile field:** see `docs/MASCOT_AND_PROFILES.md`. New profile fields go inside the existing `profile`/`prefs` maps (the Firestore rules fix the top-level keys) and must be whitelisted in `src/core/profile.js`.

## Known limitations

- Certificates are self-issued until the verification backend is deployed. See `ACCOUNTS_AND_CERTIFICATES.md`.
- There is no Content-Security-Policy on the main page, because the sandboxed preview iframe would inherit it. That would block learners' inline scripts.
- The Prompt Lab doesn't call an AI model; doing that would need a server that keeps API keys secret.
