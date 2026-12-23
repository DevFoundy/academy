# DevOps expansion: completion report

Branch: `courses/devops-expansion`, cut from `origin/main` at 79f17d5. All four courses are **`status: "draft"`, waiting for human review**. Nothing has been merged, pushed or deployed. Drafts appear in the catalogue as "In development" outlines and never expose their lessons.

## Catalogue changes and duplicate handling

| Requested subject | Overlap found | Decision |
|---|---|---|
| Docker and Containerisation | The planned outline `cloud-deployment` listed "Containers" | New course `docker-containerisation`. Removed "Containers" from the `cloud-deployment` outline and added "Infrastructure as code" in its place. |
| CI/CD with GitHub Actions | The `cloud-deployment` outline listed "CI/CD pipelines". The published `git-and-github` has one introductory Actions lesson. | New course `cicd-github-actions` that goes well past that lesson. Replaced the outline item with "Managed databases and backups". `cloud-deployment` now lists both new courses as prerequisites. |
| Linux and Command-Line Engineering | None | New course `linux-command-line`, the foundation course of the track |
| Open-Source Development and Git Collaboration | The published `git-and-github` covers Git basics. The planned outline `open-source-collaboration` covers the same subject. | Wrote out the planned `open-source-collaboration` (same id, outline removed from `drafts.js`). Git basics are linked, not re-taught, and replaced by advanced material: rebase policy, autosquash, bisect run, reflog, worktrees, the triangular fork workflow, signing, rulesets, releases and supply chain. |

Shared files touched:
- `content/roster.js`: added 3 ids
- `content/drafts.js`: removed 1 outline and de-duplicated `cloud-deployment`
- `src/data/pathways.js`: new `devops-engineer` pathway
- `src/data/catalog.generated.js`: regenerated

No app code, tests or Firebase files changed.

## Course coverage

| Course | School / level | Lessons | Prose words | Questions | Exercises (auto-graded code) | Est. hours | Final | Module assessments |
|---|---|---|---|---|---|---|---|---|
| `linux-command-line` | cs / beginner | 20 | 10,362 | 88 | 20 (9) | ~18 | 15 | 7/7/7/6/6 |
| `docker-containerisation` | cs / intermediate | 20 | 10,935 | 88 | 20 (13) | ~21.5 | 15 | 7/6/6/7/7 |
| `cicd-github-actions` | cs / intermediate | 20 | 9,977 | 85 | 20 (15) | ~22 | 15 | 6/6/6/6/6 |
| `open-source-collaboration` | professional / intermediate | 20 | 11,161 | 73 | 20 (10) | ~22 | 15 | 6/6/6/6/6 |
| **Total** | | **80** | **42,435** | **334** | **80 (47)** | **~83.5** | | |

Every course has:
- 5 modules
- lesson objectives and a "Try it" sandbox demonstration in every lesson
- prerequisites
- official-docs resources and a glossary
- all 8 question types
- pass mark 0.7 throughout

Required themes and where they are taught:

| Theme | Where |
|---|---|
| Reproducible environments | Linux M5, Docker M1/M4 |
| Version control and branching | Open Source M2/M3, CI/CD M1 |
| Pull requests | Open Source M3, CI/CD M1 |
| Automated testing | CI/CD M2/M3, Open Source M5 (doctest) |
| Deployment pipelines | CI/CD M5 |
| Dependency management | Linux M5, Docker M4, CI/CD M2/M3, Open Source M5 |
| Documentation | Open Source M4/M5, all capstones |
| Secret management | Linux M5, Docker M4, CI/CD M4, Open Source M5 |
| Troubleshooting | final lesson of every course |

## Capstone projects

| Course | Capstone | Minutes | Req / milestones / tests / rubric |
|---|---|---|---|
| Linux | logkit: a tested log-analysis and backup toolkit | 720 | 10 / 5 / 6 / 5 |
| Docker | Containerise a multi-service orders platform | 900 | 8 / 4 / 6 / 5 |
| CI/CD | Ship it safely: a complete CI/CD pipeline for a small web service | 900 | 9 / 5 / 5 / 4 |
| Open Source | Launch and contribute: a governed open-source library with a documented upstream contribution | 960 | 8 / 5 / 5 / 5 |

