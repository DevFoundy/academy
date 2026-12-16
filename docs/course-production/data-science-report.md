# Data Science track: completion report (2026-12-16)

Branch `courses/data-science-expansion` (off `origin/main` 79f17d5). Nothing has been pushed, merged or deployed. All four courses are committed with `status: "draft"`: the catalogue lists them as "In development" and the app never serves their lessons, assessments or certificates. To release one, change `status` to `"published"` and run `npm run build:catalog`. Each course already passes validation at the published bar.

Brief, syllabi and duplicate-subject decisions: [`data-science.md`](data-science.md). Gate output per course: [`data-science/results/`](data-science/results/).

## Courses

| Course | School / level | Prerequisites | Lessons | Exercises | Checks / module Qs / final Qs | Est. time | Capstone |
|---|---|---|---|---|---|---|---|
| Data Visualisation and Exploratory Analysis (`data-visualisation-eda`) | cs / intermediate | python-for-beginners | 20 (5x4) | 20: 12 Python, 2 HTML/SVG, 1 predict, 3 classify, 1 match, 1 reflect | 40 / 31 / 14 | 14.5 h | An honest exploratory report on a bundled dataset (480 min) |
| Data Engineering Fundamentals (`data-engineering-fundamentals`) | cs / intermediate | python-for-beginners, databases-sql | 20 (5x4) | 20: 16 Python, 1 SQL, 2 classify, 1 reflect | 32 / 30 / 14 | 17 h | An idempotent e-commerce batch pipeline (600 min) |
| Machine Learning Engineering (`machine-learning-engineering`) | ai / intermediate | intro-to-ai, data-visualisation-eda | 20 (5x4) | 20: 17 Python, 2 classify, 1 match | 40 / 30 / 14 | 17 h | An end-to-end classifier with an honest model card (600 min) |
| Neural Networks and Deep Learning (`neural-networks-deep-learning`) | ai / advanced | machine-learning-engineering | 20 (5x4) | 20: 15 Python, 1 predict, 1 order, 2 classify, 1 `neural` lab | 40 / 30 / 13 | 15.5 h | A reproducible numpy MLP for the digits, with an ablation study and a model card (480 min) |

Every course has a glossary, skills, objectives, resources, lessons of roughly 450–720 words of prose, module assessments of 6–7 questions and a final assessment with pass mark 0.7. The assessments use all 8 question types, and `feedback` explains every option. All four courses share the track "Data Science". No DFA codes were assigned, because none could be found for these subjects.

## Required coverage

| Topic | Visualisation & EDA | Data Engineering | ML Engineering | Neural Networks |
|---|---|---|---|---|
| Data cleaning | Module 2 (missingness, types, duplicates, tidy) | Module 2 (contracts, quarantine, dedup) | Module 2.1 (train-only imputation) | 1.4 (duplicates, label errors) |
| Feature engineering | 2.4 reshaping, derived fields | 3.4 point-in-time feature tables | Module 2 (encoding, construction, pipelines) | 3.2 input scaling, 4.4 learned features |
| Model training | (analytical: from EDA to hypotheses, 5.4) | 3.4 training-set construction | Module 3 | Modules 2–3 |
| Evaluation metrics | 3.4 uncertainty (bootstrap) | 4.4 data-quality metrics | Module 4 | 5.2 calibration, 5.3 attack AUC |
| Overfitting | 3.3 multiple comparisons | 3.4 leakage | 4.3 learning and validation curves | 3.3 regularisation |
| Reproducibility | 1.4 | Module 4 (deterministic transforms, lineage) | 1.4 | 3.4 |
| Model limitations | 5.4 | 5.4 data incidents and limitations | 5.1 shift, 5.2 fairness | 5.2 shortcuts, adversarial examples |
| Responsible collection | 1.3 provenance and consent | 1.4 minimisation and retention | 1.2 collection and labelling | 1.4 licensing, consent, documentation |
| Privacy | 5.3 small-cell suppression | 5.1 HMAC pseudonymisation, 5.2 access | 5.3 memorisation, membership inference | 5.3 memorisation, DP-SGD concept |

## Datasets

There are no downloads, no personal data and no paid infrastructure. Everything runs on a laptop CPU in seconds.

- **Bundled with scikit-learn:** `load_wine`, `load_diabetes`, `load_breast_cancer`, `load_digits`. Each is cited by its scikit-learn documentation page.
- **Synthetic and seeded:** `make_classification`, `make_regression`, `make_moons`, `make_circles`, and `numpy.random.default_rng(0)` data. Group attributes and "shortcut" features are labelled synthetic wherever they are used.
- **Inline:** Anscombe's quartet (published values), small hand-written tables, and generated e-commerce events.
- **Graded exercises:** inline data only, standard-library Python. The one SQL exercise uses the existing `shop` dataset.

