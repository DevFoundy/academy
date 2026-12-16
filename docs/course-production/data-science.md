# Data Science track: production brief and checklist

Four courses, track **"Data Science"**, all committed with `status: "draft"` (listed as "In development"; lessons are never served). No DFA catalogue codes: none were found for these subjects, so `code` is omitted rather than invented.

| Course id | Title | School | Level | Course prerequisites |
|---|---|---|---|---|
| `data-visualisation-eda` | Data Visualisation and Exploratory Analysis | `cs` | intermediate | `python-for-beginners` |
| `data-engineering-fundamentals` | Data Engineering Fundamentals | `cs` | intermediate | `python-for-beginners`, `databases-sql` |
| `machine-learning-engineering` | Machine Learning Engineering | `ai` | intermediate | `intro-to-ai`, `data-visualisation-eda` |
| `neural-networks-deep-learning` | Neural Networks and Deep Learning | `ai` | advanced | `machine-learning-engineering` |

The schema's school list is fixed and shared with other expansion branches, so no new school was added; the shared `track` makes the four filterable together (the catalogue's track filter is global).

## Catalogue inspection: duplicated subjects and their replacements

| Already taught in | Topic | What these courses do instead |
|---|---|---|
| `intro-to-ai` | data/features/labels; supervised vs unsupervised; intro to overfitting; train/val/test; confusion matrix, precision, recall; base rates | ML Engineering assumes them (prerequisite) and replaces the intro lessons with: leakage-safe group/time splits, pipelines, ROC/PR/calibration, learning curves, CV variance and model comparison |
| `intro-to-ai` | neurons, weights, activation intuition; gradient descent intuition | Neural Networks starts at the vectorised forward pass and derives backpropagation, gradient checking and optimisers |
| `llms-explained` | tokens, embeddings, attention, transformers, pre-training, decoding | Neural Networks has no transformer module; it covers convolutions/CNNs, recurrent and 1D-convolutional sequence models and autoencoders, and links to `llms-explained` for attention |
| `databases-sql` | SQL queries, joins, schema design, transactions, indexes | Data Engineering assumes them (prerequisite) and teaches dimensional modelling, slowly changing dimensions, incremental loads and data contracts |
| `privacy-aware-learning-analytics` | DPIA, k-anonymity, differential privacy in depth | Each course has one privacy lesson scoped to its own practice (published-chart small cells, pipeline pseudonymisation, ML memorisation/membership inference, DP-SGD as a concept) and links to that course for depth |
| `python-for-beginners` | Python basics | Prerequisite; never re-taught |

## Required coverage (each course must touch every row; the "home" lesson goes deepest)

data cleaning; feature engineering; model training; evaluation metrics; overfitting; reproducibility; model limitations; responsible data collection; privacy. The visualisation and data-engineering courses meet "model training / metrics / overfitting" through their analytical equivalents (for example: correlation vs causation and multiple-comparison overfitting in EDA; point-in-time feature tables and leakage in data engineering).

## Hard rules for writers

**Format.** Follow `docs/CONTENT_SCHEMA.md`. 5 modules x 4 lessons (20 lessons; 15-25 allowed). Lesson body 450-900 words of prose (validator floor is 350 at the published bar). British spelling, plain English, "you", no emoji, no filler. Every lesson: 2-4 objectives, keyTerms, 1-3 `check` questions, 2-4 takeaways, and an exercise in at least 16 of 20 lessons. Module assessment 5-8 questions, final 12-15 questions covering every module; at least 4 question types; mostly auto-scored.

**Graded exercises (`type: "code"`, Python) run in Pyodide 0.27 (Python 3.12) with no packages loaded, and in the validator under system Python 3.15.** So: standard library only (`math`, `statistics`, `random`, `csv`, `io`, `json`, `datetime`, `collections`, `itertools`, `hashlib`). No numpy/pandas/sklearn, no `sqlite3`, no files, no network, no `input()`, finish in well under 1 s. Data lives inline. Tests are Python boolean expressions. The starter must not pass. SQL exercises may use `type: "code", language: "sql"` with dataset `"school"` or `"shop"` only. HTML exercises (inline SVG charts) are graded with selector `checks`. Labs available: `neural`, `sql`, and others in `LAB_IDS`.

**Lesson code blocks.** Every ```python block in a lesson body starts with one of:
- `# Demonstrated (Python 3.13, numpy 2.5, pandas 3.1, scikit-learn 1.10)` (list only the libraries used). It is executed by the checker; it must be immediately followed by a ```text block containing its exact stdout. Seed everything (`np.random.default_rng(0)`, `random_state=0`). Data comes from scikit-learn's bundled `load_*` datasets, `make_*` generators, or inline/generated data. Never `fetch_*`, OpenML, URLs or files the learner does not create. Matplotlib code uses `savefig` and prints facts about the figure; the lesson cannot display images.
- `# Illustrative (not run): <why>`. Only checked to parse. Use for code that needs infrastructure (schedulers, cloud storage, GPUs) or that is deliberately wrong. Prose around it must not present invented numbers as results.
Any number quoted in prose as a result must come from a demonstrated block's output. Do not invent statistics, studies, quotes, dates or URLs.

