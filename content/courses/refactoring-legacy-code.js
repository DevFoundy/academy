export default {
  id: "refactoring-legacy-code",
  version: 1,
  status: "published",
  title: "Refactoring and Legacy Code",
  subtitle: "Change code you didn't write, safely and one small step at a time",
  summary:
    "Learn to read unfamiliar code, pin its behaviour with characterisation tests, break dependencies with seams, refactor in small safe steps, debug with evidence, and migrate large systems without a big-bang rewrite.",
  description: `Most professional programming is changing code that already exists. Often nobody fully understands that code, it has no tests, and its original authors have moved on. This course teaches a calm, repeatable way to work in that situation. You don't need heroics or a rewrite.

You will start by learning to read an unfamiliar codebase and name what is wrong with it. Then you build a safety net: characterisation tests that pin down what the code does today, and seams that let you test code that reads the clock, rolls dice or talks to the network. With the net in place, you practise the mechanics of refactoring in small, committed steps, and you learn to debug unfamiliar code with a scientific method, \`git bisect\` and the project's own history.

The last two modules scale up. You will migrate large systems with the strangler fig pattern, branch by abstraction, expand/contract changes and feature flags. You will also learn the team habits that make refactoring stick: prioritising debt with data, landing refactors that reviewers can trust, and writing down what you learned. The capstone has you rescue a realistically messy module and show the before and after.`,
  school: "programming",
  track: "Software Engineering",
  level: "intermediate",
  audience: "Developers who can write JavaScript and use Git, and who now need to change existing code without breaking it.",
  updated: "2026-12",
  tags: ["refactoring", "legacy code", "characterisation tests", "golden master", "seams", "code smells", "technical debt", "git bisect", "debugging", "strangler fig", "feature flags", "expand contract"],
  skills: [
    "Read and map an unfamiliar codebase quickly",
    "Pin existing behaviour with characterisation and golden-master tests",
    "Break hidden dependencies on time, randomness and I/O with seams",
    "Refactor in small, verified, committed steps",
    "Debug unfamiliar code with a scientific method and git bisect",
    "Migrate large systems incrementally with strangler fig, expand/contract and feature flags",
    "Prioritise technical debt with churn and complexity data",
  ],
  objectives: [
    "Explain what makes code legacy and decide when refactoring is, and is not, worth the cost",
    "Name common code smells and choose a refactoring that addresses each one",
    "Write characterisation tests that pin current behaviour, including its bugs",
    "Introduce seams to control time, randomness and I/O in code that was never designed for testing",
    "Apply refactorings such as extract function, guard clauses and value objects in small, reversible steps",
    "Find the cause of a defect with a reproduce-minimise-hypothesise loop, git bisect and git history",
    "Plan an incremental migration using strangler fig, branch by abstraction, expand/contract and feature flags",
    "Prioritise debt with hotspot data and land refactors that reviewers can verify",
  ],
  prerequisites: {
    courses: ["javascript-fundamentals", "git-and-github"],
    knowledge: [
      "Comfortable writing JavaScript functions, objects and arrays",
      "Able to commit, branch and read git log output",
      "Has written at least a few simple automated tests or assertions",
    ],
  },
  resources: [
    { title: "Refactoring catalog", url: "https://refactoring.com/catalog/", note: "Martin Fowler's online catalogue of named refactorings from the book Refactoring" },
    { title: "Strangler Fig Application", url: "https://martinfowler.com/bliki/StranglerFigApplication.html", note: "Martin Fowler's article that named the strangler fig approach to replacing a system gradually" },
    { title: "Branch By Abstraction", url: "https://martinfowler.com/bliki/BranchByAbstraction.html", note: "How to make a large change on the main branch behind an abstraction layer" },
    { title: "Parallel Change", url: "https://martinfowler.com/bliki/ParallelChange.html", note: "The expand, migrate and contract pattern for changing interfaces safely" },
    { title: "Feature Toggles (aka Feature Flags)", url: "https://martinfowler.com/articles/feature-toggles.html", note: "A detailed article on kinds of feature flags and how to manage them" },
    { title: "git-bisect documentation", url: "https://git-scm.com/docs/git-bisect", note: "Official reference for git bisect, including bisect run and its exit codes" },
    { title: "git-log documentation", url: "https://git-scm.com/docs/git-log", note: "Official reference, including the -S, -G and -L history search options" },
    { title: "git-blame documentation", url: "https://git-scm.com/docs/git-blame", note: "Official reference, including -w, -C and --ignore-revs-file" },
  ],
  glossary: [
    { term: "Legacy code", definition: "In Michael Feathers' definition, code without tests: code you cannot change with confidence, whatever its age." },
    { term: "Technical debt", definition: "A metaphor for the extra cost that past shortcuts add to every future change. The extra cost is the interest; fixing the shortcut repays the principal." },
    { term: "Refactoring", definition: "Changing the structure of code without changing its observable behaviour." },
    { term: "Code smell", definition: "A surface sign in code that often points to a deeper design problem, such as a very long function or duplicated logic." },
    { term: "Characterisation test", definition: "A test that records what code currently does, right or wrong, so you notice if a change alters it." },
    { term: "Golden master", definition: "A large recorded set of inputs and outputs from the current system, compared in full after every change." },
    { term: "Seam", definition: "A place where you can change what code does without editing the code at that place, for example by passing in a different clock." },
    { term: "Sprout", definition: "Adding new behaviour as a new, tested function or class that legacy code calls, instead of editing the legacy code inline." },
    { term: "Wrap", definition: "Adding behaviour before or after an existing function by wrapping it in a new function with the same signature." },
    { term: "Guard clause", definition: "An early return that handles a special case at the top of a function so the main path is not nested." },
    { term: "Value object", definition: "A small immutable object defined by its values, such as an amount of money with a currency." },
    { term: "git bisect", definition: "A Git command that binary-searches the commit history to find the commit that introduced a change in behaviour." },
    { term: "Strangler fig", definition: "Replacing a system gradually by routing more and more behaviour to new code until the old code can be removed." },
    { term: "Branch by abstraction", definition: "Making a large change on the main branch by first putting an abstraction in front of the old code, then switching implementations behind it." },
    { term: "Expand/contract", definition: "Changing an interface or schema in three steps: add the new form alongside the old, migrate every user, then remove the old form. Also called parallel change." },
    { term: "Feature flag", definition: "A runtime switch that turns a code path on or off without a new deployment." },
    { term: "Hotspot", definition: "A file that is both complex and changed often, so improving it pays back quickly." },
  ],
  modules: [
    {
      id: "understanding-legacy-code",
      title: "Understanding legacy code",
      summary: "What makes code legacy, how to read a codebase you have never seen, and how to name what is wrong with it.",
      lessons: [
        {
          id: "what-makes-code-legacy",
          title: "What makes code legacy",
          objectives: [
            "Define legacy code as code without a safety net, not simply old code",
            "Explain technical debt in terms of interest paid on each change",
            "Decide when refactoring is worth it and when to leave code alone",
          ],
          body: `It is your second week on a team that runs an online grocery shop. A product manager asks for a small change: students should get 10% off their delivery fee. The delivery fee is calculated in a 400-line function written six years ago by someone who has since left. It has no tests. Three other pages call it. You could make the change in ten minutes, but you have no way to know what else you might break.

That feeling of "I can change it, but I can't tell whether I broke something" is what legacy code really is.

## Legacy means "no safety net", not "old"

In *Working Effectively with Legacy Code*, Michael Feathers defines legacy code simply as code without tests. The definition is deliberately blunt. Age doesn't matter: code written last month with no tests is already legacy, and a ten-year-old module with a fast, trustworthy test suite is not. What matters is whether you get **feedback** when you change it.

Feathers contrasts two ways of working. In **edit and pray**, you read carefully, make the change, and hope. In **cover and modify**, you first put tests around the area you will change, then change it, and the tests tell you whether anything else moved. Most of this course is about getting from the first mode to the second when the code fights you.

\`\`\`text
  cover and modify

  +-----------+    +-----------+    +-----------+
  | pin what  | -> |  change   | -> | run pins  |
  | it does   |    |  one step |    | all pass? |
  +-----------+    +-----------+    +-----+-----+
        ^                                 |
        +------------- yes: commit -------+
\`\`\`

## Technical debt: interest is paid on change

Ward Cunningham introduced the **technical debt** metaphor. A shortcut, such as copying a rule instead of sharing it, is like borrowing money. You ship sooner, but you pay **interest** every time you work in that area: extra reading, extra places to update, extra bugs. Paying back the **principal** means fixing the shortcut.

The metaphor has a consequence people often miss. Interest is only paid when you *touch* the code. A messy module that nobody has changed in three years costs almost nothing. A slightly messy module that changes every week costs a lot. A quick estimate makes this concrete:

\`\`\`javascript
function yearlyInterest(extraHoursPerChange, changesPerYear) {
  return extraHoursPerChange * changesPerYear;
}
var stableMess = yearlyInterest(6, 1);   // ugly, rarely touched
var busyModule = yearlyInterest(1.5, 40); // mildly messy, changed weekly
console.log("stable mess: " + stableMess + " hours a year");
console.log("busy module: " + busyModule + " hours a year");
// Output:
// stable mess: 6 hours a year
// busy module: 60 hours a year
\`\`\`

The numbers are invented, but the shape is real. Effort spent on the busy module pays back ten times faster. Module 6 turns this into a method that uses your Git history.

## Refactoring is a means, not a goal

**Refactoring** means changing the structure of code without changing what it does. It is worth doing when it makes the *next change* cheaper or safer. That gives three healthy triggers:

- **Before a change:** restructure the area so the new feature fits cleanly. This is sometimes called preparatory refactoring.
- **During a change:** tidy what you touch, as long as you keep those tidy-ups separate from the behaviour change.
- **After a bug:** if a defect came from confusing code, clarify it while the reason is fresh.

## When not to refactor

- **Nobody will change it.** Stable code that works is a poor investment, however ugly it is.
- **It is about to be deleted or replaced.** Polishing code you are retiring is wasted effort.
- **You cannot verify the result.** If you have no tests and no way to add them yet, build the safety net first (Module 2). Refactoring blind is just editing.
- **You are mid-incident.** Fix the outage with the smallest possible change. Improve the code afterwards, with tests.

## Why not rewrite it?

A full rewrite looks tempting, because the new code will be clean. In practice, the old code encodes years of decisions, edge cases and bug fixes that nobody wrote down. A rewrite has to rediscover all of them while the old system keeps changing. Rewrites are not always wrong, but they are a large, risky bet. Module 5 shows how to replace a system gradually instead, so you never have to stop delivering.

## Common mistakes

- Treating "legacy" as an insult. Legacy code usually earns money; that is why it still exists.
- Refactoring the ugliest file instead of the file you need to change.
- Mixing a refactor and a feature in one commit, so nobody can tell which one broke production.`,
          keyTerms: [
            { term: "Legacy code", definition: "Code without tests, so you get no feedback when you change it." },
            { term: "Edit and pray", definition: "Changing code carefully and hoping nothing else broke, with no tests to tell you." },
            { term: "Cover and modify", definition: "Putting tests around code first, then changing it while the tests report any unintended change." },
            { term: "Technical debt", definition: "The extra cost that past shortcuts add to each future change in that area." },
          ],
          exercise: {
            type: "classify",
            title: "Refactor now, later or never?",
            prompt: "Sort each situation by the most sensible choice for a team with limited time.",
            categories: ["Refactor as part of the change", "Leave it alone for now"],
            items: [
              { text: "A messy pricing module you must change this sprint to add a new discount", category: "Refactor as part of the change" },
              { text: "An ugly CSV export that has not changed in four years and has no open bugs", category: "Leave it alone for now" },
              { text: "A payment adapter that is scheduled for deletion next month when the provider is replaced", category: "Leave it alone for now" },
              { text: "A function that confused you while fixing a bug, and will be edited again next week", category: "Refactor as part of the change" },
              { text: "The checkout code during a live outage, when you need the smallest fix possible", category: "Leave it alone for now" },
              { text: "A shared validation helper that three upcoming features will need to extend", category: "Refactor as part of the change" },
            ],
            explain: "Refactoring pays off where change is coming. Stable code, code about to be deleted and code in the middle of an incident are poor investments; code you are about to change, or will change again soon, is a good one.",
          },
          check: [
            {
              type: "single",
              prompt: "Which module best fits Michael Feathers' definition of legacy code?",
              options: [
                "A ten-year-old billing module with a fast, trusted test suite",
                "A service written last month that has no automated tests at all",
                "A module written in a language the team now considers old-fashioned",
                "Any code whose original author has left the company",
              ],
              answer: 1,
              feedback: [
                "Age alone does not make code legacy. Good tests mean you get feedback on every change.",
                "Correct. Without tests, you cannot change it with confidence, however new it is.",
                "The language is not the issue. The definition is about tests and feedback.",
                "Losing the author makes code harder to understand, but tests are what the definition is about.",
              ],
              explain: "Feathers defines legacy code as code without tests. The point is the missing feedback loop, not the age of the code.",
            },
            {
              type: "scenario",
              prompt: "Where should the team spend refactoring effort first?",
              scenario: "Module A is very messy but has changed twice in three years. Module B is only mildly messy, but it has changed in 45 commits this year and most new features touch it.",
              options: [
                "Module B, where the interest is paid most often",
                "Module A, the worst code in the codebase",
                "Neither: messy code should be rewritten from scratch",
                "Both equally, one file at a time in alphabetical order",
              ],
              answer: 0,
              feedback: [
                "Correct. Frequent change means every improvement pays back quickly.",
                "Module A is ugly, but rarely touched code charges very little interest.",
                "A rewrite is a large, risky bet and is rarely the first step.",
                "Spreading effort evenly ignores where the cost actually falls.",
              ],
              explain: "Technical debt interest is paid on change. Code that changes often is where refactoring pays back fastest.",
            },
          ],
          takeaways: [
            "Legacy code is code without a safety net; age is irrelevant.",
            "Technical debt charges interest only when you change the code.",
            "Refactor to make the next change cheaper, not for its own sake.",
            "Leave stable, soon-to-be-deleted or mid-incident code alone.",
          ],
        },
        {
          id: "reading-unfamiliar-code",
          title: "Reading an unfamiliar codebase",
          objectives: [
            "Find entry points and trace one request end to end",
            "Use scratch refactoring to understand code without committing to changes",
            "Keep notes that turn exploration into shared knowledge",
          ],
          body: `You have been asked to fix "points sometimes missing after checkout" in a repository with 600 files. Reading every file from the top would take weeks, and you would forget most of it. Experienced developers don't read a codebase like a book. They ask one question and follow one path.

## Start from a question, not from the top

A good exploration question is narrow and concrete: "What happens between the customer pressing *Pay* and points appearing on their account?" It tells you where to start (the pay button's handler) and when to stop (points are saved). Everything off that path can wait.

## Find the entry points

Every program has a few places where control enters from outside: HTTP routes, message handlers, scheduled jobs, command-line commands and UI event handlers. These are the doors into the building. Ways to find them quickly:

- Search for the text a user sees, such as an error message or button label, then follow its handler.
- Search for route definitions or job schedules (\`router.post\`, \`cron\`, \`on("message"\`).
- Read the start-up file and the build or deploy configuration, which name what runs.
- Run the program and watch the logs while you perform the action.

## Trace one request end to end

Once you have a door, follow one real request through it, writing down each hop as you go. Your notes for the points bug might end up looking like this:

\`\`\`text
 POST /checkout
     |
     v
 checkoutRoute()            routes/checkout.js
     |
     v
 placeOrder(cart, user)     services/orders.js
     |-- chargeCard()       payments/stripe.js
     |-- saveOrder()        db/orders.js
     '-- awardPoints()      rewards/points.js   <- suspect
            |
            '-- calcPoints()  reads Date, Math.random
\`\`\`

This map is worth more than the hours it took. It shows where the defect can and cannot be, and it is the first thing a teammate will want to see.

## Scratch refactoring

Sometimes a function is too tangled to understand by reading. Feathers suggests **scratch refactoring**: in a throwaway copy, rename variables, extract pieces into functions and delete dead branches, purely to understand the code. You are allowed to break things, because you will throw the copy away. A Git **worktree** is a handy throwaway copy: a second checkout of the same repository in its own folder.

\`\`\`bash
git worktree add --detach ../scratch-points
cd ../scratch-points
# rename, extract and delete freely to understand the code
cd -
git worktree remove --force ../scratch-points   # deletes the folder and every edit in it
\`\`\`

A scratch branch alone is not enough. Uncommitted edits follow you when you switch back to \`main\`, even if you then delete the branch.

What you keep is the understanding and your notes, never the code. Making real changes needs the safety net from Module 2.

## Ask the code questions it can answer

You can also ask the running program. For example, to learn what \`calcPoints\` returns for a few inputs, call it in a scratch script and print the results. If it reads the clock, you will notice that results change by day, which is itself a discovery worth writing down.

\`\`\`javascript
function legacyDiscount(total, code) {
  if (code == "STAFF") return total * 0.8;
  if (code == "WELCOME" && total > 20) return total - 5;
  return total;
}
var probes = [[50, "STAFF"], [15, "WELCOME"], [30, "WELCOME"], [30, "welcome"]];
for (var i = 0; i < probes.length; i++) {
  var p = probes[i];
  console.log(p[0] + " " + p[1] + " -> " + legacyDiscount(p[0], p[1]));
}
// Output:
// 50 STAFF -> 40
// 15 WELCOME -> 15
// 30 WELCOME -> 25
// 30 welcome -> 30
\`\`\`

The last probe teaches you something no comment said: codes are case-sensitive. Whether that is intended is a question for the product owner. It is not something to "fix" quietly.

## Keep notes as you go

Keep a running file, such as \`NOTES.md\`, outside the scratch copy so it survives when you delete that copy. Write down:

- the question you are answering;
- the map of hops, with file names;
- surprises ("codes are case-sensitive", "\`calcPoints\` also writes to the audit log");
- open questions and who might know the answer.

These notes become the module README you write in Module 6.

## Common mistakes

- Reading everything before doing anything. Breadth without a question rarely sticks.
- Trusting comments over code. A comment says what someone once intended; the code says what happens.
- Keeping scratch refactors. They were made without tests, so they don't belong in the main branch.
- Exploring alone for days. Ask a colleague for a twenty-minute tour; your map tells you what to ask.`,
          keyTerms: [
            { term: "Entry point", definition: "A place where control enters the program from outside, such as a route, job or event handler." },
            { term: "Scratch refactoring", definition: "Refactoring in a throwaway copy purely to understand code, then discarding the changes." },
            { term: "Probe", definition: "A small call to existing code with chosen inputs to observe what it really does." },
          ],
          exercise: {
            type: "order",
            title: "Trace a bug report into the code",
            prompt: "Put these exploration steps in a sensible order for the report \"points sometimes missing after checkout\".",
            items: [
              "Write down a narrow question: what happens between pressing Pay and points being saved?",
              "Find the entry point by searching for the checkout route or the Pay button handler",
              "Follow one request hop by hop and sketch the call map with file names",
              "Probe the suspect function with a few chosen inputs in a scratch script",
              "Record surprises and open questions in your notes",
              "Discard the scratch work and start the real change with tests in place",
            ],
            explain: "A question tells you where to start and stop. The entry point gives you the door, tracing gives you the map, probes confirm behaviour, and notes keep the knowledge. Scratch work is thrown away before real changes begin.",
          },
          check: [
            {
              type: "single",
              prompt: "What should happen to the code changes you make while scratch refactoring?",
              options: [
                "Merge them after a quick review by a teammate",
                "Commit them on main with a message saying they are experimental",
                "Discard them and keep only the notes",
                "Keep them on a long-lived branch for the next person",
              ],
              answer: 2,
              feedback: [
                "Scratch changes were made without tests to check them, and a quick review cannot replace that.",
                "Untested experimental code on main is exactly the risk this course teaches you to avoid.",
                "Correct. Scratch refactoring is a reading technique; the code is disposable.",
                "A stale branch quickly diverges from main and confuses whoever finds it.",
              ],
              explain: "Scratch refactoring helps you understand code by changing it freely. The changes were not verified, so you discard them and keep the notes.",
            },
            {
              type: "multi",
              prompt: "Which are good ways to find the entry point for a feature you have never seen? Select all that apply.",
              options: [
                "Search the code for an error message or label the user sees",
                "Read every file in alphabetical order until you reach it",
                "Look for route, job or event-handler definitions",
                "Run the feature and watch the logs while you use it",
                "Start from the oldest commit in the history",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Correct. User-visible text is a quick, reliable anchor into the code.",
                "Reading in file order has no connection to how the program runs.",
                "Correct. Routes, jobs and handlers are where control enters the program.",
                "Correct. Logs show which code actually runs for that action.",
                "The first commit shows how the project began, not where today's feature starts.",
              ],
              explain: "Entry points are where control enters from outside. User-visible text, route and handler definitions, and live logs all lead you to them quickly.",
            },
          ],
          takeaways: [
            "Explore with one narrow question, starting from an entry point.",
            "Trace one real request and sketch the map with file names.",
            "Scratch refactoring is for understanding; throw the code away.",
            "Write down surprises and open questions as you go.",
          ],
        },
        {
          id: "code-smells",
          title: "Code smells you can name",
          objectives: [
            "Recognise common code smells in realistic JavaScript",
            "Explain the change cost each smell causes",
            "Match a smell to a refactoring that addresses it",
          ],
          body: `A reviewer writes "this feels messy" on your pull request. That comment is hard to act on. "This function has feature envy: it reads five fields of \`order\` and none of its own" is something you can fix. Kent Beck coined the term **code smell** for this kind of name, and Martin Fowler's book *Refactoring* made it widely known. A smell is a surface sign that *often* points to a deeper problem. It isn't a rule violation, and sometimes the smell is fine.

Naming smells helps in three ways. You can discuss them precisely, you can search for them, and each one points towards known refactorings.

## Long function

A function that does many things at different levels of detail. You have to hold all of it in your head to change any of it.

\`\`\`javascript
function handleOrder(order) {
  // validate
  if (!order.items.length) return "empty";
  // total
  var total = 0;
  for (var i = 0; i < order.items.length; i++) total += order.items[i].price;
  // delivery
  var delivery = total >= 40 ? 0 : 4.99;
  // format receipt
  return "Total: " + (total + delivery).toFixed(2);
}
console.log(handleOrder({ items: [{ price: 12 }, { price: 9.5 }] }));
// Output:
// Total: 26.49
\`\`\`

Each comment marks a job that wants its own function. Comments that label sections are a strong hint. *Refactoring:* extract function.

## Duplicated code and shotgun surgery

The same rule appears in several places. When the rule changes, you must find and edit every copy. That chore is called **shotgun surgery**: one change forces many small edits across many files. Miss one copy and the copies drift apart, which is how a basket page and a receipt start disagreeing about a price.

*Refactoring:* extract the rule into one function and call it from every place.

## Feature envy

A function that is more interested in another object's data than its own.

\`\`\`javascript
function shippingLabel(order) {
  var c = order.customer;
  return c.firstName + " " + c.lastName + ", " + c.street + ", " + c.city + " " + c.postcode;
}
var ana = { firstName: "Ana", lastName: "Reyes", street: "4 Mill Rd", city: "Leeds", postcode: "LS2 7HY" };
console.log(shippingLabel({ customer: ana }));
// Output:
// Ana Reyes, 4 Mill Rd, Leeds LS2 7HY
\`\`\`

Everything here is about the customer's address. If the address format changes, the customer code is the natural place to look, but the logic lives somewhere else. *Refactoring:* move the function next to the data it uses.

## Primitive obsession

Using raw strings and numbers for ideas that have rules, such as money, dates, email addresses or postcodes. The rules ("money has two decimal places", "a postcode is upper case") then get re-implemented, slightly differently, wherever the value is used. *Refactoring:* introduce a value object (Module 3).

## Data clumps

The same group of values travels together everywhere: \`street, city, postcode\` or \`start, end, timezone\`. Each function takes all of them, and adding one more field means editing every signature. *Refactoring:* introduce a parameter object.

## A few more worth knowing

- **Long parameter list:** calls like \`create(a, b, true, false, null, 3)\` that nobody can read without opening the definition.
- **Divergent change:** one module changes for many unrelated reasons. It is the opposite of shotgun surgery.
- **Global mutable state:** values any code can change at any time, so you can't reason about a function on its own.
- **Comments as deodorant:** a long comment explaining confusing code, where clearer code would remove the need for it. Naming and comment craft belong to [Clean Architecture and Maintainable Code](#/course/clean-architecture-maintainable-code).

## When a smell is fine

A smell is a prompt to look, not an order to change. A long function that is a flat list of twenty field mappings can be perfectly readable. Duplication between two pieces of code that only *look* alike, but change for different reasons, is often better left alone. Merging them couples two things that should evolve separately. Ask what the smell costs the *next change*. If the answer is "nothing", move on.

## Common mistakes

- Using smell names as insults in review instead of as shared vocabulary.
- Fixing every smell in a file at once, in one huge commit.
- Removing duplication that is only accidental, so two unrelated rules become tied together.`,
          keyTerms: [
            { term: "Code smell", definition: "A surface sign in code that often, but not always, points to a deeper design problem." },
            { term: "Shotgun surgery", definition: "A smell where one logical change forces many small edits across many places." },
            { term: "Feature envy", definition: "A smell where a function uses another object's data more than its own." },
            { term: "Primitive obsession", definition: "Using raw strings and numbers for domain ideas that have their own rules." },
          ],
          exercise: {
            type: "match",
            title: "Match each smell to its symptom",
            prompt: "Match each code smell to the symptom you would notice while changing code.",
            pairs: [
              ["Shotgun surgery", "Changing the VAT rate means editing seven files"],
              ["Feature envy", "A report function reads six fields of the invoice and none of its own"],
              ["Data clumps", "start, end and timezone are passed together to eleven functions"],
              ["Primitive obsession", "Prices are plain numbers and rounding is done differently on each page"],
              ["Long function", "You scroll three screens and see comments like // step 4: save"],
            ],
            explain: "Each smell has a typical symptom. Naming it points towards a refactoring: centralise the rule, move the function, introduce a parameter object, introduce a value object, or extract functions.",
          },
          check: [
            {
              type: "scenario",
              prompt: "Which smell is this, and what is the usual first refactoring?",
              scenario: "Free-delivery rules appear in the basket page, the checkout API and the receipt email. Last month the threshold changed from 40 to 45, and only two of the three copies were updated.",
              options: [
                "Feature envy: move the rule into the customer object",
                "Global state: freeze the threshold in a constant on window",
                "Long parameter list: add a parameter object for it",
                "Shotgun surgery from duplicated rules: extract one shared function",
              ],
              answer: 3,
              feedback: [
                "The rule is not about customer data, and moving it would not remove the copies.",
                "A global constant would share the number but not the logic around it.",
                "The parameters are not the problem; the rule itself is copied.",
                "Correct. One rule in three places forces edits in three places; centralising it removes the drift.",
              ],
              explain: "One change requiring edits in many places is shotgun surgery, here caused by duplication. Extracting the rule into one function means the next change happens once.",
            },
            {
              type: "single",
              prompt: "Two functions look nearly identical, but one formats invoices for tax law and the other formats packing slips for the warehouse. What is the best default?",
              options: [
                "Merge them now: duplicated code is always a smell",
                "Keep them separate, even though the code looks similar",
                "Delete the packing-slip function and use the invoice one",
                "Add a boolean flag to one function and remove the other",
              ],
              answer: 1,
              feedback: [
                "Duplication that is only accidental is often better left alone, and merging would couple tax rules to the warehouse.",
                "Correct. Similar code with different reasons to change should usually stay separate.",
                "The two serve different users and will diverge; deleting one forces them together.",
                "A boolean flag creates a function with two jobs and makes both harder to change.",
              ],
              explain: "Smells are prompts, not orders. Code that only looks alike but changes for different reasons is better kept apart.",
            },
          ],
          takeaways: [
            "Smell names turn vague discomfort into something you can discuss and fix.",
            "Each smell suggests a refactoring, such as extract function or introduce a value object.",
            "A smell matters when it makes the next change more expensive.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A teammate says, \"This module is from 2016, so it's legacy and we should rewrite it.\" What is the most useful response?",
            options: [
              "Agree: code older than five years should be replaced",
              "Suggest converting it to the newest framework first",
              "Ask whether it has tests and how often it changes",
              "Propose freezing it so nobody can change it again",
            ],
            answer: 2,
            feedback: [
              "Age is not the problem; well-tested old code can be easy to change.",
              "Changing frameworks is a rewrite under another name and doesn't address the missing safety net.",
              "Correct. Tests decide whether it is risky to change, and change frequency decides whether improving it pays off.",
              "Freezing ignores the business need to change it and helps nobody.",
            ],
            explain: "Legacy is about missing feedback, and the value of refactoring depends on how often code changes. Those two facts guide the decision, not age.",
          },
          {
            type: "multi",
            prompt: "Which situations are good reasons to postpone refactoring a messy area? Select all that apply.",
            options: [
              "The code is scheduled for removal next month",
              "You are applying an urgent fix during an outage",
              "You need to add a feature to it this week",
              "It works and nobody plans to change it",
              "There are no tests and no way to check the result yet",
            ],
            answers: [0, 1, 3, 4],
            feedback: [
              "Correct. Effort on code you are about to delete is wasted.",
              "Correct. During an incident, make the smallest fix and improve the code later.",
              "Upcoming change is the strongest reason *to* refactor, often before adding the feature.",
              "Correct. Stable code that works is a poor investment, however messy it is.",
              "Correct. Build a safety net first. Refactoring without one is just editing.",
            ],
            explain: "Postpone refactoring when the code is going away or nobody will change it, when you are firefighting, or when you can't yet verify behaviour. Upcoming change is the main reason to do it.",
          },
          {
            type: "fill",
            prompt: "A smell where one logical change forces many small edits in many files is called shotgun ____.",
            accept: ["surgery", "shotgun surgery"],
            explain: "Shotgun surgery usually comes from duplicated rules or a concept spread across modules.",
          },
          {
            type: "debug",
            prompt: "This label function shows feature envy, but it also has a bug: the postcode is missing from the output. Click the faulty line.",
            language: "javascript",
            code: "function deliveryLabel(order) {\n  var a = order.customer.address;\n  var fields = [\"street\", \"city\", \"country\"];\n  return fields.map(function (f) { return a[f]; }).join(\", \");\n}\nconsole.log(deliveryLabel({ customer: { address: { street: \"9 Elm St\", city: \"York\", postcode: \"YO1 6GA\", country: \"UK\" } } }));",
            answerLine: 3,
            fix: "var fields = [\"street\", \"city\", \"postcode\", \"country\"];",
            explain: "The list of fields leaves out postcode, so the label omits it. The return line prints whatever the list names, so it is correct as it is. Moving this function onto the address object would also fix the feature envy.",
          },
          {
            type: "order",
            prompt: "Put these steps for exploring an unfamiliar feature in a sensible order.",
            items: [
              "Write a narrow question about the behaviour you need to understand",
              "Find an entry point such as a route or handler",
              "Trace one request and sketch the call map",
              "Probe suspect functions with chosen inputs",
              "Write surprises and open questions in your notes",
            ],
            explain: "A question focuses the search, the entry point and trace give you a map, probes confirm behaviour, and notes preserve what you learned.",
          },
          {
            type: "scenario",
            prompt: "Which smell best describes this code?",
            scenario: "Functions across the codebase take `amount` as a plain number. Some round with `Math.round(x * 100) / 100`, some use `toFixed(2)`, and one rounds down. Customers occasionally see totals that differ by a penny between pages.",
            options: [
              "Primitive obsession around money values and rounding",
              "Long parameter list",
              "Divergent change in the pricing module",
              "Comments used as deodorant",
            ],
            answer: 0,
            feedback: [
              "Correct. A raw number stands in for money, and each place re-implements its rules differently.",
              "The functions take few parameters; the issue is what kind of value they pass.",
              "Divergent change is one module changing for many reasons; here the rule is scattered instead.",
              "The scenario does not mention comments at all.",
            ],
            explain: "Representing money as a plain number lets each caller invent its own rounding. A Money value object puts the rule in one place.",
          },
        ],
      },
    },
    {
      id: "building-a-safety-net",
      title: "Building a safety net",
      summary: "Pin today's behaviour with characterisation tests, break hidden dependencies with seams, and add features without editing fragile code.",
      lessons: [
        {
          id: "characterisation-tests",
          title: "Characterisation and golden-master tests",
          objectives: [
            "Write a characterisation test by recording what code actually does",
            "Explain why characterisation tests pin bugs as well as correct behaviour",
            "Build a golden master from many generated inputs",
          ],
          body: `You need to change a shipping-cost function that nobody fully understands. There is no specification, and the people who wrote it have left. You can't write tests for what the code *should* do, because nobody knows. But you can write tests for what it *does* do today.

That is a **characterisation test**, a term from Michael Feathers. It describes current behaviour, right or wrong, so that you notice if a change alters it. This lesson is about the technique specific to legacy code. It doesn't cover general test design or test-driven development, and the examples use a tiny check helper, so you don't need a test runner to follow along.

## The recipe

1. Call the code with an input.
2. Assert something you know is wrong, such as \`0\` or \`"?"\`.
3. Run the test and read the failure, which tells you the actual value.
4. Paste the actual value into the test. It now passes and pins that behaviour.
5. Repeat with inputs that exercise each branch you can see.

Here is the function, with a tiny check helper so you can see the loop:

\`\`\`javascript
function shippingCost(weightKg, zone, express) {
  var cost = 3.5;
  if (weightKg > 2) cost += (weightKg - 2) * 1.2;
  if (zone == "EU") cost = cost * 1.8;
  else if (zone == "INTL") cost = cost * 3;
  if (express) cost += 6;
  if (weightKg > 30) cost = 0;
  return Math.round(cost * 100) / 100;
}
function check(name, actual, expected) {
  console.log((actual === expected ? "PASS " : "FAIL ") + name + ": got " + actual);
}
check("light UK parcel", shippingCost(0.5, "UK", false), 0);   // a deliberate guess
check("heavy EU express", shippingCost(10, "EU", true), 29.58);  // pasted after a run
check("over 30 kg", shippingCost(31, "UK", false), 0);          // pinned, looks wrong
check("lower-case zone", shippingCost(2.5, "eu", false), 4.1);  // pinned, looks wrong
// Output:
// FAIL light UK parcel: got 3.5
// PASS heavy EU express: got 29.58
// PASS over 30 kg: got 0
// PASS lower-case zone: got 4.1
\`\`\`

The first check fails on purpose. Its message tells you the real value, \`3.5\`, which you then paste in. The guess was a way of asking the code.

## Pin the bugs too

Two of these results look wrong. Parcels over 30 kg ship free, and a lower-case \`"eu"\` is charged the UK price. It is tempting to "correct" the expected values. Don't. Your job right now is to detect *change*. Customers, other code, or a finance report might depend on the current behaviour, even if it is a bug.

Instead:

- Pin the current value and name the test so the oddity is visible ("over 30 kg ships free, suspected bug").
- Write the question down and ask the product owner.
- If it is a bug, fix it later in its own commit. Change the test and the code together, so the history shows a deliberate behaviour change.

## Golden master: many cases at once

Writing checks one at a time is slow when a function has many inputs. A **golden master** records the output for a large, systematic set of inputs and compares the whole set after every change. Some people call this an approval test or a snapshot test.

\`\`\`javascript
function shippingCost(weightKg, zone, express) {
  var cost = 3.5;
  if (weightKg > 2) cost += (weightKg - 2) * 1.2;
  if (zone == "EU") cost = cost * 1.8;
  else if (zone == "INTL") cost = cost * 3;
  if (express) cost += 6;
  if (weightKg > 30) cost = 0;
  return Math.round(cost * 100) / 100;
}
var lines = [];
var weights = [0.5, 2, 2.5, 10, 31];
var zones = ["UK", "EU", "INTL", "uk"];
for (var w = 0; w < weights.length; w++) {
  for (var z = 0; z < zones.length; z++) {
    for (var e = 0; e < 2; e++) {
      var args = [weights[w], zones[z], e === 1];
      lines.push(args.join("|") + " => " + shippingCost(args[0], args[1], args[2]));
    }
  }
}
function fingerprint(text) {
  var h = 0;
  for (var i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) % 1000000007;
  return h;
}
console.log(lines.length + " cases");
console.log(lines[13]);
console.log("fingerprint " + fingerprint(lines.join("\\n")));
// Output:
// 40 cases
// 2|INTL|true => 16.5
// fingerprint 766379595
\`\`\`

In a real project you would save \`lines\` to a file, commit it, and have the test compare the new output with the saved file line by line, so a failure shows exactly which cases changed. The fingerprint here is just a compact way to show "same or different".

This Node script makes the line-by-line comparison. Two sample lines stand in for the full \`lines\` array:

\`\`\`javascript
// golden.test.js  save or replace the master: node golden.test.js --update
var fs = require("fs");

function compareWithMaster(lines, file) {
  if (process.argv.includes("--update")) {
    fs.writeFileSync(file, lines.join("\\n") + "\\n");
    console.log("saved " + lines.length + " cases");
    return;
  }
  var saved = fs.readFileSync(file, "utf8").trimEnd().split(/\\r?\\n/);
  var changed = 0;
  for (var i = 0; i < Math.max(saved.length, lines.length); i++) {
    if (saved[i] === lines[i]) continue;
    changed++;
    console.log("saved: " + saved[i] + "\\n  now: " + lines[i]);
  }
  console.log(changed + " cases changed");
  if (changed > 0) process.exitCode = 1; // makes the test run fail
}

compareWithMaster(["2|UK|true => 9.5", "31|UK|true => 0"], "golden.txt");
\`\`\`

Run it once with \`--update\` and commit \`golden.txt\`. After that, run it without the flag, which only compares. Use \`--update\` again only for a deliberate behaviour change, never to make a refactoring pass.

Choose inputs on purpose. Use the boundaries you can see in the code (2 kg, 30 kg), each branch (every zone, express on and off), and odd values real data contains (lower case, zero, empty).

## Limits of characterisation tests

- **They pin what you thought to try.** Untested inputs can still change. Look for branches your inputs never reach.
- **They can pin too much.** A golden master that includes timestamps or random IDs fails on every run. Make those deterministic first, with seams (next lesson).
- **They are scaffolding.** Once the code is clean, replace the broadest snapshots with focused tests that name the rules.

## Common mistakes

- "Fixing" expected values to what the code should do, then fixing the code in the same step. You lose the ability to tell refactoring from behaviour change.
- Characterising the whole system when you only need to change one function. Pin the area you will touch.
- Keeping a giant snapshot nobody reads, where updating it becomes a reflex rather than a decision.`,
          keyTerms: [
            { term: "Characterisation test", definition: "A test that records what code currently does so you notice any change, whether or not the behaviour is correct." },
            { term: "Golden master", definition: "A saved set of outputs for many inputs, compared in full after every change." },
            { term: "Pinning", definition: "Recording current behaviour in a test so that any change to it is detected." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build a characterisation helper",
            prompt: "Write `characterise(fn, cases)`. Each case is an array of arguments. Return an array of strings, one per case, in the form `JSON.stringify(args) + \" => \" + JSON.stringify(result)`. If the call throws, record `JSON.stringify(args) + \" => throws \" + error.message` instead, and carry on with the next case.",
            starter: "function characterise(fn, cases) {\n  var out = [];\n  // call fn with each case's arguments and record the result\n  return out;\n}",
            solution: "function characterise(fn, cases) {\n  var out = [];\n  for (var i = 0; i < cases.length; i++) {\n    var args = cases[i];\n    var label = JSON.stringify(args);\n    try {\n      out.push(label + \" => \" + JSON.stringify(fn.apply(null, args)));\n    } catch (e) {\n      out.push(label + \" => throws \" + e.message);\n    }\n  }\n  return out;\n}",
            tests: [
              { name: "records a result", check: "characterise(function (a, b) { return a + b; }, [[1, 2]])[0] === \"[1,2] => 3\"" },
              { name: "one line per case", check: "characterise(function (a) { return a; }, [[1], [2], [3]]).length === 3" },
              { name: "quotes string results", check: "characterise(function (s) { return s.trim(); }, [[' a ']])[0] === '[\" a \"] => \"a\"'" },
              { name: "records thrown errors and continues", check: "characterise(function (x) { if (x < 0) throw new Error('negative'); return x; }, [[-1], [4]]).join('|') === '[-1] => throws negative|[4] => 4'" },
            ],
            hints: [
              "Use fn.apply(null, args) to call a function with an array of arguments.",
              "Wrap each call in try/catch so one failing case does not stop the rest.",
            ],
          },
          check: [
            {
              type: "scenario",
              prompt: "What should the characterisation test assert?",
              scenario: "You are pinning `roundPrice(19.999)`. It returns `19.99`. You are fairly sure the business wants `20.00`, but nobody has confirmed it.",
              options: [
                "Assert 20.00, then change the code until the test passes",
                "Assert that the result is roughly 20 within a tolerance of 0.01",
                "Skip this input until the rule has been confirmed",
                "Pin 19.99 and flag it as a suspected bug",
              ],
              answer: 3,
              feedback: [
                "That mixes a behaviour change into your safety net, and the fix is unconfirmed.",
                "A tolerance hides exactly the difference you need to notice.",
                "Skipping leaves the suspicious path unprotected while you refactor.",
                "Correct. Pin current behaviour, make the oddity visible, and get a decision before changing it.",
              ],
              explain: "Characterisation tests detect change. Pin what the code does today, flag it, and change it later in a deliberate, separate commit.",
            },
            {
              type: "single",
              prompt: "Your golden master fails on every run, even with no code changes. What is the most likely cause?",
              options: [
                "The inputs were chosen at code boundaries",
                "Its output includes timestamps or random IDs",
                "The saved file was committed to version control",
                "The function has too many branches to snapshot",
              ],
              answer: 1,
              feedback: [
                "Boundary inputs are good practice and produce stable outputs.",
                "Correct. Non-deterministic values change every run; control them with seams first.",
                "Committing the master is normal and makes changes reviewable.",
                "Branch count affects how many cases you need, not whether they are stable.",
              ],
              explain: "Timestamps, random IDs and other non-deterministic outputs make snapshots flaky. Make them deterministic before you rely on the snapshot.",
            },
          ],
          takeaways: [
            "A characterisation test records what code does, not what it should do.",
            "Pin suspected bugs as they are, flag them, and fix them later in a separate commit.",
            "A golden master compares many systematic cases at once.",
          ],
        },
        {
          id: "seams-and-dependencies",
          title: "Seams: breaking hidden dependencies",
          objectives: [
            "Identify hidden dependencies on time, randomness and I/O",
            "Introduce a seam with a parameter or an injected object while keeping existing callers working",
            "Choose between parameterising a method and parameterising a constructor",
          ],
          body: `Here is a function you need to test:

\`\`\`javascript
function happyHourPrice(price) {
  var hour = new Date().getHours();
  if (hour >= 17 && hour < 19) return price * 0.5;
  return price;
}
\`\`\`

Its result depends on when you run the test. A test written at 10:00 passes; the same test at 17:30 fails. The function has a **hidden dependency**: it reaches out and grabs the clock instead of being given it. Randomness (\`Math.random\`), the network, files, databases and global variables cause the same problem. You can't control them from a test, so you can't pin behaviour.

## What a seam is

Michael Feathers defines a **seam** as a place where you can alter behaviour in your program without editing in that place. Every seam has an **enabling point**: the place where you decide which behaviour to use. If \`happyHourPrice\` asked for a clock, the call site would be the enabling point. Production passes the real clock, and a test passes a fixed one.

\`\`\`text
 before                      after

 happyHourPrice(price)       happyHourPrice(price, clock)
       |                            |
       v                            v
  new Date()  (hidden)        clock.now()  <- seam
                                    |
                       +------------+------------+
                       |                         |
                 real clock                fixed clock
                 (production)              (tests)
\`\`\`

## Parameterise the method, keeping a default

The smallest seam adds a parameter and keeps the old behaviour as the default, so every existing caller still works unchanged.

\`\`\`javascript
function isHappyHour(clock) {
  clock = clock || { now: function () { return new Date(); } };
  var hour = clock.now().getHours();
  return hour >= 17 && hour < 19;
}
function fixedClock(year, month, day, hour, minute) {
  return { now: function () { return new Date(year, month - 1, day, hour, minute); } };
}
console.log(isHappyHour(fixedClock(2026, 3, 6, 17, 30)));
console.log(isHappyHour(fixedClock(2026, 3, 6, 19, 0)));
console.log(isHappyHour(fixedClock(2026, 3, 6, 16, 59)));
// Output:
// true
// false
// false
\`\`\`

Tests can now probe the boundaries (16:59, 17:00, 18:59, 19:00) on any day, at any time.

One trap: \`getHours()\` and \`getDay()\` use the *local* time zone of the machine. A test that builds a date from a UTC string such as \`"2026-03-06T17:30:00Z"\` can pass on your laptop and fail on a build server in another zone. Build test dates in the same way the code reads them, or make the zone explicit. A date-only string such as \`new Date("2026-06-01")\` is also read as midnight UTC. For local midnight, use \`new Date(2026, 5, 1)\` (months count from 0).

Randomness gets the same treatment. Pass in the random function, and in tests give it a fixed sequence:

\`\`\`javascript
function pickWinner(entries, random) {
  random = random || Math.random;
  return entries[Math.floor(random() * entries.length)];
}
function sequence(values) {
  var i = 0;
  return function () { return values[i++]; };
}
var fake = sequence([0, 0.5, 0.99]);
var names = ["Ana", "Bo", "Chen"];
console.log(pickWinner(names, fake) + " " + pickWinner(names, fake) + " " + pickWinner(names, fake));
// Output:
// Ana Bo Chen
\`\`\`

## Parameterise the constructor: object seams

When several methods of an object use the same dependency, pass it in once, through the constructor. Feathers calls this an **object seam**: the code calls a method on an object, and you choose which object.

\`\`\`javascript
function OrderService(store) {
  this.store = store;
}
OrderService.prototype.place = function (order) {
  if (!order.items.length) return "rejected";
  this.store.save(order);
  return "saved " + order.id;
};
var saved = [];
var fakeStore = { save: function (o) { saved.push(o.id); } };
var service = new OrderService(fakeStore);
console.log(service.place({ id: "A1", items: [1] }));
console.log(service.place({ id: "A2", items: [] }));
console.log("store saw: " + saved.join(","));
// Output:
// saved A1
// rejected
// store saw: A1
\`\`\`

The fake store records what was saved, so the test can check the interaction without a database. In a typed language you would first **extract an interface** (a declared \`Store\` type with a \`save\` method) so the real and fake stores are interchangeable. In JavaScript, any object with a \`save\` method will do, but write down which methods the code relies on.

## Other dependency-breaking moves

- **Subclass and override:** move the awkward call into its own method, then override that method in a test subclass. Useful when you can't change the constructor's callers yet.
- **Wrap a global:** replace direct use of a global, such as a configuration object, with a function you can substitute.
- **Extract the pure part:** move the calculation into a function that takes plain values, and leave only the I/O in the original. This is the cleanest result, and it is a design habit covered in [Clean Architecture and Maintainable Code](#/course/clean-architecture-maintainable-code).

## When not to use it

Don't inject everything "just in case". A seam you never use in a test is complexity with no payoff. Add one where a test needs control, starting with time, randomness and I/O.

## Common mistakes

- Adding a clock parameter but still calling \`new Date()\` elsewhere in the same function, so the test controls only some of the time readings.
- Writing fakes that behave differently from the real dependency, for example a fake store that never fails. Tests then pass against behaviour production never has.
- Inserting the new parameter before existing ones, which silently breaks every caller. Add it at the end, with a default.`,
          keyTerms: [
            { term: "Seam", definition: "A place where you can change what code does without editing the code at that place." },
            { term: "Enabling point", definition: "The place where you choose which behaviour a seam uses, such as the call site that passes a clock." },
            { term: "Hidden dependency", definition: "Something a function reaches out and uses, such as the clock, without receiving it as an input." },
            { term: "Object seam", definition: "A seam where code calls a method on an object you can substitute, often passed in through the constructor." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Put a clock seam into a late fee",
            prompt: "`lateFee(dueIso)` reads the real clock, so it can't be tested. Add a second parameter `clock` (an object with a `now()` method returning a Date). Keep the real clock as the default for existing callers. The rules stay the same: no fee for the first 7 days after the due date, then 0.5 per day, capped at 20.",
            starter: "function lateFee(dueIso) {\n  var now = new Date();\n  var days = Math.floor((now.getTime() - new Date(dueIso).getTime()) / 86400000);\n  if (days <= 7) return 0;\n  return Math.min(20, (days - 7) * 0.5);\n}",
            solution: "function lateFee(dueIso, clock) {\n  clock = clock || { now: function () { return new Date(); } };\n  var now = clock.now();\n  var days = Math.floor((now.getTime() - new Date(dueIso).getTime()) / 86400000);\n  if (days <= 7) return 0;\n  return Math.min(20, (days - 7) * 0.5);\n}",
            tests: [
              { name: "no fee inside the grace period", check: "lateFee('2026-03-01', { now: function () { return new Date('2026-03-05T00:00:00Z'); } }) === 0" },
              { name: "fee starts on day 8", check: "lateFee('2026-03-01', { now: function () { return new Date('2026-03-08T00:00:00Z'); } }) === 0 && lateFee('2026-03-01', { now: function () { return new Date('2026-03-09T00:00:00Z'); } }) === 0.5" },
              { name: "0.5 per day after 7 days", check: "lateFee('2026-03-01', { now: function () { return new Date('2026-03-11T00:00:00Z'); } }) === 1.5" },
              { name: "capped at 20", check: "lateFee('2026-03-01', { now: function () { return new Date('2026-12-01T00:00:00Z'); } }) === 20" },
              { name: "existing callers still work", check: "typeof lateFee('2020-01-01') === 'number'" },
            ],
            hints: [
              "Add `clock` as the second parameter and replace `new Date()` with `clock.now()`.",
              "Default it with `clock = clock || { now: function () { return new Date(); } };`.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In `isHappyHour(clock)`, where is the enabling point of the seam?",
              options: [
                "At each call site, where a real or fake clock is passed",
                "Inside isHappyHour, where clock.now() is called",
                "In the Date constructor provided by the JavaScript runtime",
                "In the test runner's configuration file",
              ],
              answer: 0,
              feedback: [
                "Correct. The caller decides which clock to pass, so that is where behaviour is chosen.",
                "That is the seam itself: the place whose behaviour can vary.",
                "The runtime's Date is what the seam lets you avoid depending on directly.",
                "The test runner plays no part in choosing the clock.",
              ],
              explain: "The seam is where behaviour can vary; the enabling point is where you choose the behaviour. For a parameter seam, that is the call site.",
            },
            {
              type: "multi",
              prompt: "Which of these are hidden dependencies that usually need a seam before you can pin behaviour? Select all that apply.",
              options: [
                "A call to Math.random() inside a discount function",
                "A parameter named total that the caller passes in",
                "A direct read of new Date() to decide opening hours",
                "A local variable used as a loop counter",
                "A call that writes to the production database",
              ],
              answers: [0, 2, 4],
              feedback: [
                "Correct. Random values change every run, so outputs can't be pinned.",
                "A parameter is already controlled by the caller; it is not hidden.",
                "Correct. The result depends on when the test runs.",
                "A local loop counter is fully determined by the code itself.",
                "Correct. Tests must not depend on, or change, a real database.",
              ],
              explain: "Time, randomness and I/O are the classic hidden dependencies. Parameters and local variables are already under the code's or the caller's control.",
            },
          ],
          takeaways: [
            "Hidden dependencies on time, randomness and I/O make behaviour impossible to pin.",
            "A seam lets you change behaviour without editing that spot; the enabling point is where you choose.",
            "Add a parameter with a default, or inject through the constructor, so existing callers keep working.",
          ],
        },
        {
          id: "sprout-and-wrap",
          title: "Adding features safely: sprout and wrap",
          objectives: [
            "Add behaviour with a sprouted function that is tested on its own",
            "Add behaviour before or after existing code by wrapping it",
            "Judge when sprouting is a sensible stopgap and when it leaves a mess",
          ],
          body: `Sometimes you can't get tests around a function today. Maybe it is 300 lines long, reads from five globals and calls the payment provider. But the feature is due this week. Editing the middle of that function blind is risky. Feathers describes two techniques for this situation: **sprout** and **wrap**. Both let you write the *new* code with tests, while touching the old code as little as possible.

## Sprout: grow new code beside the old

Suppose a legacy invoice job sends an email for every order. The new requirement is to skip orders with a total of zero, because free sample orders confuse customers.

\`\`\`javascript
function sendInvoices(orders, mailer) {
  // ...150 untested lines of formatting and tax logic...
  for (var i = 0; i < orders.length; i++) {
    mailer.send(orders[i].email, "Invoice " + orders[i].id);
  }
}
\`\`\`

With **sprout method**, you write the new logic as a separate, tested function. Then you add a single line to the legacy code that calls it.

\`\`\`javascript
// New, tested in isolation
function invoiceable(orders) {
  return orders.filter(function (o) { return o.total !== 0; });
}
// Legacy function: one new line
function sendInvoices(orders, mailer) {
  orders = invoiceable(orders);
  for (var i = 0; i < orders.length; i++) {
    mailer.send(orders[i].email, "Invoice " + orders[i].id);
  }
}
var sent = [];
var fakeMailer = { send: function (to, subject) { sent.push(subject); } };
sendInvoices([
  { id: 1, total: 9.5, email: "a@x.test" },
  { id: 2, total: 0, email: "b@x.test" },
], fakeMailer);
console.log(sent.join(", "));
// Output:
// Invoice 1
\`\`\`

The new rule lives in one small function with its own tests. The risky edit in the legacy code is a single line you can read and review. When the new logic needs state or several helpers, grow a new object instead. That is **sprout class**.

## Wrap: run something before or after

Sometimes the new behaviour should happen *every* time some existing code runs: logging each payment, checking a permission first, or recording a metric. **Wrap method** keeps the old code untouched by renaming it and putting a new function with the original name around it.

\`\`\`javascript
var auditTrail = [];
// The old body, renamed but otherwise untouched
function chargeCardImpl(customerId, amount) {
  return "charged " + customerId + " " + amount;
}
// New function with the original name: callers don't change
function chargeCard(customerId, amount) {
  auditTrail.push("attempt " + customerId);
  var result = chargeCardImpl(customerId, amount);
  auditTrail.push("done " + customerId);
  return result;
}
console.log(chargeCard("c7", 12));
console.log(auditTrail.join(" | "));
// Output:
// charged c7 12
// attempt c7 | done c7
\`\`\`

Every caller now gets the audit behaviour without being edited. **Wrap class** does the same for a whole object: you create a new object with the same methods, which adds behaviour and then delegates to the original. This is the Decorator pattern, covered in [Object-Oriented Design Patterns](#/course/object-oriented-design-patterns).

\`\`\`text
 sprout                         wrap

 legacy()                       caller
   | ...                          |
   |-- newRule()  <- tested       v
   | ...                        chargeCard()   <- new
                                  |-- audit "attempt"
                                  |-- chargeCardImpl()  <- old
                                  '-- audit "done"
\`\`\`

## Which one?

- **Sprout** when the new behaviour belongs *inside* a step of the old code, such as filtering, calculating or validating.
- **Wrap** when the new behaviour is *around* the old code and doesn't need its internals, such as logging, timing, permission checks or caching.

A quick test helps. If you can describe the new behaviour without mentioning any of the legacy function's local variables, it can probably be sprouted or wrapped cleanly. If you can't, the feature needs the legacy internals, and that is a signal to invest in characterisation tests and proper refactoring first.

## When not to use it

Sprouting is a trade-off. You avoid a risky edit today, but the legacy function stays as tangled as before, and now part of its logic lives elsewhere. Done repeatedly, you end up with a legacy core surrounded by a ring of small helpers, and nobody can see the whole picture.

Treat sprout and wrap as stopgaps that buy time:

- Write a note or ticket saying the legacy function still needs a proper safety net.
- When you next have time, add characterisation tests around the original and refactor it properly. Your sprouted functions often become the first clean pieces of the new design.
- If the code is changing every week, invest in tests and refactoring instead of sprouting again.

## Common mistakes

- Sprouting a function and not testing it, which gives you all the cost and none of the safety.
- Wrapping a function but missing a path that reaches the old body directly, such as a reference captured before you replaced the function. That path skips the new behaviour.
- Passing half the legacy function's local variables into the sprout. That is a sign the sprout belongs at a different point in the code.`,
          keyTerms: [
            { term: "Sprout method", definition: "Writing new behaviour as a separate, tested function and calling it from legacy code with a minimal edit." },
            { term: "Wrap method", definition: "Renaming an existing function and creating a new one with the original name that adds behaviour before or after calling it." },
            { term: "Sprout class", definition: "Growing new behaviour as a new object when it needs state or several helpers." },
          ],
          exercise: {
            type: "predict",
            title: "Predict the wrapped calls",
            language: "javascript",
            code: "var calls = [];\nfunction saveImpl(x) {\n  calls.push(\"save \" + x);\n  return x * 2;\n}\nfunction save(x) {\n  calls.push(\"check \" + x);\n  if (x < 0) return 0;\n  var r = saveImpl(x);\n  calls.push(\"log \" + r);\n  return r;\n}\nsave(3);\nsave(-1);\nconsole.log(calls.join(\", \"));",
            prompt: "What does this program print?",
            accept: ["check 3, save 3, log 6, check -1"],
            explain: "The wrapper records the check, calls the original, then logs its result. For -1 the wrapper returns early, so the original never runs and nothing is logged.",
          },
          check: [
            {
              type: "scenario",
              prompt: "Which technique fits best?",
              scenario: "Every call to the legacy `exportReport()` must now record how long it took. The function is 400 lines, untested, and called from six places.",
              options: [
                "Sprout method inside the report loop",
                "Rewrite exportReport from scratch with timing built in",
                "Wrap method: rename it and time the call around it",
                "Edit all six call sites to record the time before and after",
              ],
              answer: 2,
              feedback: [
                "Timing is about the whole call, not one step inside it, so a sprout is the wrong shape.",
                "A rewrite is far riskier than the feature needs.",
                "Correct. The behaviour is around the call, and callers keep using the same name.",
                "That is shotgun surgery: six edits, and the next caller will forget.",
              ],
              explain: "Behaviour that surrounds a call, such as timing, logging or permission checks, is a good fit for wrap method. Callers don't change.",
            },
            {
              type: "single",
              prompt: "What is the main risk of using sprout method repeatedly on the same legacy function?",
              options: [
                "Sprouted functions are slower than inline code",
                "It forces every caller of the legacy function to change",
                "Sprouted functions can't be unit-tested",
                "The tangled core never improves",
              ],
              answer: 3,
              feedback: [
                "A function call costs almost nothing compared with the risk being managed.",
                "Sprouting changes one line inside the function; callers are untouched.",
                "The whole point of a sprout is that it is tested in isolation.",
                "Correct. Sprouting avoids the hard work, and repeated sprouts scatter the logic.",
              ],
              explain: "Sprout and wrap are stopgaps. The legacy function stays untested and tangled, so plan to come back and cover it properly.",
            },
          ],
          takeaways: [
            "Sprout puts new behaviour in a separate, tested function, with a one-line call from the legacy code.",
            "Wrap adds behaviour around existing code without changing it or its callers.",
            "Both are stopgaps; plan to return and cover the legacy code properly.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "code",
            prompt: "Complete the line so the function uses its injected clock instead of the real time.",
            language: "javascript",
            code: "function stampReceipt(text, clock) {\n  return text + \" @ \" + ____.now().toISOString();\n}\nconsole.log(stampReceipt(\"paid\", { now: function () { return new Date(\"2026-01-02T03:04:05Z\"); } }));",
            accept: ["clock"],
            explain: "Calling clock.now() makes the result depend only on the clock passed in, so a test can fix the time.",
          },
          {
            type: "scenario",
            prompt: "What should you do first?",
            scenario: "You must change how `loyaltyTier(spend)` treats spend of exactly 500. There are no tests. Today, 500 returns \"bronze\" and 501 returns \"silver\".",
            options: [
              "Change the comparison, then write tests for the new rule",
              "Pin 499, 500, 501 and other values as they behave today",
              "Ask QA to test the change manually after release",
              "Rewrite loyaltyTier with a clearer lookup table",
            ],
            answer: 1,
            feedback: [
              "Without pins you can't tell whether other spend values changed too.",
              "Correct. Pin the boundaries first, then make the deliberate change and update exactly the pins that should move.",
              "Manual checks after release are slow and miss unexpected changes.",
              "A rewrite without a safety net risks changing many values at once.",
            ],
            explain: "Characterise first, especially around the boundary you will change. Then the only pins that change are the ones you meant to change.",
          },
          {
            type: "multi",
            prompt: "Which are true of characterisation tests? Select all that apply.",
            options: [
              "They record what the code does today, including bugs",
              "They are written from the original specification",
              "An intentionally wrong first assertion reveals the actual value",
              "They are a good long-term replacement for focused tests",
              "Once they all pass, they show that the code is correct",
            ],
            answers: [0, 2],
            feedback: [
              "Correct. The aim is to detect change, so the current behaviour is pinned as it is.",
              "Legacy code usually has no reliable specification; you describe what it does instead.",
              "Correct. The failure message tells you what the code really returns.",
              "They are scaffolding; once the code is clean, focused tests should name the rules.",
              "Passing shows only that behaviour has not changed. The pinned behaviour may include bugs.",
            ],
            explain: "Characterisation tests pin current behaviour so you notice change. They are scaffolding for refactoring, not a specification.",
          },
          {
            type: "single",
            prompt: "Why give a new clock parameter a default value of the real clock?",
            options: [
              "Tests need the real clock to run reliably on build servers",
              "Default parameters make functions run noticeably faster",
              "Existing callers keep working without being edited",
              "JavaScript requires a default for every parameter",
            ],
            answer: 2,
            feedback: [
              "Tests pass a fixed clock; the default is for production callers.",
              "Defaults have no meaningful effect on speed.",
              "Correct. The seam is added without touching any existing call site.",
              "JavaScript parameters are optional and need no default.",
            ],
            explain: "A default keeps the change small and safe: production code behaves exactly as before, and tests can pass a fake.",
          },
          {
            type: "debug",
            prompt: "This wrapper is meant to log every payment and return the original result, but callers now get undefined. Click the faulty line.",
            language: "javascript",
            code: "var log = [];\nfunction payImpl(amount) {\n  return \"paid \" + amount;\n}\nfunction pay(amount) {\n  log.push(\"pay \" + amount);\n  payImpl(amount);\n}\nconsole.log(pay(5));",
            answerLine: 7,
            fix: "return payImpl(amount);",
            explain: "A wrapper must pass the original's result back to callers. Without return, pay() returns undefined and every caller breaks.",
          },
          {
            type: "short",
            prompt: "A teammate wants to inject the clock, random source, logger, config and every helper into a function \"for testability\". How would you respond?",
            modelAnswer: "Add a seam where a test actually needs control. Time, randomness and I/O are the usual candidates, because they make behaviour non-deterministic or unsafe to run in tests. Injecting everything else adds parameters and indirection that nobody uses, which makes the code harder to read and change. Start with the dependency that blocks a test, and add more only when another test needs it.",
            keyPoints: [
              "Add seams where a test needs control, not everywhere",
              "Time, randomness and I/O are the usual hidden dependencies",
              "Unused injection adds complexity without benefit",
            ],
          },
        ],
      },
    },
    {
      id: "refactoring-mechanics",
      title: "Refactoring mechanics",
      summary: "The core moves of refactoring, done in small verified steps: extracting and renaming, simplifying conditionals, and taming data and state.",
      lessons: [
        {
          id: "small-safe-steps",
          title: "Small safe steps",
          objectives: [
            "Apply extract function, rename, inline and introduce parameter object",
            "Work in steps small enough that every one can be verified and committed",
            "Recover quickly when a step goes wrong",
          ],
          body: `A developer spends a day "cleaning up" the receipt module. By evening, forty lines have moved, six functions are renamed, two bugs have appeared, and the tests have been red since lunch. Nobody, including the developer, can say which change broke what. The usual outcome is to throw the whole day away.

Refactoring done well looks different. It is a series of tiny moves, and after each one the tests pass. Martin Fowler's book *Refactoring* describes each move as a named refactoring with precise mechanics. The online catalogue at refactoring.com lists them. You don't need to memorise the catalogue. You need the habit: **one small change, run the tests, commit, repeat**.

## The core moves

- **Extract function:** turn a fragment of code into a function whose name says what it does.
- **Inline function:** the reverse. Put a function's body back into its callers when the function adds no clarity.
- **Rename:** give a variable, function or file a name that says what it means. It is the cheapest and most underrated refactoring.
- **Introduce parameter object:** replace a group of parameters that always travel together with one object.
- **Move function:** put a function next to the data it uses most. This is the cure for feature envy.

## A worked example: extract function

Here is a receipt function that mixes three jobs. Characterisation tests already pin its output.

\`\`\`javascript
function receipt(order) {
  var total = 0;
  for (var i = 0; i < order.items.length; i++) {
    total += order.items[i].price * order.items[i].qty;
  }
  var delivery = total >= 40 ? 0 : 4.99;
  if (order.member) delivery = 0;
  return order.id + ": " + (total + delivery).toFixed(2);
}
console.log(receipt({ id: "R1", items: [{ price: 12, qty: 2 }], member: false }));
console.log(receipt({ id: "R2", items: [{ price: 12, qty: 2 }], member: true }));
// Output:
// R1: 28.99
// R2: 24.00
\`\`\`

Done as small steps, each with a test run and a commit:

1. Extract \`subtotal(items)\` from the loop. Tests pass. Commit.
2. Extract \`deliveryFee(total, isMember)\` from the two delivery lines. Tests pass. Commit.
3. Inline the temporary variable \`delivery\` into the return line. Tests pass. Commit.

\`\`\`javascript
function subtotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) total += items[i].price * items[i].qty;
  return total;
}
function deliveryFee(total, isMember) {
  if (isMember) return 0;
  return total >= 40 ? 0 : 4.99;
}
function receipt(order) {
  var total = subtotal(order.items);
  return order.id + ": " + (total + deliveryFee(total, order.member)).toFixed(2);
}
console.log(receipt({ id: "R1", items: [{ price: 12, qty: 2 }], member: false }));
console.log(receipt({ id: "R2", items: [{ price: 12, qty: 2 }], member: true }));
// Output:
// R1: 28.99
// R2: 24.00
\`\`\`

The output is identical, which is the definition of a refactoring. But now the delivery rule has a name, can be tested directly, and can be reused by the basket page instead of copied.

## The commit rhythm

\`\`\`bash
# extract subtotal(), run the tests, then:
git add -p
git commit -m "Refactor: extract subtotal() from receipt()"
# extract deliveryFee(), run the tests, then:
git commit -am "Refactor: extract deliveryFee() from receipt()"
# inline the delivery variable, run the tests, then:
git commit -am "Refactor: inline delivery variable in receipt()"
\`\`\`

Small commits give you three things:

- **A cheap undo.** If a step breaks a test and the cause isn't obvious within a minute or two, don't debug it. Run \`git restore --staged --worktree .\` to throw away the uncommitted step, staged or not, then try a smaller one. Run \`git status\` first: this permanently discards *every* uncommitted change under the current folder, not only the last step. Delete any new file the step created, because restore leaves untracked files alone.
- **Reviewable history.** Each commit does one named thing, so a reviewer can check it quickly. Module 6 covers this.
- **A natural stopping point.** You can stop after any commit and the code is better than before.

## Let tools do the mechanics

Many editors can rename a symbol, extract a function or move code automatically, updating every reference. Automated refactorings are usually safer than typing the change by hand, because the tool does the bookkeeping. They are not perfect in JavaScript, where code can look up properties by string name (\`obj["calc" + type]\`). Still run the tests.

## Introduce parameter object

When \`book(start, end, timezone, guests, roomType)\` appears in several places with the same first three parameters, group them:

- Create a \`stay = { start, end, timezone }\` object.
- Change one function to accept it, keeping the old parameters working at first if there are many callers.
- Migrate callers one at a time, committing as you go.
- Remove the old parameters when nothing uses them.

Together, these steps are the expand/contract idea from Module 5, applied to a single function.

## Common mistakes

- Taking big steps "because this one is easy". The easy steps are where surprises hide.
- Changing behaviour mid-refactor ("while I'm here, I'll fix the rounding"). Note it, finish the refactoring, then fix it in its own commit.
- Debugging a failed refactoring step for an hour instead of reverting it and taking a smaller step.
- Extracting functions with vague names like \`process\` or \`helper\`. The name is the point of the move. Naming craft is covered in [Clean Architecture and Maintainable Code](#/course/clean-architecture-maintainable-code).`,
          keyTerms: [
            { term: "Extract function", definition: "Turning a fragment of code into its own named function and calling it from the original place." },
            { term: "Inline function", definition: "Replacing calls to a function with its body when the function no longer adds clarity." },
            { term: "Introduce parameter object", definition: "Replacing a group of parameters that travel together with a single object." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Extract two functions from an invoice",
            prompt: "Refactor `invoiceTotal(order)` without changing its result. Extract `lineTotal(item)` (price times quantity, minus the item's `discount` if it has one) and `serviceCharge(amount)` (5% of the amount, rounded to 2 decimal places, but 0 for amounts under 10). `invoiceTotal` must use both and return the same values as before.",
            starter: "function invoiceTotal(order) {\n  var sum = 0;\n  for (var i = 0; i < order.items.length; i++) {\n    var it = order.items[i];\n    var line = it.price * it.qty;\n    if (it.discount) line = line - it.discount;\n    sum += line;\n  }\n  var charge = sum < 10 ? 0 : Math.round(sum * 0.05 * 100) / 100;\n  return Math.round((sum + charge) * 100) / 100;\n}",
            solution: "function lineTotal(item) {\n  var line = item.price * item.qty;\n  if (item.discount) line = line - item.discount;\n  return line;\n}\nfunction serviceCharge(amount) {\n  if (amount < 10) return 0;\n  return Math.round(amount * 0.05 * 100) / 100;\n}\nfunction invoiceTotal(order) {\n  var sum = 0;\n  for (var i = 0; i < order.items.length; i++) sum += lineTotal(order.items[i]);\n  return Math.round((sum + serviceCharge(sum)) * 100) / 100;\n}",
            tests: [
              { name: "lineTotal applies quantity and discount", check: "lineTotal({ price: 4, qty: 3, discount: 2 }) === 10" },
              { name: "serviceCharge is 0 under 10", check: "serviceCharge(9.99) === 0" },
              { name: "serviceCharge is 5% from 10, rounded to 2 decimal places", check: "serviceCharge(10) === 0.5 && serviceCharge(20) === 1 && serviceCharge(33.33) === 1.67" },
              { name: "invoiceTotal is unchanged", check: "invoiceTotal({ items: [{ price: 4, qty: 3, discount: 2 }, { price: 10, qty: 1 }] }) === 21" },
              { name: "small orders unchanged", check: "invoiceTotal({ items: [{ price: 3, qty: 2 }] }) === 6" },
              { name: "invoiceTotal uses both new functions", check: "/\\blineTotal\\b/.test(String(invoiceTotal)) && /\\bserviceCharge\\b/.test(String(invoiceTotal))" },
            ],
            hints: [
              "Move the two lines that compute `line` into lineTotal(item) and return it.",
              "Move the ternary that computes `charge` into serviceCharge(amount).",
            ],
          },
          check: [
            {
              type: "scenario",
              prompt: "What is the best next action?",
              scenario: "You have just extracted a function. Two characterisation tests now fail, and after two minutes you still can't see why. The previous commit was five minutes ago.",
              options: [
                "Discard the uncommitted step and retry it in smaller pieces",
                "Keep debugging until you find the cause",
                "Update the two failing tests to match the new output",
                "Commit anyway and fix it in the next commit",
              ],
              answer: 0,
              feedback: [
                "Correct. Throwing away a tiny step is cheap, and a smaller step will show you where the surprise is.",
                "Debugging a refactoring step can eat an hour; the change is only five minutes old.",
                "Changing the pins would hide a behaviour change, which defeats the safety net.",
                "A commit with failing tests breaks the rhythm and makes history untrustworthy.",
              ],
              explain: "With a small-step rhythm, reverting is cheaper than debugging. Discard the step, then take a smaller one.",
            },
            {
              type: "single",
              prompt: "Which change is a refactoring?",
              options: [
                "Fixing rounding so totals match the receipt email",
                "Making empty baskets return an error instead of 0",
                "Adding a student discount to the checkout",
                "Renaming calc() to deliveryFee() everywhere",
              ],
              answer: 3,
              feedback: [
                "That changes what users see. It is a fix, however small.",
                "Callers now see an error instead of 0, so behaviour changes.",
                "That is a new feature: behaviour changes for students.",
                "Correct. A rename changes structure, not observable behaviour.",
              ],
              explain: "A refactoring changes structure without changing observable behaviour. Fixes and features change behaviour and belong in separate commits.",
            },
          ],
          takeaways: [
            "Refactor in tiny moves: one change, run the tests, commit.",
            "If a step fails and the cause isn't obvious, revert it and take a smaller one.",
            "Never mix behaviour changes into a refactoring step.",
          ],
        },
        {
          id: "simplifying-conditionals",
          title: "Simplifying conditionals",
          objectives: [
            "Flatten nested conditionals with guard clauses",
            "Replace a branching chain with a lookup table",
            "Recognise when to replace a conditional with polymorphism",
          ],
          body: `Legacy business rules often look like this: four levels of nested \`if\`, an \`else\` twenty lines below its \`if\`, and the one case that matters buried in the middle. Every new rule adds another level. Each bug fix is a careful count of braces.

Conditionals are where legacy code most often becomes unreadable, and also where a few simple refactorings make the biggest difference.

## Guard clauses

A **guard clause** handles a special case at the top and returns early. The main path then runs at the left margin instead of inside nested blocks.

\`\`\`javascript
function refundAmount(order) {
  var result;
  if (order) {
    if (order.status != "cancelled") {
      if (order.paid) {
        result = order.total;
      } else {
        result = 0;
      }
    } else {
      result = 0;
    }
  } else {
    result = 0;
  }
  return result;
}
function refundAmountGuarded(order) {
  if (!order) return 0;
  if (order.status == "cancelled") return 0;
  if (!order.paid) return 0;
  return order.total;
}
var cases = [
  null,
  { status: "cancelled", paid: true, total: 20 },
  { status: "open", paid: false, total: 20 },
  { status: "open", paid: true, total: 20 },
];
for (var i = 0; i < cases.length; i++) {
  console.log(refundAmount(cases[i]) + " " + refundAmountGuarded(cases[i]));
}
// Output:
// 0 0
// 0 0
// 0 0
// 20 20
\`\`\`

The guarded version reads like the rule: "no order, cancelled or unpaid: nothing back; otherwise refund the total." Notice the side-by-side check. Running old and new on the same inputs is a quick characterisation test for the refactoring itself.

## Decompose and consolidate

Two smaller moves help long conditions:

- **Decompose conditional:** extract a complicated test into a well-named function, such as \`isPeakSeason(date)\` instead of \`date.getMonth() > 5 && date.getMonth() < 8 || ...\`.
- **Consolidate conditional:** when several checks lead to the same result, as the three \`return 0\` guards above do, combine them into one named check: \`if (!isRefundable(order)) return 0;\`.

## Lookup tables

A chain of \`if\`/\`else if\` that maps a key to a value is data pretending to be logic. Turning it into a table makes the rule visible at a glance, and adding a case becomes a one-line data change.

\`\`\`javascript
var DELIVERY_DAYS = { standard: 5, express: 2, sameDay: 0 };
function deliveryDays(service) {
  if (!Object.hasOwn(DELIVERY_DAYS, service)) throw new Error("Unknown service: " + service);
  return DELIVERY_DAYS[service];
}
console.log(deliveryDays("express"));
try {
  deliveryDays("drone");
} catch (e) {
  console.log(e.message);
}
// Output:
// 2
// Unknown service: drone
\`\`\`

Be careful what happens with an unknown key. The old chain might have fallen through to a default \`else\`. Your table must reproduce that exactly, or you change behaviour. Pin the unknown-key case before you refactor.

Check for the key itself with \`Object.hasOwn(table, key)\`, or \`hasOwnProperty\` in older code. A truthiness check is wrong here: \`sameDay\` maps to \`0\`, which is falsy, so \`if (!DELIVERY_DAYS[service])\` would reject it. The \`in\` operator accepts \`sameDay\`, but it also matches names every object inherits, so \`"toString" in DELIVERY_DAYS\` is true.

## Replace conditional with polymorphism

Sometimes the same \`switch (account.type)\` appears in five functions: one for fees, one for limits, one for statements, and so on. Each new account type means editing all five. That is shotgun surgery driven by a type code.

Fowler's refactoring **replace conditional with polymorphism** gives each type its own object with the same methods (\`fee()\`, \`limit()\`, \`statement()\`), so the switch disappears and a new type is one new object. The resulting shape is the Strategy pattern, or the State pattern when the object's type changes over its lifetime. Both are taught in [Object-Oriented Design Patterns](#/course/object-oriented-design-patterns). From a legacy point of view, the steps are:

1. Pin the behaviour of every branch with characterisation tests.
2. Create one object per type, each method copying one branch.
3. Switch callers over one function at a time, committing after each.
4. Delete the switches when nothing uses them.

\`\`\`text
 before: switch in every function

 fee(acct)       switch(type) basic|premium|student
 limit(acct)     switch(type) basic|premium|student
 statement(acct) switch(type) basic|premium|student

 after: one object per type

 basic   { fee, limit, statement }
 premium { fee, limit, statement }
 student { fee, limit, statement }
\`\`\`

## When not to use it

- A single \`if\`/\`else\` is fine. Polymorphism for one two-way choice adds indirection with no payoff.
- A switch that appears in exactly one place is usually clearer as a table or a switch.
- Guard clauses can be overdone. Twelve early returns can hide the main path as well as nesting does. If there are that many special cases, the function probably does too much.

## Common mistakes

- Changing an \`else\` default while "just tidying". Defaults are behaviour, so pin them.
- Merging conditions whose results only coincide today but have different business reasons.
- Replacing a readable switch with a class hierarchy because a pattern book said so.`,
          keyTerms: [
            { term: "Guard clause", definition: "An early return at the top of a function that handles a special case, keeping the main path unnested." },
            { term: "Lookup table", definition: "An object or map that replaces a branching chain mapping keys to values." },
            { term: "Replace conditional with polymorphism", definition: "Moving each branch of a repeated type switch into its own object with a common set of methods." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Turn a rate chain into a table",
            prompt: "Rewrite `vatRate(country)` as a lookup table, a plain object called `VAT_RATES`, plus a short function. Keep every existing result, including the error for unknown countries. Then add Norway: `\"NO\"` has a rate of 0.25. (The rates are simplified for the exercise.)",
            starter: "function vatRate(country) {\n  if (country == \"UK\") return 0.2;\n  else if (country == \"DE\") return 0.19;\n  else if (country == \"FR\") return 0.2;\n  else if (country == \"CH\") return 0.081;\n  else throw new Error(\"No VAT rate for \" + country);\n}",
            solution: "var VAT_RATES = { UK: 0.2, DE: 0.19, FR: 0.2, CH: 0.081, NO: 0.25 };\nfunction vatRate(country) {\n  if (!Object.hasOwn(VAT_RATES, country)) throw new Error(\"No VAT rate for \" + country);\n  return VAT_RATES[country];\n}",
            tests: [
              { name: "existing rates unchanged", check: "vatRate('UK') === 0.2 && vatRate('DE') === 0.19 && vatRate('FR') === 0.2 && vatRate('CH') === 0.081" },
              { name: "Norway added", check: "vatRate('NO') === 0.25" },
              { name: "rates live in a table", check: "typeof VAT_RATES === 'object' && VAT_RATES.DE === 0.19" },
              { name: "unknown country still throws", check: "(function () { try { vatRate('XX'); return false; } catch (e) { return e.message === 'No VAT rate for XX'; } })()" },
              { name: "inherited names such as toString still throw", check: "(function () { try { vatRate('toString'); return false; } catch (e) { return e.message === 'No VAT rate for toString'; } })()" },
            ],
            hints: [
              "Declare `var VAT_RATES = { UK: 0.2, ... }` at the top.",
              "Check membership with Object.hasOwn(VAT_RATES, country), then return VAT_RATES[country].",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A delivery table maps `sameDay` to 0. Which lookup check would wrongly reject it?",
              options: [
                "if (!(service in DAYS)) throw ...",
                "if (!DAYS[service]) throw ...",
                "if (!DAYS.hasOwnProperty(service)) throw ...",
                "if (DAYS[service] === undefined) throw ...",
              ],
              answer: 1,
              feedback: [
                "The in operator checks whether the key exists, so 0 is accepted.",
                "Correct. 0 is falsy, so the truthiness check treats a real value as missing.",
                "hasOwnProperty checks the key, not the value, so 0 is accepted.",
                "0 is not undefined, so this accepts sameDay.",
              ],
              explain: "A truthiness check confuses a falsy value such as 0 with a missing key. Check for the key instead.",
            },
            {
              type: "scenario",
              prompt: "Which refactoring fits best?",
              scenario: "The same `switch (plan)` with cases free, pro and team appears in billing, limits, the settings page and the export job. Product wants to add an enterprise plan.",
              options: [
                "Replace the switches with one object per plan",
                "Add a fourth case to each switch",
                "Convert each switch to an if/else chain",
                "Add guard clauses at the top of each function",
              ],
              answer: 0,
              feedback: [
                "Correct. A repeated type switch is the classic case for replace conditional with polymorphism.",
                "That works today, but every future plan means four more edits: shotgun surgery.",
                "That changes the syntax but keeps four copies of the same branching.",
                "Guard clauses flatten nesting; they don't remove a repeated switch.",
              ],
              explain: "When one type code drives the same switch in many places, giving each type its own object turns a new type into one new object instead of many edits.",
            },
          ],
          takeaways: [
            "Guard clauses put special cases first so the main path is flat.",
            "A key-to-value branching chain is data: make it a table, and pin the unknown-key case.",
            "Use polymorphism for a type switch repeated across many functions, not for one if/else.",
          ],
        },
        {
          id: "taming-data-and-state",
          title: "Taming data and state",
          objectives: [
            "Replace a primitive with a value object that owns its rules",
            "Encapsulate a collection so callers can't corrupt it",
            "Remove global mutable state step by step",
          ],
          body: `A bug report: "The basket total sometimes shows 0.30000000000000004." Another: "After viewing order history, the basket contains items from an old order." Neither bug is in a tricky algorithm. Both come from how data is represented and who is allowed to change it.

## Value objects

Money stored as a plain JavaScript number runs into binary floating point:

\`\`\`javascript
console.log(0.1 + 0.2);
console.log((1.005).toFixed(2));
// Output:
// 0.30000000000000004
// 1.00
\`\`\`

Every page that formats or rounds money then invents its own fix, and they disagree by a penny. This is the primitive obsession smell from Module 1. The refactoring is **replace primitive with object**: create a **value object** that owns the representation and the rules. A value object is small, immutable and compared by its values.

\`\`\`javascript
function Money(cents) {
  this.cents = cents;
  Object.freeze(this);
}
Money.of = function (amount) { return new Money(Math.round(amount * 100)); };
Money.prototype.plus = function (other) { return new Money(this.cents + other.cents); };
Money.prototype.times = function (n) { return new Money(Math.round(this.cents * n)); };
Money.prototype.equals = function (other) { return this.cents === other.cents; };
Money.prototype.format = function () { return (this.cents / 100).toFixed(2); };

var basket = Money.of(0.1).plus(Money.of(0.2));
console.log(basket.format());
console.log(Money.of(19.99).times(3).format());
console.log(basket.equals(Money.of(0.3)));
// Output:
// 0.30
// 59.97
// true
\`\`\`

Storing whole cents as integers avoids the drift, and rounding happens in one place, which you can test and change once. A real implementation would also carry a currency and refuse to add pounds to euros.

Two warnings. First, \`Money\` can't repair a number that is already slightly too low: \`Money.of(1.005)\` is still 100 cents, because \`1.005 * 100\` is \`100.49999999999999\`. Where amounts enter the system, read them as integer cents or parse them from text. Second, if any total shown to a user changes, that is a behaviour change, not a refactoring. Pin the old total, then commit the change separately.

Introduce it gradually. Start where money enters the system, convert at that boundary, and let \`Money\` spread inwards one function per commit. Callers that still expect numbers can use \`.cents / 100\` until they are migrated.

## Encapsulate collections

Here is the cause of the second bug:

\`\`\`javascript
function Basket() {
  var items = [];
  this.add = function (item) { items.push(item); };
  this.items = function () { return items; };
}
var basket = new Basket();
basket.add("tea");
var view = basket.items();
view.push("old order: coffee");
console.log(basket.items().join(", "));
// Output:
// tea, old order: coffee
\`\`\`

\`items()\` hands out the real array, so any caller can change the basket without going through \`add\`. The order-history page did exactly that. **Encapsulate collection** means returning a copy, or a read-only view, and offering methods for the changes you allow:

\`\`\`javascript
function Basket() {
  var items = [];
  this.add = function (item) { items.push(item); };
  this.remove = function (item) { items = items.filter(function (x) { return x !== item; }); };
  this.items = function () { return items.slice(); };
}
var basket = new Basket();
basket.add("tea");
basket.items().push("old order: coffee");
console.log(basket.items().join(", "));
// Output:
// tea
\`\`\`

Now every change goes through a method you can find, test and add rules to. Check the callers first, though. One that edits the returned array, or keeps it and expects to see later additions, will behave differently with a copy.

## Removing global mutable state

Legacy code often has module-level variables that any function may change: a \`currentUser\`, a \`config\` object edited at runtime, or a shared \`cache\`. You can't reason about a function that reads them on its own, and tests leak into each other.

Remove them in safe steps:

1. **Find every reader and writer.** Search for the name. The list is your map.
2. **Wrap access.** Replace direct reads and writes with \`getConfig()\` and \`setConfig()\`. This is behaviour-preserving, and now there is one place to put a breakpoint or a log.
3. **Pass it in.** Change functions one at a time to receive the value as a parameter, using a default from \`getConfig()\` so callers keep working. This is the same seam move as Module 2.
4. **Shrink the writers.** Once most code receives the value, ideally only start-up code writes it. Then the global can become a constant, or disappear.

## When not to use it

- Don't wrap every string in a class. Value objects earn their place when a value has *rules*: money, dates, quantities with units, identifiers with formats.
- Copying a large collection on every read can be slow in a hot loop. Measure before worrying, and consider returning a read-only view or an iterator if it matters.
- A global constant that is never written is not mutable state. Leave it alone.

## Common mistakes

- Making a value object mutable ("just this once"), which brings back the aliasing bugs it was meant to remove.
- Converting money to a value object everywhere in one commit. Migrate from the boundary inwards.
- Returning \`this.items\` from a getter and calling it encapsulated.
- Comparing value objects with \`===\`. Two \`Money\` objects holding the same cents are different objects, so \`===\` is false. Use an \`equals\` method.`,
          keyTerms: [
            { term: "Value object", definition: "A small immutable object defined by its values, which owns the rules for that kind of value." },
            { term: "Encapsulate collection", definition: "Hiding a collection behind methods and returning copies so callers can't change it directly." },
            { term: "Aliasing", definition: "Two references pointing at the same mutable object, so a change through one is visible through the other." },
          ],
          exercise: {
            type: "predict",
            title: "Predict the shared-state bug",
            language: "javascript",
            code: "var DEFAULTS = { currency: \"GBP\", tags: [] };\nfunction newOrder(id) {\n  var order = DEFAULTS;\n  order.id = id;\n  order.tags.push(\"new\");\n  return order;\n}\nvar a = newOrder(1);\nvar b = newOrder(2);\nconsole.log(a.id + \" \" + b.id + \" \" + a.tags.length);",
            prompt: "What does this program print?",
            accept: ["2 2 2"],
            explain: "`order = DEFAULTS` does not copy anything. Both orders are the same shared object, so the second call overwrites the id and adds a second tag. That is global mutable state plus aliasing.",
          },
          check: [
            {
              type: "single",
              prompt: "Which value is the strongest candidate for a value object?",
              options: [
                "A loop counter inside a sorting function",
                "A boolean flag saying whether a modal is open",
                "A price that needs rounding, currency and formatting rules",
                "The text of a single log message",
              ],
              answer: 2,
              feedback: [
                "A loop counter has no domain rules and lives for a few lines.",
                "A simple flag has no rules worth wrapping.",
                "Correct. Money has representation, rounding and currency rules that belong in one place.",
                "A log message is plain text with no invariants.",
              ],
              explain: "Value objects pay off when a value has rules that are otherwise repeated across the codebase. Money is the classic example.",
            },
            {
              type: "order",
              prompt: "Order these steps for removing a mutable global `config` object safely.",
              items: [
                "Search for every place that reads or writes config",
                "Replace direct access with getConfig() and setConfig()",
                "Pass the value into functions one at a time, defaulting to getConfig()",
                "Reduce writers until only start-up code sets it",
                "Turn it into a constant or remove it",
              ],
              explain: "Map the usage, funnel access through functions, convert readers to parameters gradually, then remove the writers. Each step preserves behaviour and can be committed.",
            },
          ],
          takeaways: [
            "Value objects put the rules of a value, such as rounding money, in one place.",
            "Return copies of collections and expose methods for allowed changes.",
            "Remove global mutable state gradually: map, wrap, pass in, then shrink the writers.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Order the rhythm for one refactoring step.",
            items: [
              "Make sure all tests pass before you start",
              "Make one small structural change",
              "Run the tests",
              "Commit with a message naming the refactoring",
            ],
            explain: "Start green, make one move, confirm it is still green, and commit. If the tests fail, revert the move instead of debugging it.",
          },
          {
            type: "debug",
            prompt: "This refactoring to a lookup table changed behaviour: callers that relied on the old default of 3 days for unknown services now get undefined. Click the line to fix.",
            language: "javascript",
            code: "var DAYS = { standard: 5, express: 2 };\nfunction deliveryDays(service) {\n  return DAYS[service];\n}\nconsole.log(deliveryDays(\"express\"));\nconsole.log(deliveryDays(\"pallet\"));",
            answerLine: 3,
            fix: "return Object.hasOwn(DAYS, service) ? DAYS[service] : 3;",
            explain: "The old chain fell through to a default of 3. The table must reproduce that default, or the refactoring changes behaviour. A characterisation test for an unknown key would have caught it.",
          },
          {
            type: "scenario",
            prompt: "What should you do with the rounding issue?",
            scenario: "Halfway through extracting functions from `invoiceTotal`, you notice that an invoice of 20.70 gets a service charge of 1.03. The finance team says half pennies round up, so 5% of 20.70, which is 1.035, should be charged as 1.04.",
            options: [
              "Fix the rounding in the current refactoring commit",
              "Revert the whole refactoring branch and report the bug instead",
              "Leave it alone: refactoring must never change rounding",
              "Note it, finish the refactoring, then fix it with its own test in a separate commit",
            ],
            answer: 3,
            feedback: [
              "Mixing a fix into a refactoring makes both harder to review and to revert.",
              "The refactoring is fine; there is no reason to throw it away.",
              "It is a real bug and should be fixed, just not inside the refactoring.",
              "Correct. Keep the refactoring pure, then make the behaviour change deliberately with a test.",
            ],
            explain: "Keep structural and behavioural changes in separate commits. Write the bug down, finish the refactoring, then fix it with a test that shows the change.",
          },
          {
            type: "multi",
            prompt: "Which of these changes are refactorings, meaning they leave observable behaviour unchanged? Select all that apply.",
            options: [
              "Extracting a loop into a function named subtotal",
              "Replacing a nested if pyramid with equivalent guard clauses",
              "Changing an unknown-country default from 0 to an error",
              "Returning a copy of an internal array to callers that only read its length",
              "Renaming a function everywhere it is called",
            ],
            answers: [0, 1, 3, 4],
            feedback: [
              "Correct. The code moves; results stay the same.",
              "Correct. Equivalent guard clauses produce the same outputs for every input.",
              "Callers that got 0 now get an error, so behaviour changes.",
              "Correct. A copy has the same length, so these callers can't observe any difference.",
              "Correct. Only the name changes; every call still gets the same result.",
            ],
            explain: "A refactoring preserves observable behaviour. Changing defaults, errors or business thresholds is a behaviour change, even when it is small.",
          },
          {
            type: "code",
            prompt: "Complete the guard clause so unpaid orders return 0 before the main path.",
            language: "javascript",
            code: "function refund(order) {\n  if (!order) return 0;\n  if (____) return 0;\n  return order.total;\n}\nconsole.log(refund({ paid: false, total: 10 }) + refund({ paid: true, total: 10 }));",
            accept: ["!order.paid", "!(order.paid)", "order.paid === false", "order.paid == false", "order.paid !== true", "order.paid != true", "false === order.paid", "!order.paid === true", "!Boolean(order.paid)"],
            explain: "The guard returns early for unpaid orders, leaving the main path, returning the total, unnested.",
          },
          {
            type: "single",
            prompt: "Why does `items() { return items.slice(); }` protect a Basket better than `return items`?",
            options: [
              "slice() sorts the items before returning them",
              "Callers get a copy and can't change the basket's own array",
              "slice() freezes the original array permanently",
              "It makes the method run in constant time",
            ],
            answer: 1,
            feedback: [
              "slice() with no arguments copies the array; it doesn't sort.",
              "Correct. Changes to the returned array no longer reach the basket.",
              "slice() doesn't freeze anything; it makes a shallow copy.",
              "Copying takes time proportional to the length; it is not constant.",
            ],
            explain: "Returning a copy removes aliasing. Every real change must go through the basket's own methods.",
          },
        ],
      },
    },
    {
      id: "debugging-unfamiliar-code",
      title: "Debugging unfamiliar code",
      summary: "Find defects in code you didn't write with a scientific method, git bisect and the repository's history, and use logging and assertions to learn what code really does.",
      lessons: [
        {
          id: "scientific-debugging",
          title: "A scientific debugging method",
          objectives: [
            "Reproduce a reported defect reliably before trying to fix it",
            "Minimise a failing input to the smallest case that still fails",
            "Form one hypothesis at a time and test it by changing one variable",
          ],
          body: `A support ticket says: "Customer was charged for 21 items but only ordered 3." You open the order code and see nothing obviously wrong. The temptation is to start changing things that look suspicious and redeploy to see whether the complaints stop. That is guessing, and in unfamiliar code it is slow and dangerous. Each guess can add a new bug, and when the symptom goes away you still don't know why.

Debugging works better as a small science experiment. The steps are always the same:

\`\`\`text
 +------------+   +----------+   +-------------+
 | reproduce  |-->| minimise |-->| hypothesise |
 +------------+   +----------+   +------+------+
                                        |
       +--------------------------------+
       v
 +-------------+  no   +---------------------+
 | test ONE    |------>| new hypothesis      |
 | variable    |       +---------------------+
 +------+------+
        | confirmed
        v
 +-----------------------------+
 | fix + regression test,      |
 | in its own commit           |
 +-----------------------------+
\`\`\`

## 1. Reproduce

You can't fix what you can't make happen. Get the exact input: the order record, the request body from the logs, the user's settings. Turn it into a call you can run in seconds, ideally a failing test.

\`\`\`javascript
function itemCount(order) {
  var count = 0;
  for (var i = 0; i < order.items.length; i++) {
    count += order.items[i].qty + order.items[i].bonusQty;
  }
  return count;
}
// Exact data copied from the order record in the ticket
var fromTicket = { items: [{ qty: "2", bonusQty: 1 }] };
console.log(itemCount(fromTicket));
// Output:
// 021
\`\`\`

Reproduced. The customer's "21 items" was really the string \`"021"\`, which a later step read as the number 21. Notice that the first clue came from using the *real* data. A hand-typed example with \`qty: 2\` would have passed, and you might have closed the ticket as "cannot reproduce".

When a bug won't reproduce, list what differs between your environment and the user's: data, configuration, time zone, browser, feature flags, load, and the version deployed. Then close those gaps one by one.

## 2. Minimise

Real failing inputs are big: an order with 40 items, a 2,000-line CSV. Shrink the input while it still fails. Remove half the items. Does it still fail? Keep the half that fails and repeat. A minimal case points straight at the cause, and it makes a clear regression test.

## 3. Hypothesise, then test one variable

Write down a specific, testable guess: "the count is wrong when \`qty\` arrives as a string." Then design an experiment that changes **one** thing and keeps everything else equal.

\`\`\`javascript
function itemCount(order) {
  var count = 0;
  for (var i = 0; i < order.items.length; i++) {
    count += order.items[i].qty + order.items[i].bonusQty;
  }
  return count;
}
var experiments = [
  ["both numbers", { items: [{ qty: 2, bonusQty: 1 }] }],
  ["qty as string", { items: [{ qty: "2", bonusQty: 1 }] }],
  ["bonus as string", { items: [{ qty: 2, bonusQty: "1" }] }],
];
for (var i = 0; i < experiments.length; i++) {
  console.log(experiments[i][0] + " -> " + JSON.stringify(itemCount(experiments[i][1])));
}
// Output:
// both numbers -> 3
// qty as string -> "021"
// bonus as string -> "021"
\`\`\`

The hypothesis is confirmed and sharpened: *any* string quantity breaks it, because \`+\` concatenates strings in JavaScript. That suggests where to look next. Which code path stores quantities as strings? Probably a form field that was never converted to a number.

Keep a short log as you go: each hypothesis, the experiment, and the result. It stops you re-testing ideas you have already ruled out. It also becomes the explanation in your pull request.

## 4. Fix at the right place, with a test

There are two candidate fixes: convert to numbers inside \`itemCount\`, or convert where the form data enters the system. The boundary is usually better, because every other function also assumes numbers. Whatever you choose:

- Add the minimal failing case as a regression test *first*, and watch it fail.
- Make the fix, and watch it pass.
- Commit the fix on its own, separate from any refactoring, with a message that explains the cause.

This loop works on any code. What is special about legacy code is that you often have to build the reproduction harness yourself, using the seams from Module 2.

## Common mistakes

- Changing several things at once. If the bug disappears, you don't know which change fixed it, and the others may have broken something else.
- Fixing the symptom: \`if (count > 100) count = count / 10\`. The cause is still there and will surface elsewhere.
- Trusting the bug report's diagnosis. "The discount is wrong" may really be "the quantity is a string". Reproduce the *observation*, not the theory.
- Stopping when the symptom goes away. If you can't explain why the fix works, you haven't finished.`,
          keyTerms: [
            { term: "Reproduction", definition: "A reliable way to make a defect happen on demand, ideally as a fast failing test." },
            { term: "Minimisation", definition: "Shrinking a failing input to the smallest case that still fails." },
            { term: "Regression test", definition: "A test that reproduces a fixed bug, so it fails if the bug ever returns." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Write an input minimiser",
            prompt: "Write `minimise(items, fails)`. `items` is an array that makes `fails(items)` return true. Repeatedly try removing one item at a time; whenever the smaller array still fails, keep it and start again. Return the smallest array you reach. Don't modify the original array.",
            starter: "function minimise(items, fails) {\n  // remove one item at a time while the input still fails\n  return items;\n}",
            solution: "function minimise(items, fails) {\n  var current = items.slice();\n  var changed = true;\n  while (changed) {\n    changed = false;\n    for (var i = 0; i < current.length; i++) {\n      var candidate = current.slice(0, i).concat(current.slice(i + 1));\n      if (fails(candidate)) {\n        current = candidate;\n        changed = true;\n        break;\n      }\n    }\n  }\n  return current;\n}",
            tests: [
              { name: "finds the two items that together cause the failure", check: "minimise(['tea', 'gift-card', 'milk', 'coupon', 'bread'], function (xs) { return xs.indexOf('gift-card') >= 0 && xs.indexOf('coupon') >= 0; }).join(',') === 'gift-card,coupon'" },
              { name: "finds a single culprit", check: "minimise([1, 2, 3, 4, 5, 6], function (xs) { return xs.indexOf(4) >= 0; }).join(',') === '4'" },
              { name: "does not modify the input", check: "(function () { var xs = [1, 2, 3]; minimise(xs, function (a) { return a.indexOf(2) >= 0; }); return xs.length === 3; })()" },
            ],
            hints: [
              "Build each candidate with current.slice(0, i).concat(current.slice(i + 1)).",
              "Use a while loop that keeps going as long as the last pass removed something.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "You can't reproduce a customer's bug with a hand-typed example. What is the best next step?",
              options: [
                "Close the ticket as cannot reproduce",
                "Add defensive checks around every suspicious line in the module",
                "Get the customer's real data and compare environments",
                "Rewrite the function in a clearer style",
              ],
              answer: 2,
              feedback: [
                "The customer saw it, so it is real; your reproduction is what's missing.",
                "Unaimed changes may hide the symptom without fixing anything.",
                "Correct. Real input and environment differences are the usual reason a bug won't reproduce.",
                "A rewrite without a reproduction can't show whether the bug is gone.",
              ],
              explain: "Hand-typed data often differs from real data in exactly the detail that matters, such as a string instead of a number. Use the real input and close environment gaps one at a time.",
            },
            {
              type: "scenario",
              prompt: "What is wrong with this debugging step?",
              scenario: "To test the hypothesis \"discounts break for gold members\", a developer changes the customer to gold, switches the coupon type, and upgrades the date library, all in one run. The bug disappears.",
              options: [
                "It changed three variables in a single experiment",
                "Nothing: the bug is gone and the work is done",
                "Gold members should have been tested in production instead",
                "The date library should have been downgraded instead",
              ],
              answer: 0,
              feedback: [
                "Correct. Change one variable per experiment, or you can't tell which change mattered.",
                "A symptom that disappears without an explanation is likely to return.",
                "Experimenting on production customers is risky and still changes many variables.",
                "The direction of the library change isn't the issue; the number of changes is.",
              ],
              explain: "An experiment must change one variable at a time. With three changes, any one of them, or a combination, could explain the result.",
            },
          ],
          takeaways: [
            "Reproduce with real data before you change any code.",
            "Minimise the failing input; the smallest case points at the cause.",
            "Test one hypothesis by changing one variable, and keep a log.",
            "Fix with a regression test, in a commit of its own.",
          ],
        },
        {
          id: "git-bisect-and-history",
          title: "git bisect and history as evidence",
          objectives: [
            "Find the commit that introduced a regression with git bisect, manually and with bisect run",
            "Search history with git log -S, -G and -L",
            "Use git blame while understanding its limits",
          ],
          body: `"Birthday bonuses worked last spring. Now they arrive a month late." The code is 3,000 lines, and nobody remembers touching that rule. But you have something better than memory: a Git history with hundreds of commits. Somewhere between "worked" and "broken" is the commit that changed the behaviour. Git can find it for you.

## git bisect: binary search through history

\`git bisect\` asks you to mark one commit **good** (the behaviour was right) and one **bad** (it was wrong). It checks out a commit halfway between. You test it and mark it good or bad, which halves the range each time. With 1,000 commits in the range, you need about 10 tests.

\`\`\`text
 good                                         bad
  v                                            v
  o---o---o---o---o---o---o---o---o---o---o---o
                      ^ test 1: good
                                  ^ test 2: bad
                              ^ test 3: bad
                          ^ test 4: good

  first bad commit = the one after test 4 (test 3)
\`\`\`

A manual session:

\`\`\`bash
git bisect start
git bisect bad HEAD
git bisect good v2.3.0
# Git checks out a commit in the middle. Test it, then:
git bisect good      # or: git bisect bad
# ...repeat until Git prints "<sha> is the first bad commit"
git bisect reset     # return to where you started
\`\`\`

You can also write \`git bisect start HEAD v2.3.0\`, giving the bad commit first and then the good one. If a commit can't be tested, for example because it doesn't build, run \`git bisect skip\` and Git picks a nearby commit instead.

## Automate it with git bisect run

If a script can tell good from bad, Git can run the whole search. The script's exit code is the answer:

- **0** means good;
- **1 to 127**, except 125, means bad;
- **125** means "can't test this commit, skip it";
- any other code stops the bisect.

\`\`\`bash
cat > /tmp/bisect-check.sh <<'EOF'
#!/bin/sh
# exit 0 = good, 1 = bad, 125 = skip
npm ci --silent || exit 125
node /tmp/check-birthday-bonus.js
EOF
chmod +x /tmp/bisect-check.sh

git bisect start HEAD v2.3.0
git bisect run /tmp/bisect-check.sh
git bisect reset
\`\`\`

Two details matter. Keep the script, *and every check file it runs*, **outside the repository**. A check committed later than the bug doesn't exist in older commits. Node then exits with 1, and Git blames an innocent commit. And make install or build failures exit with 125, so a broken build is skipped instead of being marked as the bug.

The check itself is usually a tiny characterisation test. Here, \`/tmp/check-birthday-bonus.js\` would load the code with \`require(process.cwd() + "/src/rewards.js")\`, call the function on a fixed date, and exit 1 if the birthday bonus lands in the wrong month. Old commits may not have the clock seam from Module 2 yet, so fix the date by replacing the global \`Date\` inside the check.

## Search history by content

Bisect finds *when behaviour changed*. Sometimes you want *when code changed*:

\`\`\`bash
# Commits that added or removed the string Math.random
git log -S"Math.random" --oneline -- src/rewards.js

# Commits whose added or removed lines match a regular expression
git log -G"birthday.*bonus" --oneline

# The full history of one function, with diffs
git log -L :calcPoints:src/rewards.js

# History of a file, following it across renames
git log --follow --oneline -- src/rewards.js
\`\`\`

\`-S\` finds commits that changed the *number of occurrences* of a string, so it is good for "when was this call added or removed?" \`-G\` matches any added or removed line against a regex, even when the count stays the same. \`-L\` traces a line range or a function through history.

## git blame, and its limits

\`git blame src/rewards.js\` shows, for each line, the last commit that changed it. It is useful, but it is easy to misread:

- It shows the *last* change, not the origin. A formatting commit or a variable rename "owns" every line it touched.
- Moved or copied code is attributed to the move unless you ask Git to detect it: \`git blame -w -C\` ignores whitespace and looks for lines moved or copied from other files changed in the same commit (repeat \`-C\` to search further).
- Bulk formatting commits can be skipped by listing them in a file and running \`git blame --ignore-revs-file .git-blame-ignore-revs\`. You can make that permanent with \`git config blame.ignoreRevsFile .git-blame-ignore-revs\`.
- Blame tells you who and when, never *why* or *who is at fault*. Read the commit message and its pull request for the why. Use blame to find context, not culprits.

## History as evidence

Commit messages, linked tickets and pull-request discussions are often the only record of *why* the code is the way it is. Before you "fix" an odd-looking rule, search its history. You may find "Round down: required by the 2019 tax ruling" and save yourself from creating a new bug. This is also why the commits you write in this course name their reason.

## When not to use it

Bisect needs a good commit and a reliable test. If the bug was always there, or depends on data rather than code, bisect will mislead you. Go back to reproducing and minimising instead.`,
          keyTerms: [
            { term: "git bisect", definition: "A Git command that binary-searches history between a good and a bad commit to find the first bad one." },
            { term: "git bisect run", definition: "Automates bisect with a script whose exit code means good (0), bad (1–127 except 125) or skip (125)." },
            { term: "Pickaxe search", definition: "Searching history for commits that added or removed a string (git log -S) or changed lines matching a regex (git log -G)." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Simulate git bisect",
            prompt: "Write `firstBad(commits, isBad)`. `commits` is an array of commit ids from oldest to newest; the first is known good and the last is known bad. `isBad(id)` returns true for every commit from the first bad one onwards. Use binary search, like git bisect, and return an object `{ commit, tests }`, where `tests` is how many times you called `isBad`.",
            starter: "function firstBad(commits, isBad) {\n  var tests = 0;\n  // check commits one by one from the start\n  for (var i = 1; i < commits.length; i++) {\n    tests++;\n    if (isBad(commits[i])) return { commit: commits[i], tests: tests };\n  }\n  return { commit: commits[commits.length - 1], tests: tests };\n}",
            solution: "function firstBad(commits, isBad) {\n  var good = 0;\n  var bad = commits.length - 1;\n  var tests = 0;\n  while (bad - good > 1) {\n    var mid = Math.floor((good + bad) / 2);\n    tests++;\n    if (isBad(commits[mid])) bad = mid;\n    else good = mid;\n  }\n  return { commit: commits[bad], tests: tests };\n}",
            tests: [
              { name: "finds the first bad commit", check: "(function () { var c = []; for (var i = 0; i < 100; i++) c.push('c' + i); return firstBad(c, function (id) { return +id.slice(1) >= 37; }).commit === 'c37'; })()" },
              { name: "uses about log2(n) tests", check: "(function () { var c = []; for (var i = 0; i < 1000; i++) c.push('c' + i); return firstBad(c, function (id) { return +id.slice(1) >= 700; }).tests <= 10; })()" },
              { name: "works when the last commit is the first bad one", check: "firstBad(['a', 'b', 'c'], function (id) { return id === 'c'; }).commit === 'c'" },
            ],
            hints: [
              "Keep two indexes: the latest known good and the earliest known bad.",
              "Test the midpoint and move one of the two indexes, until they are next to each other.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Your git bisect run script exits with code 125 on one commit. What does Git do?",
              options: [
                "Marks the commit as bad",
                "Marks the commit as good",
                "Aborts the whole bisect session",
                "Skips that commit",
              ],
              answer: 3,
              feedback: [
                "Bad is 1 to 127 except 125. 125 is reserved for skipping.",
                "Good is exit code 0.",
                "Codes outside 0 to 127 abort; 125 does not.",
                "Correct. 125 means the commit can't be tested, so Git skips it.",
              ],
              explain: "For git bisect run, 0 is good, 1–127 except 125 is bad, 125 is skip, and anything else aborts.",
            },
            {
              type: "multi",
              prompt: "Which statements about git blame are accurate? Select all that apply.",
              options: [
                "It shows the last commit that changed each line",
                "It shows who originally designed the logic on each line",
                "A reformatting commit can hide the earlier history of lines",
                "-w -C helps it see through whitespace changes and moved code",
                "It explains why each line was written",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Correct. Blame reports the most recent change to each line.",
                "The last change may be a rename or a reformat, not the original design.",
                "Correct. Formatting commits own every line they touched; an ignore-revs file helps.",
                "Correct. -w ignores whitespace and -C detects lines moved or copied from other files.",
                "Blame shows who and when. The why lives in commit messages and pull requests.",
              ],
              explain: "Blame reports the last change per line. Use -w, -C and an ignore-revs file to see past noise, and read commit messages for the reasons.",
            },
          ],
          takeaways: [
            "git bisect binary-searches history; bisect run automates it with exit codes 0, 1–127 and 125.",
            "Keep the bisect script and its check outside the repository, and exit 125 when a commit can't be tested.",
            "git log -S, -G and -L search history by content.",
            "Blame shows the last change, not the reason; read the commit and its review.",
          ],
          resources: [
            { title: "git-bisect documentation", url: "https://git-scm.com/docs/git-bisect", note: "Official reference for bisect and bisect run" },
          ],
        },
        {
          id: "logging-and-assertions",
          title: "Logging and assertions to learn what code does",
          objectives: [
            "Add temporary, structured logging to answer a specific question",
            "Use assertions to document and check assumptions in legacy code",
            "Find out whether a branch is ever used in production before changing it",
          ],
          body: `You are about to simplify a shipping function with a strange branch: UK postcodes starting with \`BT\`, \`IM\`, \`JE\` or \`GY\` get a special zone. Is that branch still used? Does any real order reach it? Reading the code can't tell you. The data in production can. When reading and tests run out, you can make the code report on itself.

## Logging to answer a question

Debug logging works best when it is aimed. Decide what question it answers, log exactly that, and remove it once it has been answered. Structured lines, an event name plus \`key=value\` pairs, are easy to search and count.

\`\`\`javascript
var logLines = [];
function trace(event, fields) {
  var parts = [event];
  for (var key in fields) parts.push(key + "=" + fields[key]);
  logLines.push(parts.join(" "));
}
function shippingZone(country, postcode, orderId) {
  if (country == "UK" && /^(BT|IM|JE|GY)/.test(postcode)) {
    // area letters only: a full postcode can identify a household
    trace("zone.branch", { branch: "uk-remote", area: postcode.slice(0, 2), order: orderId });
    return "UK-REMOTE";
  }
  if (country == "UK") return "UK";
  return "INTL";
}
shippingZone("UK", "LS2 7HY", 1001);
shippingZone("UK", "BT1 1AA", 1002);
shippingZone("FR", "75001", 1003);
console.log(logLines.join("\\n"));
// Output:
// zone.branch branch=uk-remote area=BT order=1002
\`\`\`

After a week in production, counting \`zone.branch branch=uk-remote\` lines tells you whether the branch matters. If it fires a few hundred times a day, it is a live business rule that needs a characterisation test and a conversation with the product owner. If it never fires, you have evidence, though not proof, that it may be dead code. Module 5 covers deleting it safely.

Good practice for investigative logging:

- **Log facts the question needs, not everything.** Branch taken, key inputs and outputs, and an identifier to correlate events.
- **Never log secrets or personal data.** Passwords, tokens, full card numbers, and usually addresses, full postcodes and emails must not reach logs. Log an order id instead of the customer's details.
- **Mark it temporary.** Put a ticket reference in the event name or a comment so it gets removed.

Production logging, metrics and tracing as a system-wide discipline are covered in [Software Architecture and System Design](#/course/software-architecture-system-design). Here, logging is a microscope you point at one question.

## Assertions: write your assumptions down

While reading legacy code you form beliefs: "total is always a number here", "this list is never empty". An **assertion** turns a belief into a check that fails loudly if it is wrong:

\`\`\`javascript
function assert(condition, message) {
  if (!condition) throw new Error("Assertion failed: " + message);
}
function applyCoupon(total, coupon) {
  assert(typeof total === "number", "total is a number, got " + typeof total);
  var result = coupon.type == "fixed" ? total - coupon.value : total * (1 - coupon.value / 100);
  assert(result >= 0, "discounted total is not negative, got " + result);
  return result;
}
console.log(applyCoupon(20, { type: "percent", value: 10 }));
try {
  applyCoupon(3, { type: "fixed", value: 5 });
} catch (e) {
  console.log(e.message);
}
// Output:
// 18
// Assertion failed: discounted total is not negative, got -2
\`\`\`

The second assertion has found something real: a fixed coupon larger than the basket makes the total negative. Assertions are documentation that checks itself. They are also cheap probes: run the characterisation suite with them in place, and every hidden assumption that fails becomes a known fact.

## Assertions in production: be careful

An assertion that throws in a test is a gift. The same assertion throwing in production can take down a checkout that was working "well enough" for years. For legacy code in production, prefer a *reporting* assertion first. It logs the violation and lets the code continue. Once the logs show it never fires, you can make it strict. This is the same evidence-first habit as the branch logging above.

## Reading what the code really does

Between logs, assertions and the characterisation tests from Module 2, you can answer most "what does this do?" questions with evidence:

- **Which branches run?** Temporary branch logging, or coverage reports from the test suite.
- **What values arrive?** Log the types and ranges of inputs at the entry point.
- **What do we assume?** Assertions, first reporting, later strict.

## When not to use it

- Don't leave investigative logging in forever. Noisy logs hide the lines that matter and cost money to store.
- Don't add a strict assertion on a production hot path without knowing whether it fires. Use the reporting form first.
- Don't use logging instead of a reproduction when you can reproduce locally. A debugger or a failing test is faster.`,
          keyTerms: [
            { term: "Structured logging", definition: "Logging events as a name plus key=value fields so they can be searched and counted." },
            { term: "Assertion", definition: "A check that an assumption holds, which fails loudly when it doesn't." },
            { term: "Reporting assertion", definition: "An assertion that records a violation and lets the program continue, used before making a check strict." },
          ],
          exercise: {
            type: "predict",
            title: "Predict which assertions fire",
            language: "javascript",
            code: "var violations = [];\nfunction check(ok, msg) {\n  if (!ok) violations.push(msg);\n}\nfunction nights(stay) {\n  check(stay.end > stay.start, \"end after start\");\n  check(stay.guests >= 1, \"at least one guest\");\n  return stay.end - stay.start;\n}\nvar n = nights({ start: 10, end: 8, guests: 2 }) + nights({ start: 1, end: 4, guests: 0 });\nconsole.log(n + \" \" + violations.join(\"; \"));",
            prompt: "This uses reporting assertions that record violations instead of throwing. What does it print?",
            accept: ["1 end after start; at least one guest"],
            explain: "The first stay gives 8 - 10 = -2 and violates \"end after start\". The second gives 3 and violates \"at least one guest\". The total is -2 + 3 = 1, and the program continues because the checks only record.",
          },
          check: [
            {
              type: "single",
              prompt: "Which log line is the best choice for finding out whether a legacy branch is used?",
              options: [
                "console.log(\"here\")",
                "zone.branch branch=uk-remote order=48213",
                "A dump of the whole order object, including the address",
                "zone.branch customerEmail=sam@example.com",
              ],
              answer: 1,
              feedback: [
                "Unlabelled lines can't be searched or counted reliably.",
                "Correct. It names the event and branch and carries an id, without personal data.",
                "Whole-object dumps are noisy and leak personal data into logs.",
                "Logging email addresses puts personal data in logs; use an id instead.",
              ],
              explain: "Investigative logs should be structured, minimal and free of personal data, with an id to correlate events.",
            },
            {
              type: "scenario",
              prompt: "What is the safest way to add this check?",
              scenario: "You believe `basket.items` is never empty when `checkout()` runs, but checkout has run in production for years and you are not certain.",
              options: [
                "Log violations first; make it strict once logs show none",
                "Add a strict assertion that throws if items is empty",
                "Add nothing: comments are enough to record assumptions",
                "Remove the empty-basket handling code to see if anyone complains",
              ],
              answer: 0,
              feedback: [
                "Correct. Gather evidence first, then tighten the check.",
                "If your belief is wrong, a strict check could break working checkouts.",
                "A comment can't tell you when the assumption is false.",
                "Removing behaviour to see who complains turns customers into your test suite.",
              ],
              explain: "In production legacy code, start with an assertion that reports and continues. Make it strict when evidence shows it never fires.",
            },
          ],
          takeaways: [
            "Aim logging at one question, keep it structured, and remove it afterwards.",
            "Never log secrets or personal data; log ids.",
            "Assertions document assumptions; in production start with reporting, then go strict.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Order the steps of the scientific debugging loop.",
            items: [
              "Reproduce the defect with real data",
              "Minimise the failing input",
              "Write down one specific hypothesis",
              "Run an experiment that changes one variable",
              "Fix the cause and add a regression test in its own commit",
            ],
            explain: "Reproduce, minimise, hypothesise, test one variable, then fix with a regression test. If the experiment refutes the hypothesis, form a new one.",
          },
          {
            type: "fill",
            prompt: "A commit changed `round(total, 2)` to `round(total, 0)`. Searching with `git log -S\"round(\"` doesn't list it, because the number of `round(` calls stayed the same. Complete the search that does list it: `git log ____\"round\\(\" --oneline`.",
            accept: ["-G", "G"],
            caseSensitive: true,
            explain: "-S lists commits that change how many times a string occurs. -G lists commits where any added or removed line matches the regular expression, so it catches an edited call.",
          },
          {
            type: "single",
            prompt: "Which command lists commits that added or removed calls to `legacyRound`?",
            options: [
              "git blame -S legacyRound src/pricing.js",
              "git bisect good legacyRound",
              "git log -S\"legacyRound\" --oneline",
              "git show legacyRound",
            ],
            answer: 2,
            feedback: [
              "blame has no -S option for this; it shows the last change per line.",
              "bisect good marks a commit as good; it doesn't search for text.",
              "Correct. The pickaxe option -S finds commits that changed the number of occurrences of a string.",
              "git show displays one object, such as a commit; it doesn't search history.",
            ],
            explain: "git log -S searches for commits where the number of occurrences of a string changed, which finds additions and removals.",
          },
          {
            type: "debug",
            prompt: "This bisect simulation should return the first bad commit, but it returns a good one instead. Click the faulty line.",
            language: "javascript",
            code: "function firstBad(commits, isBad) {\n  var good = 0;\n  var bad = commits.length - 1;\n  while (bad - good > 1) {\n    var mid = Math.floor((good + bad) / 2);\n    if (isBad(commits[mid])) bad = mid;\n    else good = mid;\n  }\n  return commits[good];\n}\nconsole.log(firstBad([\"a\", \"b\", \"c\", \"d\"], function (c) { return c >= \"c\"; }));",
            answerLine: 9,
            fix: "return commits[bad];",
            explain: "When the loop ends, good and bad are neighbours. The first bad commit is at index bad, not good.",
          },
          {
            type: "scenario",
            prompt: "Why might the bisect point to the wrong commit?",
            scenario: "A team runs `git bisect run npm test`. Some old commits don't build because a dependency has disappeared from the registry, and npm test exits with code 1 for them.",
            options: [
              "npm test is too slow for git bisect run",
              "The good commit must always be HEAD",
              "git bisect can't run npm commands at all",
              "Build failures are marked bad",
            ],
            answer: 3,
            feedback: [
              "Speed affects how long it takes, not which commit is reported.",
              "HEAD is usually the bad commit; the good one is older.",
              "bisect run can run any command or script.",
              "Correct. A wrapper should exit 125 when the build fails, so those commits are skipped.",
            ],
            explain: "Exit code 1 means bad. A commit that can't be built must exit 125 instead, or bisect blames an unrelated commit.",
          },
          {
            type: "short",
            prompt: "A colleague says, \"git blame says Priya wrote this broken line, so it's her bug.\" Explain what blame actually shows and what you would check instead.",
            modelAnswer: "Blame only shows the last commit that changed each line. That might be a reformat, a rename or a move, not the change that introduced the behaviour. It says nothing about why the line exists. I would read the commit message and pull request, use git log -S or -L to see how the logic changed over time, and use git bisect with a test to find the commit that actually changed behaviour. The aim is to understand the cause, not to assign blame to a person.",
            keyPoints: [
              "Blame shows the last change to a line, which may be cosmetic",
              "Commit messages and pull requests explain why",
              "git log -S/-L or git bisect find when behaviour actually changed",
              "Use history to understand causes, not to blame people",
            ],
          },
          {
            type: "multi",
            prompt: "Which are good practices for temporary investigative logging? Select all that apply.",
            options: [
              "Log a named event and key=value fields",
              "Include an order id to correlate events",
              "Log the full customer record for context",
              "Remove the logging once the question is answered",
              "Put a ticket reference in the event name",
            ],
            answers: [0, 1, 3, 4],
            feedback: [
              "Correct. Structured lines can be searched and counted.",
              "Correct. An id links events without exposing personal data.",
              "Full records leak personal data and drown the signal.",
              "Correct. Investigative logging is temporary by design.",
              "Correct. The reference marks the line as temporary, so it gets removed.",
            ],
            explain: "Aim logging at one question, use structured fields and ids, avoid personal data, and remove it afterwards.",
          },
        ],
      },
    },
    {
      id: "large-scale-change",
      title: "Large-scale change",
      summary: "Replace systems and change shared interfaces gradually, with the strangler fig, branch by abstraction, expand/contract and feature flags, and delete dead code safely.",
      lessons: [
        {
          id: "strangler-fig-and-branch-by-abstraction",
          title: "Strangler fig and branch by abstraction",
          objectives: [
            "Explain how a strangler fig migration routes behaviour to new code piece by piece",
            "Use branch by abstraction to replace a component on the main branch",
            "Compare old and new implementations before switching over",
          ],
          body: `Your company's order system is a ten-year-old application. Leadership wants it replaced. The tempting plan is a big-bang rewrite: build the new system on the side for eighteen months, then switch over one weekend. In practice the old system keeps changing during those eighteen months. The new one has to chase it, the switch-over weekend is terrifying, and nobody gets value from the new code until it is finished.

There is a way to replace a system without stopping, and without a single risky cut-over.

## The strangler fig

Martin Fowler named this pattern after strangler fig plants, which grow around a host tree until they can stand on their own. A **strangler fig** migration puts a routing layer in front of the old system. You then move one piece of behaviour at a time to the new system and switch its route over. The old system shrinks until nothing routes to it, and then you remove it.

\`\`\`text
          requests
             |
             v
     +---------------+
     | routing facade|
     +---+-------+---+
         |       |
 /invoices      everything else
 /receipts       |
         |       |
         v       v
   +--------+ +--------------+
   |  new   | | legacy system|
   | service| | (shrinking)  |
   +--------+ +--------------+
\`\`\`

The facade is often a reverse proxy or an API gateway. Inside one codebase it can be a simple router:

\`\`\`javascript
function legacyApp(path) { return "legacy handled " + path; }
function newApp(path) { return "new handled " + path; }
var MIGRATED = ["/invoices", "/receipts"];
function facade(path) {
  for (var i = 0; i < MIGRATED.length; i++) {
    if (path === MIGRATED[i] || path.indexOf(MIGRATED[i] + "/") === 0) return newApp(path);
  }
  return legacyApp(path);
}
console.log(facade("/invoices/42"));
console.log(facade("/orders/7"));
// Output:
// new handled /invoices/42
// legacy handled /orders/7
\`\`\`

Each migrated route is a small, reversible release: if the new invoices code misbehaves, remove \`"/invoices"\` from the list and traffic goes back to the old code. Value arrives with every route, not only at the end.

Practical points:

- Start with a piece that is valuable and fairly separate, not the most tangled core.
- Decide how data is shared. Early on, the new code often reads the old database. Separating data comes later, often with expand/contract (next lesson).
- Track what is left. A migration that stalls at 70% leaves you running two systems, which is worse than either one.

## Branch by abstraction

The strangler fig works at the edges of a system. Inside a codebase, you might need to replace a component that many modules call, such as a tax calculator or a persistence library. Doing that on a long-lived feature branch leads to months of merge conflicts.

**Branch by abstraction** makes the change on the main branch instead, in steps that are each safe to release:

1. **Introduce an abstraction** in front of the old component, such as a \`taxService\` with a \`taxFor(amount)\` method that calls the old code.
2. **Move callers** to the abstraction, a few at a time. Behaviour doesn't change.
3. **Build the new implementation** behind the same abstraction, with its own tests.
4. **Switch** the abstraction to the new implementation, often behind a flag, so you can switch back.
5. **Delete** the old implementation, and the abstraction too if it no longer earns its place.

Before switching, compare the two implementations on real or generated inputs:

\`\`\`javascript
var legacyTax = { taxFor: function (amount) { return Math.round(amount * 0.2 * 100) / 100; } };
var newTax = { taxFor: function (amount) { return Math.floor(amount * 20) / 100; } };
var amounts = [9.99, 10, 123.45, 0.05];
var mismatches = 0;
for (var i = 0; i < amounts.length; i++) {
  var a = legacyTax.taxFor(amounts[i]);
  var b = newTax.taxFor(amounts[i]);
  if (a !== b) {
    mismatches++;
    console.log("mismatch " + amounts[i] + ": " + a + " vs " + b);
  }
}
console.log("mismatches: " + mismatches);
// Output:
// mismatch 9.99: 2 vs 1.99
// mismatches: 1
\`\`\`

The new implementation rounds down where the old one rounds to nearest. You found that before any customer did. Whether the old behaviour was right is a question for the business. Either way, the decision is now deliberate. In production, the same comparison can run in the background on live traffic: serve the old result, compute the new one, and log any difference. This is sometimes called a parallel run.

## When not to use them

- **Small components:** if a change fits in one reviewable pull request, an abstraction layer is overhead.
- **No routing point:** a strangler fig needs somewhere to intercept requests. If you can't find one, create a seam first.
- **Endless migrations:** both patterns create a temporary period where two versions exist. Without an owner and a finish line, temporary becomes permanent.

## Common mistakes

- Forgetting the final deletion step, so the codebase carries both versions for years.
- Migrating the easiest pieces first and leaving the hard core to nobody.
- Switching implementations without comparing their outputs first.`,
          keyTerms: [
            { term: "Strangler fig", definition: "Replacing a system gradually by routing more and more behaviour to new code until the old system can be removed." },
            { term: "Routing facade", definition: "A layer in front of old and new systems that decides which one handles each request." },
            { term: "Branch by abstraction", definition: "Replacing a component on the main branch by putting an abstraction in front of it, building the new version behind it, then switching." },
            { term: "Parallel run", definition: "Running old and new implementations on the same inputs and comparing results before switching over." },
          ],
          exercise: {
            type: "match",
            title: "Match the migration step to its purpose",
            prompt: "Match each step of an incremental migration to what it achieves.",
            pairs: [
              ["Add a routing facade in front of the old system", "Creates the point where traffic can be moved route by route"],
              ["Introduce an abstraction over the old component", "Lets callers stop depending on the old implementation directly"],
              ["Run old and new implementations side by side", "Reveals differences in behaviour before customers see them"],
              ["Switch behind a flag", "Makes the cut-over reversible without a deployment"],
              ["Delete the old implementation", "Ends the period of maintaining two versions"],
            ],
            explain: "Incremental migrations work because each step is small, safe and reversible, and because they end with a deliberate deletion.",
          },
          check: [
            {
              type: "scenario",
              prompt: "Which approach fits best?",
              scenario: "A team must replace the persistence library used by 60 modules in one codebase. A previous attempt on a feature branch was abandoned after three months of merge conflicts.",
              options: [
                "Another feature branch, rebased more often",
                "Branch by abstraction on main, in small steps",
                "A strangler fig facade in front of the web server",
                "Freeze all other work until the swap is done",
              ],
              answer: 1,
              feedback: [
                "Rebasing more often reduces the pain but keeps a long-lived branch, the root problem.",
                "Correct. Each step lands on main and is safe to release, so there is no branch to diverge.",
                "A strangler fig routes requests at the edge; this change is inside the codebase.",
                "Freezing work is costly and still produces one huge risky change.",
              ],
              explain: "Branch by abstraction replaces internal components on the main branch through small, releasable steps, avoiding long-lived branches.",
            },
            {
              type: "single",
              prompt: "What is the main advantage of a strangler fig migration over a big-bang rewrite?",
              options: [
                "The new system can use any programming language",
                "No routing layer is required",
                "Small, reversible releases",
                "It is faster to write the whole new system",
              ],
              answer: 2,
              feedback: [
                "Both approaches allow a new language; that isn't what distinguishes them.",
                "A routing facade is the heart of the pattern.",
                "Correct. Each migrated piece goes live and can be routed back if it misbehaves.",
                "Total effort may be similar or larger; the gain is in risk and early value.",
              ],
              explain: "The strangler fig trades one large, risky cut-over for many small ones, each delivering value and each reversible.",
            },
          ],
          takeaways: [
            "A strangler fig routes behaviour to new code piece by piece until the old system can go.",
            "Branch by abstraction replaces an internal component on main through releasable steps.",
            "Compare old and new outputs before switching, and finish by deleting the old code.",
          ],
          resources: [
            { title: "Strangler Fig Application", url: "https://martinfowler.com/bliki/StranglerFigApplication.html", note: "Martin Fowler's article naming the pattern" },
            { title: "Branch By Abstraction", url: "https://martinfowler.com/bliki/BranchByAbstraction.html", note: "Step-by-step description of the technique" },
          ],
        },
        {
          id: "expand-contract",
          title: "Parallel change: expand and contract",
          objectives: [
            "Change a function signature, API field or database column without breaking callers",
            "Sequence expand, migrate and contract steps across several deployments",
            "Measure when it is safe to contract",
          ],
          body: `You want to rename the \`postcode\` column to \`postal_code\`, because the shop now ships to the US. The obvious way is one migration that renames the column and one code change that uses the new name. Then you deploy. For a few seconds or minutes, servers still running the old code query a column that no longer exists. Errors spike. Worse, a nightly export job owned by another team breaks the next morning, because nobody knew it read that column.

Any interface with more than one user can't be changed in one step: a database column, an API field, a function used across modules, an event format. **Parallel change**, also called **expand/contract**, splits the change into three phases. Each phase is safe on its own.

\`\`\`text
 time --------------------------------------------->

 EXPAND          MIGRATE               CONTRACT
 add new form    move every user       remove old form
 keep old form   to the new form       (only when
 write both                             usage is zero)

 old: ##########################--------
 new:        ###############################
\`\`\`

## Expand

Add the new form next to the old one. Nothing that exists today changes.

\`\`\`sql
-- Expand: add the new column; old code ignores it
ALTER TABLE customers ADD COLUMN postal_code TEXT;
\`\`\`

Next, deploy code that **writes both** columns on every insert and update, so new and edited rows stay in sync. Only once that is running everywhere, backfill the existing rows. If you backfill first, old code can still edit a row afterwards and leave its \`postal_code\` stale.

\`\`\`sql
-- Backfill existing rows (in batches on a large table)
UPDATE customers SET postal_code = postcode
WHERE postal_code IS DISTINCT FROM postcode;
\`\`\`

\`IS DISTINCT FROM\` is a comparison that treats NULL as an ordinary value. MySQL writes it as \`NOT (postal_code <=> postcode)\`. A simpler \`WHERE postal_code IS NULL\` misses some rows. During the rollout, a new server can write both columns and an old server can then update only \`postcode\`. That row is stale but not NULL. Copying from \`postcode\` is safe at this point, because every writer still keeps it up to date.

## Migrate

Move every reader to the new column, one at a time, and deploy each move. Old and new code can run side by side safely, because both columns hold the same data. This phase can take days or weeks when other teams own some of the readers. That is fine, because nothing is broken while you wait.

## Contract

When nothing reads the old column, stop writing it. Once that change has been deployed everywhere, remove it. If the old column is \`NOT NULL\` without a default, relax that constraint before you stop writing it, or every new insert will fail.

\`\`\`sql
-- Contract: only after every reader and writer has moved
ALTER TABLE customers DROP COLUMN postcode;
\`\`\`

The exact syntax, and whether these statements lock a large table, depends on your database. Check its documentation before running a migration on production data.

## The same idea for functions and APIs

Inside a codebase, a function that changes its parameters can accept both shapes for a while and count which one callers use:

\`\`\`javascript
var usage = { oldShape: 0, newShape: 0 };
function createShipment(args) {
  var postalCode;
  if (args.postalCode !== undefined) {
    postalCode = args.postalCode;
    usage.newShape++;
  } else {
    postalCode = args.postcode; // deprecated: remove when usage.oldShape stays at 0
    usage.oldShape++;
  }
  return "ship to " + postalCode;
}
console.log(createShipment({ postcode: "LS2 7HY" }));
console.log(createShipment({ postalCode: "YO1 6GA" }));
console.log("old callers: " + usage.oldShape + ", new callers: " + usage.newShape);
// Output:
// ship to LS2 7HY
// ship to YO1 6GA
// old callers: 1, new callers: 1
\`\`\`

Messages and events need the same care. Consumers may read a message from a queue hours or days after it was written, so keep accepting the old format until no old messages can remain.

For a public HTTP API, the expand phase adds the new field alongside the old one in responses and accepts both in requests. You announce a deprecation date, watch the logs for clients still using the old field, and contract only when they have moved.

## Knowing when to contract

Contracting too early is the classic failure. Get evidence that the old form is unused:

- usage counters or logs, as above, showing zero for a meaningful period, including monthly jobs;
- a code search across *every* repository that might use it, not only your own;
- for databases, query logs or access statistics, if your database provides them.

## When not to use it

If the only user of a function is in the same file, and one commit can change both, just change it. Parallel change is for interfaces with users you can't update at the same moment: other deployments, other services, other teams or other customers.

## Common mistakes

- Combining expand and contract in one deployment, which recreates the original problem.
- Forgetting the backfill, or filling only the empty rows, so some rows have a missing or stale new column.
- Never contracting, so the schema keeps both columns forever and new developers can't tell which is real.
- Writing only the new column during migration, so old code reading the old column sees stale data.`,
          keyTerms: [
            { term: "Parallel change", definition: "Changing an interface by adding the new form, migrating users, then removing the old form; also called expand/contract." },
            { term: "Backfill", definition: "Filling a newly added column or field with values for existing records." },
            { term: "Dual write", definition: "Writing both the old and the new form of a value during a migration so either can be read safely." },
          ],
          exercise: {
            type: "order",
            title: "Rename a column safely",
            prompt: "Put the steps for renaming `customers.postcode` to `postal_code` in a safe order. Each step is deployed separately.",
            items: [
              "Add the postal_code column, leaving postcode in place",
              "Deploy code that writes both columns on every insert and update",
              "Backfill postal_code for existing rows in batches",
              "Move each reader to postal_code, one deployment at a time",
              "Confirm from logs and code search that nothing reads postcode",
              "Stop writing postcode, and wait until that is deployed everywhere",
              "Drop the postcode column",
            ],
            explain: "Expand first: add the column, dual-write and backfill. Migrate readers while both columns stay in sync. Contract only after evidence that the old column is unused. Stop the writes in one deployment and drop the column in a later one, because servers running the previous version still write to it.",
          },
          check: [
            {
              type: "single",
              prompt: "Why is renaming a database column in one migration and one deployment risky?",
              options: [
                "Old code and other users break immediately",
                "SQL does not support renaming columns",
                "Renames are always slower than adding a column",
                "Backups can't be restored after a rename",
              ],
              answer: 0,
              feedback: [
                "Correct. During deployment old code still runs, and other teams' jobs may read the column.",
                "Many databases support renames; the problem is the users of the column.",
                "Speed isn't the main concern; correctness for existing users is.",
                "Backups are unaffected by renames.",
              ],
              explain: "An interface with several users can't change for all of them at the same instant. Expand/contract keeps both forms valid during the transition.",
            },
            {
              type: "multi",
              prompt: "Which are good evidence that it is safe to contract? Select all that apply.",
              options: [
                "Usage counters for the old form stay at zero for a full business cycle",
                "Your own repository no longer mentions the old field",
                "A search across every repository that might use it finds nothing",
                "The deprecation date announced to API clients has passed, and logs show no use",
                "A full week has passed after the expand step was deployed to production",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Correct. A full cycle catches monthly jobs and rare paths.",
                "Other teams' code may still use it; one repository isn't enough evidence.",
                "Correct. A cross-repository search catches users you don't own.",
                "Correct. A date plus evidence from logs is far safer than a date alone.",
                "Time alone proves nothing about who still uses the old form.",
              ],
              explain: "Contract on evidence of zero use, covering all users and a full business cycle, not on elapsed time or a single repository.",
            },
          ],
          takeaways: [
            "Interfaces with several users change in three phases: expand, migrate, contract.",
            "During migration, dual-write and backfill so both forms stay valid.",
            "Contract only on evidence that the old form is unused.",
          ],
          resources: [
            { title: "Parallel Change", url: "https://martinfowler.com/bliki/ParallelChange.html", note: "The expand, migrate and contract pattern" },
          ],
        },
        {
          id: "feature-flags-and-dead-code",
          title: "Feature flags, dark launches and deleting dead code",
          objectives: [
            "Use release flags, kill switches and percentage rollouts to make changes reversible",
            "Dark-launch a new code path and compare its results safely",
            "Delete dead code and old flags with evidence",
          ],
          body: `The new checkout is finished, tested and merged. Releasing it to every customer at once still feels like the big-bang cut-over this module has been avoiding. What if it fails under real traffic? Rolling back means a new deployment, which takes twenty minutes while orders fail.

A **feature flag** (or feature toggle) separates *deploying* code from *releasing* it. The new code is in production but switched off. You turn it on for some users, watch what happens, and turn it off in seconds if something goes wrong.

## Kinds of flags

Pete Hodgson's article on martinfowler.com, *Feature Toggles (aka Feature Flags)*, distinguishes flags by purpose and lifetime. A simplified version:

| Kind | Purpose | Lifetime |
|---|---|---|
| Release flag | Hide unfinished or unproven code | Days to weeks, then delete |
| Experiment flag | Compare variants with real users | One experiment |
| Ops flag / kill switch | Turn off a costly or risky feature fast | Can be long-lived |
| Permission flag | Enable features for some customers | Long-lived, really product config |

The kind tells you when the flag should be removed. Most flags in a refactoring project are release flags, and they should be short-lived.

## A small flag check

Percentage rollouts must be **sticky**: the same user should get the same answer on every request, or their checkout will flip between versions. Hashing the user id gives a stable bucket from 0 to 99.

\`\`\`javascript
function bucket(userId, flagName) {
  var key = flagName + ":" + userId;
  var h = 0;
  for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) % 10007;
  return h % 100;
}
function isEnabled(flag, userId) {
  if (flag.killed) return false;
  if (flag.allow.indexOf(userId) >= 0) return true;
  return bucket(userId, flag.name) < flag.percent;
}
var newCheckout = { name: "new-checkout", percent: 20, allow: ["qa-1"], killed: false };
var on = 0;
for (var u = 0; u < 1000; u++) if (isEnabled(newCheckout, "user-" + u)) on++;
console.log("enabled for " + on + " of 1000 users");
console.log(isEnabled(newCheckout, "qa-1"));
newCheckout.killed = true;
console.log(isEnabled(newCheckout, "qa-1"));
// Output:
// enabled for 176 of 1000 users
// true
// false
\`\`\`

Notice three things. A 20% rollout gives *roughly* 20%, not exactly. Internal testers are allowed in explicitly. The kill switch overrides everything. Real projects usually use a flag service or library rather than hand-rolled code, but the ideas are the same.

## Dark launches

A **dark launch** runs new code in production without users seeing its result. For example, the checkout calls both the old and the new price calculator, returns the old result, and logs any difference. You get real traffic, real data and real performance numbers with no customer risk. It is the production version of the parallel run from the strangler fig lesson.

Be careful with side effects. A dark-launched path must not send emails, charge cards or write records that the old path also writes. Dark-launch calculations and reads. Shield writes behind fakes or skip them.

## Flags are debt

Every flag doubles the paths through the code it guards. Ten forgotten flags can mean behaviour that nobody can reason about. Old flags are also dangerous: re-enabling a stale flag can bring back code paths nobody has tested in years.

Habits that keep flags under control:

- Give every release flag an owner and an expiry date when you create it.
- Remove the flag, and the losing code path, as soon as the rollout reaches 100% and is stable.
- Treat "remove flag" as part of the feature's definition of done, not a later clean-up.

## Deleting dead code safely

Deleting code is the most satisfying refactoring, and it is safe when you have evidence:

1. **Search** every repository and configuration for references, including dynamic ones such as string-built names, reflection and routes in config files.
2. **Measure** in production with branch logging (Module 4) or a reporting assertion. Wait long enough to cover rare paths, such as month-end jobs.
3. **Delete** in its own commit, with the evidence in the message.
4. **Rely on history.** Git keeps the code. If it is ever needed again, \`git log -S\` will find it. You don't need to comment it out "just in case".

## When not to use them

- Don't flag tiny, low-risk changes. Each flag has a cost.
- Don't use flags to avoid finishing work. A flag that is never turned on is dead code with extra steps.
- Don't delete code just because tests don't cover it. Untested isn't the same as unused.

## Common mistakes

- Non-sticky percentage rollouts that flip users between versions.
- Commented-out blocks kept "in case we need them", which confuse every reader. Git already remembers them.`,
          keyTerms: [
            { term: "Feature flag", definition: "A runtime switch that turns a code path on or off without a new deployment." },
            { term: "Kill switch", definition: "A long-lived operational flag that quickly disables a risky or costly feature." },
            { term: "Dark launch", definition: "Running new code in production on real traffic without users seeing its results." },
            { term: "Dead code", definition: "Code that can no longer run, or whose results are never used." },
          ],
          exercise: {
            type: "classify",
            title: "Which kind of flag is this?",
            prompt: "Classify each flag by its purpose.",
            categories: ["Release flag", "Kill switch", "Permission flag"],
            items: [
              { text: "new-checkout: hides the rebuilt checkout until the rollout reaches 100%", category: "Release flag" },
              { text: "disable-recommendations: turns off an expensive recommendation call during traffic spikes", category: "Kill switch" },
              { text: "bulk-export: available only to customers on the business plan", category: "Permission flag" },
              { text: "money-value-object: switches price formatting to the new Money code during migration", category: "Release flag" },
              { text: "pause-email-sending: stops all marketing email if the provider starts failing", category: "Kill switch" },
              { text: "beta-reports: enabled for accounts that joined the beta programme", category: "Permission flag" },
            ],
            explain: "Release flags hide unfinished or unproven code and should be removed soon. Kill switches protect production and may live long. Permission flags are product configuration for particular customers.",
          },
          check: [
            {
              type: "single",
              prompt: "Why must a percentage rollout be sticky per user?",
              options: [
                "Flag services charge per evaluation",
                "Exactly 20% of users must be included",
                "Sticky flags evaluate faster in the browser",
                "Users must see one version consistently",
              ],
              answer: 3,
              feedback: [
                "Pricing models vary; consistency is the real reason.",
                "Hash-based rollouts are approximately, not exactly, the target percentage.",
                "Speed is not the concern; consistency is.",
                "Correct. A checkout that flips between versions mid-session confuses users and corrupts results.",
              ],
              explain: "Hashing a stable user id gives each user a fixed bucket, so they get the same version on every request.",
            },
            {
              type: "scenario",
              prompt: "What is the main risk of this dark launch?",
              scenario: "A team dark-launches a new order pipeline. For every checkout it runs both pipelines and shows the old result. Both pipelines send the confirmation email.",
              options: [
                "Real traffic makes the comparison less useful",
                "Customers get duplicate emails",
                "Dark launches can't measure performance",
                "Logging differences will slow the site too much",
              ],
              answer: 1,
              feedback: [
                "Real traffic is the whole point of a dark launch.",
                "Correct. The hidden path must not repeat side effects such as emails or charges.",
                "Measuring performance under real load is one of the main benefits.",
                "Logging differences is normally cheap; side effects are the real danger.",
              ],
              explain: "Dark launches should compute and compare, not act. Side effects such as emails, charges and writes must be suppressed or faked on the hidden path.",
            },
          ],
          takeaways: [
            "Flags separate deploying code from releasing it, and make releases reversible.",
            "Percentage rollouts must be sticky; kill switches override everything.",
            "Dark launches compare on real traffic but must not repeat side effects.",
            "Remove release flags and dead code promptly, on evidence; Git remembers the old code.",
          ],
          resources: [
            { title: "Feature Toggles (aka Feature Flags)", url: "https://martinfowler.com/articles/feature-toggles.html", note: "Pete Hodgson's article on kinds of flags and managing them" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Order the steps of branch by abstraction.",
            items: [
              "Introduce an abstraction that calls the old component",
              "Move callers to the abstraction in small steps",
              "Build the new implementation behind the abstraction",
              "Switch to the new implementation, ideally behind a flag",
              "Delete the old implementation",
            ],
            explain: "Each step lands on main and is safe to release. The final deletion is part of the technique, not an optional extra.",
          },
          {
            type: "scenario",
            prompt: "What is the safest next step?",
            scenario: "A team expanded an API to return both `postcode` and `postalCode`. Their own web app now uses only `postalCode`. A partner integration is unknown, and the logs have not been checked.",
            options: [
              "Check the logs and contract after a full cycle of zero use",
              "Remove postcode now: their own web app has already moved over",
              "Keep both fields forever to be safe",
              "Rename postalCode back to postcode",
            ],
            answer: 0,
            feedback: [
              "Correct. Contract on evidence that covers every client and a full business cycle.",
              "Their own app is only one client; the partner may still depend on the old field.",
              "Never contracting leaves confusing duplicates in the API permanently.",
              "That undoes the migration rather than finishing it.",
            ],
            explain: "Contract only when evidence shows the old form is unused by every client, not just the clients you own.",
          },
          {
            type: "multi",
            prompt: "Which practices keep feature flags from becoming debt? Select all that apply.",
            options: [
              "Give each release flag an owner and an expiry date",
              "Keep old flags in place in case you need them again",
              "Remove the flag and the losing path once the rollout is stable",
              "Leave flag removal for a yearly clean-up of the whole codebase",
              "Default every new flag to on in production",
            ],
            answers: [0, 2],
            feedback: [
              "Correct. Ownership and a date make removal someone's job.",
              "Stale flags multiply untested paths; Git keeps the history if you need it.",
              "Correct. Removing both the flag and the dead branch restores a single path.",
              "Flags pile up until then. Make removal part of the feature's definition of done.",
              "Defaulting on defeats the purpose of a gradual, reversible release.",
            ],
            explain: "Release flags are temporary. Owners, expiry dates and removal as part of done keep them from piling up.",
          },
          {
            type: "debug",
            prompt: "This flag check should let the kill switch override everything, but QA users still get the feature after it is killed. Click the faulty line.",
            language: "javascript",
            code: "function isEnabled(flag, userId, bucketOf) {\n  if (flag.allow.indexOf(userId) >= 0) return true;\n  return !flag.killed && bucketOf(userId) < flag.percent;\n}\nvar flag = { allow: [\"qa-1\"], killed: true, percent: 50 };\nconsole.log(isEnabled(flag, \"qa-1\", function () { return 10; }));",
            answerLine: 2,
            fix: "if (flag.allow.indexOf(userId) >= 0 && !flag.killed) return true;",
            explain: "The allow-list check returns true without looking at the kill switch, which only the rollout line respects. A kill switch must win over every other rule, including allow-lists.",
          },
          {
            type: "single",
            prompt: "A team wants to comment out an unused module \"in case we need it later\". What is the better practice?",
            options: [
              "Keep it commented out with a date and an owner",
              "Move it to a folder called old, outside src",
              "Delete it in a commit of its own",
              "Wrap it in an if (false) block",
            ],
            answer: 2,
            feedback: [
              "Commented-out code confuses readers and rots as the code around it changes.",
              "An old folder is still code that readers and tools must skip.",
              "Correct. A focused deletion commit records the evidence, and git log -S can recover the code.",
              "An if (false) block is dead code that still looks live.",
            ],
            explain: "Version control remembers deleted code. Delete it in a clearly described commit instead of keeping it around in disguise.",
          },
          {
            type: "fill",
            prompt: "Running new code in production on real traffic while users still see the old results is called a ____ launch.",
            accept: ["dark", "dark launch"],
            explain: "A dark launch exercises the new path for real without exposing its results, as long as side effects are suppressed.",
          },
        ],
      },
    },
    {
      id: "working-sustainably",
      title: "Working sustainably as a team",
      summary: "Choose which debt to pay down using your repository's history, land refactors that reviewers can trust, and write down what you learned.",
      lessons: [
        {
          id: "prioritising-debt-with-hotspots",
          title: "Prioritising technical debt with hotspots",
          objectives: [
            "Measure change frequency (churn) from Git history",
            "Combine churn with a complexity measure to find hotspots",
            "Turn a hotspot list into a small, defensible plan",
          ],
          body: `At the quarterly planning meeting, everyone has a favourite piece of code to clean up. One developer wants to rewrite the export module because it is the ugliest. Another wants to convert everything to a new framework. A third says the rewards code "feels fragile". With no shared evidence, the loudest voice wins, and the team spends a quarter on code that rarely changes.

You can do better with data you already have. Module 1 showed that technical debt charges interest when code *changes*. So the code worth improving first is code that is **both hard to work with and changed often**. Such a file is called a **hotspot**.

## Measure churn from Git

**Churn** here means how often a file changes. Git can count the commits that touched each file over a period:

\`\`\`bash
git log --since="12 months ago" --format=format: --name-only \\
  | grep -v '^$' \\
  | sort | uniq -c | sort -rn | head -20
\`\`\`

\`--format=format:\` prints an empty line for each commit instead of its details, and \`--name-only\` lists the files each commit changed. The pipeline drops blank lines, then counts and sorts the file names. The result is a list like \`48 src/rewards.js\`. Exclude generated files and lock files, which change often for reasons unrelated to design.

## Measure complexity

You need a rough measure of how hard a file is to change. Options, from simplest to richest:

- **Lines of code.** Crude, but it correlates with effort and is free.
- **Indentation depth.** Deeply nested code is harder to follow.
- **Cyclomatic complexity.** Roughly, the number of independent paths through a function. To count it by hand, start at 1 and add 1 for each \`if\`, loop, \`case\`, \`?:\`, \`&&\` and \`||\`. Linters can report it, and some also count other constructs. ESLint's \`complexity\` rule, for example, flags functions above a threshold.

Pick one measure and use it consistently. You are ranking files against each other, not computing a precise score.

## Combine them

Normalise both measures to a 0–1 scale, then multiply. A file must score high on *both* to rank high.

\`\`\`javascript
var files = [
  { path: "src/rewards.js", commits: 48, complexity: 61 },
  { path: "src/legacy/export.js", commits: 2, complexity: 140 },
  { path: "src/cart.js", commits: 35, complexity: 18 },
  { path: "src/config.js", commits: 40, complexity: 3 },
  { path: "src/tax.js", commits: 6, complexity: 12 },
];
var maxCommits = 0;
var maxComplexity = 0;
files.forEach(function (f) {
  maxCommits = Math.max(maxCommits, f.commits);
  maxComplexity = Math.max(maxComplexity, f.complexity);
});
var scored = files.map(function (f) {
  var score = (f.commits / maxCommits) * (f.complexity / maxComplexity);
  return { path: f.path, score: Math.round(score * 100) };
});
scored.sort(function (a, b) { return b.score - a.score; });
scored.forEach(function (s) { console.log(s.score + "  " + s.path); });
// Output:
// 44  src/rewards.js
// 9  src/cart.js
// 4  src/legacy/export.js
// 2  src/config.js
// 1  src/tax.js
\`\`\`

The "ugliest" file, \`export.js\`, ranks low: it is complex but barely changes. \`config.js\` changes constantly but is simple. \`rewards.js\` is both, so improving it pays off on most future changes.

\`\`\`text
 complexity
   high | leave alone        | HOTSPOT:
        | (export.js)        | refactor first
        |                    | (rewards.js)
        +--------------------+--------------------
   low  | ignore             | fine as it is
        | (tax.js)           | (config.js)
        +--------------------+--------------------
              low churn            high churn
\`\`\`

## From list to plan

A hotspot list is a conversation starter, not a verdict. For the top two or three files:

1. **Look inside.** Often a single function within the file accounts for most of the changes. \`git log -L :calcPoints:src/rewards.js\` shows that function's history.
2. **Check the roadmap.** Will upcoming features touch it? Debt in the path of planned work is the best investment.
3. **Size small steps.** "Characterise \`calcPoints\` and extract the tier rules" fits in a week. "Rewrite rewards" does not.
4. **Agree a measure of success.** For example, fewer bugs reported against the file, shorter review times, or lower complexity of the main function.

Show the plan with the evidence. "This file was in 48 of our commits this year, and five of our last eight incidents" persuades people far more than "it feels fragile".

## When not to use it

- **New codebases** have too little history for churn to mean much.
- **Churn can mislead.** A file that changes often because it is a list of feature flags or translations is busy by design. Exclude it.
- **Risk matters as well as cost.** A rarely changed payment module with no tests may still deserve a safety net, because a failure there is expensive. Hotspots measure the cost of change, not every kind of risk.

## Common mistakes

- Ranking by complexity alone, which sends effort to stable code.
- Treating the score as precise. Ranks matter; the decimals don't.
- Planning a large clean-up project instead of folding small improvements into feature work in the hotspot.`,
          keyTerms: [
            { term: "Churn", definition: "How often a file changes, usually measured as the number of commits that touched it over a period." },
            { term: "Hotspot", definition: "A file with both high churn and high complexity, where improvements pay back fastest." },
            { term: "Cyclomatic complexity", definition: "A measure of the number of independent paths through a function, often reported by linters." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Rank the hotspots",
            prompt: "Write `topHotspots(files, n)`. Each file has `path`, `commits` and `complexity`. Score each file as `commits * complexity`, ignore files with fewer than 5 commits, and return the paths of the `n` highest scores, highest first.",
            starter: "function topHotspots(files, n) {\n  // currently ranks by complexity only\n  var sorted = files.slice().sort(function (a, b) { return b.complexity - a.complexity; });\n  return sorted.slice(0, n).map(function (f) { return f.path; });\n}",
            solution: "function topHotspots(files, n) {\n  return files\n    .filter(function (f) { return f.commits >= 5; })\n    .map(function (f) { return { path: f.path, score: f.commits * f.complexity }; })\n    .sort(function (a, b) { return b.score - a.score; })\n    .slice(0, n)\n    .map(function (f) { return f.path; });\n}",
            tests: [
              { name: "combines churn and complexity", check: "topHotspots([{ path: 'a', commits: 40, complexity: 10 }, { path: 'b', commits: 6, complexity: 50 }, { path: 'c', commits: 20, complexity: 30 }], 2).join(',') === 'c,a'" },
              { name: "ignores rarely changed files", check: "topHotspots([{ path: 'old', commits: 2, complexity: 999 }, { path: 'busy', commits: 30, complexity: 5 }], 1).join(',') === 'busy'" },
              { name: "keeps a file with exactly 5 commits", check: "topHotspots([{ path: 'edge', commits: 5, complexity: 9 }, { path: 'few', commits: 4, complexity: 99 }], 2).join(',') === 'edge'" },
              { name: "does not reorder the input", check: "(function () { var fs = [{ path: 'x', commits: 5, complexity: 1 }, { path: 'y', commits: 9, complexity: 9 }]; topHotspots(fs, 2); return fs[0].path === 'x'; })()" },
            ],
            hints: [
              "Filter out files with fewer than 5 commits first.",
              "Map each file to { path, score }, sort by score descending, then take the first n paths.",
            ],
          },
          check: [
            {
              type: "scenario",
              prompt: "Which file should the team improve first?",
              scenario: "Over the past year: `report.js` has complexity 120 and 3 commits. `pricing.js` has complexity 55 and 41 commits. `strings.js` has complexity 2 and 60 commits.",
              options: [
                "report.js, the most complex file",
                "All three equally, in one clean-up sprint",
                "strings.js, which changed the most",
                "pricing.js, complex and changed often",
              ],
              answer: 3,
              feedback: [
                "Complex but rarely changed code charges little interest.",
                "Spreading effort ignores where the cost really falls.",
                "It changes often but is simple; there is little to improve.",
                "Correct. It is high on both measures, so improvements pay off on most future changes.",
              ],
              explain: "Hotspots combine churn and complexity. A file must be both busy and hard to change to be worth improving first.",
            },
            {
              type: "single",
              prompt: "In the churn command, what does `--name-only` contribute?",
              options: [
                "It hides author names from the output",
                "It lists the files changed by each commit",
                "It shows only commit subjects",
                "It limits the log to one file",
              ],
              answer: 1,
              feedback: [
                "Author names are hidden by the empty --format, not by --name-only.",
                "Correct. The file names are what the pipeline counts.",
                "Subjects are suppressed by --format=format:; --name-only adds file names.",
                "Limiting to a file needs a path after --.",
              ],
              explain: "--name-only prints the paths each commit changed. Counting how often each path appears gives churn per file.",
            },
          ],
          takeaways: [
            "A hotspot is complex code that changes often; that is where debt costs the most.",
            "Git history gives you churn; a linter or line count gives you complexity.",
            "Use the ranking to start a conversation and plan small steps in the path of real work.",
          ],
        },
        {
          id: "landing-refactors",
          title: "Reviewing and landing refactors",
          objectives: [
            "Separate behaviour changes from refactoring in commits and pull requests",
            "Write a pull request description that lets a reviewer verify a refactor",
            "Plan a large refactor as a sequence of small, mergeable pull requests",
          ],
          body: `A pull request arrives titled "Cleanup + student discount". It touches 41 files and has 2,300 changed lines. Somewhere in there is a one-line discount rule, surrounded by renames, moved functions and reformatting. The reviewer has two choices: spend a whole afternoon, or skim and approve. Most people skim. Two weeks later, a pricing bug traced back to this pull request takes a day to untangle, because nobody can tell which change caused it.

Refactoring only helps a team if the team can trust it. That trust comes from how you package and describe the work.

## Separate the two kinds of change

A commit should either change behaviour or change structure, not both.

- **Refactoring commits** claim "no behaviour change". The reviewer checks that claim: are the expected values in the tests unchanged, and do they still pass?
- **Behaviour commits** claim "this is what changes". The reviewer checks the new tests and the reasoning.

Mixed commits make both checks impossible. Many teams mark the difference in the subject line:

\`\`\`bash
git commit -m "Refactor: extract tierMultiplier() from calcPoints()"
git commit -m "Refactor: replace tier if-chain with TIER_RATES table"
git commit -m "Fix: charge remote delivery for lower-case postcodes (match was case-sensitive)"
git commit -m "Feature: double points on produce during promotions"
\`\`\`

The same rule applies to pull requests. A common sequence is: first a pull request that adds characterisation tests only; then one or more refactoring pull requests; then the behaviour change, which is now small and easy to read.

## Keep pull requests small

Small pull requests get better reviews. There is no magic number, but a reviewer should be able to understand the whole change in one sitting. Ways to keep refactors small:

- **Split by refactoring.** One pull request extracts functions; the next introduces the value object. When each builds on the previous one, they are called **stacked pull requests**.
- **Split by area.** Migrate callers module by module, as in branch by abstraction.
- **Separate mechanical changes.** A pure rename or reformat across 80 files is huge but easy to review if it is *only* that. Say so in the description and keep it apart from anything else. Add bulk formatting commits to \`.git-blame-ignore-revs\` (Module 4).

## Describe a refactor for reviewers

A good description tells the reviewer what to check and how you checked it yourself.

\`\`\`text
Refactor: extract tier rules from calcPoints()

Why: next sprint adds a platinum tier; today the
multipliers are duplicated in calcPoints and
previewPoints.

What changed (no behaviour change intended):
- extract tierMultiplier(tier)
- calcPoints calls it for every tier
- previewPoints calls it too, but keeps an explicit
  silver rate of 1.2 (pinned, see open question)

How verified:
- characterisation tests unchanged, all passing
- golden master: 240 cases, identical output

Open question: previewPoints uses 1.2 for silver,
calcPoints uses 1.25. Asked product (ticket 4127).
\`\`\`

Notice the honest open question. A refactor that preserves a suspicious behaviour, and says so, is far more trustworthy than one that quietly "fixes" it.

## Reviewing a refactor

As a reviewer, check:

- Did any test change? In a pure refactoring, expected values should be untouched. A rename or a new parameter can change how a test calls the code, but not what it asserts.
- Is anything *missing*? A deleted branch is a behaviour change unless it was dead, so ask for the evidence.
- Are defaults, error messages, rounding and ordering preserved? These are easy to change by accident.
- Do the names make the code clearer? That is usually the point of the refactor.

Review checklists, linters and formatters as team tools are covered in [Clean Architecture and Maintainable Code](#/course/clean-architecture-maintainable-code).

## Working alongside other people

Refactoring a hotspot touches files that teammates are also changing. Tell them first: "I'm extracting the tier rules in \`rewards.js\` this week." Merge small changes often, so others rebase onto your improvements instead of colliding with a giant branch. Avoid sweeping reformatting while others have open pull requests on the same files.

## When not to use it

Splitting has a cost too. A three-line rename and the one-line fix that needed it can sometimes share a pull request, *as separate commits*, if the reviewer agrees. The goal is a change the reviewer can verify, not a ritual.

## Common mistakes

- "While I was there" changes inside a refactoring commit.
- Updating characterisation tests to match new output without explaining why.
- A description that says only "cleanup".`,
          keyTerms: [
            { term: "Pure refactoring commit", definition: "A commit that changes structure only: the tests still pass and none of their expected values change." },
            { term: "Mechanical change", definition: "A large but uniform change, such as a rename or reformat, that is easy to review when kept separate." },
            { term: "Stacked pull requests", definition: "A sequence of small pull requests where each builds on the previous one." },
          ],
          exercise: {
            type: "classify",
            title: "Refactoring or behaviour change?",
            prompt: "Classify each commit. Could it be reviewed as \"no behaviour change\", or does it change what users or callers observe?",
            categories: ["Pure refactoring", "Behaviour change"],
            items: [
              { text: "Rename calc() to calculatePoints() and update every caller", category: "Pure refactoring" },
              { text: "Change rounding of points from Math.floor to Math.round", category: "Behaviour change" },
              { text: "Extract tierMultiplier() with identical results for every tier", category: "Pure refactoring" },
              { text: "Make unknown tiers throw instead of earning bronze points", category: "Behaviour change" },
              { text: "Reformat the rewards folder with the team's formatter", category: "Pure refactoring" },
              { text: "Remove a branch that production logs show is still used weekly", category: "Behaviour change" },
            ],
            explain: "Refactorings preserve observable behaviour, including rounding, defaults, errors and rarely used branches. Anything that changes what callers or users see is a behaviour change and needs its own commit and tests.",
          },
          check: [
            {
              type: "single",
              prompt: "What should a reviewer check first in a pull request labelled \"pure refactoring\"?",
              options: [
                "Whether the new names follow the style guide",
                "Whether the diff is under 200 lines",
                "Whether any test's expected value changed",
                "Whether the author is senior enough",
              ],
              answer: 2,
              feedback: [
                "Names matter, but they don't tell you whether behaviour changed.",
                "Size affects how hard the review is, not whether behaviour changed.",
                "Correct. An edited expected value in a pure refactor suggests behaviour changed.",
                "Seniority doesn't make a change safe; evidence does.",
              ],
              explain: "The claim of a pure refactoring is \"no behaviour change\". Passing tests with unchanged expected values are the evidence, so question any edited test first. A new name or parameter in a call is fine; a new expected value is not.",
            },
            {
              type: "scenario",
              prompt: "How should this work be split?",
              scenario: "You need to add a platinum tier. First you must add characterisation tests, extract the duplicated tier rules, and convert them to a table.",
              options: [
                "Tests, then refactors, then the feature, separately",
                "One pull request containing everything",
                "Feature first, then tests and refactors later",
                "Refactors first, then tests to confirm them afterwards",
              ],
              answer: 0,
              feedback: [
                "Correct. Each step is small and verifiable, and the feature arrives on a clean base.",
                "One large mixed pull request is hard to review and to revert.",
                "Adding the feature to untested, duplicated code is the risk you were avoiding.",
                "Tests come first; they are what make the refactors safe.",
              ],
              explain: "Pin behaviour, then refactor, then change behaviour. Each step lands separately so reviewers can verify it.",
            },
          ],
          takeaways: [
            "Keep refactoring and behaviour changes in separate commits and pull requests.",
            "Describe what moved, how you verified it, and any behaviour you deliberately preserved.",
            "Small, frequent merges keep refactors reviewable and avoid collisions with teammates.",
          ],
        },
        {
          id: "documenting-legacy-knowledge",
          title: "Documenting what you learned",
          objectives: [
            "Write a module README that orients the next developer",
            "Record decisions and their reasons in a lightweight decision log",
            "Write a runbook for a fragile or operationally important area",
          ],
          body: `It took you three weeks to understand the rewards module. You traced the requests, pinned the behaviour, found the birthday bug and learned that the silver preview rate differs on purpose. In six months, a new developer will be asked to add a tier. If none of that knowledge is written down, they will spend the same three weeks. They may also "fix" the deliberate difference you discovered.

Legacy code is partly a *knowledge* problem. The code survives; the reasons behind it don't. The last step of rescuing legacy code is making sure the next person starts from your understanding, not from zero.

## Keep documentation next to the code

Documentation in a wiki drifts away from the code it describes. Put the most important documents in the repository, next to the code, so they are versioned, reviewed and found by anyone who opens the folder. Code-level documentation, such as naming and comments, is covered in [Clean Architecture and Maintainable Code](#/course/clean-architecture-maintainable-code). This lesson covers the documents around the code.

## The module README

A module README answers the questions you had on your first day. Keep it short enough to read in five minutes:

\`\`\`text
rewards/README.md

What it does   Awards and redeems loyalty points.
Entry points   calcPoints() from checkout; redeem()
               from the account page; expirePoints()
               from the nightly job.
How it flows   checkout -> calcPoints -> audit log
Run the tests  npm test -- rewards
Gotchas        - previewPoints silver rate is 1.2,
                 not 1.25 (deliberate, see D-003)
               - time comes from the injected clock
Owners         #team-loyalty
Decisions      see DECISIONS.md
\`\`\`

The call map and the surprises you wrote down in Module 1 are the raw material. The README is that exploration, cleaned up.

## The decision log

Code shows *what* was decided; it rarely shows *why*. A **decision log** records the reasons. Each entry is a few lines: the context, the decision, the alternatives you considered, and the consequences.

\`\`\`text
D-003  Keep previewPoints silver rate at 1.2
Date   2026-12
Context  Characterisation tests showed preview
         uses 1.2 and checkout uses 1.25.
Decision Keep both for now. Product confirmed the
         preview is intentionally conservative.
Options  Unify at 1.25 (rejected: changes the
         promise shown in the basket).
Consequences A test pins both rates; revisit when
         the basket redesign ships.
\`\`\`

For decisions with wider architectural impact, many teams use Architecture Decision Records (ADRs) with a fixed template. They are taught in [Software Architecture and System Design](#/course/software-architecture-system-design). A module-level decision log is the same idea at a smaller scale.

Write entries when the decision is made, not afterwards. A decision log reconstructed months later is mostly guesswork.

## Runbooks for fragile areas

Some legacy areas need care when they are run, not only when they are changed: the nightly points-expiry job, a data migration, a manual month-end step. A **runbook** tells whoever is on call what to do without reading the code:

- what the process does and when it runs;
- how to tell whether it worked (what log line or record to check);
- common failures and what to do about each;
- how to re-run it safely, and whether it is safe to run twice;
- whom to contact.

Test a runbook by asking a colleague to follow it. Every place they get stuck is a missing line.

## What not to document

- **Don't duplicate the code.** "calcPoints calculates points" adds nothing. Document intent, constraints and surprises.
- **Don't write a novel.** Long documents aren't read, and they go stale silently.
- **Don't document what a test can state.** "Over 30 kg ships free" belongs in a named characterisation test that fails when it changes. Prose can't do that.

## Keeping it alive

Documents rot unless updating them is part of normal work. Add "README and decision log updated?" to the pull-request template for the module. When you discover the docs were wrong, fixing them is part of the task. Treat documentation drift like a failing test: a small, immediate fix.

## Common mistakes

- Writing documentation only at the end of a project, when half the reasons have been forgotten.
- Recording decisions without the rejected alternatives, so the next person proposes them again.
- Keeping the only copy of the call map in your head or your personal notes.`,
          keyTerms: [
            { term: "Module README", definition: "A short document in a module's folder covering purpose, entry points, how to run tests, gotchas and owners." },
            { term: "Decision log", definition: "A list of short entries recording context, decision, alternatives and consequences for decisions about the code." },
            { term: "Runbook", definition: "Step-by-step operational instructions for running, checking and recovering a process." },
          ],
          exercise: {
            type: "reflect",
            title: "Write the README you wish you'd had",
            prompt: "Think of a module, script or system you have had to learn without good documentation: at work, in a course project or in open source. Draft its README in the format from this lesson, and write one decision-log entry for something whose reason you discovered the hard way.",
            guidance: "A strong answer:\n\n- names the **entry points** and gives a one-line flow;\n- lists at least two **gotchas** that surprised you, with the reason if you know it;\n- explains how to **run the tests** or check that it works;\n- has a decision entry with **context, decision, rejected alternatives and consequences**;\n- fits on one screen and avoids restating what the code already says.",
          },
          check: [
            {
              type: "single",
              prompt: "Which line adds the most value to a module README?",
              options: [
                "calcPoints() is a function that calculates points.",
                "The code is well structured and easy to follow.",
                "This module is written in JavaScript.",
                "previewPoints uses 1.2 for silver on purpose; see D-003.",
              ],
              answer: 3,
              feedback: [
                "This repeats the function name and adds no new knowledge.",
                "Opinions about quality don't help someone change the code.",
                "The reader can see the language from the files themselves.",
                "Correct. It records a surprising, deliberate behaviour and points to the reason.",
              ],
              explain: "READMEs earn their place by recording intent, constraints and surprises that the code alone can't tell you.",
            },
            {
              type: "multi",
              prompt: "Which belong in a decision-log entry? Select all that apply.",
              options: [
                "The context that made a decision necessary",
                "The alternatives considered and why they were rejected",
                "A copy of the full source code at that moment",
                "The consequences and when to revisit the decision",
                "The names of developers who disagreed",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct. Without context, the decision looks arbitrary.",
                "Correct. Rejected options stop the next person proposing them again.",
                "Git already records the code; the log records reasons.",
                "Correct. Consequences tell readers what to watch and when to reconsider.",
                "A decision log records reasoning, not who disagreed.",
              ],
              explain: "A useful entry is short: context, decision, alternatives and consequences. The code and the people are recorded elsewhere.",
            },
          ],
          takeaways: [
            "Legacy code loses its reasons; write them down while you still know them.",
            "Keep READMEs, decision logs and runbooks in the repository, next to the code.",
            "Document intent and surprises, not what the code already says.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "Which plan is most defensible?",
            scenario: "Hotspot analysis ranks `checkout/totals.js` first. One function, `computeTotals`, appears in most of its commits. The next two features on the roadmap both change totals.",
            options: [
              "Rewrite the whole checkout folder next quarter",
              "Pin computeTotals, then refactor it in small steps before the features",
              "Refactor the most complex file in the repository instead",
              "Wait until the features are done, then clean up",
            ],
            answer: 1,
            feedback: [
              "A rewrite of the whole folder is large and risky when the problem is one function.",
              "Correct. The evidence points to one function in the path of upcoming work.",
              "Complexity alone ignores the churn that makes this file costly.",
              "Waiting means paying the interest on both features first.",
            ],
            explain: "Use hotspot data to target the smallest area with the biggest payoff, and do it before the work that will touch it.",
          },
          {
            type: "fill",
            prompt: "A file that is both complex and changed often is called a ____.",
            accept: ["hotspot", "hot spot"],
            explain: "Hotspots combine high churn and high complexity, so improvements there pay back fastest.",
          },
          {
            type: "multi",
            prompt: "Which make a refactoring pull request easier to review? Select all that apply.",
            options: [
              "A description of what moved and how it was verified",
              "Mixing in a small bug fix you noticed on the way",
              "Keeping a large rename in a pull request of its own",
              "Noting behaviour you deliberately preserved",
              "Updating characterisation tests to match new output",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct. The reviewer knows what to check and what evidence exists.",
              "Bug fixes change behaviour; mixing them in breaks the \"no behaviour change\" claim.",
              "Correct. Mechanical changes are easy to review when they are the only thing in the diff.",
              "Correct. Calling out preserved oddities builds trust and invites the right questions.",
              "Changing pins in a refactor signals a behaviour change and needs its own justification.",
            ],
            explain: "Reviewable refactors are pure, small or mechanical, and clearly described, including what they deliberately did not change.",
          },
          {
            type: "code",
            prompt: "Complete the hotspot score so files must be high on both measures to rank high.",
            language: "javascript",
            code: "function score(f) {\n  return f.commits ____ f.complexity;\n}\nconsole.log(score({ commits: 40, complexity: 10 }));",
            accept: ["*"],
            explain: "Multiplying means a file scores high only when both churn and complexity are high. Adding would let one measure dominate.",
          },
          {
            type: "single",
            prompt: "Where should a module's README and decision log live?",
            options: [
              "In the repository, next to the module's code",
              "In a separate wiki that the whole company can browse",
              "In the team lead's personal notes",
              "In comments at the top of every source file",
            ],
            answer: 0,
            feedback: [
              "Correct. Docs next to the code are versioned, reviewed and easy to find.",
              "Wikis drift away from the code and aren't reviewed with changes.",
              "Personal notes leave with the person.",
              "Repeating the same header in every file quickly goes stale and adds noise.",
            ],
            explain: "Keeping documents next to the code means they change in the same pull requests as the code they describe.",
          },
          {
            type: "short",
            prompt: "Write the \"How verified\" section of a pull-request description for a pure refactoring that extracted tier rules from `calcPoints`.",
            modelAnswer: "How verified: the existing characterisation tests for calcPoints and previewPoints are unchanged and all pass. The golden master of 240 generated orders produces identical output before and after. No tests were edited; two new unit tests cover the extracted tierMultiplier function directly. The silver preview rate of 1.2 was preserved on purpose and is noted as an open question.",
            keyPoints: [
              "Existing tests passing with no expected value changed",
              "Golden master or broad comparison shows identical output",
              "New tests only for the extracted function",
              "Any deliberately preserved oddity is named",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Rescue a legacy module",
    brief: `Pantry Lane is a small online grocery shop. Its loyalty-points module, \`rewards.js\`, was written years ago and has never had tests. Two things have landed on your desk:

1. **A bug report.** "My birthday bonus arrived a month late." Customers with December birthdays say they never get it at all.
2. **A feature request.** During a "Produce Week" promotion window, produce items should earn double points. The promotion has a start and end date set by marketing.

Marketing has agreed these rules for Produce Week:

- Both dates are included, as whole days in local time.
- During the window, each produce line's amount counts twice towards the points subtotal.
- Everything after the subtotal works as it does today: coupon, rounding down, tier multiplier, Double Points Tuesday and bonuses. So a bronze customer who buys one produce item at 10 on a Tuesday inside the window earns 40 points instead of the usual Tuesday 20, if no coupon or bonus applies.
- The basket preview does not change in this release. Record that as a decision.

Your job is to rescue the module the way this course teaches. Pin its behaviour, introduce seams, refactor in small committed steps, fix the bug in its own commit, add the feature with sprout or wrap, and leave documentation behind. The result is a portfolio piece: a repository whose history tells the story.

## The module

Copy this file into a new repository as \`src/rewards.js\` and commit it unchanged as your first commit. It runs as written. It reads the real clock and \`Math.random\`, duplicates rules, and contains at least one real defect. Expose the functions to your tests however suits your setup, for example with \`module.exports\` in Node.

\`\`\`javascript
// rewards.js -- Pantry Lane loyalty points. Do not touch before Friday deploys.
var TIERS = { bronze: 1, silver: 1.25, gold: 1.5 };
var auditLog = [];

function calcPoints(order, customer) {
  var now = new Date();
  if (!order || !order.items || order.items.length == 0) return 0;
  var sub = 0;
  for (var i = 0; i < order.items.length; i++) {
    var it = order.items[i];
    if (it.category == "gift-card") continue; // no points on gift cards
    if (it.category == "alcohol") continue; // licensing rule
    sub = sub + it.price * it.qty;
  }
  if (order.coupon) {
    if (order.coupon.type == "percent") sub = sub - (sub * order.coupon.value) / 100;
    if (order.coupon.type == "fixed") sub = sub - order.coupon.value;
  }
  var pts = Math.floor(sub);
  if (customer.tier == "gold") pts = pts * 1.5;
  else if (customer.tier == "silver") pts = pts * 1.25;
  if (now.getDay() == 2) pts = pts * 2; // Double Points Tuesday
  if (customer.birthday) {
    var parts = customer.birthday.split("-");
    if (parts[1] == now.getMonth()) pts = pts + 100; // birthday month bonus
  }
  if (Math.random() < 0.05) {
    pts = pts + 50; // "surprise and delight"
    auditLog.push("surprise " + customer.id + " " + now.toISOString());
  }
  pts = Math.round(pts);
  customer.points = (customer.points || 0) + pts;
  auditLog.push("earn " + customer.id + " " + pts + " " + now.toISOString());
  return pts;
}

function previewPoints(cart, tier) {
  // used by the basket page; keep in sync with calcPoints!
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].category != "alcohol") total += cart[i].price * cart[i].qty;
  }
  var p = Math.floor(total);
  if (tier == "gold") p = p * 1.5;
  if (tier == "silver") p = p * 1.2;
  return Math.round(p);
}

function redeem(customer, amount) {
  var now = new Date();
  if (amount <= 0) return { ok: false, reason: "bad amount" };
  if (customer.points < amount) return { ok: false, reason: "not enough points" };
  if (customer.lastRedeem) {
    var days = (now.getTime() - new Date(customer.lastRedeem).getTime()) / 86400000;
    if (days < 7) return { ok: false, reason: "once a week" };
  }
  if (amount % 100 != 0) return { ok: false, reason: "multiples of 100" };
  customer.points = customer.points - amount;
  customer.lastRedeem = now.toISOString();
  var discount = amount / 100;
  if (customer.tier == "gold") discount = discount * 1.1;
  auditLog.push("redeem " + customer.id + " " + amount + " " + now.toISOString());
  return { ok: true, discount: Math.round(discount * 100) / 100 };
}

function tierFor(yearSpend) {
  if (yearSpend >= 2000) return "gold";
  if (yearSpend > 500) return "silver";
  return "bronze";
}

function expirePoints(customer) {
  // points expire 365 days after the customer's last order
  var now = new Date();
  if (!customer.lastOrder) return 0;
  var age = (now.getTime() - new Date(customer.lastOrder).getTime()) / 86400000;
  if (age > 365 && customer.points > 0) {
    var lost = customer.points;
    customer.points = 0;
    auditLog.push("expire " + customer.id + " " + lost + " " + now.toISOString());
    return lost;
  }
  return 0;
}

function summaryText(customer) {
  var s = "You have " + customer.points + " points";
  if (customer.yearSpend >= 2000) s += " (Gold member)";
  else if (customer.yearSpend > 500) {
    s += " (Silver member). Spend " + (2000 - customer.yearSpend) + " more for Gold";
  } else {
    s += ". Spend " + (501 - customer.yearSpend) + " more for Silver";
  }
  if (customer.points >= 100) s += ". You can redeem " + Math.floor(customer.points / 100) * 100 + " points";
  return s + ".";
}
\`\`\`

## What to hand in

- A Git repository whose history shows: the original file; characterisation tests; seams; a series of small refactoring commits; one bug-fix commit; one feature commit.
- A test suite that runs with one command and is deterministic: the same result on any day, at any time, in any time zone.
- \`src/README.md\` and \`src/DECISIONS.md\`, next to the module (at least three decision entries).
- A short before/after table: longest function length in lines, the number of places each business rule is defined, and the cyclomatic complexity of \`calcPoints\` as reported by a linter or counted by hand.

## Rules of engagement

- Refactoring commits must not change any pinned expected value. Passing a fixed clock or random source into an existing test is fine; changing what it asserts is not.
- Behaviour you think is wrong but are not asked to fix gets pinned, named and recorded in \`DECISIONS.md\`, not silently changed. Look closely at \`previewPoints\`, coupons larger than the basket, and \`redeem\` for a customer with no \`points\` field.
- The audit log records UTC timestamps. If your test clock is built from local time, compare the timestamp with \`clock.now().toISOString()\` instead of pinning the literal text.
- Use any test runner you like. Plain assertion scripts are fine.`,
    requirements: [
      "The original rewards.js is the first commit, unchanged",
      "Characterisation tests pin calcPoints, previewPoints, redeem, tierFor, expirePoints and summaryText, including at least two behaviours you believe are wrong",
      "The test suite is deterministic: time and randomness are controlled through seams, and results do not depend on the real date, time or time zone",
      "Refactoring happens in at least six small commits, each with passing tests and no change to any pinned expected value",
      "Tier multipliers and the item-exclusion rules are each defined in exactly one place, or any deliberate difference is pinned and recorded in DECISIONS.md",
      "The birthday-bonus defect is fixed in a single commit that adds a failing regression test first and explains the cause in its message",
      "Produce Week double points follows the agreed rules in the brief, is added with sprout or wrap, has its own tests, and uses the injected clock for the promotion window",
      "The repository includes src/README.md, src/DECISIONS.md with at least three entries, and a before/after metrics table",
    ],
    milestones: [
      {
        id: "pin-behaviour",
        title: "Pin current behaviour",
        description: "Commit the original file, then write characterisation tests for every exported function. Where a result depends on the clock or Math.random, record what you observe and note it as unstable until the next milestone.",
        checks: [
          "The first commit contains only the original rewards.js",
          "Every exported function has at least one characterisation test",
          "At least two tests are named as suspected bugs and listed in DECISIONS.md",
        ],
      },
      {
        id: "introduce-seams",
        title: "Introduce seams for time and randomness",
        description: "Add an injected clock and random source with defaults that preserve current behaviour. Make every test pass a fixed clock and a fixed random function, then add a golden master over generated orders.",
        checks: [
          "No test reads the real clock or Math.random",
          "Existing callers that pass no clock still work",
          "The suite gives the same results when run with a different TZ environment variable",
          "A golden master of at least 100 generated cases is committed and compared on every run",
        ],
      },
      {
        id: "refactor-in-steps",
        title: "Refactor in small steps",
        description: "Extract functions, replace the tier chains with a table, remove the duplicated exclusion rules, and remove or encapsulate the global audit log. Commit after each passing step.",
        checks: [
          "At least six refactoring commits, each with passing tests",
          "git log -p shows no pinned expected value changed during refactoring commits",
          "calcPoints is shorter and has lower cyclomatic complexity than at the start",
        ],
      },
      {
        id: "fix-and-extend",
        title: "Fix the bug and add the feature",
        description: "Reproduce the birthday report with a fixed clock, write a failing regression test, then fix it in its own commit. Add Produce Week double points with sprout or wrap in a separate commit.",
        checks: [
          "The regression test fails on the commit before the fix and passes after it",
          "The fix commit changes no refactoring-related lines",
          "Produce Week tests cover the first day, the last day and the day after the window",
        ],
      },
      {
        id: "document-and-measure",
        title: "Document and measure",
        description: "Write the module README and decision log, and fill in the before/after metrics table.",
        checks: [
          "The README names entry points, how to run the tests, gotchas and the seams",
          "DECISIONS.md has at least three entries with context, decision, alternatives and consequences",
          "The metrics table shows before and after values for function length, rule duplication and complexity",
        ],
      },
    ],
    testCases: [
      {
        name: "Baseline points are pinned",
        steps: "Gold customer; order of produce 12.50 x 2, alcohol 20 x 1, gift card 25 x 1, fixed coupon 5. Clock fixed to Wednesday 15 April 2026, 12:00 local time; random source returns 0.9.",
        expected: "calcPoints returns 30, both before and after refactoring.",
      },
      {
        name: "Double Points Tuesday",
        steps: "Same customer and order as the baseline, with the clock fixed to Tuesday 14 April 2026, 12:00 local time.",
        expected: "calcPoints returns 60.",
      },
      {
        name: "Birthday bonus month (regression test)",
        steps: "Bronze customer with birthday 1990-04-14 and one produce item at 10. Run with the clock on 15 April 2026 (a Wednesday) and on 15 May 2026, random source 0.9. Repeat for birthday 1990-12-03 with the clock on 16 December 2026.",
        expected: "Before the fix: 10 in April, 110 in May, and 10 in December. After the fix: 110 in April, 10 in May, and 110 in December.",
      },
      {
        name: "Surprise bonus is controllable",
        steps: "Bronze customer, one produce item at 10, clock on Wednesday 15 April 2026, random source returning 0.01.",
        expected: "calcPoints returns 60, and the audit log has a surprise entry followed by an earn entry.",
      },
      {
        name: "Preview drift is pinned, not silently fixed",
        steps: "Call previewPoints with the baseline items and tier silver, and calcPoints with the same order (including the coupon) for a silver customer on the Wednesday clock.",
        expected: "Until a decision says otherwise, previewPoints returns 60 and calcPoints returns 25, and DECISIONS.md records the difference.",
      },
      {
        name: "Produce Week",
        steps: "Promotion window 1 to 7 June 2026. Bronze customer with produce 10 x 1 and bakery 5 x 1, random source 0.9, clock on 3 June 2026 and then on 8 June 2026.",
        expected: "Produce counts double inside the window: 25 points on 3 June. Outside it: 15 points on 8 June. Neither date is a Tuesday.",
      },
      {
        name: "Produce Week stacks with the existing rules",
        steps: "Same promotion window, items and random source. First run: the bronze customer on Tuesday 2 June 2026. Second run: a gold customer with a fixed coupon of 5 on Wednesday 3 June 2026.",
        expected: "50 points on the Tuesday: (20 + 5) x 2. 30 points for the gold customer: (20 + 5 - 5) x 1.5.",
      },
    ],
    rubric: [
      {
        criterion: "Safety net",
        levels: {
          excellent: "Every function is pinned, including odd behaviour; a deterministic golden master covers boundaries and every branch; the suite runs in seconds.",
          proficient: "Main functions are pinned and deterministic; a few branches or boundaries are missing.",
          developing: "Tests depend on the real clock or randomness, or only cover the happy path.",
        },
      },
      {
        criterion: "Refactoring discipline",
        levels: {
          excellent: "Many small, well-named commits; no pinned expected value changes during refactoring; each commit passes.",
          proficient: "Mostly small commits with passing tests; one or two mix concerns.",
          developing: "Large commits mixing refactoring and behaviour change, or tests edited to make refactors pass.",
        },
      },
      {
        criterion: "Debugging and the fix",
        levels: {
          excellent: "The bug is reproduced with a fixed clock, minimised, explained precisely in the commit message, and fixed in an isolated commit with a regression test.",
          proficient: "The bug is fixed with a test in its own commit; the explanation is brief.",
          developing: "The fix is mixed with other changes or has no regression test.",
        },
      },
      {
        criterion: "Feature design",
        levels: {
          excellent: "Produce Week is a small, tested sprout or wrap that uses the injected clock and leaves legacy code minimally changed, with boundaries tested.",
          proficient: "The feature works and is tested, but is partly woven into legacy code.",
          developing: "The feature is added inline without tests or reads the real clock.",
        },
      },
      {
        criterion: "Judgement on suspicious behaviour",
        levels: {
          excellent: "Drift and suspected bugs are pinned, named and recorded with options and consequences; nothing is silently changed.",
          proficient: "Most oddities are recorded; one is changed without a decision entry.",
          developing: "Suspicious behaviour is silently changed or not noticed.",
        },
      },
      {
        criterion: "Documentation and evidence",
        levels: {
          excellent: "A README a newcomer could use in five minutes, a clear decision log, and a before/after table with honest numbers.",
          proficient: "README and decisions exist but are thin, or the metrics are incomplete.",
          developing: "Little or no documentation; no before/after evidence.",
        },
      },
    ],
    estimatedMinutes: 720,
    stretch: [
      "Use git bisect run on your own history: reintroduce the birthday bug on a scratch branch a few commits back, and let a script find it.",
      "Put Produce Week behind a feature flag with a sticky percentage rollout and a kill switch, and test all three states.",
      "Replace the plain-number points and discounts with small value objects, migrating from the boundary inwards.",
      "Add a hotspot report for your repository's history and explain what it shows about where you spent your effort.",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        prompt: "What is the best first step?",
        scenario: "You join a team and are asked to add a feature to an untested 500-line function. You have one week. The function changes most sprints.",
        options: [
          "Rewrite the function cleanly, then add the feature",
          "Add the feature carefully and test it manually",
          "Add characterisation tests where you will change",
          "Refactor the whole file for readability first",
        ],
        answer: 2,
        feedback: [
          "A rewrite without a safety net risks breaking behaviour nobody wrote down.",
          "Manual checks catch only what you think to check, which is edit and pray.",
          "Correct. Cover and modify: pin what it does where you will work, then change it.",
          "Refactoring the whole file without tests is risky, and much of it may not need to change.",
        ],
        explain: "Code without tests is legacy code. Start by pinning the area you need to change, then refactor and extend with feedback.",
      },
      {
        type: "single",
        prompt: "`bookRoom(start, end, timezone, guests)` and seven other functions all take `start, end, timezone`. Which smell is this?",
        options: [
          "Feature envy",
          "Shotgun surgery",
          "Divergent change",
          "Data clumps",
        ],
        answer: 3,
        feedback: [
          "Feature envy is a function using another object's data; here a group of values travels together.",
          "Shotgun surgery may follow from this, but the pattern you see in the signatures is a data clump.",
          "Divergent change is one module changing for many unrelated reasons.",
          "Correct. The same group of values keeps appearing together and wants to be one object.",
        ],
        explain: "Values that always travel together are a data clump. Introduce a parameter object, such as a stay with start, end and timezone.",
      },
      {
        type: "single",
        prompt: "When writing a characterisation test, why might you deliberately assert a wrong value first?",
        options: [
          "To check that the test runner reports failures",
          "To read the code's actual output from the failure message",
          "To make the test suite fail in CI until reviewed",
          "To document the value the business wants",
        ],
        answer: 1,
        feedback: [
          "It does show that, but that isn't the purpose of the technique.",
          "Correct. The failure tells you what the code really returns, which you then pin.",
          "You replace the wrong value before committing; nothing should fail in CI.",
          "Characterisation tests record current behaviour, not desired behaviour.",
        ],
        explain: "The deliberately wrong assertion is a way of asking the code what it does. You paste the reported actual value into the test.",
      },
      {
        type: "scenario",
        prompt: "Which technique fits best?",
        scenario: "A legacy `placeOrder()` must reject orders from accounts flagged for fraud. The check needs one new function and a lookup table. `placeOrder` is 300 lines with no tests, and the deadline is tomorrow.",
        options: [
          "Wrap placeOrder and run the fraud check before calling the original",
          "Characterise all 300 lines before touching anything",
          "Paste the check inline into the middle of placeOrder",
          "Rewrite placeOrder with the fraud check built in",
        ],
        answer: 0,
        feedback: [
          "Correct. The check happens before the call, so a tested wrapper adds it without editing the legacy body.",
          "Worth doing later, but it won't fit in the time, and the change doesn't need it.",
          "Inline edits to untested code are the riskiest option.",
          "A rewrite is far too large and risky for a one-day change.",
        ],
        explain: "Behaviour that runs before or after a call, such as a permission or fraud check, fits wrap method. Plan to add proper tests to placeOrder afterwards.",
      },
      {
        type: "debug",
        prompt: "A seam was added so tests can pass a fixed clock, but tests still see the real time. Click the faulty line.",
        language: "javascript",
        code: "function isWeekend(clock) {\n  clock = clock || { now: function () { return new Date(); } };\n  var day = new Date().getDay();\n  return day === 0 || day === 6;\n}\nvar saturday = { now: function () { return new Date(2026, 2, 7, 12, 0); } };\nconsole.log(isWeekend(saturday));",
        answerLine: 3,
        fix: "var day = clock.now().getDay();",
        explain: "The function accepts a clock but still calls new Date(). The seam only works if the code reads time through clock.now().",
      },
      {
        type: "multi",
        prompt: "Which of these are pure refactorings? Select all that apply.",
        options: [
          "Replacing an if/else chain with an equivalent lookup table",
          "Converting a money calculation from floating point to whole cents, changing some totals",
          "Extracting a validation block into isValidOrder()",
          "Changing a guard clause to return an error instead of null",
          "Moving formatAddress() onto the Address object it reads from",
        ],
        answers: [0, 2, 4],
        feedback: [
          "Correct. An equivalent table gives the same results, including the default case.",
          "If some totals change, behaviour changes. It may be a good fix, but it is not a refactoring.",
          "Correct. Extracting a function moves code without changing results.",
          "Callers now receive an error instead of null, so behaviour changes.",
          "Correct. Moving a function to its data cures feature envy without changing output.",
        ],
        explain: "A refactoring preserves observable behaviour. Any change to results, errors or return values is a behaviour change and needs its own commit.",
      },
      {
        type: "code",
        prompt: "A customer has switched the newsletter off, so its saved setting is `false`. Complete the condition so that saved value is returned, and only a setting that isn't in the table throws an error.",
        language: "javascript",
        code: "var SAVED = { newsletter: false, theme: \"dark\" };\nfunction setting(name) {\n  if (!(____)) throw new Error(\"unknown \" + name);\n  return SAVED[name];\n}\nconsole.log(setting(\"newsletter\"));",
        accept: [
          "Object.hasOwn(SAVED, name)",
          "SAVED.hasOwnProperty(name)",
          "Object.prototype.hasOwnProperty.call(SAVED, name)",
          "name in SAVED",
          "Object.keys(SAVED).includes(name)",
          "Object.keys(SAVED).indexOf(name) >= 0",
          "Object.keys(SAVED).indexOf(name) !== -1",
          "Object.keys(SAVED).indexOf(name) != -1",
          "Object.keys(SAVED).indexOf(name) > -1",
          "SAVED[name] !== undefined",
          "SAVED[name] != undefined",
          "SAVED[name] != null",
          "typeof SAVED[name] !== \"undefined\"",
          "typeof SAVED[name] !== 'undefined'",
        ],
        explain: "Object.hasOwn(SAVED, name) asks whether the key exists, so a saved false is kept. A truthiness check on SAVED[name] would treat the customer's choice as missing. The in operator also works here, but it accepts inherited names such as toString.",
      },
      {
        type: "order",
        prompt: "A regression appeared somewhere in the last 300 commits, and some of those commits no longer build. Order the steps for an automated search.",
        items: [
          "Write a check outside the repository that exits 125 when the build fails",
          "Before bisecting, confirm the check passes on the good commit and fails on the bad one",
          "Run git bisect start with the bad commit, then the good commit",
          "Run git bisect run with the check",
          "Note the commit Git names, then run git bisect reset",
        ],
        explain: "The check must survive old checkouts and skip commits that can't be built. Trying it on both ends first proves it can tell good from bad. Then start the session, let Git run the search, and reset when you have the answer.",
      },
      {
        type: "single",
        prompt: "Which command shows how the function `calcPoints` in `src/rewards.js` changed over time?",
        options: [
          "git blame calcPoints",
          "git bisect run calcPoints",
          "git log -L :calcPoints:src/rewards.js",
          "git show HEAD:src/rewards.js --stat --patch",
        ],
        answer: 2,
        feedback: [
          "blame takes a file, not a function name, and shows only the last change per line.",
          "bisect run takes a test command, not a function name.",
          "Correct. -L traces a function or line range through history, with diffs.",
          "git show displays one object; it doesn't trace a function's history.",
        ],
        explain: "git log -L :funcname:file follows one function through history, which is ideal for understanding how a hotspot evolved.",
      },
      {
        type: "scenario",
        prompt: "What should you do next?",
        scenario: "Your hypothesis is that refunds fail for orders with more than 10 items. A reproduction with 11 items fails, but so does one with 2 items that both have a voucher.",
        options: [
          "Test whether vouchers are the real cause",
          "Fix the code path for orders over 10 items",
          "Add a guard that rejects orders with vouchers",
          "Rerun the 11-item case to be sure",
        ],
        answer: 0,
        feedback: [
          "Correct. The evidence points to a different variable; test it in isolation next.",
          "The 2-item failure refutes the item-count hypothesis as stated.",
          "Rejecting vouchers hides the symptom and changes behaviour for customers.",
          "Repeating a confirmed result adds nothing; the new evidence needs explaining.",
        ],
        explain: "When evidence contradicts a hypothesis, form a new one and test it by changing one variable, such as running the 11-item case without vouchers.",
      },
      {
        type: "scenario",
        prompt: "What went wrong?",
        scenario: "A team added a `postal_code` column, moved their web app to read it, and dropped `postcode` in the same release. The next morning, a reporting job owned by another team failed.",
        options: [
          "They should have renamed the column in place",
          "The backfill ran in too many batches",
          "Reporting jobs should never read production tables",
          "They contracted before every reader had moved",
        ],
        answer: 3,
        feedback: [
          "A rename breaks every reader at once, which is the same failure.",
          "Batching a backfill is good practice and unrelated to the failure.",
          "That may or may not be wise, but the migration plan is what failed here.",
          "Correct. Contract only after logs and a cross-repository search show no remaining users.",
        ],
        explain: "Expand/contract only works if the contract step waits for evidence that the old form is unused by every user, including other teams' jobs.",
      },
      {
        type: "single",
        prompt: "During a traffic spike, which flag should let operators disable an expensive feature in seconds?",
        options: [
          "A release flag",
          "A kill switch",
          "A permission flag",
          "An experiment flag",
        ],
        answer: 1,
        feedback: [
          "Release flags hide unfinished work and are removed after rollout.",
          "Correct. Kill switches are operational flags made for fast, safe shut-off.",
          "Permission flags decide which customers get a feature.",
          "Experiment flags split users between variants for measurement.",
        ],
        explain: "Kill switches, or ops flags, exist to turn a costly or risky feature off quickly, and they override other rules.",
      },
      {
        type: "multi",
        prompt: "Which statements about hotspot analysis are accurate? Select all that apply.",
        options: [
          "It combines how often files change with how complex they are",
          "The most complex file is always the top priority",
          "Generated files and lock files should usually be excluded",
          "A file's exact score matters more than its rank",
          "It measures every kind of risk, including security",
        ],
        answers: [0, 2],
        feedback: [
          "Correct. Churn times complexity is the core idea.",
          "Complex but stable code charges little interest and ranks low.",
          "Correct. They change often for reasons unrelated to design.",
          "The score is a rough measure for ranking files, not a precise value.",
          "It measures the cost of change, not every risk; critical untested code may need attention anyway.",
        ],
        explain: "Hotspots rank files by churn and complexity to target refactoring where change happens. They don't capture every kind of risk.",
      },
      {
        type: "fill",
        prompt: "`new ReportJob(mailer)` calls `mailer.send()` in three of its methods. A test passes in a fake mailer that records messages, and `ReportJob` itself is not edited. Feathers calls this kind of seam an ____ seam.",
        accept: ["object", "object seam", "an object seam"],
        explain: "The code calls a method on an object, and you choose which object to pass in. The place where the job is constructed is the enabling point.",
      },
      {
        type: "short",
        prompt: "While refactoring, you discover that two copies of the same rule give different results, and you don't know which is intended. Describe what you do, in order.",
        modelAnswer: "I pin both behaviours as they are with characterisation tests named to show the difference, so the refactoring can't change either by accident. I record the discrepancy as an open question in the decision log or ticket and ask the product owner which is intended. I finish the refactoring without changing either result, noting the preserved difference in the pull request. Once there is a decision, I make the behaviour change in its own commit, updating the relevant test, and record the decision with its reasons.",
        keyPoints: [
          "Pin both current behaviours with clearly named tests",
          "Record the discrepancy and ask the product owner",
          "Keep the refactoring free of behaviour changes",
          "Make the agreed change later in its own commit and record the decision",
        ],
      },
    ],
  },
};
