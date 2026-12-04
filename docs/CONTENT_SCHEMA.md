# Course content schema and authoring guide

Every course lives in one file, `content/courses/<course-id>.js`, which `export default`s a plain object. The file contains data only, with no imports and no functions. The app lazy-loads it with `import()`. Run the validator after every edit:

```bash
node scripts/validate-content.mjs content/courses/<course-id>.js
```

The validator checks the schema in `src/core/schema.js`. It **executes every code exercise**: each solution must pass its own tests, and you get a warning if the starter already passes. SQL solutions run against the shared datasets. Estimated hours come from the real content (see "Time model" below), so never write durations by hand.

## Quality bar (non-negotiable)

- **Teach the reasoning.** Each lesson explains *why*, not just *how*. Show a misconception, then correct it. Use concrete, realistic examples. Prefer one worked example the learner can follow line by line over three shallow ones.
- **Lesson body length:** 450–900 words of prose. The validator rejects published lessons under 350 words. Include code blocks whenever the topic is technical.
- **Accuracy over flourish.** Do not invent APIs, statistics, studies, quotes, dates or URLs. If you aren't sure, leave it out. Links go only to stable official or well-known references: MDN, python.org docs, the PostgreSQL and SQLite docs, git-scm.com, docs.github.com, W3C/WAI, OWASP, web.dev, NIST, the official docs of the tool being taught, and Wikipedia for general concepts.
- **No filler and no placeholders.** No "In this lesson we will…" padding, no TODOs, no lorem ipsum.
- **Questions test understanding, not recall.** Use scenarios, code reading, debugging and "what happens if…" prompts. Every wrong option is plausible, and `feedback` explains why each option is right or wrong.
- **Accessible writing.** Use plain English, define jargon on first use, and keep sentences short. Use "you". No emoji.
- **Status.** Set `status: "published"` only when the whole course is complete and validates with zero errors.

## Course object

```js
export default {
  id: "python-for-beginners",          // = file name, lowercase slug, never change once published
  version: 1,
  status: "published",                 // or "draft" while writing
  title: "Python for Beginners",
  subtitle: "Write real programs from your first line of code",   // ≤ 70 chars
  summary: "One or two sentences for course cards and search results.",
  description: "Markdown. 2–4 short paragraphs: what, why, how you'll learn.",
  school: "programming",               // ai | programming | cs | creative | professional | education
  code: "DFA-0751",                    // optional: catalogue code from the course map (unique, /^DFA-\d{4}$/)
  track: "Learning Science",           // optional: named track within the school (filterable in the catalogue)
  level: "beginner",                   // beginner | intermediate | advanced
  audience: "Who this is for, in one sentence.",
  updated: "2026-12",
  tags: ["python", "variables", "loops"],               // used by search
  skills: ["Write and run Python scripts", "..."],     // 3–8, printed on certificates
  objectives: ["By the end you can …", "..."],        // 3–8 course-level outcomes
  prerequisites: { courses: ["programming-fundamentals"], knowledge: ["Comfortable using a web browser"] },
  resources: [{ title: "The Python Tutorial", url: "https://docs.python.org/3/tutorial/", note: "Official tutorial" }], // ≥ 2
  glossary: [{ term: "Variable", definition: "A name that refers to a value." }],
  modules: [ /* 3–6 modules */ ],
  project: { /* capstone, see below */ },
  final: { passMark: 0.7, questions: [ /* 10–15 */ ] },
};
```

Course IDs used for `prerequisites.courses` and cross-links: see `src/data/catalog.generated.js` (published) and `content/drafts.js` (planned).

## Module

```js
{
  id: "variables-and-types",          // slug, unique within the course
  title: "Variables and types",
  summary: "One sentence.",
  lessons: [ /* 3 lessons is typical (2–5) */ ],
  assessment: { passMark: 0.7, questions: [ /* 5–8, at least 4 question types across the course */ ] },
}
```

## Lesson

```js
{
  id: "naming-values",                // slug, unique within the COURSE (used in URLs and saved progress)
  title: "Naming values with variables",
  objectives: ["Explain what a variable is", "Choose clear variable names"],   // 2–4
  body: `Markdown — see "Markdown subset" below`,
  keyTerms: [{ term: "Assignment", definition: "Binding a name to a value with =." }],   // optional, shown in the side panel
  exercise: { /* optional but expected in most lessons */ },
  check: [ /* 1–3 knowledge-check questions shown at the end of the lesson */ ],
  takeaways: ["One-sentence summary point", "..."],   // 2–4
  resources: [{ title, url, note }],   // optional, lesson-specific
}
```

## Markdown subset (`src/core/markdown.js`)

The renderer escapes everything first. Raw HTML is never rendered.

