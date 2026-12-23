export default {
  id: "clean-architecture-maintainable-code",
  version: 1,
  status: "published",
  title: "Clean Architecture and Maintainable Code",
  subtitle: "Write code that stays cheap to change as it grows",
  summary:
    "Learn to write code that the next person can change safely: intention-revealing names, small honest functions, deliberate error handling, clear module boundaries, the dependency rule, ports and adapters, and a design that is easy to test.",
  description: `Most of the cost of software comes after the first release, when people have to read, change and extend code they did not write. This course is about keeping that cost low. You start at the level of a single line (names, functions, errors and comments), move up to modules and their boundaries, and finish with the architecture of a whole application core: the dependency rule, ports and adapters, and a design built so that its important logic can be tested without a database or a network.

Every principle comes with before-and-after code that runs, a statement of what it costs, and a "when not to" section. Clean Architecture is a useful set of ideas, not a religion. A 200-line script does not need four layers, and the course shows you how to decide.

You practise with runnable JavaScript exercises, prediction and classification tasks, and review scenarios. The capstone is a portfolio piece: the application core of a small product of your choice, built to the dependency rule, with two adapters per key port, contract tests, an automated architecture check and a README that explains its boundaries.`,
  school: "programming",
  track: "Software Engineering",
  level: "intermediate",
  audience: "Developers who can build working JavaScript programs and know basic object-oriented design, and who now want their code to stay easy to change as it and the team grow.",
  updated: "2026-12",
  tags: ["clean code", "clean architecture", "maintainability", "naming", "error handling", "cohesion", "coupling", "dependency rule", "ports and adapters", "hexagonal architecture", "testability", "linters", "code review"],
  skills: [
    "Write intention-revealing names and small functions with clear side effects",
    "Design error handling that fails fast and never hides problems",
    "Draw module boundaries with high cohesion, low coupling and acyclic dependencies",
    "Apply the dependency rule with ports and adapters in JavaScript",
    "Structure code as a functional core and imperative shell, with fakes and contract tests at the boundaries",
    "Automate conventions and architecture rules, and review code for maintainability",
  ],
  objectives: [
    "Explain maintainability as the cost of change and measure it with proxies whose limits you understand",
    "Improve names, functions, error handling and comments in existing code",
    "Design modules with small public APIs and dependencies that point in one direction",
    "Build an application core that follows the dependency rule, with ports and interchangeable adapters",
    "Design code for testability and write tests that survive refactoring",
    "Decide when a layered architecture is worth its cost and when it is overkill",
    "Sustain code quality in a team with formatters, linters, CI checks and focused reviews",
  ],
  prerequisites: {
    courses: ["object-oriented-design-patterns"],
    knowledge: [
      "Write JavaScript functions, objects, classes and closures",
      "Know the SOLID principles at the level of a single class",
      "Have written and run simple automated tests",
    ],
  },
  resources: [
    { title: "Cyclomatic complexity (Wikipedia)", url: "https://en.wikipedia.org/wiki/Cyclomatic_complexity", note: "McCabe's metric, how it is computed and its known limits" },
    { title: "Hexagonal architecture (Wikipedia)", url: "https://en.wikipedia.org/wiki/Hexagonal_architecture_(software)", note: "Overview of Alistair Cockburn's ports and adapters pattern" },
    { title: "Test Double (martinfowler.com)", url: "https://martinfowler.com/bliki/TestDouble.html", note: "Definitions of fakes, stubs, mocks and spies" },
    { title: "Contract Test (martinfowler.com)", url: "https://martinfowler.com/bliki/ContractTest.html", note: "Checking that a test double still behaves like the real service" },
    { title: "ESLint: Core Concepts", url: "https://eslint.org/docs/latest/use/core-concepts/", note: "Rules, configuration files, plugins and how ESLint reports problems" },
    { title: "Prettier: Option Philosophy", url: "https://prettier.io/docs/option-philosophy", note: "Why an opinionated formatter keeps its options few: to end style debates" },
    { title: "Ruff documentation", url: "https://docs.astral.sh/ruff/", note: "A Python linter and formatter; same ideas as ESLint and Prettier" },
  ],
  glossary: [
    { term: "Maintainability", definition: "How cheaply and safely a piece of software can be understood, changed and extended." },
    { term: "Cognitive load", definition: "The amount of information a reader must hold in mind at once to understand a piece of code." },
    { term: "Cyclomatic complexity", definition: "Thomas McCabe's 1976 metric: the number of independent paths through a piece of code, roughly decision points plus one." },
    { term: "Command–query separation", definition: "The guideline that a function should either change state (a command) or return information (a query), but not both." },
    { term: "Result object", definition: "A return value that carries either a success value or a description of a failure, instead of throwing." },
    { term: "Fail fast", definition: "Detecting an invalid state as early as possible and stopping with a clear error, instead of carrying on with bad data." },
    { term: "Cohesion", definition: "How closely the parts inside one module belong together and change for the same reasons." },
    { term: "Coupling", definition: "How much one module depends on, and must change with, another module." },
    { term: "Information hiding", definition: "Keeping a module's design decisions behind a small public interface so that they can change without affecting callers." },
    { term: "Acyclic dependencies principle", definition: "The rule that the dependency graph between modules or packages must contain no cycles." },
    { term: "Dependency rule", definition: "In Clean Architecture, source code dependencies may only point inwards, towards higher-level policy." },
    { term: "Port", definition: "An interface, owned by the application core, that describes what the core needs from the outside world or offers to it." },
    { term: "Adapter", definition: "Code that implements a port for a specific technology, such as a database, an HTTP framework or an in-memory store." },
    { term: "Functional core, imperative shell", definition: "A design where decisions live in pure functions and a thin outer layer performs input, output and other effects." },
    { term: "Fake", definition: "A working, simplified implementation of a dependency, such as an in-memory repository used in tests." },
    { term: "Contract test", definition: "A test suite that any implementation of a port must pass, run against both the fake and the real adapter." },
    { term: "Linter", definition: "A static analysis tool that reports suspicious or non-conforming code according to configurable rules." },
    { term: "Formatter", definition: "A tool that rewrites code layout (spacing, line breaks, quotes) to one consistent style." },
  ],
  modules: [
    {
      id: "what-maintainable-means",
      title: "What maintainable means",
      summary: "Maintainability as the cost of change, measurable proxies and their limits, names that reveal intent, and functions that are small, honest and at one level of abstraction.",
      lessons: [
        {
          id: "cost-of-change",
          title: "The cost of change and how to measure it",
          objectives: [
            "Define maintainability as the cost and risk of changing code",
            "Compute cyclomatic complexity and fan-in/fan-out for small examples",
            "Explain what these metrics miss and how they can be gamed",
          ],
          body: `A product team asks for a small change: free shipping should now apply to orders over 40 instead of 50. In one codebase that is a ten-minute job. In another it takes two days, because the threshold appears in four places, one of them is computed from another, and nobody is sure which tests cover it. The feature is the same size in both. The difference is **maintainability**: how cheaply and safely the code can be understood, changed and extended.

## Where the time goes

When you change code, typing is the smallest part of the work. Most of the time goes on reading and on checking that you did not break something else.

\`\`\`text
 change request
      |
      v
 +-----------+   +-------------+   +--------+   +----------+
 |   find    |-->| understand  |-->|  edit  |-->|  verify  |
 | the code  |   | what it does|   |        |   | nothing  |
 +-----------+   +-------------+   +--------+   | broke    |
   names,          cognitive         small        +----------+
   structure       load              part          tests,
                                                   coupling
\`\`\`

Two forces make each step expensive. **Cognitive load** is how much you must hold in your head at once to understand a piece of code: many branches, many variables in play, or many hidden side effects. **Coupling** is how many other places must change, or might break, when this place changes. Almost every guideline in this course reduces one of the two.

## Proxies you can measure

You cannot measure maintainability directly, but you can measure things that correlate with it.

**Cyclomatic complexity**, introduced by Thomas McCabe in 1976, counts the independent paths through a function. For structured code it is the number of decision points plus one. Each \`if\`, loop, \`case\`, \`catch\`, \`&&\`, \`||\` and ternary adds a path. A function with complexity 1 has one path and needs one test to cover it; a function with complexity 12 has many paths and is much harder to hold in your head.

Here is a rough counter. Real tools such as ESLint's \`complexity\` rule parse the code properly; this one just counts keywords, which is enough to see the idea.

\`\`\`javascript
function shippingCost(order) {
  if (order.total >= 50) return 0;
  let cost = 4.99;
  if (order.express && order.weightKg > 2) cost += 6;
  else if (order.express) cost += 3;
  for (const item of order.items) {
    if (item.fragile) cost += 1.5;
  }
  return cost;
}

function cyclomatic(source) {
  const words = source.split(/[^A-Za-z]+/);
  const branchWords = ["if", "for", "while", "case", "catch"];
  let decisions = words.filter((w) => branchWords.includes(w)).length;
  decisions += source.split("&&").length - 1;
  decisions += source.split("||").length - 1;
  decisions += source.split(" ? ").length - 1;
  return decisions + 1;
}

console.log(cyclomatic(shippingCost.toString()));
// Output:
// 7
\`\`\`

**Fan-in and fan-out** measure coupling between modules. Fan-out is how many modules a module depends on; fan-in is how many depend on it. High fan-out means a module breaks when any of its many dependencies change. High fan-in means a change to the module ripples out to many callers, so its interface must be stable.

\`\`\`javascript
const deps = {
  checkout: ["cart", "pricing", "payments", "email"],
  cart: ["pricing"],
  pricing: [],
  payments: ["http"],
  email: ["http"],
  http: [],
};

for (const name of Object.keys(deps)) {
  const fanOut = deps[name].length;
  const fanIn = Object.values(deps).filter((list) => list.includes(name)).length;
  console.log(name + " in=" + fanIn + " out=" + fanOut);
}
// Output:
// checkout in=0 out=4
// cart in=1 out=1
// pricing in=2 out=0
// payments in=1 out=1
// email in=1 out=1
// http in=2 out=0
\`\`\`

\`checkout\` depends on four modules, so it is the most fragile. \`pricing\` and \`http\` are depended on by two each, so their interfaces deserve the most care.

## The limits of metrics

Metrics are smoke detectors, not verdicts.

- **They miss meaning.** A function named \`process\` with complexity 2 can be harder to understand than a well-named one with complexity 8. No metric reads names.
- **They can be gamed.** Splitting one complex function into five tiny ones that call each other in a chain lowers each number but can make the whole harder to follow. When a measure becomes a target, people optimise the number instead of the code.
- **Thresholds are conventions.** ESLint's \`complexity\` rule defaults to 20; many teams choose 10 or less. Neither value is a law of nature.

Use metrics to decide *where to look*: a file that is both complex and changed often is a better place to spend effort than a complex file nobody touches. Prioritising that kind of debt is covered in [Refactoring and Legacy Code](#/course/refactoring-legacy-code).

## Common mistakes

- Treating maintainability as "looks tidy". The test is how long the next change takes and how often it breaks something.
- Setting a hard complexity limit in CI on day one and then filling the code with suppress comments to pass it.
- Measuring once. The trend over months tells you more than any single snapshot.`,
          keyTerms: [
            { term: "Maintainability", definition: "How cheaply and safely code can be understood, changed and extended." },
            { term: "Cyclomatic complexity", definition: "The number of independent paths through code; decision points plus one for structured code." },
            { term: "Fan-in / fan-out", definition: "The number of modules that depend on a module, and the number it depends on." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Find the most depended-on module",
            prompt: "Write `mostDependedOn(deps)`. `deps` maps each module name to the list of modules it imports. Return the name of the module with the highest **fan-in** (the most other modules importing it). If two modules tie, return the one whose name comes first alphabetically.",
            starter: "function mostDependedOn(deps) {\n  // count how many lists include each module name\n  return Object.keys(deps)[0];\n}",
            solution: "function mostDependedOn(deps) {\n  const names = Object.keys(deps).sort();\n  let best = names[0];\n  let bestCount = -1;\n  for (const name of names) {\n    const count = Object.values(deps).filter((list) => list.includes(name)).length;\n    if (count > bestCount) {\n      best = name;\n      bestCount = count;\n    }\n  }\n  return best;\n}",
            tests: [
              { name: "finds the shared utility", check: "mostDependedOn({ app: ['log', 'db'], db: ['log'], log: [] }) === 'log'" },
              { name: "breaks ties alphabetically", check: "mostDependedOn({ zed: ['b', 'a'], b: [], a: [] }) === 'a'" },
              { name: "works when only one module is imported", check: "mostDependedOn({ ui: ['core'], core: [] }) === 'core'" },
            ],
            hints: ["For each name, count how many dependency lists include it.", "Sort the names first, then only replace the best when a count is strictly greater."],
          },
          check: [
            {
              type: "single",
              prompt: "Which change most directly lowers the cognitive load of reading a function?",
              options: [
                "Replacing nested conditions with early returns and named checks",
                "Adding a comment block above the function that restates what each line does",
                "Moving the function into a file with a longer name",
                "Converting every variable to a one-letter name",
              ],
              answer: 0,
              feedback: [
                "Correct. Early returns flatten nesting, and named checks let the reader understand a condition without decoding it.",
                "Restating comments add more text to read without removing any complexity, and they drift out of date.",
                "The file name does not change how much the reader must hold in mind while reading the function.",
                "Shorter names hide meaning, which increases the work of understanding each line.",
              ],
              explain: "Cognitive load is how much the reader must track at once. Flattening nesting and naming conditions reduces it directly.",
            },
            {
              type: "scenario",
              prompt: "Which module should get the most careful review before its interface changes?",
              scenario: "A dependency map shows: `reports` imports 6 modules and is imported by none. `money` imports nothing and is imported by 9 modules. `export` imports 2 and is imported by 1. `auth` imports 3 and is imported by 4.",
              options: ["`reports`", "`money`", "`export`", "`auth`, the security module"],
              answer: 1,
              feedback: [
                "High fan-out makes `reports` fragile, but nothing depends on it, so changing its interface affects nobody else.",
                "Correct. Nine modules import `money`. An interface change there ripples to all nine.",
                "`export` has low fan-in and low fan-out, so its changes have a small blast radius.",
                "Security matters, but the question is about the ripple effect of interface changes, and `auth` has fewer dependants than `money`.",
              ],
              explain: "Fan-in measures how many callers a change can break. The module with the highest fan-in needs the most stable interface.",
            },
            {
              type: "single",
              prompt: "A team adds a CI rule failing any function with cyclomatic complexity above 5. Six weeks later, numbers are down but reviewers say the code is harder to follow. What most likely happened?",
              options: [
                "The tool miscounted complexity for arrow functions and nested callbacks",
                "People split code into tiny helper chains to hit the number",
                "Cyclomatic complexity has no relationship to readability whatsoever",
                "The limit of 5 was too lenient to change behaviour",
              ],
              answer: 1,
              feedback: [
                "The counts can be accurate and still be misleading; the problem is how people responded to the target.",
                "Correct. When the number became a target, people optimised the number rather than the design.",
                "Complexity does correlate with how hard code is to test and follow; it just is not the whole story.",
                "A stricter limit would push the same behaviour further, not fix it.",
              ],
              explain: "Metrics are useful as signals for where to look. Turned into hard targets, they invite changes that satisfy the number and hurt the code.",
            },
          ],
          takeaways: [
            "Maintainability is the cost and risk of the next change, dominated by finding, understanding and verifying.",
            "Cyclomatic complexity and fan-in/fan-out are cheap proxies for cognitive load and coupling.",
            "Use metrics to decide where to look, not as targets; they miss naming and meaning and can be gamed.",
          ],
        },
        {
          id: "names-that-reveal-intent",
          title: "Names that reveal intent",
          objectives: [
            "Rename variables, functions and booleans so they state what they mean",
            "Choose names whose length fits their scope",
            "Spot misleading and noise names in code review",
          ],
          body: `Read this function and say what it does.

\`\`\`javascript
function chk(u, d) {
  const x = d - u.lst;
  return u.st === 2 && x > 30;
}

console.log(chk({ st: 2, lst: 100 }, 140));
// Output:
// true
\`\`\`

You can work out the mechanics, but not the meaning. Is \`st === 2\` "active"? Is \`30\` days, minutes or an amount? Every reader has to decode the same puzzle, and every decoding is a chance to get it wrong. Now the same logic with names that carry the meaning:

\`\`\`javascript
const ACTIVE = 2;
const INACTIVITY_LIMIT_DAYS = 30;

function shouldSendReminder(member, todayDay) {
  const daysSinceLastVisit = todayDay - member.lastVisitDay;
  return member.status === ACTIVE && daysSinceLastVisit > INACTIVITY_LIMIT_DAYS;
}

console.log(shouldSendReminder({ status: 2, lastVisitDay: 100 }, 140));
// Output:
// true
\`\`\`

The behaviour has not changed. What changed is that the code now answers the reader's questions before they ask them. That is the job of a name: to **reveal intent**, so that nobody needs to run or trace the code to know what it is for.

## Guidelines that hold up in practice

**Name things after what they mean, not how they are stored.** \`userList\`, \`dataMap\` and \`strName\` describe the container. \`waitingMembers\`, \`priceBySku\` and \`displayName\` describe the content. If the type changes from an array to a set, the second group stays true.

**Replace magic numbers and codes with named constants.** \`status === 2\` hides a domain concept. \`status === ACTIVE\` states it, and gives you one place to change it.

**Make booleans read as yes/no questions.** \`isOverdue\`, \`hasAttachments\` and \`canEdit\` read naturally in an \`if\`. \`flag\`, \`check\` and \`status\` do not. Avoid negative booleans such as \`isNotDisabled\`: \`if (!isNotDisabled)\` makes every reader stop and count.

**Name functions after their effect or answer.** A function that returns something should be named for what it returns: \`overdueLoans(loans)\`. A function that changes something should be named for what it does: \`markReturned(loan)\`. Prefix query names with \`is\`, \`has\` or a noun; prefix commands with a verb.

**Match name length to scope.** A loop index used across two lines can be \`i\`. A module-level value used in twenty places needs a full name. The wider the scope, the more context the reader has lost by the time they meet the name.

**Use the words of the domain.** If the library staff say "hold" and "loan", the code should too. Inventing synonyms (\`reservation\`, \`borrowing\`) forces everyone to translate, and a mismatch between code and conversation is where bugs hide.

## Names that actively mislead

Unclear names cost time. Misleading names cost correctness.

| Name | Problem | Better |
|---|---|---|
| \`getUser()\` that creates a user when none exists | Hides a side effect behind a "get" | \`findOrCreateUser()\` |
| \`accounts\` holding a single account | Plural suggests a collection | \`account\` |
| \`temp\`, \`data\`, \`info\`, \`manager\` | Noise words that say nothing | Name the role: \`unsavedDraft\` |
| \`total\` that excludes tax | Partial truth | \`subtotal\` or \`totalBeforeTax\` |

A misleading name is worse than a vague one, because readers trust it.

## The cost of good names

Renaming is cheap inside one file and expensive across a public API, a database column or a message format that other teams consume. Rename private names freely with your editor's rename tool; treat public names as a contract and change them with a deprecation path. Also beware of overlong names: \`listOfAllActiveMembersWhoHaveNotVisitedRecently\` is a sign that a concept is missing, such as an \`inactiveMembers\` function.

## Common mistakes

- Encoding types in names (\`arrMembers\`, \`strTitle\`). Editors already show types, and the prefix lies when the type changes.
- Abbreviating to save typing. Code is read far more often than it is written.
- Naming by position or sequence (\`step2\`, \`handler3\`) instead of by purpose.
- Keeping a name after its meaning has changed. Rename in the same change that alters the behaviour.`,
          keyTerms: [
            { term: "Intention-revealing name", definition: "A name that tells the reader what a value or function is for, without tracing the code." },
            { term: "Magic number", definition: "A literal value in code whose meaning is not stated, such as 2 for a status or 30 for a limit." },
            { term: "Noise word", definition: "A word in a name that adds no information, such as data, info, manager or temp." },
          ],
          exercise: {
            type: "match",
            title: "Diagnose the name",
            prompt: "Match each name, as found in a code review, with the problem it has.",
            pairs: [
              ["`getInvoice()` that also emails the invoice", "Hides a side effect behind a query-style name"],
              ["`if (status === 3)`", "Magic number hiding a domain concept"],
              ["`isNotHidden`", "Negative boolean that forces double negation"],
              ["`invoiceData`", "Noise word that adds no information"],
              ["`members` holding one member", "Plural name for a single value"],
            ],
            explain: "Each name either hides meaning (magic number, noise word) or states something false (side effect, wrong plurality, negation). Misleading names are the most dangerous, because readers trust them.",
          },
          check: [
            {
              type: "single",
              prompt: "Which name best describes a function that returns the loans whose due date has passed, without changing anything?",
              options: ["`processAllLoans`", "`overdueLoans`", "`checkLoansAndFlagOverdue`", "`loanHandler`"],
              answer: 1,
              feedback: [
                "\"Process\" says nothing about what is returned and suggests the function changes data.",
                "Correct. A query is named for what it returns, and this one states the answer exactly.",
                "This name claims the function flags loans, which is a side effect this function does not have.",
                "\"Handler\" is a noise word: it does not say what is handled or returned.",
              ],
              explain: "Name queries for their answer and commands for their effect. `overdueLoans` states exactly what comes back.",
            },
            {
              type: "multi",
              prompt: "Which of these renames improve the code? Select all that apply.",
              options: [
                "`d` to `daysUntilDue` for a value used across a 40-line function",
                "`i` to `currentLoopIndexValue` in a two-line loop",
                "`flag` to `isArchived`",
                "`calc()` to `lateFee()` for a function returning the fee owed",
                "`priceBySku` to `skuPriceHashMap`",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Correct. A wide scope needs a full, meaningful name.",
                "A two-line loop index is fine as `i`; the long name adds noise without adding meaning.",
                "Correct. A boolean named as a yes/no question reads naturally in conditions.",
                "Correct. The new name says what the function returns.",
                "This swaps a meaningful name for one that describes the storage type, which can change.",
              ],
              explain: "Good renames add meaning: about scope, about what a boolean asks, about what a function returns. Renames that encode storage types or pad short-scope names make things worse.",
            },
          ],
          takeaways: [
            "A good name answers the reader's question before they trace the code.",
            "Name queries for their answer, commands for their effect, and booleans as yes/no questions.",
            "Misleading names are worse than vague ones; rename in the same change that alters meaning.",
          ],
        },
        {
          id: "functions-that-do-one-thing",
          title: "Functions: one level, honest effects",
          objectives: [
            "Keep a function at one level of abstraction",
            "Make side effects visible in names and signatures",
            "Apply command–query separation and know its exceptions",
          ],
          body: `Here is a function from a community tool library. It works, but every change to it is risky.

\`\`\`javascript
function returnTool(library, toolId, todayDay) {
  const loan = library.loans.find((l) => l.toolId === toolId && !l.returned);
  if (!loan) return "no loan";
  loan.returned = true;
  let fee = 0;
  if (todayDay > loan.dueDay) fee = (todayDay - loan.dueDay) * 0.5;
  if (fee > 10) fee = 10;
  library.balances[loan.memberId] = (library.balances[loan.memberId] || 0) + fee;
  library.log.push("returned " + toolId);
  return fee;
}

const lib = { loans: [{ toolId: "drill", memberId: "m1", dueDay: 10, returned: false }], balances: {}, log: [] };
console.log(returnTool(lib, "drill", 14));
console.log(JSON.stringify(lib.balances));
// Output:
// 2
// {"m1":2}
\`\`\`

Three problems are tangled together. The function mixes **levels of abstraction**: business policy (a late fee capped at 10) sits next to low-level detail (array searches, string building). It has **hidden side effects**: a reader of the call \`returnTool(lib, "drill", 14)\` would not guess it changes a balance and writes a log. And it returns a number on success and a string on failure, so every caller has to check the type.

## One level of abstraction

A function reads best when each of its lines is at the same level of detail. Compare a recipe that says "make the sauce, cook the pasta, combine" with one that alternates "make the sauce" and "turn the knob to 180 degrees". Extract the detail into well-named helpers so the top-level function reads as a summary:

\`\`\`javascript
const LATE_FEE_PER_DAY = 0.5;
const MAX_LATE_FEE = 10;

function lateFee(dueDay, returnDay) {
  const daysLate = Math.max(0, returnDay - dueDay);
  return Math.min(daysLate * LATE_FEE_PER_DAY, MAX_LATE_FEE);
}

function findOpenLoan(loans, toolId) {
  return loans.find((l) => l.toolId === toolId && !l.returned);
}

function returnTool(library, toolId, todayDay) {
  const loan = findOpenLoan(library.loans, toolId);
  if (!loan) throw new Error("No open loan for tool " + toolId);
  loan.returned = true;
  chargeMember(library, loan.memberId, lateFee(loan.dueDay, todayDay));
}

function chargeMember(library, memberId, amount) {
  library.balances[memberId] = (library.balances[memberId] || 0) + amount;
}

console.log(lateFee(10, 14), lateFee(10, 40), lateFee(10, 8));
// Output:
// 2 10 0
\`\`\`

Now the fee policy is a **pure function**: same inputs, same output, no effects. You can test it with one line and no setup. \`returnTool\` reads as three steps, and its name and helpers make the effects visible.

This is a redesign, not a pure refactoring. A missing loan now throws, the fee is no longer returned, and the log line is left out to keep the example short. In real code, make each of those changes on purpose and tell the callers.

## Command–query separation

Bertrand Meyer's **command–query separation** (CQS) says a function should either *answer a question* (a query, no observable side effects) or *do something* (a command, which changes state), but not both. The refactored \`returnTool\` is a command; \`lateFee\` and \`findOpenLoan\` are queries. Callers can call queries freely, in any order, as often as they like, without fear.

The classic violation is a "getter" that changes state:

\`\`\`javascript
let nextTicket = 1;
function getTicket() {
  return nextTicket++;
}
console.log(getTicket() === getTicket());
// Output:
// false
\`\`\`

Asking the same question twice gives two different answers, which surprises every reader and every debugger that evaluates the expression.

## When not to apply it rigidly

- **Atomic operations.** \`stack.pop()\` removes and returns in one call. Splitting it into \`peek\` then \`remove\` is fine single-threaded, but for a shared queue or a database "claim next job" operation, the combined form exists precisely so two workers cannot take the same item. Keep it, and name it so the effect is obvious.
- **Builders and fluent APIs** return \`this\` from commands for chaining. That is a convention readers recognise.
- **Tiny scripts.** Splitting a 15-line one-off script into six helpers adds indirection with no reader to benefit.

## How small is small?

There is no correct line count. A better test: can you describe what the function does in one sentence without "and"? If the sentence is "it finds the loan **and** computes the fee **and** updates the balance **and** logs", each "and" is a candidate for extraction. This is the single-responsibility idea from [Object-Oriented Design Patterns](#/course/object-oriented-design-patterns), applied to a function rather than a class.

Extraction has a cost too. Every helper is one more name to learn and one more jump when reading. If a helper is used once, is shorter than its name, and hides nothing worth naming, inlining it back is an improvement. The goal is not the smallest possible functions; it is functions whose bodies a reader can take in at a glance and whose names make it unnecessary to open them. When you find yourself jumping through four helpers to understand one behaviour, the split has gone too far.

## Common mistakes

- Extracting helpers that are only one line and named after *how* (\`loopOverLoans\`) rather than *what* (\`findOpenLoan\`).
- Flag arguments such as \`save(record, true)\`. A boolean that switches behaviour usually means two functions are hiding in one.
- Returning different types for success and failure. Pick one error strategy; the next module covers how.`,
          keyTerms: [
            { term: "Level of abstraction", definition: "How much detail a line of code expresses, from business policy down to individual operations." },
            { term: "Side effect", definition: "Any observable change a function makes beyond returning a value, such as mutating an argument or writing a log." },
            { term: "Command–query separation", definition: "A function either changes state (command) or returns information (query), not both." },
            { term: "Pure function", definition: "A function whose output depends only on its inputs and which has no side effects." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Turn a mutating calculation into a query",
            prompt: "`discountedTotal(cart, percent)` currently mutates each item's price and returns the total. That breaks command–query separation: callers who only want the number find their cart changed.\n\nRewrite it as a **pure query**: return the discounted total (rounded to 2 decimals with `Math.round(x * 100) / 100`) and leave `cart` and its items unchanged.",
            starter: "function discountedTotal(cart, percent) {\n  let total = 0;\n  for (const item of cart.items) {\n    item.price = item.price * (1 - percent / 100);\n    total += item.price * item.qty;\n  }\n  return Math.round(total * 100) / 100;\n}",
            solution: "function discountedTotal(cart, percent) {\n  const factor = 1 - percent / 100;\n  const total = cart.items.reduce((sum, item) => sum + item.price * factor * item.qty, 0);\n  return Math.round(total * 100) / 100;\n}",
            tests: [
              { name: "computes the discounted total", check: "discountedTotal({ items: [{ price: 10, qty: 2 }, { price: 5, qty: 1 }] }, 10) === 22.5" },
              { name: "does not change item prices", check: "(() => { const c = { items: [{ price: 10, qty: 1 }] }; discountedTotal(c, 50); return c.items[0].price === 10; })()" },
              { name: "asking twice gives the same answer", check: "(() => { const c = { items: [{ price: 8, qty: 1 }] }; return discountedTotal(c, 25) === discountedTotal(c, 25); })()" },
            ],
            hints: ["Compute each item's discounted price in a local expression instead of assigning to `item.price`.", "`reduce` with a starting value of 0 keeps the function to one expression."],
          },
          check: [
            {
              type: "single",
              prompt: "A function is named `saveDraft(draft, true)`. The second argument makes it also publish the draft. What is the best improvement?",
              options: [
                "Rename the parameter to `alsoPublish` and keep one function",
                "Add a comment at each call site explaining what `true` means",
                "Split it into `saveDraft(draft)` and `publish(draft)`",
                "Change the boolean to a string such as `\"publish\"`",
              ],
              answer: 2,
              feedback: [
                "A better parameter name helps inside the function, but call sites still read `saveDraft(d, true)`.",
                "Comments at every call site repeat effort and drift; the call itself should be clear.",
                "Correct. The flag switches between two behaviours, so two clearly named functions say what each call does.",
                "A string flag is slightly more readable but still bundles two jobs in one function.",
              ],
              explain: "A flag argument usually means two functions are hiding in one. Splitting them makes each call self-describing.",
            },
            {
              type: "single",
              prompt: "Which function breaks command–query separation in a way that is worth fixing?",
              options: [
                "`claimNextJob(queue)` on a queue shared by several workers, which removes and returns a job atomically",
                "`isOverdue(loan)`, which logs every call to an analytics array",
                "`lateFee(dueDay, returnDay)`, which returns the fee as a number",
                "`markReturned(loan)`, which sets `loan.returned` and then returns nothing",
              ],
              answer: 1,
              feedback: [
                "This is a deliberate, well-named exception: combining claim and return is what stops two workers taking the same job.",
                "Correct. A query that secretly records data surprises callers and makes repeated calls change the analytics.",
                "This is a pure query; it is a model of CQS, not a violation.",
                "This is a command that returns nothing, which is exactly what CQS asks for.",
              ],
              explain: "Hidden effects in a query are the harmful kind of CQS violation. Atomic claim operations are a recognised exception when they are named clearly.",
            },
          ],
          takeaways: [
            "Keep each function at one level of abstraction by extracting detail into well-named helpers.",
            "Make side effects visible: commands are named as actions, queries have none.",
            "Pull business policy out into pure functions that are trivial to test.",
            "Break CQS only deliberately, for atomic operations or recognised fluent APIs.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "Where should the team spend refactoring effort first?",
            scenario: "A team has three files. `legacy-import.js` has the highest complexity but has not changed in two years. `pricing.js` is moderately complex and changed in 40 commits last quarter. `utils.js` is simple and rarely changes.",
            options: [
              "`legacy-import.js`, the most complex file",
              "`utils.js`, which every module imports",
              "`pricing.js`: complex, often changed",
              "All three equally, one week each",
            ],
            answer: 2,
            feedback: [
              "High complexity in code nobody changes costs little day to day; the payoff from refactoring it is small.",
              "Simple, stable code is already cheap to work with; there is little to gain.",
              "Correct. Complexity multiplied by change frequency is where maintainability costs are paid.",
              "Spreading effort evenly ignores where the actual cost of change is concentrated.",
            ],
            explain: "Complexity only costs money when people have to work in the code. Combine complexity with change frequency to decide where to look.",
          },
          {
            type: "fill",
            prompt: "For structured code, cyclomatic complexity equals the number of decision points plus ____.",
            accept: ["one", "1"],
            explain: "A function with no decisions has one path, so the count starts at one and each decision adds a path.",
          },
          {
            type: "debug",
            prompt: "`cheapestTool` is meant to be a query, but after calling it the caller's `tools` array is in a different order. Click the line with the bug.",
            language: "javascript",
            code: "function cheapestTool(tools) {\n  const sorted = tools.sort((a, b) => a.price - b.price);\n  return sorted[0].name;\n}\n\nconst tools = [{ name: \"saw\", price: 5 }, { name: \"drill\", price: 3 }];\nconsole.log(cheapestTool(tools), tools[0].name);",
            answerLine: 2,
            fix: "const sorted = [...tools].sort((a, b) => a.price - b.price);",
            explain: "`Array.prototype.sort` sorts in place, so the query mutates its argument. Copying first (`[...tools]`) keeps the function free of side effects."
          },
          {
            type: "multi",
            prompt: "A reviewer sees `function handle(d) { ... }` that validates a signup form, saves the user and sends a welcome email. Which suggestions improve it?",
            options: [
              "Rename `d` to `signupForm`",
              "Extract `validateSignup`, `saveUser` and `sendWelcome`, and call them in order",
              "Add a boolean `skipEmail` parameter for tests",
              "Rename `handle` to `registerUser`",
              "Inline everything into one longer function",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct. The parameter name should say what it holds.",
              "Correct. Extracting each step keeps the top-level function at one level of abstraction.",
              "A flag argument splits the behaviour in a hidden way; inject the email sender instead (covered in Module 5).",
              "Correct. The function's name should state its effect.",
              "Inlining increases the amount a reader has to hold in mind.",
            ],
            explain: "Intention-revealing names and one level of abstraction both reduce cognitive load. Flag arguments and inlining move the other way.",
          },
          {
            type: "single",
            prompt: "A teammate argues that `total` is fine for a value that excludes tax, as everyone on the team knows. What is the strongest reply?",
            options: [
              "Variable names stop mattering once every test is passing reliably",
              "New readers will treat it as the full amount; call it `subtotal`",
              "Long names slow down JavaScript execution at runtime",
              "It should be `t` to match the other short names in the file",
            ],
            answer: 1,
            feedback: [
              "Tests check behaviour, not whether the next developer understands the code they are changing.",
              "Correct. A partially true name misleads exactly the people who lack the team's tribal knowledge.",
              "Name length has no meaningful effect on runtime performance; minifiers shorten names anyway.",
              "Consistency with poor names spreads the problem.",
            ],
            explain: "Misleading names are worse than vague ones because readers trust them. Name the actual meaning.",
          },
          {
            type: "code",
            prompt: "Complete the pure fee function so it never returns more than `MAX_FEE`.",
            language: "javascript",
            code: "const MAX_FEE = 10;\nfunction lateFee(daysLate) {\n  return ____(daysLate * 0.5, MAX_FEE);\n}\nconsole.log(lateFee(4), lateFee(100));",
            accept: ["Math.min"],
            explain: "`Math.min` returns the smaller of the computed fee and the cap, so the fee is capped without any branching.",
          },
        ],
      },
    },
    {
      id: "errors-state-and-documentation",
      title: "Errors, state and documentation",
      summary: "Design error handling deliberately, keep state changes few and visible, and write the comments and documentation that actually help the next reader.",
      lessons: [
        {
          id: "error-handling-design",
          title: "Designing error handling",
          objectives: [
            "Choose between exceptions and result objects for a given failure",
            "Validate untrusted input once, at the boundary, and fail fast",
            "Recognise and remove swallowed errors",
          ],
          body: `A volunteer scheduling app had a bug report: "some shifts silently disappear after import". The import code looked like this:

\`\`\`javascript
function parseShift(row) {
  try {
    const [date, start, end] = row.split(",");
    if (Number(end) <= Number(start)) throw new Error("end before start");
    return { date, start: Number(start), end: Number(end) };
  } catch (e) {
    return null;
  }
}

const rows = ["2026-12-01,9,12", "2026-12-02,14,10"];
const shifts = rows.map(parseShift).filter((s) => s !== null);
console.log(shifts.length);
// Output:
// 1
\`\`\`

The \`catch\` turns every failure into \`null\`, and the caller filters the nulls away. The bad row vanished, nobody was told, and nobody could tell *which* row or *why*. This is a **swallowed error**, and it is the most expensive error-handling mistake because it converts a loud, cheap-to-fix failure into a quiet, expensive one discovered weeks later.

## Two kinds of failure

Error-handling design starts by sorting failures into two groups.

- **Expected failures** are part of normal operation: a user types "abc" into a quantity box, a tool is already on loan, a shift overlaps another. Callers should handle them, and they are part of the function's contract.
- **Bugs and broken environments** should not happen in correct code: an argument is \`undefined\` where the type forbids it, a configuration file is missing, an invariant is violated. No caller can sensibly recover; the right response is to stop and report.

The two groups suit different tools.

## Exceptions versus result objects

**Exceptions** suit bugs and broken environments. They stop execution immediately, carry a stack trace, and travel up to a handler that can log and report. They are invisible in a function's signature, which is fine for "this should never happen" but bad for failures every caller must think about.

**Result objects** suit expected failures. The function returns a value that is either a success or a described failure, and the caller has to look at it:

\`\`\`javascript
function parseShift(row) {
  const parts = row.split(",");
  if (parts.length !== 3) return { ok: false, error: "expected date,start,end" };
  if (parts.some((p) => p.trim() === "")) return { ok: false, error: "date, start and end are all required" };
  const start = Number(parts[1]);
  const end = Number(parts[2]);
  if (!Number.isInteger(start) || !Number.isInteger(end)) return { ok: false, error: "hours must be whole numbers" };
  if (end <= start) return { ok: false, error: "end must be after start" };
  return { ok: true, value: { date: parts[0], start, end } };
}

const rows = ["2026-12-01,9,12", "2026-12-02,14,10"];
rows.map(parseShift).forEach((r, i) => {
  console.log("row " + (i + 1) + ": " + (r.ok ? "ok" : r.error));
});
// Output:
// row 1: ok
// row 2: end must be after start
\`\`\`

Now the importer can report which rows failed and why, and nothing disappears. The check for blank fields matters: \`Number("")\` is 0, so without it a row with no start time would be accepted as a shift starting at hour 0.

JavaScript has no built-in result type, so teams agree on a shape such as \`{ ok, value, error }\` and use it consistently. Mixing styles (some functions return \`null\`, some throw, some return \`{ error }\`) is worse than either style alone.

## Validate at the boundary, then trust

Untrusted data enters a program at a few **boundaries**: HTTP requests, form input, files, message queues, environment variables. Validate and convert there, once, and pass well-formed values inwards.

\`\`\`text
  outside world             boundary            core
 +--------------+     +------------------+   +-----------+
 | form, file,  | --> | parse + validate | ->| trusts    |
 | HTTP request |     | strings -> types |   | its input |
 +--------------+     +------------------+   +-----------+
                          |
                          v  invalid
                     result { ok: false } back to the user
\`\`\`

The core can then assume a shift has numeric hours and an end after its start. It can still **fail fast** with an exception if a programming mistake ever violates that assumption, for example \`if (!(shift.end > shift.start)) throw new Error("invalid shift reached core")\`. Failing fast means detecting a bad state at the earliest point and stopping loudly, instead of computing with it and corrupting data further on.

## Rules worth keeping

- **Never swallow.** A \`catch\` must do at least one of: recover meaningfully, add context and rethrow, or report. An empty \`catch\` or one that returns a default without telling anyone is a bug.
- **Add context when rethrowing.** \`throw new Error("Importing row 42 failed", { cause: err })\` keeps the original error and says where it happened.
- **Catch at the edges.** Most functions should let exceptions pass. A handler at the top of a request or command decides how to log and what to show the user.
- **Do not use exceptions for control flow** in hot loops or expected cases; a result reads more honestly.

## When not to use result objects

Do not wrap every function in a result type. If a failure means a bug, a result object forces every caller to write handling code that can never do anything useful, and it hides the stack trace. Reserve results for failures a caller can act on.`,
          keyTerms: [
            { term: "Swallowed error", definition: "An error that is caught and then ignored or replaced with a default, so nobody learns it happened." },
            { term: "Result object", definition: "A return value that states success with a value or failure with a reason, which the caller must inspect." },
            { term: "Boundary validation", definition: "Checking and converting untrusted input once where it enters the program, so inner code can trust it." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Parse a quantity without swallowing errors",
            prompt: "Write `parseQuantity(text)` for a pantry tracker's input form. Return a **result object**:\n\n- `{ ok: true, value: n }` when `text` (after trimming spaces) is a whole number from 1 to 999;\n- `{ ok: false, error: \"not a whole number\" }` when it is not a whole number;\n- `{ ok: false, error: \"out of range\" }` when it is a whole number outside 1–999.\n\nThe starter swallows every problem by returning 1.",
            starter: "function parseQuantity(text) {\n  const n = Number(text);\n  if (Number.isNaN(n)) return { ok: true, value: 1 };\n  return { ok: true, value: n };\n}",
            solution: "function parseQuantity(text) {\n  const trimmed = String(text).trim();\n  const n = Number(trimmed);\n  if (trimmed === \"\" || !Number.isInteger(n)) return { ok: false, error: \"not a whole number\" };\n  if (n < 1 || n > 999) return { ok: false, error: \"out of range\" };\n  return { ok: true, value: n };\n}",
            tests: [
              { name: "accepts a valid quantity", check: "JSON.stringify(parseQuantity(' 12 ')) === JSON.stringify({ ok: true, value: 12 })" },
              { name: "rejects text", check: "parseQuantity('lots').error === 'not a whole number'" },
              { name: "rejects decimals", check: "parseQuantity('2.5').error === 'not a whole number'" },
              { name: "rejects an empty box", check: "parseQuantity('   ').ok === false" },
              { name: "rejects out-of-range values", check: "parseQuantity('0').error === 'out of range' && parseQuantity('1000').error === 'out of range'" },
            ],
            hints: ["`Number('')` is 0, so check for an empty string before converting.", "`Number.isInteger(2.5)` is false and `Number.isInteger(NaN)` is false."],
          },
          check: [
            {
              type: "single",
              prompt: "A function loads the app's configuration file at start-up. The file is missing. What should it do?",
              options: [
                "Return an empty configuration object and carry on as normal",
                "Throw an error with the file path and stop start-up",
                "Return `{ ok: false }` for every single caller to check",
                "Log a warning and reuse the previous run's settings instead",
              ],
              answer: 1,
              feedback: [
                "Carrying on with empty settings hides a broken environment and fails later, far from the cause.",
                "Correct. A missing config is a broken environment no caller can fix; failing fast with context is the honest response.",
                "A result object suits failures callers can act on. Here every caller could only give up.",
                "Silently using stale values is a form of swallowing the error.",
              ],
              explain: "Broken environments and bugs call for failing fast with an exception that carries context.",
            },
            {
              type: "multi",
              prompt: "Which `catch` blocks are acceptable? Select all that apply.",
              options: [
                "`catch (e) { throw new Error(\"Saving loan 7 failed\", { cause: e }); }`",
                "`catch (e) {}`",
                "`catch (e) { return []; }` inside a function that lists every overdue loan",
                "`catch (e) { report(e); showMessage(\"Could not save. Try again.\"); }` in the top-level UI handler",
                "`catch (e) { console.log(\"oops\"); return null; }`",
              ],
              answers: [0, 3],
              feedback: [
                "Correct. It adds context and keeps the original error as the cause.",
                "An empty catch swallows the error completely.",
                "Returning an empty list makes a failure look like \"nothing is overdue\", which is a wrong answer, not a handled error.",
                "Correct. At the edge of the program, reporting and telling the user is exactly the job.",
                "A vague log plus a null hides the cause and pushes the problem to the caller.",
              ],
              explain: "A catch must recover meaningfully, add context and rethrow, or report at the edge. Returning plausible defaults turns errors into wrong answers.",
            },
            {
              type: "single",
              prompt: "Where should the check that a booking's `seats` field is a positive integer live?",
              options: [
                "In each function that reads `seats`, right before it is used",
                "In the database, and nowhere else",
                "Where the HTTP request is parsed, before the core is called",
                "In the front-end form only",
              ],
              answer: 2,
              feedback: [
                "Repeating the check everywhere spreads one rule across many places and still misses some.",
                "A database constraint is a good last line of defence, but invalid data should be rejected before core logic runs.",
                "Correct. Validate untrusted input once at the boundary so the core can trust it.",
                "Front-end checks help users, but any client can bypass them; the server boundary must validate too.",
              ],
              explain: "Validate untrusted data where it enters, convert it to well-formed values, and let inner code trust them.",
            },
          ],
          takeaways: [
            "Sort failures into expected outcomes (result objects) and bugs or broken environments (exceptions).",
            "Validate untrusted input once at the boundary, then fail fast if an invariant is ever broken inside.",
            "Never swallow errors: recover, add context and rethrow, or report at the edge.",
          ],
        },
        {
          id: "controlling-state",
          title: "Immutability and controlling state",
          objectives: [
            "Explain how shared mutable objects cause action-at-a-distance bugs",
            "Use copies, Object.freeze and state-transition functions to limit mutation",
            "Judge when mutation is acceptable",
          ],
          body: `A household pantry tracker had a strange bug. After one person added "rice" to their shopping list, it appeared on everyone's list. The cause was three lines apart:

\`\`\`javascript
const DEFAULT_LIST = { items: [] };

function newShoppingList(owner) {
  const list = Object.assign({}, DEFAULT_LIST);
  list.owner = owner;
  return list;
}

const ana = newShoppingList("Ana");
const ben = newShoppingList("Ben");
ana.items.push("rice");
console.log(ben.items.length);
// Output:
// 1
\`\`\`

\`Object.assign\` (like the spread syntax \`{ ...obj }\`) makes a **shallow copy**: a new outer object whose properties point at the *same* inner array. Both lists share one \`items\` array, so a change through one name is visible through the other. This is **aliasing**, and when it crosses module boundaries it produces action-at-a-distance bugs: the line that misbehaves is far from the line that caused it.

## Why mutable state is expensive to maintain

Every piece of state that can change is something a reader must track. To understand what a function does with mutable data, you need to know who else holds a reference and when they might change it. As the number of writers grows, so does the set of possible orders of events. Reducing *who* can change state, and *where*, cuts this cost directly.

## Techniques, from lightest to heaviest

**1. Do not share what you meant to copy.** Create fresh nested values instead of copying a template:

\`\`\`javascript
function newShoppingList(owner) {
  return { owner, items: [] };
}
const ana = newShoppingList("Ana");
const ben = newShoppingList("Ben");
ana.items.push("rice");
console.log(ben.items.length);
// Output:
// 0
\`\`\`

**2. Return new values instead of changing arguments.** A function that returns an updated copy has no hidden effect on its caller:

\`\`\`javascript
function addItem(list, item) {
  return { ...list, items: [...list.items, item] };
}
const before = { owner: "Ana", items: ["oats"] };
const after = addItem(before, "rice");
console.log(before.items.length, after.items.length);
// Output:
// 1 2
\`\`\`

**3. Freeze shared constants.** \`Object.freeze\` makes an object's own properties read-only. It is **shallow**: a frozen object can still hold a mutable array. In strict mode, writing to a frozen property throws a \`TypeError\`; in sloppy mode the write is silently ignored, which is one more reason to use modules (always strict) or \`"use strict"\`.

\`\`\`javascript
"use strict";
const LIMITS = Object.freeze({ maxItems: 50, tags: ["food"] });
try {
  LIMITS.maxItems = 99;
} catch (e) {
  console.log(e.name);
}
LIMITS.tags.push("cleaning");
console.log(LIMITS.maxItems, LIMITS.tags.length);
// Output:
// TypeError
// 50 2
\`\`\`

**4. Centralise transitions.** When state must change, route every change through one function that takes the current state and an event and returns the next state. Each allowed transition is then written down in one place:

\`\`\`text
          borrow             return
 [available] ----> [on loan] ----> [available]
      |                |
      | retire         | report lost
      v                v
  [retired]         [lost]
\`\`\`

A \`nextToolState(state, event)\` function that throws on an unknown transition makes illegal states impossible to reach by accident, and it is a pure function you can test exhaustively.

## When mutation is fine

Immutability has costs. Copying large arrays on every change uses memory and time, and some algorithms (sorting in place, building a result in a loop) are clearer with local mutation. The rule of thumb: **mutation inside a function, on values nobody else can see, is harmless**. Mutation of shared values, arguments and module-level state is where bugs come from. A function that builds a local array with \`push\` and then returns it is still a pure function from the caller's point of view.

## Making the remaining mutation easy to find

Some state must change: a repository stores loans, a session tracks who is signed in. Put each such piece of state behind one module and change it only through named commands, such as \`markReturned(loanId)\` or \`suspend(memberId, untilDay)\`. Then the question "what can change a loan?" has a short answer: search for the commands of one module. Compare that with a plain object passed around the codebase, where any line holding a reference might change it and the only way to find out is to read everything.

## Common mistakes

- Believing \`const\` makes a value immutable. \`const\` stops the *name* being reassigned; the object it points to can still change.
- Believing spread or \`Object.assign\` makes a deep copy.
- Freezing in sloppy mode and assuming writes will fail loudly.
- Copying everything everywhere, which hides the real question: who is allowed to change this?`,
          keyTerms: [
            { term: "Aliasing", definition: "Two names referring to the same object, so a change through one is visible through the other." },
            { term: "Shallow copy", definition: "A new outer object whose nested objects and arrays are still shared with the original." },
            { term: "State transition function", definition: "A pure function that takes the current state and an event and returns the next state." },
          ],
          exercise: {
            type: "predict",
            title: "Who sees the change?",
            language: "javascript",
            prompt: "Predict exactly what this program prints. Think about which objects are shared and which are new.",
            code: "const base = { name: \"Ladder\", tags: [\"tall\"] };\nconst copy = { ...base };\nconst frozen = Object.freeze({ ...base });\n\ncopy.name = \"Step ladder\";\ncopy.tags.push(\"metal\");\n\nconsole.log(base.name, base.tags.length, frozen.tags.length);",
            accept: ["Ladder 2 2"],
            explain: "Spread copies the top level, so renaming `copy` does not affect `base`. But `tags` is one shared array, reached from `base`, `copy` and `frozen`, and freezing is shallow. All three see two tags.",
          },
          check: [
            {
              type: "single",
              prompt: "`const settings = { theme: \"dark\" }; settings.theme = \"light\";` What happens?",
              options: [
                "A `TypeError` from assigning to a constant",
                "It changes; `const` only blocks reassigning the name",
                "A silent failure, and the value remains `\"dark\"` afterwards",
                "A syntax error at parse time",
              ],
              answer: 1,
              feedback: [
                "`const` protects the binding, not the object. Only `settings = ...` would fail.",
                "Correct. The object is still mutable; `const` prevents pointing the name at a different object.",
                "Silent ignoring happens with frozen objects in sloppy mode, not with `const`.",
                "This is valid syntax; nothing is wrong at parse time.",
              ],
              explain: "`const` and immutability are different things. Use `Object.freeze` or copying discipline for the object itself.",
            },
            {
              type: "scenario",
              prompt: "Which change best removes the risk?",
              scenario: "A reporting module receives the live `loans` array from the loans module and sorts it by due date with `loans.sort(...)` before printing. Since that change, the loans screen sometimes shows items in a strange order.",
              options: [
                "Freeze the `loans` array inside the loans module",
                "Ask the reporting team to sort it back afterwards",
                "Sort a copy: `[...loans].sort(...)`",
                "Document that callers must not sort the array",
              ],
              answer: 2,
              feedback: [
                "Freezing would make the report's in-place sort throw in strict mode; it reveals the bug rather than fixing the report.",
                "Undoing a mutation relies on every caller remembering, and fails if anything goes wrong in between.",
                "Correct. The report keeps its mutation local by sorting its own copy.",
                "Documentation helps, but the safer fix is to make the report stop mutating data it does not own.",
              ],
              explain: "`sort` works in place. Mutating data owned by another module causes action-at-a-distance bugs; copy first and keep mutation local.",
            },
          ],
          takeaways: [
            "Shared mutable objects cause bugs far from their cause; spread and Object.assign copy only one level.",
            "Prefer functions that return new values, freeze shared constants, and route state changes through one transition function.",
            "Local mutation that no one else can see is fine; shared, argument and module-level mutation is where bugs live.",
          ],
        },
        {
          id: "comments-and-documentation",
          title: "Comments and code-level documentation",
          objectives: [
            "Distinguish comments that explain why from comments that repeat what",
            "Write useful JSDoc for a public function",
            "Decide what a module README should contain, and what to delete",
          ],
          body: `Here is a comment that is worse than nothing:

\`\`\`javascript
// add 1 to count
let count = 0;
count = count + 2;
console.log(count);
// Output:
// 2
\`\`\`

It repeats the code, and it has already drifted out of date. Comments are not executed or tested, so nothing stops them going stale. Each one is a small promise you must keep forever. The question for every comment is whether its value outweighs that maintenance cost.

## Comments that earn their place

**Why, not what.** Code shows what happens. It cannot show *why* this approach was chosen, or why the obvious alternative is wrong.

\`\`\`javascript
// The partner's API rejects batches above 100 items with a vague
// 400 error, so we split uploads. See their docs, "Bulk limits".
const MAX_BATCH = 100;

function batches(items) {
  const out = [];
  for (let i = 0; i < items.length; i += MAX_BATCH) out.push(items.slice(i, i + MAX_BATCH));
  return out;
}
console.log(batches(new Array(250).fill(0)).map((b) => b.length).join(","));
// Output:
// 100,100,50
\`\`\`

Without that comment, someone will "simplify" the code by removing the batching, and the next upload will fail.

Other comments that earn their place:

- **Warnings of consequences:** "Changing this order breaks invoice numbering for existing customers."
- **Non-obvious decisions and their trade-offs:** "Linear search on purpose: the list never exceeds 20 items and this keeps the code simple."
- **References:** a link to the spec, the bug report or the decision record behind a rule.

## Comments to delete or replace with code

- **Restating comments** such as \`// loop over members\`. Delete them.
- **Comments that explain a confusing expression.** Extract a well-named variable or function instead; a name travels with the code and appears at every use, so a wrong one is noticed sooner than a stale comment.
- **Commented-out code.** Version control remembers it. Delete it.
- **Journal comments** ("changed by Sam, March"). That is what commit history is for.

\`\`\`javascript
const member = { age: 70, visits: 12 };
// before: if (member.age >= 65 && member.visits > 10) // senior regular
const isSeniorRegular = member.age >= 65 && member.visits > 10;
console.log(isSeniorRegular);
// Output:
// true
\`\`\`

## Documenting a public function: JSDoc

Functions that other modules call deserve documentation of their **contract**: what they need, what they return and how they fail. In JavaScript the common format is JSDoc, a block comment starting with \`/**\` and tags such as \`@param\`, \`@returns\` and \`@throws\`. Editors show it on hover, and TypeScript can type-check plain JavaScript using JSDoc types.

\`\`\`javascript
/**
 * Books a volunteer onto a shift if there is space.
 * On success, adds volunteerId to shift.volunteers (changes the argument).
 *
 * @param {{ id: string, capacity: number, volunteers: string[] }} shift
 * @param {string} volunteerId
 * @returns {{ ok: true } | { ok: false, error: "full" | "already booked" }}
 *   An expected failure is returned, never thrown.
 */
function bookShift(shift, volunteerId) {
  if (shift.volunteers.includes(volunteerId)) return { ok: false, error: "already booked" };
  if (shift.volunteers.length >= shift.capacity) return { ok: false, error: "full" };
  shift.volunteers.push(volunteerId);
  return { ok: true };
}
console.log(JSON.stringify(bookShift({ id: "s1", capacity: 1, volunteers: ["v9"] }, "v2")));
// Output:
// {"ok":false,"error":"full"}
\`\`\`

Good JSDoc states things the signature cannot: units, allowed values, which failures are returned and which are thrown, and side effects.

Python has the same idea in docstrings, which \`help()\`, editors and documentation tools show:

\`\`\`python
def late_fee(days_late: int) -> float:
    """Return the late fee for a tool returned days_late days after its due day.

    Fees are 0.50 per day, capped at 10.00. Negative values mean early and cost nothing.
    """
    return min(max(days_late, 0) * 0.5, 10.0)

print(late_fee(4), late_fee(40), late_fee(-2))
# Output:
# 2.0 10.0 0.0
\`\`\`

## Module READMEs

A short README at the top of a module folder answers the questions a newcomer asks first:

1. **Purpose:** what this module is responsible for, in two sentences, and what it deliberately is *not* responsible for.
2. **Public API:** the few functions other modules should call. Everything else is internal.
3. **Dependencies and rules:** what it may import, and what must never import it.
4. **How to run its tests.**

Keep it short enough that people update it, and review it in the same pull request as the code it describes, so the two change together. System-level decisions belong in architecture decision records, covered in [Software Architecture and System Design](#/course/software-architecture-system-design).

## Tests as documentation

Well-named tests are documentation that cannot go stale, because they fail when they stop being true. A test called "a hold expires after seven days" tells a newcomer a rule and proves it at the same time. Before writing a long prose explanation of how a function behaves in edge cases, ask whether a few clearly named tests would say it better. Prose is still needed for the *why*; tests are better for the *what*.

## When not to write more

More documentation is not automatically better. A long README that nobody updates teaches newcomers false things. Prefer fewer, accurate words near the code, and delete documents that have stopped being true.`,
          keyTerms: [
            { term: "Why-comment", definition: "A comment explaining the reason for a decision that the code alone cannot show." },
            { term: "JSDoc", definition: "A structured comment format for JavaScript, using tags such as @param, @returns and @throws to describe a function's contract." },
            { term: "Comment rot", definition: "Comments that no longer match the code they describe, because nothing checks them." },
          ],
          exercise: {
            type: "classify",
            title: "Keep, delete or turn into code",
            prompt: "Sort each comment found in a pull request by what you should do with it.",
            categories: ["Keep it", "Delete it", "Replace it with a better name"],
            items: [
              { text: "`// Retry once: the label printer drops the first job after waking from sleep.`", category: "Keep it" },
              { text: "`// increment i`", category: "Delete it" },
              { text: "`// check if member can borrow` above `if (m.s === 1 && m.f < 5)`", category: "Replace it with a better name" },
              { text: "`// old version: total = sum * 1.2`", category: "Delete it" },
              { text: "`// Do not reorder: invoice numbers already issued depend on this sequence.`", category: "Keep it" },
              { text: "`// x is the number of days late` above `const x = today - due;`", category: "Replace it with a better name" },
              { text: "`// Updated by Priya 3 March`", category: "Delete it" },
            ],
            explain: "Keep comments that carry a reason or a warning the code cannot express. Delete restating, commented-out and journal comments. When a comment explains what an expression means, a named variable or function says it better and is less likely to drift.",
          },
          check: [
            {
              type: "single",
              prompt: "Which comment is most worth keeping?",
              options: [
                "`// Sort by date` above `items.sort(byDate)`",
                "`// Weekly cap, not daily: agreed with the volunteer coordinators`",
                "`// TODO maybe refactor this later`",
                "`// function to calculate the total price of the order`",
              ],
              answer: 1,
              feedback: [
                "The code already says this; the comment adds nothing and can drift.",
                "Correct. It records a decision and its origin, which the code cannot show.",
                "A vague TODO with no owner or reason is noise; use the issue tracker.",
                "A well-named function says this already; the comment restates it.",
              ],
              explain: "The comments worth keeping explain why: decisions, constraints and warnings that code cannot express.",
            },
            {
              type: "multi",
              prompt: "Which details belong in the JSDoc of a public `reserveTool(toolId, memberId, fromDay)` function?",
              options: [
                "That `fromDay` is a day number counted from the library's opening",
                "Which failures come back as results and which are thrown",
                "A line-by-line description of the loop inside",
                "That a successful call also emails the member",
                "The name of the developer who first wrote the function",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct. Units and meaning are invisible in a parameter name.",
                "Correct. The failure contract is exactly what callers need.",
                "Implementation detail changes often and belongs in the code, not the contract.",
                "Correct. Side effects are part of the contract and are easy to miss.",
                "Authorship lives in version control, not in API documentation.",
              ],
              explain: "JSDoc documents the contract callers rely on: inputs and their units, outputs, failures and side effects.",
            },
          ],
          takeaways: [
            "Every comment is a promise to maintain; write the ones that explain why and delete the rest.",
            "Turn \"what\" comments into names: extract a variable or function instead.",
            "Document public contracts (inputs, outputs, failures, side effects) with JSDoc or docstrings.",
            "Keep module READMEs short and current: purpose, public API, dependency rules, how to test.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which failure is best returned as a result object rather than thrown?",
            options: [
              "A member tries to borrow a tool that is already on loan",
              "The database connection string is missing at start-up",
              "A function receives `undefined` where its JSDoc says a string is required",
              "An internal invariant check finds a loan without a member",
            ],
            answer: 0,
            feedback: [
              "Correct. It is an expected outcome of normal use, and the caller can tell the member what to do next.",
              "A missing setting is a broken environment; fail fast at start-up.",
              "This is a programming bug; an exception with a stack trace helps find it.",
              "A broken invariant means a bug or corrupted data; stop loudly.",
            ],
            explain: "Results suit expected failures that callers can act on. Bugs and broken environments should throw and fail fast.",
          },
          {
            type: "debug",
            prompt: "Each new member should start with an empty list of holds, but holds leak between members. Click the line that causes it.",
            language: "javascript",
            code: "const EMPTY_HOLDS = [];\n\nfunction newMember(name) {\n  return { name, holds: EMPTY_HOLDS };\n}\n\nconst a = newMember(\"Ana\");\nconst b = newMember(\"Ben\");\na.holds.push(\"drill\");\nconsole.log(b.holds.length);",
            answerLine: 4,
            fix: "return { name, holds: [] };",
            explain: "Every member points at the same shared array. Creating a fresh array per member removes the aliasing.",
          },
          {
            type: "fill",
            prompt: "`Object.freeze` is ____: an array inside a frozen object can still be changed.",
            accept: ["shallow", "not deep"],
            explain: "Freeze only affects the object's own properties. Nested objects and arrays must be frozen separately.",
          },
          {
            type: "scenario",
            prompt: "What is the main problem with this code?",
            scenario: "```javascript\nfunction monthlyReport(loans) {\n  try {\n    return buildReport(loans);\n  } catch (e) {\n    return { rows: [] };\n  }\n}\n```",
            options: [
              "It throws too many errors at callers",
              "Failures look like a quiet month",
              "`try` blocks are slow in JavaScript and should be avoided",
              "The report should be returned as a JSON string instead",
            ],
            answer: 1,
            feedback: [
              "It throws nothing; that is the problem.",
              "Correct. The error is swallowed and turned into a plausible but wrong answer.",
              "Modern engines optimise `try` well; performance is not the issue here.",
              "The return format is unrelated to the swallowed error.",
            ],
            explain: "Returning a plausible default from a catch turns an error into a wrong answer. Let it propagate, or report it at the edge.",
          },
          {
            type: "order",
            prompt: "A user submits a form with valid values. Put the steps in the order a well-designed program handles them.",
            items: [
              "The HTTP handler receives raw strings",
              "The boundary parses and validates them into typed values",
              "Valid values are passed into the core use case",
              "The core asserts its invariants and fails fast if one is broken",
            ],
            explain: "Validate once at the boundary, then let the core trust its inputs while still failing fast on bugs. Invalid input leaves this sequence at the validation step and goes back to the user with a reason.",
          },
          {
            type: "multi",
            prompt: "Which comments should be deleted in review?",
            options: [
              "`// const oldTotal = sum(items) * 1.2;`",
              "`// Matches the council's 14-day hold rule (policy doc 4.2)`",
              "`// return the result`",
              "`// Fixed by Jo in May`",
              "`// O(n^2) on purpose: n <= 12`",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct. Commented-out code belongs in version control history.",
              "This records the source of a rule; keep it.",
              "Correct. It restates the code.",
              "Correct. Journal entries belong in commit messages.",
              "This explains a deliberate trade-off; keep it.",
            ],
            explain: "Delete restating, commented-out and journal comments. Keep comments that give reasons, sources and trade-offs.",
          },
        ],
      },
    },
    {
      id: "modules-and-boundaries",
      title: "Modules and boundaries",
      summary: "Group code so that what changes together lives together, hide decisions behind small public APIs, choose between packaging by feature and by layer, and keep dependencies pointing one way without cycles.",
      lessons: [
        {
          id: "cohesion-coupling-information-hiding",
          title: "Cohesion, coupling and information hiding",
          objectives: [
            "Judge the cohesion of a module by asking what makes it change",
            "Identify harmful coupling, such as reaching into another module's data",
            "Design a small public API that hides a module's internal decisions",
          ],
          body: `A tool-library app stores members in a module called \`members\`. To save time, the module exports its internal array, and other modules use it directly:

\`\`\`javascript
const members = { list: [{ id: "m1", name: "Ana", banned: false }] };

// in loans.js
function canBorrow(memberId) {
  const m = members.list.find((x) => x.id === memberId);
  return m !== undefined && m.banned === false;
}

// in reports.js
function bannedCount() {
  return members.list.filter((x) => x.banned).length;
}

console.log(canBorrow("m1"), bannedCount());
// Output:
// true 0
\`\`\`

It works. Then the team needs members to be suspended for a date range instead of banned forever. The field \`banned\` becomes \`suspendedUntilDay\`, and every module that read \`members.list\` breaks. The change was small; its blast radius was the whole codebase. The problem is not the new requirement. It is that \`members\` let everyone see a decision (how suspension is stored) that only it should have known.

## Cohesion: things that change together, together

**Cohesion** describes how closely the contents of a module belong together. The practical test is: *what reasons would make this module change?* A cohesive module has one main reason. A module called \`utils\` that holds date formatting, password hashing and a CSV parser has three unrelated reasons to change, and every developer touching any of them has to wade through the others.

Low cohesion has a mirror image: one concept scattered across many modules. If changing the late-fee policy means editing \`loans\`, \`reports\`, \`emails\` and \`ui\`, the fee concept has no home. Gather it.

## Coupling: how much a change spreads

**Coupling** describes how much one module depends on the details of another. Some coupling is unavoidable, since modules must talk. What matters is *what* they depend on:

| Kind | Example | Change cost |
|---|---|---|
| Through a small, stable function | \`members.isActive(id)\` | Low: internals can change freely |
| Through shared data structures | reading \`members.list[i].banned\` | High: any field change breaks readers |
| Through shared mutable state | two modules writing one global | Highest: order of calls matters |

The aim is not zero coupling. It is coupling to things that rarely change.

## Information hiding

David Parnas argued in a 1972 paper that modules should be split around **design decisions likely to change**, with each module hiding one such decision behind an interface. How members are stored, how fees are calculated and which database you use are all decisions likely to change. Hide each one.

\`\`\`javascript
function createMembers() {
  const byId = new Map();
  return {
    add(id, name) {
      byId.set(id, { id, name, suspendedUntilDay: -1 });
    },
    suspend(id, untilDay) {
      byId.get(id).suspendedUntilDay = untilDay;
    },
    isActive(id, todayDay) {
      const m = byId.get(id);
      return m !== undefined && m.suspendedUntilDay < todayDay;
    },
    count() {
      return byId.size;
    },
  };
}

const members = createMembers();
members.add("m1", "Ana");
members.suspend("m1", 20);
console.log(members.isActive("m1", 10), members.isActive("m1", 21), members.count());
// Output:
// false true 1
\`\`\`

The day passed to \`suspend\` is the last suspended day, so Ana is active again from day 21. The storage (a \`Map\`) and the representation of suspension are now private. Callers ask questions in domain terms, so the next change to suspension rules touches one module.

## Designing the public API

- **Small and deep.** John Ousterhout describes good modules as *deep*: a simple interface over substantial functionality. Four functions that do real work beat twenty thin getters and setters.
- **In the caller's language.** \`isActive(id, day)\` rather than \`getSuspendedUntilDay(id)\`. Let the module answer the question instead of handing out raw data for others to interpret.
- **Return copies or read-only views** when you must return data, so callers cannot mutate your internals.
- **Make the private part obviously private.** Only export what is public. In a folder-based module, expose one entry file and treat the rest as internal.

## When not to hide

Plain data that *is* the contract, such as a message format sent between services or a value object like \`{ amount, currency }\`, does not need wrapping in methods. Hiding is for decisions that may change, not for every field. And a three-function script does not need a module boundary at all.

## Common mistakes

- Exporting "just for tests". Test through the public API instead, or reconsider the boundary.
- Generic getters for every field, which recreate the coupling of exposing the data.
- Splitting by technical type (\`helpers\`, \`constants\`, \`types\`) instead of by concept, which lowers cohesion.`,
          keyTerms: [
            { term: "Cohesion", definition: "How closely the parts of a module belong together; ideally they change for the same reason." },
            { term: "Coupling", definition: "How much one module depends on details of another, and so must change with it." },
            { term: "Information hiding", definition: "Keeping a design decision private to one module behind an interface, so it can change without affecting callers." },
          ],
          exercise: {
            type: "classify",
            title: "Public API or internal detail?",
            prompt: "You are designing the `holds` module of a tool library (members can place a hold on a tool that is out on loan). Sort each item into what the module should expose and what it should keep private.",
            categories: ["Public API", "Keep internal"],
            items: [
              { text: "`placeHold(memberId, toolId, todayDay)` returning a result", category: "Public API" },
              { text: "The array that stores holds in queue order", category: "Keep internal" },
              { text: "`nextInLine(toolId)` returning a member id or null", category: "Public API" },
              { text: "The rule that holds expire after 7 days", category: "Keep internal" },
              { text: "`cancelHold(memberId, toolId)`", category: "Public API" },
              { text: "A helper that compacts expired holds from the queue", category: "Keep internal" },
            ],
            explain: "Callers need to place, cancel and query holds in domain terms. How holds are stored, when they expire and how the queue is cleaned up are decisions that may change, so they stay hidden behind those functions.",
          },
          check: [
            {
              type: "single",
              prompt: "Which module is the least cohesive?",
              options: [
                "`fees`, with `lateFee`, `damageFee` and `waiveFee`",
                "`helpers`, with `formatDate`, `hashPassword` and `parseCsv`",
                "`holds`, with `placeHold`, `cancelHold`, `nextInLine` and `expire`",
                "`members`, with `add`, `suspend` and `isActive`",
              ],
              answer: 1,
              feedback: [
                "All three functions change when fee policy changes; that is one reason to change.",
                "Correct. Dates, security and file parsing change for unrelated reasons, so the module has three.",
                "These all express one concept, the hold queue.",
                "These all express member status, one concept.",
              ],
              explain: "A cohesive module has one main reason to change. A grab-bag of unrelated helpers has many.",
            },
            {
              type: "scenario",
              prompt: "Which change most reduces future breakage?",
              scenario: "Five modules read `inventory.items[i].qty` directly to decide whether a pantry item needs restocking. The team wants to track quantities per storage location (fridge, cupboard) instead of one number.",
              options: [
                "Keep `qty` as a total and add `qtyByLocation` alongside it",
                "Update all five modules to sum the new per-location numbers",
                "Add `inventory.needsRestock(itemId)` and make the five modules call it",
                "Write a comment warning people not to read `items` directly",
              ],
              answer: 2,
              feedback: [
                "Two fields that must stay in sync add a new way to be wrong, and readers still depend on the data shape.",
                "This fixes today's change by spreading the new representation to five more places.",
                "Correct. The module answers the question itself, so the storage decision becomes private.",
                "A comment does not stop the coupling; the API should.",
              ],
              explain: "Move the question into the module that owns the data. Callers then depend on a stable function rather than a changing structure.",
            },
          ],
          takeaways: [
            "A cohesive module has one main reason to change; a concept spread over many modules needs a home.",
            "Couple to small, stable functions, not to shared data structures or shared mutable state.",
            "Hide each design decision likely to change behind a small, deep API in the caller's language.",
          ],
        },
        {
          id: "package-by-feature",
          title: "Package by feature or by layer",
          objectives: [
            "Compare packaging by technical layer with packaging by feature",
            "Predict how each layout affects the cost of a typical change",
            "Combine the two in a modular monolith with explicit public entry points",
          ],
          body: `Open a new codebase and look at the top-level folders. They are the first thing every newcomer sees, and they quietly decide how many places a typical change touches.

Here is the same volunteer scheduling app organised two ways:

\`\`\`text
 by layer                     by feature
 src/                         src/
   controllers/                 shifts/
     shifts.js                    index.js     (public API)
     volunteers.js                schedule.js
     reminders.js                 store.js
   services/                      http.js
     shifts.js                  volunteers/
     volunteers.js                index.js
     reminders.js                 ...
   repositories/                reminders/
     shifts.js                    index.js
     volunteers.js                ...
\`\`\`

## Packaging by layer

Grouping by technical role (controllers, services, repositories) is the layout many frameworks generate, and it has real strengths. It is easy to explain, every file of one kind looks alike, and it makes the technical layers visible.

Its weakness shows when you make a typical change. "Volunteers can now swap shifts" touches the shifts controller, the shifts service, the shifts repository and probably the volunteers service. That is four files in three folders for one feature. Worse, because everything in \`services/\` can see everything else in \`services/\`, nothing stops the reminders service from reaching into the shifts repository directly. The layer folders say nothing about which *features* may depend on which.

## Packaging by feature

Grouping by business capability puts everything about shifts in \`shifts/\`. A change to shift swapping now happens mostly in one folder. Each feature folder can have a single **public entry point** (here \`index.js\`), and other features import only that. In real files, \`shifts/index.js\` would contain a line such as \`export { openShifts, book } from "./schedule.js";\`. The object below stands in for that file so the example runs on its own:

\`\`\`javascript
// Stands in for shifts/index.js, the only file other features may import.
const shiftsPublicApi = {
  openShifts: (day) => ["morning", "evening"].map((slot) => day + "-" + slot),
  book: (shiftId, volunteerId) => ({ ok: true, shiftId, volunteerId }),
};

// reminders feature, using only the public API
function reminderTargets(day) {
  return shiftsPublicApi.openShifts(day);
}
console.log(reminderTargets("2026-12-20").join(", "));
// Output:
// 2026-12-20-morning, 2026-12-20-evening
\`\`\`

Feature folders give you **cohesion at the folder level**: things that change together live together. They also make boundaries enforceable. A tool can check that no file outside \`shifts/\` imports anything but \`shifts/index.js\`; Module 6 shows how.

## The combination most teams end up with

The two ideas are not exclusive. A common, pragmatic structure is feature folders on the outside and, *inside* larger features, a split by responsibility:

\`\`\`text
 src/
   shifts/
     index.js          public API for other features
     domain/           rules: overlaps, capacity
     app/              use cases: bookShift, swapShift
     adapters/         storage, HTTP handlers
   volunteers/
     index.js
     ...
\`\`\`

This is often called a **modular monolith**: one deployable application whose internals are divided into modules with explicit boundaries. It keeps the simplicity of one codebase and one deployment while preventing the "everything can call everything" tangle. Whether and when to split such a system into separately deployed services is a system-design decision covered in [Software Architecture and System Design](#/course/software-architecture-system-design).

## Choosing

- **Small apps** (a few thousand lines, one or two people): either layout works. Pick what your framework expects and move on.
- **Growing apps** with several teams or many features: package by feature, with a public entry point per feature. The number of folders touched per change is the measure to watch.
- **Shared technical code** (logging, date helpers) can live in a small \`shared/\` or \`platform/\` folder that features depend on, but never the other way round.

## Naming the features

Feature folders work best when their names come from the domain, the same words users and staff use: \`loans\`, \`holds\`, \`members\`, rather than \`core\`, \`common\` or \`misc\`. A folder name that needs explaining is a sign the boundary is not yet clear. If two features constantly import each other, they may really be one feature, or a concept between them is waiting to be named and given its own folder. The dependency graph between feature folders is worth drawing; the next lesson shows how to check it automatically.

## Common mistakes

- Feature folders with no public entry point, so every file is importable and the boundary exists only in the folder name.
- A \`shared/\` folder that grows into a second application, full of business rules that belong to a feature.
- Reorganising a large codebase in one huge change. Move one feature at a time; techniques for doing that safely are covered in [Refactoring and Legacy Code](#/course/refactoring-legacy-code).
- Choosing a layout by fashion. Count the folders a typical change touches in your codebase, and let that decide.`,
          keyTerms: [
            { term: "Package by layer", definition: "Organising code into folders by technical role, such as controllers, services and repositories." },
            { term: "Package by feature", definition: "Organising code into folders by business capability, so one feature's code lives together." },
            { term: "Modular monolith", definition: "A single deployable application divided internally into modules with explicit, enforced boundaries." },
          ],
          exercise: {
            type: "reflect",
            title: "Count the folders a change touches",
            prompt: "Pick a project you know (your own, an open-source one, or the example above). Choose a recent or realistic feature change and list every folder it touched. Then sketch how the same change would look if the project were packaged the other way (by feature instead of layer, or the reverse). Which layout would you choose for this project, and what would you lose?",
            guidance: "A strong answer:\n\n- names a concrete change and the actual folders it touched;\n- sketches the alternative layout with at least two feature or layer folders;\n- compares the number of places touched and the risk of unwanted dependencies;\n- states one real cost of the chosen layout (for example, less uniformity, or shared code that is harder to place);\n- considers team size and project size rather than declaring one layout always better.",
          },
          check: [
            {
              type: "single",
              prompt: "A team packages by layer. A new requirement touches the controller, service and repository for loans, plus the members service. What does this most suggest?",
              options: [
                "The team should merge all layers into one folder",
                "Layer packaging spreads one feature across several folders",
                "The requirement is badly written and should be split into smaller ones",
                "Repositories should be removed from the design",
              ],
              answer: 1,
              feedback: [
                "Merging everything loses all structure; the aim is to group by what changes together.",
                "Correct. Touching four files in three folders for one feature is the typical cost of packaging by layer.",
                "The requirement is a normal feature; the layout makes it look scattered.",
                "The storage layer still has a job; the question is how folders are grouped.",
              ],
              explain: "The number of places a typical change touches is the practical measure of a layout's cohesion.",
            },
            {
              type: "multi",
              prompt: "In a modular monolith packaged by feature, which practices keep the boundaries real?",
              options: [
                "Each feature has one public entry file; others import only that",
                "Any file may import any other file whenever it saves a little time",
                "Shared technical helpers live in a small folder that features depend on",
                "Feature folders import each other's storage modules directly",
                "An automated check fails the build on imports that bypass entry files",
              ],
              answers: [0, 2, 4],
              feedback: [
                "Correct. A single entry point makes the public API explicit.",
                "This erases the boundary; it becomes a folder name with no meaning.",
                "Correct. Shared code is fine when the dependency points from features to it.",
                "Reaching into another feature's storage couples you to its private decisions.",
                "Correct. Automating the rule keeps it true as the team grows.",
              ],
              explain: "Boundaries in one codebase are only as real as the rules that enforce them: explicit entry points, one-way dependencies, and automated checks.",
            },
          ],
          takeaways: [
            "Folder layout decides how many places a typical change touches.",
            "Packaging by feature keeps what changes together in one place and makes boundaries enforceable.",
            "A modular monolith combines feature modules with explicit public entry points in one deployable app.",
          ],
        },
        {
          id: "dependency-direction-and-cycles",
          title: "Dependency direction and cycles",
          objectives: [
            "Explain why dependency cycles between modules are costly",
            "Detect a cycle in a module graph with a depth-first search",
            "Break a cycle by extracting a module or inverting a dependency",
          ],
          body: `A pantry app has three modules: \`orders\` (shopping orders), \`billing\` and \`customers\`. \`orders\` imports \`billing\`, \`billing\` imports \`customers\` to look up payment details, and one day someone adds a "number of orders" badge to \`customers\`, so it imports \`orders\`.

\`\`\`text
   +--------+       +---------+
   | orders |------>| billing |
   +--------+       +---------+
       ^                 |
       |                 v
       |           +-----------+
       +-----------| customers |
                   +-----------+
\`\`\`

Now the three modules form a **cycle**. In practice they are one module: you cannot test \`customers\` without \`orders\`, you cannot reuse \`billing\` elsewhere without dragging in both, and a change in any of them can ripple round the loop back to itself. In JavaScript, cyclic imports also cause real runtime surprises: depending on the module system, a value imported from a module that has not finished loading can be \`undefined\`, or using it can throw because it is not initialised yet.

## The acyclic dependencies principle

Robert C. Martin's **acyclic dependencies principle** states that the dependency graph between modules (or packages) must have no cycles. A graph without cycles can be ordered: some modules depend on nothing, others only on those, and so on. That ordering is what lets you build, test and understand modules one at a time, from the bottom up.

A second idea goes with it: **depend in the direction of stability**. Modules that many others depend on (high fan-in, from Module 1) are expensive to change, so they should be the ones that change least, typically core domain rules and small shared utilities. Volatile modules, such as UI and integrations, should depend on stable ones, never the reverse.

## Finding cycles automatically

A depth-first search finds a cycle by tracking which modules are on the current path. Reaching a module that is already on the path means you have gone round a loop.

\`\`\`javascript
function findCycle(graph) {
  const state = {};
  const path = [];
  function visit(node) {
    state[node] = "visiting";
    path.push(node);
    for (const next of graph[node] || []) {
      if (state[next] === "visiting") return path.slice(path.indexOf(next)).concat(next);
      if (state[next] === undefined) {
        const found = visit(next);
        if (found) return found;
      }
    }
    state[node] = "done";
    path.pop();
    return null;
  }
  for (const node of Object.keys(graph)) {
    if (state[node] === undefined) {
      const found = visit(node);
      if (found) return found;
    }
  }
  return null;
}

const modules = { orders: ["billing", "catalog"], billing: ["customers"], customers: ["orders"], catalog: [] };
const cycle = findCycle(modules);
console.log(cycle ? cycle.join(" -> ") : "no cycle");
modules.customers = [];
console.log(findCycle(modules) ? "cycle" : "no cycle");
// Output:
// orders -> billing -> customers -> orders
// no cycle
\`\`\`

A module marked \`"done"\` has been fully explored without finding a loop, so it is never searched again; the whole check is linear in the number of modules and imports. Real tools build the graph by parsing import statements; the search is the same.

## Three ways to break a cycle

**1. Move the code that causes it.** The badge is about orders, not customers. Let the UI ask \`orders.countFor(customerId)\` and remove the import from \`customers\`. Often the cycle exists because a function lives in the wrong module.

**2. Extract a new module.** If two modules both need some shared concept, move that concept into a third module that both depend on. The cycle becomes a "V".

**3. Invert the dependency.** If \`customers\` genuinely needs information from \`orders\` at runtime, define what it needs as a function parameter or an interface that \`customers\` owns, and let a higher-level module pass in an implementation. The source-code arrow from \`customers\` to \`orders\` disappears, even though \`customers\` still calls order code at runtime. This is the **dependency inversion principle** from [Object-Oriented Design Patterns](#/course/object-oriented-design-patterns), applied between modules instead of classes, and it is the engine of the next module.

\`\`\`javascript
function createCustomers(countOrdersFor) {
  return {
    badge(customerId) {
      return countOrdersFor(customerId) + " orders";
    },
  };
}
const orderLog = [{ customerId: "c1" }, { customerId: "c1" }];
const customers = createCustomers((id) => orderLog.filter((o) => o.customerId === id).length);
console.log(customers.badge("c1"));
// Output:
// 2 orders
\`\`\`

\`customers\` no longer imports \`orders\`; it declares what it needs, and the composition code at the top of the app wires them together.

## Common mistakes

- Tolerating "just one" cycle. Cycles attract more cycles, because once two modules are fused, more code drifts between them.
- Breaking a cycle by merging the modules. Sometimes right, but often it just hides a missing boundary.
- Checking only by eye. Add a cycle check to CI so new cycles fail the build on the day they appear.
- Fixing a cycle by hiding the import inside a function so the tool cannot see it. The modules are still fused; only the evidence is gone.`,
          keyTerms: [
            { term: "Dependency cycle", definition: "A loop in the module graph, such as A imports B, B imports C and C imports A." },
            { term: "Acyclic dependencies principle", definition: "The module dependency graph must contain no cycles." },
            { term: "Stable dependencies", definition: "The guideline that modules should depend on modules that change less often than they do." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build order for an acyclic graph",
            prompt: "Write `buildOrder(graph)`. `graph` maps each module to the modules it imports. Return an array of all module names in which **every module appears after all the modules it imports**, so they could be built or tested from the bottom up. If the graph contains a cycle, `throw new Error(\"cycle\")`.\n\nAny valid order is accepted.",
            starter: "function buildOrder(graph) {\n  return Object.keys(graph);\n}",
            solution: "function buildOrder(graph) {\n  const state = {};\n  const order = [];\n  function visit(node) {\n    if (state[node] === \"done\") return;\n    if (state[node] === \"visiting\") throw new Error(\"cycle\");\n    state[node] = \"visiting\";\n    for (const dep of graph[node] || []) visit(dep);\n    state[node] = \"done\";\n    order.push(node);\n  }\n  Object.keys(graph).forEach(visit);\n  return order;\n}",
            tests: [
              { name: "dependencies come first", check: "(() => { const g = { app: ['ui', 'core'], ui: ['core'], core: [] }; const o = buildOrder(g); return o.length === 3 && Object.keys(g).every((m) => g[m].every((d) => o.indexOf(d) < o.indexOf(m))); })()" },
              { name: "handles a longer chain", check: "(() => { const g = { a: ['b'], b: ['c'], c: ['d'], d: [] }; return buildOrder(g).join('') === 'dcba'; })()" },
              { name: "throws on a cycle", check: "(() => { try { buildOrder({ x: ['y'], y: ['x'] }); return false; } catch (e) { return e.message === 'cycle'; } })()" },
            ],
            hints: ["Use the same visiting/done states as `findCycle`.", "Push a module onto the result only after all its imports have been visited."],
          },
          check: [
            {
              type: "single",
              prompt: "`reports` imports `loans`, and `loans` imports `reports` to call one formatting helper. What is usually the best first fix?",
              options: [
                "Merge `reports` and `loans` into one module",
                "Move the helper to where it belongs or to a shared module",
                "Convert both modules to classes",
                "Load one of them lazily at runtime with a dynamic `import()`",
              ],
              answer: 1,
              feedback: [
                "Merging hides the problem and loses a useful boundary.",
                "Correct. The cycle exists because one helper lives in the wrong place; moving it removes the back edge.",
                "Classes do not change the direction of imports.",
                "Lazy loading works around the runtime symptom but keeps the modules fused at the design level.",
              ],
              explain: "Many cycles are caused by a misplaced function. Moving it, or extracting a shared module, restores a one-way graph.",
            },
            {
              type: "single",
              prompt: "In a dependency-inverted design, `customers` defines a `countOrdersFor(id)` parameter and the app's start-up code passes in a function from `orders`. Which way does the source-code dependency point?",
              options: [
                "From `customers` to `orders`, because `customers` calls order code",
                "From the start-up code to both modules, with no import between the two",
                "Both ways at once, exactly as it did before the inversion",
                "Nowhere: functions passed as arguments are not dependencies",
              ],
              answer: 1,
              feedback: [
                "`customers` never imports `orders`; it only declares what it needs.",
                "Correct. The composition code knows both; the two modules no longer import each other.",
                "The point of the inversion is to remove the cycle in source code.",
                "There is still a runtime call, and the start-up code still imports both; the source graph just has no cycle.",
              ],
              explain: "Dependency inversion separates the direction of calls from the direction of source-code dependencies. Composition code at the top wires the pieces together.",
            },
          ],
          takeaways: [
            "Modules in a cycle behave as one module: they cannot be tested, reused or understood separately.",
            "Depth-first search with visiting/done states finds cycles in linear time; run it in CI.",
            "Break cycles by moving misplaced code, extracting a shared module, or inverting a dependency.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "According to Parnas's information-hiding idea, which boundary is best for a module?",
            options: [
              "One module per database table",
              "One module per design decision likely to change, behind a stable interface",
              "One module per developer on the team",
              "One module per programming-language feature used",
            ],
            answer: 1,
            feedback: [
              "Tables are one storage decision; splitting by them exposes that decision to everyone.",
              "Correct. Hiding a volatile decision behind an interface limits the blast radius when it changes.",
              "Ownership matters, but people move; boundaries should follow design decisions.",
              "Language features are not design decisions about the problem.",
            ],
            explain: "Parnas's criterion is to decompose around decisions likely to change, so each change is contained in one module.",
          },
          {
            type: "code",
            prompt: "Complete the check so `isActive` hides how suspension is stored. `suspendedUntilDay` is the last day of the suspension: a member suspended until day 5 is still suspended on day 5 and active again from day 6.",
            language: "javascript",
            code: "function createMembers() {\n  const byId = new Map([[\"m1\", { suspendedUntilDay: 5 }]]);\n  return {\n    isActive(id, today) {\n      const m = byId.get(id);\n      return m !== undefined && m.suspendedUntilDay ____ today;\n    },\n  };\n}\nconsole.log(createMembers().isActive(\"m1\", 6));",
            accept: ["<"],
            explain: "Day 5 is still a suspended day, so the last suspended day must be strictly less than today. Callers only ask `isActive`; they never see the stored day.",
          },
          {
            type: "scenario",
            prompt: "What does the cycle detector report, and what is the fix with the smallest change?",
            scenario: "Module graph: `ui -> schedule`, `schedule -> volunteers`, `volunteers -> notifications`, `notifications -> schedule`. The notifications module imports `schedule` only to format a shift time as text.",
            options: [
              "A cycle `ui -> schedule -> ui`; remove the UI",
              "A cycle `schedule -> volunteers -> notifications -> schedule`; move time formatting out of `schedule`",
              "No cycle: each module has exactly one import",
              "A cycle through all four modules; merge them into one",
            ],
            answer: 1,
            feedback: [
              "Nothing imports `ui`, so it cannot be part of a cycle.",
              "Correct. The back edge exists only for a formatting helper, which belongs in a small shared module or in notifications.",
              "One import each can still form a loop, and here it does.",
              "`ui` is not on the loop, and merging hides the boundary rather than fixing it.",
            ],
            explain: "Follow the arrows: schedule, volunteers, notifications and back to schedule. The cheapest fix is to move the misplaced helper.",
          },
          {
            type: "multi",
            prompt: "Which are signs of low cohesion?",
            options: [
              "A `utils` module that is changed by every feature team",
              "One concept, late fees, coded in four different modules",
              "A `fees` module whose functions all change when fee policy changes",
              "A module that is imported by many others",
              "A module whose name needs \"and\" to describe it",
            ],
            answers: [0, 1, 4],
            feedback: [
              "Correct. Many unrelated reasons to change are the mark of a grab-bag module.",
              "Correct. A scattered concept is low cohesion seen from the other side.",
              "This is high cohesion: one concept, one reason to change.",
              "High fan-in is about coupling and stability, not about cohesion.",
              "Correct. Needing \"and\" usually means two responsibilities share a module.",
            ],
            explain: "Cohesion is about reasons to change. Grab-bags, scattered concepts and \"and\" names all signal it is low.",
          },
          {
            type: "order",
            prompt: "Order these modules from the one that should change least to the one that may change most, following \"depend in the direction of stability\".",
            items: [
              "Core loan rules (due dates, fee policy)",
              "Use cases such as `borrowTool`",
              "HTTP handler that calls `borrowTool`",
              "Front-desk web page that sends requests to that handler",
            ],
            explain: "The web page depends on the handler's API, the handler depends on use cases, and use cases depend on core rules. The most depended-on code should be the most stable.",
          },
          {
            type: "single",
            prompt: "Which folder layout most reduces the number of folders a typical feature change touches in a growing app?",
            options: [
              "Controllers, services and repositories at the top level",
              "One folder per feature with a public entry file",
              "A single folder with every file in it",
              "One folder per file type: `.js`, `.json`, `.css`",
            ],
            answer: 1,
            feedback: [
              "Layer folders spread one feature across several folders.",
              "Correct. Code that changes together lives together, and the entry file states the public API.",
              "A flat folder has no boundaries at all and scales poorly.",
              "File types say nothing about what changes together.",
            ],
            explain: "Packaging by feature groups code by business capability, so a typical change touches one place.",
          },
        ],
      },
    },
    {
      id: "clean-architecture",
      title: "Clean Architecture",
      summary: "The dependency rule and its four rings, ports and adapters with interchangeable implementations, and an honest look at when this structure is worth its cost.",
      lessons: [
        {
          id: "the-dependency-rule",
          title: "The dependency rule",
          objectives: [
            "Describe the four rings of Clean Architecture and what belongs in each",
            "Apply the dependency rule: source-code dependencies point only inwards",
            "Trace one request through entities, use cases and adapters",
          ],
          body: `A tool library started as a small web app. The route handler for "borrow a tool" queried the database, checked the loan rules, wrote the loan and built the HTML, all in one function. Two years later the library wants a self-service kiosk with a different interface, and the database must move to a hosted service. Both changes require rewriting the loan rules, because the rules were written *inside* the web and database code. The most valuable part of the system, its policy, was the hardest part to move.

Clean Architecture is a response to exactly this. Robert C. Martin described it in a 2012 blog post and expanded it in his 2017 book *Clean Architecture*, drawing together earlier ideas such as hexagonal architecture (next lesson). Its central claim: **the business rules should not depend on the delivery mechanism or the database; those should depend on the rules.**

## Four rings

\`\`\`text
 +----------------------------------------------------------+
 | Frameworks and drivers: web server, database, UI         |
 |  +----------------------------------------------------+  |
 |  | Interface adapters: HTTP handlers, repositories    |  |
 |  |  +----------------------------------------------+  |  |
 |  |  | Use cases: borrowTool, returnTool            |  |  |
 |  |  |  +----------------------------------------+  |  |  |
 |  |  |  | Entities: Loan, fee policy             |  |  |  |
 |  |  |  +----------------------------------------+  |  |  |
 |  |  +----------------------------------------------+  |  |
 |  +----------------------------------------------------+  |
 +----------------------------------------------------------+
        source-code dependencies point inwards only
\`\`\`

- **Entities** hold the most general business rules: a loan lasts 1 to 14 days, fees are capped. They would be true even if there were no software.
- **Use cases** hold application-specific rules: what happens, step by step, when a member borrows a tool. They orchestrate entities and declare what they need from the outside.
- **Interface adapters** convert between the shape the use cases want and the shape the outside world uses: an HTTP handler turns a request into a use-case input; a repository turns a loan into database rows.
- **Frameworks and drivers** are the outermost details: the web framework, the database driver, the UI toolkit.

## The dependency rule

The rule that makes this work is simple: **source-code dependencies may only point inwards.** Nothing in an inner ring may name anything in an outer ring: no imports, no class names, no framework types, no SQL. Use cases do not know HTTP exists. Entities do not know use cases exist.

But use cases must save loans, which needs a database in an outer ring. The answer is **dependency inversion**: the use case declares the capability it needs (for example, a \`loans\` object with \`findOpenByTool\` and \`save\`), and an outer-ring adapter provides it. Calls flow outwards at runtime; source-code dependencies still point inwards.

## One request, end to end

\`\`\`javascript
// Entities: pure rules, no knowledge of anything outside
function createLoan(toolId, memberId, startDay, loanDays) {
  if (loanDays < 1 || loanDays > 14) throw new Error("loan length must be 1-14 days");
  return { toolId, memberId, dueDay: startDay + loanDays, returned: false };
}

// Use case: orchestrates entities; receives what it needs
function makeBorrowTool({ loans, clock }) {
  return function borrowTool({ toolId, memberId }) {
    if (loans.findOpenByTool(toolId)) return { ok: false, error: "tool already on loan" };
    const loan = createLoan(toolId, memberId, clock.today(), 7);
    loans.save(loan);
    return { ok: true, dueDay: loan.dueDay };
  };
}

// Interface adapters: storage and HTTP shapes
function createInMemoryLoans() {
  const rows = [];
  return {
    findOpenByTool: (toolId) => {
      const row = rows.find((l) => l.toolId === toolId && !l.returned);
      return row ? { ...row } : null; // a copy, so callers cannot change stored data
    },
    save: (loan) => { // replaces the tool's open loan, or adds a new one
      const i = rows.findIndex((l) => l.toolId === loan.toolId && !l.returned);
      if (i === -1) rows.push({ ...loan });
      else rows[i] = { ...loan };
    },
  };
}
function borrowHandler(borrowTool) {
  return function (request) {
    const { memberId } = request.body;
    if (typeof memberId !== "string" || memberId.trim() === "") { // check outside data at the edge
      return { status: 400, body: { error: "memberId is required" } };
    }
    const result = borrowTool({ toolId: request.params.toolId, memberId });
    return result.ok
      ? { status: 201, body: { dueDay: result.dueDay } }
      : { status: 409, body: { error: result.error } };
  };
}

// Composition root: the one place that knows every concrete piece
const borrowTool = makeBorrowTool({ loans: createInMemoryLoans(), clock: { today: () => 100 } });
const handle = borrowHandler(borrowTool);
console.log(JSON.stringify(handle({ params: { toolId: "drill" }, body: { memberId: "m1" } })));
console.log(JSON.stringify(handle({ params: { toolId: "drill" }, body: { memberId: "m2" } })));
// Output:
// {"status":201,"body":{"dueDay":107}}
// {"status":409,"body":{"error":"tool already on loan"}}
\`\`\`

Read the arrows. \`borrowHandler\` knows the use case. The use case knows \`createLoan\`. Nothing inner knows the handler, the storage or the clock's source. The **composition root**, the start-up code at the bottom, is the only place that names concrete adapters. Swapping the storage or adding a kiosk touches only the outer rings and that one wiring point.

Notice also what crosses the boundaries: plain objects (\`{ toolId, memberId }\`, \`{ ok, dueDay }\`), not request objects or database rows. Passing framework types inwards would quietly break the rule.

## What the rule buys, and what it costs

You gain the ability to test the use cases with no web server and no database, to defer or change those decisions, and to read the business rules in one place. You pay with more files, more indirection, and data mapping at every boundary. The last lesson in this module weighs that cost honestly.

## Common mistakes

- Importing a framework's request type or an ORM model into a use case "just for the types".
- Putting business rules in the HTTP handler because it was the first place that had the data.
- Believing the rule requires exactly four rings. The number of rings is not the point; the direction of dependencies is.`,
          keyTerms: [
            { term: "Dependency rule", definition: "Source-code dependencies may only point inwards, towards higher-level policy." },
            { term: "Use case", definition: "Application-specific business logic for one user goal, such as borrowing a tool." },
            { term: "Composition root", definition: "The single place, usually start-up code, where concrete adapters are created and wired to the core." },
          ],
          exercise: {
            type: "classify",
            title: "Which ring?",
            prompt: "Sort each piece of a volunteer shift scheduler into the ring of Clean Architecture where it belongs.",
            categories: ["Entities", "Use cases", "Interface adapters", "Frameworks and drivers"],
            items: [
              { text: "Rule: a shift cannot have more volunteers than its capacity", category: "Entities" },
              { text: "Rule: two shifts overlap if each starts before the other ends", category: "Entities" },
              { text: "`bookShift`: load shift, check rules, save, notify volunteer", category: "Use cases" },
              { text: "`swapShifts`: move two volunteers between shifts if both agree", category: "Use cases" },
              { text: "Handler turning `POST /shifts/:id/bookings` into a `bookShift` call", category: "Interface adapters" },
              { text: "Repository that maps shifts to and from database rows", category: "Interface adapters" },
              { text: "The web server library and the database client library", category: "Frameworks and drivers" },
              { text: "The mobile UI toolkit", category: "Frameworks and drivers" },
            ],
            explain: "Entities are rules that would hold without software. Use cases orchestrate one user goal. Adapters translate between the core's shapes and external shapes. Frameworks and drivers are third-party details at the edge.",
          },
          check: [
            {
              type: "single",
              prompt: "A use case file contains `import { Request } from \"web-framework\"` so it can read `req.body`. What is wrong?",
              options: [
                "Nothing, provided the import is only used for types",
                "The use case now depends on an outer-ring framework, breaking the dependency rule",
                "Use cases should import the database client instead",
                "It should import `Response` as well",
              ],
              answer: 1,
              feedback: [
                "Even type-only imports tie the use case to the framework's shapes and versions.",
                "Correct. The handler should convert the request into a plain input object before calling the use case.",
                "That would break the rule in a different direction; use cases should depend on neither.",
                "More framework imports make the violation worse.",
              ],
              explain: "Inner rings must not name anything in outer rings. Adapters translate framework types into plain inputs.",
            },
            {
              type: "fill",
              prompt: "The single place in an application where concrete adapters are created and wired to the use cases is called the composition ____.",
              accept: ["root", "roots"],
              explain: "The composition root is the only code that knows every concrete class or factory; everything else depends on abstractions.",
            },
          ],
          takeaways: [
            "Business rules should not depend on delivery or storage; those details depend on the rules.",
            "Source-code dependencies point only inwards; dependency inversion lets calls flow outwards anyway.",
            "Only plain data crosses boundaries, and only the composition root names concrete adapters.",
          ],
        },
        {
          id: "ports-and-adapters",
          title: "Ports and adapters in practice",
          objectives: [
            "Define a port from the core's point of view",
            "Implement two adapters for the same port and swap them without touching the core",
            "Distinguish driving (primary) and driven (secondary) ports",
          ],
          body: `Alistair Cockburn described the **hexagonal architecture**, also called **ports and adapters**, in the mid-2000s. The idea is that an application core should be usable in the same way by a user, a test, a batch script or another program, and should reach the outside world only through interfaces it defines itself. The hexagon shape is just a drawing convention meaning "many sides, none special".

\`\`\`text
   driving side                        driven side
 (calls the core)                (the core calls out)

 +--------------+                    +-----------------+
 | HTTP handler |---+            +-->| in-memory repo  |
 +--------------+   |  +------+  |   +-----------------+
                    +->| core |--+
 +--------------+   |  +------+  |   +-----------------+
 | test / CLI   |---+  ports     +-->| JSON store repo |
 +--------------+                    +-----------------+

 all adapters depend on the core's ports, never the reverse
\`\`\`

- A **port** is an interface owned by the core, written in the core's language. "Something that can save and find shifts" is a port; "a PostgreSQL table" is not.
- An **adapter** implements a port for a particular technology.
- **Driving (primary) ports** are how the outside calls in: the use-case functions themselves. HTTP handlers, CLI commands and tests are driving adapters.
- **Driven (secondary) ports** are what the core needs from outside: storage, a clock, a notifier. Repositories and email senders are driven adapters.

## A worked example: two adapters, one port

A volunteer scheduler needs to store shifts. From the core's point of view, the port is small:

\`\`\`javascript
/**
 * Port: ShiftRepository (owned by the core)
 *   save(shift): stores a copy; replaces any shift with the same id
 *   findById(id): a copy of the shift, or null
 *   listByDay(day): copies of all shifts on that day
 */

function createInMemoryShifts() {
  const byId = new Map();
  return {
    save: (shift) => { byId.set(shift.id, { ...shift, volunteers: [...shift.volunteers] }); },
    findById: (id) => (byId.has(id) ? { ...byId.get(id), volunteers: [...byId.get(id).volunteers] } : null),
    listByDay: (day) => [...byId.values()].filter((s) => s.day === day).map((s) => ({ ...s, volunteers: [...s.volunteers] })),
  };
}

// Adapter for any string key-value store (browser localStorage has this shape)
function createKeyValueShifts(store) {
  const load = () => JSON.parse(store.getItem("shifts") || "{}");
  return {
    save: (shift) => {
      const all = load();
      all[shift.id] = shift;
      store.setItem("shifts", JSON.stringify(all));
    },
    findById: (id) => load()[id] || null,
    listByDay: (day) => Object.values(load()).filter((s) => s.day === day),
  };
}

// Use case: depends only on the port
function makeBookShift({ shifts }) {
  return function bookShift(shiftId, volunteerId) {
    const shift = shifts.findById(shiftId);
    if (!shift) return { ok: false, error: "no such shift" };
    if (shift.volunteers.length >= shift.capacity) return { ok: false, error: "full" };
    shifts.save({ ...shift, volunteers: [...shift.volunteers, volunteerId] });
    return { ok: true };
  };
}

// A tiny fake of the key-value store, standing in for localStorage
function createMemoryStringStore() {
  const data = new Map();
  return { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, String(v)) };
}

for (const [name, shifts] of [["memory", createInMemoryShifts()], ["key-value", createKeyValueShifts(createMemoryStringStore())]]) {
  shifts.save({ id: "s1", day: "sat", capacity: 1, volunteers: [] });
  const bookShift = makeBookShift({ shifts });
  const first = bookShift("s1", "v1").ok;
  const second = bookShift("s1", "v2").error;
  console.log(name + ": " + first + ", " + second + ", " + shifts.listByDay("sat").length);
}
// Output:
// memory: true, full, 1
// key-value: true, full, 1
\`\`\`

\`makeBookShift\` is the same code in both runs. Only the composition (the array at the bottom) changes. Adding a third adapter later means writing one new object with three functions, and not touching the use case, as long as the adapter keeps the port's promises. One of those promises is easy to miss: whether calls are synchronous.

## Synchronous or asynchronous ports

The port above is synchronous to keep the example short. That suits memory, \`localStorage\` and Node's built-in SQLite module. Most other Node.js database and network clients return **promises**. An adapter with \`async\` methods breaks \`makeBookShift\`: \`findById\` hands back a promise, which is never \`null\`, and reading \`shift.volunteers.length\` throws.

If a real adapter may be asynchronous, design the port that way from the start. Every method returns a promise, and the use case awaits each call.

Adding \`await\` is not enough, though. It opens a gap between the check and the save. If two people book the last place at the same moment, both calls can load the shift before either saves. Both are told \`ok\`, and the second save overwrites the first. So this port makes one more promise: each shift has a \`version\`, and \`save\` refuses a shift that has changed since it was loaded. The use case then loads it again and rechecks the rule. After three attempts it gives up and asks the caller to try again.

\`\`\`javascript
function createAsyncMemoryShifts() {
  const byId = new Map();
  const copy = (s) => ({ ...s, volunteers: [...s.volunteers] });
  return {
    // true if stored; false if the shift changed since it was loaded
    async save(shift) {
      const stored = byId.get(shift.id);
      if (stored && stored.version !== shift.version) return false;
      byId.set(shift.id, { ...copy(shift), version: shift.version + 1 });
      return true;
    },
    async findById(id) { return byId.has(id) ? copy(byId.get(id)) : null; },
  };
}

function makeBookShift({ shifts }) {
  return async function bookShift(shiftId, volunteerId) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      const shift = await shifts.findById(shiftId);
      if (!shift) return { ok: false, error: "no such shift" };
      if (shift.volunteers.length >= shift.capacity) return { ok: false, error: "full" };
      const saved = await shifts.save({ ...shift, volunteers: [...shift.volunteers, volunteerId] });
      if (saved) return { ok: true };
    }
    return { ok: false, error: "busy, try again" };
  };
}

async function demo() {
  const shifts = createAsyncMemoryShifts();
  await shifts.save({ id: "s1", capacity: 1, version: 0, volunteers: [] });
  const bookShift = makeBookShift({ shifts });
  // both bookings start before either finishes
  const [first, second] = await Promise.all([bookShift("s1", "v1"), bookShift("s1", "v2")]);
  console.log(first.ok, second.error, (await shifts.findById("s1")).volunteers.join());
}
demo();
// Output:
// true full v1
\`\`\`

In a real adapter, the version check and the write must be one operation, such as \`UPDATE ... WHERE id = ? AND version = ?\`, followed by a look at how many rows changed. A separate read and write inside the adapter would only move the gap. The synchronous version has no such gap within one process, but it has one as soon as several processes share the store.

Changing a synchronous port later means editing every use case, fake and test that touches it, so decide before you write them.

## Designing good ports

- **Name ports after the core's need**, not the technology: \`ShiftRepository\`, \`Notifier\`, \`Clock\`, never \`PostgresGateway\`.
- **Keep them narrow.** A port with three methods is easy to implement twice. A port that mirrors a whole database API forces every adapter to implement things the core never uses.
- **Return copies or plain data.** Notice that the in-memory adapter copies on the way in and out. Without that, the use case could mutate stored data without calling \`save\`, and the in-memory adapter would behave differently from the real one, which is precisely the kind of drift that contract tests (Module 5) catch.
- **Do not leak details through the port.** If \`findById\` returns database cursor objects or throws driver-specific errors, the core is coupled to the driver after all.

## SOLID at module scale

The SOLID principles from [Object-Oriented Design Patterns](#/course/object-oriented-design-patterns) reappear here one level up, applied to modules and ports instead of classes:

- **Single responsibility:** each module and each adapter has one reason to change; the key-value adapter changes only when the storage format does.
- **Open/closed:** adding a third adapter extends the system without editing the use case.
- **Liskov substitution:** every adapter must be usable wherever the port is expected; Module 5's contract tests check exactly that.
- **Interface segregation:** ports stay narrow, shaped by what each use case needs.
- **Dependency inversion:** the core owns the ports and the adapters depend on them.

## Keep driving adapters thin

The same discipline applies on the driving side. An HTTP handler, a CLI command or a message consumer should do three things only: translate the incoming shape into a plain input, call one use case, and translate the result back into the outgoing shape (a status code, printed text, an acknowledgement). If a handler starts making decisions, such as checking whether a volunteer is already booked, that decision is no longer shared with the CLI or the tests, and the two delivery paths will drift apart.

A useful test: could you delete the handler and rewrite it in a different framework in an hour, without needing to understand the business? If yes, it is thin enough. If the rewrite would require reading the policy documents, rules have leaked outwards.

The same reasoning explains why the composition root is the only place that mentions both sides. It is not clever code; it is a list of choices, such as "in production use the database adapter, in tests use the in-memory one". Keeping that list in one place is what makes swapping an adapter a one-line change.

## Common mistakes

- Defining the port by copying the database client's methods. The core then depends on the driver's shape.
- One giant \`Repository\` port for every entity. Split by what each use case needs.
- Adapters that contain business rules ("skip saving if the shift is full"). Rules belong in the core, where both adapters share them.`,
          keyTerms: [
            { term: "Port", definition: "An interface owned by the core that describes a capability it offers or needs." },
            { term: "Adapter", definition: "An implementation of a port for one technology, such as an in-memory store or an HTTP handler." },
            { term: "Driving and driven ports", definition: "Driving ports are how the outside calls the core; driven ports are what the core calls out to." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Write a second adapter for the same port",
            prompt: "The core of a pantry tracker uses a `PantryRepository` port:\n\n- `save(item)`: stores a copy of `{ id, name, qty }`, replacing any item with the same id;\n- `findById(id)`: a copy of the item, or `null`;\n- `lowStock(limit)`: copies of all items with `qty` below `limit`.\n\nWrite `createKeyValuePantry(store)`, an adapter that keeps all items as **one JSON string** under the key `\"pantry\"` in `store`, which has `getItem(key)` (returns a string or `null`) and `setItem(key, value)`. A `createStringStore()` helper is provided for the tests.",
            starter: "function createStringStore() {\n  const data = new Map();\n  return { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, String(v)) };\n}\n\nfunction createKeyValuePantry(store) {\n  return {\n    save(item) {},\n    findById(id) { return null; },\n    lowStock(limit) { return []; },\n  };\n}",
            solution: "function createStringStore() {\n  const data = new Map();\n  return { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, String(v)) };\n}\n\nfunction createKeyValuePantry(store) {\n  const load = () => JSON.parse(store.getItem(\"pantry\") || \"{}\");\n  return {\n    save(item) {\n      const all = load();\n      all[item.id] = { id: item.id, name: item.name, qty: item.qty };\n      store.setItem(\"pantry\", JSON.stringify(all));\n    },\n    findById(id) {\n      return load()[id] || null;\n    },\n    lowStock(limit) {\n      return Object.values(load()).filter((i) => i.qty < limit);\n    },\n  };\n}",
            tests: [
              { name: "saves and finds an item", check: "(() => { const p = createKeyValuePantry(createStringStore()); p.save({ id: 'rice', name: 'Rice', qty: 2 }); return p.findById('rice').qty === 2; })()" },
              { name: "returns null for unknown ids", check: "createKeyValuePantry(createStringStore()).findById('nope') === null" },
              { name: "saving again replaces the item", check: "(() => { const p = createKeyValuePantry(createStringStore()); p.save({ id: 'oil', name: 'Oil', qty: 1 }); p.save({ id: 'oil', name: 'Oil', qty: 5 }); return p.findById('oil').qty === 5 && p.lowStock(100).length === 1; })()" },
              { name: "lists low-stock items", check: "(() => { const p = createKeyValuePantry(createStringStore()); p.save({ id: 'a', name: 'A', qty: 1 }); p.save({ id: 'b', name: 'B', qty: 9 }); const low = p.lowStock(3); return low.length === 1 && low[0].id === 'a'; })()" },
              { name: "returned items are copies", check: "(() => { const p = createKeyValuePantry(createStringStore()); p.save({ id: 'a', name: 'A', qty: 1 }); p.findById('a').qty = 99; return p.findById('a').qty === 1; })()" },
              { name: "stores data as one JSON string under 'pantry'", check: "(() => { const s = createStringStore(); createKeyValuePantry(s).save({ id: 'a', name: 'A', qty: 1 }); return typeof s.getItem('pantry') === 'string' && JSON.parse(s.getItem('pantry')).a.qty === 1; })()" },
            ],
            hints: ["Write a `load()` helper that parses the stored string, or `\"{}\"` when nothing is stored yet.", "Parsing JSON on every read gives you fresh copies for free."],
          },
          check: [
            {
              type: "single",
              prompt: "Which is the best name and shape for a driven port that a loan use case uses to store loans?",
              options: [
                "`SqlLoanTable` with `query(sql, params)`",
                "`LoanRepository` with `findOpenByTool(toolId)` and `save(loan)`",
                "`Database` with every method the database client library offers",
                "`HttpLoanClient` with `get(url)`, `post(url, body)` and `put(url)`",
              ],
              answer: 1,
              feedback: [
                "This exposes SQL to the core; the port is shaped by the technology instead of the need.",
                "Correct. It is named for the core's need and has only the operations the use case uses.",
                "A port that mirrors the whole client couples the core to it and is hard to implement twice.",
                "HTTP is a technology detail; the core should not know whether storage is remote.",
              ],
              explain: "Ports are owned by the core: named after its needs, narrow, and free of technology details.",
            },
            {
              type: "multi",
              prompt: "In a tool-library app, which are driving (primary) adapters?",
              options: [
                "An HTTP handler for `POST /loans`",
                "A repository writing loans to a database",
                "A CLI command `library borrow drill m1`",
                "An automated test calling `borrowTool` directly",
                "An adapter that sends reminder emails",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Correct. It calls into the core on behalf of a user.",
                "Storage is called by the core, so this is a driven adapter.",
                "Correct. A command-line interface drives the core.",
                "Correct. Tests are driving adapters: they call the use cases like any user would.",
                "The core calls the email sender, so this is a driven adapter.",
              ],
              explain: "Driving adapters call the core; driven adapters are called by it. Tests drive the core just as a user interface does.",
            },
          ],
          takeaways: [
            "A port is an interface owned by the core and named after its need; adapters implement it per technology.",
            "With a narrow port, a second adapter is a small object, and the use case does not change if the adapter keeps the port's promises.",
            "Decide early whether a port is synchronous or returns promises; most database and network clients need promises, and overlapping calls then need a guard such as a version check.",
            "Driving adapters call the core (HTTP, CLI, tests); driven adapters are called by it (storage, email, clock).",
          ],
        },
        {
          id: "when-clean-architecture-is-overkill",
          title: "When Clean Architecture is overkill",
          objectives: [
            "Estimate the cost of indirection that layers and ports add",
            "Choose a proportionate structure for small, medium and long-lived applications",
            "Evolve a simple design towards ports only where the need appears",
          ],
          body: `A student builds a weekend tool to split grocery bills among four flatmates. Following an architecture tutorial, they create entities, use cases, ports, adapters, a composition root and a dependency-injection container. Six files and 300 lines later, the actual rule, "divide the total by the number of people who ate", is one line buried in the middle. Nobody will ever swap the database, because there is no database: the data lives in one JSON file.

Every pattern in this course has a cost. Clean Architecture's cost is **indirection**: to follow one action you jump through a handler, a use case, a port definition and an adapter. Each jump is small, but they add up, and for a small program the jumps can be most of the code.

## What the structure costs

- **More files and names.** Each port and adapter is something to name, find and keep consistent.
- **Mapping at boundaries.** Converting requests to inputs and records to entities is real code that can have bugs.
- **Speculative flexibility.** A port with exactly one adapter, which will only ever have one adapter, is an abstraction you pay for without using. (A test fake counts as a second adapter, which is often the real justification.)
- **Slower onboarding** for people who have not seen the pattern, who must learn the convention before they can make a change.

## What it buys, and when that matters

- **Testing the rules without infrastructure.** Valuable as soon as the rules are complex enough to need many tests.
- **Changing or deferring technology decisions.** Valuable when the app will live for years, or when the technology is genuinely uncertain.
- **Multiple delivery mechanisms.** Valuable when the same rules are reached through a web app, a mobile app and a batch job.
- **Clear places for code to go.** Valuable when several people work in the codebase at once.

If none of these apply, a simpler structure is the better engineering choice.

## A proportionate ladder

\`\`\`text
 level 0  one file, functions, no layers
          (scripts, prototypes, one-off tools)
    |
 level 1  pure rules in their own functions,
          I/O kept at the top (functional core)
    |
 level 2  feature modules with public entry files
    |
 level 3  ports for the dependencies that are slow,
          external or likely to change
    |
 level 4  full rings: entities, use cases, adapters,
          composition root, enforced in CI
\`\`\`

Most code benefits from level 1, which costs almost nothing: keep the calculation separate from the reading and writing. Climb further only when a concrete need appears: a second developer, a test that is painful because of a database, a second delivery channel.

\`\`\`javascript
// Level 1 is often enough: the rule is pure, I/O stays at the edge.
function splitBill(total, eaters) {
  const cents = Math.round(total * 100); // whole cents avoid floating-point errors
  const share = Math.floor(cents / eaters.length);
  const extra = cents - share * eaters.length; // leftover cents, one each
  return eaters.map((name, i) => ({ name, owes: (share + (i < extra ? 1 : 0)) / 100 }));
}
console.log(JSON.stringify(splitBill(10, ["Ana", "Ben", "Cy"])));
// Output:
// [{"name":"Ana","owes":3.34},{"name":"Ben","owes":3.33},{"name":"Cy","owes":3.33}]
\`\`\`

## Evolving instead of predicting

You do not have to choose the final architecture on day one. Start at level 1 or 2. When a dependency starts to hurt, for example a test needs a real email server, introduce a port **for that dependency only**. The dependency rule tells you which direction the new interface must point; it does not require you to wrap everything at once.

This also keeps abstractions honest. A port extracted from two real uses (the production adapter and a test fake) fits its job. A port designed in advance for imagined future databases usually fits none of them.

## Signs you went too far, and too little

| Too much structure | Too little structure |
|---|---|
| Ports with one adapter and no tests using a fake | Business rules inside HTTP handlers or SQL |
| Use cases that only forward to a repository | Tests need a running database for simple rules |
| Mapping code larger than the logic | One change touches many unrelated files |
| Newcomers cannot find where anything happens | Nobody can say which module owns a rule |

## When not to use it

Skip the full rings for prototypes, scripts, short-lived experiments, and CRUD screens with almost no rules, where the "use case" would just copy fields. Even then, keep level 1: separating pure logic from I/O pays for itself in every program larger than a page.`,
          keyTerms: [
            { term: "Indirection", definition: "Reaching behaviour through intermediate layers or interfaces rather than calling it directly." },
            { term: "Speculative generality", definition: "Abstractions added for imagined future needs that never arrive." },
            { term: "Proportionate design", definition: "Choosing the amount of structure that matches the size, lifetime and team of a codebase." },
          ],
          exercise: {
            type: "match",
            title: "Fit the structure to the situation",
            prompt: "Match each situation with the most proportionate structure.",
            pairs: [
              ["A one-off script to rename 300 photo files", "One file of functions, no layers"],
              ["A small app whose fee rules need dozens of test cases", "Pure rule functions with I/O at the edges"],
              ["A growing app where three teams each own several features", "Feature modules with enforced public entry points"],
              ["An app whose payment provider is likely to change next year", "A port for payments, with adapters per provider"],
              ["A long-lived system reached by web, mobile and batch jobs", "Full rings with a composition root, checked in CI"],
            ],
            explain: "Climb the ladder only as far as a concrete need requires: many rule tests justify a functional core, several teams justify feature boundaries, a volatile dependency justifies a port, and many delivery channels over a long life justify the full structure.",
          },
          check: [
            {
              type: "single",
              prompt: "A codebase has a `UserRepository` port, one database adapter, no in-memory fake, and use cases that only call `repo.save(input)`. What is the most reasonable judgement?",
              options: [
                "Nothing: it is textbook Clean Architecture and needs no changes at all",
                "The port is speculative and buys almost nothing yet",
                "It needs a second port for reading users",
                "The database adapter should move into the use case for speed",
              ],
              answer: 1,
              feedback: [
                "Following the shape is not the goal; the structure should pay for itself.",
                "Correct. With one adapter, no fake and pass-through use cases, the indirection buys almost nothing yet.",
                "Splitting further adds more indirection to a design that already has too much.",
                "Moving the adapter inwards would break the dependency rule; the question is whether the layer is needed at all.",
              ],
              explain: "Ports earn their cost through a second implementation (often a test fake) or rules worth isolating. Without either, simpler is better.",
            },
            {
              type: "scenario",
              prompt: "What is the most proportionate next step?",
              scenario: "A two-person team has a 2,000-line app with rules and I/O mixed together. Tests for the discount rules need a running database and take minutes. Nothing else is causing problems.",
              options: [
                "Rewrite the whole app into full Clean Architecture rings",
                "Extract the discount rules into pure functions and test them",
                "Add ports for every external dependency in one big batch of work",
                "Delete the slow tests",
              ],
              answer: 1,
              feedback: [
                "A full rewrite is far more than the problem requires, with a lot of risk.",
                "Correct. A functional core for the painful rules fixes the actual problem at the lowest cost.",
                "Wrapping everything at once is speculative; only one dependency is hurting.",
                "Deleting tests removes the safety net instead of fixing the design.",
              ],
              explain: "Evolve structure where the pain is. Pure functions for the rules give fast tests without new layers.",
            },
          ],
          takeaways: [
            "Clean Architecture costs indirection, mapping code and onboarding time; it must buy something in return.",
            "Climb a ladder of structure only as concrete needs appear; separating pure logic from I/O is almost always worth it.",
            "Extract ports from real second uses, such as a test fake, rather than imagined future technology.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            prompt: "This use case is meant to follow the dependency rule, but one line ties it to an outer ring. Click it.",
            language: "javascript",
            code: "function makeReturnTool({ loans, clock }) {\n  return function returnTool(toolId) {\n    const loan = loans.findOpenByTool(toolId);\n    if (!loan) return { ok: false, error: \"no open loan\" };\n    const today = new Date().getDate();\n    loans.save({ ...loan, returned: true, returnedDay: today });\n    return { ok: true };\n  };\n}\nconst store = { findOpenByTool: () => ({ toolId: \"saw\" }), save: () => {} };\nconsole.log(makeReturnTool({ loans: store, clock: { today: () => 20 } })(\"saw\").ok);",
            answerLine: 5,
            fix: "const today = clock.today();",
            explain: "The use case receives a `clock` port but reaches for the system date directly. Using the injected clock keeps time an outer-ring detail and makes the use case testable.",
          },
          {
            type: "single",
            prompt: "Which crosses the boundary from an HTTP adapter into a use case correctly?",
            options: [
              "The framework's full request object",
              "A plain object like `{ toolId, memberId }`",
              "The raw JSON string taken from the request body",
              "The database row for the member",
            ],
            answer: 1,
            feedback: [
              "This couples the use case to the framework's types.",
              "Correct. Only plain data crosses boundaries; the adapter does the conversion.",
              "Parsing is the adapter's job; the use case should receive validated values.",
              "Database rows belong to a different adapter; the HTTP adapter should not fetch them for the core.",
            ],
            explain: "Adapters translate external shapes into plain inputs so the core never depends on framework or storage types.",
          },
          {
            type: "multi",
            prompt: "Which statements about ports and adapters are accurate?",
            options: [
              "Ports are interfaces owned by the application core",
              "The core imports each adapter to call it",
              "A test that calls a use case directly is a driving adapter",
              "Each port should mirror the full API of the database client",
              "An in-memory fake can be a second adapter for a storage port",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Correct. The core defines what it needs in its own terms.",
              "The composition root wires adapters in; the core never imports them.",
              "Correct. Tests drive the core through the same entry points as users.",
              "Narrow ports shaped by the core's needs are easier to implement and swap.",
              "Correct. Fakes are often the reason the port is worth having.",
            ],
            explain: "The core owns its ports, adapters depend on them, and the composition root wires them together. Tests and fakes are adapters too.",
          },
          {
            type: "order",
            prompt: "Order the rings of Clean Architecture from innermost to outermost.",
            items: ["Entities", "Use cases", "Interface adapters", "Frameworks and drivers"],
            explain: "Enterprise-wide rules sit at the centre, application rules around them, translation code next, and third-party details at the edge.",
          },
          {
            type: "scenario",
            prompt: "Which design keeps the rules safe when the kiosk is added?",
            scenario: "A tool library's loan rules currently live in the web route handlers. The library is adding a self-service kiosk that must apply exactly the same rules.",
            options: [
              "Copy the route handler code into the kiosk app",
              "Have the kiosk call the web app's HTML pages",
              "Move the rules into shared use cases",
              "Write the kiosk rules separately and compare monthly",
            ],
            answer: 2,
            feedback: [
              "Two copies of the rules will drift apart with the first change.",
              "Scraping HTML couples the kiosk to page layout, the least stable part of the system.",
              "Correct. With the rules in the core, the web handler and the kiosk are two driving adapters for one set of use cases.",
              "Comparing after the fact detects drift but does not prevent it.",
            ],
            explain: "Multiple delivery mechanisms are a strong reason to move rules into use cases that every adapter shares.",
          },
          {
            type: "short",
            prompt: "A colleague says every project should start with full Clean Architecture so it never needs restructuring. Give a balanced response.",
            modelAnswer: "The rings add indirection, mapping code and onboarding cost, which a small or short-lived project may never recover. Start with pure logic separated from I/O and feature modules, and add ports where a concrete need appears, such as a painful dependency in tests, a second delivery channel or a volatile technology. The dependency rule tells you which way to point each new interface, so evolving later is cheap if the core is already pure.",
            keyPoints: [
              "Names a concrete cost of the full structure, such as indirection or mapping code",
              "Recommends a lighter starting point, such as a functional core or feature modules",
              "Ties adding ports to concrete triggers rather than prediction",
              "Notes that a pure core makes later evolution cheap",
            ],
          },
        ],
      },
    },
    {
      id: "designing-for-testability",
      title: "Designing for testability",
      summary: "Put decisions in a pure functional core and effects in a thin shell, use fakes at the boundaries with contract tests to keep them honest, and write tests that survive design changes.",
      lessons: [
        {
          id: "functional-core-imperative-shell",
          title: "Functional core, imperative shell",
          objectives: [
            "Separate decisions (pure functions) from effects (I/O) in a feature",
            "Inject time and other non-deterministic inputs instead of reading them globally",
            "Test the core exhaustively and the shell with a few integration checks",
          ],
          body: `A tool library sends reminder emails: one the day before a loan is due, and one every day it is overdue. The first version was a single function:

\`\`\`javascript
const sentEmails = [];
const db = { openLoans: [{ toolId: "saw", memberId: "m1", dueDay: 11 }] };

function sendReminders() {
  const today = 10; // in production: computed from the system clock
  for (const loan of db.openLoans) {
    if (loan.dueDay - today === 1) sentEmails.push(loan.memberId + ": due tomorrow");
    else if (today > loan.dueDay) sentEmails.push(loan.memberId + ": overdue");
  }
}
sendReminders();
console.log(sentEmails.join("; "));
// Output:
// m1: due tomorrow
\`\`\`

To test "overdue loans get an overdue email", you need a database with a loan in it, a way to control the system clock, and a way to capture emails. Each test needs all three, so the team writes four tests instead of the twenty the rules deserve. The rules are simple; they are just **trapped between effects**.

## The pattern

Gary Bernhardt popularised the phrase **functional core, imperative shell** in talks and screencasts around 2012. Split every feature into two parts:

- The **functional core** makes all the decisions. It is made of pure functions: plain data in, plain data out, no I/O, no clock, no randomness.
- The **imperative shell** does all the effects. It gathers inputs (reads the database, asks the clock), calls the core, and carries out what the core decided (sends the emails, writes the rows). It contains as few decisions as possible.

\`\`\`text
 +----------------------------------------------------+
 | imperative shell                                   |
 |   read loans --+                   +--> send mail  |
 |   read clock --+-> +-------------+-+--> write log  |
 |                    | functional  |                 |
 |                    | core        |                 |
 |                    | data -> data|                 |
 |                    +-------------+                 |
 +----------------------------------------------------+
    many fast unit tests        few integration tests
       on the core                 on the shell
\`\`\`

## The same feature, split

\`\`\`javascript
// Core: every rule, no effects
function planReminders(openLoans, today) {
  return openLoans
    .filter((loan) => loan.dueDay - today === 1 || today > loan.dueDay)
    .map((loan) => ({
      memberId: loan.memberId,
      message: today > loan.dueDay ? "Overdue: " + loan.toolId : "Due tomorrow: " + loan.toolId,
    }));
}

// Shell: gather, decide (by calling the core), act
function runDailyReminders({ loans, clock, mailer }) {
  const plan = planReminders(loans.listOpen(), clock.today());
  plan.forEach((r) => mailer.send(r.memberId, r.message));
  return plan.length;
}

// Core tests need nothing but data
const open = [
  { toolId: "saw", memberId: "m1", dueDay: 11 },
  { toolId: "drill", memberId: "m2", dueDay: 8 },
  { toolId: "ladder", memberId: "m3", dueDay: 15 },
];
console.log(JSON.stringify(planReminders(open, 10)));

// One shell test with simple fakes
const outbox = [];
const count = runDailyReminders({
  loans: { listOpen: () => open },
  clock: { today: () => 10 },
  mailer: { send: (to, text) => outbox.push(to + " <- " + text) },
});
console.log(count, outbox[1]);
// Output:
// [{"memberId":"m1","message":"Due tomorrow: saw"},{"memberId":"m2","message":"Overdue: drill"}]
// 2 m2 <- Overdue: drill
\`\`\`

The core can now be tested for every edge case (due today, due in two days, a year overdue, an empty list) with one line per case. The shell has almost no branches left, so one or two tests that wire it to fakes, plus an occasional test against real infrastructure, are enough.

## Time is an input

The most common hidden input is the clock. Code that reads the current time internally gives a different answer every time it runs, and tests that depend on it fail at midnight or on the last day of the month. Treat time as data: pass \`today\` into the core, and give the shell a \`clock\` object it can be handed. In tests the clock is \`{ today: () => 10 }\`; in production it wraps the real system clock. The same applies to random numbers, generated ids and environment settings.

## How this relates to the dependency rule

The functional core is the same idea as the inner rings from Module 4, seen from the testing side. Entities and much of each use case can be pure. Where a use case must call a port in the middle of its work, you can still keep the *decisions* pure by splitting it: load, decide, save. Not every use case splits perfectly, and that is fine; the goal is to move as many decisions as possible into code that needs no setup to test.

## Spotting rules trapped in the shell

A few signs tell you decisions are stuck between effects:

- a test needs a database, a mail server or a fixed system time just to check a calculation;
- an \`if\` statement sits between a read and a write, deciding something the business cares about;
- the same rule is checked in two shells, such as a web handler and a nightly job.

Each is an invitation to pull the decision into a pure function that both shells call. The function's parameters then list exactly what the rule depends on, which is useful documentation in itself.

## When not to force it

- **Effect-heavy code with few decisions**, such as copying files from one place to another, has little to put in a core. Test it with integration tests.
- **Interleaved decisions and effects**, where each step depends on the result of the previous effect (for example, a multi-step payment flow), can be split, but the result may be harder to read than a well-tested sequential shell. Split the parts that hold real rules.
- **Performance-sensitive loops** sometimes need to mutate in place. Keep that mutation local, as Module 2 showed.`,
          keyTerms: [
            { term: "Functional core", definition: "The part of a feature made of pure functions that hold all the decisions." },
            { term: "Imperative shell", definition: "The thin outer part that gathers inputs, calls the core and performs effects." },
            { term: "Injected clock", definition: "A small object passed into code to supply the current time, so tests can control it." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Extract the decisions into a pure core",
            prompt: "A pantry tracker's `restockShell` reads items, decides what to buy and writes a shopping list. Write the **pure core** `planRestock(items, todayDay)` that it should call.\n\nReturn the names of items that need buying, in the order given, where an item needs buying if `qty` is below `minQty` **or** its `expiresDay` is earlier than `todayDay` (an expired item must be replaced). Do not mutate the input.",
            starter: "function planRestock(items, todayDay) {\n  // decide which item names to buy\n  return items.map((item) => item.name);\n}",
            solution: "function planRestock(items, todayDay) {\n  return items\n    .filter((item) => item.qty < item.minQty || item.expiresDay < todayDay)\n    .map((item) => item.name);\n}",
            tests: [
              { name: "low stock is bought", check: "planRestock([{ name: 'rice', qty: 0, minQty: 1, expiresDay: 99 }], 10).join() === 'rice'" },
              { name: "expired items are bought", check: "planRestock([{ name: 'milk', qty: 2, minQty: 1, expiresDay: 9 }], 10).join() === 'milk'" },
              { name: "items expiring today are kept", check: "planRestock([{ name: 'eggs', qty: 6, minQty: 2, expiresDay: 10 }], 10).length === 0" },
              { name: "keeps input order", check: "planRestock([{ name: 'b', qty: 0, minQty: 1, expiresDay: 99 }, { name: 'ok', qty: 5, minQty: 1, expiresDay: 99 }, { name: 'a', qty: 0, minQty: 1, expiresDay: 99 }], 1).join() === 'b,a'" },
              { name: "same input, same output", check: "(() => { const items = [{ name: 'oil', qty: 0, minQty: 1, expiresDay: 50 }]; return planRestock(items, 5).join() === planRestock(items, 5).join() && items.length === 1; })()" },
              { name: "does not change the input", check: "(() => { const items = [{ name: 'oil', qty: 0, minQty: 1, expiresDay: 50 }, { name: 'milk', qty: 2, minQty: 1, expiresDay: 4 }]; const before = JSON.stringify(items); planRestock(items, 5); return JSON.stringify(items) === before; })()" },
            ],
            hints: ["`filter` then `map` keeps the order and creates new arrays.", "Strictly earlier means `expiresDay < todayDay`, not `<=`."],
          },
          check: [
            {
              type: "single",
              prompt: "Which part of a \"send weekly shift summaries\" feature belongs in the functional core?",
              options: [
                "Fetching volunteers from storage",
                "Deciding which volunteers get a summary and what it says",
                "Sending the email through the mail service",
                "Reading the current week from the system clock",
              ],
              answer: 1,
              feedback: [
                "Reading storage is an effect; it belongs in the shell.",
                "Correct. Decisions about who and what are pure: data in, data out.",
                "Sending is an effect the shell performs after the core decides.",
                "The clock is an input the shell gathers and passes to the core.",
              ],
              explain: "The core makes decisions from data; the shell gathers inputs and performs effects.",
            },
            {
              type: "scenario",
              prompt: "What is the most effective fix?",
              scenario: "A test for \"loans due tomorrow get a reminder\" passes every day except the last day of each month, when it fails. The reminder code computes today's date internally.",
              options: [
                "Skip the test on the last day of the month",
                "Pass the date in as an input",
                "Retry the test automatically when it fails",
                "Change the test to accept any result",
              ],
              answer: 1,
              feedback: [
                "Skipping hides a real date-handling issue the test may be revealing.",
                "Correct. Time becomes an input, so the test is deterministic and can cover month ends on purpose.",
                "Retries make a deterministic failure look flaky and waste time.",
                "A test that accepts anything no longer tests anything.",
              ],
              explain: "Hidden time dependencies make tests nondeterministic. Inject the date or a clock so tests control it.",
            },
          ],
          takeaways: [
            "Put decisions in pure functions and effects in a thin shell that gathers inputs and acts on results.",
            "Treat time, randomness and generated ids as inputs, passed in or supplied by an injected object.",
            "Test the core exhaustively with plain data, and the shell with a few tests using fakes or real infrastructure.",
          ],
        },
        {
          id: "fakes-and-contract-tests",
          title: "Fakes at the boundaries and contract tests",
          objectives: [
            "Distinguish fakes, stubs and mocks, and choose fakes for driven ports",
            "Write a contract test suite that runs against every adapter of a port",
            "Explain how contract tests stop a fake from drifting away from reality",
          ],
          body: `With ports in place, tests for use cases need something to stand in for storage, email and the clock. The vocabulary for these stand-ins comes from Gerard Meszaros's *xUnit Test Patterns*, where **test double** is the general term:

| Double | What it is | Typical use |
|---|---|---|
| Stub | Returns canned answers | "the clock says day 10" |
| Fake | A working, simplified implementation | an in-memory repository |
| Mock | Pre-programmed with expected calls, fails if they do not happen | "\`send\` must be called once with these arguments" |
| Spy | Records calls for later assertions | capturing sent emails in an array |

## Prefer fakes at driven ports

For storage-like ports, a **fake** is usually the best double. Tests can save data, run a use case and then read the result back, checking *what happened* rather than *which calls were made*. The same fake serves hundreds of tests, and it lets you run the whole application core in memory for demos and quick experiments.

Mocks have a place: verifying that an email *was sent* with the right text is a real requirement, and a spy or mock is the natural way to check it. The trouble starts when every collaborator is mocked and tests assert on internal call sequences. Then any refactoring that changes the calls, while keeping the behaviour, breaks the tests. The next lesson looks at that in detail.

## The risk with fakes: drift

A fake is only useful if it behaves like the real adapter. Suppose the in-memory repository returns the stored object itself, while the real adapter returns a copy. A use case that mutates a loaded shift *without saving it* will pass every test against the fake and fail in production. The fake has **drifted** from reality, and the tests are now lying.

## Contract tests

The cure is a **contract test**: one test suite that describes the port's promised behaviour, written as a function that takes a factory and runs against any implementation.

\`\`\`javascript
function shiftRepositoryContract(makeRepo) {
  const results = [];
  function check(name, fn) {
    try {
      results.push((fn() ? "pass " : "FAIL ") + name);
    } catch (e) {
      results.push("FAIL " + name + ": " + e.message);
    }
  }
  const sample = () => ({ id: "s1", day: "sat", capacity: 2, volunteers: [] });
  check("finds what was saved", () => {
    const repo = makeRepo();
    repo.save(sample());
    return repo.findById("s1").capacity === 2;
  });
  check("unknown id gives null", () => makeRepo().findById("nope") === null);
  check("returns copies", () => {
    const repo = makeRepo();
    repo.save(sample());
    repo.findById("s1").volunteers.push("v9");
    return repo.findById("s1").volunteers.length === 0;
  });
  return results;
}

// A careless fake: hands out its stored objects
function createNaiveFake() {
  const byId = {};
  return { save: (s) => { byId[s.id] = s; }, findById: (id) => byId[id] || null };
}

// The real-style adapter: serialises through a string store
function createKeyValueShifts() {
  const data = {};
  return {
    save: (s) => { data[s.id] = JSON.stringify(s); },
    findById: (id) => (id in data ? JSON.parse(data[id]) : null),
  };
}

console.log("naive fake: " + shiftRepositoryContract(createNaiveFake).join(" | "));
console.log("key-value:  " + shiftRepositoryContract(createKeyValueShifts).join(" | "));
// Output:
// naive fake: pass finds what was saved | pass unknown id gives null | FAIL returns copies
// key-value:  pass finds what was saved | pass unknown id gives null | pass returns copies
\`\`\`

The contract caught the drift on the day the fake was written. In a real project you run the same contract in two places: against the fake in the fast unit-test run, and against the real adapter (with a real database in a container or a test account) in a slower integration run. Both must pass. When the real system's behaviour changes, a contract test fails, you update the contract, and the fake must follow.

This contract is synchronous, like the port it describes. If the port returns promises, make \`check\` and each test function \`async\`, and \`await\` every repository call. Otherwise the checks inspect promises instead of data. If \`save\` promises to refuse an outdated version, as in Module 4, test that too: load a shift twice, save both copies, and expect the second save to be refused.

\`\`\`text
               contract tests
          (one suite, one truth)
            /                \\
           v                  v
 +----------------+    +------------------+
 | in-memory fake |    | real adapter     |
 | runs in ms,    |    | runs against the |
 | every commit   |    | real database    |
 +----------------+    +------------------+
           \\                  /
            v                v
      use-case tests can trust the fake
\`\`\`

Contracts also apply to the simplest ports. A clock port promises that \`today()\` returns a whole day number that never goes backwards; an id generator promises unique values. These are short contracts, but writing them down tells the next person what the production adapter must guarantee, and it lets you check that a test fake (such as a clock that always returns 10, or ids from a counter) honours the same promise.

## Practical guidance

- **Write the contract from the core's point of view**, testing what use cases rely on: copies, ordering, behaviour on missing ids, duplicate saves.
- **Keep fakes simple**, but not simpler than the contract. A \`Map\` plus copying is usually enough.
- **Stub only what is trivially simple** (a clock, a fixed configuration). A stub has no behaviour to drift.
- **Do not fake what you do not own** without a contract. If you fake a third-party API, the contract test against the real API (or its official sandbox) is your only early warning of changes.

General test design (structure, naming, coverage, debugging failing tests) is a subject of its own; this lesson is about the design choices that make those tests possible.`,
          keyTerms: [
            { term: "Test double", definition: "Any object that stands in for a real dependency in a test: stub, fake, mock or spy." },
            { term: "Fake", definition: "A working, simplified implementation of a port, such as an in-memory repository." },
            { term: "Contract test", definition: "A shared test suite describing a port's behaviour, run against every implementation of that port." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Make the fake honour the contract",
            prompt: "The contract below describes the `PantryRepository` port. The in-memory fake `createMemoryPantry` drifts from it in two ways. Fix the fake so `pantryContract(createMemoryPantry)` returns an empty array (no failures). `lowStock` must return copies too: the port promises it, but this contract does not check it yet. Do not change the contract.",
            starter: "function pantryContract(makeRepo) {\n  const failures = [];\n  const expect = (name, ok) => { if (!ok) failures.push(name); };\n  const r1 = makeRepo();\n  r1.save({ id: \"rice\", qty: 2 });\n  r1.findById(\"rice\").qty = 50;\n  expect(\"returns copies\", r1.findById(\"rice\").qty === 2);\n  const r2 = makeRepo();\n  expect(\"unknown id gives null\", r2.findById(\"nope\") === null);\n  const r3 = makeRepo();\n  r3.save({ id: \"a\", qty: 1 });\n  r3.save({ id: \"b\", qty: 9 });\n  expect(\"lowStock filters\", r3.lowStock(3).length === 1 && r3.lowStock(3)[0].id === \"a\");\n  return failures;\n}\n\nfunction createMemoryPantry() {\n  const byId = new Map();\n  return {\n    save: (item) => byId.set(item.id, item),\n    findById: (id) => byId.get(id),\n    lowStock: (limit) => [...byId.values()].filter((i) => i.qty < limit),\n  };\n}",
            solution: "function pantryContract(makeRepo) {\n  const failures = [];\n  const expect = (name, ok) => { if (!ok) failures.push(name); };\n  const r1 = makeRepo();\n  r1.save({ id: \"rice\", qty: 2 });\n  r1.findById(\"rice\").qty = 50;\n  expect(\"returns copies\", r1.findById(\"rice\").qty === 2);\n  const r2 = makeRepo();\n  expect(\"unknown id gives null\", r2.findById(\"nope\") === null);\n  const r3 = makeRepo();\n  r3.save({ id: \"a\", qty: 1 });\n  r3.save({ id: \"b\", qty: 9 });\n  expect(\"lowStock filters\", r3.lowStock(3).length === 1 && r3.lowStock(3)[0].id === \"a\");\n  return failures;\n}\n\nfunction createMemoryPantry() {\n  const byId = new Map();\n  return {\n    save: (item) => byId.set(item.id, { ...item }),\n    findById: (id) => (byId.has(id) ? { ...byId.get(id) } : null),\n    lowStock: (limit) => [...byId.values()].filter((i) => i.qty < limit).map((i) => ({ ...i })),\n  };\n}",
            tests: [
              { name: "the fake passes the whole contract", check: "pantryContract(createMemoryPantry).length === 0" },
              { name: "unknown ids give null, not undefined", check: "createMemoryPantry().findById('x') === null" },
              { name: "stored items cannot be changed through a returned copy", check: "(() => { const p = createMemoryPantry(); p.save({ id: 'oil', qty: 1 }); p.lowStock(5)[0].qty = 99; return p.findById('oil').qty === 1; })()" },
              { name: "the contract itself was not weakened", check: "pantryContract(() => ({ save() {}, findById: () => ({}), lowStock: () => [] })).length === 3" },
            ],
            hints: ["`Map.prototype.get` returns `undefined` for missing keys; the contract wants `null`.", "Copy on the way in and on the way out with `{ ...item }`."],
          },
          check: [
            {
              type: "single",
              prompt: "Which double is the best default for a `LoanRepository` port in use-case tests?",
              options: [
                "A mock that expects `save` to be called with exact arguments",
                "A fake in-memory repository checked by contract tests",
                "A stub whose `findOpenByTool` always returns null",
                "The production database adapter pointed at a shared server",
              ],
              answer: 1,
              feedback: [
                "Exact-call expectations couple tests to the use case's internal steps.",
                "Correct. A fake behaves like storage, so tests check outcomes, and the contract keeps it honest.",
                "A fixed stub cannot represent a tool that is already on loan, so many cases go untested.",
                "A shared database makes tests slow and lets them interfere with each other.",
              ],
              explain: "For storage-like ports, a fake verified by a contract test gives fast, outcome-based tests you can trust.",
            },
            {
              type: "multi",
              prompt: "A contract test suite for a `ShiftRepository` port should be run against which implementations?",
              options: [
                "The in-memory fake",
                "The production database adapter in an integration run",
                "Only whichever adapter is newest",
                "Any future adapter, such as a hosted-service adapter",
                "The use case that calls the repository",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct. The fake must prove it behaves like the real thing.",
                "Correct. The real adapter defines the reality the fake must match.",
                "Every implementation must pass, or drift goes unnoticed.",
                "Correct. A new adapter is accepted when it passes the same contract.",
                "Use cases are tested separately; the contract describes the port's implementations.",
              ],
              explain: "One contract, every implementation: that is how fakes stay faithful and new adapters are verified.",
            },
          ],
          takeaways: [
            "Fakes are working, simplified implementations; prefer them for storage-like driven ports.",
            "Fakes drift from reality unless a contract test runs against both the fake and the real adapter.",
            "Use mocks or spies for interactions that are themselves requirements, such as sending an email.",
          ],
        },
        {
          id: "tests-that-survive-change",
          title: "Tests that survive design changes",
          objectives: [
            "Write tests against what a use case promises, not how it works",
            "Recognise tests coupled to implementation details",
            "Choose the right entry point for tests in a layered design",
          ],
          body: `A team refactors the booking use case of their volunteer scheduler. They merge two repository calls into one, rename a private helper and reorder some steps. The behaviour is unchanged: the same inputs give the same results and the same stored data. Forty tests fail.

The tests were not checking behaviour. They were checking the *implementation*: which helper was called, in what order, with which intermediate arguments. Tests like that resist refactoring instead of enabling it. They make the code harder to change, which is the opposite of their purpose.

## Two tests for the same behaviour

\`\`\`javascript
// Version 1 of the use case
function makeBookShift({ shifts }) {
  return function bookShift(shiftId, volunteerId) {
    const shift = shifts.findById(shiftId);
    if (shift.volunteers.length >= shift.capacity) return { ok: false, error: "full" };
    shifts.save({ ...shift, volunteers: [...shift.volunteers, volunteerId] });
    return { ok: true };
  };
}

// A fake repository that copies on the way in and out, as its contract requires
function memoryShifts(initial) {
  const copy = (s) => ({ ...s, volunteers: [...s.volunteers] });
  const byId = new Map(initial.map((s) => [s.id, copy(s)]));
  return {
    calls: [],
    findById(id) { this.calls.push("findById"); return byId.has(id) ? copy(byId.get(id)) : null; },
    save(s) { this.calls.push("save"); byId.set(s.id, copy(s)); },
  };
}

// Test A: coupled to implementation (exact call sequence)
function testA(make) {
  const repo = memoryShifts([{ id: "s1", capacity: 2, volunteers: [] }]);
  make({ shifts: repo })("s1", "v1");
  return repo.calls.join(",") === "findById,save";
}

// Test B: checks the promise (result and stored state)
function testB(make) {
  const repo = memoryShifts([{ id: "s1", capacity: 2, volunteers: [] }]);
  const result = make({ shifts: repo })("s1", "v1");
  return result.ok === true && repo.findById("s1").volunteers.includes("v1");
}

// Version 2: same behaviour, but a hasSpace helper loads the shift itself
function makeBookShiftV2({ shifts }) {
  const hasSpace = (id) => {
    const s = shifts.findById(id);
    return s.volunteers.length < s.capacity;
  };
  return function bookShift(shiftId, volunteerId) {
    if (!hasSpace(shiftId)) return { ok: false, error: "full" };
    const shift = shifts.findById(shiftId);
    if (shift.volunteers.length >= shift.capacity) return { ok: false, error: "full" };
    shifts.save({ ...shift, volunteers: [...shift.volunteers, volunteerId] });
    return { ok: true };
  };
}

console.log("v1:", testA(makeBookShift), testB(makeBookShift));
console.log("v2:", testA(makeBookShiftV2), testB(makeBookShiftV2));
// Output:
// v1: true true
// v2: false true
\`\`\`

Test A fails on a correct refactoring. Test B passes on both, and would fail if the behaviour actually broke, for example if \`bookShift\` changed the loaded shift but never saved it. (The fake's copies matter here: a fake that handed out its stored object would hide that bug.) That is the property you want: **tests should fail when behaviour changes and only then.**

## Test the promise

Each use case makes promises to its callers: given these inputs and this stored state, it returns this result, leaves this state, and triggers these external effects. Write tests in those terms:

- **Arrange** state through the same ports production uses (save into the fake).
- **Act** through the use case's public function, the driving port.
- **Assert** on the returned result, on state read back through the port, and on effects that are requirements (an email in the fake outbox).

Avoid asserting on private helpers, the number of internal calls, intermediate data structures, or the order of operations that callers cannot observe.

## Choosing the entry point

In a layered design, the best default entry point for behaviour tests is the **use case**: high enough that internal refactoring does not break tests, low enough that tests need no HTTP server or database. Pure entities and core functions deserve their own focused tests when their rules are intricate (the fee calculation, the overlap rule). A few tests through the delivery adapter check that the wiring and translation are right.

This is also where the design from Module 4 pays off for testing. Because use cases receive their dependencies as ports, a test can build the exact world it needs in a few lines: save two shifts into a fake, set the clock to a Saturday, call the use case. No test needs to know how the production database is configured, and a change of database leaves every behaviour test untouched. If arranging a test takes fifty lines of setup, treat that as feedback about the design, not just about the test.

\`\`\`text
          few   +-----------------------------+
                | through HTTP / CLI adapter  |  wiring
                +-----------------------------+
         many   | through use cases + fakes   |  behaviour
                +-----------------------------+
  where needed  | pure core functions         |  intricate rules
                +-----------------------------+
\`\`\`

## When interaction checks are right

Some promises *are* interactions: "a confirmation email is sent", "the payment provider is charged exactly once". Assert on those with a spy or fake outbox, checking the meaningful parts (recipient, amount), not incidental details such as call order among unrelated effects.

## Common mistakes

- Exporting private helpers so tests can reach them. If a helper deserves its own tests, it may deserve to be a public function in a core module.
- Snapshotting large structures so that any change, relevant or not, fails the test.
- Using a mock for every dependency by default. Reach for a fake first, and a mock only when the interaction is the requirement.
- Deleting tests that fail after a refactoring without asking whether they were testing behaviour. Sometimes the refactoring really did break something.
- Giving tests names that describe the code ("calls save") instead of the promise ("a full shift refuses a new volunteer"). The promise-style name tells the next reader what must stay true.`,
          keyTerms: [
            { term: "Behavioural test", definition: "A test that checks observable results and effects through a public entry point." },
            { term: "Implementation-coupled test", definition: "A test that checks internal steps, such as private calls or their order, and so breaks on refactoring." },
            { term: "Arrange, act, assert", definition: "A test structure: set up state, perform one action through the public API, check the outcome." },
          ],
          exercise: {
            type: "classify",
            title: "Behaviour or implementation?",
            prompt: "Each line describes an assertion in a test for a `returnTool` use case. Sort them by whether they check what the use case promises or how it works inside.",
            categories: ["Checks behaviour", "Coupled to implementation"],
            items: [
              { text: "The result is `{ ok: true, fee: 2 }` for a tool returned 4 days late", category: "Checks behaviour" },
              { text: "Reading the loan back from the fake shows `returned: true`", category: "Checks behaviour" },
              { text: "The fake outbox contains one receipt email to the member", category: "Checks behaviour" },
              { text: "The private helper `computeDaysLate` was called exactly once", category: "Coupled to implementation" },
              { text: "`findOpenLoan` was called before `chargeMember`", category: "Coupled to implementation" },
              { text: "An internal array `pendingUpdates` has length 2 after the call", category: "Coupled to implementation" },
            ],
            explain: "Results, state read back through the port and required effects are the use case's promises. Private helpers, call order and internal data structures can all change in a correct refactoring.",
          },
          check: [
            {
              type: "single",
              prompt: "A refactoring keeps every input/output pair and stored state the same, but 30 tests fail. What does this most likely say about the tests?",
              options: [
                "The refactoring must have changed behaviour somewhere",
                "The tests check internals rather than behaviour",
                "There are too few tests",
                "The tests should be run in a different order",
              ],
              answer: 1,
              feedback: [
                "If outputs and stored state are unchanged, the observable behaviour is the same.",
                "Correct. Tests that fail when behaviour does not change are checking internals.",
                "The number of tests is not the issue; what they assert on is.",
                "Order matters only for tests that share state, which is a different problem.",
              ],
              explain: "Good tests fail when behaviour changes and only then. Failures on a behaviour-preserving refactoring point to implementation coupling.",
            },
            {
              type: "single",
              prompt: "What is usually the best default entry point for behaviour tests in a ports-and-adapters design?",
              options: [
                "Private helper functions inside the use case",
                "The use-case functions, with fakes for driven ports",
                "The HTTP endpoints, with a real database",
                "The database tables, checked with SQL after each action",
              ],
              answer: 1,
              feedback: [
                "Private helpers change with every refactoring; tests there are brittle.",
                "Correct. Use cases are stable entry points, and fakes keep the tests fast.",
                "A few such tests check wiring, but as the default they are slow and hard to set up.",
                "Checking tables couples tests to the storage schema, an outer-ring detail.",
              ],
              explain: "Test behaviour through the use cases, add focused tests for intricate pure rules, and a few end-to-end tests for wiring.",
            },
          ],
          takeaways: [
            "Tests should fail when behaviour changes, and only then.",
            "Assert on results, state read back through ports, and required effects; avoid private calls and call order.",
            "Use cases with fakes are the best default entry point; add focused core tests and a few wiring tests.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            prompt: "This core function should be pure, but its output depends on when it runs. Click the line that breaks purity.",
            language: "javascript",
            code: "function lateMembers(loans, todayDay) {\n  const cutoff = todayDay;\n  const now = Math.floor(Date.now() / 86400000);\n  return loans.filter((l) => l.dueDay < now).map((l) => l.memberId);\n}\nconsole.log(lateMembers([{ dueDay: 5, memberId: \"m1\" }], 10).length);",
            answerLine: 3,
            fix: "const now = cutoff;",
            explain: "Reading the system clock makes the result depend on when the function runs. Using the `todayDay` passed in keeps the core pure and testable.",
          },
          {
            type: "single",
            prompt: "Which statement about contract tests is accurate?",
            options: [
              "They replace unit tests for use cases",
              "One suite, run against every adapter",
              "They are written separately for each adapter",
              "They only check method names exist",
            ],
            answer: 1,
            feedback: [
              "Use-case tests still exist; the contract keeps the fakes they use honest.",
              "Correct. One shared suite defines the port's behaviour for all implementations.",
              "Separate suites per adapter would let them diverge, defeating the purpose.",
              "Contracts check behaviour such as copies and missing ids, not just names.",
            ],
            explain: "A contract test is a single description of a port's behaviour, run against the fake and the real adapter alike.",
          },
          {
            type: "code",
            prompt: "Complete the shell so the core receives today's date from the injected clock rather than a global.",
            language: "javascript",
            code: "function planReminders(loans, today) {\n  return loans.filter((l) => l.dueDay - today === 1).length;\n}\nfunction runReminders({ loans, clock }) {\n  return planReminders(loans.listOpen(), ____);\n}\nconsole.log(runReminders({ loans: { listOpen: () => [{ dueDay: 11 }] }, clock: { today: () => 10 } }));",
            accept: ["clock.today()"],
            explain: "The shell gathers inputs, including time from the injected clock, and passes them to the pure core.",
          },
          {
            type: "multi",
            prompt: "Which assertions in a `bookShift` use-case test check behaviour rather than implementation?",
            options: [
              "The result is `{ ok: false, error: \"full\" }` when capacity is reached",
              "`findById` was called exactly twice",
              "Reading the shift back shows the new volunteer in the list",
              "A helper named `hasSpace` was invoked",
              "The confirmation outbox holds one message to the volunteer",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Correct. The returned result is part of the use case's promise.",
              "Call counts are internal and change with harmless refactorings.",
              "Correct. Stored state read back through the port is observable behaviour.",
              "Private helper names are implementation details.",
              "Correct. A required external effect is part of the behaviour.",
            ],
            explain: "Results, stored state and required effects are promises; call counts and helper names are internals.",
          },
          {
            type: "scenario",
            prompt: "What would have caught this before production?",
            scenario: "Use-case tests all pass using an in-memory fake. In production, a use case that edits a loaded shift without calling `save` loses its change, because the real adapter returns copies while the fake returned its stored objects.",
            options: [
              "More use-case tests using the same fake",
              "Replacing the fake with mocks everywhere",
              "Removing the fake and testing only through HTTP",
              "A contract test run against both adapters",
            ],
            answer: 3,
            feedback: [
              "More tests against a drifted fake repeat the same blind spot.",
              "Mocks would encode the same wrong assumption in a different form.",
              "That would catch it, but at the cost of slow tests for everything; the contract fixes the root cause.",
              "Correct. A \"returns copies\" check in a shared contract fails on the fake the day it drifts.",
            ],
            explain: "Fakes must be held to the same contract as the real adapter, or tests pass against behaviour production does not have.",
          },
          {
            type: "single",
            prompt: "Where should the rule \"a reminder is due one day before the due date\" live?",
            options: [
              "In the shell, next to the mail-sending code",
              "In a pure core function the shell calls",
              "In the mail adapter",
              "In the database query that loads loans",
            ],
            answer: 1,
            feedback: [
              "Decisions in the shell need the effects set up before they can be tested.",
              "Correct. Decisions belong in the functional core, where tests need only data.",
              "Adapters translate; they should not hold business rules.",
              "Putting the rule in a query hides it in an outer ring and couples it to the database.",
            ],
            explain: "Decisions go in the pure core; the shell and adapters gather inputs and perform effects.",
          },
        ],
      },
    },
    {
      id: "maintainability-as-team-practice",
      title: "Maintainability as a team practice",
      summary: "Automate what tools can decide, review for what they cannot, and keep architecture rules and quality trends visible over months, not just at the moment of writing.",
      lessons: [
        {
          id: "automating-conventions",
          title: "Formatters, linters and static analysis",
          objectives: [
            "Separate what a formatter, a linter and a type checker each decide",
            "Decide which conventions to automate and which to leave to review",
            "Run these tools locally and in CI so they block problems early",
          ],
          body: `In one team's code reviews, a third of all comments were about spacing, quote style and import order. Reviewers were tired, authors felt nitpicked, and the comments that mattered ("this function swallows errors") got lost among the trivia. None of those style comments needed a human.

The principle: **automate every decision a tool can make reliably, so that human review is spent on what only humans can judge.**

## Three kinds of tool

| Tool | Decides | Examples |
|---|---|---|
| Formatter | Layout: spacing, line breaks, quotes, commas | Prettier (JS/TS, CSS, more), Ruff's formatter and Black (Python) |
| Linter | Suspicious or non-conforming code: unused variables, loose equality, complex functions, forbidden imports | ESLint (JS/TS), Ruff's linter (Python) |
| Type checker | Whether values are used consistently with their types | TypeScript's compiler, including on JSDoc-annotated JavaScript; mypy (Python) |

**Formatters** rewrite the code. Prettier is deliberately opinionated and has few options; its documentation explains that the point is to stop debates about style, not to offer every style. Its \`printWidth\` option (default 80) is a target line length, not a hard maximum. Once a team adopts a formatter, layout is never discussed in review again.

**Linters** report problems according to **rules**, each of which can be turned off, set to warn or set to error. In ESLint, the \`eqeqeq\` rule flags \`==\`, \`no-unused-vars\` flags dead variables, \`complexity\` flags functions whose cyclomatic complexity exceeds a maximum (20 by default), and \`no-restricted-imports\` forbids chosen imports, which Lesson 3 configures to enforce architecture rules. Many rules can fix problems automatically with \`--fix\`. Ruff applies the same idea to Python: rule codes have a prefix that names their origin, such as \`F\` for Pyflakes and \`E\` for pycodestyle, and you choose them with the \`select\` setting under \`[tool.ruff.lint]\` in \`pyproject.toml\`.

**Type checkers** catch a different class of mistake: passing a string where a number is expected, or forgetting that a function can return \`null\`. In a JavaScript codebase, JSDoc types (Module 2) plus TypeScript's checker give much of this without converting files.

## How a lint rule works

Real linters parse code into a syntax tree and walk it, which makes them accurate. The idea can be shown with a crude text-based rule:

\`\`\`javascript
function looseEqualityLines(source) {
  return source
    .split("\\n")
    .map((text, i) => ({ line: i + 1, text }))
    .filter(({ text }) => (text.includes(" == ") || text.includes(" != ")) && !text.trim().startsWith("//"))
    .map(({ line }) => line);
}

function sample(member) {
  if (member.visits == "0") return "new";
  if (member.status !== "active") return "inactive";
  // compare with == only in comments
  return member.visits != null ? "regular" : "unknown";
}

console.log(looseEqualityLines(sample.toString()).join(","));
// Output:
// 2,5
\`\`\`

The text version already shows why parsers matter: it would be fooled by \`==\` inside a string, and it cannot tell that \`!= null\` is a common intentional idiom, which ESLint's \`eqeqeq\` rule can be configured to allow.

## Where the tools run

For a JavaScript project, first install the tools with \`npm install --save-dev eslint prettier\`, and commit \`package.json\` and \`package-lock.json\` so that everyone, including CI, gets the same versions. ESLint also needs a configuration file in the project root; without one, \`npx eslint .\` stops with an error. A small one is enough to start:

\`\`\`javascript
// eslint.config.mjs
export default [
  {
    rules: {
      eqeqeq: ["error", "always", { null: "ignore" }],
      "no-unused-vars": "error",
      complexity: ["warn", 10],
    },
  },
];
\`\`\`

Then run the tools from the command line:

\`\`\`bash
# locally, before committing (often via a pre-commit hook)
npx prettier --check .
npx eslint . --max-warnings 0

# in a Python project instead, with Ruff installed
# ruff format --check .
# ruff check .

# the same commands run in CI on every pull request
\`\`\`

Run the same commands in three places: in the editor (instant feedback), in a pre-commit hook (catches what the editor missed), and in CI (the gate nobody can skip). CI is the source of truth; the others are conveniences. \`--max-warnings 0\` makes ESLint exit with an error if any warning remains, which stops warnings piling up unread.

To keep the three places identical, put the commands in one \`package.json\` script, such as \`"check": "prettier --check . && eslint . --max-warnings 0"\`, and have CI run it. On GitHub Actions the whole workflow is short:

\`\`\`yaml
# .github/workflows/check.yml
name: check
on: pull_request
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
      - run: npm ci
      - run: npm run check
\`\`\`

A failing command fails the job. Mark the job as a required check in the repository settings, or a red pull request can still be merged.

## Automate or discuss?

Automate when the rule is **objective and cheap to check**: layout, import order, unused code, banned APIs, complexity thresholds, forbidden dependencies. Discuss in review when the question needs **judgement or context**: is this the right abstraction, is this name accurate, is this module the right home, does this error handling match the failure. A good sign that a review comment should become a rule is when the same comment appears in three different pull requests.

## Common mistakes

- Turning on hundreds of rules at once on an existing codebase. Thousands of warnings get ignored. Start with a small set, fix or baseline the existing violations, then ratchet up.
- Linter rules that duplicate the formatter's job, so the two tools fight. Let the formatter own layout.
- Disabling a rule inline without a reason. Require a short why-comment with every suppression.
- Running tools only locally. Without CI enforcement, conventions erode within weeks.`,
          keyTerms: [
            { term: "Formatter", definition: "A tool that rewrites code layout to one consistent style, such as Prettier or Ruff's formatter." },
            { term: "Lint rule", definition: "A single configurable check in a linter, set to off, warn or error." },
            { term: "Pre-commit hook", definition: "A script run by version control before a commit is recorded, often used to run formatters and linters." },
          ],
          exercise: {
            type: "classify",
            title: "Automate it or discuss it?",
            prompt: "Sort each recurring review topic by whether a tool should enforce it or a human should judge it.",
            categories: ["Automate with a tool", "Discuss in review"],
            items: [
              { text: "Single or double quotes for strings", category: "Automate with a tool" },
              { text: "Unused imports left in a file", category: "Automate with a tool" },
              { text: "Use cases must not import the database client", category: "Automate with a tool" },
              { text: "Whether `processItems` is an accurate name for what the function does", category: "Discuss in review" },
              { text: "Whether a new module should live in `shifts/` or `volunteers/`", category: "Discuss in review" },
              { text: "Functions with cyclomatic complexity above the team's agreed limit", category: "Automate with a tool" },
              { text: "Whether returning a result object or throwing fits this failure", category: "Discuss in review" },
            ],
            explain: "Objective, cheaply checkable rules (layout, unused code, forbidden imports, thresholds) belong in tools. Questions that need understanding of meaning and context (names, module homes, error strategy) belong in review.",
          },
          check: [
            {
              type: "single",
              prompt: "A team adopts Prettier. What is its main benefit for code review?",
              options: [
                "It finds bugs such as unused variables",
                "Layout is never debated again, freeing review for design and correctness",
                "It checks that types are used consistently",
                "It enforces the dependency rule between layers",
              ],
              answer: 1,
              feedback: [
                "Finding unused variables is a linter's job, not a formatter's.",
                "Correct. A formatter settles style mechanically, so humans stop commenting on it.",
                "Type consistency is the type checker's job.",
                "Import rules are enforced by linters or dedicated dependency checkers.",
              ],
              explain: "Formatters own layout. Their value is removing a whole category of human discussion.",
            },
            {
              type: "multi",
              prompt: "Which are good candidates for linter rules rather than review comments?",
              options: [
                "Loose equality with `==`",
                "Whether a function's abstraction level is right",
                "Importing a database client from a use-case folder",
                "Whether a comment explains the right reason",
                "Leftover `console.log` calls in production code",
              ],
              answers: [0, 2, 4],
              feedback: [
                "Correct. ESLint's `eqeqeq` rule detects it reliably.",
                "Judging abstraction needs understanding of the design; tools cannot decide it.",
                "Correct. `no-restricted-imports` or a dependency checker can forbid it.",
                "Whether a reason is the right one needs context only humans have.",
                "Correct. ESLint has a `no-console` rule for exactly this.",
              ],
              explain: "Objective patterns belong in tools; questions of meaning and design belong in review.",
            },
          ],
          takeaways: [
            "Automate every objective rule so that review time goes to judgement and design.",
            "Formatters own layout, linters flag suspicious patterns by rule, type checkers check consistent use of values.",
            "Run the same commands in the editor, a pre-commit hook and CI; CI is the gate.",
          ],
        },
        {
          id: "reviewing-for-maintainability",
          title: "Code review for maintainability",
          objectives: [
            "Use a short checklist to review a change for maintainability",
            "Write review comments that are kind, specific and labelled by importance",
            "Keep changes small enough to review well",
          ],
          body: `A reviewer opens a pull request with 1,400 changed lines across 38 files. They scroll, spot a typo, approve, and move on. Two weeks later a swallowed error in file 27 causes data loss. The review happened; it just could not work at that size.

Code review is one of the few points where a second person looks at a change before it becomes everyone's problem. Tools (previous lesson) take care of style. Review is for what tools cannot see: whether the change is **understandable, correctly placed and safe to change again**.

## Keep changes reviewable

The most effective improvement to review quality is usually on the author's side: **send smaller changes**. A focused change with one purpose can be read in one sitting, with full attention. Separate a refactoring from a behaviour change, so the reviewer can check "nothing changed" and "this changed" independently. Techniques for landing large refactorings as a series of small, safe steps are in [Refactoring and Legacy Code](#/course/refactoring-legacy-code).

A good pull request description also does half the reviewer's work: what changed, why, how it was tested, and what the reviewer should look at most carefully.

## A maintainability checklist

Most teams converge on a short list. Keep it short enough to remember; a 40-item checklist is skimmed.

1. **Purpose.** Can I say what this change does in one sentence? Does it do only that?
2. **Placement.** Is new code in the module that owns the concept? Do dependencies still point the right way?
3. **Names.** Would a newcomer understand the new names without asking?
4. **Functions.** Are new functions at one level of abstraction, with visible side effects?
5. **Errors.** Are failures handled deliberately: validated at the boundary, never swallowed?
6. **Tests.** Do tests check behaviour through public entry points? Would they catch a regression?
7. **Docs.** Are public contracts and non-obvious decisions documented, and stale comments removed?

\`\`\`text
 review order: big questions first

 purpose --> placement --> behaviour --> details
  (wrong      (wrong        and tests     (names,
   change?)    module?)                    comments)

 stop and discuss as soon as a big question fails:
 detailed comments on code that must move are wasted
\`\`\`

## Writing comments that help

A review comment is a message to a colleague, so it should be **kind, specific and actionable**.

- **Comment on the code, not the person.** "This function swallows the parse error" rather than "you forgot error handling again".
- **Say what and why, and suggest how.** "If \`parseQuantity\` fails here we return 1, so a typo silently orders one item. Could it return a result, so the form shows the error?"
- **Label importance.** Many teams prefix comments, for example \`blocking:\` for must-fix issues, \`suggestion:\` for optional improvements and \`nit:\` for trivia. The author then knows what stops the merge.
- **Ask genuine questions** when you are unsure: "Is there a reason this lives in \`reports/\` rather than \`loans/\`?" You may be missing context.
- **Say what is good** when something is well done. It tells the author what to keep doing.

Compare two comments on the same line:

| Unhelpful | Helpful |
|---|---|
| "This is wrong." | "blocking: \`sort\` mutates the array passed in by the caller, so the loans screen will reorder too. \`[...loans].sort()\` keeps it local." |
| "Naming?" | "suggestion: \`data\` holds overdue loans only. Would \`overdueLoans\` read better at the call sites?" |

## The author's side

Respond to every comment, even with "done". Disagree with reasons, not silence. If a thread goes back and forth more than twice, talk directly and write the outcome in the thread. If a decision affects more than this change, record it where future readers will find it, such as a module README or an architecture decision record ([Software Architecture and System Design](#/course/software-architecture-system-design) covers ADRs).

## When not to block

Not every imperfection should block a merge. Ask: will this make the next change harder or riskier? If yes, block. If it is a matter of taste, suggest and approve. Perfectionism in review slows the team and teaches authors to send fewer, larger changes, which makes review worse.`,
          keyTerms: [
            { term: "Review checklist", definition: "A short list of questions a reviewer asks of every change, ordered from big to small." },
            { term: "Blocking comment", definition: "A review comment identifying a problem that must be fixed before the change is merged." },
            { term: "Reviewable change", definition: "A pull request small and focused enough to be read fully in one sitting." },
          ],
          exercise: {
            type: "order",
            title: "Review in the right order",
            prompt: "Put these review steps in the order that wastes the least effort.",
            items: [
              "Read the description and linked issue to learn what the change is for",
              "Check that the change does one thing and that it is the right thing",
              "Check that new code lives in the right module and dependencies point inwards",
              "Check behaviour, error handling and that tests cover the promises",
              "Comment on names, comments and smaller readability points",
              "Decide: approve, approve with suggestions, or request changes",
            ],
            explain: "Ask the big questions first. If the change has the wrong purpose or lives in the wrong module, detailed comments on its names would be wasted, because that code will move or be rewritten.",
          },
          check: [
            {
              type: "single",
              prompt: "Which review comment is the most useful?",
              options: [
                "\"This is confusing.\"",
                "\"blocking: the catch returns `[]`, so a database error shows as 'no overdue loans'. Could it rethrow with context instead?\"",
                "\"Why would anyone write it like this?\"",
                "\"nit: rewrite this whole module.\"",
              ],
              answer: 1,
              feedback: [
                "Vague: the author cannot tell what to change.",
                "Correct. It is labelled, names the exact problem and its consequence, and suggests a fix.",
                "It targets the person and gives no direction.",
                "A rewrite is not a nit; the label and request contradict each other.",
              ],
              explain: "Useful comments are specific, explain the consequence, suggest a direction and are labelled by importance.",
            },
            {
              type: "scenario",
              prompt: "What is the best response from the reviewer?",
              scenario: "A pull request mixes a large file reorganisation (moving 20 files into feature folders) with a change to how late fees are calculated. The diff is 1,100 lines.",
              options: [
                "Review it all carefully, however long it takes",
                "Approve it: file moves are low risk",
                "Split it: moves first, then the fee change",
                "Review only the fee change and ignore the moves",
              ],
              answer: 2,
              feedback: [
                "A thorough read of 1,100 mixed lines is unrealistic, and the fee change can hide among the moves.",
                "The fee change is behaviour; it cannot be approved by assuming the whole diff is moves.",
                "Correct. Separating structure from behaviour lets each be checked properly.",
                "Moves can break imports and boundaries too; ignoring them is not a review.",
              ],
              explain: "Keep refactoring and behaviour changes in separate, small pull requests so each can be reviewed in one sitting.",
            },
          ],
          takeaways: [
            "Small, single-purpose changes are the biggest lever on review quality.",
            "Review big questions first: purpose, placement, behaviour, then details.",
            "Write comments that are kind, specific, actionable and labelled by importance.",
          ],
        },
        {
          id: "sustaining-quality-over-time",
          title: "Sustaining quality over time",
          objectives: [
            "Turn architecture rules into automated checks that run in CI",
            "Introduce rules on an existing codebase with a baseline and a ratchet",
            "Track maintainability trends without turning metrics into targets",
          ],
          body: `A team spends a month restructuring their app into feature modules with a clean dependency rule. Six months later, a new developer under deadline pressure imports the database client straight into a use case. Nobody notices in review. Within a year there are forty such imports, and the boundaries exist only in a diagram on a wiki page.

Architecture that is not checked decays. The fix is to treat important design rules like any other requirement: write them down as code and run them on every change.

## Architecture rules as tests

A dependency-rule check needs only two things: a map of which module is in which layer, and the list of imports. Real projects enforce this with tools such as ESLint's \`no-restricted-imports\` rule, dependency-cruiser for JavaScript or import-linter for Python.

With ESLint, limit the rule to the inner folders in \`eslint.config.mjs\`:

\`\`\`javascript
export default [
  {
    // list every name your project uses for an inner folder
    files: ["entities", "domain", "usecases", "app"].map((dir) => "src/**/" + dir + "/**/*.{js,mjs,cjs}"),
    rules: {
      "no-restricted-imports": ["error", { paths: ["pg"], patterns: ["**/adapters/**"] }],
    },
  },
];
\`\`\`

Now \`npx eslint .\` reports both \`import pg from "pg"\` and \`import { sqlLoans } from "../adapters/sql-loans.js"\` in a use-case file as errors, and exits with a failure. The same imports in \`src/adapters/\` are allowed. So are imports in any folder the \`files\` patterns miss, so keep that list complete. The rule reads \`import\` statements, not \`require()\` calls.

A list of forbidden names only catches what you thought to list. A check over the whole import graph is stricter, and the logic is simple enough to write yourself:

\`\`\`javascript
const LAYER_RANK = { entities: 0, usecases: 1, adapters: 2, main: 3 };

function dependencyRuleViolations(modules) {
  const layerOf = Object.fromEntries(modules.map((m) => [m.name, m.layer]));
  const out = [];
  for (const m of modules) {
    for (const dep of m.imports) {
      // packages we did not write are not in the list: treat them as outer-ring details
      const target = LAYER_RANK[layerOf[dep]] ?? LAYER_RANK.adapters;
      if (target > LAYER_RANK[m.layer]) out.push(m.name + " -> " + dep);
    }
  }
  return out;
}

const modules = [
  { name: "loan", layer: "entities", imports: [] },
  { name: "borrowTool", layer: "usecases", imports: ["loan", "sqlLoans", "pg"] },
  { name: "sqlLoans", layer: "adapters", imports: ["loan", "pg"] },
  { name: "httpBorrow", layer: "adapters", imports: ["borrowTool"] },
  { name: "main", layer: "main", imports: ["borrowTool", "sqlLoans", "httpBorrow"] },
];
const violations = dependencyRuleViolations(modules);
console.log(violations.length ? "FAIL " + violations.join(", ") : "ok");
// Output:
// FAIL borrowTool -> sqlLoans, borrowTool -> pg
\`\`\`

The fallback for unlisted imports is what catches the database client, \`pg\`, from the opening story. Without it the client has no rank, the comparison is false, and the import passes silently. If a use case truly needs an outside package, add it to an allowed list on purpose.

## Reading the imports from real files

To check a project rather than a hand-written list, build \`modules\` from the source files. In a script such as \`tools/check-architecture.mjs\`, keep \`LAYER_RANK\` and \`dependencyRuleViolations\` from above and replace the sample list and the lines after it with this:

\`\`\`javascript
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const IMPORT = /\\b(?:from|import|require)\\s*\\(?\\s*["']([^"']+)["']/g;
const LAYER_ALIASES = { domain: "entities", app: "usecases" }; // folder names from Module 3

function layerFor(name) {
  if (!name.includes("/")) return "main"; // start-up files directly in src/
  for (const part of name.split("/")) {
    const layer = LAYER_ALIASES[part] ?? part;
    if (Object.hasOwn(LAYER_RANK, layer)) return layer;
  }
  if (name.endsWith("/index.js")) return "usecases"; // a feature's public entry file
  throw new Error("no layer known for " + name);
}

function readModules(srcDir) {
  return readdirSync(srcDir, { recursive: true })
    .map((file) => file.split(path.sep).join("/"))
    .filter((file) => /\\.[cm]?js$/.test(file))
    .map((name) => ({
      name, // such as "usecases/borrow-tool.js"
      layer: layerFor(name),
      imports: [...readFileSync(path.join(srcDir, name), "utf8").matchAll(IMPORT)].map(([, to]) =>
        to.startsWith(".") ? path.posix.join(path.posix.dirname(name), to) : to),
    }));
}

const modules = readModules("src");
const found = dependencyRuleViolations(modules);
console.log(found.length ? "FAIL " + found.join(", ") : "ok");
if (found.length) process.exitCode = 1;
\`\`\`

A use case that imports \`../adapters/sql-loans.js\` now prints \`FAIL usecases/borrow-tool.js -> adapters/sql-loans.js\`. A file in an unknown folder stops the check instead of passing silently; add your own folder names to \`LAYER_ALIASES\`. The non-zero exit code is what makes CI fail, once CI runs the script: add \`&& node tools/check-architecture.mjs\` to the end of the \`check\` script from the first lesson of this module.

Keep tests outside \`src/\`, for example in \`test/\`. A use-case test imports a test runner and a fake, which this check would report as violations. Write the file extension in \`require()\` paths too, as \`import\` paths already need; a file named without it is not recognised. The pattern is a rough text match that a comment or string can fool, so use a real parser or dependency-cruiser when that matters.

The cycle check from Module 3 can use the same list: pass it \`Object.fromEntries(modules.map((m) => [m.name, m.imports]))\`. Together the two checks keep the module graph honest without anyone having to remember.

## Baselines and ratchets

Turning on a new rule in an old codebase usually reveals dozens of existing violations. Fixing them all first blocks the rule for months. Instead:

1. **Baseline:** record today's violations in a file committed to the repository.
2. **Ratchet:** CI fails on any violation *not* in the baseline, so no new ones can appear.
3. **Shrink:** whenever someone fixes an old violation, it is removed from the baseline, and can never come back.

\`\`\`text
 violations
   40 |*
      |  *  *
   30 |        *
      |           *  *          baseline only ever
   20 |                 *       goes down; new ones
      |                    *    fail CI immediately
   10 |                       *
      +-------------------------------
        month 1    3    5    7    9
\`\`\`

Many linters support this directly (for example, suppression files or per-file ignores) and the idea works for any rule.

## The boy-scout rule

Big clean-up projects are hard to justify and easy to cancel. A steadier habit, often called the **boy-scout rule**, is to leave every piece of code you touch a little better than you found it: rename one confusing variable, extract one function, delete one dead comment, remove one baseline entry. Over hundreds of changes the code that changes most, which is the code that matters most, steadily improves. Keep these clean-ups small and, where they are more than trivial, in their own commit so they do not hide behaviour changes.

## Tracking trends without gaming them

Track a few numbers over time: the size of the architecture baseline, the number of cycles, the complexity of the most frequently changed files, how long CI takes. Look at **trends**, discussed at a regular team meeting, not at absolute values. A rising trend is a prompt for a conversation, not a verdict.

Be careful about turning these numbers into targets. **Goodhart's law**, named after the economist Charles Goodhart, is usually summarised as: a measure used as a target tends to stop being a good measure. Module 1 showed how: complexity limits can be met by scattering logic across meaningless helpers. Some safeguards:

- **Pair numbers with judgement.** A drop in complexity should come with code reviewers agree is clearer.
- **Never tie metrics to individual performance.** People will optimise the number, not the code.
- **Prefer ratchets on clear rules** (no new cycles, no new layer violations) over targets on fuzzy scores.

## Common mistakes

- Writing architecture rules only in documentation. Rules that are not executed are suggestions.
- A baseline file that only grows because nobody owns shrinking it.
- Large "quality sprints" instead of continuous small improvements in the code people are already changing.`,
          keyTerms: [
            { term: "Architecture test", definition: "An automated check, run in CI, that enforces a design rule such as allowed import directions." },
            { term: "Baseline and ratchet", definition: "Recording existing violations and failing only on new ones, so the count can only fall." },
            { term: "Boy-scout rule", definition: "The habit of leaving any code you touch slightly cleaner than you found it." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Enforce feature entry points",
            prompt: "A modular monolith has feature folders such as `shifts/` and `volunteers/`. The rule: a file may import any file **in its own feature**, but from **another** feature it may only import that feature's `index.js`.\n\nWrite `boundaryViolations(imports)`. `imports` is an array of `[from, to]` path pairs such as `[\"shifts/app.js\", \"volunteers/index.js\"]`. The feature is the part before the first `/`. Return the violating pairs formatted as `\"from -> to\"`, in input order.",
            starter: "function boundaryViolations(imports) {\n  return [];\n}",
            solution: "function boundaryViolations(imports) {\n  const featureOf = (path) => path.split(\"/\")[0];\n  return imports\n    .filter(([from, to]) => featureOf(from) !== featureOf(to) && to !== featureOf(to) + \"/index.js\")\n    .map(([from, to]) => from + \" -> \" + to);\n}",
            tests: [
              { name: "same-feature imports are allowed", check: "boundaryViolations([['shifts/app.js', 'shifts/store.js']]).length === 0" },
              { name: "other features' entry files are allowed", check: "boundaryViolations([['shifts/app.js', 'volunteers/index.js']]).length === 0" },
              { name: "reaching into another feature is reported", check: "boundaryViolations([['shifts/app.js', 'volunteers/store.js']]).join() === 'shifts/app.js -> volunteers/store.js'" },
              { name: "keeps input order", check: "boundaryViolations([['a/x.js', 'b/y.js'], ['a/x.js', 'a/z.js'], ['b/y.js', 'a/x.js']]).join('|') === 'a/x.js -> b/y.js|b/y.js -> a/x.js'" },
              { name: "an index.js in a different feature does not count", check: "boundaryViolations([['a/x.js', 'b/index.js'], ['a/x.js', 'c/sub/index.js']]).join() === 'a/x.js -> c/sub/index.js'" },
            ],
            hints: ["`path.split(\"/\")[0]` gives the feature name.", "An import is allowed if the features match, or if the target is exactly `<feature>/index.js`."],
          },
          check: [
            {
              type: "single",
              prompt: "A team turns on a new \"no use case may import an adapter\" check and finds 35 existing violations. What is the best way to start enforcing it?",
              options: [
                "Fix all 35 before enabling the check",
                "Enable the check as a warning that nobody has to act on",
                "Record the 35 as a baseline; fail CI only on new ones",
                "Give up on the rule; there are too many",
              ],
              answer: 2,
              feedback: [
                "This delays protection for weeks while new violations keep arriving.",
                "Unenforced warnings are ignored, and the count keeps rising.",
                "Correct. New violations are blocked immediately, and the baseline shrinks over time.",
                "The violations show the rule is needed, not that it is impossible.",
              ],
              explain: "A baseline plus a ratchet protects the codebase from today while old violations are paid down gradually.",
            },
            {
              type: "single",
              prompt: "Management wants a bonus tied to each developer lowering the average cyclomatic complexity of their code. What is the main risk?",
              options: [
                "Complexity cannot be measured automatically",
                "People will optimise the number, for example by scattering logic, not the clarity of the code",
                "Average complexity always rises as a codebase grows",
                "Bonuses are illegal for software teams",
              ],
              answer: 1,
              feedback: [
                "Tools measure it easily; that is not the problem.",
                "Correct. This is Goodhart's law: a measure that becomes a target stops measuring what you cared about.",
                "Averages can rise or fall; there is no such rule.",
                "That is not true, and it misses the design concern.",
              ],
              explain: "Metrics are useful as trends for team discussion. Tied to individual rewards, they get gamed.",
            },
          ],
          takeaways: [
            "Write important architecture rules as automated checks that fail CI on the day they are broken.",
            "On existing code, baseline the current violations and ratchet so the count only falls.",
            "Improve the code you touch, a little at a time, and track trends as prompts for discussion, not as targets.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which tool should own decisions about line breaks and quote style?",
            options: [
              "The linter, with a rule per style choice",
              "Human reviewers, case by case",
              "A formatter such as Prettier",
              "The type checker",
            ],
            answer: 2,
            feedback: [
              "Linters can flag style, but overlapping with a formatter leads to tools fighting each other.",
              "Humans are slow and inconsistent at this, and it crowds out important review comments.",
              "Correct. Formatters rewrite layout mechanically and settle the question for good.",
              "Type checkers do not look at layout at all.",
            ],
            explain: "Let the formatter own layout, linters own suspicious patterns, and reviewers own judgement.",
          },
          {
            type: "debug",
            prompt: "This dependency-rule check should report imports that point outwards (to a higher-ranked layer), but it reports the allowed ones instead. Click the faulty line.",
            language: "javascript",
            code: "const RANK = { entities: 0, usecases: 1, adapters: 2 };\nfunction violations(modules) {\n  const layerOf = Object.fromEntries(modules.map((m) => [m.name, m.layer]));\n  const rankOf = (name) => RANK[layerOf[name]] ?? RANK.adapters; // unlisted packages\n  return modules.flatMap((m) =>\n    m.imports.filter((d) => rankOf(d) < RANK[m.layer]).map((d) => m.name + \" -> \" + d)\n  );\n}\nconsole.log(violations([{ name: \"uc\", layer: \"usecases\", imports: [\"db\", \"loan\"] }, { name: \"db\", layer: \"adapters\", imports: [] }, { name: \"loan\", layer: \"entities\", imports: [] }]).join());",
            answerLine: 6,
            fix: "m.imports.filter((d) => rankOf(d) > RANK[m.layer]).map((d) => m.name + \" -> \" + d)",
            explain: "An import violates the dependency rule when the imported module sits in an outer (higher-ranked) layer, so the comparison must be `>`.",
          },
          {
            type: "multi",
            prompt: "Which practices help keep architecture rules true over years?",
            options: [
              "A dependency check that runs in CI on every pull request",
              "A diagram on the wiki, updated once a year",
              "A baseline file that shrinks as violations are fixed",
              "Asking reviewers to remember all the rules",
              "A cycle check over the module graph",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Correct. Automated checks catch violations the day they appear.",
              "Documentation helps understanding but does not prevent violations.",
              "Correct. The ratchet means the count can only go down.",
              "Memory is unreliable under deadline pressure; automate what you can.",
              "Correct. New cycles fail the build immediately.",
            ],
            explain: "Rules that are executed stay true; rules that live only in documents and memory decay.",
          },
          {
            type: "scenario",
            prompt: "Which rewrite of the review comment is best?",
            scenario: "Original comment on a pull request: \"Bad naming. Fix.\" The variable in question is `list`, which holds members with unpaid fees.",
            options: [
              "\"nit: I'd personally use a different name here.\"",
              "\"Bad naming again. Please be more careful next time.\"",
              "\"blocking: rename everything in this whole file.\"",
              "\"suggestion: `list` holds members with unpaid fees; `membersWithUnpaidFees` would say so.\"",
            ],
            answer: 3,
            feedback: [
              "Vague and personal: the author still does not know what is wrong.",
              "Targets the person and gives no direction.",
              "Over-broad and mislabelled for a single unclear name.",
              "Correct. Specific, explains the problem, proposes a fix, and is labelled.",
            ],
            explain: "Good review comments are specific, explain why, suggest how, and are labelled by importance.",
          },
          {
            type: "fill",
            prompt: "The habit of leaving any code you touch slightly cleaner than you found it is often called the boy-____ rule.",
            accept: ["scout", "scouts"],
            explain: "Small, continuous improvements in the code people already change add up without needing a separate clean-up project.",
          },
          {
            type: "short",
            prompt: "Your team wants to start tracking maintainability. Describe what you would track and how you would keep the numbers from being gamed.",
            modelAnswer: "Track a few trends over time, such as the size of the architecture-violation baseline, the number of dependency cycles, and the complexity of the most frequently changed files. Review them as a team at a regular meeting and treat changes as prompts for discussion. Prefer ratchets on clear rules (no new cycles or layer violations) over targets on fuzzy scores, pair numbers with reviewer judgement, and never tie them to individual rewards, because of Goodhart's law.",
            keyPoints: [
              "Names two or more concrete measures, such as baseline size, cycles or hotspot complexity",
              "Looks at trends over time rather than absolute values",
              "Prefers ratchets on clear rules over targets on scores",
              "Avoids tying metrics to individual performance, citing gaming or Goodhart's law",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "A clean application core for a small product",
    brief: `Build the **application core** of a small, original product in JavaScript, following the dependency rule, and present it as a portfolio repository. Choose one of these products, or propose your own of similar size:

- **Community tool library:** members borrow and return tools, place holds on tools that are out, and pay capped late fees.
- **Household pantry tracker:** a household records items, quantities and expiry days, consumes items, and gets a restock list.
- **Volunteer shift scheduler:** coordinators create shifts with a capacity, volunteers book and cancel, overlapping bookings are refused and reminders are planned.

The focus is the core, not the user interface. Your repository must contain:

1. **Entities** with the product's rules as pure code.
2. **Use cases** (at least four) that orchestrate entities and depend only on **ports** they define.
3. **At least two adapters for each key driven port**: an in-memory adapter and one other, such as a JSON key-value store adapter or a file-backed adapter. Time must come from an injected clock port. Before you write any use case, decide whether each storage port is synchronous or returns promises (Module 4): switching later means rewriting use cases, fakes and contract tests. If it returns promises, also decide how it stops two overlapping calls from overwriting each other.
4. **A thin delivery adapter**: a CLI-like function (\`run(["borrow", "drill", "m1"])\` returning text) or an HTTP-handler-shaped function (\`handle({ method, path, body })\` returning \`{ status, body }\`). No real server is required.
5. **A composition root** that is the only code naming concrete adapters.
6. **A test suite** with fast use-case tests using fakes, focused tests for intricate pure rules, and **contract tests** run against every adapter of each key port.
7. **An automated dependency-rule check** (for example, a script that reads the imports from your files, or ESLint's \`no-restricted-imports\`; Module 6 shows both) that fails when an inner layer imports an outer one, plus a cycle check.
8. **A README with architecture notes**: the rings and what is in each, a text diagram of the ports and adapters, how to run tests and checks, and at least one trade-off you made and what it cost.

Use Node.js and any test runner you like (Node's built-in \`node:test\` needs no installation). Keep the core free of frameworks.`,
    requirements: [
      "Entities and use cases import nothing from adapter, delivery or composition code, and the dependency check proves it",
      "At least four use cases, each returning a result object for expected failures and throwing only for bugs",
      "Every key driven port has an in-memory adapter and at least one other adapter, and the composition root can swap them in one place",
      "Time is supplied through an injected clock port; no core code reads the system clock",
      "A contract test suite for each key port passes against every adapter of that port",
      "The delivery adapter only translates input, calls one use case and translates the result; it contains no business rules",
      "The dependency-rule and cycle checks run with one command and exit with an error when a violation is introduced",
      "The README explains the boundaries, includes a text diagram, and records at least one trade-off with its cost",
    ],
    milestones: [
      {
        id: "rules-and-entities",
        title: "Rules as pure code",
        description: "Choose the product, list its rules in plain language, and implement them as entities and pure functions with focused tests.",
        checks: [
          "A written list of at least six rules exists in the README draft",
          "Every rule has at least one test that runs without any adapter or clock",
          "The entity code has no imports from outside the entities folder",
        ],
      },
      {
        id: "use-cases-and-ports",
        title: "Use cases and their ports",
        description: "Write at least four use cases against ports you define (storage, clock and any notifier), and test them with in-memory fakes.",
        checks: [
          "Each port is documented with JSDoc describing its operations, its failure behaviour and whether its calls return promises",
          "Use-case tests arrange state through the fakes, act through the use case and assert on results and stored state",
          "Changing the clock fake's day changes the outcome of a time-dependent use case in a test",
        ],
      },
      {
        id: "adapters-and-contracts",
        title: "Second adapters and contract tests",
        description: "Implement a second adapter for each key driven port and a contract suite that runs against all of them.",
        checks: [
          "The same contract function is called once per adapter in the test run",
          "Deliberately breaking the in-memory adapter (for example, returning stored objects instead of copies) makes a contract test fail",
          "The composition root selects adapters in one place, and switching them requires no change to use cases",
        ],
      },
      {
        id: "delivery-and-checks",
        title: "Delivery adapter and architecture checks",
        description: "Add a thin CLI-like or HTTP-shaped delivery adapter and automated dependency-rule and cycle checks.",
        checks: [
          "A few tests drive the core through the delivery adapter and check its translated output",
          "Adding an import from a use case to an adapter makes the architecture check fail with a message naming the edge",
          "Adding an import cycle between two modules makes the cycle check fail",
        ],
      },
      {
        id: "documentation-and-review",
        title: "README, trade-off and self-review",
        description: "Write the README and architecture notes, then review your own repository with the maintainability checklist from Module 6.",
        checks: [
          "The README contains a text diagram of ports and adapters no wider than 80 characters",
          "At least one trade-off is recorded with what it cost and when you would revisit it",
          "A short self-review lists at least three improvements you made after applying the checklist",
        ],
      },
    ],
    testCases: [
      {
        name: "Expected failure is a result, not an exception",
        steps: "Using the in-memory adapters, trigger a common rule violation (borrowing a tool already on loan, consuming more of an item than is stocked, or booking a full shift).",
        expected: "The use case returns `{ ok: false, error: <reason> }`, nothing is thrown, and stored state is unchanged.",
      },
      {
        name: "Adapters are interchangeable",
        steps: "Run the full use-case test suite once with the in-memory adapter and once with the second adapter, changing only the composition root.",
        expected: "Every test passes in both runs without editing any use case or test body.",
      },
      {
        name: "Contract catches a drifting fake",
        steps: "Change the in-memory adapter's find operation to return its stored object instead of a copy, then run the contract tests.",
        expected: "The contract test for returned copies fails for the in-memory adapter and passes for the other adapter.",
      },
      {
        name: "Dependency rule is enforced",
        steps: "Add an import of an adapter module into a use-case module, then run the architecture check command.",
        expected: "The command exits with a non-zero status and names the offending import; removing the import makes it pass again.",
      },
      {
        name: "Time is controllable",
        steps: "In a test, set the clock fake to the day after a due date (or expiry day, or shift start) and run the relevant use case.",
        expected: "The outcome reflects the configured day (for example, a late fee or an expired item) with no change to the system clock.",
      },
      {
        name: "Delivery adapter stays thin",
        steps: "Call the delivery adapter with a valid and an invalid request.",
        expected: "Valid input returns a success shape; invalid input returns an error shape with a clear message; reading the adapter shows no business rules.",
      },
    ],
    rubric: [
      {
        criterion: "Dependency rule and boundaries",
        levels: {
          excellent: "All dependencies point inwards, proven by an automated check and a cycle check; plain data crosses every boundary.",
          proficient: "Dependencies point inwards and are checked, with one or two minor leaks such as a framework type in a signature.",
          developing: "Use cases import adapters or frameworks, or there is no automated check.",
        },
      },
      {
        criterion: "Ports and adapters",
        levels: {
          excellent: "Ports are narrow and named for the core's needs; every key port has two working adapters swapped in one place.",
          proficient: "Ports are reasonable and each key port has two adapters, but some port leaks technology details.",
          developing: "Ports mirror a storage API, or only one adapter exists for key ports.",
        },
      },
      {
        criterion: "Testability and test quality",
        levels: {
          excellent: "Pure rules have focused tests; use-case tests assert on behaviour through fakes; contract tests run against every adapter.",
          proficient: "Good coverage of use cases and rules, with contract tests for most ports; a few tests check internals.",
          developing: "Tests depend on call order or real infrastructure, or there are no contract tests.",
        },
      },
      {
        criterion: "Code-level clarity",
        levels: {
          excellent: "Names reveal intent, functions stay at one level of abstraction, errors are designed and never swallowed.",
          proficient: "Mostly clear code with a few vague names or mixed-level functions.",
          developing: "Frequent noise names, long mixed-level functions, or swallowed errors.",
        },
      },
      {
        criterion: "Documentation and trade-offs",
        levels: {
          excellent: "README explains rings, ports, how to run everything, and an honest trade-off with its cost and a trigger to revisit it.",
          proficient: "README covers structure and how to run tests, with a trade-off stated but its cost thin.",
          developing: "README is missing, out of date, or describes structure without any trade-off.",
        },
      },
      {
        criterion: "Proportionality",
        levels: {
          excellent: "Structure matches the product's size: no pass-through layers or speculative ports, and the README justifies the level chosen.",
          proficient: "Mostly proportionate, with one or two abstractions that buy little.",
          developing: "Many abstractions with a single use and no test fake, or rules mixed into adapters.",
        },
      },
    ],
    estimatedMinutes: 900,
    stretch: [
      "Add a third adapter for a real database and run the same contract tests against it: SQLite through Node's built-in module fits a synchronous port, while a hosted service needs a port that returns promises",
      "Add a second delivery adapter (for example both a CLI and an HTTP handler) that share the same use cases",
      "Introduce a baseline-and-ratchet file for a new architecture rule and show in the README how the count decreased",
      "Run ESLint and Prettier (or Ruff, for a Python port of the core) in a CI workflow that blocks merges on failures",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        prompt: "The team can afford to restructure one file this quarter. Which choice do the numbers support best?",
        scenario: "Figures for the last six months. `import-wizard.js`: highest function complexity 31, 1 commit. `loan-rules.js`: complexity 18, 34 commits, 9 of them bug fixes. `routes.js`: complexity 3, 52 commits. `strings.js`: complexity 1, 60 commits.",
        options: [
          "`import-wizard.js`, because its complexity is highest",
          "`strings.js`, because it has the most commits",
          "`loan-rules.js`, because it is complex and busy",
          "`routes.js`, because every feature passes through it",
        ],
        answer: 2,
        feedback: [
          "One commit in six months means almost nobody pays for that complexity.",
          "Frequent edits to a file with no branching are cheap; restructuring it would save little.",
          "Correct. People keep working in complex code there, and the bug fixes show what that costs.",
          "It changes often, but at complexity 3 each change is already easy to make.",
        ],
        explain: "Neither number is enough alone. The cost of change is highest where complex code is also changed often.",
      },
      {
        type: "single",
        prompt: "Which function name best follows command–query separation for a function that marks a hold as collected and returns nothing?",
        options: ["`getHold`", "`isHoldCollected`", "`collectHold`", "`holdCollectedStatusValue`"],
        answer: 2,
        feedback: [
          "A \"get\" name promises a query with no effects.",
          "An \"is\" name promises a yes/no answer, not a change.",
          "Correct. A command is named for the action it performs.",
          "This describes a value, hiding that the function changes state.",
        ],
        explain: "Commands are named as actions; queries are named for their answer. A name should never hide a side effect.",
      },
      {
        type: "debug",
        prompt: "The parser returns a result for every row, but the problems shown to the user never include the rejected rows. Click the line with the bug.",
        language: "javascript",
        code: "function parseRow(row) {\n  const qty = Number(row.qty);\n  if (row.qty.trim() === \"\" || !Number.isInteger(qty)) return { ok: false, error: \"bad qty in \" + row.name };\n  return { ok: true, value: { name: row.name, qty } };\n}\nconst rows = [{ name: \"rice\", qty: \"2\" }, { name: \"oil\", qty: \"x\" }];\nconst results = rows.map(parseRow);\nconst good = results.filter((r) => r.ok).map((r) => r.value);\nconst problems = results.filter((r) => r.ok).map((r) => r.error);\nconsole.log(good.length, problems.join(\"; \"));",
        answerLine: 9,
        fix: "const problems = results.filter((r) => !r.ok).map((r) => r.error);",
        explain: "The parser returns failures correctly, but the caller drops them: `problems` collects the successful rows, which have no error text. Collecting the failed results lets the user see which rows were rejected and why.",
      },
      {
        type: "fill",
        prompt: "Spread syntax such as `{ ...loan }` creates a ____ copy: nested arrays are still shared with the original.",
        accept: ["shallow", "one-level"],
        explain: "Only the top level is copied. Nested objects and arrays must be copied explicitly if they will be changed.",
      },
      {
        type: "multi",
        prompt: "Which comments should survive a code review?",
        options: [
          "`// Capped at 10: the library board's fee policy, March 2026`",
          "`// loop through the loans`",
          "`// Do not cache: stock levels change between requests from other devices`",
          "`// const legacyFee = days * 0.25;`",
          "`// Linear scan on purpose: a household has at most ~50 items`",
        ],
        answers: [0, 2, 4],
        feedback: [
          "Correct. It records where a rule comes from.",
          "It restates the code.",
          "Correct. It warns about a consequence that the code cannot show.",
          "Commented-out code belongs in version control history.",
          "Correct. It explains a deliberate trade-off.",
        ],
        explain: "Keep comments that give reasons, sources, warnings and trade-offs; delete restating and dead code.",
      },
      {
        type: "single",
        prompt: "`billing`, `emails` and `support` each compare `subscription.renewals[0].date` with today to decide whether an account has lapsed. Soon customers will be able to pause a subscription, which changes when an account lapses. Which change prepares the code best?",
        options: [
          "Export a shared constant for the position of the latest renewal",
          "Add `subscriptions.hasLapsed(accountId, today)` and call it",
          "Add `subscriptions.getRenewals(accountId)` and read the dates from it",
          "Add a `paused` field and check it in all three modules",
        ],
        answer: 1,
        feedback: [
          "The three modules would still read the renewal list and each apply the lapse rule themselves.",
          "Correct. The rule and the data shape live in one module, so pausing changes one place.",
          "A getter hides the property name but still hands out raw data for each caller to interpret.",
          "This spreads the new rule over three modules, and the next rule change will touch them all again.",
        ],
        explain: "Let the module that owns the data answer the question. Callers then depend on a stable function, not on a structure or a rule that is about to change.",
      },
      {
        type: "scenario",
        prompt: "The team can remove one import this week. Which one leaves the module graph with no cycles?",
        scenario: "Module graph: `loans -> members`, `loans -> fees`, `members -> notices`, `notices -> loans`, `notices -> members`.",
        options: ["`loans -> members`", "`notices -> loans`", "`members -> notices`", "`notices -> members`"],
        answer: 2,
        feedback: [
          "This breaks the three-module loop, but `members -> notices -> members` remains.",
          "This breaks the three-module loop, but `members` and `notices` still import each other.",
          "Correct. Both loops pass through this import, so removing it breaks them both.",
          "This breaks the two-module loop, but `loans -> members -> notices -> loans` remains.",
        ],
        explain: "There are two cycles: `loans -> members -> notices -> loans` and `members -> notices -> members`. The import they share is the one to remove, by moving code, extracting a module or inverting the dependency.",
      },
      {
        type: "order",
        prompt: "Order the parts of a Clean Architecture request from where it enters to where business rules are applied.",
        items: [
          "The web framework receives the HTTP request",
          "An HTTP adapter converts it into a plain input object",
          "A use case orchestrates the steps",
          "Entities apply the core business rules",
        ],
        explain: "Requests enter at the outer ring and are translated inwards; the rules at the centre never see the framework.",
      },
      {
        type: "scenario",
        prompt: "Which change fixes the dependency rule violation?",
        scenario: "A `bookShift` use case contains `const db = createPostgresClient(config)` and calls `db.query(...)` directly.",
        options: [
          "Move `createPostgresClient` into the entities ring",
          "Wrap the call in a try/catch inside the use case",
          "Define a port in the core and inject an adapter",
          "Keep it, but add a comment explaining the choice",
        ],
        answer: 2,
        feedback: [
          "Entities must not know about databases either; that moves the violation inwards.",
          "Error handling does not change which way the dependency points.",
          "Correct. The core owns the port; a database adapter in an outer ring implements it.",
          "A comment documents the violation without removing it.",
        ],
        explain: "Dependency inversion lets the core declare what it needs and outer-ring adapters provide it.",
      },
      {
        type: "multi",
        prompt: "Which are signs that a codebase has more architecture than it needs?",
        options: [
          "Ports with a single adapter and no test fake",
          "Business rules inside HTTP handlers",
          "Use cases that only forward to a repository",
          "Tests need a running database for simple rules",
          "Mapping code larger than the logic it serves",
        ],
        answers: [0, 2, 4],
        feedback: [
          "Correct. The port's flexibility is never used.",
          "This is a sign of too little structure.",
          "Correct. A pass-through layer adds indirection without logic.",
          "This is a sign of too little structure.",
          "Correct. The cost of boundaries exceeds what they protect.",
        ],
        explain: "Too much structure shows as unused flexibility and pass-through layers; too little shows as rules mixed into I/O.",
      },
      {
        type: "single",
        prompt: "Why run one contract test suite against both the in-memory fake and the real storage adapter?",
        options: [
          "It makes the real adapter faster",
          "It removes the need for use-case tests",
          "The fake is held to real behaviour",
          "It lets the fake skip copying its data",
        ],
        answer: 2,
        feedback: [
          "Contract tests check behaviour; they do not change performance.",
          "Use-case tests still exist; the contract keeps their fake trustworthy.",
          "Correct. Shared tests stop the fake from drifting away from reality.",
          "The contract is what would catch a fake that skips copying.",
        ],
        explain: "Fakes are only useful if they match reality; one shared contract is how you know they do.",
      },
      {
        type: "single",
        prompt: "Which test survives a behaviour-preserving refactoring of a `returnTool` use case?",
        options: [
          "Asserting `findOpenLoan` was called before `chargeMember`",
          "Asserting the private helper `daysLate` was called once",
          "Asserting the internal `pending` array has two entries",
          "Asserting the returned fee and the stored loan state",
        ],
        answer: 3,
        feedback: [
          "Call order is internal and may change in a correct refactoring.",
          "Private helpers can be renamed or inlined without changing behaviour.",
          "Internal data structures are implementation details.",
          "Correct. The result and the stored state are the use case's promises.",
        ],
        explain: "Tests that assert on results, state read back through ports and required effects fail only when behaviour changes.",
      },
      {
        type: "single",
        prompt: "A team gets the same review comment, \"don't import the database client in use cases\", on many pull requests. What should they do?",
        options: [
          "Add it to the review checklist in bold",
          "Remind people at every stand-up",
          "Automate it as an import check in CI",
          "Stop reviewing use-case files",
        ],
        answer: 2,
        feedback: [
          "A checklist item still relies on someone noticing every time.",
          "Reminders fade, and new team members miss them.",
          "Correct. An objective, repeated rule is exactly what tools should enforce.",
          "That would let the violations through unchecked.",
        ],
        explain: "Recurring, objective review comments are candidates for automation, freeing reviewers for judgement.",
      },
      {
        type: "short",
        prompt: "You join a team whose codebase has 60 dependency-rule violations and no checks. Outline how you would make things better without stopping feature work.",
        modelAnswer: "Add an automated dependency-rule check and a cycle check to CI, record the existing 60 violations as a baseline, and fail the build only on new violations (a ratchet). Remove baseline entries as violations are fixed, ideally while people are already changing that code (the boy-scout rule), and track the baseline size as a trend the team reviews, without tying it to individual targets.",
        keyPoints: [
          "Automate the dependency-rule (and cycle) check in CI",
          "Baseline existing violations and fail only on new ones",
          "Fix old violations gradually in code already being changed",
          "Track the count as a team trend rather than an individual target",
        ],
      },
    ],
  },
};