For the Linux capstone, a reference solution was built and passed 14 of 14 of its own tests.

## Validation results

- `npm run check` passes:
  - `build:catalog --check` passes.
  - `validate-content` shows 58 of 58 course files valid. Every code solution passes its tests, and no starter passes.
  - `node --test` passes 106 of 106.
- An extra QA gate applied published-level rules to the drafts and passed all 4 courses. It checks:
  - lessons have 350+ words
  - courses use 4+ question types
  - lesson, final and assessment counts are within range
  - feedback never names an option by letter or position
  - there is no answer-length cue
- Share of single and scenario questions where the correct answer is the longest option:

  | Course | Share |
  |---|---|
  | Linux | 22% |
  | Docker | 23% |
  | CI/CD | 15% |
  | Open Source | 27% |

  "Always pick the k-th longest option" passes no assessment.
- Executable examples: each author ran their stated outputs in an isolated scratch sandbox on macOS (bash 3.2, BSD userland, Git 2.54).

  | Course | Checks passed / failed | What was run |
  |---|---|---|
  | Linux | 158 / 0 | shell outputs, exit codes, getopts, a local `http.server` with curl |
  | Docker | 126 / 0 | exit-code demos, `.dockerignore` and `_FILE` secret helpers, `bash -n` on 43 blocks |
  | CI/CD | 67 / 0 | 17 snippets with stated output, plus JSON and YAML parsing |
  | Open Source | 53 / 0 | every Git demo against local bare repos only, with no network remotes |

- All linked resource URLs returned HTTP 200 on 2026-12-16.
- Action versions in CI/CD were checked against the GitHub releases API on 2026-12-16 and bumped to the current majors. That bumped:
  - `checkout@v7`
  - `configure-pages@v6`
  - `deploy-pages@v5`
  - `upload-pages-artifact@v5`
- Headless Playwright smoke test (guest mode) passed with no console errors: `#/courses`, both course pages, `#/paths` and `#/paths/devops-engineer` render, and the drafts show "In development". All 80 lesson bodies render through `src/core/markdown.js` with no leftover callout or fence markers.

## Outstanding issues for review

1. **Not executed, only statically checked.** Docker isn't installed and actionlint isn't available, so these were checked statically only:
   - all `docker` and `docker compose` demos, the 13 Dockerfiles and 10 Compose files
   - 28 GitHub Actions workflow, action and Dependabot YAML blocks
   - systemd, apt and dnf commands, and Linux-only tools (`ss`, `getent`, `dig`, `/proc`)
   - `git filter-repo` and Git LFS
   - the GitHub ruleset JSON and issue-form keys

   YAML was parsed with Ruby, and keys were checked against the official docs. A reviewer with Docker and a throwaway GitHub repo should run the Docker module demos and the CI/CD capstone workflow once.
2. **Claims to confirm against primary docs:**
   - Docker: whether non-root processes can bind ports below 1024 in Engine 20.10+; Docker Scout packaging; the fallback for single-quoted exec form; the OOM demo output (`exit=137 oom=true`, which can depend on swap).
   - CI/CD:
     - the tj-actions/changed-files incident date (March 2025)
     - whether Dependabot updates SHA pins together with their comment
     - the read-only `GITHUB_TOKEN` default for new repositories
     - the concurrency `queue` option
     - the Vitest JUnit flags
     - the permissions `actions/attest` needs
   - Linux: the systemd 90-second default stop timeout; version-manager file names.
   - Open Source: the ruleset JSON field names.
3. **Platform wording.** Quoted error texts are the macOS/BSD versions; the lessons say so (for example Errno 48 vs 98 on Linux, and BSD `sed -i`).
4. **In-app links between drafts.** The Open Source course links `#/course/cicd-github-actions`, which shows "In development" until that course is published. Publish the track together, or remove the link first.
5. **No DFA codes assigned.** The course map's codes for these subjects weren't available here. Add `code` when publishing.
6. **AI self-review only.** All QA so far is automated or authored by AI. The courses need human subject-matter review before anyone sets `status: "published"`.
7. **Parallel expansion branches.** `courses/backend-cloud-expansion` and `courses/software-engineering-expansion` started from the same base. Check them for Docker, CI or Git overlap before merging. When merging, keep both sides of `roster.js` and `pathways.js`, and regenerate the catalogue.