- `## Heading` and `### Subheading` (the lesson title is the page's h1, so start at `##`)
- Paragraphs, `- bullet` and `1. numbered` lists, `> quote`
- Inline `` `code` ``, `**bold**`, `*italic*`, `[link](https://...)`, and in-app links `[link](#/course/<id>)`
- Fenced code with a language: `javascript`, `python`, `sql`, `html`, `css`, `bash` and `json` are highlighted
- Pipe tables (header row, then `|---|---|`)
- Callouts:

```
:::tip Optional custom title
Body text, may contain lists and code.
:::
```

  Callout kinds: `note`, `tip`, `warning`, `example`, `key`.

Inside a JS template literal, escape backticks as `` \` `` and `${` as `\${`.

## Questions (`check`, module `assessment`, `final`)

Every question has `type`, `prompt` and `explain` (why the correct answer is correct). The exception is `short`, which uses `modelAnswer`. `feedback` is an optional array with one string per option, explaining that specific choice. Use it generously.

| type | extra fields | scored |
|---|---|---|
| `single` | `options[]`, `answer` (index), `feedback[]?` | auto |
| `multi` | `options[]`, `answers[]` (indexes), `feedback[]?` | auto (all-or-nothing) |
| `scenario` | `scenario` (markdown), `options[]`, `answer`, `feedback[]?` | auto |
| `fill` | `accept[]` (case-insensitive, trimmed); put `____` in the prompt | auto |
| `code` | `language`, `code` containing one `____` blank, `accept[]` (whitespace-insensitive) | auto |
| `debug` | `language`, `code`, `answerLine` (1-based line with the bug), `fix` (corrected line) | auto: learner clicks the faulty line |
| `order` | `items[]` in the CORRECT order (shuffled on screen, reordered with buttons) | auto |
| `short` | `modelAnswer`, `keyPoints[]` (≥ 2) | not auto-scored: the learner compares their answer against the key points |

Module assessments have 5–8 questions. The final has 10–15 questions and covers every module. Each assessment needs mostly auto-scored types, and the course as a whole should use at least 4 types. The default `passMark` is 0.7.

## Exercises (one per lesson, optional)

```js
// Runnable code. Languages: javascript | python | sql | html
{ type: "code", language: "javascript", title, prompt /* markdown */,
  starter: "function add(a, b) {\n  // your code\n}",
  solution: "function add(a, b) {\n  return a + b;\n}",
  tests: [{ name: "adds two numbers", check: "add(2, 3) === 5" }],   // JS or Python boolean expressions, evaluated after the learner's code in the same scope
  expectedOutput: "optional exact printed output (trailing whitespace ignored)",
  hints: ["Optional progressive hints"] }
```

- **JavaScript** runs in a Web Worker. There is no DOM, and `console.log` is captured. Code is synchronous: no timers and no awaiting.
- **Python** runs in Pyodide (CPython in WebAssembly) in a Web Worker. `print` is captured, and `input()` is unavailable, so give learners variables to work with. Write tests as Python expressions, e.g. `"total([1, 2]) == 3"`.
- **SQL** runs in SQLite (sql.js). Set `dataset: "school"` or `"shop"` (see `src/data/sql-datasets.js`). The learner's final result set is compared with the result of `solution`: row order is ignored unless `orderMatters: true`, and column names are ignored. For INSERT/UPDATE/DELETE exercises, add `verify: "SELECT ..."`; the result of that query is compared after both scripts run.
- **HTML** renders in a sandboxed preview. Grading uses `checks: [{ description, selector, min?, max?, text?, attr?: { name, value?, nonEmpty? } }]`, run against the parsed document.

Other exercise types:

```js
{ type: "order", title, prompt, items: ["first", "second", "third"], explain }
{ type: "match", title, prompt, pairs: [["term", "meaning"], ...], explain }          // ≥ 3 pairs
{ type: "classify", title, prompt, categories: ["A", "B"], items: [{ text, category }], explain }  // ≥ 4 items
{ type: "predict", title, language, code, prompt, accept: ["exact output"], explain }  // "what does this print?"
{ type: "reflect", title, prompt, guidance /* markdown: what a strong answer covers */ }
{ type: "lab", title, prompt, lab: "prompt" | "tokens" | "context" | "temperature" | "neural" | "rag" | "sql" | "sorting" | "search", task: "what to try in the lab" }
```

## Capstone project

```js
project: {
  title: "Personal budget tracker",
  brief: "Markdown: the scenario, who it's for and what to build.",
  requirements: ["Functional requirement", "..."],        // ≥ 3, testable
  milestones: [{ id: "data-model", title, description, checks: ["Observable result you can verify"] }],  // ≥ 3
  testCases: [{ name, steps, expected }],                 // ≥ 3
  rubric: [{ criterion, levels: { excellent, proficient, developing } }],  // ≥ 3
  estimatedMinutes: 240,                                  // realistic, 30–1200
  stretch: ["Optional extension"],
}
```

The Academy can't inspect external projects. Learners self-check milestones, and certificates say so.

## Time model (computed, `src/core/schema.js`)

- Reading: 200 words per minute of prose, plus 4 seconds per line of example code
- 1 minute per knowledge-check question; 1.5 minutes per assessment question
- Exercises: code 12, lab 10, reflect 6, classify 4, and 3 for order, match and predict
- Project: the authored `estimatedMinutes`

## Drafts

Planned courses are outlines in `content/drafts.js`. They appear in the catalogue labelled "In development" and never expose lessons. To publish one, remove its outline and add the course file.
