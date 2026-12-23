export default {
  id: "technical-documentation",
  version: 1,
  status: "published",
  title: "Technical Documentation",
  subtitle: "Write docs that people can find, follow and trust",
  summary:
    "Learn to plan, write and maintain READMEs, tutorials, how-to guides, reference pages, code comments and changelogs that serve real readers with real tasks.",
  description: `Software that nobody can install, use or change safely is only half finished. Documentation is how knowledge gets from the people who built something to the people who need it, including you, six months from now.

This course treats documentation as engineering work with a clear goal: helping a specific reader complete a specific task. You will learn the four documentation types of the Diátaxis framework and how to choose between them, then practise writing clearly, building READMEs, tutorials and how-to guides, writing reference pages and docstrings, and commenting code so that the comments stay true.

The last module covers diagrams, docs-as-code workflows, changelogs, semantic versioning and release notes. Several exercises have you build small documentation checkers in JavaScript and Python. The capstone has you write a complete documentation set for a small project, have another person review it, and watch someone follow your tutorial without help.`,
  school: "professional",
  level: "beginner",
  audience:
    "Developers, students and technical team members who want to write documentation that other people can actually use.",
  updated: "2026-12",
  tags: [
    "documentation",
    "technical writing",
    "diataxis",
    "readme",
    "tutorials",
    "api reference",
    "docstrings",
    "jsdoc",
    "code comments",
    "changelog",
    "semantic versioning",
    "docs as code",
  ],
  skills: [
    "Identify documentation readers and the tasks they need to complete",
    "Choose between tutorials, how-to guides, reference and explanation",
    "Write clear, consistent, inclusive technical prose",
    "Write READMEs, tutorials and how-to guides that readers can follow",
    "Write API reference, docstrings, JSDoc and useful code comments",
    "Maintain documentation with docs-as-code workflows, changelogs and semantic versioning",
  ],
  objectives: [
    "Describe who reads documentation, what they are trying to do and what missing documentation costs",
    "Classify documentation using the four Diátaxis types and plan a documentation set for a project",
    "Rewrite unclear text using plain language, active voice, front-loading and consistent terminology",
    "Write a README, a tutorial and a how-to guide with prerequisites, numbered steps, expected results and troubleshooting",
    "Write reference entries, docstrings and comments that explain parameters, return values, errors and reasons",
    "Keep documentation accurate over time with review, link checking, changelogs, version numbers and deprecation notes",
  ],
  prerequisites: {
    courses: [],
    knowledge: [
      "Some familiarity with software projects, such as having installed a tool or library by following its instructions",
      "Able to write short JavaScript or Python functions (the code exercises are small; regular expressions are introduced with hints)",
    ],
  },
  resources: [
    { title: "Diátaxis", url: "https://diataxis.fr/", note: "Daniele Procida's framework for the four types of documentation" },
    { title: "Google developer documentation style guide", url: "https://developers.google.com/style", note: "Detailed guidance on voice, word choice, formatting and global audiences" },
    { title: "Microsoft Writing Style Guide", url: "https://learn.microsoft.com/en-us/style-guide/welcome/", note: "Another widely used technical style guide, including bias-free and global writing" },
    { title: "Keep a Changelog", url: "https://keepachangelog.com/en/1.1.0/", note: "Conventions for human-readable changelogs" },
    { title: "Semantic Versioning 2.0.0", url: "https://semver.org/", note: "The specification behind MAJOR.MINOR.PATCH version numbers" },
    { title: "PEP 257: Docstring Conventions", url: "https://peps.python.org/pep-0257/", note: "Python's conventions for writing docstrings" },
    { title: "JSDoc", url: "https://jsdoc.app/", note: "Reference for JSDoc comment tags such as @param and @returns" },
    { title: "Basic writing and formatting syntax (GitHub Docs)", url: "https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax", note: "Markdown as GitHub renders it" },
    { title: "Plain language guides (Digital.gov)", url: "https://digital.gov/guides/plain-language", note: "US federal plain language guidelines and examples" },
  ],
  glossary: [
    { term: "Diátaxis", definition: "A framework by Daniele Procida that divides documentation into four types: tutorials, how-to guides, reference and explanation." },
    { term: "Tutorial", definition: "Learning-oriented documentation that guides a beginner through a complete, working exercise." },
    { term: "How-to guide", definition: "Goal-oriented documentation that gives a competent reader the steps to achieve a specific result." },
    { term: "Reference", definition: "Information-oriented documentation that describes the product accurately and completely, for looking things up." },
    { term: "Explanation", definition: "Understanding-oriented documentation that discusses background, reasons, design decisions and trade-offs." },
    { term: "README", definition: "The entry-point document of a project, usually README.md in the repository root, that says what the project is and how to start." },
    { term: "Plain language", definition: "Writing that the intended reader can find, understand and act on the first time they read it." },
    { term: "Active voice", definition: "A sentence structure in which the subject performs the action, as in \"The script deletes the file\"." },
    { term: "Front-loading", definition: "Putting the most important information at the start of a page, section, paragraph or sentence." },
    { term: "Docstring", definition: "In Python, a string literal that is the first statement of a module, class or function, used as its documentation." },
    { term: "JSDoc", definition: "A convention for documentation comments in JavaScript, written in /** */ blocks with tags such as @param and @returns." },
    { term: "Docs-as-code", definition: "Writing and maintaining documentation with the same tools as code: plain-text files, version control, review and automated checks." },
    { term: "Changelog", definition: "A file, usually CHANGELOG.md, that lists the notable changes in each version of a project." },
    { term: "Semantic versioning", definition: "A MAJOR.MINOR.PATCH version scheme in which each number signals the kind of change a release contains." },
    { term: "Deprecation", definition: "An announcement that a feature still works but is discouraged and planned for removal." },
    { term: "Alt text", definition: "A text alternative for an image that conveys its information to people who cannot see it." },
    { term: "Link rot", definition: "Links that stop working over time because the target moved or was deleted." },
  ],
  modules: [
    {
      id: "why-documentation",
      title: "Why documentation matters",
      summary: "Who reads documentation, what they are trying to do, and the four types of documentation in the Diátaxis framework.",
      lessons: [
        {
          id: "who-reads-docs",
          title: "Who reads documentation, and what missing docs cost",
          objectives: [
            "Identify the main audiences for a project's documentation and the task each brings",
            "Describe the practical costs of missing or poor documentation",
            "Explain why clear code does not replace documentation",
          ],
          body: `Every piece of software is used by people who did not write it, and that includes its author six months later. Documentation is how knowledge moves from the people who built something to the people who need to use, change or run it. When that knowledge stays in someone's head, every reader has to rediscover it, ask for it, or guess.

## Readers arrive with a task

It is tempting to picture "the user" as one person who reads your documentation from beginning to end. Real readers arrive with a specific job, read only as much as they need, and leave as soon as the job is done or they give up. Naming the main groups makes it easier to serve them:

| Reader | Their question | What they need first |
|---|---|---|
| Evaluator | "Does this solve my problem?" | A short statement of purpose, features and limitations |
| New user | "How do I get it working?" | Installation steps and a quick first success |
| Regular user | "How do I do this particular thing?" | Guides they can find by goal |
| Integrator | "What exactly does this function accept and return?" | Precise, complete reference |
| Contributor | "How do I set up, test and submit a change?" | A contributing guide and an architecture overview |
| Operator | "How do I deploy, configure and monitor it?" | Configuration reference and step-by-step procedures |
| Future maintainer | "Why is it built this way?" | Explanations of design decisions |

One person can move through several of these roles in an afternoon. A developer evaluates a library, installs it, then looks up one function's parameters. Each moment calls for a different kind of page, which is the idea the next lesson builds on.

## What missing documentation costs

Missing documentation never shows up as a failing test, which is why it is easy to postpone. Its costs are real, though, and they land on specific people:

- **Repeated questions.** Every gap becomes a chat message, an issue or an interruption, and someone answers the same question again and again.
- **Slow onboarding.** A new teammate spends days reconstructing setup steps that one page could have recorded.
- **Misuse.** Readers guess. They pass a value in the wrong unit, skip a required step or keep using a function you meant to retire, and the bug reports come back to you.
- **Lost knowledge.** When the only person who knows how releases work leaves the team, that knowledge leaves too. Teams sometimes call the number of people who would have to disappear before a project stalls its *bus factor*.
- **Lost adoption.** An evaluator who cannot tell quickly what a library does, or whether it is maintained, usually tries another one.

Poor documentation can be worse than none. A page with an outdated command sends readers confidently in the wrong direction, and once they have been misled, they stop trusting the rest of the documentation too.

## Misconception: "Good code documents itself"

Clear names, small functions and readable structure do reduce the need for some comments. That part of the idea is right. But code can only show *what* a program does. Consider this function:

\`\`\`python
def retry_delay(attempt):
    return min(2 ** attempt, 60)
\`\`\`

Any developer can read it: the delay doubles with each attempt and is capped at 60 seconds. The code cannot tell you:

- why the cap is 60 seconds rather than 30 or 300
- whether callers may rely on that cap, or whether it might change in the next release
- what a user of the library should do when retries keep failing
- how to install, configure or deploy the project the function lives in
- what changed between the last version and this one

Those answers live in documentation: a comment for the reason, reference for the promise, a guide for the user's task, and a changelog for the history. Self-explanatory code is a good start, not a replacement.

:::key Write for a reader with a task
Documentation succeeds when a specific reader can complete a specific task. Before you write anything, ask who is reading and what they are trying to do.
:::

## Start from a task, not a topic

"Explain the configuration system" is a topic. It gives you no way to decide what to include, so you end up writing everything. "A new user changes the port the server listens on" is a task. It tells you who the reader is, what they already know, and what "done" looks like for them, and that tells you what to leave out.

Before you write a page, answer four questions in a sentence each:

1. **Who** is reading?
2. **What** are they trying to do?
3. **What do they already know?**
4. **How will they know they succeeded?**

If you can't answer them, you are not ready to write yet. Talk to a reader, look at the questions people already ask, or read the support issues. The answers will shape every page in this course.`,
          keyTerms: [
            { term: "Audience", definition: "The specific readers a document is written for, described by what they know and what they are trying to do." },
            { term: "Bus factor", definition: "The number of people who would have to leave a project before nobody knows how to keep it running." },
          ],
          exercise: {
            type: "match",
            title: "Match each reader to what they need first",
            prompt: "Each reader arrives with a different task. Match each one to the documentation that serves them first.",
            pairs: [
              ["Evaluator choosing between two libraries", "A short statement of purpose, features and limitations"],
              ["New user installing for the first time", "Step-by-step installation with a quick first success"],
              ["Developer calling a function from their own code", "Reference listing parameters, return values and errors"],
              ["Contributor preparing a first pull request", "Setup, test and submission instructions"],
              ["Maintainer wondering why a design was chosen", "An explanation of the decision and the alternatives considered"],
            ],
            explain:
              "Each reader has a different question, so each needs a different kind of page. Serving the wrong page first, such as a full reference to an evaluator, makes readers work to find what they came for.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A colleague says: \"Our code is clean and well named, so we don't need documentation. Anyone can read the source.\"",
              prompt: "Which response best reflects this lesson?",
              options: [
                "Clean code helps, but it can't record reasons, promises or setup",
                "They are right: if the code is clean enough, documentation is unnecessary",
                "They are wrong: clean code makes no difference to how much documentation you need",
                "Documentation matters mainly for projects that have paying customers",
              ],
              answer: 0,
              feedback: [
                "Correct: code shows what a program does, but not the reasons, the promises or the user's task.",
                "Even perfectly clean code cannot tell a user how to install it or why a limit exists.",
                "Clean code does reduce the need for some comments, so it does make a difference.",
                "Open-source users, teammates and your future self all need documentation, whether anyone pays or not.",
              ],
              explain: "Readable code reduces some documentation needs, but reasons, guarantees, setup and history must be written down.",
            },
            {
              type: "single",
              prompt: "Which planning statement gives a writer the most useful starting point?",
              options: [
                "A new user changes the port the server listens on and confirms it works",
                "Document the configuration system",
                "Write about everything a user might want to know",
                "Explain the code in the config folder",
              ],
              answer: 0,
              feedback: [
                "Correct: it names the reader, the goal and how success is checked.",
                "This is a topic. It gives no basis for deciding what to include or leave out.",
                "Trying to cover everything usually produces long pages that serve nobody well.",
                "This is organised around the code, not around what a reader is trying to do.",
              ],
              explain: "A task names a reader, a goal and a success condition, which tells you what to include and what to omit.",
            },
          ],
          takeaways: [
            "Readers arrive with a specific task and leave as soon as it is done or they give up.",
            "Missing documentation costs time, causes misuse and loses knowledge, even though no test fails.",
            "Clear code shows what a program does, but not why, what is promised, or how to use it.",
            "Plan each page around who is reading, what they are trying to do and how they will know they succeeded.",
          ],
        },
        {
          id: "diataxis-four-types",
          title: "The four types of documentation: Diátaxis",
          objectives: [
            "Describe the four Diátaxis documentation types and the need each serves",
            "Distinguish a tutorial from a how-to guide",
            "Explain why mixing documentation types makes pages harder to use",
          ],
          body: `Diátaxis is a framework for organising technical documentation, created by Daniele Procida and described at [diataxis.fr](https://diataxis.fr/). Its central idea is that readers have four distinct kinds of need, so there are four distinct kinds of documentation. Much of what goes wrong with documentation comes from mixing them on one page.

## Two questions, four types

Diátaxis sorts documentation using two questions about the reader:

1. Are they **doing** something (action) or trying to **know** something (cognition)?
2. Are they **acquiring** a skill (study) or **applying** a skill they already have to their work?

| | Acquiring skill (study) | Applying skill (work) |
|---|---|---|
| **Action** | Tutorial | How-to guide |
| **Cognition** | Explanation | Reference |

## Tutorials are learning-oriented

A tutorial is a lesson. It leads a beginner through a series of steps that produce something meaningful, so that they gain skill and confidence by doing. The author takes responsibility for the outcome: every step must work, and the learner should see results early and often.

> In this tutorial you will build a small command-line tool that counts the words in a text file. By the end, you will have run it on a file of your own.

A tutorial avoids choices and side trips. It says "name the file \`notes.txt\`", not "name it whatever you like", because each choice is a chance for a beginner to get lost.

## How-to guides are goal-oriented

A how-to guide gives directions for achieving a specific real-world goal. Its reader already knows the basics and has a job to do. The title names the goal: "How to rotate an API key" or "Deploy to a staging server". It doesn't stop to teach concepts. It can handle real-world branching, such as "If you use PostgreSQL, run this command; otherwise, skip to step 4."

## Reference is information-oriented

Reference describes the machinery: functions, classes, command-line options, configuration keys, error codes. It is accurate, complete, consistent and plain. People consult it rather than read it, the way you check a dictionary. Its structure mirrors the structure of the product, so every function's entry has the same sections in the same order.

## Explanation is understanding-oriented

Explanation discusses a topic to deepen understanding: background, context, design decisions, alternatives and trade-offs. It answers "why?" and "how does this fit together?". It is the only type you might comfortably read away from the keyboard. "Why the cache writes to disk before replying" is an explanation topic.

## Misconception: "A tutorial is a how-to guide for beginners"

Tutorials and how-to guides look alike, because both have numbered steps. They serve different needs, though, and that changes how you write them.

| | Tutorial | How-to guide |
|---|---|---|
| Whose goal? | The author picks a task because it teaches well | The reader brings their own goal |
| Reader | A beginner who is learning | Someone competent who is working |
| Choices | Removed: "use exactly this name" | Allowed: "if X, do this; otherwise, do that" |
| Success | The learner finishes, and understands more than before | The reader reaches their goal quickly |

A tutorial that offers ten configuration options leaves a beginner unsure which one to choose. A how-to guide that explains what a terminal is wastes an expert's time. Same format, different jobs.

## Why mixing types hurts

Imagine a "Getting started" tutorial. At step 3 it stops for three paragraphs on the history of the configuration format, then lists all twenty configuration options in a table. The beginner loses the thread. Meanwhile, an experienced user hunting for one of those options can't find it, because it is buried in the middle of a tutorial.

The fix is to separate the material and link it. Keep the tutorial moving ("set \`port\` to 8080; see the configuration reference for every option"), put the full option table in reference, and move the history into an explanation page. Each page becomes shorter and easier to find, and each serves one reader well.

:::tip Use the types as a lens
You don't need to reorganise a whole site in one go. When you work on a page, ask which need it serves and move material that serves a different need somewhere else, with a link. Small, steady improvements add up.
:::

Diátaxis is not the only way to think about documentation, but its four needs come up in almost every project. The rest of this course uses them as a shared vocabulary.`,
          keyTerms: [
            { term: "Diátaxis", definition: "A documentation framework by Daniele Procida with four types: tutorials, how-to guides, reference and explanation." },
            { term: "Tutorial", definition: "A learning-oriented lesson that takes a beginner through a complete, working exercise." },
            { term: "How-to guide", definition: "Goal-oriented directions that help a competent reader achieve a specific result." },
            { term: "Reference", definition: "Information-oriented, accurate and complete description of the product, for looking things up." },
            { term: "Explanation", definition: "Understanding-oriented discussion of background, reasons and trade-offs." },
          ],
          exercise: {
            type: "classify",
            title: "Which Diátaxis type is this excerpt?",
            prompt: "Read each excerpt and decide which documentation type it belongs to.",
            categories: ["Tutorial", "How-to guide", "Reference", "Explanation"],
            items: [
              { text: "In this lesson you'll build your first chart. Create a file called sales.csv and paste in the data below.", category: "Tutorial" },
              { text: "Now run the script again. You should see a bar chart with three bars. Well done: you've drawn your first chart.", category: "Tutorial" },
              { text: "How to export a chart as SVG: 1. Open the chart. 2. Select Export. 3. Choose SVG and select Save.", category: "How-to guide" },
              { text: "To migrate from version 2 to version 3, update the config key names listed below, then run the migration command.", category: "How-to guide" },
              { text: "timeout (integer, optional, default 30): seconds to wait for a response before raising TimeoutError.", category: "Reference" },
              { text: "Exit code 2: the input file could not be read. Exit code 3: the input file is not valid CSV.", category: "Reference" },
              { text: "We store dates in UTC because converting at display time avoids errors when users travel or daylight saving time changes.", category: "Explanation" },
              { text: "Early versions used a plugin system, but it made upgrades fragile, so version 3 moved to a fixed set of chart types.", category: "Explanation" },
            ],
            explain:
              "Tutorials teach through a guided, working exercise. How-to guides give steps toward a goal the reader already has. Reference states facts precisely for lookup. Explanation discusses reasons, history and trade-offs.",
          },
          check: [
            {
              type: "single",
              prompt: "A page is titled \"How to configure single sign-on with your identity provider\" and assumes the reader already runs the product. Which type is it?",
              options: ["How-to guide", "Tutorial", "Reference", "Explanation"],
              answer: 0,
              feedback: [
                "Correct: it serves a competent reader with a specific real-world goal.",
                "A tutorial is for learning by doing, usually for beginners, with a task chosen by the author.",
                "Reference describes options and behaviour for lookup; it doesn't walk through a goal.",
                "Explanation discusses why and how things fit together, not the steps to configure them.",
              ],
              explain: "Goal-focused steps for someone who already knows the basics is the definition of a how-to guide.",
            },
            {
              type: "multi",
              prompt: "Which features belong in a tutorial? Select all that apply.",
              options: [
                "Exact values to type, such as a specific file name",
                "Visible results early and after each step",
                "A complete table of every configuration option",
                "Branches such as \"if you use database X, do this instead\"",
              ],
              answers: [0, 1],
              feedback: [
                "Yes: removing choices keeps beginners on a path that is known to work.",
                "Yes: early, frequent results build confidence and show the learner they are on track.",
                "No: a complete option table is reference. Link to it instead.",
                "No: branching suits a how-to guide. In a tutorial, each branch is a chance to get lost.",
              ],
              explain: "Tutorials remove choices and show results often. Exhaustive detail and branching belong in reference and how-to guides.",
            },
          ],
          takeaways: [
            "Diátaxis, by Daniele Procida, identifies four needs: learning (tutorials), goals (how-to guides), information (reference) and understanding (explanation).",
            "Tutorials and how-to guides both have steps, but a tutorial serves learning and a how-to guide serves a reader's own goal.",
            "Mixing types makes pages longer and harder to use. Separate the material and link between pages instead.",
          ],
          resources: [
            { title: "Diátaxis", url: "https://diataxis.fr/", note: "The framework's own site, with a page on each of the four types" },
          ],
        },
        {
          id: "choosing-doc-type",
          title: "Choosing the right type and planning a documentation set",
          objectives: [
            "Map a reader's question to the documentation type that answers it",
            "Spot signs that a draft mixes documentation types",
            "Plan a minimal documentation set for a small project",
          ],
          body: `Knowing the four types is useful only if you can choose between them while you write. The most reliable way to choose is to listen to the reader's question.

## The reader's words tell you the type

The questions people ask in issues, chat and support tickets usually reveal which type they need:

| The reader says | They need |
|---|---|
| "I'm new. Where do I start?" | A tutorial |
| "How do I add a custom domain?" | A how-to guide |
| "What does the \`retries\` option accept?" | Reference |
| "Why does it cache results instead of fetching each time?" | Explanation |
| "What is this project, and should I use it?" | The README |

The README is not one of the four Diátaxis types. It is a landing page. It orients the reader, usually includes a very short quick start, and routes them to the other pages. Module 3 covers it in detail.

## Signs that a draft mixes types

When you review your own draft, these patterns suggest that material belongs somewhere else:

- **Long asides inside steps.** "Note that, historically, the config format..." in the middle of a procedure is explanation. Move it out and link to it.
- **Option lists inside a tutorial.** "You can set \`format\` to csv, tsv, json, ndjson or parquet..." is reference. A tutorial should pick one.
- **Branches in a tutorial.** "If you're on Windows, do this; on macOS, do that; on Linux..." Either choose one path and say so up front, or recognise that the page is really a how-to guide.
- **Opinions or history in reference.** "We regret this name" or "this used to work differently" distracts a reader who is looking something up. Keep reference factual, and put the story in explanation or the changelog.
- **Steps in an explanation.** If an explanation page starts saying "now run...", the reader probably needs a how-to guide.

## Worked example: splitting a mixed page

Here is a condensed "Getting started" page from a fictional image-resizing tool:

> Install the tool with \`pip install shrinkpic\`. Shrinkpic was created because existing tools loaded whole images into memory, which crashed on large files; it streams images in tiles instead. Run \`shrinkpic photo.jpg --width 800\`. The \`--width\` option accepts 1 to 10000; \`--height\` works the same way; \`--quality\` accepts 1 to 100 and defaults to 85; \`--format\` accepts jpg, png or webp. If you are resizing a whole folder, add \`--recursive\`.

It tries to serve four readers at once. Split it like this:

1. **Tutorial ("Resize your first image"):** install, resize one provided sample image to a width of 800 pixels, then open the result and check its size. One path, exact values, a visible result.
2. **How-to guide ("Resize every image in a folder"):** the \`--recursive\` task, for readers who already know the basics.
3. **Reference ("Command-line options"):** every option with its type, range and default, in a consistent format.
4. **Explanation ("Why shrinkpic streams images in tiles"):** the memory problem and the design choice.

Each new page is shorter than the original, and each can be found by the reader who needs it.

## Planning a minimal documentation set

For a small project, you don't need dozens of pages. A sensible first set looks like this:

| Page | Type | Why |
|---|---|---|
| README | Landing page | Purpose, quick start and links to everything else |
| One tutorial | Tutorial | Gets a newcomer to a first real success |
| Two or three how-to guides | How-to | The tasks people ask about most often |
| Reference | Reference | Every public function, command or option |
| One explanation | Explanation | The key concept or design decision people find surprising |
| CHANGELOG.md | Record of changes | What changed in each version |

Prioritise using evidence. If people keep asking how to configure a proxy, that how-to guide is worth more than a polished explanation nobody asked for.

:::warning Misconception: "More documentation is always better"
Every page has to be kept accurate. An unmaintained page that gives wrong instructions does more harm than a missing one, because readers trust it. Write the pages your readers need, and keep them current, before adding more.
:::`,
          keyTerms: [
            { term: "Documentation set", definition: "The collection of pages for a project, planned so that each reader need is served by an appropriate page." },
            { term: "Landing page", definition: "An entry page, such as a README, that orients readers and routes them to the right documentation." },
          ],
          exercise: {
            type: "reflect",
            title: "Split a mixed page",
            prompt: `A project's "Using the scheduler" page reads:

> The scheduler runs jobs at set times. Add a job by creating \`jobs.yaml\` with a \`name\` and a \`cron\` field, then restart the service. The cron field uses five fields: minute, hour, day of month, month and day of week. We chose cron syntax over a custom format because most operators already know it. If you run in Docker, mount \`jobs.yaml\` into \`/app/config\` instead of editing it inside the container. Jobs that take longer than \`max_runtime\` (default 3600 seconds) are stopped. Older versions used a JSON file, which is still read if no YAML file exists.

Write a short plan that splits this material into separate pages. For each page, give a title, its Diátaxis type, and the sentences or facts that belong on it. Then say which page you would write first and why.`,
            guidance: `A strong answer:

- **Identifies a how-to guide**, such as "Add a scheduled job" (create \`jobs.yaml\`, restart the service), with the Docker variation as a clearly marked branch or a separate how-to guide ("Configure jobs when running in Docker").
- **Identifies reference** for the \`jobs.yaml\` fields: \`name\`, \`cron\` with its five sub-fields, and \`max_runtime\` with its default of 3600 seconds.
- **Identifies explanation** for why cron syntax was chosen, and possibly for how the JSON fallback works.
- **Places the JSON history appropriately**, for example in explanation, a migration how-to guide, or the changelog, not in the main procedure.
- **Justifies the first page with reader needs**, for example: "the how-to guide first, because adding a job is the task every user has". A good answer may suggest a tutorial later if new users struggle.
- Gives each page a title that names its reader's goal or topic, not a vague title like "Scheduler".

**Score your answer.** Give yourself one tick for each "yes":

1. Did you put the steps for adding a job (create \`jobs.yaml\`, restart) on a how-to page of their own?
2. Did you handle the Docker variation as a marked branch or a separate how-to guide?
3. Did you put the field facts (\`name\`, \`cron\`, \`max_runtime\` and its default) on a reference page?
4. Did you put the reason for choosing cron syntax on an explanation page?
5. Did you keep the JSON history out of the main procedure?
6. Did you choose a first page and justify it by what most readers need?

Six ticks: strong. Four or five: revise using the points you missed. Three or fewer: reread "Two questions, four types", then try again.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "Several users have opened issues asking, \"Why does the tool rewrite my file instead of editing it in place?\"",
              prompt: "Which page would answer this best?",
              options: [
                "An explanation of the design choice and its trade-offs",
                "A tutorial that has users rewrite a sample file so they see the behaviour",
                "A reference entry for the write function",
                "A longer README introduction",
              ],
              answer: 0,
              feedback: [
                "Correct: \"why\" questions call for explanation of reasons and trade-offs.",
                "A tutorial teaches by doing; it doesn't address a question about design reasons.",
                "Reference states what the function does, not why it was designed that way.",
                "The README should stay short and route readers; a design discussion belongs in its own page.",
              ],
              explain: "Questions that start with \"why\" usually need explanation, which discusses reasons, history and trade-offs.",
            },
          ],
          takeaways: [
            "The wording of a reader's question usually tells you which documentation type they need.",
            "Long asides, option lists, branches in tutorials and opinions in reference are signs of a mixed page.",
            "Start with a README, one tutorial, a few how-to guides, reference, one explanation and a changelog, prioritised by real questions.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A student writes: \"I've never used a static site generator. I'd like to learn how one works by building a small site.\"",
            prompt: "Which documentation type serves this reader best?",
            options: ["Tutorial", "How-to guide", "Reference", "Explanation"],
            answer: 0,
            feedback: [
              "Correct: a beginner who wants to learn by doing needs a tutorial.",
              "How-to guides assume the reader already knows the basics and has their own goal.",
              "Reference is for looking things up, not for learning a new tool from scratch.",
              "Explanation helps understanding, but this reader wants to learn by building something.",
            ],
            explain: "Learning by doing, as a beginner, is the need a tutorial serves.",
          },
          {
            type: "multi",
            prompt: "You are reviewing a reference page for a function. Which of these suggest content that belongs elsewhere? Select all that apply.",
            options: [
              "A paragraph about why the team regrets the function's name",
              "A step-by-step walkthrough of building an app that uses the function",
              "The type and default value of each parameter",
              "A list of the exceptions the function can raise",
            ],
            answers: [0, 1],
            feedback: [
              "Yes: opinions and history belong in explanation or the changelog.",
              "Yes: a walkthrough is a tutorial or how-to guide. Link to it from the reference.",
              "No: parameter types and defaults are exactly what reference should contain.",
              "No: errors a function can raise are core reference material.",
            ],
            explain: "Reference stays factual and structured. Stories, opinions and walkthroughs belong in other types, linked from it.",
          },
          {
            type: "fill",
            prompt: "In Diátaxis, the information-oriented type that people consult rather than read from start to finish is called ____.",
            accept: ["reference", "reference documentation", "reference docs"],
            explain: "Reference is information-oriented: accurate, complete and structured for lookup.",
          },
          {
            type: "single",
            prompt: "Why can an outdated page be worse than a missing one?",
            options: [
              "Readers trust and follow its wrong steps, then distrust the other pages too",
              "Search engines rank projects with old pages lower, so fewer readers find the docs",
              "Outdated pages make the repository too large",
              "Readers rarely notice missing pages, so gaps cause few real problems",
            ],
            answer: 0,
            feedback: [
              "Correct: wrong instructions mislead confidently, and the damage to trust spreads to other pages.",
              "This lesson makes no claim about search rankings. The problem is the effect on readers who find the page.",
              "Text files are tiny; size is not the issue.",
              "Gaps do cause problems, such as repeated questions and guessing. They are just less misleading than wrong pages.",
            ],
            explain: "A missing page makes readers ask or search. A wrong page sends them confidently down the wrong path.",
          },
          {
            type: "scenario",
            scenario: "Your project's tutorial has a step that says: \"Choose a database. If you use PostgreSQL, run command A. If you use MySQL, run command B. If you use SQLite, skip this step.\"",
            prompt: "What is the best improvement?",
            options: [
              "Use one database in the tutorial and move the others to how-to guides",
              "Add a fourth branch for MongoDB, so that more readers find the database they use",
              "Move the step to the end of the tutorial",
              "Replace the commands with links to each database's own install instructions",
            ],
            answer: 0,
            feedback: [
              "Correct: tutorials remove choices so beginners stay on a path that is known to work. Name the chosen database in the prerequisites.",
              "More branches give beginners more ways to get lost. Covering every reader is the job of how-to guides.",
              "Moving the step doesn't remove the choice, and later steps probably depend on it.",
              "Sending beginners away mid-tutorial breaks the guided path, and the choice is still there.",
            ],
            explain: "Branching suits how-to guides. A tutorial should follow one tested path.",
          },
          {
            type: "short",
            prompt: "Explain the difference between a tutorial and a how-to guide, even though both contain numbered steps.",
            modelAnswer:
              "A tutorial serves learning: the author chooses a task because it teaches well and guides a beginner through it with no choices, so they succeed and gain skill. A how-to guide serves a goal the reader already has: it assumes basic competence, focuses on getting the job done, and can include branches for real-world variations.",
            keyPoints: [
              "Tutorial: learning-oriented, for beginners, task chosen by the author",
              "How-to guide: goal-oriented, for competent readers with their own goal",
              "Tutorials remove choices; how-to guides can include branches",
            ],
          },
        ],
      },
    },
    {
      id: "writing-clearly",
      title: "Writing clearly",
      summary: "Plain language, active voice, structure that supports scanning, consistent terms, inclusive language and writing that translates well.",
      lessons: [
        {
          id: "plain-language",
          title: "Plain language and active voice",
          objectives: [
            "Explain what plain language is and why it helps expert readers too",
            "Rewrite passive, wordy sentences in active voice with common words",
            "Write instructions in the imperative, with conditions before actions",
          ],
          body: `Plain language is writing that your intended reader can find, understand and act on the first time they read it. It is a property of the text *for a particular reader*: a sentence about TCP ports can be plain for a network engineer and impenetrable for a new user. The goal is not short words for their own sake, but text that costs the reader as little effort as possible.

## Misconception: "Plain language is dumbing it down"

Plain language does not mean removing technical detail or talking down to readers. It means removing *effort that adds nothing*: padding, vague verbs, hidden actors and words chosen to sound formal. Experts benefit as much as beginners, because they are usually busy, often reading in a second language, and scanning for one fact. A precise technical term is fine when your reader knows it, or once you have defined it. "Utilise", "in order to" and "it should be noted that" are never needed.

## Active voice: say who does what

In the **active voice**, the subject of the sentence performs the action: "The installer creates a config file." In the **passive voice**, the subject receives the action, and the actor is often missing: "A config file is created."

Passive sentences in documentation often hide the information the reader needs most: *who* does the action. Compare:

- Passive: "The cache must be cleared before upgrading."
- Active: "Before you upgrade, clear the cache."

The passive version leaves the reader wondering whether the upgrade clears the cache for them. The active version makes it clear that *they* must do it.

Passive voice is not wrong. Use it on purpose when the actor is unknown or truly irrelevant ("The file was last modified in 2024"), or when you want to focus on the thing acted on. Just don't use it by default.

## Instructions: imperative, conditions first

Write instructions as commands, in the **imperative mood**: "Run the tests", not "You will want to run the tests" or "The tests should be run". Put any condition or goal *before* the action, so the reader knows whether the step applies before they act:

- Weaker: "Select **Delete** if you want to remove the project."
- Stronger: "To remove the project, select **Delete**."
- Weaker: "Run \`npm ci\` if the build fails because of missing packages."
- Stronger: "If the build fails because of missing packages, run \`npm ci\`."

## A worked rewrite

Here is a paragraph from a fictional deployment guide:

> It should be noted that prior to the initiation of the deployment process, the utilisation of the staging environment for the purposes of verification is required, and in the event that errors are encountered, the deployment should be terminated.

It has 39 words, no visible actor and one long sentence. Rewrite it in four steps:

1. **Find the actions:** verify on staging, and stop if there are errors.
2. **Name the actor:** the reader, so use "you" or the imperative.
3. **Replace inflated words:** "prior to" becomes "before", "utilisation" becomes "use", "in the event that" becomes "if", "terminate" becomes "stop".
4. **Split the sentence**, one action each.

> Before you deploy, test your changes on the staging environment. If you see errors, stop the deployment.

That is seventeen words, two actions, and no doubt about who does what.

## Word swaps that help

| Instead of | Try |
|---|---|
| utilise | use |
| prior to | before |
| in order to | to |
| in the event that | if |
| commence, initiate | start |
| terminate | stop, end |
| it is recommended that you | we recommend, or just give the instruction |
| a number of | several, or the actual number |

Don't apply these mechanically. "Terminate" is the right word when the product's own command is called \`terminate\`. Then consistency with the product matters more.

## Define jargon on first use

Every field has terms that save time once known. Use them, but define each one where it first appears, briefly and in context: "Add an *environment variable* (a named value that the operating system passes to programs) called \`API_KEY\`." If a term appears across many pages, add it to a glossary as well and link to it.

:::tip Read it aloud
Reading a draft aloud is a quick test. Places where you run out of breath, lose track of the subject or stumble over a word are places your reader will stumble too.
:::`,
          keyTerms: [
            { term: "Plain language", definition: "Writing that the intended reader can find, understand and act on the first time." },
            { term: "Active voice", definition: "A sentence in which the subject performs the action: \"The script deletes the file.\"" },
            { term: "Passive voice", definition: "A sentence in which the subject receives the action, often with the actor omitted: \"The file is deleted.\"" },
            { term: "Imperative mood", definition: "The command form of a verb, used for instructions: \"Run the tests.\"" },
          ],
          exercise: {
            type: "reflect",
            title: "Rewrite an unclear paragraph",
            prompt: `Rewrite this paragraph from an internal wiki so that a new team member can act on it the first time they read it:

> In order to facilitate the onboarding process, it is required that access to the repository be requested via the IT portal, and it should be noted that approval may take up to two business days, after which the setup script, which is located in the tools folder, can be executed, although it is recommended that the README be consulted prior to this, as certain environment variables need to be configured, otherwise failures may be experienced.

Write your rewrite, then list the changes you made and why.`,
            guidance: `A strong rewrite:

- **Uses the imperative and "you"**, so the reader knows they are the actor: "Request access...", "Run...".
- **Splits the content into ordered steps**, because there is a real sequence: request access, wait for approval, read the README, set the environment variables, run the setup script. A numbered list fits best.
- **Fixes the order**: the original mentions reading the README *after* the script but says it should happen *before*. Put steps in the order the reader performs them.
- **Front-loads the waiting time** so the reader can plan: "Approval can take up to two business days."
- **Replaces inflated phrases**: "in order to facilitate" can go entirely; "prior to" becomes "before"; "executed" becomes "run".
- **Names the specifics** where possible ("the setup script in the \`tools\` folder") and states the consequence plainly: "If these variables are missing, the script fails."

One possible rewrite:

1. Request access to the repository through the IT portal. Approval can take up to two business days.
2. When you have access, read the README.
3. Set the environment variables it lists. If they are missing, the setup script fails.
4. Run the setup script in the \`tools\` folder.

Your list of changes should mention at least: active voice or imperative, splitting into steps, correcting the order, and replacing wordy phrases.

**Score your rewrite.** Give yourself one tick for each "yes":

1. Is every instruction in the imperative, with the reader as the actor?
2. Is the content split into numbered steps, one action each?
3. Does reading the README and setting the variables come *before* running the script?
4. Is the two-day wait stated early enough for the reader to plan around it?
5. Have "in order to facilitate", "prior to" and "executed" gone or been replaced with plain words?
6. Does your rewrite say what happens if the environment variables are missing?

Six ticks: strong. Four or five: revise using the points you missed. Three or fewer: reread "A worked rewrite", then try again.`,
          },
          check: [
            {
              type: "single",
              prompt: "Which version of this instruction is clearest?",
              options: [
                "To reset your password, select Forgot password on the sign-in page.",
                "Forgot password on the sign-in page should be selected if a password reset is desired.",
                "You may wish to consider selecting Forgot password if resetting is something you want.",
                "Select Forgot password on the sign-in page if it is the case that you want to reset your password.",
              ],
              answer: 0,
              feedback: [
                "Correct: the goal comes first, then a direct imperative action.",
                "Passive voice and an inverted structure make the reader work to find the action.",
                "Hedging words add length and no information.",
                "The condition comes last and is padded with \"it is the case that\".",
              ],
              explain: "State the goal or condition first, then give the action in the imperative.",
            },
            {
              type: "scenario",
              scenario: "A release note says: \"The legacy API was disabled.\" Readers are asking whether they need to do anything.",
              prompt: "What is the main problem with the sentence?",
              options: [
                "It doesn't say who made the change or what readers must do next",
                "It is too short to be a sentence",
                "It should say \"deactivated\", which is the more precise term for an API change",
                "Release notes should describe user-facing features, not internal API changes",
              ],
              answer: 0,
              feedback: [
                "Correct: these are two separate gaps. Active voice (\"We disabled the legacy API.\") fixes the first; an explicit action (\"Switch your calls to version 2 before 1 March.\") fixes the second.",
                "Short sentences are good. The issue is missing information, not length.",
                "Swapping synonyms doesn't fix the missing actor or the missing action.",
                "An API that readers call is user-facing for them. Announcing API changes is part of a release note's job.",
              ],
              explain: "The sentence has two gaps. The passive voice hides who acted, and nothing tells readers what to do. Say who did what, then give the reader's action.",
            },
          ],
          takeaways: [
            "Plain language removes effort that adds nothing; it does not remove technical precision.",
            "Prefer the active voice so readers know who does what; use the passive deliberately, not by default.",
            "Write instructions in the imperative and put conditions and goals before the action.",
            "Define each technical term where it first appears.",
          ],
          resources: [
            { title: "Google developer documentation style guide", url: "https://developers.google.com/style", note: "Its guidance on voice, tone and active voice applies directly to this lesson" },
          ],
        },
        {
          id: "structure-for-scanning",
          title: "Front-loading and structure for scanning",
          objectives: [
            "Front-load pages, sections, paragraphs and sentences",
            "Keep to one idea per sentence and one topic per paragraph",
            "Choose headings, lists and tables that help readers scan",
          ],
          body: `Most readers of technical documentation are not reading in the way they would read a novel. They arrive from a search result or a link, scan for words that match their task, read a little, and either act or leave. Good structure works with that behaviour instead of against it.

## Misconception: "Readers will read it from top to bottom"

If your key point is in the last sentence of the fourth paragraph, many readers will never see it. This is not laziness: a developer in the middle of a task is trying to keep the task in mind, and every extra sentence competes with it. Write so that a reader who reads only the headings and the first sentence of each paragraph still gets the essentials.

## Front-load at every level

**Front-loading** means putting the most important information first:

- **Page:** start with what the page is for and who it is for. "This guide shows you how to restore a database from a backup. You need administrator access."
- **Section:** the heading names the task or topic; the first sentence says the main point.
- **Paragraph:** open with a topic sentence that states the paragraph's point, then support it.
- **Sentence:** put the key words early. "Restart the server to apply your changes" is stronger than "In order for the changes that you have made to take effect, restart the server." The fault in the weaker version is the long inserted clause that delays the point, not the condition: a short condition or goal still goes first, as in "To apply your changes, restart the server."
- **Warnings:** put them *before* the step they apply to. A warning after a destructive command arrives too late.

Compare these two versions of the same step:

> Run \`db reset --all\`. This permanently deletes every table, so make sure you have a backup.

> **Warning:** The next command permanently deletes every table. Back up your database first.
> Run \`db reset --all\`.

A reader who acts as they read will run the first version's command before they reach the warning.

## One idea per sentence, one topic per paragraph

Long sentences often join several ideas with "and", "which" and "although". Each extra clause makes the reader hold more in memory. Split them. A sentence with one idea is easier to read, translate and check for accuracy.

Similarly, give each paragraph one topic. If a paragraph covers both installation and licensing, it will be hard to find either, and hard to update one without disturbing the other. Short paragraphs of two to four sentences suit screens.

## Headings that work as signposts

Headings are the main way readers navigate. Useful headings:

- **Describe the content.** "Install on Windows" beats "Windows"; "Configure a proxy" beats "Advanced".
- **Use the reader's words.** If users search for "API key", don't title the section "Credentials provisioning".
- **Are parallel.** Within a list of task headings, use the same form, such as all starting with a verb: "Install", "Configure", "Upgrade".
- **Nest properly.** Don't skip levels, for example from a level-2 heading straight to a level-4 heading. Screen-reader users often navigate by heading levels, and a broken hierarchy makes the structure hard to follow.

## Lists and tables

- Use a **numbered list** when order matters, such as steps.
- Use a **bulleted list** for items in no particular order, such as requirements.
- Use a **table** when you compare items across the same attributes, such as options with their types and defaults.

Don't hide a sequence of steps in a paragraph. "First open the settings, then select the account tab, after which you should find the token section and copy the token" is three steps pretending to be a sentence.

## Link text that says where it goes

Write link text that describes the destination: "see the [configuration reference]" rather than "click [here]". Descriptive links can be scanned, make sense when a screen reader lists all links on a page, and tell the reader whether the link is worth following.

## Checking length automatically

Some teams add simple automated checks to catch problems early, such as flagging sentences longer than a set number of words. A check like that can't judge clarity, but it points a human reviewer at the sentences most likely to need work. In this lesson's exercise you will build one.

:::key Scanning is the normal case
Structure documentation for readers who scan: front-load, use descriptive headings, and give each sentence and paragraph a single job.
:::`,
          keyTerms: [
            { term: "Front-loading", definition: "Putting the most important information first in a page, section, paragraph or sentence." },
            { term: "Topic sentence", definition: "The first sentence of a paragraph, stating the paragraph's main point." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build a long-sentence checker",
            prompt: `Write \`longSentences(text, maxWords)\`. It returns an array of the **1-based positions** of sentences that have **more than** \`maxWords\` words.

Rules:

- A sentence ends with \`.\`, \`!\` or \`?\`. Text after the last punctuation mark counts as a final sentence.
- Words are separated by any whitespace (spaces, tabs or newlines).
- Ignore empty sentences, for example from repeated punctuation such as \`...\` or trailing spaces.

Example: \`longSentences("Short one. This sentence has exactly six words. Tiny.", 5)\` returns \`[2]\`.

This simple splitter is fooled by abbreviations such as "e.g.", which is one reason checks like this only *point* a human reviewer at sentences to look at.`,
            starter: `function longSentences(text, maxWords) {
  // 1. Split the text into sentences.
  // 2. Count the words in each sentence.
  // 3. Return the 1-based positions of sentences with more than maxWords words.
  return [];
}
`,
            solution: `function longSentences(text, maxWords) {
  const sentences = text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  const result = [];
  sentences.forEach((sentence, i) => {
    const words = sentence.split(/\\s+/).length;
    if (words > maxWords) result.push(i + 1);
  });
  return result;
}
`,
            tests: [
              { name: "finds the long sentence in the example", check: "JSON.stringify(longSentences('Short one. This sentence has exactly six words. Tiny.', 5)) === '[2]'" },
              { name: "a sentence with exactly maxWords words is allowed", check: "JSON.stringify(longSentences('One two three. Four five six seven.', 3)) === '[2]'" },
              { name: "handles ! and ? as sentence endings", check: "JSON.stringify(longSentences('Is this long enough to flag? Yes! Stop here right now please.', 4)) === '[1,3]'" },
              { name: "counts words across newlines and repeated spaces", check: "JSON.stringify(longSentences('Line  one\\nwraps onto   line two. Ok.', 4)) === '[1]'" },
              { name: "returns [] for empty text", check: "Array.isArray(longSentences('', 10)) && longSentences('', 10).length === 0" },
              { name: "ignores empty sentences from repeated punctuation", check: "JSON.stringify(longSentences('Wait... Then run all the tests again.', 3)) === '[2]'" },
            ],
            hints: [
              "Split on a regular expression that matches one or more of . ! or ?, such as /[.!?]+/.",
              "Trim each piece and filter out empty strings before counting.",
              "Split a sentence on /\\s+/ to count its words, and remember to add 1 to the array index.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Where should a warning about data loss go in a numbered procedure?",
              options: [
                "Directly before the step that causes data loss",
                "Directly after the step that causes the data loss",
                "In a troubleshooting section at the end of the page",
                "In the page's footer, so it doesn't interrupt the steps",
              ],
              answer: 0,
              feedback: [
                "Correct: readers who act as they read need the warning before they act.",
                "After the step, the damage may already be done.",
                "Troubleshooting is for after something goes wrong. This warning is meant to prevent it.",
                "Readers in the middle of a task rarely reach the footer.",
              ],
              explain: "Front-load warnings: put them before the action they apply to.",
            },
            {
              type: "multi",
              prompt: "Which headings work well as signposts in a user guide? Select all that apply.",
              options: ["Install on macOS", "Configure a proxy server", "Miscellaneous", "Advanced stuff"],
              answers: [0, 1],
              feedback: [
                "Yes: it names the task and the platform.",
                "Yes: it names a specific task in the reader's words.",
                "No: it tells the reader nothing about what is in the section.",
                "No: \"advanced\" means different things to different readers, and the heading doesn't say what the section covers.",
              ],
              explain: "Good headings describe the content, ideally as a task in the reader's own words.",
            },
          ],
          takeaways: [
            "Most readers scan, so put the most important information first at every level.",
            "Give each sentence one idea and each paragraph one topic.",
            "Use descriptive, parallel headings, numbered lists for steps, and tables for comparisons.",
            "Put warnings before the step they apply to, and write link text that describes the destination.",
          ],
        },
        {
          id: "consistent-inclusive-global",
          title: "Consistent terms, inclusive language and writing for translation",
          objectives: [
            "Use one term for each concept and record terms in a word list",
            "Replace exclusionary or dismissive language with clear alternatives",
            "Write sentences that work for readers using a second language or translation",
          ],
          body: `Three habits make documentation usable by more people: calling each thing by one name, choosing words that don't exclude or belittle readers, and writing sentences that survive translation. All three are about accuracy as much as courtesy.

## One concept, one term

Readers assume that different words mean different things. If your guide says "workspace" in one paragraph, "project" in the next and "folder" in a third, a careful reader will wonder whether these are three different things. In a technical product they often are.

Practical rules:

- **Pick one term for each concept and use it everywhere.** Synonyms that make an essay feel varied make documentation ambiguous.
- **Match the interface exactly.** If the button says **Save changes**, write "select **Save changes**", not "click Save" or "hit the update button".
- **Format names consistently.** For example, put code, commands and file names in code formatting, and interface labels in bold.
- **Keep a word list.** A short shared file listing preferred terms, terms to avoid and the reason for each helps a whole team stay consistent. It can also feed an automated check.

## Inclusive language

Inclusive language avoids words that exclude, stereotype or belittle readers. It is also usually *more precise*.

**Address the reader directly and neutrally.** Use "you" for the reader. When you refer to a third person, use "they", not "he" or "he or she".

**Drop dismissive words.** "Simply", "just", "easy" and "obviously" add no information, and they tell a reader who is struggling that the problem is them. "Simply run the migration" becomes "Run the migration".

**Prefer descriptive terms to metaphors with harmful associations.** Many style guides and projects have replaced some long-standing terms:

| Instead of | Prefer | Why it is clearer |
|---|---|---|
| whitelist / blacklist | allowlist / denylist (or blocklist) | Says what the list does |
| master / slave (for systems) | primary / replica | Describes the relationship |
| sanity check | quick check, confidence check | Describes the purpose without referring to mental health |
| dummy value | sample value, example value | Describes the role of the value |

When a term is part of a product's interface or API that you can't change, use it where you must, so readers can match it, but don't spread it into your own prose.

**Choose examples with care.** Use a range of names in examples, and avoid examples that assume a reader's country, currency, culture or abilities unless the context needs them.

## Writing for translation and global readers

Many readers of English documentation read it as a second language, and many pages are machine-translated or translated by people. Text that is easy to translate is usually easier to read for everyone:

- **Keep sentences short and complete.** Don't drop small words: "Make sure *that* the file *is* saved" translates better than "Make sure file saved".
- **Avoid idioms and slang.** "Out of the box", "a piece of cake" and "ballpark figure" may be translated literally. Say "by default", "easy to do" (or nothing) and "estimate".
- **Use one term per concept.** Translation tools and translation memories (stored, reused translations) depend on consistent terms.
- **Make pronouns clear.** In "When the client sends the request to the server, it logs it", which thing logs what? Repeat the noun.
- **Write unambiguous dates and numbers.** "04/03/2026" is 4 March in some countries and 3 April in others. Write "4 March 2026" or the ISO 8601 form "2026-03-04".
- **Avoid text inside images** where you can, because translators often can't edit it.

## Misconception: "This is just about being polite"

Courtesy matters, but these habits are mostly about getting information across correctly. "Allowlist" says what a list does; "whitelist" relies on a metaphor. A consistent term avoids a reader wondering whether two words name two things. An unambiguous date prevents a release happening a month early. Clear, inclusive, translatable writing is precise writing.

:::tip Automate the boring part
A simple script can scan text for words on your team's "avoid" list and suggest replacements. It won't understand context, so treat its output as prompts for a human to review.
:::`,
          keyTerms: [
            { term: "Word list", definition: "A team's shared list of preferred terms, terms to avoid and the reasons for each." },
            { term: "Inclusive language", definition: "Wording that avoids excluding, stereotyping or belittling readers." },
            { term: "Translation memory", definition: "A store of previously translated sentences that translators and tools reuse for consistency." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Check text against a word list",
            prompt: `Write \`check_terms(text, word_list)\`.

- \`word_list\` is a dictionary that maps a term to avoid (lowercase) to a suggestion, for example \`{"whitelist": "allowlist", "simply": "(delete)"}\`.
- Return a list of \`(found, suggestion)\` tuples, where \`found\` is the text exactly as it appears in \`text\` (keeping its capitals).
- Match **whole words only**, ignoring case: \`"just"\` must not match inside \`"adjust"\` or \`"justification"\`.
- Terms can contain spaces, such as \`"sanity check"\`.
- Return the findings **in the order they appear in the text**, including repeats.

Example: \`check_terms("Simply add it to the whitelist.", {"whitelist": "allowlist", "simply": "(delete)"})\` returns \`[("Simply", "(delete)"), ("whitelist", "allowlist")]\`.`,
            starter: `import re

def check_terms(text, word_list):
    findings = []
    # For each term, find every whole-word, case-insensitive match.
    # Keep where each match starts so you can sort by position.
    return findings
`,
            solution: `import re

def check_terms(text, word_list):
    findings = []
    for term, suggestion in word_list.items():
        pattern = r"\\b" + re.escape(term) + r"\\b"
        for match in re.finditer(pattern, text, flags=re.IGNORECASE):
            findings.append((match.start(), match.group(0), suggestion))
    findings.sort()
    return [(found, suggestion) for _, found, suggestion in findings]
`,
            tests: [
              { name: "finds a term and keeps its capitals", check: "check_terms('Simply run the script.', {'simply': '(delete)'}) == [('Simply', '(delete)')]" },
              { name: "matches whole words only", check: "check_terms('Adjust the justification.', {'just': '(delete)'}) == []" },
              { name: "returns findings in the order they appear", check: "check_terms('Add it to the whitelist, then just restart.', {'just': '(delete)', 'whitelist': 'allowlist'}) == [('whitelist', 'allowlist'), ('just', '(delete)')]" },
              { name: "handles terms with spaces", check: "check_terms('Do a Sanity check first.', {'sanity check': 'quick check'}) == [('Sanity check', 'quick check')]" },
              { name: "reports repeats", check: "check_terms('Just wait. Just retry.', {'just': '(delete)'}) == [('Just', '(delete)'), ('Just', '(delete)')]" },
              { name: "returns [] when nothing matches", check: "check_terms('Run the tests.', {'simply': '(delete)'}) == []" },
            ],
            hints: [
              "In a regular expression, \\b marks a word boundary. Use re.escape(term) so characters in the term are treated literally.",
              "re.finditer(pattern, text, flags=re.IGNORECASE) gives match objects; match.start() is the position and match.group(0) is the matched text.",
              "Collect (position, found, suggestion) tuples, sort them, then drop the position.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A setup guide uses \"workspace\", \"project\" and \"folder\" interchangeably for the same thing. A reader opens an issue asking how to convert a folder into a workspace.",
              prompt: "What does this show?",
              options: [
                "Inconsistent terms made the reader believe there were different concepts",
                "The reader didn't read the guide carefully enough",
                "The guide should use even more synonyms to cover how different people talk",
                "The product needs a conversion feature",
              ],
              answer: 0,
              feedback: [
                "Correct: readers reasonably assume that different words name different things.",
                "The reader inferred exactly what the varied wording implied. The fault lies in the text.",
                "More synonyms would make the confusion worse.",
                "The concepts are the same thing; the problem is the wording, not a missing feature.",
              ],
              explain: "Use one term per concept so readers don't invent distinctions that don't exist.",
            },
            {
              type: "single",
              prompt: "Which date format is least likely to be misread by an international audience?",
              options: ["2026-03-04", "03/04/2026", "04/03/26", "3/4"],
              answer: 0,
              feedback: [
                "Correct: the ISO 8601 order (year-month-day) is unambiguous. Writing \"4 March 2026\" also works.",
                "This is 3 April in some countries and 4 March in others.",
                "The day-month order is ambiguous, and the two-digit year adds more doubt.",
                "No year, and the day-month order is ambiguous.",
              ],
              explain: "ISO 8601 dates or spelled-out month names avoid the day-month ambiguity of numeric formats.",
            },
          ],
          takeaways: [
            "Use one term per concept, match interface labels exactly, and keep a shared word list.",
            "Address readers as \"you\", drop words like \"simply\" and \"just\", and prefer descriptive terms such as allowlist and primary/replica.",
            "Short, complete sentences without idioms, with clear pronouns and unambiguous dates, read and translate better.",
          ],
          resources: [
            { title: "Microsoft Writing Style Guide: Bias-free communication", url: "https://learn.microsoft.com/en-us/style-guide/bias-free-communication", note: "Guidance on inclusive, bias-free wording" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A how-to guide contains: \"It is recommended that the configuration file be backed up prior to the commencement of the upgrade.\"",
            prompt: "Which rewrite is best?",
            options: [
              "Before you start the upgrade, back up the configuration file.",
              "The configuration file should be backed up prior to upgrading.",
              "Backing up of the configuration file is recommended before upgrade commencement.",
              "You might want to think about backing up the config before you upgrade, just in case.",
            ],
            answer: 0,
            feedback: [
              "Correct: condition first, imperative action, common words.",
              "Still passive and still uses \"prior to\". It doesn't say who does the backup.",
              "Nominalisations such as \"backing up of\" and \"commencement\" make it harder to read.",
              "Hedging and \"just in case\" weaken an important instruction and add words.",
            ],
            explain: "Put the condition first, use the imperative, and replace inflated words.",
          },
          {
            type: "debug",
            language: "text",
            prompt: "This procedure follows the front-loading guidance except for one line. Click the line that puts important information too late.",
            code: `1. Stop the application server.
2. Open a terminal in the project folder.
3. Run purge-logs --older-than 0. This deletes every log file, so archive them first.
4. Run verify-config to check the settings.
5. Start the application server.`,
            answerLine: 3,
            fix: "3. Archive the log files: the next command deletes all of them. Then run purge-logs --older-than 0.",
            explain: "The warning comes after the destructive command. A reader who acts as they read will lose the logs before seeing it. Put the warning and the archive step first.",
          },
          {
            type: "single",
            prompt: "When is the passive voice a reasonable choice in documentation?",
            options: [
              "When the actor is unknown or truly irrelevant to the reader",
              "Whenever you want the text to sound more formal",
              "In instructions generally, so the reader doesn't feel ordered around",
              "Rarely: most style guides treat passive voice as a grammatical error",
            ],
            answer: 0,
            feedback: [
              "Correct: \"The file was last modified in 2024\" is fine because the actor doesn't matter.",
              "Formality is not a reason. It usually costs clarity.",
              "Instructions should be imperative, so the reader knows they are the actor.",
              "Passive voice is grammatical, and style guides don't call it an error. The advice is to use it deliberately, not by default.",
            ],
            explain: "Use the active voice by default and the passive deliberately, when the actor doesn't matter.",
          },
          {
            type: "multi",
            prompt: "Which sentences would cause problems for readers using translation tools or English as a second language? Select all that apply.",
            options: [
              "Once it's up and running, you're good to go.",
              "When the client sends the request to the server, it logs it.",
              "The release is planned for 05/06/2027.",
              "Run the tests before you open a pull request.",
              "Select Save, then close the settings window.",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: \"up and running\" and \"good to go\" are idioms that may be translated literally.",
              "Yes: it is unclear what \"it\" refers to in each case.",
              "Yes: the date could mean 5 June or 6 May depending on the reader's country.",
              "No: this is short, literal and unambiguous.",
              "No: it is short, literal and names each action, so it translates cleanly.",
            ],
            explain: "Idioms, unclear pronouns and ambiguous numeric dates are common obstacles for global readers.",
          },
          {
            type: "fill",
            prompt: "Putting the most important information at the start of a page, paragraph or sentence is called front-____.",
            accept: ["loading", "load", "front-loading", "frontloading"],
            explain: "Front-loading helps readers who scan, because they see the key point first.",
          },
          {
            type: "short",
            prompt: "Explain why replacing \"Simply drag the file into the window\" with \"Drag the file into the window\" improves documentation.",
            modelAnswer:
              "\"Simply\" adds no information. For a reader who finds the step hard, it suggests the problem is them, which is discouraging and can stop them asking for help. Removing it makes the instruction shorter and more direct without losing anything.",
            keyPoints: [
              "\"Simply\" adds no information",
              "It can make struggling readers feel the problem is their fault",
              "The direct imperative is shorter and just as precise",
            ],
          },
        ],
      },
    },
    {
      id: "readmes-and-guides",
      title: "READMEs, tutorials and how-to guides",
      summary: "Write the entry page of a project, a tutorial that newcomers can finish, and how-to guides that get competent readers to their goal.",
      lessons: [
        {
          id: "writing-a-readme",
          title: "Writing a README",
          objectives: [
            "List the sections a README needs and the order that serves readers",
            "Write a quick start that a newcomer can run successfully",
            "Keep a README short by linking to fuller documentation",
          ],
          body: `A README is the entry point to a project. On most code-hosting sites, a file named \`README.md\` in the repository's root folder is displayed on the project's front page, so it is often the first thing anyone reads. In a few seconds it must answer four questions: *What is this? Should I use it? How do I start? Where do I go next?*

## What to include

Most good READMEs contain these sections, roughly in this order:

1. **Name and one-sentence purpose.** What the project does and for whom. "tally counts how often each word appears in a text file" beats "A powerful, flexible text toolkit".
2. **Overview.** A short paragraph or list of key features, and why the project exists if that is not obvious.
3. **Quick start** (often called Installation and Getting started). Prerequisites with versions, the install command, and the smallest example that produces a visible result, *with the expected output*.
4. **Usage.** The two or three most common tasks, with links to the full guides.
5. **Configuration.** The options most people need, with a link to the full reference.
6. **Limitations.** What the project doesn't do, known issues, and supported platforms. This builds trust and saves evaluators time.
7. **Contributing.** How to report bugs and propose changes, usually a link to a \`CONTRIBUTING.md\` file.
8. **Licence.** The licence name and a link to the \`LICENSE\` file. Without a licence, others can't safely reuse the code.

Small projects can merge some of these. A library might fold configuration into usage. But a reader should always find purpose, quick start and licence.

## A worked example

Here is the Markdown source of a complete README for a small command-line tool. Options are code-formatted with backticks, and other pages are reached through descriptive Markdown links. The commands sit in fenced code blocks, so readers can copy them exactly.

~~~markdown
# tally

tally counts how often each word appears in a text file and prints
the most common words. It is a small, dependency-free Python script.

## Quick start

You need Python 3.11 or later.

1. Download tally.py into a folder.
2. In the same folder, create a file called notes.txt containing this one line:

   \`\`\`text
   the report and the data and the report
   \`\`\`

3. In that folder, run:

   \`\`\`bash
   python3 tally.py notes.txt --top 3
   \`\`\`

   You should see the three most common words:

   \`\`\`text
        3  the
        2  report
        2  and
   \`\`\`

## Usage

- Show more words: \`--top 20\`
- Treat "The" and "the" as different words: \`--case-sensitive\`

See [the how-to guides](docs/how-to.md) for common tasks and
[the reference](docs/reference.md) for every option.

## Configuration

tally has no configuration file. All options are command-line flags.

## Limitations

- Reads UTF-8 text only.
- Counts only the letters A to Z and apostrophes as parts of words, so
  "e-mail" is counted as "e" and "mail".
- Loads the whole file into memory, so very large files may be slow.

## Contributing

Bug reports and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

MIT. See the [LICENSE](LICENSE) file.
~~~

Notice what it does *not* contain: a history of the project, every option in detail, or a long installation guide for every operating system. Those belong in other pages, linked from here.

To run this quick start yourself, copy the code for \`tally.py\` from the capstone brief.

## Misconception: "The README should contain everything"

Long READMEs feel thorough, but they bury the quick start under material most readers don't need yet. A README is a landing page, not a manual. Keep it short enough that the quick start is near the top, and link to tutorials, how-to guides and reference for the rest. The test is simple: can a newcomer go from the top of the README to a working first result without scrolling past material that isn't for them?

## Make the quick start trustworthy

The quick start is the most important part of the README, and the most likely to break:

- **State prerequisites with versions.** "Python 3.11 or later" is checkable; "Python" is not.
- **Show expected output.** Readers need to know whether it worked.
- **Test it in a clean environment**, such as a new virtual environment, container or user account. Your own machine has tools, settings and cached credentials that a newcomer doesn't.
- **Re-test it at each release.** A quick start that worked last year is a common source of first-day failure.

:::tip Check the essentials automatically
Teams often add a small check to their build that fails if the README loses a required section. It can't judge quality, but it stops a section from disappearing by accident. You'll write one in the exercise.
:::`,
          keyTerms: [
            { term: "README", definition: "The entry-point document of a project, usually README.md in the repository root." },
            { term: "Quick start", definition: "The shortest path from nothing to a first working result, including prerequisites and expected output." },
            { term: "Clean environment", definition: "A setup with none of your own tools, settings or cached data, used to test instructions the way a newcomer would experience them." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Check a README for required sections",
            prompt: `Write \`missingSections(readme, required)\`.

- \`readme\` is the README text. \`required\` is an array of section names, such as \`["Quick start", "Usage", "Licence"]\`.
- A section counts as present only if a **heading line** has that name: a line that starts with one to six \`#\` characters followed by a space, as in \`## Usage\`.
- Compare names **ignoring case** and surrounding spaces, so \`## quick start\` satisfies \`"Quick start"\`.
- Mentions in ordinary text, such as "see the Licence section", don't count.
- Return the missing names in the same order as \`required\`, spelled as they are in \`required\`.`,
            starter: `function missingSections(readme, required) {
  // 1. Find the heading lines and extract their text.
  // 2. Return the required names that have no matching heading.
  return required.filter((name) => !readme.includes(name));
}
`,
            solution: `function missingSections(readme, required) {
  const headings = readme
    .split("\\n")
    .filter((line) => /^#{1,6} /.test(line))
    .map((line) => line.replace(/^#+/, "").trim().toLowerCase());
  return required.filter((name) => !headings.includes(name.trim().toLowerCase()));
}
`,
            tests: [
              { name: "returns [] when every section is present", check: "missingSections('# tool\\n## Quick start\\n## Usage\\n## Licence', ['Quick start', 'Usage', 'Licence']).length === 0" },
              { name: "lists a missing section", check: "JSON.stringify(missingSections('# tool\\n## Usage', ['Quick start', 'Usage'])) === '[\"Quick start\"]'" },
              { name: "ignores case in headings", check: "missingSections('## quick START', ['Quick start']).length === 0" },
              { name: "a mention in ordinary text does not count", check: "JSON.stringify(missingSections('## Usage\\nSee the Licence section.', ['Usage', 'Licence'])) === '[\"Licence\"]'" },
              { name: "keeps the order of the required list", check: "JSON.stringify(missingSections('# tool', ['Usage', 'Contributing', 'Licence'])) === '[\"Usage\",\"Contributing\",\"Licence\"]'" },
              { name: "accepts other heading levels", check: "missingSections('### Limitations', ['Limitations']).length === 0" },
            ],
            hints: [
              "Split the README into lines with split(\"\\n\").",
              "A regular expression such as /^#{1,6} / matches lines that start with one to six # characters and a space.",
              "Remove the leading # characters, trim, and lower-case each heading before comparing.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which README opening sentence best helps an evaluator?",
              options: [
                "pdfsplit splits a PDF into one file per page from the command line.",
                "pdfsplit is a powerful, modern, flexible solution for all your document needs.",
                "Welcome to the pdfsplit repository! Read on to learn what it can do for you.",
                "pdfsplit was started in 2021 as a weekend project.",
              ],
              answer: 0,
              feedback: [
                "Correct: it says exactly what the tool does and how it is used.",
                "Marketing adjectives don't tell the reader what it actually does.",
                "A greeting uses the most valuable line of the page for nothing.",
                "History may be interesting later, but it doesn't say what the tool does.",
              ],
              explain: "The first sentence should state concretely what the project does, so evaluators can decide quickly.",
            },
            {
              type: "multi",
              prompt: "Which make a README quick start more trustworthy? Select all that apply.",
              options: [
                "Prerequisites with version numbers",
                "The expected output of the first command",
                "Testing it in a clean environment before each release",
                "Describing every configuration option inside the quick start",
                "A badge showing how many stars the repository has on GitHub",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Yes: readers can check whether their setup qualifies.",
                "Yes: readers can tell whether it worked.",
                "Yes: your own machine hides missing steps that a newcomer will hit.",
                "No: that belongs in reference. A quick start should be the shortest path to a first result.",
                "No: popularity says nothing about whether the quick start works on a reader's machine.",
              ],
              explain: "A trustworthy quick start is short, states its prerequisites, shows expected output and is tested where newcomers start.",
            },
          ],
          takeaways: [
            "A README answers: what is this, should I use it, how do I start, and where do I go next?",
            "Include purpose, overview, quick start, usage, configuration, limitations, contributing and licence.",
            "Keep the README a landing page and link to fuller documentation.",
            "Show prerequisites and expected output in the quick start, and test it in a clean environment.",
          ],
          resources: [
            { title: "Basic writing and formatting syntax (GitHub Docs)", url: "https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax", note: "Headings, lists, links and code blocks in Markdown" },
          ],
        },
        {
          id: "writing-tutorials",
          title: "Writing tutorials that work",
          objectives: [
            "Structure a tutorial with a promised outcome, prerequisites and numbered steps",
            "Write an expected result for each step",
            "Test a tutorial by having someone follow it without help",
          ],
          body: `A tutorial's job is to get a newcomer to a real success and leave them able to do more on their own. As the author, you take responsibility for that success. If the learner gets stuck, the tutorial has failed, not the learner.

## The parts of a tutorial

**1. A promise.** Open by saying what the learner will build or achieve and roughly how long it takes: "In about 20 minutes you will build a command-line tool that counts words in a file and run it on your own text."

**2. Prerequisites.** List exactly what the learner needs before step 1:

- knowledge ("You can open a terminal and run a command")
- software, with versions ("Python 3.11 or later")
- accounts, access or files ("Download the sample file \`speech.txt\`")

Prerequisites protect the learner from discovering halfway through that they can't continue.

**3. Numbered steps, one action each.** Each step should be a single thing to do, written in the imperative. If a step contains "and then", it probably wants to be two steps.

**4. An expected result for each step.** Tell the learner what they should see: "You should see \`Created .venv\`", or "The page now shows a green **Connected** badge". Expected results let learners check their progress and notice mistakes early, close to their cause.

**5. A conclusion and next steps.** Summarise what they built and learned, and link to where to go next: usually a how-to guide or an explanation.

## A worked example

Here are two steps from a tutorial for the \`tally\` word counter:

> **Step 3. Count the words in the sample file.**
> In the folder that contains \`tally.py\` and \`speech.txt\`, run:

\`\`\`bash
python3 tally.py speech.txt --top 3
\`\`\`

> You should see three lines, each with a number and a word. The first line is the most common word in the file.

> **Step 4. Make the count case-sensitive.**
> Run the same command with \`--case-sensitive\` added. Words that start sentences, such as "The", are now counted separately from "the", so some numbers go down.

Each step has one action, an exact command and a result the learner can check. Step 4 also teaches something, by inviting the learner to notice a difference, without stopping for a lecture on how the matching works.

## Keep explanation minimal

Learners in a tutorial are concentrating on doing. Long explanations break that concentration. Give a sentence of explanation where it helps the learner understand what they just did, and link to the full explanation for later. "We use a virtual environment so this project's packages don't affect your other projects. The page *Why we use virtual environments* explains more." is about the right amount, with the page title linking to your explanation page.

## Misconception: "If it works on my machine, the tutorial works"

Your machine is the worst place to test a tutorial. You already have the tools installed, the environment variables set, the credentials cached and the context in your head. Your brain also fills in steps you skipped without noticing. Typical tutorial failures come from exactly these things:

- a step that depends on something installed earlier, but never mentioned
- a command run from the wrong folder because the tutorial never said which folder
- a sample file or account the learner doesn't have
- output that changed after an update, so the learner thinks something is wrong

## Test it cold

The most reliable test is a **cold run**: someone who has not seen the tutorial follows it exactly as written, in a clean environment, while you watch without helping. Write down every place they hesitate, guess, ask a question or see something different from the expected result. Each one is a bug in the tutorial.

If you can't find a volunteer, follow it yourself in a fresh virtual machine, container or user account, copying commands exactly from the page rather than from memory. Repeat the test whenever the product changes.

:::key A tutorial is tested, not just written
A tutorial isn't finished until someone new has followed it to the end without help.
:::`,
          keyTerms: [
            { term: "Prerequisites", definition: "What a reader must know, have installed or have access to before starting." },
            { term: "Expected result", definition: "What the reader should see after a step, so they can confirm it worked." },
            { term: "Cold run", definition: "A test in which someone unfamiliar with the instructions follows them exactly, without help." },
          ],
          exercise: {
            type: "order",
            title: "Put the tutorial in order",
            prompt: "These parts of a tutorial for a note-taking web app have been shuffled. Put them in the order a learner should meet them.",
            items: [
              "State what the learner will build and how long it takes",
              "List prerequisites: Node.js 24 or later and a terminal",
              "Create the project folder and install dependencies; expect an \"added packages\" message",
              "Start the development server; expect a local address in the terminal",
              "Open the address in a browser and add a note; expect it to appear in the list",
              "Summarise what was built and link to the how-to guide for deploying it",
            ],
            explain:
              "A tutorial promises an outcome, states prerequisites before any steps, then moves through steps that each have an expected result, and ends with a summary and next steps.",
          },
          check: [
            {
              type: "scenario",
              scenario: "During a cold run of your tutorial, the tester stops at step 5 and says, \"It says 'Run the server', but I'm not sure which folder I should be in.\"",
              prompt: "What is the best response?",
              options: [
                "Thank them, note it as a tutorial bug, and update the step to name the folder",
                "Tell them which folder, then carry on with the test",
                "Assume they are less experienced than your real audience, and leave the step as is",
                "Add a general warning at the top that readers should know their way around a terminal",
              ],
              answer: 0,
              feedback: [
                "Correct: hesitation in a cold run is exactly the evidence you are looking for.",
                "Helping during a cold run hides the problem. Note it, and only help if they are completely stuck.",
                "If a tester can't tell, many readers can't either. That is exactly what the test is for.",
                "A general warning doesn't fix the missing information in step 5.",
              ],
              explain: "Every hesitation in a cold run points to a gap in the instructions. Fix the step itself.",
            },
            {
              type: "single",
              prompt: "Why should every tutorial step include an expected result?",
              options: [
                "So learners can confirm each step worked and catch mistakes early",
                "To make the tutorial longer and look more thorough",
                "Because the output doubles as reference documentation for each command",
                "So learners can read the output instead of running the commands themselves",
              ],
              answer: 0,
              feedback: [
                "Correct: an early mismatch is far easier to diagnose than a failure five steps later.",
                "Length isn't the goal. Expected results are about confidence and error detection.",
                "Expected results are about the learner's progress. Describing what a command does is the job of reference.",
                "Learners should still run the commands; doing it is how they learn, and how they find out whether it works for them.",
              ],
              explain: "Expected results let learners check progress step by step, so problems surface close to their cause.",
            },
          ],
          takeaways: [
            "Open with the outcome, then list prerequisites, then give numbered steps with one action each.",
            "Give an expected result after each step so learners can check their progress.",
            "Keep explanation brief and link to fuller explanations.",
            "Test the tutorial with a cold run in a clean environment, and treat every hesitation as a bug.",
          ],
        },
        {
          id: "writing-how-to-guides",
          title: "Writing how-to guides and troubleshooting",
          objectives: [
            "Write a how-to guide with a goal-based title, prerequisites, steps and a verification step",
            "Find steps that will fail before readers do",
            "Write troubleshooting entries organised by symptom",
          ],
          body: `A how-to guide helps a reader who already knows the basics achieve a specific goal. They are usually in the middle of real work, with their own system and their own constraints. They want the shortest reliable route to done.

## The shape of a how-to guide

**Title: the goal.** Name what the reader will achieve, in their words: "Restore a database from a backup", "Rotate the API key", "Add a custom domain". Readers find how-to guides by searching for their goal, so the title is the most important line.

**Introduction: one or two sentences.** When would someone do this, and what is the end state? "Use this guide when you need to replace the reporting service's API key, for example after a team member leaves. At the end, the service uses the new key and the old one no longer works."

**Prerequisites.** Access, tools, versions and anything that must already be true: "You need administrator access to the dashboard and version 2.4 or later of the command-line tool."

**Steps.** Numbered, one action each, in the order performed. Unlike a tutorial, a how-to guide can branch: "If you deploy with Docker, do step 4a; otherwise, do step 4b."

**Verification.** A final step that proves the goal is reached: "Run \`report status\`. The output shows \`key: active (created today)\`."

**Troubleshooting** and **related links** at the end.

## Steps that will fail

Most broken guides break in predictable ways. When you review a guide, look for these:

- **Missing prerequisites:** a command needs a tool, permission or login that the guide never mentions.
- **Unstated location:** "Run \`make build\`" without saying which folder or which machine.
- **Inconsistent names:** step 3 creates \`config.toml\`, but step 5 refers to \`config.yml\`.
- **Unexplained placeholders:** "Replace \`YOUR_TOKEN\` with your token" without saying where to find the token.
- **Platform assumptions:** a command that works only on one operating system or shell.
- **Out-of-date details:** a button renamed in the latest interface, or output that changed.
- **Hidden order dependencies:** a step that only works if a later step was done first.

The best way to catch them is to follow the guide yourself on a system set up the way your readers' systems are, copying each command from the page.

## Troubleshooting entries

A troubleshooting section answers the question "it didn't work; now what?" Organise it by **symptom**, because that is what the reader can see. Quote error messages exactly, so readers can search for them:

> **Error: \`permission denied (publickey)\` when you push**
> **Cause:** Your SSH key isn't added to your account, or the agent isn't running.
> **Fix:** Add the key to your account settings, then run \`ssh-add\` and try again.

Each entry has three parts: the symptom as the reader sees it, the likely cause, and the fix. Where there are several possible causes, list them from most to least common.

## Misconception: "A troubleshooting section admits the product is broken"

Some writers leave troubleshooting out because it feels like admitting failure. But real systems vary, networks fail and readers make understandable mistakes. A good troubleshooting entry turns a support request or a lost afternoon into a two-minute fix. The questions people already ask in issues and chat are the best source for entries.

## Worked review: finding the failing step

Here is a draft guide for installing a report generator:

1. Create a virtual environment: \`python3 -m venv .venv\`
2. Activate it: \`source .venv/bin/activate\`
3. Install the dependencies: \`pip install -r requirements.txt\`
4. Copy the sample settings: \`cp settings.example.toml settings.toml\`
5. Generate a report: \`python -m reportgen --settings settings.yaml\`

Read it as a reader would. Steps 1 to 4 are consistent. Step 5 asks for \`settings.yaml\`, a file that doesn't exist, so the command fails with a "file not found" error. Fixing the file name is the first change. A careful reviewer would also note that step 2 works only in shells such as bash and zsh, so Windows readers need an alternative, and that the guide has no verification step.

:::tip Write down what you assumed
When you finish a draft, list every assumption it makes about the reader's system. Each one should become a prerequisite, a branch or a troubleshooting entry.
:::`,
          keyTerms: [
            { term: "Verification step", definition: "A final step that lets the reader prove the goal has been achieved." },
            { term: "Troubleshooting entry", definition: "A symptom, its likely cause and the fix, organised so readers can find it by what they see." },
          ],
          exercise: {
            type: "reflect",
            title: "Turn a support thread into a how-to guide",
            prompt: `A chat thread in your team reads:

> **Ana:** How do I change the port the dev server runs on? 3000 is taken.
> **Ben:** Set PORT in your .env file. Like PORT=4000.
> **Ana:** Did that, still on 3000.
> **Ben:** Oh, you have to restart the server, it only reads .env at startup.
> **Ana:** Now it's on 4000, but the login redirect goes back to localhost:3000.
> **Ben:** Yeah, also change CALLBACK_URL in .env to match. Then restart again.
> **Ana:** Works now. If .env doesn't exist, copy .env.example first, right?
> **Ben:** Yes.

Write a how-to guide from this thread. Include a goal-based title, a one-sentence introduction, prerequisites, numbered steps, a verification step and at least one troubleshooting entry.`,
            guidance: `A strong guide:

- **Has a goal-based title** such as "Run the development server on a different port".
- **Has a short introduction** that says when to use it: for example, when port 3000 is already in use.
- **Lists prerequisites**, such as a working local checkout of the project and permission to edit \`.env\`.
- **Puts the steps in the order they must be done**, which is not the order of the chat:
  1. If \`.env\` doesn't exist, copy \`.env.example\` to \`.env\`.
  2. Set \`PORT\` to the new port, for example \`PORT=4000\`.
  3. Set \`CALLBACK_URL\` to use the same port.
  4. Restart the development server, because it reads \`.env\` only at startup.
- **Ends with verification**: open the new address, sign in, and confirm the login redirect returns to the new port.
- **Includes troubleshooting built from the thread**, for example: symptom "the server still starts on 3000", cause "the server wasn't restarted", fix "restart it". Another good entry: symptom "login redirects to port 3000", cause "\`CALLBACK_URL\` still uses the old port".
- Uses exact names (\`PORT\`, \`CALLBACK_URL\`, \`.env.example\`) consistently, and imperative, active sentences.

The key insight is that a chat thread records the order in which problems were *discovered*. A guide must give the order in which steps are *performed*.

**Score your guide.** Give yourself one tick for each "yes":

1. Does the title name the reader's goal?
2. Is there a one-sentence introduction and a list of prerequisites?
3. Are the steps numbered in the order they are performed, starting with copying \`.env.example\` if needed?
4. Do you set both \`PORT\` and \`CALLBACK_URL\` before the restart?
5. Is there a verification step that checks the login redirect?
6. Is there at least one troubleshooting entry with a symptom, cause and fix?

Six ticks: strong. Four or five: revise using the points you missed. Three or fewer: reread "The shape of a how-to guide", then try again.`,
          },
          check: [
            {
              type: "single",
              prompt: "Which title is best for a how-to guide?",
              options: [
                "Add a custom domain to your site",
                "Domains",
                "Everything you need to know about DNS",
                "Advanced configuration, part 3",
              ],
              answer: 0,
              feedback: [
                "Correct: it names the goal in the reader's words.",
                "A single noun is a topic, not a goal. It suits a reference section better.",
                "This promises an explanation or a survey, not steps toward a goal.",
                "It tells the reader nothing about what they will achieve.",
              ],
              explain: "Readers search for their goal, so a how-to title should name it.",
            },
            {
              type: "scenario",
              scenario: "Users keep reporting the error \"ECONNREFUSED 127.0.0.1:5432\" when following your setup guide. It happens when the database isn't running.",
              prompt: "How should the troubleshooting entry be written?",
              options: [
                "Headed with the exact error, then the cause and the start command",
                "Headed \"Database problems\", with a paragraph about how databases work",
                "As a note asking readers to contact support whenever they see any error",
                "As a list of all the network errors the app could produce, with causes",
              ],
              answer: 0,
              feedback: [
                "Correct: readers search for what they see, then need the cause and the fix.",
                "A vague heading is hard to find, and an explanation of databases doesn't fix the error.",
                "This turns an easy, known fix into a support request.",
                "A long list of unrelated errors makes this one harder to find, and readers search for the text they actually see.",
              ],
              explain: "Organise troubleshooting by symptom, quote the exact error, and give the cause and fix.",
            },
          ],
          takeaways: [
            "A how-to guide has a goal-based title, a short introduction, prerequisites, ordered steps and a verification step.",
            "Review drafts for missing prerequisites, unstated locations, inconsistent names, unexplained placeholders and platform assumptions.",
            "Organise troubleshooting by symptom, quoting exact error messages, with a cause and a fix for each.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Following the section order in the README lesson's list, put these four sections from top to bottom.",
            items: [
              "Project name and one-sentence purpose",
              "Quick start with prerequisites and expected output",
              "Usage of the most common tasks",
              "Licence",
            ],
            explain: "Readers first need to know what the project is, then how to get a first result, then how to do common tasks. The licence comes at the end. Other sections, such as configuration and limitations, can move or merge in small projects, so they are left out here.",
          },
          {
            type: "debug",
            language: "bash",
            prompt: "This how-to guide sets up a report generator. Click the line (step) that will fail when a reader follows it exactly.",
            code: `python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp config.example.toml config.toml
python -m reportgen --config config.yml`,
            answerLine: 5,
            fix: "python -m reportgen --config config.toml",
            explain: "Step 4 creates config.toml, but step 5 points to config.yml, which doesn't exist. Inconsistent names are one of the most common causes of failing instructions.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "This line extracts heading text from a README so that \"## Quick Start\" matches the required name \"quick start\". Fill in the blank.",
            code: `const name = line.replace(/^#+/, "").trim().____();`,
            accept: ["toLowerCase", "toLocaleLowerCase"],
            explain: "Lower-casing both sides makes the comparison ignore case, so a heading's capitalisation doesn't cause a false \"missing section\" report.",
          },
          {
            type: "scenario",
            scenario: "Your tutorial works perfectly every time you run it. A new team member follows it and fails at step 2, because a command-line tool you installed months ago is missing on their laptop.",
            prompt: "What should you change?",
            options: [
              "Add the tool and version to the prerequisites; test in a clean environment",
              "Nothing: team members are expected to have the standard tools installed already",
              "Add a paragraph to step 2 that explains what the tool does and why it is needed",
              "Move step 2 to the end of the tutorial",
            ],
            answer: 0,
            feedback: [
              "Correct: the tutorial depended on something it never mentioned, and a clean environment would have revealed it.",
              "The tutorial is responsible for the learner's success. A requirement it never states is the tutorial's fault, and outside readers won't share your team's setup.",
              "Explanation doesn't install the missing tool, and the learner still fails at step 2.",
              "Later steps may depend on it, and the tool would still be missing.",
            ],
            explain: "Your own machine hides dependencies. State them as prerequisites and test in a clean environment.",
          },
          {
            type: "multi",
            prompt: "Which are differences between a how-to guide and a tutorial? Select all that apply.",
            options: [
              "A how-to guide can include branches for different situations",
              "A how-to guide assumes the reader already knows the basics",
              "A how-to guide's goal comes from the reader, not the author",
              "A how-to guide uses paragraphs of prose rather than numbered steps",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: real-world variations are fine in a how-to guide, but tutorials avoid them.",
              "Yes: tutorials are for learners; how-to guides are for people doing their work.",
              "Yes: in a tutorial the author chooses the task so learning goes smoothly; a how-to guide starts from what the reader needs to get done.",
              "No: both usually have numbered steps. The difference is the reader's need, not the format.",
            ],
            explain: "Both use steps. A how-to guide serves a competent reader's own goal and can branch; a tutorial follows a task the author chose for a learner.",
          },
          {
            type: "short",
            prompt: "Describe how to run a cold test of a tutorial and what to do with the results.",
            modelAnswer:
              "Ask someone who has not seen the tutorial to follow it exactly as written, in a clean environment, while you watch without helping. Note every place they hesitate, guess, ask a question or see a different result from the one the tutorial expects. Treat each of those as a bug, fix the tutorial, and repeat the test after changes.",
            keyPoints: [
              "A person new to the tutorial follows it exactly, in a clean environment",
              "The author watches without helping",
              "Hesitations, questions and mismatched results are recorded as bugs and fixed",
            ],
          },
        ],
      },
    },
    {
      id: "reference-and-comments",
      title: "Reference documentation and code comments",
      summary: "Structure API reference, write docstrings and JSDoc that tools can use, and write code comments that explain why and stay true.",
      lessons: [
        {
          id: "api-reference",
          title: "Structuring API reference",
          objectives: [
            "Describe the parts of a complete reference entry",
            "Document parameters, return values and errors precisely",
            "Write examples that run, and keep them running",
          ],
          body: `Reference documentation describes the product's machinery: functions, classes, commands, configuration keys, HTTP endpoints and error codes. Its readers are in the middle of work. They know what they want to use and need one precise fact, such as the default timeout or the exception raised for a missing file, so they can get back to their code.

## The qualities reference needs

- **Accurate.** A wrong default value in reference causes bugs in other people's code.
- **Complete.** Every public item is documented, including the awkward ones.
- **Consistent.** Every entry has the same sections in the same order, so readers know where to look.
- **Plain.** Reference states facts. Tutorials, opinions and history belong elsewhere, linked from it.

## The parts of an entry

A complete entry for a function usually has:

1. **Name and signature**, exactly as the reader will type them.
2. **A one-sentence summary** of what it does.
3. **Description** of behaviour that isn't obvious from the summary, such as side effects or ordering.
4. **Parameters**: for each one, its name, type, whether it is required, its default, and allowed values or units.
5. **Return value**: the type and meaning, including special cases such as an empty list.
6. **Errors**: which exceptions or error codes can occur, and when.
7. **An example** that runs, with its output.
8. **Version notes**, such as "Added in 1.2" or "Deprecated in 2.0; use \`top_items\` instead".

Here is an entry for a function from the small \`tally\` word counter used elsewhere in this course:

### top_words(counts, n=10)

Return the \`n\` most common words and their counts, most common first.

| Parameter | Type | Required | Description |
|---|---|---|---|
| \`counts\` | \`collections.Counter\` | Yes | Word counts, as returned by \`count_words()\`. |
| \`n\` | \`int\` | No, default 10 | How many words to return. Must be at least 1. |

**Returns:** a \`list\` of \`(word, count)\` tuples. If there are fewer than \`n\` distinct words, all of them are returned. Words with equal counts appear in the order they were first counted.

**Raises:** \`ValueError\` if \`n\` is less than 1.

\`\`\`python
>>> from tally import count_words, top_words
>>> top_words(count_words("the cat and the hat"), n=2)
[('the', 2), ('cat', 1)]
\`\`\`

Notice the details a reader might otherwise have to discover by experiment: the type of \`counts\`, the lower limit on \`n\`, what happens with fewer words, how ties are ordered and which error is raised.

## Units, ranges and defaults

Many reference bugs are missing units. "timeout: the timeout" leaves the reader guessing between seconds and milliseconds. Write "timeout (\`float\`, optional, default 30.0): seconds to wait for a response before raising \`TimeoutError\`". Do the same for ranges ("1 to 100"), formats ("an ISO 8601 date such as 2026-12-04") and allowed values ("one of \`csv\`, \`json\`").

## Examples that run

Readers copy examples. An example that doesn't run is worse than none, because it fails in the reader's code, not yours. Good examples:

- include the imports and setup they need
- use realistic values rather than \`foo\` and \`bar\`
- show the output or result
- are **tested**

Python's built-in \`doctest\` module can run examples written in the interactive \`>>>\` style above and report any whose output doesn't match. Other ecosystems have similar tools, and many teams simply run every example in their test suite. Either way, the build tells you when an example breaks.

## HTTP endpoints

Reference for a web API needs the same parts, plus a few that HTTP adds: the **method and path**, how to **authenticate**, where each parameter goes (path, query or body), the **response body**, and the **status codes** the endpoint can return. Here is an entry for a fictional web version of \`tally\`:

### GET /v1/files/{file_id}/top-words

Return the most common words in a file you have uploaded, most common first.

**Authentication:** a bearer token in the \`Authorization\` header.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| \`file_id\` | path | string | Yes | The ID returned when the file was uploaded. |
| \`n\` | query | integer | No, default 10 | How many words to return, 1 to 100. |

**Response 200** (\`application/json\`):

\`\`\`json
{ "words": [ { "word": "the", "count": 2 }, { "word": "cat", "count": 1 } ] }
\`\`\`

**Errors:** \`400\` if \`n\` is outside 1 to 100; \`401\` if the token is missing or invalid; \`404\` if no file has that ID.

Many teams also describe an HTTP API in an **OpenAPI** document: a machine-readable description in YAML or JSON, defined by the [OpenAPI Specification](https://spec.openapis.org/oas/). Documentation tools can render it as reference pages, and test tools can check requests against it. This fragment describes the same endpoint (authentication is left out to keep it short):

\`\`\`yaml
openapi: 3.1.1
info:
  title: Tally API
  version: 1.1.0
paths:
  /v1/files/{file_id}/top-words:
    get:
      summary: Return the most common words in an uploaded file
      parameters:
        - name: file_id
          in: path
          required: true
          schema:
            type: string
        - name: n
          in: query
          schema:
            type: integer
            minimum: 1
            maximum: 100
            default: 10
      responses:
        "200":
          description: The most common words, most common first
        "400":
          description: n is outside 1 to 100
        "404":
          description: No file has that ID
\`\`\`

Two rules from the specification catch many first attempts: every \`{name}\` in a path needs a matching parameter with \`in: path\` and \`required: true\`, and in OpenAPI 3.1, used here, every response needs a \`description\`. Status codes are quoted, as in \`"200"\`, so YAML and JSON treat them the same way. Like any generated reference, the rendered pages are only as good as the descriptions you write.

## Misconception: "Generated reference is complete documentation"

Tools can generate reference pages from docstrings and documentation comments, which keeps the reference close to the code. That is a good practice, but generation only copies what you wrote. If a parameter has no description, the generated page shows an empty cell. Generated pages also lack the overview a reader needs to find their way: which class to start with, and how the pieces relate. Treat generated reference as one part of the documentation set, and review the comments it is built from like any other documentation.

## Drift between code and reference

The most common reference failure is **drift**: the code changes and the reference doesn't. A parameter is added and never documented, or renamed so the documented name no longer exists. Checking automatically that every parameter in the code has an entry, and every entry matches a real parameter, catches drift at review time. You'll build that check in the exercise.`,
          keyTerms: [
            { term: "Signature", definition: "A function's name with its parameters (and their defaults), as a caller writes them." },
            { term: "Drift", definition: "When code changes but its documentation doesn't, so the two disagree." },
            { term: "doctest", definition: "A Python standard library module that runs interactive-style examples in documentation and checks their output." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Detect drift between code and reference",
            prompt: `Write \`auditParams(params, documented)\`.

- \`params\` is an array of the function's real parameter names, in order, such as \`["counts", "n"]\`.
- \`documented\` is an array of objects from the reference entry, such as \`{ name: "n", type: "int", description: "How many words to return." }\`.

Return an object with three arrays:

- \`missing\`: real parameters with no documented entry, in the order of \`params\`
- \`stale\`: documented names that are not real parameters, in the order of \`documented\`
- \`incomplete\`: real, documented parameters whose \`type\` or \`description\` is missing or only whitespace, in the order of \`documented\``,
            starter: `function auditParams(params, documented) {
  const missing = [];
  const stale = [];
  const incomplete = [];
  // Fill the three arrays.
  return { missing, stale, incomplete };
}
`,
            solution: `function auditParams(params, documented) {
  const names = documented.map((d) => d.name);
  const blank = (value) => typeof value !== "string" || value.trim() === "";
  const missing = params.filter((p) => !names.includes(p));
  const stale = documented.filter((d) => !params.includes(d.name)).map((d) => d.name);
  const incomplete = documented
    .filter((d) => params.includes(d.name) && (blank(d.type) || blank(d.description)))
    .map((d) => d.name);
  return { missing, stale, incomplete };
}
`,
            tests: [
              { name: "reports nothing when the reference matches", check: "JSON.stringify(auditParams(['counts', 'n'], [{ name: 'counts', type: 'Counter', description: 'Word counts.' }, { name: 'n', type: 'int', description: 'How many.' }])) === JSON.stringify({ missing: [], stale: [], incomplete: [] })" },
              { name: "finds an undocumented parameter", check: "JSON.stringify(auditParams(['counts', 'n'], [{ name: 'counts', type: 'Counter', description: 'Word counts.' }]).missing) === '[\"n\"]'" },
              { name: "finds a stale entry after a rename", check: "JSON.stringify(auditParams(['limit'], [{ name: 'n', type: 'int', description: 'How many.' }])) === JSON.stringify({ missing: ['limit'], stale: ['n'], incomplete: [] })" },
              { name: "flags entries with a blank type or description", check: "JSON.stringify(auditParams(['a', 'b'], [{ name: 'a', type: ' ', description: 'First.' }, { name: 'b', type: 'int' }]).incomplete) === '[\"a\",\"b\"]'" },
              { name: "does not report stale entries as incomplete", check: "auditParams(['a'], [{ name: 'a', type: 'int', description: 'x' }, { name: 'old', type: '' }]).incomplete.length === 0" },
            ],
            hints: [
              "Start with const names = documented.map((d) => d.name).",
              "missing: filter params by !names.includes(p). stale: filter documented by !params.includes(d.name).",
              "Write a small helper that returns true when a value is not a string or is only whitespace.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A reference entry says: \"timeout: the timeout value.\" What is the most important missing information?",
              options: [
                "The unit, type and default, and what happens when the timeout is hit",
                "The history of why a timeout was added",
                "A short tutorial section that teaches what timeouts are and why they matter",
                "The name of the developer who wrote the function",
              ],
              answer: 0,
              feedback: [
                "Correct: without a unit and default, readers have to guess or experiment.",
                "History belongs in an explanation or the changelog, not reference.",
                "Teaching belongs in a tutorial or explanation, linked from reference; the entry itself must state the facts.",
                "Authorship is in version control; it doesn't help a caller use the function.",
              ],
              explain: "Reference should state units, types, defaults and behaviour so callers don't have to guess.",
            },
            {
              type: "multi",
              prompt: "Which make a reference example trustworthy? Select all that apply.",
              options: [
                "It includes the imports and setup it needs",
                "It shows the output it produces",
                "It is run automatically, for example by doctest or the test suite",
                "It uses placeholder names like foo and bar wherever possible",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Yes: a reader should be able to copy and run it as is.",
                "Yes: the reader can check their result against it.",
                "Yes: automated runs catch examples broken by code changes.",
                "No: realistic values show how the function is actually used.",
              ],
              explain: "Complete, realistic, tested examples with output stay correct and teach the real use.",
            },
            {
              type: "single",
              prompt: "An OpenAPI document lists the path `/v1/files/{file_id}/top-words`. What must its parameters include?",
              options: [
                "A parameter named file_id, with in: path and required: true",
                "A query parameter named file_id, so callers can send ?file_id=",
                "Nothing extra: tools read the ID from the braces in the path itself",
                "A file_id field in the request body, where a GET request carries its IDs",
              ],
              answer: 0,
              feedback: [
                "Correct: the specification requires every templated name in a path to match a path parameter, and path parameters must be marked required.",
                "The ID is part of the path, not the query string. A query parameter with the same name doesn't describe the path template.",
                "The braces only mark where the value goes. The document must still declare the parameter, its location and its type.",
                "GET requests normally have no body, and this ID is part of the path, so it is declared as a path parameter.",
              ],
              explain: "In OpenAPI, each {name} in a path needs a matching parameter with in: path and required: true.",
            },
          ],
          takeaways: [
            "Reference must be accurate, complete, consistent and plain.",
            "Each entry gives the signature, summary, parameters with types, defaults and units, return value, errors, a runnable example and version notes.",
            "Test examples automatically so they keep running as the code changes.",
            "Generated reference is only as good as the comments behind it; check for drift.",
          ],
          resources: [
            { title: "Google developer documentation style guide", url: "https://developers.google.com/style", note: "Includes guidance on documenting code, API reference and examples" },
          ],
        },
        {
          id: "docstrings-and-jsdoc",
          title: "Docstrings and JSDoc",
          objectives: [
            "Write Python docstrings that follow PEP 257",
            "Write JSDoc comments with @param, @returns and @throws",
            "Explain why documentation that lives next to the code is easier to keep accurate",
          ],
          body: `The closest documentation to the code is the documentation *inside* it. Python docstrings and JavaScript documentation comments sit directly above or inside the function they describe. That placement has three benefits: a developer changing the code sees the documentation in the same place; editors show it when you hover over a call; and tools can turn it into reference pages.

## Python docstrings and PEP 257

In Python, a **docstring** is a string literal that is the first statement in a module, function, class or method. Python stores it in the object's \`__doc__\` attribute, which is what \`help()\` displays. **PEP 257** is the Python community's document of docstring conventions. Its key points:

- Use triple double quotes: \`"""like this"""\`.
- A **one-line docstring** is a phrase ending in a period. It describes the effect as a command: "Return the pathname", not "Returns the pathname".
- Don't just restate the signature. The reader can already see the parameter names.
- A **multi-line docstring** starts with a one-line summary, then a blank line, then more detail.
- The docstring should describe what callers need: arguments, return values, exceptions raised, side effects and restrictions.

PEP 257 doesn't prescribe a layout for the details. Many projects use labelled sections such as \`Args:\`, \`Returns:\` and \`Raises:\` (often called "Google style"). Pick one style per project and use it everywhere.

\`\`\`python
def top_words(counts, n=10):
    """Return the n most common words, most common first.

    Args:
        counts: A Counter of word frequencies, as returned by count_words().
        n: How many words to return. Must be at least 1.

    Returns:
        A list of (word, count) tuples. Fewer than n tuples are returned
        if there are fewer distinct words.

    Raises:
        ValueError: If n is less than 1.
    """
    if n < 1:
        raise ValueError("n must be at least 1")
    return counts.most_common(n)
\`\`\`

## JSDoc for JavaScript

**JSDoc** is a convention for documentation comments in JavaScript. A JSDoc comment starts with \`/**\` (two asterisks) and sits immediately before the code it documents. **Tags** beginning with \`@\` describe specific details:

- \`@param {type} name - description\` for each parameter. Write an optional parameter as \`[name]\`, and one with a default as \`[name=10]\`.
- \`@returns {type} description\` for the return value.
- \`@throws {ErrorType} description\` for errors the function can throw.
- \`@example\` for a usage example.
- \`@deprecated\` to mark something that should no longer be used, with what to use instead.

\`\`\`javascript
/**
 * Return the n most common words, most common first.
 *
 * @param {Map<string, number>} counts - Word counts, keyed by word.
 * @param {number} [n=10] - How many words to return. Must be at least 1.
 * @returns {Array<[string, number]>} Pairs of word and count.
 * @throws {RangeError} If n is less than 1.
 * @example
 * topWords(new Map([["the", 2], ["cat", 1]]), 1); // [["the", 2]]
 */
function topWords(counts, n = 10) {
  if (n < 1) throw new RangeError("n must be at least 1");
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
}
\`\`\`

Many editors read JSDoc comments and show them when you hover over a call, so a good comment helps every caller while they type.

The return type \`[string, number]\` is a tuple: an array of exactly two items. Tuple syntax comes from TypeScript, which understands JSDoc types in JavaScript files. The original JSDoc tool's type syntax has no tuple form, so if you generate pages with it, write \`Array<Array<(string|number)>>\` instead and describe the pairs in words.

## Misconception: "The docstring should describe the code"

A docstring is written for the **caller**, who wants to use the function without reading its body. "Loop over the counts and sort them" describes the implementation, which may change tomorrow. "Return the n most common words" describes the promise, which should stay stable. Implementation notes for maintainers belong in comments inside the function, which the next lesson covers.

Type annotations and type checkers help too, but they don't replace documentation. \`n: int\` tells you the type. It doesn't tell you that \`n\` must be at least 1, or what happens when it isn't.

## Keeping it true

Documentation in the code drifts like any other documentation. These habits help:

- Update the docstring in the **same change** as the behaviour.
- Ask reviewers to read docstrings as carefully as code.
- Run examples automatically, for instance with \`doctest\`.
- Use checks that flag undocumented public functions or mismatched parameter names.`,
          keyTerms: [
            { term: "Docstring", definition: "A string literal that is the first statement of a Python module, class or function, stored in __doc__." },
            { term: "PEP 257", definition: "The Python Enhancement Proposal that sets out conventions for docstrings." },
            { term: "JSDoc tag", definition: "A keyword such as @param or @returns inside a /** */ comment that describes one aspect of the code." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Write a PEP 257 docstring",
            prompt: `The function \`parse_duration\` works, but its documentation doesn't help a caller. Replace the comment and the weak docstring with a multi-line docstring that follows PEP 257:

- The first line is a summary in the **imperative mood** (for example "Convert..." or "Parse...", not "Converts..." or "This function..."), ending with a period.
- The second line is **blank**.
- The rest mentions the parameter \`text\`, what the function **returns** (a number of seconds), and that it raises \`ValueError\` for invalid input.

Don't change the code itself. The tests check the docstring's shape and that the function still works. They can only check the shape: whether your wording is clear is up to you.`,
            starter: `import re

def parse_duration(text):
    # parses the duration
    """Returns seconds"""
    match = re.fullmatch(r"(?:(\\d+)h)?(?:(\\d+)m)?(?:(\\d+)s)?", text.strip())
    if not text.strip() or match is None:
        raise ValueError(f"not a duration: {text!r}")
    hours, minutes, seconds = (int(g) if g else 0 for g in match.groups())
    return hours * 3600 + minutes * 60 + seconds
`,
            solution: `import re

def parse_duration(text):
    """Convert a duration such as "1h30m" into a number of seconds.

    Args:
        text: A duration made of hours (h), minutes (m) and seconds (s),
            in that order, such as "45s", "2m" or "1h30m".

    Returns:
        The total duration in seconds, as an int.

    Raises:
        ValueError: If text is empty or is not a valid duration.
    """
    match = re.fullmatch(r"(?:(\\d+)h)?(?:(\\d+)m)?(?:(\\d+)s)?", text.strip())
    if not text.strip() or match is None:
        raise ValueError(f"not a duration: {text!r}")
    hours, minutes, seconds = (int(g) if g else 0 for g in match.groups())
    return hours * 3600 + minutes * 60 + seconds
`,
            tests: [
              { name: "the function has a docstring", check: "parse_duration.__doc__ is not None and parse_duration.__doc__.strip() != ''" },
              { name: "the summary line ends with a period", check: "__import__('inspect').cleandoc(parse_duration.__doc__).splitlines()[0].rstrip().endswith('.')" },
              { name: "the summary uses the imperative mood", check: "__import__('inspect').cleandoc(parse_duration.__doc__).split()[0].lower() not in ('returns', 'converts', 'parses', 'this', 'the', 'a', 'function', 'gets', 'takes', 'calculates', 'turns')" },
              { name: "a blank line follows the summary", check: "len(__import__('inspect').cleandoc(parse_duration.__doc__).splitlines()) > 2 and __import__('inspect').cleandoc(parse_duration.__doc__).splitlines()[1].strip() == ''" },
              { name: "the docstring mentions text, seconds and ValueError", check: "all(word in parse_duration.__doc__ for word in ('text', 'seconds', 'ValueError'))" },
              { name: "the function still works", check: "parse_duration('1h30m') == 5400 and parse_duration('45s') == 45" },
            ],
            hints: [
              "Start the docstring with a verb in the command form, such as \"Convert\", and end the line with a period.",
              "Leave one empty line after the summary, then describe the argument, the return value and the error.",
              "Delete the \"# parses the duration\" comment: the docstring replaces it, and it says nothing useful.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which one-line docstring follows PEP 257?",
              options: [
                "\"\"\"Return the user's display name.\"\"\"",
                "\"\"\"Returns the display name of the user\"\"\"",
                "\"\"\"get_display_name(user) -> str\"\"\"",
                "'''This function gets the display name of the user.'''",
              ],
              answer: 0,
              feedback: [
                "Correct: triple double quotes, imperative mood, ending with a period.",
                "PEP 257 asks for the imperative (\"Return\") and a closing period.",
                "PEP 257 says not to restate the signature, which callers can already see.",
                "It uses triple single quotes, describes rather than commands, and opens with filler.",
              ],
              explain: "PEP 257 one-liners use triple double quotes and an imperative phrase ending in a period.",
            },
            {
              type: "code",
              language: "javascript",
              prompt: "Complete the JSDoc tag that documents the error this function can throw.",
              code: `/**
 * Parse a port number from a string.
 * @param {string} text - The port, such as "8080".
 * @returns {number} The port number.
 * @____ {RangeError} If the port is not between 1 and 65535.
 */`,
              accept: ["throws", "exception"],
              explain: "@throws (or its synonym @exception) documents an error the function can throw, with its type in braces.",
            },
          ],
          takeaways: [
            "Docstrings and JSDoc comments live next to the code, show up in editors and can generate reference.",
            "PEP 257: triple double quotes, an imperative summary ending in a period, a blank line, then details.",
            "JSDoc uses tags such as @param, @returns, @throws, @example and @deprecated.",
            "Write for the caller: document the promise, not the implementation.",
          ],
          resources: [
            { title: "PEP 257: Docstring Conventions", url: "https://peps.python.org/pep-0257/", note: "The full conventions" },
            { title: "JSDoc", url: "https://jsdoc.app/", note: "Reference for every JSDoc tag" },
          ],
        },
        {
          id: "code-comments",
          title: "Code comments: explain why, not what",
          objectives: [
            "Distinguish comments that add information from comments that repeat the code",
            "Recognise comments that have drifted from the code",
            "Write TODO comments with an owner and a tracking reference",
          ],
          body: `Docstrings speak to callers. Comments inside the code speak to the next person who has to *change* it, which is often you. Their job is to record what the code itself cannot say.

## What versus why

A comment that restates the code adds nothing, and it doubles what must be kept in sync:

\`\`\`python
page += 1  # add one to page
\`\`\`

A comment that explains *why* records knowledge that would otherwise be lost:

\`\`\`python
page += 1  # The reports API numbers pages from 1, but our loop counts from 0.
\`\`\`

The code says what happens. Good comments say why it happens this way, what would go wrong if you changed it, and what constraint the reader can't see from here.

## Comments worth writing

- **Reasons and intent.** "We sort before deduplicating because the API returns items in random order."
- **Non-obvious constraints.** "Must stay under 100 items: the upstream service rejects larger batches."
- **Workarounds**, with a link to the issue or bug report: "Work around a rounding bug in the chart library; remove when we upgrade past version 4 (issue 482)."
- **Warnings about consequences.** "Changing this key invalidates every saved session."
- **A summary of a complex algorithm**, with a reference to where it is described in full.

## Prefer clearer code where you can

Before writing a comment that explains *what* a piece of code does, ask whether the code could say it instead:

\`\`\`python
# Before: the comment explains a magic number
if age >= 18:  # adult
    ...

# After: the name explains it, and there is nothing to keep in sync
ADULT_AGE = 18
if age >= ADULT_AGE:
    ...
\`\`\`

Named constants, well-named functions and small, clear steps remove the need for many comments. Save comments for what no name can express, such as *why 18* if the reason is a specific regulation.

## Misconception: "More comments means better-documented code"

Comments are not free. Every comment must be read, and every comment can become wrong. Code full of comments that repeat it trains readers to skip comments, so they also skip the one that matters. Aim for fewer, more valuable comments.

## When comments lie

Compilers and interpreters ignore comments, so nothing stops a comment from going out of date. This is called **comment drift**:

\`\`\`javascript
const MAX_RETRIES = 5;

// Try the request up to 3 times before giving up.
for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
\`\`\`

Someone raised the limit and didn't update the comment. A reader now has to decide which to believe, and if they trust the comment, they will reason wrongly about the code. A comment that refers to the constant by name, "Try up to MAX_RETRIES times", or no comment at all, would have stayed true.

To keep comments honest:

- Update comments in the same change as the code, and review them as part of the diff.
- Avoid repeating numbers and names that live elsewhere; refer to them instead.
- Delete comments that no longer add anything.

## Commented-out code

Delete it. Version control remembers old versions, and commented-out blocks confuse readers: is this code meant to come back? Is it still relevant? If you need to record why something was removed, say so in the commit message.

## To-do comments

A to-do comment marks work that hasn't been done yet. By convention it starts with \`TODO\`, which is why developers talk about "TODOs". A bare marker followed by "fix this" tends to sit untouched for years: nobody owns it, and nobody can tell what "this" means.

A useful to-do comment answers three questions:

1. **Who owns it?** Many teams put the owner's name in parentheses straight after the marker.
2. **What needs doing?** "Remove the v1 fallback once all clients use v2" is an action; "this is bad" is a feeling.
3. **Where is it tracked?** An issue number puts the work in the same place as other planned work, so it gets prioritised instead of forgotten.

The knowledge check at the end of this lesson shows the format. Some teams also add an automated check that rejects to-do comments without an owner, because untracked TODOs pile up quietly.`,
          keyTerms: [
            { term: "Comment drift", definition: "When code changes but a nearby comment doesn't, so the comment becomes false." },
            { term: "Magic number", definition: "An unexplained literal value in code, such as 18 or 86400, whose meaning a reader must guess." },
            { term: "TODO comment", definition: "A comment marking unfinished work, most useful when it names an owner and a tracking reference." },
          ],
          exercise: {
            type: "classify",
            title: "Keep or rewrite?",
            prompt: "Decide whether each comment is worth keeping as written, or should be rewritten or removed.",
            categories: ["Keep as written", "Rewrite or remove"],
            items: [
              { text: "# Retry on 429 only: the payment API asks clients to back off, and other errors are permanent.", category: "Keep as written" },
              { text: "// Batch size must stay under 100: the search service rejects larger requests.", category: "Keep as written" },
              { text: "# TODO(sam): Drop the legacy CSV importer after the March migration (issue 731).", category: "Keep as written" },
              { text: "i = i + 1  # increment i", category: "Rewrite or remove" },
              { text: "// Returns the user's email   (above a function that now returns the whole user object)", category: "Rewrite or remove" },
              { text: "# TODO: fix this", category: "Rewrite or remove" },
              { text: "# old_total = sum(prices) * 1.2   (a commented-out line left from an earlier version)", category: "Rewrite or remove" },
            ],
            explain:
              "Keep comments that record reasons, constraints or tracked work. Remove comments that repeat the code, rewrite comments that have drifted from it, give vague TODOs an owner and a tracking reference, and delete commented-out code, because version control already keeps it.",
          },
          check: [
            {
              type: "single",
              prompt: "Which comment adds the most value?",
              options: [
                "# Use UTC: reports are compared across time zones, and local times would misalign them.",
                "# Get the current time.",
                "# This line calls datetime.now with the UTC time zone.",
                "# Time stuff",
              ],
              answer: 0,
              feedback: [
                "Correct: it records the reason, which the code can't show.",
                "It repeats what the code says.",
                "It describes the code mechanically, adding nothing a reader can't see.",
                "It is vague and gives no information.",
              ],
              explain: "The most valuable comments explain why the code is the way it is.",
            },
            {
              type: "single",
              prompt: "Which to-do comment follows the advice in this lesson?",
              options: [
                "# TODO(ana): Remove the v1 fallback once all clients use v2 (issue 512).",
                "# TODO: fix this",
                "# TODO(ana)",
                "# TODO: Remove the v1 fallback at some point.",
              ],
              answer: 0,
              feedback: [
                "Correct: it names an owner, a specific action and the issue that tracks it.",
                "No owner, no action and nothing to track it. \"This\" will mean nothing to the next reader.",
                "It has an owner, but says nothing about what to do.",
                "It describes the action, but has no owner and no tracking reference, and \"at some point\" means never.",
              ],
              explain: "A useful to-do comment names an owner, describes the work and points to where it is tracked.",
            },
          ],
          takeaways: [
            "Comments are for the next person to change the code: explain why, not what.",
            "Prefer clear names and constants to comments that explain what code does.",
            "Comments can drift and lie; update them in the same change and review them in the diff.",
            "Delete commented-out code, and give every TODO an owner and a tracking reference.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "javascript",
            prompt: "Click the line that contains a comment that has drifted from the code.",
            code: `function waitForReply(request) {
  // Timeout in seconds
  const TIMEOUT_MS = 5000;
  const reply = request({ timeout: TIMEOUT_MS });
  if (!reply.ok) {
    throw new Error("No reply before the timeout");
  }
  return reply;
}`,
            answerLine: 2,
            fix: "  // Timeout in milliseconds",
            explain: "The constant is named TIMEOUT_MS and holds 5000 milliseconds, but the comment says seconds. A reader who trusts it could enter a value a thousand times too small.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete this one-line docstring so it follows PEP 257's imperative style.",
            code: `def area(radius):
    """____ the area of a circle with the given radius."""
    return 3.14159 * radius ** 2`,
            accept: ["Return", "Calculate", "Compute", "Get", "Find", "Give"],
            explain: "PEP 257 asks for a command, such as \"Return\" or \"Calculate\", rather than a description such as \"Returns\".",
          },
          {
            type: "multi",
            prompt: "A reference entry for a function parameter should usually state which of the following? Select all that apply.",
            options: [
              "Its type",
              "Whether it is required, and its default if not",
              "Its units or allowed values, where relevant",
              "The name of the person who added it",
              "A step-by-step example of building an app that uses it",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: callers need to know what kind of value to pass.",
              "Yes: callers need to know whether they can omit it, and what happens if they do.",
              "Yes: missing units are one of the most common causes of misuse.",
              "No: authorship is recorded in version control and doesn't help callers.",
              "No: a walkthrough belongs in a tutorial or how-to guide. Reference links to it.",
            ],
            explain: "Type, requirement, default and units or allowed values are what callers need to pass a parameter correctly.",
          },
          {
            type: "scenario",
            scenario: "A pull request renames a function parameter from `n` to `limit`. The code and tests are updated, but the docstring still describes `n`.",
            prompt: "What should the reviewer do?",
            options: [
              "Ask for the docstring to be updated in the same pull request",
              "Approve it and open a separate issue to update the documentation later",
              "Approve it: docstrings are not part of the code",
              "Ask for the parameter rename to be reverted",
            ],
            answer: 0,
            feedback: [
              "Correct: documentation changes belong in the same change as the behaviour they describe.",
              "\"Later\" often means never, and the merged docs are wrong immediately.",
              "Docstrings are what callers read in their editors and in generated reference; they matter.",
              "The rename may be a good change. The problem is the missing documentation update.",
            ],
            explain: "Update documentation in the same change as the code, so they never disagree in the main branch.",
          },
          {
            type: "single",
            prompt: "You add a temporary workaround for a date-parsing bug in a library. Which comment best tells a future maintainer when it can be removed?",
            options: [
              "# TODO(priya): Delete once the library fix ships and we upgrade (issue 318).",
              "# TODO(priya): Temporary workaround, please clean up when you can (issue 318).",
              "# TODO: Calls the old parser first and then converts whatever it returns.",
              "# TODO: Do not touch this block, as it has caused trouble for us before.",
            ],
            answer: 0,
            feedback: [
              "Correct: it names an owner, the condition for removal and where progress is tracked.",
              "It names an owner and an issue, but not what has to happen before the code can go.",
              "It describes what the code does, not why it is there or when it can be removed.",
              "A warning with no reason or end condition leaves the workaround in place for good.",
            ],
            explain: "A useful TODO for a workaround says what must happen before it can be removed, who owns it and where that is tracked.",
          },
          {
            type: "short",
            prompt: "Explain why generated API reference is not, on its own, complete documentation.",
            modelAnswer:
              "Generators only copy the docstrings and comments in the code, so any missing or vague description appears as a gap in the reference. Generated pages also lack the overview a reader needs, such as where to start and how the parts relate, and they don't replace tutorials, how-to guides or explanations.",
            keyPoints: [
              "Generated reference is only as good as the source comments",
              "It lacks an overview or orientation for the reader",
              "Other documentation types are still needed",
            ],
          },
        ],
      },
    },
    {
      id: "visuals-and-docs-as-code",
      title: "Diagrams, docs-as-code and maintenance",
      summary: "Use diagrams and screenshots well, keep documentation in version control with review and automated checks, and record change with changelogs, semantic versioning and deprecation notes.",
      lessons: [
        {
          id: "diagrams-and-visuals",
          title: "Diagrams and visuals",
          objectives: [
            "Decide when a diagram or screenshot helps and when text is better",
            "Write alt text and text descriptions for diagrams",
            "Keep diagrams current by storing their source with the code",
          ],
          body: `A good diagram can show in seconds how parts of a system relate, which would take paragraphs to describe. A poor one is decoration at best, and at worst a confident picture of a system that no longer exists.

## When a visual helps

Diagrams are strongest when the information is about **relationships** rather than sequences of words:

- **Structure:** which components exist and which talk to which, as in an architecture overview.
- **Flow:** how a request moves through services, or how data moves through a pipeline.
- **State:** the states an order can be in and what moves it between them.
- **Location:** where a control sits in an interface, for example in an annotated screenshot.

Text is usually better for **instructions**, **exact values** and anything the reader needs to copy, search or translate. A screenshot of a terminal command can't be copied. A screenshot of an error message can't be found by searching. A diagram with labels baked into an image can't easily be translated.

## Misconception: "A picture is worth a thousand words"

Only to readers who can see it, and only if it is accurate. A diagram is invisible to someone using a screen reader unless you provide a text alternative. It is misleading once the system changes and the diagram doesn't. A diagram should support the text, not replace it. Someone who reads only the text should still get the essential information.

## Making diagrams readable

- **One idea per diagram.** An "everything" diagram shows nothing clearly. Draw a context diagram and a separate request-flow diagram instead of one diagram with both.
- **Label every box and arrow.** An unlabelled arrow could mean "calls", "sends data to" or "depends on".
- **Use a legend** if shapes or line styles carry meaning.
- **Don't rely on colour alone.** Some readers can't distinguish red from green. Add labels, patterns or icons as well.
- **Use readable text.** If readers must zoom in to read labels, the diagram is too dense.

## Screenshots

Screenshots go out of date every time the interface changes, so use them where they truly help, such as showing where an unfamiliar control is. When you do use them, crop to the relevant area, highlight the element the text refers to, and check that they show no personal data, real tokens or internal addresses. Keep the steps themselves in text.

## Alt text and text descriptions

**Alt text** is the text alternative for an image. Screen readers read it aloud, and browsers show it if the image fails to load. In Markdown, it goes in the square brackets: \`![alt text](diagram.png)\`.

Good alt text conveys the image's **information or purpose**, not its appearance:

- Weak: "Diagram with boxes and arrows."
- Better: "Request flow: the browser calls the API over HTTPS; the API reads from the database and publishes an event to the queue, which a worker processes."

For a complex diagram, keep the alt text short and give a **full text description** next to the image, such as a list of components and connections. Everyone benefits: the description is searchable, translatable and easy to check against the system. Purely decorative images should have empty alt text so screen readers skip them.

## Keeping diagrams current

Diagrams drift for the same reason comments do: changing the system doesn't force anyone to update the picture. Two practices help.

**Store the editable source in the repository**, next to the exported image, so whoever changes the system can update the diagram. A PNG with no source file usually gets redrawn from scratch or, more often, left wrong.

**Consider diagrams as code.** Text-based formats describe a diagram in plain text, and a tool draws it. Mermaid is one such format, and GitHub renders Mermaid code blocks in Markdown files as diagrams:

\`\`\`mermaid
flowchart LR
    Browser -->|HTTPS request| API
    API -->|SQL query| Database
    API -->|publish event| Queue
    Queue --> Worker
\`\`\`

Because the source is text, changes show up in diffs and go through review like any other change. The text also doubles as a rough description of the diagram.

:::tip Date your diagrams
A caption such as "Architecture as of version 3.2" tells readers how much to trust a diagram, and tells maintainers when it might need checking.
:::`,
          keyTerms: [
            { term: "Alt text", definition: "A short text alternative for an image that conveys its information or purpose." },
            { term: "Text description", definition: "A fuller written equivalent of a complex image, placed next to it." },
            { term: "Diagrams as code", definition: "Describing diagrams in a text format that a tool renders, so they can be versioned and reviewed like code." },
          ],
          exercise: {
            type: "reflect",
            title: "Describe a diagram in words",
            prompt: `Your project's documentation has an architecture diagram showing:

- a **mobile app** and a **web app**, both sending requests to an **API gateway**
- the gateway forwarding requests to an **orders service** and a **users service**
- each service with its **own database**
- the orders service sending messages to a **payment provider** outside your system, drawn with a dashed line and a different colour to show it is external

Write (1) alt text of one or two sentences, and (2) a full text description that would let someone who can't see the diagram understand the architecture. Then name one way to keep this diagram accurate as the system changes.`,
            guidance: `A strong answer:

- **Alt text** states the purpose and the key structure briefly, for example: "Architecture overview: mobile and web apps call an API gateway, which routes to the orders and users services; the orders service also calls an external payment provider."
- **Doesn't describe appearance** ("boxes", "arrows", "blue") unless appearance carries meaning.
- **Text description** lists every component and every connection, with direction. A list works well:
  - The mobile app and the web app send requests to the API gateway.
  - The gateway forwards requests to the orders service and the users service.
  - The orders service has its own database; so does the users service.
  - The orders service sends messages to the payment provider, which is outside our system.
- **Conveys the meaning of the dashed line and colour in words** ("outside our system"), because colour and line style are invisible to some readers.
- **Keeping it accurate:** store the diagram's editable source (or a diagrams-as-code version, such as Mermaid) in the repository and update it in the same pull request as architecture changes. Adding a caption with the version or date also helps.

**Score your answer.** Give yourself one tick for each "yes":

1. Is your alt text one or two sentences that state the diagram's purpose and main structure?
2. Does it avoid describing appearance, such as boxes, arrows or colours?
3. Does your text description name all eight components?
4. Does it give every connection, with its direction?
5. Does it say in words that the payment provider is outside your system?
6. Did you name a concrete way to keep the diagram accurate, such as storing its source in the repository?

Six ticks: strong. Four or five: revise using the points you missed. Three or fewer: reread "Alt text and text descriptions", then try again.`,
          },
          check: [
            {
              type: "single",
              prompt: "A guide shows the installation command only as a screenshot of a terminal. What is the main problem?",
              options: [
                "Readers can't copy or search it, and screen readers can't read it",
                "Screenshots make pages load more slowly, especially for readers on mobile data",
                "Terminal screenshots should use a dark theme to match most terminals",
                "There is no problem as long as the screenshot is sharp and the text is large",
              ],
              answer: 0,
              feedback: [
                "Correct: commands belong in text, where readers can copy them and every reader can access them.",
                "Load time is minor compared with readers being unable to use the command.",
                "Theme is a style choice; the problem is that the command isn't text.",
                "Sharpness and size don't make the command copyable, searchable or readable by a screen reader.",
              ],
              explain: "Put commands, code and error messages in text. Use images only for what text can't show.",
            },
            {
              type: "single",
              prompt: "Which is the best alt text for a chart showing that build time fell from 12 minutes to 4 minutes after caching was added?",
              options: [
                "Bar chart: average build time fell from 12 minutes to 4 minutes after caching was added.",
                "Chart",
                "A blue bar and a shorter green bar",
                "Image of build times, see above",
              ],
              answer: 0,
              feedback: [
                "Correct: it conveys the information the chart exists to show.",
                "It gives no information at all.",
                "It describes appearance, not meaning.",
                "It is vague, and \"see above\" doesn't help a reader who can't see the image.",
              ],
              explain: "Alt text should convey what the image shows and why it is there.",
            },
          ],
          takeaways: [
            "Diagrams suit relationships, flows and states; text suits instructions, values and anything readers copy or search.",
            "Give each diagram one idea, label everything, and don't rely on colour alone.",
            "Write alt text that conveys information, and add a full text description for complex diagrams.",
            "Store diagram sources, or diagrams as code, in the repository so they are updated with the system.",
          ],
        },
        {
          id: "docs-as-code",
          title: "Docs as code: Markdown, version control and review",
          objectives: [
            "Explain the docs-as-code approach and why it keeps documentation closer to the truth",
            "Review documentation changes alongside code changes",
            "Describe automated checks for documentation, including link checking",
          ],
          body: `**Docs-as-code** means writing and maintaining documentation with the same tools and habits as code: plain-text files, usually Markdown, stored in version control, changed through reviewed pull requests, and checked and published automatically.

## Why it helps

- **Docs change with the code.** When documentation lives in the same repository, one pull request can change both the behaviour and its description. The reviewer sees both together and can ask "where is the documentation for this?" before anything is merged.
- **History and accountability.** Version control records who changed what and why, lets you compare versions, and lets you undo a bad change.
- **Review.** Documentation gets a second pair of eyes, just like code.
- **Automation.** Builds can check links, test examples and publish the site.
- **Familiar tools.** Developers can contribute without learning a separate content system.

## Markdown in brief

Markdown is a plain-text format that renders to formatted text. Most docs-as-code projects use it because it is readable even before it is rendered:

\`\`\`markdown
# Page title

## Section heading

A paragraph with **bold**, *italic* and \`inline code\`.

- A bulleted item
- Another item

1. A numbered step
2. The next step

[Link text that describes the target](docs/install.md)

| Option | Default |
|---|---|
| --top | 10 |
\`\`\`

Code blocks are fenced with a line of three backticks before and after, with the language name after the opening backticks so the code is highlighted. Different platforms support slightly different extensions, so check the documentation of the one you publish to.

## Reviewing documentation

When you review a pull request that changes documentation, or changes behaviour that documentation describes, check:

1. **Accuracy:** do the steps and examples match the current behaviour? Has anyone run them?
2. **Type and audience:** is this the right kind of page for the reader's need?
3. **Completeness:** are new parameters, options and errors documented? Is there a changelog entry?
4. **Clarity:** active voice, front-loaded, consistent terms.
5. **Links and images:** do links point where they should? Do images have alt text?

Many teams add a checklist item such as "Documentation updated" to their pull request template, so documentation is part of "done", not an afterthought.

## Misconception: "Docs in the repository stay up to date automatically"

Putting documentation next to the code makes it *easier* to update, not automatic. A function can still change without its guide changing. Docs-as-code works when it comes with process: reviewers who ask for documentation, templates that remind authors, and checks that fail when something breaks.

## Automated checks

Common checks that run on every pull request include:

- **Building the docs site**, so syntax errors are caught before publishing.
- **Link checking**, so broken links are caught before readers find them.
- **Running examples**, so code samples still work.
- **Style and spelling checks**, often built on a word list like the one in Module 2.

Each check has well-known tools. These are examples, not requirements; choose what fits your project's languages:

| Check | Example tools |
|---|---|
| Build the site | [MkDocs](https://www.mkdocs.org/) (\`mkdocs build --strict\` stops on any warning), Sphinx |
| Generate reference | Sphinx's [autodoc](https://www.sphinx-doc.org/en/master/usage/extensions/autodoc.html) extension for Python docstrings, [TypeDoc](https://typedoc.org/) for TypeScript comments |
| Lint the Markdown | [markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2) |
| Check prose style | [Vale](https://vale.sh/), configured with a \`.vale.ini\` file |
| Check links | [lychee](https://github.com/lycheeverse/lychee) (\`--offline\` checks only local files) |
| Run examples | Python's \`doctest\`, or your normal test suite |

A continuous integration job can run them as one short script. \`set -e\` makes the script stop, and the job fail, at the first command that reports a problem:

\`\`\`bash
set -e
pip install mkdocs
mkdocs build --strict
npx markdownlint-cli2 "docs/**/*.md" "#node_modules"
vale sync
vale docs/
lychee --offline README.md docs/*.md
python3 -m doctest tally.py
\`\`\`

This assumes an \`mkdocs.yml\` and a \`.vale.ini\` in the repository root. The last line runs the \`>>>\` examples in \`tally.py\`'s docstrings. The capstone's \`tally.py\` has none yet, so until you add one, this step passes without checking anything. It also assumes Vale, lychee, Node.js and Python are already installed on the runner.

## Link checking in practice

Links break in three common ways:

- **Internal links** break when a file is moved or renamed. A link to \`docs/setup.md\` fails after someone renames the file to \`docs/install.md\`.
- **Anchors** break when a heading changes, because the anchor is usually generated from the heading text.
- **External links** break when other sites reorganise. This is called **link rot**.

Internal links are entirely under your control, so it is reasonable to fail the build when one breaks. External links can fail temporarily for reasons that have nothing to do with your change, such as a slow server, so many teams check them on a schedule and report problems rather than blocking every pull request.

A basic internal link checker needs to find each link in a Markdown file, ignore external links and same-page anchors, remove any \`#section\` part, and confirm the target file exists. You will write one in the exercise.

:::key Documentation is part of the change
In a docs-as-code workflow, a change isn't finished until its documentation is updated, reviewed and checked, in the same pull request.
:::`,
          keyTerms: [
            { term: "Docs-as-code", definition: "Maintaining documentation as plain-text files in version control, with review and automated checks." },
            { term: "Pull request", definition: "A proposed set of changes that others review before it is merged into the main branch." },
            { term: "Link rot", definition: "Links that stop working because their targets were moved or deleted." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Find broken internal links",
            prompt: `Write \`brokenLinks(markdown, files)\` for a README at the root of a repository.

- \`markdown\` is the README text. \`files\` is an array of file paths that exist in the repository, such as \`["docs/install.md", "LICENSE"]\`.
- A link looks like \`[text](target)\`.
- **Ignore** targets that start with \`http://\`, \`https://\`, \`mailto:\` or \`#\`.
- For other targets, remove any \`#section\` part and any leading \`./\`, then check whether the path is in \`files\`.
- Return the **original targets** (as written in the link) that point to missing files, in the order they appear.`,
            starter: `function brokenLinks(markdown, files) {
  const broken = [];
  // Find every [text](target) link, skip external links and anchors,
  // and check that the file part of the target exists.
  return broken;
}
`,
            solution: `function brokenLinks(markdown, files) {
  const broken = [];
  const linkPattern = /\\[[^\\]]*\\]\\(([^)\\s]+)\\)/g;
  for (const match of markdown.matchAll(linkPattern)) {
    const target = match[1];
    if (/^(https?:\\/\\/|mailto:|#)/.test(target)) continue;
    const path = target.split("#")[0].replace(/^\\.\\//, "");
    if (!files.includes(path)) broken.push(target);
  }
  return broken;
}
`,
            tests: [
              { name: "returns [] when every internal link exists", check: "brokenLinks('See [install](docs/install.md) and [licence](LICENSE).', ['docs/install.md', 'LICENSE']).length === 0" },
              { name: "reports a link to a missing file", check: "JSON.stringify(brokenLinks('See [setup](docs/setup.md).', ['docs/install.md'])) === '[\"docs/setup.md\"]'" },
              { name: "ignores external links and mailto", check: "brokenLinks('[site](https://example.com) [mail](mailto:team@example.com) [old](http://example.org)', []).length === 0" },
              { name: "ignores same-page anchors", check: "brokenLinks('Jump to [usage](#usage).', []).length === 0" },
              { name: "checks the file part of a link with an anchor", check: "JSON.stringify(brokenLinks('[a](docs/usage.md#config) [b](docs/gone.md#top)', ['docs/usage.md'])) === '[\"docs/gone.md#top\"]'" },
              { name: "handles a leading ./", check: "brokenLinks('[contributing](./CONTRIBUTING.md)', ['CONTRIBUTING.md']).length === 0" },
              { name: "reports broken links in order", check: "JSON.stringify(brokenLinks('[x](b.md) [y](a.md) [z](c.md)', ['a.md'])) === '[\"b.md\",\"c.md\"]'" },
            ],
            hints: [
              "The regular expression /\\[[^\\]]*\\]\\(([^)\\s]+)\\)/g captures the target inside the parentheses.",
              "Use markdown.matchAll(pattern) in a for...of loop; match[1] is the captured target.",
              "Test for external targets with /^(https?:\\/\\/|mailto:|#)/, then use split(\"#\")[0] and replace(/^\\.\\//, \"\").",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A pull request adds a required `--region` option to a command. The code and tests are updated, but the command's reference page and the README quick start are not.",
              prompt: "In a docs-as-code workflow, what should happen?",
              options: [
                "The reviewer asks for both docs to be updated in this pull request",
                "The change is merged, and a technical writer updates the docs at the end of the quarter",
                "The change is merged, because documentation lives in a separate process",
                "The reviewer rejects the feature, because changing a command's options breaks users",
              ],
              answer: 0,
              feedback: [
                "Correct: documentation is part of the change, so it is reviewed and merged with it.",
                "Until then, the quick start fails for every new user, because the required option is missing.",
                "Keeping docs in the same repository and review process is the point of docs-as-code.",
                "The feature may be fine. The problem is the missing documentation, which the same pull request can fix.",
              ],
              explain: "Docs-as-code treats documentation as part of the change: updated, reviewed and merged together.",
            },
          ],
          takeaways: [
            "Docs-as-code keeps documentation in version control, changed through reviewed pull requests and checked automatically.",
            "Update documentation in the same pull request as the behaviour it describes.",
            "Review docs for accuracy, type, completeness, clarity, links and alt text.",
            "Fail the build on broken internal links; check external links on a schedule.",
          ],
          resources: [
            { title: "Basic writing and formatting syntax (GitHub Docs)", url: "https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax", note: "Markdown headings, links, lists, code blocks and more" },
          ],
        },
        {
          id: "changelogs-and-versions",
          title: "Changelogs, semantic versioning and release notes",
          objectives: [
            "Write a changelog that follows the Keep a Changelog conventions",
            "Choose the right semantic version number for a release",
            "Announce deprecations and write release notes that put breaking changes first",
          ],
          body: `Documentation describes the present. Changelogs, version numbers and release notes describe *change*, so that people who depend on your software can upgrade with confidence.

## Changelogs

A **changelog** is a file, conventionally \`CHANGELOG.md\`, that lists the notable changes in each version. The [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) project sets out widely used conventions:

- Changelogs are **for humans**, not machines.
- There is an entry for **every version**, with the **latest version first**.
- Each version shows its **release date**, written as \`YYYY-MM-DD\`.
- Changes are grouped by type: **Added**, **Changed**, **Deprecated**, **Removed**, **Fixed** and **Security**.
- An **Unreleased** section at the top collects changes that haven't been released yet.
- The changelog says whether the project follows semantic versioning.

\`\`\`markdown
# Changelog

All notable changes to this project are documented in this file.
This project follows Semantic Versioning.

## [Unreleased]

### Added
- Option --min-length to skip words shorter than a given length.

## [1.1.0] - 2026-11-20

### Added
- Option --case-sensitive to count "The" and "the" separately.

### Fixed
- Words containing apostrophes, such as "don't", are counted as one word.

## [1.0.0] - 2026-10-05

### Added
- First stable release: count words in a UTF-8 text file and print the
  most common ones with --top.

[Unreleased]: https://github.com/example/tally/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/example/tally/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/example/tally/releases/tag/v1.0.0
\`\`\`

This is the changelog of the small \`tally\` word counter used throughout this course. The last three lines are Markdown link definitions, as in Keep a Changelog's own example: they turn each bracketed heading into a link that compares that release with the previous one. A **Deprecated** section would appear in the same way, listing features that still work but will be removed.

## Misconception: "The changelog is just the commit log"

Commit messages are written for developers working on the project: "fix typo", "refactor parser", "merge branch". Keep a Changelog lists dumping a commit log into the changelog as a bad practice. A changelog entry is written for *users*: what changed for them, in their terms. Commits that don't affect users, such as internal refactoring, don't belong in it at all.

## Semantic versioning

[Semantic Versioning](https://semver.org/) (SemVer) gives a version number the form **MAJOR.MINOR.PATCH** and says which part to increase:

- **MAJOR** when you make incompatible changes to the public API (2.0.0).
- **MINOR** when you add functionality in a backward-compatible way (1.1.0).
- **PATCH** when you make backward-compatible bug fixes (1.0.1).

Increasing one number resets the numbers to its right: after 1.4.2, a new feature gives 1.5.0, not 1.5.2.

Two details matter for documentation. First, SemVer requires a project to **declare a public API**, in code or in documentation. Your reference documentation is what defines the promise that version numbers make. Second, **version 0.y.z** is for initial development: anything may change at any time, and the public API should not be considered stable. Version 1.0.0 defines the public API.

## Deprecation

A **deprecation** announces that something still works but will be removed. The SemVer FAQ suggests updating the documentation and releasing the deprecation in a **minor** version, so that at least one minor release contains it before it is removed in a **major** version. A good deprecation notice says:

- **what** is deprecated
- **since which version**
- **what to use instead**
- **when it will be removed**, if known

Put the notice where users will see it: in the reference entry, in the changelog's **Deprecated** section, and often as a warning at runtime. Python's \`warnings\` module has a \`DeprecationWarning\` category for this. By default Python shows a \`DeprecationWarning\` only when it is triggered by code in \`__main__\` or while tests run under a runner such as \`unittest\`, so it reaches developers who use your library rather than the people running an application. For warnings that end users of an application must see, the documentation recommends \`FutureWarning\`. In JavaScript, the JSDoc \`@deprecated\` tag marks it in the documentation.

## Release notes

**Release notes** are the announcement that accompanies a release. A changelog is a complete record; release notes are curated for the people upgrading. Good release notes:

1. **Front-load breaking changes**, each with the steps needed to upgrade.
2. Highlight the most important new features, with links to their documentation.
3. Mention deprecations and security fixes.
4. Link to the full changelog.

Write them for a reader deciding whether, and how, to upgrade today.`,
          keyTerms: [
            { term: "Changelog", definition: "A human-readable file listing the notable changes in each version, latest first." },
            { term: "Semantic versioning", definition: "MAJOR.MINOR.PATCH numbering: major for incompatible changes, minor for compatible features, patch for compatible fixes." },
            { term: "Breaking change", definition: "A change that can make existing users' code or configuration stop working." },
            { term: "Release notes", definition: "A curated announcement of a release for the people upgrading, with breaking changes first." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "From commits to changelog lines and version numbers",
            prompt: `Your team labels each commit with a \`type\`. Write two functions.

**1. \`changelogEntry(commit)\`**, where \`commit\` is \`{ type, description, breaking }\`. Return \`{ section, line }\`, or \`null\` for commits users don't need to know about.

| type | section |
|---|---|
| feat | Added |
| fix | Fixed |
| perf | Changed |
| deprecate | Deprecated |
| remove | Removed |
| security | Security |
| anything else (docs, test, chore, refactor...) | \`null\` |

\`line\` is \`"- "\` followed by the description with its first letter capitalised. If \`breaking\` is true, put \`**Breaking:** \` before the description.

**2. \`nextVersion(version, commits)\`**, where \`version\` is a string such as \`"1.4.2"\` (assume 1.0.0 or later). Return the next version:

- any commit with \`breaking: true\`, or of type \`remove\`: increase MAJOR and reset the others to 0
- otherwise, any \`feat\` or \`deprecate\`: increase MINOR and reset PATCH to 0
- otherwise, any \`fix\`, \`perf\` or \`security\`: increase PATCH
- otherwise: return the version unchanged`,
            starter: `function changelogEntry(commit) {
  // Map commit.type to a Keep a Changelog section, or return null.
  return null;
}

function nextVersion(version, commits) {
  // Decide whether this is a major, minor or patch release.
  return version;
}
`,
            solution: `const SECTIONS = {
  feat: "Added",
  fix: "Fixed",
  perf: "Changed",
  deprecate: "Deprecated",
  remove: "Removed",
  security: "Security",
};

function changelogEntry(commit) {
  const section = SECTIONS[commit.type];
  if (!section) return null;
  const text = commit.description.charAt(0).toUpperCase() + commit.description.slice(1);
  const line = "- " + (commit.breaking ? "**Breaking:** " : "") + text;
  return { section, line };
}

function nextVersion(version, commits) {
  const [major, minor, patch] = version.split(".").map(Number);
  const has = (types) => commits.some((c) => types.includes(c.type));
  if (commits.some((c) => c.breaking) || has(["remove"])) return \`\${major + 1}.0.0\`;
  if (has(["feat", "deprecate"])) return \`\${major}.\${minor + 1}.0\`;
  if (has(["fix", "perf", "security"])) return \`\${major}.\${minor}.\${patch + 1}\`;
  return version;
}
`,
            tests: [
              { name: "a feature goes under Added", check: "changelogEntry({ type: 'feat', description: 'add --top option', breaking: false }).section === 'Added' && changelogEntry({ type: 'feat', description: 'add --top option', breaking: false }).line === '- Add --top option'" },
              { name: "a fix goes under Fixed", check: "changelogEntry({ type: 'fix', description: 'count apostrophes correctly', breaking: false }).section === 'Fixed'" },
              { name: "internal commits are left out", check: "changelogEntry({ type: 'docs', description: 'fix typo', breaking: false }) === null && changelogEntry({ type: 'refactor', description: 'split parser', breaking: false }) === null" },
              { name: "breaking changes are marked", check: "changelogEntry({ type: 'remove', description: 'drop the --lower option', breaking: true }).line === '- **Breaking:** Drop the --lower option'" },
              { name: "a fix gives a patch release", check: "nextVersion('1.4.2', [{ type: 'fix', breaking: false }]) === '1.4.3'" },
              { name: "a feature gives a minor release and resets PATCH", check: "nextVersion('1.4.2', [{ type: 'fix', breaking: false }, { type: 'feat', breaking: false }]) === '1.5.0'" },
              { name: "a deprecation gives a minor release", check: "nextVersion('2.0.9', [{ type: 'deprecate', breaking: false }]) === '2.1.0'" },
              { name: "a breaking change gives a major release", check: "nextVersion('1.4.2', [{ type: 'feat', breaking: false }, { type: 'fix', breaking: true }]) === '2.0.0'" },
              { name: "a removal is always major", check: "nextVersion('1.9.0', [{ type: 'remove', breaking: false }]) === '2.0.0'" },
              { name: "internal-only commits leave the version unchanged", check: "nextVersion('1.4.2', [{ type: 'docs', breaking: false }, { type: 'test', breaking: false }]) === '1.4.2'" },
            ],
            hints: [
              "An object such as { feat: \"Added\", fix: \"Fixed\" } maps types to sections; a missing key gives undefined.",
              "Capitalise with description.charAt(0).toUpperCase() + description.slice(1).",
              "Split the version with version.split(\".\").map(Number), then check for major-level changes first, then minor, then patch.",
            ],
          },
          check: [
            {
              type: "fill",
              prompt: "Under Semantic Versioning, a release that adds a backward-compatible feature to version 3.2.7 should be numbered ____.",
              accept: ["3.3.0", "v3.3.0"],
              explain: "A backward-compatible feature increases MINOR and resets PATCH to 0, giving 3.3.0.",
            },
            {
              type: "single",
              prompt: "Which changelog entry is written the way Keep a Changelog recommends?",
              options: [
                "Under Fixed: \"Exports no longer drop the last row of large spreadsheets.\"",
                "Under Fixed: \"Merge branch 'bugfix/export' into main\"",
                "Under Changed: \"Various improvements and fixes.\"",
                "Under Fixed: \"Refactored ExportWriter to use a buffered stream (commit 9f2c1ab).\"",
              ],
              answer: 0,
              feedback: [
                "Correct: it describes the change from the user's point of view, under the right section.",
                "A merge commit message means nothing to users.",
                "Vague entries make readers check everything themselves.",
                "It describes internal implementation, not what changed for users.",
              ],
              explain: "Changelog entries are for humans: say what changed for users, grouped by type.",
            },
          ],
          takeaways: [
            "A changelog is for humans: latest version first, dated, grouped into Added, Changed, Deprecated, Removed, Fixed and Security.",
            "SemVer: MAJOR for incompatible changes, MINOR for compatible features, PATCH for compatible fixes; 0.y.z means the API isn't stable yet.",
            "Deprecate in a minor release, say what to use instead, and remove only in a major release.",
            "Release notes are curated for upgraders, with breaking changes and upgrade steps first.",
          ],
          resources: [
            { title: "Keep a Changelog", url: "https://keepachangelog.com/en/1.1.0/", note: "Guiding principles and the types of changes" },
            { title: "Semantic Versioning 2.0.0", url: "https://semver.org/", note: "The specification and its FAQ, including deprecation" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "Under Semantic Versioning, removing a public function from version 4.6.1 requires the next version to be ____.",
            accept: ["5.0.0", "v5.0.0"],
            explain: "Removing part of the public API is an incompatible change, so MAJOR increases and the others reset: 5.0.0.",
          },
          {
            type: "debug",
            language: "text",
            prompt: "This changelog excerpt is for a patch release. Click the line that does not belong.",
            code: `## [2.3.1] - 2026-11-02
### Fixed
- Correct the total when a report has no rows.
- Remove the --legacy-format option.
- Handle file names that contain spaces.`,
            answerLine: 4,
            fix: "(Move this line to a ### Removed section in release 3.0.0) - Remove the --legacy-format option.",
            explain: "Removing an option is a breaking change. It belongs under Removed, in a major release, ideally after a deprecation in an earlier minor release. It is not a fix, and it cannot ship in a patch release.",
          },
          {
            type: "order",
            prompt: "Put these steps for retiring an option in a sensible order.",
            items: [
              "Mark the option as deprecated in the reference docs, naming its replacement",
              "Release a minor version with a Deprecated changelog entry and a runtime warning",
              "Keep the option working through at least one minor release",
              "Remove the option in the next major release and list it under Removed",
              "Lead the release notes with the removal and the upgrade steps",
            ],
            explain: "Users need warning before a removal: document and release the deprecation in a minor version, keep it working, then remove it in a major release and announce it prominently.",
          },
          {
            type: "single",
            prompt: "What is the best alt text for an architecture diagram in a README?",
            options: [
              "Architecture: the web app calls the API, which uses PostgreSQL and a mail service.",
              "architecture.png",
              "Diagram of four coloured boxes: a blue box on the left with arrows to three grey boxes",
              "Click to enlarge",
            ],
            answer: 0,
            feedback: [
              "Correct: it conveys the components and how they connect.",
              "A file name tells the reader nothing about the content.",
              "It describes appearance, not the information. A reader who can't see it still doesn't know what connects to what.",
              "It describes an interaction, not the image.",
            ],
            explain: "Alt text should convey the information the image carries.",
          },
          {
            type: "multi",
            prompt: "Which are Keep a Changelog conventions? Select all that apply.",
            options: [
              "The latest version comes first",
              "Each version has a release date in YYYY-MM-DD format",
              "Changes are grouped under headings such as Added, Fixed and Removed",
              "The changelog is generated directly from the commit log",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: readers care most about recent changes.",
              "Yes: ISO-style dates avoid ambiguity.",
              "Yes: grouping by type helps readers find what affects them.",
              "No: Keep a Changelog describes commit log dumps as a bad practice.",
            ],
            explain: "Changelogs are curated for humans: newest first, dated, grouped by type of change.",
          },
          {
            type: "scenario",
            scenario: "Your docs build checks external links on every pull request. Contributors complain that unrelated pull requests often fail because some external site was briefly unreachable.",
            prompt: "What is the most sensible change?",
            options: [
              "Fail only on broken internal links; check external links on a schedule",
              "Turn off all link checking",
              "Remove external links from the docs and mention the sites by name instead",
              "Keep the current setup and ask contributors to re-run the build until it passes",
            ],
            answer: 0,
            feedback: [
              "Correct: internal links are under your control, so block on them. External failures are often temporary and unrelated to the change, so check them on a schedule and report them separately.",
              "Broken internal links would then reach readers unnoticed.",
              "External references are valuable, and a name without a link makes readers search. The problem is when and how links are checked.",
              "Flaky checks teach people to ignore failures, including real ones.",
            ],
            explain: "Block on what the change controls; monitor external links separately.",
          },
          {
            type: "short",
            prompt: "Explain why a project should not use its commit log as its changelog.",
            modelAnswer:
              "Commit messages are written for developers and include internal work, such as refactoring, merges and typo fixes, that doesn't affect users. A changelog is for users: it describes notable changes in their terms, grouped by type, so they can see what affects them and whether upgrading is safe. Dumping the commit log hides the important changes among noise.",
            keyPoints: [
              "Commits are written for developers and include internal changes",
              "A changelog is curated for users, describing changes in their terms",
              "Grouping by type helps readers find breaking changes and decide whether to upgrade",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "A complete documentation set for a small open-source project",
    brief: `You are the documentation lead for a small open-source command-line tool. Your job is to write the documentation a new user, a regular user, an integrator and a future contributor would need, then prove it works by having other people use it.

You can document **a small project of your own** (a script, library or tool with at least two public functions or commands), or use the **provided project** below: \`tally\`, a word counter written in Python. Its current version is 1.1.0. Version 1.0.0 (released 2026-10-05) was the first stable release. Version 1.1.0 (released 2026-11-20) added the \`--case-sensitive\` option and fixed the counting of words with apostrophes, such as "don't".

Save this code as \`tally.py\` in a new folder. It needs Python 3.11 or later and nothing else.

\`\`\`python
"""Count how often words appear in a text file."""
import argparse
import re
from collections import Counter

WORD = re.compile(r"[A-Za-z']+")


def count_words(text, ignore_case=True):
    """Return a Counter mapping each word in text to how often it appears."""
    words = WORD.findall(text)
    if ignore_case:
        words = [word.lower() for word in words]
    return Counter(words)


def top_words(counts, n=10):
    """Return the n most common (word, count) pairs, most common first."""
    if n < 1:
        raise ValueError("n must be at least 1")
    return counts.most_common(n)


def main(argv=None):
    parser = argparse.ArgumentParser(prog="tally", description="Count the words in a text file.")
    parser.add_argument("path", help="the text file to read (UTF-8)")
    parser.add_argument("--top", type=int, default=10, help="how many words to show (default 10)")
    parser.add_argument("--case-sensitive", action="store_true", help="count 'The' and 'the' as different words")
    args = parser.parse_args(argv)
    with open(args.path, encoding="utf-8") as f:
        counts = count_words(f.read(), ignore_case=not args.case_sensitive)
    for word, count in top_words(counts, args.top):
        print(f"{count:>6}  {word}")


if __name__ == "__main__":
    main()
\`\`\`

Run it with \`python3 tally.py yourfile.txt --top 5\`. Explore its behaviour before you write: try an empty file, \`--top 0\`, a missing file, and text with hyphens and accented letters. Some of what you find belongs in the reference, and some in the README's limitations.

The \`tally\` README and changelog shown in the lessons are models, not submissions. Write your own from what you find by running the tool, and note in your plan what you changed and why.

Your documentation set has five parts, stored as Markdown files in a Git repository: \`README.md\`, a tutorial, a how-to guide, a reference page and \`CHANGELOG.md\`. Then you'll have one person review it and a different person follow your tutorial cold, and you'll revise it based on what you learn.

**Working alone?** If you can't find a reviewer or a cold tester, take the solo route. Wait at least a day, then follow your tutorial in a fresh environment that has never run the project, such as a new user account, a new virtual machine or a fresh container with only Python installed. Copy every command from the rendered page rather than from memory, and record your screen or write down each place you hesitate or see a different result. Then review the whole set against the requirements and rubric below, in writing, as if it were someone else's work. A self-test can't fully replace a fresh reader, so the solo route can reach at most *proficient* for evidence of testing and review.`,
    requirements: [
      "README.md states the project's purpose in its first sentence and has sections for quick start (with prerequisites and expected output), usage, configuration, limitations, contributing and licence",
      "The tutorial promises an outcome, lists prerequisites, and has numbered steps with one action and an expected result each, ending with a summary and next steps",
      "The how-to guide has a goal-based title, prerequisites, ordered steps, a verification step and at least two troubleshooting entries organised by symptom",
      "The reference page documents every public function or command with its signature, parameters (type, default, constraints), return value or output, errors, and a runnable example with its output",
      "CHANGELOG.md follows Keep a Changelog conventions: an Unreleased section, versions newest first with YYYY-MM-DD dates, and changes grouped under standard headings",
      "Every page uses active voice, consistent terms and descriptive headings, and every relative link points to a file that exists",
      "The documentation is stored in a Git repository, and changes made after review are committed separately with clear messages",
    ],
    milestones: [
      {
        id: "plan",
        title: "Plan the documentation set",
        description: "Explore the project, then write a one-page plan: the readers, the task each one has, and which page (and Diátaxis type) serves each task.",
        checks: [
          "The plan names at least three reader groups and one task for each",
          "Each planned page is labelled with its Diátaxis type or as the README or changelog",
          "You have listed at least three behaviours you discovered by running the project, such as how it handles an empty file",
        ],
      },
      {
        id: "readme-and-tutorial",
        title: "Write the README and the tutorial",
        description: "Write README.md and a tutorial that takes a newcomer from nothing to a first real result. Test both yourself in a clean environment.",
        checks: [
          "The README's first sentence says what the project does, in concrete terms",
          "You have run every command in the quick start and tutorial, copied from the page, in a fresh folder or virtual environment",
          "Every tutorial step has an expected result that matches what you saw",
        ],
      },
      {
        id: "howto-and-reference",
        title: "Write the how-to guide and the reference page",
        description: "Write a how-to guide for a task a regular user would have, and a reference page covering every public function or command.",
        checks: [
          "The how-to guide's title names a goal, and its last step verifies the goal was reached",
          "Every parameter in the reference has a type, a default or \"required\", and any constraints, such as n being at least 1",
          "Every reference example has been run and its output pasted from the real run",
        ],
      },
      {
        id: "changelog-and-checks",
        title: "Write the changelog and run the checks",
        description: "Write CHANGELOG.md for the project's history so far, then check links, terms and section headings across the set.",
        checks: [
          "The changelog lists the latest version first, with dates, under standard headings",
          "A link check (by script or by hand) finds no relative links to missing files",
          "A terminology pass finds no concept called by two different names",
        ],
      },
      {
        id: "review-and-cold-test",
        title: "Review, cold test and revise",
        description: "Ask one person to review the whole set and a different person, who has not seen the project, to follow the tutorial while you watch without helping. If you are working alone, use the solo route in the brief: a recorded self cold run in a fresh environment and a written self-review against the rubric. Revise and record what changed.",
        checks: [
          "You have written notes from the cold test listing every hesitation, question or mismatched result",
          "Each reviewer comment and cold-test note is either fixed or answered with a reason",
          "The revisions are committed, and the changelog or commit messages describe them",
        ],
      },
    ],
    testCases: [
      {
        name: "Cold tutorial run",
        steps: "Give the tutorial to someone who has never seen the project. Ask them to follow it exactly, in a clean environment, while you watch silently and take notes.",
        expected: "They reach the promised result without asking for help, and every step's expected result matches what they see. Any hesitation is recorded and fixed.",
      },
      {
        name: "README five-minute test",
        steps: "Show a new reader the README for five minutes, then hide it. Ask: what does this project do, what do you need to run it, and where would you look to change how many words it shows?",
        expected: "They answer all three questions correctly, without needing the other pages.",
      },
      {
        name: "Reference examples run",
        steps: "Copy every example from the reference page into a fresh Python session or terminal and run it.",
        expected: "Every example runs without changes and produces exactly the output shown on the page.",
      },
      {
        name: "How-to guide on a clean system",
        steps: "Follow the how-to guide from its prerequisites in a new folder or virtual environment, copying each command from the page.",
        expected: "The verification step confirms the goal was reached. Deliberately causing one of the troubleshooting symptoms leads to the documented fix.",
      },
      {
        name: "Links and structure check",
        steps: "Run a link checker (such as the one from Module 5) and a section checker (such as the one from Module 3) over the Markdown files. The Module 5 checker assumes the file is at the repository root; for pages in subfolders, resolve each link from the page's own folder, or use a tool such as lychee --offline.",
        expected: "No relative link points to a missing file, and the README contains every required section.",
      },
    ],
    rubric: [
      {
        criterion: "Accuracy",
        levels: {
          excellent: "Every command, example and expected result has been run and matches the real behaviour, including edge cases such as an empty file or an invalid --top value.",
          proficient: "Commands and examples are correct, but one or two expected results or edge cases are missing or slightly off.",
          developing: "Some commands or examples fail, or output was written from memory rather than from a real run.",
        },
      },
      {
        criterion: "Fit to documentation type",
        levels: {
          excellent: "Each page serves one need: the tutorial has no branches or option lists, the how-to guide assumes competence, the reference is factual and consistent, and they link to each other.",
          proficient: "Pages mostly serve one need, with small amounts of mixed material.",
          developing: "Pages mix types heavily, such as a tutorial that lists every option or a reference page that tells a story.",
        },
      },
      {
        criterion: "Clarity and consistency",
        levels: {
          excellent: "Active voice, imperative instructions, front-loaded sections, descriptive headings, one term per concept and defined jargon throughout.",
          proficient: "Generally clear, with a few passive or overlong sentences or minor inconsistencies in terms.",
          developing: "Frequent passive voice, buried key information, vague headings or inconsistent terms.",
        },
      },
      {
        criterion: "Completeness",
        levels: {
          excellent: "All five documents meet every requirement; the reference covers every public function or command, including errors; limitations are stated honestly.",
          proficient: "All five documents exist and meet most requirements, with minor gaps such as an undocumented error.",
          developing: "One or more documents are missing, or several requirements are unmet.",
        },
      },
      {
        criterion: "Evidence of testing and review",
        levels: {
          excellent: "Cold-test notes and review comments are recorded, each is resolved or answered, and the revisions are visible in the commit history.",
          proficient: "A review and a cold test took place and led to changes, but the notes or the record of changes are incomplete; or the solo route was completed in full, with a recorded fresh-environment run, a written self-review and the resulting changes committed.",
          developing: "No cold test or review took place, or its findings were not acted on.",
        },
      },
    ],
    estimatedMinutes: 420,
    stretch: [
      "Add an explanation page, such as why tally counts only the letters A to Z and apostrophes, and the trade-offs of that choice",
      "Rewrite the docstrings in tally.py to follow PEP 257 in full, with Args, Returns and Raises sections, and add a doctest example",
      "Add a Mermaid diagram of how text flows through count_words and top_words, with alt text and a text description",
      "Write release notes for a hypothetical 2.0.0 that removes a feature, with the breaking change and upgrade steps first",
      "Set up an automated check that runs your link checker and section checker on every commit",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A developer who already uses your command-line tool asks: \"What exactly does the --dry-run flag do, and can I combine it with --force?\"",
        prompt: "Which page should answer this?",
        options: ["Reference", "Tutorial", "Explanation", "README"],
        answer: 0,
        feedback: [
          "Correct: precise facts about a flag and its interactions are reference material.",
          "A tutorial teaches beginners through a guided task; it won't list flag interactions.",
          "Explanation covers why and how things fit together, not the precise behaviour of a flag.",
          "The README should stay short and route readers; it shouldn't document every flag.",
        ],
        explain: "Precise facts that a working user looks up belong in reference.",
      },
      {
        type: "single",
        prompt: "Which Diátaxis type is this excerpt? \"We chose SQLite because the tool runs on laptops without a server, and one file is easy to back up. The trade-off is limited support for many simultaneous writers.\"",
        options: ["Explanation", "How-to guide", "Reference", "Tutorial"],
        answer: 0,
        feedback: [
          "Correct: it discusses reasons and trade-offs, which is explanation.",
          "There are no steps toward a goal.",
          "It isn't a factual description of options or behaviour for lookup.",
          "It doesn't guide a learner through doing something.",
        ],
        explain: "Reasons, context and trade-offs are the territory of explanation.",
      },
      {
        type: "single",
        prompt: "Which sentence is written in the active voice with the condition first?",
        options: [
          "If the import fails, check that the file is saved as UTF-8.",
          "The file should be checked for UTF-8 encoding if the import is failed.",
          "Checking of UTF-8 encoding is recommended in the event of import failure.",
          "UTF-8 encoding of the file should be checked if failures occur during import.",
        ],
        answer: 0,
        feedback: [
          "Correct: the condition comes first and the instruction is a direct imperative.",
          "Passive, with the condition last and an awkward \"is failed\".",
          "Nominalised and passive; the reader has to work out what to do.",
          "Passive, with the condition last.",
        ],
        explain: "Lead with the condition, then give the action in the imperative.",
      },
      {
        type: "multi",
        prompt: "Which changes help readers who scan a page? Select all that apply.",
        options: [
          "Rename the heading \"Miscellaneous\" to \"Change the output format\"",
          "Move a data-loss warning from after a command to before it",
          "Turn a paragraph that describes four steps into a numbered list",
          "Replace descriptive link text with \"click here\"",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Yes: a descriptive, task-based heading tells scanners what the section contains.",
          "Yes: front-loaded warnings reach readers before they act.",
          "Yes: numbered lists make sequences easy to follow and find.",
          "No: \"click here\" tells scanners and screen-reader users nothing about the destination.",
        ],
        explain: "Descriptive headings, front-loaded warnings, numbered steps and descriptive links all support scanning.",
      },
      {
        type: "fill",
        prompt: "To avoid confusing international readers, write the date 9 November 2026 in ISO 8601 form as ____.",
        accept: ["2026-11-09", "20261109"],
        explain: "ISO 8601 puts year, month and day in that order: 2026-11-09. Spelling out the month also avoids ambiguity.",
      },
      {
        type: "order",
        prompt: "Put the parts of a tutorial in order.",
        items: [
          "A statement of what the learner will build",
          "Prerequisites, with versions",
          "Numbered steps, each with an expected result",
          "A summary of what was learned",
          "Links to next steps",
        ],
        explain: "Promise the outcome, state what is needed, guide through steps with checkable results, then summarise and point onward.",
      },
      {
        type: "debug",
        language: "text",
        prompt: "A reader follows this how-to guide exactly. Click the step that will fail.",
        code: `1. Clone the repository and open a terminal in its folder.
2. Copy .env.example to .env and set DATABASE_URL.
3. Run npm start to start the server.
4. Run npm install to install the dependencies.
5. Open http://localhost:3000 in your browser.`,
        answerLine: 3,
        fix: "3. Run npm install to install the dependencies. (Then start the server with npm start as step 4.)",
        explain: "The server can't start before its dependencies are installed. Steps must be in the order the reader performs them, which a test on a clean system would reveal.",
      },
      {
        type: "scenario",
        scenario: "Your README has grown to 4,000 words. The quick start is now three screens down, below a project history and a full table of every configuration option.",
        prompt: "What is the best fix?",
        options: [
          "Move the history and option table to linked pages and lift the quick start",
          "Add a table of contents at the top so readers can jump to the quick start",
          "Delete the configuration table, since readers can find each option in the code",
          "Split the README into README1.md and README2.md",
        ],
        answer: 0,
        feedback: [
          "Correct: the README becomes a landing page again, and the detail lives in explanation and reference pages.",
          "A table of contents helps a little, but the README is still trying to be a manual.",
          "Readers need the configuration reference, and source code is no substitute. It just belongs on its own page.",
          "Arbitrary splitting doesn't organise content by reader need.",
        ],
        explain: "A README is a landing page: purpose and quick start near the top, with links to fuller documentation.",
      },
      {
        type: "debug",
        language: "javascript",
        prompt: "Click the line where the documentation no longer matches the code.",
        code: `/**
 * Return the n most common words.
 * @param {Map<string, number>} counts - Word counts, keyed by word.
 * @param {number} [limit=10] - How many words to return.
 * @returns {Array<[string, number]>} Pairs of word and count, most common first.
 */
function topWords(counts, n = 10) {
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
}`,
        answerLine: 4,
        fix: " * @param {number} [n=10] - How many words to return.",
        explain: "The parameter is called n, but the JSDoc documents limit. Editors and generated reference will show a parameter that doesn't exist and omit the real one.",
      },
      {
        type: "code",
        language: "javascript",
        prompt: "Complete the JSDoc tag for an optional parameter whose default is 30.",
        code: `/**
 * Wait for the server to respond.
 * @param {number} ____ - Seconds to wait before giving up.
 */
function waitForServer(timeout = 30) {}`,
        accept: ["[timeout=30]"],
        explain: "JSDoc marks an optional parameter with square brackets and shows its default after an equals sign: [timeout=30].",
      },
      {
        type: "single",
        prompt: "Which comment is most worth keeping?",
        options: [
          "# Keep batches at 50: larger uploads time out on the slowest branch office line.",
          "# Set the batch size to 50, which is the value that the loop below reads and uses.",
          "# Split the records into batches and then upload each of those batches in turn.",
          "# This is the setting for batch uploads; see the function below for more details.",
        ],
        answer: 0,
        feedback: [
          "Correct: it records the constraint behind the number, which the code can't show.",
          "It restates the value that the code already shows.",
          "It describes the control flow mechanically.",
          "It announces the code without adding any reason or constraint.",
        ],
        explain: "Comments earn their place by explaining why: constraints, reasons and consequences.",
      },
      {
        type: "fill",
        prompt: "Your library is at version 2.8.3. The next release fixes a crash and also adds a backward-compatible --json option. Under Semantic Versioning, it is numbered ____.",
        accept: ["2.9.0", "v2.9.0"],
        explain: "The new feature decides the number: a backward-compatible feature increases MINOR and resets PATCH, so 2.8.3 becomes 2.9.0, even though the release also fixes a bug.",
      },
      {
        type: "multi",
        prompt: "A function is being deprecated. What should the deprecation notice in the reference say? Select all that apply.",
        options: [
          "What to use instead",
          "The version in which it was deprecated",
          "When it is planned to be removed, if known",
          "Who on the team originally wrote it",
          "A full history of every change to its signature",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Yes: readers need a migration path.",
          "Yes: it tells readers whether their version is affected.",
          "Yes: it tells readers how long they have to migrate.",
          "No: authorship doesn't help readers migrate.",
          "No: the signature's history belongs in the changelog, not in the deprecation notice.",
        ],
        explain: "A useful deprecation notice says what, since when, what to use instead and when it will be removed.",
      },
      {
        type: "short",
        prompt: "Your team keeps its documentation in the same repository as the code. Describe two practices that stop the documentation drifting out of date, and explain why location alone is not enough.",
        modelAnswer:
          "Location makes updates easier but doesn't force anyone to make them. Two practices that help: require documentation updates in the same pull request as behaviour changes, enforced by reviewers and a checklist in the pull request template; and run automated checks on every change, such as building the docs, checking internal links and running examples, so drift breaks the build instead of reaching readers.",
        keyPoints: [
          "Being in the same repository makes updates easier, not automatic",
          "Update docs in the same pull request, enforced through review or a checklist",
          "Automated checks such as link checking and running examples catch drift",
        ],
      },
    ],
  },
};