## Verified examples

Lesson code is marked visibly in every block, as either demonstrated or illustrative.

| Course | Demonstrated (executed, output diff-checked) | Illustrative (parse-checked only) |
|---|---|---|
| Visualisation & EDA | 19 / 19 | 1 |
| Data Engineering | 20 / 20 | 3 (Parquet I/O, an Airflow DAG, reading a secret) |
| ML Engineering | 27 / 27 | 3 (a deliberately wrong `fillna`, run logging, a monitoring job) |
| Neural Networks | 22 / 22 (2 use PyTorch) | 1 (GPU device move) |

**Demonstrated blocks.** Each is followed by its exact stdout. `check-course.mjs` re-runs every one and fails if the shown output differs from the real output.

**Runtime.** CPython 3.13.18, numpy 2.5.5, pandas 3.1.2, scikit-learn 1.10.0, matplotlib 3.11.2 and CPU PyTorch 2.16.0, in a uv virtualenv (not committed).

**Numbers in the prose.** Numbers presented as results were copied from that output. Hypothetical figures in questions are framed as examples.

## Assessment and test results

| Check | Result |
|---|---|
| `npm run check` (catalogue in sync, all courses validate, unit tests) | pass, 106/106 tests |
| `validate-content.mjs` exercise execution, system Python 3.15 | all 4 valid; every solution passes and no starter passes |
| Same, re-run under Python 3.12.16 (Pyodide 0.27's version) | all 4 valid |
| `check-course.mjs` at the published bar | 0 problems for each course (0 schema errors or warnings) |
| Assessment-cue lint from `fix/audit-remediation` | clean; key-is-longest 0.24 / 0.33 / 0.24 / 0.35 (max 0.40); length-rank, justification, reason-gap and multi-select checks clean |
| Resource and link URLs (90 unique) | all HTTP 200 |
| Draft state in the real worktree (headless Chromium, Firebase stubbed by a Playwright route) | each `#/course/<id>` shows its title, the "In development" badge and its 5-module outline; `#/learn/<id>/<lesson>` returns "Not available"; 0 page errors |
| `predict` exercises (not run by any gate) | both executed; output matches `accept` |
| Headless Chromium render (Playwright, a scratch copy flipped to published, Firebase stubbed) | 80/80 lessons render; no raw markdown leaks; 0 console errors; 0 px horizontal overflow at 375 px; track filter lists all 4 |
| In-app grading in the browser | Pyodide Python solutions pass (one or more per course); both HTML/SVG exercises pass the real selector grader; the SQL exercise matches |

## Limitations

- **Review.** All quality review is AI self-review: four writer agents plus a coordinator check. No human subject-matter expert has reviewed accuracy, pedagogy or difficulty.
- **Claims not tied to code output.** Some statements come from general knowledge and are not tied to output. Examples: tool descriptions (dbt, Spark, Airflow, Iceberg), historical attributions (Anscombe, Cleveland & McGill, Tufte), WCAG contrast thresholds, PSI cut-offs given as a rule of thumb, and the Nadeau–Bengio correction (named without a citation).
- **Images.** The platform renders no images. Visualisation lessons verify charts by printing figure properties and describing them; the two HTML exercises build inline SVG charts.
- **Version dependence.** PyTorch and floating-point outputs depend on version and platform. The prose says so, and the checker fixes the versions used.
- **Partial in-browser coverage.** Only a sample of exercises (8) was run in Pyodide in the browser. All of them were run under CPython 3.12 and 3.15. The `neural` lab exercise and the reflect, predict and classify exercises were rendered but not exercised in the browser.
- **Shared modules.** No pathway was added, and no new school was created (that list is a fixed enum shared with other branches). The courses use the `cs` and `ai` schools.
- **Publish order.** Prerequisites point at sibling drafts. Publish Visualisation & EDA before ML Engineering, and ML Engineering before Neural Networks. Data Engineering has no draft prerequisite.
- **Copied lint.** `docs/course-production/data-science/assessment-lint.mjs` is a copy of `scripts/assessment-lint.mjs` from the unmerged `fix/audit-remediation`. Once that branch merges, delete the copy and import from `scripts/`.
- **Not yet in `npm test`.** The `check-course.mjs` gate and its assessment lint live in `docs/course-production/data-science/`. They need the external Python environment, so `npm test` does not run them.
