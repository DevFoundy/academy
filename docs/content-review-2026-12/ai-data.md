# Content review, December 2026: AI, data and security foundations courses

**This is an AI review.** An AI agent read every module, question, exercise and project in the ten courses below, ran code where possible and checked selected claims against primary sources. No human subject expert has reviewed the courses or these edits.

Severity: **high** = teaches and grades something wrong; **medium** = a factual error, or a question or exercise that could mark a correct answer wrong or miss a wrong one; **low** = clarity, version labels or a missing accepted answer.

| Course | High | Medium | Low |
|---|---|---|---|
| ai-agents-automation | 0 | 0 | 0 |
| retrieval-augmented-generation | 0 | 1 | 1 |
| model-context-protocol | 1 | 0 | 1 |
| llm-evaluation-observability | 0 | 0 | 2 |
| machine-learning-engineering | 1 | 0 | 1 |
| neural-networks-deep-learning | 0 | 1 | 1 |
| data-engineering-fundamentals | 0 | 3 | 2 |
| data-visualisation-eda | 0 | 0 | 2 |
| cybersecurity-fundamentals | 0 | 2 | 0 |
| applied-cryptography-fundamentals | 0 | 6 | 0 |
| **Total** | **2** | **13** | **10** |

No answer index pointed at the wrong option, but one keyed option contained a wrong number (machine-learning-engineering M1 L2). No ids, answer indexes or option orders changed.

## Defects fixed

"M1 L4" means module 1, lesson 4.

