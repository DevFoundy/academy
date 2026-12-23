export default {
  id: "programming-fundamentals",
  version: 1,
  status: "published",
  title: "Programming Fundamentals",
  subtitle: "Think like a programmer and write your first real programs",
  summary:
    "Learn how programs work, from values and decisions to loops, functions and collections, by writing and debugging real JavaScript in your browser.",
  description: `Programming is the skill of turning a problem into precise steps a computer can follow. This course teaches the ideas that every programming language shares: values and variables, decisions, repetition, functions, collections of data, and the habits that let you find and fix mistakes.

You will learn by writing code. JavaScript is the vehicle, because it already runs in your web browser and needs nothing installed. Every lesson explains *why* things work the way they do and corrects a common beginner misconception, and nearly every lesson asks you to write, predict or fix real code that is checked automatically. Along the way you will see how other languages, such as Python, handle the same ideas, so what you learn transfers.

The course ends with a capstone: a grade-book program built from small, tested functions working on arrays and objects.`,
  school: "programming",
  level: "beginner",
  audience: "Complete beginners who have never programmed, or who copied code before without really understanding it.",
  updated: "2026-12",
  tags: ["programming", "javascript", "beginner", "variables", "conditions", "loops", "functions", "arrays", "objects", "debugging", "algorithms"],
  skills: [
    "Break a problem into steps and express them as an algorithm",
    "Work with numbers, strings, booleans and type conversion in JavaScript",
    "Control a program with conditions and loops",
    "Write reusable functions that take parameters and return values",
    "Store and process data with arrays and objects, including map, filter and reduce",
    "Read error messages and stack traces and debug systematically",
    "Write readable code with clear names, small functions and useful comments",
  ],
  objectives: [
    "Explain what a program is and why computers follow instructions exactly",
    "Predict the result of expressions, including surprising type conversions",
    "Write conditions and loops that are correct at their boundaries",
    "Design small functions that return values instead of only printing them",
    "Process lists of records with loops and with map, filter and reduce",
    "Find bugs with a repeatable method rather than by guessing",
    "Build a complete small program from tested functions",
  ],
  prerequisites: {
    courses: [],
    knowledge: ["Comfortable using a web browser and typing", "Basic arithmetic, including percentages"],
  },
  resources: [
    { title: "JavaScript Guide (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", note: "The official-style reference guide to the language, from grammar to functions and collections" },
    { title: "The Modern JavaScript Tutorial", url: "https://javascript.info/", note: "A free, thorough tutorial that goes deeper on every topic in this course" },
    { title: "JavaScript error reference (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors", note: "Explanations of the error messages you will meet" },
    { title: "Algorithm (Wikipedia)", url: "https://en.wikipedia.org/wiki/Algorithm", note: "Background on algorithms as precise step-by-step procedures" },
  ],
  glossary: [
    { term: "Program", definition: "A sequence of instructions that a computer carries out exactly as written." },
    { term: "Algorithm", definition: "A finite, precise sequence of steps that turns an input into a result." },
    { term: "Decomposition", definition: "Breaking a problem into smaller problems that are each easier to solve." },
    { term: "Value", definition: "A single piece of data, such as the number 42, the string \"hi\" or the boolean true." },
    { term: "Type", definition: "The kind of a value, such as number, string or boolean, which decides what operations make sense on it." },
    { term: "Variable", definition: "A name that refers to a value so you can use it later." },
    { term: "Type coercion", definition: "JavaScript automatically converting a value from one type to another, for example the number 2 to the string \"2\"." },
    { term: "Expression", definition: "A piece of code that produces a value, such as 3 + 4 or age >= 18." },
    { term: "Boolean", definition: "A value that is either true or false." },
    { term: "Truthy and falsy", definition: "Whether a value counts as true or false when used as a condition. Falsy values include 0, \"\", null, undefined and NaN." },
    { term: "Loop", definition: "A structure that repeats a block of code while a condition holds or for each item in a collection." },
    { term: "Off-by-one error", definition: "A bug where a loop or index goes one step too far or stops one step too early." },
    { term: "Function", definition: "A named, reusable block of code that takes inputs (parameters) and can return a result." },
    { term: "Return value", definition: "The value a function hands back to the code that called it." },
    { term: "Scope", definition: "The region of code in which a name can be used." },
    { term: "Pure function", definition: "A function whose result depends only on its inputs and which changes nothing outside itself." },
    { term: "Array", definition: "An ordered list of values, accessed by position (index) starting at 0." },
    { term: "Object", definition: "A collection of named properties, each with a value." },
    { term: "Stack trace", definition: "The list of function calls that were in progress when an error happened." },
    { term: "Debugging", definition: "Finding and fixing the cause of a program's wrong behaviour." },
  ],
  modules: [
    {
      id: "programs-and-values",
      title: "Programs, values and variables",
      summary: "What a program is, how a computer follows it, and the values and variables every program is built from.",
      lessons: [
        {
          id: "what-is-a-program",
          title: "What a program is",
          objectives: [
            "Explain why a computer follows instructions exactly rather than guessing your intent",
            "Break a task into steps and write it as an algorithm",
            "Write and run a program that prints output with console.log",
          ],
          body: `A **program** is a list of instructions that a computer carries out, one after another, exactly as written. That last part is the whole game. A computer does not know what you *meant*. It does what you *said*.

## The computer is not a helpful assistant

Imagine asking a friend to "make a cup of tea". They fill in hundreds of missing details without noticing: which cup, how much water, when to take the tea bag out. A computer fills in nothing. If a step is missing, it is skipped. If two steps are in the wrong order, they run in the wrong order. If you misspell a command or variable name, the program usually stops with an error instead of guessing. Some mistakes pass silently: a typo inside quoted text is printed exactly as you wrote it.

This is the most common beginner misconception: that the computer "understands" the program and will do the sensible thing. It won't. That sounds like a weakness, but it is the reason programs are useful. Because a computer follows instructions exactly, the same program gives the same result every time, millions of times a second, without getting bored or careless.

## Computational thinking

Before you write code, you need a plan the computer can follow. **Computational thinking** is the name for a few habits that produce such plans:

- **Decomposition:** break a big problem into smaller problems until each one is easy.
- **Pattern recognition:** notice steps that repeat, so you can describe them once.
- **Algorithms:** write the solution as a precise sequence of steps.

An **algorithm** is like a recipe: a finite list of unambiguous steps that turns an input (ingredients) into a result (a meal). The test of a good algorithm is that someone who does not know what you are trying to do could still follow it and get the right answer.

## A worked example: find the largest number

Suppose you are given a list of numbers, say 4, 9, 2, 11, 7, and must find the largest. You can "see" the answer, but a computer can't. It can only look at one number at a time. Decompose the task:

1. Look at the first number. Remember it as the **largest so far**.
2. Look at the next number. If it is bigger than the largest so far, remember it instead.
3. Repeat step 2 until there are no numbers left.
4. The largest so far is the answer.

Now follow it exactly, like a computer would:

| Number looked at | Bigger than largest so far? | Largest so far |
|---|---|---|
| 4 | (first number) | 4 |
| 9 | yes | 9 |
| 2 | no | 9 |
| 11 | yes | 11 |
| 7 | no | 11 |

The answer is 11. Notice that step 3 says "repeat", which is a pattern you will turn into a *loop* later in the course. Notice also that the algorithm works for a list of five numbers or five million, which is why writing it down is worth the effort.

## Your first program

This course uses **JavaScript**, the language built into every web browser. Here is a complete program:

\`\`\`javascript
console.log("Boil the water");
console.log("Put a tea bag in the cup");
console.log("Pour the hot water into the cup");
\`\`\`

Each line is a **statement**: one instruction. \`console.log(...)\` prints whatever is inside the brackets to the *console*, the text output area of the code editor or of your browser's developer tools. The text inside quotation marks is printed exactly as written. Statements run from top to bottom, so swapping two lines swaps the order of the output.

Exactness applies to spelling too. JavaScript is **case-sensitive**, so \`Console.log("hi")\` with a capital C is a different name that does not exist, and the program stops with an error. Missing a closing quotation mark or bracket also stops the program before it starts, because the computer cannot work out where the instruction ends.

:::note Other languages
Every language has a way to print output. Python writes \`print("Boil the water")\`, Java writes \`System.out.println("Boil the water");\`. The words differ, but the idea of precise statements running in order is identical.
:::

## Why this matters

Almost every bug you will ever write comes from a gap between what you meant and what you said. The habits in this lesson, decomposing a task and writing exact steps, are how you close that gap before you start typing.`,
          keyTerms: [
            { term: "Program", definition: "A sequence of instructions that a computer carries out exactly as written." },
            { term: "Algorithm", definition: "A finite, precise sequence of steps that turns an input into a result." },
            { term: "Decomposition", definition: "Breaking a problem into smaller problems that are each easier to solve." },
            { term: "Statement", definition: "A single instruction in a program, such as one console.log(...) line." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Put the tea algorithm in order",
            prompt: `This program is meant to print the steps for making a cup of tea, but the steps are in the wrong order and one step is missing.

Fix it so the output is **exactly**:

\`\`\`
Boil the water
Put a tea bag in the cup
Pour the hot water into the cup
Wait 3 minutes
Remove the tea bag
\`\`\`

Spelling, capital letters and spaces must match, because the computer compares the text exactly.`,
            starter: `console.log("Pour the hot water into the cup");
console.log("Boil the water");
console.log("Remove the tea bag");
console.log("Put a tea bag in the cup");
`,
            solution: `console.log("Boil the water");
console.log("Put a tea bag in the cup");
console.log("Pour the hot water into the cup");
console.log("Wait 3 minutes");
console.log("Remove the tea bag");
`,
            expectedOutput: "Boil the water\nPut a tea bag in the cup\nPour the hot water into the cup\nWait 3 minutes\nRemove the tea bag",
            hints: [
              "Statements run from top to bottom, so reorder the lines to reorder the output.",
              "Add a new line console.log(\"Wait 3 minutes\"); in the right place.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A learner types `Console.log(\"Hello\");` and the program stops with an error. What is the most likely reason?",
              options: [
                "JavaScript is case-sensitive: Console is not console",
                "console.log needs single quotes around the text, not double quotes",
                "A semicolon is not allowed at the end of a console.log call",
                "The browser blocks console output until the whole page has loaded",
              ],
              answer: 0,
              feedback: [
                "Correct: console and Console are different names, and only console exists.",
                "Single and double quotes both make strings in JavaScript, so the quote style is not the problem.",
                "Semicolons are allowed, and common, at the end of a statement; the error comes from the name.",
                "Console output does not wait for the page; the program stopped because Console is not a known name.",
              ],
              explain: "Computers follow instructions exactly. A one-letter difference in a name is a different instruction.",
            },
            {
              type: "scenario",
              scenario: "You need a program that works out the total cost of a shopping list, adds 10% tax and prints a receipt. You are not sure where to start.",
              prompt: "Which first step reflects decomposition?",
              options: [
                "Split it into steps: add the prices, work out the tax, add them, print",
                "Start typing code straight away and fix each problem as it appears on screen",
                "Look for a single built-in command that prints receipts",
                "Write the whole program as one long statement so that no step gets lost",
              ],
              answer: 0,
              feedback: [
                "Correct: each small step is easy to solve and to check on its own.",
                "Typing without a plan usually means rewriting later, because you discover the steps by accident.",
                "Languages don't come with a receipt command; you build it from smaller steps.",
                "One long statement is hard to write, read and check; separate steps are easier to get right.",
              ],
              explain: "Decomposition turns one hard problem into several easy ones that you can solve and test separately.",
            },
          ],
          takeaways: [
            "A program is a list of exact instructions; the computer does what you wrote, not what you meant.",
            "Decompose problems into small steps and write them as an algorithm before coding.",
            "Statements run top to bottom, and JavaScript is case-sensitive.",
          ],
          resources: [
            { title: "Computational thinking (Wikipedia)", url: "https://en.wikipedia.org/wiki/Computational_thinking", note: "Background on decomposition, patterns and algorithms" },
          ],
        },
        {
          id: "values-and-types",
          title: "Values and types",
          objectives: [
            "Identify numbers, strings, booleans, undefined and null",
            "Use typeof to check a value's type",
            "Explain why 42 and \"42\" behave differently",
          ],
          body: `Every program works with **values**: individual pieces of data such as a price, a name or the answer to a yes-or-no question. Each value has a **type**, which decides what you can do with it. You can multiply two numbers, but multiplying two names makes no sense. Knowing a value's type is how you predict what an operation will do.

## Numbers

A **number** in JavaScript is written without quotation marks: \`42\`, \`-7\`, \`3.5\`. JavaScript uses one number type for both whole numbers and decimals. (Many languages split them: Python has \`int\` and \`float\`, and Java has \`int\` and \`double\`.)

The usual arithmetic operators work as you'd expect, plus one you may not know:

\`\`\`javascript
console.log(7 + 3);   // 10
console.log(7 - 3);   // 4
console.log(7 * 3);   // 21
console.log(7 / 2);   // 3.5
console.log(7 % 3);   // 1  (the remainder after dividing 7 by 3)
\`\`\`

The **remainder operator** \`%\` is more useful than it looks. \`n % 2\` is 0 for even numbers and not 0 for odd ones (it is -1 for negative odd numbers), so it answers "is this number even?".

Text after \`//\` is a **comment**: a note for human readers that the computer ignores.

### A surprise with decimals

Try \`console.log(0.1 + 0.2)\`. It prints \`0.30000000000000004\`, not \`0.3\`. This isn't a JavaScript bug. Computers store numbers in binary, and just as 1/3 can't be written exactly in decimal (0.333...), 0.1 can't be stored exactly in binary. Almost every language behaves the same way. In practice you round results before showing them, and programs that handle money often store whole cents (\`1999\`) instead of decimal amounts (\`19.99\`).

To round, use \`Math.round\`, which gives the nearest whole number. To keep one decimal place, multiply by 10, round, then divide by 10: \`Math.round(91.666 * 10) / 10\` gives \`91.7\`.

## Strings

A **string** is text: a sequence of characters inside quotation marks. You can use double quotes \`"hello"\`, single quotes \`'hello'\` or backticks, which you'll meet in the next lesson. Strings have a **length**, and \`+\` joins them together, which is called **concatenation**:

\`\`\`javascript
console.log("cat".length);          // 3
console.log("snow" + "man");        // snowman
console.log("Hi, " + "Sam" + "!");  // Hi, Sam!
\`\`\`

Here is the misconception that causes more beginner bugs than any other: **\`42\` and \`"42"\` are different values.** The first is a number you can do arithmetic with. The second is a string that happens to contain the characters 4 and 2. To the computer it is no more a number than \`"cat"\` is.

## Booleans

A **boolean** has only two possible values: \`true\` and \`false\`. Booleans are the answers to yes-or-no questions, and you will usually get them from comparisons:

\`\`\`javascript
console.log(5 > 3);    // true
console.log(2 > 10);   // false
\`\`\`

Every decision a program makes, from "is the password correct?" to "is the basket empty?", comes down to a boolean.

## Nothing: undefined and null

Two special values represent "no value". **undefined** means a value was never given, for example a variable that was created but not set. **null** is a value a programmer sets on purpose to mean "deliberately empty". You'll meet both again when things go wrong, because using a missing value is one of the most common sources of errors.

## Checking a type with typeof

The \`typeof\` operator tells you the type of a value as a string:

\`\`\`javascript
console.log(typeof 42);        // number
console.log(typeof "42");      // string
console.log(typeof true);      // boolean
console.log(typeof undefined); // undefined
\`\`\`

One historical quirk: \`typeof null\` gives \`"object"\`. That's a mistake from the first version of JavaScript that could never be fixed without breaking old websites. It's a good reminder that languages are designed by people, and you sometimes have to learn their exceptions.

:::tip When output looks wrong, check the type
If a calculation gives a strange answer, print \`typeof\` for each value involved. Very often a "number" turns out to be a string.
:::`,
          keyTerms: [
            { term: "Value", definition: "A single piece of data, such as 42, \"hello\" or true." },
            { term: "Type", definition: "The kind of a value (number, string, boolean and so on), which decides what operations make sense on it." },
            { term: "String", definition: "A sequence of characters written inside quotation marks." },
            { term: "Concatenation", definition: "Joining strings end to end with +." },
            { term: "Remainder operator (%)", definition: "Gives what is left over after division: 7 % 3 is 1." },
          ],
          exercise: {
            type: "predict",
            title: "Predict the output",
            language: "javascript",
            code: `const a = 7 % 3;
const b = "7" + a;
console.log(typeof b, b);`,
            prompt: "What does this program print? (`console.log` with two values prints them separated by a space.) Type the exact output.",
            accept: ["string 71"],
            explain: "7 % 3 is the remainder 1, a number. Then \"7\" + 1 joins a string and a number. Because one side is a string, + concatenates, giving the string \"71\". So typeof b is \"string\" and b is 71.",
          },
          check: [
            {
              type: "single",
              prompt: "What does `typeof \"42\"` produce?",
              options: ["\"string\"", "\"number\"", "\"integer\"", "\"text\""],
              answer: 0,
              feedback: [
                "Correct: the quotation marks make it a string, whatever characters it contains.",
                "It contains digits, but the quotation marks make it a string, not a number.",
                "JavaScript has no separate integer type; and this value isn't a number anyway.",
                "JavaScript calls text values strings, so typeof never returns \"text\".",
              ],
              explain: "Anything inside quotation marks is a string. Its contents don't change its type.",
            },
            {
              type: "fill",
              prompt: "To test whether a number `n` is even, check whether `n ____ 2` equals 0. (Write the operator.)",
              accept: ["%"],
              explain: "% gives the remainder after division. Even numbers leave a remainder of 0 when divided by 2.",
            },
          ],
          takeaways: [
            "Every value has a type, and the type decides what operations do.",
            "42 is a number; \"42\" is a string. Mixing them up causes many beginner bugs.",
            "Decimals like 0.1 + 0.2 aren't exact in binary, in nearly every language.",
            "Use typeof to check a value's type when results look strange.",
          ],
          resources: [
            { title: "Grammar and types (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types", note: "JavaScript's data types and literals" },
            { title: "typeof (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof", note: "Every result typeof can give, including the null quirk" },
          ],
        },
        {
          id: "variables-and-coercion",
          title: "Variables and type conversion",
          objectives: [
            "Create variables with let and const and choose between them",
            "Explain why \"2\" + 2 gives \"22\" and fix it with Number()",
            "Build text from values with template literals",
          ],
          body: `A **variable** is a name that refers to a value. Instead of repeating \`19.99\` everywhere, you write \`price\` once and use the name. Names make programs readable, and they let one change in one place update every use.

## Creating variables: let and const

\`\`\`javascript
const taxRate = 0.2;
let total = 50;
total = total + total * taxRate;
console.log(total); // 60
\`\`\`

- \`const\` creates a name that can't be pointed at a different value later. Use it by default.
- \`let\` creates a name you can reassign, as with \`total\` above.

If you try to reassign a \`const\`, the program stops with an error. That's helpful: it catches the mistake of changing something you meant to keep fixed. You'll also see \`var\` in older code. It is an older way to declare variables with confusing scope rules, so modern code uses \`let\` and \`const\`.

Names are case-sensitive, can't start with a digit and can't contain spaces. JavaScript programmers conventionally use **camelCase**: \`taxRate\`, \`firstName\`, \`itemCount\`.

## = means "store", not "equals"

The most common misconception about variables comes from maths class. In maths, \`x = x + 1\` is impossible. In JavaScript, \`=\` is the **assignment operator**, and it means something different: *work out the value on the right, then store it in the name on the left*.

\`\`\`javascript
let score = 10;
score = score + 5;  // right side is 15, so score now refers to 15
\`\`\`

Read it as "score becomes score plus 5". Testing whether two values are equal uses a different operator, \`===\`, which you'll meet in the next module.

## When types collide: coercion

What happens if you add a string and a number? Many languages refuse. In Python, \`"2" + 2\` stops the program with a \`TypeError\`. JavaScript instead quietly converts one value to the other type. This automatic conversion is called **type coercion**, and its rules are a famous source of bugs:

\`\`\`javascript
console.log("2" + 2);   // "22"  (+ with a string joins text)
console.log("2" * 2);   // 4     (* only works on numbers, so "2" becomes 2)
console.log("10" - 3);  // 7     (- only works on numbers too)
\`\`\`

The rule to remember: **if either side of \`+\` is a string, \`+\` joins text.** The other arithmetic operators convert strings to numbers.

This matters in real programs because **text typed by a user arrives as a string**, even when it looks like a number. A web form field containing 2 gives you \`"2"\`. Add two quantities from a form and you get \`"23"\` instead of 5. Nothing crashes. The program just quietly gives a wrong answer, which is worse.

## Converting on purpose

The fix is to convert explicitly, at the point where data enters your program:

\`\`\`javascript
const applesText = "2";
const pearsText = "3";
const total = Number(applesText) + Number(pearsText);
console.log(total); // 5
\`\`\`

\`Number(...)\` converts a value to a number, and \`String(...)\` converts to a string. If the text isn't a valid number, \`Number("abc")\` gives the special value **NaN**, which stands for "Not a Number". Confusingly, \`typeof NaN\` is \`"number"\`. Any arithmetic with NaN gives NaN, so one bad input spreads through a whole calculation. Checking with \`Number.isNaN(value)\` lets you catch bad input early.

## Building text with template literals

Joining strings with \`+\` gets messy. A **template literal** is a string written in backticks, where \`\${...}\` inserts the value of an expression:

\`\`\`javascript
const name = "Sam";
const items = 3;
console.log(\`\${name} has \${items} items\`); // Sam has 3 items
console.log(\`Next year: \${items + 1}\`);      // Next year: 4
\`\`\`

The part inside \`\${...}\` is calculated first and then turned into text, so you can put any expression there.

:::warning Convert early, convert once
Convert input to the type you need as soon as it enters your program, then work with properly typed values everywhere else. Scattering conversions through your code makes it easy to miss one.
:::`,
          keyTerms: [
            { term: "Variable", definition: "A name that refers to a value." },
            { term: "Assignment", definition: "Storing a value in a variable with =; the right side is evaluated first." },
            { term: "Type coercion", definition: "JavaScript automatically converting a value from one type to another." },
            { term: "NaN", definition: "\"Not a Number\": the result of a failed numeric conversion or an invalid calculation." },
            { term: "Template literal", definition: "A string in backticks that can insert values with the dollar-and-braces syntax." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Fix the fruit counter",
            prompt: `The quantities below came from a form, so they are strings. The program is supposed to print \`Total fruit: 7\`, but it prints \`Total fruit: 34\`.

Fix the line that calculates \`total\` so that \`total\` is the **number** 7. Keep the \`console.log\` line printing the result.`,
            starter: `const applesText = "3";
const pearsText = "4";
let total = applesText + pearsText;
console.log("Total fruit: " + total);
`,
            solution: `const applesText = "3";
const pearsText = "4";
let total = Number(applesText) + Number(pearsText);
console.log("Total fruit: " + total);
`,
            tests: [
              { name: "total is a number", check: "typeof total === 'number'" },
              { name: "total is 7", check: "total === 7" },
            ],
            expectedOutput: "Total fruit: 7",
            hints: [
              "Both values are strings, so + joins them as text.",
              "Convert each string with Number(...) before adding.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What does `\"5\" - 2 + \"1\"` evaluate to?",
              options: ["\"31\"", "4", "\"521\"", "NaN"],
              answer: 0,
              feedback: [
                "Correct: \"5\" - 2 is the number 3 (minus converts to numbers), then 3 + \"1\" joins text to give \"31\".",
                "The final + has a string on one side, so it joins text rather than adding.",
                "The minus runs first and converts \"5\" to a number, so \"5\" and 2 never get joined.",
                "\"5\" converts cleanly to a number, so no NaN appears.",
              ],
              explain: "Operators run left to right here. Minus converts strings to numbers; plus joins text whenever one side is a string.",
            },
            {
              type: "code",
              language: "javascript",
              prompt: "Complete the line so that `count` can be changed later in the program.",
              code: "____ count = 0;\ncount = count + 1;",
              accept: ["let"],
              explain: "let creates a variable you can reassign. const would cause an error on the second line.",
            },
          ],
          takeaways: [
            "Use const by default and let when the value must change; = stores a value, it does not test equality.",
            "If either side of + is a string, + joins text; user input always arrives as text.",
            "Convert input explicitly with Number() and check for NaN.",
            "Template literals insert values into text with the dollar-and-braces syntax.",
          ],
          resources: [
            { title: "Type coercion (MDN glossary)", url: "https://developer.mozilla.org/en-US/docs/Glossary/Type_coercion", note: "Short definition with examples" },
            { title: "Template literals (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals", note: "Full syntax for template literals" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A program starts with `const total = 0;` and later runs `total = total + price;` for each item in a basket. It stops with `TypeError: Assignment to constant variable.`",
            prompt: "What is the best fix?",
            options: [
              "Declare total with let, because its value has to change",
              "Remove the const keyword so total becomes an undeclared global variable",
              "Change the + to a - so the value stays the same",
              "Wrap the update in quotation marks",
            ],
            answer: 0,
            feedback: [
              "Correct: let is for names whose value changes; const is for names that never get a new value.",
              "Using a name that was never declared causes a ReferenceError in modern code, or a hidden global bug in older code.",
              "Any reassignment of a const fails, whatever the operator, and subtracting gives the wrong total.",
              "That would turn the code into a string literal, so the total would never be updated.",
            ],
            explain: "const prevents reassignment, but a running total has to be reassigned on every update. Use let for values that change.",
          },
          {
            type: "multi",
            prompt: "Which of these are true about JavaScript values? Select all that apply.",
            options: [
              "typeof \"3.5\" is \"string\"",
              "0.1 + 0.2 prints exactly 0.3",
              "\"5\" * 2 is \"52\", because * joins strings",
              "typeof null is \"object\" because of a historical quirk",
            ],
            answers: [0,3],
            feedback: [
              "Yes: quotation marks make it a string.",
              "No: it prints 0.30000000000000004 because 0.1 can't be stored exactly in binary.",
              "No: only + joins strings. * converts \"5\" to a number, so the result is the number 10.",
              "Yes: it's a long-standing quirk kept for compatibility.",
            ],
            explain: "Types come from how a value is written, not what it looks like. Decimal arithmetic in binary is approximate, and typeof null is a known exception.",
          },
          {
            type: "fill",
            prompt: "Converting a string that isn't a valid number, such as `Number(\"abc\")`, produces the special value ____.",
            accept: ["NaN"],
            explain: "NaN means \"Not a Number\". Any arithmetic involving NaN also gives NaN.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This program should print `Total: 10`, but it prints `Total: 46`. Click the line with the bug.",
            code: `const priceText = "4";
const shippingText = "6";
const total = priceText + shippingText;
console.log("Total: " + total);`,
            answerLine: 3,
            fix: "const total = Number(priceText) + Number(shippingText);",
            explain: "Both values are strings, so + on line 3 joins them into \"46\". Converting each with Number() before adding gives the number 10.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Fill in the blank so the program prints `Hello, Ada!` using a template literal.",
            code: "const name = \"Ada\";\nconsole.log(`Hello, ____!`);",
            accept: ["${name}"],
            explain: "Inside backticks, the dollar-and-braces syntax inserts the value of the expression between the braces.",
          },
          {
            type: "order",
            prompt: "Put the steps of the \"find the largest number\" algorithm in order.",
            items: [
              "Remember the first number as the largest so far",
              "Look at the next number",
              "If it is bigger than the largest so far, remember it instead",
              "Repeat until no numbers are left",
              "Report the largest so far as the answer",
            ],
            explain: "You must start with a first candidate, compare each remaining number against it, and only report the answer once every number has been checked.",
          },
        ],
      },
    },
    {
      id: "decisions",
      title: "Making decisions",
      summary: "Comparisons, equality, if/else and logical operators: how a program chooses what to do, and the traps of loose equality and truthiness.",
      lessons: [
        {
          id: "comparisons-and-equality",
          title: "Comparisons and equality",
          objectives: [
            "Use comparison operators to produce booleans",
            "Explain the difference between === and == and choose ===",
            "Predict how strings compare and why \"10\" < \"9\" is true",
          ],
          body: `Programs make decisions by asking questions whose answers are \`true\` or \`false\`. Those questions are written as **comparisons**, and getting them exactly right is the difference between a program that works and one that works *most of the time*.

## Comparison operators

An **expression** is any piece of code that produces a value. A comparison is an expression that produces a boolean:

| Operator | Meaning | Example | Result |
|---|---|---|---|
| \`>\` | greater than | \`7 > 3\` | \`true\` |
| \`<\` | less than | \`7 < 3\` | \`false\` |
| \`>=\` | greater than or equal | \`18 >= 18\` | \`true\` |
| \`<=\` | less than or equal | \`17 <= 16\` | \`false\` |
| \`===\` | strictly equal | \`5 === 5\` | \`true\` |
| \`!==\` | strictly not equal | \`5 !== 3\` | \`true\` |

Because a comparison is just a value, you can store it: \`const isAdult = age >= 18;\` gives you a boolean named \`isAdult\` that reads almost like English.

## Three different equals signs

Beginners often mix up three operators that all contain \`=\`:

- \`=\` **assigns**: \`score = 10\` stores 10 in \`score\`.
- \`===\` **compares strictly**: \`score === 10\` asks "is score exactly 10?" and gives true or false.
- \`==\` **compares loosely**: it converts types before comparing.

Writing \`=\` where you meant \`===\` is a classic bug. \`if (score = 10)\` doesn't check anything. It sets \`score\` to 10, and because 10 counts as true, the condition always passes.

## Why you should use ===

Loose equality \`==\` uses the same kind of type coercion you met in the last module, and its rules are hard to predict:

\`\`\`javascript
console.log("1" == 1);           // true   (string converted to number)
console.log(0 == "");            // true   (empty string converted to 0)
console.log(null == undefined);  // true   (a special rule)
console.log("1" === 1);          // false  (different types, so not equal)
\`\`\`

The misconception is that \`==\` is the "normal" equality and \`===\` is an advanced extra. In modern JavaScript it's the other way round. **Use \`===\` and \`!==\`.** Strict equality is true only when both the type and the value match, so it never surprises you. If you need to compare a string from a form with a number, convert it first: \`Number(input) === 1\`.

:::note Other languages
Python has only \`==\`, and it doesn't convert types: \`"1" == 1\` is \`False\`. Strict comparison is the norm almost everywhere. JavaScript's loose \`==\` is the unusual one.
:::

One more oddity: the special value \`NaN\` is not equal to anything, including itself. \`NaN === NaN\` is \`false\`, so to check for it use \`Number.isNaN(value)\`.

## Comparing strings

You can compare strings with \`<\` and \`>\`. JavaScript compares them character by character, using each character's code number, and the first difference decides the result:

\`\`\`javascript
console.log("apple" < "banana"); // true  ("a" comes before "b")
console.log("Zebra" < "apple");  // true  (all capitals come before lowercase)
console.log("10" < "9");         // true  ("1" comes before "9")
\`\`\`

That last line is the important one. When **both** sides are strings, JavaScript compares them as text, not as numbers. \`"10"\` starts with \`"1"\`, which sorts before \`"9"\`, so \`"10"\` counts as smaller. This is why a list of version numbers or prices stored as strings can sort in a strange order. If only one side is a string, as in \`"10" > 9\`, JavaScript converts the string to a number first, and the comparison works numerically. Relying on that is fragile, so convert explicitly.

## A worked example

Suppose a game unlocks a bonus level for a score of at least 100, and the score arrives from a saved file as text:

\`\`\`javascript
const savedScore = "150";
const unlocked = Number(savedScore) >= 100;
console.log(unlocked); // true
\`\`\`

Writing \`savedScore >= "100"\` would compare two strings. \`"150" >= "100"\` happens to be true, but \`"99" >= "100"\` is also true because \`"9"\` comes after \`"1"\`, and a player with 99 points would get the bonus. Converting to a number and using \`>=\` states the rule exactly.

:::tip Check the boundary
Whenever you write a comparison, test the exact boundary value. For "at least 100", try 99, 100 and 101. Most comparison bugs are \`>\` written where \`>=\` was meant.
:::`,
          keyTerms: [
            { term: "Expression", definition: "Code that produces a value, such as 3 + 4 or age >= 18." },
            { term: "Strict equality (===)", definition: "True only when both values have the same type and the same value." },
            { term: "Loose equality (==)", definition: "Compares after converting types, which can give surprising results." },
          ],
          exercise: {
            type: "predict",
            title: "Predict the comparisons",
            language: "javascript",
            code: `const a = "10";
const b = 9;
console.log(a > b, a > "9", a == 10, a === 10);`,
            prompt: "What does this print? The four results are printed on one line, separated by spaces.",
            accept: ["true false true false"],
            explain: "a > b compares a string with a number, so \"10\" becomes 10 and 10 > 9 is true. a > \"9\" compares two strings, and \"1\" sorts before \"9\", so it's false. a == 10 converts \"10\" to 10 and gives true. a === 10 is false because a string is never strictly equal to a number.",
          },
          check: [
            {
              type: "single",
              prompt: "A program has `if (role = \"admin\") { ... }`. What actually happens?",
              options: [
                "role becomes \"admin\" and the block always runs",
                "The block runs only if role already equals \"admin\", as with ===",
                "A SyntaxError stops the program, because = is not allowed in a condition",
                "The block is skipped, because an assignment has no true or false value",
              ],
              answer: 0,
              feedback: [
                "Correct: = assigns, and a non-empty string counts as true, so the condition always passes and every user is now an admin.",
                "That's what === would do. A single = assigns instead of comparing.",
                "JavaScript accepts an assignment inside if (...); that's why this bug is easy to miss.",
                "The assignment produces the assigned value, \"admin\", which counts as true, so the block does run.",
              ],
              explain: "A single = is assignment. To compare, use ===.",
            },
            {
              type: "multi",
              prompt: "Which expressions evaluate to `true`? Select all that apply.",
              options: ["\"5\" === 5", "\"apple\" < \"banana\"", "\"10\" < \"9\"", "NaN === NaN"],
              answers: [1, 2],
              feedback: [
                "False: strict equality requires the same type, and these are a string and a number.",
                "True: \"a\" comes before \"b\".",
                "True: both are strings, so they compare as text and \"1\" comes before \"9\".",
                "False: NaN is not equal to anything, even itself.",
              ],
              explain: "Strict equality checks type and value. Strings compare character by character, and NaN is never equal to anything.",
            },
          ],
          takeaways: [
            "Comparisons are expressions that produce booleans.",
            "= assigns; === compares. Use === and !== rather than the loose == and !=.",
            "Two strings compare as text, so \"10\" < \"9\". Convert numbers before comparing.",
            "Test comparisons at the exact boundary value.",
          ],
          resources: [
            { title: "Equality comparisons and sameness (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness", note: "The precise rules for ==, === and related comparisons" },
          ],
        },
        {
          id: "if-else",
          title: "Choosing a path with if and else",
          objectives: [
            "Write if, else if and else chains",
            "Explain why the order of conditions in a chain matters",
            "Test a decision at its boundary values",
          ],
          body: `Up to now, every program has run every line from top to bottom. Real programs need to react: show an error *if* the password is wrong, charge shipping *unless* the order is large. The \`if\` statement lets a program choose which code to run.

## The if statement

\`\`\`javascript
const temperature = 31;

if (temperature > 30) {
  console.log("It's hot. Drink water.");
}
console.log("Have a good day.");
\`\`\`

The **condition** goes in round brackets. If it is true, the code in the curly braces, called a **block**, runs. If it is false, the block is skipped. Either way, the program then continues after the closing brace, so "Have a good day." always prints.

Add \`else\` to run different code when the condition is false:

\`\`\`javascript
if (temperature > 30) {
  console.log("It's hot.");
} else {
  console.log("It's not too hot.");
}
\`\`\`

Exactly one of the two blocks runs, never both and never neither.

## Chains: else if

When there are more than two possibilities, chain conditions with \`else if\`. Here is a cinema's pricing rule: children under 5 go free, under-18s pay 8, adults pay 12 and people 65 or over pay 7.

\`\`\`javascript
const age = 70;
let price;

if (age < 5) {
  price = 0;
} else if (age < 18) {
  price = 8;
} else if (age < 65) {
  price = 12;
} else {
  price = 7;
}
console.log(price); // 7
\`\`\`

JavaScript checks the conditions **from top to bottom and runs only the first block whose condition is true**. Then it skips the rest of the chain. That rule is what lets the second condition be simply \`age < 18\`. By the time it is checked, you already know \`age\` is not under 5, or the first block would have run.

## The misconception: every matching branch runs

Many beginners expect *every* true condition in a chain to run its block. Only the first one does, which means **the order of conditions matters**. Watch what happens if the adult rule is checked first:

\`\`\`javascript
if (age >= 18) {
  price = 12;
} else if (age >= 65) {
  price = 7;      // can never run!
}
\`\`\`

A 70-year-old matches \`age >= 18\`, gets charged 12, and the chain stops. The senior price is unreachable code. The fix is to order the conditions from most specific to least specific, or to make each range explicit. When conditions in a chain overlap, always ask: "which one is checked first?"

:::note Other languages
Python writes the same chain with \`if\`, \`elif\` and \`else\`, and uses indentation instead of braces to mark blocks. The top-to-bottom, first-match-wins rule is the same.
:::

## Boundaries are where bugs live

The cinema rule has three boundaries: 5, 18 and 65. Is a 5-year-old free or charged? The rule says "under 5", so 5 is charged, and \`age < 5\` is right. Writing \`age <= 5\` would give a free ticket to every 5-year-old, a bug that no test with typical ages like 10 or 40 would ever reveal.

A good habit is to test each boundary and the values on either side of it. For this rule, that means checking 4, 5, 17, 18, 64 and 65, plus one value in each range. Six well-chosen tests find more bugs than sixty random ones.

## A note on blocks

Always use braces, even when the block has a single line. Without braces only the next statement belongs to the \`if\`, and adding a second line later silently puts it outside the condition. The braces make the structure visible and keep it safe to edit.

:::tip Name your conditions
A long condition is easier to read when you give it a name first: \`const isMember = points >= 1000;\` then \`if (isMember) { ... }\`. The code now explains itself.
:::`,
          keyTerms: [
            { term: "Condition", definition: "An expression evaluated as true or false to decide which code runs." },
            { term: "Block", definition: "A group of statements inside curly braces that run together." },
            { term: "Boundary value", definition: "A value at the edge of a rule, such as 18 in \"18 or over\", where off-by-one mistakes appear." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Fix the ticket prices",
            prompt: `A cinema charges:

- under 5: **0**
- 5 to 17: **8**
- 18 to 64: **12**
- 65 and over: **7**

The function below is supposed to return the right price for any age, but the conditions are in the wrong order and one boundary is wrong. Fix the \`if\` chain.

(The code is wrapped in a *function* so it can be tested with many ages. \`return\` hands the price back. You'll learn exactly how functions work in Module 4; for now, just fix the conditions.)`,
            starter: `function ticketPrice(age) {
  if (age >= 18) {
    return 12;
  } else if (age >= 65) {
    return 7;
  } else if (age > 5) {
    return 8;
  } else {
    return 0;
  }
}
`,
            solution: `function ticketPrice(age) {
  if (age < 5) {
    return 0;
  } else if (age < 18) {
    return 8;
  } else if (age < 65) {
    return 12;
  } else {
    return 7;
  }
}
`,
            tests: [
              { name: "age 3 is free", check: "ticketPrice(3) === 0" },
              { name: "age 5 pays the child price", check: "ticketPrice(5) === 8" },
              { name: "age 17 pays the child price", check: "ticketPrice(17) === 8" },
              { name: "age 18 pays the adult price", check: "ticketPrice(18) === 12" },
              { name: "age 64 pays the adult price", check: "ticketPrice(64) === 12" },
              { name: "age 65 pays the senior price", check: "ticketPrice(65) === 7" },
              { name: "age 90 pays the senior price", check: "ticketPrice(90) === 7" },
            ],
            hints: [
              "Only the first true condition runs. Can the age >= 65 branch ever be reached?",
              "Try ordering the checks from youngest to oldest using <.",
              "\"5 to 17\" includes 5. Check what your condition does for exactly 5.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In an if / else if / else chain, two conditions are both true. Which blocks run?",
              options: [
                "Just the first one whose condition is true",
                "Both blocks, in the order they appear in the chain",
                "Only the last true one, because later conditions override earlier ones",
                "Neither, because JavaScript rejects conditions that overlap",
              ],
              answer: 0,
              feedback: [
                "Correct: the chain stops at the first true condition.",
                "That would happen with separate if statements, not an else if chain.",
                "JavaScript checks from the top and stops at the first match; later conditions are never checked.",
                "Overlapping conditions are allowed; the first match wins.",
              ],
              explain: "An else if chain runs at most one block: the first whose condition is true.",
            },
            {
              type: "scenario",
              scenario: "A shop gives free shipping on orders of 50 or more. The code is `if (total > 50) { shipping = 0; }`. You test with totals of 20 and 80 and both work.",
              prompt: "Which test would reveal the bug?",
              options: [
                "A total of exactly 50",
                "A very large total such as 1000",
                "A total of 0",
                "A total of 49.99, just under the limit",
              ],
              answer: 0,
              feedback: [
                "Correct: 50 should get free shipping, but 50 > 50 is false. The condition needs >=.",
                "1000 is far from the boundary and behaves correctly.",
                "0 correctly pays shipping, so it doesn't reveal the bug.",
                "49.99 should pay shipping, and it does, so this test passes. The bug sits on the value 50 itself.",
              ],
              explain: "Bugs in comparisons hide at the boundary. Test the exact value where the rule changes.",
            },
          ],
          takeaways: [
            "if runs a block only when its condition is true; else handles the other case.",
            "In an else if chain only the first true condition runs, so order matters.",
            "Test the exact boundary values of every rule, and always use braces.",
          ],
          resources: [
            { title: "Control flow and error handling (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling", note: "if...else and other control flow statements" },
          ],
        },
        {
          id: "logic-and-truthiness",
          title: "Combining conditions and truthiness",
          objectives: [
            "Combine conditions with &&, || and !",
            "List the falsy values and predict how other values behave in a condition",
            "Avoid the day === \"Sat\" || \"Sun\" trap and the 0-is-missing trap",
          ],
          body: `Real rules rarely depend on one fact. You can book a car if you are old enough **and** have a licence. A day is the weekend if it is Saturday **or** Sunday. **Logical operators** combine booleans into bigger conditions.

## And, or, not

- \`a && b\` (**and**) is true only when both sides are true.
- \`a || b\` (**or**) is true when at least one side is true.
- \`!a\` (**not**) flips true to false and false to true.

\`\`\`javascript
const age = 22;
const hasLicence = true;
const day = "Monday";
const isOpen = true;

const canRent = age >= 21 && hasLicence;   // true
const isWeekend = day === "Saturday" || day === "Sunday";   // false
const isClosed = !isOpen;                                    // false
\`\`\`

JavaScript evaluates these from left to right and stops as soon as the answer is known. With \`&&\`, if the left side is false the whole thing must be false, so the right side is never evaluated. This is called **short-circuit evaluation**, and it lets you write safe checks like \`user && user.name\`: the second part only runs when a user exists.

Python spells these operators as words, \`and\`, \`or\` and \`not\`, but they work the same way.

## The trap: comparing to two values at once

In English you might say "if the day is Saturday or Sunday". Translated word for word, that becomes:

\`\`\`javascript
if (day === "Saturday" || "Sunday") {   // bug!
  console.log("Weekend");
}
\`\`\`

This prints "Weekend" every day of the week. The computer reads it as \`(day === "Saturday") || ("Sunday")\`. On a Monday the left side is false, so \`||\` looks at the right side, which is the string \`"Sunday"\`. A non-empty string counts as true, so the condition passes. Each side of \`||\` must be a complete comparison: \`day === "Saturday" || day === "Sunday"\`.

## Truthy and falsy

That bug happens because conditions don't need booleans. Any value can go in an \`if\`, and JavaScript decides whether it counts as true (**truthy**) or false (**falsy**). The falsy values are a short list worth memorising:

- \`false\`
- \`0\` (and \`-0\`)
- \`""\` (the empty string)
- \`null\`
- \`undefined\`
- \`NaN\`

(\`0n\`, the zero of the less common BigInt type, is also falsy.) **Everything else is truthy**, including some values that surprise people:

\`\`\`javascript
if ("0") { }      // truthy: a non-empty string
if ("false") { }  // truthy: a non-empty string
if ([]) { }       // truthy: an empty array is still an array
\`\`\`

An **array** is a list of values written in square brackets, so \`[]\` is an empty one. In \`const items = [10, 20, 30];\`, \`items[0]\` reads the first value and \`items.length\` is 3, using the same zero-based counting as positions in a string. Module 4 covers arrays properly.

## The misconception: "falsy means missing"

Truthiness is handy for checking whether something exists, but it treats **0 and the empty string as missing**, even when they are perfectly valid values. Consider a shop where a quantity of 0 means "remove this item":

\`\`\`javascript
function describe(quantity) {
  if (!quantity) {
    return "No quantity given";
  }
  return "Quantity: " + quantity;
}
describe(0); // "No quantity given" (wrong: 0 was given)
\`\`\`

The same trap appears with \`||\` for default values. \`||\` returns the first truthy value, so \`const qty = input || 1;\` replaces a real 0 with 1. JavaScript has a better operator for defaults, \`??\` (**nullish coalescing**), which only falls back when the left side is \`null\` or \`undefined\`:

\`\`\`javascript
const a = 0 || 1;  // 1  (0 is falsy, so || falls back)
const b = 0 ?? 1;  // 0  (0 is not null or undefined, so ?? keeps it)
\`\`\`

The safest habit is to **say exactly what you mean**. If you mean "was no quantity given?", write \`quantity === undefined\`. If you mean "is it empty?", write \`text === ""\`. Explicit conditions are easier to read and can't be fooled by a 0.

:::tip Read conditions aloud
Read a condition aloud, expanding each operator: "day equals Saturday, or day equals Sunday". If any part of the sentence isn't a full question, the code probably isn't either.
:::`,
          keyTerms: [
            { term: "Logical operators", definition: "&& (and), || (or) and ! (not), which combine or invert conditions." },
            { term: "Short-circuit evaluation", definition: "Stopping evaluation of && or || as soon as the result is known." },
            { term: "Truthy / falsy", definition: "Whether a value counts as true or false in a condition." },
            { term: "Nullish coalescing (??)", definition: "Returns the right side only when the left side is null or undefined." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Fix the booking rules",
            prompt: `Two functions contain logic bugs. Fix them:

- \`isWeekend(day)\` should return \`true\` only for \`"Saturday"\` and \`"Sunday"\`, and \`false\` for every other day.
- \`canBook(age, hasCard)\` should return \`true\` only when the person is **at least 18 and** has a membership card.

Both functions must return real booleans (\`true\` or \`false\`), not other values.`,
            starter: `function isWeekend(day) {
  return day === "Saturday" || "Sunday";
}

function canBook(age, hasCard) {
  return age >= 18 || hasCard;
}
`,
            solution: `function isWeekend(day) {
  return day === "Saturday" || day === "Sunday";
}

function canBook(age, hasCard) {
  return age >= 18 && hasCard;
}
`,
            tests: [
              { name: "Saturday is the weekend", check: "isWeekend('Saturday') === true" },
              { name: "Sunday is the weekend", check: "isWeekend('Sunday') === true" },
              { name: "Monday is not the weekend", check: "isWeekend('Monday') === false" },
              { name: "an adult with a card can book", check: "canBook(30, true) === true" },
              { name: "an adult without a card cannot book", check: "canBook(30, false) === false" },
              { name: "a 16-year-old with a card cannot book", check: "canBook(16, true) === false" },
              { name: "exactly 18 with a card can book", check: "canBook(18, true) === true" },
            ],
            hints: [
              "Each side of || must be a complete comparison.",
              "\"at least 18 AND has a card\" needs &&, not ||.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which of these values are falsy? Select all that apply.",
              options: ["0", "\"0\"", "\"\"", "[]", "null"],
              answers: [0, 2, 4],
              feedback: [
                "Falsy: the number 0 counts as false.",
                "Truthy: it's a non-empty string, whatever character it contains.",
                "Falsy: the empty string counts as false.",
                "Truthy: an empty array is still an array.",
                "Falsy: null counts as false.",
              ],
              explain: "The falsy values are false, 0, \"\", null, undefined and NaN (plus -0 and 0n). Everything else, including \"0\" and [], is truthy.",
            },
            {
              type: "single",
              prompt: "A settings screen uses `const volume = savedVolume || 50;`. A user saved a volume of 0. What volume does the program use?",
              options: ["50", "0", "undefined", "It throws an error"],
              answer: 0,
              feedback: [
                "Correct, and it's a bug: 0 is falsy, so || falls back to 50. Using ?? would keep the 0.",
                "That's what the user wanted, but || treats 0 as missing.",
                "|| returns one of its two operands; here the right one, 50.",
                "Nothing goes wrong at runtime; the program quietly uses the wrong value.",
              ],
              explain: "|| returns its right side whenever the left side is falsy, including a legitimate 0. ?? only falls back for null or undefined.",
            },
          ],
          takeaways: [
            "&& needs both sides true, || needs at least one, ! flips a boolean; evaluation short-circuits.",
            "Each side of || or && must be a complete condition: day === \"Saturday\" || day === \"Sunday\".",
            "Falsy values are false, 0, \"\", null, undefined and NaN; everything else is truthy.",
            "0 and \"\" are often valid data: write explicit conditions or use ?? for defaults.",
          ],
          resources: [
            { title: "Falsy (MDN glossary)", url: "https://developer.mozilla.org/en-US/docs/Glossary/Falsy", note: "The complete list of falsy values" },
            { title: "Nullish coalescing operator (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing", note: "How ?? differs from ||" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Why do most JavaScript style guides recommend === over ==?",
            options: [
              "=== compares without converting types",
              "=== runs much faster, which matters in large loops",
              "== has been removed from modern JavaScript",
              "=== can compare more kinds of values",
            ],
            answer: 0,
            feedback: [
              "Correct: strict equality only returns true when type and value both match, so its result is predictable.",
              "Speed is not the reason; any difference is tiny. Predictability is the reason.",
              "== still works; it's just easy to misuse.",
              "Both operators can compare any values.",
            ],
            explain: "Loose equality applies coercion rules that produce surprises such as 0 == \"\" being true. Strict equality avoids them.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This function should say whether a traffic light colour means stop. It returns true for \"green\" as well. Click the faulty line.",
            code: `function mustStop(colour) {
  if (colour === "red" || "amber") {
    return true;
  }
  return false;
}`,
            answerLine: 2,
            fix: "  if (colour === \"red\" || colour === \"amber\") {",
            explain: "The right side of || is just the string \"amber\", which is truthy, so the condition is always true. Each side must be a full comparison.",
          },
          {
            type: "scenario",
            scenario: "A loyalty program gives gold status at 1000 points or more, silver at 500 or more, and bronze otherwise. The code checks `if (points >= 500) { tier = \"silver\"; } else if (points >= 1000) { tier = \"gold\"; } else { tier = \"bronze\"; }`.",
            prompt: "What happens to a customer with 1500 points?",
            options: [
              "They get silver, because the first true condition wins",
              "They get gold, because 1500 is at least 1000",
              "They get both silver and gold",
              "They get bronze",
            ],
            answer: 0,
            feedback: [
              "Correct: 1500 >= 500 is true, so the chain stops at silver. The gold branch is unreachable.",
              "The gold check is never reached for anyone, because any value of 1000 or more already passes the first check.",
              "An else if chain runs only one block.",
              "Bronze only runs when both conditions are false.",
            ],
            explain: "Order conditions from most specific (highest threshold) to least specific, because only the first true condition runs.",
          },
          {
            type: "fill",
            prompt: "To give a default value only when a variable is null or undefined (keeping valid values like 0), use the ____ operator.",
            accept: ["??", "nullish coalescing", "nullish coalescing operator"],
            explain: "?? falls back only for null and undefined, whereas || also falls back for 0, \"\" and other falsy values.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the condition so the message prints only when the user is logged in AND is an admin.",
            code: "if (isLoggedIn ____ isAdmin) {\n  console.log(\"Welcome to the admin panel\");\n}",
            accept: ["&&"],
            explain: "&& requires both conditions to be true.",
          },
          {
            type: "multi",
            prompt: "`const items = []; if (items) { console.log(\"has items\"); }` Which statements are true? Select all that apply.",
            options: [
              "It prints \"has items\" even though the array is empty",
              "An empty array is falsy",
              "To check for an empty array you should test items.length === 0",
              "It throws an error because the array is empty",
            ],
            answers: [0, 2],
            feedback: [
              "True: every array is truthy, even an empty one.",
              "False: arrays are always truthy.",
              "True: length tells you how many items there are.",
              "False: there is no error; the condition simply passes.",
            ],
            explain: "Arrays are objects, and all objects are truthy. Check emptiness explicitly with length.",
          },
          {
            type: "short",
            prompt: "Explain in two or three sentences why `\"10\" < \"9\"` is true, and how you would make a price comparison reliable.",
            modelAnswer:
              "When both values are strings, JavaScript compares them as text, character by character. The first characters are \"1\" and \"9\", and \"1\" comes first, so \"10\" counts as smaller. Converting both values with Number() before comparing makes the comparison numeric and reliable.",
            keyPoints: [
              "Two strings are compared as text, character by character",
              "\"1\" sorts before \"9\", so the first character decides",
              "Convert to numbers with Number() before comparing",
            ],
          },
        ],
      },
    },
    {
      id: "loops",
      title: "Repeating with loops",
      summary: "while and for loops, the accumulator pattern, and how to get loops right at their boundaries.",
      lessons: [
        {
          id: "while-loops",
          title: "Repeating while a condition holds",
          objectives: [
            "Write a while loop that stops when its condition becomes false",
            "Trace a loop by hand with a table of variable values",
            "Recognise and avoid infinite loops",
          ],
          body: `Computers are good at doing the same thing many times without mistakes. Copying a line of code ten times is not the way to use that. A **loop** repeats a block of code, and the simplest kind is the \`while\` loop.

## The while loop

\`\`\`javascript
let count = 1;

while (count <= 3) {
  console.log("Count is " + count);
  count = count + 1;
}
console.log("Done");
\`\`\`

This prints \`Count is 1\`, \`Count is 2\`, \`Count is 3\` and then \`Done\`. The loop works like an \`if\` that keeps going back to the top:

1. Check the condition. If it's false, skip past the loop.
2. If it's true, run the block.
3. Go back to step 1.

Each pass through the block is called an **iteration**. The variable that changes each time, \`count\` here, is what eventually makes the condition false and lets the loop finish.

## Tracing a loop by hand

The most reliable way to understand a loop is to **trace** it: act as the computer and write down the value of every variable at each check of the condition. For the loop above:

| Check | count | count <= 3? | Printed |
|---|---|---|---|
| 1st | 1 | true | Count is 1 |
| 2nd | 2 | true | Count is 2 |
| 3rd | 3 | true | Count is 3 |
| 4th | 4 | false | (loop ends) |

Notice that the condition is checked **four** times for **three** iterations. The final check is the one that fails. Tracing takes a minute and removes the guesswork from loops. Professional programmers still do it, on paper or in their heads, whenever a loop surprises them.

## The misconception: the loop stops the instant the condition is false

The condition is only checked at the **top** of each iteration. If it becomes false halfway through the block, the rest of the block still runs:

\`\`\`javascript
let tickets = 1;
while (tickets > 0) {
  tickets = tickets - 1;          // now 0: condition is false...
  console.log("Sold one ticket"); // ...but this still runs
}
\`\`\`

The loop only notices that \`tickets\` is 0 when it goes back to check the condition. Keeping this in mind explains many "it ran one time too many" bugs.

## A worked example: saving up

You save 15 each week. How many weeks until you have at least 100? You don't know the number of repetitions in advance; you only know when to stop. That makes it a natural \`while\` loop:

\`\`\`javascript
const goal = 100;
const perWeek = 15;
let saved = 0;
let weeks = 0;

while (saved < goal) {
  saved = saved + perWeek;
  weeks = weeks + 1;
}
console.log(weeks + " weeks, saved " + saved); // 7 weeks, saved 105
\`\`\`

After 6 weeks you have 90, which is still less than 100, so the loop runs once more. After 7 weeks you have 105 and the condition \`saved < goal\` is false. Also check the edge case: if the goal were 0, the condition would be false at the very first check, the loop body would never run, and the answer would correctly be 0 weeks. A \`while\` loop may run zero times.

## Infinite loops

If nothing in the block ever makes the condition false, the loop never ends. This is an **infinite loop**:

\`\`\`javascript
let saved = 0;
while (saved < 100) {
  console.log("Saving...");
  // forgot to change saved, so the condition is always true
}
\`\`\`

The program doesn't crash. It just keeps going, and a browser tab running it stops responding. Before running any loop, ask two questions: *what changes on every iteration?* and *will that change eventually make the condition false?* If either answer is "nothing" or "not sure", fix the loop first.

:::note Other languages
Python's loop is almost identical: \`while saved < goal:\` followed by an indented block. Almost every mainstream language has a \`while\` loop, because "repeat until a condition changes" is one of the fundamental ideas of programming.
:::`,
          keyTerms: [
            { term: "Loop", definition: "A structure that repeats a block of code." },
            { term: "Iteration", definition: "One pass through the body of a loop." },
            { term: "Tracing", definition: "Following code by hand and recording each variable's value step by step." },
            { term: "Infinite loop", definition: "A loop whose condition never becomes false, so it never ends." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "How many weeks to save?",
            prompt: `Complete \`weeksToSave(goal, perWeek)\` so it returns how many whole weeks of saving \`perWeek\` it takes to reach **at least** \`goal\`, starting from 0.

Examples: \`weeksToSave(100, 15)\` is 7, \`weeksToSave(30, 15)\` is 2, and \`weeksToSave(0, 15)\` is 0.

Use a \`while\` loop. Make sure something inside the loop changes \`saved\`, or the loop will never end.`,
            starter: `function weeksToSave(goal, perWeek) {
  let saved = 0;
  let weeks = 0;
  // Write a while loop here that adds perWeek to saved
  // and counts the weeks, until saved reaches the goal.
  return weeks;
}
`,
            solution: `function weeksToSave(goal, perWeek) {
  let saved = 0;
  let weeks = 0;
  while (saved < goal) {
    saved = saved + perWeek;
    weeks = weeks + 1;
  }
  return weeks;
}
`,
            tests: [
              { name: "100 at 15 per week takes 7 weeks", check: "weeksToSave(100, 15) === 7" },
              { name: "reaching the goal exactly: 30 at 15 per week takes 2 weeks", check: "weeksToSave(30, 15) === 2" },
              { name: "a goal of 0 takes 0 weeks", check: "weeksToSave(0, 15) === 0" },
              { name: "a small goal takes 1 week", check: "weeksToSave(1, 15) === 1" },
              { name: "50 at 10 per week takes 5 weeks", check: "weeksToSave(50, 10) === 5" },
            ],
            hints: [
              "Keep looping while saved is less than goal.",
              "Inside the loop, add perWeek to saved and add 1 to weeks.",
              "Check the case where saved equals goal exactly: should the loop run again?",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "How many times does this loop body run? `let n = 10; while (n < 10) { n = n + 1; }`",
              options: ["0 times", "1 time", "10 times", "It never stops"],
              answer: 0,
              feedback: [
                "Correct: 10 < 10 is false at the very first check, so the body never runs.",
                "The condition is checked before the first iteration, and it's already false.",
                "n starts at 10, not 0.",
                "The loop never starts, so it can't run forever.",
              ],
              explain: "A while loop checks its condition before every iteration, including the first, so it can run zero times.",
            },
            {
              type: "scenario",
              scenario: "A learner's page freezes when they run their code: `let i = 0; while (i < 5) { console.log(i); }`",
              prompt: "What is wrong?",
              options: [
                "Nothing in the loop changes i",
                "console.log can't print numbers inside a loop",
                "The condition should use = instead of <",
                "i should start at 1",
              ],
              answer: 0,
              feedback: [
                "Correct: without i = i + 1 (or similar), i < 5 stays true forever.",
                "console.log prints numbers fine; the problem is the loop never ends.",
                "= would assign, not compare, and wouldn't fix the missing update.",
                "Starting at 1 changes nothing: i still never changes, so the loop still never ends.",
              ],
              explain: "Every loop needs something in its body that moves it towards making the condition false.",
            },
          ],
          takeaways: [
            "A while loop checks its condition before each iteration and may run zero times.",
            "The condition is only checked at the top, not in the middle of the block.",
            "Trace loops with a table of variable values when they surprise you.",
            "Something in the loop must eventually make the condition false, or it never ends.",
          ],
          resources: [
            { title: "Loops and iteration (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration", note: "while, for and related loops" },
          ],
        },
        {
          id: "for-loops",
          title: "Counting with for loops",
          objectives: [
            "Write a for loop and explain its three parts",
            "Use the accumulator pattern to total or count values",
            "Loop over the characters of a string by index",
          ],
          body: `Many loops count: do something 10 times, or once for each character in a word. A \`while\` loop can do that, but the counting code ends up spread across three places. The \`for\` loop puts it all on one line.

## The three parts of a for loop

\`\`\`javascript
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
\`\`\`

The round brackets hold three parts, separated by semicolons:

1. **Initialisation**, \`let i = 1\`: runs once, before anything else.
2. **Condition**, \`i <= 5\`: checked before each iteration, exactly like a \`while\` condition.
3. **Update**, \`i++\`: runs after each iteration. \`i++\` is shorthand for \`i = i + 1\`.

This loop prints 1 to 5. It does exactly the same as this \`while\` loop, but keeps the start, the stopping rule and the step together where you can see them:

\`\`\`javascript
let i = 1;
while (i <= 5) {
  console.log(i);
  i++;
}
\`\`\`

A useful rule of thumb: use \`for\` when you know how many times to repeat, and \`while\` when you only know when to stop. Loop counters are traditionally called \`i\`, one of the few places a single-letter name is normal.

## Shorthand operators

Loops often update variables, so JavaScript has shorthands:

| Shorthand | Means |
|---|---|
| \`i++\` | \`i = i + 1\` |
| \`i--\` | \`i = i - 1\` |
| \`total += x\` | \`total = total + x\` |
| \`total -= x\` | \`total = total - x\` |

## The accumulator pattern

One of the most common jobs for a loop is to combine many values into one result: a total, a count or a maximum. This is the **accumulator pattern**:

1. Before the loop, create a variable for the result, set to a starting value.
2. Inside the loop, update it with each value.
3. After the loop, use the result.

Adding up the numbers from 1 to 100:

\`\`\`javascript
let total = 0;               // 1. start at 0
for (let i = 1; i <= 100; i++) {
  total += i;                // 2. add each number
}
console.log(total);          // 3. 5050
\`\`\`

## The misconception: resetting the accumulator inside the loop

A very common bug is to create the accumulator inside the loop:

\`\`\`javascript
for (let i = 1; i <= 100; i++) {
  let total = 0;   // reset to 0 on every iteration!
  total += i;
}
\`\`\`

Every iteration throws away the running total and starts again. Worse, \`total\` declared inside the braces only exists inside the loop, so code after the loop can't even see it. The accumulator must be created *once*, *before* the loop starts. A close relative gives a wrong answer instead of an error: if \`total\` is declared before the loop but the body says \`total = 0\`, the result is just the last value. Look for that reset.

## Looping over a string

A string is a sequence of characters, and each character has a numbered position called an **index**. Indexes start at **0**, so in \`"cat"\` the \`"c"\` is at index 0 and the \`"t"\` is at index 2. You read a character with square brackets: \`word[0]\`.

That means a \`for\` loop from 0 up to, but not including, \`word.length\` visits every character. Here is a count of the letter "s":

\`\`\`javascript
const word = "mississippi";
let count = 0;
for (let i = 0; i < word.length; i++) {
  if (word[i] === "s") {
    count++;
  }
}
console.log(count); // 4
\`\`\`

This combines everything so far: a loop, a condition inside it and an accumulator that counts. Notice the condition is \`i < word.length\`, not \`<=\`. The last index of an 11-character word is 10, because counting starts at 0. You'll study exactly this kind of boundary in the next lesson.

:::note Other languages
C, Java and many others use the same three-part \`for\` loop. Python is different: \`for i in range(1, 6):\` counts from 1 up to, but not including, 6. The idea of "start, stop, step" is universal; the spelling isn't.
:::`,
          keyTerms: [
            { term: "for loop", definition: "A loop with initialisation, condition and update written together in its header." },
            { term: "Accumulator", definition: "A variable created before a loop and updated each iteration to build up a result, such as a total or count." },
            { term: "Index", definition: "The numbered position of an item in a sequence, starting at 0." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Count the vowels",
            prompt: `Complete \`countVowels(word)\` so it returns how many vowels (a, e, i, o, u) the word contains, counting both lowercase and uppercase letters.

Examples: \`countVowels("banana")\` is 3, \`countVowels("Education")\` is 5, and \`countVowels("")\` is 0.

The loop is already written. You need to add the check and update the accumulator.`,
            starter: `function countVowels(word) {
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    const letter = word[i].toLowerCase();
    // If letter is a, e, i, o or u, add 1 to count
  }
  return count;
}
`,
            solution: `function countVowels(word) {
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    const letter = word[i].toLowerCase();
    if (letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u") {
      count++;
    }
  }
  return count;
}
`,
            tests: [
              { name: "banana has 3 vowels", check: "countVowels('banana') === 3" },
              { name: "uppercase vowels count too", check: "countVowels('Education') === 5" },
              { name: "an empty string has 0 vowels", check: "countVowels('') === 0" },
              { name: "RHYTHM has 0 vowels", check: "countVowels('RHYTHM') === 0" },
              { name: "AEIOU has 5 vowels", check: "countVowels('AEIOU') === 5" },
            ],
            hints: [
              "toLowerCase() has already turned the letter into lowercase, so you only need to compare with lowercase vowels.",
              "Use || between five complete comparisons, such as letter === \"a\" || letter === \"e\" ...",
              "Inside the if, increase the accumulator with count++.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A function is meant to add up all the prices in a basket, but it always returns just the last price. What is the most likely cause?",
              options: [
                "total is set back to 0 inside the loop, so it resets each time",
                "The loop starts at index 1, so it skips the first price in the basket",
                "+= replaces the stored value instead of adding to it when used on numbers",
                "The return statement is inside the loop, so it returns on the first pass",
              ],
              answer: 0,
              feedback: [
                "Correct: the accumulator must be set up once, before the loop, not on every pass.",
                "Skipping the first price would give the sum of the others, not just the last price.",
                "+= adds to the existing value: total += price means total = total + price.",
                "Returning on the first pass would give the first price, not the last one.",
              ],
              explain: "If the accumulator is reset on each iteration, only the final value survives.",
            },
            {
              type: "fill",
              prompt: "In `\"code\"`, the letter \"c\" is at index 0, so the letter \"e\" is at index ____.",
              accept: ["3"],
              explain: "Indexes start at 0: c is 0, o is 1, d is 2 and e is 3. The last index is always length - 1.",
            },
          ],
          takeaways: [
            "A for loop puts initialisation, condition and update in one header.",
            "Use the accumulator pattern: create the result before the loop, update it inside, use it after.",
            "String indexes start at 0, so loop with i < length.",
          ],
        },
        {
          id: "off-by-one-and-invariants",
          title: "Getting loops right: off-by-one errors and invariants",
          objectives: [
            "Recognise the common causes of off-by-one errors",
            "Describe what a loop invariant is and use one to check a loop",
            "Choose boundary tests that expose loop bugs",
          ],
          body: `Most loop bugs don't make a program crash. They make it go one step too far, or stop one step too early. These are called **off-by-one errors**, and they are so common that experienced programmers check for them by habit.

## The fencepost problem

You're building a fence 10 metres long, with a post every metre. How many posts do you need? The quick answer is 10, but it's 11: one at 0 m, one at 1 m and so on up to one at 10 m. Ten *gaps* need eleven *posts*. Mixing up "how many gaps" with "how many posts" is the classic off-by-one error, often called a **fencepost error**.

The same confusion appears in code whenever you count items versus positions, or the steps between them.

## Four places off-by-one errors hide

1. **< versus <=.** \`for (let i = 1; i < 10; i++)\` runs for 1 to 9, which is nine times. If you meant 1 to 10, you need \`<=\`.
2. **Starting at 0 versus 1.** Indexes start at 0, but people count from 1. The third item is at index 2.
3. **The last index.** A string or list of length 5 has indexes 0 to 4. Index 5 doesn't exist, and reading it in JavaScript gives \`undefined\` instead of an error, so the bug can slip through silently.
4. **Counting backwards.** To go from the last character to the first, start at \`length - 1\` and continue while \`i >= 0\`.

Here is a function that should reverse a word but has two of these errors:

\`\`\`javascript
function reverseText(text) {
  let result = "";
  for (let i = text.length; i > 0; i--) {
    result += text[i];
  }
  return result;
}
reverseText("abc"); // "undefinedcb"
\`\`\`

Starting at \`text.length\` reads one position past the end, which gives \`undefined\`, and joining it to the string produces the text "undefined". Stopping at \`i > 0\` skips index 0, so the first letter never appears. The fix is \`let i = text.length - 1\` and \`i >= 0\`.

## A tool for thinking: the loop invariant

How can you convince yourself a loop is right without trying every input? One powerful idea is the **loop invariant**: a statement about your variables that is true before the loop starts and remains true after every iteration.

Take this loop, which sums the first \`n\` items of a list called \`numbers\`:

\`\`\`javascript
let total = 0;
for (let i = 0; i < n; i++) {
  total += numbers[i];
}
\`\`\`

A useful invariant is: **"at the top of each check, \`total\` is the sum of the first \`i\` items."** Check it in three steps:

- **Start:** before the loop, \`i\` is 0 and \`total\` is 0. The sum of the first 0 items is 0. True.
- **Each step:** if \`total\` is the sum of the first \`i\` items, adding \`numbers[i]\` makes it the sum of the first \`i + 1\` items, and then \`i\` increases by one. Still true.
- **End:** the loop stops when \`i\` equals \`n\`. So \`total\` is the sum of the first \`n\` items, which is exactly what we wanted.

If the loop had used \`i <= n\`, the end step would fail: it would stop at \`i\` = \`n + 1\` and include one item too many. You don't need to write invariants formally. Asking "what is always true at the top of this loop, and does it give me the answer when the loop stops?" catches many off-by-one errors before you even run the code.

## The misconception: it worked on my example

The biggest trap is testing a loop with one typical input, seeing the right answer and moving on. Off-by-one errors often give correct results for typical inputs and only fail at the edges. Always test:

- an **empty** input (an empty string or list),
- a **single** item,
- the **exact boundary** of any limit, such as the last valid index or a range that starts and ends on the same number.

:::tip The three-test habit
For every loop you write, test the empty case, the one-item case and one normal case. Together they catch the large majority of off-by-one errors.
:::`,
          keyTerms: [
            { term: "Off-by-one error", definition: "A loop or index that goes one step too far or stops one step too early." },
            { term: "Fencepost error", definition: "Confusing a count of items with a count of the gaps between them." },
            { term: "Loop invariant", definition: "A statement that is true before a loop starts and after every iteration, used to reason that the loop is correct." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Fix the off-by-one errors",
            prompt: `Both functions contain off-by-one errors. Fix them:

- \`sumRange(start, end)\` should add up every whole number from \`start\` to \`end\`, **including both ends**. \`sumRange(1, 5)\` is 15.
- \`reverseText(text)\` should return the text backwards. \`reverseText("abc")\` is \`"cba"\`.

Run the tests, read which ones fail, then trace the loops by hand to see why.`,
            starter: `function sumRange(start, end) {
  let total = 0;
  for (let i = start; i < end; i++) {
    total += i;
  }
  return total;
}

function reverseText(text) {
  let result = "";
  for (let i = text.length; i > 0; i--) {
    result += text[i];
  }
  return result;
}
`,
            solution: `function sumRange(start, end) {
  let total = 0;
  for (let i = start; i <= end; i++) {
    total += i;
  }
  return total;
}

function reverseText(text) {
  let result = "";
  for (let i = text.length - 1; i >= 0; i--) {
    result += text[i];
  }
  return result;
}
`,
            tests: [
              { name: "sumRange(1, 5) is 15", check: "sumRange(1, 5) === 15" },
              { name: "a range of one number: sumRange(3, 3) is 3", check: "sumRange(3, 3) === 3" },
              { name: "sumRange(4, 6) is 15", check: "sumRange(4, 6) === 15" },
              { name: "reverseText('abc') is 'cba'", check: "reverseText('abc') === 'cba'" },
              { name: "a single character stays the same", check: "reverseText('a') === 'a'" },
              { name: "the empty string stays empty", check: "reverseText('') === ''" },
            ],
            hints: [
              "\"Including both ends\" means the loop must also run when i equals end.",
              "The last index of text is text.length - 1, not text.length.",
              "The first character is at index 0, so the backwards loop must also run when i is 0.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "How many times does `for (let i = 0; i < 10; i++)` run its body?",
              options: ["10", "9", "11", "It depends on the body"],
              answer: 0,
              feedback: [
                "Correct: i takes the values 0 to 9, which is ten values.",
                "Starting at 0 gives one more iteration than starting at 1 would.",
                "i < 10 stops before i reaches 10, so there's no eleventh run.",
                "The header alone decides the count here, as long as the body doesn't change i.",
              ],
              explain: "Starting at 0 with i < n runs exactly n times. This is the standard pattern for visiting every index.",
            },
            {
              type: "debug",
              language: "javascript",
              prompt: "This function should print every item in a list, but its last line of output is `undefined`. Click the faulty line.",
              code: `function printAll(items) {
  for (let i = 0; i <= items.length; i++) {
    console.log(items[i]);
  }
}`,
              answerLine: 2,
              fix: "  for (let i = 0; i < items.length; i++) {",
              explain: "The last valid index is items.length - 1. Using <= reads one position past the end, which gives undefined.",
            },
          ],
          takeaways: [
            "Off-by-one errors come from < vs <=, counting from 0 vs 1, the last index and backward loops.",
            "A loop invariant is a fact that stays true every iteration; check it at the start, each step and the end.",
            "Always test empty input, a single item and the exact boundary.",
          ],
          resources: [
            { title: "Off-by-one error (Wikipedia)", url: "https://en.wikipedia.org/wiki/Off-by-one_error", note: "Including the fencepost problem" },
            { title: "Loop invariant (Wikipedia)", url: "https://en.wikipedia.org/wiki/Loop_invariant", note: "The formal idea behind this lesson's checking technique" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "You need to keep asking a game player for a move until they choose a valid square. You don't know how many tries it will take.",
            prompt: "Which loop fits best?",
            options: [
              "A while loop: you know when to stop, not how many times",
              "A for loop from 1 to 10, since ten tries is enough for most players",
              "A for loop counting down from 10, so the player sees the tries remaining",
              "No loop: repeat the question code once for each square on the board",
            ],
            answer: 0,
            feedback: [
              "Correct: while loops suit \"repeat until something changes\".",
              "A fixed count of 10 might be too many or too few; you can't know in advance.",
              "Counting down is still a fixed number of repetitions.",
              "Copying code is error-prone and still gives a fixed number of tries.",
            ],
            explain: "Use for when you know how many repetitions you need, and while when you only know the stopping condition.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This function should return the total of all the numbers in a list, but it returns only the last number. Click the faulty line.",
            code: `function sum(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total = numbers[i];
  }
  return total;
}`,
            answerLine: 4,
            fix: "    total += numbers[i];",
            explain: "total = numbers[i] replaces the running total each time. The accumulator must add to itself: total += numbers[i].",
          },
          {
            type: "single",
            prompt: "What does this print? `let s = \"\"; for (let i = 3; i > 0; i--) { s += i; } console.log(s);`",
            options: ["321", "3210", "6", "123"],
            answer: 0,
            feedback: [
              "Correct: i takes the values 3, 2 and 1, and each is joined onto the string.",
              "The loop stops when i > 0 is false, so 0 is never added.",
              "s starts as a string, so += joins text instead of adding numbers.",
              "The loop counts down, so 3 comes first.",
            ],
            explain: "Tracing the loop gives i = 3, 2, 1. Because s is a string, each number is concatenated.",
          },
          {
            type: "fill",
            prompt: "A loop that walks backwards through every character of `text` should start with `let i = text.length - 1` and keep going while `i >= ____`.",
            accept: ["0"],
            explain: "The first character is at index 0, so the loop must still run when i is 0.",
          },
          {
            type: "multi",
            prompt: "You've written a loop that processes a list. Which tests are most likely to reveal an off-by-one error? Select all that apply.",
            options: [
              "An empty list",
              "A list with exactly one item",
              "A list where the item you want is the last one",
              "Running the same normal-sized list again",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: the loop should run zero times without failing.",
              "Yes: one item exercises the start and end of the loop at once.",
              "Yes: the last item is where a < vs <= mistake shows up.",
              "No: repeating a test that already passes adds no new information.",
            ],
            explain: "Off-by-one errors live at the edges: empty input, single items and the first or last position.",
          },
          {
            type: "order",
            prompt: "Put the steps of the accumulator pattern in order.",
            items: [
              "Create the result variable with a starting value, before the loop",
              "Start the loop over the values",
              "Update the result with the current value inside the loop",
              "Use the finished result after the loop ends",
            ],
            explain: "The accumulator must exist before the loop, be updated on each iteration and only be used once every value has been included.",
          },
          {
            type: "short",
            prompt: "A loop sums a list with `for (let i = 0; i < n; i++) { total += numbers[i]; }` and `total` starts at 0. State a loop invariant for it and explain how it shows the loop gives the right answer.",
            modelAnswer:
              "Invariant: at the top of each check, total equals the sum of the first i numbers. It is true at the start because i and total are both 0. Each iteration adds numbers[i] and then increases i, so it stays true. When the loop stops, i equals n, so total is the sum of the first n numbers, which is the answer we want.",
            keyPoints: [
              "Invariant: total is the sum of the first i items",
              "True at the start (i = 0, total = 0)",
              "Each iteration keeps it true",
              "When the loop ends with i = n, total is the full sum",
            ],
          },
        ],
      },
    },
    {
      id: "functions-and-collections",
      title: "Functions and collections",
      summary: "Package code into functions that return values, understand scope and pure functions, and work with arrays, objects, map, filter and reduce.",
      lessons: [
        {
          id: "functions-and-return",
          title: "Functions: parameters and return values",
          objectives: [
            "Define and call a function with parameters",
            "Explain the difference between returning a value and printing it",
            "Use a function's return value in further calculations",
          ],
          body: `As programs grow, you'll find yourself writing the same steps in several places. A **function** packages those steps under a name, so you write them once and use them anywhere. Functions are also the main tool for decomposition: each small step of a big problem becomes a small function.

## Defining and calling a function

\`\`\`javascript
function rectangleArea(width, height) {
  return width * height;
}

const kitchen = rectangleArea(3, 4);
console.log(kitchen); // 12
\`\`\`

The first three lines **define** the function. Nothing runs yet; you've only described what should happen. \`width\` and \`height\` are **parameters**: names for the inputs the function will receive.

The line \`rectangleArea(3, 4)\` **calls** the function. The values in the brackets, 3 and 4, are **arguments**. When the function runs, \`width\` refers to 3 and \`height\` refers to 4. You can call it as often as you like with different arguments: \`rectangleArea(2.5, 6)\` gives 15.

## return hands a value back

The \`return\` statement does two things:

1. It sends a value back to the place where the function was called. The call \`rectangleArea(3, 4)\` *becomes* the value 12, which is then stored in \`kitchen\`.
2. It ends the function immediately. Any lines after a \`return\` that runs are skipped.

A function without a \`return\` statement still finishes, but it gives back \`undefined\`.

## The misconception: console.log is not return

This is the single most common confusion for new programmers. Look at two versions:

\`\`\`javascript
function areaPrinted(width, height) {
  console.log(width * height);
}

function areaReturned(width, height) {
  return width * height;
}
\`\`\`

Called on its own, each seems to "give 12": one prints 12 on the screen, and the other produces 12 that you could print. The difference appears as soon as you try to *use* the result:

\`\`\`javascript
const a = areaPrinted(3, 4);   // prints 12
console.log(a * 10);           // NaN: a is undefined, and undefined * 10 is NaN

const b = areaReturned(3, 4);  // prints nothing
console.log(b * 10);           // 120
\`\`\`

\`console.log\` shows a value to a *human*. It doesn't hand anything to the rest of the *program*. Think of a calculator: \`console.log\` is the display, while \`return\` is someone passing you a slip of paper with the number on it. You can only do more maths with the slip.

The rule that follows: **functions that calculate something should return it, and leave the printing to the code that calls them.** Then the same function can feed a calculation, a test, a web page or a report.

## Building functions from functions

Because a call becomes its return value, functions can use each other:

\`\`\`javascript
function rectangleArea(width, height) {
  return width * height;
}

function floorCost(width, height, pricePerSquareMetre) {
  return rectangleArea(width, height) * pricePerSquareMetre;
}

console.log(floorCost(3, 4, 25)); // 300
\`\`\`

\`floorCost\` doesn't need to know *how* the area is worked out. It trusts \`rectangleArea\` to return it. This is decomposition in code: each function solves one small problem, and bigger functions combine them.

## Arrow functions

You will often see a shorter way to write small functions, called an **arrow function**:

\`\`\`javascript
const double = (n) => n * 2;
console.log(double(21)); // 42
\`\`\`

When the arrow is followed directly by an expression, that expression is returned automatically. If you use curly braces after the arrow, you must write \`return\` yourself, just like a normal function.

:::note Other languages
Python defines functions with \`def area(width, height):\` and also uses \`return\`. A Python function with no \`return\` gives back \`None\`, the equivalent of \`undefined\`. The print-versus-return confusion is just as common there.
:::`,
          keyTerms: [
            { term: "Function", definition: "A named, reusable block of code that can take inputs and return a result." },
            { term: "Parameter", definition: "A name in a function definition for an input the function will receive." },
            { term: "Argument", definition: "The actual value passed to a function when it is called." },
            { term: "Return value", definition: "The value a function hands back to its caller; undefined if there is no return." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Return, don't just print",
            prompt: `\`floorCost\` uses \`rectangleArea\` to work out the price of flooring a room. It currently produces \`NaN\`, because \`rectangleArea\` prints the area instead of returning it.

Fix \`rectangleArea\` so that it **returns** the area. \`floorCost\` should then work without changes: \`floorCost(3, 4, 10)\` is 120.`,
            starter: `function rectangleArea(width, height) {
  console.log(width * height);
}

function floorCost(width, height, pricePerSquareMetre) {
  return rectangleArea(width, height) * pricePerSquareMetre;
}
`,
            solution: `function rectangleArea(width, height) {
  return width * height;
}

function floorCost(width, height, pricePerSquareMetre) {
  return rectangleArea(width, height) * pricePerSquareMetre;
}
`,
            tests: [
              { name: "rectangleArea(3, 4) returns 12", check: "rectangleArea(3, 4) === 12" },
              { name: "rectangleArea works with decimals", check: "rectangleArea(2.5, 2) === 5" },
              { name: "floorCost(3, 4, 10) is 120", check: "floorCost(3, 4, 10) === 120" },
              { name: "floorCost(2.5, 2, 20) is 100", check: "floorCost(2.5, 2, 20) === 100" },
            ],
            hints: [
              "A function without return gives back undefined, and undefined * 10 is NaN.",
              "Replace the console.log line with a return statement.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "`function greet(name) { console.log(\"Hi \" + name); }` What is stored in `x` after `const x = greet(\"Ana\");`?",
              options: ["undefined", "\"Hi Ana\"", "\"Ana\"", "null"],
              answer: 0,
              feedback: [
                "Correct: the function prints a message but has no return, so it gives back undefined.",
                "That text is printed, not returned. Printing doesn't hand a value back.",
                "The argument goes into the function; it isn't returned automatically.",
                "A function without return gives undefined, not null.",
              ],
              explain: "console.log shows a value to the user; only return gives a value back to the calling code.",
            },
            {
              type: "fill",
              prompt: "In `function add(a, b) { return a + b; }` called as `add(2, 3)`, the names `a` and `b` are parameters, and the values 2 and 3 are ____.",
              accept: ["arguments", "argument"],
              explain: "Parameters are the names in the definition; arguments are the actual values passed in a call.",
            },
          ],
          takeaways: [
            "A function packages steps under a name; parameters name its inputs and arguments supply them.",
            "return hands a value back to the caller and ends the function; without it you get undefined.",
            "Printing shows a value to a person; returning lets the program use it. Calculating functions should return.",
          ],
          resources: [
            { title: "Functions (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions", note: "Defining and calling functions, parameters and return values" },
          ],
        },
        {
          id: "scope-and-pure-functions",
          title: "Scope and pure functions",
          objectives: [
            "Explain where a variable can be used based on where it was declared",
            "Identify side effects in a function",
            "Rewrite a function so its result depends only on its inputs",
          ],
          body: `Once a program has several functions, a question arises: which parts of the code can see which variables? The answer, called **scope**, explains a whole family of confusing bugs, and leads to one of the most useful ideas in programming: the pure function.

## Scope: where a name exists

A variable declared with \`let\` or \`const\` exists only inside the **block**, the pair of curly braces, where it was declared. Code inside that block, including blocks nested within it, can use it. Code outside cannot.

\`\`\`javascript
const shopName = "Corner Shop";    // declared outside any block

function receiptHeader(customer) {
  const greeting = "Thanks, " + customer;   // only exists inside the function
  return shopName + ": " + greeting;        // can see shopName from outside
}

console.log(receiptHeader("Kim")); // Corner Shop: Thanks, Kim
console.log(greeting);             // ReferenceError: greeting is not defined
\`\`\`

The rule works like one-way glass: **inner code can see outward, but outer code can't see inward**. Parameters behave like variables declared inside the function, so \`customer\` also only exists while \`receiptHeader\` runs.

This is a feature, not an inconvenience. Because \`greeting\` is local, another function can have its own \`greeting\` variable without any clash. Each function is a small, sealed workspace.

## Shadowing

If an inner block declares a variable with the same name as an outer one, the inner one **shadows** it: inside the block, the name refers to the inner variable. That's legal but confusing, so choose distinct names.

## Side effects

A function has a **side effect** when it changes something outside itself, or interacts with the outside world. Examples include changing a variable declared outside the function, printing to the console, saving a file and modifying a list that was passed in.

Some side effects are the whole point. A program that never prints anything is useless. The trouble comes from side effects you didn't expect. Look at this function:

\`\`\`javascript
let discountRate = 0.1;
let finalPrice = 0;

function applyDiscount(price) {
  finalPrice = price - price * discountRate;
}
\`\`\`

It reads one outside variable and changes another. To know what \`applyDiscount(100)\` does, you have to know the current value of \`discountRate\`, which any other code might have changed. And its result isn't returned; it's left in \`finalPrice\`, where the next call will overwrite it. Testing it means setting up outside variables first and inspecting them afterwards.

## Pure functions

A **pure function** follows two rules:

1. Its result depends **only on its arguments**. The same arguments always give the same result.
2. It has **no side effects**. It changes nothing outside itself.

Here is the discount function rewritten as a pure function:

\`\`\`javascript
function applyDiscount(price, rate) {
  return price - price * rate;
}

const sale = applyDiscount(100, 0.25); // 75, every time
\`\`\`

Everything the function needs comes in through its parameters, and everything it produces goes out through \`return\`. You can understand it by reading four lines, test it with one call, and use it anywhere without worrying about what else it might disturb.

## The misconception: global variables are simpler

Beginners often prefer variables declared outside every function, called **global variables**, because every function can reach them and there's no need to pass arguments around. It feels simpler, and in a 20-line program it is. But every function that reads or writes a global variable is connected to every other function that does too. When the value is wrong, any of them could be the culprit. As a program grows, those hidden connections become the main source of bugs.

Passing values in as arguments and getting results back with \`return\` makes the connections visible. Aim to write most of your functions as pure functions, and keep the side effects, such as printing and saving, at the edges of the program.

:::note Other languages
Almost every modern language uses block or function scope in a similar way. Some languages, such as Haskell, are built around pure functions and make side effects explicit. You don't need such a language to benefit from the idea.
:::`,
          keyTerms: [
            { term: "Scope", definition: "The region of code in which a variable can be used." },
            { term: "Global variable", definition: "A variable declared outside every function, visible to all code in the program." },
            { term: "Side effect", definition: "Any change a function makes outside itself, such as changing an outer variable or printing." },
            { term: "Pure function", definition: "A function whose result depends only on its arguments and which has no side effects." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Make the discount function pure",
            prompt: `Rewrite \`applyDiscount\` as a pure function:

- It takes two parameters, \`price\` and \`rate\`, where rate is a decimal such as 0.25 for 25%.
- It **returns** the discounted price.
- It must not read or change the outer variables \`discountRate\` and \`finalPrice\`. Leave those two declarations in place; the tests use them to check that your function ignores them.

\`applyDiscount(100, 0.25)\` should return 75.`,
            starter: `let discountRate = 0.1;
let finalPrice = 0;

function applyDiscount(price) {
  finalPrice = price - price * discountRate;
}
`,
            solution: `let discountRate = 0.1;
let finalPrice = 0;

function applyDiscount(price, rate) {
  return price - price * rate;
}
`,
            tests: [
              { name: "applyDiscount(100, 0.25) returns 75", check: "applyDiscount(100, 0.25) === 75" },
              { name: "applyDiscount(80, 0.5) returns 40", check: "applyDiscount(80, 0.5) === 40" },
              { name: "a rate of 0 leaves the price unchanged", check: "applyDiscount(60, 0) === 60" },
              { name: "does not change finalPrice", check: "(finalPrice = 0, applyDiscount(100, 0.25), finalPrice === 0)" },
              { name: "ignores the outer discountRate", check: "(discountRate = 0.9, applyDiscount(100, 0.5) === 50)" },
            ],
            hints: [
              "Add a second parameter called rate and use it instead of discountRate.",
              "Replace the assignment to finalPrice with a return statement.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Inside a function you declare `const total = 5;`. After the function finishes, code outside it runs `console.log(total)`, and no other `total` exists. What happens?",
              options: [
                "A ReferenceError, because total only exists inside the function",
                "It prints 5",
                "It prints undefined, because the function has already finished running",
                "It prints 0",
              ],
              answer: 0,
              feedback: [
                "Correct: variables declared inside a function are local to it.",
                "Outer code can't see variables declared inside a function.",
                "undefined is printed for declared-but-unset variables; total isn't declared out here at all, so you get an error.",
                "Variables don't default to 0 in JavaScript.",
              ],
              explain: "Scope is one-way: inner code can see outer variables, but not the other way round.",
            },
            {
              type: "multi",
              prompt: "Which of these functions are pure? Select all that apply.",
              options: [
                "function square(n) { return n * n; }",
                "function addToTotal(n) { total += n; }",
                "function fullName(first, last) { return first + \" \" + last; }",
                "function logPrice(p) { console.log(p); return p; }",
              ],
              answers: [0, 2],
              feedback: [
                "Pure: the result depends only on n, and nothing outside changes.",
                "Not pure: it changes an outer variable.",
                "Pure: same inputs, same output, no side effects.",
                "Not pure: printing is a side effect, even though it returns its input.",
              ],
              explain: "A pure function uses only its arguments and changes nothing outside itself; printing and modifying outer variables are side effects.",
            },
          ],
          takeaways: [
            "let and const variables exist only in the block where they are declared; inner code can see outward, not inward.",
            "A side effect is any change outside the function, including printing and changing outer variables.",
            "Pure functions take everything through parameters and give everything back with return, which makes them easy to test and reuse.",
          ],
          resources: [
            { title: "Scope (MDN glossary)", url: "https://developer.mozilla.org/en-US/docs/Glossary/Scope", note: "Global, function and block scope" },
            { title: "Pure function (Wikipedia)", url: "https://en.wikipedia.org/wiki/Pure_function", note: "The general definition and its benefits" },
          ],
        },
        {
          id: "arrays-and-objects",
          title: "Arrays and objects",
          objectives: [
            "Create arrays, read and change items by index, and loop over them",
            "Create objects and read their properties",
            "Process an array of objects to answer a question about the data",
          ],
          body: `So far each variable has held one value. Real programs handle many: every item in a basket, every student in a class. **Collections** hold many values under one name. JavaScript has two you'll use constantly: arrays for ordered lists, and objects for named properties.

## Arrays: ordered lists

An **array** is written with square brackets, items separated by commas:

\`\`\`javascript
const scores = [72, 88, 95];

console.log(scores[0]);      // 72  (the first item is at index 0)
console.log(scores.length);  // 3
scores[1] = 90;              // change the second item
scores.push(61);             // add an item to the end
console.log(scores.length);  // 4
\`\`\`

Arrays use the same zero-based indexes you met with strings, so the last item is at \`scores.length - 1\`. Reading an index that doesn't exist gives \`undefined\`.

To visit every item, you can use a \`for\` loop with an index, or the simpler **for...of** loop, which hands you each item in turn:

\`\`\`javascript
let total = 0;
for (const score of scores) {
  total += score;
}
console.log(total / scores.length); // the average
\`\`\`

Use \`for...of\` when you need each item, and an index loop when you also need the position.

## Objects: named properties

An array is good for many values of the same kind. To describe one *thing* with several facts about it, use an **object**: a set of named **properties**, written with curly braces.

\`\`\`javascript
const book = {
  title: "Dune",
  author: "Frank Herbert",
  year: 1965,
};

console.log(book.title);      // Dune
console.log(book["year"]);    // 1965 (bracket notation)
book.read = true;             // add a new property
console.log(book.pages);      // undefined: no such property
\`\`\`

Each property has a name, called a **key**, and a value. Dot notation, \`book.title\`, is the everyday way to read one. Bracket notation, \`book["title"]\`, does the same and is needed when the key is stored in a variable. That lets you update a counter chosen while the program runs:

\`\`\`javascript
const counts = { A: 0, B: 0 };
const grade = "B";
counts[grade] += 1;
console.log(counts.B);   // 1
\`\`\`

Writing \`counts.grade\` would look for a property literally named \`grade\`.

## Arrays of objects: real data

Most real data is a list of records, so you'll constantly combine the two: an array where each item is an object.

\`\`\`javascript
const expenses = [
  { item: "Rent", amount: 800 },
  { item: "Groceries", amount: 210 },
  { item: "Phone", amount: 35 },
];

let total = 0;
let biggest = expenses[0];
for (const expense of expenses) {
  total += expense.amount;
  if (expense.amount > biggest.amount) {
    biggest = expense;
  }
}
console.log(total);         // 1045
console.log(biggest.item);  // Rent
\`\`\`

Read \`expense.amount\` as "the amount property of the current expense". The loop combines patterns you already know: an accumulator for the total and the "largest so far" algorithm from the very first lesson.

## The misconception: const means the array can't change

\`const scores = [72, 88, 95]\` followed by \`scores.push(61)\` works without error, which surprises many beginners. \`const\` stops the *name* from being pointed at a different value. It does not freeze the array or object the name refers to. You can add, remove and change items; you just can't write \`scores = [1, 2]\`.

A related surprise: \`const copy = scores;\` does **not** copy the array. It creates a second name for the *same* array, so \`copy.push(5)\` changes \`scores\` too. Arrays and objects are shared, not copied, when you assign them or pass them to a function. When you do need a separate copy of an array, \`[...scores]\` (called *spread syntax*) makes one; for now, the key point is that two names can point at one array.

The same goes for comparing: \`[1, 2] === [1, 2]\` is \`false\`, because \`===\` on arrays and objects asks "is this the very same array?", not "do they contain the same things?".

:::note Other languages
Python calls these a *list*, \`[72, 88, 95]\`, and a *dictionary*, \`{"title": "Dune"}\`, read with \`book["title"]\`. Java uses arrays and classes. The ideas of indexed lists and named fields appear in almost every language.
:::`,
          keyTerms: [
            { term: "Array", definition: "An ordered list of values, accessed by zero-based index." },
            { term: "Object", definition: "A collection of named properties, each a key with a value." },
            { term: "Property", definition: "A named value stored in an object, such as title in book.title." },
            { term: "for...of", definition: "A loop that visits each item of an array in turn." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Analyse a list of expenses",
            prompt: `Each expense is an object like \`{ item: "Rent", amount: 800 }\`. Complete two functions:

- \`totalSpent(expenses)\` returns the sum of all the \`amount\` values (0 for an empty list).
- \`biggestExpense(expenses)\` returns the **item name** of the expense with the largest amount. You can assume the list has at least one expense.

A sample list, \`sample\`, is provided for you to experiment with.`,
            starter: `const sample = [
  { item: "Rent", amount: 800 },
  { item: "Groceries", amount: 210 },
  { item: "Phone", amount: 35 },
];

function totalSpent(expenses) {
  let total = 0;
  // add each expense's amount to total
  return total;
}

function biggestExpense(expenses) {
  // start with the first expense as the biggest so far
  return "";
}
`,
            solution: `const sample = [
  { item: "Rent", amount: 800 },
  { item: "Groceries", amount: 210 },
  { item: "Phone", amount: 35 },
];

function totalSpent(expenses) {
  let total = 0;
  for (const expense of expenses) {
    total += expense.amount;
  }
  return total;
}

function biggestExpense(expenses) {
  let biggest = expenses[0];
  for (const expense of expenses) {
    if (expense.amount > biggest.amount) {
      biggest = expense;
    }
  }
  return biggest.item;
}
`,
            tests: [
              { name: "totalSpent(sample) is 1045", check: "totalSpent(sample) === 1045" },
              { name: "totalSpent of an empty list is 0", check: "totalSpent([]) === 0" },
              { name: "biggestExpense(sample) is 'Rent'", check: "biggestExpense(sample) === 'Rent'" },
              { name: "finds the biggest when it is last", check: "biggestExpense([{ item: 'Bus', amount: 3 }, { item: 'Laptop', amount: 900 }]) === 'Laptop'" },
              { name: "works with a single expense", check: "biggestExpense([{ item: 'Tea', amount: 2 }]) === 'Tea'" },
            ],
            hints: [
              "Use for (const expense of expenses) and read expense.amount.",
              "For the biggest, keep a variable holding the biggest expense object so far, and compare amounts.",
              "Return biggest.item, the name, not the whole object.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "`const list = [\"a\", \"b\", \"c\"]; list.push(\"d\");` What happens?",
              options: [
                "It works: list now has four items",
                "TypeError, because items can't be added to a const array",
                "It replaces \"c\" with \"d\", since const fixes the array's length",
                "Nothing happens, because const arrays are frozen and push is ignored",
              ],
              answer: 0,
              feedback: [
                "Correct: const only stops you reassigning the name (list = somethingElse); the array itself can still change.",
                "Only reassigning the name (list = ...) causes that error.",
                "push adds to the end; const does not fix the length, so nothing is replaced.",
                "const does not freeze arrays or objects.",
              ],
              explain: "const fixes which array the name refers to, not the array's contents.",
            },
            {
              type: "code",
              language: "javascript",
              prompt: "Complete the line so it prints the city of the user: `London`.",
              code: "const user = { name: \"Priya\", city: \"London\" };\nconsole.log(user.____);",
              accept: ["city"],
              explain: "Dot notation reads a property by its key: user.city.",
            },
          ],
          takeaways: [
            "Arrays are ordered lists with zero-based indexes; for...of visits each item.",
            "Objects group named properties; read them with dot or bracket notation.",
            "Arrays of objects represent real records; loop over them and read each record's properties.",
            "const doesn't freeze an array or object, and assigning an array to a new name doesn't copy it.",
          ],
          resources: [
            { title: "Indexed collections (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections", note: "Arrays in depth" },
            { title: "Working with objects (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects", note: "Creating objects and using properties" },
          ],
        },
        {
          id: "map-filter-reduce",
          title: "Transforming lists with map, filter and reduce",
          objectives: [
            "Recognise the transform, select and combine loop patterns",
            "Use map, filter and reduce with arrow functions",
            "Avoid the missing-return and missing-initial-value mistakes",
          ],
          body: `If you look at the loops you've written so far, most do one of three jobs:

- **Transform** every item: turn a list of prices into a list of prices with tax.
- **Select** some items: keep only the products that are in stock.
- **Combine** all items into one value: add up a total.

These patterns are so common that arrays have built-in methods for each one: \`map\`, \`filter\` and \`reduce\`. Each takes a **function** describing what to do with one item, and the method takes care of the loop. A function passed to another function like this is called a **callback**.

## A callback is just a function

You can pass any function you have already written, by name and without parentheses:

\`\`\`javascript
function addTax(price) {
  return price * 1.5;
}

console.log([10, 25, 4].map(addTax)); // [15, 37.5, 6]
\`\`\`

\`map\` calls \`addTax\` for you, once per item. Writing \`addTax()\` with parentheses would call it immediately, with no price. Most code skips the separate name and writes the function in place as an **arrow function**: \`(price) => price * 1.5\` means "take \`price\` and return \`price * 1.5\`". The examples below use that shorter form.

## map: transform every item

\`\`\`javascript
const prices = [10, 25, 4];

// with a loop
const withTax = [];
for (const price of prices) {
  withTax.push(price * 1.5);
}

// with map
const withTax2 = prices.map((price) => price * 1.5);
console.log(withTax2); // [15, 37.5, 6]
\`\`\`

\`map\` calls your function once for each item and collects the **return values** into a **new array** of the same length. The original \`prices\` array is unchanged.

## filter: keep some items

\`\`\`javascript
const scores = [45, 82, 67, 90, 38];
const passing = scores.filter((score) => score >= 50);
console.log(passing); // [82, 67, 90]
\`\`\`

Your function returns \`true\` to keep an item or \`false\` to drop it. \`filter\` returns a new array containing only the kept items, possibly fewer than before, possibly none.

## reduce: combine into one value

\`reduce\` is the accumulator pattern packaged as a method:

\`\`\`javascript
const total = scores.reduce((sum, score) => sum + score, 0);
console.log(total); // 322
\`\`\`

It takes two arguments: a function and a **starting value**, here 0. The function receives the running result (\`sum\`) and the current item (\`score\`) and returns the new running result. Compare it with the loop version: \`let sum = 0\` is the starting value, and \`sum = sum + score\` is the function body.

Tracing it step by step shows the running result being handed from one call to the next:

| Call | \`sum\` (running result) | \`score\` | Returns |
| --- | --- | --- | --- |
| 1 | 0 (the starting value) | 45 | 45 |
| 2 | 45 | 82 | 127 |
| 3 | 127 | 67 | 194 |
| 4 | 194 | 90 | 284 |
| 5 | 284 | 38 | 322 |

The value returned by the last call, 322, is the result of \`reduce\`.

## Chaining

Because \`map\` and \`filter\` return arrays, you can call another method straight on the result. Here's the total value of in-stock products:

\`\`\`javascript
const products = [
  { name: "Pen", price: 2, inStock: true },
  { name: "Lamp", price: 30, inStock: false },
  { name: "Mug", price: 8, inStock: true },
];

const stockValue = products
  .filter((p) => p.inStock)
  .reduce((sum, p) => sum + p.price, 0);
console.log(stockValue); // 10
\`\`\`

Read it as a sentence: "take the products, keep the ones in stock, add up their prices". Each step does one job, which makes chains easy to read and change.

## Two mistakes to watch for

**1. The missing return.** An arrow function with curly braces needs an explicit \`return\`:

\`\`\`javascript
const doubled = [1, 2, 3].map((n) => { n * 2 });  // [undefined, undefined, undefined]
const fixed   = [1, 2, 3].map((n) => n * 2);      // [2, 4, 6]
\`\`\`

With braces, the arrow function's body is a block, and a block without \`return\` gives back \`undefined\` for every item. Either remove the braces or write \`return n * 2;\` inside them.

**2. The missing starting value.** If you leave out \`reduce\`'s second argument, it uses the first item as the starting value. That works until the array is empty, at which point \`reduce\` throws a TypeError. Always give a starting value.

## The misconception: these are "advanced" and loops are "real"

Some beginners treat \`map\`, \`filter\` and \`reduce\` as clever tricks to avoid. They are the same loops you already understand, with the bookkeeping done for you. A plain \`for\` loop is always fine, and sometimes clearer, especially when a loop does several jobs at once. But when a loop does exactly one of transform, select or combine, the method names that job, and that makes the code easier to read.

:::note Other languages
Python offers \`map\`, \`filter\` and \`functools.reduce\`, though Python programmers more often write *list comprehensions* such as \`[p * 1.5 for p in prices]\`. Java has similar methods on streams. The three patterns are universal.
:::`,
          keyTerms: [
            { term: "Callback", definition: "A function passed to another function, which calls it, for example once per array item." },
            { term: "map", definition: "Returns a new array made of the callback's return value for each item." },
            { term: "filter", definition: "Returns a new array of the items for which the callback returns true." },
            { term: "reduce", definition: "Combines all items into one value, starting from a given initial value." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Stock report with filter, map and reduce",
            prompt: `Each product is an object like \`{ name: "Pen", price: 2, inStock: true }\`. Complete:

- \`inStockNames(products)\` returns an array of the **names** of products that are in stock, in their original order.
- \`stockValue(products)\` returns the total price of the products that are in stock (0 if none are).

Use \`filter\`, \`map\` and \`reduce\`. Don't change the original array.`,
            starter: `const shop = [
  { name: "Pen", price: 2, inStock: true },
  { name: "Lamp", price: 30, inStock: false },
  { name: "Mug", price: 8, inStock: true },
];

function inStockNames(products) {
  return [];
}

function stockValue(products) {
  return 0;
}
`,
            solution: `const shop = [
  { name: "Pen", price: 2, inStock: true },
  { name: "Lamp", price: 30, inStock: false },
  { name: "Mug", price: 8, inStock: true },
];

function inStockNames(products) {
  return products.filter((p) => p.inStock).map((p) => p.name);
}

function stockValue(products) {
  return products
    .filter((p) => p.inStock)
    .reduce((sum, p) => sum + p.price, 0);
}
`,
            tests: [
              { name: "inStockNames(shop) is ['Pen', 'Mug']", check: "JSON.stringify(inStockNames(shop)) === JSON.stringify(['Pen', 'Mug'])" },
              { name: "stockValue(shop) is 10", check: "stockValue(shop) === 10" },
              { name: "an empty list gives no names", check: "Array.isArray(inStockNames([])) && inStockNames([]).length === 0" },
              { name: "nothing in stock has value 0", check: "stockValue([{ name: 'Lamp', price: 30, inStock: false }]) === 0" },
              { name: "the original array is unchanged", check: "(inStockNames(shop), stockValue(shop), shop.length === 3 && shop[1].name === 'Lamp')" },
            ],
            hints: [
              "filter((p) => p.inStock) keeps only the products in stock.",
              "Then map((p) => p.name) turns each product into its name.",
              "For the value, filter first and then reduce((sum, p) => sum + p.price, 0).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What does `[1, 2, 3].map((n) => { n * 10 })` produce?",
              options: [
                "[undefined, undefined, undefined]",
                "[10, 20, 30]",
                "[1, 2, 3]",
                "60",
              ],
              answer: 0,
              feedback: [
                "Correct: with curly braces the body needs an explicit return, so each call returns undefined.",
                "That's what you'd get without braces, or with return n * 10 inside them.",
                "map always builds a new array from the return values, not the originals.",
                "Combining into one value is reduce's job, not map's.",
              ],
              explain: "Braces make the arrow function's body a block. Without return, a block gives back undefined.",
            },
            {
              type: "scenario",
              scenario: "You have an array of orders and need the number of orders over 100.",
              prompt: "Which approach fits most directly?",
              options: [
                "orders.filter((o) => o.total > 100).length",
                "orders.map((o) => o.total > 100)",
                "orders.reduce((sum, o) => sum + o.total)",
                "orders.filter((o) => o.total).length",
              ],
              answer: 0,
              feedback: [
                "Correct: filter selects the big orders, and length counts them.",
                "That gives an array of true/false values, not a count.",
                "That adds up totals (and has no starting value); it doesn't count big orders.",
                "That keeps orders whose total is truthy, which is almost every order.",
              ],
              explain: "Selecting is filter's job; the length of the result is the count.",
            },
          ],
          takeaways: [
            "map transforms each item, filter selects items, reduce combines items into one value.",
            "All three take a callback and return new values without changing the original array.",
            "Arrow functions with braces need return; always give reduce a starting value.",
          ],
          resources: [
            { title: "Array.prototype.reduce() (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce", note: "Including what happens with no initial value" },
            { title: "Array (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array", note: "Reference for map, filter and every other array method" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A teammate writes `function vat(amount) { console.log(amount * 0.2); }` and then `const total = price + vat(price);`. The total shows NaN.",
            prompt: "What is the best fix?",
            options: [
              "Make vat return amount * 0.2 instead of printing it",
              "Print total with console.log as well",
              "Convert price with Number() before calling vat, so + adds numbers",
              "Declare total with let instead of const so it can be updated later",
            ],
            answer: 0,
            feedback: [
              "Correct: vat returns undefined, and price + undefined is NaN.",
              "Printing NaN doesn't fix the calculation.",
              "price is already a number; the problem is that vat gives back undefined.",
              "let vs const has nothing to do with the NaN; the value being added is undefined.",
            ],
            explain: "A function that only prints gives back undefined. Calculating functions should return their result.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This function should return the names of all adults (18 or over). Click the line with the bug.",
            code: `function adultNames(people) {
  return people
    .filter((p) => p.age >= 18)
    .map((p) => { p.name });
}`,
            answerLine: 4,
            fix: "    .map((p) => p.name);",
            explain: "With curly braces, the arrow function needs an explicit return, so map produces undefined for every adult. Remove the braces or add return.",
          },
          {
            type: "single",
            prompt: "`const a = [1, 2]; const b = a; b.push(3);` What is `a` now?",
            options: ["[1, 2, 3]", "[1, 2]", "[3]", "An error, because a is const"],
            answer: 0,
            feedback: [
              "Correct: b is another name for the same array, so pushing through b changes a.",
              "Assignment doesn't copy an array; a and b refer to one array.",
              "push adds to the end of the existing items.",
              "const only prevents reassigning the name a; changing the array is allowed.",
            ],
            explain: "Assigning an array to a new variable shares it rather than copying it.",
          },
          {
            type: "multi",
            prompt: "Which of these describe a pure function? Select all that apply.",
            options: [
              "Given the same arguments, it always returns the same result",
              "It changes no variables outside itself",
              "It prints its result so the user can see it",
              "It may read a global setting that other code changes",
            ],
            answers: [0, 1],
            feedback: [
              "Yes: the result depends only on the arguments.",
              "Yes: no side effects.",
              "No: printing is a side effect.",
              "No: depending on changeable outside state breaks the same-input-same-output rule.",
            ],
            explain: "Pure functions depend only on their arguments and have no side effects.",
          },
          {
            type: "fill",
            prompt: "To add up an array of numbers safely, even when it might be empty, write `numbers.reduce((sum, n) => sum + n, ____)`.",
            accept: ["0"],
            explain: "The starting value 0 is the correct total for an empty list, and without it reduce throws a TypeError on an empty array.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the line to keep only the even numbers.",
            code: "const evens = [1, 2, 3, 4].____((n) => n % 2 === 0);",
            accept: ["filter"],
            explain: "filter keeps the items for which the callback returns true.",
          },
          {
            type: "short",
            prompt: "Explain the difference between `return` and `console.log` inside a function, and why a function that calculates a value should usually return it.",
            modelAnswer:
              "console.log shows a value to a person reading the console, but gives nothing back to the program; the function still returns undefined. return hands the value back to the calling code, which can store it, test it or use it in further calculations. Returning makes the function reusable and testable, and the caller can still print the result if needed.",
            keyPoints: [
              "console.log only displays; the function's result is still undefined",
              "return hands the value back to the caller",
              "Returned values can be stored, tested and combined, so the function is reusable",
            ],
          },
        ],
      },
    },
    {
      id: "debugging-and-readable-code",
      title: "Debugging and readable code",
      summary: "Read error messages and stack traces, find bugs with a systematic method, and write code that people can understand.",
      lessons: [
        {
          id: "reading-error-messages",
          title: "Reading error messages and stack traces",
          objectives: [
            "Identify the type, message and location in an error",
            "Explain what SyntaxError, ReferenceError and TypeError usually mean",
            "Read a stack trace to find where to start looking",
          ],
          body: `When a program fails, JavaScript usually tells you what went wrong, where, and how it got there. Beginners often see a block of red text and feel they've failed. Experienced programmers see a clue. Learning to read errors is the fastest way to become a better programmer, because every error you understand is one you can fix in seconds next time.

## The anatomy of an error

Here is a short program with a bug, and the error a Chromium-based browser such as Chrome or Edge prints:

\`\`\`javascript
function countWords(text) {
  return text.split(" ").length;
}

function summarise(post) {
  return post.title + ": " + countWords(post.body) + " words";
}

summarise({ title: "Hello" });
\`\`\`

\`\`\`
TypeError: Cannot read properties of undefined (reading 'split')
    at countWords (app.js:2:15)
    at summarise (app.js:6:30)
    at app.js:9:1
\`\`\`

Read it in parts:

- **Type:** \`TypeError\`. The category of problem.
- **Message:** \`Cannot read properties of undefined (reading 'split')\`. Something was \`undefined\`, and the code tried to use its \`split\` property.
- **Location:** \`app.js:2:15\` means file \`app.js\`, line 2, column 15.
- **Stack trace:** the lines starting with \`at\` list the function calls in progress when the error happened, **most recent first**. \`countWords\` was called by \`summarise\` (line 6), which was called from line 9.

The exact wording differs between browsers. Firefox, for example, phrases the same problem differently. The type, the location and the stack trace are the parts to rely on.

## Four error types you'll meet constantly

| Type | What it usually means | Typical cause |
|---|---|---|
| \`SyntaxError\` | The code can't be understood at all, so none of it runs | A missing bracket, brace or quotation mark |
| \`ReferenceError\` | A name doesn't exist here | A typo such as \`totl\`, or a variable used outside its scope |
| \`TypeError\` | A value is the wrong kind for the operation | Calling something that isn't a function, reading a property of \`undefined\`, reassigning a \`const\` |
| \`RangeError\` | A number is outside the allowed range | For example \`new Array(-1)\` |

A SyntaxError is special: because the code can't be parsed, *nothing* runs, not even the lines before the mistake. The location often points at the end of the file or the line after the real problem, because that's where JavaScript gave up.

## The misconception: the error line is where the bug is

The location tells you where the program **noticed** the problem, not where the problem was **caused**. In the example, line 2 is innocent: \`text.split(" ")\` is a perfectly good way to split text. The real bug is that \`summarise\` was called with an object that has no \`body\` property, so \`post.body\` was \`undefined\`, and that \`undefined\` was passed to \`countWords\`.

This is why the stack trace matters. It lets you walk backwards along the chain of calls: from where the bad value was *used*, to where it was *passed in*, to where it was *created*. A good question at each step is: "where did this value come from?"

## A routine for any error

1. **Read the first line completely.** The type and message usually tell you *what kind* of problem it is.
2. **Find the first stack line that points at your code**, as opposed to a library's code, and open that line.
3. **Ask which value is wrong.** For "reading 'split'", the value before \`.split\` was \`undefined\`.
4. **Walk back through the stack** to find where that value came from.
5. **Search the exact message** if it's new to you. MDN has a page explaining every JavaScript error.

:::note Other languages
Python prints a *traceback* that starts with \`Traceback (most recent call last):\` and lists the calls in the **opposite** order: the most recent call, where the error happened, comes last. The error type and message, such as \`NameError: name 'totl' is not defined\`, are at the bottom. Always check which way round a language prints its stack.
:::

:::tip Errors are better than silence
An error that stops the program is annoying, but a bug that silently produces a wrong answer is far worse, because nobody notices it. When you get a clear error message, you've been told exactly where to start.
:::`,
          keyTerms: [
            { term: "Error message", definition: "Text describing what went wrong, usually with an error type such as TypeError." },
            { term: "Stack trace", definition: "The list of function calls in progress when an error happened; in JavaScript, most recent first." },
            { term: "SyntaxError", definition: "The code cannot be parsed, so none of it runs." },
            { term: "ReferenceError", definition: "A name was used that doesn't exist in the current scope." },
            { term: "TypeError", definition: "An operation was applied to the wrong kind of value, such as reading a property of undefined." },
          ],
          exercise: {
            type: "match",
            title: "Match each error to its likely cause",
            prompt: "Each error message below comes from Chrome or Node.js. Match it with the most likely cause.",
            pairs: [
              ["ReferenceError: totl is not defined", "A misspelled variable name, or a variable used outside its scope"],
              ["TypeError: prices.map is not a function", "prices is not an array, so it has no map method"],
              ["TypeError: Cannot read properties of undefined (reading 'name')", "Reading a property of a value that is undefined, such as a list item that doesn't exist"],
              ["SyntaxError: Unexpected end of input", "A missing closing brace or bracket, so the code can't be parsed"],
              ["TypeError: Assignment to constant variable.", "Giving a new value to a name declared with const"],
            ],
            explain: "ReferenceError means a name doesn't exist. TypeError means a value is the wrong kind for what you did with it. SyntaxError means the code can't even be read, often because of an unclosed brace.",
          },
          check: [
            {
              type: "scenario",
              scenario: "An error says `TypeError: Cannot read properties of undefined (reading 'length')` at line 14, inside a function `average(scores)`. Line 14 is `const count = scores.length;`.",
              prompt: "What is the most useful next step?",
              options: [
                "Look at the stack trace to find which call passed undefined as scores",
                "Change scores.length to scores.size on line 14",
                "Delete line 14",
                "Wrap the whole program in a try/catch so the error disappears",
              ],
              answer: 0,
              feedback: [
                "Correct: line 14 is where undefined was used; the stack shows where it came from.",
                "Arrays use length. The problem is that scores was undefined, not the property name.",
                "Deleting the line hides the symptom and breaks the calculation.",
                "Hiding the error leaves the real bug in place and makes it harder to find.",
              ],
              explain: "The error location shows where a bad value was used. Follow the stack trace back to where the value was produced.",
            },
            {
              type: "single",
              prompt: "A file has a missing closing brace near the top. What happens when you run it?",
              options: [
                "A SyntaxError, and none of the code runs",
                "The lines before the brace run, then it stops",
                "JavaScript adds the missing brace automatically",
                "A ReferenceError on the first line",
              ],
              answer: 0,
              feedback: [
                "Correct: code that can't be parsed doesn't run at all.",
                "JavaScript parses the whole file before running any of it.",
                "JavaScript never guesses missing braces.",
                "ReferenceErrors come from unknown names in code that is running.",
              ],
              explain: "SyntaxErrors happen before execution, so nothing runs.",
            },
          ],
          takeaways: [
            "Read the error type, the message, the location and the stack trace.",
            "SyntaxError: can't parse; ReferenceError: unknown name; TypeError: wrong kind of value.",
            "The error line is where a problem was noticed; follow the stack back to its cause.",
          ],
          resources: [
            { title: "JavaScript error reference (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors", note: "An explanation page for each error message" },
            { title: "Error.prototype.stack (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/stack", note: "What stack traces contain and how their format varies" },
          ],
        },
        {
          id: "systematic-debugging",
          title: "A systematic way to debug",
          objectives: [
            "Apply a step-by-step debugging method instead of guessing",
            "Use tracing and labelled console.log output to test a hypothesis",
            "Explain why rubber-duck debugging works",
          ],
          body: `Some bugs announce themselves with an error. The harder ones don't: the program runs, and the answer is simply wrong. **Debugging** is the work of finding and fixing the cause of wrong behaviour, and the most important thing to know about it is that it's a method, not a talent.

## The misconception: debugging is trying things until it works

When a program misbehaves, it's tempting to change something, run it, change something else and run it again. This is sometimes called *shotgun debugging*. It feels productive, but it often makes things worse. You might fix the symptom while the cause remains, introduce new bugs with each random change, or never learn why the problem happened. A method is faster because every step gives you information.

## A debugging method

1. **Reproduce the bug.** Find a specific input that shows the problem every time. Make it as small as you can.
2. **State expected versus actual.** "For [80, 90, 100] I expected 90, but got 63.33." Writing this down often reveals something already.
3. **Form a hypothesis.** Make a specific, testable guess: "I think the loop skips the first score."
4. **Test the hypothesis.** Gather evidence by tracing by hand, adding labelled \`console.log\` lines, or using a debugger. Don't change the code yet.
5. **Fix the cause**, changing one thing at a time.
6. **Re-run every test**, including the input that reproduced the bug, and keep that input as a test so the bug can't quietly return.

## A worked example

\`\`\`javascript
function average(scores) {
  let total = 0;
  for (let i = 1; i < scores.length; i++) {
    total += scores[i];
  }
  return total / scores.length;
}

console.log(average([80, 90, 100])); // 63.333333333333336, expected 90
\`\`\`

**Expected versus actual:** 90 versus about 63.33. Notice that 63.33 × 3 is 190, which is 80 short of the true total of 270. That's a strong hint.

**Hypothesis:** the first score, 80, is never added.

**Test:** add a labelled log inside the loop:

\`\`\`javascript
console.log("i =", i, "adding", scores[i], "total now", total + scores[i]);
\`\`\`

The output shows \`i = 1 adding 90\` and then \`i = 2 adding 100\`. Index 0 never appears. Hypothesis confirmed.

**Fix:** start the loop at \`let i = 0\`. Now \`average([80, 90, 100])\` gives 90.

**Re-run, including edge cases:** what about \`average([])\`? \`0 / 0\` is \`NaN\`. That's a second bug, found only because step 6 asks you to test the edges. The fix is a product decision: here, returning 0 for an empty list with \`if (scores.length === 0) return 0;\` is reasonable.

## Tools for gathering evidence

- **Tracing by hand:** write a table of each variable's value at each step, as you did with loops. It's slow but always available, and it often reveals the bug before you finish.
- **Labelled logs:** \`console.log("total after loop:", total)\` is far more useful than \`console.log(total)\` once you have several logs. Remove them after fixing.
- **A debugger:** browser developer tools let you pause a program at a chosen line, called a **breakpoint**, and inspect every variable. Writing the statement \`debugger;\` in your code also pauses there when the developer tools are open.

## Rubber-duck debugging

A surprisingly effective technique is to explain your code, line by line, out loud, to someone who knows nothing about it. Traditionally that's a rubber duck on your desk. The idea is often traced to the book *The Pragmatic Programmer*. It works because explaining forces you to say what each line *actually* does rather than what you *assume* it does. Very often you hear yourself say "and then this adds every score, starting from... the second one" and the bug is found before anyone answers.

:::tip Keep the bug as a test
Every bug you fix tells you about an input your code didn't handle. Turn that input into a test. Over time, your tests become a record of every mistake that can't happen again.
:::`,
          keyTerms: [
            { term: "Debugging", definition: "Finding and fixing the cause of a program's wrong behaviour." },
            { term: "Hypothesis", definition: "A specific, testable guess about the cause of a bug." },
            { term: "Breakpoint", definition: "A point where a debugger pauses a running program so you can inspect its variables." },
            { term: "Rubber-duck debugging", definition: "Explaining code line by line, aloud, to reveal the difference between what it does and what you assumed." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Debug the pass-rate function",
            prompt: `\`passRate(scores, passMark)\` should return the **percentage** of scores that are **at or above** \`passMark\`, rounded to a whole number. For an empty list it should return 0.

Examples: \`passRate([50, 70, 90], 60)\` is 67, \`passRate([60, 40], 60)\` is 50, \`passRate([], 60)\` is 0.

The function has three bugs. Use the method from this lesson: run the tests, pick one failing case, form a hypothesis, check it (a labelled \`console.log\` inside the loop helps), and fix one thing at a time.`,
            starter: `function passRate(scores, passMark) {
  let passed = 0;
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] > passMark) {
      passed = 1;
    }
  }
  return Math.round((passed / scores.length) * 100);
}
`,
            solution: `function passRate(scores, passMark) {
  if (scores.length === 0) {
    return 0;
  }
  let passed = 0;
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] >= passMark) {
      passed += 1;
    }
  }
  return Math.round((passed / scores.length) * 100);
}
`,
            tests: [
              { name: "two of three pass: 67", check: "passRate([50, 70, 90], 60) === 67" },
              { name: "a score equal to the pass mark passes", check: "passRate([60, 40], 60) === 50" },
              { name: "all pass: 100", check: "passRate([100, 80, 75, 90], 50) === 100" },
              { name: "none pass: 0", check: "passRate([10, 20], 60) === 0" },
              { name: "an empty list gives 0, not NaN", check: "passRate([], 60) === 0" },
            ],
            hints: [
              "Trace passRate([50, 70, 90], 60) by hand. What is passed after each iteration?",
              "\"At or above\" means >=, not >.",
              "passed = 1 sets the count instead of increasing it.",
              "0 / 0 is NaN. Handle an empty list before dividing.",
            ],
          },
          check: [
            {
              type: "order",
              prompt: "Put the debugging method in order.",
              items: [
                "Reproduce the bug with a specific, small input",
                "Write down the result you just saw and the one you expected",
                "Form a specific hypothesis about the cause",
                "Gather evidence to test the hypothesis",
                "Fix the cause, one change at a time",
                "Re-run all tests and keep the failing input as a new test",
              ],
              explain: "You need a reliable reproduction before you can test a hypothesis, and evidence before you change code. Re-running everything afterwards confirms the fix and guards against the bug returning.",
            },
            {
              type: "single",
              prompt: "Why is `console.log(\"total after loop:\", total)` better than `console.log(total)` when debugging?",
              options: [
                "The label shows which value is which, and where it was logged",
                "Without a label, console.log shows the value total had before the loop",
                "A label makes console.log wait until the loop has finished to print",
                "Without a label, console.log prints the variable's name, not its value",
              ],
              answer: 0,
              feedback: [
                "Correct: with several logs in the output, unlabelled numbers quickly become impossible to interpret.",
                "A label is only text. console.log(total) shows the value total has at the moment that line runs.",
                "console.log prints as soon as its line runs. A label does not delay it.",
                "Without a label you see only the value, not the name, which is why a label helps.",
              ],
              explain: "Debugging output is evidence. Labels make it readable and tie each value to a place in the code.",
            },
          ],
          takeaways: [
            "Debug with a method: reproduce, compare expected and actual, hypothesise, test, fix, re-run.",
            "Gather evidence by tracing, labelled logs or a debugger before changing code.",
            "Explaining code aloud (rubber-duck debugging) exposes wrong assumptions.",
            "Keep every bug's input as a test.",
          ],
          resources: [
            { title: "Rubber duck debugging (Wikipedia)", url: "https://en.wikipedia.org/wiki/Rubber_duck_debugging", note: "Background on the technique" },
            { title: "Debugging in the browser (javascript.info)", url: "https://javascript.info/debugging-chrome", note: "Breakpoints and stepping through code in developer tools" },
          ],
        },
        {
          id: "readable-code",
          title: "Writing readable code",
          objectives: [
            "Choose names that describe what values and functions mean",
            "Split a long function into small functions that each do one job",
            "Write comments that explain why, not what",
          ],
          body: `Code is read far more often than it is written. You read it while writing it, while debugging it, when you return to it next month, and when someone else has to change it. A program that works but can't be understood is fragile: nobody dares to change it, and every change risks a new bug. Readable code is not decoration. It is how working code *stays* working.

## The misconception: short and clever is better

Compare these two functions, which do the same thing:

\`\`\`javascript
function f(a) {
  let t = 0;
  for (const x of a) t += x.quantity * x.price;
  return t > 50 ? t * 0.9 : t;
}
\`\`\`

\`\`\`javascript
const BULK_DISCOUNT_THRESHOLD = 50;
const BULK_DISCOUNT_RATE = 0.1;

function orderTotal(items) {
  let subtotal = 0;
  for (const item of items) {
    subtotal += item.quantity * item.price;
  }
  if (subtotal > BULK_DISCOUNT_THRESHOLD) {
    return subtotal * (1 - BULK_DISCOUNT_RATE);
  }
  return subtotal;
}
\`\`\`

The first is shorter. It also needs you to work out what \`a\`, \`t\` and \`x\` mean, and why the numbers 50 and 0.9 are there. The second reads almost like a sentence, and each name explains itself. Fewer characters doesn't mean simpler. Simple code is code that takes the least effort to *understand*.

## Names

Good names are the cheapest and most effective improvement you can make.

- **Describe meaning, not type.** \`scores\` beats \`arr\`; \`daysUntilDue\` beats \`num\`.
- **Functions do things, so name them with verbs:** \`calculateTotal\`, \`formatDate\`, \`isValidEmail\`.
- **Booleans answer yes-or-no questions:** \`isPaid\`, \`hasDiscount\`, \`canEdit\`. Then \`if (isPaid)\` reads naturally.
- **Avoid abbreviations** unless everyone knows them. \`custAddr\` saves four keystrokes and costs every reader a moment of decoding.
- **Single letters** are fine for short loop counters like \`i\`, and little else.

## Named constants instead of magic numbers

A **magic number** is a literal value whose meaning isn't explained, like \`0.9\` or \`50\` above. Give it a name:

\`\`\`javascript
const BULK_DISCOUNT_THRESHOLD = 50;
const BULK_DISCOUNT_RATE = 0.1;
\`\`\`

Now the code explains itself, and if the shop changes its discount, there's exactly one line to edit. Writing such constants in capitals is a common convention for values that never change.

## Small functions with one job

The decomposition you practised in the first lesson applies to code too. A function should do **one job**, and its name should say what that job is. If you find yourself describing a function with "and" ("it adds up the items *and* applies the discount *and* formats the text"), it's probably three functions.

Small functions are easier to name, easier to test (you can check each one on its own) and easier to reuse. When a bug appears, a failing test on a small function points straight at the problem.

## Comments: explain why, not what

A comment that repeats the code adds nothing:

\`\`\`javascript
i++; // add one to i
\`\`\`

Anyone who can read JavaScript can see that. Worse, when the code changes and the comment doesn't, the comment becomes a lie. Good comments explain what the code *can't* say: the reason behind a decision, a rule from outside the program, or a trap to avoid.

\`\`\`javascript
// Prices are stored in whole cents to avoid floating-point rounding errors.
const priceInCents = 1999;

// The bank's file format puts the newest transaction first, so reverse a copy.
// reverse() changes an array in place, so copy first to leave the original alone.
const transactions = [...rawTransactions].reverse();
\`\`\`

If you need a comment to explain *what* a block of code does, first try to make the code explain itself: extract the block into a function with a descriptive name.

## Consistency

Finally, be consistent: the same naming style, the same indentation, the same way of doing the same thing. Many teams use an automatic formatter so nobody has to think about spacing. Consistency lets readers spend their attention on what the code *means*.

:::key The test of readable code
Could someone who has never seen this code, or you in six months, understand what it does and safely change it? If not, rename, split or explain until they could.
:::`,
          keyTerms: [
            { term: "Magic number", definition: "An unexplained literal value in code; replace it with a named constant." },
            { term: "Named constant", definition: "A const whose name explains a fixed value, such as BULK_DISCOUNT_RATE." },
            { term: "Refactoring", definition: "Changing the structure of code to make it clearer without changing what it does." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Refactor the receipt calculator",
            prompt: `The function \`p\` works, but nobody can read it. **Refactor** it: keep the behaviour, improve the structure. Write these small functions:

- \`lineTotal(item)\` returns \`item.price * item.quantity\`.
- \`subtotal(items)\` returns the sum of every item's line total.
- \`applyBulkDiscount(amount)\` takes 10% off when the amount is **more than** 50, and otherwise returns the amount unchanged.
- \`formatTotal(amount)\` returns text like \`"Total: 54.00"\` (use \`amount.toFixed(2)\`, which returns a string with two decimal places).
- \`receipt(items)\` combines them and returns the same text \`p\` did.

Use named constants for 50 and 10%. You can delete \`p\` once \`receipt\` works.`,
            starter: `function p(a) {
  let t = 0;
  for (let i = 0; i < a.length; i++) t += a[i].price * a[i].quantity;
  if (t > 50) t = t - t / 10;
  return "Total: " + t.toFixed(2);
}
`,
            solution: `const BULK_DISCOUNT_THRESHOLD = 50;
const BULK_DISCOUNT_RATE = 0.1;

function lineTotal(item) {
  return item.price * item.quantity;
}

function subtotal(items) {
  return items.reduce((sum, item) => sum + lineTotal(item), 0);
}

function applyBulkDiscount(amount) {
  if (amount > BULK_DISCOUNT_THRESHOLD) {
    return amount - amount * BULK_DISCOUNT_RATE;
  }
  return amount;
}

function formatTotal(amount) {
  return "Total: " + amount.toFixed(2);
}

function receipt(items) {
  return formatTotal(applyBulkDiscount(subtotal(items)));
}
`,
            tests: [
              { name: "lineTotal multiplies price by quantity", check: "lineTotal({ price: 4, quantity: 3 }) === 12" },
              { name: "subtotal adds every line", check: "subtotal([{ price: 4, quantity: 3 }, { price: 10, quantity: 2 }]) === 32" },
              { name: "subtotal of nothing is 0", check: "subtotal([]) === 0" },
              { name: "a discount applies above 50", check: "applyBulkDiscount(60) === 54" },
              { name: "no discount at exactly 50", check: "applyBulkDiscount(50) === 50" },
              { name: "formatTotal shows two decimals", check: "formatTotal(54) === 'Total: 54.00'" },
              { name: "receipt matches the old behaviour", check: "receipt([{ price: 20, quantity: 3 }]) === 'Total: 54.00' && receipt([{ price: 2.5, quantity: 2 }]) === 'Total: 5.00'" },
            ],
            hints: [
              "Start with lineTotal: it's one line.",
              "subtotal can loop and call lineTotal, or use reduce with a starting value of 0.",
              "receipt can be a single line that passes each function's result to the next.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which of these comments add useful information? Select all that apply.",
              options: [
                "// Tax is calculated before the discount, as the shop's accountant requires",
                "// loop through the items",
                "// The API returns dates in UTC, so convert before displaying",
                "// set x to 5",
              ],
              answers: [0, 2],
              feedback: [
                "Useful: it records a reason from outside the code.",
                "Not useful: the loop itself already says this.",
                "Useful: it warns about something the code can't show.",
                "Not useful: it repeats the code exactly.",
              ],
              explain: "Good comments explain why: reasons, outside rules and traps. Comments that restate the code add nothing and can become wrong.",
            },
            {
              type: "single",
              prompt: "Which is the best name for a variable that is true when a user's subscription has run out?",
              options: ["isExpired", "flag", "subscription", "x2"],
              answer: 0,
              feedback: [
                "Correct: it reads as a yes-or-no question, so if (isExpired) reads naturally.",
                "flag says it's a boolean but not what it means.",
                "This sounds like the whole subscription object, not a true/false fact about it.",
                "It carries no meaning at all.",
              ],
              explain: "Boolean names should read as questions: is..., has..., can....",
            },
          ],
          takeaways: [
            "Readable code is easier to understand, change and debug; shorter isn't automatically simpler.",
            "Use names that describe meaning: verbs for functions, questions for booleans, named constants for magic numbers.",
            "Give each function one job, and write comments that explain why, not what.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "`ReferenceError: totalPrice is not defined` appears, but you're sure you declared `totalPrice`. Which is the most likely explanation?",
            options: [
              "It's out of scope here (declared in another block or function), or misspelled",
              "The value of totalPrice is 0, and JavaScript treats 0 as not defined",
              "totalPrice was declared with const, which stops it being read until it is reassigned",
              "The browser needs restarting",
            ],
            answer: 0,
            feedback: [
              "Correct: ReferenceErrors mean the name isn't visible where it's used.",
              "A variable holding 0 is still defined; 0 is falsy, but that is a different idea.",
              "const variables can be read anywhere in their scope; const only stops reassignment.",
              "The error is about your code, not the browser.",
            ],
            explain: "A ReferenceError means the name doesn't exist at that point, usually because of scope or a typo.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This function should return the highest score in a non-empty list, but `highest([3, 9, 4])` returns 3. Click the faulty line.",
            code: `function highest(scores) {
  let best = scores[0];
  for (const score of scores) {
    if (score < best) {
      best = score;
    }
  }
  return best;
}`,
            answerLine: 4,
            fix: "    if (score > best) {",
            explain: "The comparison is backwards: it replaces best whenever a score is smaller, so the function finds the lowest score. Tracing [3, 9, 4] shows best never changes from 3. Using > keeps the largest value seen so far.",
          },
          {
            type: "scenario",
            scenario: "A function returns wrong totals for some customers. A teammate starts changing operators and loop bounds at random, re-running after each change. After an hour one customer's total is right, but they can't explain why.",
            prompt: "What would have been a better approach?",
            options: [
              "Reproduce one failing case, compare expected and actual, then test a hypothesis",
              "Keep making small random changes, re-running after each, until every customer's total is right",
              "Rewrite the function from scratch without looking at the old one",
              "Remove the customers whose totals are wrong from the data",
            ],
            answer: 0,
            feedback: [
              "Correct: a method turns each step into evidence and finds the actual cause.",
              "Random changes can fix symptoms while hiding causes and adding new bugs.",
              "A rewrite may reintroduce the same bug, since its cause was never understood.",
              "That hides the problem from the program, not from the customers.",
            ],
            explain: "Systematic debugging is faster and leaves you understanding the bug, so it stays fixed.",
          },
          {
            type: "fill",
            prompt: "In a JavaScript stack trace, the function call listed at the very ____ is the one that was running when the error happened. (top or bottom?)",
            accept: ["top", "the top"],
            explain: "JavaScript stack traces list the most recent call first. Python's tracebacks use the opposite order.",
          },
          {
            type: "multi",
            prompt: "Which changes make code more readable without changing what it does? Select all that apply.",
            options: [
              "Renaming d to daysOverdue",
              "Replacing 0.2 with a constant named VAT_RATE",
              "Splitting a 60-line function into three named helpers",
              "Adding the comment // add 1 to i above i++",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: the name now explains the value.",
              "Yes: the magic number gets a meaning and a single place to change it.",
              "Yes: each helper does one job and can be tested separately.",
              "No: it repeats the code and adds nothing.",
            ],
            explain: "Descriptive names, named constants and small functions improve readability. Comments that restate code don't.",
          },
          {
            type: "short",
            prompt: "An error points at line 30, inside a helper function that looks correct. In two or three sentences, explain why the bug may not be on line 30 and how you would find it.",
            modelAnswer:
              "The error location shows where the program noticed a bad value, not where the value went wrong. The helper may be correct but have received bad input, such as undefined, from its caller. I would read the stack trace to see which function called the helper with which arguments, and walk back until I find where the bad value was created.",
            keyPoints: [
              "The error line is where the problem was noticed, not necessarily caused",
              "Bad values are often passed in from a caller",
              "Use the stack trace to walk back to where the value came from",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Grade-book program",
    brief: `A tutor keeps students' test scores in a list and spends every Sunday working out averages and letter grades by hand. Your job is to write a JavaScript program that does it for them.

The data is an array of student objects:

\`\`\`javascript
const students = [
  { name: "Ana", scores: [92, 88, 95] },
  { name: "Ben", scores: [71, 64, 80] },
  { name: "Chloe", scores: [55, 48, 60] },
  { name: "Dev", scores: [] },
];
\`\`\`

Build the program from small, pure functions that each do one job, then combine them into a report. You can write and run everything in the Academy's Code Lab or in your browser's developer console. Check each function with \`console.log\` calls and with your own test expressions as you go, using the test cases below.

This project brings together every module: values and types, conditions, loops, functions, arrays and objects, debugging and readable code.`,
    requirements: [
      "average(scores) returns the mean of an array of numbers, and returns null for an empty array instead of NaN",
      "letterGrade(avg) returns \"A\" for 90 and above, \"B\" for 80 to below 90, \"C\" for 70 to below 80, \"D\" for 60 to below 70, and \"F\" below 60",
      "summariseStudent(student) returns an object { name, average, grade } with the average rounded to one decimal place and the grade taken from that rounded average; a student with no scores gets average null and grade \"N/A\"",
      "classReport(students) returns an array of strings, one per student, such as \"Ana: 91.7 (A)\" or \"Dev: no scores yet\", followed by a final line \"Class average: 72.6\": the mean of the rounded student averages of the students who have scores, itself rounded to one decimal place, or \"Class average: no scores yet\" when nobody has scores. Numbers print as JavaScript shows them, so an average of 90 appears as 90, not 90.0",
      "gradeCounts(students) returns an object counting how many students got each letter grade, for example { A: 1, B: 0, C: 1, D: 0, F: 1 }; students with no scores are not counted",
      "printReport(students) prints each line of the class report with console.log, and it is the only function that prints",
      "No function changes the students array or any student object passed to it",
      "Grade boundaries and the rounding precision are named constants, not magic numbers, and every function has a descriptive name and does one job",
    ],
    milestones: [
      {
        id: "core-calculations",
        title: "Core calculations",
        description: "Write average and letterGrade as pure functions and check them at their boundaries.",
        checks: [
          "average([90, 80, 70]) returns 80",
          "average([]) returns null, not NaN",
          "letterGrade(90) returns \"A\" and letterGrade(89.9) returns \"B\"",
          "letterGrade(60) returns \"D\" and letterGrade(59.9) returns \"F\"",
        ],
      },
      {
        id: "student-summaries",
        title: "Student summaries",
        description: "Combine the core functions to summarise one student object, including a student with no scores.",
        checks: [
          "summariseStudent({ name: \"Ana\", scores: [92, 88, 95] }) returns { name: \"Ana\", average: 91.7, grade: \"A\" }",
          "summariseStudent({ name: \"Dev\", scores: [] }) returns { name: \"Dev\", average: null, grade: \"N/A\" }",
          "The student object passed in is unchanged afterwards",
        ],
      },
      {
        id: "class-report",
        title: "Class report",
        description: "Use loops or map, filter and reduce to build the report lines and the grade counts for the whole class.",
        checks: [
          "classReport(students) returns five strings for the sample data: four student lines and the class average line",
          "The class average line ignores students with no scores and reads \"Class average: 72.6\" for the sample data",
          "A class where nobody has scores ends with \"Class average: no scores yet\"",
          "gradeCounts(students) returns { A: 1, B: 0, C: 1, D: 0, F: 1 } for the sample data",
        ],
      },
      {
        id: "review-and-tests",
        title: "Review and test",
        description: "Run every test case, fix any failures with the debugging method, and refactor for readability.",
        checks: [
          "Every test case below passes",
          "Grade boundaries are named constants such as GRADE_A_MIN",
          "A final printReport(students) prints each report line with console.log, and no other function prints anything",
        ],
      },
    ],
    testCases: [
      {
        name: "Average of normal scores",
        steps: "Call average([90, 80, 70]).",
        expected: "Returns 80.",
      },
      {
        name: "Average of no scores",
        steps: "Call average([]).",
        expected: "Returns null, and no NaN appears anywhere in the report.",
      },
      {
        name: "Grade boundaries",
        steps: "Call letterGrade with 90, 89.9, 80, 70, 60 and 59.9.",
        expected: "Returns \"A\", \"B\", \"B\", \"C\", \"D\" and \"F\" respectively.",
      },
      {
        name: "Student with scores",
        steps: "Call summariseStudent({ name: \"Ben\", scores: [71, 64, 80] }).",
        expected: "Returns { name: \"Ben\", average: 71.7, grade: \"C\" }.",
      },
      {
        name: "Grade uses the rounded average",
        steps: "Call summariseStudent({ name: \"Eve\", scores: [89.96] }).",
        expected: "Returns { name: \"Eve\", average: 90, grade: \"A\" }.",
      },
      {
        name: "Unequal numbers of scores",
        steps: "Call classReport([{ name: \"Gil\", scores: [100] }, { name: \"Hana\", scores: [50, 60, 70] }]).",
        expected: "Returns [\"Gil: 100 (A)\", \"Hana: 60 (D)\", \"Class average: 80\"]: each student counts once, however many scores they have.",
      },
      {
        name: "Nobody has scores",
        steps: "Call classReport([{ name: \"Dev\", scores: [] }]).",
        expected: "Returns [\"Dev: no scores yet\", \"Class average: no scores yet\"].",
      },
      {
        name: "Full report",
        steps: "Call classReport(students) with the sample data from the brief.",
        expected: "Returns [\"Ana: 91.7 (A)\", \"Ben: 71.7 (C)\", \"Chloe: 54.3 (F)\", \"Dev: no scores yet\", \"Class average: 72.6\"].",
      },
      {
        name: "Input is not modified",
        steps: "Save JSON.stringify(students) before calling classReport(students) and gradeCounts(students), then compare it with JSON.stringify(students) afterwards.",
        expected: "The two strings are identical.",
      },
    ],
    rubric: [
      {
        criterion: "Correctness",
        levels: {
          excellent: "Every test case passes, including empty score lists and every grade boundary.",
          proficient: "Normal cases pass; one edge case, such as an empty list or a single boundary, is wrong.",
          developing: "Several results are wrong, or NaN or undefined appears in the report.",
        },
      },
      {
        criterion: "Decomposition and functions",
        levels: {
          excellent: "Each function does one job, returns its result and is pure; only printReport prints.",
          proficient: "Mostly small functions, but one mixes jobs or prints instead of returning.",
          developing: "Most of the logic is in one long function, or results are printed rather than returned.",
        },
      },
      {
        criterion: "Working with collections",
        levels: {
          excellent: "Arrays and objects are processed cleanly with loops or map, filter and reduce, and the input data is never modified.",
          proficient: "Collections are processed correctly, but with repeated or awkward code.",
          developing: "Data is accessed with hard-coded indexes, or the input array is changed.",
        },
      },
      {
        criterion: "Readability",
        levels: {
          excellent: "Descriptive names, named constants for boundaries, and comments only where they explain why.",
          proficient: "Mostly clear names, with a few magic numbers or comments that restate the code.",
          developing: "Single-letter or vague names, unexplained numbers and no clear structure.",
        },
      },
      {
        criterion: "Testing and debugging",
        levels: {
          excellent: "Tests are written for each function, including edge cases, and any bug found is kept as a test.",
          proficient: "The main functions are checked with a few tests.",
          developing: "The program was only checked by eye with the sample data.",
        },
      },
    ],
    estimatedMinutes: 240,
    stretch: [
      "Support weighted scores, for example a final exam that counts twice as much as each test",
      "Add a function that returns the top student, handling ties",
      "Turn the same functions into a budget calculator: categories instead of students, amounts instead of scores, and totals instead of averages",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "You must write a program that finds the cheapest flight in a list of prices. You haven't started coding.",
        prompt: "Which plan is an algorithm a computer could follow?",
        options: [
          "Keep the lowest price seen so far; compare each next price; report it at the end",
          "Look over the whole list and pick whichever price seems lowest at a glance, then print it",
          "Sort the prices roughly by feel into cheap and dear groups, then take the first cheap one",
          "Ask the user to type in which price is the cheapest, then print the value they entered",
        ],
        answer: 0,
        feedback: [
          "Correct: every step is precise and works for any length of list.",
          "\"Seems lowest\" is not a step a computer can carry out.",
          "\"By feel\" is not precise enough to be an algorithm.",
          "That moves the problem to the user instead of solving it.",
        ],
        explain: "An algorithm is a finite list of precise steps. The \"smallest so far\" approach works for any list.",
      },
      {
        type: "single",
        prompt: "What does `\"3\" + 4 * 2` evaluate to?",
        options: ["\"38\"", "14", "11", "\"342\""],
        answer: 0,
        feedback: [
          "Correct: multiplication happens first (4 * 2 is 8), then \"3\" + 8 joins text to give \"38\".",
          "That would be (3 + 4) * 2 with numbers; here * goes first and + joins text.",
          "That would need \"3\" converted to a number first, but + with a string joins text.",
          "* runs before +, so 4 and 2 are multiplied rather than joined.",
        ],
        explain: "Operator precedence runs * before +, and + with a string operand concatenates.",
      },
      {
        type: "fill",
        prompt: "The keyword that declares a variable which can never be reassigned is ____.",
        accept: ["const"],
        explain: "const prevents reassignment; use let for values that change.",
      },
      {
        type: "multi",
        prompt: "Which conditions are true when `age` is the number 18? Select all that apply.",
        options: ["age >= 18", "age === \"18\"", "age > 17 && age < 65", "!(age < 18)"],
        answers: [0, 2, 3],
        feedback: [
          "True: 18 is greater than or equal to 18.",
          "False: a number is never strictly equal to a string.",
          "True: both sides are true for 18.",
          "True: age < 18 is false, and ! flips it to true.",
        ],
        explain: "Strict equality checks the type as well as the value, and ! inverts a boolean.",
      },
      {
        type: "debug",
        language: "javascript",
        prompt: "This should print \"Free delivery\" for orders of 30 or more, and it does for 45, but it prints \"Delivery: 4.99\" for exactly 30. Click the faulty line.",
        code: `const orderTotal = 30;
if (orderTotal > 30) {
  console.log("Free delivery");
} else {
  console.log("Delivery: 4.99");
}`,
        answerLine: 2,
        fix: "if (orderTotal >= 30) {",
        explain: "\"30 or more\" includes 30, so the comparison must be >=. Boundary values reveal this kind of bug.",
      },
      {
        type: "single",
        prompt: "How many times does this print? `for (let i = 2; i <= 8; i += 2) { console.log(i); }`",
        options: ["4 times", "3 times", "8 times", "7 times"],
        answer: 0,
        feedback: [
          "Correct: i takes the values 2, 4, 6 and 8.",
          "<= includes 8, so there's a fourth iteration.",
          "i goes up in steps of 2, not 1.",
          "That would be counting every number from 2 to 8.",
        ],
        explain: "Trace it: 2, 4, 6, 8 all satisfy i <= 8; 10 does not.",
      },
      {
        type: "code",
        language: "javascript",
        prompt: "Complete the function so it can be used in calculations such as `half(10) + 1`.",
        code: "function half(n) {\n  ____ n / 2;\n}",
        accept: ["return"],
        explain: "return hands the value back to the caller. console.log would only display it, and the call would give undefined.",
      },
      {
        type: "scenario",
        scenario: "A function `addItem(item)` pushes into a global array `cart` and also updates a global `cartTotal`. Tests pass when run one at a time but fail when run together.",
        prompt: "What is the most likely cause, and the best improvement?",
        options: [
          "Tests share global state; pass the cart in and return a result",
          "Tests can't run together in JavaScript; each test needs its own separate program",
          "cart should be declared with let instead of const, because const arrays can't be emptied",
          "push is unreliable when called many times quickly, so it drops items between tests",
        ],
        answer: 0,
        feedback: [
          "Correct: each test changes shared global state that the next test sees; a pure function keeps each test independent.",
          "Tests can run together fine when functions don't share hidden state.",
          "const arrays can be emptied and changed; const only stops reassignment. Either way, every test would still share the same global array.",
          "push is reliable; the problem is that every call changes the same shared data.",
        ],
        explain: "Global state creates hidden connections between calls. Passing data in and returning results makes behaviour predictable.",
      },
      {
        type: "single",
        prompt: "`const names = people.map((p) => p.name);` What does `names` contain?",
        options: [
          "A new array with one name per person, in the same order",
          "Only the people who have a name",
          "The total length of all the names",
          "The original people array, with names changed",
        ],
        answer: 0,
        feedback: [
          "Correct: map returns a new array of the callback's return values.",
          "Selecting items is filter's job; map keeps one result per item.",
          "Combining into one value is reduce's job.",
          "map doesn't change the original array.",
        ],
        explain: "map transforms each item and returns a new array of the same length.",
      },
      {
        type: "debug",
        language: "javascript",
        prompt: "This should return the total value of all orders, but it throws a TypeError when there are no orders. Click the line to fix.",
        code: `function totalValue(orders) {
  return orders
    .map((o) => o.value)
    .reduce((sum, v) => sum + v);
}`,
        answerLine: 4,
        fix: "    .reduce((sum, v) => sum + v, 0);",
        explain: "Without a starting value, reduce throws a TypeError on an empty array. Giving 0 as the starting value returns 0 for no orders.",
      },
      {
        type: "order",
        prompt: "An error appears in code you wrote. Put these steps in a sensible order.",
        items: [
          "Read the error type and message",
          "Find the first stack-trace line in your own code",
          "Identify which value was wrong at that point",
          "Walk back through the stack to where the value came from",
          "Fix the cause and re-run the tests",
        ],
        explain: "Start with what the error says, go to where it was noticed, then trace the bad value back to its source before fixing.",
      },
      {
        type: "multi",
        prompt: "A function is named `doStuff(d)` and contains `if (d > 7) { fee = d * 0.25; }`. Which changes make it more readable without changing what it does? Select all that apply.",
        options: [
          "Rename the function to calculateLateFee and the parameter to daysOverdue",
          "Replace 7 and 0.25 with named constants such as GRACE_PERIOD_DAYS and DAILY_LATE_FEE",
          "Add the comment // if d is more than 7",
          "Return the fee instead of setting an outside variable",
        ],
        answers: [0,1],
        feedback: [
          "Yes: the names now say what the function and value mean, and the behaviour is unchanged.",
          "Yes: the rules get names and a single place to change, and the behaviour is unchanged.",
          "No: the comment repeats the code and adds nothing.",
          "No: this is often a good change, but it changes behaviour. Code that reads fee afterwards would break, so it is a redesign, not a readability-only change.",
        ],
        explain: "Descriptive names and named constants make code clearer without changing what it does. Returning a value instead of setting a variable can be an improvement, but it changes the function's behaviour, so callers must change too.",
      },
      {
        type: "short",
        prompt: "A loop that should process every item in a list of 10 items only processes 9. In two or three sentences, explain the likely causes and how you would confirm which one it is.",
        modelAnswer:
          "It is probably an off-by-one error: the loop may start at index 1 instead of 0, or use a condition that stops one step early, such as i < items.length - 1. I would trace the loop by hand or log the index on each iteration to see which index is missing, then test with an empty list, one item and the full list.",
        keyPoints: [
          "Identifies an off-by-one error",
          "Names a specific cause: starting at 1, or a condition that stops too early",
          "Confirms by tracing or logging the index",
          "Tests boundary cases such as empty and one-item lists",
        ],
      },
    ],
  },
};
