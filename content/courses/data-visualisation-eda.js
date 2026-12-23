export default {
  id: "data-visualisation-eda",
  version: 1,
  status: "published",
  title: "Data Visualisation and Exploratory Analysis",
  subtitle: "Clean, describe and chart data honestly, then say what it means",
  summary:
    "Learn exploratory data analysis in Python: frame questions, clean messy tables, describe distributions and relationships with uncertainty, design honest accessible charts and publish findings without exposing people.",
  description: `Exploratory data analysis (EDA) is the work you do before anyone builds a model or makes a decision: you find out what a dataset actually contains, what is wrong with it and which patterns are real enough to follow up. Done well, it saves weeks of wasted modelling. Done badly, it produces confident charts that mislead.

This course follows one analysis from start to finish. You frame a question, load and inspect a table with pandas, record where the data came from and whether it was collected responsibly, and make the whole analysis reproducible. You then clean it: missing values, inconsistent types and categories, duplicates, outliers and reshaping into tidy form. With clean data you describe distributions and relationships, learn where correlation misleads, and put honest uncertainty on group comparisons with the bootstrap.

The second half is about charts and communication: choosing a chart for the question, encodings and baselines, colour and accessibility, spotting misleading charts, matplotlib's figure model, small multiples, protecting people in published aggregates, and writing an EDA report with its limitations stated plainly.

Examples use scikit-learn's bundled wine and diabetes datasets, Anscombe's published quartet and small generated datasets, so there is no data to download and nothing needs more than a laptop. Code blocks are marked as either demonstrated (run, with their real output shown) or illustrative. Exercises run in your browser using only Python's standard library, plus a few inline SVG chart exercises. Short "Try it locally" tasks let you practise pandas and matplotlib on your own machine before the capstone, which needs both.`,
  school: "cs",
  track: "Data Science",
  level: "intermediate",
  audience: "Learners who can write basic Python and want to analyse and chart real datasets carefully before modelling them.",
  updated: "2026-12",
  tags: ["data science", "exploratory data analysis", "eda", "data visualisation", "pandas", "matplotlib", "data cleaning", "statistics", "bootstrap", "charts", "accessibility", "privacy"],
  skills: [
    "Frame exploratory questions and plan an analysis",
    "Load, inspect and clean tabular data with pandas",
    "Describe distributions and relationships with robust statistics",
    "Quantify uncertainty in group comparisons with the bootstrap",
    "Design honest, accessible charts and detect misleading ones",
    "Build matplotlib figures and small multiples",
    "Publish aggregates without exposing individuals",
    "Write reproducible EDA reports with stated limitations",
  ],
  objectives: [
    "Turn a vague request into an exploratory question with a defined unit, population and measure",
    "Inspect, validate and clean a table, keeping a reproducible log of every change",
    "Summarise distributions and relationships, and explain when correlation, averages and subgroup patterns mislead",
    "Compare groups with bootstrap confidence intervals instead of bare point estimates",
    "Choose chart types, scales, baselines and colours that represent the data honestly and accessibly",
    "Communicate findings in a report that separates evidence, limitations and hypotheses for modelling",
  ],
  prerequisites: {
    courses: ["python-for-beginners"],
    knowledge: [
      "Comfortable writing Python functions, loops, lists and dictionaries",
      "Basic arithmetic with averages and percentages",
      "For the capstone: a local Python 3 install with pandas, NumPy, matplotlib and scikit-learn (optional before that, to run the demonstrated examples and the \"Try it locally\" tasks)",
    ],
  },
  resources: [
    { title: "pandas user guide", url: "https://pandas.pydata.org/docs/user_guide/index.html", note: "Official guide to loading, cleaning and reshaping tables" },
    { title: "Matplotlib quick start guide", url: "https://matplotlib.org/stable/users/explain/quick_start.html", note: "Official introduction to figures, axes and plotting" },
    { title: "NumPy documentation", url: "https://numpy.org/doc/stable/", note: "Arrays, random generators and histograms" },
    { title: "scikit-learn toy datasets", url: "https://scikit-learn.org/stable/datasets/toy_dataset.html", note: "Documentation for the bundled wine and diabetes datasets used in this course" },
    { title: "statistics — Mathematical statistics functions", url: "https://docs.python.org/3/library/statistics.html", note: "Standard-library statistics used in the exercises" },
    { title: "WCAG 2.2: Use of Color", url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html", note: "Why colour must not be the only way information is conveyed" },
  ],
  glossary: [
    { term: "Exploratory data analysis (EDA)", definition: "Investigating a dataset's contents, quality and patterns before modelling or deciding, to form and check hypotheses." },
    { term: "Unit of analysis", definition: "The thing one row is meant to describe, such as a learner, a learner-week or a transaction." },
    { term: "Provenance", definition: "A record of where data came from, who collected it, how, when and for what purpose." },
    { term: "Data minimisation", definition: "Collecting and keeping only the data needed for a stated purpose." },
    { term: "MCAR, MAR, MNAR", definition: "Missing completely at random, missing at random given observed data, and missing not at random: three mechanisms that decide whether ignoring missing values biases results." },
    { term: "Tidy data", definition: "A layout where each variable is a column, each observation is a row and each type of observational unit is a table." },
    { term: "Robust statistic", definition: "A summary, such as the median or interquartile range, that changes little when a few extreme values are added." },
    { term: "Interquartile range (IQR)", definition: "The distance between the 25th and 75th percentiles; the spread of the middle half of the data." },
    { term: "Pearson correlation", definition: "A number from -1 to 1 measuring how well a straight line describes the relationship between two numeric variables." },
    { term: "Simpson's paradox", definition: "A pattern that appears in combined data but reverses or disappears within every subgroup." },
    { term: "Multiple comparisons", definition: "Testing many hypotheses at once, which makes some false positives almost certain unless you adjust for it." },
    { term: "Bootstrap", definition: "Estimating the uncertainty of a statistic by recomputing it on many resamples drawn with replacement from the data." },
    { term: "Encoding", definition: "The visual property, such as position, length, angle, area or colour, used to represent a data value." },
    { term: "Small multiples", definition: "A grid of small charts with the same axes and design, one per subgroup, for side-by-side comparison." },
    { term: "Small-cell suppression", definition: "Hiding counts below a threshold in published tables or charts so that individuals cannot be singled out." },
  ],
  modules: [
    {
      id: "starting-an-analysis",
      title: "Starting an analysis",
      summary: "Frame a question, inspect a table, record where the data came from and make the analysis reproducible from the first line.",
      lessons: [
        {
          id: "framing-exploratory-questions",
          title: "Framing an exploratory question",
          objectives: [
            "Distinguish descriptive, exploratory, predictive and causal questions",
            "Define the unit of analysis, population and measure for a question",
            "Write an analysis plan before opening the data",
          ],
          body: `Exploratory data analysis (EDA) is the first look at a dataset: what is in it, what is wrong with it and which patterns might be worth a closer study. It is tempting to treat this as open-ended browsing. That is the most common misconception about EDA: that you should "let the data speak" by plotting everything and seeing what jumps out. Data does not speak. If you plot fifty combinations of columns, some will show striking patterns purely by chance, and you will not be able to tell those apart from real ones. A written question is what keeps exploration honest.

## Four kinds of question

Before touching the data, decide which kind of question you are asking, because each needs different evidence.

| Kind | Example | What can answer it |
|---|---|---|
| Descriptive | How many learners finished a lesson last week? | Counting and summarising the data you have |
| Exploratory | Do completion rates differ between learners who study in the morning and the evening? | Comparisons and charts, treated as leads to follow up |
| Predictive | Which learners are likely to stop using the app next month? | A model tested on data it has not seen |
| Causal | Would sending a reminder at 7 pm *make* learners finish more lessons? | An experiment or a carefully designed study |

EDA answers descriptive questions and generates exploratory leads. It cannot, on its own, answer a causal question. If morning learners finish more lessons, that might be because mornings help, or because the people who choose mornings are already more organised. Writing down the kind of question stops you drifting from "is associated with" to "causes" by the time you write the report.

## Unit, population and measure

A vague request such as "look at how people use the study app" becomes workable when you pin down three things.

- **Unit of analysis**: what one row should describe. A learner? A learner in one week? A single study session? The answer changes every average you compute. The mean session length and the mean of each learner's typical session length are different numbers when some learners log far more sessions than others.
- **Population**: who the conclusion is about. Active users this term? Everyone who ever signed up? If your data only contains people who are still using the app, it cannot tell you about people who left.
- **Measure**: the exact quantity. "Engagement" is not a column. "Lessons completed per active week" is.

## A worked example

A course team asks: "Are evening learners less successful?" Here is that request turned into a plan you could hand to a colleague.

1. **Question (exploratory):** Among learners active this term, does the share of started lessons that are completed differ between sessions that begin before 12:00 and sessions that begin after 18:00?
2. **Unit:** a study session. Each learner's sessions will also be summarised so that a few very active learners cannot dominate.
3. **Measure:** completion rate = completed lessons / started lessons, per group.
4. **Comparison:** morning sessions against evening sessions, with an uncertainty interval rather than a bare difference. Because one learner logs many sessions, the interval must treat learners, not sessions, as the independent unit (Module 3 shows why).
5. **Out of scope:** whether studying in the evening *causes* lower completion. A difference here is a lead for an experiment, not a finding about cause.
6. **What would change my mind:** if the difference disappears once we compare within each course, it is probably a course-mix effect, not a time-of-day effect.

Step 6 matters. Deciding in advance what result would weaken your lead is the cheapest protection against seeing only what you hoped to see.

:::tip Keep a question log
Write each question you explore in a short log, including the ones that led nowhere. When you later report "evening sessions complete less often", the log shows how many other comparisons you also tried. You will see in Module 3 why that number matters.
:::

## Why this comes first

Every later step in this course depends on the plan. Cleaning decisions depend on the unit (are two identical rows a duplicate session or two real sessions?). The right chart depends on the comparison. Privacy decisions depend on the population and how small its groups are. Ten minutes spent framing the question saves hours of cleaning columns you never needed.`,
          keyTerms: [
            { term: "Exploratory question", definition: "A question that looks for patterns or differences to follow up, without claiming cause." },
            { term: "Unit of analysis", definition: "What one row describes, such as a session, a learner or a learner-week." },
            { term: "Population", definition: "The group a conclusion is meant to describe." },
          ],
          exercise: {
            type: "classify",
            title: "What kind of question is it?",
            prompt: "Sort each question by the kind of evidence needed to answer it.",
            categories: ["Descriptive", "Exploratory", "Causal"],
            items: [
              { text: "How many wine samples in the dataset come from each cultivar?", category: "Descriptive" },
              { text: "What was the median session length last month?", category: "Descriptive" },
              { text: "Do learners on mobile complete a different share of lessons from learners on laptops?", category: "Exploratory" },
              { text: "Is alcohol content related to colour intensity across the wine samples?", category: "Exploratory" },
              { text: "Would shortening lessons to five minutes increase completion?", category: "Causal" },
              { text: "Does adding a progress bar make learners return more often?", category: "Causal" },
            ],
            explain: "Descriptive questions are answered by counting and summarising what is there. Exploratory questions compare groups or variables to find leads. Causal questions ask what would happen under an intervention, which needs an experiment or a study designed for cause, not EDA alone.",
          },
          check: [
            {
              type: "scenario",
              scenario: "An analyst finds that learners who use the app's dark mode complete 12% more lessons. Their draft report says \"Dark mode improves completion\".",
              prompt: "What is the most accurate revision?",
              options: [
                "Report it as an association and propose an experiment",
                "State that dark mode improves completion by 12 per cent",
                "Conclude that dark mode has no real effect on completion at all",
                "Say dark mode probably improves completion for most",
              ],
              answer: 0,
              feedback: [
                "Correct. EDA can report the association and propose an experiment; the people who choose dark mode may differ in other ways.",
                "This is the causal claim the data cannot support: learners chose dark mode themselves, so other differences could explain the gap.",
                "Nothing in an observational comparison shows the effect is zero either; the honest statement is about association.",
                "Adding \"probably\" and \"most\" softens the claim but still asserts cause, which an observational comparison cannot establish.",
              ],
              explain: "Observational EDA supports statements about association. Claims about what an intervention would do need an experiment or a design built for causal inference.",
            },
            {
              type: "single",
              prompt: "A dataset has one row per study session. Some learners logged 300 sessions and most logged fewer than 20. You want to describe the typical learner's session length. What should you do?",
              options: [
                "Take the mean of session length across all of the rows",
                "Summarise per learner, then across learners",
                "Delete every learner who logged more than 20 sessions",
                "Take the median of session length across all rows",
              ],
              answer: 1,
              feedback: [
                "Averaging rows weights each learner by how many sessions they logged, so the very active learners dominate the answer.",
                "Correct. Changing the unit of analysis to the learner gives each person equal weight in a question about the typical learner.",
                "Deleting real, active learners throws away valid data and changes the population you describe.",
                "The median resists very long sessions, but every row still counts once, so the most active learners dominate the answer.",
              ],
              explain: "The question is about learners, so the learner should be the unit. Aggregate sessions to one value per learner, then summarise those values.",
            },
          ],
          takeaways: [
            "Write the question, its kind, unit, population and measure before opening the data.",
            "EDA describes and generates leads; it does not establish cause.",
            "Decide in advance what result would weaken your lead, and log every comparison you try.",
          ],
        },
        {
          id: "loading-and-inspecting-tables",
          title: "Loading and inspecting tables with pandas",
          objectives: [
            "Load a bundled dataset into a pandas DataFrame",
            "Run a standard first inspection: shape, types, missing values, counts and ranges",
            "Explain why the first rows of a file are not a fair sample of it",
          ],
          body: `Once you have a question, your first job is to find out what the table really contains. Do not trust the column names, the documentation or a colleague's description until you have checked. This lesson gives you a short inspection routine you can run on any table in a minute.

## The bundled wine dataset

Throughout the course you will meet scikit-learn's bundled datasets, which ship with the library and need no download. The wine dataset records 13 chemical measurements of 178 wine samples in three classes. Its documentation says the wines were grown in the same region of Italy by three different cultivators; the classes are usually described as three cultivars (grape varieties), which is the word this course uses. Loading it with \`as_frame=True\` returns a pandas DataFrame.

\`\`\`python
# Demonstrated (Python 3.13, pandas 3.1, scikit-learn 1.10)
from sklearn.datasets import load_wine

wine = load_wine(as_frame=True)
df = wine.frame
print(df.shape)
print(df.dtypes.astype(str).value_counts().to_dict())
print(int(df.isna().sum().sum()), "missing cells")
print(df["target"].value_counts().sort_index().to_dict())
print(df[["alcohol", "proline"]].describe().round(1).loc[["mean", "min", "max"]])
\`\`\`

\`\`\`text
(178, 14)
{'float64': 13, 'int64': 1}
0 missing cells
{0: 59, 1: 71, 2: 48}
      alcohol  proline
mean     13.0    746.9
min      11.0    278.0
max      14.8   1680.0
\`\`\`

Read each line as an answer to a question you should always ask.

1. **How big is it?** \`shape\` gives (rows, columns): 178 samples and 14 columns (13 measurements plus \`target\`, the cultivar label).
2. **What types are the columns?** Thirteen are floating-point numbers and one is an integer. In a real file, this is where problems appear: a column of numbers stored as text because one cell says "unknown", or dates read as strings.
3. **How much is missing?** None here, which is unusual. Real data almost always has gaps.
4. **How are categories distributed?** The three cultivars are unequal: 59, 71 and 48. An unbalanced split matters for every later comparison.
5. **Are the ranges plausible?** Alcohol runs from 11.0 to 14.8 (percent by volume), which is believable for wine. Proline, an amino acid, runs from 278 to 1680, on a completely different scale. Columns on different scales cannot share one chart axis without some thought.

## The head() misconception

Many people start with \`df.head()\` and decide the data "looks fine". The first five rows are not a sample: they are whatever happened to be written first. Files are often sorted, by date, by ID or, as in this dataset, by class. In the wine data, every row of cultivar 0 comes before any row of cultivar 1, so \`head()\` shows only one cultivar. A missing-value problem that starts in March is invisible in the January rows at the top.

Use these instead:

- \`df.sample(5, random_state=0)\` for a reproducible random look at rows.
- \`df.isna().sum()\` for missing values in every column.
- \`df.describe()\` for numeric ranges, and \`df.describe(include="all")\` to include text columns.
- \`df["col"].value_counts(dropna=False)\` for categories, including how many are missing.

## Text columns in pandas 3

From pandas 3, text columns read from a file use a dedicated string type, shown as \`str\` in \`dtypes\`, rather than the general \`object\` type older tutorials show. Some numeric code, such as \`.mean()\`, fails on a text column, which is a useful warning that the column was not parsed as numbers. Do not rely on it: \`.sum()\` joins the strings and \`.max()\` compares them alphabetically, both without an error. Check \`dtypes\` before computing anything.

## What to write down

Inspection results belong in your analysis notes, not just on your screen. A short data dictionary is enough: one line per column with its type, unit, range, missing count and any surprise. This becomes the starting point of the cleaning log you will build in Module 2, and it is often the most useful page of an EDA report for the next person who uses the data.

:::note Without pandas
The exercises in this course run in your browser with only Python's standard library. The same inspection routine works there with the \`csv\` module: count rows, collect column names and count empty cells. The questions are the same, whatever tool you use.
:::

:::example Try it locally
The capstone uses pandas on your own machine, so it is worth practising now. Install pandas, NumPy, matplotlib and scikit-learn, and run the example above. Then print how many different cultivars appear in \`df.head(59)\` and in \`df.sample(59, random_state=0)\`. You should get 1 for the first rows and 3 for the random sample.
:::`,
          keyTerms: [
            { term: "DataFrame", definition: "pandas' two-dimensional table with labelled rows and columns." },
            { term: "dtype", definition: "The data type pandas stores for a column, such as float64, int64 or str." },
            { term: "Data dictionary", definition: "A table describing each column: its meaning, type, unit, range and quirks." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Profile a CSV with the standard library",
            prompt: `Write \`profile(text)\` that takes CSV text with a header row and returns a dictionary with:

- \`"rows"\`: the number of data rows (not counting the header)
- \`"columns"\`: the list of column names in file order
- \`"missing"\`: a dictionary mapping each column name to how many cells are missing

Treat a cell as missing if, after stripping spaces, it is empty or equals \`NA\` or \`n/a\` (any capitalisation). Use \`csv.DictReader\` with \`io.StringIO\`.`,
            starter: `import csv
import io

SESSIONS = """learner,minutes,device
a1,25,mobile
a2,,laptop
a3,40,NA
a4,n/a,mobile
"""

def profile(text):
    # your code here
    return {}

print(profile(SESSIONS))
`,
            solution: `import csv
import io

SESSIONS = """learner,minutes,device
a1,25,mobile
a2,,laptop
a3,40,NA
a4,n/a,mobile
"""

MISSING = {"", "na", "n/a"}

def profile(text):
    reader = csv.DictReader(io.StringIO(text))
    columns = list(reader.fieldnames)
    missing = {name: 0 for name in columns}
    rows = 0
    for record in reader:
        rows += 1
        for name in columns:
            value = (record[name] or "").strip().lower()
            if value in MISSING:
                missing[name] += 1
    return {"rows": rows, "columns": columns, "missing": missing}

print(profile(SESSIONS))
`,
            tests: [
              { name: "counts data rows", check: "profile(SESSIONS)['rows'] == 4" },
              { name: "keeps column order", check: "profile(SESSIONS)['columns'] == ['learner', 'minutes', 'device']" },
              { name: "counts empty and n/a cells", check: "profile(SESSIONS)['missing'] == {'learner': 0, 'minutes': 2, 'device': 1}" },
              { name: "handles other capitalisation and spaces", check: "profile('x,y\\n N/A ,1\\n2, na\\n')['missing'] == {'x': 1, 'y': 1}" },
            ],
            hints: [
              "csv.DictReader(io.StringIO(text)) gives one dictionary per row, and reader.fieldnames holds the header.",
              "Normalise each cell with .strip().lower() before comparing with a set of missing markers.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A colleague opens a 40,000-row export of app sessions, runs `df.head()` and says: \"No missing values, and every session is on mobile. Looks clean.\" The export is sorted by date.",
              prompt: "What is the best response?",
              options: [
                "Agree with them: five clean rows at the top of the export suggest the whole file is clean",
                "Run head(50) instead, which is a large enough sample",
                "Check df.isna().sum(), value_counts on device and a random sample of rows",
                "Sort by device and look at the first rows again",
              ],
              answer: 2,
              feedback: [
                "The first rows are the earliest sessions, not a sample; problems that start later in the file are invisible there.",
                "Fifty rows from the top are still the earliest sessions, so they are no fairer a sample than five.",
                "Correct. Whole-column summaries and a random sample look at the entire file instead of its first few lines.",
                "Re-sorting only changes which rows come first; it still shows a handful of rows, not a summary of all of them.",
              ],
              explain: "head() shows whatever was written first. Use whole-table summaries (isna().sum(), value_counts, describe) and a reproducible random sample.",
            },
            {
              type: "single",
              prompt: "In pandas 3, `df.dtypes` shows `str` for a column called `price` that you expected to hold numbers. What does this most likely tell you?",
              options: [
                "Prices are stored as text, probably from some cells that are not valid numbers",
                "Prices are numbers, but some empty cells turned the column to text",
                "The column is fine; str is pandas 3's name for float64",
                "Prices are a mix of whole numbers and decimal numbers",
              ],
              answer: 0,
              feedback: [
                "Correct. A stray value such as \"unknown\" or \"12,50\" makes pandas read the whole column as text; find those cells before computing.",
                "Empty cells alone don't do this: a numeric column with gaps is read as float64, with NaN in the gaps.",
                "str is the string dtype; numeric columns show float64 or int64.",
                "A mix of whole numbers and decimals is read as float64. A text dtype means at least one cell could not be read as a number.",
              ],
              explain: "A text dtype on an expected numeric column is a sign of unparseable values. Locate them with pd.to_numeric(..., errors=\"coerce\") and inspect the rows that become missing.",
            },
          ],
          takeaways: [
            "Run the same inspection every time: shape, dtypes, missing counts, category counts and ranges.",
            "head() shows the start of a file, not a sample; use whole-column summaries and sample(random_state=...).",
            "Record what you find in a data dictionary that later becomes your cleaning log.",
          ],
          resources: [
            { title: "pandas: 10 minutes to pandas", url: "https://pandas.pydata.org/docs/user_guide/10min.html", note: "Official quick tour of DataFrame inspection" },
            { title: "Wine recognition dataset", url: "https://scikit-learn.org/stable/datasets/toy_dataset.html#wine-recognition-dataset", note: "Documentation for load_wine" },
          ],
        },
        {
          id: "provenance-consent-and-collection",
          title: "Provenance, consent and responsible collection",
          objectives: [
            "Record a dataset's provenance before analysing it",
            "Explain how the way data was collected limits what it can show",
            "Apply purpose limitation and data minimisation to an analysis",
          ],
          body: `Every dataset was produced by someone, for some reason, by some process. Those three facts limit what the data can tell you and whether you should be using it at all. Recording them is called documenting **provenance**, and it is part of the analysis, not paperwork after it.

## Five provenance questions

Before you analyse a dataset, write short answers to these:

1. **Who collected it?** An organisation, a research team, an app's logging system?
2. **How?** A survey, sensors, administrative records, scraping, manual entry?
3. **When, and over what period?** Data from one month may not describe another.
4. **For what purpose, and under what terms?** What were the people in it told? What licence covers reuse?
5. **What was changed since?** Has anyone filtered, merged or corrected it?

For scikit-learn's wine dataset, the documentation states that it is a copy of a dataset from the UCI Machine Learning Repository and that the measurements are the results of a chemical analysis of wines grown in the same region of Italy by three different cultivators. That is enough to warn you that conclusions about "wine" in general would be overreach: the data covers one region and three classes of wine.

## Collection shapes the answer

The way data was gathered decides which conclusions it can support. This is often called **selection bias**: the rows you have are not a fair picture of the population you care about.

- A survey sent to current app users cannot tell you why people stopped using the app, because those people are not in it.
- Ratings left voluntarily over-represent people with strong opinions.
- Sensor data from devices people chose to buy describes those buyers, not everyone.

A common misconception is that more rows fix this. They do not. A million self-selected survey replies describe the people who reply to surveys very precisely; they still say little about the people who do not.

## Consent and purpose limitation

If the data describes people, ask what they agreed to. **Purpose limitation** means data collected for one purpose should not be reused for an unrelated one that people would not reasonably expect. Study-session logs collected to sync a learner's progress across devices were not collected to rank learners for a scholarship.

Another misconception is that "public" means "fine to use for anything". Forum posts may be publicly visible, but the people who wrote them did not agree to be studied, quoted or profiled, and combining public pieces can reveal things none of them revealed alone. Public availability answers whether you *can* access data, not whether this use is fair.

## Data minimisation in practice

**Data minimisation** means collecting and keeping only what the question needs. It is also good analysis practice: fewer columns, fewer mistakes, less to protect.

Take the plan from the first lesson, comparing morning and evening completion rates. You need a session start time, lessons started and completed, a course identifier and a pseudonymous learner ID, so that sessions can be summarised per learner. You do not need names, email addresses or precise locations. A full date of birth is not needed either; if age might matter, an age band will do. If those fields arrive in an export anyway, drop or coarsen them at the very first step of your script, before any analysis, and say so in your notes.

| Field in the export | Needed for the question? | Action |
|---|---|---|
| Session start time | Yes | Keep |
| Lessons started / completed | Yes | Keep |
| Course ID | Yes (to check course mix) | Keep |
| Pseudonymous learner ID | Yes (to group sessions by learner) | Keep |
| Email address | No | Drop |
| Date of birth | Not as is | Coarsen to an age band, or drop |
| GPS coordinates | No | Drop |

Privacy has its own course: [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics) covers impact assessments, k-anonymity and differential privacy in depth. In this course you will meet privacy twice more, in cleaning and in publishing charts with small groups.

:::warning Write it down
If you cannot answer the provenance questions, say so in your report. "Origin of the 2023 export unknown; possibly filtered" is useful information for anyone who relies on your conclusions.
:::`,
          keyTerms: [
            { term: "Provenance", definition: "Where data came from, who collected it, how, when and for what purpose." },
            { term: "Selection bias", definition: "Distortion caused when the rows you have are not representative of the population you want to describe." },
            { term: "Purpose limitation", definition: "Using personal data only for purposes compatible with the one it was collected for." },
          ],
          exercise: {
            type: "classify",
            title: "Keep, or drop before analysis?",
            prompt: "Your question: do completion rates differ between morning and evening study sessions, and does the difference hold within each course? Sort each field in the export.",
            categories: ["Keep for this question", "Drop or coarsen first"],
            items: [
              { text: "Session start timestamp", category: "Keep for this question" },
              { text: "Lessons completed in the session", category: "Keep for this question" },
              { text: "Course identifier", category: "Keep for this question" },
              { text: "Learner's email address", category: "Drop or coarsen first" },
              { text: "Learner's full date of birth", category: "Drop or coarsen first" },
              { text: "Device GPS coordinates", category: "Drop or coarsen first" },
              { text: "Pseudonymous learner ID (to summarise per learner)", category: "Keep for this question" },
            ],
            explain: "Keep only what the question needs. A pseudonymous ID is needed to summarise per learner; email, exact birth date and location are not needed and add risk, so drop them or coarsen them (for example to an age band) at the start of the script.",
          },
          check: [
            {
              type: "single",
              prompt: "A team surveys current subscribers to learn why customers cancel. They receive 20,000 replies. What is the main limitation?",
              options: [
                "Happier subscribers may be likelier to reply",
                "The people who cancelled are not in the survey",
                "Some subscribers may have sent more than one reply",
                "The replies need to be weighted by subscription length",
              ],
              answer: 1,
              feedback: [
                "That could tilt the replies, but the larger gap is that nobody who cancelled was asked at all, even if every subscriber replied.",
                "Correct. This is selection bias: the population of interest (people who cancelled) is excluded by how the data was collected.",
                "Repeat replies are worth checking, but removing them still leaves a survey of current subscribers only.",
                "Weighting can adjust for known imbalances among respondents, but it cannot recover people who were never asked.",
              ],
              explain: "More rows do not fix selection bias. Collection decides which population the data can describe.",
            },
            {
              type: "multi",
              prompt: "Which of these belong in a dataset's provenance notes? Select all that apply.",
              options: [
                "Who collected the data and by what method",
                "The period the data covers",
                "What the people in it were told about its use",
                "The cleaning rules you plan to add next",
                "Filters or merges applied before you received it",
                "The summary statistics you intend to report",
              ],
              answers: [0, 1, 2, 4],
              feedback: [
                "Correct: the collector and method decide what biases to expect.",
                "Correct: the coverage period limits which times your conclusions describe.",
                "Correct: consent and stated purpose decide which uses are fair.",
                "Your planned cleaning belongs in the script and its log. Provenance covers what happened before the data reached you.",
                "Correct: earlier processing can silently remove rows or change values.",
                "Your choice of statistic is part of the analysis, not the data's history.",
              ],
              explain: "Provenance records the data's origin and history: collector, method, period, purpose and terms, and any processing since collection.",
            },
          ],
          takeaways: [
            "Record who collected the data, how, when, for what purpose and what was changed since.",
            "Collection method limits conclusions; more rows do not fix selection bias.",
            "Publicly visible is not the same as fair to use; apply purpose limitation and data minimisation.",
          ],
          resources: [
            { title: "Selection bias", url: "https://en.wikipedia.org/wiki/Selection_bias", note: "Overview of how collection distorts samples" },
          ],
        },
        {
          id: "reproducible-analysis-scripts",
          title: "Reproducible analysis scripts",
          objectives: [
            "Structure an analysis as a script that runs top to bottom",
            "Seed random operations and make them independent of input order",
            "Fingerprint input data so you can tell when it has changed",
          ],
          body: `An analysis is **reproducible** when someone else, or you in six months, can run it again from the raw data and get the same numbers. That sounds like a nicety. In practice it is how mistakes get found: if nobody can rerun your analysis, nobody can check it, and if you cannot rerun it yourself, you cannot update it when the data changes.

## Scripts, not sequences of clicks

Three habits break reproducibility more than any others.

- **Editing data by hand.** Fixing a typo directly in a spreadsheet leaves no record. Put every correction in code, so the raw file stays untouched and the change is visible.
- **Running cells out of order.** Notebooks let you run cell 7, edit cell 3, and run cell 7 again. The variables in memory no longer match the code on screen. Before you trust a notebook, restart it and run every cell from the top, or keep the analysis in a plain script.
- **Hidden state.** A file path that only exists on your laptop, or a variable you defined in a cell you later deleted.

A reproducible EDA script has a predictable shape: load the raw data, record a fingerprint of it, apply cleaning steps that each log what they changed, compute summaries, save charts, and print the key numbers. Each step reads the previous step's output, never something you typed by hand.

## Seeds and their limits

Random sampling and the bootstrap (Module 3) use random numbers. A **seed** fixes the starting point of the random number generator so the same "random" choices come out every run.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, pandas 3.1)
import hashlib
import numpy as np
import pandas as pd

def make_sample(seed):
    rng = np.random.default_rng(seed)
    return pd.DataFrame({"minutes": rng.integers(5, 60, size=6)})

def fingerprint(df):
    data = df.to_csv(index=False).encode("utf-8")
    return hashlib.sha256(data).hexdigest()[:12]

print(fingerprint(make_sample(0)), fingerprint(make_sample(0)))
print(fingerprint(make_sample(1)))
print(make_sample(0)["minutes"].tolist())
\`\`\`

\`\`\`text
7539f239c486 7539f239c486
1f659fc44f57
[51, 40, 33, 19, 21, 7]
\`\`\`

The same seed produced identical data, shown by identical fingerprints; a different seed produced different data. The fingerprint is a short SHA-256 hash of the table's contents: if a single value changes, the hash changes. Printing it at the top of your output lets a reader confirm they ran your analysis on the same data you did.

The misconception to avoid is "I set a seed, so my analysis is reproducible." A seed fixes the sequence of random numbers. It does not fix what those numbers are applied to. If you shuffle or sample rows and the input arrives in a different order next time (a database query without \`ORDER BY\`, or items collected from a Python \`set\`), the same random numbers pick different rows. Sort the input on a stable key before sampling. Library versions matter too: a new version may change an algorithm's default. Record the versions you used at the top of your report.

## A checklist for every analysis

1. Raw data is read-only; the script never overwrites it.
2. The script runs top to bottom in a fresh session with no manual steps.
3. Every random operation uses an explicit seed, applied to input sorted on a stable key.
4. The data fingerprint and library versions are printed or saved.
5. Every cleaning step records how many rows or values it changed.
6. Charts are saved by the script, not exported by hand.

:::tip Seeds in the standard library
In plain Python, create your own generator with \`rng = random.Random(42)\` and call \`rng.sample(...)\` or \`rng.choice(...)\`. This keeps your randomness separate from any other code that uses the shared \`random\` module.
:::

Reproducibility is also your defence in Module 3, where you will see how easily a pattern appears by chance. If every step is scripted, you can rerun the whole analysis on fresh data and see whether a pattern survives.`,
          keyTerms: [
            { term: "Reproducible analysis", definition: "An analysis that produces the same results when rerun from the same raw data and code." },
            { term: "Seed", definition: "A value that fixes the starting state of a random number generator." },
            { term: "Fingerprint (hash)", definition: "A short value computed from data that changes if any part of the data changes." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A sample that does not depend on input order",
            prompt: `Write \`sample_ids(ids, k, seed)\` that returns \`k\` IDs chosen at random without replacement.

It must be reproducible: the same IDs and seed always give the same result, **even if the IDs arrive in a different order**. Sort the IDs first, then use your own \`random.Random(seed)\` generator and its \`sample\` method. Return the chosen IDs as a list in the order \`sample\` returns them.`,
            starter: `import random

IDS = ["L07", "L02", "L11", "L05", "L01", "L09", "L03"]

def sample_ids(ids, k, seed):
    # your code here
    return []

print(sample_ids(IDS, 3, seed=42))
`,
            solution: `import random

IDS = ["L07", "L02", "L11", "L05", "L01", "L09", "L03"]

def sample_ids(ids, k, seed):
    rng = random.Random(seed)
    return rng.sample(sorted(ids), k)

print(sample_ids(IDS, 3, seed=42))
`,
            tests: [
              { name: "returns k distinct IDs from the input", check: "len(set(sample_ids(IDS, 3, 42))) == 3 and set(sample_ids(IDS, 3, 42)) <= set(IDS)" },
              { name: "same seed gives the same sample", check: "sample_ids(IDS, 3, 42) == sample_ids(IDS, 3, 42)" },
              { name: "input order does not matter", check: "sample_ids(IDS, 4, 7) == sample_ids(list(reversed(IDS)), 4, 7)" },
              { name: "matches sampling from the sorted list", check: "sample_ids(IDS, 3, 42) == random.Random(42).sample(sorted(IDS), 3)" },
            ],
            hints: [
              "random.Random(seed) creates a generator that does not share state with the global random module.",
              "Call sorted(ids) before sampling so that a reversed input gives the same result.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Two analysts run the same seeded script on the same export and get different bootstrap intervals. The script loads rows with a database query that has no ORDER BY, then resamples them with a fixed seed.",
              prompt: "What is the most likely cause?",
              options: [
                "The script draws too few resamples for a steady result",
                "The rows arrived in a different order each time",
                "Bootstrap intervals can never be reproduced exactly",
                "One analyst ran the script twice in the same session",
              ],
              answer: 1,
              feedback: [
                "Few resamples make an interval rougher, but the same seed and the same row order would still give both analysts the same one.",
                "Correct. A seed fixes the random positions, not the rows at those positions; sort on a stable key first.",
                "Seeded resampling over identically ordered input gives identical intervals every time.",
                "The script sets its fixed seed on every run, so a second run starts the same random sequence again.",
              ],
              explain: "Seeds fix the random sequence. Without a stable input order, that sequence is applied to different rows. Sort the input on a key before sampling.",
            },
            {
              type: "single",
              prompt: "You spot a misspelt category label in row 812 of the raw CSV. What is the reproducible fix?",
              options: [
                "Correct the cell in the CSV and save it under the same name",
                "Correct it in a copy of the CSV and note the change in an email",
                "Fix it with a logged mapping step in the cleaning script",
                "Leave it alone: one row cannot change any summary meaningfully",
              ],
              answer: 2,
              feedback: [
                "Overwriting the raw file destroys the original and leaves no record of the change inside the analysis.",
                "A hand-edited copy plus an email splits the change from the code, so a rerun on a fresh export would miss it.",
                "Correct. The raw data stays untouched and the fix reruns automatically on any new export.",
                "A misspelt label creates a separate category, which can change counts and charts; fix it in code.",
              ],
              explain: "Keep raw data read-only and express every correction as code with a logged count.",
            },
          ],
          takeaways: [
            "Keep raw data read-only and put every correction in code.",
            "A seed fixes random numbers, not row order: sort on a stable key before sampling.",
            "Print a data fingerprint and library versions so others can confirm they reproduced your run.",
          ],
          resources: [
            { title: "random — Generate pseudo-random numbers", url: "https://docs.python.org/3/library/random.html", note: "Official docs, including random.Random and reproducibility notes" },
            { title: "hashlib — Secure hashes", url: "https://docs.python.org/3/library/hashlib.html", note: "Computing SHA-256 fingerprints" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A manager asks: \"Find out whether our new onboarding video made people stay longer.\" You have app logs from before and after the video was added, with no control group.",
            prompt: "How should you frame the EDA?",
            options: [
              "As a causal estimate of exactly how much the new video increased user retention",
              "As an exploratory before-and-after comparison, noting other changes over time",
              "As a predictive model of which new users will choose to watch the video",
              "Decline it entirely: without a controlled experiment, logs cannot tell you anything",
            ],
            answer: 1,
            feedback: [
              "Without a control group, a before-and-after difference mixes the video's effect with anything else that changed at the same time.",
              "Correct. The comparison is a useful lead; seasonal changes, new features or a different mix of users could also explain it.",
              "Predicting who watches answers a different question from whether the video changed retention.",
              "The logs still support description and leads for a proper test; they just cannot settle cause alone.",
            ],
            explain: "Before-and-after comparisons are confounded by everything else that changed. Report them as exploratory and suggest an experiment.",
          },
          {
            type: "fill",
            prompt: "In pandas, the DataFrame attribute that returns the number of rows and columns as a tuple is `df.____`.",
            accept: ["shape"],
            explain: "df.shape returns (rows, columns), for example (178, 14) for the wine data.",
          },
          {
            type: "order",
            prompt: "Put the steps of starting an exploratory analysis in a sensible order.",
            items: [
              "Write the question, unit of analysis, population and measure",
              "Record the data's provenance and list the fields the question needs",
              "Load the raw data and print its fingerprint",
              "Inspect shape, types, missing values, categories and ranges",
              "Start cleaning, logging every change in the script",
            ],
            explain: "Framing comes first, then provenance and minimisation, then a fingerprinted load, then inspection, then logged cleaning.",
          },
          {
            type: "debug",
            prompt: "This script should draw the same reproducible sample of learners on every run. The loaded IDs contain repeats, so building a set is correct and must stay as it is. Click the line that has to change to make the sample reproducible.",
            language: "python",
            code: `import random

rng = random.Random(2024)
learners = set(load_learner_ids())
chosen = rng.sample(list(learners), 50)
print(sorted(chosen)[:5])`,
            answerLine: 5,
            fix: "chosen = rng.sample(sorted(learners), 50)",
            explain: "The set removes repeats but has no stable order across runs, so list(learners) hands the seeded sampler a different order each time. Sorting the set at the point of sampling fixes it.",
          },
          {
            type: "multi",
            prompt: "An export for a morning-versus-evening completion analysis contains these fields. Which ones identify people and are not needed for this comparison, so the script should drop or coarsen them first? Select all that apply.",
            options: [
              "Home postcode",
              "Session start time",
              "Learner's full name",
              "Lessons completed in the session",
              "Exact date of birth",
              "Course identifier",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Correct: location is not needed for this question and adds identification risk.",
              "The start time defines morning and evening, so the question cannot be answered without it.",
              "Correct: names are never needed for an aggregate comparison.",
              "Completions are the measure itself, so they must be kept.",
              "Correct: drop it or coarsen it to an age band if age might matter.",
              "Course is needed to check whether course mix explains the difference.",
            ],
            explain: "Data minimisation keeps what the question needs (time, completions, course) and removes or coarsens identifying fields at the first step.",
          },
          {
            type: "single",
            prompt: "You run `df.describe()` on a table and the column `rating` does not appear in the output. Which explanation is most likely?",
            options: [
              "The rating column was parsed as text, not numbers",
              "describe() skips columns with missing values",
              "Every rating has the same value",
              "describe() leaves out every column that stores integers",
            ],
            answer: 0,
            feedback: [
              "Correct. By default describe() summarises numeric columns; a text dtype suggests unparseable values such as \"unknown\".",
              "Missing values lower the count that describe() reports, but a numeric column still appears.",
              "A numeric column with one repeated value is still summarised, with a standard deviation of zero.",
              "Integer columns are numeric and appear in describe() output.",
            ],
            explain: "describe() summarises numeric columns unless you pass include=\"all\". A missing expected column usually means it was parsed as text.",
          },
        ],
      },
    },
    {
      id: "cleaning-and-preparing-data",
      title: "Cleaning and preparing data",
      summary: "Handle missing values according to why they are missing, fix types, units and categories, validate records and reshape tables into tidy form.",
      lessons: [
        {
          id: "missing-values-and-mechanisms",
          title: "Missing values and why they are missing",
          objectives: [
            "Distinguish MCAR, MAR and MNAR missingness with examples",
            "Show how dropping or filling missing values can bias a summary",
            "Choose a defensible strategy and report it",
          ],
          body: `Almost every real dataset has gaps. The tempting fix is mechanical: drop the incomplete rows, or fill the gaps with the average, and move on. Whether that is harmless depends entirely on **why** the values are missing. The same 30% of missing cells can leave a summary untouched or push it far from the truth.

## Three mechanisms

Statisticians describe three missingness mechanisms. The names are awkward, but the ideas are simple.

- **MCAR (missing completely at random):** whether a value is missing has nothing to do with any data. A sync bug that loses a random 30% of records is MCAR. Dropping incomplete rows loses precision but does not bias averages.
- **MAR (missing at random):** missingness depends on *other observed* columns. If the mobile app fails to record session length far more often than the laptop app, the missingness depends on device, which you can see. If that column is also related to the value, as when mobile sessions are shorter, averages over the remaining rows are biased, but you can correct for it using the observed column.
- **MNAR (missing not at random):** missingness depends on the *missing value itself*. If long sessions are more likely to crash before they are saved, the longest sessions are the ones that vanish. No column in the data tells you how much is lost, so no mechanical fix is reliable.

## A simulation

You can see the difference by starting from complete data, removing values under each mechanism, and comparing the complete-case mean (the mean of the values that remain) with the truth. In this generated dataset, laptop sessions last about 40 minutes and mobile sessions about 20.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, pandas 3.1)
import numpy as np
import pandas as pd

rng = np.random.default_rng(0)
n = 2000
device = rng.choice(["laptop", "mobile"], size=n)
minutes = np.where(device == "laptop", 40, 20) + rng.normal(0, 8, size=n)
df = pd.DataFrame({"device": device, "minutes": minutes})

mcar = df["minutes"].mask(rng.random(n) < 0.3)
mar = df["minutes"].mask((df["device"] == "mobile") & (rng.random(n) < 0.6))
mnar = df["minutes"].mask((df["minutes"] > 35) & (rng.random(n) < 0.6))

print("true mean:", round(df["minutes"].mean(), 1))
for name, col in [("MCAR", mcar), ("MAR", mar), ("MNAR", mnar)]:
    print(name, "missing", round(col.isna().mean(), 2), "complete-case mean", round(col.mean(), 1))
by_device = mar.groupby(df["device"]).mean().round(1).to_dict()
print("MAR, mean within device:", by_device)
share = df["device"].value_counts(normalize=True)
print("MAR, reweighted by device share:", round(sum(share[d] * by_device[d] for d in share.index), 1))
filled = mcar.fillna(mcar.median())
print("std before/after median fill:", round(mcar.std(), 1), round(filled.std(), 1))
\`\`\`

\`\`\`text
true mean: 29.4
MCAR missing 0.3 complete-case mean 29.7
MAR missing 0.32 complete-case mean 33.9
MNAR missing 0.22 complete-case mean 25.4
MAR, mean within device: {'laptop': 39.6, 'mobile': 20.1}
MAR, reweighted by device share: 29.4
std before/after median fill: 12.6 10.5
\`\`\`

Read the output line by line.

- Under **MCAR**, 30% of values vanished and the mean barely moved (29.7 against 29.4).
- Under **MAR**, the complete-case mean rose to 33.9, because short mobile sessions were lost more often. Within each device, though, the remaining values are still representative. Averaging the device means, weighted by each device's share of all sessions, recovers 29.4.
- Under **MNAR**, fewer values were lost (22%) yet the mean fell to 25.4, because the long sessions disappeared. Nothing observed tells you how to correct it.

The misconception this corrects is "a small share of missing values is safe to ignore". The MNAR case lost fewer values than MCAR and was far more biased. What matters is the mechanism, not the percentage.

## Filling is not free

The last line shows another trap. Filling every gap with the median keeps the row count but shrinks the spread: the standard deviation fell from 12.6 to 10.5, because hundreds of identical values were added at the centre. Any later chart or interval would look more certain than the data justifies. If you fill values, add a column flagging which ones were filled, and check that your conclusions hold with and without them.

## A practical routine

1. Count missing values per column, then check whether missingness differs across groups you can observe (device, course, date). A big difference suggests MAR.
2. Ask how the data was collected: could the value itself make it more likely to be missing? That suggests MNAR, which you can only describe, not fix.
3. Choose: drop incomplete rows (reasonable under MCAR), analyse within groups or reweight (MAR), or report the gap as a limitation and run a sensitivity check (MNAR).
4. Log the decision and the number of rows affected.

You cannot prove from the data alone that values are MCAR. Treat the mechanism as an assumption you state, and say what would happen if it were wrong.`,
          keyTerms: [
            { term: "MCAR", definition: "Missing completely at random: missingness unrelated to any data." },
            { term: "MAR", definition: "Missing at random: missingness explained by other observed columns." },
            { term: "MNAR", definition: "Missing not at random: missingness depends on the unobserved value itself." },
            { term: "Complete-case analysis", definition: "Analysing only the rows with no missing values in the columns used." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Does missingness depend on a group?",
            prompt: `Each record has a \`device\` and a \`minutes\` value, where \`None\` means missing.

Write \`missing_share_by(records, group_key, value_key)\` that returns a dictionary mapping each group to the share of its records whose value is missing, rounded to 2 decimal places. Groups should appear in the dictionary for every group in the data, even if none of their values are missing.

A large difference between groups is a sign the data is not MCAR.`,
            starter: `SESSIONS = [
    {"device": "laptop", "minutes": 41},
    {"device": "mobile", "minutes": None},
    {"device": "laptop", "minutes": 38},
    {"device": "mobile", "minutes": 19},
    {"device": "mobile", "minutes": None},
    {"device": "laptop", "minutes": None},
    {"device": "mobile", "minutes": None},
    {"device": "laptop", "minutes": 44},
]

def missing_share_by(records, group_key, value_key):
    # your code here
    return {}

print(missing_share_by(SESSIONS, "device", "minutes"))
`,
            solution: `SESSIONS = [
    {"device": "laptop", "minutes": 41},
    {"device": "mobile", "minutes": None},
    {"device": "laptop", "minutes": 38},
    {"device": "mobile", "minutes": 19},
    {"device": "mobile", "minutes": None},
    {"device": "laptop", "minutes": None},
    {"device": "mobile", "minutes": None},
    {"device": "laptop", "minutes": 44},
]

def missing_share_by(records, group_key, value_key):
    totals = {}
    missing = {}
    for record in records:
        group = record[group_key]
        totals[group] = totals.get(group, 0) + 1
        if record[value_key] is None:
            missing[group] = missing.get(group, 0) + 1
    return {group: round(missing.get(group, 0) / totals[group], 2) for group in totals}

print(missing_share_by(SESSIONS, "device", "minutes"))
`,
            tests: [
              { name: "computes the share per device", check: "missing_share_by(SESSIONS, 'device', 'minutes') == {'laptop': 0.25, 'mobile': 0.75}" },
              { name: "includes groups with nothing missing", check: "missing_share_by([{'g': 'x', 'v': 1}, {'g': 'y', 'v': None}], 'g', 'v') == {'x': 0.0, 'y': 1.0}" },
              { name: "treats zero as a real value, not missing", check: "missing_share_by([{'g': 'x', 'v': 0}], 'g', 'v') == {'x': 0.0}" },
              { name: "rounds to two decimals", check: "missing_share_by([{'g': 'x', 'v': None}, {'g': 'x', 'v': 1}, {'g': 'x', 'v': 2}], 'g', 'v') == {'x': 0.33}" },
            ],
            hints: [
              "Keep two dictionaries: total records per group and missing records per group.",
              "Test for missing with `is None`, so that a real value of 0 is not counted as missing.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A wellbeing survey asks learners how many hours they slept. Learners who slept very little are more likely to skip the question.",
              prompt: "Which mechanism is this, and what happens to the average of the answers you do have?",
              options: [
                "MCAR; the average is unbiased but less precise",
                "MNAR; the average is likely to overstate typical sleep",
                "MAR; reweighting by device share will fix the average",
                "MNAR; the average is likely to understate typical sleep",
              ],
              answer: 1,
              feedback: [
                "Skipping depends on how much people slept, which is not random at all.",
                "Correct. Missingness depends on the missing value itself, and the short sleepers are the ones lost, so the remaining answers skew high.",
                "Nothing here depends on device or any other observed column; it depends on the unrecorded answer.",
                "The mechanism is right but the direction is wrong: losing low values pushes the average up, not down.",
              ],
              explain: "When the value itself drives missingness, the data is MNAR. Losing the low values biases the observed average upwards, and no observed column can correct it.",
            },
            {
              type: "single",
              prompt: "You fill 400 missing session lengths with the column median and then compute a 95% interval for the mean. What problem does the filling introduce?",
              options: [
                "The mean is pulled up by long sessions",
                "The interval comes out too narrow",
                "The column's median shifts towards its mean",
                "The interval comes out too wide, with extra noise",
              ],
              answer: 1,
              feedback: [
                "Long sessions affect the mean with or without the filling. The added central values, if anything, give them less weight.",
                "Correct. Hundreds of identical central values shrink the standard deviation and make the result look more certain than it is.",
                "Filling with the median leaves the median where it was; it does not convert it into the mean.",
                "Median filling adds identical values at the centre, which reduces spread rather than adding noise.",
              ],
              explain: "Single-value imputation shrinks variance and overstates certainty. Flag imputed values and check conclusions with and without them.",
            },
          ],
          takeaways: [
            "The missingness mechanism, not the percentage, decides whether ignoring gaps biases results.",
            "MAR can be corrected with observed columns; MNAR can only be described and stress-tested.",
            "Filling with a single value shrinks spread; flag filled values and check conclusions both ways.",
          ],
          resources: [
            { title: "pandas: working with missing data", url: "https://pandas.pydata.org/docs/user_guide/missing_data.html", note: "Official guide to isna, dropna and fillna" },
            { title: "Missing data", url: "https://en.wikipedia.org/wiki/Missing_data", note: "Overview of missingness mechanisms" },
          ],
        },
        {
          id: "types-units-and-categories",
          title: "Types, units and inconsistent categories",
          objectives: [
            "Find values that stop a column from parsing as numbers",
            "Normalise inconsistent category labels with an explicit mapping",
            "Convert mixed units to one unit and record the rule",
          ],
          body: `Data entered by people, or merged from several systems, rarely agrees with itself. The same device appears as "Mobile", " mobile" and "phone". A duration column mixes "45", "1.5 h" and "20 min". These problems are dull, but they quietly change every count and average you compute, so they need careful, logged fixes.

## Why types matter

A column's type decides what you can do with it. If one cell in a column of durations says "unknown", pandas reads the whole column as text, and you can no longer take a mean. (\`read_csv\` already treats common markers such as "NA" and "n/a" as missing, but not every marker people type.) That failure is helpful: it is pandas telling you something needs attention. The dangerous case is the reverse, when everything parses but means something different. A column of codes such as "007" parsed as the number 7 loses its leading zeros; a date such as 03/04 might be the third of April or the fourth of March depending on the source.

The misconception here is that cleaning means "make the errors go away". It actually means **make every value mean the same thing in the same unit**, and record what you did. Silently dropping the rows that fail to parse is not cleaning; it is losing data without noticing.

## A worked example

\`\`\`python
# Demonstrated (Python 3.13, pandas 3.1)
import pandas as pd

raw = pd.DataFrame({
    "device": [" Mobile", "mobile", "LAPTOP", "phone", "Laptop ", "tablet"],
    "duration": ["45", "1.5 h", "30", "n/a", "20 min", "12"],
})
print(raw["device"].value_counts().to_dict())

device = raw["device"].str.strip().str.lower().replace({"phone": "mobile"})
print(device.value_counts().to_dict())

as_number = pd.to_numeric(raw["duration"], errors="coerce")
print("unparsed:", raw.loc[as_number.isna(), "duration"].tolist())
\`\`\`

\`\`\`text
{' Mobile': 1, 'mobile': 1, 'LAPTOP': 1, 'phone': 1, 'Laptop ': 1, 'tablet': 1}
{'mobile': 3, 'laptop': 2, 'tablet': 1}
unparsed: ['1.5 h', 'n/a', '20 min']
\`\`\`

Before cleaning, six rows looked like six different devices. After stripping spaces, lower-casing and mapping "phone" to "mobile", there are three. That mapping is a decision, not a fact: perhaps "phone" in this system meant something else. Write it down where a reviewer will see it.

For durations, \`pd.to_numeric(..., errors="coerce")\` turns anything it cannot parse into a missing value. Do not stop there. List exactly which raw values failed, as the last line does, because they fall into different cases:

- "1.5 h" and "20 min" are valid values in other units. Convert them: 1.5 hours is 90 minutes.
- "n/a" is a genuine missing value. Leave it missing and let the missing-value decisions from the previous lesson handle it.
- Bare numbers such as "45" need an assumption about their unit. If the form asked for minutes, say so in the log.

## Write the rules down

A good cleaning step has three parts: a **rule** you can state in one sentence, **code** that applies it, and a **count** of how many values it changed. For example: "Durations ending in h are hours and were multiplied by 60 (1 value changed)." Collect these in a cleaning log at the top of your report.

Prefer explicit mappings over clever guesses. A dictionary such as \`{"phone": "mobile", "cell": "mobile"}\` can be reviewed line by line. Fuzzy matching that merges "Ireland" with "Iceland" because they look similar cannot.

:::warning Unknown categories
After mapping, check for labels you did not expect. A rule that sends every unknown label to "other" hides new problems in future exports. It is better for the script to stop, or to log a warning, when it meets a label it has never seen.
:::

## Categories and privacy

Free-text categories sometimes contain personal data: a "notes" field with a phone number, or a "device name" such as "Priya's laptop". When normalising labels, you may find these. Remove them, keep a count of how many you removed, and tell whoever owns the data collection, because the form is collecting something it should not.

:::example Try it locally
Extend the example with pandas. Fill in the two durations that \`to_numeric\` could not parse but that have a unit, so the column holds 45, 90, 30, a missing value, 20 and 12 minutes. Print the column's mean and its missing count. You should get 39.4 and 1.
:::`,
          keyTerms: [
            { term: "Type coercion", definition: "Converting values to another type; errors=\"coerce\" turns unparseable values into missing ones." },
            { term: "Normalisation (of labels)", definition: "Making equivalent category labels identical, for example by trimming spaces, lower-casing and mapping synonyms." },
            { term: "Cleaning log", definition: "A record of each cleaning rule, why it was applied and how many values it changed." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Normalise devices and durations",
            prompt: `Write two functions.

1. \`clean_device(label)\` strips spaces, lower-cases the label and maps synonyms using \`SYNONYMS\`. Labels that are not synonyms are returned in their cleaned form.
2. \`to_minutes(text)\` converts a duration string to minutes as a float:
   - \`"45"\` (a bare number) is minutes: \`45.0\`
   - \`"20 min"\` is minutes: \`20.0\`
   - \`"1.5 h"\` is hours: \`90.0\`
   - anything else, such as \`"n/a"\`, \`"nan"\` or \`""\`, returns \`None\`

Strip spaces and lower-case the text first.`,
            starter: `SYNONYMS = {"phone": "mobile", "cell": "mobile", "notebook": "laptop"}

def clean_device(label):
    # your code here
    return label

def to_minutes(text):
    # your code here
    return None

print(clean_device(" Phone"), to_minutes("1.5 h"))
`,
            solution: `import math

SYNONYMS = {"phone": "mobile", "cell": "mobile", "notebook": "laptop"}

def clean_device(label):
    cleaned = label.strip().lower()
    return SYNONYMS.get(cleaned, cleaned)

def to_minutes(text):
    value = text.strip().lower()
    factor = 1.0
    if value.endswith("min"):
        value = value[:-3].strip()
    elif value.endswith("h"):
        value = value[:-1].strip()
        factor = 60.0
    try:
        number = float(value)
    except ValueError:
        return None
    return number * factor if math.isfinite(number) else None

print(clean_device(" Phone"), to_minutes("1.5 h"))
`,
            tests: [
              { name: "cleans and maps synonyms", check: "clean_device(' Phone') == 'mobile' and clean_device('NOTEBOOK ') == 'laptop'" },
              { name: "keeps other labels in cleaned form", check: "clean_device(' Tablet') == 'tablet'" },
              { name: "bare numbers are minutes", check: "to_minutes('45') == 45.0" },
              { name: "converts minutes and hours", check: "to_minutes('20 min') == 20.0 and to_minutes(' 1.5 H ') == 90.0" },
              { name: "unparseable values become None", check: "to_minutes('n/a') is None and to_minutes('') is None" },
              { name: "the text nan becomes None", check: "to_minutes('nan') is None and to_minutes('NaN min') is None" },
            ],
            hints: [
              "dict.get(key, default) returns the default when the key is not a synonym.",
              "Check the unit suffix, remove it, then try float() inside try/except ValueError. float(\"nan\") succeeds, so also check math.isfinite().",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "You run `pd.to_numeric(df[\"weight\"], errors=\"coerce\")` and 37 values become missing. What should you do next?",
              options: [
                "Drop the 37 rows and carry on with the analysis of the remaining data",
                "List the raw values that failed and decide a rule for each kind",
                "Fill all 37 of the values with the mean of the column and continue",
                "Switch to errors=\"ignore\" and keep every value",
              ],
              answer: 1,
              feedback: [
                "Some failures may be valid values in another unit, such as \"1.2 kg\"; dropping them loses real data without noticing.",
                "Correct. Failures fall into different cases (other units, typos, genuine gaps) that need different, logged rules.",
                "Filling hides the problem and may replace valid values written in another unit with a guess.",
                "Leaving the column as text means nothing numeric can be computed, and the problem values are still unexamined. pandas 3 also removed this option, so the call raises a ValueError.",
              ],
              explain: "Coercion is a detector, not a fix. Inspect what failed, then convert units, correct typos or mark genuine gaps, and log each rule.",
            },
            {
              type: "scenario",
              scenario: "A country column contains \"UK\", \"U.K.\", \"United Kingdom\", \"Ukraine\" and \"uk \". A colleague proposes fuzzy string matching to merge similar labels automatically.",
              prompt: "What is the main risk of that approach?",
              options: [
                "It needs a full list of correct country names first",
                "It may merge different countries",
                "It cannot handle trailing spaces such as \"uk \"",
                "It may leave \"UK\" and \"U.K.\" as two labels",
              ],
              answer: 1,
              feedback: [
                "It can group similar labels without one. With or without a list, two names that look alike can be merged wrongly.",
                "Correct. \"UK\" and \"Ukraine\" share letters; an explicit, reviewable mapping avoids merging different countries.",
                "Trailing spaces are trivial to strip; the deeper problem is merging distinct values.",
                "A missed match stays visible in the list of labels, so you can fix it. A wrong merge hides one country inside another.",
              ],
              explain: "Use explicit mappings that a reviewer can read line by line, and stop or warn on unseen labels.",
            },
          ],
          takeaways: [
            "Cleaning means making every value mean the same thing in the same unit, and recording how.",
            "Use errors=\"coerce\" to detect problems, then list what failed and handle each kind with a rule.",
            "Prefer explicit, reviewable mappings to fuzzy guesses, and flag unseen labels.",
          ],
          resources: [
            { title: "pandas.to_numeric", url: "https://pandas.pydata.org/docs/reference/api/pandas.to_numeric.html", note: "Official API reference" },
            { title: "pandas: working with text data", url: "https://pandas.pydata.org/docs/user_guide/text.html", note: "String methods such as str.strip and str.lower" },
          ],
        },
        {
          id: "duplicates-outliers-and-validation",
          title: "Duplicates, outliers and validation rules",
          objectives: [
            "Decide what counts as a duplicate for a given unit of analysis",
            "Flag outliers with the IQR rule and investigate rather than delete",
            "Write validation rules that report failing rows",
          ],
          body: `Two kinds of row cause trouble in almost every dataset: rows that appear twice, and values that look impossible or extreme. Both need judgement, and the judgement depends on the question you framed in Module 1.

## What is a duplicate?

\`df.duplicated()\` flags rows identical in every column to an earlier row. That is a starting point, not an answer. Two identical rows might be:

- a genuine duplicate, such as the same event exported twice by a retrying upload, or
- two real events that happen to look the same, such as two learners in the same course who each completed 3 lessons on the same day, if the table has no learner column.

The right definition comes from the unit of analysis. If one row is one session, a duplicate is two rows with the same session ID. Define the key that should be unique, check it with \`df.duplicated(subset=["session_id"])\`, and only remove duplicates of that key. Dropping fully identical rows in a table with no ID can delete real data.

## Outliers: flag, then investigate

An **outlier** is a value far from the rest. A common way to flag them is the **IQR rule**: compute the 25th percentile (Q1), the 75th percentile (Q3), and the interquartile range IQR = Q3 - Q1. Values below Q1 - 1.5 x IQR or above Q3 + 1.5 x IQR are flagged.

\`\`\`python
# Demonstrated (Python 3.13, pandas 3.1, scikit-learn 1.10)
from sklearn.datasets import load_wine

df = load_wine(as_frame=True).frame
col = df["magnesium"]
q1, q3 = col.quantile([0.25, 0.75])
iqr = q3 - q1
low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr
print("Q1, Q3, IQR:", q1, q3, iqr)
print("fences:", low, high)
flagged = col[(col < low) | (col > high)]
print("flagged:", sorted(flagged.tolist()))
z = (col - col.mean()) / col.std()
print("|z| > 3:", sorted(col[z.abs() > 3].tolist()))
print("duplicate rows:", int(df.duplicated().sum()))
\`\`\`

\`\`\`text
Q1, Q3, IQR: 88.0 107.0 19.0
fences: 59.5 135.5
flagged: [136.0, 139.0, 151.0, 162.0]
|z| > 3: [151.0, 162.0]
duplicate rows: 0
\`\`\`

The IQR rule flags four magnesium values above 135.5. A z-score rule (more than 3 standard deviations from the mean) flags only two. Different rules give different lists, which is a reminder that "outlier" is a label you apply, not a property the data announces.

Now the important part: **flagged does not mean wrong**. The most common misconception is that outliers should be deleted. Some are errors, such as a session of 6,000 minutes from a clock bug. Others are the most interesting rows in the dataset, such as a learner who really did study for nine hours. Deleting real extremes makes your data look tidier than the world it describes, and can hide exactly the cases your question is about.

For each flagged value, ask:

1. **Is it possible?** A negative age or a 30-hour day is an error. Magnesium at 162 is high, but nothing says it is impossible.
2. **Is there a known cause?** A test account, a unit mix-up (grams entered as kilograms), a default value such as 999 meaning "unknown".
3. **Does it change the conclusion?** Run the key summary with and without the flagged rows. If the answer changes, report both and say why.

## Validation rules

Some checks should run every time the data is loaded, not just when you remember. A **validation rule** is a statement that must be true for every row, written as code:

- \`session_id\` is unique.
- \`minutes\` is between 0 and 600.
- \`device\` is one of laptop, mobile or tablet.
- \`completed\` is not greater than \`started\`.

A good validation step reports which rows broke which rule, rather than silently dropping them. The report goes into your cleaning log; the decision about each failure (correct it, exclude it, or keep it) is made deliberately and recorded.

:::key The principle
Detect automatically, decide deliberately, record everything. Code should find suspicious rows; a person with knowledge of how the data was collected should decide what they mean.
:::`,
          keyTerms: [
            { term: "Duplicate key", definition: "A value that should identify one row, such as a session ID, appearing on more than one row." },
            { term: "IQR rule", definition: "Flags values below Q1 - 1.5 x IQR or above Q3 + 1.5 x IQR." },
            { term: "Validation rule", definition: "A condition every row must satisfy, checked in code each time the data is loaded." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Report rows that break the rules",
            prompt: `Write \`find_problems(rows)\` that checks each row and returns a list of \`(index, problem)\` tuples, sorted by index then problem name. Rules:

- \`"duplicate id"\`: the row's \`id\` already appeared on an earlier row (flag the later occurrence only)
- \`"minutes out of range"\`: \`minutes\` is below 0 or above 600
- \`"unknown device"\`: \`device\` is not in \`DEVICES\`
- \`"completed > started"\`: \`completed\` is greater than \`started\`

A row can break several rules. Do not remove any rows: just report.`,
            starter: `DEVICES = {"laptop", "mobile", "tablet"}

ROWS = [
    {"id": "s1", "minutes": 25, "device": "laptop", "started": 2, "completed": 2},
    {"id": "s2", "minutes": 900, "device": "mobile", "started": 1, "completed": 0},
    {"id": "s1", "minutes": 25, "device": "laptop", "started": 2, "completed": 2},
    {"id": "s3", "minutes": -5, "device": "watch", "started": 1, "completed": 3},
]

def find_problems(rows):
    # your code here
    return []

print(find_problems(ROWS))
`,
            solution: `DEVICES = {"laptop", "mobile", "tablet"}

ROWS = [
    {"id": "s1", "minutes": 25, "device": "laptop", "started": 2, "completed": 2},
    {"id": "s2", "minutes": 900, "device": "mobile", "started": 1, "completed": 0},
    {"id": "s1", "minutes": 25, "device": "laptop", "started": 2, "completed": 2},
    {"id": "s3", "minutes": -5, "device": "watch", "started": 1, "completed": 3},
]

def find_problems(rows):
    problems = []
    seen = set()
    for index, row in enumerate(rows):
        if row["id"] in seen:
            problems.append((index, "duplicate id"))
        seen.add(row["id"])
        if row["minutes"] < 0 or row["minutes"] > 600:
            problems.append((index, "minutes out of range"))
        if row["device"] not in DEVICES:
            problems.append((index, "unknown device"))
        if row["completed"] > row["started"]:
            problems.append((index, "completed > started"))
    return sorted(problems)

print(find_problems(ROWS))
`,
            tests: [
              { name: "finds every problem in the sample", check: "find_problems(ROWS) == [(1, 'minutes out of range'), (2, 'duplicate id'), (3, 'completed > started'), (3, 'minutes out of range'), (3, 'unknown device')]" },
              { name: "flags only the later duplicate", check: "[p for p in find_problems(ROWS) if p[1] == 'duplicate id'] == [(2, 'duplicate id')]" },
              { name: "boundaries 0 and 600 are allowed", check: "find_problems([{'id': 'a', 'minutes': 0, 'device': 'tablet', 'started': 0, 'completed': 0}, {'id': 'b', 'minutes': 600, 'device': 'mobile', 'started': 1, 'completed': 1}]) == []" },
              { name: "does not modify the input", check: "len(ROWS) == 4" },
            ],
            hints: [
              "Use enumerate(rows) to get each index, and a set of IDs seen so far.",
              "Append one tuple per broken rule, then return sorted(problems).",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "In a table of learner sessions, the IQR rule flags 14 sessions longer than 4 hours. A colleague suggests deleting them \"so they don't distort the averages\".",
              prompt: "What should you do first?",
              options: [
                "Delete them: the IQR rule has shown they are errors",
                "Investigate them, then compare the key results with and without them",
                "Replace them with the upper fence value",
                "Keep them, but switch every chart in the report over to a logarithmic scale",
              ],
              answer: 1,
              feedback: [
                "The IQR rule only says the values are unusual; long study sessions can be real.",
                "Correct. Check whether they are possible and whether there is a known cause, then report how much they affect the conclusion.",
                "Capping changes real values to an arbitrary number without knowing whether they were wrong.",
                "A log scale may help display skewed data, but it does not answer whether the values are valid.",
              ],
              explain: "Outlier rules detect; people decide. Investigate flagged values and test whether conclusions depend on them.",
            },
            {
              type: "single",
              prompt: "A table of quiz attempts has columns course, date and score, with no attempt ID. `df.duplicated().sum()` reports 120 duplicate rows. Why is dropping them risky?",
              options: [
                "duplicated() also counts the first occurrence as a duplicate",
                "Identical rows may be separate real attempts",
                "Dropping them leaves gaps in the index",
                "drop_duplicates() removes every copy, including the first",
              ],
              answer: 1,
              feedback: [
                "By default duplicated() marks only later occurrences, keeping the first.",
                "Correct. Without a key, identical rows may be separate real events, so dropping them deletes real data.",
                "Gaps in the index are harmless, and reset_index() closes them. The risk is losing real attempts.",
                "By default drop_duplicates() keeps the first copy; it removes all of them only with keep=False.",
              ],
              explain: "Define the key that should be unique for your unit of analysis before deciding that identical rows are duplicates.",
            },
          ],
          takeaways: [
            "Define duplicates by the key that should be unique for your unit of analysis.",
            "Outlier rules flag values; investigate them and test whether conclusions depend on them.",
            "Validation rules should report failing rows so that each decision is deliberate and logged.",
          ],
          resources: [
            { title: "pandas.DataFrame.duplicated", url: "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.duplicated.html", note: "Official API reference" },
            { title: "Interquartile range", url: "https://en.wikipedia.org/wiki/Interquartile_range", note: "Definition and the 1.5 x IQR rule" },
          ],
        },
        {
          id: "tidy-data-and-reshaping",
          title: "Tidy data and reshaping",
          objectives: [
            "Recognise whether a table is tidy",
            "Reshape between wide and long formats with melt and pivot",
            "Explain why long format suits grouping and plotting",
          ],
          body: `Spreadsheets are usually laid out for people to read: one row per learner, one column per week. That layout is called **wide**. Analysis tools work best with **tidy** data, a term popularised by the statistician Hadley Wickham, defined by three rules:

1. Each **variable** is a column.
2. Each **observation** is a row.
3. Each type of observational unit is a table.

In a wide table with columns \`week_1\`, \`week_2\`, \`week_3\`, the week is a variable, but it is hiding in the column names. The tidy (long) version has a \`week\` column and a \`lessons\` column, with one row per learner per week.

## Why it matters

The misconception is that tidy versus wide is just a matter of taste. It changes what is easy. With a \`week\` column, "mean lessons per week" is one \`groupby\`. With week names in the headers, it is a loop over columns, and adding week 4 means changing code. Plotting libraries expect long data too: one column for the x-axis, one for the y-axis and one for colour or panel.

Tidy data is also safer. A wide table with a column per week invites mistakes like summing \`week_1\` to \`week_3\` and forgetting that week 2 had a missing value.

## Reshaping with pandas

\`melt\` turns wide into long; \`pivot\` turns long back into wide.

\`\`\`python
# Demonstrated (Python 3.13, pandas 3.1)
import pandas as pd

wide = pd.DataFrame({
    "learner": ["a1", "a2", "a3"],
    "week_1": [3, 0, 5],
    "week_2": [4, 2, None],
    "week_3": [2, 1, 6],
})
long = wide.melt(id_vars="learner", var_name="week", value_name="lessons")
long["week"] = long["week"].str.removeprefix("week_").astype(int)
print(long.shape)
print(long.sort_values(["learner", "week"]).head(4).to_string(index=False))
print(long.groupby("week")["lessons"].mean().round(2).to_dict())
back = long.pivot(index="learner", columns="week", values="lessons")
print(back.shape, list(back.columns))
\`\`\`

\`\`\`text
(9, 3)
learner  week  lessons
     a1     1      3.0
     a1     2      4.0
     a1     3      2.0
     a2     1      0.0
{1: 2.67, 2: 3.0, 3: 3.0}
(3, 3) [1, 2, 3]
\`\`\`

Three learners times three weeks gives 9 rows. The \`week\` column was cleaned from text such as "week_2" into an integer, so it sorts and plots as a number. The mean for week 2 is 3.0: pandas skipped learner a3's missing value and averaged the other two (4 and 2). That is a choice the code made for you. Whether skipping is right depends on the missingness mechanism from the first lesson in this module, so check \`long["lessons"].isna().sum()\` and log it.

## Pitfalls when reshaping

- **Duplicate keys.** \`pivot\` fails if two rows share the same index and column pair, for example two records for learner a1 in week 2. That error is useful: it reveals duplicates. \`pivot_table\` would silently average them, which may hide a data problem.
- **Lost identifiers.** Always pass \`id_vars\` to \`melt\`; otherwise the learner column is melted along with the weeks.
- **Numbers in names.** Extract them into proper numeric columns, as with the week numbers above, rather than leaving "week_10" to sort before "week_2" as text.

## Doing it by hand

Reshaping is not magic. Wide to long is a loop: for each row, for each measurement column, emit one record with the identifier, the column's variable value and the cell. The exercise asks you to write it with plain Python, which is a good way to see why the identifier columns must be carried along on every output row.

:::example Try it locally
Build a wide DataFrame with columns \`learner\`, \`mon\` and \`tue\`: b1 studied 20 and 30 minutes, b2 studied 40 and 70. Use \`melt\` to get one row per learner per day, then print its shape and the mean minutes per day. You should get \`(4, 3)\`, 30.0 for mon and 50.0 for tue. Then \`pivot\` it back to one row per learner.
:::`,
          keyTerms: [
            { term: "Tidy data", definition: "Each variable a column, each observation a row, each type of observational unit a table." },
            { term: "Wide format", definition: "One row per entity with repeated measurements spread across columns." },
            { term: "Long format", definition: "One row per entity per measurement, with a column naming what was measured." },
            { term: "melt / pivot", definition: "pandas methods that reshape wide to long and long to wide." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Wide to long by hand",
            prompt: `Write \`to_long(rows, id_key, prefix)\` that reshapes wide records into long records.

Each input row has an identifier under \`id_key\` and measurement columns whose names start with \`prefix\` followed by a number, such as \`week_1\`. For every such column, output one dictionary \`{id_key: ..., "week": <int>, "value": <cell>}\`. Keep missing cells (\`None\`) as they are. Return the list sorted by identifier, then by week number.`,
            starter: `WIDE = [
    {"learner": "a2", "week_1": 0, "week_2": 2, "week_10": 1},
    {"learner": "a1", "week_1": 3, "week_2": None, "week_10": 4},
]

def to_long(rows, id_key, prefix):
    # your code here
    return []

for record in to_long(WIDE, "learner", "week_"):
    print(record)
`,
            solution: `WIDE = [
    {"learner": "a2", "week_1": 0, "week_2": 2, "week_10": 1},
    {"learner": "a1", "week_1": 3, "week_2": None, "week_10": 4},
]

def to_long(rows, id_key, prefix):
    out = []
    for row in rows:
        for column, cell in row.items():
            if column.startswith(prefix):
                week = int(column[len(prefix):])
                out.append({id_key: row[id_key], "week": week, "value": cell})
    return sorted(out, key=lambda record: (record[id_key], record["week"]))

for record in to_long(WIDE, "learner", "week_"):
    print(record)
`,
            tests: [
              { name: "one record per learner per week", check: "len(to_long(WIDE, 'learner', 'week_')) == 6" },
              { name: "first record is learner a1, week 1", check: "to_long(WIDE, 'learner', 'week_')[0] == {'learner': 'a1', 'week': 1, 'value': 3}" },
              { name: "keeps missing values", check: "{'learner': 'a1', 'week': 2, 'value': None} in to_long(WIDE, 'learner', 'week_')" },
              { name: "weeks sort as numbers, not text", check: "[r['week'] for r in to_long(WIDE, 'learner', 'week_')][:3] == [1, 2, 10]" },
            ],
            hints: [
              "Loop over row.items() and keep the columns that start with the prefix.",
              "Convert the part after the prefix with int(), and sort with key=lambda r: (r[id_key], r['week']).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A table has columns `school`, `maths_2023`, `maths_2024`, `reading_2023`, `reading_2024`. You want one chart comparing scores across subjects and years. Which layout makes that easiest?",
              options: [
                "Columns school, year, maths, reading",
                "Columns school, subject, year and score",
                "Columns school, test (such as \"maths_2023\") and score",
                "One table per subject, each with year columns kept wide",
              ],
              answer: 1,
              feedback: [
                "Year is now a column, but subject is still spread across two columns, so one chart comparing subjects needs extra reshaping.",
                "Correct. Subject and year are both variables hidden in the headers; the score is the measured value.",
                "This is long, but subject and year are still joined in one column, so you would have to split them before comparing either.",
                "Splitting by subject leaves year spread across columns in each table.",
              ],
              explain: "Variables hidden in column names (subject, year) become columns; each row is one school, subject and year with its score.",
            },
            {
              type: "scenario",
              scenario: "You call `long.pivot(index=\"learner\", columns=\"week\", values=\"lessons\")` and pandas raises an error about duplicate entries.",
              prompt: "What does this most likely reveal?",
              options: [
                "pivot cannot handle integer column names",
                "A learner-week pair is repeated",
                "The lessons column contains missing values",
                "You should have used melt here instead of pivot",
              ],
              answer: 1,
              feedback: [
                "Integer week numbers work fine as pivoted column labels.",
                "Correct. pivot needs each index and column pair to be unique; the error has found duplicate records worth investigating.",
                "Missing values become empty cells in the pivoted table; they do not raise this error.",
                "melt goes the other way, from wide to long.",
              ],
              explain: "pivot refuses ambiguous pairs. Investigate the duplicates rather than switching to pivot_table, which would average them silently.",
            },
          ],
          takeaways: [
            "Tidy data puts each variable in a column and each observation in a row.",
            "melt makes wide data long; pivot makes it wide again and refuses duplicate keys.",
            "Extract numbers hidden in column names into numeric columns so they sort and plot correctly.",
          ],
          resources: [
            { title: "pandas: reshaping and pivot tables", url: "https://pandas.pydata.org/docs/user_guide/reshaping.html", note: "Official guide to melt, pivot and pivot_table" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "In an app's logs, session length is missing for 35% of mobile sessions and 3% of laptop sessions. Mobile sessions are typically shorter.",
            prompt: "What happens if you average the session lengths you have, and what is a reasonable fix?",
            options: [
              "The average is unbiased: the data is MCAR",
              "The average is too high; average within each device, then weight by each device's share",
              "The average is too low; fill the gaps with the laptop median",
              "The average cannot be estimated in any way from these logs, and nothing should be reported",
            ],
            answer: 1,
            feedback: [
              "Missingness clearly depends on device, an observed column, so this is not MCAR.",
              "Correct. This is MAR: the short mobile sessions are under-represented, and reweighting by device corrects it.",
              "Losing short sessions pushes the average up, not down, and filling with laptop values would make it worse.",
              "MAR data can be corrected using the observed column; there is no need to give up.",
            ],
            explain: "Missingness that depends on an observed column is MAR. Analyse within groups and reweight by each group's share of all rows.",
          },
          {
            type: "code",
            prompt: "Complete the call so that values which cannot be parsed become missing instead of raising an error.",
            language: "python",
            code: "minutes = pd.to_numeric(df[\"minutes\"], errors=\"____\")",
            accept: ["coerce"],
            explain: "errors=\"coerce\" converts unparseable values to missing (NaN), which you then inspect and handle with logged rules.",
          },
          {
            type: "multi",
            prompt: "The IQR rule flags 9 very large purchase amounts. Which are sound next steps? Select all that apply.",
            options: [
              "Check whether each amount is possible given how purchases work",
              "Delete all nine rows and record in the log that the rule flagged them",
              "Look for known causes such as test accounts or unit mix-ups",
              "Compare the key summary with and without the flagged rows",
              "Replace the nine values with the column median",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: impossible values are errors; possible ones may be real and important.",
              "The log records the deletion, but the rule only says the values are unusual. Without a check, real purchases may be lost.",
              "Correct: a known cause turns an outlier into a fixable error or a justified exclusion.",
              "Correct: if conclusions depend on a few rows, the report must say so.",
              "Replacing values with the median invents data and understates the real spread.",
            ],
            explain: "Detect automatically, decide deliberately: check plausibility and causes, test sensitivity, and log decisions.",
          },
          {
            type: "single",
            prompt: "Which table is tidy for comparing average steps by day of the week?",
            options: [
              "One row per person, with separate columns for mon, tue, wed and so on",
              "One row per person per day, with columns person, day, steps",
              "One row per day, with one column per person",
              "One table for each day of the week, with the columns person and steps",
            ],
            answer: 1,
            feedback: [
              "Day is a variable hidden in the column names, so grouping by day needs a loop over columns.",
              "Correct. Day is a column, each observation is a row, and groupby(\"day\") answers the question directly.",
              "Person becomes hidden in the column names instead, which is still wide.",
              "Day is now hidden in the table names, so you would have to combine seven tables before grouping by day.",
            ],
            explain: "Tidy data has one observation (person-day) per row and each variable (person, day, steps) as a column.",
          },
          {
            type: "debug",
            prompt: "This cleaning step should merge device labels without hiding new problems. Click the line that hides unexpected labels.",
            language: "python",
            code: `MAPPING = {"phone": "mobile", "cell": "mobile"}
KNOWN = {"laptop", "mobile", "tablet"}
label = raw_label.strip().lower()
label = MAPPING.get(label, label)
if label not in KNOWN:
    label = "other"`,
            answerLine: 6,
            fix: "    raise ValueError(f\"unseen device label: {label}\")",
            explain: "Sending every unknown label to \"other\" silently absorbs new problems in future exports. Raise or log a warning so a person can decide.",
          },
          {
            type: "fill",
            prompt: "A missingness mechanism where values are more likely to be missing because of the missing value itself (for example, high incomes left blank) is abbreviated ____.",
            accept: ["MNAR", "missing not at random"],
            explain: "MNAR: missing not at random. No observed column can fully correct it, so describe it and run sensitivity checks.",
          },
        ],
      },
    },
    {
      id: "distributions-and-relationships",
      title: "Describing distributions and relationships",
      summary: "Summarise distributions robustly, choose histogram bins with care, see where correlation misleads and put honest uncertainty on group comparisons.",
      lessons: [
        {
          id: "summary-and-robust-statistics",
          title: "Summary and robust statistics",
          objectives: [
            "Compute and interpret the mean, median, standard deviation, IQR and MAD",
            "Explain why robust statistics resist extreme values",
            "Choose summaries that match the shape of a distribution",
          ],
          body: `A **summary statistic** compresses many values into one number. That compression is useful only if the number represents the data you have. The two families of summary, classical and robust, answer slightly different questions, and choosing between them is one of the most frequent decisions in EDA.

## Centre and spread

- The **mean** is the sum divided by the count. It uses every value's size, so one huge value pulls it a long way.
- The **median** is the middle value once the data is sorted. It only cares about order, so extreme values barely move it.
- The **standard deviation** (std) measures typical distance from the mean, using squared distances, which makes it very sensitive to extremes.
- The **interquartile range** (IQR) is the distance between the 25th and 75th percentiles: the spread of the middle half.
- The **median absolute deviation** (MAD) is the median of each value's distance from the median.

The median, IQR and MAD are **robust**: they change little when a few values are extreme or wrong.

## A worked example

Here are ten study-session lengths in minutes, then the same ten plus one session logged as 900 minutes (a learner who left the app open overnight).

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, pandas 3.1)
import statistics
import numpy as np
import pandas as pd

minutes = pd.Series([12, 15, 18, 20, 22, 25, 27, 30, 35, 40])
with_extreme = pd.concat([minutes, pd.Series([900])], ignore_index=True)

def summary(s):
    q1, q3 = s.quantile([0.25, 0.75])
    mad = (s - s.median()).abs().median()
    return {"mean": round(float(s.mean()), 1), "median": float(s.median()),
            "std": round(float(s.std()), 1), "IQR": float(q3 - q1), "MAD": float(mad)}

print(summary(minutes))
print(summary(with_extreme))
q1, _, q3 = statistics.quantiles(minutes.tolist(), n=4)
print("statistics.quantiles default IQR:", q3 - q1)
\`\`\`

\`\`\`text
{'mean': 24.4, 'median': 23.5, 'std': 8.8, 'IQR': 10.75, 'MAD': 6.0}
{'mean': 104.0, 'median': 25.0, 'std': 264.1, 'IQR': 13.5, 'MAD': 7.0}
statistics.quantiles default IQR: 14.0
\`\`\`

One extra value out of eleven moved the mean from 24.4 to 104.0 minutes and the standard deviation from 8.8 to 264.1. Neither number now describes any real session. The median moved from 23.5 to 25.0 and the MAD from 6.0 to 7.0: they still describe a typical session.

## Which should you report?

The misconception is that the median is simply "better" than the mean. It is not; they answer different questions.

- If the question is **what a typical session looks like**, the median is usually the honest answer for skewed data such as durations, incomes or house prices.
- If the question involves **totals**, such as how many server-hours all sessions used, the mean is what you need, because mean x count = total. The 900-minute session really did consume 900 minutes of server time.

So the choice follows the question from Module 1. In practice, report both when they differ a lot, and say why. A large gap between mean and median is itself a finding: it tells the reader the distribution is skewed or has extreme values.

## Percentiles are computed in different ways

There is more than one way to compute a quartile from a finite sample. pandas' \`quantile\` interpolates linearly between data points by default, which gives the IQR of 10.75 above. Python's \`statistics.quantiles\` uses a different default method (\`"exclusive"\`), which gives 14.0 for the same ten values, as the last line shows; passing \`method="inclusive"\` matches pandas. Neither is wrong, but mixing them across a report makes numbers disagree for no visible reason. State the method, or use one tool throughout.

## Describe shape, not just numbers

Summaries hide shape. Two datasets can share a mean and standard deviation yet look completely different: one symmetric, one with two separate peaks, one with a long tail. That is why the next lesson's histograms come right after this one. A good habit is to write one sentence of shape description for every important variable: "Session lengths are right-skewed: most are between 15 and 35 minutes, with a few very long ones."`,
          keyTerms: [
            { term: "Median", definition: "The middle value of sorted data; half the values are below it." },
            { term: "Standard deviation", definition: "A measure of typical distance from the mean, sensitive to extreme values." },
            { term: "MAD", definition: "Median absolute deviation: the median distance of values from their median." },
            { term: "Skewed distribution", definition: "A distribution with a longer tail on one side, which pulls the mean away from the median." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A robust summary function",
            prompt: `Write \`robust_summary(values)\` returning a dictionary with:

- \`"median"\`: the median
- \`"iqr"\`: Q3 - Q1, using \`statistics.quantiles(values, n=4, method="inclusive")\`, rounded to 2 decimal places
- \`"mad"\`: the median of the absolute distances from the median

Then compare the summaries with and without the extreme 900-minute session.`,
            starter: `import statistics

MINUTES = [12, 15, 18, 20, 22, 25, 27, 30, 35, 40]

def robust_summary(values):
    # your code here
    return {}

print(robust_summary(MINUTES))
print(robust_summary(MINUTES + [900]))
`,
            solution: `import statistics

MINUTES = [12, 15, 18, 20, 22, 25, 27, 30, 35, 40]

def robust_summary(values):
    q1, _, q3 = statistics.quantiles(values, n=4, method="inclusive")
    middle = statistics.median(values)
    mad = statistics.median([abs(v - middle) for v in values])
    return {"median": middle, "iqr": round(q3 - q1, 2), "mad": mad}

print(robust_summary(MINUTES))
print(robust_summary(MINUTES + [900]))
`,
            tests: [
              { name: "median of the ten sessions", check: "robust_summary(MINUTES)['median'] == 23.5" },
              { name: "IQR with the inclusive method", check: "robust_summary(MINUTES)['iqr'] == 10.75" },
              { name: "MAD of the ten sessions", check: "robust_summary(MINUTES)['mad'] == 6.0" },
              { name: "robust to the extreme value", check: "robust_summary(MINUTES + [900]) == {'median': 25, 'iqr': 13.5, 'mad': 7}" },
            ],
            hints: [
              "statistics.quantiles(..., n=4) returns three cut points: Q1, the median and Q3.",
              "Compute the median first, then the median of [abs(v - median) for v in values].",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A hosting team needs to budget total compute for next month's study sessions. Session lengths are strongly right-skewed: median 24 minutes, mean 41 minutes.",
              prompt: "Which summary should feed the budget?",
              options: [
                "The median, which resists the long sessions",
                "The mean multiplied by the expected number of sessions",
                "The MAD multiplied by the expected number of sessions",
                "The median multiplied by the expected number of sessions",
              ],
              answer: 1,
              feedback: [
                "Robustness is the wrong property here: the long sessions really do use compute, and the median ignores how long they are.",
                "Correct. Totals are mean x count, so the mean is the right summary when the question is about the total.",
                "The MAD measures spread, not centre; multiplying it by a count does not give a total.",
                "Median x count underestimates the total for right-skewed data, because the long tail is ignored.",
              ],
              explain: "Choose the summary that answers the question. Typical value: median. Totals: mean, because mean x count = total.",
            },
            {
              type: "single",
              prompt: "You compute an IQR of 10.75 with pandas and a colleague gets 14.0 from `statistics.quantiles` on the same ten values. What explains the difference?",
              options: [
                "One of you has a bug in the data loading",
                "The two functions use different default percentile methods",
                "pandas rounds percentiles to two decimals",
                "statistics.quantiles ignores the largest value",
              ],
              answer: 1,
              feedback: [
                "Both results are correct for their method; nothing is wrong with the data.",
                "Correct. pandas interpolates linearly by default; statistics.quantiles defaults to the \"exclusive\" method. method=\"inclusive\" matches pandas.",
                "pandas does not round percentiles; 10.75 is the exact linear-interpolation result.",
                "statistics.quantiles uses every value; its method simply places the cut points differently.",
              ],
              explain: "Sample quantiles have several definitions. Pick one and state it so that numbers agree across your report.",
            },
          ],
          takeaways: [
            "One extreme value can wreck the mean and standard deviation; the median, IQR and MAD resist it.",
            "Use the median for typical values and the mean for totals; report both when they differ.",
            "Quantile methods differ between tools, so state the one you use.",
          ],
          resources: [
            { title: "statistics.quantiles", url: "https://docs.python.org/3/library/statistics.html#statistics.quantiles", note: "Official docs, including the exclusive and inclusive methods" },
            { title: "Median absolute deviation", url: "https://en.wikipedia.org/wiki/Median_absolute_deviation", note: "Definition and robustness" },
          ],
        },
        {
          id: "histograms-and-binning",
          title: "Histograms and binning",
          objectives: [
            "Explain how bin width and bin edges change what a histogram shows",
            "Check that every value lands in a bin",
            "Choose and report bins deliberately",
          ],
          body: `A **histogram** splits a numeric range into **bins** (intervals) and draws one bar per bin, with height equal to the number of values in it. It is the standard first chart for one numeric variable because it shows shape: where values cluster, how spread out they are, whether there is a long tail or more than one peak.

The misconception is that a histogram is a neutral picture of the data. It is not. The bin width and the position of the edges are choices you make, and different choices can make the same data look smooth, jagged, or as if it had a second peak.

## Bins change the story

The bundled diabetes dataset records body mass index (BMI) and other measurements for 442 patients. Pass \`scaled=False\` to get the original units: by default \`load_diabetes\` returns centred and scaled values, so BMI would run from about -0.09 to 0.17. Here is BMI binned three different ways, then with deliberate 2-unit bins, followed by a saved matplotlib histogram.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, matplotlib 3.11, scikit-learn 1.10)
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from sklearn.datasets import load_diabetes

bmi = load_diabetes(scaled=False).data[:, 2]
print(len(bmi), "patients; BMI from", bmi.min(), "to", bmi.max())
for bins in [4, 12, 40]:
    counts, edges = np.histogram(bmi, bins=bins)
    print(bins, "bins: tallest bar", counts.max(), "| empty bins", int((counts == 0).sum()))
edges = np.arange(18, 46, 2)
counts, _ = np.histogram(bmi, bins=edges)
print("2-unit bins from 18:", counts.tolist(), "total", counts.sum())
print("edges 18 to 42 instead:", np.histogram(bmi, bins=np.arange(18, 44, 2))[0].sum())

fig, ax = plt.subplots(figsize=(6, 3.5))
ax.hist(bmi, bins=edges, color="#4a7bb7", edgecolor="white")
ax.set_xlabel("Body mass index (kg/m²)")
ax.set_ylabel("Patients")
fig.savefig("bmi_hist.png", dpi=100)
print(len(ax.patches), "bars;", ax.get_xlabel())
\`\`\`

\`\`\`text
442 patients; BMI from 18.0 to 42.2
4 bins: tallest bar 200 | empty bins 0
12 bins: tallest bar 90 | empty bins 0
40 bins: tallest bar 32 | empty bins 3
2-unit bins from 18: [20, 45, 75, 92, 66, 45, 45, 30, 12, 6, 4, 1, 1] total 442
edges 18 to 42 instead: 441
13 bars; Body mass index (kg/m²)
\`\`\`

With 4 bins, one bar holds 200 patients and the shape is hidden: you can tell only that most values lie in the lower half of the range. With 40 bins, bars hold at most 32 patients, three bins are empty, and the chart looks spiky, with gaps that come from small counts rather than anything real about BMI. Twelve bins sit in between.

The 2-unit bins starting at 18 give round, explainable edges. The counts rise to a peak of 92 patients in the 24-26 bin, then fall away with a long right tail: only 6 patients have a BMI of 38 or above, spread across the last three bins. The saved chart, \`bmi_hist.png\`, has 13 bars, one per bin, and its x-axis is labelled with the variable and unit. That tail is the most important shape fact, and it is visible at this width but blurred at 4 bins.

## The silent dropped value

Notice the check \`total 442\`. Edges from 18 to 42 (\`np.arange(18, 44, 2)\`) look sensible because the minimum is 18.0. But the maximum is 42.2, which lies outside the last edge, and \`np.histogram\` silently ignores values outside the edges you give. With those edges the counts add up to 441, as the second-to-last line shows: the chart would show one patient fewer and nobody would notice. **Always check that the bin counts add up to the number of values**, or count what falls outside.

## Choosing bins

- Start from the data's units and pick round widths a reader can interpret: 2 BMI units, 5 minutes, 10 years.
- Try at least two widths. If a feature (a second peak, a gap) appears at only one width, be cautious about reporting it.
- Make the edges explicit in code rather than relying on a default bin count, so the chart is reproducible and explainable.
- Use counts on the y-axis for one group. When comparing groups of different sizes, use proportions (or density) so that a bigger group does not look like a different shape.
- Say in the caption what the bins are: "2-unit bins; first bin 18-20".

## Edges matter too

Even with a fixed width, shifting where the bins start can move values between neighbouring bars. With rounded data, such as BMI recorded to one decimal place or ages in whole years, a bin edge exactly on a common value can make one bar oddly tall. NumPy's bins include the left edge and exclude the right, except the last bin, which includes both. Knowing this convention helps you explain a surprising bar instead of reporting it as a pattern.`,
          keyTerms: [
            { term: "Histogram", definition: "A chart of counts of a numeric variable within consecutive intervals (bins)." },
            { term: "Bin width", definition: "The size of each histogram interval; too wide hides shape, too narrow shows noise." },
            { term: "Bin edges", definition: "The boundaries between bins; values outside the outer edges are not counted." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Count values into bins, and catch what falls outside",
            prompt: `Write \`bin_counts(values, start, width, n_bins)\` that returns a tuple \`(counts, outside)\`:

- \`counts\` is a list of \`n_bins\` integers. Bin \`i\` covers \`start + i * width\` (included) up to \`start + (i + 1) * width\` (excluded), **except** the last bin, which also includes its right edge.
- \`outside\` is the number of values that fall in no bin.

Check that \`sum(counts) + outside == len(values)\`.`,
            starter: `BMI = [18.0, 19.5, 21.2, 22.0, 22.9, 24.0, 25.3, 25.9, 27.1, 30.0, 33.4, 42.2]

def bin_counts(values, start, width, n_bins):
    # your code here
    return [], 0

print(bin_counts(BMI, 18, 4, 6))
`,
            solution: `BMI = [18.0, 19.5, 21.2, 22.0, 22.9, 24.0, 25.3, 25.9, 27.1, 30.0, 33.4, 42.2]

def bin_counts(values, start, width, n_bins):
    counts = [0] * n_bins
    end = start + n_bins * width
    outside = 0
    for v in values:
        if v < start or v > end:
            outside += 1
        elif v == end:
            counts[-1] += 1
        else:
            counts[int((v - start) // width)] += 1
    return counts, outside

print(bin_counts(BMI, 18, 4, 6))
`,
            tests: [
              { name: "counts the sample with 4-unit bins", check: "bin_counts(BMI, 18, 4, 6) == ([3, 5, 1, 2, 0, 0], 1)" },
              { name: "left edge is included", check: "bin_counts([22.0], 18, 4, 2) == ([0, 1], 0)" },
              { name: "last bin includes its right edge", check: "bin_counts([26.0], 18, 4, 2) == ([0, 1], 0)" },
              { name: "every value is accounted for", check: "sum(bin_counts(BMI, 20, 5, 3)[0]) + bin_counts(BMI, 20, 5, 3)[1] == len(BMI)" },
            ],
            hints: [
              "The bin index of an inside value is int((v - start) // width).",
              "Handle the value exactly equal to the final edge separately, and count anything below start or above the end as outside.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A colleague's histogram of 300 response times uses 150 bins and shows many gaps and spikes. They describe the data as \"highly irregular, with several distinct clusters\".",
              prompt: "What is the best next step?",
              options: [
                "Report the clusters: more bins always means more detail",
                "Redraw with a few sensible widths and check whether the clusters persist",
                "Smooth the 150-bin chart with a density curve and report the peaks that remain",
                "Keep the 150 bins but plot proportions instead of counts",
              ],
              answer: 1,
              feedback: [
                "With about two values per bin, the spikes are mostly sampling noise rather than detail.",
                "Correct. A feature that appears at only one narrow width is likely noise; one that persists across widths may be real.",
                "One smoothing setting is as much a choice as one bin width; compare several before reporting a peak.",
                "Proportions change the numbers on the axis, not the shape. The same gaps and spikes would remain.",
              ],
              explain: "Bin width is a choice. Very narrow bins show noise; compare several widths before reporting a shape feature.",
            },
            {
              type: "single",
              prompt: "You histogram 442 values with `np.histogram(values, bins=np.arange(18, 44, 2))` and the counts add up to 441. What happened?",
              options: [
                "One value above 42 sits outside the last edge and was not counted",
                "Two values were identical, and np.histogram counts repeats once",
                "One value was exactly 18, and the left edge is excluded",
                "One value was missing and NumPy filled it with zero",
              ],
              answer: 0,
              feedback: [
                "Correct. np.arange(18, 44, 2) stops at 42, and values outside the outer edges are silently ignored.",
                "Every repeat is counted; a histogram counts values, not distinct values.",
                "The left edge of each bin is included, so a value of 18 lands in the first bin.",
                "NumPy does not fill missing values with zero; a NaN would not be counted at all, but the edge explanation fits this case.",
              ],
              explain: "Always check that bin counts sum to the number of values. Values outside the edges are dropped without warning.",
            },
          ],
          takeaways: [
            "Bin width and edges are choices that change the shape a histogram shows.",
            "Check that bin counts add up to the number of values; values outside the edges vanish silently.",
            "Prefer explicit, round, explainable bins and try more than one width before reporting a feature.",
          ],
          resources: [
            { title: "numpy.histogram", url: "https://numpy.org/doc/stable/reference/generated/numpy.histogram.html", note: "Official docs, including the edge convention" },
            { title: "Diabetes dataset", url: "https://scikit-learn.org/stable/datasets/toy_dataset.html#diabetes-dataset", note: "Documentation for load_diabetes" },
          ],
        },
        {
          id: "correlation-and-its-limits",
          title: "Correlation and its limits",
          objectives: [
            "Interpret Pearson correlation and explain what it misses",
            "Recognise Simpson's paradox in grouped data",
            "Explain why testing many relationships produces false discoveries",
          ],
          body: `The **Pearson correlation coefficient**, r, measures how well a straight line describes the relationship between two numeric variables. It runs from -1 (a perfect downward line) through 0 (no straight-line relationship) to 1 (a perfect upward line). It is quick to compute and easy to misread. This lesson covers three ways it misleads, and each one corresponds to a mistake that later becomes a bad model or a bad decision.

## 1. The same r, very different data

In 1973 the statistician Francis Anscombe published four small datasets, now called **Anscombe's quartet**, built to make one point: summary statistics can be identical while the data is not.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5)
import numpy as np

x123 = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5]
anscombe = {
    "I": (x123, [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]),
    "II": (x123, [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74]),
    "III": (x123, [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]),
    "IV": ([8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8], [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.50, 5.56, 7.91, 6.89]),
}
for name, (x, y) in anscombe.items():
    x, y = np.array(x), np.array(y)
    slope, intercept = np.polyfit(x, y, 1)
    r = np.corrcoef(x, y)[0, 1]
    print(f"{name:>3}: mean y {y.mean():.2f}, r {r:.3f}, line y = {intercept:.2f} + {slope:.3f}x")
\`\`\`

\`\`\`text
  I: mean y 7.50, r 0.816, line y = 3.00 + 0.500x
 II: mean y 7.50, r 0.816, line y = 3.00 + 0.500x
III: mean y 7.50, r 0.816, line y = 3.00 + 0.500x
 IV: mean y 7.50, r 0.817, line y = 3.00 + 0.500x
\`\`\`

All four share a mean, a correlation of about 0.82 and the same fitted line. Plotted, they are nothing alike: set I is a noisy straight line; set II is a smooth curve, so a line is the wrong model; set III is a perfect line except for one point that drags the fit; set IV is a vertical stack of points at x = 8 plus one point at x = 19 that creates the entire correlation. The lesson is blunt: **always plot before you summarise a relationship.**

## 2. Simpson's paradox

A relationship in combined data can reverse inside every subgroup. This generated example uses the morning-versus-evening question from Module 1. \`started\` and \`completed\` count lessons, not sessions.

\`\`\`python
# Demonstrated (Python 3.13, pandas 3.1)
import pandas as pd

sessions = pd.DataFrame({
    "course": ["intro", "intro", "advanced", "advanced"],
    "time": ["morning", "evening", "morning", "evening"],
    "started": [800, 200, 200, 800],
    "completed": [640, 170, 80, 360],
})
sessions["rate"] = (sessions["completed"] / sessions["started"]).round(2)
print(sessions[["course", "time", "rate"]].to_string(index=False))
overall = sessions.groupby("time")[["started", "completed"]].sum()
print((overall["completed"] / overall["started"]).round(2).to_dict())
\`\`\`

\`\`\`text
  course    time  rate
   intro morning  0.80
   intro evening  0.85
advanced morning  0.40
advanced evening  0.45
{'evening': 0.53, 'morning': 0.72}
\`\`\`

Within each course, lessons started in the evening are completed *more* often (0.85 against 0.80; 0.45 against 0.40). Overall, evening looks far worse (0.53 against 0.72). The reason is the mix: most lessons started in the evening are in the hard advanced course. This is **Simpson's paradox**, and it is why the Module 1 plan said to compare within each course. Neither the overall nor the per-course view is automatically right; you need to know which comparison answers your question, and you should show both.

## 3. Multiple comparisons as overfitting

The third trap is the subtlest. If you compute many correlations and report the "significant" ones, some will be pure chance. A **p-value** is the probability of seeing a correlation at least this strong if there were really no relationship. By convention, results with p < 0.05 are often called "significant". Here are 20 columns of random noise with 30 rows each, so every true correlation is zero.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scipy)
import numpy as np
from scipy import stats

rng = np.random.default_rng(1)
data = rng.normal(size=(30, 20))
results = []
for i in range(20):
    for j in range(i + 1, 20):
        r, p = stats.pearsonr(data[:, i], data[:, j])
        results.append((i, j, round(float(r), 2), float(p)))
hits = [t for t in results if t[3] < 0.05]
print(len(results), "pairs of unrelated columns;", len(hits), "with p < 0.05")
print("strongest r:", max(results, key=lambda t: abs(t[2]))[:3])
print("after Bonferroni (p < 0.05/190):", sum(t[3] < 0.05 / len(results) for t in results))
\`\`\`

\`\`\`text
190 pairs of unrelated columns; 9 with p < 0.05
strongest r: (0, 8, -0.55)
after Bonferroni (p < 0.05/190): 0
\`\`\`

Nine of 190 pairs passed the usual p < 0.05 test, and one pair reached r = -0.55, which would look convincing in a chart. All of it is noise. Testing at the 5% level means about 1 in 20 unrelated pairs will pass by chance. The **Bonferroni correction** divides the threshold by the number of tests; with it, none pass.

This is the analytical version of **overfitting**: a pattern that fits this particular sample, found by searching, that will not hold on new data. It is why your question log from Module 1 matters. A finding you went looking for in advance is evidence; a finding you picked from 190 tries is a hypothesis to test on fresh data.

## Correlation is not causation

Finally, the familiar warning, which the Simpson example already illustrated: a correlation can come from a third variable (course difficulty), from reverse direction, or from chance. EDA reports associations and proposes explanations to test.`,
          keyTerms: [
            { term: "Pearson correlation (r)", definition: "Measures how well a straight line fits two numeric variables, from -1 to 1." },
            { term: "Anscombe's quartet", definition: "Four datasets with the same summary statistics and very different plots." },
            { term: "Simpson's paradox", definition: "A trend in combined data that reverses within every subgroup." },
            { term: "p-value", definition: "The probability of a result at least as extreme as the one observed if there were no real effect." },
            { term: "Bonferroni correction", definition: "Dividing a significance threshold by the number of tests to limit false positives." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Pearson correlation by hand",
            prompt: `Write \`pearson(xs, ys)\` that returns the Pearson correlation of two equal-length lists:

r = sum((x - mean_x) * (y - mean_y)) / sqrt(sum((x - mean_x)²) * sum((y - mean_y)²))

Return \`None\` if either list has zero variance (all values equal), since r is undefined then. Test it on Anscombe's sets I and IV: their r values match, yet set IV's correlation comes from a single point.`,
            starter: `import math

X1 = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5]
Y1 = [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]
X4 = [8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8]
Y4 = [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.50, 5.56, 7.91, 6.89]

def pearson(xs, ys):
    # your code here
    return 0.0

print(round(pearson(X1, Y1), 3), round(pearson(X4, Y4), 3))
`,
            solution: `import math

X1 = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5]
Y1 = [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]
X4 = [8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8]
Y4 = [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.50, 5.56, 7.91, 6.89]

def pearson(xs, ys):
    mean_x = sum(xs) / len(xs)
    mean_y = sum(ys) / len(ys)
    sxy = sum((x - mean_x) * (y - mean_y) for x, y in zip(xs, ys))
    sxx = sum((x - mean_x) ** 2 for x in xs)
    syy = sum((y - mean_y) ** 2 for y in ys)
    if sxx == 0 or syy == 0:
        return None
    return sxy / math.sqrt(sxx * syy)

print(round(pearson(X1, Y1), 3), round(pearson(X4, Y4), 3))
`,
            tests: [
              { name: "Anscombe I gives about 0.816", check: "round(pearson(X1, Y1), 3) == 0.816" },
              { name: "Anscombe IV gives about 0.817", check: "round(pearson(X4, Y4), 3) == 0.817" },
              { name: "perfect negative line gives -1", check: "abs(pearson([1, 2, 3], [6, 4, 2]) + 1) < 1e-9" },
              { name: "zero variance returns None", check: "pearson([8, 8, 8], [1, 2, 3]) is None" },
              { name: "without the single point, set IV has no defined r", check: "pearson(X4[:7] + X4[8:], Y4[:7] + Y4[8:]) is None" },
            ],
            hints: [
              "Compute both means first, then the three sums in one pass each with zip().",
              "Check for a zero sum of squares before dividing.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Overall, a tutoring programme's participants pass at a lower rate than non-participants. Within each school, participants pass at a higher rate. Most participants come from the two schools with the lowest pass rates.",
              prompt: "What is going on?",
              options: [
                "The programme lowers pass rates, just as the overall figure shows",
                "Simpson's paradox: school mix drives the overall comparison",
                "The within-school figures must contain a calculation error",
                "The two weakest schools should be left out of the comparison",
              ],
              answer: 1,
              feedback: [
                "The overall gap comes from where participants are concentrated, not from the programme itself.",
                "Correct. Participants are concentrated in low-pass schools, which drags their overall rate down even though they do better within each school.",
                "Both views can be correct arithmetic; the reversal comes from unequal group mixes.",
                "That would drop most of the participants; compare within each school instead of removing schools.",
              ],
              explain: "When group mix differs, combined and within-group comparisons can disagree. Show both and decide which answers the question.",
            },
            {
              type: "single",
              prompt: "An analyst correlates 40 survey questions with course satisfaction and reports the 3 with p < 0.05 as \"key drivers\". What is the main problem?",
              options: [
                "With 40 tests, about 2 would pass at p < 0.05 by chance alone",
                "The threshold should be p < 0.1 for a survey of this kind",
                "The 3 questions may be correlated with each other",
                "Survey answers need a rank correlation instead",
              ],
              answer: 0,
              feedback: [
                "Correct. Searching 40 relationships at the 5% level expects about 2 false positives, so the 3 hits are weak evidence without correction or fresh data.",
                "A looser threshold would let through even more chance results. The issue is how many tests were run.",
                "They may overlap, but that matters only if the results are real. First ask how many hits chance alone would give.",
                "A rank correlation can suit ordered answers, but 40 of those tests would produce false positives too.",
              ],
              explain: "Many tests guarantee some false positives. Correct for multiple comparisons or confirm on new data before calling anything a driver.",
            },
          ],
          takeaways: [
            "Plot before you summarise: identical r values can hide completely different data.",
            "Check relationships within subgroups; Simpson's paradox can reverse a combined trend.",
            "Searching many relationships is a form of overfitting: correct for it or confirm on fresh data.",
          ],
          resources: [
            { title: "Anscombe's quartet", url: "https://en.wikipedia.org/wiki/Anscombe%27s_quartet", note: "The four datasets and their plots" },
            { title: "Simpson's paradox", url: "https://en.wikipedia.org/wiki/Simpson%27s_paradox", note: "Examples and explanation" },
            { title: "Multiple comparisons problem", url: "https://en.wikipedia.org/wiki/Multiple_comparisons_problem", note: "Why many tests produce false positives" },
          ],
        },
        {
          id: "comparing-groups-with-the-bootstrap",
          title: "Comparing groups with uncertainty: the bootstrap",
          objectives: [
            "Explain why a difference between sample means needs an uncertainty interval",
            "Compute a percentile bootstrap interval with a seeded generator",
            "Interpret how sample size changes interval width",
          ],
          body: `Most exploratory questions end in a comparison: morning against evening, one cultivar against another, patients with high BMI against the rest. A difference between two sample means is a single number from one particular sample. Another sample from the same population would give a different number. Reporting the difference without saying how much it might vary is the most common way EDA overstates its evidence.

## The idea of the bootstrap

The **bootstrap** estimates that variation using only the data you have. The reasoning: your sample is the best picture you have of the population, so you can imitate "drawing a new sample" by drawing from your sample **with replacement**, the same number of times as its size. Some rows appear twice in a resample, some not at all. Compute the statistic on each resample, repeat thousands of times, and the spread of those results approximates how much the statistic would vary between samples.

A **percentile bootstrap interval** takes the 2.5th and 97.5th percentiles of the resampled statistics as a 95% interval.

## A worked example

In the bundled diabetes dataset, the target is a measure of disease progression one year after baseline. Do patients with BMI of 30 or more have higher progression scores than the rest, and how sure can we be about the size of the gap?

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import load_diabetes

X, y = load_diabetes(return_X_y=True, scaled=False)
bmi_high = X[:, 2] >= 30
a, b = y[bmi_high], y[~bmi_high]
print("groups:", len(a), len(b), "| observed difference in means:", round(a.mean() - b.mean(), 1))

rng = np.random.default_rng(0)
diffs = []
for _ in range(5000):
    ra = rng.choice(a, size=len(a), replace=True)
    rb = rng.choice(b, size=len(b), replace=True)
    diffs.append(ra.mean() - rb.mean())
low, high = np.percentile(diffs, [2.5, 97.5])
print("95% bootstrap interval:", round(low, 1), "to", round(high, 1))

small_a, small_b = a[:8], b[:8]
small = [rng.choice(small_a, 8).mean() - rng.choice(small_b, 8).mean() for _ in range(5000)]
print("with 8 per group:", np.round(np.percentile(small, [2.5, 97.5]), 1).tolist())
\`\`\`

\`\`\`text
groups: 99 343 | observed difference in means: 78.9
95% bootstrap interval: 63.0 to 95.0
with 8 per group: [0.2, 114.5]
\`\`\`

The 99 patients with BMI of 30 or more have a mean progression score 78.9 points higher than the other 343. The bootstrap interval runs from 63.0 to 95.0: the gap is clearly positive, and its size is plausibly anywhere in that range. Each group is resampled separately, which keeps the group sizes fixed as they were in the data.

The last line repeats the exercise with only the first 8 patients in each group. That is a shortcut to keep the example brief; in real work draw a random subsample, because first rows are not a fair sample. The interval widens to roughly 0 to 115: with so little data, the true gap could be close to nothing or larger than the full-data estimate. The point estimate alone would hide that completely.

## What the interval does and does not mean

The misconception to avoid is "the interval shows that 95% of patients fall in this range". It does not. It describes uncertainty about the **difference in means**, not the spread of individual patients. Individual progression scores vary enormously; the mean difference is estimated fairly precisely because there are hundreds of patients.

Some further limits:

- The bootstrap assumes your sample represents the population. It cannot fix selection bias from Module 1 or MNAR missingness from Module 2. It measures sampling variation only.
- It assumes the rows you resample are independent. If one learner contributes many sessions, those sessions resemble each other, and resampling sessions usually gives an interval that is far too narrow. Resample the independent unit instead: draw whole learners with replacement, or summarise to one value per learner first and bootstrap those values. If the same learner appears in both groups, as in morning against evening sessions, do not resample the groups separately. Draw learners once per resample and take all their sessions, or bootstrap each learner's own difference if every learner is in both groups.
- It works poorly with very small samples, and for statistics driven by a few extreme values, such as the maximum.
- An interval excluding zero is not proof of cause. Patients with high BMI differ in age, blood pressure and more.
- Seed the generator so the interval is reproducible, and report the number of resamples. With 5,000 resamples, rerunning with a different seed moves the endpoints only slightly.

## Reporting it

Write comparisons as an estimate with an interval and a sample size: "Patients with BMI of 30 or more had higher progression scores (difference in means 78.9, 95% bootstrap interval 63.0 to 95.0; n = 99 and 343)." That sentence carries the size, the uncertainty and the evidence base, and it does not claim cause.`,
          keyTerms: [
            { term: "Resample", definition: "A sample drawn with replacement from the observed data, of the same size." },
            { term: "Percentile bootstrap interval", definition: "An interval from the lower and upper percentiles of a statistic computed on many resamples." },
            { term: "Sampling variation", definition: "How much a statistic would change from one random sample to another." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A seeded bootstrap interval",
            prompt: `Write \`bootstrap_ci(values, n_resamples, seed)\` that returns a 95% percentile bootstrap interval for the mean as a tuple \`(low, high)\`, each rounded to 2 decimal places.

Steps:
1. Create \`rng = random.Random(seed)\`.
2. For each resample, draw \`len(values)\` values with \`rng.choices(values, k=len(values))\` and record \`statistics.fmean\` of them.
3. Sort the recorded means. Use \`means[int(0.025 * n_resamples)]\` as the low end and \`means[int(0.975 * n_resamples) - 1]\` as the high end.`,
            starter: `import random
import statistics

EVENING = [12, 30, 25, 41, 18, 22, 35, 28, 15, 33]

def bootstrap_ci(values, n_resamples, seed):
    # your code here
    return (0.0, 0.0)

print(statistics.fmean(EVENING), bootstrap_ci(EVENING, 2000, seed=1))
`,
            solution: `import random
import statistics

EVENING = [12, 30, 25, 41, 18, 22, 35, 28, 15, 33]

def bootstrap_ci(values, n_resamples, seed):
    rng = random.Random(seed)
    means = []
    for _ in range(n_resamples):
        resample = rng.choices(values, k=len(values))
        means.append(statistics.fmean(resample))
    means.sort()
    low = means[int(0.025 * n_resamples)]
    high = means[int(0.975 * n_resamples) - 1]
    return round(low, 2), round(high, 2)

print(statistics.fmean(EVENING), bootstrap_ci(EVENING, 2000, seed=1))
`,
            tests: [
              { name: "matches the seeded reference interval", check: "bootstrap_ci(EVENING, 2000, 1) == (20.4, 31.2)" },
              { name: "same seed, same interval", check: "bootstrap_ci(EVENING, 500, 9) == bootstrap_ci(EVENING, 500, 9)" },
              { name: "interval contains the sample mean", check: "bootstrap_ci(EVENING, 2000, 1)[0] < statistics.fmean(EVENING) < bootstrap_ci(EVENING, 2000, 1)[1]" },
              { name: "works on another sample", check: "bootstrap_ci([1, 2, 3, 4, 5, 6, 7, 8], 1000, 3) == (2.88, 6.12)" },
            ],
            hints: [
              "rng.choices(values, k=len(values)) samples with replacement.",
              "Collect all the resampled means in a list and sort it before picking the two positions.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A report says: \"Evening learners average 25.9 minutes (95% bootstrap interval 20.4 to 31.2).\" What does the interval describe?",
              options: [
                "The range containing 95% of individual evening sessions",
                "Uncertainty about the average, given the sample",
                "The probability that evening learners study longer than morning learners",
                "The range that the average of the next cohort will fall within",
              ],
              answer: 1,
              feedback: [
                "Individual sessions spread much more widely; the interval is about the mean, not about individual values.",
                "Correct. It approximates how much the sample mean would vary across samples like this one.",
                "The interval concerns one group's mean, not a comparison with another group.",
                "The next cohort may differ in ways this sample can't show. The bootstrap only reflects sampling variation in this data.",
              ],
              explain: "A bootstrap interval for a mean describes sampling uncertainty in that mean, not the spread of individuals.",
            },
            {
              type: "scenario",
              scenario: "A survey of learners who volunteered for interviews shows a large satisfaction gap between two course formats, with a narrow 95% bootstrap interval.",
              prompt: "Which limitation does the narrow interval NOT address?",
              options: [
                "Random sampling variation in the mean difference",
                "That volunteers may differ from other learners",
                "The number of resamples used",
                "The size of the sample in each format",
              ],
              answer: 1,
              feedback: [
                "Sampling variation is exactly what the bootstrap does quantify.",
                "Correct. The bootstrap resamples the volunteers you have; it cannot correct for who chose to take part.",
                "The resample count affects precision of the interval estimate, which the method handles; it is not an unaddressed bias.",
                "Sample size is reflected in the interval: smaller samples give wider ones.",
              ],
              explain: "The bootstrap measures sampling variation only. Selection bias and missingness bias remain and must be reported separately.",
            },
          ],
          takeaways: [
            "Report group differences with an interval and sample sizes, never a bare point estimate.",
            "The bootstrap resamples with replacement to approximate sampling variation; seed it and report the resample count.",
            "Intervals describe uncertainty in a statistic, not the spread of individuals, and cannot fix biased collection. Resample the independent unit, such as the learner, not repeated rows from the same person.",
          ],
          resources: [
            { title: "Bootstrapping (statistics)", url: "https://en.wikipedia.org/wiki/Bootstrapping_(statistics)", note: "Overview of the method and its assumptions" },
            { title: "numpy.random.Generator.choice", url: "https://numpy.org/doc/stable/reference/random/generated/numpy.random.Generator.choice.html", note: "Sampling with replacement in NumPy" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "House prices in a town have a mean of 410,000 and a median of 290,000. What does the gap tell you?",
            options: [
              "The distribution is right-skewed",
              "Half of the houses cost over 410,000",
              "Most houses cost about 410,000",
              "The distribution is left-skewed",
            ],
            answer: 0,
            feedback: [
              "Correct. A few very high prices pull the mean above the median.",
              "The median is the halfway point, so half cost over 290,000. Fewer than half cost more than the mean here.",
              "The median shows half the houses cost under 290,000, so 410,000 is not typical.",
              "A long left tail would pull the mean below the median, not above it.",
            ],
            explain: "A mean far above the median signals a long right tail. Report both and describe the shape.",
          },
          {
            type: "multi",
            prompt: "Anscombe's four datasets share a mean, correlation and fitted line. Which conclusions follow? Select all that apply.",
            options: [
              "Identical summaries can describe very different relationships",
              "A correlation of 0.82 guarantees a straight-line relationship",
              "A single point can create most of a correlation",
              "Plotting the data is needed before summarising a relationship",
              "Removing outliers first makes the plot unnecessary",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: the four plots look nothing alike despite equal statistics.",
              "Set II is a curve with the same r, so a high r does not establish a straight line.",
              "Correct: in set IV one point at x = 19 creates the correlation.",
              "Correct: that is the quartet's purpose.",
              "Set II is a smooth curve with no outlier to remove, so only a plot shows that a line is the wrong model.",
            ],
            explain: "Summary statistics compress away shape. Plot first, then summarise, and watch for influential points.",
          },
          {
            type: "fill",
            prompt: "A pattern in combined data that reverses within every subgroup is called ____'s paradox.",
            accept: ["Simpson", "Simpsons", "Simpson's"],
            explain: "Simpson's paradox arises when groups are mixed in different proportions across the comparison.",
          },
          {
            type: "debug",
            prompt: "This bootstrap should resample each group with replacement. Click the line that makes every resample identical to the original data.",
            language: "python",
            code: `rng = np.random.default_rng(0)
diffs = []
for _ in range(5000):
    ra = rng.choice(a, size=len(a), replace=False)
    rb = rng.choice(b, size=len(b), replace=True)
    diffs.append(ra.mean() - rb.mean())`,
            answerLine: 4,
            fix: "    ra = rng.choice(a, size=len(a), replace=True)",
            explain: "Drawing every value of group a without replacement just shuffles them, so the mean never changes and the interval for group a has zero width.",
          },
          {
            type: "scenario",
            scenario: "A team tests 60 website colour variants against sign-ups in historical logs and finds 4 with p < 0.05. They want to roll out the best one immediately.",
            prompt: "What is the most defensible next step?",
            options: [
              "Roll out the best variant: p < 0.05 is significant",
              "Treat the 4 as hypotheses and test the best in a new experiment",
              "Report all 60 results as equally uninformative and stop",
              "Check the 4 again on the same logs with a bootstrap",
            ],
            answer: 1,
            feedback: [
              "With 60 tests, about 3 would pass at the 5% level by chance, so 4 hits are weak evidence.",
              "Correct. Findings from a search are leads; a fresh, planned test confirms or rejects them.",
              "The search is still useful for choosing what to test next.",
              "The same logs hold the same chance patterns, so a second method can't confirm them. New data can.",
            ],
            explain: "Selecting the best of many comparisons overfits the sample. Confirm on new data with a pre-planned test.",
          },
          {
            type: "order",
            prompt: "Put the steps of a percentile bootstrap for a mean in order.",
            items: [
              "Seed a random number generator",
              "Draw a resample of the same size, with replacement",
              "Compute the mean of the resample and store it",
              "Repeat the draw and the mean thousands of times",
              "Sort the stored means and read off the 2.5th and 97.5th percentiles",
            ],
            explain: "Seed, resample with replacement, compute, repeat, then take percentiles of the stored statistics.",
          },
        ],
      },
    },
    {
      id: "designing-honest-charts",
      title: "Designing honest charts",
      summary: "Choose a chart for the question, encode values with honest scales and baselines, use colour and annotation accessibly, and recognise misleading charts.",
      lessons: [
        {
          id: "choosing-a-chart",
          title: "Choosing a chart for the question",
          objectives: [
            "Match common analytical questions to chart types",
            "Explain why position and length are read more accurately than angle, area or colour",
            "Order categories so a chart answers its question at a glance",
          ],
          body: `A chart is an argument about data, and the first decision is what that argument is. The misconception that causes most weak charts is starting from the chart type ("let's do a pie chart") instead of the question ("which cultivar has the highest alcohol content, and by how much?"). Once the question is clear, the chart type usually follows.

## Questions and the charts that answer them

| Question | Good default | Why |
|---|---|---|
| How is one numeric variable distributed? | Histogram, or a box plot for several groups | Shows shape, centre, spread and tails |
| How do categories compare on one value? | Bar chart, sorted | Lengths from a common baseline are easy to compare |
| How does a value change over time? | Line chart | Position along a continuous axis shows trend and seasonality |
| How are two numeric variables related? | Scatter plot | Shows form, strength, clusters and outliers (Anscombe) |
| How do parts make up a whole? | Stacked bar, or a pie with few parts | Only when the whole is meaningful and parts are few |
| How does a pattern differ across groups? | Small multiples | Same chart repeated per group with shared axes (Module 5) |

## Why some encodings beat others

An **encoding** is the visual property that carries a value: position, length, angle, area, colour intensity or hue. People compare them with very different accuracy. Research on graphical perception, most famously by William Cleveland and Robert McGill in the 1980s, found that judgements of position along a common scale are the most accurate, followed by length, with angle, area and colour saturation markedly worse.

This is why a sorted bar chart usually beats a pie chart for comparing categories. In a pie, you compare angles and areas, and two slices of 23% and 26% look almost identical. In a bar chart, you compare bar ends against a shared axis, and the difference is visible. A pie chart is not forbidden: for two or three parts of a meaningful whole, such as the share of sessions on mobile versus laptop, it can be clear. It becomes a problem when there are many slices or when the reader needs to compare similar values.

## A worked example

Which wine cultivar has the highest average alcohol content? A horizontal bar chart, sorted by value, answers it directly.

\`\`\`python
# Demonstrated (Python 3.13, pandas 3.1, matplotlib 3.11, scikit-learn 1.10)
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from sklearn.datasets import load_wine

wine = load_wine(as_frame=True)
df = wine.frame
names = {i: str(n) for i, n in enumerate(wine.target_names)}
means = df.groupby("target")["alcohol"].mean().rename(index=names).sort_values()
print(means.round(2).to_dict())

fig, ax = plt.subplots(figsize=(5, 2.5))
ax.barh(means.index, means.values, color="#4a7bb7")
ax.set_xlabel("Mean alcohol (% vol)")
fig.savefig("alcohol_by_cultivar.png", dpi=100)
print(len(ax.patches), "bars, x from", ax.get_xlim()[0])
print([t.get_text() for t in ax.get_yticklabels()])
\`\`\`

\`\`\`text
{'class_1': 12.28, 'class_2': 13.15, 'class_0': 13.74}
3 bars, x from 0.0
['class_1', 'class_2', 'class_0']
\`\`\`

The saved chart has three horizontal bars, sorted from class_1 (12.28%) at the bottom to class_0 (13.74%) at the top, and matplotlib starts the bar axis at 0, so bar lengths are proportional to the values. Horizontal bars leave room for long category labels without rotating text. Sorting puts the answer to the question, the highest cultivar, in an obvious place.

Notice what the chart does not show: the spread within each cultivar. Means of 13.15 and 13.74 might come from heavily overlapping distributions. If the question were "can alcohol content tell the cultivars apart?", a box plot or overlaid histograms would answer it better than bars of means. Same data, different question, different chart.

## Practical rules

- Write the question as the chart's title or caption, or better, write the answer: "class_0 wines have the highest average alcohol".
- Sort categories by value unless they have a natural order (months, age bands, ratings).
- Prefer position and length for the comparison that matters most; use colour for a secondary grouping.
- When in doubt, try two chart types and ask which one lets a reader answer the question faster and more accurately.`,
          keyTerms: [
            { term: "Encoding", definition: "The visual property (position, length, angle, area, colour) that represents a value." },
            { term: "Graphical perception", definition: "How accurately people decode values from different encodings." },
            { term: "Box plot", definition: "A chart showing the median, quartiles and extreme values of a distribution." },
          ],
          exercise: {
            type: "match",
            title: "Match the question to the chart",
            prompt: "Pair each analytical question with the chart type that answers it most directly.",
            pairs: [
              ["How are session lengths distributed?", "Histogram"],
              ["Which of 12 courses has the highest completion rate?", "Sorted bar chart"],
              ["How did weekly sign-ups change over two years?", "Line chart"],
              ["Is alcohol content related to colour intensity?", "Scatter plot"],
              ["Does the BMI-progression relationship look the same for each sex?", "Small multiples of scatter plots"],
            ],
            explain: "Distributions call for histograms, category comparisons for sorted bars, change over time for lines, relationships between two numeric variables for scatter plots, and the same pattern across groups for small multiples.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A report shows the share of learners in 9 countries as a pie chart. Four slices are between 9% and 12%, and readers keep asking which is largest.",
              prompt: "What would answer their question best?",
              options: [
                "A bubble chart with one circle per country",
                "A horizontal bar chart sorted by share",
                "A single stacked bar with a segment per country",
                "A donut chart with the total in the middle of the ring",
              ],
              answer: 1,
              feedback: [
                "Circles show values by area, which is read less accurately than length, so shares of 9% and 12% would still look alike.",
                "Correct. Lengths from a common baseline make small differences visible, and sorting shows the ranking at once.",
                "This uses length, but only the first segment starts at the baseline, so the four close shares are still hard to compare.",
                "A donut still asks readers to compare arc lengths, which is no easier than angles.",
              ],
              explain: "Position and length are read more accurately than angle or area. Sorted bars suit comparisons among many similar values.",
            },
            {
              type: "single",
              prompt: "Your question is whether alcohol content can separate the three wine cultivars. Which chart answers it better than bars of mean alcohol?",
              options: [
                "A bar chart of median alcohol per cultivar",
                "Box plots of alcohol per cultivar",
                "A line chart of alcohol in row order",
                "A single histogram of alcohol for all wines combined",
              ],
              answer: 1,
              feedback: [
                "A median is still one number per group, so it hides the within-group spread that separation depends on.",
                "Correct. Separation depends on how much the distributions overlap, which box plots and histograms show.",
                "Row order is arbitrary here (the file is sorted by class), so a line through it implies a sequence that does not exist.",
                "Combining the groups removes the comparison the question is about.",
              ],
              explain: "Means hide overlap. To judge separation, show each group's distribution.",
            },
          ],
          takeaways: [
            "Start from the question, then choose the chart.",
            "Position and length are decoded more accurately than angle, area or colour.",
            "Sort categories unless they have a natural order, and title charts with the finding.",
          ],
          resources: [
            { title: "Matplotlib plot types", url: "https://matplotlib.org/stable/plot_types/index.html", note: "Official gallery of basic chart types" },
          ],
        },
        {
          id: "encodings-scales-and-baselines",
          title: "Encodings, scales and baselines",
          objectives: [
            "Explain why bar charts need a zero baseline and line charts may not",
            "Quantify distortion with the lie factor",
            "Choose between linear and logarithmic scales",
          ],
          body: `Once you have chosen a chart, the scale decides how faithfully it shows the data. Most misleading charts are not fabricated; they use real numbers with a scale that exaggerates or hides differences.

## Bars encode length, so they need zero

A bar's value is read from its **length**. If the axis starts at 0.80 instead of 0, the visible length is the value minus 0.80, and comparisons of length stop matching comparisons of value. Here are two completion rates, 0.82 and 0.86, drawn on a truncated axis and on a zero-based one.

\`\`\`python
# Demonstrated (Python 3.13, matplotlib 3.11)
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

labels, rates = ["Course A", "Course B"], [0.82, 0.86]
fig, (left, right) = plt.subplots(1, 2, figsize=(6, 3))
left.bar(labels, rates)
left.set_ylim(0.80, 0.87)
right.bar(labels, rates)
right.set_ylim(0, 1)
fig.savefig("baselines.png", dpi=100)

def drawn_ratio(ax):
    bottom = ax.get_ylim()[0]
    return (rates[1] - bottom) / (rates[0] - bottom)

print("data ratio:", round(rates[1] / rates[0], 3))
for name, ax in [("truncated", left), ("zero-based", right)]:
    print(name, "axis starts at", ax.get_ylim()[0], "| bar B drawn", round(drawn_ratio(ax), 2), "x bar A")
lie = (drawn_ratio(left) - 1) / (rates[1] / rates[0] - 1)
print("lie factor of truncated chart:", round(lie, 1))
\`\`\`

\`\`\`text
data ratio: 1.049
truncated axis starts at 0.8 | bar B drawn 3.0 x bar A
zero-based axis starts at 0.0 | bar B drawn 1.05 x bar A
lie factor of truncated chart: 41.0
\`\`\`

Course B's rate is about 5% higher than Course A's. On the truncated chart, bar B is drawn three times as tall as bar A. Edward Tufte called the ratio between the size of an effect shown in a graphic and the size of the effect in the data the **lie factor**. Here it is 41: the chart exaggerates the difference forty-one-fold. On the zero-based chart, the bars differ by 5%, exactly as the data does.

## Lines encode position, so zero is optional

The misconception is that "every axis must start at zero". That rule belongs to bars (and areas), whose length or area carries the value. A line chart encodes values by **position**: the reader compares heights of points and the slope between them, not the distance from the axis to the line. Forcing zero onto a chart of body temperature or of a share price that moves between 98 and 104 flattens every real change into a straight line. For line charts, choose a range that shows the variation that matters, and label the axis clearly so readers can see where it starts.

The honest question for any scale is: **does the visual difference match the size of the real difference, in the way the reader will read it?**

## Linear and logarithmic scales

A **logarithmic scale** places equal ratios at equal distances: 10 to 100 takes the same space as 100 to 1,000. Use it when:

- values span several orders of magnitude, such as file sizes or city populations, and a linear axis would squash most points into a corner, or
- the question is about relative change (growth rates), where a steady percentage growth appears as a straight line.

Log scales confuse readers who do not notice them, so label them explicitly ("log scale") and use tick values readers know (1, 10, 100, 1,000). Never use a log scale on a bar chart: zero cannot appear on a log axis, so bar length loses its meaning.

## Aspect ratio and dual axes

Stretching a line chart vertically makes changes look dramatic; squashing it hides them. There is no single correct ratio, but compare charts at the same aspect ratio and avoid choosing one to make a trend look steeper than it is.

**Dual-axis charts** plot two series with different units against left and right axes. Because each axis can be scaled independently, the designer can make the two lines cross, run parallel or diverge at will. The apparent relationship is a choice of scales, not a finding. Prefer two aligned panels sharing the time axis, which Module 5 shows with small multiples.

## Build it yourself

In the exercise you redraw a bar chart as inline SVG with a true zero baseline. SVG's y-axis points down, so a bar of height h standing on a baseline at y = 190 has its top at y = 190 - h. Working at this level makes the encoding explicit: the number you choose for each height is the value times a scale, with nothing hidden.`,
          keyTerms: [
            { term: "Baseline", definition: "The value where bars start; for bar charts it should be zero." },
            { term: "Lie factor", definition: "Size of the effect shown in a graphic divided by the size of the effect in the data." },
            { term: "Logarithmic scale", definition: "An axis where equal distances represent equal ratios." },
            { term: "Dual-axis chart", definition: "A chart with separate left and right axes for two series, whose apparent relationship depends on scaling choices." },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Redraw a bar chart with a zero baseline",
            prompt: `The starter SVG shows completion rates of 82%, 84% and 86% for three courses, but its bars start at 80%, so the differences look huge.

Redraw it honestly:

- Use a scale of **2 px per percentage point from zero**, so 82% has \`height="164"\`, 84% has \`height="168"\` and 86% has \`height="172"\`.
- The baseline stays at y = 190, so each bar's \`y\` is 190 minus its height: \`26\`, \`22\` and \`18\`.
- Keep exactly three \`rect\` bars.
- Change the axis label text from \`80%\` to \`0%\`.
- Add a \`title\` element inside the \`svg\` describing the chart.`,
            starter: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Completion rates</title>
  </head>
  <body>
    <svg width="320" height="220" role="img" aria-label="Completion rate by course">
      <line x1="40" y1="190" x2="300" y2="190" stroke="#333" />
      <text x="4" y="194" font-size="12">80%</text>
      <rect x="60" y="150" width="50" height="40" fill="#4a7bb7" />
      <rect x="140" y="110" width="50" height="80" fill="#4a7bb7" />
      <rect x="220" y="70" width="50" height="120" fill="#4a7bb7" />
      <text x="70" y="206" font-size="12">A</text>
      <text x="150" y="206" font-size="12">B</text>
      <text x="230" y="206" font-size="12">C</text>
    </svg>
  </body>
</html>`,
            solution: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Completion rates</title>
  </head>
  <body>
    <svg width="320" height="220" role="img" aria-label="Completion rate by course">
      <title>Completion rate by course: A 82%, B 84%, C 86%</title>
      <line x1="40" y1="190" x2="300" y2="190" stroke="#333" />
      <text x="4" y="194" font-size="12">0%</text>
      <rect x="60" y="26" width="50" height="164" fill="#4a7bb7" />
      <rect x="140" y="22" width="50" height="168" fill="#4a7bb7" />
      <rect x="220" y="18" width="50" height="172" fill="#4a7bb7" />
      <text x="70" y="206" font-size="12">A</text>
      <text x="150" y="206" font-size="12">B</text>
      <text x="230" y="206" font-size="12">C</text>
    </svg>
  </body>
</html>`,
            checks: [
              { description: "There are exactly three bars", selector: "svg rect", min: 3, max: 3 },
              { description: "The 82% bar is 164 px tall", selector: "svg rect", attr: { name: "height", value: "164" } },
              { description: "The 84% bar is 168 px tall", selector: "svg rect", attr: { name: "height", value: "168" } },
              { description: "The 86% bar is 172 px tall", selector: "svg rect", attr: { name: "height", value: "172" } },
              { description: "The tallest bar's top is at y = 18", selector: "svg rect", attr: { name: "y", value: "18" } },
              { description: "The axis is labelled 0%", selector: "svg text", text: "0%" },
              { description: "No label still says 80%", selector: "svg text", text: "80%", min: 0, max: 0 },
              { description: "The SVG has a title", selector: "svg title" },
            ],
            hints: [
              "Height = value x 2, so 82 becomes 164.",
              "y = 190 - height, so the 164 px bar starts at y = 26.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A line chart of daily average body temperature for a ward ranges from 36.4 to 37.6 °C, with the y-axis from 36 to 38. A reviewer says the axis must start at zero. Is the reviewer right?",
              options: [
                "Yes, every chart axis must start at zero",
                "No, not for a labelled line chart",
                "Yes, because a short axis exaggerates small changes",
                "No, axes should always start at the minimum value",
              ],
              answer: 1,
              feedback: [
                "The zero rule applies to bars and areas, whose length or area carries the value.",
                "Correct. A line encodes values by position; starting at zero would flatten clinically important changes into a straight line.",
                "A change of about one degree matters clinically, so a labelled 36 to 38 range shows it at a fair size.",
                "Starting exactly at the minimum is not a rule either; choose a range that shows the variation honestly and label it.",
              ],
              explain: "Bars need zero; lines need a range that shows real variation without exaggerating it, with clear labels.",
            },
            {
              type: "scenario",
              scenario: "A dashboard plots revenue (left axis, millions) and support tickets (right axis, thousands) as two lines that rise together almost perfectly.",
              prompt: "What is the main concern?",
              options: [
                "The two lines ought to be drawn in clearly different colours",
                "The apparent link depends on how the two axes were scaled",
                "Revenue should be shown in thousands rather than in millions",
                "Both series should be smoothed before they are plotted",
              ],
              answer: 1,
              feedback: [
                "Colour helps tell the lines apart, but it does not address whether the alignment is real.",
                "Correct. With independent axes, a designer can make almost any two rising series overlap; use aligned panels instead.",
                "Changing units on one axis is exactly the kind of choice that moves the lines around.",
                "Smoothing removes small bumps, but how well the lines match would still depend on the two scales.",
              ],
              explain: "Dual axes let scale choices create apparent relationships. Prefer separate panels with a shared time axis.",
            },
          ],
          takeaways: [
            "Bars encode length, so their axis must start at zero.",
            "Lines encode position, so choose a labelled range that shows real variation.",
            "Measure distortion with the lie factor, label log scales, and avoid dual axes.",
          ],
          resources: [
            { title: "Matplotlib: axis scales", url: "https://matplotlib.org/stable/users/explain/axes/axes_scales.html", note: "Linear, log and other scales in matplotlib" },
            { title: "SVG 2: Basic shapes", url: "https://www.w3.org/TR/SVG2/shapes.html", note: "W3C specification of rect, line and other shapes used in the exercise" },
          ],
        },
        {
          id: "colour-accessibility-and-annotation",
          title: "Colour, accessibility and annotation",
          objectives: [
            "Choose sequential, diverging or categorical colour schemes",
            "Check colour contrast and avoid colour-only encodings",
            "Use titles, direct labels and text alternatives to make charts accessible",
          ],
          body: `Colour is the encoding people reach for first and decode least accurately. Used well, it groups and highlights. Used carelessly, it hides information from many readers and suggests patterns that are not there.

## Three kinds of colour scheme

- **Sequential**: light to dark in one hue, for ordered values from low to high (population density, completion rate).
- **Diverging**: two hues meeting at a neutral midpoint, for values above and below a meaningful centre (change from last year, difference from a target).
- **Categorical**: distinct hues of similar lightness for unordered groups (device type, course). Keep to a handful; beyond about six or seven, readers struggle to match colours to a legend.

A common mistake is a rainbow scale for ordered values. Rainbow colours do not change lightness steadily, so readers see false boundaries (where yellow meets green, for example) and cannot tell which end is "more". A sequential scale avoids both problems.

## Do not rely on colour alone

A significant share of people have some form of colour vision deficiency, most often difficulty telling red from green. Screens, projectors and grey-scale printers also lose colour differences. The Web Content Accessibility Guidelines (WCAG) require that colour is not the only visual means of conveying information. In a chart, that means:

- label lines and bars directly with text, rather than relying on a colour legend;
- add a second cue where needed: line style, marker shape or position;
- avoid red-versus-green as the only distinction between "good" and "bad".

## Measure contrast

WCAG defines a **contrast ratio** between two colours, from 1:1 (identical) to 21:1 (black on white). Text needs at least 4.5:1 against its background at level AA, and graphical objects needed to understand content, such as bars and lines, need at least 3:1. You can compute it yourself from the WCAG relative luminance formula.

\`\`\`python
# Demonstrated (Python 3.13)
def luminance(hex_colour):
    channels = [int(hex_colour[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    linear = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels]
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]

def contrast(fg, bg):
    hi, lo = sorted([luminance(fg), luminance(bg)], reverse=True)
    return round((hi + 0.05) / (lo + 0.05), 2)

for colour in ["#4a7bb7", "#9ecae1", "#d62728", "#2ca02c"]:
    print(colour, "on white:", contrast(colour, "#ffffff"))
print("red vs green:", contrast("#d62728", "#2ca02c"))
\`\`\`

\`\`\`text
#4a7bb7 on white: 4.37
#9ecae1 on white: 1.75
#d62728 on white: 5.02
#2ca02c on white: 3.4
red vs green: 1.48
\`\`\`

The mid-blue used in this course's charts reaches 4.37:1 on white: enough for bars (3:1) but just short of the 4.5:1 needed for small text. The pale blue, at 1.75:1, fails even for bars; it would be acceptable only as a background tint with a darker outline. The red and green both pass against white, yet against *each other* they reach only 1.48:1, so a reader who cannot distinguish their hues has almost no lightness difference to fall back on.

The misconception is that accessible charts must be dull. They need sufficient contrast and redundant cues; they can still be striking.

## Annotation does the explaining

Most readers look at a chart for a few seconds. Help them:

- **Title with the finding**: "Evening completion is higher within each course" rather than "Completion by time and course".
- **Label directly**: put the series name at the end of each line and the value at the end of each bar.
- **Annotate the key point**: one short note on the chart where something important happens ("new onboarding video launched").
- **State the data and caveats** in a caption: source, period, sample size, bins.

## Text alternatives for charts on the web

A chart image or SVG needs a text alternative for screen reader users. For inline SVG, give the \`svg\` element \`role="img"\`, add a \`title\` element as its first child with an \`id\`, and point \`aria-labelledby\` at it. The text should state what the chart shows and its main finding, not just its type. For complex charts, also provide the data as a table near the chart. You will build this in the exercise.`,
          keyTerms: [
            { term: "Sequential scheme", definition: "Colours ordered from light to dark for low-to-high values." },
            { term: "Diverging scheme", definition: "Two hues around a neutral midpoint for values above and below a centre." },
            { term: "Contrast ratio", definition: "WCAG's measure of luminance difference between two colours, from 1:1 to 21:1." },
            { term: "Direct labelling", definition: "Placing labels next to the data they describe instead of in a separate legend." },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Make an SVG chart accessible",
            prompt: `The starter chart distinguishes three devices only by colour and has no text alternative. Make it accessible:

- Give the \`svg\` \`role="img"\` and \`aria-labelledby="chart-title"\`.
- Add \`<title id="chart-title">\` as the first child of the \`svg\`, stating the finding and the word **completion** (for example, "Completion rate by device: laptop highest at 86%").
- Add a direct text label for each bar showing its value: \`71%\`, \`78%\` and \`86%\`.
- Add a text label under each bar naming its device: \`Mobile\`, \`Tablet\`, \`Laptop\`.
- Remove the colour-only legend group (the \`g\` with \`class="legend"\`).`,
            starter: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Completion by device</title>
  </head>
  <body>
    <svg width="320" height="230">
      <line x1="40" y1="190" x2="300" y2="190" stroke="#333" />
      <rect x="60" y="48" width="50" height="142" fill="#d62728" />
      <rect x="140" y="34" width="50" height="156" fill="#2ca02c" />
      <rect x="220" y="18" width="50" height="172" fill="#1f77b4" />
      <g class="legend">
        <rect x="60" y="205" width="10" height="10" fill="#d62728" />
        <rect x="140" y="205" width="10" height="10" fill="#2ca02c" />
        <rect x="220" y="205" width="10" height="10" fill="#1f77b4" />
      </g>
    </svg>
  </body>
</html>`,
            solution: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Completion by device</title>
  </head>
  <body>
    <svg width="320" height="230" role="img" aria-labelledby="chart-title">
      <title id="chart-title">Completion rate by device: laptop highest at 86%, mobile lowest at 71%</title>
      <line x1="40" y1="190" x2="300" y2="190" stroke="#333" />
      <rect x="60" y="48" width="50" height="142" fill="#d62728" />
      <rect x="140" y="34" width="50" height="156" fill="#2ca02c" />
      <rect x="220" y="18" width="50" height="172" fill="#1f77b4" />
      <text x="68" y="42" font-size="12">71%</text>
      <text x="148" y="28" font-size="12">78%</text>
      <text x="228" y="12" font-size="12">86%</text>
      <text x="62" y="206" font-size="12">Mobile</text>
      <text x="142" y="206" font-size="12">Tablet</text>
      <text x="222" y="206" font-size="12">Laptop</text>
    </svg>
  </body>
</html>`,
            checks: [
              { description: "The svg has role=\"img\"", selector: "svg", attr: { name: "role", value: "img" } },
              { description: "The svg points aria-labelledby at chart-title", selector: "svg", attr: { name: "aria-labelledby", value: "chart-title" } },
              { description: "A title with id chart-title mentions completion", selector: "svg title#chart-title", text: "completion" },
              { description: "Mobile's value is labelled 71%", selector: "svg text", text: "71%" },
              { description: "Tablet's value is labelled 78%", selector: "svg text", text: "78%" },
              { description: "Laptop's value is labelled 86%", selector: "svg text", text: "86%" },
              { description: "Mobile is named", selector: "svg text", text: "Mobile" },
              { description: "Tablet is named", selector: "svg text", text: "Tablet" },
              { description: "Laptop is named", selector: "svg text", text: "Laptop" },
              { description: "The colour-only legend is removed", selector: "g.legend", min: 0, max: 0 },
            ],
            hints: [
              "Attributes go on the opening svg tag: role=\"img\" aria-labelledby=\"chart-title\".",
              "Each label is a <text x=\"...\" y=\"...\">71%</text> element inside the svg.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A map shows the change in course enrolment since last year, from -30% to +40%. Which colour scheme fits?",
              options: [
                "A rainbow scale from red to violet",
                "A diverging scheme centred on 0% change",
                "A single sequential blue scale from -30% to +40%",
                "Seven unrelated categorical colours, one for each 10-point band",
              ],
              answer: 1,
              feedback: [
                "Rainbow scales create false boundaries and have no meaningful centre.",
                "Correct. Values fall above and below a meaningful midpoint (no change), which is what diverging schemes show.",
                "A sequential scale makes -5% and +5% look like different shades of the same thing, hiding the sign of the change.",
                "Categorical colours imply unordered groups, but these bands are ordered.",
              ],
              explain: "Use diverging schemes when values deviate in two directions from a meaningful centre.",
            },
            {
              type: "scenario",
              scenario: "A status chart marks on-track projects green and late projects red, with no labels or other cues. The colours have a contrast ratio of 1.5:1 against each other.",
              prompt: "Which change most improves accessibility?",
              options: [
                "Use a brighter red and a brighter green",
                "Add text labels or marker shapes",
                "Add a legend explaining which colour is which",
                "Use blue and orange in place of red and green",
              ],
              answer: 1,
              feedback: [
                "Brighter hues may still be indistinguishable for people with red-green colour vision deficiency.",
                "Correct. A second cue means status no longer depends on colour perception at all.",
                "A legend still relies on matching colours, which is the problem.",
                "This pair is easier for many people to tell apart, but the status would still depend on colour alone.",
              ],
              explain: "WCAG requires that colour is not the only means of conveying information. Add text or shape cues.",
            },
          ],
          takeaways: [
            "Choose sequential, diverging or categorical colours to match the data's structure.",
            "Never encode meaning by colour alone; check contrast (3:1 for graphics, 4.5:1 for text).",
            "Title with the finding, label directly and give SVG charts a text alternative.",
          ],
          resources: [
            { title: "WCAG 2.2: Non-text Contrast", url: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html", note: "The 3:1 requirement for graphical objects" },
            { title: "WCAG 2.2: Contrast (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html", note: "The 4.5:1 requirement for text" },
            { title: "Matplotlib: choosing colormaps", url: "https://matplotlib.org/stable/users/explain/colors/colormaps.html", note: "Sequential, diverging and qualitative colormaps" },
          ],
        },
        {
          id: "misleading-charts",
          title: "Recognising misleading charts",
          objectives: [
            "Identify common ways charts mislead with accurate data",
            "Describe an honest redesign for each problem",
            "Review your own charts with a short checklist",
          ],
          body: `Most misleading charts contain only true numbers. They mislead through what they include, what they leave out and how they draw it. Learning to spot these patterns protects you as a reader and, more importantly, stops you producing them by accident. Accidental distortion is far more common than deliberate deception.

## Cherry-picked windows

Choosing the start and end of a time series can reverse its story. In this generated series of weekly sign-ups, the true trend falls by about one sign-up per week.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5)
import numpy as np

rng = np.random.default_rng(3)
weeks = np.arange(52)
signups = 200 - 1.0 * weeks + rng.normal(0, 12, size=52)

def weekly_trend(start, end):
    slope, _ = np.polyfit(weeks[start:end], signups[start:end], 1)
    return round(float(slope), 1)

print("all 52 weeks:", weekly_trend(0, 52), "sign-ups per week")
windows = [(s, s + 8) for s in range(0, 45)]
best = max(windows, key=lambda w: weekly_trend(*w))
print("most flattering 8-week window:", best, weekly_trend(*best))
print("cumulative total rises every week:", bool(np.all(np.diff(np.cumsum(signups)) > 0)))
\`\`\`

\`\`\`text
all 52 weeks: -1.0 sign-ups per week
most flattering 8-week window: (3, 11) 2.5
cumulative total rises every week: True
\`\`\`

Over the year, sign-ups fall by 1.0 per week. But searching all 8-week windows finds one (weeks 3 to 10) where the trend is +2.5 per week. A chart of only those weeks, titled "Sign-ups growing", would show real data and a false story. This is the same problem as multiple comparisons in Module 3: search enough windows and one will say what you want.

The last line shows a second trick. A **cumulative** chart (running total) of the same declining series rises every single week, because each week adds a positive number of sign-ups. Cumulative charts are legitimate for totals, but they hide whether the weekly rate is growing or shrinking.

## A catalogue of problems and fixes

| Problem | What the reader sees | Honest redesign |
|---|---|---|
| Truncated bar axis | Small differences look huge | Start bars at zero, or switch to a dot plot and label the range |
| Cherry-picked window | A trend that reverses over the full period | Show the full period, or justify the window and show context |
| Cumulative instead of rate | Steady growth hiding a decline | Plot the weekly rate; use totals only when the total is the question |
| Dual axes | Two series appear linked | Separate aligned panels |
| Area or 3D effects | Size differences inflated by squared or cubed scaling | Plain 2D bars or dots |
| Unequal groups shown as counts | A bigger group looks "worse" or "better" | Show rates or proportions, with group sizes |
| Missing uncertainty | A small, noisy difference looks definitive | Add intervals and sample sizes |
| Inconsistent scales across panels | Similar panels look different | Shared axes in small multiples |

## A before-and-after example

**Before:** a bar chart titled "Mobile learners are falling behind" shows completion of 0.82 for laptop and 0.79 for mobile, with the y-axis starting at 0.78. The mobile bar looks a quarter the height of the laptop bar. There is no sample size and no interval.

**After:** the bars start at zero, so they differ by about 4% in length, matching the data. Each bar has its value printed at the end and the number of learners beneath it ("n = 412" and "n = 57"). A bootstrap interval is drawn on each bar, and the intervals overlap substantially. The title now reads "No clear difference in completion between laptop and mobile; the mobile sample is too small to say more". Same data, very different impression, and the second one is honest. Notice that it does not claim the two are the same: overlapping intervals from a small sample cannot show that.

The misconception to correct is "a chart is honest if every number in it is correct". Honesty is about the impression a reasonable reader takes away.

## A review checklist

Before you publish a chart, ask:

1. Do bars start at zero? Is any non-zero axis clearly labelled?
2. Is the time window the natural one for the question, and would a longer window change the story?
3. Are rates and group sizes shown where groups differ in size?
4. Is uncertainty visible for comparisons?
5. Is the title a claim the chart actually supports?
6. Would the chart still be readable in grey scale and to someone who cannot see colour differences?`,
          keyTerms: [
            { term: "Cherry-picking", definition: "Selecting a subset of data, such as a time window, that supports a desired conclusion." },
            { term: "Cumulative chart", definition: "A chart of running totals, which rises whenever each period adds a positive amount." },
            { term: "Dot plot", definition: "A chart that marks values as points along an axis, suitable when zero is not a meaningful baseline." },
          ],
          exercise: {
            type: "classify",
            title: "Honest or misleading?",
            prompt: "Classify each chart description.",
            categories: ["Honest as described", "Misleading as described"],
            items: [
              { text: "Bar chart of completion rates by course, axis from 0% to 100%, sorted, with n under each bar", category: "Honest as described" },
              { text: "Bar chart of two rates, 0.82 and 0.79, with the y-axis starting at 0.78", category: "Misleading as described" },
              { text: "Line chart of weekly sign-ups over the full year, y-axis from 120 to 220, clearly labelled", category: "Honest as described" },
              { text: "Chart of cumulative sign-ups titled \"Sign-ups are accelerating\" while weekly sign-ups fall", category: "Misleading as described" },
              { text: "Revenue and complaints on left and right axes scaled so the two lines overlap", category: "Misleading as described" },
              { text: "Small multiples of completion by course, all panels sharing one y-axis", category: "Honest as described" },
              { text: "Eight weeks chosen from a year of data to show growth, with no mention of the full trend", category: "Misleading as described" },
            ],
            explain: "Honest charts match visual differences to real differences and give context. Truncated bars, cumulative totals presented as growth, dual axes and cherry-picked windows mislead even with correct numbers. A line chart may start above zero when clearly labelled.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A quarterly report shows a running total of app downloads rising steeply every month, under the title \"Downloads are booming\". Monthly downloads have fallen for five consecutive months.",
              prompt: "What is the most honest fix?",
              options: [
                "Keep the chart but add a footnote with the latest monthly figure",
                "Plot monthly downloads, and retitle to describe the decline",
                "Start the running total's axis at zero",
                "Switch the running total to a logarithmic axis",
              ],
              answer: 1,
              feedback: [
                "Few readers check a footnote; the title and the rising line would still say downloads are booming.",
                "Correct. The monthly rate answers whether downloads are growing, and the title should state what the data shows.",
                "A running total drawn from zero still rises every month while monthly downloads fall.",
                "A log axis on a running total still hides the falling monthly rate.",
              ],
              explain: "Running totals rise whenever each period is positive. Plot the rate when the question is about growth.",
            },
            {
              type: "single",
              prompt: "A chart of complaints by region shows raw counts. The largest region has five times as many customers as the smallest. What is missing?",
              options: [
                "Each region's share of all complaints, shown as a percentage",
                "Complaints per customer, with each region's customer count",
                "A line marking the average number of complaints across regions",
                "The change in each region's complaints since last year",
              ],
              answer: 1,
              feedback: [
                "A share of the total is still driven by region size: the largest region would lead even with a low complaint rate.",
                "Correct. Rates make regions of different sizes comparable, and the counts show how reliable each rate is.",
                "An average of raw counts still compares groups of very different size unfairly.",
                "A trend adds context, but it does not adjust for how many customers each region has.",
              ],
              explain: "When groups differ in size, compare rates and show the group sizes.",
            },
          ],
          takeaways: [
            "Charts can mislead with entirely true numbers; judge the impression, not just the values.",
            "Watch for truncated bars, cherry-picked windows, cumulative totals, dual axes and counts across unequal groups.",
            "Run a short checklist on every chart before it leaves your hands.",
          ],
          resources: [
            { title: "Misleading graph", url: "https://en.wikipedia.org/wiki/Misleading_graph", note: "Catalogue of common chart distortions" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "Two bars show values of 50 and 55 on an axis starting at 45, so bar B is drawn twice as tall as bar A. The data difference is 10% and the drawn difference is 100%. The lie factor is ____.",
            accept: ["10", "ten", "10.0"],
            explain: "Lie factor = effect shown (100%) / effect in data (10%) = 10. Starting the bars at zero would bring it to 1.",
          },
          {
            type: "scenario",
            scenario: "You need to show how weekly active learners changed over 18 months on three platforms (web, iOS, Android). Readers mainly want to know which platform is growing.",
            prompt: "Which design fits best?",
            options: [
              "A line chart with one directly labelled line per platform",
              "Grouped bars, with three bars for each of 18 months",
              "A stacked area chart with one band per platform",
              "A table of 78 weekly values for each of the three platforms",
            ],
            answer: 0,
            feedback: [
              "Correct. Change over time is read from line position and slope, and direct labels avoid matching colours to a legend.",
              "To follow one platform, readers must jump across 18 groups of bars. A line shows each trend directly.",
              "Only the bottom band has a level baseline, so growth in the other two platforms is hard to read.",
              "A long table holds the data but makes growth hard to see; it is a useful appendix, not the main view.",
            ],
            explain: "Time trends: line charts. Direct labels and a shared axis make comparison across platforms quick and accessible.",
          },
          {
            type: "multi",
            prompt: "Which changes make an inline SVG bar chart more accessible? Select all that apply.",
            options: [
              "Adding role=\"img\" and a title referenced by aria-labelledby",
              "Printing each bar's value as text next to the bar",
              "Replacing text labels with a colour legend",
              "Giving bars at least 3:1 contrast with the background",
              "Telling groups apart by colour alone, in a colour-blind-safe pair",
              "Showing each value only when a mouse hovers",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: this gives screen reader users a text alternative.",
              "Correct: direct labels convey values without relying on colour or estimation.",
              "A legend forces colour matching, which excludes readers who cannot tell the colours apart.",
              "Correct: WCAG's non-text contrast guidance asks for 3:1 for graphical objects.",
              "A safer pair of colours helps, but colour is still the only cue, and colour alone fails WCAG.",
              "A value that appears only on hover is out of reach for people who use a keyboard or a touch screen.",
            ],
            explain: "Text alternatives, direct labels and sufficient contrast make charts usable by more people; colour-only cues and hover-only values do the opposite.",
          },
          {
            type: "debug",
            prompt: "This matplotlib code draws completion rates of 0.79 and 0.82 as bars. Click the line that makes the chart misleading.",
            language: "python",
            code: `fig, ax = plt.subplots()
ax.bar(["Mobile", "Laptop"], [0.79, 0.82])
ax.set_ylim(0.78, 0.83)
ax.set_ylabel("Completion rate")
ax.set_title("Completion by device (n = 57 and 412)")
fig.savefig("completion.png")`,
            answerLine: 3,
            fix: "ax.set_ylim(0, 1)",
            explain: "Bars encode length, so a y-axis starting at 0.78 makes a 4% difference look several times larger. Start the axis at zero.",
          },
          {
            type: "single",
            prompt: "When is a logarithmic y-axis the right choice?",
            options: [
              "For a bar chart that compares the completion rates of five different courses this term",
              "When values span several orders of magnitude, or the question is about growth rates",
              "When a line rises slowly and readers might miss the change",
              "When the data contains zeros and negative numbers",
            ],
            answer: 1,
            feedback: [
              "Bars need a zero baseline, which a log axis cannot show.",
              "Correct. Log axes spread out wide-ranging values and show constant percentage growth as a straight line.",
              "A log axis will not make a small rise clearer. Use a labelled linear range that shows the variation fairly.",
              "Zero and negative values cannot be placed on a log axis.",
            ],
            explain: "Use log scales for wide ranges and relative change, label them clearly, and never for bars.",
          },
          {
            type: "scenario",
            scenario: "A product update claims \"Engagement up 40%\" with a line chart covering weeks 14 to 22. Over the full year, engagement fell.",
            prompt: "What is the name for this problem and the fix?",
            options: [
              "Truncated axis; start the axis at zero",
              "Cherry-picking; show the full year",
              "Dual axes; split the chart into two aligned panels",
              "Overplotting; make the points transparent",
            ],
            answer: 1,
            feedback: [
              "The issue is which weeks were chosen, not where the axis starts.",
              "Correct. A selected window can reverse the full-period trend; show the context or explain why the window is the right one.",
              "There is only one series here, so dual axes are not involved.",
              "Overplotting is about too many points hiding each other, which is not the problem described.",
            ],
            explain: "Selecting a window that supports a claim is cherry-picking. Show the full period or justify the window and give context.",
          },
        ],
      },
    },
    {
      id: "communicating-findings",
      title: "Communicating findings",
      summary: "Build matplotlib figures deliberately, compare groups with small multiples, protect people in published aggregates and write an EDA report with its limitations.",
      lessons: [
        {
          id: "matplotlib-figure-anatomy",
          title: "Matplotlib figure anatomy",
          objectives: [
            "Distinguish matplotlib's Figure and Axes objects",
            "Build a labelled, annotated chart with the object-oriented interface",
            "Save figures reproducibly and verify their contents in code",
          ],
          body: `Matplotlib is the plotting library underneath much of Python's data ecosystem; pandas' \`.plot()\` methods use it too. Knowing its structure turns it from a source of frustration into a precise tool.

## Figure and Axes

Two objects matter most.

- A **Figure** is the whole canvas: its size, its resolution when saved, and everything drawn on it.
- An **Axes** (note the plural-looking singular) is one plotting area inside the figure, with its own x and y axes, ticks, labels, title and data. A figure can hold one Axes or a grid of them.

The most common misconception comes from the two ways to use matplotlib. The \`plt.\` style (\`plt.plot\`, \`plt.title\`) acts on whatever figure and Axes are "current", which is hidden state that changes as you create new plots. In a script with several charts, a \`plt.title\` call can easily land on the wrong one. The **object-oriented** style creates the objects explicitly and calls methods on them:

\`\`\`text
fig, ax = plt.subplots()     # one Figure, one Axes
ax.plot(...)                 # draw on this Axes
ax.set_title(...)            # label this Axes
fig.savefig("chart.png")     # save this Figure
\`\`\`

Use the object-oriented style for anything you will keep. It makes each chart's code self-contained and reproducible.

## A complete, verified chart

The lesson cannot display images, so this example saves the chart and then prints facts about the saved figure. That is a good habit in its own right: checking a chart's contents in code catches mistakes such as a wrong label or missing points.

\`\`\`python
# Demonstrated (Python 3.13, matplotlib 3.11, scikit-learn 1.10)
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from sklearn.datasets import load_diabetes

X, y = load_diabetes(return_X_y=True, scaled=False)
fig, ax = plt.subplots(figsize=(6, 4), layout="constrained")
ax.scatter(X[:, 2], y, s=12, alpha=0.6, color="#4a7bb7")
ax.set_xlabel("Body mass index (kg/m²)")
ax.set_ylabel("Disease progression after one year")
ax.set_title("Higher BMI goes with higher progression scores")
ax.annotate("n = 442 patients", xy=(0.02, 0.95), xycoords="axes fraction")
fig.savefig("bmi_progression.png", dpi=150)

print(type(fig).__name__, type(ax).__name__, len(fig.axes), "axes")
print("points:", len(ax.collections[0].get_offsets()))
print("pixels:", [int(v) for v in fig.get_size_inches() * 150])
print("x ticks:", [float(t) for t in ax.get_xticks()])
print("x limits:", [round(float(v), 1) for v in ax.get_xlim()])
print("title:", ax.get_title())
\`\`\`

\`\`\`text
Figure Axes 1 axes
points: 442
pixels: [900, 600]
x ticks: [15.0, 20.0, 25.0, 30.0, 35.0, 40.0, 45.0]
x limits: [16.8, 43.4]
title: Higher BMI goes with higher progression scores
\`\`\`

The saved file is a 900 x 600 pixel scatter plot (6 x 4 inches at 150 dots per inch) with all 442 patients plotted as small, semi-transparent blue dots, so overlapping points show as darker areas. The x-axis is labelled with the variable and unit; the title states the finding; an annotation in the top-left corner gives the sample size.

Two details in the output are worth knowing:

- \`get_xticks()\` returned 15 and 45, but the visible x-range is 16.8 to 43.4. Matplotlib computes tick positions that may fall just outside the view; only those inside are drawn. Check \`get_xlim()\` when you need the visible range.
- \`layout="constrained"\` makes matplotlib fit labels and titles inside the figure, so long axis labels are not cut off in the saved file.

## Choices that make charts reproducible

- Call \`matplotlib.use("Agg")\` in scripts that only save files; it needs no display, so the script runs on servers and in automated checks.
- Fix the figure size and \`dpi\` in code, so every run produces the same image dimensions.
- Set labels, titles and colours explicitly rather than relying on defaults that may change between versions.
- Save with \`fig.savefig\` from the script; never export charts by hand from an interactive window.
- Close figures you no longer need with \`plt.close(fig)\` in long scripts, or memory grows with every chart.

## What the title should say

Notice the title is a finding, "Higher BMI goes with higher progression scores", not a description such as "BMI vs progression". It is also carefully worded: "goes with" claims association, not cause. Your chart titles should be claims your EDA actually supports.

:::example Try it locally
Write your own script that plots alcohol (x) against proline (y) from the wine dataset, using \`fig, ax = plt.subplots()\`. Label both axes, give the chart a title that states what you see, and save it as a PNG. Then print \`len(ax.collections[0].get_offsets())\`. You should get 178, one point per wine.
:::`,
          keyTerms: [
            { term: "Figure", definition: "Matplotlib's whole canvas, which holds one or more Axes and is what gets saved." },
            { term: "Axes", definition: "One plotting area with its own axes, ticks, labels and data." },
            { term: "Object-oriented interface", definition: "Calling methods on explicit Figure and Axes objects instead of relying on the current-figure state of plt." },
            { term: "Agg backend", definition: "A matplotlib backend that renders to files without needing a display." },
          ],
          exercise: {
            type: "predict",
            title: "How many Axes?",
            language: "python",
            code: `import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

fig, axes = plt.subplots(2, 3, sharey=True)
print(axes.shape, len(fig.axes))`,
            prompt: "What does this print?",
            accept: ["(2, 3) 6"],
            explain: "plt.subplots(2, 3) returns a 2 x 3 NumPy array of Axes, and the figure holds all six of them, so it prints (2, 3) 6.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A script creates two charts with the plt. style. It calls plt.figure(), plots sales, calls plt.figure() again, plots returns, then calls plt.title(\"Monthly sales\").",
              prompt: "Which chart gets the title?",
              options: [
                "The sales chart, the first one created",
                "The returns chart, the current figure at that point",
                "Both charts",
                "Neither, plt.title needs an Axes argument",
              ],
              answer: 1,
              feedback: [
                "plt functions act on the current figure, which by then is the second one.",
                "Correct. The second plt.figure() made the returns chart current, so the title lands there, which is the hidden-state problem the object-oriented style avoids.",
                "plt.title affects only the current Axes.",
                "plt.title works without arguments for the Axes; it uses the current one.",
              ],
              explain: "plt.* calls act on the current figure and Axes. Use fig, ax = plt.subplots() and ax.set_title() to target charts explicitly.",
            },
            {
              type: "single",
              prompt: "A script that saves charts fails on a server with an error about no display being available. What is the simplest fix?",
              options: [
                "Save the charts as SVG files instead of PNG",
                "Use matplotlib.use(\"Agg\")",
                "Remove every plt.show() call",
                "Close each figure with plt.close(fig) before saving it",
              ],
              answer: 1,
              feedback: [
                "The file format is not the cause: the backend asks for a display before anything is saved.",
                "Correct. Selecting the Agg backend before plotting renders straight to files with no display needed.",
                "A script that only saves files doesn't need plt.show(), but a window-based backend can still fail when a figure is created.",
                "Closing figures frees memory, but it does not change the backend that is asking for a display.",
              ],
              explain: "For file output in scripts, use the Agg backend so charts render without a screen.",
            },
          ],
          takeaways: [
            "A Figure is the canvas; each Axes is one plotting area with its own labels and data.",
            "Use the object-oriented interface (fig, ax = plt.subplots()) for charts you keep.",
            "Fix size, dpi, labels and backend in code, and verify saved charts programmatically.",
          ],
          resources: [
            { title: "Matplotlib: anatomy of a figure", url: "https://matplotlib.org/stable/users/explain/quick_start.html#parts-of-a-figure", note: "Official explanation of Figure, Axes and Axis" },
            { title: "Matplotlib: constrained layout guide", url: "https://matplotlib.org/stable/users/explain/axes/constrainedlayout_guide.html", note: "Fitting labels inside saved figures" },
          ],
        },
        {
          id: "small-multiples-and-dashboards",
          title: "Small multiples and simple dashboards",
          objectives: [
            "Build small multiples with shared axes",
            "Explain how pooled and within-group patterns can differ",
            "Design a simple dashboard that answers a small set of questions",
          ],
          body: `When the question is "does this pattern look the same in every group?", one crowded chart with many colours is hard to read. **Small multiples** repeat the same simple chart once per group, in a grid, with shared axes. The eye compares panels by position, the most accurate encoding, and nothing depends on matching colours to a legend.

## Shared axes are the point

The misconception is that each panel should be scaled to fit its own data so that it "uses the space". That destroys the comparison. If one panel's y-axis runs from 0 to 10 and the next from 0 to 100, similar-looking panels can hide a tenfold difference. Shared axes (\`sharex=True, sharey=True\`) make every panel's position mean the same thing.

## A worked example

Is the relationship between alcohol and colour intensity the same for each wine cultivar?

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, matplotlib 3.11, scikit-learn 1.10)
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from sklearn.datasets import load_wine

wine = load_wine(as_frame=True)
df = wine.frame
fig, axes = plt.subplots(1, 3, figsize=(9, 3), sharex=True, sharey=True, layout="constrained")
for ax, (label, group) in zip(axes, df.groupby("target")):
    ax.scatter(group["alcohol"], group["color_intensity"], s=10, color="#4a7bb7")
    r = np.corrcoef(group["alcohol"], group["color_intensity"])[0, 1]
    ax.set_title(f"{wine.target_names[label]} (n = {len(group)}, r = {r:.2f})")
axes[0].set_ylabel("Colour intensity")
for ax in axes:
    ax.set_xlabel("Alcohol (% vol)")
fig.savefig("wine_small_multiples.png", dpi=100)

print(axes.shape, "panels")
print("same y-limits:", len({tuple(np.round(ax.get_ylim(), 2)) for ax in axes}) == 1)
print([ax.get_title() for ax in axes])
r_all = np.corrcoef(df["alcohol"], df["color_intensity"])[0, 1]
print("all wines pooled: r =", round(r_all, 2))
\`\`\`

\`\`\`text
(3,) panels
same y-limits: True
['class_0 (n = 59, r = 0.41)', 'class_1 (n = 71, r = 0.27)', 'class_2 (n = 48, r = 0.35)']
all wines pooled: r = 0.55
\`\`\`

The saved figure has three side-by-side scatter plots sharing both axes, each titled with its cultivar, sample size and correlation. Within each cultivar, the correlation is modest: 0.41, 0.27 and 0.35. Pooled across all wines, it is 0.55, stronger than in any single group. That is not a contradiction. The cultivars sit in different regions of the chart (class_1 has lower alcohol and lower colour intensity on average), and the differences *between* groups add to the pooled correlation. It is a milder relative of Simpson's paradox from Module 3, and small multiples make it visible at once, where a single pooled scatter would suggest one strong relationship.

## Practical rules for small multiples

- Keep panels identical apart from the data: same chart type, axes, colours and marker sizes.
- Order panels meaningfully: by a natural order, or by a summary such as the median.
- Put group names and sample sizes in panel titles, so small groups are not over-read.
- Label shared axes once where possible, to reduce clutter.
- If one group has far more data, its panel will look denser; that is honest, but mention it.

## Simple dashboards

A **dashboard** is a small set of charts that someone checks repeatedly. The difference from an EDA report is the audience: a dashboard answers the same few questions every week. That shapes the design.

1. **Start from questions, not available metrics.** "Is weekly completion falling on any platform?" leads to a few specific panels. "Show everything we track" leads to forty unread charts.
2. **Show rates with their denominators** so a dip in a small group is not mistaken for a crisis.
3. **Use consistent scales** across related panels and across weeks, so a change in the chart reflects a change in the data.
4. **Show context**: last period, the same period last year, or a target line.
5. **Keep it small**: if a panel never changes a decision, remove it.

## Computing shared limits yourself

Plotting libraries compute shared limits for you, but the logic is simple and worth knowing: take the minimum and maximum across every group, then round outward to a tidy step so tick labels are readable. The exercise builds exactly that, plus the grid shape for a given number of panels.

:::example Try it locally
Change the worked example to plot alcohol against proline, one panel per cultivar with shared axes. Put each group's size and correlation in its title. The within-cultivar correlations should be 0.36, 0.04 and -0.09, while the pooled one is 0.64. Write one sentence explaining the gap.
:::`,
          keyTerms: [
            { term: "Small multiples", definition: "A grid of identical small charts, one per group, sharing axes." },
            { term: "Shared axes", definition: "Panels using the same axis limits, so positions are comparable across panels." },
            { term: "Dashboard", definition: "A compact set of charts answering a fixed set of questions that are checked repeatedly." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Grid shape and shared limits for small multiples",
            prompt: `Write two functions.

1. \`grid_shape(n_panels, n_cols)\` returns \`(rows, cols)\`: enough rows of \`n_cols\` panels to hold every panel. If there are fewer panels than \`n_cols\`, use one row with \`n_panels\` columns.
2. \`shared_limits(groups, step)\` takes a dictionary of group name to list of values and returns \`(low, high)\`: the minimum and maximum across **all** groups, rounded outward to multiples of \`step\` (down for low, up for high). Use \`math.floor\` and \`math.ceil\`.`,
            starter: `import math

COLOUR = {
    "class_0": [3.5, 5.6, 8.9],
    "class_1": [1.3, 2.9, 6.0],
    "class_2": [3.9, 7.7, 13.0],
}

def grid_shape(n_panels, n_cols):
    # your code here
    return (0, 0)

def shared_limits(groups, step):
    # your code here
    return (0, 0)

print(grid_shape(7, 3), shared_limits(COLOUR, 2))
`,
            solution: `import math

COLOUR = {
    "class_0": [3.5, 5.6, 8.9],
    "class_1": [1.3, 2.9, 6.0],
    "class_2": [3.9, 7.7, 13.0],
}

def grid_shape(n_panels, n_cols):
    if n_panels < n_cols:
        return (1, n_panels)
    return (math.ceil(n_panels / n_cols), n_cols)

def shared_limits(groups, step):
    values = [v for group in groups.values() for v in group]
    low = math.floor(min(values) / step) * step
    high = math.ceil(max(values) / step) * step
    return (low, high)

print(grid_shape(7, 3), shared_limits(COLOUR, 2))
`,
            tests: [
              { name: "seven panels in rows of three", check: "grid_shape(7, 3) == (3, 3)" },
              { name: "exact fit", check: "grid_shape(6, 3) == (2, 3)" },
              { name: "fewer panels than columns", check: "grid_shape(2, 4) == (1, 2)" },
              { name: "limits cover every group, rounded outward", check: "shared_limits(COLOUR, 2) == (0, 14)" },
              { name: "values already on the step stay put", check: "shared_limits({'a': [10, 20], 'b': [15]}, 5) == (10, 20)" },
            ],
            hints: [
              "Flatten all groups into one list before taking min and max.",
              "math.floor(x / step) * step rounds down to a multiple of step; math.ceil rounds up.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Twelve small multiples show monthly completion for twelve courses. Each panel has its own y-axis, scaled to its data. Every panel shows a similar-looking dip in March.",
              prompt: "What can you conclude about the size of the March dips?",
              options: [
                "They are the same size in every course",
                "Nothing reliable until the panels share a y-axis",
                "The course with the tallest panel had the largest dip",
                "Independent axes make each dip look smaller than it is",
              ],
              answer: 1,
              feedback: [
                "With independent axes, equal-looking dips can represent very different sizes.",
                "Correct. Only with shared axes do equal positions mean equal values across panels.",
                "Panel height is fixed by the layout; it says nothing about the data.",
                "Independent axes can enlarge or shrink a dip depending on each panel's range; the direction is not fixed.",
              ],
              explain: "Small multiples only support comparison across panels when the axes are shared.",
            },
            {
              type: "single",
              prompt: "Within each of three groups, r is about 0.3. Pooled across the groups, r is 0.55. What is the most likely explanation?",
              options: [
                "A calculation error in the pooled correlation coefficient",
                "The group means differ, which adds a between-group trend",
                "Correlations always increase with sample size",
                "One group must have an outlier that was removed",
              ],
              answer: 1,
              feedback: [
                "Both numbers can be correct; pooling mixes within- and between-group variation.",
                "Correct. When group means differ along both variables, pooling adds a between-group trend.",
                "Larger samples estimate r more precisely; they do not systematically raise it.",
                "Nothing here implies an outlier; the group structure explains the difference.",
              ],
              explain: "Pooled relationships mix within-group and between-group patterns. Small multiples show both.",
            },
          ],
          takeaways: [
            "Small multiples compare groups by position; they only work with shared axes.",
            "Pooled and within-group relationships can differ; show both.",
            "Design dashboards from a few recurring questions, with rates, denominators and consistent scales.",
          ],
          resources: [
            { title: "matplotlib.pyplot.subplots", url: "https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.subplots.html", note: "Official reference, including sharex and sharey" },
            { title: "Small multiple", url: "https://en.wikipedia.org/wiki/Small_multiple", note: "The concept and its history" },
          ],
        },
        {
          id: "privacy-in-published-charts",
          title: "Privacy in published charts",
          objectives: [
            "Explain how small counts in aggregates can identify individuals",
            "Apply small-cell suppression, including complementary suppression",
            "Choose aggregation levels that protect people while answering the question",
          ],
          body: `A chart of counts looks anonymous: no names, no IDs, just bars. Yet aggregates can disclose information about individuals, especially when groups are small, when several tables can be combined, or when readers already know something about the people involved. Publishing an EDA chart is publishing data, so it needs the same care as releasing a table.

## How aggregates leak

Imagine a published chart of "learners who failed the final quiz, by course and age band". In one course, the 16-17 band contains 2 people. A teacher who knows which two 16-year-olds took the course now knows they both failed. No name was published, but the chart revealed something about identifiable people. The smaller the cell, the higher the risk.

The misconception is that removing names and IDs is enough. Disclosure comes from **small groups plus outside knowledge**, and you cannot know everything your readers know.

## Small-cell suppression

A common protection is **small-cell suppression**: any count below a threshold k is replaced by a marker such as "<5" before publication. The right k depends on the context and on your organisation's rules; values such as 5 or 10 are common in official statistics. Zero can be disclosive too ("no learner aged 16-17 failed"), so many policies suppress it along with other small counts.

\`\`\`python
# Demonstrated (Python 3.13, pandas 3.1)
import pandas as pd

counts = pd.DataFrame({
    "course": ["Intro", "Intro", "Intro", "Advanced", "Advanced", "Advanced"],
    "age_band": ["16-17", "18-24", "25+", "16-17", "18-24", "25+"],
    "failed": [2, 31, 18, 0, 12, 7],
})
K = 5
published = counts.copy()
published["failed"] = published["failed"].astype("object")
published.loc[counts["failed"] < K, "failed"] = f"<{K}"
print(published.to_string(index=False))
totals = counts.groupby("course")["failed"].sum().to_dict()
print("course totals:", totals)
print("recovered Intro 16-17:", totals["Intro"] - 31 - 18)
\`\`\`

\`\`\`text
  course age_band failed
   Intro    16-17     <5
   Intro    18-24     31
   Intro      25+     18
Advanced    16-17     <5
Advanced    18-24     12
Advanced      25+      7
course totals: {'Advanced': 19, 'Intro': 51}
recovered Intro 16-17: 2
\`\`\`

Two cells were suppressed. But if the report also publishes course totals, which it very likely does somewhere, a reader can subtract: 51 - 31 - 18 = 2. The suppression achieved nothing. This is a **differencing** attack, and the fix is **complementary suppression**: when a row (or column) contains exactly one suppressed cell, also suppress the next smallest cell in it, so the hidden value can no longer be found by simple subtraction from the total. For Intro, that means also suppressing 18; for Advanced, also suppressing 7.

This rule is a first step, not a guarantee.

- **Use one neutral symbol**, such as "c" for confidential, for small and extra cells alike. Writing "<5" for a count of 18 would be false, and different symbols would show which cell is the small one. If small cells are shown as "<5", two that sum to 8 must both be 4; a shared symbol removes that leak.
- **Check what the total still reveals.** Hidden cells that sum to 0 must all be 0, whatever the symbol. A reader who knows your rule can sometimes work out other tight cases too. When that happens, merge categories or withhold the total.

Complementary suppression across both rows and columns of a larger table gets complicated quickly, and checking it by hand is error-prone. Statistical agencies use dedicated tools for it. For EDA charts, the simpler options below often work better.

## Aggregate before you publish

Often you can avoid small cells altogether:

- **Coarsen categories**: merge the 16-17 and 18-24 bands into "under 25" if the question allows.
- **Publish rates with suppressed small denominators**: "failure rate 6%, n = 840" for large groups, and "not shown (n < 20)" for small ones.
- **Drop a dimension**: a chart by course or by age band, rather than both at once, may answer the question with no small cells.
- **Round counts** (for example to the nearest 5), stating that you did, which blurs exact differencing.

Each of these trades some detail for protection. Decide using the question from Module 1: if the age-by-course breakdown is not needed to answer it, do not publish it.

## Beyond counts

Charts of individual points carry their own risks. A scatter plot of salary against years of service for a small team is effectively a table of salaries. Extreme points, such as the one oldest learner or the single very long session, are the most identifying. For published charts, prefer aggregated forms (histograms with suppressed small bins, box plots without labelled outliers) when the data describes people.

These techniques reduce risk; they do not guarantee anonymity. Stronger, formal methods such as k-anonymity and differential privacy are covered in [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics). In your EDA report, state the threshold you used and which cells were suppressed or merged, so readers understand gaps in the tables.`,
          keyTerms: [
            { term: "Small-cell suppression", definition: "Hiding counts below a threshold before publication." },
            { term: "Differencing", definition: "Recovering a hidden value by subtracting published values from a published total." },
            { term: "Complementary suppression", definition: "Hiding additional cells so that suppressed values cannot be found by simple subtraction from totals." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Suppress small cells, including complements",
            prompt: `Write \`suppress(table, k)\` for a table given as a dictionary of row name to a dictionary of column name to count.

Return a **new** table where:

1. Every count below \`k\` becomes \`None\`.
2. Then, in any row with **exactly one** \`None\`, the smallest remaining count in that row also becomes \`None\` (complementary suppression), so the hidden value can no longer be found by simple subtraction from the row total.

Do not change the input. You only need to handle rows, not columns.

This simple rule does not catch every case. For example, if all the hidden cells in a row are 0, the row total still reveals them.`,
            starter: `FAILED = {
    "Intro": {"16-17": 2, "18-24": 31, "25+": 18},
    "Advanced": {"16-17": 0, "18-24": 12, "25+": 7},
    "Short": {"16-17": 9, "18-24": 14, "25+": 6},
}

def suppress(table, k):
    # your code here
    return table

print(suppress(FAILED, 5))
`,
            solution: `FAILED = {
    "Intro": {"16-17": 2, "18-24": 31, "25+": 18},
    "Advanced": {"16-17": 0, "18-24": 12, "25+": 7},
    "Short": {"16-17": 9, "18-24": 14, "25+": 6},
}

def suppress(table, k):
    result = {}
    for row, cells in table.items():
        new_row = {column: (None if count < k else count) for column, count in cells.items()}
        hidden = [column for column, count in new_row.items() if count is None]
        if len(hidden) == 1:
            visible = [(count, column) for column, count in new_row.items() if count is not None]
            if visible:
                new_row[min(visible)[1]] = None
        result[row] = new_row
    return result

print(suppress(FAILED, 5))
`,
            tests: [
              { name: "suppresses small cells and their complement", check: "suppress(FAILED, 5)['Intro'] == {'16-17': None, '18-24': 31, '25+': None}" },
              { name: "zero counts are suppressed too", check: "suppress(FAILED, 5)['Advanced'] == {'16-17': None, '18-24': 12, '25+': None}" },
              { name: "rows with no small cells are unchanged", check: "suppress(FAILED, 5)['Short'] == {'16-17': 9, '18-24': 14, '25+': 6}" },
              { name: "the rule adds no complement when two cells are already hidden", check: "suppress({'r': {'a': 1, 'b': 2, 'c': 40}}, 5) == {'r': {'a': None, 'b': None, 'c': 40}}" },
              { name: "input is not modified", check: "FAILED['Intro']['16-17'] == 2" },
            ],
            hints: [
              "Build each new row with a dictionary comprehension so the input stays untouched.",
              "If exactly one cell is None, pick min((count, column)) among the visible cells and hide it.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A report suppresses one cell (\"<5\") in a row of failure counts by age band, and the same report's appendix lists the total failures for that course.",
              prompt: "What is the risk, and what fixes it?",
              options: [
                "No risk: the cell is already hidden",
                "The total reveals it by subtraction; hide another cell or merge bands",
                "The \"<5\" marker gives too much away; print a plain dash in its place",
                "The age bands identify people; rename them as groups A to E",
              ],
              answer: 1,
              feedback: [
                "With a total and all other cells visible, subtraction reveals the hidden value.",
                "Correct. Complementary suppression or coarser categories stop the differencing.",
                "A dash says less but does not stop subtraction: the total minus the visible cells still gives the exact count.",
                "Renamed bands would show the same counts, and the total would still give away the hidden one.",
              ],
              explain: "One suppressed cell plus a published total is no protection. Suppress a complement or aggregate further.",
            },
            {
              type: "single",
              prompt: "You need to show whether failure rates differ by age. Some course-by-age cells have fewer than 5 learners. Which option protects people while still answering the question?",
              options: [
                "Publish the table with a note asking for confidentiality",
                "Chart failure rate by age band across all courses, with n per band",
                "Publish the table with the course names replaced by codes",
                "Replace small counts with random numbers",
              ],
              answer: 1,
              feedback: [
                "A note changes nothing in the table: small cells plus readers' outside knowledge can still identify individuals.",
                "Correct. Dropping the course dimension answers the age question with large groups and no small cells.",
                "Readers can often work out which code is which course, and the small cells are still there.",
                "Random replacement corrupts the data without a stated method and still invites misreading.",
              ],
              explain: "Aggregate to the level the question needs. Fewer dimensions often remove small cells entirely.",
            },
          ],
          takeaways: [
            "Aggregates can identify people when groups are small and readers have outside knowledge.",
            "Suppress small cells and their complements, mark both with one symbol, then check what the totals still reveal.",
            "Aggregate only to the level the question needs, and state your suppression rules.",
          ],
          resources: [
            { title: "Statistical disclosure control", url: "https://en.wikipedia.org/wiki/Statistical_disclosure_control", note: "Overview of suppression and related techniques" },
            { title: "NIST SP 800-188: De-Identifying Government Datasets", url: "https://csrc.nist.gov/pubs/sp/800/188/final", note: "Guidance on de-identification and its limits" },
          ],
        },
        {
          id: "writing-up-eda",
          title: "Writing up EDA: findings, limitations and hypotheses",
          objectives: [
            "Structure an EDA report so others can check and reuse it",
            "Separate observations, interpretations and hypotheses",
            "State limitations and propose what modelling or experiments should test next",
          ],
          body: `An EDA is only as useful as its write-up. The person reading it, a colleague building a model, a manager deciding what to fund, or you in six months, needs to know what you looked at, what you found, how sure you are and what remains unknown. This lesson pulls the whole course together into a report structure.

## Observation, interpretation, hypothesis

The most common failure in EDA write-ups is letting these three blur together.

- **Observation**: what the data shows, with numbers. "Patients with BMI of 30 or more had a mean progression score 78.9 points higher (95% bootstrap interval 63.0 to 95.0; n = 99 and 343)."
- **Interpretation**: what it might mean, labelled as such. "This is consistent with BMI being related to progression, but the groups also differ in age and blood pressure."
- **Hypothesis for modelling or testing**: a precise statement someone can check next. "BMI adds predictive value for progression beyond age and blood pressure; test on held-out patients."

Keeping them separate lets readers agree with your observations while disagreeing with your interpretation, which is how good analytical discussions work.

## A report structure

1. **Question and scope**: the question, its kind (Module 1), unit of analysis, population and measure. What is out of scope.
2. **Data and provenance**: source, collection method, period, consent and licence notes, data fingerprint and library versions.
3. **Cleaning log**: every rule, why it was applied and how many rows or values it changed. Missing-value decisions and the mechanism you assumed.
4. **Findings**: each with a chart, the observation in numbers with uncertainty, and an interpretation clearly labelled.
5. **Limitations**: what the data cannot show and how conclusions might be wrong.
6. **Hypotheses and next steps**: what a model or experiment should test, and the comparisons you tried that found nothing.
7. **Reproducibility**: how to rerun the analysis from raw data.

## Limitations are findings

The misconception is that a limitations section weakens a report. It does the opposite: it tells readers where the conclusions stop, which is what makes the rest trustworthy. Good limitations are specific:

- **Coverage**: "Data covers active users in one term; people who left are absent, so this says nothing about why people stop."
- **Missingness**: "Session length is missing for 32% of all sessions, mostly on mobile; we assumed MAR given device and reweighted. If long mobile sessions are more often lost (MNAR), mobile durations are underestimated."
- **Multiple comparisons**: "We examined 14 relationships; the two reported are leads, not confirmed effects."
- **Confounding**: "Evening sessions are concentrated in advanced courses; within-course comparisons are shown alongside the overall figure."
- **Privacy**: "Cells under 5 are suppressed, with complements; the age-by-course table is therefore incomplete."

Vague limitations such as "more data would help" tell the reader nothing.

## From EDA to modelling

EDA hands over to modelling, and it shapes that work directly. Your report should say:

- which variables look informative, and which are proxies for something sensitive;
- which cleaning steps must be repeated inside the modelling pipeline (and fitted only on training data, a point the [Machine Learning Engineering](#/course/machine-learning-engineering) course develops);
- which subgroups are small, where a model's performance will be hard to estimate;
- the comparisons that showed nothing, so that nobody spends a week rediscovering a dead end.

A skeleton for the script behind the report keeps every section reproducible. The block below is an outline, not runnable code: the file name and helper functions stand for your own.

\`\`\`python
# Illustrative (not run): outline of an EDA report script; load_raw, fingerprint and the other helpers stand for your own code
raw = load_raw("sessions_2026_term1.csv")
print("fingerprint:", fingerprint(raw), "| pandas", pd.__version__)
clean, log = apply_cleaning_rules(raw)       # every rule appends (rule, rows_changed)
write_cleaning_log(log, "report/cleaning_log.md")
for finding in [completion_by_time, completion_by_time_within_course]:
    chart, numbers = finding(clean)
    chart.savefig(f"report/{finding.__name__}.png", dpi=150)
    write_numbers(numbers, "report/findings.md")
publish_tables(suppress_small_cells(summary_tables(clean), k=5), "report/tables.md")
\`\`\`

## Write for the reader

Lead with the answer. Put the most important finding, with its uncertainty and its biggest limitation, in the first paragraph. Use chart titles that state findings. Keep numbers consistent across text, tables and charts, which is easy when the script writes all three. Finally, reread the report as a sceptical reviewer and ask of each sentence: is this an observation, an interpretation or a hypothesis, and is it labelled as one?`,
          keyTerms: [
            { term: "Observation", definition: "A statement of what the data shows, with numbers and uncertainty." },
            { term: "Interpretation", definition: "A possible explanation of an observation, labelled as such." },
            { term: "Hypothesis", definition: "A precise, testable statement proposed for modelling or an experiment." },
            { term: "Limitation", definition: "A specific way the data or method could make conclusions wrong or incomplete." },
          ],
          exercise: {
            type: "reflect",
            title: "Rewrite an overconfident summary",
            prompt: `A draft EDA summary reads:

> "Evening learners do worse. Completion is 0.53 in the evening versus 0.72 in the morning, so we should move all live sessions to mornings. Mobile users also engage less."

Rewrite it as a short report section with an observation (with numbers and group sizes), a labelled interpretation, at least two specific limitations and one testable hypothesis. Use what you learned about Simpson's paradox, uncertainty and missingness.

The figures come from the Simpson's paradox example in Module 3. Lessons completed / started: intro morning 640/800, intro evening 170/200, advanced morning 80/200, advanced evening 360/800.`,
            guidance: `A strong answer:

- reports the overall rates **and** the within-course rates (evening is higher within each course: 0.85 vs 0.80 and 0.45 vs 0.40), with the number of started lessons behind each;
- labels the course-mix explanation as an interpretation, not a fact;
- names specific limitations: evening sessions are concentrated in the advanced course; the comparison is observational; any missing session data and its assumed mechanism; how many comparisons were explored;
- replaces "Mobile users also engage less" with a defined measure and numbers, or removes it if no evidence was shown;
- ends with a testable hypothesis, for example "Session time has no effect on completion once course is accounted for; test with a randomised scheduling trial", instead of a recommendation the data cannot support.`,
          },
          check: [
            {
              type: "single",
              prompt: "Which sentence is an observation rather than an interpretation or hypothesis?",
              options: [
                "Learners probably prefer mornings, when they feel more alert and focused",
                "Morning completion was 0.72 (n = 1,000), evening 0.53 (n = 1,000)",
                "Moving all sessions to mornings would increase completion across courses",
                "Course difficulty explains the whole of the difference between the two times",
              ],
              answer: 1,
              feedback: [
                "This offers an explanation, which is an interpretation, and should be labelled as one.",
                "Correct. It states what the data shows, with numbers and group sizes, without explaining it.",
                "This is a causal hypothesis about an intervention, which needs an experiment.",
                "This is an interpretation stated as fact; it needs evidence such as the within-course comparison.",
              ],
              explain: "Observations report the data with numbers; interpretations explain; hypotheses propose tests.",
            },
            {
              type: "scenario",
              scenario: "Your EDA examined 14 possible relationships with completion. Two looked strong. Your draft limitations section says only: \"More data would be helpful.\"",
              prompt: "Which limitation statement is most useful to add?",
              options: [
                "Data quality could be better",
                "Fourteen relationships were examined; the two reported are leads",
                "Results may not be perfect and should be read with appropriate caution",
                "Further research is recommended before anyone acts on these results",
              ],
              answer: 1,
              feedback: [
                "Too vague: it does not tell the reader what might be wrong or how much.",
                "Correct. It states the multiple-comparison risk precisely; confirming the two leads on new data would address it.",
                "True of everything, so it informs no one.",
                "A generic call for research does not say what to research or why.",
              ],
              explain: "Specific limitations tell readers how conclusions might be wrong and what would check them.",
            },
          ],
          takeaways: [
            "Separate observations, interpretations and hypotheses, and label each.",
            "Make limitations specific: coverage, missingness, multiple comparisons, confounding and privacy.",
            "Hand over to modelling with informative variables, repeated cleaning steps, small subgroups and dead ends.",
          ],
          resources: [
            { title: "Exploratory data analysis", url: "https://en.wikipedia.org/wiki/Exploratory_data_analysis", note: "Background on EDA and its role before modelling" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "code",
            prompt: "Complete the call so that the three panels share one y-axis.",
            language: "python",
            code: "fig, axes = plt.subplots(1, 3, figsize=(9, 3), ____=True)",
            accept: ["sharey"],
            explain: "sharey=True gives every panel the same y-limits, so equal heights mean equal values across panels.",
          },
          {
            type: "scenario",
            scenario: "An internal report on a six-person team plans to publish a scatter plot of each person's salary against years of service, without names.",
            prompt: "What should the analyst do?",
            options: [
              "Publish it as planned: there are no names anywhere on the chart",
              "Publish it with the salary axis unlabelled, to show the pattern",
              "Publish only a team summary, or merge the team into a larger group",
              "Publish it with jittered points, moving each dot slightly at random",
            ],
            answer: 2,
            feedback: [
              "Colleagues know each other's years of service, so each point identifies a person and reveals their salary.",
              "Years of service still show who each point is, so everyone could see which colleagues are paid more than others.",
              "Correct. With six people, any point-level chart is effectively a salary table; aggregate to a level that protects individuals.",
              "Small jitter leaves points close enough to identify, and the salary scale is still readable.",
            ],
            explain: "Point-level charts of small groups disclose individual values. Aggregate or merge groups before publishing.",
          },
          {
            type: "multi",
            prompt: "A row of published counts by age band is [3, 40, 12, 25], suppression threshold k = 5, and the row total is published elsewhere. Apply this course's rule: hide every cell below k, then, if a row has only one hidden cell, also hide the next-smallest cell. Which cells end up hidden? Select all that apply.",
            options: [
              "The cell with 3",
              "The cell with 40",
              "The cell with 12",
              "The cell with 25",
            ],
            answers: [0, 2],
            feedback: [
              "Correct: 3 is below the threshold.",
              "40 is the largest cell; the rule's complement is the next-smallest visible cell, which loses the least information.",
              "Correct: hiding the next smallest cell stops the 3 being recovered by subtracting the others from the total.",
              "25 is visible and not the smallest remaining cell, so the rule leaves it shown.",
            ],
            explain: "Suppress cells below k, then a complementary cell (the next smallest) whenever a row has only one hidden cell. Hiding any other cell would also block subtraction, but the smallest complement loses the least information.",
          },
          {
            type: "order",
            prompt: "Put the sections of an EDA report in the order this course recommends.",
            items: [
              "Question and scope",
              "Data and provenance",
              "Cleaning log",
              "Findings with charts and uncertainty",
              "Limitations",
              "Hypotheses and next steps",
            ],
            explain: "Readers need the question and data context first, then how the data was changed, then findings, then where they stop and what to test next.",
          },
          {
            type: "multi",
            prompt: "Which limitation statements are specific enough to be useful? Select all that apply.",
            options: [
              "Only active learners from one term are included, so reasons for leaving cannot be studied",
              "The data may have some issues",
              "Session length is missing for 32% of sessions; we assumed MAR given device",
              "More research is needed",
              "We examined 14 relationships, so the 2 reported are unconfirmed leads",
              "Results should be interpreted with appropriate care in all cases by every reader",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Correct: it names the coverage gap and what it rules out.",
              "Too vague to tell a reader what might be wrong.",
              "Correct: it names the gap, its size and the assumption made.",
              "A generic call for research says nothing about this analysis.",
              "Correct: it quantifies the multiple-comparison risk.",
              "This applies to everything and informs no one.",
            ],
            explain: "Useful limitations name the specific gap, its size and how it could change the conclusions.",
          },
          {
            type: "debug",
            prompt: "This function should hide small cells and, when a row has one hidden cell, also hide the next smallest. Click the line with the bug.",
            language: "python",
            code: `def suppress_row(cells, k):
    row = {c: (None if n < k else n) for c, n in cells.items()}
    hidden = [c for c, n in row.items() if n is None]
    if len(hidden) == 1:
        visible = [(n, c) for c, n in row.items() if n is not None]
        row[max(visible)[1]] = None
    return row`,
            answerLine: 6,
            fix: "        row[min(visible)[1]] = None",
            explain: "The complement should be the smallest visible cell, which protects the hidden value while losing the least information. max() hides the largest cell instead.",
          },
          {
            type: "single",
            prompt: "A weekly dashboard for course managers has 40 panels. Managers say they only look at two of them. What is the best redesign step?",
            options: [
              "Move the two used panels to the top and keep the rest below",
              "List the decisions managers make weekly and keep panels that inform them",
              "Split the 40 panels across four tabs",
              "Train managers to read all 40 panels",
            ],
            answer: 1,
            feedback: [
              "This makes the two easier to find, but 38 panels that inform no decision would still clutter the page.",
              "Correct. Dashboards should start from recurring questions and decisions, not from every available metric.",
              "Tabs hide the clutter without removing it; the panels still answer no one's question.",
              "Training does not make a panel relevant. Start from the decisions that managers make.",
            ],
            explain: "Design dashboards from the questions people check repeatedly; remove panels that never change a decision.",
          },
        ],
      },
    },
  ],
  project: {
    title: "An honest exploratory report on a bundled dataset",
    brief: `You are the analyst a team asks before anyone builds a model. Choose **one** of scikit-learn's bundled datasets (\`load_wine\`, \`load_diabetes\` with \`scaled=False\`, or \`load_breast_cancer\`) or generate your own dataset with a seeded NumPy generator, and write an exploratory report that a colleague could rerun, check and build on.

Your report answers two or three exploratory questions that you write down before you start. It must contain a cleaning log, at least five honest charts, comparisons with uncertainty, a privacy check on anything you would publish, and a limitations section. Because the bundled datasets are already clean, you will **inject realistic problems first** with a seeded script (for example: remove 15% of one column under a MAR mechanism, add duplicate rows, write some values in a different unit, add inconsistent category labels) and then detect and fix them as if you had received the data that way. This lets you check your cleaning against the truth.

Everything runs on a laptop with Python, pandas, NumPy, matplotlib and scikit-learn installed. There is no data to download.`,
    requirements: [
      "A written question log with 2-3 exploratory questions, each with its unit of analysis, population, measure and what result would weaken it",
      "A provenance note for the dataset, citing its scikit-learn documentation page (or, for a generated dataset, the generating code and seed), and a data-minimisation note",
      "A single script that runs top to bottom, prints a data fingerprint and library versions, and seeds every random step",
      "A seeded problem-injection step and a cleaning log listing each rule, why it was applied and how many values it changed",
      "At least five saved charts, each with labelled axes and units, a title stating a finding, and an honest scale",
      "At least one group comparison reported with a seeded bootstrap interval and group sizes, resampling the independent unit if any person or item has several rows",
      "A check of at least one relationship within subgroups as well as pooled",
      "A published summary table with small cells suppressed (including complements) at a stated threshold",
      "A limitations section with at least four specific limitations and a hypotheses-for-modelling section",
    ],
    milestones: [
      {
        id: "frame-and-load",
        title: "Frame the questions and load the data",
        description: "Write the question log, record provenance and minimisation decisions, and load the dataset with a fingerprint.",
        checks: [
          "The question log exists and each question states its kind, unit, population and measure",
          "The script prints the dataset's shape, dtypes summary, fingerprint and library versions",
          "Fields not needed for the questions are dropped or coarsened at the first step",
        ],
      },
      {
        id: "inject-and-clean",
        title: "Inject problems, then clean them",
        description: "Add seeded, realistic problems, then detect and fix them with logged rules, comparing the cleaned data with the original.",
        checks: [
          "Running the script twice gives identical injected problems and identical cleaning-log counts",
          "The cleaning log names the missingness mechanism you assumed for each column with gaps",
          "After cleaning, key summaries are compared with the original clean data and any remaining differences are explained",
        ],
      },
      {
        id: "describe-and-compare",
        title: "Describe distributions and relationships",
        description: "Summarise key variables robustly, choose histogram bins deliberately, examine relationships pooled and within groups, and put intervals on comparisons.",
        checks: [
          "Each key variable has a one-sentence shape description backed by a chart",
          "Histogram bin counts are checked to add up to the number of values",
          "At least one comparison reports an estimate, a bootstrap interval, the number of resamples and the group sizes",
          "The number of relationships examined is recorded in the question log",
        ],
      },
      {
        id: "chart-and-publish",
        title: "Design honest, accessible charts",
        description: "Produce at least five charts with matplotlib, review them against the misleading-chart checklist and prepare any published tables safely.",
        checks: [
          "Every bar chart starts at zero and every non-zero axis is labelled",
          "No chart relies on colour alone; categorical lines or groups are directly labelled",
          "Small multiples, if used, share axes",
          "The published table suppresses cells below the stated threshold and their complements",
        ],
      },
      {
        id: "write-up",
        title: "Write the report",
        description: "Write the report with separate observations, interpretations and hypotheses, specific limitations and reproduction instructions.",
        checks: [
          "The first paragraph states the main finding, its uncertainty and its biggest limitation",
          "Every interpretation is labelled as one",
          "A colleague can rerun the script from a clean environment and get the same numbers and charts",
        ],
      },
    ],
    testCases: [
      {
        name: "Reproducible rerun",
        steps: "Delete all generated outputs, run the script in a fresh Python session, and compare the printed fingerprint, cleaning-log counts and bootstrap intervals with the report.",
        expected: "Every number matches the report exactly, and the same chart files are produced.",
      },
      {
        name: "Cleaning recovers the truth",
        steps: "Compare the mean and median of each cleaned column with the same statistics computed on the original data before injection.",
        expected: "Differences are small and explained in the report; any column where they are not (for example under MNAR) is named as a limitation.",
      },
      {
        name: "Histogram accounting",
        steps: "For each histogram, sum the bin counts and compare with the number of non-missing values plotted.",
        expected: "The sums match, so no values were silently dropped by the bin edges.",
      },
      {
        name: "Small-cell check",
        steps: "Inspect every published table. For each row or column that has hidden cells and a published total, subtract the visible cells from the total.",
        expected: "No visible count is below the stated threshold, and no published total leaves exactly one hidden cell or hidden cells that sum to 0. Where the rule alone left such a case, categories are merged or the total is withheld.",
      },
      {
        name: "Chart review",
        steps: "Apply the six-question misleading-chart checklist from Module 4 to every chart.",
        expected: "Each chart passes, or the report explains why a non-zero axis or chosen window is appropriate.",
      },
    ],
    rubric: [
      {
        criterion: "Question framing and provenance",
        levels: {
          excellent: "Questions are precise and pre-registered in the log, with unit, population, measure and disconfirming results; provenance and minimisation are documented and justified.",
          proficient: "Questions state a unit, population, measure and disconfirming result, though some are loosely worded; provenance and minimisation are recorded briefly.",
          developing: "Questions are vague or written after the analysis; provenance is missing or generic.",
        },
      },
      {
        criterion: "Cleaning and reproducibility",
        levels: {
          excellent: "Every cleaning rule is in code with counts, missingness mechanisms are argued, and the script reruns exactly from a fresh session.",
          proficient: "Cleaning is scripted and logged, and the script reruns from top to bottom with the same numbers; the reasons given for some rules or missingness mechanisms are thin.",
          developing: "Cleaning is partly manual or unlogged; results cannot be reproduced reliably.",
        },
      },
      {
        criterion: "Statistical honesty",
        levels: {
          excellent: "Robust summaries match the questions, comparisons carry intervals and sample sizes, subgroup and pooled views are both shown, and multiple comparisons are acknowledged.",
          proficient: "Summaries are appropriate, the main comparison has an interval and group sizes, and one relationship is checked within subgroups as well as pooled.",
          developing: "Point estimates only, or causal claims from observational comparisons.",
        },
      },
      {
        criterion: "Chart design and accessibility",
        levels: {
          excellent: "Five or more charts with appropriate types, honest scales, direct labels, accessible colour and finding-based titles; verified in code.",
          proficient: "Five charts with honest scales, labelled axes and finding-based titles, none relying on colour alone; some chart types or annotations could be clearer.",
          developing: "Fewer than five charts, or charts with truncated bars, colour-only encodings or unlabelled axes.",
        },
      },
      {
        criterion: "Privacy and limitations",
        levels: {
          excellent: "Published tables apply suppression with complements at a stated threshold; limitations are specific and linked to concrete hypotheses for modelling.",
          proficient: "Small cells and their complements are suppressed at a stated threshold; four limitations are specific, but their links to the hypotheses are loose.",
          developing: "Small cells are published, or limitations are generic.",
        },
      },
    ],
    estimatedMinutes: 480,
    stretch: [
      "Repeat one comparison with a permutation test and compare its conclusion with the bootstrap interval",
      "Add a sensitivity analysis that re-runs the main finding under an MNAR assumption",
      "Build one chart as an accessible inline SVG with a text alternative and a data table",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A school leader asks: \"Use the homework platform data to prove that our new homework policy raised attainment.\" The platform began logging only after the policy started.",
        prompt: "How should you respond?",
        options: [
          "Run the analysis and report the whole attainment trend from the start of logging as the policy's effect",
          "Explain that the data can describe attainment after the policy began, but cannot show the policy caused a change without a comparison",
          "Refuse to analyse the platform data at all until a controlled study of the policy has been run",
          "Compare this year's attainment with the national average and present the whole gap as the policy's effect",
        ],
        answer: 1,
        feedback: [
          "With no data from before the policy and no comparison group, any trend mixes the policy with everything else that changed.",
          "Correct. Framing the question honestly keeps the EDA to description and leads, and makes clear what a causal claim would need.",
          "The data can still answer descriptive and exploratory questions; refusing wastes it.",
          "Schools differ from the national average for many reasons unrelated to the policy.",
        ],
        explain: "Decide the kind of question first. Causal claims need a comparison; EDA describes and proposes leads.",
      },
      {
        type: "single",
        prompt: "An export for a study-habits analysis includes learners' home addresses. The question does not involve location. What should the script do?",
        options: [
          "Keep the addresses in case they prove useful later",
          "Drop the address column at the first step and note it in the log",
          "Keep the addresses but hide the column in charts",
          "Hash the addresses and keep the hashes as an extra feature for later",
        ],
        answer: 1,
        feedback: [
          "Keeping data \"in case\" goes against data minimisation and adds risk with no benefit to the question.",
          "Correct. Data minimisation: remove what the question does not need, as early as possible, and record it.",
          "The data is still held and processed; hiding it from charts does not reduce the risk of holding it.",
          "Hashed addresses can often be re-identified by hashing candidate addresses, and the question does not need them.",
        ],
        explain: "Collect and keep only what the question needs; drop unneeded personal fields at the first step.",
      },
      {
        type: "multi",
        prompt: "Which are sound cleaning practices? Select all that apply.",
        options: [
          "Expressing every correction as code that logs how many rows it changed",
          "Fixing typos directly in the raw CSV before loading it",
          "Mapping category synonyms with an explicit, reviewable dictionary",
          "Deleting every value the IQR rule flags",
          "Flagging imputed values in a separate column",
          "Sending unknown labels silently to \"other\"",
        ],
        answers: [0, 2, 4],
        feedback: [
          "Correct: corrections in code rerun on every export and leave a record.",
          "Editing raw data by hand leaves no trace and is lost on the next export.",
          "Correct: explicit mappings can be checked line by line.",
          "Flagged values need investigation; some are real and important.",
          "Correct: a flag lets you check conclusions with and without imputed values.",
          "This hides new problems in future data; warn or stop instead.",
        ],
        explain: "Clean in code, log every change, use explicit mappings, investigate rather than delete, and keep imputation visible.",
      },
      {
        type: "scenario",
        scenario: "In a customer survey, people with the highest debts are least likely to answer the question about debt. You have no other column that predicts who skipped it.",
        prompt: "What is the honest way to report average debt?",
        options: [
          "Report the complete-case mean as an unbiased estimate of debt",
          "Fill the gaps with the median and then report the mean",
          "Flag it as a likely underestimate and test it",
          "Reweight the answers by age group and report the result",
        ],
        answer: 2,
        feedback: [
          "Losing the highest values biases the mean downwards; it is not unbiased.",
          "Median filling keeps the bias and also understates the spread.",
          "Correct. This is MNAR: no observed column can correct it, so describe the direction of bias and test how much it could matter.",
          "Reweighting corrects MAR missingness only when the reweighting variable explains who is missing, which is not the case here.",
        ],
        explain: "When missingness depends on the missing value (MNAR), state the likely bias, explain the mechanism and run sensitivity checks.",
      },
      {
        type: "fill",
        prompt: "The pandas DataFrame method that reshapes wide data (one column per week) into long data (a week column and a value column) is `df.____()`.",
        accept: ["melt"],
        explain: "melt turns repeated measurement columns into rows; pivot goes back the other way.",
      },
      {
        type: "single",
        prompt: "Two groups of 8 learners have mean scores differing by 6 points, with a 95% bootstrap interval of -2 to 14. Which statement is most accurate?",
        options: [
          "The groups differ by 6 points, and that is the figure the report should give",
          "The data is consistent with no difference and with a large one; more data is needed to say which",
          "There is no real difference between the two groups: the interval includes zero",
          "The second group is better: its mean is higher than the first group's in this sample",
        ],
        answer: 1,
        feedback: [
          "The point estimate alone hides that the interval includes zero.",
          "Correct. With 8 per group, the interval is wide and includes zero, so the sign of the difference is uncertain.",
          "Including zero means that no difference is possible, not that it is proven. A difference of 10 points also fits the data.",
          "The interval includes negative values, so even the direction is uncertain.",
        ],
        explain: "Report differences with intervals. A wide interval that includes zero means the data cannot settle the direction.",
      },
      {
        type: "scenario",
        scenario: "An analyst slices a dataset by 25 different demographic variables, finds one subgroup where a training programme looks highly effective, and builds a press release around it.",
        prompt: "Which concept best describes the problem?",
        options: [
          "Simpson's paradox in the combined training data",
          "Multiple comparisons across 25 slices",
          "A point estimate reported without an interval",
          "Selection bias in who was trained",
        ],
        answer: 1,
        feedback: [
          "Simpson's paradox is about a reversal between combined and subgroup data, not about searching many subgroups.",
          "Correct. One striking subgroup out of 25 is expected by chance; the result is a hypothesis to test on new data.",
          "An interval would help, but the best of 25 slices can look convincing by chance even with one.",
          "Nothing here says how people were chosen for training. The clue is one striking result picked from 25 searches.",
        ],
        explain: "The more slices you search, the more likely a chance pattern appears. Treat it as a hypothesis and confirm it.",
      },
      {
        type: "debug",
        prompt: "This code should flag outliers with the 1.5 x IQR rule. Click the line with the bug.",
        language: "python",
        code: `q1, q3 = col.quantile([0.25, 0.75])
iqr = q3 - q1
low = q1 - 1.5 * iqr
high = q3 + 1.5 * q3
flagged = col[(col < low) | (col > high)]
print(len(flagged), "values flagged")`,
        answerLine: 4,
        fix: "high = q3 + 1.5 * iqr",
        explain: "The upper fence is Q3 + 1.5 x IQR. Using 1.5 x Q3 puts the fence far too high, so real outliers go unflagged.",
      },
      {
        type: "single",
        prompt: "Which chart needs its value axis to start at zero?",
        options: [
          "A line chart of a share price over a year",
          "A bar chart",
          "A scatter plot of height against weight",
          "A line chart of daily average temperature over a winter",
        ],
        answer: 1,
        feedback: [
          "Lines encode position; a labelled range that shows the variation is fine.",
          "Correct. Bars encode values by length, so the axis must start at zero for lengths to be proportional.",
          "Scatter plots encode position on both axes and need no zero baseline.",
          "A temperature line encodes position, and zero has no special meaning for it.",
        ],
        explain: "Bars (and areas) encode length or area and need a zero baseline; positional charts do not.",
      },
      {
        type: "scenario",
        scenario: "A line chart compares completion rates for four courses using four colours of similar lightness, and a legend in the corner. Several readers report they cannot tell the lines apart.",
        prompt: "What is the best redesign?",
        options: [
          "Label each line directly at its end, and vary line style as well as colour",
          "Make the legend larger and move it closer to the lines it describes",
          "Use four shades of red, giving the courses a related family look",
          "Thicken all four lines and darken their colours by the same amount",
        ],
        answer: 0,
        feedback: [
          "Correct. Direct labels and a second visual cue mean readers do not depend on telling colours apart.",
          "A larger legend still requires matching colours, which is the problem.",
          "Shades of one hue are even harder to tell apart for categorical groups.",
          "The colours would still be close in lightness, so readers would still struggle to match a line to its course.",
        ],
        explain: "Never rely on colour alone. Direct labels plus a second cue (line style, markers) make charts readable for everyone.",
      },
      {
        type: "multi",
        prompt: "Which features make a chart misleading even when every number in it is correct? Select all that apply.",
        options: [
          "A bar chart whose axis starts at 95% of the smallest value",
          "A line chart whose labelled y-axis starts at 36 °C",
          "A running total shown under the title \"Growth is accelerating\" while the weekly rate falls",
          "Small multiples that share one y-axis",
          "Two series on independent left and right axes scaled to overlap",
          "A sorted bar chart with sample sizes under each bar",
        ],
        answers: [0, 2, 4],
        feedback: [
          "Correct: truncated bars exaggerate differences in length.",
          "Lines encode position, and a clearly labelled range is honest.",
          "Correct: cumulative totals rise whenever each period is positive, hiding a decline.",
          "Shared axes make panels comparable; this is good practice.",
          "Correct: independent scales let the designer create an apparent relationship.",
          "Sorting and showing n are honest design choices.",
        ],
        explain: "Truncated bars, cumulative totals presented as growth and dual axes mislead with true numbers; labelled line ranges and shared axes do not.",
      },
      {
        type: "single",
        prompt: "You want to show whether the relationship between study time and quiz score holds in each of five courses. Which design fits best?",
        options: [
          "Five scatter plots in a row with shared axes, one per course",
          "One scatter plot of all five courses, each drawn in its own colour",
          "A bar chart of the average quiz score in each course",
          "A table of the five within-course correlation coefficients",
        ],
        answer: 0,
        feedback: [
          "Correct. Small multiples with shared axes let readers compare the pattern across courses by position.",
          "Five overlapping colours are hard to separate, and differences between courses get lost.",
          "Averages compare the courses with each other but leave out study time, so the relationship is missing.",
          "Correlations alone hide shape, as Anscombe's quartet shows.",
        ],
        explain: "To compare a pattern across groups, use small multiples with shared axes.",
      },
      {
        type: "scenario",
        scenario: "A published chart shows quiz failure counts by course and by gender. In one course, one gender has 2 learners, and the course total is shown in the same chart.",
        prompt: "Which approach best protects those learners while answering a question about gender differences overall?",
        options: [
          "Keep the chart but replace that course's name with a code letter",
          "Show the chart without the course total",
          "Chart rates by gender across all courses, with n and suppression",
          "Keep the chart but show failure percentages for that course, not counts",
        ],
        answer: 2,
        feedback: [
          "Readers can often work out which course it is, and the count for the group of 2 is still there.",
          "Other published tables may still include the total, which enables differencing.",
          "Correct. Aggregating to the level the question needs removes the small cells, and suppression covers any that remain.",
          "With 2 learners, 0%, 50% or 100% gives the count away at once.",
        ],
        explain: "Aggregate to the level the question needs and suppress small cells and their complements.",
      },
      {
        type: "order",
        prompt: "Put the steps for producing a verified matplotlib chart in a script in order. Plot the data before you label it.",
        items: [
          "Select the Agg backend",
          "Create the figure and axes with plt.subplots",
          "Plot the data on the axes",
          "Set axis labels with units and a title that states the finding",
          "Save the figure with a fixed size and dpi",
          "Print facts about the saved figure to verify it",
        ],
        explain: "Select a file-only backend, create explicit objects, draw, label, save reproducibly, then verify the chart's contents in code.",
      },
    ],
  },
};