**Assessment integrity (lint from `fix/audit-remediation`, enforced by the checker).** Correct option is the longest in at most 40% of choice questions, and each length rank 1-4 holds 10-40% of keys: write distractors as long and as specific as keys, and sometimes make the key the shortest. Do not attach a reason ("because", "so that", "to avoid", ", as ") only to keys: give reasons to distractors equally or to none. Multi-selects: at least two wrong options in most items; the wrong options must not be exactly the longest or exactly the shortest ones. `feedback` for every option; never refer to options by letter or position (options are shuffled on screen); no "all/none of the above". Questions test reasoning: scenarios, code reading, debugging, "what happens if".

**Resources.** Official docs only: docs.python.org, numpy.org, pandas.pydata.org, scikit-learn.org, matplotlib.org, pytorch.org, parquet.apache.org, NIST, W3C/WAI, Wikipedia for concepts. Cite bundled datasets by their scikit-learn documentation page.

## Checking a course

```bash
node scripts/validate-content.mjs content/courses/<id>.js
DS_PYTHON=<venv>/bin/python node docs/course-production/data-science/check-course.mjs content/courses/<id>.js
```

The second command validates at the published bar, runs the assessment-cue lint and executes every demonstrated block. The verification environment was a uv virtualenv: CPython 3.13.18, numpy 2.5.5, pandas 3.1.2, scikit-learn 1.10.0, matplotlib 3.11.2, scipy, and CPU-only PyTorch 2.16.0.

## Syllabi

### data-visualisation-eda
1. **Starting an analysis**: framing an exploratory question; loading and inspecting tables with pandas; provenance, consent and responsible collection; reproducible analysis scripts.
2. **Cleaning and preparing data**: missing values and their mechanisms; types, units and inconsistent categories; duplicates, outliers and validation rules; tidy data and reshaping.
3. **Describing distributions and relationships**: summary and robust statistics; histograms and binning; correlation and its limits (Anscombe, Simpson's paradox, multiple comparisons as overfitting); comparing groups with uncertainty (bootstrap).
4. **Designing honest charts**: choosing a chart for the question; encodings, scales and baselines; colour, accessibility and annotation; misleading charts.
5. **Communicating findings**: matplotlib figure anatomy; small multiples and simple dashboards; privacy in published charts (small cells, aggregation); writing up EDA with limitations and hypotheses for modelling.
Capstone: an exploratory report on a bundled or generated dataset with cleaning log, 5+ honest charts, a limitations section and reproducible script.

### data-engineering-fundamentals
1. **Data systems and pipelines**: what pipelines do; batch vs streaming, ETL vs ELT; formats (CSV, JSON Lines, Parquet, columnar storage); responsible collection (minimisation, consent, retention, PII inventory).
2. **Ingestion and quality**: parsing and validating records against contracts; quality checks and quarantine; keys, deduplication and idempotent loads; time zones, late data and watermarks.
3. **Modelling for analytics and ML**: facts, dimensions and star schemas; slowly changing dimensions; incremental processing and partitioning; point-in-time feature tables and leakage.
4. **Orchestration, testing and reproducibility**: DAGs, dependencies, retries and backfills; testing pipelines and data tests; versioned data and lineage; observability (freshness, volume, schema drift).
5. **Privacy, security and operations**: pseudonymisation and hashing pitfalls; access control, secrets and encryption; cost and scale (when not to use distributed tools); data incidents and limitations.
Capstone: a batch pipeline over generated e-commerce events: ingest, validate, quarantine, deduplicate, star schema, quality report, idempotent rerun.

### machine-learning-engineering
1. **From problem to dataset**: framing (target, baseline, cost of errors); responsible collection and labelling; group, stratified and time splits and leakage; reproducible projects.
2. **Cleaning and feature engineering**: imputation fitted on training data only; encoding and scaling; feature construction (dates, interactions, bag-of-words); Pipelines and ColumnTransformer.
3. **Training models**: regularised linear and logistic models; trees and ensembles; tuning with cross-validation (nested CV); imbalanced data and decision thresholds.
4. **Evaluation and overfitting**: regression metrics; ROC-AUC, PR-AUC and calibration; learning and validation curves; uncertainty in evaluation and model comparison.
5. **Limitations and responsible deployment**: distribution shift and spurious correlation; group fairness evaluation; privacy in ML (memorisation, membership inference, anonymisation limits); packaging, monitoring and model cards.
Capstone: an end-to-end classifier on a bundled dataset with leakage-safe pipeline, honest evaluation, fairness/limitations analysis and a model card.

### neural-networks-deep-learning
1. **Networks as functions**: vectorised forward pass; activations and non-linearity; losses and numerically stable softmax/cross-entropy; datasets for deep learning (licensing, consent, documentation).
2. **Backpropagation**: chain rule and computational graphs; backprop for an MLP in numpy; gradient checking; mini-batch SGD, momentum and Adam.
3. **Training well**: initialisation and vanishing/exploding gradients; normalisation; regularisation (weight decay, dropout, early stopping, augmentation); reproducibility and debugging training.
4. **Architectures**: convolution from scratch; CNNs on the bundled 8x8 digits; sequence models (recurrence, 1D convolution; attention is in `llms-explained`); embeddings and autoencoders.
5. **Practice and limits**: frameworks (PyTorch) and moving from numpy; evaluation and limitations (shortcut learning, adversarial examples, calibration); privacy (memorisation, DP-SGD concept); compute, cost and when not to use deep learning.
Capstone: a numpy MLP on the bundled digits dataset with reproducible training, an ablation study and a model card.
