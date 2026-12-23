export default {
  id: "javascript-fundamentals",
  version: 1,
  status: "published",
  title: "JavaScript Fundamentals",
  subtitle: "Understand the language and the browser, not just the syntax",
  summary:
    "Go beyond basic syntax: scope, closures, data handling, the DOM, events, asynchronous code, modules and debugging, ending with an interactive quiz app you build yourself.",
  description: `You already know how to write variables, conditions, loops and functions. This course explains how JavaScript actually behaves, so the surprises stop being surprises: why \`0 == ""\` is true, why a function can remember values after it has returned, why \`[10, 9, 1].sort()\` gives \`[1, 10, 9]\`, and why code inside a \`.then()\` runs after code written below it.

You will work in two places. The language itself (functions, closures, arrays, objects, JSON, promises and errors) is practised with runnable exercises that check your code automatically. The browser (the DOM, events, forms and network requests) is taught through worked examples, markup exercises and "predict the output" challenges.

The course ends with a capstone: a flashcard quiz app that reads and updates the page, responds to clicks and keyboard input, keeps its state in one place and saves progress in the browser.`,
  school: "programming",
  level: "beginner",
  audience: "Learners who can write basic JavaScript (variables, conditions, loops and functions) and want to understand the language and build interactive web pages.",
  updated: "2026-12",
  tags: ["javascript", "dom", "events", "closures", "array methods", "promises", "async await", "fetch", "json", "modules", "debugging"],
  skills: [
    "Explain scope, hoisting and closures in JavaScript",
    "Transform data with array methods, destructuring, spread and JSON",
    "Read and update web pages safely with the DOM",
    "Handle user events and forms with event listeners and delegation",
    "Write asynchronous code with promises, async/await and fetch",
    "Organise code into modules and debug it with error handling and developer tools",
  ],
  objectives: [
    "Distinguish the JavaScript language from the browser and Node.js environments it runs in",
    "Predict how equality, type conversion, scope and hoisting affect a program",
    "Write and use closures, callbacks and higher-order functions",
    "Process arrays and objects without accidental mutation, and convert data to and from JSON",
    "Build interactive pages that update the DOM safely and respond to events",
    "Explain the event loop and handle network requests and their errors with async/await",
    "Split a program into modules and find bugs systematically",
  ],
  prerequisites: {
    courses: ["programming-fundamentals"],
    knowledge: [
      "Write basic JavaScript: variables, if/else, loops and functions",
      "Know what an HTML element and an attribute are",
    ],
  },
  resources: [
    { title: "JavaScript Guide (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", note: "The official-style guide to the language from Mozilla" },
    { title: "The Modern JavaScript Tutorial", url: "https://javascript.info/", note: "A free, thorough tutorial covering the language and the browser" },
    { title: "Introduction to the DOM (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction", note: "How web pages are represented to scripts" },
    { title: "ECMAScript Language Specification", url: "https://tc39.es/ecma262/", note: "The standard that defines the language; useful as the final authority" },
  ],
  glossary: [
    { term: "ECMAScript", definition: "The standard (ECMA-262) that defines the JavaScript language itself." },
    { term: "Engine", definition: "The program that runs JavaScript code, such as V8 in Chrome and Node.js." },
    { term: "Host environment", definition: "The program around the engine (a browser or Node.js) that adds APIs such as document or process." },
    { term: "Scope", definition: "The region of code where a variable name can be used." },
    { term: "Hoisting", definition: "JavaScript registering declarations before running the code in their scope." },
    { term: "Temporal dead zone", definition: "The period before a let or const declaration runs, when using the variable throws a ReferenceError." },
    { term: "Closure", definition: "A function together with the variables from the scope where it was created, which it can still use later." },
    { term: "Callback", definition: "A function passed to another function so that it can be called later." },
    { term: "Higher-order function", definition: "A function that takes a function as an argument or returns one." },
    { term: "Mutation", definition: "Changing an existing object or array in place rather than creating a new one." },
    { term: "JSON", definition: "JavaScript Object Notation: a text format for data, read with JSON.parse and written with JSON.stringify." },
    { term: "DOM", definition: "Document Object Model: the tree of objects a browser builds from HTML, which scripts can read and change." },
    { term: "XSS", definition: "Cross-site scripting: an attack where untrusted text is treated as HTML or script in someone's page." },
    { term: "Event delegation", definition: "Handling events for many child elements with one listener on a shared ancestor." },
    { term: "Event loop", definition: "The mechanism that runs queued callbacks one at a time once the current code has finished." },
    { term: "Promise", definition: "An object representing a value that will be available later, or an error." },
    { term: "Module", definition: "A JavaScript file with its own scope that shares values through export and import." },
  ],
  modules: [
    {
      id: "language-and-runtime",
      title: "The language and where it runs",
      summary: "How JavaScript engines and hosts fit together, how variables are scoped and hoisted, and how values are compared and converted.",
      lessons: [
        {
          id: "where-javascript-runs",
          title: "Where JavaScript runs: engines, browsers and Node.js",
          objectives: [
            "Separate features of the JavaScript language from features of the browser or Node.js",
            "Run JavaScript in the browser console, from a web page and with Node.js",
            "Explain why a script in the page head needs defer to find elements",
          ],
          body: `JavaScript started as the scripting language of web pages, and it still is. The same language now also runs web servers, command-line tools and desktop apps. To write it well, you need to separate two things that beginners often blur together: the **language** and the **environment** it runs in.

## One language, several hosts

The language is defined by a standard called **ECMAScript** (officially ECMA-262). It specifies syntax, values, operators, functions, objects, arrays, JSON, promises and modules. A program that implements the standard is a **JavaScript engine**. V8 runs inside Chrome, Edge and Node.js, SpiderMonkey runs inside Firefox, and JavaScriptCore runs inside Safari.

An engine on its own can't do much that is visible. It has no screen, no files and no network. A **host environment** wraps the engine and adds **APIs** (application programming interfaces: ready-made objects and functions you can call).

| Feature | Comes from | Available in |
|---|---|---|
| \`Array\`, \`JSON\`, \`Promise\`, \`Math\` | The language | Everywhere JavaScript runs |
| \`document\`, \`window\` | The browser | Browsers only |
| \`process\`, the \`node:fs\` module | Node.js | Node.js only |
| \`console\`, \`setTimeout\`, \`fetch\` | Both hosts provide their own | Browsers and recent Node.js |

\`localStorage\` began as a browser API. Recent Node.js versions also have it, but it only works there when you start Node with a storage file.

:::warning Misconception: "console.log is part of JavaScript"
It isn't in the ECMAScript standard at all. Browsers and Node.js each provide a \`console\` object, so it feels universal. The same is true of \`setTimeout\`. This distinction matters when you copy a browser tutorial into a Node.js script and get \`ReferenceError: document is not defined\`. The language is the same; the host is different, and Node.js has no page to give you.
:::

## Running code in the browser

There are two everyday ways to run JavaScript in a browser.

**The developer tools console.** Open the developer tools (usually F12, or right-click the page and choose Inspect) and select the Console tab. You can type an expression and see its value immediately. Errors from the page's scripts also appear here in red, with the file name and line number. This is the fastest place to test a small idea.

**A script linked from HTML.** Real pages load code from files:

\`\`\`html
<!doctype html>
<html lang="en">
  <head>
    <script src="app.js" defer></script>
  </head>
  <body>
    <h1 id="title">Hello</h1>
  </body>
</html>
\`\`\`

The browser reads HTML from top to bottom. Without \`defer\`, a script in the \`<head>\` runs the moment the browser reaches it, before the \`<h1>\` exists. Then \`document.querySelector("#title")\` returns \`null\`, and the next line that reads \`.textContent\` from it throws a \`TypeError\`. The \`defer\` attribute tells the browser to download the file in parallel but run it only after the whole document has been parsed. Placing the script at the end of \`<body>\` has a similar effect, and module scripts (Module 5) are deferred automatically.

## Running code with Node.js

Node.js runs JavaScript outside the browser. Save a file and run it from a terminal:

\`\`\`javascript
// hello.js — run with: node hello.js Ada
const name = process.argv[2] ?? "world";
console.log(\`Hello, \${name}!\`);
\`\`\`

\`process.argv\` is an array of the command-line words: the Node.js program, the script path, then anything you typed after it. The \`??\` operator (covered in the next lessons) supplies \`"world"\` when no name was given. Typing \`node\` on its own opens a **REPL** (read–eval–print loop), an interactive prompt like the browser console.

## The console is a debugging tool

\`console.log\` is only one method. \`console.error\` marks output as an error, \`console.warn\` as a warning, and \`console.table\` prints an array of objects as a table, which makes data much easier to scan.

One browser quirk catches many people. When you log an object and expand it later, some browsers show the object's *current* contents, not the contents at the moment you logged it. If your code changes the object afterwards, the console can appear to "lie". To capture a snapshot, log a copy, for example \`console.log(JSON.stringify(cart))\`.

## How exercises run in this course

The code exercises run in a sandbox that provides the language plus \`console.log\`, and nothing else: no \`document\`, no timers and no network. That is a small host environment of its own. It is also why browser topics in this course use worked examples, markup exercises and prediction challenges rather than live page scripts.`,
          keyTerms: [
            { term: "ECMAScript", definition: "The standard that defines the JavaScript language." },
            { term: "Host environment", definition: "The browser or Node.js: the program that runs the engine and adds APIs." },
            { term: "defer", definition: "A script attribute that delays running the script until the HTML document has been parsed." },
            { term: "REPL", definition: "Read–eval–print loop: an interactive prompt that runs each line you type." },
          ],
          exercise: {
            type: "classify",
            title: "Language or host?",
            prompt: "Sort each piece of code by where its feature comes from: the JavaScript language itself, the browser, or Node.js.",
            categories: ["The language (works everywhere)", "Browser API", "Node.js API"],
            items: [
              { text: "JSON.parse('{\"a\": 1}')", category: "The language (works everywhere)" },
              { text: "[3, 1, 2].map((n) => n * 2)", category: "The language (works everywhere)" },
              { text: "Promise.resolve(42)", category: "The language (works everywhere)" },
              { text: "document.querySelector(\"h1\")", category: "Browser API" },
              { text: "history.back()", category: "Browser API" },
              { text: "window.alert(\"Saved\")", category: "Browser API" },
              { text: "process.argv", category: "Node.js API" },
              { text: "import { readFile } from \"node:fs/promises\"", category: "Node.js API" },
            ],
            explain:
              "JSON, arrays and promises are defined by ECMAScript, so every engine has them. document, history and window exist because a browser has a page and a tab with a history. process and the node:fs modules exist because Node.js runs on a computer with command-line arguments and files.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Your page has `<script src=\"app.js\"></script>` inside `<head>`. The first line of app.js is `const title = document.querySelector(\"#title\");`, and the second reads `title.textContent`. The console shows: `TypeError: Cannot read properties of null (reading 'textContent')`.",
              prompt: "What is the most direct fix?",
              options: [
                "Add the defer attribute to the script tag",
                "Change const to var so the variable is hoisted",
                "Use innerHTML instead of textContent",
                "Wrap the second line in try/catch",
              ],
              answer: 0,
              feedback: [
                "Correct: the script ran before the element existed. defer runs it after the document is parsed, so querySelector finds the element.",
                "Hoisting affects variable names, not page elements. querySelector still runs before the <h1> exists and returns null.",
                "Any property read on null throws. The problem is that the element wasn't found, not which property you read.",
                "try/catch would hide the error, but the title still wouldn't be updated. Fix the cause: the timing of the script.",
              ],
              explain: "querySelector returns null when no element matches. Here nothing matches yet, because the script ran before the body was parsed. defer delays it until parsing is finished.",
            },
            {
              type: "single",
              prompt: "A tutorial's code runs fine in the browser console, but `node app.js` fails with `ReferenceError: document is not defined`. Why?",
              options: [
                "document is a browser API, and Node.js doesn't provide it",
                "Node.js runs an older version of the JavaScript language than browsers",
                "document must be imported with require before Node.js can use it",
                "The file needs a .mjs extension to use document",
              ],
              answer: 0,
              feedback: [
                "Correct: document represents a web page, which only a browser host provides.",
                "Node.js uses V8, the same engine as Chrome. The language is the same; the host APIs differ.",
                "There is no built-in document module to import. Node.js has no page to represent.",
                "The extension changes how modules load, not which host APIs exist.",
              ],
              explain: "The language is shared, but APIs such as document come from the host. Node.js isn't rendering a page, so it has no document.",
            },
          ],
          takeaways: [
            "ECMAScript defines the language; browsers and Node.js are hosts that add their own APIs.",
            "Use the developer tools console to experiment and to read error messages with file and line numbers.",
            "A script in the head needs defer (or must move to the end of the body) before it can find page elements.",
          ],
          resources: [
            { title: "The script element (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script", note: "Includes defer, async and type=\"module\"" },
            { title: "console (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/console", note: "Every console method with examples" },
          ],
        },
        {
          id: "let-const-var-and-hoisting",
          title: "let, const, var and hoisting",
          objectives: [
            "Predict where a variable declared with let, const or var is visible",
            "Explain what const prevents and what it does not",
            "Describe hoisting and the temporal dead zone at an intuitive level",
          ],
          body: `JavaScript has three keywords for declaring variables. Modern code uses two of them, but you will meet all three in tutorials and older projects, and their differences explain several classic bugs.

## Scope: where a name is visible

**Scope** is the region of code where a variable name can be used. \`let\` and \`const\` are **block-scoped**: they exist only inside the nearest pair of curly braces, such as an \`if\` block, a loop body or a function. \`var\` is **function-scoped**: it ignores blocks and belongs to the whole function around it.

\`\`\`javascript
function checkout(items) {
  if (items.length > 0) {
    var message = "Thanks for your order";
    let itemCount = items.length;
  }
  console.log(message);   // "Thanks for your order": var leaked out of the if block
  console.log(itemCount); // ReferenceError: itemCount is not defined
}
\`\`\`

Block scope is usually what you want. A variable that only matters inside a loop shouldn't be visible, or accidentally reused, after the loop.

## const means "can't reassign", not "can't change"

\`const\` stops you pointing the name at a different value. It does not freeze the value itself.

\`\`\`javascript
const cart = ["apple"];
cart.push("pear");             // allowed: the same array, changed in place
console.log(cart.join(", "));  // "apple, pear"
cart = [];                     // TypeError: Assignment to constant variable.
\`\`\`

:::warning Misconception: "const makes objects read-only"
A \`const\` array or object can still have items added, removed or changed. Only the binding (the link between the name and the value) is fixed. If you really need an object that can't be changed, \`Object.freeze(obj)\` prevents changes to its top-level properties, though nested objects inside it can still change.
:::

## Hoisting, intuitively

Before JavaScript runs the code in a scope, it scans that scope and registers every declaration. This is called **hoisting**, because declarations behave as if they had been lifted to the top. What happens next depends on the keyword:

- \`var\` variables are created and set to \`undefined\` straight away.
- \`let\` and \`const\` variables are created but left **uninitialised** until their declaration line runs. Using them before that throws a \`ReferenceError\`. The stretch of code before the declaration is called the **temporal dead zone** (TDZ).
- Function declarations are hoisted completely, so you can call them above the line where they are written.

\`\`\`javascript
console.log(total); // undefined: var was hoisted and set to undefined
var total = 10;

console.log(price); // ReferenceError: Cannot access 'price' before initialization
let price = 5;
\`\`\`

The error is a feature. With \`var\`, the mistake produces \`undefined\`, which quietly flows into calculations (\`undefined * 2\` is \`NaN\`) and fails somewhere far away. With \`let\`, the program stops at the exact line that used the variable too early.

## The classic loop bug

Each loop iteration with \`let\` gets a fresh copy of the loop variable. With \`var\` there is only one variable, shared by every iteration. The difference appears when you save small functions to run later:

\`\`\`javascript
const callbacks = [];
for (var i = 0; i < 3; i++) {
  callbacks.push(() => i); // a small function that returns i
}
console.log(callbacks.map((fn) => fn()).join(" ")); // "3 3 3"
\`\`\`

By the time the functions run, the loop has finished and the single \`i\` is 3. Change \`var\` to \`let\` and the output becomes \`"0 1 2"\`, because each function remembers its own iteration's \`i\`. You will see why functions can "remember" variables in the lesson on closures.

## Undeclared variables

If you assign to a name you never declared, older "sloppy" JavaScript silently creates a global variable. That hides typos: \`totl = 5\` creates a new variable instead of updating \`total\`. In **strict mode** the same line throws a \`ReferenceError\`. You turn strict mode on by writing \`"use strict";\` at the top of a script or function, and module files (Module 5) are always strict.

## A practical rule

1. Use \`const\` by default. Most variables are never reassigned, and \`const\` tells the reader so.
2. Use \`let\` when you really do reassign, such as a counter or a running total.
3. Don't write \`var\` in new code, but recognise it when you read older code, because its function scope and hoisting behave differently.`,
          keyTerms: [
            { term: "Block scope", definition: "Visibility limited to the nearest enclosing curly braces; used by let and const." },
            { term: "Function scope", definition: "Visibility across a whole function, ignoring inner blocks; used by var." },
            { term: "Temporal dead zone", definition: "The part of a scope before a let or const declaration runs, where using the variable throws a ReferenceError." },
            { term: "Strict mode", definition: "A stricter variant of JavaScript that turns silent mistakes, such as assigning to undeclared variables, into errors." },
          ],
          exercise: {
            type: "predict",
            title: "Predict the scope",
            language: "javascript",
            code: `var count = 1;
if (true) {
  var count = 2;
}

let total = 1;
if (true) {
  let total = 2;
}

console.log(count, total);`,
            prompt: "What does this program print? Type the output exactly as it would appear.",
            accept: ["2 1"],
            explain:
              "The inner var count is the same variable as the outer one, because var ignores blocks, so it is reassigned to 2. The inner let total is a new, separate variable that exists only inside its block, so the outer total stays 1.",
          },
          check: [
            {
              type: "single",
              prompt: "What happens when this code runs? `const scores = [70]; scores.push(85);`",
              options: [
                "scores now holds [70, 85]",
                "TypeError, because scores is a constant",
                "scores stays [70] and push returns a new array",
                "SyntaxError, because const can't hold arrays",
              ],
              answer: 0,
              feedback: [
                "Correct: const prevents reassigning the name, but the array itself can still change.",
                "That error only happens if you reassign, for example scores = [].",
                "push changes the existing array in place and returns the new length.",
                "const can hold any value, including arrays and objects.",
              ],
              explain: "const fixes the binding, not the contents. push mutates the same array the name points to.",
            },
            {
              type: "single",
              prompt: "What does `console.log(limit); let limit = 3;` do?",
              options: [
                "Throws a ReferenceError",
                "Prints undefined, because let is hoisted",
                "Prints 3",
                "Prints null",
              ],
              answer: 0,
              feedback: [
                "Correct: limit is in its temporal dead zone until the let line runs.",
                "let is hoisted, but unlike var it isn't set to undefined in advance, so reading it early throws.",
                "The assignment hasn't run yet when the log executes.",
                "JavaScript never sets variables to null automatically.",
              ],
              explain: "let and const are hoisted but stay uninitialised until their declaration runs, so reading them earlier throws a ReferenceError.",
            },
          ],
          takeaways: [
            "let and const are block-scoped; var is function-scoped and leaks out of blocks.",
            "const prevents reassignment, not mutation of the object or array it holds.",
            "Reading a let or const variable before its declaration throws a ReferenceError (the temporal dead zone); var gives undefined.",
            "Default to const, use let when you reassign, and avoid var in new code.",
          ],
          resources: [
            { title: "let (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let", note: "Block scope and the temporal dead zone" },
            { title: "The old \"var\" (javascript.info)", url: "https://javascript.info/var", note: "How var differs from let and const" },
          ],
        },
        {
          id: "values-types-and-equality",
          title: "Values, types and equality",
          objectives: [
            "Identify JavaScript's primitive types and check types correctly",
            "Explain why === is safer than ==",
            "Avoid truthy/falsy bugs by using ?? and explicit checks",
            "Convert text input to numbers and detect invalid input",
          ],
          body: `Many JavaScript bugs aren't logic errors. They are surprises about what a value really is, or about what happens when two values of different types meet. This lesson removes those surprises.

:::note Coming from Programming Fundamentals?
[Values and types](#/learn/programming-fundamentals/values-and-types), [Comparisons and equality](#/learn/programming-fundamentals/comparisons-and-equality) and [Logic and truthiness](#/learn/programming-fundamentals/logic-and-truthiness) introduced \`typeof\`, \`===\`, \`NaN\` and falsy values. Treat those parts of this lesson as a quick review. The new material is the full set of primitive types (including \`bigint\` and \`symbol\`), the exact checks \`Object.is\` and \`Number.isInteger\`, and how \`parseInt\` differs from \`Number\`.
:::

## Primitives and objects

JavaScript has seven **primitive** types, which are simple values that can't be changed: \`string\`, \`number\`, \`bigint\`, \`boolean\`, \`undefined\`, \`null\` and \`symbol\`. Everything else is an **object**, including arrays, functions and dates.

The \`typeof\` operator tells you a value's type, with two quirks you need to know:

\`\`\`javascript
typeof "hi";        // "string"
typeof 42;          // "number"
typeof undefined;   // "undefined"
typeof null;        // "object"   (a historical bug that can never be fixed)
typeof [1, 2];      // "object"   (arrays are objects)
typeof (() => 1);   // "function"
\`\`\`

To test for an array, use \`Array.isArray(value)\`. To test for null, compare directly: \`value === null\`.

**undefined** means "no value has been assigned": a missing object property, a parameter nobody passed, or the result of a function with no \`return\`. **null** is a value you assign on purpose to say "deliberately empty".

## Strict and loose equality

\`===\` (strict equality) is true only when both values have the same type and the same value. \`==\` (loose equality) first converts the values to a common type, using rules that surprise almost everyone:

\`\`\`javascript
0 == "";            // true   ("" converts to 0)
"1" == 1;           // true
false == "0";       // true   (both convert to 0)
null == undefined;  // true
null == 0;          // false
NaN == NaN;         // false  (NaN is not equal to anything, even itself)
\`\`\`

With \`===\`, the first five lines all become false, because values of different types are never strictly equal. Only \`NaN === NaN\` still surprises: it stays false. Use \`===\` and \`!==\` everywhere. Code reviews and linters (tools that flag risky code) usually enforce this.

\`NaN\` ("not a number") is the result of failed numeric operations, such as \`Number("abc")\`. Because it never equals itself, test for it with \`Number.isNaN(value)\`. Avoid the older global \`isNaN\`, which converts its argument first, so \`isNaN("hello")\` is \`true\` even though "hello" is a string, not NaN.

Two more exact checks are worth knowing. \`Object.is(a, b)\` works like \`===\` except in its two odd cases: it treats \`NaN\` as equal to itself and tells \`0\` and \`-0\` apart. \`Number.isInteger(value)\` is true only for whole numbers of type number, which makes it a good check for quantities:

\`\`\`javascript
Object.is(NaN, NaN);     // true   (NaN === NaN is false)
Object.is(0, -0);        // false  (0 === -0 is true)
Number.isInteger(3);     // true
Number.isInteger(2.5);   // false
Number.isInteger("3");   // false  (a string, so no conversion)
\`\`\`

## Truthy and falsy

In an \`if\` condition, or with \`!\`, \`&&\` and \`||\`, every value is treated as true or false. Eight values you will meet are **falsy**: \`false\`, \`0\`, \`-0\`, \`0n\`, \`""\` (empty string), \`null\`, \`undefined\` and \`NaN\`. Everything else is **truthy**, including \`"0"\`, \`"false"\`, \`[]\` and \`{}\`.

:::warning Misconception: "|| gives a default when a value is missing"
\`||\` replaces every falsy value, not just missing ones. If a user's saved tip is \`0\`, then \`tip || 15\` turns their deliberate choice into 15. Use the **nullish coalescing** operator \`??\`, which only replaces \`null\` and \`undefined\`.
:::

\`\`\`javascript
const tip = 0;
console.log(tip || 15); // 15  (0 is falsy, so it was replaced)
console.log(tip ?? 15); // 0   (only null or undefined are replaced)
\`\`\`

The same trap appears in conditions: \`if (!quantity)\` treats a quantity of 0 as "nothing entered".

## Text from the outside world

Values from form fields, URLs and browser storage arrive as **strings**, even when they look like numbers. The \`+\` operator joins strings if either side is a string, while \`-\`, \`*\` and \`/\` convert to numbers:

\`\`\`javascript
"5" + 1;  // "51"
"5" - 1;  // 4
\`\`\`

Convert explicitly with \`Number(text)\`, and check the result. \`Number("12")\` is 12 and \`Number("abc")\` is \`NaN\`, but \`Number("")\` and \`Number("   ")\` are both \`0\`, so an empty field silently becomes zero unless you check for it first. \`parseInt("12px", 10)\` reads digits until the first non-digit and returns 12. That is useful for CSS values but too forgiving for validating user input.

A reliable conversion therefore has three steps: reject empty text, convert with \`Number\`, and reject \`NaN\`. You will write exactly that in the exercise.`,
          keyTerms: [
            { term: "Primitive", definition: "A simple, unchangeable value: string, number, bigint, boolean, undefined, null or symbol." },
            { term: "Strict equality (===)", definition: "Compares type and value without converting either side." },
            { term: "Falsy", definition: "A value treated as false in a condition: false, 0, -0, 0n, \"\", null, undefined or NaN." },
            { term: "Nullish coalescing (??)", definition: "Returns the right-hand value only when the left-hand value is null or undefined." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Convert a quantity field safely",
            prompt: `A shop's quantity field gives you text. Write \`toQuantity(text)\` so that it:

- returns the number for numeric text, ignoring surrounding spaces (\`" 7 "\` gives \`7\`)
- returns \`0\` for \`"0"\`, because zero is a valid answer
- returns \`null\` for empty or whitespace-only text
- returns \`null\` for text that isn't a number, such as \`"abc"\`

The starter uses \`||\`, which looks fine until someone enters 0. Run it first to see which test fails.`,
            starter: `function toQuantity(text) {
  return Number(text) || null;
}
`,
            solution: `function toQuantity(text) {
  if (text.trim() === "") return null;
  const value = Number(text);
  return Number.isNaN(value) ? null : value;
}
`,
            tests: [
              { name: "\"3\" becomes 3", check: "toQuantity('3') === 3" },
              { name: "\" 7 \" becomes 7", check: "toQuantity(' 7 ') === 7" },
              { name: "\"0\" becomes 0, not null", check: "toQuantity('0') === 0" },
              { name: "empty text becomes null", check: "toQuantity('') === null" },
              { name: "whitespace becomes null", check: "toQuantity('   ') === null" },
              { name: "\"abc\" becomes null", check: "toQuantity('abc') === null" },
            ],
            hints: [
              "Check for empty text first: text.trim() === \"\" catches both \"\" and spaces.",
              "Number(text) gives NaN for non-numeric text. Test it with Number.isNaN, not with ===.",
              "Don't use || to fall back to null: 0 is falsy and would be replaced.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Programming Fundamentals covered 0, \"\" and null. Which of these less familiar values are falsy in JavaScript? Select all that apply.",
              options: [
                "0n",
                "\"false\"",
                "-0",
                "{}",
                "undefined",
                "\" \"",
              ],
              answers: [0,2,4],
              feedback: [
                "Yes: 0n, the bigint zero, is falsy like the number 0.",
                "No: \"false\" is a non-empty string, so it is truthy whatever it says.",
                "Yes: negative zero is falsy, just like 0.",
                "No: every object, including an empty one, is truthy.",
                "Yes: undefined is falsy.",
                "No: a string containing a space is not empty, so it is truthy.",
              ],
              explain: "The falsy values are false, 0, -0, 0n, \"\", null, undefined and NaN. Any non-empty string, even \"false\" or \" \", and any object, even {} or [], is truthy.",
            },
            {
              type: "single",
              prompt: "A form gives you `const qty = \"5\";`. What is `qty + 1`?",
              options: ["\"51\"", "6", "NaN", "TypeError"],
              answer: 0,
              feedback: [
                "Correct: + joins strings when either side is a string.",
                "That needs a conversion first: Number(qty) + 1 is 6.",
                "NaN would come from a failed numeric conversion, not from joining strings.",
                "JavaScript converts rather than throwing here, which is why these bugs are easy to miss.",
              ],
              explain: "Form values are strings, and + with a string concatenates. Convert with Number before doing arithmetic.",
            },
          ],
          takeaways: [
            "typeof null is \"object\" and typeof [] is \"object\"; use value === null and Array.isArray instead.",
            "Use === and !==; == converts types with surprising rules.",
            "|| replaces every falsy value including 0 and \"\"; ?? replaces only null and undefined.",
            "Input from forms is text: reject empty strings, convert with Number, and check with Number.isNaN.",
          ],
          resources: [
            { title: "Equality comparisons and sameness (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness", note: "== vs === in detail" },
            { title: "Nullish coalescing operator (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing", note: "How ?? differs from ||" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What does `typeof null` return?",
            options: ["\"object\"", "\"null\"", "\"undefined\"", "It throws a TypeError"],
            answer: 0,
            feedback: [
              "Correct: a long-standing quirk kept for backward compatibility.",
              "There is no \"null\" result from typeof, which is why you check null with === null.",
              "\"undefined\" is the result for undefined, a different value.",
              "typeof never throws for a value like null.",
            ],
            explain: "typeof null is \"object\" because of an early implementation bug that can't be fixed without breaking existing websites. Test for null with value === null.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "Every customer gets the discount, even with the wrong code. Click the line with the bug.",
            code: `function finalPrice(price, code) {
  let discount = 0;
  if (code = "SAVE10") {
    discount = 0.1;
  }
  return price * (1 - discount);
}`,
            answerLine: 3,
            fix: "  if (code === \"SAVE10\") {",
            explain: "A single = assigns \"SAVE10\" to code. The assignment's result is that non-empty string, which is truthy, so the condition always passes. Use === to compare.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "A user may have saved a page size of 0 on purpose. Fill the blank so 0 is kept and only a missing setting falls back to 20.",
            code: "const pageSize = settings.pageSize ____ 20;",
            accept: ["??"],
            explain: "?? only falls back when the left side is null or undefined. || would replace 0 because 0 is falsy.",
          },
          {
            type: "scenario",
            scenario: "A colleague writes `if (input == 0) { showError(\"Please enter a value\"); }` to catch an empty text field. Users report the error also appears when they type 0.",
            prompt: "What explains the behaviour, and what is the better check?",
            options: [
              "== turns both \"\" and \"0\" into 0; test input.trim() === \"\" instead",
              "== is fine; the bug must be in showError",
              "Text fields return numbers, so input == 0 is the only way to test for empty",
              "Replace == with = so the comparison is exact and only matches empty input",
            ],
            answer: 0,
            feedback: [
              "Correct: loose equality converts strings to numbers, and both \"\" and \"0\" become 0. Testing the trimmed text for \"\" with === only matches an empty field.",
              "The condition is true for \"0\", so showError is being called correctly by a wrong condition.",
              "Text fields always give strings. That is exactly why the conversion surprises people.",
              "A single = is assignment, which would make things worse: the condition would no longer compare anything.",
            ],
            explain: "\"\" == 0 and \"0\" == 0 are both true because == converts strings to numbers. Test for empty text directly and compare with ===.",
          },
          {
            type: "order",
            prompt: "Put these events in order for a page with `<script src=\"app.js\" defer></script>` in its head.",
            items: [
              "The browser starts parsing the HTML",
              "It reaches the script tag and starts downloading app.js without stopping",
              "It finishes parsing the rest of the document",
              "It runs app.js",
              "It fires the DOMContentLoaded event",
            ],
            explain: "defer lets parsing continue while the script downloads. Deferred scripts run after parsing finishes and before DOMContentLoaded fires, so every element already exists when the script runs.",
          },
          {
            type: "multi",
            prompt: "Which statements about let, const and var are true? Select all that apply.",
            options: [
              "A var declared inside an if block is visible after the block, elsewhere in the function",
              "Reading a let variable before its declaration throws a ReferenceError",
              "A const array can have items pushed onto it",
              "const makes nested objects read-only",
            ],
            answers: [0, 1, 2],
            feedback: [
              "True: var is function-scoped and ignores blocks.",
              "True: that is the temporal dead zone.",
              "True: const stops reassignment, not mutation.",
              "False: const doesn't make anything read-only, and even Object.freeze is shallow.",
            ],
            explain: "var ignores block scope, let and const have a temporal dead zone, and const only fixes the binding, not the value's contents.",
          },
          {
            type: "short",
            prompt: "Explain in two or three sentences why many teams use const by default and let only when needed.",
            modelAnswer:
              "const tells the reader the name will always refer to the same value, so there is less to track when reading the code. If you accidentally try to reassign it, you get an error instead of a silent bug. let then stands out as a signal that this variable changes, such as a counter or running total.",
            keyPoints: [
              "const signals the binding never changes, which makes code easier to read",
              "Accidental reassignment becomes an error",
              "let marks the variables that genuinely change",
            ],
          },
          {
            type: "single",
            prompt: "Which of these is part of the JavaScript language itself, so every engine has it, rather than an API supplied by the host environment?",
            options: ["Array.prototype.map", "document.querySelector", "localStorage.setItem", "process.argv"],
            answer: 0,
            feedback: [
              "Correct: arrays and their methods are defined by ECMAScript, so browsers, Node.js and any other engine provide them.",
              "document exists because a browser has a page to represent. Node.js has no document.",
              "localStorage is browser storage that the page's host provides; it isn't part of the language.",
              "process is supplied by Node.js to describe the running program; browsers don't have it.",
            ],
            explain: "The language (ECMAScript) defines values, syntax and built-ins such as arrays, JSON and promises. Hosts add their own APIs: browsers add document and localStorage, and Node.js adds process and its modules.",
          },
        ],
      },
    },
    {
      id: "functions-in-depth",
      title: "Functions in depth",
      summary: "The different ways to write functions, how closures let functions remember values, and how passing functions around makes code flexible.",
      lessons: [
        {
          id: "function-forms",
          title: "Declarations, expressions and arrow functions",
          objectives: [
            "Write the same function as a declaration, an expression and an arrow function",
            "Explain how hoisting differs between function declarations and expressions",
            "Use default parameters and rest parameters",
            "Return an object literal from an arrow function correctly",
          ],
          body: `In JavaScript a function is a **value**, just like a number or a string. You can store it in a variable, put it in an array, pass it to another function and return it from one. That single idea explains the three ways of writing functions and most of the patterns in this module.

## Three ways to write a function

\`\`\`javascript
// 1. Function declaration
function area(width, height) {
  return width * height;
}

// 2. Function expression: a function value stored in a variable
const perimeter = function (width, height) {
  return 2 * (width + height);
};

// 3. Arrow function: a shorter function expression
const diagonal = (width, height) => Math.sqrt(width ** 2 + height ** 2);
\`\`\`

All three can be called the same way, for example \`area(3, 4)\`. The differences are in hoisting, syntax and one behaviour called \`this\`.

## Hoisting differs

A function **declaration** is hoisted completely, so you can call it above the line where it is written. That lets you put the main logic at the top of a file and the helper functions below.

A function **expression** follows the rules of the variable that holds it. With \`const\`, calling it too early hits the temporal dead zone from Module 1:

\`\`\`javascript
console.log(double(4)); // 8: declarations are hoisted
function double(n) {
  return n * 2;
}

console.log(triple(4)); // ReferenceError: Cannot access 'triple' before initialization
const triple = (n) => n * 3;
\`\`\`

## Arrow function syntax

Arrow functions have a few shortcuts:

- With exactly one parameter, the parentheses are optional: \`n => n * 2\`. Many teams keep them anyway for consistency.
- With an **expression body** (no curly braces), the value of the expression is returned automatically.
- With a **block body** (curly braces), you must write \`return\`, just like in any other function.

:::warning Misconception: "an arrow function can return an object with braces"
\`const makeUser = (name) => { name: name };\` returns \`undefined\`. JavaScript reads the braces as a block body, and \`name:\` as a rarely used feature called a label, not as an object. Wrap the object in parentheses to return it: \`const makeUser = (name) => ({ name: name });\`
:::

## Arrow functions and this

Inside a regular function used as an object method, the keyword \`this\` refers to the object the method was called on. Arrow functions don't get their own \`this\`; they use the \`this\` of the surrounding code. That makes arrows a poor choice for object methods:

\`\`\`javascript
const counter = {
  count: 0,
  increment() {
    this.count += 1; // method shorthand: this is counter
  },
  broken: () => {
    this.count += 1; // arrow: this is NOT counter
  },
};
\`\`\`

Use method shorthand (\`increment() { ... }\`) for methods, and arrows for short callbacks, which you'll write constantly in the next lessons.

## Parameters: defaults and rest

A **default parameter** supplies a value when an argument is missing. It applies only when the argument is \`undefined\`, not when it is \`null\` or \`0\`:

\`\`\`javascript
function greet(name = "friend") {
  return \`Hi, \${name}\`;
}
greet();          // "Hi, friend"
greet(undefined); // "Hi, friend"
greet(null);      // "Hi, null"
\`\`\`

A **rest parameter**, written with three dots, collects any number of arguments into a real array:

\`\`\`javascript
function sum(...numbers) {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
}
sum(1, 2, 3); // 6
sum();        // 0
\`\`\`

The same three dots used in a *call* do the opposite: \`Math.max(...[4, 9, 2])\` spreads an array out into separate arguments. You'll use spread a lot with arrays and objects in Module 3.

## Which form should you use?

There's no single right answer, but a common, readable convention is:

- **Declarations** for named, top-level functions that form the main steps of your program.
- **Arrow functions** for short callbacks and small helpers.
- **Method shorthand** for functions that belong to an object and use \`this\`.

Whatever you choose, pick one convention per project and follow it. Consistency matters more to readers than the choice itself.`,
          keyTerms: [
            { term: "Function declaration", definition: "A statement starting with the function keyword; it is fully hoisted." },
            { term: "Function expression", definition: "A function created as a value, often stored in a variable; it follows that variable's hoisting rules." },
            { term: "Arrow function", definition: "A compact function expression written with =>, with no own this." },
            { term: "Rest parameter", definition: "A final parameter written ...name that gathers the remaining arguments into an array." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Defaults and rest parameters",
            prompt: `Fix both functions.

- \`formatPrice(amount, currency)\` should show two decimal places and default to \`"USD"\` when no currency is given: \`formatPrice(12.5)\` returns \`"12.50 USD"\` and \`formatPrice(3, "EUR")\` returns \`"3.00 EUR"\`. Use \`amount.toFixed(2)\`.
- \`average\` should accept any number of separate arguments, so \`average(2, 4, 6)\` returns \`4\`. With no arguments it should return \`0\`.

Keep \`average\` as an arrow function.`,
            starter: `function formatPrice(amount, currency) {
  return amount + " " + currency;
}

const average = (numbers) => {
  let total = 0;
  for (const n of numbers) total += n;
  total / numbers.length;
};
`,
            solution: `function formatPrice(amount, currency = "USD") {
  return \`\${amount.toFixed(2)} \${currency}\`;
}

const average = (...numbers) => {
  if (numbers.length === 0) return 0;
  let total = 0;
  for (const n of numbers) total += n;
  return total / numbers.length;
};
`,
            tests: [
              { name: "formatPrice(12.5) is \"12.50 USD\"", check: "formatPrice(12.5) === '12.50 USD'" },
              { name: "formatPrice(3, \"EUR\") is \"3.00 EUR\"", check: "formatPrice(3, 'EUR') === '3.00 EUR'" },
              { name: "average(2, 4, 6) is 4", check: "average(2, 4, 6) === 4" },
              { name: "average(5) is 5", check: "average(5) === 5" },
              { name: "average() is 0", check: "average() === 0" },
            ],
            hints: [
              "A default parameter looks like currency = \"USD\" in the parameter list.",
              "Change (numbers) to (...numbers) so separate arguments are gathered into an array.",
              "The block body of an arrow function needs an explicit return.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What does `const toPoint = (x, y) => { x: x, y: y };` do when called as `toPoint(1, 2)`?",
              options: [
                "It throws a SyntaxError when the code is loaded",
                "It returns { x: 1, y: 2 }",
                "It returns undefined, because the arrow has no return statement",
                "It returns 2, the last value inside the braces",
              ],
              answer: 0,
              feedback: [
                "Correct: the braces are read as a block. \"x: x\" parses as a label, but the comma that follows isn't valid inside a block, so the code doesn't even load. With a single property it would load and silently return undefined. Either way, wrap the object in parentheses.",
                "To return an object you need parentheses: => ({ x: x, y: y }).",
                "That's what happens with a single property, such as => { x: x }. With two properties, the comma makes it a syntax error before anything can run.",
                "That's how the comma operator behaves inside an expression. Here the braces start a block, and the code after the comma isn't valid there, so nothing loads.",
              ],
              explain: "Curly braces after => start a block body. Wrap an object literal in parentheses to return it from an arrow function.",
            },
            {
              type: "single",
              prompt: "`greet(null)` is called on `function greet(name = \"friend\") { return \"Hi, \" + name; }`. What is returned?",
              options: ["\"Hi, null\"", "\"Hi, friend\"", "\"Hi, undefined\"", "It throws a TypeError"],
              answer: 0,
              feedback: [
                "Correct: defaults only replace undefined, and null was passed explicitly.",
                "That would happen for greet() or greet(undefined), not for null.",
                "The argument was null, and null is what gets joined into the string.",
                "Joining null into a string is allowed; it becomes the text \"null\".",
              ],
              explain: "Default parameters apply only when the argument is undefined. null is a real value, so it is used as given.",
            },
          ],
          takeaways: [
            "Functions are values: declarations, expressions and arrows all create function values.",
            "Declarations are hoisted completely; expressions follow the hoisting rules of their variable.",
            "Arrow functions return expression bodies automatically; wrap returned object literals in parentheses.",
            "Default parameters replace only undefined; rest parameters gather arguments into an array.",
          ],
          resources: [
            { title: "Arrow function expressions (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions", note: "Syntax, limitations and this" },
            { title: "Default parameters (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters", note: "When defaults apply" },
          ],
        },
        {
          id: "closures",
          title: "Closures: functions that remember",
          objectives: [
            "Explain what a closure is using lexical scope",
            "Use a closure to keep private state",
            "Predict that closures see the current value of a variable, not a copy",
          ],
          body: `A **closure** sounds advanced, but you have already relied on one: in the loop bug from Module 1, each small function "remembered" a value of \`i\` after the loop had finished. This lesson explains how that works and how to use it on purpose.

## Lexical scope: functions see where they were written

A function can read variables from the scopes that surround it in the source code. This is called **lexical scope** ("lexical" means "based on where the code is written"). A function defined inside another function can therefore use the outer function's variables and parameters.

Normally, a function's local variables disappear once it returns. But if an inner function that uses them is still reachable, for example because it was returned, JavaScript keeps those variables alive. The inner function plus the variables it keeps alive is a **closure**.

\`\`\`javascript
function makeGreeter(greeting) {
  return function (name) {
    return \`\${greeting}, \${name}!\`;
  };
}

const hello = makeGreeter("Hello");
const hola = makeGreeter("Hola");
console.log(hello("Ada")); // "Hello, Ada!"
console.log(hola("Ada"));  // "Hola, Ada!"
\`\`\`

\`makeGreeter\` has returned by the time \`hello\` runs, yet \`hello\` still knows \`greeting\`. Each call to \`makeGreeter\` creates a new scope, so \`hello\` and \`hola\` each remember their own greeting.

## Closures keep variables, not copies

:::warning Misconception: "a closure takes a snapshot of the values"
A closure keeps a live link to the variable itself. If the variable changes later, the function sees the new value.
:::

\`\`\`javascript
let discount = 0.1;
const applyDiscount = (price) => price * (1 - discount);

console.log(applyDiscount(100)); // 90
discount = 0.5;
console.log(applyDiscount(100)); // 50
\`\`\`

This is exactly why the \`var\` loop printed \`3 3 3\`: all three functions shared one \`i\`, and they read it after it had reached 3. With \`let\`, each iteration has its own \`i\`, so each function links to a different variable.

## Private state

Closures let you hide data so that only specific functions can change it. Here, \`count\` can't be read or changed from outside except through the two methods:

\`\`\`javascript
function createCounter() {
  let count = 0;
  return {
    increment() {
      count += 1;
      return count;
    },
    current() {
      return count;
    },
  };
}

const clicks = createCounter();
clicks.increment();
clicks.increment();
console.log(clicks.current()); // 2
console.log(clicks.count);     // undefined: count is a variable in the closure, not a property
\`\`\`

Why bother? Because a value that anything can change is a value anything can break. If every part of a quiz app can write \`score = 999\`, a bug anywhere can corrupt the score. If the score lives in a closure with an \`addPoint()\` method, only that method can change it, and you know exactly where to look when something goes wrong.

Each call to \`createCounter()\` creates a brand-new \`count\`, so two counters never interfere with each other. Compare that with storing the count in one variable outside the function: every counter would share it, which is the bug in this lesson's exercise.

## Where you'll meet closures

- **Event handlers** that need to remember which item they belong to: \`button.addEventListener("click", () => removeItem(id));\` The arrow function closes over \`id\`.
- **Configured functions**, such as \`makeGreeter("Hola")\` or a function that checks values against a minimum you chose earlier.
- **Modules**, which (as you'll see in Module 5) keep variables private to a file in a similar way.

Closures keep variables in memory for as long as the function can still be called. That is almost always fine. It only matters when you keep large data alive by accident, for example by never removing an event listener that refers to a huge array.`,
          keyTerms: [
            { term: "Lexical scope", definition: "The rule that a function can use variables from the code that surrounds it where it was written." },
            { term: "Closure", definition: "A function together with the outer variables it uses, kept alive after the outer function has returned." },
            { term: "Private state", definition: "Data that can only be read or changed through specific functions, because it lives in a closure." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Independent counters",
            prompt: `\`createCounter(start, step)\` returns an object with two methods:

- \`next()\` adds \`step\` to the count and returns the new value
- \`reset()\` sets the count back to \`start\` and returns it

\`start\` defaults to 0 and \`step\` to 1. The starter stores the count in one variable outside the function, so every counter shares it. Fix it so each counter keeps its own private count in a closure.`,
            starter: `let count = 0;

function createCounter(start = 0, step = 1) {
  count = start;
  return {
    next() {
      count += step;
      return count;
    },
    reset() {
      count = start;
      return count;
    },
  };
}
`,
            solution: `function createCounter(start = 0, step = 1) {
  let count = start;
  return {
    next() {
      count += step;
      return count;
    },
    reset() {
      count = start;
      return count;
    },
  };
}
`,
            tests: [
              { name: "counts up by 1 from 0 by default", check: "(() => { const c = createCounter(); return c.next() === 1 && c.next() === 2; })()" },
              { name: "uses start and step", check: "(() => { const c = createCounter(10, 5); return c.next() === 15 && c.next() === 20; })()" },
              { name: "reset() returns to start", check: "(() => { const c = createCounter(3); c.next(); c.next(); return c.reset() === 3 && c.next() === 4; })()" },
              { name: "two counters don't affect each other", check: "(() => { const a = createCounter(); const b = createCounter(100); a.next(); a.next(); return b.next() === 101 && a.next() === 3; })()" },
              { name: "the count is not exposed as a property", check: "(() => { const c = createCounter(); return !('count' in c) && Object.values(c).every((v) => typeof v === 'function'); })()" },
            ],
            hints: [
              "Move the count variable inside createCounter.",
              "Each call to createCounter then creates its own count, which next and reset close over.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What does this print? `let rate = 2; const scale = (n) => n * rate; rate = 3; console.log(scale(10));`",
              options: ["30", "20", "undefined", "NaN"],
              answer: 0,
              feedback: [
                "Correct: scale reads rate when it runs, and by then rate is 3.",
                "That assumes the closure copied rate when scale was created. Closures keep the variable, not a snapshot.",
                "rate is defined and in scope, so it isn't undefined.",
                "Both values are numbers, so the result is a number.",
              ],
              explain: "A closure links to the variable itself, so it always sees the variable's current value.",
            },
            {
              type: "scenario",
              scenario: "A teammate wants a quiz score that other code can read but can't set directly. They currently use `let score = 0;` at the top of the file, and several files change it.",
              prompt: "Which design uses a closure to protect the score?",
              options: [
                "A createScore() function holding let score, returning addPoint() and current()",
                "Rename the variable to _score so people know not to touch it",
                "Make it const score = 0 so nobody can change it",
                "Store the score in an object property so it's easier to find and to update safely",
              ],
              answer: 0,
              feedback: [
                "Correct: score becomes reachable only through the returned methods.",
                "A naming convention is a polite request, not protection. Any code can still change it.",
                "Then even the legitimate code couldn't add points, because const prevents reassignment.",
                "An object property is still public: any code holding the object can overwrite it.",
              ],
              explain: "Variables inside a function are invisible from outside. Returning methods that close over them gives controlled access.",
            },
          ],
          takeaways: [
            "Functions can use variables from where they were written (lexical scope).",
            "A closure keeps outer variables alive after the outer function returns.",
            "Closures see the current value of a variable, not a copy made when they were created.",
            "Each call to a function creates new variables, so closures from different calls are independent.",
          ],
          resources: [
            { title: "Closures (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures", note: "Lexical scope and practical closures" },
            { title: "Variable scope, closure (javascript.info)", url: "https://javascript.info/closure", note: "A step-by-step explanation with diagrams" },
          ],
        },
        {
          id: "callbacks-and-higher-order-functions",
          title: "Callbacks and higher-order functions",
          objectives: [
            "Pass a function as a callback without calling it by mistake",
            "Write a higher-order function that takes a function as an argument",
            "Write a function that returns a configured function",
          ],
          body: `Because functions are values, you can hand one function to another and let the receiver decide when to call it. This is how array methods, event handlers and timers all work, so it is worth understanding properly.

## Callbacks

A **callback** is a function you pass to another function so that it can be called later. You have probably used one already:

\`\`\`javascript
const names = ["Ada", "Grace", "Linus"];
names.forEach((name) => console.log(name.toUpperCase()));
\`\`\`

\`forEach\` is written once, by the people who wrote JavaScript. It doesn't know what you want to do with each item, so it asks you for a function and calls it once per item. The same pattern appears in the browser: \`button.addEventListener("click", handleClick)\` gives the browser a function to call whenever the button is clicked.

## Passing a function vs. calling it

:::warning Misconception: "add the parentheses when you pass a callback"
\`button.addEventListener("click", save())\` calls \`save\` immediately, once, while the page is loading, and passes its *return value* (often \`undefined\`) as the listener. Clicking then does nothing. Pass the function itself: \`addEventListener("click", save)\`. If you need to pass arguments, wrap the call in a new function: \`addEventListener("click", () => save(noteId))\`.
:::

The parentheses are the difference between "here is the function" and "run the function now and give me its result".

## Higher-order functions

A **higher-order function** is a function that takes a function as an argument, returns a function, or both. Writing one yourself shows that there is no magic inside the built-in ones:

\`\`\`javascript
function keep(items, test) {
  const result = [];
  for (const item of items) {
    if (test(item)) {
      result.push(item);
    }
  }
  return result;
}

const prices = [3, 8, 12, 5];
console.log(keep(prices, (p) => p > 4).join(", "));          // "8, 12, 5"
console.log(keep(prices, (p) => p % 2 === 0).join(", "));    // "8, 12"
\`\`\`

\`keep\` handles the looping and collecting. The callback decides what "keep" means. One general function now serves every filtering question, and each question is a one-line callback. The built-in \`filter\` method, covered in Module 3, works the same way.

## Functions that return functions

Combine higher-order functions with closures and you can create configured functions on demand:

\`\`\`javascript
const isAtLeast = (min) => (value) => value >= min;

const isAdult = isAtLeast(18);
const isBigOrder = isAtLeast(100);

console.log(isAdult(16));      // false
console.log(isBigOrder(250));  // true
console.log(keep([5, 120, 80, 300], isBigOrder).join(", ")); // "120, 300"
\`\`\`

\`isAtLeast(18)\` returns a new function that closes over \`min\`. That returned function is a perfect callback for \`keep\`.

## Check what arguments the callback receives

A callback is called by someone else's code, with arguments *they* choose. \`forEach\` and \`map\` call your callback with three arguments: the item, its index and the whole array. That causes a famous surprise:

\`\`\`javascript
console.log(["1", "2", "3"].map(parseInt).join(", ")); // "1, NaN, NaN"
\`\`\`

\`parseInt\` accepts a second argument, the number base (radix). \`map\` passes the index as that second argument, so \`"2"\` is read in base 1 (invalid) and \`"3"\` in base 2, where 3 isn't a valid digit. The fix is to control the arguments yourself: \`.map((text) => parseInt(text, 10))\` or \`.map(Number)\`.

## Sync and async callbacks

Some callbacks run immediately: \`forEach\` calls yours before it returns. Others run later: an event listener runs when the user acts, and a timer callback runs after a delay. The code looks similar, but the timing is completely different. Module 5 explains how JavaScript decides when those later callbacks run.`,
          keyTerms: [
            { term: "Callback", definition: "A function passed to another function to be called by it, now or later." },
            { term: "Higher-order function", definition: "A function that accepts a function as an argument or returns one." },
            { term: "Radix", definition: "The number base used when parsing, such as 10 for decimal; the second argument of parseInt." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Write your own higher-order functions",
            prompt: `Implement three functions without using the built-in \`filter\` method:

- \`keepWhere(items, test)\` returns a **new** array of the items for which \`test(item)\` is true
- \`countWhere(items, test)\` returns how many items pass \`test\`
- \`atLeast(min)\` returns a function that takes a number and returns \`true\` when it is at least \`min\`

They should work together: \`keepWhere([5, 12, 30], atLeast(10))\` returns \`[12, 30]\`.`,
            starter: `function keepWhere(items, test) {
  // Return a new array of the items that pass test.
}

function countWhere(items, test) {
  // Return how many items pass test.
}

function atLeast(min) {
  // Return a function that checks a number against min.
}
`,
            solution: `function keepWhere(items, test) {
  const result = [];
  for (const item of items) {
    if (test(item)) {
      result.push(item);
    }
  }
  return result;
}

function countWhere(items, test) {
  let count = 0;
  for (const item of items) {
    if (test(item)) {
      count += 1;
    }
  }
  return count;
}

function atLeast(min) {
  return (value) => value >= min;
}
`,
            tests: [
              { name: "atLeast(10) returns a function", check: "typeof atLeast(10) === 'function'" },
              { name: "atLeast(10)(10) is true and atLeast(10)(9) is false", check: "atLeast(10)(10) === true && atLeast(10)(9) === false" },
              { name: "keepWhere keeps matching items", check: "JSON.stringify(keepWhere([5, 12, 30], atLeast(10))) === '[12,30]'" },
              { name: "keepWhere works with any test", check: "JSON.stringify(keepWhere(['a', 'bb', 'ccc'], (s) => s.length !== 2)) === '[\"a\",\"ccc\"]'" },
              { name: "keepWhere returns a new array", check: "(() => { const list = [1, 2]; return keepWhere(list, () => true) !== list; })()" },
              { name: "countWhere counts matching items", check: "countWhere([1, 20, 30, 4], atLeast(10)) === 2 && countWhere([], atLeast(1)) === 0" },
              { name: "keepWhere doesn't use .filter", check: "!String(keepWhere).includes('.filter')" },
            ],
            hints: [
              "keepWhere: start with an empty array, loop over items, and push the ones where test(item) is true.",
              "countWhere has the same shape, but adds 1 to a counter instead of pushing.",
              "atLeast must return a function: return (value) => value >= min;",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What is wrong with `setTimeout(showReminder(), 5000);`?",
              options: [
                "It calls showReminder now and passes its result",
                "Nothing: it shows the reminder after five seconds, as intended",
                "setTimeout needs the delay as the first argument and the callback second",
                "showReminder must be written as an arrow function to be used as a callback",
              ],
              answer: 0,
              feedback: [
                "Correct: the parentheses call it immediately, and setTimeout receives its return value instead of the function. Pass showReminder without parentheses.",
                "The parentheses run showReminder at once; nothing useful happens after five seconds.",
                "The callback comes first and the delay second, so the order here is right.",
                "Any function value can be a callback, whether it was declared or written as an arrow.",
              ],
              explain: "fn is the function; fn() is the result of calling it. Callbacks need the function itself.",
            },
            {
              type: "multi",
              prompt: "Which of these are higher-order functions? Select all that apply.",
              options: [
                "function twice(fn) { fn(); fn(); }",
                "const isAtLeast = (min) => (n) => n >= min;",
                "function add(a, b) { return a + b; }",
                "const double = (n) => n * 2;",
              ],
              answers: [0,1],
              feedback: [
                "Yes: it takes a function as an argument.",
                "Yes: it returns a function.",
                "No: it takes and returns numbers only.",
                "No: being written as an arrow doesn't make a function higher-order. It takes a number and returns a number.",
              ],
              explain: "A higher-order function takes a function, returns a function, or both.",
            },
          ],
          takeaways: [
            "A callback is a function you hand to other code to call; pass it without parentheses.",
            "Wrap a call in an arrow function when the callback needs specific arguments.",
            "Higher-order functions separate the general mechanism (looping, timing, events) from the specific decision.",
            "Know which arguments a callback receives: map passes the index as the second argument.",
          ],
          resources: [
            { title: "Callback function (MDN Glossary)", url: "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function", note: "Short definition with examples" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What happens when this runs? `console.log(square(3)); const square = (n) => n * n;`",
            options: [
              "ReferenceError, because square is in its temporal dead zone",
              "It prints 9, because functions are hoisted to the top of their scope",
              "It prints undefined",
              "TypeError: square is not a function",
            ],
            answer: 0,
            feedback: [
              "Correct: an arrow function in a const follows const's rules, so it can't be used before its declaration.",
              "Only function declarations are hoisted completely. This is a function expression stored in a const.",
              "undefined would be the value of a var before assignment, but this is const.",
              "That error happens with var square = ..., where square is undefined at the time of the call.",
            ],
            explain: "Function expressions behave like the variable that holds them. A const can't be read before its declaration line runs.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "The note is saved once when the page loads, and clicking the button does nothing. Click the faulty line.",
            code: `function saveNote(id) {
  console.log("Saving note", id);
}

function setUpSaveButton(button, noteId) {
  button.addEventListener("click", saveNote(noteId));
}`,
            answerLine: 6,
            fix: "  button.addEventListener(\"click\", () => saveNote(noteId));",
            explain: "saveNote(noteId) runs immediately and passes undefined as the listener. Wrapping it in an arrow function passes a function that calls saveNote on each click.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the arrow function so `toUser(\"Ada\")` returns the object `{ name: \"Ada\" }`.",
            code: "const toUser = (name) => ____;",
            accept: ["({ name })", "({ name: name })", "({name})", "({name: name})", "({ name, })", "({ name: name, })"],
            explain: "An object literal returned from an arrow function must be wrapped in parentheses, or the braces are read as a block body.",
          },
          {
            type: "scenario",
            scenario: "Two buttons on a page each use `createCounter()` to count their own clicks. Clicking button A three times makes button B show 3 as well.",
            prompt: "What is the most likely cause?",
            options: [
              "count is declared outside createCounter, so both counters share it",
              "Closures always share state between instances",
              "The two buttons have the same id attribute, so both listeners update one counter",
              "createCounter should be an arrow function",
            ],
            answer: 0,
            feedback: [
              "Correct: each call to createCounter needs its own let count inside the function.",
              "Each call to a function creates new variables. Closures from separate calls are independent.",
              "Duplicate ids are a problem, but they wouldn't make two closures share a number.",
              "The form of the function doesn't matter; where the variable is declared does.",
            ],
            explain: "Variables declared inside a function are created fresh on every call. A variable declared outside is shared by every closure.",
          },
          {
            type: "single",
            prompt: "What does `[\"10\", \"10\", \"10\"].map(parseInt)` return?",
            options: ["[10, NaN, 2]", "[10, 10, 10]", "[\"10\", \"10\", \"10\"]", "[10, NaN, NaN]"],
            answer: 0,
            feedback: [
              "Correct: map passes the index as parseInt's radix, giving bases 0, 1 and 2.",
              "That's what .map(Number) or .map((s) => parseInt(s, 10)) would return.",
              "map returns the callback's results, not the original strings.",
              "Base 2 is valid and \"10\" is a binary number, so the third result is 2.",
            ],
            explain: "map calls its callback with (item, index, array). parseInt treats the index as the number base: 0 means base 10 here, 1 is not a valid base, and \"10\" in base 2 is 2.",
          },
          {
            type: "fill",
            prompt: "A function that keeps access to variables from the scope where it was created, even after that scope's function has returned, is called a ____.",
            accept: ["closure", "a closure"],
            explain: "That combination of a function and the outer variables it keeps alive is a closure.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain why higher-order functions like keepWhere(items, test) make code easier to reuse.",
            modelAnswer:
              "The higher-order function handles the general mechanics, such as looping over the items and collecting results, once. The callback supplies only the specific decision, so a new filtering rule is a one-line function instead of a new loop. That reduces repeated code and the bugs that come with copying loops.",
            keyPoints: [
              "The general mechanism is written once",
              "The callback supplies the specific behaviour",
              "Less repeated code means fewer places for bugs",
            ],
          },
        ],
      },
    },
    {
      id: "working-with-data",
      title: "Working with data: objects, arrays and JSON",
      summary: "Copy and update objects without accidental mutation, transform arrays with built-in methods, and move data in and out of JSON safely.",
      lessons: [
        {
          id: "objects-destructuring-and-spread",
          title: "Objects, references, destructuring and spread",
          objectives: [
            "Explain why assigning an object doesn't copy it",
            "Create updated copies of objects and arrays with spread",
            "Recognise when a shallow copy still shares nested data",
            "Unpack values with destructuring, including defaults and renaming",
          ],
          body: `Most real programs pass around objects: a user, a cart, a quiz question. The rules for copying and changing them cause more confusing bugs than almost anything else in JavaScript, so it pays to learn them precisely.

## Reading and writing properties

You read a property with a dot when you know its name as you write the code (\`user.name\`), and with square brackets when the name is held in a variable or isn't a valid identifier (\`user[field]\`, \`scores["first round"]\`). When a variable already has the same name as the property you want, **shorthand properties** save repetition: \`const point = { x, y };\` means \`{ x: x, y: y }\`.

## Variables hold references to objects

A variable holding a number holds the number itself. A variable holding an object holds a **reference**: a pointer to the one object stored in memory. Assigning it to another variable copies the reference, not the object.

\`\`\`javascript
const original = { name: "Ada", tags: ["admin"] };
const alias = original;
alias.name = "Grace";
console.log(original.name); // "Grace": both names point to the same object
\`\`\`

:::warning Misconception: "= makes a copy"
For objects and arrays, \`=\` gives you a second name for the same thing. Changing it through either name changes it for both. The same is true when you pass an object to a function: the function receives a reference, so if it changes the object, the caller's object changes too.
:::

Changing an existing object in place is called **mutation**. Mutation isn't forbidden, but unexpected mutation is a common source of "action at a distance": a function far away changes data that another part of your program was relying on.

## Copying with spread

The **spread syntax** \`...\` copies the top-level contents of an object or array into a new one:

\`\`\`javascript
const copy = { ...original };
copy.name = "Linus";       // original.name is unchanged
const listCopy = [...original.tags];
\`\`\`

Spread also gives you the standard way to make an updated copy. Properties written later win, so you can override a few fields:

\`\`\`javascript
const user = { name: "Ada", plan: "free", tags: ["admin"] };
const upgraded = { ...user, plan: "pro" };
console.log(user.plan, upgraded.plan); // "free" "pro"
\`\`\`

## Shallow copies share nested data

Spread makes a **shallow copy**: only the top level is new. Nested objects and arrays are still shared references.

\`\`\`javascript
const shallow = { ...user };
shallow.tags.push("editor");
console.log(user.tags.join(", ")); // "admin, editor": the tags array is shared
\`\`\`

To change nested data without mutation, copy each level you change:

\`\`\`javascript
const withEditor = { ...user, tags: [...user.tags, "editor"] };
\`\`\`

For a complete deep copy of plain data, modern browsers and Node.js provide \`structuredClone(value)\`. Copying only the levels you change is usually clearer and cheaper.

## Destructuring

**Destructuring** unpacks values from objects and arrays into variables in one step:

\`\`\`javascript
const account = { name: "Ada", role: "admin", settings: { theme: "dark" } };

const { name, role: jobTitle, plan = "free" } = account;
// name is "Ada", jobTitle is "admin", plan is "free" (a default, since account.plan is undefined)

const { settings: { theme } } = account; // theme is "dark"

const [first, second, ...rest] = [10, 20, 30, 40];
// first is 10, second is 20, rest is [30, 40]
\`\`\`

Destructuring is most useful in function parameters, where it documents which properties the function needs:

\`\`\`javascript
function describe({ name, plan = "free" }) {
  return \`\${name} is on the \${plan} plan\`;
}
describe({ name: "Grace" }); // "Grace is on the free plan"
\`\`\`

Like default parameters, destructuring defaults apply only when the value is \`undefined\`. And you can't destructure \`undefined\` or \`null\` itself: \`describe()\` throws a \`TypeError\`. If calling without an argument should be allowed, give the parameter a default: \`function describe({ name, plan = "free" } = {})\`.

## Reading nested data safely

When part of a path may be missing, **optional chaining** \`?.\` stops and returns \`undefined\` instead of throwing:

\`\`\`javascript
const guest = { name: "Sam" };
console.log(guest.address?.city); // undefined, no error
console.log(guest.address.city);  // TypeError: Cannot read properties of undefined (reading 'city')
\`\`\`

Use \`?.\` for data that is genuinely optional. Don't sprinkle it everywhere, though: if a value should always be present, an early error tells you about the bug sooner.

## Why it matters for interfaces

In Module 4 you'll keep your app's data in one **state** object and redraw the page from it. Updating state by creating new objects, rather than mutating old ones, makes changes easy to spot and lets you compare "before" and "after". That habit starts here.`,
          keyTerms: [
            { term: "Reference", definition: "A pointer to an object in memory; variables holding objects hold references." },
            { term: "Spread syntax", definition: "The ... syntax that copies the contents of an array or object into a new one, or spreads an array into arguments." },
            { term: "Shallow copy", definition: "A copy whose top level is new, while nested objects and arrays are still shared." },
            { term: "Destructuring", definition: "Syntax that unpacks properties or array items into separate variables." },
            { term: "Optional chaining (?.)", definition: "Reads a property only if the value before it is not null or undefined; otherwise gives undefined." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Update a profile without mutating it",
            prompt: `A profile looks like \`{ name: "Ada", plan: "free", tags: ["admin"] }\`. Rewrite the three functions so that **none of them changes the object or array it receives**:

- \`updateProfile(profile, changes)\` returns a new profile with \`changes\` applied
- \`addTag(profile, tag)\` returns a new profile with \`tag\` added to the end of \`tags\`, unless it is already there
- \`summarize(profile)\` returns \`"Ada (pro)"\`, using \`"free"\` when \`plan\` is missing. Use destructuring with a default.`,
            starter: `function updateProfile(profile, changes) {
  Object.assign(profile, changes);
  return profile;
}

function addTag(profile, tag) {
  profile.tags.push(tag);
  return profile;
}

function summarize(profile) {
  return profile.name + " (" + profile.plan + ")";
}
`,
            solution: `function updateProfile(profile, changes) {
  return { ...profile, ...changes };
}

function addTag(profile, tag) {
  if (profile.tags.includes(tag)) {
    return { ...profile };
  }
  return { ...profile, tags: [...profile.tags, tag] };
}

function summarize({ name, plan = "free" }) {
  return \`\${name} (\${plan})\`;
}
`,
            tests: [
              { name: "updateProfile applies changes", check: "(() => { const u = updateProfile({ name: 'Ada', plan: 'free', tags: [] }, { plan: 'pro' }); return u.plan === 'pro' && u.name === 'Ada'; })()" },
              { name: "updateProfile leaves the original unchanged", check: "(() => { const p = { name: 'Ada', plan: 'free', tags: [] }; const u = updateProfile(p, { plan: 'pro' }); return p.plan === 'free' && u !== p; })()" },
              { name: "addTag adds the tag", check: "JSON.stringify(addTag({ name: 'Ada', tags: ['a'] }, 'b').tags) === '[\"a\",\"b\"]'" },
              { name: "addTag leaves the original tags array unchanged", check: "(() => { const p = { name: 'Ada', tags: ['a'] }; addTag(p, 'b'); return p.tags.length === 1; })()" },
              { name: "addTag skips duplicates", check: "addTag({ name: 'Ada', tags: ['a'] }, 'a').tags.length === 1" },
              { name: "summarize uses the plan", check: "summarize({ name: 'Ada', plan: 'pro' }) === 'Ada (pro)'" },
              { name: "summarize defaults to free", check: "summarize({ name: 'Grace' }) === 'Grace (free)'" },
            ],
            hints: [
              "{ ...profile, ...changes } copies profile and then overrides with changes.",
              "For addTag, create a new tags array: [...profile.tags, tag].",
              "In summarize, destructure the parameter: function summarize({ name, plan = \"free\" }).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "`const a = { score: 1 }; const b = a; b.score = 5;` What is `a.score`?",
              options: ["5", "1", "undefined", "It throws, because a is const"],
              answer: 0,
              feedback: [
                "Correct: a and b refer to the same object.",
                "That would only be true if b were a copy, such as { ...a }.",
                "The property exists on the shared object.",
                "const stops reassigning a, not changing the object's properties.",
              ],
              explain: "Assigning an object copies the reference, so both variables see the same object.",
            },
            {
              type: "scenario",
              scenario: "You make `const draft = { ...quiz };` and then run `draft.questions.push(newQuestion);`. Later you notice the original `quiz.questions` also contains the new question.",
              prompt: "Why, and what is the fix?",
              options: [
                "Spread is shallow, so questions is shared; also copy the questions array",
                "Spread doesn't copy anything; use Object.assign({}, quiz) to get a real copy",
                "push changes every array made from the same source; use concat on the original",
                "quiz must be declared with let for the copy to work",
              ],
              answer: 0,
              feedback: [
                "Correct: copy each level you change, for example { ...quiz, questions: [...quiz.questions, newQuestion] }.",
                "Spread does copy the top level. Object.assign({}, quiz) is also shallow, so it would behave the same.",
                "push only changes the one array it is called on; here both objects point to that one array.",
                "let vs const affects reassignment, not how copies work.",
              ],
              explain: "A shallow copy creates a new outer object, but nested arrays are still shared references.",
            },
          ],
          takeaways: [
            "Variables hold references to objects; = and function arguments share the same object.",
            "Spread creates updated copies: { ...obj, field: value } and [...arr, item].",
            "Spread is shallow: copy each nested level you intend to change.",
            "Destructuring unpacks values and supports defaults and renaming; ?. reads optional nested data safely.",
          ],
          resources: [
            { title: "Destructuring assignment (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment", note: "Objects, arrays, defaults and renaming" },
            { title: "Spread syntax (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax", note: "Copying and combining arrays and objects" },
          ],
        },
        {
          id: "array-methods",
          title: "Array methods: map, filter, reduce and friends",
          objectives: [
            "Choose between map, filter, reduce, find, some and every",
            "Give reduce a correct initial value",
            "Sort numbers and objects correctly without mutating the original array",
          ],
          body: `Arrays come with built-in higher-order methods that replace most hand-written loops. Each one answers a specific question, so choosing the right one makes code shorter and its intention obvious. All examples use this data:

\`\`\`javascript
const orders = [
  { id: 1, customer: "Ada", total: 120, paid: true },
  { id: 2, customer: "Grace", total: 45, paid: false },
  { id: 3, customer: "Linus", total: 300, paid: true },
];
\`\`\`

## The core methods

| Question | Method | Returns |
|---|---|---|
| Transform every item | \`map\` | A new array of the same length |
| Keep some items | \`filter\` | A new array, possibly shorter or empty |
| Combine everything into one value | \`reduce\` | Any single value |
| Get the first match | \`find\` | The item, or \`undefined\` |
| Is there at least one match? | \`some\` | \`true\` or \`false\` |
| Does every item match? | \`every\` | \`true\` or \`false\` |

\`\`\`javascript
const totals = orders.map((o) => o.total);              // [120, 45, 300]
const unpaid = orders.filter((o) => !o.paid);           // [the order with id 2]
const firstBig = orders.find((o) => o.total > 100);     // the order with id 1
const anyUnpaid = orders.some((o) => !o.paid);          // true
const allPositive = orders.every((o) => o.total > 0);   // true
\`\`\`

These methods chain, because \`map\` and \`filter\` return arrays:

\`\`\`javascript
const paidRevenue = orders
  .filter((o) => o.paid)
  .reduce((sum, o) => sum + o.total, 0); // 420
\`\`\`

Read a chain from top to bottom as a sentence: "take the orders, keep the paid ones, add up their totals".

## reduce needs a starting value

\`reduce\` calls your callback with an **accumulator** (the result so far) and the current item, and the callback returns the new accumulator. The second argument to \`reduce\` is the starting value. If you leave it out, the first *item* becomes the starting value, which causes two bugs. With objects, the sum starts from an object and the \`+\` turns everything into a string such as \`"[object Object]45300"\`. With an empty array, \`reduce\` throws \`TypeError: Reduce of empty array with no initial value\`. Always pass the initial value, such as \`0\` for sums or \`{}\` for grouping. With \`{}\`, the accumulator can be a tally that counts items by a key:

\`\`\`javascript
const topics = ["arrays", "dom", "arrays"];
const counts = topics.reduce((tally, topic) => {
  tally[topic] = (tally[topic] ?? 0) + 1;
  return tally;
}, {});
// { arrays: 2, dom: 1 }
\`\`\`

## map is not forEach

\`map\` builds a new array from the values your callback returns. If you only want to *do* something for each item (log it, add it to the page), use \`forEach\`, which returns nothing. Using \`map\` for side effects creates a throwaway array and misleads readers, who expect a transformation.

## Sorting: two traps

:::warning Misconception: "sort() sorts numbers"
Without a comparison function, \`sort\` converts the items to strings and compares them character by character, like words in a dictionary. "100" comes before "9" because "1" comes before "9".
:::

\`\`\`javascript
[10, 9, 1, 100].sort();                // [1, 10, 100, 9]
[10, 9, 1, 100].sort((a, b) => a - b); // [1, 9, 10, 100]
\`\`\`

A **comparator** receives two items and returns a negative number if \`a\` should come first, a positive number if \`b\` should come first, and 0 if their order doesn't matter. \`a - b\` sorts ascending; \`b - a\` sorts descending. For objects, compare a property: \`(a, b) => b.total - a.total\`. For text, use \`a.localeCompare(b)\`, which handles accents and case sensibly.

The second trap: \`sort\` **mutates** the array in place, and also returns that same array. Sorting a list you were given silently reorders it for everyone else who holds a reference. Copy first:

\`\`\`javascript
const biggestFirst = [...orders].sort((a, b) => b.total - a.total);
\`\`\`

Up-to-date browsers and Node.js also offer \`toSorted()\`, which returns a sorted copy and leaves the original alone.

## Mutating and non-mutating methods

Knowing which methods change the original array prevents the shared-reference bugs from the previous lesson:

- **Mutate the array:** \`push\`, \`pop\`, \`shift\`, \`unshift\`, \`splice\`, \`sort\`, \`reverse\`
- **Return something new:** \`map\`, \`filter\`, \`reduce\`, \`slice\`, \`concat\`, \`find\`, \`some\`, \`every\`, \`includes\`

When in doubt, check the method's MDN page, which states whether it changes the array.`,
          keyTerms: [
            { term: "Accumulator", definition: "The running result that reduce passes from one callback call to the next." },
            { term: "Comparator", definition: "A function (a, b) that tells sort which of two items should come first." },
            { term: "In place", definition: "Changing the existing array or object instead of returning a new one." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "An orders report",
            prompt: `Each function has a bug. Fix them:

- \`paidRevenue(orders)\` returns the sum of \`total\` for paid orders, and \`0\` for an empty list
- \`sortedTotals(orders)\` returns the totals in ascending **numeric** order
- \`topCustomers(orders, n)\` returns the names of the \`n\` customers with the highest totals, biggest first, **without reordering the array it was given**

\`makeOrders()\` returns fresh sample data each time you call it.`,
            starter: `function makeOrders() {
  return [
    { id: 1, customer: "Ada", total: 120, paid: true },
    { id: 2, customer: "Grace", total: 45, paid: false },
    { id: 3, customer: "Linus", total: 300, paid: true },
    { id: 4, customer: "Margaret", total: 9, paid: true },
  ];
}

function paidRevenue(orders) {
  return orders.filter((o) => o.paid).reduce((sum, o) => sum + o.total);
}

function sortedTotals(orders) {
  return orders.map((o) => o.total).sort();
}

function topCustomers(orders, n) {
  const sorted = orders.sort((a, b) => b.total - a.total);
  return sorted.slice(0, n).map((o) => o.customer);
}

console.log(paidRevenue(makeOrders()));
`,
            solution: `function makeOrders() {
  return [
    { id: 1, customer: "Ada", total: 120, paid: true },
    { id: 2, customer: "Grace", total: 45, paid: false },
    { id: 3, customer: "Linus", total: 300, paid: true },
    { id: 4, customer: "Margaret", total: 9, paid: true },
  ];
}

function paidRevenue(orders) {
  return orders.filter((o) => o.paid).reduce((sum, o) => sum + o.total, 0);
}

function sortedTotals(orders) {
  return orders.map((o) => o.total).sort((a, b) => a - b);
}

function topCustomers(orders, n) {
  const sorted = [...orders].sort((a, b) => b.total - a.total);
  return sorted.slice(0, n).map((o) => o.customer);
}

console.log(paidRevenue(makeOrders()));
`,
            tests: [
              { name: "paidRevenue adds paid totals", check: "paidRevenue(makeOrders()) === 429" },
              { name: "paidRevenue of an empty list is 0", check: "paidRevenue([]) === 0" },
              { name: "sortedTotals sorts numerically", check: "sortedTotals(makeOrders()).join(',') === '9,45,120,300'" },
              { name: "topCustomers returns the biggest spenders first", check: "topCustomers(makeOrders(), 2).join(',') === 'Linus,Ada'" },
              { name: "topCustomers doesn't reorder its input", check: "(() => { const list = makeOrders(); topCustomers(list, 2); return list.map((o) => o.id).join(',') === '1,2,3,4'; })()" },
            ],
            hints: [
              "Give reduce a starting value as its second argument: 0.",
              "sort() without a comparator compares text. Use (a, b) => a - b for ascending numbers.",
              "Copy the array before sorting: [...orders].sort(...).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What does `[5, 25, 100].sort()` return?",
              options: ["[100, 25, 5]", "[5, 25, 100]", "[100, 5, 25]", "[25, 5, 100]"],
              answer: 0,
              feedback: [
                "Correct: as text, \"100\" < \"25\" < \"5\", because the first characters are compared: \"1\" < \"2\" < \"5\".",
                "That would need a numeric comparator: sort((a, b) => a - b).",
                "Compare the first characters: \"1\", \"5\" and \"2\". \"2\" comes before \"5\".",
                "As text, \"100\" starts with \"1\", so it comes first.",
              ],
              explain: "Default sort compares string forms character by character, so numbers are ordered like words.",
            },
            {
              type: "single",
              prompt: "You need the first order with `total > 1000`, or `undefined` if there is none. Which method fits best?",
              options: ["find", "filter", "some", "map"],
              answer: 0,
              feedback: [
                "Correct: find returns the first matching item or undefined, and stops searching once it finds one.",
                "filter returns an array of all matches, so you'd still need [0], and it checks every item.",
                "some only tells you whether a match exists, not which item it is.",
                "map transforms every item; it doesn't search.",
              ],
              explain: "find answers \"which is the first item that matches?\" directly.",
            },
          ],
          takeaways: [
            "map transforms, filter selects, reduce combines, find gets the first match, some and every answer yes/no questions.",
            "Always give reduce an initial value.",
            "Default sort compares text; pass a comparator such as (a, b) => a - b for numbers.",
            "sort mutates in place: copy with [...arr] first, or use toSorted().",
          ],
          resources: [
            { title: "Array.prototype.sort() (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort", note: "Comparators and default ordering" },
            { title: "Array.prototype.reduce() (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce", note: "The accumulator and initial value" },
          ],
        },
        {
          id: "json",
          title: "JSON: data as text",
          objectives: [
            "Write valid JSON and explain how it differs from JavaScript object syntax",
            "Convert values with JSON.stringify and JSON.parse",
            "Predict what is lost in a JSON round trip",
            "Parse untrusted JSON without crashing",
          ],
          body: `Whenever data leaves your program, it has to become text: saved in the browser, sent to a server, or written to a file. **JSON** (JavaScript Object Notation) is the most common text format for that job. It is based on JavaScript's object syntax, but it is a separate, stricter format, and that difference trips people up.

## What valid JSON looks like

\`\`\`json
{
  "title": "Capitals quiz",
  "timeLimit": null,
  "questions": [
    { "prompt": "Capital of Japan?", "answer": "Tokyo", "points": 2 },
    { "prompt": "Capital of Kenya?", "answer": "Nairobi", "points": 1 }
  ]
}
\`\`\`

The rules are short:

- Values can only be objects, arrays, strings, numbers, \`true\`, \`false\` and \`null\`.
- Keys and strings must use **double quotes**.
- No trailing commas, no comments, and no \`undefined\`, functions or \`NaN\`.

So \`{ name: 'Ada', }\` is a valid JavaScript object literal but invalid JSON, because the key is unquoted, the string uses single quotes and there is a trailing comma.

:::warning Misconception: "JSON is a JavaScript object"
JSON is always a **string**. \`JSON.stringify\` turns a value into JSON text, and \`JSON.parse\` turns JSON text back into a value. If you see \`[object Object]\` in a saved file or a server request, an object was converted to text without \`JSON.stringify\`.
:::

## Converting in both directions

\`\`\`javascript
const progress = { quizId: "capitals", score: 7, answered: [1, 2, 4] };

const text = JSON.stringify(progress);
// '{"quizId":"capitals","score":7,"answered":[1,2,4]}'

const back = JSON.parse(text);
console.log(back.score); // 7
\`\`\`

\`JSON.stringify(value, null, 2)\` adds line breaks and two-space indentation, which makes JSON much easier to read when debugging. The \`null\` is an optional filter argument you can ignore for now.

You will meet JSON constantly. Web APIs send and receive it, and in Module 5 you'll read it from network responses with \`response.json()\`, which parses the response body for you. Browser storage keeps only strings, so objects must be stringified before saving. Many project configuration files, such as a Node.js project's \`package.json\`, are JSON too, which is why a stray comment or trailing comma in one of them stops tools from reading it.

## What doesn't survive the round trip

JSON can only represent its few value types, so some JavaScript values change or vanish:

\`\`\`javascript
const data = { when: new Date(0), note: undefined, fn() {}, list: [undefined, NaN] };
console.log(JSON.stringify(data));
// {"when":"1970-01-01T00:00:00.000Z","list":[null,null]}
\`\`\`

- Properties holding \`undefined\` or functions are dropped from objects.
- Inside arrays, \`undefined\` and \`NaN\` become \`null\`, so array positions stay the same.
- Dates become ISO date strings, and \`JSON.parse\` gives you back a **string**, not a \`Date\`. Convert it yourself with \`new Date(text)\`.

This is also why \`JSON.parse(JSON.stringify(obj))\` is a risky way to deep-copy data: anything beyond plain JSON values is lost. Prefer \`structuredClone\` when you need a deep copy.

## Parsing text you don't control

\`JSON.parse\` throws a \`SyntaxError\` when the text isn't valid JSON, and that happens more often than you'd think: a server returns an HTML error page, saved data is from an older version of your app, or a user edited browser storage. An empty string fails too: \`JSON.parse("")\` throws "Unexpected end of JSON input".

Even valid JSON may not have the shape you expect. \`"null"\`, \`"42"\` and \`"[1, 2]"\` all parse successfully. So parsing untrusted text takes two steps: catch parse errors, then check the shape.

\`\`\`javascript
function readProgress(text) {
  try {
    const value = JSON.parse(text);
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value;
    }
  } catch {
    // invalid JSON: fall through to the default
  }
  return { score: 0, answered: [] };
}
\`\`\`

You'll use exactly this pattern to load saved progress in the capstone, because \`localStorage\` only stores strings and returns \`null\` for keys that were never saved.`,
          keyTerms: [
            { term: "JSON", definition: "A text format for data with objects, arrays, strings, numbers, booleans and null." },
            { term: "Serialise", definition: "Convert a value into text (JSON.stringify) so it can be stored or sent." },
            { term: "Parse", definition: "Read text and build a value from it (JSON.parse)." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Load settings safely",
            prompt: `Saved settings arrive as JSON text, which may be missing (\`null\`), corrupted, or the wrong shape. Write \`loadSettings(text)\` so that it:

- returns \`DEFAULTS\` merged with the saved values when \`text\` is a JSON **object**
- keeps saved values such as \`false\` and \`0\` (don't use \`||\`)
- returns a copy of \`DEFAULTS\` when \`text\` is \`null\`, invalid JSON, or valid JSON that isn't a plain object (such as \`"[1, 2]"\` or \`"42"\`)
- returns a new object every time, so callers can't change \`DEFAULTS\` by accident`,
            starter: `const DEFAULTS = { theme: "light", fontSize: 16, sound: true };

function loadSettings(text) {
  return { ...DEFAULTS, ...JSON.parse(text) };
}
`,
            solution: `const DEFAULTS = { theme: "light", fontSize: 16, sound: true };

function loadSettings(text) {
  try {
    const saved = JSON.parse(text);
    if (saved && typeof saved === "object" && !Array.isArray(saved)) {
      return { ...DEFAULTS, ...saved };
    }
  } catch {
    // invalid JSON: use the defaults
  }
  return { ...DEFAULTS };
}
`,
            tests: [
              { name: "merges saved values over the defaults", check: "(() => { const s = loadSettings('{\"theme\":\"dark\"}'); return s.theme === 'dark' && s.fontSize === 16 && s.sound === true; })()" },
              { name: "keeps false and 0", check: "(() => { const s = loadSettings('{\"sound\":false,\"fontSize\":0}'); return s.sound === false && s.fontSize === 0; })()" },
              { name: "null gives the defaults", check: "JSON.stringify(loadSettings(null)) === JSON.stringify(DEFAULTS)" },
              { name: "invalid JSON gives the defaults", check: "JSON.stringify(loadSettings('{theme: dark')) === JSON.stringify(DEFAULTS)" },
              { name: "an array gives the defaults", check: "JSON.stringify(loadSettings('[1, 2]')) === JSON.stringify(DEFAULTS)" },
              { name: "returns a new object each time", check: "(() => { const a = loadSettings(null); a.theme = 'changed'; return DEFAULTS.theme === 'light' && loadSettings(null) !== loadSettings(null); })()" },
            ],
            hints: [
              "Wrap JSON.parse in try/catch so invalid text doesn't crash the function.",
              "Check the parsed value: saved && typeof saved === \"object\" && !Array.isArray(saved).",
              "Return { ...DEFAULTS } rather than DEFAULTS itself.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which of these is valid JSON?",
              options: [
                "{\"name\": \"Ada\", \"admin\": true}",
                "{name: \"Ada\", admin: true}",
                "{'name': 'Ada', 'admin': true}",
                "{\"name\": \"Ada\", \"admin\": true,}",
              ],
              answer: 0,
              feedback: [
                "Correct: double-quoted keys and strings, and no trailing comma.",
                "Keys must be in double quotes in JSON.",
                "JSON doesn't allow single quotes.",
                "Trailing commas aren't allowed in JSON.",
              ],
              explain: "JSON requires double-quoted keys and strings and forbids trailing commas and comments.",
            },
            {
              type: "single",
              prompt: "What does `JSON.parse(JSON.stringify({ created: new Date(0) })).created` give you?",
              options: [
                "The string \"1970-01-01T00:00:00.000Z\"",
                "A Date object for 1 January 1970",
                "undefined, because JSON.stringify drops Date values",
                "The number 0",
              ],
              answer: 0,
              feedback: [
                "Correct: dates become ISO strings, and parse doesn't turn them back into Dates.",
                "JSON has no date type, so parse can only give you the string.",
                "Dates aren't dropped; they're converted to strings. undefined and functions are what get dropped.",
                "stringify uses the date's ISO text, not its timestamp number.",
              ],
              explain: "JSON has no date type. Dates are written as ISO strings and come back as strings.",
            },
          ],
          takeaways: [
            "JSON is text: stringify to save or send, parse to read.",
            "JSON needs double quotes and allows no trailing commas, comments, undefined or functions.",
            "undefined and functions are dropped, and dates come back as strings.",
            "Wrap JSON.parse of untrusted text in try/catch and check the shape of the result.",
          ],
          resources: [
            { title: "JSON (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON", note: "JSON.parse, JSON.stringify and the format's rules" },
            { title: "JSON methods, toJSON (javascript.info)", url: "https://javascript.info/json", note: "Worked examples of stringify and parse" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What does `[3, 20, 100].sort()` return?",
            options: ["[100, 20, 3]", "[3, 20, 100]", "[100, 3, 20]", "[20, 3, 100]"],
            answer: 0,
            feedback: [
              "Correct: compared as text, \"100\" < \"20\" < \"3\".",
              "Numeric order needs a comparator: sort((a, b) => a - b).",
              "As text, \"20\" comes before \"3\" because \"2\" < \"3\".",
              "\"100\" starts with \"1\", which sorts before \"2\".",
            ],
            explain: "Without a comparator, sort compares string forms, so numbers are ordered by their first characters.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "Adding an item to the copy also changes the original cart. Click the line that modifies an array the original cart still uses.",
            code: `function addItem(cart, item) {
  const updated = { ...cart };
  updated.items.push(item);
  return updated;
}`,
            answerLine: 3,
            fix: "  updated.items = [...cart.items, item];",
            explain: "The spread on line 2 only copies the top level, which is fine on its own: nothing has changed yet. Line 3 is where the shared array changes, because updated.items is still the same array as cart.items. Building a new array on that line leaves the original untouched.",
          },
          {
            type: "multi",
            prompt: "Which of these methods change the original array? Select all that apply.",
            options: ["sort", "push", "splice", "map", "filter", "slice"],
            answers: [0, 1, 2],
            feedback: [
              "Yes: sort reorders in place.",
              "Yes: push adds to the existing array.",
              "Yes: splice removes or inserts items in place.",
              "No: map returns a new array.",
              "No: filter returns a new array.",
              "No: slice returns a new array (unlike splice).",
            ],
            explain: "sort, push and splice mutate. map, filter and slice return new arrays and leave the original alone.",
          },
          {
            type: "fill",
            prompt: "To turn the JSON text in `saved` back into an object, you call JSON.____(saved).",
            accept: ["parse", "JSON.parse", "parse()", "JSON.parse()"],
            caseSensitive: true,
            explain: "JSON.parse reads JSON text and returns the value it describes. JSON.stringify goes the other way.",
          },
          {
            type: "scenario",
            scenario: "Your app runs `const prefs = JSON.parse(localStorage.getItem(\"prefs\"));` on start-up. After an update changed how prefs are saved, some users get a blank page and the console shows `SyntaxError: Unexpected token`.",
            prompt: "What is the best fix?",
            options: [
              "Wrap the parse in try/catch, check its shape, and fall back to defaults",
              "Ask affected users to clear their browser data so the old format is removed",
              "Replace JSON.parse with eval, which accepts more formats than strict JSON",
              "Remove the line, since preferences are optional",
            ],
            answer: 0,
            feedback: [
              "Correct: stored text is outside your control, so parse it defensively and recover with default preferences.",
              "That puts the burden on users and doesn't stop it happening again.",
              "eval runs arbitrary code from storage, which is a serious security risk.",
              "That throws away a working feature instead of handling bad data.",
            ],
            explain: "JSON.parse throws on invalid text. Catch the error, validate the result, and fall back to defaults so the app still starts.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Fill the blank so `plan` is \"free\" when `user.plan` is missing.",
            code: "const { name, plan ____ \"free\" } = user;",
            accept: ["="],
            explain: "Destructuring defaults use =, and apply when the property is undefined.",
          },
          {
            type: "single",
            prompt: "What does `JSON.stringify({ a: undefined, b: 1 })` return?",
            options: ["'{\"b\":1}'", "'{\"a\":undefined,\"b\":1}'", "'{\"a\":null,\"b\":1}'", "It throws a TypeError"],
            answer: 0,
            feedback: [
              "Correct: properties with undefined values are left out.",
              "undefined isn't a JSON value, so it can't appear in the output.",
              "undefined becomes null only inside arrays, not as an object property.",
              "stringify handles undefined quietly by omitting the property.",
            ],
            explain: "Object properties whose value is undefined (or a function) are omitted from JSON. In arrays they become null.",
          },
        ],
      },
    },
    {
      id: "dom-and-events",
      title: "The DOM and events",
      summary: "Find and change page elements safely, respond to clicks, keys and form submissions, and structure interactive pages around a single state object.",
      lessons: [
        {
          id: "the-dom",
          title: "The DOM: selecting, creating and updating elements",
          objectives: [
            "Explain what the DOM is and how it relates to HTML",
            "Select elements with querySelector and querySelectorAll",
            "Choose textContent over innerHTML for untrusted text, and explain the XSS risk",
            "Create elements and change their classes and attributes",
          ],
          body: `When a browser loads a page, it reads the HTML and builds a tree of objects in memory called the **DOM** (Document Object Model). Each element becomes an object with properties and methods. JavaScript changes the page by changing those objects, and the browser redraws the screen to match.

The DOM is not the HTML file. "View source" shows the text the server sent, while the Elements panel in developer tools shows the live DOM, including everything your scripts have added or changed since.

## Selecting elements

\`document\` is the root of the tree. The most flexible way to find elements is with CSS selectors:

\`\`\`javascript
const title = document.querySelector("#title");          // first match, or null
const firstTask = document.querySelector(".task");       // first element with class "task"
const allTasks = document.querySelectorAll(".task");     // every match, as a NodeList
const saveButton = document.getElementById("save");      // by id, without the #
\`\`\`

\`querySelector\` returns \`null\` when nothing matches, so a typo in a selector shows up later as "Cannot read properties of null". \`querySelectorAll\` returns a **NodeList**: it has \`forEach\` and a \`length\`, but not \`map\` or \`filter\`. Convert it with \`[...allTasks]\` or \`Array.from(allTasks)\` when you need array methods. It is also a snapshot: elements added afterwards aren't in it.

You can search inside any element, not just the document: \`list.querySelector("li")\` looks only within \`list\`.

## Changing text: textContent vs innerHTML

Both properties set an element's contents, but they treat the string completely differently. \`textContent\` treats it as plain text. \`innerHTML\` parses it as HTML and builds new elements from it.

That difference is a security issue. **Cross-site scripting (XSS)** is an attack where text from one person is treated as code in someone else's browser. Imagine a comment box:

\`\`\`javascript
const comment = '<img src="x" onerror="alert(document.cookie)">';

output.innerHTML = comment;   // the browser creates an <img>; the image fails to load, and onerror runs the attacker's code
output.textContent = comment; // the characters appear on the page as text; nothing runs
\`\`\`

:::warning Misconception: "innerHTML is safe because inserted script tags don't run"
It's true that a \`<script>\` element inserted with \`innerHTML\` doesn't execute. But event-handler attributes such as \`onerror\` and \`onload\` do, so an attacker doesn't need a script tag. Treat every \`innerHTML\` assignment that includes text from users, URLs or servers as a vulnerability.
:::

The rule: use \`textContent\` for text. Use \`innerHTML\` only with fixed markup you wrote yourself, never with outside data mixed in. (\`innerText\` also sets text safely, but it is affected by CSS and is slower; \`textContent\` is the usual choice.)

## Creating elements

To build structure safely, create elements and fill them with text:

\`\`\`javascript
function renderTask(task) {
  const li = document.createElement("li");
  li.textContent = task.title;             // safe, whatever the title contains
  li.classList.add("task");
  if (task.done) li.classList.add("is-done");
  li.dataset.id = task.id;                 // becomes the attribute data-id="7"
  return li;
}

const list = document.querySelector("#tasks");
list.append(renderTask({ id: 7, title: "Buy milk", done: false }));
\`\`\`

\`append\` adds nodes at the end of an element, and it also accepts plain strings, which it inserts as text. \`element.remove()\` deletes an element, and \`list.replaceChildren()\` with no arguments empties a list, which is handy before redrawing it.

## Classes and attributes

Change appearance by adding and removing classes, and let CSS do the styling. \`classList\` has \`add\`, \`remove\`, \`contains\` and \`toggle\`. \`toggle("is-done", task.done)\` adds the class when the second argument is true and removes it when it is false.

For other attributes, use \`setAttribute(name, value)\` and \`getAttribute(name)\`. Custom data belongs in \`data-*\` attributes, which you read and write through \`element.dataset\`: \`data-id\` becomes \`dataset.id\`, and the value is always a string.

Properties and attributes can differ. For an \`<input>\`, \`getAttribute("value")\` gives the value written in the HTML, while the \`value\` property gives what the user has typed now. When reading form fields, use the property.`,
          keyTerms: [
            { term: "DOM", definition: "The live tree of objects the browser builds from HTML, which scripts can read and change." },
            { term: "NodeList", definition: "The list returned by querySelectorAll; it has forEach but not other array methods." },
            { term: "textContent", definition: "An element property that gets or sets its text, treating strings as plain text." },
            { term: "XSS", definition: "Cross-site scripting: untrusted text interpreted as HTML or script in another user's page." },
            { term: "dataset", definition: "An element's data-* attributes, available as string properties." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Render a comment safely",
            prompt: `Exercises run without a browser, so \`makeFakeElement()\` gives you a small stand-in with \`textContent\`, \`innerHTML\`, \`dataset\` and a \`classList\` that has \`add\`, \`remove\`, \`toggle\` and \`contains\`.

Rewrite \`renderComment(element, comment)\` for a comment like \`{ id: 4, author: "Ada", text: "Nice!", flagged: false }\` so that it:

- sets the element's **text** to \`"Ada: Nice!"\` and never uses \`innerHTML\`
- stores the id in \`dataset.id\` (as a string)
- adds the class \`comment\`
- adds the class \`is-flagged\` when \`flagged\` is true and removes it when false, because the same element may be re-rendered`,
            starter: `function makeFakeElement() {
  const classes = new Set();
  return {
    textContent: "",
    innerHTML: "",
    dataset: {},
    classList: {
      add: (...names) => names.forEach((n) => classes.add(n)),
      remove: (...names) => names.forEach((n) => classes.delete(n)),
      toggle: (name, force) => (force ?? !classes.has(name)) ? (classes.add(name), true) : (classes.delete(name), false),
      contains: (name) => classes.has(name),
    },
  };
}

function renderComment(element, comment) {
  element.innerHTML = \`<b>\${comment.author}</b>: \${comment.text}\`;
}
`,
            solution: `function makeFakeElement() {
  const classes = new Set();
  return {
    textContent: "",
    innerHTML: "",
    dataset: {},
    classList: {
      add: (...names) => names.forEach((n) => classes.add(n)),
      remove: (...names) => names.forEach((n) => classes.delete(n)),
      toggle: (name, force) => (force ?? !classes.has(name)) ? (classes.add(name), true) : (classes.delete(name), false),
      contains: (name) => classes.has(name),
    },
  };
}

function renderComment(element, comment) {
  element.textContent = \`\${comment.author}: \${comment.text}\`;
  element.dataset.id = String(comment.id);
  element.classList.add("comment");
  element.classList.toggle("is-flagged", comment.flagged);
}
`,
            tests: [
              { name: "sets the text", check: "(() => { const el = makeFakeElement(); renderComment(el, { id: 4, author: 'Ada', text: 'Nice!', flagged: false }); return el.textContent === 'Ada: Nice!'; })()" },
              { name: "never uses innerHTML, even for dangerous text", check: "(() => { const el = makeFakeElement(); const evil = '<img src=x onerror=alert(1)>'; renderComment(el, { id: 5, author: 'Eve', text: evil, flagged: false }); return el.innerHTML === '' && el.textContent === 'Eve: ' + evil; })()" },
              { name: "stores the id as a string", check: "(() => { const el = makeFakeElement(); renderComment(el, { id: 4, author: 'Ada', text: 'Hi', flagged: false }); return el.dataset.id === '4'; })()" },
              { name: "adds the comment class", check: "(() => { const el = makeFakeElement(); renderComment(el, { id: 4, author: 'Ada', text: 'Hi', flagged: false }); return el.classList.contains('comment'); })()" },
              { name: "adds and removes is-flagged", check: "(() => { const el = makeFakeElement(); renderComment(el, { id: 4, author: 'Ada', text: 'Hi', flagged: true }); const on = el.classList.contains('is-flagged'); renderComment(el, { id: 4, author: 'Ada', text: 'Hi', flagged: false }); return on && !el.classList.contains('is-flagged'); })()" },
            ],
            hints: [
              "Assign a template literal to element.textContent instead of element.innerHTML.",
              "element.dataset.id = String(comment.id);",
              "classList.toggle(\"is-flagged\", comment.flagged) adds or removes the class in one call.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A profile page shows a greeting with `greeting.innerHTML = \"Welcome back, \" + user.displayName;`. Users choose their own display names.",
              prompt: "What is the problem, and what is the fix?",
              options: [
                "Names with HTML, like an <img> with onerror, would run code; use textContent",
                "There's no problem, because script tags inserted with innerHTML don't run at all",
                "innerHTML is slow; use innerText for speed",
                "Names could contain HTML; limit them to 30 characters with .slice(0, 30) first",
              ],
              answer: 0,
              feedback: [
                "Correct: user-controlled text must never be parsed as HTML. textContent always treats it as text.",
                "Event-handler attributes like onerror do run, so no script tag is needed for an attack.",
                "Speed isn't the issue, and innerText is actually slower than textContent.",
                "A length limit doesn't stop injection: <img src=x onerror=alert(1)> is only 28 characters. Use textContent so the name is never parsed as HTML.",
              ],
              explain: "innerHTML parses its string as HTML, so user-controlled text can inject elements with event handlers. textContent always treats the string as text.",
            },
            {
              type: "single",
              prompt: "`document.querySelectorAll(\".task\").map((li) => li.textContent)` throws `TypeError: ... .map is not a function`. Why?",
              options: [
                "querySelectorAll returns a NodeList, which has forEach but no map",
                "No elements matched, so querySelectorAll returned null instead of a list",
                "map can't be used with arrow functions",
                "textContent is not available on li elements",
              ],
              answer: 0,
              feedback: [
                "Correct: spread it into an array first: [...document.querySelectorAll(\".task\")].map(...).",
                "querySelectorAll never returns null; with no matches it returns an empty NodeList.",
                "map works with any function, including arrows, on real arrays.",
                "Every element has textContent.",
              ],
              explain: "A NodeList is array-like but not an array. Convert it with [...list] or Array.from(list) to use map and filter.",
            },
          ],
          takeaways: [
            "The DOM is the live tree of objects built from HTML; scripts change the page by changing it.",
            "querySelector returns the first match or null; querySelectorAll returns a static NodeList.",
            "Use textContent for any text that came from outside your code; innerHTML with outside data enables XSS.",
            "Build elements with createElement, style them with classList, and store data in dataset.",
          ],
          resources: [
            { title: "Node.textContent (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent", note: "Includes the differences from innerHTML and innerText" },
            { title: "Element.innerHTML (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML", note: "See its security considerations section" },
            { title: "Cross-site scripting (MDN Glossary)", url: "https://developer.mozilla.org/en-US/docs/Glossary/Cross-site_scripting", note: "What XSS is and how it happens" },
          ],
        },
        {
          id: "events-and-forms",
          title: "Events, the event object and forms",
          objectives: [
            "Attach listeners with addEventListener and read the event object",
            "Handle form submission with the submit event and preventDefault",
            "Read form values with FormData and give feedback accessibly",
          ],
          body: `A web page spends most of its life waiting. Things happen (a click, a key press, a form submission), and the browser announces each one as an **event**. Your code subscribes to the events it cares about by registering a **listener**: a callback the browser calls when that event happens on that element.

## addEventListener and the event object

\`\`\`javascript
const button = document.querySelector("#like");
let likes = 0;

button.addEventListener("click", (event) => {
  likes += 1;
  button.textContent = \`Likes: \${likes}\`;
  console.log(event.type); // "click"
});
\`\`\`

The browser calls your listener with an **event object** describing what happened. Useful properties include \`event.type\`, \`event.target\` (the element where the event started) and, for keyboard events, \`event.key\` (such as \`"Enter"\`, \`"Escape"\` or \`"ArrowRight"\`).

You may see older code that uses HTML attributes such as \`onclick="like()"\`, or assigns \`button.onclick = ...\`. Prefer \`addEventListener\`: it keeps JavaScript out of your HTML, and it allows several independent listeners for the same event. To remove a listener later with \`removeEventListener\`, you must pass the *same function*, so give it a name instead of writing it inline.

## Common events

| Event | Fires when |
|---|---|
| \`click\` | An element is clicked, or a button is activated with the keyboard |
| \`input\` | The value of a field changes, on every keystroke |
| \`change\` | A field's change is committed, such as when a text field loses focus or a checkbox is ticked |
| \`keydown\` | A key is pressed |
| \`submit\` | A form is submitted by a button, by pressing Enter in a field or by \`form.requestSubmit()\`, after built-in validation passes |

## Forms: listen for submit, not click

:::warning Misconception: "handle the form by listening for clicks on the submit button"
A click listener on the button runs *before* the browser's built-in validation, so it fires even when required fields are empty. It also isn't the one place every submission passes through, and the browser's **default action** for a submitted form is still to send it and load a new page, which wipes out your script's work. Pressing Enter in a field doesn't get around a click listener (the browser treats it as a click on the form's default submit button), but a script calling \`form.requestSubmit()\` never clicks the button at all. The \`submit\` event on the form fires however the user submits it, and for \`requestSubmit()\`, but only after built-in validation has passed. (The older \`form.submit()\` method skips both validation and the \`submit\` event, so avoid it here.) Listen for \`submit\` on the form itself, and call \`event.preventDefault()\` to cancel the default action.
:::

\`\`\`javascript
const form = document.querySelector("#signup");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
  event.preventDefault();                       // stop the page from reloading
  const data = new FormData(form);
  const email = data.get("email").trim();       // FormData uses each field's name attribute
  if (!email.includes("@")) {
    message.textContent = "Please enter a valid email address.";
    return;
  }
  message.textContent = \`Thanks! We'll write to \${email}.\`;
  form.reset();                                 // clear the fields
});
\`\`\`

\`FormData\` reads every field that has a \`name\` attribute, so a field without \`name\` is invisible to it. Values always arrive as strings, which is why Module 1's conversion rules matter here.

## Let HTML do part of the work

Write the form so that the browser helps before your code runs:

\`\`\`html
<form id="signup">
  <label for="email">Email address</label>
  <input id="email" name="email" type="email" required>
  <button type="submit">Subscribe</button>
</form>
<p id="message" aria-live="polite"></p>
\`\`\`

- \`<label for="email">\` connects the label to the input with \`id="email"\`. Screen readers announce it, and clicking the label focuses the field.
- \`type="email"\` and \`required\` turn on built-in validation. When a user submits invalid values, the browser shows a message and doesn't fire the \`submit\` event, so your listener only runs for values that pass those basic checks.
- \`aria-live="polite"\` asks screen readers to announce changes to the message, so feedback isn't silent for people who can't see it appear.

Built-in validation is a convenience, not a guarantee. Keep your own checks for rules the browser doesn't know about, and remember that any server receiving the data must validate it again, because users can bypass anything in the browser.

## Keyboard support

Native elements such as \`<button>\` and \`<a href>\` are keyboard-accessible automatically: they can be focused with Tab, a button is activated with Enter or Space and a link with Enter, and activation fires \`click\`. That's another reason to use a real \`<button>\` instead of a clickable \`<div>\`. For app-wide shortcuts, listen for \`keydown\` on \`document\` and check \`event.key\`.`,
          keyTerms: [
            { term: "Event listener", definition: "A callback registered with addEventListener that runs when a specific event happens on an element." },
            { term: "Event object", definition: "The object passed to a listener, describing the event: its type, target, key and more." },
            { term: "Default action", definition: "What the browser does by itself in response to an event, such as submitting a form and loading a new page." },
            { term: "preventDefault", definition: "An event method that cancels the browser's default action for that event." },
            { term: "FormData", definition: "An object that reads the named fields of a form; get(name) returns a field's value as a string." },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "An accessible signup form",
            prompt: `Turn the rough markup into a working, accessible signup form. Your page needs:

- a \`<form>\` with \`id="signup"\`
- a \`<label>\` whose \`for\` points at an \`<input>\` with \`id="email"\`, \`name="email"\`, \`type="email"\` and the \`required\` attribute
- a \`<button>\` with \`type="submit"\` inside the form
- a \`<p id="message">\` with \`aria-live="polite"\` for feedback
- a \`<script>\` at the end that listens for the form's \`submit\` event, calls \`preventDefault()\`, and shows a thank-you message with \`textContent\`

The grader checks the structure of your HTML and looks for the key calls as text in your script. It does **not** run the script, so passing doesn't prove the form works. Check these yourself:

- submitting with a valid email shows the thank-you message without reloading the page
- the listener is on the form's \`submit\` event, not the button's \`click\`
- the message is set with \`textContent\``,
            starter: `<form>
  Email
  <input>
  <button>Subscribe</button>
</form>
<p></p>
`,
            solution: `<form id="signup">
  <label for="email">Email address</label>
  <input id="email" name="email" type="email" required>
  <button type="submit">Subscribe</button>
</form>
<p id="message" aria-live="polite"></p>

<script>
  const form = document.querySelector("#signup");
  const message = document.querySelector("#message");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = new FormData(form).get("email").trim();
    message.textContent = \`Thanks! We'll write to \${email}.\`;
    form.reset();
  });
</script>
`,
            checks: [
              { description: "A form with id=\"signup\"", selector: "form#signup" },
              { description: "A label connected to the email field", selector: "label[for=\"email\"]" },
              { description: "An email input with id, name, type and required", selector: "form#signup input#email[name=\"email\"][type=\"email\"][required]" },
              { description: "A submit button inside the form", selector: "form#signup button[type=\"submit\"]" },
              { description: "A polite live region with id=\"message\"", selector: "#message[aria-live=\"polite\"]" },
              { description: "A script that adds an event listener", selector: "script", text: ".addEventListener(" },
              { description: "The script listens for submit", selector: "script", text: "submit" },
              { description: "The script calls preventDefault", selector: "script", text: ".preventDefault(" },
              { description: "The script uses textContent for the message", selector: "script", text: ".textContent" },
            ],
            hints: [
              "Add id=\"email\" and name=\"email\" to the input, and for=\"email\" to a new label.",
              "Give the button type=\"submit\" and the paragraph id=\"message\" aria-live=\"polite\".",
              "In the script: form.addEventListener(\"submit\", (event) => { event.preventDefault(); ... });",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A search form's listener runs, the results appear for a split second, and then the page reloads empty. What is missing?",
              options: [
                "event.preventDefault() at the start of the submit listener",
                "A click listener on the submit button as well",
                "return false at the end of the addEventListener callback",
                "Changing the input's type to search",
              ],
              answer: 0,
              feedback: [
                "Correct: without it, the browser carries out its default action and loads a new page.",
                "A second listener wouldn't stop the default submission.",
                "Listeners added with addEventListener ignore their return value, so return false doesn't cancel the submission. Call event.preventDefault().",
                "The input type doesn't affect whether the form reloads the page.",
              ],
              explain: "Submitting a form makes the browser navigate by default. preventDefault cancels that so your script can handle the data.",
            },
            {
              type: "single",
              prompt: "`new FormData(form).get(\"age\")` returns `null`, although the user typed 30 into the age field. What is the most likely cause?",
              options: [
                "The input has no name=\"age\" attribute",
                "FormData only reads text, not numbers",
                "The form wasn't submitted with a button",
                "get() returns null until the field loses focus",
              ],
              answer: 0,
              feedback: [
                "Correct: FormData looks fields up by their name attribute; an id isn't enough.",
                "FormData reads any field. It returns its value as the string \"30\".",
                "How the form was submitted doesn't change what FormData can read.",
                "FormData reads the current value whenever you create it.",
              ],
              explain: "FormData only includes fields that have a name attribute, and get() returns null for a name it can't find.",
            },
          ],
          takeaways: [
            "Register listeners with addEventListener; the browser passes an event object describing what happened.",
            "Handle forms with the submit event on the form, and call event.preventDefault() to stop the page reloading.",
            "FormData reads fields by their name attribute and always returns strings.",
            "Use labels, built-in validation and an aria-live message region so forms work for everyone.",
          ],
          resources: [
            { title: "EventTarget.addEventListener() (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener", note: "Options, removal and the listener function" },
            { title: "Event.preventDefault() (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault", note: "Cancelling default actions" },
            { title: "FormData (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/FormData", note: "Reading form fields" },
          ],
        },
        {
          id: "delegation-and-state",
          title: "Event delegation and keeping state in one place",
          objectives: [
            "Explain event bubbling and the difference between target and currentTarget",
            "Handle events for many elements with one delegated listener and closest()",
            "Structure an interactive page as event, then state update, then render",
          ],
          body: `Real interfaces have lists that change: tasks are added, quiz answers appear, comments are deleted. This lesson covers two techniques that keep such pages manageable: event delegation, and a single state object that the page is drawn from.

## Events bubble

When you click a button inside a list item inside a list, the click doesn't happen only on the button. The browser first delivers the event to the button, then to the \`<li>\`, then to the \`<ul>\`, and so on up to \`document\`. This upward journey is called **bubbling**, and a listener on any ancestor will run.

Inside a listener, two properties tell you where you are:

- \`event.target\` is the element where the event started (the innermost element clicked).
- \`event.currentTarget\` is the element whose listener is running now.

## Event delegation

Because events bubble, one listener on a container can handle events for all of its children, including children added later. This is **event delegation**.

\`\`\`html
<ul id="tasks">
  <li data-id="1">
    <span>Buy milk</span>
    <button type="button" data-action="toggle" aria-pressed="false" aria-label="Done: Buy milk">Done</button>
    <button type="button" data-action="remove" aria-label="Delete Buy milk">Delete</button>
  </li>
</ul>
\`\`\`

\`\`\`javascript
const list = document.querySelector("#tasks");

list.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return; // the click wasn't on an action button

  const id = Number(button.closest("li").dataset.id);
  dispatch({ type: button.dataset.action, id });
});
\`\`\`

\`closest(selector)\` starts at an element and walks up through its ancestors until it finds a match, or returns \`null\`. You need it because \`event.target\` might be something *inside* the button, such as an icon. The \`data-*\` attributes carry the information the listener needs: which item, and which action.

:::warning Misconception: "querySelectorAll plus forEach gives every button a listener"
It gives a listener to every button that exists *at that moment*. Items added later have no listener, so their buttons silently do nothing. Re-rendering a list also replaces the elements, throwing their listeners away. A delegated listener on the container survives both, and one listener is easier to reason about than hundreds.
:::

Most common events bubble, but not all: \`focus\` and \`blur\` don't, so use \`focusin\` and \`focusout\` if you want to delegate focus handling. You may see \`event.stopPropagation()\`, which stops bubbling; avoid it unless you have a specific reason, because it silently breaks delegated listeners further up.

## One source of truth

A common beginner design reads data back out of the page: count the \`<li>\` elements to get the number of tasks, or check a class to see whether a task is done. That works until the page and your variables disagree. A more reliable design keeps the data in one **state** object and treats the page as a picture of it:

1. An event happens.
2. Your code computes a new state from the old state and the event.
3. A \`render\` function redraws the relevant part of the page from the state.

\`\`\`javascript
let state = { tasks: [], nextId: 1 };

function dispatch(action) {
  state = applyAction(state, action); // returns a NEW state object
  render();
  save();
}

// Each item needs data-id and the two buttons that the listener looks for.
function renderTask(task) {
  const li = document.createElement("li");
  li.dataset.id = task.id;
  li.classList.toggle("is-done", task.done);

  const title = document.createElement("span");
  title.textContent = task.title;

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.dataset.action = "toggle";
  toggle.textContent = "Done";
  toggle.setAttribute("aria-label", \`Done: \${task.title}\`);
  toggle.setAttribute("aria-pressed", String(task.done));

  const remove = document.createElement("button");
  remove.type = "button";
  remove.dataset.action = "remove";
  remove.textContent = "Delete";
  remove.setAttribute("aria-label", \`Delete \${task.title}\`);

  li.append(title, toggle, remove);
  return li;
}

function render() {
  list.replaceChildren(...state.tasks.map(renderTask));
}
\`\`\`

Every row has the same two visible words, so the \`aria-label\` attributes give each button a name that includes its task. \`aria-pressed\` tells a screen reader whether the task is done, which the \`is-done\` class alone doesn't.

\`applyAction\` is a **pure function**: it returns a result based only on its inputs and doesn't change anything outside itself. Pure functions are easy to test without a browser, which is exactly what you will do in this lesson's exercise. All the DOM code then lives in \`render\`, so there is one place to look when the page looks wrong.

## Keep keyboard focus after a re-render

Rebuilding the list removes the elements inside it, including the button that had keyboard focus. Focus then falls back to the page body, and a keyboard user has to Tab through the page again to get back. Note which item was focused before rendering, and focus its replacement afterwards:

\`\`\`javascript
function render() {
  const focused = document.activeElement.closest("[data-id]");
  const focusedId = focused ? focused.dataset.id : null;
  list.replaceChildren(...state.tasks.map(renderTask));
  if (focusedId) {
    const again = list.querySelector(\`[data-id="\${focusedId}"] button\`);
    if (again) again.focus();
  }
}
\`\`\`

If the item has gone, for example after a delete, move focus somewhere sensible instead, such as the next item or the list's heading. Check this with the keyboard alone: after every action, you should still know where you are.

## Saving state

\`localStorage\` keeps strings in the browser, per website, after the page is closed. Save the state as JSON after every change, and load it safely at startup with the pattern from the JSON lesson:

\`\`\`javascript
function save() {
  localStorage.setItem("tasks-state", JSON.stringify(state));
}
\`\`\`

Storage is limited in size, it's readable by any script on your page, and users can clear it at any time. Use it for preferences and progress, never for passwords or other secrets.`,
          keyTerms: [
            { term: "Bubbling", definition: "An event travelling from the element where it started up through each ancestor." },
            { term: "Event delegation", definition: "Handling events for many children with one listener on a shared ancestor." },
            { term: "closest()", definition: "An element method that returns the nearest ancestor (or the element itself) matching a selector, or null." },
            { term: "State", definition: "The data that describes what your app currently shows, kept in one place." },
            { term: "Pure function", definition: "A function whose result depends only on its inputs and which changes nothing outside itself." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A pure state update",
            prompt: `Write \`applyAction(state, action)\` for a task list. State looks like \`{ tasks: [{ id: 1, title: "Buy milk", done: false }], nextId: 2 }\`. It must return a **new** state and never change the one it receives:

- \`{ type: "add", title }\` adds \`{ id: state.nextId, title, done: false }\` with the title trimmed, and increases \`nextId\`. A blank title changes nothing.
- \`{ type: "toggle", id }\` flips \`done\` for that task.
- \`{ type: "remove", id }\` removes that task.
- Any other action returns the state unchanged (the same object).

The starter works on the screen but mutates the state, which makes changes hard to track and test.`,
            starter: `function applyAction(state, action) {
  if (action.type === "add") {
    state.tasks.push({ id: state.nextId, title: action.title, done: false });
    state.nextId += 1;
  }
  if (action.type === "toggle") {
    const task = state.tasks.find((t) => t.id === action.id);
    task.done = !task.done;
  }
  if (action.type === "remove") {
    state.tasks = state.tasks.filter((t) => t.id !== action.id);
  }
  return state;
}
`,
            solution: `function applyAction(state, action) {
  switch (action.type) {
    case "add": {
      const title = action.title.trim();
      if (title === "") return state;
      const task = { id: state.nextId, title, done: false };
      return { ...state, tasks: [...state.tasks, task], nextId: state.nextId + 1 };
    }
    case "toggle":
      return {
        ...state,
        tasks: state.tasks.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t)),
      };
    case "remove":
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.id) };
    default:
      return state;
  }
}
`,
            tests: [
              { name: "add creates a task and increases nextId", check: "(() => { const s = applyAction({ tasks: [], nextId: 1 }, { type: 'add', title: 'Buy milk' }); return s.tasks.length === 1 && s.tasks[0].id === 1 && s.tasks[0].title === 'Buy milk' && s.tasks[0].done === false && s.nextId === 2; })()" },
              { name: "add trims the title", check: "applyAction({ tasks: [], nextId: 1 }, { type: 'add', title: '  Read  ' }).tasks[0].title === 'Read'" },
              { name: "add ignores a blank title", check: "applyAction({ tasks: [], nextId: 1 }, { type: 'add', title: '   ' }).tasks.length === 0" },
              { name: "toggle flips done", check: "applyAction({ tasks: [{ id: 1, title: 'A', done: false }], nextId: 2 }, { type: 'toggle', id: 1 }).tasks[0].done === true" },
              { name: "remove deletes the task", check: "applyAction({ tasks: [{ id: 1, title: 'A', done: false }, { id: 2, title: 'B', done: false }], nextId: 3 }, { type: 'remove', id: 1 }).tasks.map((t) => t.id).join(',') === '2'" },
              { name: "never mutates the state it receives", check: "(() => { const before = { tasks: [{ id: 1, title: 'A', done: false }], nextId: 2 }; const snapshot = JSON.stringify(before); const t = before.tasks; applyAction(before, { type: 'toggle', id: 1 }); applyAction(before, { type: 'add', title: 'B' }); applyAction(before, { type: 'remove', id: 1 }); return JSON.stringify(before) === snapshot && before.tasks === t; })()" },
              { name: "unknown actions return the same state", check: "(() => { const s = { tasks: [], nextId: 1 }; return applyAction(s, { type: 'rename' }) === s; })()" },
            ],
            hints: [
              "Return new objects: { ...state, tasks: [...state.tasks, task], nextId: state.nextId + 1 }.",
              "For toggle, map over the tasks and return { ...t, done: !t.done } for the matching one.",
              "remove is already almost right, but it assigns to state.tasks. Return a new object instead.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A delegated click listener is on `<ul id=\"tasks\">`. The user clicks an icon `<svg>` inside a Delete button inside an `<li>`. What is `event.currentTarget`?",
              options: ["The <ul>", "The <svg>", "The Delete button", "The <li>"],
              answer: 0,
              feedback: [
                "Correct: currentTarget is the element whose listener is running, which is the list.",
                "That's event.target: where the click started.",
                "The button is between the two. You'd find it with event.target.closest(\"button\").",
                "The <li> is an ancestor of the button, but the listener isn't on it.",
              ],
              explain: "target is where the event began; currentTarget is the element the running listener is attached to.",
            },
            {
              type: "scenario",
              scenario: "A to-do app attaches click listeners with `document.querySelectorAll(\".delete\").forEach(...)` when the page loads. Deleting works for the starting tasks, but not for tasks the user adds afterwards.",
              prompt: "What is the best fix?",
              options: [
                "One listener on the list, using event.target.closest(\".delete\")",
                "Run the querySelectorAll code again every second so new buttons get listeners",
                "Use onclick attributes in the HTML that you build for each new task",
                "Call stopPropagation in each listener so clicks reach the new buttons",
              ],
              answer: 0,
              feedback: [
                "Correct: the list exists from the start, and bubbling brings clicks from new items to it.",
                "This adds duplicate listeners to old buttons and still leaves gaps between runs.",
                "That mixes JavaScript into HTML and makes new items harder to build safely.",
                "stopPropagation stops bubbling, which is the opposite of what delegation needs.",
              ],
              explain: "Listeners are attached to elements that exist when the code runs. A listener on a stable ancestor catches events from children added at any time.",
            },
          ],
          takeaways: [
            "Events bubble from the target up through its ancestors; target is where it started, currentTarget is where the listener is.",
            "One delegated listener plus closest() handles many items, including ones added later.",
            "Keep data in one state object, update it with pure functions, and render the page from it.",
            "Save state to localStorage as JSON, never store secrets there, and load it defensively.",
          ],
          resources: [
            { title: "Bubbling and capturing (javascript.info)", url: "https://javascript.info/bubbling-and-capturing", note: "How events travel through the DOM" },
            { title: "Event delegation (javascript.info)", url: "https://javascript.info/event-delegation", note: "Patterns using closest() and data attributes" },
            { title: "Window.localStorage (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage", note: "Saving strings in the browser" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A chat app shows messages with `messageEl.innerHTML = \"<strong>\" + msg.author + \"</strong>: \" + msg.text;`. A tester sends the message `<img src=x onerror=\"alert(document.cookie)\">`.",
            prompt: "What happens, and what is the right fix?",
            options: [
              "The onerror code runs in every reader's browser; build elements and use textContent",
              "Nothing, because inserted HTML can't run scripts",
              "The message is shown as plain text, so no fix is needed",
              "Just the tester sees the alert; remove <img> tags from incoming messages",
            ],
            answer: 0,
            feedback: [
              "Correct: the image fails to load, so onerror runs. This is cross-site scripting. Create a <strong> element for the author and use textContent for both parts.",
              "Inserted <script> tags don't run, but event-handler attributes like onerror do.",
              "innerHTML parses the text as HTML, so an <img> element is created.",
              "Every reader whose browser displays the message runs the onerror code. Removing <img> tags also misses other elements with event handlers; use textContent.",
            ],
            explain: "innerHTML turns untrusted text into real elements, including their event handlers. Using textContent keeps text as text.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This throws `TypeError: buttons.addEventListener is not a function`. Click the faulty line.",
            code: `function removeItem(event) {
  event.target.closest("li").remove();
}

const buttons = document.querySelectorAll(".delete");
buttons.addEventListener("click", removeItem);`,
            answerLine: 6,
            fix: "buttons.forEach((button) => button.addEventListener(\"click\", removeItem));",
            explain: "querySelectorAll returns a NodeList, which has no addEventListener. Attach a listener to each element, or better, use one delegated listener on the list.",
          },
          {
            type: "multi",
            prompt: "Which of these are safe ways to put untrusted text from a user into an element? Select all that apply.",
            options: [
              "el.textContent = text",
              "el.innerHTML = text",
              "el.append(text)",
              "el.insertAdjacentHTML(\"beforeend\", text)",
            ],
            answers: [0, 2],
            feedback: [
              "Safe: textContent treats the string as text.",
              "Unsafe: innerHTML parses the string as HTML.",
              "Safe: append inserts a string as a text node, not as HTML.",
              "Unsafe: as its name says, insertAdjacentHTML parses HTML.",
            ],
            explain: "textContent and append(string) create text. innerHTML and insertAdjacentHTML parse markup and can create elements with event handlers.",
          },
          {
            type: "fill",
            prompt: "Inside a submit listener, calling event.____() stops the browser from submitting the form and loading a new page.",
            accept: ["preventDefault", "preventDefault()", "event.preventDefault()"],
            caseSensitive: true,
            explain: "preventDefault cancels the event's default action, here the form submission and navigation.",
          },
          {
            type: "order",
            prompt: "Put the steps of a well-structured click on a \"Mark done\" button in order.",
            items: [
              "The user clicks the button inside a list item",
              "The click bubbles up to the delegated listener on the list",
              "The listener uses closest() to find the button and the item's id",
              "A pure function returns a new state with that task marked done",
              "render() redraws the list from the new state",
            ],
            explain: "Events bubble to the delegated listener, which works out what was clicked, computes new state, and then the page is redrawn from that state.",
          },
          {
            type: "single",
            prompt: "Why is it better to listen for `submit` on a form than for `click` on its submit button?",
            options: [
              "submit fires only after built-in validation passes, however the user submits the form",
              "A click listener on the button misses forms that are submitted by pressing Enter in a field",
              "click events don't bubble up to the form, but submit events do bubble",
              "Buttons inside forms can't have their own click listeners attached",
            ],
            answer: 0,
            feedback: [
              "Correct: whether the user clicks the button or presses Enter, the submit event fires once the browser has checked required fields and types, so it is one place to handle the form.",
              "Pressing Enter in a field fires click on the form's default submit button, so a click listener does run. The real problems are that click runs before validation and doesn't cover submissions that skip the button.",
              "click events do bubble. The issue is that click runs before validation and isn't the only way to submit.",
              "Buttons can have click listeners; they just aren't the one place every submission passes through.",
            ],
            explain: "Pressing Enter in a field fires click on the default submit button, so Enter isn't the difference. A click listener runs before the browser's built-in validation, so it fires even when required fields are empty, and it misses submissions that don't go through the button, such as form.requestSubmit() from a script. The submit event fires only after validation passes, whichever way the user submits (and for requestSubmit()), which makes it the one place to handle the form. Only the older form.submit() method skips both validation and the event.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain why an interactive page should keep its data in a state object and render from it, instead of reading data back out of the DOM.",
            modelAnswer:
              "When the data lives in one state object, there is a single source of truth, so the page and the data can't silently disagree. Updates go through one function and rendering through another, which makes bugs easier to locate and the logic easy to test without a browser. Reading data back from the DOM couples your logic to the markup, so a small change to the HTML can break it.",
            keyPoints: [
              "One source of truth prevents the page and the data from disagreeing",
              "Update and render logic each live in one place, which makes bugs easier to find",
              "State logic can be tested without a browser; DOM-reading logic is tied to the markup",
            ],
          },
        ],
      },
    },
    {
      id: "async-modules-and-errors",
      title: "Asynchronous code, modules and errors",
      summary: "How JavaScript waits without freezing, how to use promises, async/await and fetch, how to split code into modules, and how to handle errors and debug systematically.",
      lessons: [
        {
          id: "event-loop-and-promises",
          title: "The event loop, callbacks and promises",
          objectives: [
            "Explain why JavaScript code runs to completion before any callback runs",
            "Predict the order of synchronous code, promise callbacks and timer callbacks",
            "Chain promises with then, catch and finally",
          ],
          body: `JavaScript runs your code on a single **thread**: one sequence of instructions, doing one thing at a time. Yet pages wait for network responses, timers and clicks without freezing. The mechanism that makes this work is the **event loop**, and understanding it explains why asynchronous code runs in an order that first looks wrong.

## Run to completion, then take the next job

The host (browser or Node.js) does the waiting for you. When you start a timer or a network request, the host keeps track of it in the background. When it is ready, the host doesn't interrupt your code; it puts a callback in a **queue**. The event loop repeats one simple rule: when the currently running code has completely finished, take the next queued callback and run it to completion.

\`\`\`javascript
console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");
// Output: A, C, B
\`\`\`

:::warning Misconception: "setTimeout with 0 runs the callback immediately"
The delay is a *minimum*, not a promise to run at that moment. After 0 milliseconds the callback is queued, but it can only run once the current code has finished, and after anything already ahead of it in the queue. The same rule explains why a long-running loop freezes the page: while it runs, no click handler, timer or screen update gets a turn.
:::

## Callbacks for later

The first style of asynchronous JavaScript was to pass a callback that the host calls when the work is done. It works, but each step that depends on the previous one must be nested inside it, and every level needs its own error handling. Deeply nested callbacks are hard to read and easy to get wrong, which is why **promises** were added to the language.

\`\`\`javascript
// loadUser and loadScores are imaginary functions that call you back later
loadUser(7, (userError, user) => {
  if (userError) return console.error(userError);
  loadScores(user, (scoreError, scores) => {
    if (scoreError) return console.error(scoreError);   // handled again
    console.log(scores);
  });
});
\`\`\`

## Promises

A **promise** is an object that stands for a result that isn't available yet. It starts **pending** and then settles exactly once: **fulfilled** with a value, or **rejected** with an error. You attach callbacks with \`.then\` (for the value), \`.catch\` (for the error) and \`.finally\` (runs either way).

\`\`\`javascript
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

wait(500)
  .then(() => {
    console.log("half a second later");
    return 42;                          // passed to the next then
  })
  .then((value) => console.log(value))  // 42
  .catch((error) => console.error("Something failed:", error))
  .finally(() => console.log("done either way"));
\`\`\`

\`wait\` shows how to make a promise yourself. \`new Promise((resolve, reject) => { ... })\` runs your function straight away and hands it two functions: call \`resolve(value)\` to fulfil the promise, or \`reject(error)\` to reject it. Here \`setTimeout\` calls \`resolve\` when the time is up, and nothing can fail, so \`reject\` is left out. You only need the constructor to wrap older callback code; \`fetch\` and most modern APIs already return promises.

Each \`.then\` returns a new promise, which is why calls can be chained. Whatever a callback returns becomes the value for the next step. If the callback returns another promise, the chain waits for it. If any step throws an error or returns a rejected promise, the chain skips ahead to the next \`.catch\`, so one \`.catch\` at the end handles failures from every step.

A common bug is forgetting to \`return\` a promise inside \`.then\`. The chain then moves on immediately instead of waiting, and errors from the forgotten promise never reach your \`.catch\`.

\`\`\`javascript
wait(100)
  .then(() => { wait(500); })        // no return: the chain does not wait
  .then(() => console.log("too early"));

wait(100)
  .then(() => { return wait(500); }) // returned: the chain waits
  .then(() => console.log("after both waits"));
\`\`\`

## Microtasks run before timers

Promise callbacks go into a separate, higher-priority queue called the **microtask queue**. After the current code finishes, the event loop runs *all* waiting microtasks before it takes the next ordinary task, such as a timer callback or an event handler.

\`\`\`javascript
console.log("start");
setTimeout(() => console.log("timeout"), 0);
Promise.resolve().then(() => console.log("promise"));
console.log("end");
// Output: start, end, promise, timeout
\`\`\`

The two \`console.log\` calls at the top level run first, because the current code always finishes. Then the promise callback runs, because microtasks come first. The timer callback runs last, even with a delay of 0.

You rarely need to reason about microtasks in everyday code, but when log messages appear in a surprising order, this rule is usually the explanation.

## Waiting for several things

\`Promise.all([p1, p2, p3])\` returns a promise that fulfils with an array of all the results once every promise has fulfilled, or rejects as soon as any one of them rejects. Use it when tasks don't depend on each other, such as loading two data files at the same time instead of one after the other.`,
          keyTerms: [
            { term: "Event loop", definition: "The host mechanism that runs queued callbacks one at a time once the current code has finished." },
            { term: "Promise", definition: "An object representing a future value; it is pending, then fulfilled with a value or rejected with an error." },
            { term: "Microtask queue", definition: "A high-priority queue for promise callbacks, emptied before the next timer or event callback runs." },
            { term: "Settled", definition: "A promise that is no longer pending: it has been fulfilled or rejected." },
          ],
          exercise: {
            type: "predict",
            title: "Predict the order",
            language: "javascript",
            code: `const log = [];
log.push("A");

setTimeout(() => {
  log.push("B");
  console.log(log.join(" "));
}, 0);

Promise.resolve().then(() => log.push("C"));

log.push("D");`,
            prompt: "The only console.log runs inside the timer callback. What does it print? Type the letters separated by single spaces.",
            accept: ["A D C B", "ADCB", "A, D, C, B", "A,D,C,B"],
            explain:
              "The synchronous code runs first and pushes A and D. When it finishes, the microtask queue runs the promise callback, which pushes C. Only then does the timer callback run, push B and print the whole log: A D C B.",
          },
          check: [
            {
              type: "single",
              prompt: "A button's click handler runs a loop that takes three seconds. What does the user experience during those three seconds?",
              options: [
                "The page freezes: clicks, timers and repaints wait until the loop ends",
                "The loop runs in the background on another thread, so the page stays responsive",
                "The browser runs other click handlers in parallel with the loop",
                "Timers still fire on time, but clicks are delayed",
              ],
              answer: 0,
              feedback: [
                "Correct: code runs to completion, so nothing else gets a turn until the handler returns.",
                "Only the host's own work, such as network waiting, happens in the background. Your loop runs on the main thread.",
                "Callbacks run one at a time; there is no parallel execution of your page's code.",
                "Timer callbacks are queued and also have to wait for the loop to finish.",
              ],
              explain: "JavaScript on the page runs one callback at a time to completion. Long synchronous work blocks every other callback and rendering.",
            },
            {
              type: "single",
              prompt: "In a promise chain, the second `.then` callback throws an error. What happens next?",
              options: [
                "Later thens are skipped; the next catch gets the error",
                "The error is ignored and the next then runs with undefined as its value",
                "The whole program stops at once, as it would for a synchronous throw",
                "The first then runs again with the same value, as a retry",
              ],
              answer: 0,
              feedback: [
                "Correct: a throw rejects the promise returned by that then, and the rejection travels to the next catch.",
                "Errors aren't ignored; they turn the chain into a rejected one.",
                "A rejection is handled by the next catch. Only an unhandled rejection is reported as an error.",
                "Promises settle once, and callbacks never re-run.",
              ],
              explain: "Throwing inside then rejects that step's promise. Rejections skip forward to the nearest catch.",
            },
          ],
          takeaways: [
            "Code runs to completion; queued callbacks run only after the current code finishes.",
            "setTimeout's delay is a minimum, and long synchronous work blocks everything else.",
            "A promise settles once, as fulfilled or rejected; chain with then and handle failures with one catch.",
            "Promise callbacks (microtasks) run before timer and event callbacks.",
          ],
          resources: [
            { title: "Event loop: microtasks and macrotasks (javascript.info)", url: "https://javascript.info/event-loop", note: "The queues and their order, with diagrams" },
            { title: "Using promises (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises", note: "Chaining and error handling" },
          ],
        },
        {
          id: "async-await-and-fetch",
          title: "async/await and fetch",
          objectives: [
            "Write async functions that use await and handle errors with try/catch",
            "Request data with fetch and check response.ok",
            "Explain the difference between sequential and parallel awaits",
          ],
          body: `Promise chains work, but they read differently from ordinary code. **async/await** is syntax that lets you write promise-based code in the familiar top-to-bottom style, with normal \`try/catch\` for errors.

## async and await

Marking a function \`async\` does two things: it always returns a promise, and it allows \`await\` inside it. \`await somePromise\` pauses *that function* until the promise settles. If the promise fulfils, \`await\` gives you the value. If it rejects, \`await\` throws the error at that line, where an ordinary \`try/catch\` can handle it.

The pause doesn't freeze the page. While an async function is waiting, the event loop carries on running other callbacks, and the function resumes later as a microtask.

## Requesting data with fetch

\`fetch(url)\` starts a network request and returns a promise of a **Response** object. Reading the body is a second asynchronous step: \`response.json()\` returns a promise of the parsed JSON.

\`\`\`javascript
async function loadQuiz(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(\`Request failed with status \${response.status}\`);
  }
  return response.json();
}
\`\`\`

:::warning Misconception: "fetch rejects when the server returns an error"
\`fetch\` only rejects when the request couldn't be completed at all: the user is offline, the address doesn't exist, or the browser blocked the request. A **404 Not Found** or **500 Internal Server Error** is still a completed request, so the promise fulfils with a Response whose \`ok\` property is \`false\`. \`response.ok\` is \`true\` only for status codes 200 to 299. If you don't check it, your code goes on to parse an error page as if it were data.
:::

Even with a successful status, \`response.json()\` rejects with a \`SyntaxError\` if the body isn't valid JSON, for example when a misconfigured server sends an HTML page.

## Handling errors and loading states

Put \`try/catch\` where you can do something useful about a failure, usually close to the user interface, and tell the user what happened:

\`\`\`javascript
async function showQuiz() {
  status.textContent = "Loading…";
  try {
    const quiz = await loadQuiz("data/capitals.json");
    renderQuiz(quiz);
    status.textContent = "";
  } catch (error) {
    console.error(error);
    status.textContent = "Sorry, the quiz couldn't be loaded. Check your connection and try again.";
  } finally {
    startButton.disabled = false;   // runs whether loading worked or not
  }
}
\`\`\`

Log the technical details for yourself with \`console.error\`, and show the user a plain-language message with a next step. Never leave the page stuck on "Loading…" forever.

## Forgetting await

Without \`await\`, you get the promise, not the value:

\`\`\`javascript
const response = fetch(url);   // missing await
console.log(response.ok);      // undefined: response is a Promise, not a Response
\`\`\`

The console shows something like \`Promise {<pending>}\` when you log it, which is the clue. And \`await\` only works inside \`async\` functions, or at the top level of a module.

## Sequential or parallel?

Each \`await\` waits before the next line starts. That is right when a step needs the previous result, but wasteful when requests are independent:

\`\`\`javascript
// One after the other: total time is roughly the sum of both
const questions = await loadJson("questions.json");
const settings = await loadJson("settings.json");

// At the same time: total time is roughly the slower of the two
const [questions2, settings2] = await Promise.all([
  loadJson("questions.json"),
  loadJson("settings.json"),
]);
\`\`\`

## Try it yourself

This lesson's exercise can check how an async function starts its work, but it can't wait for the result. So practise the whole pattern in your browser's console first. These two stand-ins return promises, like real requests:

\`\`\`javascript
const getDeck = async () => ["cat", "dog"];
const getScores = async () => { throw new Error("503"); };
\`\`\`

Write \`summary(getA, getB)\`. It starts both at once, waits for them and returns \`"2 and 2 items"\` with the real lengths, or \`"Couldn't load"\` if either fails. Then compare it with this version:

\`\`\`javascript
async function summary(getA, getB) {
  try {
    const [a, b] = await Promise.all([getA(), getB()]);
    return \`\${a.length} and \${b.length} items\`;
  } catch (error) {
    console.error(error);
    return "Couldn't load";
  }
}

console.log(await summary(getDeck, getDeck));   // 2 and 2 items
console.log(await summary(getDeck, getScores)); // Couldn't load
\`\`\`

Now remove the \`await\` before \`Promise.all\` and run both calls again. Even the first returns \`"Couldn't load"\`, because a promise can't be unpacked like an array, and \`catch\` handles the \`TypeError\`.

## Developing with fetch

Browsers apply security rules to requests. Requests to another website only succeed if that site allows it, a rule called **CORS** (cross-origin resource sharing). Many browsers also refuse \`fetch\` requests from a page opened directly from your files (a \`file://\` address). While developing, serve your project folder with a small local web server and open it through \`http://localhost\`.`,
          keyTerms: [
            { term: "async function", definition: "A function that always returns a promise and may use await inside it." },
            { term: "await", definition: "Pauses an async function until a promise settles, giving its value or throwing its error." },
            { term: "Response.ok", definition: "True when a fetch response has a status code from 200 to 299." },
            { term: "CORS", definition: "Cross-origin resource sharing: browser rules that control requests to a different website." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Handle a response correctly",
            prompt: `The tests here can't wait for a promise to settle, so the first two functions cover the decisions you make *after* \`await fetch(...)\` returns, and the third is checked on how it starts its work. A simplified response here is an object like \`{ ok: true, status: 200, text: '{"questions":[1,2]}' }\`. (A real Response gives you the body with \`await response.json()\`.)

- \`readResponse(response)\` throws an \`Error\` whose message includes the status code when \`ok\` is false. Otherwise it returns the parsed JSON from \`text\`.
- \`loadMessage(response)\` returns \`"Loaded 2 questions"\` (with the real count) on success, and \`"Sorry, the quiz couldn't be loaded."\` if anything goes wrong.
- \`loadBoth(getQuestions, getSettings)\` is an \`async\` function. Both arguments are functions that return a promise. It starts both at once, waits for both, and returns \`{ questions, settings }\`. The starter waits for the first before it starts the second. The tests check that it returns a promise and starts both straight away. To check the values it returns, try it in your browser's console.`,
            starter: `function readResponse(response) {
  return JSON.parse(response.text);
}

function loadMessage(response) {
  const quiz = readResponse(response);
  return \`Loaded \${quiz.questions.length} questions\`;
}

async function loadBoth(getQuestions, getSettings) {
  const questions = await getQuestions();
  const settings = await getSettings();
  return { questions, settings };
}
`,
            solution: `function readResponse(response) {
  if (!response.ok) {
    throw new Error(\`Request failed with status \${response.status}\`);
  }
  return JSON.parse(response.text);
}

function loadMessage(response) {
  try {
    const quiz = readResponse(response);
    return \`Loaded \${quiz.questions.length} questions\`;
  } catch (error) {
    console.error(error.message);
    return "Sorry, the quiz couldn't be loaded.";
  }
}

async function loadBoth(getQuestions, getSettings) {
  const [questions, settings] = await Promise.all([getQuestions(), getSettings()]);
  return { questions, settings };
}
`,
            tests: [
              { name: "returns parsed data for an ok response", check: "readResponse({ ok: true, status: 200, text: '{\"questions\":[1,2]}' }).questions.length === 2" },
              { name: "throws an Error mentioning 404 for a 404", check: "(() => { try { readResponse({ ok: false, status: 404, text: 'Not found' }); return false; } catch (e) { return e instanceof Error && e.message.includes('404'); } })()" },
              { name: "throws for a 500 even when the body is valid JSON", check: "(() => { try { readResponse({ ok: false, status: 500, text: '{\"error\":\"down\"}' }); return false; } catch (e) { return e.message.includes('500'); } })()" },
              { name: "loadMessage reports the number of questions", check: "loadMessage({ ok: true, status: 200, text: '{\"questions\":[1,2,3]}' }) === 'Loaded 3 questions'" },
              { name: "loadMessage handles a failed request", check: "loadMessage({ ok: false, status: 404, text: 'Not found' }) === \"Sorry, the quiz couldn't be loaded.\"" },
              { name: "loadMessage handles invalid JSON", check: "loadMessage({ ok: true, status: 200, text: '<!doctype html>' }) === \"Sorry, the quiz couldn't be loaded.\"" },
              { name: "loadBoth returns a promise", check: "loadBoth(() => new Promise(() => {}), () => new Promise(() => {})) instanceof Promise" },
              { name: "loadBoth starts both requests before waiting for either", check: "(() => { const started = []; loadBoth(() => { started.push('questions'); return new Promise(() => {}); }, () => { started.push('settings'); return new Promise(() => {}); }); return started.includes('questions') && started.includes('settings'); })()" },
            ],
            hints: [
              "Check response.ok first and throw new Error(...) with response.status in the message.",
              "In loadMessage, wrap the call to readResponse in try/catch.",
              "Return the friendly message from the catch block.",
              "In loadBoth, call both functions inside one Promise.all([...]) and await that.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "`const data = await (await fetch(\"/api/scores\")).json();` works in testing. In production, the server sometimes returns 503 Service Unavailable with an HTML page, and users see `SyntaxError: Unexpected token '<'` in the console.",
              prompt: "What is the underlying mistake?",
              options: [
                "It never checks response.ok, so it parses the HTML error page as JSON",
                "fetch should have rejected on the 503, so the browser's fetch is faulty",
                "The await keywords are in the wrong order",
                "json() requires a Content-Type: application/json header, and the 503 page lacks one",
              ],
              answer: 0,
              feedback: [
                "Correct: a 503 is a completed request; check ok before reading the body as data.",
                "fetch is behaving as specified: it only rejects when the request can't complete.",
                "The awaits are fine; the response status is never checked.",
                "json() ignores the Content-Type header and tries to parse any body. It fails here because the body is an HTML page, not JSON.",
              ],
              explain: "HTTP error statuses don't make fetch reject. Check response.ok and handle the error before calling json().",
            },
            {
              type: "single",
              prompt: "Two independent requests are written as `const a = await getA(); const b = await getB();`. Each takes about one second. Roughly how long does this take, and how could it be faster?",
              options: [
                "About two seconds; Promise.all([getA(), getB()]) lets them overlap",
                "About one second, because await runs requests in parallel automatically",
                "About two seconds, and nothing can make it faster in the browser",
                "It never finishes, because two awaits in a row deadlock",
              ],
              answer: 0,
              feedback: [
                "Correct: starting both before waiting lets them overlap, so the pair takes about one second.",
                "Each await waits before the next line runs, so getB doesn't start until getA finishes.",
                "Promise.all lets both requests be in progress at once.",
                "Sequential awaits are fine; they're just slower than necessary here.",
              ],
              explain: "await pauses until that promise settles, so sequential awaits add up. Promise.all starts both and waits for the pair.",
            },
          ],
          takeaways: [
            "async functions return promises; await pauses only that function and throws if the promise rejects.",
            "fetch rejects only on network failure: always check response.ok before reading the body.",
            "Catch errors where you can respond, log details for yourself and show the user a clear message.",
            "Use Promise.all for independent requests, and serve pages over http://localhost while developing.",
          ],
          resources: [
            { title: "Using the Fetch API (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch", note: "Requests, responses and checking status" },
            { title: "Async/await (javascript.info)", url: "https://javascript.info/async-await", note: "Syntax and error handling" },
          ],
        },
        {
          id: "modules-and-organising-code",
          title: "Modules and organising code",
          objectives: [
            "Share code between files with export and import",
            "Load module scripts in the browser and explain how they differ from classic scripts",
            "Split an app into modules by responsibility",
          ],
          body: `Small scripts fit in one file. Real apps don't: a quiz app has question data, scoring rules, rendering, saving and event handling. Putting all of that in one file, or in several classic \`<script>\` tags that share global variables, leads to name collisions and to bugs that depend on the order the files load in. **Modules** solve this.

## export and import

An ES module is a JavaScript file with its own scope. Nothing inside it is visible to other files unless you **export** it, and other files must **import** what they use.

\`\`\`javascript
// scoring.js
export const PASS_MARK = 0.7;

export function scoreAnswers(questions, answers) {
  return questions.filter((q, i) => answers[i] === q.answer).length;
}

function helper() {
  // not exported: private to this file
}
\`\`\`

\`\`\`javascript
// main.js
import { scoreAnswers, PASS_MARK } from "./scoring.js";

const score = scoreAnswers(questions, answers);
console.log(score / questions.length >= PASS_MARK ? "Passed" : "Try again");
\`\`\`

These are **named exports**: the importing file uses the same names, in braces. You can rename on import with \`as\` (\`import { scoreAnswers as score } from "./scoring.js"\`) or import everything as one object (\`import * as scoring from "./scoring.js"\`).

A module can also have one **default export**, imported without braces under any name you choose: \`export default function render() {}\` and \`import render from "./render.js"\`. Many teams prefer named exports, because the same thing then has the same name everywhere and editors can find every use.

## Modules in the browser

Load the entry file with \`type="module"\`. It imports everything else:

\`\`\`html
<script type="module" src="main.js"></script>
\`\`\`

Module scripts behave differently from classic scripts:

- They are **deferred** automatically, so they run after the document has been parsed.
- They always run in **strict mode**.
- Their top-level variables are not globals. Other scripts can't see or overwrite them.
- Each module runs only once, however many files import it, and they all share that one instance.
- \`await\` is allowed at the top level.

Import paths in the browser are URLs: write \`"./scoring.js"\` with the \`./\` and the \`.js\` extension. A bare name like \`"lodash"\` doesn't work without extra setup, such as an import map or a build tool. And because modules are loaded with the same security rules as \`fetch\`, opening the page directly as a file usually fails; use a local web server.

:::warning Misconception: "an import is a copy of the exported variable"
An import is a live, read-only connection to the exporting module's variable. You can't assign to it (\`PASS_MARK = 0.5\` in main.js throws a \`TypeError\`), and if the exporting module changes its own variable, importers see the new value. To let other modules change something, export a function that changes it, as with the closures in Module 2.
:::

## Separation of concerns

The main benefit of modules is the chance to split code by **responsibility**, a principle called **separation of concerns**. A good split for an interactive app:

- **state.js:** the data and pure functions that update it, such as scoring and moving to the next question. No DOM and no storage, so you can test it anywhere.
- **render.js:** functions that turn state into elements. No business rules.
- **storage.js:** loading and saving with \`localStorage\` and JSON, including the defensive parsing from Module 3.
- **main.js:** the wiring. It loads saved state, sets up event listeners, and on each event calls state functions, then render and save.

When a score is wrong, you look in state.js. When the page looks wrong but the state is right, you look in render.js. When you later replace \`localStorage\` with a server, only storage.js changes.

## Modules in Node.js

Node.js supports the same \`import\` and \`export\` syntax in files ending in \`.mjs\`, and in \`.js\` files when the project's package.json contains \`"type": "module"\`. Recent versions can also detect the syntax in a \`.js\` file when no type is set, but stating the type is clearer. You'll also meet the older Node.js system, **CommonJS**, which uses \`require()\` and \`module.exports\`. Recognise it when you see it, but use ES modules in new code.`,
          keyTerms: [
            { term: "ES module", definition: "A JavaScript file with its own scope that shares values with export and import." },
            { term: "Named export", definition: "An export imported by its exact name in braces, such as import { score } from \"./a.js\"." },
            { term: "Default export", definition: "A module's single main export, imported without braces under any name." },
            { term: "Separation of concerns", definition: "Organising code so that each part has one clear responsibility." },
          ],
          exercise: {
            type: "classify",
            title: "Which module does it belong in?",
            prompt: "A quiz app is split into state.js (data and pure logic), render.js (DOM updates) and storage.js (saving and loading). Sort each function into the module where it belongs.",
            categories: ["state.js", "render.js", "storage.js"],
            items: [
              { text: "applyAnswer(state, choice): returns a new state with the answer recorded", category: "state.js" },
              { text: "scoreQuiz(questions, answers): counts the correct answers", category: "state.js" },
              { text: "isFinished(state): true when every question has been answered", category: "state.js" },
              { text: "renderQuestion(question): builds the elements for one question", category: "render.js" },
              { text: "showMessage(text): sets the status paragraph's textContent", category: "render.js" },
              { text: "loadProgress(): reads and safely parses saved JSON", category: "storage.js" },
              { text: "saveProgress(state): writes the state to localStorage as JSON", category: "storage.js" },
            ],
            explain:
              "Pure functions that compute new data belong in state.js, so they can be tested without a browser. Anything that touches the DOM belongs in render.js, and anything that touches localStorage belongs in storage.js. main.js then connects them.",
          },
          check: [
            {
              type: "single",
              prompt: "main.js has `import { total } from \"./cart.js\";` and later runs `total = 0;`. What happens?",
              options: [
                "TypeError, because imported bindings are read-only",
                "main.js's copy of total becomes 0",
                "total becomes 0 in cart.js too",
                "Nothing; the assignment is silently ignored",
              ],
              answer: 0,
              feedback: [
                "Correct: importers can read an exported variable but not assign to it.",
                "Imports aren't copies; they're live, read-only connections.",
                "Only cart.js itself can change its own variable.",
                "Modules are always strict mode, so this throws rather than failing silently.",
              ],
              explain: "An imported name is a read-only live binding. To allow changes, the exporting module should export a function that makes them.",
            },
            {
              type: "multi",
              prompt: "Which statements about `<script type=\"module\" src=\"main.js\">` are true? Select all that apply.",
              options: [
                "It runs after the document has been parsed, as if it had defer",
                "Its code runs in strict mode",
                "Its top-level const and let variables become properties of window",
                "It can import from \"./render.js\"",
              ],
              answers: [0, 1, 3],
              feedback: [
                "True: module scripts are deferred automatically.",
                "True: modules are always strict.",
                "False: module top-level variables are private to the module.",
                "True: relative paths with ./ and the extension work in the browser.",
              ],
              explain: "Module scripts are deferred, strict and scoped to their own file, and they share code through relative imports.",
            },
          ],
          takeaways: [
            "Each module has its own scope; share code explicitly with export and import.",
            "Load modules with type=\"module\": they are deferred, strict and don't create globals.",
            "Imports are live, read-only bindings, not copies.",
            "Split apps by responsibility: pure state logic, rendering, storage and wiring.",
          ],
          resources: [
            { title: "JavaScript modules (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules", note: "Exports, imports and browser loading" },
            { title: "Modules, introduction (javascript.info)", url: "https://javascript.info/modules-intro", note: "Core module features explained" },
          ],
        },
        {
          id: "errors-and-debugging",
          title: "Errors, try/catch and debugging",
          objectives: [
            "Identify common error types from their messages and stack traces",
            "Throw meaningful errors and catch only what you can handle",
            "Debug systematically with the console, breakpoints and the network panel",
          ],
          body: `Every program fails sometimes. The difference between a frustrating afternoon and a ten-minute fix is usually whether you can read what the error is telling you, and whether you have a method for finding the cause.

## Reading an error

An error in JavaScript is an object with a \`name\`, a \`message\` and a \`stack\`. The console shows all three:

\`\`\`
TypeError: Cannot read properties of undefined (reading 'title')
    at renderQuestion (render.js:12:31)
    at showNext (main.js:40:3)
    at HTMLButtonElement.<anonymous> (main.js:55:5)
\`\`\`

The first line says what went wrong. The **stack trace** below it lists the chain of function calls that led there, most recent first: line 12, column 31 of render.js, called from \`showNext\`, called from a click handler. Start at the top line that belongs to your code. Here, something passed \`undefined\` instead of a question to \`renderQuestion\`, perhaps because an index went past the end of the array.

## The common error types

| Type | Usually means | Example |
|---|---|---|
| \`SyntaxError\` | The code (or JSON) can't be parsed | A missing bracket; \`JSON.parse("{bad")\` |
| \`ReferenceError\` | A name doesn't exist or isn't ready yet | A typo in a variable name; the temporal dead zone |
| \`TypeError\` | A value is the wrong type for the operation | Reading a property of \`undefined\`; calling something that isn't a function; assigning to a \`const\` |
| \`RangeError\` | A number is outside the allowed range | \`new Array(-1)\`; \`(1).toFixed(200)\` |

## Throwing your own errors

When your function receives input it can't work with, \`throw\` an error rather than returning a strange value. Use \`Error\` or a more specific built-in type, with a message that says what was expected:

\`\`\`javascript
function setVolume(level) {
  if (typeof level !== "number") {
    throw new TypeError("Volume must be a number");
  }
  if (level < 0 || level > 100) {
    throw new RangeError(\`Volume must be 0 to 100, got \${level}\`);
  }
  // ...
}
\`\`\`

Throw \`Error\` objects, not strings. \`throw "bad volume"\` works, but a string has no stack trace and no type for \`catch\` code to check.

## try, catch and finally

\`try\` runs code; if it throws, control jumps to \`catch\` with the error; \`finally\` runs afterwards either way. Two limits are worth knowing. \`try/catch\` only catches errors thrown while the \`try\` block is running, including awaited promises inside an async function. A callback that runs later, such as a timer callback, isn't covered by a \`try\` that has already finished.

:::warning Misconception: "wrapping code in try/catch makes it safe"
A \`catch\` that ignores the error doesn't fix anything. It hides the symptom, and the program carries on in a broken state that is harder to debug. Catch errors at **boundaries** where you can respond sensibly: user input, network requests and stored data. Let programming mistakes, such as a \`TypeError\` from a typo, surface loudly so you can fix them. If a catch block can't handle a particular error, re-throw it with \`throw error\`.
:::

## A debugging method

This is the same method as [Systematic debugging](#/learn/programming-fundamentals/systematic-debugging) in Programming Fundamentals, applied with the browser's tools.

1. **Reproduce** the bug reliably, and note the exact steps.
2. **Read** the error message and stack trace, starting at the first line in your code.
3. **Form a hypothesis**: "the index goes past the last question".
4. **Inspect** to test it. Use \`console.log\` for quick checks, or \`console.table\` for arrays of objects. Better still, set a **breakpoint**: in the developer tools' Sources (or Debugger) panel, click a line number, then repeat the action. Execution pauses on that line, and you can inspect every variable and step through the code one line at a time. Writing \`debugger;\` in your code does the same when the developer tools are open.
5. **Fix** the cause, not the symptom, then **verify** with the original steps and nearby cases.

For \`fetch\` problems, open the **Network** panel. It shows every request, its status code and the exact response body, which tells you immediately whether the server returned what you expected. For layout or rendering issues, the **Elements** panel shows the live DOM and which classes are applied.`,
          keyTerms: [
            { term: "Stack trace", definition: "The list of function calls that led to an error, most recent first, with file and line numbers." },
            { term: "Breakpoint", definition: "A marked line where the debugger pauses execution so you can inspect variables." },
            { term: "Re-throw", definition: "Throwing a caught error again because this code can't handle it." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Throw and catch the right errors",
            prompt: `Fix both functions.

\`parseQuantity(text)\`:
- throws a \`TypeError\` if \`text\` is not a string (that's a programming mistake)
- throws a \`RangeError\` unless the text is a whole number from 1 to 99 (\`"2.5"\`, \`"0"\`, \`"abc"\` and \`""\` are all invalid)
- otherwise returns the number

\`checkQuantity(text)\` returns \`{ ok: true, value }\` for valid input, or \`{ ok: false, message }\` with the RangeError's message for invalid input. It must **re-throw** any other kind of error rather than hiding it.`,
            starter: `function parseQuantity(text) {
  const value = parseInt(text);
  if (value < 1 || value > 99) {
    throw "Invalid quantity";
  }
  return value;
}

function checkQuantity(text) {
  try {
    return { ok: true, value: parseQuantity(text) };
  } catch {
    return { ok: false, message: "Something went wrong" };
  }
}
`,
            solution: `function parseQuantity(text) {
  if (typeof text !== "string") {
    throw new TypeError("Quantity must be text");
  }
  const value = Number(text);
  if (text.trim() === "" || !Number.isInteger(value) || value < 1 || value > 99) {
    throw new RangeError("Quantity must be a whole number from 1 to 99");
  }
  return value;
}

function checkQuantity(text) {
  try {
    return { ok: true, value: parseQuantity(text) };
  } catch (error) {
    if (error instanceof RangeError) {
      return { ok: false, message: error.message };
    }
    throw error;
  }
}
`,
            tests: [
              { name: "\"3\" gives 3", check: "parseQuantity('3') === 3" },
              { name: "\"2.5\" throws a RangeError", check: "(() => { try { parseQuantity('2.5'); return false; } catch (e) { return e instanceof RangeError; } })()" },
              { name: "\"0\" and \"100\" throw RangeErrors", check: "['0', '100'].every((t) => { try { parseQuantity(t); return false; } catch (e) { return e instanceof RangeError; } })" },
              { name: "\"abc\" and \"\" throw RangeErrors", check: "['abc', ''].every((t) => { try { parseQuantity(t); return false; } catch (e) { return e instanceof RangeError; } })" },
              { name: "a number instead of text throws a TypeError", check: "(() => { try { parseQuantity(5); return false; } catch (e) { return e instanceof TypeError; } })()" },
              { name: "checkQuantity returns ok for valid input", check: "(() => { const r = checkQuantity('7'); return r.ok === true && r.value === 7; })()" },
              { name: "checkQuantity reports the RangeError message", check: "(() => { let m; try { parseQuantity('100'); } catch (e) { m = e.message; } const r = checkQuantity('100'); return r.ok === false && typeof m === 'string' && m.length > 0 && r.message === m; })()" },
              { name: "checkQuantity re-throws other errors", check: "(() => { try { checkQuantity(42); return false; } catch (e) { return e instanceof TypeError; } })()" },
            ],
            hints: [
              "Check typeof text first, then convert with Number and test Number.isInteger and the range.",
              "Remember Number(\"\") is 0, so reject empty text explicitly or rely on the range check.",
              "In checkQuantity, use catch (error) and test error instanceof RangeError; otherwise throw error.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which error type does `const total = 5; total = 6;` throw?",
              options: ["TypeError", "SyntaxError", "ReferenceError", "RangeError"],
              answer: 0,
              feedback: [
                "Correct: \"Assignment to constant variable\" is a TypeError.",
                "The code parses fine; the problem only appears when the assignment runs.",
                "total exists and is initialised, so it isn't a ReferenceError.",
                "No number is out of range here.",
              ],
              explain: "A const binding can't be reassigned, and JavaScript reports the attempt as a TypeError.",
            },
            {
              type: "scenario",
              scenario: "A teammate wraps the whole start-up function in `try { ... } catch (e) {}` because the app \"sometimes shows a blank screen\". The blank screen still happens, but now nothing appears in the console.",
              prompt: "What should they do instead?",
              options: [
                "Remove the empty catch, read the error, and catch only where it can recover",
                "Add a second try/catch around the first so that any missed errors are caught",
                "Replace catch with finally, which ignores the error more cleanly and keeps the app running",
                "Reload the page automatically whenever an error occurs, so users never see the blank screen",
              ],
              answer: 0,
              feedback: [
                "Correct: the error message and stack trace are the most useful evidence they have, and the empty catch threw them away.",
                "More catching hides more information; it doesn't fix the cause.",
                "finally doesn't handle errors; without catch, the error would propagate (which would at least be visible).",
                "Reloading hides the symptom and may loop forever.",
              ],
              explain: "An empty catch turns a visible, debuggable failure into a silent one. Find the cause from the error, and catch only where recovery is possible.",
            },
          ],
          takeaways: [
            "Read the error type and message first, then follow the stack trace to the first line in your code.",
            "Throw Error objects with specific types and clear messages, never plain strings.",
            "Catch errors at boundaries where you can recover; re-throw what you can't handle and never swallow errors silently.",
            "Debug by reproducing, reading, hypothesising, inspecting with breakpoints or logs, fixing and verifying.",
          ],
          resources: [
            { title: "Error (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error", note: "Error objects and built-in error types" },
            { title: "Error handling, \"try...catch\" (javascript.info)", url: "https://javascript.info/try-catch", note: "try, catch, finally and re-throwing" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "This code runs: `console.log(\"start\"); setTimeout(() => console.log(\"timeout\"), 0); console.log(\"middle\"); Promise.resolve().then(() => console.log(\"first\")).then(() => console.log(\"second\")); console.log(\"end\");` Put the printed lines in order.",
            items: ["start", "middle", "end", "first", "second", "timeout"],
            explain: "Synchronous code finishes first (start, middle, end). Then the microtask queue runs both promise callbacks, including the one queued by the first. The timer callback is an ordinary task and runs last.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "The page shows \"undefined\" instead of the user's name. Click the faulty line.",
            code: `async function showUser(id) {
  const response = await fetch(\`/api/users/\${id}\`);
  if (!response.ok) throw new Error(\`Status \${response.status}\`);
  const user = response.json();
  nameEl.textContent = user.name;
}`,
            answerLine: 4,
            fix: "  const user = await response.json();",
            explain: "response.json() returns a promise. Without await, user is a Promise object, and user.name is undefined.",
          },
          {
            type: "scenario",
            scenario: "A weather widget uses `try { const res = await fetch(url); const data = await res.json(); show(data); } catch { showError(); }`. When the weather service returns 404 with the JSON body `{\"error\":\"city not found\"}`, the widget shows \"undefined°C\" instead of the error message.",
            prompt: "Why isn't the catch block running?",
            options: [
              "fetch fulfils on a 404 and the JSON is valid, so nothing throws; check res.ok",
              "catch blocks don't work with await; use .catch() on the fetch promise instead",
              "json() swallows errors from the server",
              "The catch block needs an error parameter, as in catch (error), before it can run",
            ],
            answer: 0,
            feedback: [
              "Correct: nothing in the try block failed, as far as JavaScript can tell. Check res.ok and throw if it's false.",
              "try/catch works with await; rejected promises throw at the await.",
              "json() parsed the body successfully because it was valid JSON.",
              "The parameter is optional; catch {} still runs on errors.",
            ],
            explain: "An HTTP error status isn't a JavaScript error. Without checking res.ok, the code treats the error body as weather data.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Fill the blank so `response` holds the Response object rather than a promise.",
            code: "const response = ____ fetch(\"/data/questions.json\");",
            accept: ["await"],
            explain: "await pauses the async function until the promise settles and gives you its value, the Response.",
          },
          {
            type: "multi",
            prompt: "Which statements about ES modules are true? Select all that apply.",
            options: [
              "A module's top-level variables are private unless exported",
              "A module imported by three files runs its code three times",
              "An imported variable can be reassigned by the importing file",
              "In the browser, import paths like \"./state.js\" include the ./ and the extension",
            ],
            answers: [0,3],
            feedback: [
              "True: each module has its own scope.",
              "False: each module runs only once, however many files import it, and they all share that one instance.",
              "False: imports are read-only live bindings.",
              "True: browser import paths are URLs.",
            ],
            explain: "Modules have private scope, load deferred, share read-only live bindings and use URL-style paths in the browser.",
          },
          {
            type: "single",
            prompt: "`const cfg = undefined; cfg.theme;` throws which error type?",
            options: ["TypeError", "ReferenceError", "SyntaxError", "RangeError"],
            answer: 0,
            feedback: [
              "Correct: reading a property of undefined is an operation undefined doesn't support.",
              "cfg exists; it just holds undefined. ReferenceError is for names that don't exist.",
              "The code parses correctly.",
              "No number is out of range.",
            ],
            explain: "Reading a property of undefined or null throws a TypeError, such as \"Cannot read properties of undefined\".",
          },
          {
            type: "single",
            prompt: "What does this do? `try { setTimeout(() => { throw new Error(\"late\"); }, 100); } catch (e) { console.log(\"caught\"); }`",
            options: [
              "Not caught: the try block has finished before the timer callback throws",
              "It prints \"caught\" after 100 ms",
              "It prints \"caught\" immediately",
              "setTimeout refuses callbacks that can throw",
            ],
            answer: 0,
            feedback: [
              "Correct: the callback runs later, outside the try block, so the error is reported as uncaught.",
              "By then the try/catch is long gone; it only covers code running while the try block executes.",
              "Nothing throws while the try block is running; scheduling the timer succeeds.",
              "Any function can be a timer callback.",
            ],
            explain: "try/catch only covers code that runs during the try block (and awaited promises in async functions). Callbacks that run later need their own error handling.",
          },
          {
            type: "short",
            prompt: "Describe, in three or four sentences, how you would track down a bug where clicking \"Next\" sometimes shows a blank question.",
            modelAnswer:
              "First I would reproduce it reliably, noting exactly which steps cause it, such as clicking Next on the last question. Then I would read any error and its stack trace in the console, starting at the first line in my own code. I would form a hypothesis, for example that the question index goes past the end of the array, and test it by setting a breakpoint in the Next handler and inspecting the index and the array length. After fixing the cause, I would repeat the original steps and nearby cases to verify the fix.",
            keyPoints: [
              "Reproduce the bug reliably",
              "Read the error message and stack trace",
              "Form a hypothesis and inspect values with breakpoints or logging",
              "Fix the cause and verify with the original steps",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Flashcard quiz app",
    brief: `A study group wants a flashcard quiz that runs in the browser with no back end or sign-up. Learners work through a deck one card at a time, choose an answer, see immediately whether they were right, and get a summary at the end. They also want to add their own cards, and to close the tab and pick up where they left off.

Build it with HTML, CSS and plain JavaScript modules, with no frameworks or libraries. Start with a deck of at least eight cards stored in a \`deck.json\` file and loaded with \`fetch\`. Each card has a prompt, the correct answer and two or three wrong answers.

Structure the code the way Module 5 recommends:

- **state.js:** the state object and pure functions that update it (answer a card, go to the next card, restart, add a card, compute the score)
- **render.js:** functions that draw the current state into the page
- **storage.js:** saving and loading progress with \`localStorage\` and JSON
- **main.js:** loads the deck and saved state, sets up event listeners, and on each event updates the state, re-renders and saves

## Setting up

Make a project folder for \`index.html\`, \`styles.css\`, \`deck.json\` and the four modules. Module scripts don't load from \`file://\` addresses in most browsers, so serve the folder from a local web server while you work. You ran files with Node.js in Module 1, so you can use this small server. Save it as \`serve.mjs\` in the project folder:

\`\`\`javascript
// serve.mjs: run with  node serve.mjs  then open http://localhost:8000
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" };

createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const file = join(process.cwd(), normalize(path === "/" ? "/index.html" : path));
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404).end("Not found");
  }
}).listen(8000, "localhost", () => console.log("Open http://localhost:8000 (Ctrl+C to stop)"));
\`\`\`

Open a terminal in the project folder, run \`node serve.mjs\` and open http://localhost:8000 in your browser. Press Ctrl+C in the terminal to stop the server. If you have Python 3 instead, \`python3 -m http.server 8000 --bind 127.0.0.1\` does the same job. After each change, save the file and reload the page, with the developer tools console open so you see errors as soon as they happen.

## Starter CSS

The requirements need visible states for right and wrong answers and a focus outline keyboard users can see. This stylesheet provides them. Link it from \`index.html\` with \`<link rel="stylesheet" href="styles.css">\`, then add the classes from render.js with \`classList\`, as in Module 4:

\`\`\`css
.choice { display: block; width: 100%; margin: 0.5rem 0; padding: 0.75rem; border: 2px solid #5f6368; border-radius: 6px; background: #fff; color: #1a1a1a; font: inherit; text-align: left; }
.choice.is-correct { border-color: #1e7b34; background: #e6f4ea; }
.choice.is-incorrect { border-color: #b3261e; background: #fdecea; }
.choice:disabled { cursor: default; }
button:focus-visible, input:focus-visible { outline: 3px solid #1a5fb4; outline-offset: 2px; }
\`\`\`

Colour alone isn't enough, so also add text such as "Correct" or "Incorrect" to the chosen button or the status message.`,
    requirements: [
      "main.js loads the starting deck from deck.json with fetch and await, shows a loading message while it waits, checks response.ok, and uses try/catch to show an error message if loading fails.",
      "The app shows one card at a time: its prompt, its answer choices as real <button> elements, and its position, such as \"Question 3 of 10\".",
      "Choosing an answer marks it correct or incorrect both visually and in text, disables the other choices for that card, and updates the score.",
      "A Next button moves to the next card; after the last card, a summary shows the score as a number and a percentage, with a Restart button.",
      "All app data lives in one state object, and every state update is a pure function in state.js that returns a new object without mutating its input.",
      "Answer clicks are handled by a single delegated listener on the choices container, using data-* attributes to identify the choice.",
      "Keyboard users can answer with the number keys 1 to 4, move on with Enter when Next is available, and reach every control with Tab. Shortcuts are ignored while focus is in a form field, and one press of Enter on a focused button advances only one card (let the button's own click handle it).",
      "An \"Add a card\" form with labelled fields validates its input (no empty fields, and the correct answer may not repeat a wrong answer), uses preventDefault, and adds the card to the deck.",
      "Progress (current card, answers given and custom cards) and the best score are saved to localStorage and restored on reload; missing or corrupted saved data falls back to a fresh start without errors.",
      "All text that comes from cards or users is displayed with textContent or text nodes; innerHTML is never used with that text.",
      "Feedback (correct, incorrect, form errors) is also written to an aria-live region so screen reader users hear it.",
    ],
    milestones: [
      {
        id: "markup-data-and-modules",
        title: "Markup, data and modules",
        description: "Create index.html with the main areas (card, choices, Next button, status message, summary and the add-card form), a deck.json file with at least eight cards, and main.js loaded with type=\"module\" that fetches the deck.",
        checks: [
          "The page loads over http://localhost with no errors in the console",
          "Logging the deck from main.js shows at least eight cards, each with a prompt, an answer and wrong answers",
          "Every form field has a <label> connected with for and id",
        ],
      },
      {
        id: "pure-state-logic",
        title: "Pure state logic",
        description: "Write state.js: createInitialState(deck), answerCard(state, choice), nextCard(state), restart(state), addCard(state, card) and score(state). None of them may touch the DOM or localStorage.",
        checks: [
          "Calling each function returns a new object, and a JSON.stringify snapshot of the input is unchanged afterwards",
          "Answering twice on the same card has no further effect",
          "score(state) returns the number of correct answers so far",
        ],
      },
      {
        id: "render-and-events",
        title: "Rendering and events",
        description: "Write render.js to draw the current card, choices, score and summary from the state. In main.js, add one delegated click listener for the choices, a Next button handler, and a Restart handler, each following event, then state update, then render.",
        checks: [
          "You can complete the whole deck with the mouse and see a correct summary",
          "After answering with the keyboard, focus is on a control in the quiz (such as Next), never lost to the page body",
          "Choices for an answered card are disabled and the correct one is highlighted",
          "Searching your code for innerHTML finds no use with card or user text",
        ],
      },
      {
        id: "add-card-form",
        title: "Adding cards",
        description: "Handle the add-card form's submit event: prevent the reload, read the fields with FormData, validate them, show errors in the live region, and dispatch an add-card update when the input is valid.",
        checks: [
          "Submitting with an empty field shows an error message and adds nothing",
          "A valid new card appears in the deck and the total in \"Question X of Y\" increases",
          "The page never reloads when the form is submitted",
        ],
      },
      {
        id: "persistence-keyboard-and-polish",
        title: "Persistence, keyboard support and polish",
        description: "Save the state and best score after every change, load them defensively at start-up, add the keyboard shortcuts, and check the app with keyboard only.",
        checks: [
          "Reloading mid-quiz resumes at the same card with the same score",
          "Corrupted saved data leads to a fresh start with no console errors",
          "The whole quiz can be completed using only the keyboard",
        ],
      },
    ],
    testCases: [
      {
        name: "Deck fails to load",
        steps: "Temporarily rename deck.json, clear the app's saved data, then reload the page.",
        expected: "An error message appears on the page and is announced, and the console shows no uncaught errors.",
      },
      {
        name: "Answering correctly",
        steps: "Start a fresh quiz. Click the correct choice on the first card.",
        expected: "The choice is marked as correct in colour and in text, the other choices are disabled, the score shows 1, the live region announces the result, and Next becomes available.",
      },
      {
        name: "Resuming after a reload",
        steps: "Answer the first two cards (one right, one wrong), move to the third card, then reload the page.",
        expected: "The quiz reopens on card 3 of the deck with a score of 1, and the earlier answers are still recorded.",
      },
      {
        name: "Corrupted saved data",
        steps: "In the developer tools console, overwrite your app's saved key with invalid JSON, for example localStorage.setItem(\"flashcards\", \"{oops\"), then reload.",
        expected: "The app starts a fresh quiz and the console shows no uncaught errors.",
      },
      {
        name: "HTML in a custom card",
        steps: "Add a card whose prompt is <img src=x onerror=alert(1)> with valid answers, then go to that card.",
        expected: "The prompt appears on the page as literal text, and no alert box appears.",
      },
      {
        name: "Invalid new card",
        steps: "Fill in the add-card form with the same text for the correct answer and one wrong answer, then press Enter.",
        expected: "An error message explains the problem, the entered text stays in the form, no card is added, and the page doesn't reload.",
      },
      {
        name: "Keyboard only",
        steps: "Without using the mouse, answer three cards using the number keys and Enter, then Tab to the Restart button on the summary and activate it.",
        expected: "Every step works, focus is always visible, and Restart returns to the first card with a score of 0.",
      },
    ],
    rubric: [
      {
        criterion: "Correct behaviour",
        levels: {
          excellent: "Every requirement and test case passes, including edge cases such as answering twice, the last card and an empty deck of custom cards.",
          proficient: "The quiz, scoring, adding cards and persistence work in normal use, with minor gaps in edge cases.",
          developing: "The basic quiz works, but scoring, persistence or adding cards is missing or unreliable.",
        },
      },
      {
        criterion: "Code structure and state management",
        levels: {
          excellent: "Clear modules with single responsibilities; one state object; pure, non-mutating update functions; render draws only from state.",
          proficient: "Modules and a central state object are used, with occasional mixing of concerns or a small amount of mutation.",
          developing: "Most logic is in one file, or data is read back from the DOM instead of kept in state.",
        },
      },
      {
        criterion: "Safety and robustness",
        levels: {
          excellent: "All untrusted text uses textContent; saved data is parsed with try/catch and shape checks; form input is validated; a failed deck load shows a clear error; no uncaught errors in any test case.",
          proficient: "Text is rendered safely and saved data is parsed defensively, with minor gaps in validation.",
          developing: "innerHTML is used with card or user text, or bad saved data can crash the app.",
        },
      },
      {
        criterion: "Accessibility and user experience",
        levels: {
          excellent: "Fully keyboard operable with visible focus; labelled form fields; results and errors announced through an aria-live region; feedback never relies on colour alone.",
          proficient: "Keyboard operable with labelled fields, with one or two gaps such as missing announcements.",
          developing: "Some controls can't be reached or used with the keyboard, or form fields lack labels.",
        },
      },
    ],
    estimatedMinutes: 420,
    stretch: [
      "Add a Retry button that loads the deck again after a failed request, without reloading the page.",
      "Shuffle the deck without mutating it, and offer to replay only the cards answered incorrectly.",
      "Support several named decks, each with its own saved progress and best score.",
      "Let learners export their custom cards as JSON text and import them again, validating the imported data.",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A study timer restores the break length with `const breakMins = Number(localStorage.getItem(\"breakMins\")) || 5;`. A user who switched breaks off (0 minutes) gets 5-minute breaks every time they return.",
        prompt: "What is the cause, and what is a correct version?",
        options: [
          "0 is falsy, so || swaps it for 5; test for null, then convert with Number",
          "localStorage can't store the number 0, so save the setting as the text \"off\" instead",
          "Number() turns the saved \"0\" into NaN, so use parseInt to convert it instead",
          "0 is falsy, so || swaps it for 5; just replace || 5 with ?? 5 in the same line",
        ],
        answer: 0,
        feedback: [
          "Correct: for example, const saved = localStorage.getItem(\"breakMins\"); const breakMins = saved === null ? 5 : Number(saved);",
          "localStorage stores the string \"0\" perfectly well; the problem is how it's read back.",
          "Number(\"0\") is 0, not NaN. The problem is that 0 is falsy.",
          "Number(null) is 0, not null, so ?? never supplies the default, and a user with nothing saved gets 0-minute breaks. Test the raw getItem result for null instead.",
        ],
        explain: "0 is falsy, so || replaces it. Test for null (nothing saved) explicitly, or use ?? on a value that is null when missing.",
      },
      {
        type: "single",
        prompt: "Which of these expressions is true?",
        options: [
          "Number.isNaN(Number(\"abc\"))",
          "null === undefined",
          "\"1\" === 1",
          "NaN === NaN",
        ],
        answer: 0,
        feedback: [
          "Correct: Number(\"abc\") is NaN, and Number.isNaN detects it.",
          "Strict equality compares types, and null and undefined are different types. (Only == treats them as equal.)",
          "A string and a number are never strictly equal.",
          "NaN is not equal to anything, including itself.",
        ],
        explain: "=== never converts types, and NaN never equals itself, so Number.isNaN is the reliable NaN test.",
      },
      {
        type: "single",
        prompt: "What does this print? `const fns = []; for (var i = 0; i < 3; i++) { fns.push(() => i); } console.log(fns[0]());`",
        options: ["3", "0", "undefined", "It throws a ReferenceError"],
        answer: 0,
        feedback: [
          "Correct: var creates one shared i, which is 3 by the time any function runs.",
          "That's what let would give, because each iteration would have its own i.",
          "i exists and has been assigned; closures read its current value.",
          "var i is visible throughout the function or script, so there's no ReferenceError.",
        ],
        explain: "Closures keep a live link to the variable. With var there is only one i, and after the loop it is 3.",
      },
      {
        type: "code",
        language: "javascript",
        prompt: "`handleClick` is a function. Fill the blank so the browser calls it on every click, rather than calling it once now.",
        code: "button.addEventListener(\"click\", ____);",
        accept: ["handleClick", "() => handleClick()", "(event) => handleClick(event)", "event => handleClick(event)", "(e) => handleClick(e)", "e => handleClick(e)", "() => { handleClick(); }", "() => { handleClick() }", "(event) => { handleClick(event); }", "(e) => { handleClick(e); }", "(event) => { handleClick(event) }", "(e) => { handleClick(e) }", "(evt) => handleClick(evt)", "evt => handleClick(evt)", "function () { handleClick(); }", "function () { handleClick() }", "function (event) { handleClick(event); }", "function (event) { handleClick(event) }", "function (e) { handleClick(e); }", "function (e) { handleClick(e) }"],
        explain: "Pass the function itself, without parentheses. handleClick() would run immediately and pass its return value as the listener.",
      },
      {
        type: "single",
        prompt: "Which call sorts `players` by score, highest first, without changing the original array?",
        options: [
          "[...players].sort((a, b) => b.score - a.score)",
          "players.sort((a, b) => b.score - a.score)",
          "[...players].sort()",
          "players.map((p) => p.score).sort().reverse()",
        ],
        answer: 0,
        feedback: [
          "Correct: copy first, then sort with a descending numeric comparator.",
          "Right order, but sort mutates players in place.",
          "Without a comparator, sort converts the objects to strings, which doesn't compare scores at all.",
          "That gives scores, not players, and default sort compares numbers as text.",
        ],
        explain: "sort mutates and compares text by default. Copy with spread and pass (a, b) => b.score - a.score.",
      },
      {
        type: "debug",
        language: "javascript",
        prompt: "`countByTopic(results)` should return a tally such as `{ arrays: 2, dom: 1 }`. Instead, running it in a module throws `TypeError: Cannot create property 'arrays' on number '0'`. Click the faulty line.",
        code: `function countByTopic(results) {
  return results.reduce((counts, r) => {
    counts[r.topic] = (counts[r.topic] ?? 0) + 1;
    return counts;
  }, 0);
}`,
        answerLine: 5,
        fix: "  }, {});",
        explain: "The starting value has to match the kind of result you want. A tally is an object, so start from {}. Starting from 0 makes the accumulator a number, and modules (which run in strict mode) refuse to add properties to a number.",
      },
      {
        type: "multi",
        prompt: "You run `JSON.parse(JSON.stringify(record))` on `{ id: 7, created: new Date(), note: undefined, format() {} }`. Which statements about the result are true? Select all that apply.",
        options: [
          "id is still the number 7",
          "created is now a string, not a Date",
          "note is missing",
          "format is still a working method",
        ],
        answers: [0, 1, 2],
        feedback: [
          "True: numbers survive JSON unchanged.",
          "True: dates are written as ISO strings and parsed back as strings.",
          "True: properties holding undefined are left out.",
          "False: functions can't be represented in JSON, so format is dropped.",
        ],
        explain: "JSON keeps strings, numbers, booleans, null, arrays and plain objects. Dates become strings, and undefined and functions are dropped.",
      },
      {
        type: "single",
        prompt: "In a delegated click handler on a list, why use `event.target.closest(\"button[data-action]\")` instead of `event.target`?",
        options: [
          "The click may start on an icon inside the button, so walk up to the button",
          "event.target is always the list itself, so it never identifies which button",
          "closest stops the click event from bubbling past the button up to the list itself",
          "event.target is null whenever the click lands on an icon inside the button element",
        ],
        answer: 0,
        feedback: [
          "Correct: closest finds the nearest matching ancestor, or null if the click wasn't on an action button.",
          "That describes event.currentTarget. event.target is where the click started.",
          "closest doesn't affect bubbling or propagation. It only searches up from an element through its ancestors.",
          "event.target is the icon element itself, not null. That is why you walk up from it with closest.",
        ],
        explain: "event.target is the innermost element clicked. closest walks up from there to the element you actually care about.",
      },
      {
        type: "fill",
        prompt: "An element has the attribute `data-card-id=\"12\"`. In JavaScript you read it as element.dataset.____.",
        accept: ["cardId", "cardId;"],
        caseSensitive: true,
        explain: "dataset converts data-* names from dash-separated to camelCase, so data-card-id becomes dataset.cardId. The value is the string \"12\".",
      },
      {
        type: "scenario",
        scenario: "A leaderboard shows player names with `row.innerHTML = \"<td>\" + player.name + \"</td><td>\" + player.score + \"</td>\";`. Players choose their own names.",
        prompt: "What is the safest way to fix this?",
        options: [
          "Create the two <td> elements with createElement and set each one's textContent",
          "Remove any <script> tags from the name before using innerHTML",
          "Limit names to 20 characters",
          "Use innerText instead of innerHTML on the row, keeping the same string",
        ],
        answer: 0,
        feedback: [
          "Correct: the structure is built from elements, and the names are only ever treated as text.",
          "Attacks don't need <script> tags; attributes like onerror run code too. Filtering is easy to get wrong.",
          "A length limit doesn't make text safe: it isn't escaping, short payloads exist, and <img src=x onerror=alert(1)> is only 28 characters.",
          "That would display the <td> tags as literal text instead of creating cells.",
        ],
        explain: "Build structure with createElement and put untrusted text in with textContent. Never mix untrusted text into innerHTML.",
      },
      {
        type: "order",
        prompt: "Put the steps of a robust async data-loading function in order.",
        items: [
          "Show a loading message",
          "await fetch(url)",
          "Check response.ok and throw an error if it is false",
          "await response.json()",
          "Render the data and clear the loading message",
        ],
        explain: "Show progress first, wait for the response, check its status before reading the body, parse the JSON, and only then render. A try/catch around these steps shows an error message if any of them fails.",
      },
      {
        type: "scenario",
        scenario: "A dashboard fetches `/api/stats`. When the server is overloaded it returns 500 with a JSON body `{\"error\":\"busy\"}`, and the dashboard shows \"undefined visitors\" with no error message.",
        prompt: "What change makes the dashboard show its error message?",
        options: [
          "Check response.ok after the fetch and throw an Error if it is false",
          "Wrap the fetch in a second try/catch",
          "Use response.text() instead of response.json() so the error body is read",
          "Add a .catch to the fetch call, because fetch rejects on a 500 status",
        ],
        answer: 0,
        feedback: [
          "Correct: a 500 response is a completed request, so you must turn the bad status into an error yourself; then the catch block runs.",
          "Nothing throws, so more try/catch blocks won't help.",
          "The body is valid JSON; reading it as text doesn't change the logic error.",
          "fetch doesn't reject on HTTP error statuses, so that catch would never run.",
        ],
        explain: "fetch fulfils for any completed request. Checking response.ok converts HTTP failures into errors your existing error handling can catch.",
      },
      {
        type: "single",
        prompt: "You open index.html by double-clicking it. The console shows an error saying main.js, loaded with `<script type=\"module\">`, was blocked. What is the right fix?",
        options: [
          "Run a local web server in the project folder and load the page from http://localhost",
          "Remove type=\"module\" and keep the import statements in main.js as they are",
          "Move the script tag to the end of the body",
          "Rename main.js to main.mjs",
        ],
        answer: 0,
        feedback: [
          "Correct: module scripts follow the same request rules as fetch, which most browsers don't allow from file:// pages.",
          "Classic scripts can't use import statements, so main.js would fail with a SyntaxError.",
          "Position doesn't change how the browser treats file:// requests.",
          "The extension doesn't change where the page was loaded from.",
        ],
        explain: "Browsers apply request security rules to module scripts. Serving over http://localhost avoids file:// restrictions.",
      },
      {
        type: "short",
        prompt: "Explain why `setTimeout(showMessage, 0)` does not run showMessage immediately, even though the delay is 0.",
        modelAnswer:
          "setTimeout asks the host to queue the callback after at least the given delay, so after 0 ms showMessage is placed in the task queue. The event loop only takes a queued callback once the currently running code has finished, and promise callbacks (microtasks) run before it too. So showMessage runs after the rest of the current code, never in the middle of it.",
        keyPoints: [
          "The delay is a minimum; the callback is queued, not run",
          "Queued callbacks only run once the current code has finished",
          "Microtasks such as promise callbacks run before timer callbacks",
        ],
      },
      {
        type: "multi",
        prompt: "A helper module must work unchanged in the browser and in Node.js. Which of these can it use without checking which environment it runs in? Select all that apply.",
        options: ["JSON.parse", "Promise.all", "document.title", "process.env"],
        answers: [0, 1],
        feedback: [
          "Yes: JSON is part of the language, so every engine has it.",
          "Yes: promises are defined by the language, not by a host.",
          "No: document comes from the browser; Node.js has no page to describe.",
          "No: process is a Node.js API; browsers don't provide it.",
        ],
        explain: "Code that has to run anywhere should stick to the language's own built-ins. document belongs to browsers and process to Node.js.",
      },
    ],
  },
};