### model-context-protocol
- **M1 L4, lesson, worked example and exercise, high.** `requiredCapabilities` in the -32021 error was taught and tested as an array of names. The specification's `schema.ts` (2026-07-28) types it as `ClientCapabilities`, an object. The text, example, instructions, solution, hint and test now use `{"elicitation": {}}`. A learner's earlier array-based answer will no longer pass if it is run again.
- **M4, low.** OWASP LLM numbers had no edition. The 2026 edition moved Excessive Agency from LLM06 to LLM03 and Supply Chain from LLM03 to LLM04 (source: the project's README, `GenAI-Security-Project/GenAI-LLM-Top10`). Both numbers are now given.

### retrieval-augmented-generation
- **M1 L2, medium.** The lesson recommended hash deduplication without mentioning access lists, which conflicts with the deny-by-default access teaching in M2. Dropping a duplicate that has a wider access list hides the text from permitted readers. A caution was added. The exercise is unchanged.
- **Security lesson, low.** LLM02, LLM04 and LLM08 had no edition. They are now labelled 2025, with the 2026 numbers for the two that moved.

### llm-evaluation-observability
- **Module 1 assessment Q4 and module 4 assessment Q1, low.** Equivalent expressions such as `z * z / n + 1` and `math.ceil(len(ordered) * 0.9)` were rejected. They are now accepted.

### machine-learning-engineering
- **M1 L2 Q1, high.** The correct option said kappa could be near zero. With the question's own numbers (0.95 observed, 0.905 by chance) kappa is about 0.47. The option and its feedback were corrected.
- **M4 L4 Q1, low.** Accuracy scores of 0.912 and 0.905 are not both possible on 200 cases, where steps are 0.005. The scores are now 0.915 and 0.905, with matching feedback.

### neural-networks-deep-learning
- **M5 L1 exercise, medium.** `model.train()` and `opt.zero_grad()` can validly run in either order, but only one order passed. The instructions now fix the order.
- **M3 L1, low.** "Three different failures" introduced a list of two failures and one success.

### data-engineering-fundamentals
- **Module 4 assessment Q1, medium.** The explanation admitted a second valid order, but grading accepts one. The stated dependencies now form a single chain.
- **M5 L2 `redact` exercise, medium.** The test for keys that merely end with a secret word used `reset_token_count=5`, which passes even without a word boundary. It now uses `max_token=4096`, which a pattern without `\b` fails and the solution passes. The instructions now say the whole key must match.
- **M4 L1, medium.** The Airflow sample used Airflow 2 import paths. Current Airflow documentation uses `airflow.sdk` and `airflow.providers.standard`. The sample was updated and the older `DAG` import is noted.
- **M1 L1 Q1, low.** The question called a figure "doubled" when the scenario says about one and a half times.
- **M3 L3, low.** The text said each of three batches carries a late record. Only the second and third do.

### data-visualisation-eda
- **M2 L2 Q1, low.** Feedback on `errors="ignore"` now says that pandas 3 removed it. It raises `ValueError` in pandas 3.1.2.
- **Module 1 assessment Q3, low.** The order dropped fields before loading the data. The step now lists the fields needed.

### cybersecurity-fundamentals
- **Module 5 assessment Q6, medium.** Plain text and Base64 were ranked as different protection levels, while the explanation said both expose the number. The items now differ by who can read the table, so the order is unique.
- **M5 L3, medium.** The GDPR reporting threshold was reversed in emphasis. Article 33 requires a report unless the breach is unlikely to result in a risk.

### applied-cryptography-fundamentals
- **Module 2 assessment Q5 and final Q9, medium (2).** The lessons check the MAC before the timestamp, but the graded order was the opposite. Both orders are safe. The questions now say which check this server does first.
- **Module 3 assessment Q5, medium.** Wrapping the data key before encrypting the file, or erasing the plaintext key before storing, is also valid. The question now states the sequence.
- **M4 L1 exercise, medium.** Creating the ephemeral keys before verifying the recipient's key is also possible. The instructions now state the sequence.
- **M3 L3 Q1, medium.** "Nothing: a KMS rotates keys without changing anything stored" was defensible, because many services keep old key versions. The question now asks what removes dependence on the old key, and that option is now clearly false.
- **M5 L2 and module 4 assessment Q5, medium.** "Every handshake has forward secrecy" is too strong. RFC 8446 says the property does not hold for `psk_ke` resumption or 0-RTT data. The lesson, model answer and key point now say so.

## What was run

- All 94 Python and 25 JavaScript code exercises in these courses: every solution passes and every starter fails.
- Lesson Python blocks in the eight AI and data courses (143): 49 with printed output matched apart from whitespace, 30 more ran without error, none differed, and 64 could not run here. Most of those need scikit-learn, PyTorch, SciPy, pyarrow, Airflow or vendor SDKs, which are not installed. The rest are fragments that need a file, variable or secret.
- The 13 predict exercises: real output matches an accepted answer in every case. The five JavaScript lesson blocks in the AI and data courses run without error.
- Printed digests and encodings in the two security courses were compared with real output.
- The two HTML exercises were read, not executed.
- `scripts/validate-content.mjs`: 73 courses pass, including all ten here, but the last run ended with exit code 1. `adaptive-learning-prototype-design/bkt-mastery-and-plausibility` hit the 2000 ms limit on a heavily loaded machine. Its solution passes all tests using about 0.3 s of CPU time, so this looks like load, not a content defect. The validator also skipped about 150 Python exercises for the same reason ("python3 not available"), so the Python evidence above comes from a separate runner.
- The content, answer-cue, AI-engineering, cybersecurity and new tests pass (31 of 31). Some earlier runs failed; the failure that was inspected was the same skipped-Python warning.
- `tests/content-ai-data.test.mjs` guards the MCP and `redact` fixes.

## Open items for a human expert

1. Printed results in most of `machine-learning-engineering` (28 of 30 blocks) and about two thirds of `neural-networks-deep-learning` (15 of 23), plus 9 of 20 blocks in `data-visualisation-eda`, were checked only by reading. Run them with the library versions named in the courses.
2. The Airflow, MCP SDK, OpenTelemetry, Voyage and Anthropic samples were compared with documentation or read, not executed.
3. OWASP links in the AI courses still point to the 2025 entries. Decide whether to move the courses to the 2026 edition.
4. GDPR and other legal statements need a check by someone qualified.
5. Several order questions rely on a stated convention. An "accept any valid order" grading option would be a better long-term fix.
