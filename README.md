# DevFoundy Academy

**Learn the technology. Build the future.**

DevFoundy Academy is a free, open learning platform from [DevFoundy](https://devfoundy.devfoundy.workers.dev/). It offers practical courses in artificial intelligence, software development, computer science, creative technology and professional practice. Every published course comes with interactive exercises, assessments with explanations, and a capstone project.

Live site: <https://devfoundyacadamy.is-cool.dev/>

## What's inside

| | |
|---|---|
| **Courses** | Published courses across six schools, plus planned courses shown as syllabus outlines. See `content/`. |
| **Learning interface** | A three-pane lesson reader (curriculum, lesson, notes and tools) with bookmarks, notes, resume, recently viewed lessons, practice history and a dashboard |
| **Assessments** | Eight question types: multiple choice, multi-select, scenario, fill in the blank, code completion, find-the-bug, ordering, and self-assessed short answers. Every wrong option gets feedback, and retries are unlimited. |
| **Labs** | Code (JS, Python, web), Prompt, AI Concepts (tokens, context, temperature, neural networks, RAG), SQL, Algorithms, Debugging and Architecture |
| **Certificates** | Claimed by signed-in learners once all completion criteria are met, and recorded in their account under Firestore rules. They are clearly labelled as not independently verified (see the docs) |
| **Accounts** | Optional Google sign-in with Firestore sync. Every course can be finished as a guest. Guest progress moves into the account at sign-in, and you can export, import or delete your data. Accounts are inactive until a Firebase project is configured. |

## Run locally

The app uses native ES modules, so it must be served over HTTP. Opening `index.html` as a `file://` URL won't work.

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080/>. There is no build step and no npm dependencies.

## Checks

Requires Node.js 22.13 or later. Python 3 is optional; it lets the validator execute Python exercises.

```bash
npm run check
```

This runs four things, the same as CI (`.github/workflows/ci.yml`):

1. `node scripts/build-catalog.mjs --check` confirms the generated catalogue matches the content.
2. `node scripts/build-course-pages.mjs --check` confirms the static course pages and `sitemap.xml` match the catalogue.
3. `node scripts/validate-content.mjs` validates every course against the schema and **executes every code exercise**. JavaScript runs in `vm`, Python in `python3` and SQL in `node:sqlite`, so it fails if any solution doesn't pass its own tests.
4. `node --test "tests/*.test.mjs"` runs unit tests for routing, scoring, progress, persistence, legacy migration, cross-device merge, Markdown safety, search, certificates and the lab algorithms.

After adding or editing a course, run `npm run build:catalog`. It rebuilds the catalogue, then the static course pages and sitemap.

## Course pages and share image

Search engines and link previews can't read hash routes, so each published course also has a static page at `course/<id>/`, with a button into the app. Don't edit these pages or `sitemap.xml` by hand. Run `npm run build:pages` after changing the footer in `index.html`, the cover art, the school list or the page template in `scripts/build-course-pages.mjs`.

The share image is `assets/og/devfoundy-academy.png`. Its source is `assets/og/share-image.html`: serve the repository, open that page at 1200×630 in a headless browser and save a screenshot over the PNG.

## Deploy (GitHub Pages)

Publish the repository root from the `main` branch: **Settings → Pages → Deploy from a branch → main / root**.

- Routing uses hash URLs (`#/course/...`). Deep links therefore work under the `/academy/` base path without 404 rewrites.
- All asset paths are relative.
- `.nojekyll` stops Jekyll from processing the site.

## Project structure

```
index.html                 app shell (header/footer render before JS)
assets/css/                tokens · base · components · views · learn · labs · print
src/main.js                bootstrap, routes, theme, header, migration
src/core/                  pure logic: schema, markdown, highlight, harness, state, store,
                           progress, scoring, search, router, certificate, dom helpers
src/data/                  catalog.generated.js, schools, pathways, covers, sql-datasets, loader
src/components/            editor, questions, exercises, palette, ui fragments
src/views/                 home, catalog, course, learn, dashboard, paths, labs, account,
                           certificate, about
src/labs/                  lab UIs + pure lab algorithms (ai-concepts, algorithms, prompt-analysis)
src/runners/               sandboxed JS worker, Pyodide worker, sql.js worker, web preview
src/services/account.js    optional Firebase Auth + Firestore sync
course/<id>/index.html     generated static page per published course (don't edit by hand)
assets/og/                 share image and its HTML source
content/courses/*.js       one file per published course (pure data)
content/drafts.js          outlines of planned courses
content/roster.js          every planned course id
scripts/                   build-catalog, build-course-pages, validate-content
tests/                     node --test suites
firestore.rules            per-user security rules
docs/                      architecture, content schema, accounts & certificates
```

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): design decisions, data flow, security model and performance
- [docs/CONTENT_SCHEMA.md](docs/CONTENT_SCHEMA.md): how to write a course, plus the full schema and quality bar
- [docs/ACCOUNTS_AND_CERTIFICATES.md](docs/ACCOUNTS_AND_CERTIFICATES.md): enabling Google sign-in, the Firestore rules, and the certificate trust model

## Honesty commitments

- No fabricated student numbers, reviews, testimonials, partnerships or accreditation.
- Courses still being written appear as **in development**, with an outline only and never placeholder lessons.
- The Prompt Lab's analysis is a transparent local checklist, not an AI model.
- Certificates are completion records. They are not independently verified, and they are not academic or professional qualifications.

## Contributing

Corrections and new courses are welcome. Read the content guide, then validate your course and run the tests before opening a pull request. (The repository doesn't yet declare a licence; the maintainer should add one before accepting outside contributions.)
