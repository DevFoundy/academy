export default {
  id: "data-engineering-fundamentals",
  version: 1,
  status: "published",
  title: "Data Engineering Fundamentals",
  subtitle: "Build batch pipelines that are correct, repeatable and respectful",
  summary:
    "Learn to move data from raw events to trustworthy analytics and ML tables: validate and quarantine records, deduplicate and load idempotently, model facts and dimensions, test and observe pipelines, and protect personal data.",
  description: `Every dashboard, report and machine learning model depends on a pipeline that someone built: code that collects raw records, checks them, reshapes them and loads them where analysts can use them. When that pipeline is careless, every number downstream is quietly wrong. This course teaches you to build pipelines you can trust and rerun.

You will work in plain Python on small, generated e-commerce data. You validate records against a contract, quarantine the bad ones, deduplicate by key, load idempotently, build a star schema, track history with slowly changing dimensions and build point-in-time feature tables that do not leak the future into ML training. You then test, version and monitor the pipeline, and protect the people in the data with minimisation and keyed pseudonymisation.

The course assumes you can write Python functions and SQL queries with joins. It does not re-teach SQL, and it uses no cloud services: every graded exercise runs in your browser with the Python standard library, and every result quoted in a lesson comes from code that was actually run. Tools such as Airflow and Parquet appear where they help, clearly marked as illustrative.`,
  school: "cs",
  track: "Data Science",
  level: "intermediate",
  audience: "Analysts, developers and aspiring data engineers who can write basic Python and SQL and want to build reliable data pipelines.",
  updated: "2026-12",
  tags: ["data engineering", "pipelines", "etl", "elt", "data quality", "idempotency", "star schema", "slowly changing dimensions", "data contracts", "orchestration", "lineage", "observability", "pseudonymisation", "privacy", "python"],
  skills: [
    "Validate records against a data contract and quarantine failures with reasons",
    "Deduplicate by business key and load data idempotently",
    "Model analytics data as facts, dimensions and slowly changing dimensions",
    "Build point-in-time feature tables that do not leak future information",
    "Test, version and monitor pipelines for freshness, volume and schema drift",
    "Pseudonymise identifiers with keyed hashing and minimise personal data",
  ],
  objectives: [
    "Explain what a pipeline does and choose between batch and streaming, ETL and ELT, row and columnar formats",
    "Write validation, quarantine, deduplication and idempotent upsert steps that give identical output when rerun",
    "Design a star schema with a declared grain and maintain type 2 history for changing dimensions",
    "Process data incrementally with partitions, watermarks and late-arriving records",
    "Build point-in-time correct feature tables and explain how leakage inflates model results",
    "Orchestrate, test, version and observe a pipeline, and respond to a data incident",
    "Apply minimisation, retention, access control and keyed pseudonymisation, and state the limits of each",
  ],
  prerequisites: {
    courses: ["python-for-beginners", "databases-sql"],
    knowledge: [
      "Write Python functions that use lists, dictionaries and loops",
      "Write SQL SELECT queries with WHERE, GROUP BY and joins",
      "Read a short pandas example (helpful but not required)",
    ],
  },
  resources: [
    { title: "csv: CSV File Reading and Writing", url: "https://docs.python.org/3/library/csv.html", note: "Python standard library reference used throughout the course" },
    { title: "hmac: Keyed-Hashing for Message Authentication", url: "https://docs.python.org/3/library/hmac.html", note: "The standard library module behind keyed pseudonymisation" },
    { title: "zoneinfo: IANA time zone support", url: "https://docs.python.org/3/library/zoneinfo.html", note: "Converting local timestamps to UTC correctly" },
    { title: "graphlib: Operate with graph-like structures", url: "https://docs.python.org/3/library/graphlib.html", note: "Topological sorting for task dependencies" },
    { title: "pandas user guide", url: "https://pandas.pydata.org/docs/user_guide/index.html", note: "Official guide to the DataFrame library used in demonstrations" },
    { title: "Apache Parquet documentation", url: "https://parquet.apache.org/docs/", note: "The columnar file format discussed in module 1" },
    { title: "Star schema (Wikipedia)", url: "https://en.wikipedia.org/wiki/Star_schema", note: "Background on dimensional modelling" },
    { title: "Slowly changing dimension (Wikipedia)", url: "https://en.wikipedia.org/wiki/Slowly_changing_dimension", note: "Overview of SCD types" },
  ],
  glossary: [
    { term: "Pipeline", definition: "Code that moves data from sources to destinations, checking and reshaping it on the way." },
    { term: "ETL / ELT", definition: "Extract-transform-load reshapes data before loading it; extract-load-transform loads raw data first and reshapes it inside the destination." },
    { term: "Data contract", definition: "An agreed, machine-checkable description of the fields, types and rules a dataset must follow." },
    { term: "Quarantine", definition: "A holding area for records that failed validation, stored with the reason so they can be fixed and replayed." },
    { term: "Idempotent", definition: "An operation that gives the same result whether it runs once or many times with the same input." },
    { term: "Business key", definition: "The identifier that means the same real-world thing across systems, such as an order number." },
    { term: "Watermark", definition: "A point in event time up to which a pipeline assumes it has seen all data; later records count as late." },
    { term: "Fact table", definition: "A table of measurable events at a declared grain, with keys pointing to dimensions." },
    { term: "Dimension table", definition: "A table of descriptive attributes, such as customers or products, used to filter and group facts." },
    { term: "Grain", definition: "What exactly one row of a fact table represents, for example one product line on one order." },
    { term: "Slowly changing dimension (SCD)", definition: "A dimension whose attributes change over time; type 2 keeps history by adding a new row per version." },
    { term: "Partition", definition: "A slice of a table, usually by date, that can be rebuilt or read independently." },
    { term: "Point-in-time join", definition: "A join that attaches, for each event, only the feature values that were known at that event's time." },
    { term: "Leakage", definition: "Information from the future or from the label getting into training features, inflating measured performance." },
    { term: "DAG", definition: "Directed acyclic graph: tasks and their dependencies, with no cycles, as used by orchestrators." },
    { term: "Backfill", definition: "Running a pipeline for past periods, for example after a bug fix or when adding a new table." },
    { term: "Lineage", definition: "A record of which inputs, code version and steps produced a dataset." },
    { term: "Schema drift", definition: "An unannounced change to the fields or types a source sends." },
    { term: "Pseudonymisation", definition: "Replacing direct identifiers with stand-in values; the data is still personal data if it can be re-linked." },
    { term: "HMAC", definition: "A keyed hash: the same input and secret key always give the same output, but without the key you cannot recompute it." },
  ],
  modules: [
    {
      id: "data-systems-and-pipelines",
      title: "Data systems and pipelines",
      summary: "What pipelines are for, how batch and streaming differ, how file formats shape what you can do, and how to decide what data to collect at all.",
      lessons: [
        {
          id: "what-pipelines-do",
          title: "What a data pipeline does",
          objectives: [
            "Describe the extract, transform and load stages of a pipeline and what each is responsible for",
            "Explain why a trustworthy pipeline must be deterministic and safe to rerun",
            "Trace a small pipeline and predict its output",
          ],
          body: `A **data pipeline** is code that moves data from where it is produced to where it is used, checking and reshaping it on the way. An online shop's checkout writes orders into an operational database; analysts want daily revenue by product; a fraud model wants features per customer. Nobody should query the live checkout database for those jobs, and the raw orders are not in a useful shape anyway. A pipeline bridges the gap.

## Three jobs, whatever the tool

Most pipelines, from a twenty-line script to a large platform, do three things:

1. **Extract**: read records from a source, such as an export file, an API or a database table.
2. **Transform**: parse types, validate, clean, deduplicate, join and aggregate.
3. **Load**: write the result to a destination, such as a warehouse table or a file that analysts read.

A common misconception is that the hard part is moving bytes. Copying a file is easy. The hard part is deciding what the data *means* and making sure the result stays correct when things go wrong: a source sends a malformed row, the job crashes halfway, or someone reruns yesterday's job by mistake.

## Two properties that make a pipeline trustworthy

**Determinism.** Given the same input, the transform must produce the same output, byte for byte. That rules out depending on the order a dictionary happens to be filled in, the current time, unseeded randomness or whatever a source returned "most recently". If the output can change without the input changing, you can never tell a real change in the business from noise in your code.

**Safe reruns (idempotency).** Jobs fail and get retried. Operators rerun last Tuesday after fixing a bug. If every run appends rows, each retry doubles the revenue. A load is **idempotent** when running it twice with the same input leaves the destination in the same state as running it once. The usual technique is to write by key (replace the row for order 1002) or to replace a whole partition (rebuild 3 March), rather than blindly appending.

## A worked example

The pipeline below is deliberately small, so you can follow every line. It extracts orders from CSV text, converts amounts to integer pence (floating-point pounds cause rounding surprises when summed), normalises currency codes, skips a row with no amount, and loads by key. It then reruns the whole thing on top of the first result and compares fingerprints of the two tables.

\`\`\`python
# Demonstrated (Python 3.13)
import csv, hashlib, io, json

RAW = """order_id,customer,amount,currency
1001,c-17,19.99,GBP
1002,c-03,5.00,gbp
1003,c-17,,GBP
1004,c-08,12.50,EUR
"""

def extract(text):
    return list(csv.DictReader(io.StringIO(text)))

def transform(rows):
    out = []
    for r in rows:
        if not r["amount"]:
            continue  # incomplete order: a real pipeline would quarantine it
        out.append({"order_id": int(r["order_id"]), "customer": r["customer"],
                    "amount_pence": round(float(r["amount"]) * 100),
                    "currency": r["currency"].upper()})
    return sorted(out, key=lambda r: r["order_id"])

def load(rows, table):
    for r in rows:
        table[r["order_id"]] = r  # keyed write: replaying the same row changes nothing
    return table

def fingerprint(table):
    blob = json.dumps([table[k] for k in sorted(table)], sort_keys=True)
    return hashlib.sha256(blob.encode()).hexdigest()[:12]

first = load(transform(extract(RAW)), {})
second = load(transform(extract(RAW)), dict(first))  # rerun on top of the first load
print("rows loaded:", len(first))
print(first[1002])
print("run 1:", fingerprint(first))
print("run 2:", fingerprint(second))
\`\`\`

\`\`\`text
rows loaded: 3
{'order_id': 1002, 'customer': 'c-03', 'amount_pence': 500, 'currency': 'GBP'}
run 1: bf3901c99729
run 2: bf3901c99729
\`\`\`

Three rows load because order 1003 has no amount. The fingerprints match: the rerun changed nothing. If \`load\` had appended to a list instead of writing by key, the second run would have produced six rows and a different fingerprint.

Notice what this toy pipeline still gets wrong. Order 1003 vanished silently, so nobody will ever learn that the source sent an incomplete order. Module 2 replaces that \`continue\` with a **quarantine**: failed records are kept, with a reason, where someone can fix and replay them.

:::key The question to ask of every step
"If this step runs twice, or runs on Tuesday's data again next month, do I get exactly the same result?" If the answer is "not necessarily", fix that before adding features.
:::

## Where the course goes from here

You will build each stage properly: formats and responsible collection (this module), validation and idempotent loading (module 2), modelling for analytics and ML (module 3), orchestration, testing and monitoring (module 4), and privacy, security and operations (module 5). The capstone pipeline you build at the end uses every one of these pieces.`,
          keyTerms: [
            { term: "Extract, transform, load", definition: "The three stages of a pipeline: read from a source, reshape and check, write to a destination." },
            { term: "Deterministic transform", definition: "A transform whose output depends only on its input, never on timing, ordering accidents or randomness." },
            { term: "Idempotent load", definition: "A write that leaves the destination unchanged when repeated with the same input." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A deterministic transform",
            prompt: `Write \`transform(rows)\` for raw order dictionaries whose values are all strings.

For each row with a non-empty \`amount\`, return a dictionary with:

- \`order_id\` as an \`int\`
- \`amount_pence\` as an \`int\`: \`round(float(amount) * 100)\`
- \`currency\` in upper case, with surrounding spaces removed

Skip rows whose \`amount\` is empty. Return the list **sorted by \`order_id\`**, so the output does not depend on the order rows arrived in.`,
            starter: `def transform(rows):
    out = []
    for r in rows:
        out.append(r)
    return out
`,
            solution: `def transform(rows):
    out = []
    for r in rows:
        if not r["amount"]:
            continue
        out.append({
            "order_id": int(r["order_id"]),
            "amount_pence": round(float(r["amount"]) * 100),
            "currency": r["currency"].strip().upper(),
        })
    return sorted(out, key=lambda r: r["order_id"])
`,
            tests: [
              { name: "converts types and normalises currency", check: `transform([{"order_id": "7", "amount": "2.50", "currency": " eur"}]) == [{"order_id": 7, "amount_pence": 250, "currency": "EUR"}]` },
              { name: "skips rows with no amount", check: `transform([{"order_id": "1", "amount": "", "currency": "GBP"}]) == []` },
              { name: "output is sorted by order_id", check: `[r["order_id"] for r in transform([{"order_id": "9", "amount": "1", "currency": "GBP"}, {"order_id": "3", "amount": "1", "currency": "GBP"}])] == [3, 9]` },
              { name: "input order does not change the result", check: `transform([{"order_id": "2", "amount": "0.10", "currency": "gbp"}, {"order_id": "1", "amount": "19.99", "currency": "GBP"}]) == transform([{"order_id": "1", "amount": "19.99", "currency": "GBP"}, {"order_id": "2", "amount": "0.10", "currency": "gbp"}])` },
            ],
            hints: ["Use `continue` to skip a row with an empty amount.", "`sorted(out, key=lambda r: r[\"order_id\"])` sorts by the integer id."],
          },
          check: [
            {
              type: "scenario",
              prompt: "What is the most likely cause of the inflated figure?",
              scenario: "A nightly job appends the day's orders to a revenue table. One night it crashes after writing half the rows, and the scheduler retries it automatically. Next morning that day's revenue is about one and a half times the true figure.",
              options: [
                "The load appends rows rather than writing by key",
                "The extract step read the source table too slowly during the busy night",
                "The source database recorded some of that night's orders twice over",
                "Revenue should be stored in floating-point pounds rather than integer pence",
              ],
              answer: 0,
              feedback: [
                "Correct. The retry re-inserted rows the first attempt had already written. A keyed write or a partition replace would make the retry harmless.",
                "Speed does not change how many rows are written. The duplication comes from how the load writes.",
                "Possible in principle, but the pattern (half a run, then a retry, then about 1.5x) points to the pipeline re-inserting rows it had already loaded.",
                "Integer pence is the safer choice for money; switching to floats would add rounding error, not remove duplicates.",
              ],
              explain: "Non-idempotent appends turn every retry into duplicates. Writing by key or replacing a whole partition makes reruns safe.",
            },
            {
              type: "multi",
              prompt: "Which of these make a transform non-deterministic? Select all that apply.",
              options: [
                "Stamping each output row with the current wall-clock time",
                "Sampling 10% of rows with an unseeded random generator",
                "Sorting the output by a unique order id before writing it",
                "Converting amounts from text to integer pence",
                "Keeping 'the latest' row per key by arrival order, which varies between runs",
              ],
              answers: [0, 1, 4],
              feedback: [
                "Correct. The output changes every run even when the input does not. Record the run time separately as metadata.",
                "Correct. Each run picks different rows. Seed the generator, or sample by a hash of the key.",
                "Sorting by a unique key removes ordering accidents; it makes output more deterministic.",
                "A pure type conversion gives the same result for the same input every time.",
                "Correct. If arrival order varies, so does the winner. Choose the latest row by an event timestamp with a tie-breaker instead.",
              ],
              explain: "A deterministic transform depends only on its input. Clocks, unseeded randomness and arrival order all leak outside state into the output.",
            },
          ],
          takeaways: [
            "A pipeline extracts, transforms and loads; the hard part is keeping the meaning correct when things go wrong.",
            "Deterministic transforms and idempotent loads let you rerun any day and get exactly the same result.",
            "Silently dropping bad records hides problems; keep them with a reason instead.",
          ],
        },
        {
          id: "batch-streaming-etl-elt",
          title: "Batch and streaming, ETL and ELT",
          objectives: [
            "Compare batch and streaming processing in terms of latency, complexity and correctness",
            "Explain the difference between ETL and ELT and when each fits",
            "Choose a processing style from a stated freshness requirement",
          ],
          body: `Two design choices shape almost every pipeline: **when** data is processed (in batches or as a stream) and **where** it is transformed (before loading or inside the destination). Neither choice has a universally right answer. The skill is matching the choice to what the people using the data actually need.

## Batch processing

A **batch** job processes a bounded chunk of data at once: all of yesterday's orders, or every file that landed in the last hour. It runs on a schedule, reads its whole input, and writes a complete result.

Batch is simple to reason about. The input is fixed while the job runs, so you can sort it, deduplicate it and join it with other complete tables. If something goes wrong you rerun the batch for that period. Most reporting, finance and ML training data is produced in batches, because a figure that is a few hours old is perfectly acceptable for a monthly report or a model retrained weekly.

## Streaming processing

A **streaming** job processes events continuously, one at a time or in small micro-batches, and keeps **state** between them: running counts, open sessions, the last known value per key. It produces results within seconds.

Streaming earns its complexity when a decision has to be made *now*: blocking a fraudulent card payment, alerting on a failing machine, updating stock levels during a flash sale. The cost is real. The input never ends, so "deduplicate everything" or "sort by time" is impossible without bounds. Events arrive late and out of order. State must survive restarts. Testing is harder because results depend on timing.

The misconception to avoid is that streaming is simply a better, more modern batch. For the same events and the same logic, a correct streaming job and a correct batch job agree on the final answer. Streaming buys **lower latency**, not better answers:

\`\`\`python
# Demonstrated (Python 3.13)
from collections import Counter

events = [("09:00:05", "view"), ("09:00:40", "buy"), ("09:01:10", "view"),
          ("09:01:15", "view"), ("09:02:30", "buy"), ("09:02:59", "view")]

# Batch: wait for the whole period, then compute once.
batch = Counter(kind for _, kind in events)
print("batch result:", dict(batch))

# Streaming: update state one event at a time and emit per one-minute window.
state = Counter()
windows = {}
for ts, kind in events:
    minute = ts[:5]
    windows.setdefault(minute, Counter())[kind] += 1
    state[kind] += 1
for minute, counts in windows.items():
    print("window", minute, dict(counts))
print("streaming running total:", dict(state))
print("same answer:", batch == state)
\`\`\`

\`\`\`text
batch result: {'view': 4, 'buy': 2}
window 09:00 {'view': 1, 'buy': 1}
window 09:01 {'view': 2}
window 09:02 {'buy': 1, 'view': 1}
streaming running total: {'view': 4, 'buy': 2}
same answer: True
\`\`\`

The streaming version could have reported the 09:00 window a minute after it closed, while the batch version had to wait for the whole period. Here every event arrived in order; lesson 4 of module 2 shows what happens when one does not.

## ETL and ELT

**ETL** (extract, transform, load) cleans and reshapes data in the pipeline's own code, then loads the finished tables. **ELT** (extract, load, transform) loads raw data into the destination first, often a cloud warehouse, then transforms it there with SQL.

| | ETL | ELT |
|---|---|---|
| Where transforms run | Pipeline code (Python, Spark) | Inside the warehouse (SQL) |
| Raw data kept? | Often not | Yes, in a raw layer |
| Reprocessing after a bug fix | Re-extract from sources | Rerun SQL over stored raw data |
| Risk | Lost detail if the transform was wrong | Raw personal data sitting in the warehouse |

ELT became popular because warehouses got cheap and fast, and keeping raw data means a bug fix can be replayed without asking every source to resend history. But ELT is not automatically better. Loading everything raw means loading every personal field a source sends, which conflicts with data minimisation (lesson 4). A common compromise is ELT with a minimising step on the way in: drop or pseudonymise fields nobody needs before the raw layer.

## Choosing

Start from the freshness requirement, written as a number: "the dashboard may be up to 24 hours old" or "a decision is needed within 2 seconds". If hours are acceptable, choose batch, because it is cheaper to build, test and rerun. Reach for streaming only when the latency requirement demands it, and expect to spend more on testing and operations. This course builds batch pipelines, because the correctness ideas (contracts, keys, idempotency, watermarks) are the same in both and easier to see in batch.`,
          keyTerms: [
            { term: "Batch", definition: "Processing a bounded chunk of data at once, usually on a schedule." },
            { term: "Streaming", definition: "Processing events continuously as they arrive, keeping state between them." },
            { term: "Latency", definition: "How long after an event happens its effect appears in the output." },
            { term: "ELT", definition: "Loading raw data into the destination first and transforming it there." },
          ],
          exercise: {
            type: "classify",
            title: "Batch or streaming?",
            prompt: "Decide which processing style each requirement calls for. Assume the cheaper, simpler option unless the requirement rules it out.",
            categories: ["Batch is enough", "Needs streaming"],
            items: [
              { text: "A monthly finance report of revenue by region", category: "Batch is enough" },
              { text: "Declining a card payment that looks fraudulent before it completes", category: "Needs streaming" },
              { text: "Retraining a recommendation model every Sunday", category: "Batch is enough" },
              { text: "Pausing a factory conveyor within seconds when a sensor reads too hot", category: "Needs streaming" },
              { text: "A sales dashboard that managers read each morning", category: "Batch is enough" },
              { text: "Showing live stock levels during a flash sale so items cannot be oversold", category: "Needs streaming" },
            ],
            explain: "Streaming is justified by a latency requirement measured in seconds. Reports, scheduled retraining and morning dashboards tolerate hours of delay, so batch is simpler and cheaper.",
          },
          check: [
            {
              type: "single",
              prompt: "A team moves from ETL to ELT and now loads every source table raw into the warehouse. Which new risk should they address first?",
              options: [
                "SQL transforms in the warehouse run more slowly than the old Python code",
                "Personal fields nobody needs now sit in the raw layer",
                "They can no longer rerun their transforms after a bug fix is deployed",
                "Analysts lose access to cleaned tables",
              ],
              answer: 1,
              feedback: [
                "Warehouses are usually fast at SQL transforms; speed is not the main new risk.",
                "Correct. Loading everything raw copies every personal field into another system. Minimise or pseudonymise on the way in.",
                "The opposite: keeping raw data makes it easier to rerun transforms after a fix.",
                "ELT still builds cleaned tables; it just builds them inside the warehouse.",
              ],
              explain: "ELT's strength (keeping raw data) is also its privacy risk: everything a source sends ends up stored. Minimisation has to be designed in.",
            },
          ],
          takeaways: [
            "Batch processes bounded chunks; streaming processes events continuously and keeps state.",
            "Correct batch and streaming jobs agree on final answers; streaming buys latency at the cost of complexity.",
            "ELT keeps raw data for easy reprocessing but stores whatever sources send unless you minimise on the way in.",
          ],
        },
        {
          id: "formats-and-columnar-storage",
          title: "File formats: CSV, JSON Lines and columnar storage",
          objectives: [
            "Explain what type information CSV loses and how JSON Lines and Parquet keep it",
            "Describe row-oriented and column-oriented layouts and which queries each suits",
            "Parse JSON Lines safely, recording lines that fail to parse",
          ],
          body: `Pipelines constantly read and write files: exports from other teams, landing zones for raw data, intermediate results between steps. The format you choose decides what information survives the round trip and how fast later queries run.

## CSV: universal and lossy

CSV is plain text with comma-separated values. Every tool reads it, which is its great strength. Its weakness is that **it has no types**. Every value is text, and the reader guesses. A postcode of "01234" looks like a number, so it often comes back as 1234. A date comes back as a string unless you ask for parsing. An empty field might mean missing, zero or an empty string. There is also no single CSV standard: quoting, delimiters and encodings vary between producers.

## JSON Lines: one record per line

**JSON Lines** (also called NDJSON) stores one JSON object per line. Strings stay strings, numbers stay numbers, and missing values can be written explicitly as \`null\`. Because each line is independent, you can append to a file, stream through it, and skip a single corrupt line without losing the rest. It is a common format for event logs and API exports. It is still text, so it is large and slow to scan, and dates remain strings.

Here is the same small table written to both formats and read back with pandas:

\`\`\`python
# Demonstrated (Python 3.13, pandas 3.1)
import pandas as pd

df = pd.DataFrame({"postcode": ["01234", "90210"], "joined": ["2026-03-01", "2026-03-02"],
                   "spend": [10.5, None]})
df.to_csv("customers.csv", index=False)
df.to_json("customers.jsonl", orient="records", lines=True)

from_csv = pd.read_csv("customers.csv")
from_jsonl = pd.read_json("customers.jsonl", lines=True, dtype=False)  # keep the types stored in the file
print("CSV postcode:  ", from_csv["postcode"].tolist(), from_csv["postcode"].dtype)
print("JSONL postcode:", from_jsonl["postcode"].tolist())
print("CSV joined dtype:", from_csv["joined"].dtype)
print(open("customers.jsonl").readline().strip())

# Row layout versus column layout for "total spend".
rows = [{"id": i, "name": f"user{i}", "country": "GB", "spend": i * 1.5} for i in range(1000)]
columns = {k: [r[k] for r in rows] for k in rows[0]}
print("values touched, row layout:   ", sum(len(r) for r in rows))
print("values touched, column layout:", len(columns["spend"]))
print("same total:", sum(r["spend"] for r in rows) == sum(columns["spend"]))
\`\`\`

\`\`\`text
CSV postcode:   [1234, 90210] int64
JSONL postcode: ['01234', '90210']
CSV joined dtype: str
{"postcode":"01234","joined":"2026-03-01","spend":10.5}
values touched, row layout:    4000
values touched, column layout: 1000
same total: True
\`\`\`

The CSV round trip silently turned the postcode "01234" into the integer 1234. That is not a pandas bug; the file simply had no way to say "this is text". You can fix it on read (\`dtype={"postcode": str}\`), but every reader of the file has to know to do that.

The JSON file does record that the postcode is a string. Even so, pandas tries to convert string columns by default, and without \`dtype=False\` it would return 1234 here too. The difference is that JSON Lines has a stored type to keep, while CSV has none, so there you must name the type yourself. Note too that the CSV date came back as a plain string column, not a date.

## Rows versus columns

The second half of the example compares two layouts of the same 1,000 records. In a **row-oriented** layout (CSV, JSON Lines, most operational databases) each record's fields are stored together. In a **column-oriented** layout all values of one column are stored together. The last three lines of output count how many stored values each layout has to pass over to total the \`spend\` column: 4,000 for rows and 1,000 for columns, with the same total either way.

To total one column, the row layout walks past every field of every record; the column layout reads only the column it needs. Analytical queries usually touch a few columns of many rows, so columnar storage reads far less. Values in one column also share a type and often repeat (country "GB" a thousand times), so they compress well. Row layouts win when you read or write whole records one at a time, as a checkout system does.

## Parquet

**Apache Parquet** is the most widely used columnar file format. It stores data column by column in row groups, records a schema with real types, compresses each column, and keeps minimum and maximum values per chunk so readers can skip chunks that cannot match a filter. Reading Parquet with pandas needs an extra engine library (pyarrow or fastparquet), which the environment used for this course's demonstrations does not have installed, so the code below was not run:

\`\`\`python
# Illustrative (not run): needs the pyarrow engine, which is not installed in the course environment
import pandas as pd

orders = pd.DataFrame({"order_id": [1, 2], "postcode": ["01234", "90210"]})
orders.to_parquet("orders.parquet", index=False)
back = pd.read_parquet("orders.parquet", columns=["postcode"])  # reads one column only
\`\`\`

## Choosing a format

Use CSV for small hand-offs to people and tools that need it, and always write down the column types alongside it. Use JSON Lines for raw event logs and records with nested or optional fields. Use Parquet (or another columnar format) for large analytical tables. Whatever you choose, parse defensively: in the exercise you will read JSON Lines and record which lines failed instead of letting one bad line crash the job or vanish.`,
          keyTerms: [
            { term: "JSON Lines", definition: "A text format with one JSON object per line, easy to append to and stream." },
            { term: "Columnar storage", definition: "Storing all values of a column together, so queries read only the columns they need." },
            { term: "Parquet", definition: "A typed, compressed, columnar file format widely used for analytical data." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Parse JSON Lines defensively",
            prompt: `Write \`parse_jsonl(text)\` that reads JSON Lines text and returns a tuple \`(records, bad_lines)\`:

- \`records\`: the parsed dictionaries, in file order
- \`bad_lines\`: the **1-based line numbers** of lines that are not valid JSON objects

Ignore blank lines completely (they are neither records nor bad). A line that parses but is not a JSON object (for example \`[1, 2]\` or \`42\`) counts as bad.`,
            starter: `import json

def parse_jsonl(text):
    records = [json.loads(line) for line in text.split("\\n")]
    return records, []
`,
            solution: `import json

def parse_jsonl(text):
    records, bad = [], []
    for number, line in enumerate(text.split("\\n"), start=1):
        if not line.strip():
            continue
        try:
            value = json.loads(line)
        except json.JSONDecodeError:
            bad.append(number)
            continue
        if isinstance(value, dict):
            records.append(value)
        else:
            bad.append(number)
    return records, bad
`,
            tests: [
              { name: "parses valid lines", check: `parse_jsonl('{"a": 1}\\n{"a": 2}') == ([{"a": 1}, {"a": 2}], [])` },
              { name: "records the line number of broken JSON", check: `parse_jsonl('{"a": 1}\\n{"a": \\n{"a": 3}') == ([{"a": 1}, {"a": 3}], [2])` },
              { name: "ignores blank lines but keeps numbering", check: `parse_jsonl('{"a": 1}\\n\\n[1, 2]') == ([{"a": 1}], [3])` },
              { name: "non-object values are bad", check: `parse_jsonl('42\\n"x"') == ([], [1, 2])` },
            ],
            hints: ["`enumerate(text.split(\"\\n\"), start=1)` gives 1-based line numbers. Avoid `splitlines()`: it also splits on rare characters, such as U+2028, that may appear inside a JSON string.", "Catch `json.JSONDecodeError`, then check `isinstance(value, dict)`."],
          },
          check: [
            {
              type: "single",
              prompt: "An analyst reports that some customer postcodes in a report have four digits instead of five. The data passed through a CSV export. What is the most likely cause?",
              options: [
                "The source system truncated every postcode to four characters before exporting it",
                "A reader inferred the postcode column as a number and dropped leading zeros",
                "The CSV was saved in the wrong character encoding",
                "Columnar compression removed repeated digits",
              ],
              answer: 1,
              feedback: [
                "Possible, but the four-digit pattern on values that started with zero points to type inference on read.",
                "Correct. CSV has no types, so \"01234\" can be read back as the integer 1234. Read the column as text.",
                "Encoding problems garble accented characters; they do not remove a leading zero.",
                "Compression is lossless and CSV is not compressed columnar storage anyway.",
              ],
              explain: "CSV stores text without types, and readers guess. Leading zeros vanish when a code is guessed to be a number.",
            },
            {
              type: "scenario",
              prompt: "Which layout suits the analytics query better?",
              scenario: "A table has 60 columns and 200 million rows. The most common query is total revenue by month, which uses two of the columns.",
              options: [
                "Row-oriented, keeping each whole record together on disk",
                "Column-oriented: two columns are read instead of sixty",
                "Either layout reads the same amount of data for this query",
                "JSON Lines, with each row parsed independently of the others",
              ],
              answer: 1,
              feedback: [
                "Keeping records together helps when you read whole records; here you need two fields from every record.",
                "Correct. A columnar layout lets the query skip the 58 columns it does not use.",
                "A row layout has to read past every field of every record to reach the two it needs.",
                "JSON Lines is row-oriented text, which is the slowest option for this kind of scan.",
              ],
              explain: "Analytical queries touch few columns of many rows, which is exactly what columnar storage optimises.",
            },
          ],
          takeaways: [
            "CSV has no types: write down column types and read codes such as postcodes as text.",
            "JSON Lines keeps basic types and isolates bad lines, which makes it good for raw event logs.",
            "Columnar formats such as Parquet read only the columns a query needs and compress well.",
          ],
        },
        {
          id: "responsible-collection",
          title: "Responsible collection: minimisation, consent and retention",
          objectives: [
            "Build a personal-data inventory for a dataset, including identifiers hidden in free text",
            "Apply data minimisation and retention rules in pipeline code",
            "Explain why consent and purpose limit what a pipeline may do with data it already holds",
          ],
          body: `Data engineers often decide, in practice, what an organisation keeps. Whoever writes the extract chooses which fields are copied, and whoever writes the load chooses how long they live. Those are ethical and legal decisions, not just technical ones, and they are much cheaper to get right at design time than after a breach.

This lesson covers the engineering habits. The legal and statistical depth (data protection impact assessments, k-anonymity, differential privacy) is taught in [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics); this course does not repeat it.

## Know what you hold: the PII inventory

**Personal data** is any information relating to an identifiable person: names, emails, phone numbers, addresses, account ids, device ids, precise locations, and combinations of ordinary fields that single someone out. A **PII inventory** lists, for each dataset, which columns contain personal data, why they are collected and who may see them.

The misconception is that personal data lives only in obviously named columns. Free-text fields collect it constantly: support notes, delivery instructions, search queries. A scan over sample values catches some of it:

\`\`\`python
# Demonstrated (Python 3.13)
import re

sample = [
    {"user_id": "u-001", "email": "ana@example.com", "note": "call 07700 900123", "basket": 3},
    {"user_id": "u-002", "email": "bo@example.org", "note": "no notes", "basket": 1},
]
PATTERNS = {
    "email": re.compile(r"[\\w.+-]+@[\\w-]+\\.[\\w.]+"),
    "uk_phone": re.compile(r"\\b07\\d{3}\\s?\\d{6}\\b"),
}

inventory = {}
for row in sample:
    for column, value in row.items():
        for label, pattern in PATTERNS.items():
            if pattern.search(str(value)):
                inventory.setdefault(column, set()).add(label)
for column in sorted(inventory):
    print(f"{column:<6} -> {sorted(inventory[column])}")

KEEP = {"user_id", "basket"}  # what the stated purpose actually needs
minimised = [{k: v for k, v in row.items() if k in KEEP} for row in sample]
print(minimised[0])
\`\`\`

\`\`\`text
email  -> ['email']
note   -> ['uk_phone']
{'user_id': 'u-001', 'basket': 3}
\`\`\`

The scan flags the \`email\` column, as expected, and also a phone number inside \`note\`. Pattern scans are a starting point, not proof: they miss names, addresses and anything phrased unusually. Treat free text as personal data unless you have a reason not to. The \`user_id\` is personal data too, even though no pattern matched it, because it links back to a person.

## Minimisation: collect and keep only what the purpose needs

**Data minimisation** means collecting only the fields that a stated purpose needs. The last lines of the example apply it with an **allow-list**: the pipeline keeps \`user_id\` and \`basket\` because the purpose (basket-size analysis) needs nothing else. An allow-list is safer than a deny-list, because when the source adds a new column next month (say, \`date_of_birth\`) an allow-list drops it by default while a deny-list passes it through.

Minimisation also improves engineering: fewer columns mean smaller tables, fewer schema changes to track and less to secure.

## Purpose and consent

Data collected for one purpose cannot simply be reused for another. Delivery addresses collected to ship parcels do not automatically become a marketing dataset. Where processing relies on **consent**, the pipeline must be able to honour it: carry a consent flag or purpose tag with each record, filter on it, and process withdrawals. A practical rule is that every table should be able to answer "why do we hold this, and under what basis?" in one sentence.

## Retention

**Retention** limits how long data is kept. A rule such as "raw clickstream: 90 days; aggregated daily counts: 3 years" should be enforced by code, not by someone remembering to delete files. Retention applies to *every copy*: raw landing files, quarantine tables, backups, and the extracts analysts saved to their laptops. Retention is also a reason to aggregate early: daily counts per product rarely need the individual identities behind them.

## Responsible sources

Responsible collection also covers where data comes from. Scraping a website may break its terms or capture people who never agreed to be studied. Buying a third-party list means inheriting its consent problems. Every dataset in this course is generated in code, so no real person is involved; when you build pipelines at work, record the source and licence of each input alongside the PII inventory.

:::warning Deletion is a pipeline feature
If someone asks for their data to be erased, the request must reach every table and file derived from their records. Design pipelines so a person's records can be found by key and removed, and so that removal survives the next rerun from raw.
:::`,
          keyTerms: [
            { term: "Personal data", definition: "Information relating to an identified or identifiable person, including ids and combinations of fields." },
            { term: "PII inventory", definition: "A list of which datasets and columns hold personal data, why, and who may access them." },
            { term: "Data minimisation", definition: "Collecting and keeping only the data a stated purpose needs." },
            { term: "Retention period", definition: "How long a kind of data may be kept before it must be deleted or aggregated." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Minimise and enforce retention",
            prompt: `Write \`minimise(records, allowed, retention_days, today)\`.

- \`records\` is a list of dictionaries, each with an ISO date string in \`"event_date"\` (for example \`"2026-11-30"\`).
- \`allowed\` is a set of field names to keep.
- \`today\` is an ISO date string.

Return a new list that keeps only records whose \`event_date\` is **at most** \`retention_days\` days before \`today\`, with each record reduced to the fields in \`allowed\`. Keep the input order. Do not modify the input dictionaries.`,
            starter: `from datetime import date

def minimise(records, allowed, retention_days, today):
    return records
`,
            solution: `from datetime import date

def minimise(records, allowed, retention_days, today):
    cutoff = date.fromisoformat(today).toordinal() - retention_days
    out = []
    for r in records:
        if date.fromisoformat(r["event_date"]).toordinal() >= cutoff:
            out.append({k: v for k, v in r.items() if k in allowed})
    return out
`,
            tests: [
              { name: "drops fields outside the allow-list", check: `minimise([{"event_date": "2026-12-01", "email": "a@x.org", "basket": 2}], {"event_date", "basket"}, 30, "2026-12-10") == [{"event_date": "2026-12-01", "basket": 2}]` },
              { name: "drops records older than the retention period", check: `minimise([{"event_date": "2026-10-01", "basket": 1}, {"event_date": "2026-12-09", "basket": 4}], {"basket"}, 30, "2026-12-10") == [{"basket": 4}]` },
              { name: "keeps a record exactly at the boundary", check: `len(minimise([{"event_date": "2026-11-10", "basket": 1}], {"basket"}, 30, "2026-12-10")) == 1` },
              { name: "does not modify the input", check: `(lambda rs: (minimise(rs, {"basket"}, 30, "2026-12-10"), rs)[1])([{"event_date": "2026-12-01", "basket": 2, "email": "x"}]) == [{"event_date": "2026-12-01", "basket": 2, "email": "x"}]` },
              { name: "a new unknown field is dropped by default", check: `minimise([{"event_date": "2026-12-01", "basket": 2, "date_of_birth": "1990-01-01"}], {"basket"}, 30, "2026-12-10") == [{"basket": 2}]` },
            ],
            hints: ["`date.fromisoformat(s)` parses an ISO date; subtracting two dates gives a `timedelta` with `.days`.", "Build a new dictionary with a comprehension instead of deleting keys from the old one."],
          },
          check: [
            {
              type: "single",
              prompt: "A source system adds a new `date_of_birth` column without warning. Which minimisation design keeps it out of your warehouse automatically?",
              options: [
                "A deny-list naming every known sensitive column in the source",
                "An allow-list of the columns the purpose needs",
                "Encrypting the warehouse disk",
                "A monthly manual review of any new columns that appear",
              ],
              answer: 1,
              feedback: [
                "A deny-list only blocks columns someone thought of in advance; a new column passes straight through.",
                "Correct. Anything not on the allow-list is dropped by default, including columns that did not exist when you wrote it.",
                "Encryption protects stored data from theft but still stores the unneeded column.",
                "A review helps, but until it happens the column is already being collected.",
              ],
              explain: "Allow-lists fail safe: new fields are excluded until someone decides they are needed.",
            },
            {
              type: "multi",
              prompt: "A retention rule says raw clickstream is kept for 90 days. Which copies must the rule cover? Select all that apply.",
              options: [
                "The raw landing files in object storage",
                "Rows held in the quarantine table",
                "Daily page-view totals with no identifiers",
                "Database backups that contain the raw table",
                "The public product catalogue the clicks refer to",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct. The landing files are the raw data itself.",
                "Correct. Quarantined records are raw records too; they often hold the messiest personal data.",
                "Aggregates with no identifiers are usually covered by a separate, longer rule; they are not the raw clickstream.",
                "Correct. A backup is a copy; retention that ignores backups is not really enforced.",
                "The catalogue is not clickstream data and holds no personal data about visitors.",
              ],
              explain: "Retention applies to every copy of the data it governs, including quarantine tables and backups.",
            },
          ],
          takeaways: [
            "Inventory personal data per column, and treat free text as personal unless shown otherwise.",
            "Use allow-lists so new source fields are excluded by default.",
            "Enforce retention in code across every copy, and design for deletion by key.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "Which change makes the job safe to retry?",
            scenario: "A job loads each day's orders into `daily_orders` with `INSERT` statements. When it fails halfway and is retried, some orders appear twice.",
            options: [
              "Add a retry limit of three attempts",
              "Upsert each order by its order id",
              "Run the job twice a day",
              "Write the rows in a random order",
            ],
            answer: 1,
            feedback: [
              "Limiting retries reduces how often duplicates happen but each retry can still duplicate rows.",
              "Correct. Writing by key makes a rerun leave the table exactly as one run would. Replacing the whole day's partition in one transaction would work too.",
              "More runs means more chances to duplicate rows.",
              "Order does not matter; the problem is that rows are inserted again.",
            ],
            explain: "Idempotency comes from how you write: by key, or by replacing a whole partition atomically.",
          },
          {
            type: "single",
            prompt: "A stakeholder asks for 'real-time' sales figures. On questioning, they read the dashboard once each morning. What should you recommend?",
            options: [
              "A streaming pipeline with one-second windows",
              "A nightly batch job that finishes before the working day",
              "Both a batch and a streaming pipeline that are reconciled daily",
              "Querying the live checkout database directly",
            ],
            answer: 1,
            feedback: [
              "Streaming adds state, ordering and testing problems for no benefit if the figures are read once a day.",
              "Correct. A morning read tolerates hours of delay, and batch is simpler to build, test and rerun.",
              "Two pipelines double the work and add reconciliation problems the user does not need.",
              "Analytical queries on the live checkout database can slow down the shop and are not a pipeline at all.",
            ],
            explain: "Start from the real freshness requirement. Hours of latency are fine for a morning read, so batch fits.",
          },
          {
            type: "multi",
            prompt: "Which statements about CSV and JSON Lines are true? Select all that apply.",
            options: [
              "CSV files carry no column types, so readers have to infer or be told them",
              "A JSON Lines file can skip one corrupt line and still parse the others",
              "JSON Lines stores dates as a native date type",
              "CSV is a single strict standard that every tool reads identically",
              "Both are row-oriented text formats",
            ],
            answers: [0, 1, 4],
            feedback: [
              "Correct. Every CSV value is text; the reader guesses or is told the type.",
              "Correct. Each line is an independent JSON value, so one bad line does not break the rest.",
              "JSON has strings, numbers, booleans, null, arrays and objects; dates are strings.",
              "CSV dialects vary in quoting, delimiters and encodings.",
              "Correct. Both store one record after another as text, unlike columnar formats.",
            ],
            explain: "CSV is untyped and loosely standardised; JSON Lines keeps basic JSON types and isolates lines; both are row-oriented text.",
          },
          {
            type: "fill",
            prompt: "Keeping only the fields a stated purpose needs, usually with an allow-list, is called data ____.",
            accept: ["minimisation", "minimization", "data minimisation", "data minimization"],
            explain: "Data minimisation limits collection and storage to what the purpose needs, which reduces both risk and cost.",
          },
          {
            type: "order",
            prompt: "Put the stages of a small batch pipeline in the order they run.",
            items: [
              "Read the day's export file",
              "Parse types and validate each record",
              "Quarantine failed records with a reason",
              "Deduplicate valid records by order id",
              "Replace the day's partition in the destination table",
            ],
            explain: "Extract first, then parse and validate, set failures aside, deduplicate what remains, and finally load idempotently by replacing the partition.",
          },
          {
            type: "debug",
            prompt: "This transform is meant to be deterministic, but its output differs between runs on the same input. Click the faulty line.",
            language: "python",
            code: "import datetime\n\ndef transform(rows, run_started_at):\n    out = []\n    for r in rows:\n        r = dict(r, amount_pence=round(float(r['amount']) * 100))\n        r['loaded_at'] = datetime.datetime.now().isoformat()\n        out.append(r)\n    return sorted(out, key=lambda r: r['order_id'])",
            answerLine: 7,
            fix: "        r['loaded_at'] = run_started_at",
            explain: "Line 7 stamps every row with the wall-clock time, so two runs over the same input never match. Taking the run timestamp as an input (fixed once per run and recorded in run metadata) makes the output a pure function of its inputs: rerunning with the same rows and the same run_started_at gives identical results.",
          },
        ],
      },
    },
    {
      id: "ingestion-and-quality",
      title: "Ingestion and data quality",
      summary: "Parse records against a contract, quarantine failures with reasons, deduplicate by key, load idempotently and handle time zones and late data.",
      lessons: [
        {
          id: "contracts-and-validation",
          title: "Parsing and validating records against a contract",
          objectives: [
            "Write a data contract as fields, types and rules that code can check",
            "Validate a record and report every problem, not just the first",
            "Decide how to treat unknown fields and missing optional values",
          ],
          body: `Raw data arrives as text: CSV cells, JSON strings, query parameters. Before a pipeline can trust a value, it has to **parse** it (turn "2" into the integer 2) and **validate** it (check that 2 is an acceptable quantity). The rules for both belong in a **data contract**.

## What a contract is

A data contract is an agreed, machine-checkable description of a dataset: field names, types, which fields are required, allowed values and ranges, and the key. It is "agreed" because it sits between two teams. The producer (say, the checkout team) promises to send data that meets it; the consumer (your pipeline) checks that promise on every batch. When the contract changes, both sides know, because it is a versioned file rather than an assumption in someone's head.

A contract can be a JSON Schema document, a database \`CREATE TABLE\` with constraints, or, as here, a Python dictionary. The format matters less than two properties: it is written down in one place, and code enforces it.

## A worked validator

\`\`\`python
# Demonstrated (Python 3.13)
from datetime import date

CONTRACT = {
    "order_id": {"type": int, "required": True},
    "email":    {"type": str, "required": False},
    "quantity": {"type": int, "required": True, "min": 1},
    "status":   {"type": str, "required": True, "allowed": {"paid", "refunded"}},
    "ordered":  {"type": date, "required": True},
}

def parse(raw):
    rec, errors = {}, []
    for field, rule in CONTRACT.items():
        value = raw.get(field)
        if value in (None, ""):
            if rule["required"]:
                errors.append(f"{field}: missing")
            continue
        try:
            value = date.fromisoformat(value) if rule["type"] is date else rule["type"](value)
        except ValueError:
            errors.append(f"{field}: cannot parse {value!r}")
            continue
        if "min" in rule and value < rule["min"]:
            errors.append(f"{field}: below {rule['min']}")
        if "allowed" in rule and value not in rule["allowed"]:
            errors.append(f"{field}: {value!r} not allowed")
        rec[field] = value
    unknown = sorted(set(raw) - set(CONTRACT))
    if unknown:
        errors.append(f"unknown fields: {unknown}")
    return rec, errors

batch = [
    {"order_id": "1", "quantity": "2", "status": "paid", "ordered": "2026-11-30"},
    {"order_id": "2", "quantity": "0", "status": "PAID", "ordered": "2026-11-31"},
    {"order_id": "x3", "quantity": "1", "status": "paid", "ordered": "2026-12-01", "promo": "Y"},
]
for raw in batch:
    rec, errors = parse(raw)
    print(raw["order_id"], "OK" if not errors else errors)
\`\`\`

\`\`\`text
1 OK
2 ['quantity: below 1', "status: 'PAID' not allowed", "ordered: cannot parse '2026-11-31'"]
x3 ["order_id: cannot parse 'x3'", "unknown fields: ['promo']"]
\`\`\`

Read the output carefully, because each line teaches something.

- **Report every problem.** Order 2 has three separate faults. A validator that stops at the first one forces the producer through three rounds of fix-and-resend. Collecting all errors per record makes the quarantine report useful.
- **Parsing is validation.** "2026-11-31" looks like a date but November has 30 days. Using a real parser (\`date.fromisoformat\`) catches this; a regular expression that checks for digits and dashes would not.
- **Be exact about allowed values.** "PAID" fails because the contract says "paid". You could normalise case before checking, but do that deliberately, in the contract, not by accident in one consumer.
- **Decide what unknown fields mean.** Order x3 carries a \`promo\` field the contract does not mention. Here that counts as an error, which is strict. Some teams log unknown fields as a warning instead and ignore them. What you must not do is copy them through silently, because that is how unreviewed personal data ends up in a warehouse (module 1, lesson 4).

This validator assumes every raw value is text. JSON can deliver real numbers, booleans and lists: \`int(2.9)\` quietly gives 2, \`int(True)\` gives 1 and \`int([1])\` raises \`TypeError\`. For JSON input, check \`isinstance\` first, reject booleans and non-whole numbers, and catch \`TypeError\` as well as \`ValueError\`.

## Missing is not the same as empty

The validator treats \`None\` and \`""\` both as missing. That is a choice, and a contract should state it. In some sources an empty string is a legitimate value (a customer with no middle name); in others it is how a broken export writes null. A common misconception is that "missing" is one thing. In practice you will meet null, the empty string, "N/A", "-", 0 and 1900-01-01 all used to mean "unknown". The contract should list which markers mean missing for each field, and the parser should convert them to one representation (\`None\`) early.

## Where validation sits

Validate as close to ingestion as possible, before any join or aggregate. A bad quantity that has already been summed into a daily total is very hard to find again. Validation also gives you a natural place to count: how many records arrived, how many passed, and which rules failed most often. Those counts become the quality report in the next lesson and the volume checks in module 4.`,
          keyTerms: [
            { term: "Data contract", definition: "A written, versioned, machine-checkable description of fields, types and rules agreed between producer and consumer." },
            { term: "Parsing", definition: "Converting raw text into typed values, which also rejects values that cannot exist, such as 31 November." },
            { term: "Missing-value marker", definition: "Any value a source uses to mean unknown, such as null, empty string or N/A." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Validate a record against a contract",
            prompt: `Write \`validate(record, contract)\` that returns a **list of error strings** (empty if the record is valid). Assume the values of contract fields are text, as in a CSV file, or \`None\`.

The contract maps each field name to a rule dictionary with:

- \`"type"\`: \`int\`, \`float\` or \`str\`
- \`"required"\`: \`True\` or \`False\`
- optionally \`"min"\`: the smallest allowed number

Rules:

1. A missing key or a value of \`None\` or \`""\` gives \`"<field>: missing"\` if the field is required; otherwise skip the field.
2. If converting with \`rule["type"](value)\` raises \`ValueError\`, add \`"<field>: bad type"\` and skip the remaining checks for that field.
3. If the converted value is below \`"min"\`, add \`"<field>: below min"\`.
4. For each key in the record that the contract does not mention, add \`"<field>: unknown"\`.

Check fields in contract order, then unknown fields in sorted order.`,
            starter: `def validate(record, contract):
    errors = []
    return errors
`,
            solution: `def validate(record, contract):
    errors = []
    for field, rule in contract.items():
        value = record.get(field)
        if value is None or value == "":
            if rule["required"]:
                errors.append(f"{field}: missing")
            continue
        try:
            value = rule["type"](value)
        except ValueError:
            errors.append(f"{field}: bad type")
            continue
        if "min" in rule and value < rule["min"]:
            errors.append(f"{field}: below min")
    for field in sorted(set(record) - set(contract)):
        errors.append(f"{field}: unknown")
    return errors
`,
            tests: [
              { name: "a valid record has no errors", check: `validate({"id": "4", "qty": "2"}, {"id": {"type": int, "required": True}, "qty": {"type": int, "required": True, "min": 1}}) == []` },
              { name: "reports a missing required field", check: `validate({"qty": "2"}, {"id": {"type": int, "required": True}, "qty": {"type": int, "required": True}}) == ["id: missing"]` },
              { name: "optional empty field is fine", check: `validate({"id": "1", "note": ""}, {"id": {"type": int, "required": True}, "note": {"type": str, "required": False}}) == []` },
              { name: "reports every problem, in order", check: `validate({"id": "x", "qty": "0", "promo": "Y", "aaa": 1}, {"id": {"type": int, "required": True}, "qty": {"type": int, "required": True, "min": 1}}) == ["id: bad type", "qty: below min", "aaa: unknown", "promo: unknown"]` },
              { name: "floats are parsed and checked", check: `validate({"price": "-0.5"}, {"price": {"type": float, "required": True, "min": 0}}) == ["price: below min"]` },
            ],
            hints: ["`record.get(field)` returns `None` for a missing key.", "Wrap only the conversion in `try`/`except ValueError` and `continue` on failure.", "`sorted(set(record) - set(contract))` lists unknown fields."],
          },
          check: [
            {
              type: "single",
              prompt: "A validator uses the regular expression `\\d{4}-\\d{2}-\\d{2}` to check order dates. Which bad value will it let through?",
              options: [
                "2026/11/30",
                "30-11-2026",
                "2026-11-31",
                "20261130",
              ],
              answer: 2,
              feedback: [
                "Slashes do not match the dashes in the pattern, so this is rejected.",
                "The pattern expects four digits first, so this is rejected.",
                "Correct. The shape is right but 31 November does not exist. Only a real date parser catches it.",
                "Eight digits with no dashes do not match the pattern, so this is rejected.",
              ],
              explain: "Shape checks are not parsing. Use a real parser such as `date.fromisoformat` to reject impossible dates.",
            },
            {
              type: "scenario",
              prompt: "What is the best way to handle the new field?",
              scenario: "The checkout team starts sending a `gift_message` field that your contract does not mention. Your validator currently ignores unknown fields and copies everything through to the warehouse.",
              options: [
                "Keep copying it through to the warehouse and add the documentation later",
                "Flag unknown fields instead of loading them, and agree any contract change",
                "Reject the whole batch until the checkout team stops sending the new field",
                "Rename it to a generic `extra` column and keep the warehouse schema unchanged",
              ],
              answer: 1,
              feedback: [
                "Copying unknown fields lets unreviewed and possibly personal data into the warehouse; a gift message often contains names.",
                "Correct. Unknown fields are flagged rather than loaded, and the contract is updated deliberately if the field is wanted.",
                "Rejecting every order over an extra field stops the business's data flowing for a problem that does not affect existing fields.",
                "Renaming hides the field but still stores its content without review.",
              ],
              explain: "Contracts should change deliberately. Unknown fields are a signal to review, not data to load.",
            },
          ],
          takeaways: [
            "A data contract is a written, versioned set of fields, types and rules that code enforces.",
            "Parse with real parsers and report every error per record.",
            "Unknown fields and missing-value markers need an explicit, documented decision.",
          ],
        },
        {
          id: "quality-checks-and-quarantine",
          title: "Quality checks and quarantine",
          objectives: [
            "Distinguish blocking errors from warnings in data quality rules",
            "Route failed records to a quarantine with machine-readable reasons",
            "Report pass rates and decide when a whole batch should stop",
          ],
          body: `Validation tells you a record is wrong. The next question is what the pipeline does about it. There are three bad answers and one good one.

- **Crash the job.** One malformed order out of fifty thousand stops all reporting for the day.
- **Drop the record silently.** Revenue is now understated and nobody knows why.
- **Load it anyway.** A quantity of zero or a missing price contaminates every total downstream.
- **Quarantine it.** Load the good records, set the bad ones aside **with the reasons they failed**, and report how many there were.

## Quarantine done properly

A **quarantine** (sometimes called a dead-letter table) is a holding table for failed records. Each row keeps the original raw values, which rule or rules failed, the batch it came from and when. That makes three things possible: someone can fix the source; the fixed records can be **replayed** through the same pipeline; and you can measure quality over time.

The worked example below applies three rules to six orders with pandas. Each rule is a boolean column, so a record can fail more than one rule and every failure is recorded.

\`\`\`python
# Demonstrated (Python 3.13, pandas 3.1)
import pandas as pd

orders = pd.DataFrame({
    "order_id": [1, 2, 3, 4, 5, 6],
    "quantity": [2, 0, 1, 3, 1, 250],
    "unit_price": [9.5, 4.0, None, 12.0, 3.5, 3.5],
    "country": ["GB", "GB", "FR", "XX", "DE", "GB"],
})
rules = {
    "quantity_positive": orders["quantity"] >= 1,
    "price_present": orders["unit_price"].notna(),
    "country_known": orders["country"].isin(["GB", "FR", "DE"]),
}
ok = pd.concat(rules, axis=1)
failed = ok.columns.to_numpy()
orders["reasons"] = [";".join(failed[~row]) for row in ok.to_numpy()]
clean = orders[orders["reasons"] == ""].drop(columns="reasons")
quarantine = orders[orders["reasons"] != ""]
print("clean ids:", clean["order_id"].tolist())
print(quarantine[["order_id", "reasons"]].to_string(index=False))
print(f"pass rate: {len(clean) / len(orders):.0%}")
# A warning check: suspicious but not invalid, so it is flagged, not quarantined
print("flag for review:", orders.loc[orders["quantity"] > 100, "order_id"].tolist())
\`\`\`

\`\`\`text
clean ids: [1, 5, 6]
 order_id           reasons
        2 quantity_positive
        3     price_present
        4     country_known
pass rate: 50%
flag for review: [6]
\`\`\`

## Errors versus warnings

Not every odd value is wrong. Order 6 has a quantity of 250. That might be a typo, or a school buying pencils for every pupil. Quarantining it would hold up a real sale, so it passes as clean and is **flagged** for review instead. Separate your rules into two kinds:

- **Errors** (blocking): the record cannot be correct as written. Missing required values, impossible dates, unknown codes, negative quantities. These go to quarantine.
- **Warnings** (non-blocking): the record is unusual but possible. Outliers, rare categories, values far from last week's average. These load, with a flag or a count in the quality report.

The misconception to avoid is that every quality rule should block. Over-strict rules quarantine legitimate data, and people learn to ignore a quarantine that is always full of false alarms.

## When the whole batch should stop

Quarantining record by record assumes that failures are rare and independent. A pass rate of 50%, as in this toy example, is not a few bad records; it suggests something systematic: a changed export, a new country code, a broken upstream job. Pipelines therefore usually have a **batch-level threshold** as well: if more than, say, 5% of records fail, stop and alert rather than loading the half that passed. The right threshold depends on the data, and you should set it from the historical pass rate rather than guess. Loading half a day's orders and reporting the revenue as complete is worse than reporting nothing with a clear "delayed" message.

## Make reasons machine-readable

Notice that the reasons are rule names (\`price_present\`), not prose. Stable identifiers let you count failures per rule per day, alert when a rule's failure rate jumps, and replay just the records that failed one rule after the producer fixes it. Keep the human explanation in the rule's documentation.

## Quarantine and privacy

Quarantine tables hold raw, often messy records, sometimes with fields the clean tables drop. They need the same access controls and retention rules as raw data, and they should not become a permanent archive: once records are replayed or confirmed as junk, delete them on schedule.`,
          keyTerms: [
            { term: "Quarantine", definition: "A table of records that failed blocking checks, kept with reasons so they can be fixed and replayed." },
            { term: "Blocking check", definition: "A rule whose failure means the record must not be loaded." },
            { term: "Warning check", definition: "A rule that flags unusual but possible values without stopping the load." },
            { term: "Batch threshold", definition: "A limit on the share of failed records above which the whole batch stops." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Split a batch into clean and quarantined records",
            prompt: `Write \`split_batch(records, rules)\`.

- \`records\` is a list of dictionaries.
- \`rules\` is a list of \`(name, check)\` pairs, where \`check(record)\` returns \`True\` when the record passes.

Return a tuple \`(clean, quarantine)\`:

- \`clean\`: records that pass **every** rule, in input order
- \`quarantine\`: for each failing record, a dictionary \`{"record": record, "reasons": [names of failed rules in rules order]}\`, in input order

Every record must end up in exactly one of the two lists.`,
            starter: `def split_batch(records, rules):
    clean = [r for r in records if all(check(r) for _, check in rules)]
    return clean, []
`,
            solution: `def split_batch(records, rules):
    clean, quarantine = [], []
    for r in records:
        reasons = [name for name, check in rules if not check(r)]
        if reasons:
            quarantine.append({"record": r, "reasons": reasons})
        else:
            clean.append(r)
    return clean, quarantine
`,
            tests: [
              { name: "clean records pass through in order", check: `split_batch([{"q": 1}, {"q": 2}], [("q_pos", lambda r: r["q"] >= 1)]) == ([{"q": 1}, {"q": 2}], [])` },
              { name: "failed record is quarantined with its reason", check: `split_batch([{"q": 0}], [("q_pos", lambda r: r["q"] >= 1)]) == ([], [{"record": {"q": 0}, "reasons": ["q_pos"]}])` },
              { name: "all failed rules are listed in rule order", check: `split_batch([{"q": 0, "c": "XX"}], [("q_pos", lambda r: r["q"] >= 1), ("c_known", lambda r: r["c"] in {"GB", "FR"})])[1][0]["reasons"] == ["q_pos", "c_known"]` },
              { name: "every record lands in exactly one list", check: `(lambda res: len(res[0]) + len(res[1]) == 4)(split_batch([{"q": 0}, {"q": 1}, {"q": 5}, {"q": -2}], [("q_pos", lambda r: r["q"] >= 1)]))` },
            ],
            hints: ["Build the list of failed rule names first; an empty list means the record is clean."],
          },
          check: [
            {
              type: "scenario",
              prompt: "What should the pipeline do with this batch?",
              scenario: "On a normal day 0.2% of orders fail validation. Today 38% fail, almost all on the rule `country_known`, starting from 09:00.",
              options: [
                "Load the 62% that passed and quarantine the remaining 38% as on any other day",
                "Stop the load, alert the owners and investigate a likely upstream change",
                "Delete the failed records as obvious junk",
                "Relax the rule and let unknown country codes pass",
              ],
              answer: 1,
              feedback: [
                "Loading a partial day would publish revenue that is roughly a third too low, with no warning to readers.",
                "Correct. A sudden jump on one rule from a fixed time points to a systematic upstream change. Stop, alert and investigate.",
                "These are probably real orders with a changed code format; deleting them loses real sales.",
                "Relaxing the rule lets unvalidated codes into the warehouse before anyone knows what changed.",
              ],
              explain: "Batch-level thresholds catch systematic failures that record-level quarantine would hide behind a partial load.",
            },
          ],
          takeaways: [
            "Quarantine failed records with machine-readable reasons instead of crashing, dropping or loading them.",
            "Separate blocking errors from warnings so legitimate unusual data still loads.",
            "Stop the whole batch when the failure rate jumps far above its normal level.",
          ],
        },
        {
          id: "keys-dedup-idempotent-loads",
          title: "Keys, deduplication and idempotent loads",
          objectives: [
            "Identify the business key and the version field that decide which duplicate wins",
            "Deduplicate deterministically, keeping the latest version per key",
            "Write an upsert that is safe to run any number of times",
          ],
          body: `Duplicates enter pipelines in ordinary ways. A source retries a request and sends the same event twice. An export overlaps yesterday's by an hour. An order is created, then updated twice, and every version is sent. If the pipeline does not handle duplicates deliberately, counts and totals drift upwards and nobody can say by how much.

## Keys and versions

Deduplication needs two decisions, written into the contract:

1. **The business key**: which fields identify the same real-world thing. For orders that is usually \`order_id\`. For order lines it is \`(order_id, line_number)\`. A database's auto-increment id is *not* a business key, because the same order loaded twice gets two different auto ids.
2. **The version rule**: when two records share a key, which one wins. Usually the one with the latest \`updated_at\` from the source, with a deterministic tie-breaker.

A common misconception is that "remove exact duplicate rows" is enough. Exact duplicates are the easy case. The hard case is two records for order 1, one saying \`paid\` and a later one saying \`refunded\`. They are not identical rows, but they are duplicates of the same order, and only the latest is true now.

Another trap is choosing the winner by **arrival order** ("keep the last one we received"). Arrival order depends on network retries and file listing order, so two runs can pick different winners. Use a timestamp from the source, and break ties with something stable such as a sequence number.

## Idempotent loading with upserts

An **upsert** inserts a row if its key is new and updates it if the key exists. Done right, it makes a load idempotent: replaying a batch leaves the table unchanged. The demonstration uses SQLite (from Python's standard library) to load the same batch twice, once with plain inserts and once with a deduplicate-then-upsert step.

\`\`\`python
# Demonstrated (Python 3.13)
import sqlite3

batch = [(1, "paid", "2026-12-01T09:00"), (2, "paid", "2026-12-01T09:05"),
         (1, "refunded", "2026-12-01T10:30")]  # order 1 changed later in the day

def latest_per_key(rows):
    best = {}
    for order_id, status, updated in rows:
        if order_id not in best or updated > best[order_id][2]:
            best[order_id] = (order_id, status, updated)
    return [best[k] for k in sorted(best)]

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE append_only (order_id INT, status TEXT, updated TEXT)")
db.execute("CREATE TABLE orders (order_id INT PRIMARY KEY, status TEXT, updated TEXT)")
UPSERT = """INSERT INTO orders VALUES (?, ?, ?)
            ON CONFLICT(order_id) DO UPDATE SET status = excluded.status, updated = excluded.updated
            WHERE excluded.updated > orders.updated"""
for run in (1, 2):  # the same batch delivered twice
    db.executemany("INSERT INTO append_only VALUES (?, ?, ?)", batch)
    db.executemany(UPSERT, latest_per_key(batch))
    n_app = db.execute("SELECT COUNT(*) FROM append_only").fetchone()[0]
    n_up = db.execute("SELECT COUNT(*) FROM orders").fetchone()[0]
    print(f"after run {run}: append_only={n_app} rows, orders={n_up} rows")
print(db.execute("SELECT * FROM orders ORDER BY order_id").fetchall())
\`\`\`

\`\`\`text
after run 1: append_only=3 rows, orders=2 rows
after run 2: append_only=6 rows, orders=2 rows
[(1, 'refunded', '2026-12-01T10:30'), (2, 'paid', '2026-12-01T09:05')]
\`\`\`

The append-only table doubled on the second delivery. The upserted table has exactly one row per order, holding the latest status, after one run or two.

Two details carry the correctness:

- **Deduplicate within the batch first.** The batch holds two versions of order 1. With an unguarded upsert, the last row written would win, whatever its time. The guard below fixes that, but deduplicating first is still worthwhile. PostgreSQL raises an error if one \`INSERT ... ON CONFLICT DO UPDATE\` statement would update the same row twice, and this step is where a tie-breaker for equal timestamps belongs. The demonstration leaves the tie-breaker out; you add one, \`seq\`, in the exercise.
- **Never let an older version overwrite a newer one.** The \`WHERE excluded.updated > orders.updated\` clause means a replayed old batch cannot roll order 1 back from \`refunded\` to \`paid\`. Without it, reprocessing last week's file would silently undo this week's changes.

ISO 8601 timestamps in the same format and time zone compare correctly as strings, which is why \`>\` works here. Mixing formats or zones breaks that; the next lesson deals with time zones.

## The other idempotent pattern: replace a partition

When a whole period is recomputed (for example, all of 1 December), you can delete that partition and insert the new result in one transaction. Rerunning replaces it again with the same rows. This is simpler than row-level upserts for aggregates and is the pattern used in module 3 for incremental processing.

## Limits

Deduplication is only as good as the key. If a source reuses order numbers after a system migration, or two systems number orders independently, a key that looks unique is not. Check uniqueness with a data test (module 4) rather than trusting a column's name.`,
          keyTerms: [
            { term: "Business key", definition: "Fields that identify the same real-world entity across systems and loads." },
            { term: "Upsert", definition: "Insert a row if its key is new, otherwise update the existing row." },
            { term: "Tie-breaker", definition: "A stable secondary field used when two versions have the same timestamp." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Deduplicate and upsert idempotently",
            prompt: `A "table" is a dictionary from \`order_id\` to a row dictionary. Each row has \`order_id\`, \`status\`, \`updated\` (an ISO timestamp string) and \`seq\` (an integer sequence number from the source).

Write two functions:

1. \`latest(rows)\`: return one row per \`order_id\`, keeping the row with the greatest \`(updated, seq)\` pair. Return the rows **sorted by \`order_id\`**.
2. \`upsert(table, rows)\`: deduplicate \`rows\` with \`latest\`, then write each row into \`table\` **only if** its key is new or its \`(updated, seq)\` is greater than the stored row's. Return \`table\`.

Running \`upsert\` twice with the same rows must leave the table identical, and an older row must never overwrite a newer one.`,
            starter: `def latest(rows):
    return rows

def upsert(table, rows):
    for r in rows:
        table[r["order_id"]] = r
    return table
`,
            solution: `def latest(rows):
    best = {}
    for r in rows:
        k = r["order_id"]
        if k not in best or (r["updated"], r["seq"]) > (best[k]["updated"], best[k]["seq"]):
            best[k] = r
    return [best[k] for k in sorted(best)]

def upsert(table, rows):
    for r in latest(rows):
        old = table.get(r["order_id"])
        if old is None or (r["updated"], r["seq"]) > (old["updated"], old["seq"]):
            table[r["order_id"]] = r
    return table
`,
            tests: [
              { name: "latest keeps the newest version per key", check: `[r["status"] for r in latest([{"order_id": 1, "status": "paid", "updated": "2026-12-01T09:00", "seq": 1}, {"order_id": 1, "status": "refunded", "updated": "2026-12-01T10:00", "seq": 2}])] == ["refunded"]` },
              { name: "ties on time are broken by seq", check: `latest([{"order_id": 1, "status": "b", "updated": "T", "seq": 7}, {"order_id": 1, "status": "a", "updated": "T", "seq": 3}])[0]["status"] == "b"` },
              { name: "latest is sorted by key", check: `[r["order_id"] for r in latest([{"order_id": 5, "status": "x", "updated": "T", "seq": 1}, {"order_id": 2, "status": "y", "updated": "T", "seq": 1}])] == [2, 5]` },
              { name: "upsert is idempotent", check: `(lambda rows: upsert(upsert({}, rows), rows) == upsert({}, rows))([{"order_id": 1, "status": "paid", "updated": "2026-12-01T09:00", "seq": 1}, {"order_id": 2, "status": "paid", "updated": "2026-12-01T09:05", "seq": 2}])` },
              { name: "an older row never overwrites a newer one", check: `upsert({1: {"order_id": 1, "status": "refunded", "updated": "2026-12-02T08:00", "seq": 9}}, [{"order_id": 1, "status": "paid", "updated": "2026-12-01T09:00", "seq": 1}])[1]["status"] == "refunded"` },
            ],
            hints: ["Python compares tuples element by element, so `(updated, seq)` handles the tie-breaker for you.", "In `upsert`, look up the stored row with `table.get(key)` before writing."],
          },
          check: [
            {
              type: "single",
              prompt: "A pipeline keeps 'the last record received' for each order id. Why can two reruns of the same day produce different results?",
              options: [
                "Arrival order can differ between runs",
                "Order ids are not unique from one day to the next",
                "Upserts take longer to run than plain inserts",
                "ISO timestamp strings cannot be compared reliably",
              ],
              answer: 0,
              feedback: [
                "Correct. Retries and file listing order change which record arrives last. Choose by a source timestamp and a stable tie-breaker.",
                "Uniqueness across days is a different issue; within one rerun the ids are the same.",
                "Speed does not change which record wins.",
                "ISO timestamps in one format and zone compare correctly, even as strings.",
              ],
              explain: "Arrival order is outside state. Deterministic deduplication uses data in the record itself.",
            },
            {
              type: "fill",
              prompt: "An operation that inserts a row when its key is new and updates the existing row otherwise is called an ____.",
              accept: ["upsert", "upsert operation", "merge"],
              explain: "An upsert (also written as MERGE or INSERT ... ON CONFLICT) is the standard tool for idempotent keyed loads.",
            },
          ],
          takeaways: [
            "Deduplicate by business key, keeping the latest version by source timestamp with a stable tie-breaker.",
            "Upserts make keyed loads idempotent; guard them so old data never overwrites newer data.",
            "Check that a key really is unique instead of trusting its name.",
          ],
        },
        {
          id: "time-zones-late-data-watermarks",
          title: "Time zones, late data and watermarks",
          objectives: [
            "Convert local timestamps to UTC and recognise ambiguous and non-existent local times",
            "Explain event time, processing time and why events arrive late",
            "Use a watermark with a chosen delay to decide when a period is final",
          ],
          body: `Almost every pipeline groups events by time: orders per day, sessions per hour. Time looks simple and is a reliable source of bugs, for two separate reasons: clocks disagree about what time it is, and events do not arrive in the order they happened.

## Store UTC, convert at the edges

A timestamp without a time zone, such as \`2026-10-25 01:30\`, is ambiguous. Different sources write local time, UTC or something in between. The robust rule is: **convert every timestamp to UTC as soon as you parse it, store UTC, and convert to a local zone only for display or for business definitions such as "a UK trading day".**

Daylight saving time makes local time worse than ambiguous. In the UK, clocks jump from 01:00 to 02:00 on the last Sunday of March, so 01:30 that day **never happens**. On the last Sunday of October they fall back from 02:00 to 01:00, so 01:30 happens **twice**. Python's \`zoneinfo\` uses the \`fold\` attribute to choose between the two readings:

\`\`\`python
# Demonstrated (Python 3.13)
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

london = ZoneInfo("Europe/London")
for text in ["2026-03-29 01:30", "2026-10-25 01:30"]:
    naive = datetime.fromisoformat(text)
    for fold in (0, 1):
        local = naive.replace(tzinfo=london, fold=fold)
        back = local.astimezone(timezone.utc).astimezone(london).replace(tzinfo=None)
        status = "ok" if back == naive else "does not exist"
        print(text, f"fold={fold}", "->", local.astimezone(timezone.utc).strftime("%H:%M UTC"), status)

# Watermark: everything up to (latest event time - watermark delay) is final.
delay = timedelta(minutes=10)
arrivals = ["12:00", "12:07", "12:21", "12:04", "12:30", "12:15"]
watermark = None
for t in arrivals:
    ts = datetime.fromisoformat(f"2026-12-01T{t}")
    late = watermark is not None and ts <= watermark
    candidate = ts - delay
    watermark = candidate if watermark is None else max(watermark, candidate)
    print(t, "LATE" if late else "on time", "| watermark now", watermark.strftime("%H:%M"))
\`\`\`

\`\`\`text
2026-03-29 01:30 fold=0 -> 01:30 UTC does not exist
2026-03-29 01:30 fold=1 -> 00:30 UTC does not exist
2026-10-25 01:30 fold=0 -> 00:30 UTC ok
2026-10-25 01:30 fold=1 -> 01:30 UTC ok
12:00 on time | watermark now 11:50
12:07 on time | watermark now 11:57
12:21 on time | watermark now 12:11
12:04 LATE | watermark now 12:11
12:30 on time | watermark now 12:20
12:15 LATE | watermark now 12:20
\`\`\`

The first four lines show both problems. In March, 01:30 local converts to *something* in UTC, but converting back does not give 01:30, which tells you the input was impossible. In October, 01:30 is valid twice, an hour apart, and nothing in the text says which one was meant. This is why sources should send UTC or an explicit offset (\`2026-10-25T01:30:00+01:00\`). If a source sends local times with no offset, record that as a known limitation of its data, and flag readings in the transition hours.

## Event time and processing time

**Event time** is when something happened (the customer clicked "buy"). **Processing time** is when your pipeline saw it. They differ because phones go offline, queues back up, and batch exports run hours later. Reports should almost always be grouped by event time: a sale made at 23:58 belongs to that day even if it reached you at 00:20.

That creates a problem. If you publish "sales for 1 December" at 00:05 on 2 December, some of the day's events have not arrived yet. If you wait forever, you never publish.

## Watermarks

A **watermark** is the pipeline's statement that it has probably seen all events up to a given event time. A simple version is "the latest event time seen, minus a **watermark delay**". The second half of the demonstration uses a delay of ten minutes. After the 12:21 event arrives, the watermark moves to 12:11: the pipeline now treats everything up to 12:11 as complete. When an event stamped 12:04 turns up afterwards, it is **late**.

Late does not mean wrong. You have three honest options:

1. **Drop it** and count how many you dropped. Acceptable for approximate metrics, never for money.
2. **Update the closed period** (reprocess that day's partition) and mark the published figure as revised.
3. **Route it to a correction** that is applied in the next batch.

The misconception is that a larger watermark delay is always safer. It holds back every result, and there will always be some event later still. Choose the delay from measured arrival times (for example, the delay that 99.9% of events beat) and handle the remainder explicitly.

Some texts, including one of this course's review questions, loosely call this delay "allowed lateness". In Apache Flink and Apache Beam, **allowed lateness** is a separate setting: how long after the watermark passes the end of a window late events may still update its result. It does not hold back the first result.

## Batch pipelines have the same problem

Batch jobs face late data too: yesterday's file may be missing a few records that appear in today's file. The fix is the same idea in batch form, and module 3 builds it: reprocess a small window of recent partitions on each run, so late records land in the correct day.`,
          keyTerms: [
            { term: "UTC", definition: "Coordinated Universal Time, a single reference clock with no daylight saving changes." },
            { term: "Event time", definition: "When an event actually happened, as recorded by its source." },
            { term: "Processing time", definition: "When the pipeline received or processed an event." },
            { term: "Watermark delay", definition: "How far the watermark trails the latest event time seen, so that slightly late records still count as on time." },
            { term: "Allowed lateness", definition: "In Flink and Beam, how long after the watermark passes a window's end late events may still update its result." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Normalise to UTC and flag late events",
            prompt: `Events arrive as ISO strings **with offsets**, for example \`"2026-12-01T13:05:00+01:00"\`.

Write \`classify(arrivals, delay_minutes)\`, where \`delay_minutes\` is the watermark delay. It processes events in arrival order and returns a list of \`"on_time"\` or \`"late"\`, one per event.

- Convert each timestamp to UTC (\`datetime.fromisoformat(s).astimezone(timezone.utc)\`).
- The watermark starts as \`None\`. An event is **late** if the watermark is not \`None\` and the event's UTC time is **at or before** the watermark.
- After classifying each event, set the watermark to the greater of its current value and the event's UTC time minus \`delay_minutes\` minutes.`,
            starter: `from datetime import datetime, timedelta, timezone

def classify(arrivals, delay_minutes):
    return ["on_time" for _ in arrivals]
`,
            solution: `from datetime import datetime, timedelta, timezone

def classify(arrivals, delay_minutes):
    delay = timedelta(minutes=delay_minutes)
    watermark = None
    out = []
    for s in arrivals:
        t = datetime.fromisoformat(s).astimezone(timezone.utc)
        out.append("late" if watermark is not None and t <= watermark else "on_time")
        candidate = t - delay
        watermark = candidate if watermark is None else max(watermark, candidate)
    return out
`,
            tests: [
              { name: "in-order events are on time", check: `classify(["2026-12-01T12:00:00+00:00", "2026-12-01T12:05:00+00:00"], 10) == ["on_time", "on_time"]` },
              { name: "an event behind the watermark is late", check: `classify(["2026-12-01T12:30:00+00:00", "2026-12-01T12:05:00+00:00"], 10) == ["on_time", "late"]` },
              { name: "offsets are respected", check: `classify(["2026-12-01T12:30:00+00:00", "2026-12-01T13:25:00+01:00"], 10) == ["on_time", "on_time"]` },
              { name: "the watermark never moves backwards", check: `classify(["2026-12-01T12:30:00+00:00", "2026-12-01T12:00:00+00:00", "2026-12-01T12:19:00+00:00"], 10) == ["on_time", "late", "late"]` },
            ],
            hints: ["13:25 at +01:00 is 12:25 UTC.", "Use `max(watermark, candidate)` so an old event cannot pull the watermark back."],
          },
          check: [
            {
              type: "single",
              prompt: "A UK source sends `2026-10-25 01:30` with no offset. What can you conclude?",
              options: [
                "It is 01:30 UTC: the UK keeps to UTC",
                "It is one of two real instants an hour apart",
                "The timestamp cannot exist and must be rejected",
                "It is 00:30 UTC in every case",
              ],
              answer: 1,
              feedback: [
                "The UK uses UTC only in winter; on this date the clocks change, so the time is ambiguous.",
                "Correct. When clocks fall back, 01:30 local happens twice, at 00:30 UTC and 01:30 UTC.",
                "That describes the spring change, when local times between 01:00 and 02:00 are skipped.",
                "That is only the first of the two possible readings.",
              ],
              explain: "In the autumn change, local times in the repeated hour are ambiguous. Sources should send UTC or an explicit offset.",
            },
            {
              type: "scenario",
              prompt: "What is the main cost of raising allowed lateness from 10 minutes to 6 hours?",
              scenario: "A team keeps finding a handful of late events after each hourly report is published, so they propose increasing allowed lateness to 6 hours. They use the term for the watermark delay: the time subtracted from the latest event time to set the watermark.",
              options: [
                "Results wait about six hours and some events still arrive later",
                "Late events will now be counted twice in each of the hourly totals",
                "The watermark will start moving backwards whenever a late event arrives",
                "Event time will be replaced by processing time",
              ],
              answer: 0,
              feedback: [
                "Correct. The watermark trails by six hours, so results wait that long, and the tail of very late events does not disappear.",
                "The watermark delay decides when a period is final; it does not duplicate events.",
                "The watermark still only moves forward; it simply trails further behind.",
                "The watermark delay changes how long you wait, not which clock you group by.",
              ],
              explain: "Here the team says allowed lateness but means the watermark delay. The separate Flink and Beam setting called allowed lateness would not hold back the first result. A longer delay buys completeness at the cost of later results. Pick it from measured arrival delays and handle the remaining late events explicitly.",
            },
          ],
          takeaways: [
            "Convert to UTC on ingestion; local times can be ambiguous or impossible around clock changes.",
            "Group by event time, and use a watermark with a measured delay to decide when a period is final.",
            "Late events need an explicit policy: count and drop, revise the period, or apply a correction.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Your contract says `quantity` is a required integer of at least 1. A record arrives with `quantity` set to \"N/A\". Which outcome is correct?",
            options: [
              "Load it with a quantity of 0 and carry on with the batch",
              "Quarantine it, citing the unparseable quantity",
              "Drop it from the batch without recording anything about it",
              "Stop the entire pipeline immediately and page the on-call engineer",
            ],
            answer: 1,
            feedback: [
              "Inventing a zero contaminates totals and hides the problem.",
              "Correct. The record fails a blocking rule, so it is set aside with a machine-readable reason.",
              "Silently dropping loses a real order and the evidence that the source has a problem.",
              "One bad record does not justify stopping everything; batch thresholds handle systematic failures.",
            ],
            explain: "Blocking failures go to quarantine with reasons, so they can be fixed and replayed.",
          },
          {
            type: "multi",
            prompt: "Which of these are sensible warning (non-blocking) checks rather than blocking errors? Select all that apply.",
            options: [
              "Quantity above 100 on a single order line",
              "Order date of 31 November",
              "Daily order count 40% below last week's average for that weekday",
              "A country code missing from the reference list",
              "A product bought for the first time in a new region",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Correct. Large but possible: flag it, do not block a real sale.",
              "An impossible date is an error, not a warning.",
              "Correct. A drop in volume is worth an alert, but the records themselves are valid.",
              "An unknown code cannot be interpreted, so the record should be quarantined.",
              "Correct. Unusual is not invalid.",
            ],
            explain: "Warnings flag unusual but possible data; errors block data that cannot be correct as written.",
          },
          {
            type: "debug",
            prompt: "This function should keep the latest version of each order but sometimes keeps an older one. Click the faulty line.",
            language: "python",
            code: "def latest(rows):\n    best = {}\n    for r in rows:\n        k = r['order_id']\n        if k not in best or r['updated'] < best[k]['updated']:\n            best[k] = r\n    return [best[k] for k in sorted(best)]",
            answerLine: 5,
            fix: "        if k not in best or r['updated'] > best[k]['updated']:",
            explain: "Line 5 uses `<`, so it replaces the stored row with an older one. The comparison must keep the greater timestamp.",
          },
          {
            type: "scenario",
            prompt: "Which change stops replays from rolling orders back?",
            scenario: "An operator replays last week's raw file to fix a parsing bug. Afterwards, several orders that were refunded this week show as `paid` again. The load is an upsert keyed on `order_id`.",
            options: [
              "Switch the load to plain inserts",
              "Only update when the incoming row's version is newer than the stored one",
              "Delete the whole table before every replay and reload everything from scratch",
              "Sort the replay file by order id",
            ],
            answer: 1,
            feedback: [
              "Plain inserts would add duplicate rows, a worse problem.",
              "Correct. A version guard such as `WHERE excluded.updated > orders.updated` stops old data overwriting newer data.",
              "Wiping the table loses this week's changes unless every source is replayed in full, in order.",
              "Sorting by key does not change which version is newer.",
            ],
            explain: "An upsert is only idempotent and safe for replays if it compares versions before overwriting.",
          },
          {
            type: "fill",
            prompt: "The pipeline's estimate that all events up to a given event time have arrived is called the ____.",
            accept: ["watermark", "event-time watermark", "event time watermark"],
            explain: "A watermark, usually the latest event time minus a chosen delay, marks when a period can be treated as final.",
          },
          {
            type: "order",
            prompt: "Order these steps for loading a batch of order updates idempotently.",
            items: [
              "Parse timestamps and convert them to UTC",
              "Validate each record and quarantine failures",
              "Keep the latest version per order id within the batch",
              "Upsert, updating only when the incoming version is newer",
              "Record counts of received, quarantined and loaded rows",
            ],
            explain: "Times are normalised during parsing, invalid records are set aside, duplicates within the batch are resolved, the guarded upsert runs, and the run's counts are recorded for the quality report.",
          },
        ],
      },
    },
    {
      id: "modelling-for-analytics-and-ml",
      title: "Modelling for analytics and ML",
      summary: "Shape clean data into facts and dimensions, keep history with slowly changing dimensions, process incrementally by partition, and build feature tables that do not leak the future.",
      lessons: [
        {
          id: "facts-dimensions-star-schemas",
          title: "Facts, dimensions and star schemas",
          objectives: [
            "Declare the grain of a fact table and check that it holds",
            "Split a flat extract into a fact table and dimension tables",
            "Explain why a star schema suits analytical queries better than one wide table",
          ],
          body: `In [Databases and SQL](#/course/databases-sql) you designed normalised schemas for applications: every fact stored once, so updates cannot create contradictions. Analytical tables have a different job. They are written in batches and read constantly, by people asking "how much, by what, over when?". **Dimensional modelling** organises data for exactly those questions.

## Facts and dimensions

A **fact table** records measurable events: order lines, payments, page views. Each row holds **measures** (numbers you add up, such as quantity and revenue) and **keys** to dimensions.

A **dimension table** describes the things involved in events: customers, products, dates, stores. Its columns are the words people group and filter by: country, category, segment, month.

Put a fact table in the middle with dimensions around it and you get a **star schema**. Almost every analytical question becomes the same shape of query: join the fact to the dimensions you need, filter, group, sum.

## Grain comes first

The most important design decision is the **grain**: what exactly one row of the fact table represents. "One row per order line" and "one row per order" are different tables with different correct answers. Declare the grain in one sentence before writing any code, and test it: the columns that define the grain must be unique together.

A common misconception is that you can mix grains for convenience, for example by putting an order-level delivery charge on every order line. Sum the delivery charge by category and you count it once per line, inflating it. If a measure belongs to a different grain, it belongs in a different fact table.

## A worked split

The flat extract below repeats customer and product attributes on every line. The code splits it into one fact and two dimensions, checks the grain, and confirms that a report built from the star matches the flat data.

\`\`\`python
# Demonstrated (Python 3.13, pandas 3.1)
import pandas as pd

flat = pd.DataFrame({
    "order_id": [1, 1, 2, 3],
    "line": [1, 2, 1, 1],
    "order_date": ["2026-12-01", "2026-12-01", "2026-12-01", "2026-12-02"],
    "customer_id": ["c1", "c1", "c2", "c1"],
    "customer_country": ["GB", "GB", "FR", "GB"],
    "sku": ["NB-1", "PEN-4", "NB-1", "LAMP-5"],
    "category": ["Notebooks", "Pens", "Notebooks", "Desk"],
    "quantity": [2, 1, 3, 1],
    "unit_price_pence": [1250, 4200, 1250, 3500],
})
dim_customer = flat[["customer_id", "customer_country"]].drop_duplicates().sort_values("customer_id")
dim_product = flat[["sku", "category"]].drop_duplicates().sort_values("sku")
fact_order_line = flat[["order_id", "line", "order_date", "customer_id", "sku", "quantity", "unit_price_pence"]].copy()
fact_order_line["revenue_pence"] = fact_order_line["quantity"] * fact_order_line["unit_price_pence"]

print("grain unique:", not fact_order_line.duplicated(["order_id", "line"]).any())
print("rows: fact", len(fact_order_line), "| customers", len(dim_customer), "| products", len(dim_product))
report = (fact_order_line.merge(dim_product, on="sku", how="left")
          .groupby("category")["revenue_pence"].sum())
print(report.to_dict())
print("total matches flat:", report.sum() == (flat["quantity"] * flat["unit_price_pence"]).sum())
\`\`\`

\`\`\`text
grain unique: True
rows: fact 4 | customers 2 | products 3
{'Desk': 3500, 'Notebooks': 6250, 'Pens': 4200}
total matches flat: True
\`\`\`

Three habits are visible here:

- **The fact stores the price paid**, \`unit_price_pence\`, not a key to look up today's price. Prices change; an order line's revenue must not change with them. The \`shop\` dataset you used in the SQL course stores only the current product price, which is fine for an application but would make historical revenue drift in a warehouse.
- **Dimensions are deduplicated by their key.** If the extract had shown customer c1 in two countries, \`drop_duplicates\` would keep both rows and the join would double c1's facts. That situation is real (people move) and is the subject of the next lesson.
- **Reconcile after modelling.** The final line checks that the total survives the reshaping. A reconciliation like this is cheap and catches fan-out joins, dropped rows and mixed grains.

## Why not one wide table?

A wide table with every attribute on every row is easy to query and is sometimes the right final output for a dashboard. As the *core* model it causes problems: customer attributes are copied onto every order line, so correcting a customer's country means rewriting history across millions of rows, and every new attribute widens the biggest table. A star keeps the fact table narrow and the descriptive data in one place per entity, and wide tables can still be built from it on demand.

## Date dimensions

Most stars include a **date dimension**: one row per calendar day with columns such as weekday, month, financial quarter and public-holiday flag. It turns "sales on bank holidays by financial quarter" into a simple join instead of date arithmetic repeated in every query.`,
          keyTerms: [
            { term: "Measure", definition: "A numeric column in a fact table that is meaningful to add up, such as quantity or revenue." },
            { term: "Grain", definition: "The precise meaning of one fact row, for example one line of one order." },
            { term: "Star schema", definition: "A fact table joined by keys to surrounding dimension tables." },
            { term: "Reconciliation", definition: "Checking that totals agree before and after a transformation." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Split a flat extract into a star",
            prompt: `Each flat row has \`order_id\`, \`line\`, \`customer_id\`, \`country\`, \`sku\`, \`category\`, \`quantity\` and \`unit_price_pence\`.

Write \`split_star(flat)\` returning \`(dim_customer, dim_product, facts)\`:

- \`dim_customer\`: a dictionary \`{customer_id: country}\`
- \`dim_product\`: a dictionary \`{sku: category}\`
- \`facts\`: a list of dictionaries with exactly the keys \`order_id\`, \`line\`, \`customer_id\`, \`sku\`, \`quantity\` and \`revenue_pence\` (quantity times unit price), sorted by \`(order_id, line)\`

If two rows share the same \`(order_id, line)\`, the grain is broken: raise \`ValueError\`.`,
            starter: `def split_star(flat):
    return {}, {}, flat
`,
            solution: `def split_star(flat):
    dim_customer, dim_product, facts, seen = {}, {}, [], set()
    for r in flat:
        grain = (r["order_id"], r["line"])
        if grain in seen:
            raise ValueError(f"duplicate grain {grain}")
        seen.add(grain)
        dim_customer[r["customer_id"]] = r["country"]
        dim_product[r["sku"]] = r["category"]
        facts.append({
            "order_id": r["order_id"], "line": r["line"],
            "customer_id": r["customer_id"], "sku": r["sku"],
            "quantity": r["quantity"],
            "revenue_pence": r["quantity"] * r["unit_price_pence"],
        })
    facts.sort(key=lambda f: (f["order_id"], f["line"]))
    return dim_customer, dim_product, facts
`,
            tests: [
              { name: "builds both dimensions", check: `split_star([{"order_id": 1, "line": 1, "customer_id": "c1", "country": "GB", "sku": "NB", "category": "Notebooks", "quantity": 2, "unit_price_pence": 100}])[:2] == ({"c1": "GB"}, {"NB": "Notebooks"})` },
              { name: "fact rows carry revenue and only the fact columns", check: `split_star([{"order_id": 1, "line": 1, "customer_id": "c1", "country": "GB", "sku": "NB", "category": "Notebooks", "quantity": 2, "unit_price_pence": 125}])[2] == [{"order_id": 1, "line": 1, "customer_id": "c1", "sku": "NB", "quantity": 2, "revenue_pence": 250}]` },
              { name: "facts are sorted by grain", check: `[(f["order_id"], f["line"]) for f in split_star([{"order_id": 2, "line": 1, "customer_id": "c1", "country": "GB", "sku": "A", "category": "X", "quantity": 1, "unit_price_pence": 1}, {"order_id": 1, "line": 2, "customer_id": "c1", "country": "GB", "sku": "B", "category": "Y", "quantity": 1, "unit_price_pence": 1}])[2]] == [(1, 2), (2, 1)]` },
              { name: "duplicate grain raises ValueError", check: `exec("try:\\n    split_star([dict(order_id=1, line=1, customer_id='c', country='GB', sku='A', category='X', quantity=1, unit_price_pence=1)] * 2)\\n    _raised = False\\nexcept ValueError:\\n    _raised = True") or _raised` },
            ],
            hints: ["Keep a set of `(order_id, line)` pairs you have already seen.", "Sort with `key=lambda f: (f[\"order_id\"], f[\"line\"])`."],
          },
          check: [
            {
              type: "scenario",
              prompt: "Why is the delivery revenue by category too high?",
              scenario: "A fact table at order-line grain also carries the order's delivery charge on every line. An analyst sums `delivery_pence` by product category.",
              options: [
                "Each line repeats the order's charge, counting it once per line",
                "Categories are missing from some rows of the product dimension table",
                "The fact table should store the delivery charge as a float value",
                "Delivery charges belong in the customer dimension",
              ],
              answer: 0,
              feedback: [
                "Correct. A measure at order grain stored on line-grain rows is counted once per line. Put it in an order-grain fact table.",
                "Missing categories would drop or blank rows, not inflate the total.",
                "The storage type does not change how many times the charge is counted.",
                "A delivery charge is a measure of an order, not a description of a customer.",
              ],
              explain: "Every measure must match the fact table's grain, or sums double-count.",
            },
          ],
          takeaways: [
            "Declare the fact table's grain first and test that its key columns are unique.",
            "Store the values true at the time of the event, such as the price paid, in the fact.",
            "Reconcile totals before and after modelling to catch fan-out joins and dropped rows.",
          ],
        },
        {
          id: "slowly-changing-dimensions",
          title: "Slowly changing dimensions",
          objectives: [
            "Compare type 1 and type 2 handling of changing dimension attributes",
            "Apply a type 2 change that closes the old version and opens a new one",
            "Look up the version of a dimension that was valid on a given date",
          ],
          body: `Dimension attributes change. Customers move country, products change category, sales staff change region. How you record the change decides what your historical reports say, and there is no neutral choice.

## Type 1: overwrite

A **type 1** change overwrites the attribute. The customer table always shows the current value. It is simple, and right for corrections: if a country was mistyped, history *should* show the fixed value.

But overwriting rewrites the past. Suppose customer c1 was on the "standard" plan until 15 June and "premium" afterwards. After a type 1 update, every order c1 ever placed appears under "premium". A report of "revenue by segment for March" changes after the fact, and nobody can reproduce last quarter's published figure.

## Type 2: keep history with versions

A **type 2** dimension adds a new row for each version of an entity. Each row has:

- a **surrogate key** (\`sk\`) unique to that version, separate from the business key \`customer_id\`;
- \`valid_from\` and \`valid_to\` dates that bound the version (\`valid_to\` is exclusive, and the current version gets a far-future date);
- a \`current\` flag for convenience.

\`\`\`python
# Demonstrated (Python 3.13)
HIGH = "9999-12-31"
dim = [{"sk": 1, "customer_id": "c1", "segment": "standard", "valid_from": "2026-01-01", "valid_to": HIGH, "current": True}]

def scd2_update(dim, customer_id, segment, as_of):
    cur = next(r for r in dim if r["customer_id"] == customer_id and r["current"])
    if cur["segment"] == segment:
        return dim  # no change, no new version: repeating the latest change is safe
    cur["valid_to"], cur["current"] = as_of, False
    dim.append({"sk": max(r["sk"] for r in dim) + 1, "customer_id": customer_id,
                "segment": segment, "valid_from": as_of, "valid_to": HIGH, "current": True})
    return dim

scd2_update(dim, "c1", "premium", "2026-06-15")
scd2_update(dim, "c1", "premium", "2026-06-15")  # rerun: nothing changes
for r in dim:
    print(r)

def segment_on(dim, customer_id, day):
    return next(r["segment"] for r in dim if r["customer_id"] == customer_id
                and r["valid_from"] <= day < r["valid_to"])

print("order on 2026-03-02 ->", segment_on(dim, "c1", "2026-03-02"))
print("order on 2026-09-09 ->", segment_on(dim, "c1", "2026-09-09"))
\`\`\`

\`\`\`text
{'sk': 1, 'customer_id': 'c1', 'segment': 'standard', 'valid_from': '2026-01-01', 'valid_to': '2026-06-15', 'current': False}
{'sk': 2, 'customer_id': 'c1', 'segment': 'premium', 'valid_from': '2026-06-15', 'valid_to': '9999-12-31', 'current': True}
order on 2026-03-02 -> standard
order on 2026-09-09 -> premium
\`\`\`

The update closes version 1 on 15 June and opens version 2 the same day. Because \`valid_to\` is exclusive, every date from the first \`valid_from\` onwards falls into exactly one version: no gaps, no overlaps. Facts dated earlier match nothing, so check for them. The second call with the same change does nothing, so repeating the latest change is safe; without that check, each rerun would add another "premium" version.

This simple version assumes changes arrive in date order. Replaying an older change after a newer one would create overlapping versions. For backfills, rebuild the customer's versions from the full, sorted change history instead of applying changes one at a time.

## Joining facts to the right version

There are two ways to connect facts to a type 2 dimension:

1. **Store the surrogate key in the fact** when it is loaded. An order placed in March gets \`sk = 1\` and keeps it forever. Reports by segment then show history as it was.
2. **Join on the business key and date**: \`fact.customer_id = dim.customer_id AND dim.valid_from <= fact.order_date AND fact.order_date < dim.valid_to\`. This is what \`segment_on\` does. Write the two date tests separately in SQL. Python reads \`a <= b < c\` as a range, but SQL does not: SQLite runs it without an error and here it would match every version.

Both give the March order "standard" and the September order "premium". The common bug is joining on \`customer_id\` alone: with two versions in the dimension, every fact row for c1 matches twice and revenue doubles. That is the fan-out the previous lesson's reconciliation check exists to catch.

## Choosing per attribute

The choice is made per column, not per table. A typical customer dimension treats name spelling corrections as type 1 and segment or country as type 2. Ask: "if this changes, should last year's report change?" If yes, overwrite. If no, version it.

## Limitations and privacy

Type 2 dimensions grow with every change and keep old values indefinitely, including old addresses and names. That is history you may not be allowed to keep. Retention rules and erasure requests (module 1) apply to every version row, and an erasure must remove or anonymise all versions of a person, not just the current one. Also be honest about what a type 2 table can know: it records when *your pipeline saw* a change, which may be days after it happened in the real world.`,
          keyTerms: [
            { term: "Type 1 change", definition: "Overwriting a dimension attribute, which rewrites history." },
            { term: "Type 2 change", definition: "Closing the current dimension row and adding a new version with its own validity dates." },
            { term: "Surrogate key", definition: "A warehouse-assigned key identifying one version of a dimension row." },
            { term: "Validity interval", definition: "The valid_from (inclusive) to valid_to (exclusive) dates during which a version applies." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Apply a type 2 change",
            prompt: `A dimension is a list of dictionaries with keys \`sk\`, \`customer_id\`, \`segment\`, \`valid_from\`, \`valid_to\` and \`current\`. Dates are ISO strings; the open end date is \`"9999-12-31"\`.

Write \`apply_change(dim, customer_id, segment, as_of)\` that updates \`dim\` in place and returns it. Assume each customer's changes arrive in date order.

1. If the customer has **no** rows yet, append a new current row with \`sk\` one higher than the largest existing \`sk\` (or 1 if \`dim\` is empty), \`valid_from = as_of\`, \`valid_to = "9999-12-31"\`.
2. If the current row already has this segment, change nothing.
3. Otherwise close the current row (\`valid_to = as_of\`, \`current = False\`) and append a new current version as in rule 1.`,
            starter: `HIGH = "9999-12-31"

def apply_change(dim, customer_id, segment, as_of):
    for r in dim:
        if r["customer_id"] == customer_id:
            r["segment"] = segment
    return dim
`,
            solution: `HIGH = "9999-12-31"

def apply_change(dim, customer_id, segment, as_of):
    current = [r for r in dim if r["customer_id"] == customer_id and r["current"]]
    if current:
        cur = current[0]
        if cur["segment"] == segment:
            return dim
        cur["valid_to"] = as_of
        cur["current"] = False
    next_sk = max((r["sk"] for r in dim), default=0) + 1
    dim.append({"sk": next_sk, "customer_id": customer_id, "segment": segment,
                "valid_from": as_of, "valid_to": HIGH, "current": True})
    return dim
`,
            tests: [
              { name: "first version of a new customer", check: `apply_change([], "c9", "standard", "2026-01-01") == [{"sk": 1, "customer_id": "c9", "segment": "standard", "valid_from": "2026-01-01", "valid_to": "9999-12-31", "current": True}]` },
              { name: "a change closes the old version", check: `apply_change([{"sk": 1, "customer_id": "c1", "segment": "standard", "valid_from": "2026-01-01", "valid_to": "9999-12-31", "current": True}], "c1", "premium", "2026-06-15")[0]["valid_to"] == "2026-06-15"` },
              { name: "a change opens a new current version", check: `apply_change([{"sk": 1, "customer_id": "c1", "segment": "standard", "valid_from": "2026-01-01", "valid_to": "9999-12-31", "current": True}], "c1", "premium", "2026-06-15")[1] == {"sk": 2, "customer_id": "c1", "segment": "premium", "valid_from": "2026-06-15", "valid_to": "9999-12-31", "current": True}` },
              { name: "repeating the same change adds nothing", check: `len(apply_change(apply_change([{"sk": 1, "customer_id": "c1", "segment": "standard", "valid_from": "2026-01-01", "valid_to": "9999-12-31", "current": True}], "c1", "premium", "2026-06-15"), "c1", "premium", "2026-06-15")) == 2` },
              { name: "exactly one current row per customer", check: `sum(r["current"] for r in apply_change(apply_change([], "c1", "a", "2026-01-01"), "c1", "b", "2026-02-01") if r["customer_id"] == "c1") == 1` },
            ],
            hints: ["Find the current row first; if there is none, skip straight to appending.", "`max((r[\"sk\"] for r in dim), default=0)` handles an empty dimension."],
          },
          check: [
            {
              type: "single",
              prompt: "After a customer's segment changes and is stored as a type 2 version, revenue by segment for that customer doubles. What is the most likely bug?",
              options: [
                "Facts are joined to the dimension on customer_id alone",
                "valid_to was set to an exclusive date instead of an inclusive one",
                "The surrogate key is stored as an integer rather than as a string",
                "The current flag is stored as a boolean",
              ],
              answer: 0,
              feedback: [
                "Correct. With two versions, each fact matches both rows. Join on the surrogate key, or on customer_id plus the validity interval.",
                "An exclusive end date is the standard design; it prevents overlaps rather than causing them.",
                "Integer surrogate keys are normal and do not cause fan-out.",
                "The flag's type does not affect how many rows a join matches.",
              ],
              explain: "A type 2 dimension has several rows per business key, so joins must pick one version per fact.",
            },
            {
              type: "multi",
              prompt: "Which attributes would you usually treat as type 2 (keep history)? Select all that apply.",
              options: [
                "A customer's pricing segment, used in revenue reports",
                "A typo fix in a product's display name",
                "The sales region a salesperson is assigned to",
                "A product's category, used in historical category reports",
                "Correcting a customer's mistyped email domain",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Correct. Past revenue should stay under the segment the customer was in at the time.",
                "A typo fix is a correction; history should show the fixed name, so overwrite (type 1).",
                "Correct. Sales credited last year should stay with last year's region.",
                "Correct. Category reports for past periods should not move when a product is reclassified.",
                "A correction of a wrong value is type 1; there is no meaningful history to keep.",
              ],
              explain: "Ask whether last year's report should change when the attribute changes. If not, keep history with type 2.",
            },
          ],
          takeaways: [
            "Type 1 overwrites and rewrites history; type 2 versions rows with validity intervals.",
            "Join facts to the version valid at the event date, or store the surrogate key in the fact.",
            "Version rows keep old personal data too, so retention and erasure must cover them.",
          ],
        },
        {
          id: "incremental-processing-partitions",
          title: "Incremental processing and partitioning",
          objectives: [
            "Explain partitioning by date and why partitions make reruns cheap and safe",
            "Process only new data using a high-water mark and a reprocessing window",
            "Verify that incremental results match a full recompute",
          ],
          body: `A pipeline that recomputes every table from all history on every run is simple and correct. It is also slow and expensive once history grows to years. **Incremental processing** handles only what changed. Done carelessly, it is the most common source of silently wrong warehouse numbers; done carefully, it gives the same answer as a full rebuild at a fraction of the cost.

## Partitions

A **partitioned** table is split into slices, usually by event date: one partition per day. Partitions give you a unit of work that is small, independent and replaceable. To fix 3 December, you rebuild the 3 December partition and nothing else. Queries filtered by date read only the partitions they need, much as columnar formats read only the columns they need.

The idempotent pattern from module 2 applies directly: **delete a partition and write its new contents in one transaction**. Rerunning gives the same partition again.

## High-water marks

To know what is new, the pipeline stores a **high-water mark**: the largest value of some ordering column (an ingestion timestamp, an increasing id) that it has already processed. Each run reads rows beyond the mark, processes them, and moves the mark forward *only after* the load commits. Moving the mark first and then crashing skips data forever.

The misconception is that "new rows" and "new partitions" are the same thing. Late data (module 2) means a row that arrives today can belong to yesterday's partition. An incremental job that only ever writes today's partition leaves yesterday's total permanently short.

## Rebuild the partitions that were touched

The robust pattern is: find the new rows, work out which partitions they belong to by event date, and rebuild each of those partitions from all of its data. The demonstration simulates three daily batches, where the second and third each carry a late record for an earlier day.

\`\`\`python
# Demonstrated (Python 3.13)
from collections import defaultdict

def daily_totals(events):
    out = defaultdict(int)
    for e in events:
        out[e["day"]] += e["pence"]
    return dict(out)

landed = [  # (batch it arrived in, event)
    (1, {"day": "12-01", "pence": 500}), (1, {"day": "12-01", "pence": 250}),
    (2, {"day": "12-02", "pence": 900}), (2, {"day": "12-01", "pence": 100}),  # late for 12-01
    (3, {"day": "12-03", "pence": 400}), (3, {"day": "12-02", "pence": 50}),   # late for 12-02
]
table = {}          # partition -> total
seen = []
for batch in (1, 2, 3):
    new = [e for b, e in landed if b == batch]
    seen += new
    touched = sorted({e["day"] for e in new})  # only partitions with new data
    for day in touched:  # replace each touched partition from all data for that day
        table[day] = sum(e["pence"] for e in seen if e["day"] == day)
    print(f"batch {batch}: rebuilt {touched} -> {dict(sorted(table.items()))}")

print("matches full recompute:", table == daily_totals(e for _, e in landed))
\`\`\`

\`\`\`text
batch 1: rebuilt ['12-01'] -> {'12-01': 750}
batch 2: rebuilt ['12-01', '12-02'] -> {'12-01': 850, '12-02': 900}
batch 3: rebuilt ['12-02', '12-03'] -> {'12-01': 850, '12-02': 950, '12-03': 400}
matches full recompute: True
\`\`\`

Batch 2 rebuilt 1 December as well as 2 December, because a late record arrived for it. The final check compares the incremental result with a full recompute over all data. Make that comparison a regular test (for example weekly, or on a sample of partitions): it is the only way to know your incremental logic has not drifted.

Two simpler alternatives are common:

- **Fixed lookback window**: always rebuild the last *N* days (say, 3). Easy, and correct as long as nothing arrives more than *N* days late. Measure lateness to choose *N*, and count records that arrive later still.
- **Append-only facts**: if events are immutable and never arrive late, appending new partitions is enough. Few real sources qualify, so verify before relying on it.

## Backfills

A **backfill** reprocesses historical partitions, for example after fixing a bug or adding a column. With partitioned, idempotent jobs, a backfill is just "run the job for each date in a range". Run backfills in bounded chunks, check reconciliation counts after each chunk, and remember that downstream tables built from the backfilled partitions must be rebuilt too. Module 4 returns to this with orchestration.

## Limitations

Incremental logic depends on the ordering column being trustworthy. If a source's \`updated_at\` is set by a client device clock, or is not updated on every change, rows will be missed. When in doubt, combine a high-water mark with a periodic full reconciliation.`,
          keyTerms: [
            { term: "Incremental processing", definition: "Processing only new or changed data instead of all history on each run." },
            { term: "High-water mark", definition: "The largest ordering value already processed, stored so the next run starts after it." },
            { term: "Lookback window", definition: "A fixed number of recent partitions rebuilt on every run to absorb late data." },
            { term: "Backfill", definition: "Reprocessing historical partitions, for example after a bug fix." },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "shop",
            title: "Rebuild recent daily revenue partitions",
            prompt: `The \`shop\` database has \`orders\` (\`id\`, \`customer_id\`, \`ordered_on\`, \`status\`), \`order_items\` (\`order_id\`, \`product_id\`, \`quantity\`) and \`products\` (\`id\`, \`price\`, ...).

Your job uses a fixed lookback window: every run rebuilds all daily revenue partitions **after** \`'2025-09-01'\`, so late orders inside the window are picked up. Write the query that recomputes those partitions: return one row per \`ordered_on\` with the revenue \`SUM(quantity * price)\`, excluding orders whose status is \`'cancelled'\`.

(The shop stores only each product's *current* price. A real fact table would store the price paid on each line; here, use \`products.price\`.)`,
            starter: `SELECT o.ordered_on, SUM(oi.quantity) AS revenue
FROM orders o
JOIN order_items oi ON oi.order_id = o.id
GROUP BY o.ordered_on;`,
            solution: `SELECT o.ordered_on, SUM(oi.quantity * p.price) AS revenue
FROM orders o
JOIN order_items oi ON oi.order_id = o.id
JOIN products p ON p.id = oi.product_id
WHERE o.ordered_on > '2025-09-01'
  AND o.status <> 'cancelled'
GROUP BY o.ordered_on;`,
            hints: ["Join `products` to get the price.", "ISO dates compare correctly as text, so `o.ordered_on > '2025-09-01'` works.", "Filter the status in the WHERE clause, before grouping."],
          },
          check: [
            {
              type: "scenario",
              prompt: "Why is 30 November's revenue still short after a week?",
              scenario: "An incremental job reads rows whose `ingested_at` is past the high-water mark and writes them into the partition for the day the job runs. Payments that settle a day late keep going missing from the day they were made.",
              options: [
                "The high-water mark is stored as a timestamp rather than as a date",
                "Rows go to the run date's partition, not their event date's",
                "It should have used an append-only fact table for these payments",
                "Daily partitions are too small to hold the late-settling payments",
              ],
              answer: 1,
              feedback: [
                "Storing the mark as a timestamp is normal; the problem is where rows are written.",
                "Correct. Rows must be assigned to partitions by event date, and every touched partition rebuilt.",
                "Append-only writing has the same problem: late rows would still be appended to the wrong day.",
                "Partition size does not change which partition a late row lands in.",
              ],
              explain: "Incremental jobs must route each new row to its event-date partition and rebuild every partition that received data.",
            },
          ],
          takeaways: [
            "Partition by event date and replace whole partitions to keep reruns idempotent.",
            "Move the high-water mark only after the load commits, and rebuild every partition that new rows touch.",
            "Regularly compare incremental results with a full recompute.",
          ],
        },
        {
          id: "point-in-time-feature-tables",
          title: "Point-in-time feature tables and leakage",
          objectives: [
            "Explain how joining the latest feature values leaks future information into training data",
            "Build a point-in-time correct join between labels and feature snapshots",
            "Identify leakage risks in feature pipelines before a model is trained",
          ],
          body: `Data engineers increasingly build the tables that machine learning models train on. Those tables have one requirement that analytics tables do not: each training example must contain **only information that was available at the moment the prediction would have been made**. Break that rule and a model looks excellent in testing and fails in production. This failure is called **leakage**, and pipelines cause more of it than models do.

## The setup

A churn model predicts, on a given date, whether a customer will cancel in the next 30 days. Each training row has:

- an entity (\`customer_id\`) and a **prediction time** (\`as_of\`);
- a **label** (\`churned\`: did they cancel in the following 30 days?);
- **features** describing the customer, such as the number of open support tickets.

Features are recomputed from time to time and stored as snapshots with a \`computed_at\` time. The tempting join is "attach each customer's current feature values". That is the bug.

## A worked example

\`\`\`python
# Demonstrated (Python 3.13, pandas 3.1)
import pandas as pd

labels = pd.DataFrame({  # one row per prediction: did the customer churn in the next 30 days?
    "customer_id": ["c1", "c1", "c2"],
    "as_of": pd.to_datetime(["2026-03-01", "2026-06-01", "2026-06-01"]),
    "churned": [0, 1, 0],
})
features = pd.DataFrame({  # a feature snapshot each time support tickets were recounted
    "customer_id": ["c1", "c1", "c1", "c2"],
    "computed_at": pd.to_datetime(["2026-02-15", "2026-05-20", "2026-06-10", "2026-05-01"]),
    "open_tickets": [0, 2, 9, 1],
})
latest = features.sort_values("computed_at").groupby("customer_id").tail(1)
naive = labels.merge(latest[["customer_id", "open_tickets"]], on="customer_id")
pit = pd.merge_asof(labels.sort_values("as_of"), features.sort_values("computed_at"),
                    left_on="as_of", right_on="computed_at", by="customer_id",
                    direction="backward", allow_exact_matches=False)
print("naive latest-value join:")
print(naive[["customer_id", "as_of", "open_tickets", "churned"]].to_string(index=False))
print("point-in-time join:")
print(pit[["customer_id", "as_of", "computed_at", "open_tickets", "churned"]].to_string(index=False))
\`\`\`

\`\`\`text
naive latest-value join:
customer_id      as_of  open_tickets  churned
         c1 2026-03-01             9        0
         c1 2026-06-01             9        1
         c2 2026-06-01             1        0
point-in-time join:
customer_id      as_of computed_at  open_tickets  churned
         c1 2026-03-01  2026-02-15             0        0
         c1 2026-06-01  2026-05-20             2        1
         c2 2026-06-01  2026-05-01             1        0
\`\`\`

The naive join gives customer c1 nine open tickets on 1 March and on 1 June. But nine is the count from 10 June: *after* both prediction times, and after c1 had decided to leave. A customer about to churn often files a burst of complaints, so the leaked value is strongly related to the label. A model trained on this table learns "nine tickets means churn", scores well on a test split drawn from the same table, and then meets real data where, at prediction time, the count is still 0 or 2.

The **point-in-time join** (\`merge_asof\` with \`direction="backward"\`) attaches, for each label row, the most recent snapshot computed **strictly before** \`as_of\` (\`allow_exact_matches=False\`). Whether a snapshot computed at exactly the prediction time is usable depends on your system; being strict is the safe default.

## Where leakage hides in pipelines

- **Latest-value joins**, as above, including joins to type 1 dimensions that were overwritten after the event. A type 2 dimension (previous lesson) is a point-in-time table for exactly this reason.
- **Aggregates over the wrong window**, such as "total spend" computed over all history instead of up to \`as_of\`.
- **Backfilled features**: a feature added today and backfilled for last year may use data that did not exist last year, such as corrected records or a later reference table.
- **Label-derived columns**, such as \`cancellation_reason\`, that exist only because the outcome happened.
- **Processing delays**: a value computed at 09:00 may not be *available* to the serving system until 11:00. Use the time the value became available, not the time it describes.

The misconception is that leakage is a modelling mistake to be caught by the data scientist. By the time a model sees a feature table, the leak is invisible: the values are plausible numbers in plausible columns. Only the pipeline knows when each value became known, so the pipeline must record \`computed_at\` (or an availability time) and perform the as-of join.

## Limitations

A point-in-time join is only as honest as its timestamps. If snapshots are overwritten in place, the history is gone and no join can recover it: you have to start keeping snapshots and wait for history to accumulate. Record that limitation when you hand a feature table to a modelling team.`,
          keyTerms: [
            { term: "Prediction time", definition: "The moment a model's prediction would have been made, the cut-off for usable information." },
            { term: "Feature snapshot", definition: "A stored feature value together with the time it was computed or became available." },
            { term: "As-of join", definition: "A join that matches each row to the latest record at or before a given time; pandas implements it as merge_asof." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A point-in-time join in plain Python",
            prompt: `Write \`pit_join(labels, snapshots)\`.

- \`labels\` is a list of dictionaries with \`customer_id\` and \`as_of\` (ISO date string).
- \`snapshots\` is a list of dictionaries with \`customer_id\`, \`computed_at\` (ISO date string) and \`value\`.

Return a list of the same length as \`labels\`, in the same order, where each element is the \`value\` of that customer's snapshot with the **latest \`computed_at\` strictly before \`as_of\`**, or \`None\` if there is none.`,
            starter: `def pit_join(labels, snapshots):
    latest = {}
    for s in snapshots:
        latest[s["customer_id"]] = s["value"]
    return [latest.get(l["customer_id"]) for l in labels]
`,
            solution: `def pit_join(labels, snapshots):
    out = []
    for l in labels:
        best = None
        for s in snapshots:
            if s["customer_id"] == l["customer_id"] and s["computed_at"] < l["as_of"]:
                if best is None or s["computed_at"] > best["computed_at"]:
                    best = s
        out.append(None if best is None else best["value"])
    return out
`,
            tests: [
              { name: "uses the latest snapshot before as_of", check: `pit_join([{"customer_id": "c1", "as_of": "2026-06-01"}], [{"customer_id": "c1", "computed_at": "2026-02-15", "value": 0}, {"customer_id": "c1", "computed_at": "2026-05-20", "value": 2}, {"customer_id": "c1", "computed_at": "2026-06-10", "value": 9}]) == [2]` },
              { name: "never uses a future snapshot", check: `pit_join([{"customer_id": "c1", "as_of": "2026-03-01"}], [{"customer_id": "c1", "computed_at": "2026-06-10", "value": 9}]) == [None]` },
              { name: "a snapshot at exactly as_of is excluded", check: `pit_join([{"customer_id": "c1", "as_of": "2026-03-01"}], [{"customer_id": "c1", "computed_at": "2026-03-01", "value": 5}]) == [None]` },
              { name: "customers are matched separately and order is kept", check: `pit_join([{"customer_id": "c2", "as_of": "2026-06-01"}, {"customer_id": "c1", "as_of": "2026-06-01"}], [{"customer_id": "c1", "computed_at": "2026-05-01", "value": 1}, {"customer_id": "c2", "computed_at": "2026-04-01", "value": 7}]) == [7, 1]` },
              { name: "snapshot order in the input does not matter", check: `pit_join([{"customer_id": "c1", "as_of": "2026-06-01"}], [{"customer_id": "c1", "computed_at": "2026-05-20", "value": 2}, {"customer_id": "c1", "computed_at": "2026-02-15", "value": 0}]) == [2]` },
            ],
            hints: ["For each label, loop over snapshots and keep the best one so far.", "ISO date strings compare correctly with `<` and `>`."],
          },
          check: [
            {
              type: "scenario",
              prompt: "What is the most likely explanation for the gap?",
              scenario: "A churn model scores 0.97 AUC on a test split of its training table but performs barely better than chance in its first month of production. Its strongest feature is `open_tickets`, joined from the customer table's current value.",
              options: [
                "Feature values from after the prediction time leaked into training",
                "The test split was far too small to give a stable estimate of the AUC",
                "The production customers are a different nationality",
                "The model needs more layers",
              ],
              answer: 0,
              feedback: [
                "Correct. Current values include tickets filed after the prediction date, which are strongly related to churn. Rebuild the table with a point-in-time join.",
                "A small split adds noise, but cannot explain a near-perfect score collapsing to chance in production.",
                "Nothing in the scenario suggests a population change; the feature join is the obvious suspect.",
                "Model capacity cannot fix features that will not exist at prediction time.",
              ],
              explain: "A large gap between offline and production performance, driven by a 'current value' feature, is the classic signature of leakage.",
            },
            {
              type: "multi",
              prompt: "Which of these features risk leakage for a model that predicts on `as_of`? Select all that apply.",
              options: [
                "Total spend computed over the customer's whole history, including after as_of",
                "Number of orders in the 30 days before as_of",
                "A cancellation_reason field filled in when the customer leaves",
                "Account age in days, measured at the as_of date of each row",
                "Customer country from an overwritten type 1 dimension",
              ],
              answers: [0, 2, 4],
              feedback: [
                "Correct. Spend after as_of is future information.",
                "A window that ends at as_of uses only past data.",
                "Correct. It exists only because the outcome happened, so it encodes the label.",
                "Account age at as_of is known at prediction time.",
                "Correct. An overwritten value may reflect a change made after as_of. Use the type 2 version valid at as_of.",
              ],
              explain: "Any value that could only be known after the prediction time, or that is created by the outcome, leaks the label.",
            },
          ],
          takeaways: [
            "Every training row may use only information available before its prediction time.",
            "Keep feature snapshots with timestamps and attach them with a point-in-time (as-of) join.",
            "Leakage is invisible in the finished table, so the pipeline must prevent it.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "You are designing a fact table for payments where one order can be paid in several instalments. Which grain statement is clearest?",
            options: [
              "One row per payment instalment, identified by (order_id, instalment_no)",
              "One row per order with its payments",
              "Payments data for reporting",
              "One row per customer per month, plus instalments where relevant",
            ],
            answer: 0,
            feedback: [
              "Correct. It names exactly what a row represents and the columns that make it unique.",
              "This mixes grains: an order with three instalments needs one row, but its payments are three facts.",
              "This describes a topic, not what one row means.",
              "Mixing a monthly summary with instalment rows breaks the grain and double-counts sums.",
            ],
            explain: "A grain statement says precisely what one row is and which key makes it unique.",
          },
          {
            type: "scenario",
            prompt: "Which design keeps last year's report stable?",
            scenario: "Finance publishes revenue by product category each quarter. Next month 40 products move from 'Accessories' to 'Desk'. Finance says published quarters must not change.",
            options: [
              "Overwrite the category in the product dimension and then rerun every past quarter",
              "Treat category as type 2 and join facts to the version valid on the order date",
              "Delete the old quarters from the warehouse",
              "Store the category only on each fact row and never keep it in a product dimension",
            ],
            answer: 1,
            feedback: [
              "Overwriting (type 1) moves all past revenue into 'Desk', changing published figures.",
              "Correct. Old orders keep the 'Accessories' version and new orders get 'Desk'.",
              "Deleting history does not make reports stable; it destroys them.",
              "Copying category onto every fact row can work for this one attribute but loses the dimension as a single place to describe products.",
            ],
            explain: "Type 2 versions preserve the attribute value that was true when each event happened.",
          },
          {
            type: "code",
            prompt: "Complete the type 2 join condition so each fact matches exactly one dimension version.",
            language: "sql",
            code: "JOIN dim_customer d\n  ON d.customer_id = f.customer_id\n AND d.valid_from <= f.order_date\n AND f.order_date ____ d.valid_to",
            accept: ["<"],
            explain: "valid_to is exclusive, so the order date must be strictly less than it. Using <= would match two versions on the change date.",
          },
          {
            type: "multi",
            prompt: "An incremental job keeps a high-water mark on `ingested_at`. Which practices keep it correct? Select all that apply.",
            options: [
              "Advance the mark only after the load has committed",
              "Rebuild every event-date partition that received new rows",
              "Advance the mark before loading, so a crash cannot repeat work",
              "Compare a sample of partitions with a full recompute regularly",
              "Write all new rows into the partition for the run date",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct. Advancing first and then crashing would skip data permanently.",
              "Correct. Late rows belong in their event-date partitions, which must be rebuilt.",
              "This trades a harmless repeat for permanent data loss when a run fails.",
              "Correct. Reconciliation against a full recompute is how you detect drift in incremental logic.",
              "Late rows then land in the wrong day and their real day stays short.",
            ],
            explain: "Commit then advance, route rows by event date, rebuild touched partitions, and reconcile regularly.",
          },
          {
            type: "debug",
            prompt: "This point-in-time lookup leaks future information. Click the faulty line.",
            language: "python",
            code: "def feature_at(snapshots, customer_id, as_of):\n    best = None\n    for s in snapshots:\n        if s['customer_id'] != customer_id:\n            continue\n        if best is None or s['computed_at'] > best['computed_at']:\n            best = s\n    return None if best is None else best['value']",
            answerLine: 6,
            fix: "        if s['computed_at'] < as_of and (best is None or s['computed_at'] > best['computed_at']):",
            explain: "Line 6 keeps the latest snapshot overall, including ones computed after as_of. It must only consider snapshots before the prediction time.",
          },
          {
            type: "short",
            prompt: "A colleague proposes a feature 'days since last complaint', computed today and backfilled for every training row from the past two years. Explain the leakage risk and how you would build it correctly.",
            modelAnswer: "Computed today, 'last complaint' may be a complaint made after a training row's prediction time, so older rows would see the future. Build it per training row from complaint events with timestamps strictly before that row's as_of (a point-in-time aggregation), and check that complaints are recorded with the time they became available, not only the time they describe.",
            keyPoints: [
              "Today's value can include complaints after each row's prediction time",
              "Compute the feature per row using only events before that row's as_of",
              "Use the time each event became available to the system",
            ],
          },
        ],
      },
    },
    {
      id: "orchestration-testing-reproducibility",
      title: "Orchestration, testing and reproducibility",
      summary: "Run pipelines as dependency graphs with retries and backfills, test code and data, record versions and lineage, and monitor freshness, volume and schema drift.",
      lessons: [
        {
          id: "dags-retries-backfills",
          title: "DAGs, dependencies, retries and backfills",
          objectives: [
            "Express a pipeline as a directed acyclic graph of tasks",
            "Work out which tasks must rerun after one task's output changes",
            "Configure retries with backoff and plan a safe backfill",
          ],
          body: `A real pipeline is not one script. It is many tasks: extract orders, extract customers, validate, build dimensions, build facts, publish a quality report. Some depend on others; some can run in parallel. An **orchestrator** runs these tasks in the right order, on a schedule, retries failures and records what happened.

## Pipelines as DAGs

The dependencies form a **directed acyclic graph (DAG)**: tasks are nodes, an arrow from A to B means "B needs A's output", and there are no cycles (a task cannot depend, directly or indirectly, on itself). Any order that respects the arrows is a valid run order, called a **topological order**. Python's standard library can compute one:

\`\`\`python
# Demonstrated (Python 3.13)
from graphlib import TopologicalSorter

dag = {  # task -> the tasks it depends on
    "extract_orders": set(),
    "extract_customers": set(),
    "validate_orders": {"extract_orders"},
    "dim_customer": {"extract_customers"},
    "fact_orders": {"validate_orders", "dim_customer"},
    "quality_report": {"fact_orders"},
}
print("run order:", list(TopologicalSorter(dag).static_order()))

def downstream(dag, task):
    out, frontier = set(), {task}
    while frontier:
        frontier = {t for t, deps in dag.items() if deps & frontier} - out
        out |= frontier
    return sorted(out)

print("rerun after fixing dim_customer:", downstream(dag, "dim_customer"))

failures = {"extract_orders": 2}  # a flaky source fails twice, then works
def run_with_retries(task, max_attempts=4, base_delay=30):
    for attempt in range(1, max_attempts + 1):
        if failures.get(task, 0) >= attempt:
            print(f"  {task} attempt {attempt} failed; wait {base_delay * 2 ** (attempt - 1)}s")
            continue
        return f"{task} ok on attempt {attempt}"
    return f"{task} gave up"
print(run_with_retries("extract_orders"))
\`\`\`

\`\`\`text
run order: ['extract_orders', 'extract_customers', 'validate_orders', 'dim_customer', 'fact_orders', 'quality_report']
rerun after fixing dim_customer: ['fact_orders', 'quality_report']
  extract_orders attempt 1 failed; wait 30s
  extract_orders attempt 2 failed; wait 60s
extract_orders ok on attempt 3
\`\`\`

The two extract tasks have no dependencies, so an orchestrator could run them in parallel. The \`downstream\` function answers a question you will ask often: *if this task's output changes, what else is now stale?* After fixing a bug in \`dim_customer\`, both \`fact_orders\` and \`quality_report\` must rerun, but the extracts and \`validate_orders\` need not.

## Retries and backoff

Many failures are transient: a source times out, a network blips. Retrying usually works, but retrying instantly and forever can overload a struggling source. The standard pattern is a limited number of attempts with **exponential backoff**: wait 30 seconds, then 60, then 120. The simulation above does not actually sleep; it shows the schedule an orchestrator would follow.

Retries are only safe for **idempotent** tasks. A task that appends rows turns every retry into duplicates (module 1). This is why idempotency comes before orchestration: an orchestrator multiplies whatever behaviour your tasks have.

Not every failure should be retried. A validation failure that stops the batch (module 2) will fail identically on every retry; it needs a person. Distinguish *transient* errors (retry) from *data* errors (alert and stop).

## Orchestrators

Tools such as Apache Airflow, Dagster and Prefect let you declare tasks and dependencies in Python, run them on schedules, show history and logs, and trigger backfills. Cron, the Unix scheduler, can run a script on a timetable but knows nothing about dependencies or retries. The sketch below shows the general shape of a DAG definition in Airflow; it was not run, and real deployments need a scheduler, a database and workers.

\`\`\`python
# Illustrative (not run): requires an Airflow installation with a scheduler and metadata database
from datetime import datetime
from airflow.sdk import DAG   # Airflow 3; in Airflow 2 this was: from airflow import DAG
from airflow.providers.standard.operators.python import PythonOperator

with DAG("orders_daily", start_date=datetime(2026, 12, 1), schedule="@daily", catchup=False) as dag:
    extract = PythonOperator(task_id="extract_orders", python_callable=lambda: None, retries=3)
    validate = PythonOperator(task_id="validate_orders", python_callable=lambda: None)
    extract >> validate
\`\`\`

Check what your tool means by a run's date. This course uses **logical date** for the period a run processes. In Airflow 3, a plain \`@daily\` run is dated by the moment it fires: the run at 00:00 on 2 December has logical date 2 December and should process 1 December. Use \`CronDataIntervalTimetable\` if you want the date to be the start of the day being processed.

A misconception worth correcting: the orchestrator does not make a pipeline reliable. It schedules and retries what you give it. Correctness still lives in the tasks: deterministic transforms, guarded upserts, partition replacement.

## Backfills

A **backfill** runs the DAG for past dates. Orchestrators make it a single command, which makes it easy to do damage at scale. Before a backfill:

1. Decide which tasks to include: the changed task and everything downstream of it.
2. Confirm each of those tasks is idempotent and partitioned by date, so each date's run replaces only that date.
3. Run a small range first (one day, one week) and reconcile counts against the existing data.
4. Limit concurrency so the backfill does not starve the daily run or overload sources.
5. Tell consumers that historical figures will change, and why.

Each past run must also use the **parameters of its date**: the run responsible for 1 December reads 1 December's partition, not "today". Tasks that call \`now()\` inside their logic cannot be backfilled correctly. Pass the logical date in as a parameter instead.`,
          keyTerms: [
            { term: "Orchestrator", definition: "A system that schedules tasks, runs them in dependency order, retries failures and records history." },
            { term: "Topological order", definition: "An ordering of DAG tasks in which every task comes after all of its dependencies." },
            { term: "Exponential backoff", definition: "Waiting longer after each failed attempt, for example 30 s, 60 s, 120 s." },
            { term: "Logical date", definition: "The data period a run is responsible for, passed in as a parameter rather than read from the clock." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "What needs to rerun?",
            prompt: `A DAG is a dictionary mapping each task to the **set of tasks it depends on**.

Write \`to_rerun(dag, changed)\` that returns a **sorted list** of every task that must rerun when the tasks in the set \`changed\` produce new output: the changed tasks themselves **plus** every task that depends on any of them, directly or indirectly.`,
            starter: `def to_rerun(dag, changed):
    return sorted(changed)
`,
            solution: `def to_rerun(dag, changed):
    result = set(changed)
    grew = True
    while grew:
        grew = False
        for task, deps in dag.items():
            if task not in result and deps & result:
                result.add(task)
                grew = True
    return sorted(result)
`,
            tests: [
              { name: "includes the changed task", check: `to_rerun({"a": set()}, {"a"}) == ["a"]` },
              { name: "includes direct dependants", check: `to_rerun({"a": set(), "b": {"a"}, "c": set()}, {"a"}) == ["a", "b"]` },
              { name: "includes indirect dependants", check: `to_rerun({"a": set(), "b": {"a"}, "c": {"b"}, "d": {"c"}}, {"a"}) == ["a", "b", "c", "d"]` },
              { name: "leaves upstream and unrelated tasks alone", check: `to_rerun({"x": set(), "y": {"x"}, "z": {"y"}, "w": set()}, {"y"}) == ["y", "z"]` },
              { name: "handles several changed tasks", check: `to_rerun({"a": set(), "b": set(), "c": {"a"}, "d": {"b"}, "e": set()}, {"a", "b"}) == ["a", "b", "c", "d"]` },
            ],
            hints: ["Keep adding tasks whose dependency set overlaps the result, until a full pass adds nothing.", "`deps & result` is non-empty when a task depends on something already in the result."],
          },
          check: [
            {
              type: "scenario",
              prompt: "Why did the retries make things worse?",
              scenario: "A task appends the day's payments to a table. The orchestrator is configured with 5 retries. After a flaky network night, the day's payment total is about three times too high.",
              options: [
                "Retries were configured too high for a task like this",
                "The orchestrator ran the tasks in the wrong order that night",
                "The task appends, so every attempt re-adds rows",
                "Exponential backoff waited far too long between the attempts",
              ],
              answer: 2,
              feedback: [
                "Fewer retries would reduce the damage, but even one retry duplicates rows if the task appends.",
                "Order was not the problem; the same task ran several times.",
                "Correct. Orchestrators assume tasks can be retried safely. Make the task replace the day's partition or upsert by key.",
                "Waiting changes timing, not how many rows each attempt writes.",
              ],
              explain: "Retries are only safe for idempotent tasks; otherwise the orchestrator multiplies duplicates.",
            },
            {
              type: "single",
              prompt: "A task computes `yesterday = date.today() - timedelta(days=1)` and processes that partition. What happens when you backfill it for last March?",
              options: [
                "Each backfill run processes yesterday instead of its March date",
                "It processes March correctly, handling one March day in each run",
                "The orchestrator refuses to schedule it",
                "It processes March twice",
              ],
              answer: 0,
              feedback: [
                "Correct. The task reads the clock instead of its logical date, so every backfill run does the same, wrong day.",
                "The task never sees the March date; it always computes its partition from today's clock.",
                "Orchestrators will happily run it; nothing checks what the task reads internally.",
                "It never touches March at all.",
              ],
              explain: "Pass the logical date in as a parameter so any run can process any period.",
            },
          ],
          takeaways: [
            "Pipelines are DAGs; a topological order respects every dependency.",
            "Retry transient failures with limited, backed-off attempts, and only for idempotent tasks.",
            "Backfill with the logical date as a parameter, small ranges first, and everything downstream included.",
          ],
        },
        {
          id: "testing-pipelines-and-data",
          title: "Testing pipelines and data",
          objectives: [
            "Write unit tests for transformation functions, including awkward edge cases",
            "Write data tests for uniqueness, nulls, accepted values and relationships",
            "Explain why pipelines need both kinds of test",
          ],
          body: `Pipelines fail in two different ways. The **code** can be wrong: a transform rounds badly or mishandles an empty field. Or the **data** can be wrong: a source sends duplicate ids or a new status value. Code tests run before deployment on inputs you control. Data tests run on every batch, on inputs you do not control. A pipeline needs both, and confusing them is the misconception this lesson corrects: a full suite of passing unit tests says nothing about whether today's data is fit to load.

## Unit tests for transforms

Keep transforms as small, pure functions: input in, output out, no reading files or clocks inside. Then they are easy to test with known inputs and expected outputs, including the cases that break naive code: empty strings, zero, negative numbers, very large values, unusual characters, the boundaries of every rule.

## Data tests

**Data tests** assert properties of a table that must hold whatever the inputs were. Four kinds cover most needs:

| Test | Asserts | Catches |
|---|---|---|
| **Unique** | The key columns have no duplicates | Fan-out joins, duplicate loads |
| **Not null** | Required columns have values | Broken joins, missing fields |
| **Accepted values** | A column holds only listed values | New codes from a source |
| **Relationships** | Every foreign key exists in its dimension | Orphan facts, late dimensions |

Tools such as dbt and Great Expectations let you declare these tests next to table definitions. In plain pandas they are one line each:

\`\`\`python
# Demonstrated (Python 3.13, pandas 3.1)
from decimal import Decimal, ROUND_HALF_UP
import pandas as pd

def to_pence(amount_text):
    return round(float(amount_text) * 100)

# Unit tests: known inputs, known outputs, including awkward cases.
assert to_pence("19.99") == 1999
assert to_pence("0.1") == 10
assert to_pence("1.005") == 100   # binary floats: 1.005 is stored as 1.00499...
print("unit tests passed")
print("Decimal default:", Decimal("1.005").quantize(Decimal("0.01")),
      "| ROUND_HALF_UP:", Decimal("1.005").quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))

fact = pd.DataFrame({"order_id": [1, 2, 2, 4], "customer_id": ["c1", "c2", "c2", None],
                     "status": ["paid", "paid", "paid", "lost"]})
dim_customer = pd.DataFrame({"customer_id": ["c1", "c2"]})
tests = {
    "order_id unique": fact["order_id"].is_unique,
    "customer_id not null": fact["customer_id"].notna().all(),
    "status accepted values": fact["status"].isin(["paid", "refunded"]).all(),
    "customer_id in dim_customer": fact["customer_id"].dropna().isin(dim_customer["customer_id"]).all(),
}
for name, passed in tests.items():
    print(f"{'PASS' if passed else 'FAIL'}  {name}")
\`\`\`

\`\`\`text
unit tests passed
Decimal default: 1.00 | ROUND_HALF_UP: 1.01
FAIL  order_id unique
FAIL  customer_id not null
FAIL  status accepted values
PASS  customer_id in dim_customer
\`\`\`

Look at the third unit test. "1.005" becomes 100 pence, not 101, because 1.005 cannot be represented exactly in binary floating point and is stored as slightly less. Writing the test forced a decision. Python's \`decimal\` module represents 1.005 exactly, but the second output line shows that it still gives 1.00 by default, because its default rounding rule sends halves to the nearest even digit. Only with \`ROUND_HALF_UP\` stated explicitly do you get 1.01. Whichever rule your finance team expects, a unit test is where you write it down and enforce it.

The data tests found three problems in a four-row table: a duplicated order id, a missing customer and an unknown status. Notice how the relationship test is written: it drops nulls first, so a missing customer is reported once (by the not-null test) rather than twice. Each test should check one property, so a failure points at one cause.

## Where tests run

- **Unit tests** run in continuous integration on every code change, before deployment.
- **Data tests** run inside the pipeline, after each table is built and *before* it is published to consumers. A failing blocking test stops publication, just like a batch threshold in module 2.
- **Integration tests** run the whole pipeline on a small, fixed sample dataset and compare outputs with expected files. Because transforms are deterministic, the expected output never changes unless the code does, which makes regressions obvious.

## Test the tests

A data test that has never failed may not work. When you add one, run it once against data you have deliberately broken and confirm it fails. And keep tests honest about severity: a test that fails every day and is ignored is worse than no test, because it teaches everyone to ignore failures.

## Limitations

Tests check the properties you thought of. A column can be unique, non-null and within accepted values and still be wrong, for example because every price was multiplied by 100 twice. Reconciliation totals (module 3), volume monitoring (lesson 4) and spot checks against the source system cover some of what tests miss.`,
          keyTerms: [
            { term: "Unit test", definition: "A check that a function returns the expected output for a known input." },
            { term: "Data test", definition: "An assertion about a table's contents that runs on every batch, such as uniqueness or accepted values." },
            { term: "Relationship test", definition: "A check that every foreign key value exists in the referenced dimension." },
            { term: "Integration test", definition: "Running the whole pipeline on a fixed sample and comparing outputs with expected results." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Write data tests",
            prompt: `Write \`failing_tests(rows, key, not_null, accepted)\` for a table given as a list of dictionaries.

- \`key\`: a column name that must be unique
- \`not_null\`: a list of columns that must never be \`None\`
- \`accepted\`: a dictionary \`{column: set_of_allowed_values}\`; \`None\` values are ignored by this test

Return a **sorted list** of failing test names, using these formats: \`"unique:<key>"\`, \`"not_null:<column>"\`, \`"accepted:<column>"\`. Return an empty list when everything passes.`,
            starter: `def failing_tests(rows, key, not_null, accepted):
    return []
`,
            solution: `def failing_tests(rows, key, not_null, accepted):
    failures = []
    keys = [r.get(key) for r in rows]
    if len(keys) != len(set(keys)):
        failures.append(f"unique:{key}")
    for col in not_null:
        if any(r.get(col) is None for r in rows):
            failures.append(f"not_null:{col}")
    for col, allowed in accepted.items():
        if any(r.get(col) is not None and r.get(col) not in allowed for r in rows):
            failures.append(f"accepted:{col}")
    return sorted(failures)
`,
            tests: [
              { name: "a clean table passes", check: `failing_tests([{"id": 1, "s": "paid"}, {"id": 2, "s": "refunded"}], "id", ["s"], {"s": {"paid", "refunded"}}) == []` },
              { name: "detects duplicate keys", check: `failing_tests([{"id": 1}, {"id": 1}], "id", [], {}) == ["unique:id"]` },
              { name: "detects nulls", check: `failing_tests([{"id": 1, "c": None}], "id", ["c"], {}) == ["not_null:c"]` },
              { name: "accepted values ignore None", check: `failing_tests([{"id": 1, "s": None}], "id", [], {"s": {"paid"}}) == []` },
              { name: "reports several failures sorted", check: `failing_tests([{"id": 1, "c": None, "s": "lost"}, {"id": 1, "c": "x", "s": "paid"}], "id", ["c"], {"s": {"paid"}}) == ["accepted:s", "not_null:c", "unique:id"]` },
            ],
            hints: ["Compare `len(keys)` with `len(set(keys))` to detect duplicates.", "Build the list in any order and return `sorted(failures)`."],
          },
          check: [
            {
              type: "single",
              prompt: "All unit tests pass in CI, but this morning's fact table contains duplicate order ids. Which kind of test should have caught it?",
              options: [
                "A data test asserting the order id is unique, run before publishing",
                "More unit tests covering each of the transform functions and edge cases",
                "A linter run over the pipeline code on every pull request before merging",
                "A performance test",
              ],
              answer: 0,
              feedback: [
                "Correct. The duplicates came from today's data, so only a test that runs on today's table can see them.",
                "Unit tests check code on fixed inputs; they never see today's batch.",
                "Linters check code style and some errors, not data.",
                "Performance tests measure speed, not correctness of contents.",
              ],
              explain: "Code tests run on inputs you control; data tests run on the data you actually received.",
            },
          ],
          takeaways: [
            "Unit-test small, pure transforms with awkward edge cases before deployment.",
            "Run data tests for uniqueness, nulls, accepted values and relationships on every batch before publishing.",
            "Confirm each new test fails on deliberately broken data.",
          ],
        },
        {
          id: "versioned-data-and-lineage",
          title: "Versioned data and lineage",
          objectives: [
            "Fingerprint a dataset so that identical content gives an identical hash",
            "Record a run manifest of inputs, code version and parameters",
            "Use lineage to trace an error back to its source and forward to affected outputs",
          ],
          body: `Six months from now someone will ask: "Why did the March revenue figure in the board report differ from what the warehouse says today?" Answering requires knowing which input data, which code and which settings produced each version of a table. That is **reproducibility**, and it has to be recorded at the time; it cannot be reconstructed afterwards.

## Three things determine an output

For a deterministic pipeline, an output is fully determined by:

1. **the input data** (exact content, not just a file name);
2. **the code version** (for example, a git commit), including pinned Python and library versions, such as a lock file;
3. **the parameters** (logical date, thresholds, watermark delay).

Record all three for every run and you can rerun any historical output and get the same bytes, or explain exactly why it differs.

## Fingerprinting data

File names and modification times are not identities: a file called \`orders.csv\` can be overwritten with different content. A **content fingerprint** is a hash of the data itself. To be useful it must be **canonical**: logically identical data must give the same hash even if rows arrive in a different order or keys are written in a different order.

\`\`\`python
# Demonstrated (Python 3.13)
import hashlib, json

def fingerprint(rows):
    canonical = sorted(json.dumps(r, sort_keys=True, separators=(",", ":")) for r in rows)
    return hashlib.sha256("\\n".join(canonical).encode()).hexdigest()[:16]

v1 = [{"order_id": 1, "pence": 500}, {"order_id": 2, "pence": 250}]
shuffled = [{"pence": 250, "order_id": 2}, {"pence": 500, "order_id": 1}]
v2 = [{"order_id": 1, "pence": 500}, {"order_id": 2, "pence": 260}]
print("v1      ", fingerprint(v1))
print("shuffled", fingerprint(shuffled))
print("v2      ", fingerprint(v2))

raw = v1 + [{"order_id": 2, "pence": 250}]  # the raw file held a duplicate
manifest = {
    "inputs": {"raw/orders/2026-12-01.jsonl": fingerprint(raw)},
    "code_version": "3f2c1e9",
    "params": {"dedup_key": "order_id"},
    "output": {"fact_orders/2026-12-01": fingerprint(v1)},
}
for key, value in manifest.items():
    print(f"{key}: {value}")
\`\`\`

\`\`\`text
v1       c80badcd089156ac
shuffled c80badcd089156ac
v2       246682a3fed130a8
inputs: {'raw/orders/2026-12-01.jsonl': 'f0846b7351579db3'}
code_version: 3f2c1e9
params: {'dedup_key': 'order_id'}
output: {'fact_orders/2026-12-01': 'c80badcd089156ac'}
\`\`\`

The shuffled copy, with rows and keys in a different order, has the same fingerprint as \`v1\`. Changing one amount by ten pence changes the fingerprint completely. The manifest then ties one output to its exact inputs, code and parameters. (The code version here is a sample value; in a real pipeline it comes from your version control system.)

Two cautions. First, a canonical form must be defined carefully: is \`1\` the same as \`1.0\`? Is a missing key the same as \`null\`? Decide and document it. Second, fingerprints show that data *changed*, not *how*. They complement, not replace, the quality report.

## Versioned data

Fingerprints identify versions; you still need to keep them. Common approaches:

- **Immutable raw storage**: never overwrite landed files; write new ones with dated paths. Raw data is the one layer you cannot regenerate.
- **Partition snapshots**: keep previous versions of rebuilt partitions for a retention period, so a bad rebuild can be rolled back.
- **Table formats with time travel**: formats such as Delta Lake, Apache Iceberg and Apache Hudi keep a log of table versions and can query a table "as of" an earlier version.

Retention rules still apply. Keeping every version forever means keeping every person's data forever, including data you were asked to delete. Versioning and erasure have to be designed together.

## Lineage

**Lineage** is the graph of which datasets were produced from which, by which runs. Manifests like the one above, collected across a DAG, *are* lineage. It answers two questions during an incident:

- **Upstream**: this dashboard figure is wrong; which inputs and runs produced it?
- **Downstream**: this source sent bad data on Tuesday; which tables, reports and models consumed it and now need rebuilding or correcting?

The misconception is that lineage is documentation, drawn once in a diagram. Diagrams go stale within weeks. Useful lineage is recorded automatically by the pipeline as it runs, at the level of specific partitions and versions.

## Reproducibility is a property you test

Rerun a past day with its recorded inputs, code and parameters and compare the output fingerprint with the recorded one. If they differ, something non-deterministic has crept in, such as an unseeded sample, a call to the clock, or a dependency that changed behaviour. That check belongs in your test suite.`,
          keyTerms: [
            { term: "Content fingerprint", definition: "A hash of a dataset's canonical content, identical for identical data regardless of ordering." },
            { term: "Run manifest", definition: "A record of a run's input fingerprints, code version, parameters and output fingerprints." },
            { term: "Lineage", definition: "The recorded graph of which datasets and runs produced which outputs." },
            { term: "Time travel", definition: "A table format feature that lets you query an earlier version of a table." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A canonical dataset fingerprint",
            prompt: `Write \`fingerprint(rows)\` that returns the **full 64-character SHA-256 hex digest** of a list of dictionaries, such that:

- the order of rows does not matter;
- the order of keys inside each dictionary does not matter;
- any change to any value changes the result.

Use \`json.dumps(row, sort_keys=True, separators=(",", ":"))\` for each row, sort those strings, join them with \`"\\n"\`, encode as UTF-8 and hash with \`hashlib.sha256\`.`,
            starter: `import hashlib, json

def fingerprint(rows):
    return hashlib.sha256(str(rows).encode()).hexdigest()
`,
            solution: `import hashlib, json

def fingerprint(rows):
    lines = sorted(json.dumps(r, sort_keys=True, separators=(",", ":")) for r in rows)
    return hashlib.sha256("\\n".join(lines).encode("utf-8")).hexdigest()
`,
            tests: [
              { name: "returns a 64-character hex digest", check: `len(fingerprint([{"a": 1}])) == 64` },
              { name: "row order does not matter", check: `fingerprint([{"a": 1}, {"a": 2}]) == fingerprint([{"a": 2}, {"a": 1}])` },
              { name: "key order does not matter", check: `fingerprint([{"a": 1, "b": 2}]) == fingerprint([{"b": 2, "a": 1}])` },
              { name: "a changed value changes the fingerprint", check: `fingerprint([{"a": 1}, {"a": 2}]) != fingerprint([{"a": 1}, {"a": 3}])` },
              { name: "uses the specified canonical form", check: `fingerprint([{"b": 2, "a": 1}, {"a": 0}]) == __import__("hashlib").sha256('{"a":0}\\n{"a":1,"b":2}'.encode()).hexdigest()` },
            ],
            hints: ["Build the list of JSON strings, then `sorted(...)` it before joining.", "`str(rows)` depends on order, which is why the starter fails."],
          },
          check: [
            {
              type: "multi",
              prompt: "Which items belong in a run manifest that lets you reproduce an output exactly? Select all that apply.",
              options: [
                "Fingerprints of the exact input data",
                "The code version, such as a commit id",
                "The wall-clock time at which the run started on the scheduler",
                "Parameters such as the logical date and thresholds",
                "The name of the engineer on call",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct. Content fingerprints identify exactly what was read.",
                "Correct. The same data through different code gives different output.",
                "Useful for operations, but it does not determine the output of a deterministic pipeline.",
                "Correct. Parameters change results, so they must be recorded.",
                "Useful for incident response, but it has no effect on the output.",
              ],
              explain: "Inputs, code and parameters determine a deterministic pipeline's output; record all three.",
            },
          ],
          takeaways: [
            "An output is determined by its input data, code version and parameters: record all three per run.",
            "Fingerprint data canonically so identical content gives an identical hash.",
            "Lineage recorded automatically lets you trace errors upstream and their impact downstream.",
          ],
        },
        {
          id: "observability-freshness-volume-drift",
          title: "Observability: freshness, volume and schema drift",
          objectives: [
            "Monitor freshness against a stated service level",
            "Detect abnormal volumes by comparing with recent history",
            "Detect schema drift: missing, new and retyped fields",
          ],
          body: `Tests check that a table is internally consistent. **Observability** checks that the pipeline is behaving like it normally does. A table can pass every data test and still be wrong because it is two days old, or because it contains a third of the usual rows, or because a source renamed a field and a column is now silently empty. Three monitors catch most of these problems.

## Freshness

**Freshness** is how old the newest data in a table is. Consumers care about it more than almost anything else, so agree a **service level** with them in writing ("orders are no more than 12 hours old by 09:00") and monitor exactly that.

Measure freshness from the data itself (the latest event time, or the load time stamped on the newest row), not from the fact that the job ran. A job that "succeeds" while loading zero rows looks healthy to the orchestrator and is stale to every reader.

## Volume

**Volume** monitoring compares how many rows arrived with how many usually arrive. A drop can mean a source outage, a broken filter or a lost partition; a spike can mean duplicates or a replayed file. A simple approach compares today with the same period in recent history using a z-score (how many standard deviations today is from the mean).

## Schema drift

**Schema drift** is an unannounced change in the fields or types a source sends: a renamed column, a new field, an integer that became a decimal. Detect it by comparing the observed schema of each batch with the contract.

\`\`\`python
# Demonstrated (Python 3.13)
from datetime import datetime
from statistics import mean, stdev

now = datetime.fromisoformat("2026-12-08T09:00")
newest_event = datetime.fromisoformat("2026-12-07T23:40")
age_h = (now - newest_event).total_seconds() / 3600
print(f"freshness: {age_h:.1f} h old ->", "OK" if age_h <= 12 else "STALE")

history = [1012, 987, 1034, 998, 1021, 1005, 990]   # rows per day, last 7 days
today = 612
z = (today - mean(history)) / stdev(history)
print(f"volume: {today} rows, z = {z:.1f} ->", "OK" if abs(z) <= 3 else "ALERT")

expected = {"order_id": "int", "amount_pence": "int", "status": "str"}
observed = {"order_id": "int", "amount": "float", "status": "str", "coupon": "str"}
print("schema: missing", sorted(set(expected) - set(observed)),
      "| new", sorted(set(observed) - set(expected)),
      "| changed type", sorted(k for k in expected.keys() & observed.keys() if expected[k] != observed[k]))
\`\`\`

\`\`\`text
freshness: 9.3 h old -> OK
volume: 612 rows, z = -23.3 -> ALERT
schema: missing ['amount_pence'] | new ['amount', 'coupon'] | changed type []
\`\`\`

The table is fresh enough, but today's 612 rows sit about 23 standard deviations below a very stable week, so the volume monitor fires. The schema check explains a likely cause: the source renamed \`amount_pence\` to \`amount\` and changed it to a float, and added a \`coupon\` field. Without the schema monitor, a pipeline that reads \`amount_pence\` with a default of \`None\` would quarantine or zero every order.

## Making monitors useful

- **Use history, not fixed numbers, where behaviour varies.** Weekends and holidays have different volumes. Compare Saturday with recent Saturdays.
- **The z-score is fragile with little history.** With seven days of data, the standard deviation is a rough estimate, and one past outage in the window inflates it and hides the next one. Use more history, or robust statistics such as the median and percentiles, once you have them. If every day in the history has the same count, the standard deviation is 0 and the z-score is undefined, so handle that case explicitly.
- **Alert on symptoms consumers feel.** "Dashboard data older than the agreed 12 hours" is actionable. A hundred low-level warnings a day are not; people stop reading them.
- **Route alerts to owners.** Every table should have a named owning team, and every alert should say which table, which check, the observed value and the expected range.

The misconception to avoid is "no alerts means healthy". Monitors only see what they measure. Periodically check that each monitor would fire, for example by replaying a day with a deliberately dropped partition.

## Observability and the quality report

Volume, freshness and drift results, together with validation pass rates (module 2) and data test results (lesson 2), make up a **quality report** for each run. Publish it next to the data, so consumers can see whether today's figures are complete before they act on them. The capstone pipeline produces exactly such a report.`,
          keyTerms: [
            { term: "Freshness", definition: "How old the newest data in a table is, measured from the data itself." },
            { term: "Service level", definition: "A written promise to consumers, such as data no more than 12 hours old by 09:00." },
            { term: "Z-score", definition: "How many standard deviations a value lies from the mean of a reference set." },
            { term: "Quality report", definition: "A per-run summary of counts, test results and monitor results, published with the data." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Freshness, volume and schema checks",
            prompt: `Write \`run_monitors(age_hours, max_age_hours, history, today, expected, observed)\` that returns a dictionary:

- \`"fresh"\`: \`True\` if \`age_hours <= max_age_hours\`
- \`"volume_ok"\`: \`True\` if the absolute z-score of \`today\` against \`history\` (use \`statistics.mean\` and \`statistics.stdev\`) is at most 3
- \`"missing"\`: sorted list of fields in \`expected\` but not in \`observed\`
- \`"new"\`: sorted list of fields in \`observed\` but not in \`expected\`
- \`"retyped"\`: sorted list of fields in both whose types differ

\`expected\` and \`observed\` map field names to type names. Assume \`history\` holds at least two counts that are not all equal, so the standard deviation is never 0.`,
            starter: `from statistics import mean, stdev

def run_monitors(age_hours, max_age_hours, history, today, expected, observed):
    return {"fresh": True, "volume_ok": True, "missing": [], "new": [], "retyped": []}
`,
            solution: `from statistics import mean, stdev

def run_monitors(age_hours, max_age_hours, history, today, expected, observed):
    z = (today - mean(history)) / stdev(history)
    return {
        "fresh": age_hours <= max_age_hours,
        "volume_ok": abs(z) <= 3,
        "missing": sorted(set(expected) - set(observed)),
        "new": sorted(set(observed) - set(expected)),
        "retyped": sorted(k for k in set(expected) & set(observed) if expected[k] != observed[k]),
    }
`,
            tests: [
              { name: "healthy run passes everything", check: `run_monitors(2, 12, [100, 102, 98, 101], 100, {"a": "int"}, {"a": "int"}) == {"fresh": True, "volume_ok": True, "missing": [], "new": [], "retyped": []}` },
              { name: "stale data is flagged", check: `run_monitors(13, 12, [100, 102, 98, 101], 100, {}, {})["fresh"] is False` },
              { name: "a volume collapse is flagged", check: `run_monitors(1, 12, [100, 102, 98, 101], 40, {}, {})["volume_ok"] is False` },
              { name: "schema drift is described", check: `(lambda r: (r["missing"], r["new"], r["retyped"]))(run_monitors(1, 12, [1, 2, 3], 2, {"id": "int", "amount_pence": "int", "s": "str"}, {"id": "str", "amount": "float", "s": "str"})) == (["amount_pence"], ["amount"], ["id"])` },
            ],
            hints: ["`set(expected) & set(observed)` gives fields present in both.", "Compute the z-score once and compare its absolute value with 3."],
          },
          check: [
            {
              type: "scenario",
              prompt: "What does the monitoring set-up miss?",
              scenario: "A team's only monitor checks that the nightly job's final status is 'success'. For three days a source returned an empty file; the job succeeded each night and loaded zero rows.",
              options: [
                "Exponential backoff between retries of the failed extract",
                "Freshness and volume checks measured from the data",
                "A larger number of retries configured for the extract task",
                "A faster scheduler with more worker machines behind it",
              ],
              answer: 1,
              feedback: [
                "Nothing failed, so there was nothing to retry.",
                "Correct. The newest event time would have stopped advancing and the row count would have dropped to zero.",
                "Retries only happen after a failure, and the job never failed.",
                "Speed was not the problem; the job ran quickly and loaded nothing.",
              ],
              explain: "Job status says the code ran; freshness and volume say whether the data arrived.",
            },
          ],
          takeaways: [
            "Monitor freshness from the data itself against a service level agreed with consumers.",
            "Compare volumes with comparable history, and be wary of z-scores computed from few points.",
            "Detect schema drift per batch, and publish a quality report with the data.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Put these tasks in a valid run order for the DAG: the customer dimension is built from validated orders; the fact table needs the customer dimension; the report needs the fact table.",
            items: [
              "Extract orders",
              "Validate orders",
              "Build the customer dimension",
              "Build the fact table",
              "Publish the quality report",
            ],
            explain: "Each task must come after everything it depends on. Here the dependencies form a single chain, so only one order is valid. When two tasks do not depend on each other, an orchestrator may run them in either order or in parallel.",
          },
          {
            type: "single",
            prompt: "A bug is fixed in the task that builds `dim_product`. Which tasks must rerun for the affected dates?",
            options: [
              "Every task in the DAG, to be safe",
              "Only dim_product",
              "dim_product and every task downstream of it",
              "Only the tasks upstream of dim_product",
            ],
            answer: 2,
            feedback: [
              "Rerunning everything works but wastes time and puts load on sources that have not changed.",
              "Tables built from the old dim_product are still wrong until they are rebuilt.",
              "Correct. The changed task and everything that consumes its output, directly or indirectly.",
              "Upstream tasks do not read dim_product, so their outputs are unaffected.",
            ],
            explain: "A change propagates downstream; upstream outputs are unaffected.",
          },
          {
            type: "scenario",
            prompt: "Which test would have stopped the bad publication?",
            scenario: "A source starts sending `status = 'chargeback'`. The pipeline loads it, and finance's revenue report, which only subtracts 'refunded', overstates revenue for a week. All unit tests passed.",
            options: [
              "A unit test for the status parsing function",
              "An accepted-values data test on status",
              "A uniqueness test on order_id",
              "A freshness monitor on the published fact table",
            ],
            answer: 1,
            feedback: [
              "The parser worked as written on its test inputs; the new value appeared only in live data.",
              "Correct. An accepted-values test fails on the first batch containing an unlisted status and blocks publication.",
              "Order ids were still unique; uniqueness does not look at status values.",
              "The data was fresh; it was the content that changed.",
            ],
            explain: "Accepted-values tests turn new codes from sources into an explicit decision instead of a silent error.",
          },
          {
            type: "multi",
            prompt: "Which changes would make a run reproducible from its manifest? Select all that apply.",
            options: [
              "Pass the logical date as a parameter instead of reading the clock",
              "Seed any random sampling, or sample by a hash of the key",
              "Overwrite raw landed files when a source resends them",
              "Record the code version and input fingerprints for each run",
              "Pick the winner among duplicates by the order in which rows arrived",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct. The run's period then depends on its recorded parameters, not on when it runs.",
              "Correct. Unseeded randomness changes the output on every run.",
              "Overwriting raw files destroys the inputs that old manifests point to.",
              "Correct. Without these the manifest cannot identify what produced the output.",
              "Arrival order can change between runs, so the winners can change too.",
            ],
            explain: "Reproducibility needs deterministic logic plus recorded, retained inputs, code and parameters.",
          },
          {
            type: "fill",
            prompt: "An unannounced change in the fields or types a source sends is called schema ____.",
            accept: ["drift", "schema drift"],
            explain: "Schema drift is detected by comparing each batch's observed schema with the contract.",
          },
          {
            type: "single",
            prompt: "A volume monitor uses a z-score over the last 7 days. One of those days was an outage with almost no rows. What is the effect on tomorrow's check?",
            options: [
              "The monitor becomes more sensitive to small drops in volume",
              "Nothing changes; the z-score calculation ignores outliers",
              "The inflated standard deviation can hide a real drop",
              "The monitor will report every following day as an outage",
            ],
            answer: 2,
            feedback: [
              "The outage widens the standard deviation, which makes the monitor less sensitive, not more.",
              "The mean and standard deviation are both pulled by outliers; that is a known weakness.",
              "Correct. A large standard deviation shrinks every z-score, so a genuine drop may stay under the threshold.",
              "The lowered mean makes normal days look high, not like outages.",
            ],
            explain: "Mean and standard deviation are not robust to outliers; with little history one bad day can blind the monitor.",
          },
        ],
      },
    },
    {
      id: "privacy-security-operations",
      title: "Privacy, security and operations",
      summary: "Pseudonymise identifiers properly, control access and secrets, choose tools that fit the data's real size, and handle data incidents honestly.",
      lessons: [
        {
          id: "pseudonymisation-and-hashing",
          title: "Pseudonymisation and hashing pitfalls",
          objectives: [
            "Explain why plain hashing of identifiers can be reversed",
            "Pseudonymise identifiers with a keyed hash (HMAC) and manage the key",
            "State what pseudonymised data still allows and why it remains personal data",
          ],
          body: `Analysts often need to count, join and follow customers without knowing who they are. The usual tool is **pseudonymisation**: replacing a direct identifier, such as an email or member number, with a stand-in token that is consistent (the same person always gets the same token) but does not reveal the identifier. Done badly, it gives a false sense of safety. This lesson covers the engineering; the legal framework and stronger techniques such as k-anonymity and differential privacy are taught in [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics).

## The plain-hash mistake

The tempting approach is to run each identifier through a cryptographic hash such as SHA-256. Hashes are one-way functions: you cannot compute the input from the output. So surely a hashed member number is safe?

The misconception is that "one-way" means "irreversible in practice". A hash cannot be inverted mathematically, but anyone can **compute it forward** for every possible input and look for a match. Identifiers usually come from small spaces: six-digit member numbers have one million possibilities. There are only tens of thousands of plausible dates of birth, around two million UK postcodes and at most a billion UK mobile numbers, all quick for a computer to search. Email addresses can be guessed from leaked lists.

\`\`\`python
# Demonstrated (Python 3.13)
import hashlib, hmac

def plain_hash(value):
    return hashlib.sha256(value.encode()).hexdigest()

# A "pseudonymised" export: member numbers are 6 digits, hashed without a key.
leaked = plain_hash("204718")
recovered = next(f"{n:06d}" for n in range(1_000_000) if plain_hash(f"{n:06d}") == leaked)
print("plain SHA-256 reversed by brute force:", recovered)

key = b"demo-key-from-a-secret-store"   # in production: loaded from a secrets manager
def pseudonym(value, key=key):
    return hmac.new(key, value.encode(), hashlib.sha256).hexdigest()[:16]

print("same input, same key  :", pseudonym("204718") == pseudonym("204718"))
print("HMAC token            :", pseudonym("204718"))
print("different key differs :", pseudonym("204718") != pseudonym("204718", key=b"another-key"))
\`\`\`

\`\`\`text
plain SHA-256 reversed by brute force: 204718
same input, same key  : True
HMAC token            : 9c6dd7db0df7cdb2
different key differs : True
\`\`\`

The brute-force search tries every six-digit number until one hashes to the leaked value, and recovers the member number on an ordinary laptop. Adding a fixed, public "salt" does not help much: an attacker who knows the salt simply includes it in the search.

## Keyed hashing with HMAC

An **HMAC** (hash-based message authentication code) mixes a **secret key** into the hash. With the key, the same identifier always gives the same token, so joins and counts still work. Without the key, nobody can compute tokens for candidate identifiers, so the search above fails, provided the key itself cannot be guessed. The key holder can still re-identify people.

Normalise the identifier first (trim spaces, use one letter case, one phone format) and record the rule. Any difference in spelling gives a different token, which splits one customer into two.

That moves the problem to **key management**:

- Generate the key randomly, for example with \`secrets.token_hex(32)\`. It gives 64 text characters, so it fits in an environment variable; call \`.encode()\` before passing it to \`hmac\`. Never use a word, phrase or project name: an attacker who knows one person's identifier and token can test guessed keys offline.
- Store the key in a secrets manager, never in code, notebooks or the dataset (the demonstration's readable, hard-coded keys are for illustration only).
- Restrict who and what can use it: usually only the pipeline step that pseudonymises.
- Use **different keys for different purposes**. If the marketing and research datasets share a key, their tokens match and the datasets can be joined, which may break the purpose limits you promised. A per-purpose key stops joins on the token; also remove shared identifiers such as order ids, which would still link the datasets.
- Plan rotation: changing the key changes every token, which breaks longitudinal analysis, so decide in advance how re-keying is done.

Truncating the token (16 hex characters here) keeps it short. Check that collisions are acceptably unlikely for the number of people you hold; 64 bits is ample for millions of identifiers.

## What pseudonymisation does not do

Pseudonymised data is still **personal data**. The key holder can re-identify everyone, and the remaining columns can identify people on their own: a token with a rare postcode, an exact birth date and a job title may point at one person. Pseudonymisation reduces risk inside an organisation; it is not anonymisation and does not make data safe to publish. Treat pseudonymised tables with the same access controls and retention rules as the originals, and pseudonymise as early as possible so that fewer systems ever see raw identifiers.

## Where it fits in a pipeline

The best place is at ingestion, in the minimising step from module 1: identifiers are replaced with tokens before data lands in the warehouse, and the raw values are kept only where a purpose needs them (for example, the support system that must email customers). Fields the analysis never needs, such as names, are dropped rather than pseudonymised.`,
          keyTerms: [
            { term: "Pseudonymisation", definition: "Replacing direct identifiers with consistent tokens; the data remains personal data." },
            { term: "Brute-force search", definition: "Computing the hash of every candidate input until one matches a target hash." },
            { term: "HMAC", definition: "A keyed hash: tokens can only be computed by someone who holds the secret key." },
            { term: "Per-purpose key", definition: "A separate pseudonymisation key for each use, so datasets for different purposes cannot be joined on the token." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Keyed pseudonymisation",
            prompt: `Write \`pseudonymise(records, field, key)\`.

- \`records\` is a list of dictionaries; \`field\` names the identifier column; \`key\` is a \`bytes\` secret.
- Return **new** dictionaries in which \`field\` is replaced by the first 16 hex characters of \`hmac.new(key, value.encode(), hashlib.sha256).hexdigest()\`, where \`value\` is the original value converted to a string.
- Do not modify the input records. Leave other fields unchanged.`,
            starter: `import hashlib, hmac

def pseudonymise(records, field, key):
    out = []
    for r in records:
        r[field] = hashlib.sha256(str(r[field]).encode()).hexdigest()[:16]
        out.append(r)
    return out
`,
            solution: `import hashlib, hmac

def pseudonymise(records, field, key):
    out = []
    for r in records:
        token = hmac.new(key, str(r[field]).encode(), hashlib.sha256).hexdigest()[:16]
        out.append({**r, field: token})
    return out
`,
            tests: [
              { name: "same input and key give the same token", check: `pseudonymise([{"m": "204718"}], "m", b"k1") == pseudonymise([{"m": "204718"}], "m", b"k1")` },
              { name: "token is a keyed HMAC, not a plain hash", check: `pseudonymise([{"m": "204718"}], "m", b"k1")[0]["m"] != __import__("hashlib").sha256(b"204718").hexdigest()[:16]` },
              { name: "token matches the specified HMAC", check: `pseudonymise([{"m": 42}], "m", b"k1")[0]["m"] == __import__("hmac").new(b"k1", b"42", "sha256").hexdigest()[:16]` },
              { name: "different keys give different tokens", check: `pseudonymise([{"m": "204718"}], "m", b"k1")[0]["m"] != pseudonymise([{"m": "204718"}], "m", b"k2")[0]["m"]` },
              { name: "input records are not modified and other fields are kept", check: `(lambda rs: (pseudonymise(rs, "m", b"k")[0]["basket"], rs[0]["m"]))([{"m": "1", "basket": 3}]) == (3, "1")` },
            ],
            hints: ["`{**r, field: token}` builds a new dictionary with one field replaced.", "Convert the value with `str(...)` before encoding."],
          },
          check: [
            {
              type: "scenario",
              prompt: "What is wrong with this pseudonymisation?",
              scenario: "A team shares a research extract in which UK mobile numbers are replaced by their SHA-256 hashes. They argue that SHA-256 is one-way, so the extract contains no phone numbers.",
              options: [
                "SHA-256 is broken and should be replaced by a newer hash",
                "Hash every possible mobile number and match: the space is small",
                "The hashes are too long to store efficiently",
                "Hashed values cannot be joined across tables",
              ],
              answer: 1,
              feedback: [
                "SHA-256 is not broken; the weakness is that the inputs are guessable, which no unkeyed hash can fix.",
                "Correct. There are few enough possible numbers to hash them all. Use a keyed HMAC with a secret key instead.",
                "Length is a storage detail and has nothing to do with re-identification.",
                "Identical inputs give identical hashes, so joins work; that is not the problem.",
              ],
              explain: "Unkeyed hashes of small identifier spaces can be reversed by hashing every candidate.",
            },
            {
              type: "multi",
              prompt: "Which statements about HMAC pseudonymisation are true? Select all that apply.",
              options: [
                "Without the key, tokens cannot be computed for candidate identifiers",
                "The resulting table is anonymous and can be published",
                "Using one key for two unrelated purposes lets the two datasets be joined",
                "Rotating the key changes every token",
                "Other columns can no longer identify anyone",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Correct. The secret key is what defeats brute-force searches.",
                "Pseudonymised data is still personal data; the key holder can re-identify, and other columns may identify people.",
                "Correct. Shared keys give matching tokens; per-purpose keys prevent this.",
                "Correct. That breaks links with older data unless re-keying is planned.",
                "Quasi-identifiers such as postcode and birth date can still single people out.",
              ],
              explain: "HMAC stops brute-force re-identification by outsiders, but the data remains personal and linkable by key holders.",
            },
          ],
          takeaways: [
            "Plain hashes of identifiers can be reversed by hashing every candidate value.",
            "Normalise identifiers, then use HMAC with a randomly generated, per-purpose key held in a secrets manager.",
            "Pseudonymised data is still personal data and needs the same protection.",
          ],
          resources: [
            { title: "hmac (Python documentation)", url: "https://docs.python.org/3/library/hmac.html", note: "The keyed-hash module used in this lesson" },
          ],
        },
        {
          id: "access-control-secrets-encryption",
          title: "Access control, secrets and encryption",
          objectives: [
            "Apply least privilege with default-deny, role-based column access",
            "Keep secrets out of code, logs and datasets",
            "Explain what encryption at rest and in transit protect against, and what they do not",
          ],
          body: `A warehouse concentrates data from across an organisation in one place, which is exactly what makes it useful and exactly what makes it a target. Security for data pipelines rests on three habits: give each person and process only the access they need, keep credentials secret, and encrypt data where it travels and rests.

## Least privilege and default deny

**Least privilege** means every user, service account and pipeline task gets the minimum access its job needs. In practice:

- **Roles, not individuals.** Grant access to roles ("analyst", "support") and put people in roles. Auditing "who can see emails?" becomes one query instead of a hunt.
- **Default deny.** Anything not explicitly granted is refused. A new column or a new role sees nothing until someone decides otherwise. This is the same fail-safe idea as the allow-list in module 1.
- **Column- and row-level controls.** Analysts may need orders but not email addresses; a regional team may need only its region's rows. Most warehouses support views or policies for both.
- **Separate pipeline identities.** The task that extracts from the shop database needs read access to it and write access to the raw layer, nothing more. A compromised task should not be able to read HR data.

\`\`\`python
# Demonstrated (Python 3.13)
import re

ROLES = {
    "analyst": {"order_id", "order_date", "country", "amount_pence"},
    "support": {"order_id", "order_date", "email", "amount_pence"},
}
row = {"order_id": 77, "order_date": "2026-12-01", "email": "kim@example.com",
       "country": "GB", "amount_pence": 1299}

def view_for(role, row):
    allowed = ROLES.get(role, set())          # unknown role -> sees nothing
    return {k: v for k, v in row.items() if k in allowed}

print("analyst:", view_for("analyst", row))
print("support:", view_for("support", row))
print("intern :", view_for("intern", row))

SECRET = re.compile(r"(password|token|api_key)=\\S+", re.IGNORECASE)
log_line = "connect host=db.internal user=etl password=hunter2 timeout=30"
print("log:", SECRET.sub(r"\\1=[REDACTED]", log_line))
\`\`\`

\`\`\`text
analyst: {'order_id': 77, 'order_date': '2026-12-01', 'country': 'GB', 'amount_pence': 1299}
support: {'order_id': 77, 'order_date': '2026-12-01', 'email': 'kim@example.com', 'amount_pence': 1299}
intern : {}
log: connect host=db.internal user=etl password=[REDACTED] timeout=30
\`\`\`

The analyst sees country but not email; support sees email because it must contact customers; an unknown role sees nothing. In a real warehouse you would express this with grants and views rather than Python, but the design decisions are the same.

## Secrets

Pipelines hold **secrets**: database passwords, API tokens, pseudonymisation keys. The common failures are mundane: a password committed to git, a token printed in a debug log, a connection string saved in a shared notebook. Once a secret is in version control history, deleting the line does not remove it; you have to **rotate** it (issue a new one and revoke the old).

Good practice:

- Load secrets at run time from a **secrets manager** or the orchestrator's secret store, injected as environment variables or files with restricted permissions.
- Never log configuration objects wholesale. Redact known secret patterns from logs, as the last line of the demonstration does, as a safety net rather than the main control.
- Give each pipeline its own credentials, so one leak can be revoked without stopping everything.

\`\`\`python
# Illustrative (not run): reads a secret injected by the deployment environment
import os

db_password = os.environ["ORDERS_DB_PASSWORD"]   # fails loudly if missing; never hard-coded
\`\`\`

## Encryption

**Encryption in transit** (TLS) protects data moving between systems from being read on the network. **Encryption at rest** protects stored files and disks if the storage itself is stolen or mishandled. Both are standard in cloud services and should simply be on.

The misconception is that encryption makes data access safe. Encryption at rest does nothing against a user or service that is allowed to read the table: the platform decrypts the data for them automatically. It protects against lost disks and some storage-layer mistakes, not against over-broad permissions or a leaked analyst password. Access control and minimisation do that work.

## Audit and review

Keep **access logs** (who queried which table, when) and review grants regularly: people change teams, and old access lingers. Logs of access to personal data are themselves sensitive and need their own retention rule.`,
          keyTerms: [
            { term: "Least privilege", definition: "Giving each user or process only the access its task requires." },
            { term: "Default deny", definition: "Refusing any access that has not been explicitly granted." },
            { term: "Secret rotation", definition: "Replacing a credential with a new one and revoking the old one." },
            { term: "Encryption at rest", definition: "Encrypting stored data so stolen disks or files cannot be read without keys." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Redact secrets from log lines",
            prompt: `Write \`redact(line)\` that replaces the **value** of any \`key=value\` pair whose whole key is \`password\`, \`token\`, \`api_key\` or \`secret\` (in any letter case; \`max_token\` is a different key) with \`[REDACTED]\`, keeping the key as written. Pairs are separated by whitespace, and \`x-token\` and \`page.token\` are different keys too. A value runs until the next whitespace or the end of the line. Everything else in the line stays the same.

This exact-key rule is for practice. A real log filter should also cover keys such as \`db.password\` and secrets inside URLs.`,
            starter: `def redact(line):
    return line.replace("password", "[REDACTED]")
`,
            solution: `import re

PATTERN = re.compile(r"(?<!\\S)(password|token|api_key|secret)=\\S*", re.IGNORECASE)

def redact(line):
    return PATTERN.sub(lambda m: m.group(1) + "=[REDACTED]", line)
`,
            tests: [
              { name: "redacts a password value", check: `redact("user=etl password=hunter2 timeout=30") == "user=etl password=[REDACTED] timeout=30"` },
              { name: "keeps the key's letter case", check: `redact("API_KEY=abc123") == "API_KEY=[REDACTED]"` },
              { name: "handles several secrets in one line", check: `redact("token=t1 secret=s2 host=x") == "token=[REDACTED] secret=[REDACTED] host=x"` },
              { name: "leaves other keys alone", check: `redact("user=etl host=db timeout=30") == "user=etl host=db timeout=30"` },
              { name: "does not redact keys that merely end with a secret word", check: `redact("max_token=4096 host=db") == "max_token=4096 host=db"` },
              { name: "treats hyphenated and dotted keys as different keys", check: `redact("x-token=9 page.token=4 token=t1") == "x-token=9 page.token=4 token=[REDACTED]"` },
            ],
            hints: ["A regular expression with a group for the key lets you rebuild `key=[REDACTED]`.", "`\\S*` matches up to the next whitespace; `(?<!\\S)` requires the key to start the line or follow a space."],
          },
          check: [
            {
              type: "single",
              prompt: "A database password was committed to a git repository last month and removed in the next commit. What must happen now?",
              options: [
                "Nothing; the line has already been deleted",
                "Rotate the password and revoke the old one",
                "Make the repository private",
                "Encrypt the database disk",
              ],
              answer: 1,
              feedback: [
                "The password is still in the repository history and in every clone.",
                "Correct. Assume the secret is exposed: issue a new one, revoke the old, and move secrets to a secrets manager.",
                "Privacy of the repository does not help anyone who has already cloned it, and history is still readable to members.",
                "Disk encryption does not stop someone logging in with a valid password.",
              ],
              explain: "A committed secret is compromised. Rotation is the only real fix.",
            },
            {
              type: "scenario",
              prompt: "Does encryption at rest address the auditor's concern?",
              scenario: "An auditor notes that 300 analysts can query a table containing customer email addresses, though none of their reports use emails. The team replies that the warehouse is encrypted at rest.",
              options: [
                "Yes: the data is unreadable without keys",
                "Yes, as long as TLS is also enabled",
                "No: authorised queries are decrypted automatically",
                "No: encryption at rest should be replaced by hashing",
              ],
              answer: 2,
              feedback: [
                "The platform decrypts data for any user with permission, so the analysts can read every email.",
                "TLS protects data on the network; it does not limit who may query the table.",
                "Correct. Remove the email column from the analysts' view or pseudonymise it; encryption does not limit permitted access.",
                "Hashing is not a replacement for encryption, and plain hashes of emails can often be reversed.",
              ],
              explain: "Encryption protects against stolen storage. Over-broad access is fixed with least privilege and minimisation.",
            },
          ],
          takeaways: [
            "Grant access by role with default deny, down to columns and rows where needed.",
            "Keep secrets in a secrets manager; rotate any secret that reaches code or logs.",
            "Encryption protects storage and networks, not data from users who are allowed to read it.",
          ],
        },
        {
          id: "cost-and-scale",
          title: "Cost and scale: when not to use distributed tools",
          objectives: [
            "Estimate the memory a dataset needs and reduce it with appropriate types",
            "Decide whether a workload needs distributed processing",
            "Weigh the operational cost of tools against the size of the problem",
          ],
          body: `Distributed processing engines such as Apache Spark split work across many machines. They are essential for some workloads and a large, avoidable cost for many others. A useful habit for a data engineer is to measure the actual size of the problem before choosing the tool.

## Measure first

Data that sounds big is often small. "A million events a day" may be tens of megabytes. Measure the in-memory size of a realistic sample and scale it up. The demonstration generates one million synthetic events and measures them with pandas:

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, pandas 3.1)
import numpy as np
import pandas as pd

rng = np.random.default_rng(0)
n = 1_000_000
events = pd.DataFrame({
    "user_id": rng.integers(0, 50_000, n),
    "country": rng.choice(["GB", "FR", "DE", "ES", "IT"], n),
    "amount_pence": rng.integers(100, 10_000, n),
})
mb = lambda df: df.memory_usage(deep=True).sum() / 1e6
print(f"rows: {len(events):,}  memory: {mb(events):.0f} MB")

compact = events.astype({"user_id": "int32", "country": "category", "amount_pence": "int32"})
print(f"after dtype tuning: {mb(compact):.0f} MB")

by_country = compact.groupby("country", observed=True)["amount_pence"].sum()
print(by_country.sort_index().to_dict())
\`\`\`

\`\`\`text
rows: 1,000,000  memory: 67 MB
after dtype tuning: 9 MB
{'DE': 1010802958, 'ES': 1008079010, 'FR': 1012687146, 'GB': 1009918258, 'IT': 1011339196}
\`\`\`

A million rows took 67 MB, and choosing sensible types (32-bit integers where the values fit, and a **categorical** type for the repeated country codes) cut that to 9 MB. The first figure was measured without pyarrow. With pyarrow installed, pandas 3 stores text more compactly and it is about 26 MB. A laptop with 16 GB of memory could hold hundreds of millions of such rows. Storing the same data in a compressed columnar format on disk is typically smaller again.

## When a single machine is enough

For most batch pipelines that serve one organisation's reporting, a single machine running pandas, a columnar file format, or an in-process analytical database (DuckDB and SQLite are examples) is enough, and it is much cheaper to build, test and debug. Partitioning by date (module 3) means each run handles one day, which is usually far smaller than the full history.

Signs that a single machine *is* the right choice:

- a day's (or a run's) data fits comfortably in memory after sensible typing;
- runs finish well within their time window;
- the team is small and operational time is the scarce resource.

## When distribution is justified

Distributed engines earn their cost when the data per run genuinely exceeds one machine (many terabytes, or wide joins over years of fine-grained events), when the work must finish faster than one machine can manage, or when an organisation already runs a shared platform that makes them cheap to use.

The misconception is that distributed tools are a free upgrade that "scales for later". They add real costs: cluster configuration, slower start-up, harder debugging when one partition of the work fails, data shuffled across a network, and cloud bills that grow with idle clusters. Choosing them early for a small problem spends that cost for nothing. Design for the data you have, with clean partitioning and idempotent tasks, and the pipeline will move to a bigger engine later with far less rework than you might expect.

## Cost is part of the design

Cloud warehouses often bill by data scanned or compute time. The habits from earlier modules are also cost controls:

- **Read only the columns you need** (columnar formats, no \`SELECT *\` in production queries).
- **Filter by partition** so queries skip irrelevant days.
- **Process incrementally** rather than recomputing all history every night.
- **Keep less**: minimisation and retention shrink storage and every scan over it.

Before adding infrastructure, write down the expected data volume per run, the time window and the monthly cost. If you cannot fill in those numbers, measure before you build.

## Limitations of the estimate

Measurements on a sample can mislead. String columns vary in length, real data has skew (one customer with millions of events), and joins can multiply rows. Measure on realistic samples, include the largest expected day, and leave headroom.`,
          keyTerms: [
            { term: "Distributed processing", definition: "Splitting computation across several machines, as Apache Spark does." },
            { term: "Categorical type", definition: "Storing repeated values once and referring to them by small integer codes, saving memory." },
            { term: "Data skew", definition: "Uneven distribution of data, such as one key holding far more rows than others." },
          ],
          exercise: {
            type: "classify",
            title: "Single machine or distributed?",
            prompt: "For each workload, decide whether a single machine is enough or a distributed engine is justified. Assume ordinary hardware with 16 to 64 GB of memory.",
            categories: ["Single machine is enough", "Distributed is justified"],
            items: [
              { text: "Daily sales from 2,000 shops, about 400,000 rows per day", category: "Single machine is enough" },
              { text: "Joining five years of second-by-second sensor readings from 50,000 machines, tens of terabytes", category: "Distributed is justified" },
              { text: "A weekly HR report over 3,000 employees", category: "Single machine is enough" },
              { text: "Rebuilding a recommendation feature table from petabytes of clickstream each night", category: "Distributed is justified" },
              { text: "A 9 GB CSV export that is processed once a month", category: "Single machine is enough" },
              { text: "Deduplicating 200 GB of new events per hour within a 15-minute window", category: "Distributed is justified" },
            ],
            explain: "Distribution is justified by data per run that exceeds one machine or by deadlines one machine cannot meet. Hundreds of thousands of rows, or even several gigabytes processed in batches, fit on a single machine.",
          },
          check: [
            {
              type: "single",
              prompt: "A team plans a Spark cluster for a pipeline that processes about 2 GB of new data per day in a nightly batch with a six-hour window. What should you suggest first?",
              options: [
                "Measure the data, then try a single machine",
                "Start with the cluster in case data grows",
                "Switch to a streaming engine instead",
                "Buy more storage for the warehouse",
              ],
              answer: 0,
              feedback: [
                "Correct. 2 GB per nightly run is very likely to fit on one machine, which is cheaper to build and operate.",
                "Growth may never come, and a well-partitioned pipeline can move to a cluster later.",
                "A nightly batch has no latency requirement that streaming would meet better.",
                "Storage is not the constraint described.",
              ],
              explain: "Measure the real size of the problem before paying the operational cost of distribution.",
            },
          ],
          takeaways: [
            "Measure the in-memory size of realistic data before choosing tools.",
            "Sensible types such as smaller integers and categoricals often shrink data many times over.",
            "Distribution is justified by data or deadlines one machine cannot handle, not by habit.",
          ],
        },
        {
          id: "data-incidents-and-limitations",
          title: "Data incidents and limitations",
          objectives: [
            "Scope a data incident: which partitions, tables and consumers are affected",
            "Respond in order: contain, assess, repair, communicate and learn",
            "Write an honest limitations statement for a dataset",
          ],
          body: `Every pipeline eventually publishes something wrong. A deployment introduces a bug, a source changes without notice, a backfill double-counts. What separates a trustworthy data team from an untrustworthy one is not the absence of incidents but how quickly they are found, how precisely their impact is known, and how honestly they are communicated.

## A response sequence

1. **Contain.** Stop the damage spreading: pause the failing job, stop publication of affected tables, or mark dashboards as under investigation. Do not start "fixing" data until you know the scope.
2. **Assess scope.** Which partitions were written by the faulty code or from the bad input? Which tables, reports and models consumed them? Run manifests and lineage (module 4) answer this; without them, you are guessing.
3. **Repair.** Fix the cause, then rebuild the affected partitions and everything downstream. Idempotent, partitioned tasks make this a backfill rather than a manual clean-up.
4. **Communicate.** Tell consumers what was wrong, for which period, by roughly how much, and what has been corrected. Revised figures should be labelled as revised.
5. **Learn.** Write a short, blameless review: what happened, why the existing tests and monitors did not catch it, and what will catch it next time.

If personal data was exposed (for example, an extract with emails sent to the wrong team), the incident is also a privacy incident. Organisations usually have legal duties and deadlines for assessing and reporting those; involve whoever is responsible for data protection immediately rather than handling it inside the data team.

## Scoping in practice

\`\`\`python
# Demonstrated (Python 3.13)
from datetime import datetime

deploy_bad = datetime.fromisoformat("2026-12-03T14:00")
deploy_fix = datetime.fromisoformat("2026-12-05T10:30")
runs = [  # (partition, run time, rows written)
    ("2026-12-02", "2026-12-03T02:00", 1040), ("2026-12-03", "2026-12-04T02:00", 1012),
    ("2026-12-04", "2026-12-05T02:00", 998), ("2026-12-05", "2026-12-06T02:00", 1021),
]
affected = [p for p, t, _ in runs if deploy_bad <= datetime.fromisoformat(t) < deploy_fix]
rows = sum(r for p, _, r in runs if p in affected)
print("partitions written by the faulty code:", affected)
print("rows to rebuild:", rows)
downstream = {"fact_orders": ["daily_revenue", "churn_features"], "daily_revenue": ["board_dashboard"]}
impact, todo = [], ["fact_orders"]
while todo:
    t = todo.pop(0)
    for d in downstream.get(t, []):
        impact.append(d)
        todo.append(d)
print("tables to rebuild after fact_orders:", impact)
\`\`\`

\`\`\`text
partitions written by the faulty code: ['2026-12-03', '2026-12-04']
rows to rebuild: 2010
tables to rebuild after fact_orders: ['daily_revenue', 'churn_features', 'board_dashboard']
\`\`\`

The faulty code was live from 14:00 on 3 December until 10:30 on 5 December. The partition *for* 2 December was written before the bad deploy and the partition for 5 December after the fix, so only two partitions need rebuilding, not "everything since the 2nd". The lineage walk then lists every downstream table, including a churn feature table: a model trained on it during those days may need retraining too. Precise scoping like this turns a vague "data was wrong last week" into a specific, finite repair.

A common misconception is that the quickest repair is to patch the numbers directly in the published tables. Hand edits are not reproducible, are overwritten by the next rebuild, and leave no lineage. Fix the code or input and rebuild.

## Limitations statements

Every dataset you publish has limits that consumers cannot see from the data. Write them down, next to the data, in plain language. A useful limitations statement covers:

- **Coverage**: what is and is not included (for example, marketplace orders are excluded; data starts in March 2025).
- **Known quality issues**: quarantine rates, fields with missing values, sources that send local times without offsets.
- **Timeliness**: freshness service level and how late data is handled; whether recent days are provisional.
- **Definitions**: what counts as an "active customer" or "revenue" (before or after refunds?).
- **Privacy constraints**: which fields are pseudonymised, what may not be joined, retention limits.
- **Appropriate use**: questions the data can and cannot answer. A table of orders cannot tell you why customers left.

The capstone asks you to write one. It is one of the most valuable things a data engineer produces, because it stops reasonable people from drawing confident conclusions from data that cannot support them.`,
          keyTerms: [
            { term: "Data incident", definition: "Any event in which published data is wrong, missing, late or exposed to the wrong people." },
            { term: "Blameless review", definition: "An incident write-up that focuses on causes and fixes in systems and processes rather than on individuals." },
            { term: "Limitations statement", definition: "A plain-language description of a dataset's coverage, quality issues, timeliness, definitions and appropriate uses." },
          ],
          exercise: {
            type: "reflect",
            title: "Write an incident summary and limitations note",
            prompt: `A deployment on Tuesday changed the currency conversion step so that euro orders were recorded in cents instead of euros as whole units, overstating euro revenue a hundredfold. It was noticed on Thursday morning when a dashboard showed France as the top market by far. The fact table feeds a daily revenue table, a board dashboard and a churn feature table.

Write (1) a short incident summary for the dashboard's users and (2) two or three lines you would add to the fact table's limitations statement afterwards.`,
            guidance: `A strong answer:

- **Contains before fixing**: says the dashboard was marked as under investigation and the job paused.
- **States scope precisely**: which partitions (those written between Tuesday's deploy and the fix), which currency, roughly how large the error was, and which downstream tables were rebuilt, including the churn features.
- **Explains the repair**: code fixed, affected partitions rebuilt by backfill, downstream tables rebuilt, figures labelled as revised.
- **Is honest and specific**, without blame or vague reassurance.
- **Adds a prevention step**: for example, a reconciliation of revenue by currency against the source, or a volume-of-revenue monitor per country.
- **Limitations lines** mention the revised period and any remaining known issues, such as how currency conversion rates are chosen.`,
          },
          check: [
            {
              type: "single",
              prompt: "Faulty code ran from 14:00 on 3 December until 10:30 on 5 December. Nightly runs at 02:00 write the previous day's partition. Which partitions were written by the faulty code?",
              options: [
                "2 December to 5 December",
                "3 and 4 December",
                "Only 3 December",
                "Every partition since the start of the month",
              ],
              answer: 1,
              feedback: [
                "The 2 December partition was written at 02:00 on the 3rd, before the deploy, and the 5 December partition after the fix.",
                "Correct. The runs at 02:00 on the 4th and 5th wrote the 3 and 4 December partitions while the faulty code was live.",
                "The run at 02:00 on 5 December, which wrote 4 December, was also before the fix at 10:30.",
                "Rebuilding everything wastes effort and hides how precisely the incident is understood.",
              ],
              explain: "Scope by when each partition was written relative to the faulty code's live window.",
            },
            {
              type: "multi",
              prompt: "Which belong in a dataset's limitations statement? Select all that apply.",
              options: [
                "Marketplace orders are excluded from this table",
                "Figures for the last two days are provisional and may be revised",
                "The names of the engineers who built the pipeline",
                "Customer ids are pseudonymised and may not be joined to marketing data",
                "The table uses a columnar file format",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct. Coverage gaps change what conclusions are valid.",
                "Correct. Timeliness and revision policy affect how recent figures should be used.",
                "Ownership belongs in a catalogue entry, but it is not a limitation of the data.",
                "Correct. Privacy constraints limit appropriate use.",
                "The storage format matters to engineers, not to whether a conclusion is valid.",
              ],
              explain: "Limitations describe coverage, quality, timeliness, definitions, privacy constraints and appropriate use.",
            },
          ],
          takeaways: [
            "Contain first, then scope precisely using manifests and lineage, then repair by rebuilding.",
            "Never hand-edit published numbers; fix the cause and rebuild affected partitions and downstream tables.",
            "Publish an honest limitations statement with every dataset.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "Which approach should the team use for the customer identifier?",
            scenario: "Researchers need to follow the same customers across a year of orders without seeing email addresses. The marketing team, which uses the same warehouse, must not be able to link the research data to its campaign lists.",
            options: [
              "SHA-256 of the email address",
              "HMAC of the email with a research-only secret key",
              "Replace each email with a random token generated fresh on every run",
              "Keep the email but restrict the column to researchers",
            ],
            answer: 1,
            feedback: [
              "Plain hashes of emails can be reversed by hashing known addresses, and marketing could compute the same hashes to link datasets.",
              "Correct. Consistent tokens allow following customers; a separate key stops outsiders and other teams computing or matching them.",
              "Fresh random tokens differ each run, so the same customer cannot be followed over the year.",
              "Researchers would still see the email addresses they do not need.",
            ],
            explain: "A per-purpose HMAC key gives consistent, non-reversible, non-linkable tokens.",
          },
          {
            type: "multi",
            prompt: "Which measures reduce the risk of a pipeline's database password leaking? Select all that apply.",
            options: [
              "Loading it at run time from a secrets manager",
              "Redacting known secret patterns from logs",
              "Hard-coding it in a private repository",
              "Giving each pipeline its own credentials",
              "Printing the full configuration at start-up for debugging",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct. The secret never appears in code or notebooks.",
              "Correct, as a safety net in case something prints a secret.",
              "Private repositories are cloned, forked and shared; the secret stays in history.",
              "Correct. One leaked credential can be revoked without affecting other pipelines.",
              "Printing configuration is a common way secrets end up in logs.",
            ],
            explain: "Keep secrets out of code and logs, and scope credentials narrowly.",
          },
          {
            type: "single",
            prompt: "One million rows of events use 67 MB in pandas. The daily batch is about 3 million rows. What does this suggest?",
            options: [
              "A distributed engine is required",
              "The batch fits comfortably on a single machine",
              "The data must be streamed",
              "The data must be sampled before processing",
            ],
            answer: 1,
            feedback: [
              "Around 200 MB per day is far below what one machine can hold.",
              "Correct. A few hundred megabytes is small for ordinary hardware, especially after sensible typing.",
              "Size alone does not create a latency requirement.",
              "Sampling would make the results approximate for no reason.",
            ],
            explain: "Scale the measured sample size up to the real run size before choosing tools.",
          },
          {
            type: "order",
            prompt: "Order the steps of a data incident response.",
            items: [
              "Pause the job and mark affected dashboards as under investigation",
              "Use run manifests and lineage to list affected partitions and tables",
              "Fix the cause and rebuild affected partitions and downstream tables",
              "Tell consumers what was wrong, for which period, and what was revised",
              "Write a blameless review with a new test or monitor",
            ],
            explain: "Contain, assess scope, repair, communicate, then learn.",
          },
          {
            type: "fill",
            prompt: "In data protection law, replacing identifiers with stand-ins that the key holder can still link back to people is called ____, and the result is still personal data.",
            accept: ["pseudonymisation", "pseudonymization"],
            explain: "Pseudonymisation reduces exposure of identifiers but does not anonymise data.",
          },
          {
            type: "debug",
            prompt: "This access check is meant to be default-deny, but an unknown role sees every column. Click the faulty line.",
            language: "python",
            code: "ROLES = {'analyst': {'order_id', 'country'}}\n\ndef view_for(role, row):\n    allowed = ROLES.get(role, set(row))\n    return {k: v for k, v in row.items() if k in allowed}",
            answerLine: 4,
            fix: "    allowed = ROLES.get(role, set())",
            explain: "Line 4 falls back to every column of the row for unknown roles. Default deny means the fallback must be an empty set.",
          },
        ],
      },
    },
  ],
  project: {
    title: "An idempotent e-commerce batch pipeline",
    brief: `You will build a small but complete batch pipeline for **generated** e-commerce data, using only Python (the standard library, plus pandas if you wish). No real customer data is involved, and nothing needs a server or cloud account.

**Scenario.** A shop's checkout writes order events as JSON Lines, one file per day. Events can be duplicated, arrive a day late, contain malformed values, and include customer emails. Analysts want a star schema for revenue reporting; a data scientist wants a customer table they can safely join to features. Your pipeline must be correct, safe to rerun and honest about its limits.

**Data.** Write a generator script that creates at least five days of events with a fixed random seed: about 500 to 2,000 events per day, each with \`event_id\`, \`order_id\`, \`line\`, \`customer_email\`, \`country\`, \`sku\`, \`category\`, \`quantity\`, \`unit_price_pence\`, \`status\`, an \`ordered_at\` (when the order was placed, which never changes) and an \`event_time\` (when this version of the line was created). Both times carry a UTC offset. Deliberately inject problems at known rates: exact duplicates, newer versions of the same order line, missing or negative quantities, unknown country codes, malformed JSON lines, and events that land in the next day's file.

**Pipeline.** Ingest one day at a time (the logical date is a parameter); parse and validate against a written contract; quarantine failures with reasons; deduplicate by \`(order_id, line)\` keeping the latest version by \`event_time\`, then \`event_id\`; normalise emails and pseudonymise them with HMAC and a key read from an environment variable; build \`dim_customer\`, \`dim_product\` and \`fact_order_line\`, rebuilding every order-date partition the day's data touches; run data tests; write a quality report and a run manifest. Keep one row per customer and one per product, taking attributes from the valid event with the greatest \`(event_time, event_id)\` among all days ingested so far, so that the dimensions do not depend on run order either.

**Dates.** Partition facts by the UTC date of \`ordered_at\`, not \`event_time\`. If a line is paid on day 1 and refunded on day 2, the refund replaces the line in day 1's partition, so the line is never counted twice.

**Where raw emails may live.** Quarantined records keep their original values so they can be fixed and replayed, and those values can include emails. Write them to a restricted folder with a stated retention period, separate from the published outputs (star schema, quality report and manifest).

**Proof.** Running the pipeline twice in a row for the same day must produce byte-identical outputs, so do not write the time of the run into them. Running all days in any order must produce byte-identical final tables (the star schema). Manifests and quality reports describe one run, so their contents may differ when the days run in a different order.`,
    requirements: [
      "A seeded generator creates at least five days of JSON Lines events with documented, injected defects",
      "Records are validated against a written contract; failures go to a restricted quarantine folder with machine-readable reasons and a stated retention period",
      "Duplicates are resolved by (order_id, line) using event time with a deterministic tie-breaker",
      "Emails are normalised by a documented rule, then replaced by HMAC tokens with a randomly generated key (for example, from `secrets.token_hex(32)`) read from an environment variable; no raw email reaches the published outputs",
      "The star schema has a documented grain, and revenue reconciles with the deduplicated valid events",
      "Late events update the partition of their order date, not the run date",
      "Data tests (unique, not null, accepted values, relationships) run before outputs are published",
      "Each run writes a quality report and a manifest with input and output fingerprints, code version, Python version and parameters",
      "Rerunning any day, or all days in a different order, gives identical final table fingerprints",
      "A README includes a limitations statement and instructions to reproduce the results",
    ],
    milestones: [
      {
        id: "generate-and-contract",
        title: "Generator and contract",
        description: "Write the seeded event generator with injected defects, and the data contract the pipeline will enforce.",
        checks: [
          "Running the generator twice with the same seed produces byte-identical files",
          "The README lists each injected defect and its approximate rate",
          "The contract states types, required fields, allowed values, the key and the missing-value markers",
        ],
      },
      {
        id: "ingest-validate-quarantine",
        title: "Ingest, validate and quarantine",
        description: "Parse JSON Lines defensively, validate each record, convert times to UTC and quarantine failures.",
        checks: [
          "Malformed lines are recorded with their line numbers, and wrongly typed JSON values (such as a list or 2.9 for quantity) are quarantined, without crashing the run",
          "Quarantine counts per rule match the injected defect rates within reason",
          "A batch threshold stops the run when failures exceed a stated limit",
        ],
      },
      {
        id: "dedup-pseudonymise-load",
        title: "Deduplicate, pseudonymise and load",
        description: "Keep the latest version per order line, replace emails with HMAC tokens, and load partitions idempotently.",
        checks: [
          "No (order_id, line) appears twice in the fact table",
          "Searching every published file (star schema, quality report, manifest) for an '@' character finds no raw email; quarantined raw records sit in a separate restricted folder with a stated retention period",
          "Running the same day twice in a row leaves output fingerprints unchanged",
        ],
      },
      {
        id: "star-schema-late-data",
        title: "Star schema and late data",
        description: "Build the dimensions and fact table, rebuild every order-date partition touched by a run, and reconcile revenue.",
        checks: [
          "The grain is stated in the README and a uniqueness test enforces it",
          "A late event for an order placed on day 2, found in day 3's file, changes day 2's partition",
          "Total revenue in the fact table equals the total from the deduplicated valid events",
        ],
      },
      {
        id: "tests-report-manifest",
        title: "Tests, quality report, manifest and limitations",
        description: "Add data tests, write the per-run quality report and manifest, and finish the README with a limitations statement.",
        checks: [
          "Deliberately breaking one record makes the matching data test fail",
          "The quality report shows received, quarantined, deduplicated and loaded counts per day",
          "Processing all days in reverse order produces the same final table fingerprints as in forward order",
        ],
      },
    ],
    testCases: [
      {
        name: "Idempotent rerun",
        steps: "Run the pipeline for day 3, record the output fingerprints, run day 3 again.",
        expected: "Every output fingerprint is identical and no table gains rows.",
      },
      {
        name: "Order independence",
        steps: "Delete all outputs, run days 1 to 5 in order and record fingerprints; delete outputs again and run days 5 to 1.",
        expected: "Final fingerprints of every table match between the two runs.",
      },
      {
        name: "Late event",
        steps: "Generate an event with an ordered_at on day 2 that appears only in day 3's file, then run days 2 and 3.",
        expected: "The event's revenue appears in day 2's partition, and the manifest for day 3 lists day 2 as a rebuilt partition.",
      },
      {
        name: "No raw identifiers",
        steps: "Search every file in the published output directory (not the restricted quarantine folder) for the '@' character and for one known generated email.",
        expected: "No matches; the same customer has the same token on every day.",
      },
      {
        name: "Quarantine reasons",
        steps: "Inject a record with quantity 0 and country 'XX' and run the day.",
        expected: "The record is in quarantine with both rule names listed, and it is not in the fact table.",
      },
    ],
    rubric: [
      {
        criterion: "Correctness and idempotency",
        levels: {
          excellent: "All test cases pass, including order independence, and revenue reconciles exactly.",
          proficient: "Reruns are idempotent and revenue reconciles; one edge case, such as late data, is handled only partly.",
          developing: "Reruns change outputs or revenue does not reconcile.",
        },
      },
      {
        criterion: "Data quality and testing",
        levels: {
          excellent: "Contract, quarantine with reasons, batch threshold and four kinds of data test, each shown to fail on broken data.",
          proficient: "Validation and quarantine work and the main data tests run, but some are not shown to fail.",
          developing: "Bad records are dropped silently or loaded, or there are no data tests.",
        },
      },
      {
        criterion: "Privacy and security",
        levels: {
          excellent: "Allow-listed fields, HMAC tokens with a key from the environment, no raw identifiers in published outputs, and a restricted quarantine folder with a stated retention period.",
          proficient: "Emails are pseudonymised with HMAC, but minimisation or key handling is incomplete.",
          developing: "Plain hashes, hard-coded keys or raw emails in published outputs.",
        },
      },
      {
        criterion: "Reproducibility and communication",
        levels: {
          excellent: "Manifests, fingerprints, a quality report per run, and a clear README with an honest limitations statement.",
          proficient: "Results can be reproduced from the README, but manifests or limitations are thin.",
          developing: "Results cannot be reproduced from the instructions, or limitations are missing.",
        },
      },
    ],
    estimatedMinutes: 600,
    stretch: [
      "Add a type 2 customer dimension that tracks country changes, rebuilt from each customer's full, sorted change history so that run order does not matter, and join facts to the version valid on the order date",
      "Build a point-in-time feature table of each customer's order count in the 30 days before a list of prediction dates",
      "Add volume and freshness monitors that compare each day with the previous days and write alerts to the quality report",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        prompt: "Which change gives identical results on every rerun?",
        scenario: "A pipeline keeps 'the most recently received' record per order id. Two reruns of the same day produce different revenue figures.",
        options: [
          "Pick by source timestamp, then sequence number",
          "Always start the job at the same time each night",
          "Use more retries on the extract task",
          "Load the records in parallel",
        ],
        answer: 0,
        feedback: [
          "Correct. The winner then depends only on data inside the records, not on arrival order.",
          "Arrival order can still vary between runs whatever time they start.",
          "Retries do not change which record wins.",
          "Parallel loading makes arrival order even less predictable.",
        ],
        explain: "Deterministic deduplication uses fields in the data, never arrival order.",
      },
      {
        type: "single",
        prompt: "Why might a pipeline choose JSON Lines rather than CSV for raw events?",
        options: [
          "It is smaller on disk than every columnar format",
          "It keeps basic types and isolates each record on its own line",
          "It stores dates as a native date type",
          "It lets a query read a single column without scanning the rest",
        ],
        answer: 1,
        feedback: [
          "JSON Lines is verbose text and usually larger than compressed columnar files.",
          "Correct. Strings, numbers and nulls survive, and one corrupt line does not break the others.",
          "JSON has no date type; dates are strings.",
          "That is a property of columnar formats such as Parquet, not of JSON Lines.",
        ],
        explain: "JSON Lines preserves basic types and makes records independent, which suits raw event logs.",
      },
      {
        type: "multi",
        prompt: "A new source starts sending a `date_of_birth` field. Which designs keep it out of the warehouse until someone decides it is needed? Select all that apply.",
        options: [
          "An allow-list of fields the purpose needs",
          "A contract that flags unknown fields instead of loading them",
          "Encrypting the warehouse at rest",
          "A deny-list written before the field existed",
          "Granting analysts access to every column by default",
        ],
        answers: [0, 1],
        feedback: [
          "Correct. Fields not on the list are dropped by default.",
          "Correct. Unknown fields become a reviewed contract change.",
          "Encryption protects storage; the field is still collected and readable by authorised users.",
          "A deny-list cannot name a field nobody knew about.",
          "This is the opposite of least privilege and does nothing to stop collection.",
        ],
        explain: "Fail-safe designs (allow-lists and strict contracts) exclude new fields by default.",
      },
      {
        type: "debug",
        prompt: "This guarded upsert should never let an older version overwrite a newer one. Click the faulty line.",
        language: "python",
        code: "def upsert(table, rows):\n    for r in rows:\n        old = table.get(r['order_id'])\n        if old is None or old['updated'] > r['updated']:\n            table[r['order_id']] = r\n    return table",
        answerLine: 4,
        fix: "        if old is None or r['updated'] > old['updated']:",
        explain: "Line 4 compares the wrong way round: it overwrites when the stored row is newer than the incoming one. The guard must write only when the incoming version is newer.",
      },
      {
        type: "single",
        prompt: "An event stamped 12:04 arrives when the watermark is at 12:11 and the watermark delay is 10 minutes. What should a pipeline that reports money do?",
        options: [
          "Ignore it; it is late",
          "Count it in the current hour, when it arrived",
          "Apply it to its own period, marked as revised",
          "Reset the watermark to 12:04",
        ],
        answer: 2,
        feedback: [
          "Dropping late events is acceptable only for approximate metrics, not for money.",
          "That puts the revenue in the wrong period.",
          "Correct. Rebuild or correct the period the event belongs to, and mark the figure as revised.",
          "Watermarks only move forward; moving them back would reopen every period.",
        ],
        explain: "Late events need an explicit policy; for financial figures that means revising the affected period.",
      },
      {
        type: "scenario",
        prompt: "What is the most likely cause of the inflated totals?",
        scenario: "After adding a type 2 customer dimension, revenue by region for customers who moved region is twice what it should be. Other customers' totals are correct.",
        options: [
          "The fact table has more than one grain",
          "The join matches on customer_id alone",
          "Region should be a type 1 attribute",
          "Revenue is stored in pence",
        ],
        answer: 1,
        feedback: [
          "Only customers with two versions are affected, which points at the dimension join, not the fact grain.",
          "Correct. Each fact matches both versions of a customer who moved, doubling their revenue.",
          "Type 1 would hide the doubling by rewriting history, which is a different problem.",
          "Integer pence is the safe choice and affects every customer equally.",
        ],
        explain: "Type 2 joins must select exactly one version per fact.",
      },
      {
        type: "code",
        prompt: "Complete the pandas call so each label row gets the latest feature snapshot computed before its prediction time.",
        language: "python",
        code: "pd.merge_asof(labels, features, left_on='as_of', right_on='computed_at',\n              by='customer_id', direction='____', allow_exact_matches=False)",
        accept: ["backward"],
        explain: "direction='backward' looks for the latest snapshot at or before as_of; allow_exact_matches=False makes it strictly before.",
      },
      {
        type: "scenario",
        prompt: "What should the incremental job do with the late rows?",
        scenario: "A nightly incremental job reads rows past its high-water mark. Tonight's rows include 40 with event dates three days ago.",
        options: [
          "Add them to tonight's partition",
          "Rebuild the partition for their event date as well as tonight's",
          "Discard them and advance the mark",
          "Run a full rebuild of all history every night from now on",
        ],
        answer: 1,
        feedback: [
          "They would be counted on the wrong day, leaving their real day short.",
          "Correct. Every partition touched by new rows is rebuilt from all of its data.",
          "Discarding real orders makes historical revenue permanently wrong.",
          "A full rebuild is correct but expensive; rebuilding touched partitions gives the same result.",
        ],
        explain: "Route rows to event-date partitions and rebuild each partition that received data.",
      },
      {
        type: "order",
        prompt: "Order these tasks of a backfill after fixing a bug in `dim_product`.",
        items: [
          "List dim_product and every task downstream of it",
          "Confirm the listed tasks are idempotent and partitioned by date",
          "Run one week first and reconcile counts with the existing data",
          "Run the remaining range with limited concurrency",
          "Tell consumers which historical figures changed and why",
        ],
        explain: "Choose the tasks, check they are safe to rerun, trial a small range, run the rest carefully, then communicate.",
      },
      {
        type: "multi",
        prompt: "Which checks would catch a source that silently starts sending empty files? Select all that apply.",
        options: [
          "Freshness measured from the newest event time in the table",
          "A volume check comparing today's rows with recent days",
          "A uniqueness test on order_id",
          "An orchestrator alert when the job's status is 'failed'",
          "A reconciliation of daily totals against the source system",
        ],
        answers: [0, 1, 4],
        feedback: [
          "Correct. The newest event time stops advancing.",
          "Correct. Zero rows is far outside the normal range.",
          "An empty table has no duplicates, so the test passes.",
          "The job succeeds while loading nothing, so no failure alert fires.",
          "Correct. The source shows orders that the warehouse does not.",
        ],
        explain: "Data-level monitors and reconciliation catch what job status and table-internal tests cannot.",
      },
      {
        type: "single",
        prompt: "Which pair of runs should produce identical output fingerprints in a reproducible pipeline?",
        options: [
          "Same input data and code, different logical dates",
          "Same input data, code and parameters, run a month apart",
          "Same code and parameters, after the source corrected some records",
          "Same input data and parameters, after a bug fix in the code",
        ],
        answer: 1,
        feedback: [
          "A different logical date processes a different period, so outputs should differ.",
          "Correct. Identical inputs, code and parameters must give identical outputs, whenever they run.",
          "Corrected input data is different data, so the output should change.",
          "A code change is expected to change outputs; that is what the manifest records.",
        ],
        explain: "Outputs are determined by input data, code version and parameters; run time must not matter.",
      },
      {
        type: "scenario",
        prompt: "Which response addresses the finding?",
        scenario: "A review finds that a shared research table stores `sha256(phone_number)` as its customer key. The table is used by three teams.",
        options: [
          "Truncate the hash to 16 characters",
          "Add a public salt to the phone number before hashing",
          "HMAC the number with a secret, research-only key",
          "Encrypt the table at rest",
        ],
        answer: 2,
        feedback: [
          "A shorter plain hash can still be matched by hashing every phone number.",
          "Anyone who knows a public salt can include it in the brute-force search.",
          "Correct. Without the secret key, tokens cannot be computed for candidate numbers, and a per-purpose key stops linking.",
          "Authorised users still read the reversible hashes; encryption does not change that.",
        ],
        explain: "Only a secret key defeats brute-force re-identification of small identifier spaces.",
      },
      {
        type: "fill",
        prompt: "Giving each user or process only the access its task requires, with anything not granted refused, is the principle of least ____.",
        accept: ["privilege"],
        explain: "Least privilege with default deny limits the damage from mistakes and compromised accounts.",
      },
      {
        type: "short",
        prompt: "A faulty deployment overstated revenue for two days. Describe how you would scope and repair the incident, and what you would tell the dashboard's users.",
        modelAnswer: "First pause the job and mark the dashboard as under investigation. Use the run manifests to find the partitions written while the faulty code was live, and lineage to list downstream tables, reports and models built from them. Fix the code, rebuild the affected partitions with an idempotent backfill, then rebuild the downstream tables; do not hand-edit published numbers. Tell users which period was wrong, roughly by how much, that the figures are now revised, and what new test or monitor will catch the problem next time.",
        keyPoints: [
          "Contain first: pause the job and flag the dashboard",
          "Scope using manifests and lineage, including downstream tables and models",
          "Repair by fixing the cause and rebuilding partitions, not by hand-editing numbers",
          "Communicate the period, size of the error and revision honestly, with a prevention step",
        ],
      },
    ],
  },
};
