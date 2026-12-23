export default {
  id: "machine-learning-engineering",
  version: 1,
  status: "published",
  title: "Machine Learning Engineering",
  subtitle: "Build, evaluate and ship models you can defend",
  summary:
    "A practical, code-first course on the engineering around machine learning: framing problems, leakage-safe pipelines, training and tuning, honest evaluation, and the limits, fairness and privacy questions that come with deployment.",
  description: `Training a model takes one line of scikit-learn. Knowing whether that model is any good, whether the score you measured will hold next month, and whether it treats people fairly takes the rest of the job. This course is about the rest of the job.

You will start from a decision rather than a dataset: what exactly is predicted, what a useless baseline scores, and which mistakes are expensive. You will then build leakage-safe pipelines, train regularised linear models and tree ensembles, tune them with nested cross-validation, and choose decision thresholds from the cost of errors. Module 4 is about evaluation you can trust: regression metrics, ROC and precision-recall curves, calibration, learning curves and the uncertainty in every score. The final module covers what goes wrong after launch: distribution shift, unequal error rates across groups, memorisation and membership inference, and how to package, monitor and document a model.

Every lesson has runnable Python. Blocks marked **Demonstrated** were executed with scikit-learn on bundled or generated datasets, and their output is shown exactly. Blocks marked **Illustrative** show patterns that need infrastructure the lesson cannot run. The graded exercises use only the Python standard library, so you implement the core ideas yourself.`,
  school: "ai",
  track: "Data Science",
  level: "intermediate",
  audience:
    "Learners who know basic Python and the core ideas of machine learning and want to build models that hold up outside a notebook.",
  updated: "2026-12",
  tags: [
    "machine learning",
    "scikit-learn",
    "data leakage",
    "feature engineering",
    "cross-validation",
    "model evaluation",
    "calibration",
    "fairness",
    "privacy",
    "mlops",
  ],
  skills: [
    "Frame a prediction problem with a target, a baseline and an error-cost model",
    "Build leakage-safe preprocessing and modelling pipelines with scikit-learn",
    "Train, regularise and tune linear models and tree ensembles with nested cross-validation",
    "Evaluate models with regression metrics, ROC and precision-recall curves, calibration and learning curves",
    "Quantify uncertainty in evaluation results and compare models fairly",
    "Detect distribution shift and report per-group error rates",
    "Assess memorisation and membership-inference risk and write a model card",
  ],
  objectives: [
    "Turn a vague request into a prediction task with a precise target, a baseline and a cost of errors",
    "Choose a train/test split (stratified, grouped or time-based) that matches how the model will be used, and find leakage",
    "Clean data and engineer features inside pipelines so that every fitted step learns from training data only",
    "Train and tune regularised linear models and tree ensembles, and set decision thresholds for imbalanced problems",
    "Report evaluation results with suitable metrics, calibration checks and honest uncertainty",
    "Analyse a model's limitations, including shift, group differences and privacy risk, and document them in a model card",
  ],
  prerequisites: {
    courses: ["intro-to-ai", "data-visualisation-eda"],
    knowledge: [
      "Comfortable writing Python functions, loops, lists and dictionaries",
      "Know what features, labels, training and test sets, precision and recall are (taught in Introduction to AI)",
      "Have loaded and explored a table with pandas (taught in Data Visualisation and Exploratory Analysis)",
      "Running the demonstrated examples yourself needs Python 3 with numpy, pandas and scikit-learn on an ordinary laptop; the graded exercises run in the browser",
    ],
  },
  resources: [
    { title: "scikit-learn User Guide", url: "https://scikit-learn.org/stable/user_guide.html", note: "Official guide to every estimator, transformer and metric used in this course" },
    { title: "Common pitfalls and recommended practices (scikit-learn)", url: "https://scikit-learn.org/stable/common_pitfalls.html", note: "Official notes on data leakage, inconsistent preprocessing and randomness" },
    { title: "Toy datasets (scikit-learn)", url: "https://scikit-learn.org/stable/datasets/toy_dataset.html", note: "Documentation for the bundled breast cancer, wine, diabetes, iris and digits datasets used here" },
    { title: "Cross-validation: evaluating estimator performance (scikit-learn)", url: "https://scikit-learn.org/stable/modules/cross_validation.html", note: "Splitters, grouped and time-series cross-validation" },
    { title: "AI Risk Management Framework (NIST)", url: "https://www.nist.gov/itl/ai-risk-management-framework", note: "Framework for identifying and managing risks of AI systems" },
    { title: "pandas documentation", url: "https://pandas.pydata.org/docs/", note: "Reference for DataFrame operations used in the examples" },
  ],
  glossary: [
    { term: "Baseline", definition: "The score of a trivial model, such as always predicting the most common class or the mean, that any real model must beat." },
    { term: "Data leakage", definition: "Information from outside the training data, often from the test set or the future, that makes evaluation scores better than real-world performance." },
    { term: "Target leakage", definition: "A feature that is only known after the outcome, or is a consequence of it, used as an input." },
    { term: "Stratified split", definition: "A split that keeps the class proportions the same in every part." },
    { term: "Group split", definition: "A split that keeps all rows belonging to one entity, such as a patient or customer, in the same part." },
    { term: "Pipeline", definition: "A scikit-learn object that chains preprocessing steps and a model, so every step is fitted on training data only." },
    { term: "Imputation", definition: "Filling in missing values, for example with the training median." },
    { term: "One-hot encoding", definition: "Turning a categorical column into one 0/1 column per category." },
    { term: "Regularisation", definition: "A penalty on model complexity, such as large coefficients, that trades a little training fit for better generalisation." },
    { term: "Cross-validation", definition: "Estimating performance by training and testing on several different splits of the data and averaging." },
    { term: "Nested cross-validation", definition: "An outer cross-validation loop that evaluates a whole tuning procedure, with tuning done by an inner loop on each outer training set." },
    { term: "Decision threshold", definition: "The score above which a classifier predicts the positive class." },
    { term: "ROC-AUC", definition: "The area under the ROC curve: the probability that a random positive gets a higher score than a random negative." },
    { term: "PR-AUC", definition: "Area under the precision-recall curve, often estimated by average precision; sensitive to how rare the positive class is." },
    { term: "Calibration", definition: "How well predicted probabilities match observed frequencies." },
    { term: "Learning curve", definition: "Training and validation scores plotted against training-set size." },
    { term: "Distribution shift", definition: "A difference between the data a model was trained on and the data it meets in use." },
    { term: "Membership inference", definition: "An attack that guesses whether a particular record was in a model's training data." },
    { term: "Model card", definition: "A short document describing a model's intended use, data, evaluation, limitations and owners." },
  ],
  modules: [
    {
      id: "problem-to-dataset",
      title: "From problem to dataset",
      summary: "Frame the prediction, collect and label data responsibly, split it the way the model will be used, and make the whole project reproducible.",
      lessons: [
        {
          id: "framing-ml-problems",
          title: "Framing the problem: target, baseline and cost of errors",
          objectives: [
            "Write a prediction target that is precise about what is predicted and when",
            "Compute a trivial baseline before training any model",
            "Express the cost of false positives and false negatives in the units of the decision",
          ],
          body: `Most failed machine learning projects do not fail in the model. They fail earlier, when nobody agreed what the model was for. Before you open a notebook, you need three things written down: the **target**, the **baseline** and the **cost of errors**.

## Start from the decision

A model is only useful if it changes a decision. "Predict churn" is not a task. "Each Monday, rank active subscribers by their chance of cancelling within the next 30 days, so the support team can call the top 200" is a task. It tells you:

- **The unit of prediction:** one subscriber, once a week.
- **The prediction time:** Monday morning. Only information available by then may be used as input.
- **The target:** cancelled within 30 days of the prediction time, a yes/no label you can compute from records.
- **The action:** a phone call to at most 200 people, which caps how many positives are useful.

Writing the prediction time down is what later protects you from leakage. If a feature is recorded after Monday morning, the model cannot have it in production, so it cannot have it in training either.

## The baseline comes first

A **baseline** is the score of a model that does not learn anything useful: always predict the most common class, always predict the training mean, or apply the rule the business already uses. It answers the question "compared with what?".

Here is a real run on scikit-learn's bundled breast cancer dataset, where 0 means malignant and 1 means benign.

\`\`\`python
# Demonstrated (Python 3.13, scikit-learn 1.10)
from sklearn.datasets import load_breast_cancer
from sklearn.dummy import DummyClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, recall_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)  # target 0 = malignant, 1 = benign
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, stratify=y, random_state=0)
models = {
    "majority baseline": DummyClassifier(strategy="most_frequent"),
    "logistic regression": make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),
}
for name, model in models.items():
    pred = model.fit(X_tr, y_tr).predict(X_te)
    acc = accuracy_score(y_te, pred)
    rec = recall_score(y_te, pred, pos_label=0)
    print(f"{name:20s} accuracy={acc:.3f}  malignant recall={rec:.3f}")
print("test rows:", len(y_te), " malignant in test:", int((y_te == 0).sum()))
\`\`\`

\`\`\`text
majority baseline    accuracy=0.629  malignant recall=0.000
logistic regression  accuracy=0.958  malignant recall=0.943
test rows: 143  malignant in test: 53
\`\`\`

The baseline scores 0.629 accuracy while finding none of the 53 malignant cases. That is the floor. The model's 0.958 is meaningful only because you can see the floor next to it. A common misconception is that a high accuracy is good in itself. On a dataset where 99% of cases are negative, 0.99 accuracy is the baseline, not an achievement.

## Put a price on each mistake

Errors are rarely equally bad. In screening, a **false negative** (a malignant case called benign) can delay treatment; a **false positive** costs a further test and worry. In the churn example, a false positive costs one wasted call; a false negative loses a customer worth months of revenue.

Write the costs in the units of the decision, even roughly: "a missed churner costs about 120, a wasted call costs about 5". Rough numbers are better than none, because they turn "which model is better?" into arithmetic:

> expected cost = cost of a false positive × number of false positives + cost of a false negative × number of false negatives

You will use this in Module 3 to choose a decision threshold, and it often matters more than the choice of algorithm.

## When the answer is "don't use ML"

Framing can end with no model at all. If a simple rule already performs close to what you could hope for, if labels cannot be obtained, or if a wrong prediction would cause serious harm that nobody can review, the honest output of this step is a recommendation not to build. [Introduction to AI](#/course/intro-to-ai) covers the rules-versus-learning trade-off; here the point is that you decide it with a baseline and costs, not with enthusiasm.

## A one-page framing note

Before any modelling, write:

1. The decision and who makes it.
2. The unit and time of prediction.
3. The exact target definition and where its labels come from.
4. The baseline and its score.
5. The rough cost of each error type, and any capacity limit on actions.
6. What result would make the project worth deploying.

The rest of this course keeps returning to this note.`,
          keyTerms: [
            { term: "Prediction time", definition: "The moment a prediction is made; only information available by then may be used as a feature." },
            { term: "Baseline", definition: "The score of a trivial model, used as the floor any real model must beat." },
            { term: "Expected cost", definition: "The total cost of a model's errors, weighting each error type by what it costs in practice." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Baseline and expected cost",
            prompt: `Write two functions using only the standard library.

1. \`majority_baseline(labels)\` returns a tuple \`(label, accuracy)\`: the most common label and the accuracy you would get by always predicting it. If two labels tie, return the smaller one.
2. \`expected_cost(y_true, y_pred, cost_fp, cost_fn)\` returns the total cost: \`cost_fp\` for every prediction of 1 where the truth is 0, and \`cost_fn\` for every prediction of 0 where the truth is 1. Correct predictions cost nothing.

The data describes 10 subscribers (1 = cancelled). A wasted call costs 5 and a missed cancellation costs 120.`,
            starter: `from collections import Counter

y_true = [0, 0, 1, 0, 0, 1, 0, 0, 0, 1]
model_a = [0, 0, 1, 0, 1, 0, 0, 0, 0, 1]
model_b = [1, 0, 1, 1, 1, 1, 0, 1, 0, 1]

def majority_baseline(labels):
    # Return (most common label, accuracy of always predicting it)
    return None, 0.0

def expected_cost(y_true, y_pred, cost_fp, cost_fn):
    return 0

print(majority_baseline(y_true))
print("model A cost:", expected_cost(y_true, model_a, 5, 120))
print("model B cost:", expected_cost(y_true, model_b, 5, 120))
`,
            solution: `from collections import Counter

y_true = [0, 0, 1, 0, 0, 1, 0, 0, 0, 1]
model_a = [0, 0, 1, 0, 1, 0, 0, 0, 0, 1]
model_b = [1, 0, 1, 1, 1, 1, 0, 1, 0, 1]

def majority_baseline(labels):
    counts = Counter(labels)
    best = max(counts.values())
    label = min(k for k, v in counts.items() if v == best)
    return label, best / len(labels)

def expected_cost(y_true, y_pred, cost_fp, cost_fn):
    total = 0
    for t, p in zip(y_true, y_pred):
        if p == 1 and t == 0:
            total += cost_fp
        elif p == 0 and t == 1:
            total += cost_fn
    return total

print(majority_baseline(y_true))
print("model A cost:", expected_cost(y_true, model_a, 5, 120))
print("model B cost:", expected_cost(y_true, model_b, 5, 120))
`,
            tests: [
              { name: "baseline label and accuracy", check: "majority_baseline(y_true) == (0, 0.7)" },
              { name: "ties go to the smaller label", check: "majority_baseline([1, 0, 1, 0]) == (0, 0.5)" },
              { name: "model A cost", check: "expected_cost(y_true, model_a, 5, 120) == 125" },
              { name: "model B cost", check: "expected_cost(y_true, model_b, 5, 120) == 20" },
              { name: "perfect predictions cost nothing", check: "expected_cost(y_true, y_true, 5, 120) == 0" },
            ],
            hints: [
              "Counter(labels).most_common() lists labels by count; handle ties explicitly.",
              "Model A has one false positive and one false negative; model B has four false positives and no false negatives.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A hospital asks for a model that predicts whether a patient will be readmitted within 30 days of discharge. The prediction is used on the day of discharge to book follow-up calls.",
              prompt: "Which feature must be excluded from training?",
              options: [
                "Number of emergency visits in the year before admission",
                "Whether a follow-up call was booked for the patient",
                "Length of the current hospital stay",
                "Age band at admission",
              ],
              answer: 1,
              feedback: [
                "This is history known before discharge, so it is available at prediction time.",
                "Correct. The call is booked as a result of the prediction, after the prediction time, and in old data it may also reflect staff judgement about risk.",
                "The stay has ended by the day of discharge, so its length is known when the prediction is made.",
                "Age is known at admission. Whether it is appropriate to use is a fairness question, but it is not leakage.",
              ],
              explain: "Only information available at the prediction time may be used. Anything created by the decision the model supports is unavailable then and also contaminates the label.",
            },
            {
              type: "fill",
              prompt: "A test set has 900 negatives and 100 positives. A model that always predicts negative has an accuracy of ____ (give a decimal).",
              accept: ["0.9", "0.90", ".9"],
              explain: "Always predicting the majority class gets every negative right: 900 / 1000 = 0.9. Any model has to beat this floor.",
            },
          ],
          takeaways: [
            "Frame the decision first: unit of prediction, prediction time, exact target and action.",
            "Always report a trivial baseline next to a model's score.",
            "Rough error costs turn model choice and threshold choice into arithmetic.",
          ],
          resources: [
            { title: "Dummy estimators (scikit-learn)", url: "https://scikit-learn.org/stable/modules/model_evaluation.html#dummy-estimators", note: "DummyClassifier and DummyRegressor baselines" },
          ],
        },
        {
          id: "responsible-collection-labelling",
          title: "Responsible data collection and labelling",
          objectives: [
            "Apply purpose limitation and data minimisation when deciding what to collect",
            "Measure agreement between annotators with Cohen's kappa",
            "Explain why systematic label errors do more damage than random ones",
          ],
          body: `Your model can only learn what the data shows it. Two questions decide most of what the data shows: **what did you collect, and from whom**, and **how were the labels made**. Both carry ethical and legal weight as well as technical weight.

## Collect for a purpose, and collect less

**Purpose limitation** means you collect data for a stated purpose and do not quietly reuse it for unrelated ones. **Data minimisation** means you collect only what that purpose needs. These principles appear in data protection laws such as the GDPR, and they are also good engineering: every extra column is something to secure, document, clean and explain.

A practical test for each candidate feature: *would I be comfortable explaining to the person it describes why the model needs it?* Exact date of birth, full postcode or free-text notes usually fail that test when an age band, a region or a structured field would do. This course does not give legal advice. Where personal data is involved, your organisation's data protection officer decides the lawful basis, such as consent, and the retention period. The [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics) course covers impact assessments and anonymisation in depth.

## Who is in the data?

A dataset is a sample of some population. If the sample differs from the people the model will serve, the model's errors will too. Common causes:

- **Coverage gaps.** Data collected through an app misses people without smartphones.
- **Historical decisions.** Loan outcomes are only observed for people who were given loans.
- **Proxy labels.** "Was arrested" is a proxy for "committed an offence" and inherits patterns in policing.

None of these is fixed by more rows of the same kind. Write down who is missing, and plan per-group evaluation (Module 5) for the groups you can identify.

## Labels are measurements, and measurements have error

A label is produced by a process: a clinician's diagnosis, a support agent's tag, a user's click. Write an **annotation guideline** with a definition, examples and edge cases, then measure whether people applying it agree.

Raw agreement overstates quality, because two annotators who both say "no" most of the time agree often by chance. **Cohen's kappa** corrects for that:

> kappa = (observed agreement − chance agreement) / (1 − chance agreement)

Chance agreement is the probability that both pick the same label if each labelled at random with their own label frequencies. Kappa is 1 for perfect agreement and 0 for agreement no better than chance. If kappa is low, fix the guideline before you train anything: the model cannot be more consistent than its labels.

## Random noise versus systematic noise

Not all label errors are equal. The run below trains the same model on breast cancer training labels with two kinds of corruption: random flips in either direction, and the same number of flips that all turn malignant cases into benign ones, as might happen if one clinic under-recorded diagnoses. The test labels are left clean.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)  # 0 = malignant, 1 = benign
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)
rng = np.random.default_rng(0)

def test_accuracy(labels):
    model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
    return model.fit(X_tr, labels).score(X_te, y_te)

malignant = np.flatnonzero(y_tr == 0)
for rate in [0.0, 0.1, 0.2, 0.3]:
    random_noise = y_tr.copy()
    idx = rng.choice(len(y_tr), int(rate * len(y_tr)), replace=False)
    random_noise[idx] = 1 - random_noise[idx]
    one_sided = y_tr.copy()  # same number of flips, all malignant -> benign
    idx = rng.choice(malignant, min(len(malignant), int(rate * len(y_tr))), replace=False)
    one_sided[idx] = 1
    print(f"{rate:.0%} of labels wrong: random flips {test_accuracy(random_noise):.3f}, "
          f"malignant recorded as benign {test_accuracy(one_sided):.3f}")
\`\`\`

\`\`\`text
0% of labels wrong: random flips 0.959, malignant recorded as benign 0.959
10% of labels wrong: random flips 0.936, malignant recorded as benign 0.918
20% of labels wrong: random flips 0.924, malignant recorded as benign 0.719
30% of labels wrong: random flips 0.889, malignant recorded as benign 0.614
\`\`\`

With 30% random flips the model still reaches 0.889, because random errors partly cancel out. With the same number of one-sided errors it falls to 0.614, close to the accuracy of about 0.63 you would get by always predicting benign, the majority class: the model has learned that malignant-looking cases are often "benign". The misconception to drop is "more data fixes noisy labels". More data fixes random noise; it reinforces systematic noise.

## Document it

Record how the data was collected, who labelled it, the guideline version, the agreement score and known gaps. This record becomes part of the model card in Module 5.`,
          keyTerms: [
            { term: "Data minimisation", definition: "Collecting only the personal data needed for a stated purpose." },
            { term: "Cohen's kappa", definition: "Agreement between two annotators corrected for the agreement expected by chance." },
            { term: "Systematic label noise", definition: "Label errors that follow a pattern, such as one class being under-recorded, rather than occurring at random." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Cohen's kappa for two annotators",
            prompt: `Two support agents tagged the same 12 tickets as \`"bug"\` or \`"other"\`. Write \`cohens_kappa(a, b)\`:

1. Observed agreement \`po\` = share of tickets where both gave the same tag.
2. For each tag, multiply the share of tickets annotator A gave it by the share annotator B gave it; chance agreement \`pe\` is the sum over tags.
3. Return \`(po - pe) / (1 - pe)\`. If \`pe == 1\`, return \`1.0\`.

Round nothing; the tests compare with a small tolerance.`,
            starter: `a = ["bug", "bug", "other", "other", "bug", "other", "other", "other", "bug", "other", "other", "other"]
b = ["bug", "other", "other", "other", "bug", "other", "bug", "other", "bug", "other", "other", "other"]

def cohens_kappa(a, b):
    po = 0.0
    pe = 0.0
    return 0.0

print(round(cohens_kappa(a, b), 3))
`,
            solution: `a = ["bug", "bug", "other", "other", "bug", "other", "other", "other", "bug", "other", "other", "other"]
b = ["bug", "other", "other", "other", "bug", "other", "bug", "other", "bug", "other", "other", "other"]

def cohens_kappa(a, b):
    n = len(a)
    po = sum(1 for x, y in zip(a, b) if x == y) / n
    tags = set(a) | set(b)
    pe = sum((a.count(t) / n) * (b.count(t) / n) for t in tags)
    if pe == 1:
        return 1.0
    return (po - pe) / (1 - pe)

print(round(cohens_kappa(a, b), 3))
`,
            tests: [
              { name: "kappa for the tickets", check: "abs(cohens_kappa(a, b) - 0.625) < 1e-9" },
              { name: "perfect agreement gives 1", check: "abs(cohens_kappa(a, a) - 1.0) < 1e-9" },
              { name: "chance-level agreement gives 0", check: "abs(cohens_kappa(['x', 'x', 'y', 'y'], ['x', 'y', 'x', 'y'])) < 1e-9" },
            ],
            hints: [
              "Observed agreement here is 10 out of 12.",
              "Annotator A tagged 4 of 12 as bug and B also 4 of 12, so pe = (4/12)(4/12) + (8/12)(8/12).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Two annotators agree on 95% of items, and both label about 95% of items as \"normal\". What does this tell you about label quality?",
              options: [
                "Quality is high: 95% agreement is excellent for any labelling task and needs no further checks",
                "Very little until you correct for chance: kappa is only about 0.47",
                "The guideline is too strict and is pushing annotators towards the majority label on nearly every item",
                "The annotators must have copied each other",
              ],
              answer: 1,
              feedback: [
                "Raw agreement is inflated when one label dominates. Two people who say \"normal\" almost always will agree often by chance alone.",
                "Correct. With both at 95% \"normal\", chance agreement is about 0.95 × 0.95 + 0.05 × 0.05 = 0.905, so kappa is (0.95 − 0.905) / (1 − 0.905) ≈ 0.47, far less impressive than 95%.",
                "Nothing here points to the guideline being too strict; the issue is how agreement is measured.",
                "High agreement on an imbalanced task is expected by chance and is no evidence of copying.",
              ],
              explain: "Kappa compares observed agreement with chance agreement. When one label dominates, chance agreement is high, so raw agreement says little.",
            },
            {
              type: "multi",
              prompt: "A team is collecting data for a model that predicts late rent payments. Which choices follow data minimisation? Select all that apply.",
              options: [
                "Store age band rather than exact date of birth",
                "Keep the free-text notes field in case it proves useful later",
                "Use region instead of full postcode where region is enough",
                "Collect social media handles to enrich the profile",
                "Delete raw records after the retention period agreed for the purpose",
              ],
              answers: [0, 2, 4],
              feedback: [
                "Correct: a coarser field that still serves the purpose is minimisation.",
                "Keeping data \"in case\" is the opposite of minimisation and purpose limitation.",
                "Correct: the less precise field reduces identifiability.",
                "This adds personal data unrelated to the stated purpose.",
                "Correct: retention limits are part of collecting only what the purpose needs, for only as long as it needs it.",
              ],
              explain: "Minimisation means the least data, at the coarsest detail, for the shortest time that still serves the stated purpose.",
            },
          ],
          takeaways: [
            "Collect for a stated purpose and only what that purpose needs.",
            "Measure label agreement with kappa, not raw agreement, and fix guidelines before training.",
            "Random label noise mostly costs accuracy; systematic noise teaches the model the wrong rule.",
          ],
          resources: [
            { title: "Cohen's kappa (Wikipedia)", url: "https://en.wikipedia.org/wiki/Cohen%27s_kappa", note: "Definition and worked examples" },
          ],
        },
        {
          id: "splits-and-leakage",
          title: "Splits that match deployment, and how leakage gets in",
          objectives: [
            "Choose a stratified, grouped or time-based split to match how a model will be used",
            "Recognise target leakage and train-test contamination",
            "Show how preprocessing before splitting inflates scores",
          ],
          body: `[Introduction to AI](#/course/intro-to-ai) introduced training, validation and test sets. In practice the hard question is not *whether* to split but *how*. A test set is a rehearsal of deployment. If the rehearsal is easier than the real thing, your score is fiction.

## Match the split to the deployment

Ask: *when the model is used, what will be new?*

- **New rows from the same population.** A random split is fine. Use a **stratified** split for classification, so rare classes appear in the same proportion in every part.
- **New people, devices or sites.** Rows from the same entity are similar to each other. If one patient's visits appear in both training and test data, the model can recognise the patient instead of learning the condition. Use a **group split** that keeps each entity entirely on one side.
- **The future.** If the model predicts next month from the past, train on earlier periods and test on later ones. A random split lets the model peek at the future, and it hides drift.

Here is a group effect made visible. Each of 60 synthetic patients has five visits with a personal "signature" of measurements, and the labels are random coin flips per patient. Nothing in the features can predict a new patient's label.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.model_selection import GroupKFold, KFold, cross_val_score
from sklearn.neighbors import KNeighborsClassifier

rng = np.random.default_rng(0)
n_patients, visits = 60, 5
patient = np.repeat(np.arange(n_patients), visits)
label = rng.integers(0, 2, n_patients)[patient]          # label never changes within a patient
signature = rng.normal(size=(n_patients, 8))[patient]    # each patient's own baseline measurements
X = signature + rng.normal(scale=0.3, size=signature.shape)  # visits vary a little around it
# The labels are random, so nothing here predicts a NEW patient's label.
knn = KNeighborsClassifier(n_neighbors=1)
rows = cross_val_score(knn, X, label, cv=KFold(5, shuffle=True, random_state=0))
groups = cross_val_score(knn, X, label, cv=GroupKFold(5), groups=patient)
print(f"random row split  : {rows.mean():.3f}")
print(f"split by patient  : {groups.mean():.3f}")
\`\`\`

\`\`\`text
random row split  : 0.990
split by patient  : 0.497
\`\`\`

A random row split reports 0.990 accuracy on labels that are pure noise. The group split reports 0.497, which is the truth: chance.

## Two kinds of leakage

**Target leakage** is a feature that encodes the answer: a "refund issued" flag in a fraud model, or a discharge code that is only assigned after the diagnosis. The fix is the prediction-time rule from the first lesson: for each feature, ask when it is recorded.

**Train-test contamination** happens when anything is *fitted* on data that includes the test rows: scaling, imputation, feature selection, target encoding. The classic case is choosing features on the whole dataset and then cross-validating.

The runs below use **cross-validation**: the data is cut into five parts (folds), the model is trained on four and tested on the fifth, and this repeats until every part has been the test set once. The printed score is the mean of the five. Module 3 returns to it in detail.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline

rng = np.random.default_rng(0)
X = rng.normal(size=(200, 5000))   # pure noise: no feature is related to y
y = rng.integers(0, 2, size=200)   # random labels, so the honest accuracy is about 0.5

# Wrong: choose the 20 "best" features using every row, then cross-validate
X_leaky = SelectKBest(f_classif, k=20).fit_transform(X, y)
leaky = cross_val_score(LogisticRegression(max_iter=1000), X_leaky, y, cv=5)

# Right: feature selection is a step inside the model, refitted on each training fold
pipe = make_pipeline(SelectKBest(f_classif, k=20), LogisticRegression(max_iter=1000))
honest = cross_val_score(pipe, X, y, cv=5)
print(f"selection before splitting: {leaky.mean():.3f}")
print(f"selection inside each fold: {honest.mean():.3f}")
\`\`\`

\`\`\`text
selection before splitting: 0.795
selection inside each fold: 0.510
\`\`\`

Among 5,000 noise columns, some correlate with the labels by luck. Selecting them using all rows bakes that luck into every fold, and the score rises to 0.795 on pure noise. Inside a pipeline, selection is redone on each training fold and the score returns to chance.

## A checklist before you trust a split

1. Can the same entity appear on both sides? Group by it.
2. Does time matter? Split by time, with the test period after the training period.
3. Is every fitted step inside the pipeline that cross-validation refits?
4. Are there exact or near-duplicate rows across the split?
5. Was the test set used to make any choice at all? If so, it is now a validation set, and you need a fresh test set.`,
          keyTerms: [
            { term: "Group split", definition: "A split that keeps all rows of one entity on the same side." },
            { term: "Target leakage", definition: "Using a feature that is only known after, or because of, the outcome." },
            { term: "Train-test contamination", definition: "Fitting any step, such as scaling or feature selection, on data that includes the test rows." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A seeded stratified split",
            prompt: `Write \`stratified_split(labels, test_fraction, seed)\` that returns \`(train_idx, test_idx)\`, two sorted lists of row indexes.

For each class separately: collect the indexes of that class, shuffle them with \`random.Random(seed)\`, and put the first \`round(len(class_indexes) * test_fraction)\` of them in the test set. Every index must end up in exactly one list, and the same seed must give the same split.`,
            starter: `import random

labels = [0] * 16 + [1] * 4   # 20 rows, 20% positive

def stratified_split(labels, test_fraction, seed):
    train_idx, test_idx = [], []
    return sorted(train_idx), sorted(test_idx)

train_idx, test_idx = stratified_split(labels, 0.25, seed=0)
print(len(train_idx), len(test_idx), sum(labels[i] for i in test_idx))
`,
            solution: `import random

labels = [0] * 16 + [1] * 4   # 20 rows, 20% positive

def stratified_split(labels, test_fraction, seed):
    rng = random.Random(seed)
    train_idx, test_idx = [], []
    for cls in sorted(set(labels)):
        idx = [i for i, y in enumerate(labels) if y == cls]
        rng.shuffle(idx)
        k = round(len(idx) * test_fraction)
        test_idx += idx[:k]
        train_idx += idx[k:]
    return sorted(train_idx), sorted(test_idx)

train_idx, test_idx = stratified_split(labels, 0.25, seed=0)
print(len(train_idx), len(test_idx), sum(labels[i] for i in test_idx))
`,
            tests: [
              { name: "sizes are 15 and 5", check: "[len(x) for x in stratified_split(labels, 0.25, 0)] == [15, 5]" },
              { name: "test set keeps the class ratio (1 positive of 5)", check: "sum(labels[i] for i in stratified_split(labels, 0.25, 0)[1]) == 1" },
              { name: "every row used exactly once", check: "sorted(stratified_split(labels, 0.25, 0)[0] + stratified_split(labels, 0.25, 0)[1]) == list(range(20))" },
              { name: "same seed gives the same split", check: "stratified_split(labels, 0.25, 7) == stratified_split(labels, 0.25, 7)" },
              { name: "different seeds give different splits", check: "len({tuple(stratified_split([0] * 30 + [1] * 10, 0.2, s)[1]) for s in range(5)}) > 1" },
              { name: "works for a different dataset", check: "(lambda L: sum(L[i] for i in stratified_split(L, 0.2, 3)[1]))([0] * 30 + [1] * 10) == 2" },
            ],
            hints: [
              "Loop over each class value, gather its indexes, shuffle them with one shared random.Random(seed) object.",
              "With 4 positives and test_fraction 0.25, exactly 1 positive goes to the test set.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A team trains a model to detect a fault from sensor readings. The dataset holds 50,000 one-minute readings from 40 machines. The model will be installed on new machines next year.",
              prompt: "Which evaluation split best rehearses deployment?",
              options: [
                "A random 80/20 split of all 50,000 one-minute readings across the 40 machines",
                "Hold out whole machines: every machine's readings stay on one side",
                "A stratified 80/20 split on the fault label that keeps the fault rate equal on both sides",
                "Training and testing on all 50,000 readings to use every available example",
              ],
              answer: 1,
              feedback: [
                "Readings from the same machine would sit on both sides, so the model could learn each machine's quirks and look better than it will on new machines.",
                "Correct. Deployment means unseen machines, so the test set must contain unseen machines.",
                "Stratifying keeps the fault ratio, but readings from one machine still leak across the split.",
                "Testing on training data measures memory, not generalisation.",
              ],
              explain: "Ask what is new at deployment. Here it is the machine, so the machine is the group to split by.",
            },
            {
              type: "debug",
              prompt: "This evaluation is contaminated. Click the line that causes the leak.",
              language: "python",
              code: `from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression

X_scaled = StandardScaler().fit_transform(X)
X_tr, X_te, y_tr, y_te = train_test_split(X_scaled, y, random_state=0)
model = LogisticRegression().fit(X_tr, y_tr)
print(model.score(X_te, y_te))`,
              answerLine: 5,
              fix: "Delete the global scaling: split X itself first, then fit StandardScaler on X_tr only, ideally inside a Pipeline with the model",
              explain: "The scaler computes means and standard deviations from all rows, including the test rows, before the split. Split first, then fit preprocessing on training data only.",
            },
          ],
          takeaways: [
            "A test set rehearses deployment: split by group or time when that is what will be new.",
            "Target leakage is a feature known only after the outcome; check every feature against the prediction time.",
            "Any fitted step outside the cross-validated pipeline can leak; on pure noise it turned 0.51 into 0.80.",
          ],
          resources: [
            { title: "Data leakage (scikit-learn common pitfalls)", url: "https://scikit-learn.org/stable/common_pitfalls.html#data-leakage", note: "Official explanation with examples" },
            { title: "Leakage (machine learning) (Wikipedia)", url: "https://en.wikipedia.org/wiki/Leakage_(machine_learning)", note: "Overview of leakage types" },
          ],
        },
        {
          id: "reproducible-projects",
          title: "Reproducible ML projects",
          objectives: [
            "List the sources of randomness and change that make results hard to reproduce",
            "Record seeds, data fingerprints and library versions with every result",
            "Use hash-based assignment for splits that stay stable as data grows",
          ],
          body: `A result you cannot reproduce is a rumour. Six weeks after a model ships, someone will ask why it was chosen. You need to rerun the evaluation and get the same numbers, or at least know exactly why they differ.

## Where results come from

A score depends on more than the code:

- **Data:** which rows, which version, which cleaning rules.
- **Randomness:** the split, model initialisation, bootstrap samples in a forest, shuffling in cross-validation.
- **Environment:** library versions. Defaults change between releases, and so can numerical details.
- **Configuration:** hyperparameters, thresholds, feature lists.

Reproducibility means capturing all four, not just the script.

## Seeds, and what they do not fix

Setting \`random_state\` makes a run repeatable. It does not make the result *representative*. The run below trains the same random forest on ten different seeded splits of the breast cancer data.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
import sklearn
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

X, y = load_breast_cancer(return_X_y=True)

def run(seed):
    X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, stratify=y, random_state=seed)
    model = RandomForestClassifier(n_estimators=100, random_state=seed).fit(X_tr, y_tr)
    return model.score(X_te, y_te)

print("scikit-learn", sklearn.__version__)
print("seed 0 twice:", round(run(0), 4), round(run(0), 4))
scores = np.array([run(seed) for seed in range(10)])
print("ten seeds: min", round(scores.min(), 4), "max", round(scores.max(), 4),
      "mean", round(scores.mean(), 4), "std", round(scores.std(ddof=1), 4))
\`\`\`

\`\`\`text
scikit-learn 1.10.0
seed 0 twice: 0.9441 0.9441
ten seeds: min 0.9441 max 0.986 mean 0.965 std 0.0158
\`\`\`

The same seed gives the same score twice, which is what you want for debugging. But across seeds the test accuracy ranges from 0.9441 to 0.986. A misconception worth dropping: "I fixed the seed, so my result is reliable." You fixed *one* draw from a distribution. If you report a single seed, you might be reporting the luckiest or the unluckiest split. Module 4 shows how to report the spread.

Never choose the seed that gives the best number. That is tuning on the test set by another name.

## Record what you ran

Every result you keep should come with:

1. The code version (a git commit hash).
2. A **fingerprint** of the data: a hash of the file or of the loaded arrays (features *and* labels), plus row and column counts.
3. Library versions, pinned in a lock file.
4. The full configuration, saved as data, not buried in code.
5. The seeds used.

\`\`\`python
# Illustrative (not run): reads a config file and writes into a runs/ folder that this lesson does not create
import json, subprocess, hashlib, pathlib

config = json.loads(pathlib.Path("config.json").read_text())
commit = subprocess.run(["git", "rev-parse", "HEAD"], capture_output=True, text=True).stdout.strip()
data_hash = hashlib.sha256(pathlib.Path(config["data_path"]).read_bytes()).hexdigest()
config_hash = hashlib.sha256(json.dumps(config, sort_keys=True).encode()).hexdigest()
run_dir = pathlib.Path("runs") / f"{commit[:8]}-{config_hash[:8]}"   # a new config gets its own folder
run_dir.mkdir(parents=True, exist_ok=True)
(run_dir / "run.json").write_text(json.dumps({"config": config, "commit": commit, "data_sha256": data_hash}, indent=2))
\`\`\`

## Splits that survive new data

A seeded random split has a hidden problem: when new rows arrive and you re-split, old rows can move from test to training. Now your "held-out" set contains data the previous model was trained on, and comparisons across versions are contaminated.

A **hash-based split** fixes this. Hash a stable identifier, such as a customer ID, turn the hash into a number from 0 to 99, and send the row to the test set if the number is below the test percentage. The assignment depends only on the ID, so it never changes, and new IDs spread across both sides in roughly the right proportion. Use a cryptographic hash such as SHA-256 from \`hashlib\`, not Python's built-in \`hash()\`, which is randomised between runs for strings.

## Project hygiene

- Keep raw data read-only; write cleaned data to a separate, versioned location.
- Put every step from raw data to metrics in code that runs end to end with one command.
- Keep notebooks for exploration, and move anything you depend on into modules with tests.
- Store the trained model with its metadata, as Module 5 shows.`,
          keyTerms: [
            { term: "Random seed", definition: "A starting value that makes a pseudo-random sequence repeatable." },
            { term: "Data fingerprint", definition: "A hash of a dataset that changes if any byte of the data changes." },
            { term: "Hash-based split", definition: "Assigning rows to train or test from a hash of a stable ID, so assignments never change as data grows." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A stable hash-based split",
            prompt: `Write \`assign(record_id, test_percent)\` that returns \`"test"\` or \`"train"\`:

1. Encode \`record_id\` (a string) as UTF-8 and hash it with \`hashlib.sha256\`.
2. Convert the hex digest to an integer with \`int(digest, 16)\` and take it modulo 100 to get a bucket from 0 to 99.
3. Return \`"test"\` if the bucket is below \`test_percent\`, otherwise \`"train"\`.

The tests check that assignments are stable, that roughly the right share lands in test, and that adding new IDs never moves old ones.`,
            starter: `import hashlib

def assign(record_id, test_percent):
    return "train"

ids = [f"cust-{i}" for i in range(1000)]
print(sum(assign(i, 20) == "test" for i in ids))
`,
            solution: `import hashlib

def assign(record_id, test_percent):
    digest = hashlib.sha256(record_id.encode("utf-8")).hexdigest()
    bucket = int(digest, 16) % 100
    return "test" if bucket < test_percent else "train"

ids = [f"cust-{i}" for i in range(1000)]
print(sum(assign(i, 20) == "test" for i in ids))
`,
            tests: [
              { name: "same ID always gets the same side", check: "all(assign('cust-42', 20) == assign('cust-42', 20) for _ in range(5))" },
              { name: "between 15% and 25% of 1000 IDs go to test", check: "150 <= sum(assign(f'cust-{i}', 20) == 'test' for i in range(1000)) <= 250" },
              { name: "matches the SHA-256 bucket rule", check: "assign('cust-7', 20) == ('test' if int(hashlib.sha256(b'cust-7').hexdigest(), 16) % 100 < 20 else 'train')" },
              { name: "0% sends nothing to test", check: "all(assign(f'x{i}', 0) == 'train' for i in range(200))" },
            ],
            hints: [
              "hashlib.sha256(record_id.encode('utf-8')).hexdigest() gives a 64-character hex string.",
              "Stability across new data comes for free: an ID's bucket depends only on that ID.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A colleague reruns your evaluation with the same code and seed but gets a slightly different score. Which explanation should you check first?",
              options: [
                "Floating-point arithmetic is random",
                "A different scikit-learn version or a changed data file",
                "The seed expired",
                "Their computer is faster, and that changes the score",
              ],
              answer: 1,
              feedback: [
                "Floating-point arithmetic is deterministic for the same operations in the same order; it is not a source of randomness by itself.",
                "Correct. Library defaults and data changes are the usual culprits, which is why you record versions and a data fingerprint with each result.",
                "Seeds do not expire; the same seed gives the same sequence in the same library version.",
                "Speed does not change results for these single-threaded estimators.",
              ],
              explain: "Same code and seed but a different result points to a different environment or different data. Recording versions and data hashes makes this quick to diagnose.",
            },
            {
              type: "fill",
              prompt: "Python's built-in ____() function is randomised between interpreter runs for strings, so it must not be used for stable split assignment.",
              accept: ["hash"],
              explain: "String hashing is salted per process (controlled by PYTHONHASHSEED). Use hashlib for stable hashes.",
            },
          ],
          takeaways: [
            "Record code version, data fingerprint, library versions, configuration and seeds with every result.",
            "A fixed seed makes a run repeatable, not representative; report spread across seeds or folds.",
            "Hash-based splits keep old rows on the same side as data grows.",
          ],
          resources: [
            { title: "Controlling randomness (scikit-learn)", url: "https://scikit-learn.org/stable/common_pitfalls.html#controlling-randomness", note: "How random_state works across estimators and splitters" },
            { title: "hashlib (Python documentation)", url: "https://docs.python.org/3/library/hashlib.html", note: "Secure hashes such as SHA-256" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "An insurer builds a claims-fraud model. Its best feature is \"claim was referred to the special investigations unit\". The model scores 0.97 ROC-AUC in cross-validation.",
            prompt: "What is the most likely problem?",
            options: [
              "The referral happens after investigators suspect fraud: target leakage",
              "ROC-AUC is the wrong metric for fraud and overstates every fraud model by a wide margin",
              "Too few cross-validation folds",
              "The model is underfitting the training data",
            ],
            answer: 0,
            feedback: [
              "Correct. A referral is a downstream consequence of suspected fraud and is not available when a new claim arrives.",
              "ROC-AUC can be a reasonable summary; the inflated score comes from the feature, not the metric.",
              "Changing the number of folds does nothing about a feature that encodes the answer.",
              "Underfitting gives low scores, not suspiciously high ones.",
            ],
            explain: "A suspiciously strong feature that is recorded after the outcome is the signature of target leakage.",
          },
          {
            type: "single",
            prompt: "A model will forecast weekly store sales for the next quarter. Which evaluation design matches that use?",
            options: [
              "Shuffle all weeks from all stores and run 5-fold cross-validation",
              "Train on earlier weeks and test on the most recent weeks",
              "Stratify the split by store size",
              "Hold out a random 10% of stores together with every week of their history",
            ],
            answer: 1,
            feedback: [
              "Shuffling lets the model train on weeks after the ones it is tested on, which deployment never allows.",
              "Correct. Forecasting means predicting the future from the past, so the test period must come after the training period.",
              "Stratifying by store size balances stores but still mixes time periods.",
              "Holding out stores tests generalisation to new stores; the task is forecasting future weeks for existing stores.",
            ],
            explain: "When the model predicts the future, the test set must be later in time than the training set.",
          },
          {
            type: "multi",
            prompt: "Which of these can leak test information into a cross-validated score if done before splitting? Select all that apply.",
            options: [
              "Fitting a StandardScaler on all rows",
              "Choosing features by their correlation with the label on all rows",
              "Lowercasing every text field",
              "Filling missing values with the overall mean of all rows",
              "Converting temperatures from Fahrenheit to Celsius",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: the scaler learns means and standard deviations that include the test rows.",
              "Correct: selection uses label information from the test rows.",
              "Lowercasing is a fixed rule that learns nothing from the data, so it cannot leak.",
              "Correct: the imputation value is computed from all rows, including test rows.",
              "A fixed unit conversion learns nothing from the data.",
            ],
            explain: "Only steps that learn something from the data (fitted steps) can leak. Fixed, row-by-row transformations are safe anywhere.",
          },
          {
            type: "fill",
            prompt: "Two annotators have observed agreement 0.8 and chance agreement 0.6. Cohen's kappa is ____.",
            accept: ["0.5", "0.50", ".5"],
            explain: "kappa = (0.8 − 0.6) / (1 − 0.6) = 0.2 / 0.4 = 0.5.",
          },
          {
            type: "debug",
            prompt: "This function is meant to give each customer a stable train/test assignment across runs. Click the line that breaks stability.",
            language: "python",
            code: `def assign(customer_id, test_percent=20):
    bucket = hash(customer_id) % 100
    if bucket < test_percent:
        return "test"
    return "train"`,
            answerLine: 2,
            fix: "    bucket = int(hashlib.sha256(customer_id.encode('utf-8')).hexdigest(), 16) % 100",
            explain: "Built-in hash() of a string changes between interpreter runs, so customers would switch sides. A hashlib digest is stable.",
          },
          {
            type: "order",
            prompt: "Put these framing steps in a sensible order.",
            items: [
              "Name the decision the model will support and who makes it",
              "Fix the unit and time of prediction",
              "Define the target and how its labels are obtained",
              "Compute a trivial baseline on held-out data",
              "Set the success criterion: how far a model must beat the baseline score to be worth deploying",
            ],
            explain: "The decision fixes the prediction time, which limits what the target and features can be. The baseline needs a defined target, and the success criterion comes last because it is stated as an improvement over the baseline.",
          },
        ],
      },
    },
    {
      id: "cleaning-and-features",
      title: "Cleaning and feature engineering",
      summary: "Handle missing values, encode and scale features, construct new ones, and wrap every fitted step in a pipeline so nothing leaks.",
      lessons: [
        {
          id: "imputation-train-only",
          title: "Cleaning rules and imputation fitted on training data",
          objectives: [
            "Separate fixed cleaning rules from fitted preprocessing steps",
            "Impute missing values using statistics learned from training data only",
            "Use a missing-value indicator when missingness itself carries information",
          ],
          body: `Data cleaning for machine learning has two kinds of step, and confusing them is one of the most common sources of leakage.

## Fixed rules and fitted steps

A **fixed rule** does the same thing to every row regardless of the rest of the data: parse dates, convert units, trim whitespace, map "N/A" and "-" to missing, set a heart rate of 0 to missing because it is impossible. You can apply fixed rules before splitting, because they learn nothing.

Removing exact duplicate records is a special case. It compares rows, but it learns no statistic, and it stops copies of one record from landing on both sides of the split. Do it before splitting.

A **fitted step** computes something from the data and then applies it: fill missing values with the median, scale by the standard deviation, choose which categories exist, pick the best features. Fitted steps must learn from training rows only, and then be applied unchanged to validation and test rows. At prediction time you will have one new row and no test set to average over, so the training statistics are all you will ever have.

The pattern to avoid looks innocent:

\`\`\`python
# Illustrative (not run): a deliberately wrong pattern; df is not defined in this lesson
df = df.fillna(df.mean(numeric_only=True))   # mean computed over ALL rows, test rows included
X_train, X_test = df.iloc[:800], df.iloc[800:]
\`\`\`

The test rows helped choose the fill values. With a few hundred rows and a feature that is missing often, that can shift scores noticeably; with feature selection, as you saw in Module 1, it can create a result from nothing.

## Why values are missing matters

Before choosing an imputation, ask why values are missing. Statisticians use three labels:

- **Missing completely at random (MCAR):** a sensor dropped readings at random. Simple imputation does little harm.
- **Missing at random (MAR):** missingness depends on other observed columns, for example older customers skip an optional field more often. Imputation that uses other columns can help.
- **Missing not at random (MNAR):** even after you account for the observed columns, missingness still depends on something you did not record, often the missing value itself. People with very high incomes skip the income question.

Missingness can also track the outcome: a test is not ordered because the doctor already suspects the answer. The model cannot see the outcome at prediction time, but it can see the gap.

In cases like these the *fact* that a value is missing is information. The median fills the gap with a typical value and throws that information away. Adding a 0/1 **missing indicator** column keeps it.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import make_classification
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline

X, y = make_classification(n_samples=1000, n_features=6, n_informative=3, random_state=0)
rng = np.random.default_rng(0)
# Informative missingness: feature 0 goes missing far more often for class 1
p_missing = np.where(y == 1, 0.6, 0.1)
X[rng.random(len(y)) < p_missing, 0] = np.nan
print("missing share by class:", [round(float(np.isnan(X[y == c, 0]).mean()), 2) for c in (0, 1)])

for name, imputer in [("median only", SimpleImputer(strategy="median")),
                      ("median + indicator", SimpleImputer(strategy="median", add_indicator=True))]:
    pipe = make_pipeline(imputer, LogisticRegression(max_iter=1000))
    print(f"{name:20s} CV accuracy {cross_val_score(pipe, X, y, cv=5).mean():.3f}")
\`\`\`

\`\`\`text
missing share by class: [0.08, 0.59]
median only          CV accuracy 0.727
median + indicator   CV accuracy 0.813
\`\`\`

In this synthetic data, feature 0 is missing for 59% of class 1 rows but only 8% of class 0 rows. The indicator lifts cross-validated accuracy from 0.727 to 0.813. Note that the imputer sits *inside* the pipeline, so cross-validation refits it on each training fold.

## Is that a feature or a leak?

An informative missing indicator is legitimate only if the same pattern will exist at prediction time. If values are missing in your historical data because they were filled in *after* the outcome (a field completed only for customers who complained), the indicator is target leakage wearing a disguise. The prediction-time question from Module 1 applies to missingness too.

## Choosing an imputer

- **Median** is robust to outliers and a sensible default for numeric columns.
- **Most frequent** or a constant such as \`"missing"\` works for categories; the constant keeps missingness visible.
- **Model-based imputers** (\`KNNImputer\`, \`IterativeImputer\`) use other columns. They can help under MAR, cost more, and are still fitted steps.
- **Dropping rows** is only safe if missingness is rare and unrelated to the outcome, and if production rows with missing values can be handled some other way.

Keep a short cleaning log: each fixed rule, how many rows it touched, and each fitted step with the statistics it learned.`,
          keyTerms: [
            { term: "Fixed rule", definition: "A cleaning step that applies the same transformation to each row without learning from the data." },
            { term: "Fitted step", definition: "A preprocessing step that learns parameters, such as a median, from data and must be fitted on training rows only." },
            { term: "Missing indicator", definition: "A 0/1 column recording whether a value was missing before imputation." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Impute and standardise with training statistics only",
            prompt: `Write two functions for one numeric column. Missing values are \`None\`.

1. \`fit(train)\` returns a dict with keys \`"median"\`, \`"mean"\` and \`"std"\`. The median comes from the non-missing training values. Then fill the training gaps with that median and compute the mean and the population standard deviation (\`statistics.pstdev\`) of the filled list.
2. \`transform(values, params)\` fills \`None\` with \`params["median"]\`, then returns \`(value - mean) / std\` for each value.

Never use the test values to compute anything.`,
            starter: `import statistics

train = [10.0, None, 14.0, 12.0, None, 20.0]
test = [None, 30.0, 12.0]

def fit(train):
    return {"median": 0.0, "mean": 0.0, "std": 1.0}

def transform(values, params):
    return [0.0 for v in values]

params = fit(train)
print(params)
print([round(v, 3) for v in transform(test, params)])
`,
            solution: `import statistics

train = [10.0, None, 14.0, 12.0, None, 20.0]
test = [None, 30.0, 12.0]

def fit(train):
    observed = [v for v in train if v is not None]
    median = statistics.median(observed)
    filled = [median if v is None else v for v in train]
    return {"median": median, "mean": statistics.mean(filled), "std": statistics.pstdev(filled)}

def transform(values, params):
    filled = [params["median"] if v is None else v for v in values]
    return [(v - params["mean"]) / params["std"] for v in filled]

params = fit(train)
print(params)
print([round(v, 3) for v in transform(test, params)])
`,
            tests: [
              { name: "median from observed training values", check: "fit(train)['median'] == 13.0" },
              { name: "mean after filling the training gaps", check: "abs(fit(train)['mean'] - 82 / 6) < 1e-9" },
              { name: "population std after filling", check: "abs(fit(train)['std'] - statistics.pstdev([10, 13, 14, 12, 13, 20])) < 1e-9" },
              { name: "test values use training statistics", check: "all(abs(a - b) < 1e-9 for a, b in zip(transform(test, fit(train)), [(v - 82 / 6) / statistics.pstdev([10, 13, 14, 12, 13, 20]) for v in (13, 30, 12)]))" },
              { name: "fit leaves the training list unchanged", check: "(lambda t: (fit(t), t)[1])(list(train)) == train" },
            ],
            hints: [
              "The observed training values are 10, 14, 12 and 20, so the median is 13.",
              "The missing test value is filled with 13, the training median, not with anything computed from the test list.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "In a loan dataset, the \"months at current employer\" field is blank for 30% of applicants. Blanks are far more common among applicants who later defaulted, and the field is blank in exactly the same way on new applications.",
              prompt: "What is the best way to handle the column?",
              options: [
                "Drop every row with a blank and train on the remaining 70%",
                "Fill blanks with the median of all rows, including the test rows",
                "Median fitted on training rows, plus a missing indicator",
                "Delete the column from the dataset completely before any modelling begins",
              ],
              answer: 2,
              feedback: [
                "Dropping the rows removes the very cases where missingness signals risk, and the model would still face blanks in production.",
                "Using test rows to compute the median is contamination, and the median alone hides the signal in the blank.",
                "Correct. The missingness is informative and available at prediction time, so keep it with an indicator, and fit the median on training data.",
                "Removing the column discards a signal that is legitimately available when decisions are made.",
              ],
              explain: "When missingness is informative and present at prediction time, impute with a training statistic and keep an indicator so the model can use the pattern.",
            },
            {
              type: "fill",
              prompt: "In scikit-learn, passing ____=True to SimpleImputer appends a 0/1 column for each feature that had missing values during fit.",
              accept: ["add_indicator"],
              explain: "SimpleImputer(add_indicator=True) adds missing-indicator columns after the imputed features.",
            },
          ],
          takeaways: [
            "Fixed cleaning rules can run before splitting; fitted steps must learn from training rows only.",
            "Ask why values are missing; when missingness carries signal, keep it with an indicator.",
            "A missing indicator is only legitimate if the same missingness pattern exists at prediction time.",
          ],
          resources: [
            { title: "Imputation of missing values (scikit-learn)", url: "https://scikit-learn.org/stable/modules/impute.html", note: "SimpleImputer, KNNImputer, IterativeImputer and missing indicators" },
          ],
        },
        {
          id: "encoding-and-scaling",
          title: "Encoding categories and scaling numbers",
          objectives: [
            "Choose between one-hot and ordinal encoding for a categorical column",
            "Handle categories that appear only after training",
            "Explain which models need scaled features and why",
          ],
          body: `Models do arithmetic on numbers. Categories have to become numbers, and numbers often have to be put on comparable scales. Both are fitted steps, and both have traps.

## One-hot encoding

**One-hot encoding** turns a column with *k* categories into *k* columns of 0s and 1s. A plan of "pro" becomes \`plan_basic=0, plan_pro=1, plan_team=0\`. It makes no assumption about order, which is right for most categories: "north" is not more than "south".

The categories themselves are learned from the training data. That raises a production question: what happens when a value appears that training never saw, such as a new plan called "enterprise"?

\`\`\`python
# Demonstrated (Python 3.13, pandas 3.1, scikit-learn 1.10)
import pandas as pd
from sklearn.preprocessing import OneHotEncoder

train = pd.DataFrame({"plan": ["basic", "pro", "basic", "team"]})
live = pd.DataFrame({"plan": ["pro", "enterprise"]})   # "enterprise" never appeared in training

enc = OneHotEncoder(handle_unknown="ignore", sparse_output=False).fit(train)
print(list(enc.get_feature_names_out()))
print(enc.transform(live).tolist())

strict = OneHotEncoder(sparse_output=False).fit(train)   # default handle_unknown="error"
try:
    strict.transform(live)
except ValueError as err:
    print("strict encoder:", type(err).__name__)
\`\`\`

\`\`\`text
['plan_basic', 'plan_pro', 'plan_team']
[[0.0, 1.0, 0.0], [0.0, 0.0, 0.0]]
strict encoder: ValueError
\`\`\`

With \`handle_unknown="ignore"\`, the unseen "enterprise" becomes all zeros, so the model falls back on its other features. With the default, the whole prediction request fails. Neither is automatically right. Failing loudly can be correct for a field where an unknown value signals a data bug. Ignoring is usually right for open-ended fields like product names. Decide deliberately, and monitor how often unknowns occur, because a rising rate is a sign of drift.

### High-cardinality categories

A column with thousands of values, such as postcode or product ID, creates thousands of sparse columns, most seen a handful of times. Options:

- Group rare categories into "other" (\`min_frequency\` in \`OneHotEncoder\`).
- Use a coarser field, such as region instead of postcode, which also helps data minimisation.
- **Target encoding** replaces each category with the average label for it. It is powerful and dangerous: computed on all rows, it copies the label into the feature. scikit-learn's \`TargetEncoder\` uses internal cross-fitting during training for that reason.

### Ordinal encoding

**Ordinal encoding** maps categories to integers. Use it when there is a real order ("small" < "medium" < "large"), and with tree models, which can split integer codes without assuming the gaps are equal. For a linear model, ordinal codes on unordered categories impose a fake order, so use one-hot instead.

## Scaling

**Standardisation** subtracts the training mean and divides by the training standard deviation, giving each feature mean 0 and standard deviation 1 on the training data.

Whether you need it depends on the model:

- **Distance-based models** (k-nearest neighbours, k-means, SVMs with RBF kernels) compare raw distances, so a feature measured in thousands swamps one measured in fractions.
- **Regularised linear models** penalise coefficient size; without scaling, the penalty hits features differently depending on their units.
- **Gradient-based training** converges faster on scaled inputs.
- **Tree-based models** split one feature at a time on thresholds, so monotonic rescaling does not change them.

The wine dataset shows the size of the effect for k-NN.

\`\`\`python
# Demonstrated (Python 3.13, scikit-learn 1.10)
from sklearn.datasets import load_wine
from sklearn.model_selection import cross_val_score
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_wine(return_X_y=True)
print("feature ranges: smallest", round(float((X.max(0) - X.min(0)).min()), 2),
      "largest", round(float((X.max(0) - X.min(0)).max()), 1))
raw = cross_val_score(KNeighborsClassifier(n_neighbors=5), X, y, cv=5)
scaled = cross_val_score(make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5)), X, y, cv=5)
print(f"k-NN on raw features   : {raw.mean():.3f}")
print(f"k-NN after standardising: {scaled.mean():.3f}")
\`\`\`

\`\`\`text
feature ranges: smallest 0.53 largest 1402.0
k-NN on raw features   : 0.691
k-NN after standardising: 0.949
\`\`\`

One wine feature (proline) spans about 1,400 units while another spans about half a unit. Unscaled, distances are almost entirely proline, and accuracy is 0.691. Standardised inside a pipeline, it is 0.949. The misconception to drop is "scaling is a cosmetic preprocessing step". For some models it changes what the model can learn; for trees it changes nothing.`,
          keyTerms: [
            { term: "One-hot encoding", definition: "One 0/1 column per category, with no assumed order." },
            { term: "Ordinal encoding", definition: "Mapping categories to integers, appropriate when the categories have a real order or for tree models." },
            { term: "Standardisation", definition: "Subtracting the training mean and dividing by the training standard deviation." },
            { term: "Target encoding", definition: "Replacing a category with a statistic of the label for that category; it needs cross-fitting to avoid leakage." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "One-hot encoding that survives unseen categories",
            prompt: `Write two functions.

1. \`fit_categories(values)\` returns the sorted list of distinct training values.
2. \`one_hot(value, categories, unknown="ignore")\` returns a list of 0/1 integers, one per category, with a 1 in the matching position. For a value not in \`categories\`: if \`unknown == "ignore"\`, return all zeros; if \`unknown == "error"\`, raise \`ValueError\`.`,
            starter: `train_plans = ["basic", "pro", "basic", "team", "pro"]

def fit_categories(values):
    return []

def one_hot(value, categories, unknown="ignore"):
    return []


def raises_value_error(fn):
    # Used by the tests: leave this helper as it is
    try:
        fn()
    except ValueError:
        return True
    return False

cats = fit_categories(train_plans)
print(cats)
print(one_hot("pro", cats), one_hot("enterprise", cats))
`,
            solution: `train_plans = ["basic", "pro", "basic", "team", "pro"]

def fit_categories(values):
    return sorted(set(values))

def one_hot(value, categories, unknown="ignore"):
    if value not in categories:
        if unknown == "error":
            raise ValueError(f"unknown category: {value}")
        return [0] * len(categories)
    return [1 if c == value else 0 for c in categories]


def raises_value_error(fn):
    # Used by the tests: leave this helper as it is
    try:
        fn()
    except ValueError:
        return True
    return False

cats = fit_categories(train_plans)
print(cats)
print(one_hot("pro", cats), one_hot("enterprise", cats))
`,
            tests: [
              { name: "categories are sorted and distinct", check: "fit_categories(train_plans) == ['basic', 'pro', 'team']" },
              { name: "known value", check: "one_hot('team', ['basic', 'pro', 'team']) == [0, 0, 1]" },
              { name: "unseen value is all zeros", check: "one_hot('enterprise', ['basic', 'pro', 'team']) == [0, 0, 0]" },
              { name: "strict mode raises ValueError", check: "raises_value_error(lambda: one_hot('x', ['a'], unknown='error'))" },
              { name: "ignore mode does not raise", check: "not raises_value_error(lambda: one_hot('x', ['a']))" },
            ],
            hints: [
              "sorted(set(values)) gives distinct values in a fixed order.",
              "Check membership first; only then build the 0/1 list.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "You switch a model from logistic regression to a random forest. What happens to the need for feature standardisation?",
              options: [
                "It becomes more important",
                "It no longer changes the splits the trees can make",
                "Standardisation must now be fitted on the test set instead",
                "Trees need every feature rescaled to the range 0 to 1 first",
              ],
              answer: 1,
              feedback: [
                "Trees compare one feature to a threshold at a time, so rescaling does not help them.",
                "Correct. A monotonic rescaling moves the thresholds but not the order of values, so the same splits are available.",
                "Nothing should ever be fitted on the test set.",
                "Min-max scaling is also monotonic and makes no difference to trees.",
              ],
              explain: "Tree splits depend only on the ordering of values within a feature, which scaling preserves.",
            },
            {
              type: "code",
              prompt: "Complete the encoder so an unseen category becomes all zeros instead of raising an error.",
              language: "python",
              code: `enc = OneHotEncoder(handle_unknown="____")`,
              accept: ["ignore", "infrequent_if_exist", "warn"],
              explain: "handle_unknown=\"ignore\" encodes unseen categories as all zeros. \"infrequent_if_exist\" maps them to the infrequent category when one has been defined, and otherwise also to zeros. \"warn\" does the same as \"infrequent_if_exist\" and also issues a warning.",
            },
          ],
          takeaways: [
            "One-hot categories are learned from training data; decide how unseen categories are handled and monitor them.",
            "Target encoding copies the label into the feature unless it is cross-fitted.",
            "Scaling matters for distance-based, regularised and gradient-trained models, and not for trees.",
          ],
          resources: [
            { title: "Preprocessing data (scikit-learn)", url: "https://scikit-learn.org/stable/modules/preprocessing.html", note: "Scalers, encoders and the TargetEncoder" },
            { title: "Wine dataset (scikit-learn)", url: "https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_wine.html", note: "The bundled dataset used in the scaling example" },
          ],
        },
        {
          id: "feature-construction",
          title: "Constructing features: dates, interactions and text",
          objectives: [
            "Derive useful features from timestamps, including cyclical encodings",
            "Add interaction features when the signal depends on combinations",
            "Build a bag-of-words representation whose vocabulary comes from training text",
          ],
          body: `Feature engineering is how you put what you know about the problem into the data. A model can only combine the inputs it is given, in the ways its form allows. A linear model cannot multiply two features unless you give it their product. No model knows that 23:00 is close to 01:00 unless you encode time as a circle.

## Dates and times

A raw timestamp is a large number that grows forever. On its own it invites the model to learn "later means X", which will not hold next year. Extract the parts that repeat:

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, pandas 3.1)
import numpy as np
import pandas as pd

orders = pd.DataFrame({"placed_at": pd.to_datetime(
    ["2026-03-06 23:10", "2026-03-07 00:20", "2026-03-07 12:00", "2026-03-09 08:45"])})
t = orders["placed_at"]
orders["weekday"] = t.dt.day_of_week            # Monday = 0
orders["is_weekend"] = (orders["weekday"] >= 5).astype(int)
orders["hour"] = t.dt.hour
orders["hour_sin"] = np.sin(2 * np.pi * orders["hour"] / 24).round(3)
orders["hour_cos"] = np.cos(2 * np.pi * orders["hour"] / 24).round(3)
print(orders.drop(columns="placed_at").to_string(index=False))
\`\`\`

\`\`\`text
 weekday  is_weekend  hour  hour_sin  hour_cos
       4           0    23    -0.259     0.966
       5           1     0     0.000     1.000
       5           1    12     0.000    -1.000
       0           0     8     0.866    -0.500
\`\`\`

As a plain number, hour 23 and hour 0 are 23 apart. As a point on a circle, (sin, cos) = (−0.259, 0.966) and (0.000, 1.000), which are close. This **cyclical encoding** matters for linear and distance-based models; trees can often cope with the raw hour.

The most valuable date features are usually **durations relative to the prediction time**: days since sign-up, days since last purchase, number of orders in the last 30 days. They must be computed as of the prediction time, using only events before it. Computing "orders in the last 30 days" from today's table for a prediction dated last March is leakage, and a quiet one.

## Interactions

Sometimes the signal lives in a combination. In the synthetic example below, the class is 1 when two features have the same sign: the product carries the signal, and neither feature does on its own.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures

rng = np.random.default_rng(0)
X = rng.uniform(-1, 1, size=(600, 2))
y = (X[:, 0] * X[:, 1] > 0).astype(int)   # class depends on the PRODUCT of the two features

plain = LogisticRegression(max_iter=1000)
with_product = make_pipeline(PolynomialFeatures(degree=2, interaction_only=True, include_bias=False),
                             LogisticRegression(max_iter=1000))
print(f"x1, x2 only      : {cross_val_score(plain, X, y, cv=5).mean():.3f}")
print(f"x1, x2, x1*x2    : {cross_val_score(with_product, X, y, cv=5).mean():.3f}")
\`\`\`

\`\`\`text
x1, x2 only      : 0.527
x1, x2, x1*x2    : 0.970
\`\`\`

Logistic regression on the raw features is at chance (0.527); with the product it reaches 0.970. Trees and boosting can discover interactions themselves, at the cost of needing more data. The misconception is that adding all pairwise products is free. With 50 features there are 1,225 pairs, and each extra column is another chance to fit noise. Add interactions you can justify, or let a model family that finds them do the work, and check with cross-validation.

## Text as bag-of-words

The simplest useful text representation counts words. The vocabulary is a fitted step: it must come from training text only.

\`\`\`python
# Demonstrated (Python 3.13, scikit-learn 1.10)
from sklearn.feature_extraction.text import CountVectorizer

train_text = ["refund not received", "parcel arrived late", "refund received thanks"]
vec = CountVectorizer().fit(train_text)          # vocabulary comes from training text only
print(list(vec.get_feature_names_out()))
print(vec.transform(["late refund, parcel damaged"]).toarray().tolist())
\`\`\`

\`\`\`text
['arrived', 'late', 'not', 'parcel', 'received', 'refund', 'thanks']
[[0, 1, 0, 1, 0, 1, 0]]
\`\`\`

"damaged" is not in the training vocabulary, so it is silently ignored. That is the text version of an unseen category. Bag-of-words also loses word order: "not received" and "received, not late" share words. Bigrams (\`ngram_range=(1, 2)\`) and TF-IDF weighting help; learned embeddings are covered in [Neural Networks and Deep Learning](#/course/neural-networks-deep-learning).

## Domain knowledge beats volume

Good features often come from asking an expert what they look at. Ratios (debt to income), differences (price minus the category's typical price) and counts over windows are typical wins. Each new feature should have a reason, be available at prediction time, and earn its place in cross-validation.`,
          keyTerms: [
            { term: "Cyclical encoding", definition: "Representing a repeating quantity, such as hour of day, as sine and cosine so its ends are close." },
            { term: "Interaction feature", definition: "A feature built from a combination of others, such as their product." },
            { term: "Bag-of-words", definition: "A text representation that counts how often each vocabulary word appears, ignoring order." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Date features as of the prediction time",
            prompt: `Write \`date_features(placed_at, signup_at)\`, where both arguments are strings like \`"2026-03-07 00:20"\`. Return a dict with:

- \`"weekday"\`: Monday = 0 … Sunday = 6
- \`"is_weekend"\`: 1 for Saturday or Sunday, else 0
- \`"hour_sin"\` and \`"hour_cos"\`: \`sin\` and \`cos\` of \`2 * pi * hour / 24\`, each rounded to 3 decimals
- \`"days_since_signup"\`: whole days from \`signup_at\` to \`placed_at\` (use \`timedelta.days\`)

Use \`datetime.strptime(text, "%Y-%m-%d %H:%M")\`.`,
            starter: `import math
from datetime import datetime

def date_features(placed_at, signup_at):
    return {}

print(date_features("2026-03-07 00:20", "2026-01-01 09:00"))
`,
            solution: `import math
from datetime import datetime

def date_features(placed_at, signup_at):
    t = datetime.strptime(placed_at, "%Y-%m-%d %H:%M")
    s = datetime.strptime(signup_at, "%Y-%m-%d %H:%M")
    angle = 2 * math.pi * t.hour / 24
    return {
        "weekday": t.weekday(),
        "is_weekend": 1 if t.weekday() >= 5 else 0,
        "hour_sin": round(math.sin(angle), 3),
        "hour_cos": round(math.cos(angle), 3),
        "days_since_signup": (t - s).days,
    }

print(date_features("2026-03-07 00:20", "2026-01-01 09:00"))
`,
            tests: [
              { name: "Saturday is weekday 5 and a weekend", check: "(lambda f: (f['weekday'], f['is_weekend']))(date_features('2026-03-07 00:20', '2026-01-01 09:00')) == (5, 1)" },
              { name: "midnight is (0, 1) on the circle", check: "(lambda f: (f['hour_sin'], f['hour_cos']))(date_features('2026-03-07 00:20', '2026-01-01 09:00')) == (0.0, 1.0)" },
              { name: "23:00 is close to midnight", check: "(lambda f: (f['hour_sin'], f['hour_cos']))(date_features('2026-03-06 23:10', '2026-01-01 09:00')) == (-0.259, 0.966)" },
              { name: "whole days since sign-up", check: "date_features('2026-03-07 00:20', '2026-01-01 09:00')['days_since_signup'] == 64" },
              { name: "a Monday is not a weekend", check: "date_features('2026-03-09 08:45', '2026-03-09 08:00')['is_weekend'] == 0" },
            ],
            hints: [
              "datetime.weekday() already uses Monday = 0.",
              "Subtracting two datetimes gives a timedelta; .days drops the partial day.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A demand model uses \"number of orders in the last 30 days\". For training rows dated last year, the team computed it from the current orders table using today's date. What is wrong?",
              options: [
                "Nothing: 30-day counts are standard",
                "The count should cover 90 days instead of 30 days",
                "Counts must be computed as of each row's own prediction date",
                "Counts should be one-hot encoded before training",
              ],
              answer: 2,
              feedback: [
                "The window is standard; anchoring it to today's date instead of the row's date is the problem.",
                "Changing the window length keeps the same error.",
                "Correct. Each training row needs the count that would have been known at its own prediction time; using today's table mixes in later information.",
                "Encoding does not fix a feature computed at the wrong time.",
              ],
              explain: "Window features must be computed point-in-time: as of each row's prediction time, from events before it.",
            },
            {
              type: "multi",
              prompt: "Which features would let a linear model separate the classes in a problem where the label depends on whether hour of day is close to midnight? Select all that apply.",
              options: [
                "hour as an integer from 0 to 23",
                "sin(2π · hour / 24)",
                "cos(2π · hour / 24)",
                "a one-hot column per hour",
                "the full Unix timestamp in seconds",
              ],
              answers: [2, 3],
              feedback: [
                "Raw hour puts 23 and 0 at opposite ends, so a single linear threshold cannot group them.",
                "The sine is 0 at both midnight and noon, so on its own it cannot tell them apart.",
                "Correct: cosine is highest at midnight and lowest at noon, so one threshold on it separates hours near midnight.",
                "Correct: one weight per hour can pick out the hours near midnight directly.",
                "The timestamp grows forever and mostly encodes the date, not the time of day.",
              ],
              explain: "Closeness to midnight is a single direction on the circle (the cosine). One-hot hours also work, with more columns.",
            },
          ],
          takeaways: [
            "Extract repeating parts of timestamps, and encode cyclical ones with sine and cosine.",
            "Compute window and duration features as of each row's prediction time.",
            "Interactions and vocabularies are powerful but add columns that can overfit; justify them and cross-validate.",
          ],
          resources: [
            { title: "Text feature extraction (scikit-learn)", url: "https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction", note: "CountVectorizer, n-grams and TF-IDF" },
            { title: "datetime (Python documentation)", url: "https://docs.python.org/3/library/datetime.html", note: "Parsing dates and computing time differences" },
          ],
        },
        {
          id: "pipelines-columntransformer",
          title: "Pipelines and ColumnTransformer",
          objectives: [
            "Combine per-column preprocessing and a model in one scikit-learn Pipeline",
            "Explain why a pipeline makes cross-validation leakage-safe",
            "Inspect the fitted steps and output feature names of a pipeline",
          ],
          body: `Every fitted step in this module comes with the same warning: learn from training rows only. Remembering that by hand, in every notebook and every fold, is how leakage slips in. A **Pipeline** makes it automatic.

## What a pipeline does

A scikit-learn \`Pipeline\` is a list of steps: zero or more transformers followed by a final estimator. Calling \`fit(X, y)\` fits each transformer on the training data in turn, transforms the data, and fits the model on the result. Calling \`predict(X_new)\` only *transforms* \`X_new\` with the already-fitted steps, then predicts. The pipeline behaves like a single model.

That single-model behaviour is the point. When you pass a pipeline to \`cross_val_score\` or \`GridSearchCV\`, the whole pipeline is refitted inside each training fold. The imputer's median, the scaler's mean, the encoder's categories and the selector's chosen features are all relearned without seeing the validation fold. Leakage from preprocessing becomes impossible by construction.

The pipeline is also what you deploy. Shipping "the model" without its preprocessing is a classic production bug: someone reimplements the scaling in another language, slightly differently, and predictions drift. Ship one object that goes from raw columns to prediction.

## Different columns, different steps

Real tables mix types. Numeric columns need imputation and scaling; categorical columns need imputation and encoding. A \`ColumnTransformer\` applies a different sub-pipeline to each group of columns and concatenates the results.

The example below builds a synthetic customer table in code (no real people), with a missing-value problem and two categorical columns, and evaluates a churn model end to end.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, pandas 3.1, scikit-learn 1.10)
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

# Synthetic customer table, generated here (no real people)
rng = np.random.default_rng(0)
n = 800
df = pd.DataFrame({
    "tenure_months": rng.integers(1, 60, n).astype(float),
    "monthly_spend": rng.gamma(2.0, 20.0, n).round(2),
    "plan": rng.choice(["basic", "pro", "team"], n, p=[0.6, 0.3, 0.1]),
    "region": rng.choice(["north", "south", "east", "west"], n),
})
logit = -0.05 * df["tenure_months"] + 0.02 * df["monthly_spend"] + (df["plan"] == "basic") * 0.8
churned = (rng.random(n) < 1 / (1 + np.exp(-logit))).astype(int)
df.loc[rng.random(n) < 0.1, "monthly_spend"] = np.nan          # 10% missing

numeric = ["tenure_months", "monthly_spend"]
categorical = ["plan", "region"]
prep = ColumnTransformer([
    ("num", Pipeline([("impute", SimpleImputer(strategy="median")), ("scale", StandardScaler())]), numeric),
    ("cat", OneHotEncoder(handle_unknown="ignore"), categorical),
])
model = Pipeline([("prep", prep), ("clf", LogisticRegression(max_iter=1000))])
scores = cross_val_score(model, df, churned, cv=5, scoring="roc_auc")
print("CV ROC-AUC:", scores.round(3).tolist())
model.fit(df, churned)
print(model.named_steps["prep"].get_feature_names_out().tolist())
\`\`\`

\`\`\`text
CV ROC-AUC: [0.732, 0.744, 0.782, 0.744, 0.742]
['num__tenure_months', 'num__monthly_spend', 'cat__plan_basic', 'cat__plan_pro', 'cat__plan_team', 'cat__region_east', 'cat__region_north', 'cat__region_south', 'cat__region_west']
\`\`\`

Read the output in two parts. The five fold scores, from 0.732 to 0.782, are honest estimates because every fitted step was refitted per fold. Their spread is a first look at evaluation uncertainty, the subject of Module 4. The feature names show exactly what the model sees: two scaled numeric columns and seven one-hot columns, prefixed by the transformer that produced them. Inspecting this list is the fastest way to catch a column you forgot to drop, such as an ID or a leaky field.

## Working with pipelines

- Access a fitted step with \`model.named_steps["clf"]\` or \`model[-1]\`, for example to read coefficients.
- Refer to nested parameters with double underscores when tuning, such as \`clf__alpha\` or \`prep__num__impute__strategy\`. Module 3 uses this with \`GridSearchCV\`.
- Columns not listed in the \`ColumnTransformer\` are dropped by default (\`remainder="drop"\`). That is a safety feature: an ID column cannot sneak in.
- Custom steps can be added with \`FunctionTransformer\`, as long as they follow the fixed-rule-or-fitted-step discipline.

## A misconception about "fit_transform everywhere"

People who learn preprocessing outside pipelines often call \`fit_transform\` on the test set as well, which refits the scaler on test data. The numbers look plausible, so the bug survives. Inside a pipeline you never call \`fit\` on test data, because \`predict\` and \`score\` only call \`transform\`.`,
          keyTerms: [
            { term: "Pipeline", definition: "A chain of transformers and a final estimator that is fitted and applied as one model." },
            { term: "ColumnTransformer", definition: "Applies different preprocessing to different groups of columns and joins the results." },
            { term: "remainder", definition: "The ColumnTransformer setting for unlisted columns; the default \"drop\" removes them." },
          ],
          exercise: {
            type: "classify",
            title: "Before the split, or inside the pipeline?",
            prompt: "Sort each preprocessing step: can it be applied once to the whole dataset before splitting, or must it be a fitted step inside the cross-validated pipeline?",
            categories: ["Safe before splitting (fixed rule)", "Inside the pipeline (learns from data)"],
            items: [
              { text: "Parse \"2026-03-07\" strings into dates", category: "Safe before splitting (fixed rule)" },
              { text: "Replace impossible ages above 130 with missing", category: "Safe before splitting (fixed rule)" },
              { text: "Fill missing income with the median", category: "Inside the pipeline (learns from data)" },
              { text: "Standardise each numeric column", category: "Inside the pipeline (learns from data)" },
              { text: "Convert prices from pence to pounds", category: "Safe before splitting (fixed rule)" },
              { text: "Keep the 20 features most correlated with the label", category: "Inside the pipeline (learns from data)" },
              { text: "Build the bag-of-words vocabulary", category: "Inside the pipeline (learns from data)" },
              { text: "Lowercase and strip whitespace from category labels", category: "Safe before splitting (fixed rule)" },
            ],
            explain: "A transformation is safe before splitting only if it treats each row the same way regardless of the other rows. Anything that computes a statistic, a vocabulary or a selection from the data is fitted and must sit inside the pipeline.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A team tunes a model with GridSearchCV. Before the search, they run StandardScaler().fit_transform(X) on the full training set, then pass the scaled array to GridSearchCV with an SVC.",
              prompt: "What is the effect on the validation scores the search reports?",
              options: [
                "No effect: scaling never leaks",
                "Slightly optimistic: each validation fold helped set the scaling statistics",
                "Pessimistic: scaling twice destroys information",
                "The search stops with a ValueError",
              ],
              answer: 1,
              feedback: [
                "Scaling is a fitted step: its mean and standard deviation came from rows that later serve as validation folds.",
                "Correct. Usually the effect of scaling is small, but it is real, and the same pattern with feature selection or target encoding can be large. Put the scaler inside a pipeline.",
                "The data is scaled once, not twice, and scaling is reversible.",
                "Scikit-learn accepts the array; the problem is silent, which is why it is dangerous.",
              ],
              explain: "Any fitted step outside the cross-validated object leaks validation-fold statistics. Pipelines prevent this by refitting every step inside each fold.",
            },
            {
              type: "order",
              prompt: "Put the steps of pipeline.fit(X_train, y_train) followed by pipeline.predict(X_new) in order.",
              items: [
                "Fit the imputer on X_train and transform X_train",
                "Fit the scaler on the imputed X_train and transform it",
                "Fit the classifier on the transformed X_train",
                "Transform X_new with the already-fitted imputer and scaler",
                "Predict with the fitted classifier",
              ],
              explain: "fit learns each step in sequence on training data; predict only applies the learned transformations to new data, then predicts.",
            },
          ],
          takeaways: [
            "A pipeline is fitted and applied as one model, so cross-validation refits every step per fold.",
            "ColumnTransformer gives each column group its own preprocessing, and drops unlisted columns by default.",
            "Deploy the whole pipeline, not just the final estimator.",
          ],
          resources: [
            { title: "Pipelines and composite estimators (scikit-learn)", url: "https://scikit-learn.org/stable/modules/compose.html", note: "Pipeline, ColumnTransformer and FunctionTransformer" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A churn model is trained with OneHotEncoder() using its default settings. A month after launch, marketing introduces a new plan called \"family\".",
            prompt: "What happens when the first \"family\" customer is scored?",
            options: [
              "The customer gets an all-zero plan encoding",
              "The prediction request fails with a ValueError",
              "The encoder silently adds a new column for \"family\"",
              "The plan is mapped to the most common training category",
            ],
            answer: 1,
            feedback: [
              "That is the behaviour of handle_unknown=\"ignore\", which is not the default.",
              "Correct. The default handle_unknown=\"error\" raises on any category not seen during fit.",
              "A fitted encoder never changes its columns; the model downstream expects a fixed width.",
              "No encoder setting maps unknowns to the mode.",
            ],
            explain: "Decide how unseen categories are handled before deployment, and monitor how often they appear.",
          },
          {
            type: "single",
            prompt: "Which model's predictions are least affected by standardising its numeric inputs?",
            options: [
              "k-nearest neighbours with Euclidean distance",
              "Ridge regression with a fixed alpha",
              "A gradient-boosted tree ensemble",
              "An RBF-kernel support vector machine trained on raw inputs",
            ],
            answer: 2,
            feedback: [
              "Distances are dominated by the features with the largest ranges, so k-NN changes a lot.",
              "The penalty depends on coefficient size, which depends on feature units.",
              "Correct. Tree splits depend only on the order of values within each feature.",
              "The kernel uses distances between points, so unscaled features dominate.",
            ],
            explain: "Distance-based and penalised models depend on feature scales; tree ensembles do not.",
          },
          {
            type: "multi",
            prompt: "A pipeline is a ColumnTransformer (numeric columns: median imputer, then scaler; categorical columns: one-hot encoder) followed by LogisticRegression, evaluated with cross_val_score. Which statements are true? Select all that apply.",
            options: [
              "The imputer's medians are recomputed on every training fold",
              "The validation fold's categories are added to the encoder",
              "Columns not listed in the ColumnTransformer are dropped by default",
              "The final reported score is the training accuracy",
              "The scaler is fitted on the validation fold to match its distribution",
            ],
            answers: [0, 2],
            feedback: [
              "Correct: cross_val_score refits the whole pipeline on each training fold.",
              "The encoder learns categories from the training fold only; validation categories it has not seen are handled by handle_unknown.",
              "Correct: remainder=\"drop\" is the default.",
              "cross_val_score reports scores on the held-out folds.",
              "Nothing is ever fitted on the validation fold.",
            ],
            explain: "Inside cross-validation every fitted step learns from the training fold only, and unlisted columns are dropped unless remainder is changed.",
          },
          {
            type: "debug",
            prompt: "This evaluation does not match how the model will be used in production. Click the faulty line.",
            language: "python",
            code: `X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)
scaler = StandardScaler().fit(X_train)
X_train_s = scaler.transform(X_train)
X_test_s = StandardScaler().fit_transform(X_test)
model = LogisticRegression().fit(X_train_s, y_train)
print(model.score(X_test_s, y_test))`,
            answerLine: 4,
            fix: "X_test_s = scaler.transform(X_test)",
            explain: "The test set is scaled with its own statistics instead of the training scaler. In production there is no test set to compute statistics from, so the evaluation does not match deployment.",
          },
          {
            type: "fill",
            prompt: "Hours 23 and 1 are far apart as integers but close after a ____ encoding with sine and cosine.",
            accept: ["cyclical", "cyclic", "circular"],
            explain: "Mapping hour to an angle on a circle and taking sin and cos puts 23:00 next to 01:00.",
          },
          {
            type: "scenario",
            scenario: "A fraud model gets a large boost from a \"merchant category\" target encoding: each category replaced by its fraud rate, computed once over the full dataset before cross-validation.",
            prompt: "How should the team treat the boost?",
            options: [
              "Treat it as real",
              "Suspect leakage and refit the encoding within each training fold before trusting it",
              "Keep it, but switch to an ordinal encoding",
              "Drop the merchant category column",
            ],
            answer: 1,
            feedback: [
              "Each row's own label went into its encoded value, so the score is likely inflated, especially for rare categories.",
              "Correct. Target encoding must be learned from training folds only, with cross-fitting inside training, as TargetEncoder does.",
              "Ordinal codes would remove the information rather than fix how it was computed.",
              "The category may be genuinely useful; fix the encoding before discarding it.",
            ],
            explain: "Target encoding computed on all rows copies the label into the feature. Fit it inside the pipeline, with cross-fitting, and re-evaluate.",
          },
        ],
      },
    },
    {
      id: "training-models",
      title: "Training models",
      summary: "Train regularised linear models and tree ensembles, tune them without fooling yourself, and set decision thresholds for imbalanced problems.",
      lessons: [
        {
          id: "regularised-linear-models",
          title: "Regularised linear and logistic models",
          objectives: [
            "Explain how L2 (ridge) and L1 (lasso) penalties change a linear model",
            "Set the penalty strength of LogisticRegression with alpha, and read older code that uses C",
            "Train a logistic regression by gradient descent, with and without a penalty",
          ],
          body: `Linear models are the first model to try on tabular data, and often the last one you need. They are fast, they give calibrated-ish probabilities in the logistic case, and their coefficients can be inspected. Their weakness is the one [Introduction to AI](#/course/intro-to-ai) showed for any flexible model: with many features and few rows, they fit noise. **Regularisation** is the fix.

## Least squares, then a penalty

Ordinary least squares chooses coefficients that minimise the squared error on the training data, nothing else. If you give it 65 features and 309 rows, it will use all 65, including the ones that only fit noise.

Regularised models add a penalty on the coefficients:

- **Ridge (L2)** adds \`alpha × sum(coef²)\`. Large coefficients become expensive, so all of them shrink towards zero, but rarely reach it.
- **Lasso (L1)** adds \`alpha × sum(|coef|)\`. Its geometry pushes many coefficients to exactly zero, so it also selects features.
- **Elastic net** mixes both.

The penalty strength \`alpha\` is a **hyperparameter**: you choose it, usually by cross-validation, rather than the model learning it from the training loss.

The diabetes dataset bundled with scikit-learn has 10 features. Expanding them to all squares and pairwise products gives 65 columns, a realistic way to end up with too many features.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import load_diabetes
from sklearn.linear_model import Lasso, LinearRegression, Ridge
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler

X, y = load_diabetes(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=0)
# Degree-2 features turn 10 columns into 65, which is a lot for 309 training rows
models = {
    "plain least squares": LinearRegression(),
    "ridge alpha=10": Ridge(alpha=10),
    "lasso alpha=1": Lasso(alpha=1, max_iter=50000),
}
for name, reg in models.items():
    pipe = make_pipeline(PolynomialFeatures(2, include_bias=False), StandardScaler(), reg).fit(X_tr, y_tr)
    coef = pipe[-1].coef_
    print(f"{name:20s} train R2 {pipe.score(X_tr, y_tr):.3f}  test R2 {pipe.score(X_te, y_te):.3f}  "
          f"non-zero coefs {int(np.sum(np.abs(coef) > 1e-6))}/{coef.size}")
\`\`\`

\`\`\`text
plain least squares  train R2 0.657  test R2 0.225  non-zero coefs 65/65
ridge alpha=10       train R2 0.643  test R2 0.307  non-zero coefs 65/65
lasso alpha=1        train R2 0.622  test R2 0.356  non-zero coefs 37/65
\`\`\`

Read the pattern, not just the winner. Compared with plain least squares, both penalised models have *lower* training R² (0.643 and 0.622 against 0.657) and *higher* test R² (0.307 and 0.356 against 0.225). That is the bias-variance trade in one table: a little worse on the data you have, better on data you don't. Lasso kept 37 of 65 coefficients. Do not compare the two alpha values with each other: scikit-learn scales the squared error differently in \`Ridge\` and \`Lasso\`, so the same number means a different strength. The values here were picked for illustration; in a real project you would choose them with cross-validation, as the tuning lesson shows.

Two practical rules follow from the penalty. First, **scale features** before a penalised model, or the penalty treats a feature measured in thousands differently from one measured in fractions. Second, do not read lasso's choices as "the true causes". With correlated features, lasso picks one more or less arbitrarily and drops its partners.

## Logistic regression: alpha now, C in older code

Logistic regression models the probability of class 1 as \`sigmoid(w · x + b)\`, where \`sigmoid(z) = 1 / (1 + e^(−z))\`. It is trained by minimising **log loss**, which punishes confident wrong probabilities heavily. scikit-learn's \`LogisticRegression\` is L2-regularised by default. From scikit-learn 1.10 its strength is set by \`alpha\` (default 1.0), in the same direction as Ridge: larger alpha means *more* regularisation.

Before 1.10 the strength was set by **C**, the *inverse* of the penalty strength (\`alpha = 1/C\`), so larger C means *less* regularisation. C is deprecated in \`LogisticRegression\` and will be removed in 1.14. You will still meet it in older code, and support vector machines such as \`SVC\` still use it. Mixing up the two directions is a common tuning bug.

## Gradient descent, by hand

There is no closed form for logistic regression, so it is fitted iteratively. Batch gradient descent repeats:

1. Compute each training example's predicted probability *p*.
2. The gradient of the mean log loss for weight *j* is the mean of \`(p − y) × x_j\`; for the bias it is the mean of \`(p − y)\`.
3. Adding an L2 penalty adds \`l2 × w_j\` to each weight's gradient (not the bias).
4. Step each parameter against its gradient, scaled by the learning rate.

The exercise asks you to implement exactly this on six points. You will see the penalty pull the weights towards zero while the predictions stay correct: confidence drops, but the decision boundary stays in a sensible place.`,
          keyTerms: [
            { term: "Ridge (L2)", definition: "A linear model penalised by the sum of squared coefficients; shrinks all coefficients." },
            { term: "Lasso (L1)", definition: "A linear model penalised by the sum of absolute coefficients; sets many to exactly zero." },
            { term: "C", definition: "The inverse of regularisation strength (alpha = 1/C), so larger C means a weaker penalty. Used by SVC and by older LogisticRegression code; LogisticRegression uses alpha from scikit-learn 1.10." },
            { term: "Log loss", definition: "The mean negative log of the probability a model gave to the true class." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Logistic regression by gradient descent",
            prompt: `Complete \`train(data, lr=0.5, epochs=300, l2=0.0)\`. Start from \`w = [0.0, 0.0]\` and \`b = 0.0\`. In each epoch, compute the mean gradient over all six examples:

- for weight *j*: mean of \`(p - y) * x[j]\`, plus \`l2 * w[j]\`
- for the bias: mean of \`(p - y)\` (no penalty)

then update every parameter with \`param -= lr * gradient\`. Return \`(w, b)\`.

\`sigmoid\`, \`predict_proba\` and \`log_loss\` are provided.`,
            starter: `import math

data = [((0.5, 1.0), 0), ((1.0, 1.5), 0), ((1.5, 0.5), 0),
        ((2.5, 2.0), 1), ((3.0, 3.5), 1), ((3.5, 2.5), 1)]

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

def predict_proba(w, b, x):
    return sigmoid(w[0] * x[0] + w[1] * x[1] + b)

def log_loss(w, b, data):
    return -sum(y * math.log(predict_proba(w, b, x)) + (1 - y) * math.log(1 - predict_proba(w, b, x))
                for x, y in data) / len(data)

def train(data, lr=0.5, epochs=300, l2=0.0):
    w = [0.0, 0.0]
    b = 0.0
    return w, b

w, b = train(data)
print([round(v, 3) for v in w], round(b, 3), round(log_loss(w, b, data), 4))
`,
            solution: `import math

data = [((0.5, 1.0), 0), ((1.0, 1.5), 0), ((1.5, 0.5), 0),
        ((2.5, 2.0), 1), ((3.0, 3.5), 1), ((3.5, 2.5), 1)]

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

def predict_proba(w, b, x):
    return sigmoid(w[0] * x[0] + w[1] * x[1] + b)

def log_loss(w, b, data):
    return -sum(y * math.log(predict_proba(w, b, x)) + (1 - y) * math.log(1 - predict_proba(w, b, x))
                for x, y in data) / len(data)

def train(data, lr=0.5, epochs=300, l2=0.0):
    w = [0.0, 0.0]
    b = 0.0
    n = len(data)
    for _ in range(epochs):
        gw = [0.0, 0.0]
        gb = 0.0
        for x, y in data:
            err = predict_proba(w, b, x) - y
            gw[0] += err * x[0] / n
            gw[1] += err * x[1] / n
            gb += err / n
        w = [w[0] - lr * (gw[0] + l2 * w[0]), w[1] - lr * (gw[1] + l2 * w[1])]
        b -= lr * gb
    return w, b

w, b = train(data)
print([round(v, 3) for v in w], round(b, 3), round(log_loss(w, b, data), 4))
`,
            tests: [
              { name: "loss falls well below the untrained 0.693", check: "log_loss(*train(data), data) < 0.1" },
              { name: "all six training points classified correctly", check: "(lambda wb: all((predict_proba(wb[0], wb[1], x) >= 0.5) == bool(y) for x, y in data))(train(data))" },
              { name: "weights match the reference run", check: "(lambda wb: abs(wb[0][0] - 2.4978) < 1e-3 and abs(wb[0][1] - 1.2980) < 1e-3 and abs(wb[1] + 6.6577) < 1e-3)(train(data))" },
              { name: "an L2 penalty shrinks the weights", check: "(lambda a, c: abs(c[0][0]) + abs(c[0][1]) < abs(a[0][0]) + abs(a[0][1]))(train(data), train(data, l2=1.0))" },
              { name: "penalised model still classifies the training points", check: "(lambda wb: all((predict_proba(wb[0], wb[1], x) >= 0.5) == bool(y) for x, y in data))(train(data, l2=1.0))" },
            ],
            hints: [
              "Accumulate the gradients over all examples first, then update w and b once per epoch.",
              "The penalty term l2 * w[j] is added to the weight gradients only, never to the bias.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A LogisticRegression with C=100 scores 0.99 on training data and 0.81 on validation data. Which change most directly targets the problem?",
              options: [
                "Raise C to 1000",
                "Lower C to around 1 (alpha = 1)",
                "Remove the feature scaling step",
                "Train for more iterations with max_iter set to 10000",
              ],
              answer: 1,
              feedback: [
                "Larger C weakens the penalty further, which usually widens the gap.",
                "Correct. The gap suggests overfitting; smaller C means stronger regularisation. Confirm with cross-validation rather than one split.",
                "Without scaling, the penalty acts unevenly on features; it does not address overfitting.",
                "More iterations helps convergence, not overfitting.",
              ],
              explain: "C is the inverse of the penalty strength, so reducing C regularises more. C is deprecated in LogisticRegression from scikit-learn 1.10: there, C=100 is written alpha=0.01, and the fix is to raise alpha towards 1.",
            },
            {
              type: "multi",
              prompt: "You fit Lasso with a well-chosen alpha on standardised features. Which statements are justified? Select all that apply.",
              options: [
                "Some coefficients may be exactly zero",
                "Features with zero coefficients have no causal effect on the target",
                "Training error is usually a little higher than with plain least squares",
                "Among two highly correlated features, lasso may keep one and drop the other",
                "Scaling no longer matters once lasso is used",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Correct: the L1 penalty sets many coefficients to exactly zero.",
                "Lasso selects for prediction, not causation; a dropped feature can still matter causally.",
                "Correct: the penalty trades training fit for better generalisation.",
                "Correct: with correlated features the choice between them is close to arbitrary.",
                "Scaling matters more with a penalty, because the penalty depends on coefficient size.",
              ],
              explain: "L1 regularisation shrinks and selects coefficients for predictive accuracy. It raises training error slightly and says nothing about causes.",
            },
          ],
          takeaways: [
            "Regularisation trades a little training fit for better test performance; ridge shrinks, lasso shrinks and selects.",
            "Choose alpha by cross-validation. Where you meet C, in SVC or older LogisticRegression code, remember it is the inverse of the penalty strength.",
            "Scale features before penalised models, and do not read lasso's selections as causes.",
          ],
          resources: [
            { title: "Linear models (scikit-learn)", url: "https://scikit-learn.org/stable/modules/linear_model.html", note: "Ridge, Lasso, ElasticNet and LogisticRegression" },
            { title: "Diabetes dataset (scikit-learn)", url: "https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_diabetes.html", note: "The bundled regression dataset used here" },
          ],
        },
        {
          id: "trees-and-ensembles",
          title: "Trees and ensembles",
          objectives: [
            "Explain how a decision tree chooses splits using impurity",
            "Contrast the variance of a single deep tree with a random forest",
            "Describe what gradient boosting adds and when to prefer it",
          ],
          body: `Decision trees and their ensembles are the workhorses of tabular machine learning. They work with numeric and encoded categorical features side by side, need no scaling, capture interactions on their own, and gradient-boosted trees win many tabular benchmarks. They also overfit eagerly if left alone.

## How a tree grows

A **decision tree** splits the data with yes/no questions such as "radius ≤ 14.5?". At each node it tries candidate thresholds on every feature and picks the one that makes the two children as **pure** as possible. A common purity measure for classification is **Gini impurity**:

> Gini = 1 − Σ pₖ²

where pₖ is the share of class *k* in the node. A pure node has Gini 0; a 50/50 node has Gini 0.5. The quality of a split is the *weighted* average impurity of the children, weighted by how many rows go each way. The tree takes the best split, then repeats inside each child, until it runs out of data or hits a limit such as \`max_depth\` or \`min_samples_leaf\`.

An unconstrained tree keeps splitting until every leaf is pure. On real data that means memorising noise: one leaf per awkward training example.

## Averaging away variance

A single deep tree has **high variance**: small changes in the training data produce very different trees. Ensembles reduce this:

- **Random forests** train many deep trees, each on a bootstrap sample of the rows, considering a random subset of features at each split. Averaging their votes cancels much of the individual trees' noise.
- **Gradient boosting** trains shallow trees in sequence, each one fitted to the errors of the ensemble so far, with a small learning rate. \`HistGradientBoostingClassifier\` bins features first, which makes it fast on large tables and lets it handle missing values natively.

The run below compares them on the breast cancer data.

\`\`\`python
# Demonstrated (Python 3.13, scikit-learn 1.10)
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)
models = {
    "tree, no depth limit": DecisionTreeClassifier(random_state=0),
    "tree, max_depth=3": DecisionTreeClassifier(max_depth=3, random_state=0),
    "random forest": RandomForestClassifier(n_estimators=300, random_state=0),
    "gradient boosting": HistGradientBoostingClassifier(random_state=0),
}
for name, m in models.items():
    m.fit(X_tr, y_tr)
    print(f"{name:22s} train {m.score(X_tr, y_tr):.3f}  test {m.score(X_te, y_te):.3f}")
\`\`\`

\`\`\`text
tree, no depth limit   train 1.000  test 0.906
tree, max_depth=3      train 0.980  test 0.901
random forest          train 1.000  test 0.953
gradient boosting      train 1.000  test 0.942
\`\`\`

Several lessons sit in these four lines.

- The unlimited tree is perfect on training data and drops to 0.906 on test data: it memorised.
- Limiting depth to 3 did not help here (0.901). Constraining a single tree reduces variance but adds bias; on this split the two roughly cancel.
- The random forest also scores 1.000 on training data, yet reaches 0.953 on test. A misconception to drop: **a training score of 1.0 does not by itself mean harmful overfitting.** Forests fit their training data closely by design; what matters is held-out performance.
- One split of 171 test rows cannot rank the forest above boosting with confidence. Module 4 shows how to compare models with repeated cross-validation instead.

## Choosing and tuning

- Start with a random forest. Its defaults are robust, and it rarely needs much tuning beyond the number of trees and \`min_samples_leaf\`.
- Try histogram gradient boosting when you have more data or need the last few points. Tune the learning rate, number of iterations (with early stopping), \`max_leaf_nodes\` and L2 regularisation.
- Keep a regularised linear model as a reference. If an ensemble barely beats it, the simpler model is easier to explain, monitor and debug.

## Feature importance, carefully

Forests report \`feature_importances_\` based on impurity decrease. These are biased towards features with many possible split points and are computed on training data. **Permutation importance** on held-out data (\`sklearn.inspection.permutation_importance\`) is more trustworthy, but it still describes the *model*, not the world: correlated features share or steal importance from each other.`,
          keyTerms: [
            { term: "Gini impurity", definition: "1 minus the sum of squared class shares in a node; 0 for a pure node." },
            { term: "Random forest", definition: "An average of many deep trees trained on bootstrap samples with random feature subsets." },
            { term: "Gradient boosting", definition: "An ensemble built by adding shallow trees one at a time, each fitted to the current errors." },
            { term: "Permutation importance", definition: "The drop in a held-out score when one feature's values are shuffled." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Find the best split by Gini impurity",
            prompt: `Write two functions.

1. \`gini(labels)\` returns 1 − Σ pₖ² for a list of class labels (0.0 for an empty list).
2. \`best_split(values, labels)\` tries every threshold halfway between consecutive distinct sorted values. Rows with \`value <= threshold\` go left, the rest right. Return \`(threshold, weighted_gini)\` for the threshold with the lowest weighted impurity, where weighted_gini = (n_left × gini(left) + n_right × gini(right)) / n. On ties, keep the smaller threshold.`,
            starter: `values = [2, 3, 10, 19, 20, 21, 30, 32]
labels = [0, 0, 0, 1, 1, 1, 0, 1]

def gini(labels):
    return 0.0

def best_split(values, labels):
    return None, 1.0

print(round(gini(labels), 3), best_split(values, labels))
`,
            solution: `values = [2, 3, 10, 19, 20, 21, 30, 32]
labels = [0, 0, 0, 1, 1, 1, 0, 1]

def gini(labels):
    n = len(labels)
    if n == 0:
        return 0.0
    return 1 - sum((labels.count(c) / n) ** 2 for c in set(labels))

def best_split(values, labels):
    distinct = sorted(set(values))
    best = (None, float("inf"))
    for low, high in zip(distinct, distinct[1:]):
        t = (low + high) / 2
        left = [l for v, l in zip(values, labels) if v <= t]
        right = [l for v, l in zip(values, labels) if v > t]
        g = (len(left) * gini(left) + len(right) * gini(right)) / len(values)
        if g < best[1] - 1e-12:
            best = (t, g)
    return best

print(round(gini(labels), 3), best_split(values, labels))
`,
            tests: [
              { name: "gini of a 50/50 node is 0.5", check: "abs(gini(labels) - 0.5) < 1e-9" },
              { name: "gini of a pure node is 0", check: "gini([1, 1, 1]) == 0" },
              { name: "best threshold is 14.5", check: "best_split(values, labels)[0] == 14.5" },
              { name: "weighted impurity at the best split is 0.2", check: "abs(best_split(values, labels)[1] - 0.2) < 1e-9" },
              { name: "perfectly separable data gives impurity 0", check: "best_split([1, 2, 8, 9], [0, 0, 1, 1]) == (5.0, 0.0)" },
            ],
            hints: [
              "Distinct sorted values 2, 3, 10, 19 … give candidate thresholds 2.5, 6.5, 14.5 …",
              "At 14.5 the left node is [0, 0, 0] (Gini 0) and the right node is [1, 1, 1, 0, 1] (Gini 0.32), so the weighted value is 5/8 × 0.32 = 0.2.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A random forest scores 1.000 accuracy on its training data and 0.95 under 5-fold cross-validation. A single shallow tree scores 0.93 on training and 0.91 in cross-validation.",
              prompt: "Which conclusion is best supported?",
              options: [
                "The forest is badly overfitting and should be replaced with the tree",
                "Both models are equally good: both gaps are small",
                "The forest generalises better on this evidence",
                "The cross-validation must be leaking for the forest",
              ],
              answer: 2,
              feedback: [
                "A perfect training score is normal for forests; its held-out score is higher than the tree's, which is what counts.",
                "The forest's gap is larger, but its held-out score is clearly higher.",
                "Correct. Judge models on held-out performance. A training score of 1.0 is expected for deep-tree ensembles.",
                "A large train-validation gap is not evidence of leakage; leakage shows up as held-out scores that are too good to be true.",
              ],
              explain: "Training scores alone do not identify harmful overfitting. Compare held-out scores, and use the gap as a diagnostic rather than a verdict.",
            },
            {
              type: "fill",
              prompt: "A node contains 3 rows of class A and 1 row of class B. Its Gini impurity is ____ (give a decimal).",
              accept: ["0.375", ".375"],
              explain: "1 − (0.75² + 0.25²) = 1 − (0.5625 + 0.0625) = 0.375.",
            },
          ],
          takeaways: [
            "Trees split to maximise purity and will memorise noise unless constrained.",
            "Random forests average away variance; gradient boosting adds shallow trees that correct earlier errors.",
            "Judge models on held-out scores; a training score of 1.0 is normal for forests.",
          ],
          resources: [
            { title: "Ensembles: gradient boosting, random forests (scikit-learn)", url: "https://scikit-learn.org/stable/modules/ensemble.html", note: "RandomForest and HistGradientBoosting estimators" },
            { title: "Permutation feature importance (scikit-learn)", url: "https://scikit-learn.org/stable/modules/permutation_importance.html", note: "A held-out alternative to impurity-based importance" },
          ],
        },
        {
          id: "tuning-with-cross-validation",
          title: "Tuning with cross-validation, and nested CV",
          objectives: [
            "Tune pipeline hyperparameters with GridSearchCV",
            "Explain why the best cross-validated score from a search is optimistic",
            "Estimate the performance of a tuning procedure with nested cross-validation",
          ],
          body: `Hyperparameters, such as \`alpha\`, \`C\`, tree depth or learning rate, are chosen by you rather than learned from the training loss. You choose them by trying values and keeping the best. The moment you *keep the best*, the score that made it best stops being an honest estimate.

## Cross-validated search

**k-fold cross-validation** splits the training data into *k* folds, trains on *k − 1* of them and validates on the remaining one, rotating so that each fold is validated once. The mean of the *k* scores estimates performance with less luck than a single split.

\`GridSearchCV\` runs this for every combination in a parameter grid and refits the best combination on all the training data. With a pipeline, parameter names use double underscores: \`svc__C\` is the \`C\` of the step named \`svc\`. Because the whole pipeline is refitted per fold, preprocessing stays leakage-safe. \`RandomizedSearchCV\` samples combinations instead of trying them all, which is usually more efficient when there are several hyperparameters.

## The winner's curse

Suppose you try 20 combinations whose true performance is identical. Their cross-validated scores still differ by luck, and the maximum of 20 noisy numbers is higher than their common true value. Reporting \`best_score_\` as your expected performance repeats the selection-on-noise mistake from Module 1, in a milder form. The more combinations you try and the smaller the dataset, the larger the optimism can be.

**Nested cross-validation** measures the whole procedure instead. An *outer* loop splits the data into folds. For each outer split, an *inner* \`GridSearchCV\` tunes on the outer training part only, and the tuned model is scored on the outer test fold, which the search never saw. The mean of the outer scores estimates "how well does *tune-then-train* perform on new data?".

Here is one small, noisy synthetic dataset: 100 rows, 50 features, 5 informative, 10% of labels flipped, and a 20-combination SVM grid. A support vector machine (\`SVC\`) separates classes with the widest margin it can. With its default RBF kernel the boundary can curve. \`C\` is the inverse of regularisation strength. \`gamma\` sets how far each training point's influence reaches: a larger \`gamma\` means a shorter reach and a more wiggly boundary.

\`\`\`python
# Demonstrated (Python 3.13, scikit-learn 1.10)
from sklearn.datasets import make_classification
from sklearn.model_selection import GridSearchCV, StratifiedKFold, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

X, y = make_classification(n_samples=100, n_features=50, n_informative=5, flip_y=0.1, random_state=0)
grid = {"svc__C": [0.01, 0.1, 1, 10, 100], "svc__gamma": [0.001, 0.01, 0.1, 1]}
pipe = make_pipeline(StandardScaler(), SVC())
inner = StratifiedKFold(5, shuffle=True, random_state=0)
outer = StratifiedKFold(5, shuffle=True, random_state=1)

search = GridSearchCV(pipe, grid, cv=inner).fit(X, y)
print(f"best inner CV score (used to choose): {search.best_score_:.3f}")
nested = cross_val_score(GridSearchCV(pipe, grid, cv=inner), X, y, cv=outer)
print(f"nested CV estimate (honest)       : {nested.mean():.3f}")
\`\`\`

\`\`\`text
best inner CV score (used to choose): 0.780
nested CV estimate (honest)       : 0.660
\`\`\`

On this dataset the score used to pick the winner says 0.780, and the nested estimate says 0.660. Treat that gap as what *this* example shows, not as a typical size. The optimism depends on the dataset size, the noise and how many combinations you try. With larger datasets or small grids it can be close to zero, and with a different random split a single run can even show the nested estimate slightly higher. The reliable lesson is about direction and principle: the score you selected on is biased upwards, and only data that played no part in the selection gives an unbiased estimate.

## Practical recipe

1. Hold out a final test set at the start, split by group or time if needed.
2. On the rest, tune with \`GridSearchCV\` or \`RandomizedSearchCV\` around a pipeline.
3. If you need an honest estimate before touching the test set (for example to compare whole modelling approaches), use nested CV.
4. Evaluate the single chosen model on the test set **once**, and report that number.
5. Never go back and re-tune after seeing the test score. If you do, the test set has become a validation set.

## Cost of the search

Nested CV with 5 outer folds, 5 inner folds and 20 combinations fits 505 models: 500 in the searches, plus one refit of the winner in each outer fold. On small tabular data that takes seconds; on large data it can take hours. Random search, coarser grids, and successive-halving searches (\`HalvingGridSearchCV\`, still marked experimental in scikit-learn) reduce the cost. A laptop is enough for everything in this course.`,
          keyTerms: [
            { term: "Hyperparameter", definition: "A setting chosen before training, such as C or max_depth, rather than learned from the training loss." },
            { term: "k-fold cross-validation", definition: "Rotating through k folds, training on k − 1 and validating on the remaining one, then averaging." },
            { term: "Winner's curse", definition: "The upward bias in the best of several noisy scores." },
            { term: "Nested cross-validation", definition: "An outer CV loop that scores a tuning procedure run by an inner CV loop on each outer training set." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "k-fold indices from scratch",
            prompt: `Write \`kfold_indices(n, k)\` that returns a list of \`k\` pairs \`(train_idx, test_idx)\` for rows \`0 … n−1\`, without shuffling.

The test folds are consecutive blocks. The first \`n % k\` folds get one extra row, so fold sizes differ by at most one (this matches scikit-learn's \`KFold\`). Each \`train_idx\` is every index not in that fold, in increasing order.`,
            starter: `def kfold_indices(n, k):
    folds = []
    return folds

for train_idx, test_idx in kfold_indices(10, 3):
    print(test_idx)
`,
            solution: `def kfold_indices(n, k):
    sizes = [n // k + (1 if i < n % k else 0) for i in range(k)]
    folds = []
    start = 0
    for size in sizes:
        test_idx = list(range(start, start + size))
        train_idx = [i for i in range(n) if i < start or i >= start + size]
        folds.append((train_idx, test_idx))
        start += size
    return folds

for train_idx, test_idx in kfold_indices(10, 3):
    print(test_idx)
`,
            tests: [
              { name: "three folds for n=10, k=3", check: "len(kfold_indices(10, 3)) == 3" },
              { name: "fold sizes 4, 3, 3", check: "[len(t) for _, t in kfold_indices(10, 3)] == [4, 3, 3]" },
              { name: "first test fold is 0-3", check: "kfold_indices(10, 3)[0][1] == [0, 1, 2, 3]" },
              { name: "test folds cover every row exactly once", check: "sorted(i for _, t in kfold_indices(17, 5) for i in t) == list(range(17))" },
              { name: "train and test never overlap", check: "all(not set(a) & set(b) and len(a) + len(b) == 17 for a, b in kfold_indices(17, 5))" },
            ],
            hints: [
              "n // k is the base fold size; n % k folds get one more.",
              "Keep a running start position and slice out each block.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "After a 200-combination GridSearchCV on 300 rows, best_score_ is 0.91. What should you report as expected performance on new data?",
              options: [
                "0.91, the best cross-validated score",
                "A nested CV or untouched test-set estimate",
                "The training accuracy of the refitted model",
                "The mean of all 200 combinations' cross-validated scores",
              ],
              answer: 1,
              feedback: [
                "best_score_ was used to choose the winner, so it is biased upwards; with 200 tries on 300 rows the bias can be noticeable.",
                "Correct. Only data that played no part in choosing the model gives an unbiased estimate.",
                "Training accuracy is the most optimistic number available.",
                "That averages good and bad settings; it estimates no single model you would deploy.",
              ],
              explain: "Selecting the maximum of many noisy scores inflates it. Estimate the chosen procedure on data it never saw.",
            },
            {
              type: "code",
              prompt: "The pipeline's last step is named \"clf\". Complete the grid so GridSearchCV tunes the classifier's C.",
              language: "python",
              code: `grid = {"____": [0.01, 0.1, 1, 10]}
search = GridSearchCV(pipe, grid, cv=5)`,
              accept: ["clf__C"],
              explain: "Pipeline parameters are named <step>__<parameter>, so the classifier's C is clf__C. That fits a classifier such as SVC. For LogisticRegression in scikit-learn 1.10 and later, tune clf__alpha instead.",
            },
          ],
          takeaways: [
            "Tune hyperparameters with cross-validated search around a pipeline.",
            "The best score from a search is biased upwards; how much depends on data size, noise and grid size.",
            "Nested CV or a once-only test set gives an honest estimate of the tuned procedure.",
          ],
          resources: [
            { title: "Tuning the hyper-parameters of an estimator (scikit-learn)", url: "https://scikit-learn.org/stable/modules/grid_search.html", note: "GridSearchCV, RandomizedSearchCV and successive halving" },
            { title: "Nested versus non-nested cross-validation (scikit-learn example)", url: "https://scikit-learn.org/stable/auto_examples/model_selection/plot_nested_cross_validation_iris.html", note: "Official example comparing the two estimates" },
          ],
        },
        {
          id: "imbalanced-data-thresholds",
          title: "Imbalanced data and decision thresholds",
          objectives: [
            "Explain why accuracy and the default 0.5 threshold mislead on imbalanced data",
            "Trace the precision-recall trade-off across thresholds",
            "Choose a threshold that minimises expected cost",
          ],
          body: `Many problems worth solving are imbalanced: fraud, equipment failure, rare disease, churn in a loyal customer base. [Introduction to AI](#/course/intro-to-ai) showed why accuracy and base rates matter there. This lesson is about what to *do*: separate the score a model produces from the decision you make with it.

## Scores and thresholds are different things

A classifier such as logistic regression produces a **score**, often a probability. \`predict\` turns it into a label by comparing it with a **decision threshold**, which is 0.5 by default. Nothing about your problem chose 0.5. It is only the cost-neutral choice for a model that is well calibrated, when both errors cost the same.

On imbalanced data, a model may rarely give any case a probability above 0.5, even when its ranking is useful. The threshold is where your error costs enter.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import precision_score, recall_score
from sklearn.model_selection import train_test_split

X, y = make_classification(n_samples=6000, n_features=10, n_informative=4, weights=[0.95], random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.5, stratify=y, random_state=0)
print(f"positives in test: {y_te.mean():.3f}; always-negative accuracy: {1 - y_te.mean():.3f}")
proba = LogisticRegression(max_iter=1000).fit(X_tr, y_tr).predict_proba(X_te)[:, 1]
for t in [0.5, 0.3, 0.2, 0.1, 0.05]:
    pred = (proba >= t).astype(int)
    print(f"threshold {t:.2f}: flagged {pred.sum():4d}  precision {precision_score(y_te, pred):.3f}  "
          f"recall {recall_score(y_te, pred):.3f}")
\`\`\`

\`\`\`text
positives in test: 0.055; always-negative accuracy: 0.945
threshold 0.50: flagged   17  precision 0.824  recall 0.085
threshold 0.30: flagged   59  precision 0.559  recall 0.201
threshold 0.20: flagged  109  precision 0.431  recall 0.287
threshold 0.10: flagged  388  precision 0.183  recall 0.433
threshold 0.05: flagged  904  precision 0.104  recall 0.573
\`\`\`

At the default threshold, the model flags only 17 cases and finds 8.5% of positives. Lowering the threshold to 0.05 finds 57.3% of positives but flags 904 cases, of which about one in ten is real. No row of this table is "correct". Which one you want depends on what a missed positive costs, what a false alarm costs, and how many cases someone can review.

## Choosing a threshold from costs

Using the expected-cost formula from Module 1, the best threshold is the one with the lowest total cost on **validation** data:

1. Get predicted scores for validation rows. Out-of-fold predictions work well: \`cross_val_predict(pipe, X_train, y_train, cv=5, method="predict_proba")[:, 1]\` gives each training row a score from a model that did not see it. (It needs plain k-fold, where each row is validated exactly once, not repeated k-fold.)
2. For each candidate threshold, count false positives and false negatives.
3. Compute cost = cost_fp × FP + cost_fn × FN.
4. Pick the threshold with the lowest cost, then confirm it on the test set once.

If capacity is the constraint ("we can review 100 cases a day"), choose the threshold that flags about 100 cases and report the precision and recall you get there. scikit-learn's \`TunedThresholdClassifierCV\` automates choosing a threshold by cross-validation for a chosen metric.

## Reweighting and resampling

Two other tools are common:

- **Class weights** (\`class_weight="balanced"\`) make errors on the rare class count more in the training loss. This shifts the scores so that a 0.5 threshold flags more positives. It often changes the *ranking* very little, and it distorts the probabilities, which matters if you need calibrated outputs (Module 4).
- **Resampling** duplicates rare cases or drops common ones. It must happen *inside* the training folds only. Oversampling before splitting puts copies of the same case on both sides of the split, which is leakage.

A misconception worth correcting: "imbalanced data must be balanced before training". Often the most effective step is none of these, but simply choosing the threshold deliberately and judging the model with metrics that respect the imbalance, such as precision and recall at the operating point, or PR-AUC.

## Report the operating point

Whatever you choose, report it: the threshold, the expected number of flags per period, precision and recall at that threshold, and the cost assumptions behind it. A model with no stated threshold has not been evaluated for the decision it supports.`,
          keyTerms: [
            { term: "Decision threshold", definition: "The score above which a case is labelled positive; 0.5 by default in predict." },
            { term: "Operating point", definition: "The chosen threshold together with its precision, recall and volume of flags." },
            { term: "Class weight", definition: "A multiplier on each class's contribution to the training loss." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Choose the threshold with the lowest expected cost",
            prompt: `Write \`best_threshold(scores, labels, thresholds, cost_fp, cost_fn)\`. A case is predicted positive when \`score >= threshold\`. For each threshold compute the expected cost (false positives × \`cost_fp\` + false negatives × \`cost_fn\`) and return the threshold with the lowest cost. If several tie, return the **highest** of them (fewer flags for the same cost).`,
            starter: `scores = [0.05, 0.10, 0.20, 0.30, 0.35, 0.50, 0.60, 0.80, 0.90, 0.95]
labels = [0, 0, 0, 1, 0, 0, 1, 0, 1, 1]
thresholds = [0.1, 0.25, 0.4, 0.55, 0.7, 0.85]

def best_threshold(scores, labels, thresholds, cost_fp, cost_fn):
    return 0.5

print(best_threshold(scores, labels, thresholds, 1, 10))
print(best_threshold(scores, labels, thresholds, 5, 1))
`,
            solution: `scores = [0.05, 0.10, 0.20, 0.30, 0.35, 0.50, 0.60, 0.80, 0.90, 0.95]
labels = [0, 0, 0, 1, 0, 0, 1, 0, 1, 1]
thresholds = [0.1, 0.25, 0.4, 0.55, 0.7, 0.85]

def cost_at(scores, labels, t, cost_fp, cost_fn):
    total = 0
    for s, y in zip(scores, labels):
        pred = 1 if s >= t else 0
        if pred == 1 and y == 0:
            total += cost_fp
        elif pred == 0 and y == 1:
            total += cost_fn
    return total

def best_threshold(scores, labels, thresholds, cost_fp, cost_fn):
    best_t, best_cost = None, None
    for t in sorted(thresholds):
        c = cost_at(scores, labels, t, cost_fp, cost_fn)
        if best_cost is None or c <= best_cost:
            best_t, best_cost = t, c
    return best_t

print(best_threshold(scores, labels, thresholds, 1, 10))
print(best_threshold(scores, labels, thresholds, 5, 1))
`,
            tests: [
              { name: "expensive misses favour a low threshold", check: "best_threshold(scores, labels, thresholds, 1, 10) == 0.25" },
              { name: "expensive false alarms favour a high threshold", check: "best_threshold(scores, labels, thresholds, 5, 1) == 0.85" },
              { name: "ties go to the higher threshold", check: "best_threshold(scores, labels, thresholds, 1, 1) == 0.85" },
              { name: "works with a single candidate", check: "best_threshold(scores, labels, [0.5], 1, 1) == 0.5" },
            ],
            hints: [
              "Loop over thresholds in increasing order and use <= when comparing costs, so later (higher) ties win.",
              "At threshold 0.25 with costs (1, 10) there are three false positives and no false negatives, so the cost is 3.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A maintenance team can inspect 40 machines a week out of 2,000. A failure model outputs a probability for each machine every Monday.",
              prompt: "How should the decision threshold be chosen?",
              options: [
                "Keep the default threshold of 0.5 for every week",
                "Use the score that flags about 40 machines per week, and report precision and recall there",
                "Use class_weight=\"balanced\" and then keep 0.5 as the threshold",
                "Oversample failures before splitting, then use 0.5",
              ],
              answer: 1,
              feedback: [
                "0.5 has no connection to the team's capacity; it might flag 3 or 300 machines.",
                "Correct. Capacity is the binding constraint, so the operating point is the top 40 by score; report what that achieves.",
                "Reweighting shifts scores but still does not tie the number of flags to capacity.",
                "Oversampling before splitting leaks duplicates into the test data, and still ignores capacity.",
              ],
              explain: "When action capacity is fixed, choose the threshold that matches it, and evaluate precision and recall at that operating point.",
            },
            {
              type: "fill",
              prompt: "A threshold flags 200 cases, of which 50 are true positives, and there are 125 positives in total. Recall at this threshold is ____ (give a decimal).",
              accept: ["0.4", "0.40", ".4"],
              explain: "Recall = true positives / all positives = 50 / 125 = 0.4. Precision would be 50 / 200 = 0.25.",
            },
          ],
          takeaways: [
            "A model produces scores; the threshold is a separate business decision.",
            "Choose the threshold on validation data from error costs or review capacity, and report the operating point.",
            "Resample or reweight only inside training folds, and remember reweighting distorts probabilities.",
          ],
          resources: [
            { title: "Tuning the decision threshold (scikit-learn)", url: "https://scikit-learn.org/stable/modules/classification_threshold.html", note: "TunedThresholdClassifierCV and cost-sensitive thresholds" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "You increase alpha in a Ridge regression from 0.1 to 100. What usually happens?",
            options: [
              "Coefficients grow and training error falls",
              "Coefficients shrink towards zero and training error rises",
              "Most coefficients become exactly zero, just as they would with lasso",
              "Nothing changes at all unless the features are left unscaled",
            ],
            answer: 1,
            feedback: [
              "That is the effect of decreasing alpha.",
              "Correct. A stronger L2 penalty shrinks coefficients; training fit gets worse, and test fit may improve or worsen.",
              "Ridge shrinks but rarely produces exact zeros; that is lasso's L1 behaviour.",
              "The penalty acts whether or not features are scaled; scaling only changes how evenly it acts.",
            ],
            explain: "Larger alpha means a stronger penalty: smaller coefficients, more bias, less variance.",
          },
          {
            type: "scenario",
            scenario: "An analyst tries 500 hyperparameter combinations on 150 rows and reports the best cross-validated accuracy, 0.88, as the model's expected accuracy in production.",
            prompt: "What is the main flaw?",
            options: [
              "150 rows are too few for any form of cross-validation to give a usable answer",
              "The 0.88 is the maximum of many noisy estimates and is biased upwards",
              "Accuracy cannot be cross-validated at all; only log loss and ROC-AUC can be",
              "Grid search systematically underestimates performance on small datasets",
            ],
            answer: 1,
            feedback: [
              "Cross-validation is especially useful on small data; the problem is what was reported.",
              "Correct. Selecting the best of 500 scores on small data inflates it; nested CV or a held-out test set is needed.",
              "Accuracy is a standard cross-validation metric.",
              "The bias goes the other way: the selected score is optimistic.",
            ],
            explain: "The best of many noisy scores is optimistic. Use nested CV or a once-only test set to estimate the tuned procedure.",
          },
          {
            type: "multi",
            prompt: "A fraud dataset has 0.5% positives. Which practices are sound? Select all that apply.",
            options: [
              "Headline accuracy at the default threshold",
              "Choose the threshold on validation data using error costs",
              "Oversample fraud cases on the full dataset before the train/test split",
              "Report precision and recall at the chosen operating point",
              "Pick the threshold that maximises accuracy on the test set",
            ],
            answers: [1, 3],
            feedback: [
              "Always predicting \"not fraud\" scores 0.995 accuracy, so accuracy hides everything that matters here.",
              "Correct: the threshold should reflect what each error costs, chosen on validation data.",
              "Copies of the same fraud case would land on both sides of the split.",
              "Correct: the operating point is what the business experiences.",
              "Choosing anything on the test set turns it into a validation set and biases the estimate.",
            ],
            explain: "With rare positives, choose thresholds on validation data from costs, report precision and recall at the operating point, and keep resampling inside training folds.",
          },
          {
            type: "debug",
            prompt: "This evaluation of an imbalanced classifier is leaky. Click the line that causes the leak.",
            language: "python",
            code: `X_tr, X_te, y_tr, y_te = train_test_split(X, y, stratify=y, random_state=0)
minority = X[y == 1]
extra = resample(minority, n_samples=900, random_state=0)
X_tr = np.vstack([X_tr, extra])
y_tr = np.concatenate([y_tr, np.ones(900)])
model.fit(X_tr, y_tr)
print(recall_score(y_te, model.predict(X_te)))`,
            answerLine: 2,
            fix: "minority = X_tr[y_tr == 1]",
            explain: "The minority rows are taken from the full dataset, so copies of test-set positives are added to the training data and the model is tested on cases it has memorised. Resample only from the training part.",
          },
          {
            type: "short",
            prompt: "A random forest scores 1.000 on training data. Your manager concludes it is overfitting and must be replaced. Explain what evidence you would look at before agreeing.",
            modelAnswer: "A perfect training score is normal for random forests, because each deep tree fits its bootstrap sample closely. Overfitting is judged by held-out performance: compare cross-validated or test scores with simpler models such as a regularised linear model or a constrained forest, look at the validation curve for min_samples_leaf or max_depth, and check the spread of the scores across folds. Replace it only if a simpler or more constrained model does as well or better on held-out data.",
            keyPoints: [
              "Training score alone does not show harmful overfitting for forests",
              "Compare held-out (cross-validated or test) scores with simpler or constrained models",
              "Look at validation curves or fold-to-fold spread before deciding",
            ],
          },
          {
            type: "single",
            prompt: "In a pipeline whose final step is named \"model\", an SVC is tuned over C = [0.01, 0.1, 1, 10]. The search picks C = 10, the largest value tried. What should you do next?",
            options: [
              "Accept 10 as the best possible value and move straight on to the test set",
              "Extend the grid above 10 and search again on the training data",
              "Pick C on the test set instead",
              "Switch to C = 0.01 for safety",
            ],
            answer: 1,
            feedback: [
              "A winner at the edge of the grid suggests the best value may lie beyond it.",
              "Correct. When the best value is at the boundary, widen the grid in that direction, still using only training data.",
              "Tuning on the test set would bias its estimate.",
              "There is no evidence for the opposite end of the grid.",
            ],
            explain: "A best value at the edge of the search range means the range was too narrow. Extend it and search again.",
          },
        ],
      },
    },
    {
      id: "evaluation-and-overfitting",
      title: "Evaluation and overfitting",
      summary: "Measure regression and classification models with the right metrics, check calibration, diagnose overfitting with learning curves, and report the uncertainty in every score.",
      lessons: [
        {
          id: "regression-metrics",
          title: "Regression metrics: MAE, RMSE and R²",
          objectives: [
            "Calculate MAE, RMSE and R² and explain what each rewards",
            "Interpret R² relative to the mean-prediction baseline, including negative values",
            "Choose a regression metric that matches the cost of errors",
          ],
          body: `Classification metrics got most of the attention in [Introduction to AI](#/course/intro-to-ai). Many real problems predict a number instead: demand, delivery time, price, disease progression. Regression metrics look simple, but each one encodes a view about which errors matter.

## Three standard metrics

For true values *y* and predictions *ŷ*, with error *e = y − ŷ*:

- **Mean absolute error (MAE)**: the mean of |e|. It is in the target's units and treats every unit of error equally. A prediction that is 10 off counts ten times as much as one that is 1 off.
- **Root mean squared error (RMSE)**: the square root of the mean of e². Squaring makes large errors count disproportionately: one error of 10 contributes as much to the mean square as 100 errors of 1. RMSE is always at least as large as MAE, and the gap between them tells you how uneven the errors are.
- **Coefficient of determination (R²)**: 1 − (sum of e²) / (sum of (y − ȳ)²). It compares the model's squared error with that of always predicting the mean ȳ. R² = 1 is perfect; R² = 0 means no better than the mean.

A common misconception is that R² is a percentage that cannot go below zero. On new data it can be negative: a model that is worse than predicting the mean has R² below 0. Also, when the mean comes from the *training* set and is applied to the *test* set, even the mean-predicting baseline lands at or just below zero.

## A worked example

The diabetes dataset's target is a measure of disease progression one year after baseline.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import load_diabetes
from sklearn.dummy import DummyRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score, root_mean_squared_error
from sklearn.model_selection import train_test_split

X, y = load_diabetes(return_X_y=True)   # target: disease progression score one year later
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=0)
print(f"target range {y.min():.0f} to {y.max():.0f}, test std {y_te.std():.1f}")
for name, reg in [("predict the mean", DummyRegressor()), ("linear regression", LinearRegression())]:
    pred = reg.fit(X_tr, y_tr).predict(X_te)
    print(f"{name:18s} MAE {mean_absolute_error(y_te, pred):5.1f}  "
          f"RMSE {root_mean_squared_error(y_te, pred):5.1f}  R2 {r2_score(y_te, pred):6.3f}")
\`\`\`

\`\`\`text
target range 25 to 346, test std 71.4
predict the mean   MAE  59.5  RMSE  71.4  R2 -0.000
linear regression  MAE  44.6  RMSE  55.7  R2  0.393
\`\`\`

Several things to read here:

- The baseline's RMSE (71.4) matches the test standard deviation almost exactly, as expected: predicting a constant leaves all the spread unexplained. Its R² prints as −0.000: the training mean is very slightly worse on the test set than the test set's own mean would be.
- Linear regression cuts MAE from 59.5 to 44.6. That is the number a clinician could understand: "typically about 45 points off on a scale from 25 to 346".
- R² of 0.393 means the model explains a bit under 40% of the variance. Whether that is useful depends entirely on the decision, which is why you report it next to MAE in the target's units.

## Choosing a metric

Match the metric to the cost:

- If being 20 off is twice as bad as being 10 off, **MAE** fits. It is also the loss whose optimum is the *median*, so it is robust to outliers in the target.
- If large errors are disproportionately harmful (running out of stock on a busy day, underestimating a flood level), **RMSE** fits. Its optimum is the *mean*.
- If errors matter relative to size, such as being 10 off on 20 versus on 2,000, use a relative measure such as mean absolute percentage error. Beware: it explodes when true values are near zero and rewards under-prediction.
- If over- and under-prediction cost different amounts, use an asymmetric loss such as the **pinball (quantile) loss**, or predict a quantile rather than the mean.

## Look beyond one number

A single metric averages over everything. Before trusting a regression model:

1. Plot predictions against true values, and residuals against predictions. A funnel shape means errors grow with the target.
2. Compute MAE separately for meaningful segments: small and large values, regions, time periods. A good average can hide a segment where the model is useless.
3. Compare against the baseline and against the simplest sensible model, as above.

Regression models are also easy to overfit with too many features. The learning and validation curves in this module apply to them in exactly the same way.`,
          keyTerms: [
            { term: "MAE", definition: "Mean absolute error: the average size of the errors, in the target's units." },
            { term: "RMSE", definition: "Root mean squared error: like MAE but weighting large errors more heavily." },
            { term: "R²", definition: "1 minus the model's squared error divided by that of predicting the mean; can be negative on new data." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "MAE, RMSE and R² by hand",
            prompt: `Write \`regression_metrics(y_true, y_pred)\` returning a dict with keys \`"mae"\`, \`"rmse"\` and \`"r2"\`. For R², use the mean of \`y_true\` as the baseline. If every true value is identical, return \`0.0\` for R².`,
            starter: `import math

y_true = [3.0, 5.0, 2.0, 8.0, 10.0]
y_pred = [2.5, 5.0, 4.0, 7.0, 6.0]

def regression_metrics(y_true, y_pred):
    return {"mae": 0.0, "rmse": 0.0, "r2": 0.0}

print(regression_metrics(y_true, y_pred))
`,
            solution: `import math

y_true = [3.0, 5.0, 2.0, 8.0, 10.0]
y_pred = [2.5, 5.0, 4.0, 7.0, 6.0]

def regression_metrics(y_true, y_pred):
    n = len(y_true)
    errors = [t - p for t, p in zip(y_true, y_pred)]
    mae = sum(abs(e) for e in errors) / n
    rmse = math.sqrt(sum(e * e for e in errors) / n)
    mean = sum(y_true) / n
    total = sum((t - mean) ** 2 for t in y_true)
    r2 = 0.0 if total == 0 else 1 - sum(e * e for e in errors) / total
    return {"mae": mae, "rmse": rmse, "r2": r2}

print(regression_metrics(y_true, y_pred))
`,
            tests: [
              { name: "MAE", check: "abs(regression_metrics(y_true, y_pred)['mae'] - 1.5) < 1e-9" },
              { name: "RMSE", check: "abs(regression_metrics(y_true, y_pred)['rmse'] - math.sqrt(4.25)) < 1e-9" },
              { name: "R squared", check: "abs(regression_metrics(y_true, y_pred)['r2'] - (1 - 21.25 / 45.2)) < 1e-9" },
              { name: "predicting the mean gives R squared 0", check: "abs(regression_metrics(y_true, [5.6] * 5)['r2']) < 1e-9" },
              { name: "a bad model has negative R squared", check: "regression_metrics(y_true, [10.0, 2.0, 8.0, 3.0, 5.0])['r2'] < 0" },
            ],
            hints: [
              "The errors are 0.5, 0, −2, 1 and 4.",
              "The mean of y_true is 5.6; the total sum of squares is 45.2.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Two delivery-time models have the same MAE of 6 minutes. Model A's RMSE is 7 minutes; model B's RMSE is 15 minutes. Late deliveries over 30 minutes trigger refunds.",
              prompt: "What does the comparison suggest?",
              options: [
                "The two models are equivalent for this business",
                "Model A is overfitting and should be retrained with fewer features",
                "Model B makes occasional large errors",
                "Model B is better: a higher RMSE means it fits the data more closely",
              ],
              answer: 2,
              feedback: [
                "Equal MAE hides how errors are distributed; RMSE reveals the difference.",
                "Nothing here says anything about overfitting; both are measured on the same data.",
                "Correct. With equal MAE, a much higher RMSE means B's errors are concentrated in a few large misses, exactly the kind that trigger refunds.",
                "Lower RMSE is better; a higher one means larger squared errors.",
              ],
              explain: "RMSE weights large errors heavily. A big gap between RMSE and MAE signals a few large errors, which matter when big misses are costly.",
            },
            {
              type: "fill",
              prompt: "A model's test-set squared error is larger than that of always predicting the mean. Its R² on that test set is ____ than zero.",
              accept: ["less", "lower", "smaller"],
              explain: "R² = 1 − SSE_model / SSE_mean. If SSE_model exceeds SSE_mean, the ratio is above 1 and R² is negative.",
            },
          ],
          takeaways: [
            "MAE treats all errors equally; RMSE punishes large errors; R² compares with predicting the mean.",
            "R² can be negative on new data, and the mean baseline sits at about zero.",
            "Pick the metric from the cost of errors, report it in the target's units, and check segments.",
          ],
          resources: [
            { title: "Regression metrics (scikit-learn)", url: "https://scikit-learn.org/stable/modules/model_evaluation.html#regression-metrics", note: "MAE, RMSE, R², pinball loss and more" },
          ],
        },
        {
          id: "roc-pr-calibration",
          title: "ROC-AUC, PR-AUC and calibration",
          objectives: [
            "Compute ROC points and ROC-AUC from scores and labels",
            "Explain why PR-AUC falls with prevalence while ROC-AUC does not",
            "Check calibration with a reliability table and the Brier score",
          ],
          body: `Precision and recall describe one threshold. Before you pick a threshold, you want to know how good the model's *scores* are across all of them. Two summaries do that, and a third question, calibration, asks whether the scores can be read as probabilities.

## The ROC curve and ROC-AUC

Sort cases by score from highest to lowest and lower the threshold one case at a time. At each step, record the **true positive rate** (recall: TP / all positives) and the **false positive rate** (FP / all negatives). Plotting TPR against FPR traces the **ROC curve** from (0, 0) to (1, 1).

The area under it, **ROC-AUC**, has a concrete meaning: the probability that a randomly chosen positive gets a higher score than a randomly chosen negative. 0.5 is random ordering; 1.0 is perfect separation. Because TPR is computed only among positives and FPR only among negatives, ROC-AUC does not depend on how common positives are.

## Precision-recall and PR-AUC

The **precision-recall curve** plots precision against recall over the same thresholds. Its summary, **PR-AUC** (usually estimated as **average precision**), answers a different question: when the model flags cases, how many are real? Precision depends on prevalence, because false positives come from the much larger negative class.

To see the difference, the run below trains one model once and then scores it on test sets with fewer and fewer positives, keeping every negative and the model fixed.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import average_precision_score, roc_auc_score
from sklearn.model_selection import train_test_split

X, y = make_classification(n_samples=20000, n_features=10, n_informative=4, random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.5, stratify=y, random_state=0)
score = LogisticRegression(max_iter=1000).fit(X_tr, y_tr).predict_proba(X_te)[:, 1]

rng = np.random.default_rng(0)
neg, pos = np.flatnonzero(y_te == 0), np.flatnonzero(y_te == 1)
for share in [0.5, 0.1, 0.01]:
    # Same model, same negatives; keep only enough positives to reach the target share
    n_pos = int(len(neg) * share / (1 - share))
    idx = np.concatenate([neg, rng.choice(pos, n_pos, replace=False)])
    print(f"positives {share:4.0%}: ROC-AUC {roc_auc_score(y_te[idx], score[idx]):.3f}  "
          f"PR-AUC {average_precision_score(y_te[idx], score[idx]):.3f}")
\`\`\`

\`\`\`text
positives  50%: ROC-AUC 0.785  PR-AUC 0.824
positives  10%: ROC-AUC 0.775  PR-AUC 0.438
positives   1%: ROC-AUC 0.768  PR-AUC 0.082
\`\`\`

ROC-AUC barely moves (0.785 to 0.768, sampling noise) while PR-AUC collapses from 0.824 to 0.082. The model's ranking is just as good; what changed is that at 1% prevalence even a small false positive *rate* means many false positives per true one. The misconception is "ROC-AUC 0.77 is decent, so the model is useful". At 1% prevalence its flags would mostly be false alarms. Report PR-AUC (and precision at your operating point) when positives are rare, and always state the prevalence it was measured at.

To draw the curves themselves, use \`RocCurveDisplay.from_predictions(y_te, score)\` and \`PrecisionRecallDisplay.from_predictions(y_te, score)\` from \`sklearn.metrics\`. Both need matplotlib installed; save the result with \`plt.savefig("roc.png")\` after \`import matplotlib.pyplot as plt\`. On the ROC plot, a better model bends further towards the top-left corner, and random ordering follows the diagonal. On the precision-recall plot, better means closer to the top right, and random ordering is a flat line at the prevalence.

## Calibration

A model is **calibrated** if, among cases given a score of 0.3, about 30% are positive. Ranking metrics ignore this; decisions based on expected cost depend on it. Some models are poorly calibrated by construction. Naive Bayes multiplies evidence as if features were independent, which pushes scores towards 0 and 1 when features are correlated.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.calibration import CalibratedClassifierCV, calibration_curve
from sklearn.datasets import make_classification
from sklearn.metrics import brier_score_loss, roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import GaussianNB

X, y = make_classification(n_samples=6000, n_features=20, n_informative=4, n_redundant=10, random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.5, random_state=0)
models = {"naive Bayes": GaussianNB(),
          "naive Bayes + isotonic": CalibratedClassifierCV(GaussianNB(), method="isotonic", cv=5)}
for name, m in models.items():
    p = m.fit(X_tr, y_tr).predict_proba(X_te)[:, 1]
    frac_pos, mean_pred = calibration_curve(y_te, p, n_bins=5, strategy="quantile")
    print(f"{name}: ROC-AUC {roc_auc_score(y_te, p):.3f}  Brier {brier_score_loss(y_te, p):.3f}")
    print("  mean predicted:", mean_pred.round(2).tolist())
    print("  actual share  :", frac_pos.round(2).tolist())
\`\`\`

\`\`\`text
naive Bayes: ROC-AUC 0.828  Brier 0.203
  mean predicted: [0.0, 0.04, 0.35, 0.9, 1.0]
  actual share  : [0.15, 0.28, 0.47, 0.68, 0.94]
naive Bayes + isotonic: ROC-AUC 0.828  Brier 0.168
  mean predicted: [0.12, 0.27, 0.45, 0.68, 0.94]
  actual share  : [0.16, 0.28, 0.48, 0.68, 0.94]
\`\`\`

Each line pair is a **reliability table**: the mean predicted probability in each fifth of the scores, and the share of positives actually found there. Raw naive Bayes says 0.04 where the truth is 0.28, and 0.9 where it is 0.68: badly overconfident. After isotonic calibration, fitted with internal cross-validation, the two rows nearly match, and the **Brier score** (mean squared error of the probabilities; lower is better) falls from 0.203 to 0.168. ROC-AUC is still 0.828 to three decimals, because calibration here changes the values of the scores far more than their order.

Isotonic calibration does not guarantee that. It fits a step function, which gives some different scores the same value, and averaging the models from the internal folds can swap a few cases. ROC-AUC can therefore move slightly. A single sigmoid (Platt) calibrator is strictly increasing, so it keeps the ranking, and ROC-AUC, exactly.

Calibrate on data the model was not trained on (CalibratedClassifierCV does this with internal folds), and recheck calibration after deployment, because shift breaks it first.`,
          keyTerms: [
            { term: "ROC-AUC", definition: "The probability that a random positive scores higher than a random negative; independent of prevalence." },
            { term: "Average precision", definition: "A summary of the precision-recall curve; falls as positives become rarer." },
            { term: "Calibration", definition: "Agreement between predicted probabilities and observed frequencies." },
            { term: "Brier score", definition: "The mean squared difference between predicted probabilities and 0/1 outcomes." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "ROC points and AUC by hand",
            prompt: `Write two functions. All scores are distinct.

1. \`roc_points(scores, labels)\` sorts cases by score, highest first, and returns a list of \`(fpr, tpr)\` tuples: start at \`(0.0, 0.0)\`, then add one point after each case is flagged, ending at \`(1.0, 1.0)\`.
2. \`auc(points)\` returns the area under those points with the trapezoid rule: for consecutive points, add \`(x2 - x1) * (y1 + y2) / 2\`.

Then check your AUC against the pairwise definition: the share of (positive, negative) pairs where the positive has the higher score.`,
            starter: `scores = [0.9, 0.8, 0.7, 0.6, 0.55, 0.5, 0.4, 0.3]
labels = [1, 1, 0, 1, 0, 1, 0, 0]

def roc_points(scores, labels):
    return [(0.0, 0.0), (1.0, 1.0)]

def auc(points):
    return 0.0

print(roc_points(scores, labels))
print(auc(roc_points(scores, labels)))
`,
            solution: `scores = [0.9, 0.8, 0.7, 0.6, 0.55, 0.5, 0.4, 0.3]
labels = [1, 1, 0, 1, 0, 1, 0, 0]

def roc_points(scores, labels):
    pos = sum(labels)
    neg = len(labels) - pos
    tp = fp = 0
    points = [(0.0, 0.0)]
    for s, y in sorted(zip(scores, labels), reverse=True):
        if y == 1:
            tp += 1
        else:
            fp += 1
        points.append((fp / neg, tp / pos))
    return points

def auc(points):
    area = 0.0
    for (x1, y1), (x2, y2) in zip(points, points[1:]):
        area += (x2 - x1) * (y1 + y2) / 2
    return area

print(roc_points(scores, labels))
print(auc(roc_points(scores, labels)))
`,
            tests: [
              { name: "nine points from (0, 0) to (1, 1)", check: "len(roc_points(scores, labels)) == 9 and roc_points(scores, labels)[0] == (0.0, 0.0) and roc_points(scores, labels)[-1] == (1.0, 1.0)" },
              { name: "after the top three cases", check: "roc_points(scores, labels)[3] == (0.25, 0.5)" },
              { name: "AUC is 13/16", check: "abs(auc(roc_points(scores, labels)) - 0.8125) < 1e-9" },
              { name: "matches the pairwise definition", check: "abs(auc(roc_points(scores, labels)) - sum(p > n for p, a in zip(scores, labels) if a == 1 for n, b in zip(scores, labels) if b == 0) / 16) < 1e-9" },
              { name: "perfect ranking gives 1", check: "abs(auc(roc_points([0.9, 0.8, 0.2, 0.1], [1, 1, 0, 0])) - 1.0) < 1e-9" },
            ],
            hints: [
              "sorted(zip(scores, labels), reverse=True) walks from the highest score down.",
              "Each positive moves the curve up by 1/4 here; each negative moves it right by 1/4.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A screening model has ROC-AUC 0.90 in a pilot where 20% of people have the condition. It will be deployed where 1% do. Which metric will drop most, with the model unchanged?",
              options: [
                "ROC-AUC",
                "Precision at the same threshold",
                "Recall at the same threshold",
                "The model's false positive rate at the same threshold",
              ],
              answer: 1,
              feedback: [
                "ROC-AUC uses rates within each class, so prevalence alone does not change it.",
                "Correct. With far more negatives per positive, the same false positive rate yields many more false positives per true positive.",
                "Recall is computed among positives only; it stays about the same if the positives look alike.",
                "The false positive rate is computed among negatives only, so prevalence does not change it.",
              ],
              explain: "Precision mixes the two classes, so it depends on prevalence. TPR, FPR and ROC-AUC do not.",
            },
            {
              type: "multi",
              prompt: "A reliability table shows: mean predicted 0.10, 0.30, 0.50, 0.70, 0.90; actual share 0.25, 0.38, 0.50, 0.62, 0.75. Which statements are correct? Select all that apply.",
              options: [
                "The model is overconfident at both ends",
                "Its ROC-AUC must be below 0.5",
                "Calibration could improve the Brier score without changing ROC-AUC",
                "The model is perfectly calibrated in the middle bin",
                "Isotonic calibration should be fitted on the test set",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Correct: low scores are too low and high scores too high compared with reality.",
                "The actual share still rises with the score, so the ranking is better than random.",
                "Correct: a strictly increasing recalibration, such as a single sigmoid calibrator, keeps the order of scores, so ROC-AUC stays the same.",
                "Correct: 0.50 predicted, 0.50 observed.",
                "Calibration is fitted on held-out training data or internal folds; the test set is only for the final evaluation.",
              ],
              explain: "Calibration is about whether probabilities match frequencies. It is separate from ranking quality and is fixed on non-test data.",
            },
          ],
          takeaways: [
            "ROC-AUC measures ranking and ignores prevalence; PR-AUC and precision fall as positives get rarer.",
            "State the prevalence with any PR-AUC or precision figure.",
            "Check calibration with a reliability table and the Brier score; calibrate on non-test data.",
          ],
          resources: [
            { title: "Probability calibration (scikit-learn)", url: "https://scikit-learn.org/stable/modules/calibration.html", note: "Calibration curves and CalibratedClassifierCV" },
            { title: "Receiver operating characteristic (Wikipedia)", url: "https://en.wikipedia.org/wiki/Receiver_operating_characteristic", note: "ROC curves and AUC" },
          ],
        },
        {
          id: "learning-and-validation-curves",
          title: "Learning curves and validation curves",
          objectives: [
            "Read a learning curve to decide whether more data would help",
            "Use a validation curve to choose model complexity",
            "Distinguish high-bias from high-variance situations",
          ],
          body: `"Is the model overfitting?" is too coarse a question to act on. Two diagnostic plots turn it into decisions: whether to collect more data, and how complex the model should be. You can read both from a few printed numbers.

## Learning curves: does more data help?

A **learning curve** trains the same model on increasing amounts of training data and records, for each size, the score on the training data and the cross-validated score on held-out folds.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import StratifiedKFold, learning_curve
from sklearn.svm import SVC

X, y = load_digits(return_X_y=True)
sizes, train_scores, val_scores = learning_curve(
    SVC(gamma=0.001), X, y, train_sizes=[0.05, 0.1, 0.25, 0.5, 1.0],
    cv=StratifiedKFold(5, shuffle=True, random_state=0))
for n, tr, va in zip(sizes, train_scores.mean(1), val_scores.mean(1)):
    print(f"{n:5d} training images: train {tr:.3f}  validation {va:.3f}  gap {tr - va:.3f}")
\`\`\`

\`\`\`text
   71 training images: train 0.997  validation 0.795  gap 0.203
  143 training images: train 0.996  validation 0.828  gap 0.168
  359 training images: train 0.998  validation 0.942  gap 0.057
  718 training images: train 0.999  validation 0.977  gap 0.022
 1437 training images: train 0.999  validation 0.990  gap 0.009
\`\`\`

This is a classic **high-variance** pattern that more data cures. With 71 images, the SVM fits its training set almost perfectly and validates at 0.795; the gap is 0.203. Every increase in data closes the gap, and validation reaches 0.990 with all 1,437 training images. If you were at 143 images, this curve would argue for collecting or labelling more data rather than tuning harder.

Two other shapes matter:

- **High bias:** training and validation scores are close together and both too low. The model cannot express the pattern. More data will not help; a more flexible model, better features or less regularisation might.
- **Plateau with a gap:** validation stops improving while a gap remains. More of the same data helps little; regularisation, simpler models or different features are the levers.

## Validation curves: how complex?

A **validation curve** varies one complexity hyperparameter and records the same two scores. Here, a decision tree's maximum depth on the breast cancer data:

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import StratifiedKFold, validation_curve
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True)
depths = [1, 2, 3, 5, 8, 12]
train_scores, val_scores = validation_curve(
    DecisionTreeClassifier(random_state=0), X, y, param_name="max_depth", param_range=depths,
    cv=StratifiedKFold(5, shuffle=True, random_state=0))
for d, tr, va, sd in zip(depths, train_scores.mean(1), val_scores.mean(1), val_scores.std(1)):
    print(f"max_depth {d:2d}: train {tr:.3f}  validation {va:.3f} (fold std {sd:.3f})")
\`\`\`

\`\`\`text
max_depth  1: train 0.927  validation 0.896 (fold std 0.018)
max_depth  2: train 0.950  validation 0.917 (fold std 0.031)
max_depth  3: train 0.975  validation 0.930 (fold std 0.024)
max_depth  5: train 0.993  validation 0.938 (fold std 0.028)
max_depth  8: train 1.000  validation 0.926 (fold std 0.022)
max_depth 12: train 1.000  validation 0.926 (fold std 0.022)
\`\`\`

Training accuracy rises steadily with depth until it hits 1.000. Validation rises to a peak of 0.938 at depth 5 and then slips back to 0.926 as the tree starts fitting noise. Depth 1 is the high-bias end; depths 8 and 12 are the high-variance end. Notice how small the differences are: 0.930, 0.938 and 0.926 differ by about 0.01, while the fold-to-fold standard deviations are between 0.022 and 0.028. The next lesson shows how to compare such scores properly. A curve like this tells you the *region* to work in (depths 3 to 5), not a precise optimum.

## Common misreadings

- **"Validation is lower than training, so it's overfitting."** Some gap is normal. Overfitting that matters shows up as validation getting *worse* as complexity grows, or as a large gap that more data closes.
- **"The curve says depth 5, so depth 5 is best."** The peak of a noisy curve is itself optimistic (the winner's curse again). Prefer the simplest model within noise of the best.
- **"Learning curves need huge compute."** They need a handful of fits per size, like any cross-validation. The run above is a few seconds on a laptop.

Both curves must use proper held-out folds and leakage-safe pipelines. A learning curve computed with preprocessing fitted on all rows shows the same leak as any other evaluation.`,
          keyTerms: [
            { term: "Learning curve", definition: "Training and validation scores plotted against the amount of training data." },
            { term: "Validation curve", definition: "Training and validation scores plotted against one complexity hyperparameter." },
            { term: "High bias", definition: "Underfitting: training and validation scores are close together and both too low." },
            { term: "High variance", definition: "Overfitting: a large gap between training and validation scores." },
          ],
          exercise: {
            type: "classify",
            title: "Diagnose the curve",
            prompt: "Each description summarises a learning or validation curve. Decide what it most likely indicates.",
            categories: ["High variance: more data or more regularisation should help", "High bias: needs a more flexible model or better features"],
            items: [
              { text: "Train 0.99, validation 0.71; the gap shrinks steadily as training size grows", category: "High variance: more data or more regularisation should help" },
              { text: "Train 0.74, validation 0.73 at every training size", category: "High bias: needs a more flexible model or better features" },
              { text: "Validation peaks at depth 4 and falls as depth increases, while training reaches 1.0", category: "High variance: more data or more regularisation should help" },
              { text: "A linear model on a problem where the class depends on the product of two features: both scores near 0.5", category: "High bias: needs a more flexible model or better features" },
              { text: "Ridge with alpha = 1000: train R² 0.12, validation R² 0.11; lowering alpha raises both", category: "High bias: needs a more flexible model or better features" },
              { text: "A 1-nearest-neighbour model: train 1.00, validation 0.80, with 100 training rows", category: "High variance: more data or more regularisation should help" },
            ],
            explain: "A large gap that closes with more data or with regularisation is variance. Two low scores that sit close together mean the model cannot express the pattern, which is bias.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A learning curve for a gradient-boosted model shows training ROC-AUC 0.80 and validation 0.79 at every size from 1,000 to 50,000 rows. The team proposes buying another 200,000 labelled rows.",
              prompt: "What is the most useful advice?",
              options: [
                "Buy the data: a larger training set improves every model, whatever the learning curve shows",
                "The curve is flat with no gap; spend effort on features or a different model first",
                "Increase regularisation to close the gap",
                "Stop the project: an ROC-AUC of 0.79 on this curve proves the task cannot be done at all",
              ],
              answer: 1,
              feedback: [
                "The curve has already plateaued with no gap; more of the same data is unlikely to move it.",
                "Correct. Close, flat scores indicate high bias or missing information. New features, new data sources or a more expressive model are better bets.",
                "There is no gap to close; more regularisation would lower both scores.",
                "It shows the limits of these features and this model, not of the task.",
              ],
              explain: "When training and validation scores are close and flat, the bottleneck is the information in the features or the model's capacity, not the amount of data.",
            },
            {
              type: "single",
              prompt: "A validation curve over max_depth gives validation accuracies 0.930 (depth 3), 0.938 (depth 5) and 0.926 (depth 8), with fold-to-fold standard deviations between about 0.02 and 0.03. Which choice is most defensible?",
              options: [
                "Depth 5, the clear and reliable winner on validation accuracy",
                "Depth 8, for the most complex model and the best training score",
                "Depth 3: simplest, and within noise of the best",
                "Depth 1, the safest and most regularised choice available",
              ],
              answer: 2,
              feedback: [
                "A 0.008 lead is well inside a fold-to-fold spread of 0.02 to 0.03, so the ranking is not reliable.",
                "Deeper trees did no better on validation and are harder to explain.",
                "Correct. When differences are within noise, prefer the simplest model in the near-best region.",
                "Depth 1 is clearly worse; safety does not mean ignoring the evidence.",
              ],
              explain: "Differences smaller than the noise do not identify a winner. Choose the simplest model whose score is within noise of the best.",
            },
          ],
          takeaways: [
            "Learning curves show whether more data will help; validation curves show where complexity helps or hurts.",
            "A large gap that closes with data is variance; close, low scores are bias.",
            "Curves are noisy: pick the simplest setting within noise of the best.",
          ],
          resources: [
            { title: "Validation curves: plotting scores to evaluate models (scikit-learn)", url: "https://scikit-learn.org/stable/modules/learning_curve.html", note: "learning_curve and validation_curve" },
            { title: "Digits dataset (scikit-learn)", url: "https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_digits.html", note: "The bundled 8×8 handwritten digits" },
          ],
        },
        {
          id: "uncertainty-and-model-comparison",
          title: "Uncertainty in evaluation and fair model comparison",
          objectives: [
            "Report a cross-validated score with its spread",
            "Compare two models with paired fold-by-fold differences",
            "Put a bootstrap interval around a test-set score",
          ],
          body: `Every score in this course is an estimate made from a finite sample. A test set of 143 cases, or five folds of 114, carries noise. If you report 0.977 versus 0.963 without saying how much those numbers wobble, a reader cannot tell a real improvement from luck.

## Spread across folds and repeats

Cross-validation gives you several scores, not one. Report their mean *and* standard deviation. Repeating cross-validation with different shuffles adds more scores and shows how much the estimate depends on the particular split.

When you compare two models, give them **the same splits**. Then each fold produces a *pair* of scores, and the difference within a pair removes the variation that comes from some folds simply being easier than others. This is a **paired comparison**.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import RepeatedStratifiedKFold, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)
cv = RepeatedStratifiedKFold(n_splits=5, n_repeats=5, random_state=0)   # 25 identical splits for both
logreg = cross_val_score(make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)), X, y, cv=cv)
forest = cross_val_score(RandomForestClassifier(n_estimators=200, random_state=0), X, y, cv=cv)
diff = logreg - forest                                                   # paired: same fold, two models
print(f"logistic: mean {logreg.mean():.3f}  std {logreg.std(ddof=1):.3f}  range {logreg.min():.3f}-{logreg.max():.3f}")
print(f"forest  : mean {forest.mean():.3f}  std {forest.std(ddof=1):.3f}  range {forest.min():.3f}-{forest.max():.3f}")
print(f"paired difference: mean {diff.mean():.3f}  std {diff.std(ddof=1):.3f}")
print(f"logistic better on {int((diff > 0).sum())} folds, worse on {int((diff < 0).sum())}, tied on {int((diff == 0).sum())}")
\`\`\`

\`\`\`text
logistic: mean 0.977  std 0.016  range 0.939-1.000
forest  : mean 0.963  std 0.018  range 0.904-0.991
paired difference: mean 0.014  std 0.018
logistic better on 17 folds, worse on 4, tied on 4
\`\`\`

Each model's scores range over six to nine percentage points from fold to fold. Looked at separately, their ranges overlap heavily. Paired, the picture is clearer: logistic regression wins 17 of 25 folds and loses 4, with a mean difference of 0.014. That is consistent evidence of a small advantage on this dataset, which is useful to know: the simpler, more interpretable model is at least as good here.

A caution about formal tests: the 25 fold scores are **not independent**, because training sets overlap heavily. A standard t-test on them overstates confidence. Corrected tests exist (the Nadeau and Bengio correction is the best known), but the plain habits matter more: same splits for every model, report the spread, and count wins.

## Intervals for a single test score

A test set gives one number. You can still estimate its uncertainty with the **bootstrap**: resample the test cases with replacement many times, recompute the metric each time, and take the middle 95% of the results. The example below uses made-up per-case outcomes: suppose a model got 136 of 143 test cases right.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5)
import numpy as np

rng = np.random.default_rng(0)
correct = np.array([1] * 136 + [0] * 7)    # 136 of 143 test cases right: accuracy 0.951
boot = [rng.choice(correct, size=correct.size, replace=True).mean() for _ in range(5000)]
low, high = np.percentile(boot, [2.5, 97.5])
print(f"test accuracy {correct.mean():.3f}, 95% bootstrap interval {low:.3f} to {high:.3f}")
\`\`\`

\`\`\`text
test accuracy 0.951, 95% bootstrap interval 0.916 to 0.986
\`\`\`

An accuracy of 0.951 from 143 cases is compatible with anything from about 0.92 to 0.99. A competitor scoring 0.958 on the same test set is not demonstrably better. To compare two models on one test set, bootstrap the *difference* using the same resampled cases for both, which keeps the pairing.

The width of such an interval shrinks roughly with the square root of the number of test cases: halving it takes about four times as many cases. Small test sets therefore cannot settle small differences, however carefully the rest of the evaluation is done.

## Habits for honest comparison

1. Decide the metric, the splits and the comparison *before* looking at results.
2. Give every candidate the same folds and the same test set.
3. Report mean, spread and paired wins, or an interval for the difference.
4. Prefer the simpler model when the difference is within noise.
5. Remember the winner's curse: if you compared twenty candidates, the best one's score is optimistic even with all of the above.`,
          keyTerms: [
            { term: "Paired comparison", definition: "Comparing two models on the same splits and analysing their per-split differences." },
            { term: "Bootstrap", definition: "Resampling the data with replacement many times to estimate the variability of a statistic." },
            { term: "Confidence interval", definition: "A range that, under the method's assumptions, would contain the true value in a stated share of repeated experiments." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Paired comparison and a bootstrap interval",
            prompt: `Write two functions.

1. \`paired_summary(a, b)\` takes two equal-length lists of fold scores and returns a dict with \`"mean_diff"\` (mean of a − b), \`"sd_diff"\` (sample standard deviation of the differences, \`statistics.stdev\`), \`"wins_a"\`, \`"wins_b"\` and \`"ties"\`.
2. \`bootstrap_interval(outcomes, n_boot, seed)\` takes a list of 0/1 per-case outcomes. Using \`rng = random.Random(seed)\`, draw \`n_boot\` resamples with \`rng.choices(outcomes, k=len(outcomes))\`, compute each resample's mean, sort the means, and return \`(means[int(0.025 * n_boot)], means[int(0.975 * n_boot) - 1])\`.`,
            starter: `import random
import statistics

a = [0.96, 0.98, 0.95, 0.99, 0.97]
b = [0.95, 0.96, 0.95, 0.97, 0.98]
outcomes = [1] * 45 + [0] * 5

def paired_summary(a, b):
    return {}

def bootstrap_interval(outcomes, n_boot, seed):
    return (0.0, 0.0)

print(paired_summary(a, b))
print(bootstrap_interval(outcomes, 1000, seed=0))
`,
            solution: `import random
import statistics

a = [0.96, 0.98, 0.95, 0.99, 0.97]
b = [0.95, 0.96, 0.95, 0.97, 0.98]
outcomes = [1] * 45 + [0] * 5

def paired_summary(a, b):
    diffs = [x - y for x, y in zip(a, b)]
    return {
        "mean_diff": statistics.mean(diffs),
        "sd_diff": statistics.stdev(diffs),
        "wins_a": sum(1 for d in diffs if d > 0),
        "wins_b": sum(1 for d in diffs if d < 0),
        "ties": sum(1 for d in diffs if d == 0),
    }

def bootstrap_interval(outcomes, n_boot, seed):
    rng = random.Random(seed)
    means = sorted(sum(rng.choices(outcomes, k=len(outcomes))) / len(outcomes) for _ in range(n_boot))
    return (means[int(0.025 * n_boot)], means[int(0.975 * n_boot) - 1])

print(paired_summary(a, b))
print(bootstrap_interval(outcomes, 1000, seed=0))
`,
            tests: [
              { name: "mean difference", check: "abs(paired_summary(a, b)['mean_diff'] - 0.008) < 1e-9" },
              { name: "wins, losses and ties", check: "(lambda s: (s['wins_a'], s['wins_b'], s['ties']))(paired_summary(a, b)) == (3, 1, 1)" },
              { name: "sample standard deviation of differences", check: "abs(paired_summary(a, b)['sd_diff'] - statistics.stdev([0.01, 0.02, 0.0, 0.02, -0.01])) < 1e-9" },
              { name: "interval contains the observed accuracy 0.9", check: "(lambda lo_hi: lo_hi[0] <= 0.9 <= lo_hi[1])(bootstrap_interval(outcomes, 1000, 0))" },
              { name: "interval is a sensible width", check: "(lambda lo_hi: 0.05 < lo_hi[1] - lo_hi[0] < 0.25)(bootstrap_interval(outcomes, 1000, 0))" },
              { name: "same seed, same interval", check: "bootstrap_interval(outcomes, 500, 3) == bootstrap_interval(outcomes, 500, 3)" },
              { name: "more cases give a narrower interval", check: "(lambda s, l: l[1] - l[0] < s[1] - s[0])(bootstrap_interval(outcomes, 1000, 0), bootstrap_interval(outcomes * 4, 1000, 0))" },
            ],
            hints: [
              "Floating-point differences such as 0.96 − 0.95 are not exactly 0.01; the tests allow for that.",
              "Sort the bootstrap means once, then index into the sorted list.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Model A scores 0.915 accuracy and model B 0.905 on the same 200-case test set. What is the most accurate statement?",
              options: [
                "A is better, by 0.010",
                "It may be noise: bootstrap an interval for the paired difference",
                "B is better: a lower score usually means a model is less likely to overfit",
                "The scores cannot be compared",
              ],
              answer: 1,
              feedback: [
                "A single 200-case test set cannot separate models that differ by 0.010 without an uncertainty estimate.",
                "Correct. 0.010 of 200 cases is 2 cases. A paired bootstrap of the difference shows whether that is distinguishable from zero.",
                "Nothing in the scores says B overfits less.",
                "They can be compared on the same test set; the comparison just needs an uncertainty estimate.",
              ],
              explain: "Small differences on small test sets are usually within noise. Quantify the uncertainty of the paired difference before declaring a winner.",
            },
            {
              type: "order",
              prompt: "Order the steps of a fair comparison between two candidate models.",
              items: [
                "Fix the metric and the cross-validation splits before running anything",
                "Evaluate both models on exactly the same folds",
                "Compute per-fold differences and count wins",
                "Report means, spreads and the paired difference",
                "Prefer the simpler model if the difference is within noise",
              ],
              explain: "Fixing the protocol first prevents choosing it after seeing results; identical folds enable pairing; reporting spread lets readers judge the difference.",
            },
          ],
          takeaways: [
            "Report every score with its spread across folds or a bootstrap interval.",
            "Compare models on identical splits and look at paired differences and wins.",
            "Fold scores are correlated, so naive t-tests on them overstate confidence.",
          ],
          resources: [
            { title: "Statistical comparison of models using grid search (scikit-learn example)", url: "https://scikit-learn.org/stable/auto_examples/model_selection/plot_grid_search_stats.html", note: "Paired comparisons with corrected tests" },
            { title: "Bootstrapping (statistics) (Wikipedia)", url: "https://en.wikipedia.org/wiki/Bootstrapping_(statistics)", note: "The resampling idea behind bootstrap intervals" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A churn model reports ROC-AUC 0.88 and average precision 0.21 on a test set where 2% of customers churn.",
            prompt: "Which reading is correct?",
            options: [
              "The two metrics contradict each other, and one of them must be computed wrongly",
              "Ranking is good, but at this prevalence many flags will be false alarms",
              "The model is calibrated",
              "Average precision of 0.21 means it finds 21% of churners at any threshold",
            ],
            answer: 1,
            feedback: [
              "They measure different things; with rare positives a high ROC-AUC and a modest average precision are common together.",
              "Correct. ROC-AUC ignores prevalence; average precision reflects how many flagged cases are real when churners are only 2%.",
              "Neither metric measures calibration.",
              "Average precision summarises precision across recall levels; it is not a recall figure.",
            ],
            explain: "ROC-AUC measures ranking independent of prevalence; PR-AUC shows what precision is achievable when positives are rare.",
          },
          {
            type: "single",
            prompt: "Model errors on five houses are 1, 1, 1, 1 and 21 (thousand pounds). Which statement is true?",
            options: [
              "MAE and RMSE are equal",
              "RMSE is larger than MAE",
              "MAE is larger than RMSE",
              "R² must be negative here",
            ],
            answer: 1,
            feedback: [
              "They are only equal when every error has the same size.",
              "Correct. MAE = 25 / 5 = 5, while RMSE = √(445 / 5) ≈ 9.4; the single large error dominates the squared measure.",
              "RMSE is always at least MAE.",
              "R² depends on the spread of the true prices, which is not given.",
            ],
            explain: "Squaring makes one large error dominate, so RMSE exceeds MAE whenever errors are uneven.",
          },
          {
            type: "multi",
            prompt: "A team compares two models with 10-fold cross-validation. Which practices make the comparison trustworthy? Select all that apply.",
            options: [
              "Use the same folds for both models",
              "Shuffle with a different seed for each model, giving each different splits",
              "Report each model's fold-to-fold standard deviation",
              "Run a plain t-test on the 10 differences and treat p < 0.05 as proof",
              "Count on how many folds each model wins",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Correct: identical folds allow a paired comparison.",
              "Different splits add noise to the comparison and remove the pairing.",
              "Correct: the spread shows how much a single estimate can be trusted.",
              "Fold scores share training data, so a plain t-test overstates confidence.",
              "Correct: win counts on paired folds are a simple, robust summary.",
            ],
            explain: "Pair the models on identical splits, report spread, and summarise paired differences; be careful with naive significance tests on correlated folds.",
          },
          {
            type: "fill",
            prompt: "A model is ____ if, among all cases it scores at 0.7, about 70% turn out to be positive.",
            accept: ["calibrated", "well calibrated", "well-calibrated"],
            explain: "Calibration means predicted probabilities match observed frequencies.",
          },
          {
            type: "scenario",
            scenario: "A learning curve shows training accuracy 1.00 at all sizes, and validation accuracy rising from 0.70 at 500 rows to 0.86 at 5,000 rows, still climbing.",
            prompt: "What does the curve suggest?",
            options: [
              "More data is likely to help",
              "The model is underfitting and needs more capacity",
              "The validation folds must be leaking",
              "Training accuracy of 1.00 proves the model is useless and should be replaced at once",
            ],
            answer: 0,
            feedback: [
              "Correct. A large gap that is still closing as data grows is the signature of variance that more data reduces.",
              "Training accuracy is perfect, so capacity is not the limit.",
              "Leakage would make validation suspiciously high, not steadily improving with size.",
              "A perfect training score is common for flexible models; held-out performance is improving.",
            ],
            explain: "A high-variance model whose validation score is still rising with data will usually benefit from more data, or from regularisation.",
          },
          {
            type: "code",
            prompt: "Complete the call so the bootstrap draws resamples of the same size as the test set, with replacement.",
            language: "python",
            code: `sample = rng.choice(correct, size=correct.size, replace=____)`,
            accept: ["True"],
            explain: "Bootstrap resampling draws with replacement, so some cases appear several times and others not at all.",
          },
        ],
      },
    },
    {
      id: "limitations-and-deployment",
      title: "Limitations and responsible deployment",
      summary: "Find out where a model will fail after launch: distribution shift, shortcuts, unequal errors across groups and privacy leakage, then package, monitor and document it.",
      lessons: [
        {
          id: "distribution-shift",
          title: "Distribution shift and spurious correlations",
          objectives: [
            "Distinguish covariate shift, label shift and concept drift",
            "Explain how a model can learn a shortcut that breaks under shift",
            "Measure drift in a feature with the population stability index",
          ],
          body: `Every evaluation in Module 4 assumed that the test data looks like the data the model will meet. After launch, that assumption starts to decay. **Distribution shift** is the umbrella term for the ways it decays, and it is the most common reason a model that scored well stops working.

## Three kinds of shift

- **Covariate shift:** the inputs change but the relationship between inputs and label does not. A credit model trained mostly on salaried applicants starts seeing many self-employed ones.
- **Label shift (prior shift):** the share of each class changes. Fraud doubles during a holiday season. Ranking metrics may hold while precision at a fixed threshold changes, as you saw with prevalence in Module 4.
- **Concept drift:** the relationship itself changes. A new product makes old purchase patterns mean something different; fraudsters adapt to the model.

Covariate and label shift can be detected from inputs and predictions alone. Concept drift usually needs fresh labels to see.

## Shortcuts: right answers for the wrong reasons

A model learns whatever separates the classes in its training data. If something incidental separates them well, the model uses it. Examples reported in practice include image models keying on hospital-specific markers rather than pathology, and text classifiers keying on a template phrase used by one data source. These **spurious correlations** (also called shortcuts) give excellent test scores as long as the test data shares the accident, and fail when it does not.

The demonstration below is fully synthetic, and the "shortcut" feature is invented for the purpose. One feature carries a real but noisy signal. A second feature, standing in for something like "which site produced the record", agrees with the label in 95% of training rows.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.linear_model import LogisticRegression

rng = np.random.default_rng(0)

def make_data(n, agreement):
    y = rng.integers(0, 2, n)
    signal = y + rng.normal(scale=1.0, size=n)              # genuinely related to y, but noisy
    # "shortcut": matches y in \`agreement\` of rows (e.g. which scanner or site produced the record)
    shortcut = np.where(rng.random(n) < agreement, y, 1 - y) + rng.normal(scale=0.1, size=n)
    return np.column_stack([signal, shortcut]), y

X_tr, y_tr = make_data(4000, agreement=0.95)
model = LogisticRegression().fit(X_tr, y_tr)
print("weights (signal, shortcut):", model.coef_.round(2).tolist()[0])
for agreement in [0.95, 0.5, 0.1]:
    X_te, y_te = make_data(4000, agreement)
    print(f"shortcut agrees with label in {agreement:.0%} of test rows: accuracy {model.score(X_te, y_te):.3f}")
signal_only = LogisticRegression().fit(X_tr[:, :1], y_tr)
X_te, y_te = make_data(4000, 0.1)
print(f"signal-only model on the 10% test set: accuracy {signal_only.score(X_te[:, :1], y_te):.3f}")
\`\`\`

\`\`\`text
weights (signal, shortcut): [1.02, 5.58]
shortcut agrees with label in 95% of test rows: accuracy 0.955
shortcut agrees with label in 50% of test rows: accuracy 0.496
shortcut agrees with label in 10% of test rows: accuracy 0.120
signal-only model on the 10% test set: accuracy 0.697
\`\`\`

The model puts more than five times as much weight on the shortcut (5.58) as on the signal (1.02). On a test set drawn like the training data it scores 0.955, which looks excellent. When the shortcut becomes uninformative, accuracy drops to 0.496; when the relationship flips, it falls to 0.120, far below chance. A model using only the genuine signal scores 0.697 on that same flipped test set.

The misconception to correct: "a high held-out score shows the model learned the task". It shows the model learned *something that works on data like the test set*. If the test set shares the training data's accidents, it cannot reveal shortcuts.

## Defences

- **Test where it will be used.** Hold out a whole site, device type or time period, as in Module 1's group and time splits.
- **Ask what each strong feature means.** A feature with surprising weight deserves an explanation from a domain expert.
- **Stress tests.** Evaluate on slices where a suspected shortcut is absent or reversed.
- **Monitor inputs.** Compare the distribution of each important feature in production with training.

## Measuring drift with PSI

The **population stability index (PSI)** compares a feature's distribution across bins in a reference period (usually training) with a recent period:

> PSI = Σ over bins of (actual share − expected share) × ln(actual share / expected share)

Empty bins are given a tiny share (such as 0.0001) so the logarithm stays finite. A common rule of thumb reads PSI below 0.1 as stable, 0.1 to 0.25 as a moderate shift worth investigating, and above 0.25 as a major shift. These cut-offs are conventions from credit scoring, not laws; set alert levels from your own history of normal variation. PSI detects that inputs moved, not whether accuracy fell. Pair it with performance monitoring once labels arrive.`,
          keyTerms: [
            { term: "Covariate shift", definition: "A change in the input distribution while the input-label relationship stays the same." },
            { term: "Concept drift", definition: "A change in the relationship between inputs and the label." },
            { term: "Spurious correlation", definition: "An association in the training data that does not reflect the mechanism and may not hold elsewhere." },
            { term: "Population stability index", definition: "A measure of how much a binned distribution has moved from a reference distribution." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A PSI drift check",
            prompt: `Write two functions.

1. \`psi(expected_counts, actual_counts, eps=1e-4)\`: convert each list of bin counts to shares of its own total, replace any share below \`eps\` with \`eps\`, and return the sum over bins of \`(actual - expected) * ln(actual / expected)\`.
2. \`drift_flag(value)\`: return \`"stable"\` below 0.1, \`"moderate"\` from 0.1 up to (not including) 0.25, and \`"major"\` from 0.25.`,
            starter: `import math

training = [100, 200, 400, 200, 100]
week_1 = [95, 210, 390, 205, 100]
week_2 = [40, 140, 380, 260, 180]
week_3 = [10, 60, 300, 330, 300]

def psi(expected_counts, actual_counts, eps=1e-4):
    return 0.0

def drift_flag(value):
    return "stable"

for week in (week_1, week_2, week_3):
    v = psi(training, week)
    print(round(v, 4), drift_flag(v))
`,
            solution: `import math

training = [100, 200, 400, 200, 100]
week_1 = [95, 210, 390, 205, 100]
week_2 = [40, 140, 380, 260, 180]
week_3 = [10, 60, 300, 330, 300]

def psi(expected_counts, actual_counts, eps=1e-4):
    e_total = sum(expected_counts)
    a_total = sum(actual_counts)
    total = 0.0
    for e, a in zip(expected_counts, actual_counts):
        pe = max(e / e_total, eps)
        pa = max(a / a_total, eps)
        total += (pa - pe) * math.log(pa / pe)
    return total

def drift_flag(value):
    if value < 0.1:
        return "stable"
    if value < 0.25:
        return "moderate"
    return "major"

for week in (week_1, week_2, week_3):
    v = psi(training, week)
    print(round(v, 4), drift_flag(v))
`,
            tests: [
              { name: "identical distributions give 0", check: "abs(psi(training, training)) < 1e-12" },
              { name: "week 1 is stable", check: "abs(psi(training, week_1) - 0.00112) < 1e-4 and drift_flag(psi(training, week_1)) == 'stable'" },
              { name: "week 2 is a moderate shift", check: "abs(psi(training, week_2) - 0.14017) < 1e-4 and drift_flag(psi(training, week_2)) == 'moderate'" },
              { name: "week 3 is a major shift", check: "drift_flag(psi(training, week_3)) == 'major'" },
              { name: "empty bins do not crash", check: "psi([50, 50], [100, 0]) > 1" },
              { name: "boundary values", check: "(drift_flag(0.1), drift_flag(0.25)) == ('moderate', 'major')" },
            ],
            hints: [
              "Work with shares, not raw counts: the two periods can have different totals.",
              "max(share, eps) protects math.log from a zero.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A skin-lesion classifier scored 0.94 on a random test split. Investigation shows that most malignant training images came from a clinic that adds a ruler to the photo. At a new clinic that never uses rulers, accuracy drops sharply.",
              prompt: "What most likely happened?",
              options: [
                "The model learned the ruler as a shortcut",
                "The new clinic has more malignant cases, which is label shift",
                "The random test split was too small to measure accuracy",
                "The new clinic's photos must be mislabelled by its staff",
              ],
              answer: 0,
              feedback: [
                "Correct. The ruler was correlated with the label in training and test data, so the random split could not reveal it; at a clinic without rulers the shortcut fails.",
                "A change in prevalence would not explain a sharp drop specific to images without rulers.",
                "A larger random split would contain the same shortcut and score just as well.",
                "Nothing points to labelling problems; the explanation that fits is the ruler.",
              ],
              explain: "A test set that shares the training data's accidents cannot detect shortcuts. Hold out a site, or test slices where the suspected shortcut is absent.",
            },
            {
              type: "multi",
              prompt: "Which situations can be detected from production inputs and predictions alone, before any new labels arrive? Select all that apply.",
              options: [
                "A feature's distribution moves (high PSI)",
                "Fraudsters change tactics and the same transaction pattern now means something different",
                "The share of cases the model flags doubles",
                "A new category value appears in an encoded column",
                "The model's precision at the operating threshold falls",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Correct: input drift is visible from the inputs.",
                "This is concept drift: inputs may look the same, and only labels reveal the changed meaning.",
                "Correct: the prediction distribution is available immediately.",
                "Correct: unseen categories are visible as soon as they arrive.",
                "Precision needs true labels to compute.",
              ],
              explain: "Input drift, prediction drift and unseen values are observable at once; performance and concept drift need labels.",
            },
          ],
          takeaways: [
            "Shift comes as changing inputs, changing class shares or a changing relationship.",
            "High scores on data that shares the training data's accidents cannot reveal shortcuts.",
            "Monitor input drift (for example with PSI) and performance once labels arrive.",
          ],
          resources: [
            { title: "Concept drift (Wikipedia)", url: "https://en.wikipedia.org/wiki/Concept_drift", note: "Types of drift and detection approaches" },
          ],
        },
        {
          id: "group-fairness-evaluation",
          title: "Evaluating fairness across groups",
          objectives: [
            "Compute per-group selection rate, true positive rate and false positive rate",
            "Explain why common fairness criteria can conflict",
            "Plan a per-group evaluation, including small groups and how group data is obtained",
          ],
          body: `An overall score averages over everyone. A model can score well overall while making far more errors for one group of people, and that group is often the one with the least representation in the data. Per-group evaluation makes those differences visible so that people can decide what to do about them.

## What to measure

For each group, compute the confusion matrix and from it:

- **Selection rate:** the share of the group predicted positive. Equal selection rates across groups is called **demographic parity**.
- **True positive rate (recall):** among people who truly are positive, the share the model finds. Equal TPR is called **equal opportunity**.
- **False positive rate:** among people who truly are negative, the share wrongly flagged. Equal TPR *and* FPR is called **equalised odds**.
- **Precision and calibration within the group:** whether a score of 0.7 means the same thing for each group.

Which matter depends on the decision. If a positive prediction grants something valuable (a loan, an interview), missed positives in one group (lower TPR) deny that group a benefit. If it triggers something burdensome (an investigation), extra false positives in one group (higher FPR) concentrate the burden there.

## A worked example on synthetic data

The data below is entirely synthetic. The group attribute is randomly assigned and is **not** derived from any real population. To show the mechanism, group B is made a small minority (about 15%) whose measurements are noisier: a situation that arises in practice when, for example, a sensor or a form works less well for some people.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix

rng = np.random.default_rng(0)
# Synthetic data: group "B" is a small minority, and its measurements are noisier
n = 6000
group = np.where(rng.random(n) < 0.15, "B", "A")
y = rng.integers(0, 2, n)
noise = np.where(group == "B", 2.0, 0.8)
X = np.column_stack([y + rng.normal(size=n) * noise, y + rng.normal(size=n) * noise])
train = rng.random(n) < 0.5
pred = LogisticRegression().fit(X[train], y[train]).predict(X[~train])
y_te, g_te = y[~train], group[~train]

print("overall accuracy", round(float((pred == y_te).mean()), 3))
for g in ["A", "B"]:
    m = g_te == g
    tn, fp, fn, tp = confusion_matrix(y_te[m], pred[m]).ravel()
    print(f"group {g}: n={m.sum():4d}  accuracy {(tp + tn) / m.sum():.3f}  recall {tp / (tp + fn):.3f}  "
          f"false positive rate {fp / (fp + tn):.3f}  selection rate {(tp + fp) / m.sum():.3f}")
\`\`\`

\`\`\`text
overall accuracy 0.799
group A: n=2499  accuracy 0.824  recall 0.819  false positive rate 0.172  selection rate 0.498
group B: n= 435  accuracy 0.660  recall 0.667  false positive rate 0.347  selection rate 0.506
\`\`\`

The overall accuracy of 0.799 hides two different experiences. Group A gets 0.824 accuracy; group B gets 0.660. B's false positive rate (0.347) is about double A's (0.172), and its recall is lower. Yet the **selection rates are almost identical** (0.498 and 0.506). A team that checked only demographic parity would conclude the model is fair to both groups. The error rates say otherwise.

## Criteria conflict

When groups have different base rates, a classifier that is not perfect generally cannot satisfy calibration within groups, equal TPR and equal FPR all at once. This is a mathematical result, not a software limitation. Choosing which criterion to prioritise is a decision about harms, and it belongs to the people accountable for the system, informed by those affected, not to the modeller alone. Your job is to measure all of them and make the trade-offs visible.

## Practicalities

- **Small groups have wide uncertainty.** With 435 test cases in group B, its metrics are far noisier than A's. Use bootstrap intervals (Module 4) for per-group figures and differences.
- **Group data is itself sensitive.** You often need protected attributes to *evaluate* fairness even when the model must not *use* them. Collect them only with a lawful basis, store them separately, restrict access, and use them for evaluation. Removing the attribute from the features does not remove its influence, because correlated proxies (postcode, name, purchase history) remain.
- **Look at intersections.** Problems can appear only for combinations, such as older women, that are invisible in either attribute alone. Intersections get small quickly, so report their sample sizes.
- **Fix the cause where you can.** Better data for under-served groups, better features or a different decision process often help more than adjusting thresholds per group, which has its own legal and ethical questions.`,
          keyTerms: [
            { term: "Selection rate", definition: "The share of a group that the model predicts positive." },
            { term: "Equal opportunity", definition: "Equal true positive rates across groups." },
            { term: "Equalised odds", definition: "Equal true positive rates and equal false positive rates across groups." },
            { term: "Proxy variable", definition: "A feature that is correlated with a protected attribute and can carry its influence." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A per-group metric table",
            prompt: `Write \`group_table(y_true, y_pred, groups)\` returning a dict that maps each group to a dict with \`"n"\`, \`"accuracy"\`, \`"tpr"\`, \`"fpr"\` and \`"selection_rate"\`. If a rate's denominator is zero (for example a group with no true positives), use \`None\` for that rate.`,
            starter: `y_true = [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1]
y_pred = [1, 0, 1, 1, 0, 0, 1, 0, 0, 1, 1, 1]
groups = ["A", "A", "A", "A", "A", "A", "B", "B", "B", "B", "B", "B"]

def group_table(y_true, y_pred, groups):
    return {}

for g, row in sorted(group_table(y_true, y_pred, groups).items()):
    print(g, row)
`,
            solution: `y_true = [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1]
y_pred = [1, 0, 1, 1, 0, 0, 1, 0, 0, 1, 1, 1]
groups = ["A", "A", "A", "A", "A", "A", "B", "B", "B", "B", "B", "B"]

def rate(num, den):
    return None if den == 0 else num / den

def group_table(y_true, y_pred, groups):
    table = {}
    for g in sorted(set(groups)):
        rows = [(t, p) for t, p, gg in zip(y_true, y_pred, groups) if gg == g]
        tp = sum(1 for t, p in rows if t == 1 and p == 1)
        fn = sum(1 for t, p in rows if t == 1 and p == 0)
        fp = sum(1 for t, p in rows if t == 0 and p == 1)
        tn = sum(1 for t, p in rows if t == 0 and p == 0)
        n = len(rows)
        table[g] = {
            "n": n,
            "accuracy": rate(tp + tn, n),
            "tpr": rate(tp, tp + fn),
            "fpr": rate(fp, fp + tn),
            "selection_rate": rate(tp + fp, n),
        }
    return table

for g, row in sorted(group_table(y_true, y_pred, groups).items()):
    print(g, row)
`,
            tests: [
              { name: "both groups present with n = 6", check: "(lambda t: (t['A']['n'], t['B']['n']))(group_table(y_true, y_pred, groups)) == (6, 6)" },
              { name: "group A rates", check: "(lambda r: abs(r['accuracy'] - 4 / 6) < 1e-9 and abs(r['tpr'] - 2 / 3) < 1e-9 and abs(r['fpr'] - 1 / 3) < 1e-9 and abs(r['selection_rate'] - 0.5) < 1e-9)(group_table(y_true, y_pred, groups)['A'])" },
              { name: "group B has double A's false positive rate", check: "abs(group_table(y_true, y_pred, groups)['B']['fpr'] - 2 / 3) < 1e-9" },
              { name: "equal TPR in both groups", check: "(lambda t: abs(t['A']['tpr'] - t['B']['tpr']) < 1e-9)(group_table(y_true, y_pred, groups))" },
              { name: "no positives gives tpr None", check: "group_table([0, 0], [1, 0], ['C', 'C'])['C']['tpr'] is None" },
            ],
            hints: [
              "Build the four confusion-matrix counts per group first; every rate is a ratio of them.",
              "Group A has TP=2, FN=1, FP=1, TN=2.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A hiring screen shortlists 30% of applicants in every group. Among applicants later judged qualified, it shortlists 80% of group X and 55% of group Y. Which criterion does it violate?",
              options: [
                "Demographic parity",
                "Equal opportunity",
                "Calibration of the score",
                "Minimisation",
              ],
              answer: 1,
              feedback: [
                "Selection rates are equal (30% each), so demographic parity holds.",
                "Correct. True positive rates among qualified applicants differ (0.80 vs 0.55), so qualified people in group Y are missed more often.",
                "Nothing here says whether scores match frequencies within groups.",
                "Minimisation concerns which data is collected, not error rates.",
              ],
              explain: "Equal selection rates can coexist with unequal true positive rates, which is why several criteria must be checked.",
            },
            {
              type: "scenario",
              scenario: "A team removes the \"gender\" column from a credit model and declares the model gender-neutral. They did not evaluate results by gender, because they no longer store it.",
              prompt: "What is the main weakness of this approach?",
              options: [
                "Removing gender always lowers overall accuracy",
                "Correlated proxies can still carry the effect, and without the attribute nobody can check",
                "Gender should be one-hot encoded instead of removed",
                "Fairness only matters for the final threshold",
              ],
              answer: 1,
              feedback: [
                "Accuracy may or may not change; that is not the main weakness.",
                "Correct. Proxies such as job title or purchase history can reproduce the effect, and without group labels for evaluation nobody can measure whether they do.",
                "Encoding the attribute as a feature would let the model use it directly; the question is how to evaluate, not how to encode.",
                "Bias can enter through data, labels and features long before the threshold.",
              ],
              explain: "Fairness through unawareness does not prevent disparate outcomes. Measuring outcomes by group usually requires keeping the attribute, securely, for evaluation.",
            },
          ],
          takeaways: [
            "Report selection rate, TPR, FPR and calibration per group, with sample sizes and intervals.",
            "Equal selection rates can hide unequal error rates; criteria can conflict, and choosing between them is an accountable decision.",
            "Dropping a protected attribute does not remove its influence, and it prevents you from checking.",
          ],
          resources: [
            { title: "Fairness (machine learning) (Wikipedia)", url: "https://en.wikipedia.org/wiki/Fairness_(machine_learning)", note: "Definitions of common group fairness criteria" },
            { title: "AI Risk Management Framework (NIST)", url: "https://www.nist.gov/itl/ai-risk-management-framework", note: "Guidance on managing harmful bias as part of AI risk" },
          ],
        },
        {
          id: "privacy-in-ml",
          title: "Privacy in machine learning: memorisation and membership inference",
          objectives: [
            "Explain how a trained model can leak information about its training data",
            "Measure a membership-inference signal from a model's confidence",
            "Describe the limits of anonymisation and the main mitigations",
          ],
          body: `Data protection does not end when the training script finishes. A model is a summary of its training data, and some summaries reveal more than intended. This lesson covers the privacy risks specific to models. The [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics) course covers impact assessments, k-anonymity and differential privacy in more depth.

## Models remember

An overfitted model behaves differently on its training examples than on new ones: it is more confident and more often right. That difference is a signal an attacker can use.

In a **membership inference** attack, someone with access to the model's outputs tries to decide whether a particular record was in the training set. That matters when membership itself is sensitive: being in the training data of a model for a particular illness, or of a list of people under investigation, reveals something about the person.

The simplest attack needs no knowledge of the model's internals. Feed in the record, look at the confidence the model gives to its true label, and guess "member" if it is high. The demonstration uses synthetic data and splits it in half: members (used for training) and non-members (never seen).

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

X, y = make_classification(n_samples=2000, n_features=20, n_informative=5, flip_y=0.15, random_state=0)
X_in, X_out, y_in, y_out = train_test_split(X, y, test_size=0.5, random_state=0)  # members / non-members

def attack(model):
    # Confidence the model gives to the TRUE label; members tend to get more
    c_in = model.predict_proba(X_in)[np.arange(len(y_in)), y_in]
    c_out = model.predict_proba(X_out)[np.arange(len(y_out)), y_out]
    t = np.median(np.concatenate([c_in, c_out]))
    guess_member = np.concatenate([c_in, c_out]) > t
    truth = np.r_[np.ones(len(c_in)), np.zeros(len(c_out))].astype(bool)
    return c_in.mean(), c_out.mean(), (guess_member == truth).mean()

for name, leaf in [("fully grown forest", 1), ("forest, min_samples_leaf=20", 20)]:
    m = RandomForestClassifier(n_estimators=200, min_samples_leaf=leaf, random_state=0).fit(X_in, y_in)
    ci, co, acc = attack(m)
    print(f"{name:28s} test acc {m.score(X_out, y_out):.3f}  confidence members {ci:.3f} "
          f"non-members {co:.3f}  attack accuracy {acc:.3f}")
\`\`\`

\`\`\`text
fully grown forest           test acc 0.840  confidence members 0.888 non-members 0.698  attack accuracy 0.777
forest, min_samples_leaf=20  test acc 0.811  confidence members 0.704 non-members 0.665  attack accuracy 0.556
\`\`\`

Random guessing would be right half the time. Against the fully grown forest, a one-line threshold attack identifies membership with 0.777 accuracy, because members get a mean confidence of 0.888 versus 0.698 for non-members. Requiring at least 20 samples per leaf shrinks the confidence gap and cuts the attack to 0.556, at a cost of about three points of test accuracy (0.840 to 0.811). This attack is deliberately crude; stronger attacks exist, so a low score here is not proof of safety.

The misconception to correct: "the model only contains numbers, not records, so it holds no personal data". Overfitted models, and especially large models trained on text, can reproduce rare training examples, and their behaviour reveals membership. Regulators and courts may treat a model trained on personal data as carrying privacy obligations of its own.

## Anonymisation has limits

Removing names and IDs is **pseudonymisation**, not anonymisation. Combinations of ordinary attributes (postcode, birth date, gender) can single out many individuals, and linking with another dataset can re-identify them. Rare records are the most exposed, and they are also the ones models memorise most.

## Mitigations

- **Minimise first** (Module 1): features you never collect cannot leak.
- **Regularise and avoid overfitting.** Less memorisation means a weaker membership signal, as the demonstration shows.
- **Limit outputs.** Return a label or a coarse score rather than full probabilities, and rate-limit queries.
- **Aggregate.** Train on aggregates or counts where the task allows.
- **Differential privacy (DP).** Training with mathematically bounded influence for each individual, for example by clipping and adding noise to gradients (DP-SGD), gives a formal guarantee at a cost in accuracy. The [Neural Networks and Deep Learning](#/course/neural-networks-deep-learning) course introduces DP-SGD as a concept.
- **Control access** to models, training data and evaluation data, and include models in deletion and retention policies.

Test for memorisation the way the demonstration does: compare confidence on training and held-out records, and record the result in the model card.`,
          keyTerms: [
            { term: "Membership inference", definition: "Guessing whether a record was in a model's training data from the model's behaviour." },
            { term: "Pseudonymisation", definition: "Replacing direct identifiers with codes; the data can still be linked back to people." },
            { term: "Differential privacy", definition: "A formal guarantee that a computation's output changes little whether or not any one person's data is included." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Measure a membership-inference signal",
            prompt: `You have a model's confidence in the true label for 8 training records (members) and 8 held-out records (non-members). Write:

1. \`confidence_gap(members, non_members)\`: mean of members minus mean of non-members.
2. \`attack_accuracy(members, non_members)\`: set the threshold to the median of all 16 confidences (\`statistics.median\`). Guess "member" when a confidence is **strictly greater** than the threshold. Return the share of the 16 records guessed correctly.`,
            starter: `import statistics

members = [0.99, 0.97, 0.95, 0.90, 0.88, 0.70, 0.96, 0.92]
non_members = [0.80, 0.60, 0.93, 0.75, 0.55, 0.85, 0.65, 0.91]

def confidence_gap(members, non_members):
    return 0.0

def attack_accuracy(members, non_members):
    return 0.5

print(round(confidence_gap(members, non_members), 4), attack_accuracy(members, non_members))
`,
            solution: `import statistics

members = [0.99, 0.97, 0.95, 0.90, 0.88, 0.70, 0.96, 0.92]
non_members = [0.80, 0.60, 0.93, 0.75, 0.55, 0.85, 0.65, 0.91]

def confidence_gap(members, non_members):
    return statistics.mean(members) - statistics.mean(non_members)

def attack_accuracy(members, non_members):
    t = statistics.median(members + non_members)
    right = sum(1 for c in members if c > t) + sum(1 for c in non_members if c <= t)
    return right / (len(members) + len(non_members))

print(round(confidence_gap(members, non_members), 4), attack_accuracy(members, non_members))
`,
            tests: [
              { name: "confidence gap", check: "abs(confidence_gap(members, non_members) - 0.15375) < 1e-9" },
              { name: "attack accuracy is 0.75", check: "attack_accuracy(members, non_members) == 0.75" },
              { name: "identical distributions give chance accuracy", check: "attack_accuracy([0.6, 0.8], [0.6, 0.8]) == 0.5" },
              { name: "perfectly separated confidences give 1.0", check: "attack_accuracy([0.9, 0.95], [0.5, 0.6]) == 1.0" },
            ],
            hints: [
              "The median of the 16 confidences is 0.89.",
              "Members above 0.89 and non-members at or below it are correct guesses.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which change most directly weakens a confidence-threshold membership-inference attack on a deployed classifier?",
              options: [
                "Training for more epochs to reach 100% training accuracy",
                "Publishing the training set's summary statistics",
                "Stronger regularisation, and returning labels instead of probabilities",
                "Replacing customer names with random IDs in the training data",
              ],
              answer: 2,
              feedback: [
                "More memorisation widens the gap between members and non-members.",
                "Summary statistics add information for an attacker rather than removing any.",
                "Correct. Regularisation shrinks the confidence gap, and returning only labels removes the fine-grained signal the attack reads.",
                "Pseudonymising names does not change how the model behaves on members versus non-members.",
              ],
              explain: "The attack exploits the confidence gap. Reduce memorisation and limit how much of the output is exposed.",
            },
            {
              type: "fill",
              prompt: "Replacing names and customer IDs with random codes, while keeping the other columns, is called ____, and the data can still relate to identifiable people.",
              accept: ["pseudonymisation", "pseudonymization", "pseudonymising", "pseudonymizing"],
              explain: "Pseudonymised data can often be re-identified by combining quasi-identifiers or linking datasets, so it remains personal data.",
            },
          ],
          takeaways: [
            "Overfitted models behave differently on training records, which leaks membership.",
            "Pseudonymisation is not anonymisation; rare records are the most exposed.",
            "Minimise, regularise, limit outputs, control access and consider differential privacy.",
          ],
          resources: [
            { title: "Differential privacy (Wikipedia)", url: "https://en.wikipedia.org/wiki/Differential_privacy", note: "Definition and core ideas" },
            { title: "Privacy Framework (NIST)", url: "https://www.nist.gov/privacy-framework", note: "A framework for managing privacy risk" },
          ],
        },
        {
          id: "packaging-monitoring-model-cards",
          title: "Packaging, monitoring and model cards",
          objectives: [
            "Save a fitted pipeline with the metadata needed to reproduce and audit it",
            "Plan monitoring for inputs, predictions and performance",
            "Write a model card that states intended use, evaluation and limitations",
          ],
          body: `A model is ready to deploy when someone else can run it, watch it and understand what it is for. That needs three things: a packaged artefact with its metadata, a monitoring plan, and a short document that tells the truth about the model.

## Package the whole pipeline, with metadata

Save the entire fitted pipeline (Module 2), not just the final estimator, together with the facts needed to reproduce and audit it.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import hashlib
import json
import joblib
import numpy as np
import sklearn
from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)).fit(X, y)
joblib.dump(model, "model.joblib")                      # written to the current folder
reloaded = joblib.load("model.joblib")
print("identical predictions after reload:", bool(np.array_equal(model.predict_proba(X), reloaded.predict_proba(X))))

metadata = {
    "model": "StandardScaler + LogisticRegression",
    # Hash features and labels: a corrected label is a change to the training data too
    "training_data_sha256": hashlib.sha256(X.tobytes() + y.tobytes()).hexdigest()[:16],
    "n_rows": int(X.shape[0]), "n_features": int(X.shape[1]),
    "scikit_learn": sklearn.__version__, "numpy": np.__version__,
}
print(json.dumps(metadata, indent=1))
\`\`\`

\`\`\`text
identical predictions after reload: True
{
 "model": "StandardScaler + LogisticRegression",
 "training_data_sha256": "25e2eb7b7a8745b1",
 "n_rows": 569,
 "n_features": 30,
 "scikit_learn": "1.10.0",
 "numpy": "2.5.5"
}
\`\`\`

Reloading gives identical probabilities. The metadata records a fingerprint of the training data and the library versions, because a pickled scikit-learn model is only guaranteed to load correctly with the same versions it was saved with. In a real project, also record the git commit, the seeds and the decision threshold. Two security points: \`joblib\` and \`pickle\` files can execute code when loaded, so only load artefacts from sources you trust; and keep the artefact under the same access controls as the training data, given the previous lesson.

## Monitor three layers

Monitoring answers "is the model still doing its job?" at three levels:

1. **Inputs:** missing-value rates, unseen categories, and drift per important feature (PSI or similar).
2. **Predictions:** the distribution of scores and the share of cases flagged. A sudden change is often the first sign of an upstream data bug.
3. **Outcomes:** precision, recall, calibration and per-group metrics, computed when labels arrive. Labels are often delayed (a churn label takes 30 days), so plan for that delay.

\`\`\`python
# Illustrative (not run): a scheduled job that needs a production prediction log and an alerting service
from monitoring import load_predictions, load_reference, send_alert   # hypothetical internal module

recent = load_predictions(days=7)
reference = load_reference("training_snapshot")
for feature in ["tenure_months", "monthly_spend"]:
    value = psi(reference.binned(feature), recent.binned(feature))
    if value >= 0.25:
        send_alert(f"major drift in {feature}: PSI {value:.2f}")
flag_rate = recent["flagged"].mean()
if not 0.5 * reference.flag_rate <= flag_rate <= 2 * reference.flag_rate:
    send_alert(f"flag rate {flag_rate:.1%} outside expected range")
\`\`\`

Every alert needs an owner and a playbook: who looks, what they check, and when the model is rolled back, retrained or switched off. Retraining on a schedule is not a substitute for monitoring: retraining on shifted or corrupted data can make things worse.

## Model cards

A **model card** is a short document, usually one or two pages, that travels with the model. A useful card covers:

- **Model details:** what it is, version, owners, date, and how to contact them.
- **Intended use:** the decision it supports, the users, and uses that are out of scope.
- **Training data:** sources, time period, collection and labelling process, known gaps, personal data involved.
- **Evaluation:** metrics with uncertainty, on which data, at which operating threshold, overall and per group.
- **Limitations and risks:** known failure modes, shortcuts checked for, shift sensitivity, privacy test results.
- **Monitoring and maintenance:** what is watched, alert levels and the retraining policy.

The misconception to drop is that a model card is marketing. A card that lists only strengths is useless to the person deciding whether to rely on the model next year. Write the limitations section first, using what you found in this module: the slices where the model is weaker, the shifts it is sensitive to, the groups with wide intervals.

## Keep humans in the loop where it matters

Finally, decide how people interact with the predictions: who reviews them, what they see, how they override, and how affected people can contest an outcome. [Introduction to AI](#/course/intro-to-ai) discusses meaningful human oversight; the engineering contribution is making the model's limits visible to those people at the point of use.`,
          keyTerms: [
            { term: "Model artefact", definition: "The saved, fitted pipeline that is loaded to make predictions." },
            { term: "Monitoring", definition: "Ongoing checks on a deployed model's inputs, predictions and outcomes." },
            { term: "Model card", definition: "A short document describing a model's intended use, data, evaluation, limitations and maintenance." },
          ],
          exercise: {
            type: "match",
            title: "Model card sections",
            prompt: "Match each statement to the model card section where it belongs.",
            pairs: [
              ["Not to be used for decisions about individual employees' pay", "Intended use"],
              ["Trained on support tickets from January 2025 to June 2026; tickets in Welsh are under-represented", "Training data"],
              ["Recall 0.81 (95% interval 0.77 to 0.85) at threshold 0.3 on the 2026 Q3 test set", "Evaluation"],
              ["False positive rate is roughly double for tickets under 20 words", "Limitations and risks"],
              ["Weekly PSI on the top five features; alert at 0.25; quarterly review of per-group metrics", "Monitoring and maintenance"],
            ],
            explain: "Each section answers a different question for a future reader: what it is for, what it learned from, how it was measured, where it fails, and how it is kept healthy.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Two weeks after launch, the share of applications a model flags jumps from 8% to 31% overnight. No labels are available yet.",
              prompt: "What should the on-call engineer check first?",
              options: [
                "Whether the applicant population genuinely changed overnight",
                "The model's ROC-AUC on the test set",
                "Upstream input data: missing values, units, unseen categories",
                "Retrain at once on the last two weeks of data",
              ],
              answer: 2,
              feedback: [
                "A genuine overnight population change is possible but rare; a pipeline fault is far more likely and quicker to check.",
                "The test-set score has not changed; it says nothing about today's inputs.",
                "Correct. Sudden prediction shifts usually come from data bugs: a renamed field, a unit change, a new code. Input monitoring shows which.",
                "Retraining on possibly corrupted data could make things worse and hides the cause.",
              ],
              explain: "A sudden jump in the prediction distribution is most often an upstream data problem. Check the inputs before blaming or retraining the model.",
            },
            {
              type: "multi",
              prompt: "Which items belong in a model card's limitations section? Select all that apply.",
              options: [
                "Per-group error rates where one group is notably worse",
                "The marketing team's launch slogan",
                "Shifts the model was found to be sensitive to",
                "The result of a membership-inference check",
                "A list of every hyperparameter tried during tuning",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Correct: known weaker slices are exactly what users need to know.",
                "Promotional text has no place in a model card.",
                "Correct: shift sensitivity tells users when to stop trusting the model.",
                "Correct: privacy test results describe a risk of deploying the model.",
                "The full tuning log belongs in the experiment record, not the limitations section.",
              ],
              explain: "Limitations describe where and how the model fails or creates risk, so that users can rely on it appropriately.",
            },
          ],
          takeaways: [
            "Save the whole pipeline with a data fingerprint and library versions; load artefacts only from trusted sources.",
            "Monitor inputs and predictions immediately, and outcomes when labels arrive; give every alert an owner.",
            "A model card is most valuable for its honest limitations section.",
          ],
          resources: [
            { title: "Model persistence (scikit-learn)", url: "https://scikit-learn.org/stable/model_persistence.html", note: "Saving models, version compatibility and security" },
            { title: "Breast cancer dataset (scikit-learn)", url: "https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_breast_cancer.html", note: "The bundled dataset used for the packaging example and the capstone" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A demand model was trained on 2024 data. In 2026 a competitor opens nearby, and the same weather and calendar features now go with lower sales than before.",
            prompt: "What kind of shift is this?",
            options: [
              "Concept drift",
              "Covariate shift only",
              "Label shift only",
              "No shift: it is just a run of bad luck in sales",
            ],
            answer: 0,
            feedback: [
              "Correct. The relationship between the features and sales changed: the same inputs now mean lower demand.",
              "Covariate shift means the inputs change while the relationship holds; here the relationship itself changed.",
              "Label shift concerns class or target proportions changing with the relationship intact.",
              "A competitor opening is a lasting change, not noise.",
            ],
            explain: "When the same inputs lead to a different outcome than before, the concept itself has drifted.",
          },
          {
            type: "single",
            prompt: "A model has equal selection rates for two groups, but group B's false positive rate is twice group A's. What can you conclude?",
            options: [
              "The model is fair under every criterion",
              "Demographic parity holds, but equalised odds does not",
              "Equalised odds holds here, but demographic parity does not",
              "The data must have been mislabelled for group B",
            ],
            answer: 1,
            feedback: [
              "Different false positive rates violate equalised odds.",
              "Correct. Equal selection rates satisfy demographic parity; unequal FPR violates equalised odds.",
              "It is the other way round.",
              "Unequal error rates have many causes, such as noisier measurements, and do not prove mislabelling.",
            ],
            explain: "Different fairness criteria measure different things; checking only one can hide unequal error rates.",
          },
          {
            type: "multi",
            prompt: "A team wants to reduce membership-inference risk for a model trained on patient records. Which steps help? Select all that apply.",
            options: [
              "Increase min_samples_leaf or regularisation strength",
              "Return only the predicted label to external callers",
              "Publish the full probability vector for transparency",
              "Rename the patient ID column",
              "Remove features the purpose does not need",
            ],
            answers: [0, 1, 4],
            feedback: [
              "Correct: less memorisation narrows the member/non-member confidence gap.",
              "Correct: coarser outputs give an attacker less signal.",
              "Full probabilities give the attacker exactly the signal the attack uses.",
              "Renaming a column changes nothing about the model's behaviour.",
              "Correct: data that is never used cannot be leaked by the model.",
            ],
            explain: "Membership inference exploits memorisation through detailed outputs. Regularise, limit outputs and minimise data.",
          },
          {
            type: "fill",
            prompt: "A feature's PSI between training and last week is 0.31. Under the common rule of thumb, this is a ____ shift.",
            accept: ["major", "large", "significant"],
            explain: "PSI above 0.25 is conventionally read as a major shift; below 0.1 as stable.",
          },
          {
            type: "debug",
            prompt: "This per-group evaluation reports misleading recall for each group. Click the faulty line.",
            language: "python",
            code: `for g in ["A", "B"]:
    m = groups == g
    tp = ((pred == 1) & (y == 1) & m).sum()
    fn = ((pred == 0) & (y == 1)).sum()
    print(g, "recall", tp / (tp + fn))`,
            answerLine: 4,
            fix: "    fn = ((pred == 0) & (y == 1) & m).sum()",
            explain: "False negatives are counted across all groups instead of within group g, so each group's recall uses the wrong denominator.",
          },
          {
            type: "single",
            prompt: "Which model card statement is most useful to someone deciding whether to use the model on a new population?",
            options: [
              "State-of-the-art accuracy on our benchmark",
              "Validated by our data science team",
              "Recall drops from 0.84 to 0.61 for patients over 80; the training data had few of them",
              "Built with the latest machine learning techniques",
            ],
            answer: 2,
            feedback: [
              "A headline score without population, metric details or limitations does not help the decision.",
              "Who validated it says nothing about where it fails.",
              "Correct. A specific, measured limitation with its likely cause lets a user judge fit for their population.",
              "Technique says nothing about performance on any population.",
            ],
            explain: "Concrete, measured limitations are what users need to decide whether a model fits their setting.",
          },
        ],
      },
    },
  ],
  project: {
    title: "An end-to-end classifier with an honest model card",
    brief: `Build, evaluate and document a binary classifier on scikit-learn's bundled breast cancer dataset (\`load_breast_cancer\`), working as if the model would support a real screening decision. The point is not the highest score. It is a model whose score you can defend, whose limits you have measured, and whose documentation a careful reviewer would trust.

You will use every module: frame the task and its error costs (Module 1); build a leakage-safe pipeline (Module 2); compare and tune model families and choose a threshold from costs (Module 3); evaluate with ROC and PR curves, calibration, learning curves and uncertainty (Module 4); and analyse slices, a simulated shift and membership-inference risk before writing a model card (Module 5).

The dataset is public and bundled with scikit-learn, so no personal data is collected. It has no demographic attributes, so for the slice analysis you define subgroups from the features themselves and say clearly that these are not demographic groups. For example, use terciles of mean symmetry or mean fractal dimension, with the cut points taken from the training data. Avoid tumour size: the smallest tumours are nearly all benign and the largest nearly all malignant, so recall or false positive rate would rest on a handful of cases. Everything runs on an ordinary laptop in minutes.

Deliver a single script or notebook that runs end to end from a fresh environment, a short results log, and a model card of one to two pages. The Academy can't run your code, so use the milestones and test cases to check your own work, and ideally ask someone else to review the model card against the rubric.`,
    requirements: [
      "A framing note states the positive class (malignant; the dataset codes it as 0, so create y = (target == 0).astype(int) before modelling so that 1 means malignant), the prediction-time assumption, a majority-class baseline score, and rough costs for false negatives and false positives",
      "A stratified test set is held out at the start with a fixed seed and not read until the final evaluation. The slice, shift and membership analyses may reuse it afterwards, but the model and threshold do not change once it has been read",
      "All preprocessing lives inside a scikit-learn Pipeline, and every cross-validation call receives the whole pipeline",
      "At least two model families (one regularised linear model and one tree ensemble) are compared on identical repeated stratified folds, reporting mean, standard deviation and paired wins",
      "Hyperparameters are tuned with cross-validation on the training data, and the chosen procedure has an honest estimate from nested CV or the test set",
      "The decision threshold is chosen from the stated costs using out-of-fold predictions, and test precision and recall at that threshold are reported with bootstrap intervals",
      "Calibration is checked with a reliability table and Brier score, and a learning curve is reported",
      "The limitations analysis covers per-slice metrics, the effect of a simulated measurement shift, and a confidence-gap membership-inference check",
      "A model card covers intended use, data, evaluation with uncertainty, limitations, privacy and monitoring, and the run records library versions, seeds and a data fingerprint",
    ],
    milestones: [
      {
        id: "frame-and-split",
        title: "Frame the task and split the data",
        description: "Write the framing note and create a held-out test set before looking at any model results.",
        checks: [
          "The note names the positive class, the labels are recoded so that 1 means malignant, and the note gives the costs of each error and the majority-class baseline accuracy and recall",
          "The test set is stratified, seeded and saved (or reproducible from the seed), and no later step reads it until the final evaluation",
          "The data fingerprint, library versions and seeds are written to a run log",
        ],
      },
      {
        id: "pipeline-and-comparison",
        title: "Build pipelines and compare model families",
        description: "Wrap preprocessing and models in pipelines and compare them fairly on the training data.",
        checks: [
          "Each candidate is a Pipeline, and nothing is fitted outside cross-validation",
          "The comparison uses RepeatedStratifiedKFold with the same splits for every model",
          "Results show mean, standard deviation and paired wins for each pair of models",
        ],
      },
      {
        id: "tune-and-threshold",
        title: "Tune and choose an operating threshold",
        description: "Tune the chosen family and set a threshold from your costs.",
        checks: [
          "The search grid is reported, and no best value sits on the edge of the grid without the grid being extended",
          "A nested CV estimate is reported next to the inner best score, and the difference between them is discussed",
          "Calibration is checked on out-of-fold training predictions, and any recalibration is added before the threshold is chosen",
          "The threshold minimising expected cost on out-of-fold predictions is reported with the number of cases it would flag",
        ],
      },
      {
        id: "evaluate-honestly",
        title: "Evaluate on the test set, once",
        description: "Run the final model on the untouched test set and report the results with their uncertainty.",
        checks: [
          "Test ROC-AUC, average precision, and precision and recall at the chosen threshold are reported with bootstrap intervals",
          "A reliability table and Brier score are reported on the test set for the final model, with no further changes to the model or threshold",
          "A learning curve shows whether more data would be likely to help",
        ],
      },
      {
        id: "limitations-and-card",
        title: "Analyse limitations and write the model card",
        description: "Measure where the model is weaker and document it honestly.",
        checks: [
          "Recall and false positive rate are reported for at least three feature-defined slices, with the number of malignant and benign cases in each slice",
          "A simulated shift (for example, adding measurement noise or rescaling one feature on the test set) is applied and its effect reported",
          "The mean confidence on training versus test records and a threshold-attack accuracy are reported",
          "The model card's limitations section lists at least three specific, measured weaknesses",
        ],
      },
    ],
    testCases: [
      {
        name: "Shuffled-label leakage test",
        steps: "Rerun your full cross-validated evaluation with the training labels randomly permuted (fixed seed).",
        expected: "ROC-AUC falls to about 0.5 and accuracy to the majority-class rate or several points below it. A clearly higher score means something outside the pipeline is leaking label information.",
      },
      {
        name: "Reproducibility test",
        steps: "Run the whole script twice from a fresh environment created from your lock file.",
        expected: "Every reported number is identical, and the run logs record the same data fingerprint, versions and seeds.",
      },
      {
        name: "Threshold cost test",
        steps: "Recompute expected cost on the out-of-fold predictions at your chosen threshold and at 0.5, using your stated costs.",
        expected: "Your threshold's cost is no higher than at 0.5. If your costs make false negatives much more expensive, expect a threshold below 0.5. If it is not, explain why: on a dataset this small, one or two cases can move the best threshold.",
      },
      {
        name: "Model card review",
        steps: "Give the model card to someone who has not seen your code and ask them what the model is for, how good it is, and when they should not trust it.",
        expected: "They can answer all three from the card alone, including a stated uncertainty and at least one specific situation where the model is weaker.",
      },
    ],
    rubric: [
      {
        criterion: "Leakage-safe, reproducible engineering",
        levels: {
          excellent: "Every fitted step is inside the pipeline, the test set influences no modelling choice, the run is reproducible from a lock file and seeds, and the shuffled-label test returns chance-level scores.",
          proficient: "Pipelines and a held-out test set are used correctly, but versions, seeds or the data fingerprint are only partly recorded.",
          developing: "Some preprocessing is fitted outside cross-validation, or the test set influenced modelling choices.",
        },
      },
      {
        criterion: "Model comparison and tuning",
        levels: {
          excellent: "Model families are compared on identical repeated folds with spread and paired wins; tuning is nested or otherwise honestly estimated; the simpler model is preferred when differences are within noise.",
          proficient: "Models are compared with cross-validation and tuned sensibly, but spread or pairing is missing.",
          developing: "Models are compared on a single split, or the best inner tuning score is reported as expected performance.",
        },
      },
      {
        criterion: "Evaluation and decision threshold",
        levels: {
          excellent: "Metrics suit the costs and prevalence, all key figures carry intervals, calibration and learning curves are interpreted, and the threshold follows from stated costs.",
          proficient: "Appropriate metrics and a reasoned threshold are reported, but uncertainty or calibration is thin.",
          developing: "Accuracy at the default threshold is the main result, with no uncertainty.",
        },
      },
      {
        criterion: "Limitations, privacy and documentation",
        levels: {
          excellent: "Slice, shift and membership-inference results are measured and reported, and the model card states intended use, specific limitations and a monitoring plan a reviewer could act on.",
          proficient: "A model card exists with some measured limitations, but one of slices, shift or privacy is missing.",
          developing: "Limitations are generic (\"may be biased\") or the model card reads as promotion.",
        },
      },
    ],
    estimatedMinutes: 600,
    stretch: [
      "Repeat the project on the wine dataset as a three-class problem, with per-class precision and recall",
      "Replace the slice analysis with a synthetic group attribute generated in code, set up to reproduce the unequal-noise pattern from Module 5, and show how the per-group metrics respond",
      "Add a monitoring script that computes PSI for every feature between the training set and a simulated batch of shifted data",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A subscription company has three years of monthly snapshots: one row per customer per month, with a label saying whether the customer cancelled the following month. The model will score next month's customers.",
        prompt: "Which evaluation design best rehearses that use?",
        options: [
          "Random 80/20 split of all snapshot rows",
          "Train on earlier months and test on the latest months",
          "Stratified 5-fold cross-validation over all rows",
          "Hold out 20% of customers chosen at random, with all of their monthly rows, and ignore time entirely",
        ],
        answer: 1,
        feedback: [
          "Rows from later months train the model that is tested on earlier ones, and the same customer appears on both sides.",
          "Correct. Deployment predicts the future from the past, so the test months must follow the training months; separating customers as well is a further improvement.",
          "Stratifying keeps the cancellation rate but mixes past and future.",
          "Holding out customers helps with the same-customer problem but still lets the model learn from future months.",
        ],
        explain: "Match the split to deployment: a forecasting model needs a time-based split, ideally also keeping customers separate.",
      },
      {
        type: "order",
        prompt: "Put these stages of a leakage-safe modelling project in order.",
        items: [
          "Write the framing note with target, baseline and error costs",
          "Hold out a test set, split by group or time where needed",
          "Build a pipeline containing every fitted preprocessing step",
          "Compare and tune models with cross-validation on the training data",
          "Evaluate the chosen model on the test set once",
          "Document results and limitations in a model card",
        ],
        explain: "Framing defines what can be used; the test set is set aside before any modelling; fitted steps live in the pipeline; the test set is used once at the end; documentation follows the evidence.",
      },
      {
        type: "code",
        prompt: "Complete the ColumnTransformer so that columns it does not list, such as customer_id, are excluded from the model.",
        language: "python",
        code: `prep = ColumnTransformer([("num", num_pipe, numeric), ("cat", cat_pipe, categorical)], remainder="____")`,
        accept: ["drop"],
        explain: "remainder=\"drop\" (the default) removes unlisted columns; \"passthrough\" would send them, IDs included, to the model.",
      },
      {
        type: "single",
        prompt: "A support-ticket model gains a lot from a missing indicator on \"customer satisfaction score\". You discover the score is only filled in after a ticket is resolved, and the model predicts escalation when a ticket opens. What should you do?",
        options: [
          "Keep the indicator: informative missingness is a legitimate signal",
          "Replace median imputation with KNN imputation and keep the indicator",
          "Remove the score and its indicator from the features",
          "Keep the indicator but raise the decision threshold",
        ],
        answer: 2,
        feedback: [
          "Missingness is legitimate only if the same pattern exists at prediction time; here every new ticket would be missing the score.",
          "A different imputer does not change the fact that the field is recorded after the outcome.",
          "Correct. The field, and therefore its missingness, depends on what happens after prediction time, so both are target leakage.",
          "Changing the threshold does not remove information the model cannot have in production.",
        ],
        explain: "Check every feature, including missing indicators, against the prediction time. Fields filled in later leak the outcome.",
      },
      {
        type: "multi",
        prompt: "Which statements about the models in Module 3 are correct? Select all that apply.",
        options: [
          "Increasing alpha in LogisticRegression weakens regularisation",
          "Lasso can set coefficients exactly to zero",
          "Standardising features changes which splits a decision tree can make",
          "A random forest scoring 1.0 on its training data may still generalise well",
          "Gradient boosting builds trees in sequence, each fitting earlier errors",
        ],
        answers: [1, 3, 4],
        feedback: [
          "alpha multiplies the penalty, so larger alpha strengthens regularisation. The older parameter C ran the other way.",
          "Correct: the L1 penalty produces exact zeros.",
          "Tree splits depend only on the order of values, which scaling preserves.",
          "Correct: held-out performance is what matters, and forests often fit training data perfectly.",
          "Correct: that sequential error-correction is what boosting means.",
        ],
        explain: "Larger alpha means a stronger penalty; L1 selects; trees ignore monotonic scaling; forests can fit training data perfectly and still generalise; boosting is sequential.",
      },
      {
        type: "scenario",
        scenario: "A missed fraud case costs about 50 times as much as a false alarm. On validation data, threshold 0.5 gives 10 false positives and 40 false negatives; threshold 0.1 gives 400 false positives and 5 false negatives.",
        prompt: "Which threshold has the lower expected cost, in units of one false alarm?",
        options: [
          "0.5, with a cost of 2,010",
          "0.1, with a cost of 650",
          "They cost the same",
          "Cannot be decided without the ROC-AUC",
        ],
        answer: 1,
        feedback: [
          "10 × 1 + 40 × 50 = 2,010, which is higher than the alternative.",
          "Correct. 400 × 1 + 5 × 50 = 650, far below 2,010.",
          "The costs are 2,010 and 650.",
          "ROC-AUC summarises ranking; the cost comparison only needs the error counts and costs.",
        ],
        explain: "Expected cost = cost_fp × FP + cost_fn × FN. With expensive misses, the lower threshold wins despite many more false alarms.",
      },
      {
        type: "single",
        prompt: "After isotonic calibration, a model's Brier score improves from 0.203 to 0.168 but its ROC-AUC stays at 0.828. Why?",
        options: [
          "The calibration was fitted on the test set",
          "ROC-AUC is not computed from probabilities at all",
          "Brier score and ROC-AUC always move in opposite directions",
          "Calibration left the order of scores almost unchanged",
        ],
        answer: 3,
        feedback: [
          "Nothing suggests that; CalibratedClassifierCV fits on internal folds of the training data.",
          "ROC-AUC is computed from scores, but only their ranking matters.",
          "They often move together, and here one moved while the other did not.",
          "Correct. ROC-AUC depends only on ranking, and calibration mostly changes the values. Isotonic calibration can create ties, so ROC-AUC may move slightly; here it does not at three decimals.",
        ],
        explain: "ROC-AUC depends only on the ranking of scores; calibration mainly fixes their values. A strictly increasing map, such as a single sigmoid calibrator, leaves ROC-AUC exactly the same. Isotonic calibration leaves it approximately the same.",
      },
      {
        type: "fill",
        prompt: "A regression model that always predicts the training mean will have a test-set R² of about ____.",
        accept: ["0", "zero", "0.0"],
        explain: "R² compares the model with predicting the mean, so the mean predictor sits at about 0 (slightly below when the training mean differs from the test mean).",
      },
      {
        type: "debug",
        prompt: "This code is meant to report the ROC-AUC of a fitted classifier. Click the line that makes the number misleading.",
        language: "python",
        code: `model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
model.fit(X_train, y_train)
scores = model.predict(X_test)
print(roc_auc_score(y_test, scores))`,
        answerLine: 3,
        fix: "scores = model.predict_proba(X_test)[:, 1]",
        explain: "predict returns 0/1 labels at the default threshold, so the ROC curve has a single point. ROC-AUC needs continuous scores such as predict_proba.",
      },
      {
        type: "scenario",
        scenario: "A model that grades photos of manufactured parts scored 0.97 on a random test split. Most defective parts in the training data were photographed on one production line with a slightly different background.",
        prompt: "What evaluation would reveal whether the model relies on the background?",
        options: [
          "A larger random test split drawn from the same photos",
          "Hold out a production line, or test defects shot on other backgrounds",
          "Report the score with a bootstrap interval",
          "Retrain with a deeper network and check that the random split stays above 0.97",
        ],
        answer: 1,
        feedback: [
          "A larger random split shares the same background accident and would score just as well.",
          "Correct. Removing the shortcut from the test data, by holding out a line or a background, shows whether the model learned the defect or the background.",
          "An interval quantifies noise but not bias from a shortcut.",
          "A more flexible model can exploit the shortcut even more easily.",
        ],
        explain: "Shortcuts are revealed by test data in which the shortcut is absent or reversed, not by more of the same data.",
      },
      {
        type: "multi",
        prompt: "You are preparing a per-group evaluation of a model that decides who is offered a benefit. Which practices are sound? Select all that apply.",
        options: [
          "Report true and false positive rates for each group",
          "Show the sample size and an interval for each group's metrics",
          "Remove the group attribute from the evaluation data to protect privacy",
          "Check combinations of attributes where the counts allow",
          "Report selection rates only: equal rates prove fairness",
        ],
        answers: [0, 1, 3],
        feedback: [
          "Correct: error rates show who is missed and who is wrongly flagged.",
          "Correct: small groups have wide uncertainty, which readers need to see.",
          "Without the attribute, per-group evaluation is impossible; protect it with access controls instead.",
          "Correct: intersections can hide problems that single attributes do not show.",
          "Equal selection rates can coexist with very unequal error rates.",
        ],
        explain: "Per-group evaluation needs the group attribute (held securely), error rates as well as selection rates, sample sizes and intervals, and attention to intersections.",
      },
      {
        type: "single",
        prompt: "A simple confidence-threshold membership attack on your model scores 0.51 accuracy, where 0.5 is chance. What is the most accurate conclusion?",
        options: [
          "The model provably leaks nothing about its training data",
          "This attack finds little signal; stronger attacks might do better",
          "The model is underfitting and should be made more complex",
          "The training data can now be published safely",
        ],
        answer: 1,
        feedback: [
          "One weak attack failing is not a proof; formal guarantees need methods such as differential privacy.",
          "Correct. The result is reassuring evidence about this attack only, and belongs in the model card with that caveat.",
          "Low membership signal says nothing about underfitting; check held-out performance for that.",
          "The model's behaviour says nothing about whether the raw data is safe to release.",
        ],
        explain: "A failed simple attack lowers concern but does not prove privacy. Record the test and its limits.",
      },
      {
        type: "fill",
        prompt: "In scikit-learn 1.10 and later, a larger value of alpha in LogisticRegression means ____ regularisation.",
        accept: ["more", "stronger", "greater", "higher", "larger"],
        explain: "alpha multiplies the penalty, so larger alpha means stronger regularisation. It replaces C, where C = 1/alpha.",
      },
      {
        type: "short",
        prompt: "A colleague reports \"test accuracy 0.97\" for a new classifier from a single train/test split and proposes deploying it. List the evidence you would ask for before agreeing, and why each item matters.",
        modelAnswer: "I would ask for the majority-class baseline and the class balance, so 0.97 can be compared with doing nothing; metrics that match the costs, such as recall and precision at the chosen threshold or PR-AUC, rather than accuracy alone; the spread across repeated cross-validation or a bootstrap interval, because one split can be lucky; evidence that the split matches deployment (by group or time) and that every fitted step was inside a pipeline, to rule out leakage; calibration if probabilities will be used; and per-group or per-slice results plus a check for shift sensitivity, so we know where it is weaker.",
        keyPoints: [
          "Baseline and class balance for context",
          "Metrics and threshold tied to error costs, not accuracy alone",
          "Uncertainty: spread across folds or a bootstrap interval",
          "Leakage checks: split matching deployment, preprocessing inside a pipeline",
          "Per-group or slice results and shift sensitivity",
        ],
      },
    ],
  },
};
