export default {
  id: "python-for-beginners",
  version: 1,
  status: "published",
  title: "Python for Beginners",
  subtitle: "Write real programs from your first line of code",
  summary:
    "Learn Python 3 from scratch: values, strings, decisions, loops, functions, errors, lists and dictionaries, and turning raw text into useful summaries.",
  description: `Python is a programming language known for code that reads almost like plain English. It is used for automation, data analysis, web servers, science and teaching, so the basics you learn here carry over to almost any direction you take next.

This course starts at your very first line of code. You will learn how Python stores and combines values, how programs make decisions and repeat work, how to package logic into functions, and how to handle errors instead of fearing them. Later modules cover lists, tuples, dictionaries and sets, and finish with practical text processing and a few tools from Python's standard library.

Every lesson explains *why* the code behaves the way it does and corrects a common beginner misconception. Most lessons end with a small program you write and run in your browser, checked by automatic tests. The capstone brings everything together in a study tracker that turns a list of raw records into a clear summary report.`,
  school: "programming",
  level: "beginner",
  audience: "Complete beginners who want to write and understand real Python programs, with no prior coding experience required.",
  updated: "2026-12",
  tags: ["python", "python 3", "variables", "strings", "loops", "functions", "lists", "dictionaries", "exceptions", "text processing"],
  skills: [
    "Write and run Python 3 programs",
    "Read tracebacks and fix common errors",
    "Use conditions and loops to control a program",
    "Write functions with parameters, defaults and return values",
    "Store and process data with lists, tuples, dictionaries and sets",
    "Handle bad input with try/except and raise",
    "Parse and summarise text data with the standard library",
  ],
  objectives: [
    "Explain how Python evaluates expressions, assigns variables and runs statements in order",
    "Read a traceback from the bottom up and locate the line that caused an error",
    "Choose between if/elif/else, for and while to express a program's logic",
    "Write small, testable functions that return values instead of only printing them",
    "Pick the right built-in collection (list, tuple, dictionary or set) for a task",
    "Validate input, raise meaningful errors and recover from expected failures",
    "Turn lines of raw text into counts, totals and formatted reports",
  ],
  prerequisites: {
    courses: [],
    knowledge: [
      "Comfortable using a web browser and typing",
      "Optional: the ideas in Programming Fundamentals help, but this course does not assume them",
    ],
  },
  resources: [
    { title: "The Python Tutorial", url: "https://docs.python.org/3/tutorial/", note: "The official tutorial; a good companion to every module" },
    { title: "Built-in Types", url: "https://docs.python.org/3/library/stdtypes.html", note: "Reference for numbers, strings, lists, dictionaries and sets" },
    { title: "Built-in Functions", url: "https://docs.python.org/3/library/functions.html", note: "Reference for print, len, range, sorted, round and more" },
    { title: "Built-in Exceptions", url: "https://docs.python.org/3/library/exceptions.html", note: "What each error type means" },
    { title: "Python downloads", url: "https://www.python.org/downloads/", note: "Install Python 3 on your own computer" },
  ],
  glossary: [
    { term: "Interpreter", definition: "The program that reads Python code and runs it, one statement at a time." },
    { term: "Statement", definition: "One instruction in a program, such as an assignment or a print call." },
    { term: "Expression", definition: "A piece of code that produces a value, such as 2 + 3 or name.upper()." },
    { term: "Variable", definition: "A name that refers to a value." },
    { term: "Type", definition: "The kind of a value, such as int, float, str, bool or list; it decides what you can do with the value." },
    { term: "String", definition: "A sequence of characters, written between quotes." },
    { term: "Traceback", definition: "The report Python prints when an error stops a program, ending with the error type and message." },
    { term: "Exception", definition: "An error raised while a program runs, which can be caught with try/except." },
    { term: "Function", definition: "A named, reusable block of code that takes parameters and can return a value." },
    { term: "Parameter", definition: "A name in a function definition that receives a value when the function is called." },
    { term: "Return value", definition: "The value a function sends back to the code that called it." },
    { term: "List", definition: "An ordered, changeable collection of values, written with square brackets." },
    { term: "Tuple", definition: "An ordered collection that cannot be changed after it is created, written with parentheses." },
    { term: "Dictionary", definition: "A collection of key-value pairs, used to look values up by key." },
    { term: "Set", definition: "An unordered collection of unique values." },
    { term: "Mutable", definition: "Able to be changed in place after creation. Lists, dictionaries and sets are mutable; strings and tuples are not." },
    { term: "Module", definition: "A file of Python code you can import, such as math or random from the standard library." },
  ],
  modules: [
    {
      id: "first-programs",
      title: "First programs: values, variables and text",
      summary: "Run Python, read error messages without panic, and work with numbers, variables and strings.",
      lessons: [
        {
          id: "running-python",
          title: "Running Python and reading tracebacks",
          objectives: [
            "Run a Python program and predict the order its statements execute in",
            "Use print() and comments",
            "Read a traceback from the bottom up to find the cause of an error",
          ],
          body: `A Python program is a text file of instructions. A program called the **interpreter** reads those instructions and carries them out, one **statement** (one instruction) at a time, from the top of the file to the bottom. That simple rule explains a surprising amount of what you will see in this course.

## Two ways to run Python

On your own computer you can run Python in two ways:

- **Interactively.** Type \`python3\` in a terminal (on Windows, often \`py\`) and you get a \`>>>\` prompt. Each line you type runs immediately and its result is shown. This is good for quick experiments.
- **As a script.** Save your code in a file such as \`study.py\` and run \`python3 study.py\`. The whole file runs from top to bottom. This is how real programs are run.

In this course, the exercises run Python in your browser, so you don't need to install anything yet. One difference matters: \`input()\`, which normally asks the user to type something, is not available here. Instead, exercises give you variables that already hold the data.

## Your first program

\`\`\`python
# This is a comment. Python ignores everything after the # sign.
print("Hello, Python!")
print("Minutes studied:", 25)
\`\`\`

\`print()\` displays values. When you give it several values separated by commas, it prints them with a single space between them, so the second line prints \`Minutes studied: 25\`. Comments are notes for humans. Use them to explain *why* code does something, not to repeat what it obviously does.

## Errors are information, not failure

Beginners often treat an error as a sign that they, or Python, are broken. In reality an error message is the most useful thing the interpreter can give you: it tells you what went wrong and exactly where. Professional developers read them all day.

Here is a short program with a typo:

\`\`\`python
minutes_monday = 45
minutes_tuesday = 30
total = minutes_monday + minutes_tuseday
print(total)
\`\`\`

Running it prints a **traceback**, Python's error report:

\`\`\`
Traceback (most recent call last):
  File "study.py", line 3, in <module>
    total = minutes_monday + minutes_tuseday
NameError: name 'minutes_tuseday' is not defined
\`\`\`

The exact layout varies slightly between Python versions. Python 3.10 and later often add a hint such as \`Did you mean: 'minutes_tuesday'?\`, and newer versions may underline the faulty part with \`^\` characters.

## Read tracebacks from the bottom up

The most common mistake is to start reading at the top, where the text is least useful. Read it in this order instead:

1. **The last line** names the error type (\`NameError\`) and gives a message. A \`NameError\` means Python met a name it has never seen assigned.
2. **The line above it** shows the code that failed, and above that, the file and line number (\`line 3\`).
3. **Look at that line in your code**, then at the lines just before it. Here, \`minutes_tuseday\` is a misspelling of \`minutes_tuesday\`.

Notice that lines 1 and 2 ran successfully before the crash. Python stops at the first error it hits while running, so line 4 never ran.

## Syntax errors stop everything

There is one important exception to "runs until the error". A **SyntaxError** means the code breaks Python's grammar, for example a missing bracket or colon. Python checks the grammar of the whole file before running anything, so a syntax error anywhere means *no* line runs, not even the first \`print\`. Recent versions give helpful messages such as \`SyntaxError: '(' was never closed\`.

| Error | Usually means |
|---|---|
| \`SyntaxError\` | The code isn't valid Python: a missing bracket, quote or colon |
| \`IndentationError\` | Lines are indented inconsistently |
| \`NameError\` | A misspelled name, or a variable used before it was assigned |
| \`TypeError\` | An operation on the wrong kind of value, such as adding text to a number |
| \`ValueError\` | The right kind of value with an unusable content, such as \`int("abc")\` |
| \`ZeroDivisionError\` | Dividing by zero |

:::tip Fix the first error first
Fix one error, run again, and read the next message. Fixing errors one at a time is faster than guessing at several changes at once.
:::`,
          keyTerms: [
            { term: "Interpreter", definition: "The program that reads and runs Python code, statement by statement." },
            { term: "Traceback", definition: "Python's error report. The last line names the error type and message." },
            { term: "SyntaxError", definition: "An error in the grammar of the code, detected before any line runs." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Fix the broken study report",
            prompt: `This program should print a two-line report, but it contains three bugs: a syntax error, a misspelled name and a type error. Run it, read each traceback from the bottom up, and fix one bug at a time.

When it works, it prints exactly:

\`\`\`
Subject: Python
Total minutes: 75
\`\`\``,
            starter: `subject = "Python"
minutes_per_session = 25
sessions = 3

total_minutes = minutes_per_session * sesions

print("Subject:", subject
print("Total minutes: " + total_minutes)
`,
            solution: `subject = "Python"
minutes_per_session = 25
sessions = 3

total_minutes = minutes_per_session * sessions

print("Subject:", subject)
print("Total minutes:", total_minutes)
`,
            tests: [
              { name: "total_minutes is 75", check: "total_minutes == 75" },
              { name: "subject is unchanged", check: "subject == 'Python'" },
            ],
            expectedOutput: "Subject: Python\nTotal minutes: 75",
            hints: [
              "The first message is a SyntaxError: count the opening and closing brackets on each print line.",
              "A NameError means a name was never assigned. Compare the spelling of sessions on lines 3 and 5.",
              "You can't join text and a number with +. Pass them to print() separated by a comma instead.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Your program stops with a traceback whose last line is:\n\n`NameError: name 'totl' is not defined`",
              prompt: "What is the most likely cause?",
              options: [
                "totl is misspelled, or used before it was given a value",
                "Python is not installed correctly",
                "The value stored in totl is too large for Python to handle",
                "The file has a missing bracket somewhere near the top of the script",
              ],
              answer: 0,
              feedback: [
                "Correct: a NameError means Python met a name that was never assigned. A typo such as totl for total is the usual cause.",
                "If Python were not installed, nothing would run at all, and you would not get a Python traceback.",
                "Python integers can be very large; size problems never show up as a NameError.",
                "A missing bracket causes a SyntaxError, and then no code runs at all.",
              ],
              explain: "The last line of a traceback names the error type. NameError always points at a name Python has not seen assigned.",
            },
            {
              type: "debug",
              language: "python",
              prompt: "This program crashes with a NameError. Click the line that contains the bug.",
              code: "price = 4\nquantity = 3\nprint(\"Total:\", price * quantitiy)",
              answerLine: 3,
              fix: "print(\"Total:\", price * quantity)",
              explain: "Line 3 uses quantitiy, a misspelling of quantity. Python treats it as a brand-new name that has never been assigned.",
            },
          ],
          takeaways: [
            "Python runs statements one at a time, from top to bottom, and stops at the first runtime error.",
            "Read a traceback from the bottom: the error type and message, then the line number, then your code.",
            "A SyntaxError anywhere in the file means no line runs at all.",
          ],
          resources: [
            { title: "Using the Python Interpreter", url: "https://docs.python.org/3/tutorial/interpreter.html", note: "Official tutorial: starting Python and running scripts" },
          ],
        },
        {
          id: "numbers-and-variables",
          title: "Values, types, variables and arithmetic",
          objectives: [
            "Explain what a variable is and how assignment with = works",
            "Use +, -, *, /, //, % and ** and predict whether the result is an int or a float",
            "Convert between strings and numbers, and round results",
          ],
          body: `Every piece of data in Python is a **value**, and every value has a **type**. The type decides what you can do with the value. Four types appear constantly:

| Type | Example values | Used for |
|---|---|---|
| \`int\` | \`42\`, \`-7\`, \`0\` | Whole numbers |
| \`float\` | \`3.5\`, \`0.1\`, \`2.0\` | Numbers with a decimal point |
| \`str\` | \`"hello"\`, \`'42'\` | Text (strings) |
| \`bool\` | \`True\`, \`False\` | Yes/no answers |

You can ask Python for a value's type with \`type(3.5)\`, which gives \`<class 'float'>\`. Notice that \`42\` and \`"42"\` are different: one is a number and the other is text that happens to contain digits.

## Variables are names for values

A **variable** is a name that refers to a value. You create one with an **assignment**:

\`\`\`python
minutes = 45
subject = "Python"
\`\`\`

Read \`=\` as "now refers to", not "equals". Python first works out the value on the right, then makes the name on the left refer to it. That is why this line, which would be nonsense in maths, is perfectly normal in Python:

\`\`\`python
minutes = minutes + 15   # right side is 60, so minutes now refers to 60
minutes += 15            # shorthand for the same idea: minutes is now 75
\`\`\`

:::warning = is not ==
A single \`=\` *assigns* a value. A double \`==\` *compares* two values and gives \`True\` or \`False\`. Mixing them up is one of the most common beginner bugs, and you will meet \`==\` properly in the lesson on conditions.
:::

Variable names may contain letters, digits and underscores, but can't start with a digit. They are case-sensitive, so \`Total\` and \`total\` are different names. Python programmers write multi-word names in *snake_case*, such as \`minutes_per_day\`. Choose names that say what the value means: \`total_minutes\` beats \`t\`.

## Arithmetic

| Operator | Meaning | Example | Result |
|---|---|---|---|
| \`+\` \`-\` \`*\` | Add, subtract, multiply | \`3 * 4\` | \`12\` |
| \`/\` | Division | \`7 / 2\` | \`3.5\` |
| \`//\` | Floor division (round down) | \`7 // 2\` | \`3\` |
| \`%\` | Remainder (modulo) | \`7 % 2\` | \`1\` |
| \`**\` | Power | \`2 ** 10\` | \`1024\` |

Two details catch people out. First, \`/\` *always* produces a float, even when the division is exact: \`9 / 3\` is \`3.0\`, not \`3\`. Second, \`//\` rounds *down*, towards negative infinity, so \`-7 // 2\` is \`-4\`, not \`-3\`.

Python follows the usual order of operations: \`**\` first, then \`*\`, \`/\`, \`//\` and \`%\`, then \`+\` and \`-\`. Use parentheses whenever the order isn't obvious to a reader.

## Worked example: minutes to hours

\`//\` and \`%\` are a natural pair. Floor division counts how many whole groups fit, and the remainder is what is left over:

\`\`\`python
total_minutes = 150
hours = total_minutes // 60      # 2 whole hours
minutes = total_minutes % 60     # 30 minutes left over
print(hours, "h", minutes, "min")   # 2 h 30 min
\`\`\`

## Floats are approximations

Computers store most decimal fractions approximately, so \`0.1 + 0.2\` gives \`0.30000000000000004\`. This isn't a Python bug: almost every language behaves the same way. The practical rule is never to compare floats with \`==\`. Check that they are close instead: \`abs(a - b) < 1e-9\`, where \`1e-9\` means 0.000000001.

## Rounding and converting

\`round(7.456, 1)\` gives \`7.5\`. Without a second argument, \`round\` returns a whole number. Be careful with halves: Python rounds an exact half to the nearest *even* number, so \`round(2.5)\` is \`2\` and \`round(3.5)\` is \`4\`. This avoids a bias towards rounding up when you round many numbers.

To convert between types, call the type's name like a function:

\`\`\`python
int("42")      # 42, text to int
float("3.5")   # 3.5, text to float
str(42)        # "42", number to text
int(3.99)      # 3, int() drops the fraction instead of rounding
int("3.5")     # ValueError: "3.5" is not a whole number
\`\`\`

You'll need these conversions constantly, because text from files and users always arrives as a string.`,
          keyTerms: [
            { term: "Assignment", definition: "Making a name refer to a value with =. The right side is evaluated first." },
            { term: "Floor division", definition: "Division with // that rounds the result down to a whole number." },
            { term: "Modulo", definition: "The remainder after division, written with %." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Summarise a week of study",
            prompt: `You studied for \`total_minutes = 437\` minutes this week. Using arithmetic operators, not typed-in answers, set:

- \`hours\` to the number of whole hours (an int)
- \`minutes\` to the minutes left over after those hours
- \`average_per_day\` to the average minutes per day over 7 days, rounded to 1 decimal place

Your code should still be correct if \`total_minutes\` changes. The tests check only the values, so check your own code by changing \`total_minutes\` and printing your three values. Change it back to 437 before you check your answer, because the tests expect the results for 437.`,
            starter: `total_minutes = 437

hours = 0
minutes = 0
average_per_day = 0
`,
            solution: `total_minutes = 437

hours = total_minutes // 60
minutes = total_minutes % 60
average_per_day = round(total_minutes / 7, 1)
`,
            tests: [
              { name: "hours is 7", check: "hours == 7" },
              { name: "minutes is 17", check: "minutes == 17" },
              { name: "hours is a whole number (int)", check: "type(hours) == int" },
              { name: "average_per_day is 62.4", check: "abs(average_per_day - 62.4) < 1e-9" },
            ],
            hints: [
              "Use // to count whole hours and % to find what is left over.",
              "Divide by 7 with /, then pass the result to round(value, 1).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What does `print(9 / 3)` display?",
              options: ["3.0", "3", "3.3333333333333335", "An error, because / needs floats"],
              answer: 0,
              feedback: [
                "Correct: the / operator always produces a float, even when the division is exact.",
                "That would be the result of 9 // 3. Plain / always returns a float.",
                "That's roughly 10 / 3. Here 3 goes into 9 exactly.",
                "/ works on ints; it simply returns a float.",
              ],
              explain: "In Python 3, / is true division and always returns a float. Use // when you want a whole-number result.",
            },
            {
              type: "fill",
              prompt: "After `count = 5` and then `count = count * 2 + 1`, the value of count is ____.",
              accept: ["11"],
              explain: "The right side is evaluated first using the old value: 5 * 2 + 1 = 11. Then count is made to refer to 11.",
            },
          ],
          takeaways: [
            "Every value has a type; 42 and \"42\" are different values.",
            "= assigns: Python evaluates the right side, then binds the name on the left.",
            "/ always gives a float; // rounds down and % gives the remainder.",
            "Compare floats with a tolerance, and remember that round() sends exact halves to the nearest even number.",
          ],
          resources: [
            { title: "An Informal Introduction to Python: numbers", url: "https://docs.python.org/3/tutorial/introduction.html", note: "Official tutorial section on numbers and strings" },
            { title: "Floating-Point Arithmetic: Issues and Limitations", url: "https://docs.python.org/3/tutorial/floatingpoint.html", note: "Why 0.1 + 0.2 is not exactly 0.3" },
          ],
        },
        {
          id: "working-with-strings",
          title: "Working with strings",
          objectives: [
            "Index and slice strings, including with negative positions",
            "Use common string methods and explain why they return new strings",
            "Build readable output with f-strings and format specifiers",
          ],
          body: `A **string** is a sequence of characters between quotes. Single and double quotes work the same way, so \`'Ada'\` and \`"Ada"\` are equal. Pick one style and use the other only when the text itself contains a quote: \`"It's done"\`.

## Positions: indexing

Each character has a position called an **index**, counted from **0**:

\`\`\`python
word = "Python"
# P  y  t  h  o  n
# 0  1  2  3  4  5
# -6 -5 -4 -3 -2 -1
print(word[0])     # P
print(word[5])     # n
print(word[-1])    # n, negative indexes count from the end
print(len(word))   # 6
\`\`\`

Counting from zero feels odd at first. A helpful way to think about it: the index is "how many characters to skip from the start". The last index is always \`len(word) - 1\`, and asking for \`word[6]\` raises \`IndexError: string index out of range\`.

## Pieces: slicing

A **slice** \`word[start:stop]\` takes the characters from \`start\` up to, *but not including*, \`stop\`:

\`\`\`python
word = "Python"
print(word[1:4])   # yth  (indexes 1, 2, 3)
print(word[:2])    # Py   (from the start)
print(word[2:])    # thon (to the end)
print(word[::-1])  # nohtyP (a step of -1 reverses)
\`\`\`

Excluding \`stop\` has a useful property: \`word[:2] + word[2:]\` always rebuilds the whole string, and \`word[a:b]\` has exactly \`b - a\` characters. Unlike indexing, slicing never raises an error for positions past the end: \`word[1:100]\` simply gives \`"ython"\`.

## Methods return new strings

Strings come with **methods**, functions attached to a value and called with a dot:

\`\`\`python
raw = "  python BASICS  "
print(raw.strip())            # "python BASICS", whitespace removed from both ends
print(raw.lower())            # "  python basics  "
print(raw.strip().title())    # "Python Basics"
print("data.csv".endswith(".csv"))   # True
print("a-b-c".replace("-", "/"))     # a/b/c
print("ss" in "mississippi")         # True, checks for a substring
\`\`\`

Here is the misconception that trips up almost everyone. Strings are **immutable**: once created, a string can never be changed. So a method can't modify the original. It returns a *new* string, which you must store if you want to keep it:

\`\`\`python
name = "ada"
name.upper()          # creates "ADA", then throws it away
print(name)           # ada, unchanged
name = name.upper()   # store the new string
print(name)           # ADA
\`\`\`

Calls can be chained, as in \`raw.strip().title()\`, because each method returns a string that the next method works on.

## Worked example: checking a file name

Suppose a learner uploads a file and you want to accept only CSV files, whatever capitalisation they used. Work through it one step at a time:

\`\`\`python
filename = "  Week3_Notes.CSV "
clean = filename.strip().lower()     # "week3_notes.csv"
is_csv = clean.endswith(".csv")      # True
base = clean[:-4]                    # "week3_notes", drop the last 4 characters
print(is_csv, base)                  # True week3_notes
\`\`\`

Each line does one small job, and each result is stored in a well-named variable. Normalising text first (removing stray spaces and choosing one case) before you compare it is a habit that prevents many bugs, because \`"CSV"\`, \`"csv"\` and \`" csv"\` are three different strings to Python. The negative slice \`[:-4]\` means "everything except the last four characters", which works for any file name ending in \`.csv\`.

## Joining text and numbers

\`+\` joins strings, and \`*\` repeats them: \`"ab" * 3\` is \`"ababab"\`. But \`"Minutes: " + 45\` raises \`TypeError: can only concatenate str (not "int") to str\`, because Python won't guess how to combine text with a number. You could write \`"Minutes: " + str(45)\`, but there is a much better tool.

## f-strings

An **f-string** has an \`f\` before the opening quote. Anything inside \`{}\` is evaluated and inserted as text:

\`\`\`python
subject = "Python"
minutes = 95
print(f"{subject}: {minutes} minutes ({minutes / 60:.2f} hours)")
# Python: 95 minutes (1.58 hours)
\`\`\`

The part after the colon is a **format specifier**. \`:.2f\` means "a float with 2 digits after the decimal point". \`:<8\` pads text on the right to 8 characters, and \`:>5\` pads on the left to 5. Both are handy for lining up columns in reports:

\`\`\`python
print(f"{'math':<8}|{45:>5}")    # math    |   45
\`\`\`

f-strings are the clearest way to build output, and you will use them in almost every program from now on.`,
          keyTerms: [
            { term: "Index", definition: "The position of an item in a sequence, starting at 0. Negative indexes count from the end." },
            { term: "Slice", definition: "A part of a sequence, written [start:stop]; stop is not included." },
            { term: "Immutable", definition: "Cannot be changed after creation. String methods return new strings instead of changing the original." },
            { term: "f-string", definition: "A string literal prefixed with f, where expressions in {} are evaluated and inserted." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Tidy a course label",
            prompt: `A course record arrived with messy formatting:

\`\`\`python
raw_title = "  intro to PYTHON  "
course_code = "py101"
minutes = 95
\`\`\`

Create three variables using string methods, slicing and an f-string:

- \`title\`: the title with surrounding spaces removed and each word capitalised, \`"Intro To Python"\`
- \`short_title\`: the first 5 characters of \`title\`, \`"Intro"\`
- \`label\`: \`"PY101: Intro To Python (95 min)"\`, built from the variables, with the code in capitals`,
            starter: `raw_title = "  intro to PYTHON  "
course_code = "py101"
minutes = 95

title = raw_title
short_title = ""
label = ""
`,
            solution: `raw_title = "  intro to PYTHON  "
course_code = "py101"
minutes = 95

title = raw_title.strip().title()
short_title = title[:5]
label = f"{course_code.upper()}: {title} ({minutes} min)"
`,
            tests: [
              { name: "title is cleaned", check: "title == 'Intro To Python'" },
              { name: "short_title is the first 5 characters", check: "short_title == 'Intro'" },
              { name: "label is formatted correctly", check: "label == 'PY101: Intro To Python (95 min)'" },
              { name: "the original raw_title is unchanged", check: "raw_title == '  intro to PYTHON  '" },
            ],
            hints: [
              "Chain two methods: .strip() removes outer spaces and .title() capitalises each word.",
              "A slice from the start up to index 5 is written title[:5].",
              "Inside an f-string you can call methods: {course_code.upper()}.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What does this code print?",
              code: "word = \"notebook\"\nprint(word[2:5])",
              language: "python",
              options: ["teb", "tebo", "ote", "oteb"],
              answer: 0,
              feedback: [
                "Correct: indexes 2, 3 and 4 are t, e and b. The stop index 5 is excluded.",
                "That would need word[2:6]; the stop index is not included.",
                "That starts at index 1. Remember that counting starts at 0.",
                "That starts at index 1 and includes index 4. Count from 0 and exclude the stop index.",
              ],
              explain: "A slice [2:5] contains indexes 2, 3 and 4: 5 - 2 = 3 characters.",
            },
            {
              type: "single",
              prompt: "What does this code print after calling `upper()`?",
              code: "name = \"ada\"\nname.upper()\nprint(name)",
              language: "python",
              options: ["ada", "ADA", "Ada", "None"],
              answer: 0,
              feedback: [
                "Correct: strings are immutable, so upper() returns a new string. That new string was never stored.",
                "upper() did create \"ADA\", but the result was thrown away because it was not assigned to anything.",
                "That would be the result of capitalize() or title(), and it still wouldn't change name.",
                "upper() returns a string, not None, and name still refers to the original string anyway.",
              ],
              explain: "String methods return new strings. To keep the result, write name = name.upper().",
            },
          ],
          takeaways: [
            "Indexes start at 0; negative indexes count from the end.",
            "A slice [start:stop] excludes stop and never raises an error for positions past the end.",
            "Strings are immutable: methods return new strings that you must store.",
            "Use f-strings, with specifiers such as :.2f, to build readable output.",
          ],
          resources: [
            { title: "String Methods", url: "https://docs.python.org/3/library/stdtypes.html#string-methods", note: "Every method available on str" },
            { title: "Format Specification Mini-Language", url: "https://docs.python.org/3/library/string.html#format-specification-mini-language", note: "All the options after the colon in an f-string" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What is the type of the value produced by `10 / 2`?",
            options: ["float", "int", "str", "bool"],
            answer: 0,
            feedback: [
              "Correct: / always returns a float, so the result is 5.0.",
              "Even though 10 divides evenly by 2, / returns 5.0, a float. Use // for an int result.",
              "Arithmetic on numbers produces numbers, not text.",
              "bool values come from comparisons such as 10 > 2, not from division.",
            ],
            explain: "True division with / always produces a float in Python 3.",
          },
          {
            type: "scenario",
            scenario: "A program prints two lines of output and then stops with this traceback:\n\n```\nTraceback (most recent call last):\n  File \"report.py\", line 7, in <module>\n    print(\"Average: \" + average)\nTypeError: can only concatenate str (not \"float\") to str\n```",
            prompt: "Which change fixes the problem while keeping the output readable?",
            options: [
              "Change line 7 to print(f\"Average: {average}\")",
              "Delete lines 1 to 6, because the error must have started at the top",
              "Change line 7 to print(\"Average: \" + \"average\")",
              "Wrap the whole program in quotes so everything is a string",
            ],
            answer: 0,
            feedback: [
              "Correct: an f-string converts the float to text for you.",
              "The traceback says line 7. The earlier lines ran fine; they produced the two lines of output.",
              "This prints the word \"average\", not the value stored in the variable.",
              "That would turn the program into a single string value and nothing would run.",
            ],
            explain: "The last line says you can't join a str and a float with +. The line above it shows where. An f-string (or str(average)) converts the number to text.",
          },
          {
            type: "fill",
            prompt: "`round(2.5)` returns ____.",
            accept: ["2"],
            explain: "Python rounds exact halves to the nearest even number, so round(2.5) is 2 and round(3.5) is 4.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the line so that `leftover` holds the minutes remaining after removing whole hours from 200 minutes (the answer is 20).",
            code: "total = 200\nleftover = total ____ 60",
            accept: ["%"],
            explain: "% gives the remainder: 200 % 60 is 20, because 3 whole hours use 180 minutes.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This program should print `ADA LOVELACE`, but it prints `ada lovelace`. Click the line with the bug.",
            code: "name = \"  ada lovelace \"\nname = name.strip()\nname.upper()\nprint(name)",
            answerLine: 3,
            fix: "name = name.upper()",
            explain: "Strings are immutable. upper() returns a new string, and line 3 throws it away. Assign it back: name = name.upper().",
          },
          {
            type: "multi",
            prompt: "Which of these are valid Python variable names? Select all that apply.",
            options: ["total_minutes", "2nd_place", "minutesPerDay", "my-score", "_count"],
            answers: [0, 2, 4],
            feedback: [
              "Valid, and written in the recommended snake_case style.",
              "Invalid: a name can't start with a digit.",
              "Valid, although Python style prefers snake_case: minutes_per_day.",
              "Invalid: Python reads - as subtraction, so this means my minus score.",
              "Valid: names may start with an underscore.",
            ],
            explain: "Names may contain letters, digits and underscores, and must not start with a digit.",
          },
          {
            type: "order",
            prompt: "Put these steps for reading a traceback in the most effective order.",
            items: [
              "Read the last line to get the error type and message",
              "Find the file name and line number just above it",
              "Look at that line in your code and the lines just before it",
              "Fix that one problem and run the program again",
            ],
            explain: "The most specific information is at the bottom of a traceback. Fix one error at a time, because later errors are often caused by earlier ones.",
          },
        ],
      },
    },
    {
      id: "decisions-and-loops",
      title: "Decisions and loops",
      summary: "Make programs choose between paths with if/elif/else, and repeat work with for and while loops.",
      lessons: [
        {
          id: "conditions",
          title: "Making decisions with if, elif and else",
          objectives: [
            "Write comparisons that produce True or False",
            "Build if/elif/else chains and order the branches correctly",
            "Combine conditions with and, or and not, and predict how truthiness works",
          ],
          body: `So far your programs have run every line, every time. Real programs need to choose: show a warning *only if* a value is missing, or give a discount *only when* an order is large. Choices are built from **conditions**, expressions that are either \`True\` or \`False\`.

## Comparisons

| Operator | Meaning | Example | Result |
|---|---|---|---|
| \`==\` | equal to | \`3 == 3\` | \`True\` |
| \`!=\` | not equal to | \`"a" != "A"\` | \`True\` |
| \`<\` \`>\` | less than, greater than | \`5 > 7\` | \`False\` |
| \`<=\` \`>=\` | at most, at least | \`7 >= 7\` | \`True\` |

Remember the difference from the previous module: \`=\` assigns and \`==\` compares. Writing \`if minutes = 30:\` is a \`SyntaxError\`, which is Python protecting you from a classic bug. String comparisons are exact and case-sensitive, so \`"Yes" == "yes"\` is \`False\`. Normalise text with \`.lower()\` before comparing it.

## if, elif and else

\`\`\`python
minutes = 45

if minutes >= 90:
    print("Deep work session")
elif minutes >= 30:
    print("Solid session")
else:
    print("Short session")
\`\`\`

Three details matter here. Each condition line ends with a **colon**. The lines that belong to a branch are **indented**, conventionally by four spaces, and the indentation is what tells Python where the branch ends. And Python checks the conditions **from top to bottom, running only the first branch whose condition is true**. \`elif\` (short for "else if") is only checked when everything above it was false, and \`else\` catches whatever is left.

## Order matters: a worked bug

Because only the first true branch runs, the order of your conditions is part of your logic:

\`\`\`python
score = 85
if score >= 50:
    print("pass")
elif score >= 80:
    print("distinction")    # never runs for 85!
\`\`\`

This prints \`pass\`. A score of 85 satisfies the first condition, so the \`elif\` is never examined. When ranges overlap, test the **most specific or highest threshold first**: check \`>= 80\` before \`>= 50\`.

## Combining conditions

- \`and\` is true only if both sides are true: \`minutes > 0 and minutes < 60\`.
- \`or\` is true if at least one side is true: \`day == "Sat" or day == "Sun"\`.
- \`not\` flips a value: \`not finished\`.

Python also lets you **chain** comparisons the way you would in maths. \`0 <= score <= 100\` means \`0 <= score and score <= 100\`, and it is easier to read.

:::warning The "or" trap
\`if answer == "yes" or "y":\` looks like it checks two possible answers, but Python reads it as \`(answer == "yes") or ("y")\`. A non-empty string such as \`"y"\` counts as true on its own, so this condition is **always** true, even when \`answer\` is \`"no"\`. Write \`answer == "yes" or answer == "y"\`, or, more neatly, \`answer in ("yes", "y")\`.
:::

## Truthiness

That trap works because every value in Python can be treated as true or false. These values are **falsy**, meaning they count as false: \`False\`, \`None\`, \`0\`, \`0.0\`, the empty string \`""\`, and empty collections such as \`[]\` and \`{}\`. Almost everything else is **truthy**. Note that \`"0"\` and \`"False"\` are non-empty strings, so they are truthy.

Truthiness gives you a short way to check for "something there":

\`\`\`python
note = ""
if note:
    print("Note:", note)
else:
    print("No note recorded")
\`\`\`

Use this when "empty" is what you mean. When you mean "equal to zero", write \`== 0\`, because it states your intent more clearly to the next reader.

## Nesting

You can put an \`if\` inside another branch, indenting one more level. Keep nesting shallow: two levels is usually the most a reader can follow comfortably. If you go deeper, an \`and\` or an extra \`elif\` usually expresses the same idea more simply.`,
          keyTerms: [
            { term: "Condition", definition: "An expression that evaluates to True or False, used to decide which code runs." },
            { term: "Branch", definition: "One of the indented blocks in an if/elif/else chain." },
            { term: "Truthy and falsy", definition: "How a value behaves in a condition. 0, empty strings, empty collections and None are falsy; most other values are truthy." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Label each study session",
            prompt: `Give each session a label based on its length in minutes:

| Minutes | Label |
|---|---|
| 0 | \`"skipped"\` |
| 1 to 29 | \`"short"\` |
| 30 to 89 | \`"solid"\` |
| 90 or more | \`"deep"\` |

The \`for\` loop is already written for you; you'll learn how it works in the next lesson. It runs the indented code once for each value in \`sessions\`, with \`minutes\` holding the current value. Your job is to replace \`label = "?"\` with an if/elif/else chain that sets \`label\` correctly. Watch the boundary values 30 and 90.`,
            starter: `sessions = [0, 15, 30, 89, 90, 150]
labels = []

for minutes in sessions:
    label = "?"
    labels.append(label)

print(labels)
`,
            solution: `sessions = [0, 15, 30, 89, 90, 150]
labels = []

for minutes in sessions:
    if minutes >= 90:
        label = "deep"
    elif minutes >= 30:
        label = "solid"
    elif minutes > 0:
        label = "short"
    else:
        label = "skipped"
    labels.append(label)

print(labels)
`,
            tests: [
              { name: "0 minutes is skipped", check: "labels[0] == 'skipped'" },
              { name: "15 minutes is short", check: "labels[1] == 'short'" },
              { name: "30 minutes is solid (boundary)", check: "labels[2] == 'solid'" },
              { name: "89 minutes is still solid", check: "labels[3] == 'solid'" },
              { name: "90 and 150 minutes are deep", check: "labels[4:] == ['deep', 'deep']" },
            ],
            hints: [
              "Start with the highest threshold: if minutes >= 90.",
              "Each elif is only checked when everything above it was false, so elif minutes >= 30 already knows minutes is below 90.",
              "Keep the labels.append(label) line after your if/elif/else, at the same indentation as the if.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What does this code print?",
              code: "answer = \"no\"\nif answer == \"yes\" or \"y\":\n    print(\"accepted\")\nelse:\n    print(\"declined\")",
              language: "python",
              options: ["accepted", "declined", "Nothing", "A SyntaxError"],
              answer: 0,
              feedback: [
                "Correct: the condition is (answer == \"yes\") or \"y\". The non-empty string \"y\" is truthy, so the whole condition is true.",
                "That's what the author intended, but \"y\" on its own is truthy, so the or is always true.",
                "One branch of an if/else always runs.",
                "The code is valid Python; it just doesn't mean what it looks like.",
              ],
              explain: "Each side of or is a separate condition. Write answer == \"yes\" or answer == \"y\", or answer in (\"yes\", \"y\").",
            },
            {
              type: "multi",
              prompt: "Which of these values are falsy? Select all that apply.",
              options: ["0", "\"\" (an empty string)", "\"0\"", "[] (an empty list)", "\"False\"", "None"],
              answers: [0, 1, 3, 5],
              feedback: [
                "Falsy: zero is the number most often used to mean 'nothing'.",
                "Falsy: an empty string has no characters.",
                "Truthy: this is a non-empty string containing the character 0.",
                "Falsy: empty collections are falsy.",
                "Truthy: a non-empty string, even though it spells False.",
                "Falsy: None represents the absence of a value.",
              ],
              explain: "Zero, empty strings and collections, None and False are falsy. Any non-empty string is truthy, whatever it contains.",
            },
          ],
          takeaways: [
            "== compares and = assigns; conditions produce True or False.",
            "Only the first true branch of an if/elif/else chain runs, so put the most specific test first.",
            "Each side of and/or is a separate condition: write answer == \"yes\" or answer == \"y\".",
            "Empty and zero values are falsy; non-empty strings, including \"0\", are truthy.",
          ],
          resources: [
            { title: "More Control Flow Tools: if statements", url: "https://docs.python.org/3/tutorial/controlflow.html#if-statements", note: "Official tutorial" },
            { title: "Truth Value Testing", url: "https://docs.python.org/3/library/stdtypes.html#truth-value-testing", note: "The exact rules for truthy and falsy values" },
          ],
        },
        {
          id: "for-loops",
          title: "Repeating work with for loops and range",
          objectives: [
            "Loop over the items of a list or string with for",
            "Generate number sequences with range(start, stop, step)",
            "Use the accumulator pattern to total, count and find a maximum",
          ],
          body: `Computers are good at doing the same thing many times without getting bored or making typing mistakes. A **loop** repeats a block of code. Python's \`for\` loop repeats it once for each item in a sequence.

## Looping over items

\`\`\`python
subjects = ["math", "history", "python"]
for subject in subjects:
    print("Studying", subject)
print("Done")
\`\`\`

This prints three "Studying" lines and then \`Done\`. On each pass, or **iteration**, the **loop variable** \`subject\` refers to the next item. The indented block is the loop body. \`print("Done")\` isn't indented, so it runs once, after the loop finishes. A string is also a sequence, so \`for letter in "abc":\` visits \`"a"\`, \`"b"\` and \`"c"\`.

The square brackets create a **list**, an ordered collection of values. Lists get a full lesson in Module 4; for now you only need to know that you can loop over one.

## Counting with range

\`range\` produces a sequence of whole numbers on demand:

\`\`\`python
for day in range(1, 4):
    print("Day", day)      # Day 1, Day 2, Day 3
\`\`\`

\`range(stop)\` counts from 0 up to, but not including, \`stop\`. \`range(start, stop)\` starts somewhere else, and \`range(start, stop, step)\` jumps by \`step\`. So \`range(5)\` gives 0 to 4, \`range(2, 10, 3)\` gives 2, 5 and 8, and \`range(5, 0, -1)\` counts down from 5 to 1. The stop value is excluded, just as it is in a slice, so \`range(1, 4)\` runs three times.

If you need both the position and the item, \`enumerate\` gives you both: \`for number, subject in enumerate(subjects, start=1):\` produces 1 and \`"math"\`, then 2 and \`"history"\`, and so on.

## The accumulator pattern

The most important loop pattern in programming is the **accumulator**: you start a variable before the loop and update it on every iteration.

\`\`\`python
minutes_log = [30, 45, 15]
total = 0                  # 1. start before the loop
for minutes in minutes_log:
    total += minutes       # 2. update inside the loop
print(total)               # 3. use after the loop: 90
\`\`\`

Trace it by hand once: \`total\` goes 0, then 30, then 75, then 90. Tracing like this, writing down each variable after each iteration, is the single best way to understand or debug a loop.

:::warning Don't reset the accumulator inside the loop
A very common bug is to put \`total = 0\` *inside* the loop. Then \`total\` is reset on every iteration, and at the end it holds only the last item (15 here), not the sum. Initialise accumulators **before** the loop.
:::

The same shape handles many problems:

\`\`\`python
minutes_log = [30, 0, 45, 0, 15]

study_days = 0
for minutes in minutes_log:
    if minutes > 0:
        study_days += 1        # counting: add 1 when a condition holds

longest = minutes_log[0]
for minutes in minutes_log:
    if minutes > longest:
        longest = minutes      # maximum: replace when you find something bigger

print(study_days, longest)     # 3 45
\`\`\`

For the maximum, start with the first item rather than 0. Starting at 0 would give the wrong answer if every value were negative, such as a list of temperatures in winter.

Python has built-in shortcuts for some of these: \`sum(minutes_log)\`, \`max(minutes_log)\` and \`len(minutes_log)\`. Use them in real code. It is still worth writing the loops yourself first, because many real problems, such as "total only the weekend sessions", have no ready-made function.

## Building strings in a loop

An accumulator can be a string too:

\`\`\`python
bar = ""
for _ in range(4):
    bar += "#"
print(bar)    # ####
\`\`\`

By convention, \`_\` is the name for a loop variable you don't actually use. For this particular job, \`"#" * 4\` is shorter, but the pattern generalises to building any text piece by piece.`,
          keyTerms: [
            { term: "Iteration", definition: "One pass through the body of a loop." },
            { term: "Loop variable", definition: "The name in a for loop that refers to the current item on each iteration." },
            { term: "Accumulator", definition: "A variable initialised before a loop and updated on every iteration, such as a running total." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Analyse a week of study",
            prompt: `\`minutes_log\` holds the minutes you studied on each day of a week. Using \`for\` loops and the accumulator pattern, set:

- \`total\`: the total minutes for the week
- \`study_days\`: the number of days with more than 0 minutes
- \`longest\`: the longest single session

Try writing the loops yourself rather than using \`sum()\` or \`max()\`; the tests check the values either way.`,
            starter: `minutes_log = [30, 0, 45, 60, 0, 25, 90]

total = 0
study_days = 0
longest = 0
`,
            solution: `minutes_log = [30, 0, 45, 60, 0, 25, 90]

total = 0
study_days = 0
longest = minutes_log[0]

for minutes in minutes_log:
    total += minutes
    if minutes > 0:
        study_days += 1
    if minutes > longest:
        longest = minutes
`,
            tests: [
              { name: "total is 250", check: "total == 250" },
              { name: "study_days is 5", check: "study_days == 5" },
              { name: "longest is 90", check: "longest == 90" },
            ],
            hints: [
              "One loop can update all three variables.",
              "Inside the loop, total += minutes adds each day's minutes.",
              "Use if minutes > 0: to decide when to add 1 to study_days.",
            ],
          },
          check: [
            {
              type: "fill",
              prompt: "`list(range(2, 10, 3))` produces the list ____. (Write it in Python list syntax.)",
              accept: ["[2, 5, 8]", "[2,5,8]"],
              explain: "range starts at 2 and adds 3 each time: 2, 5, 8. The next value, 11, is not below the stop value 10.",
            },
            {
              type: "debug",
              language: "python",
              prompt: "This code should print 90, the sum of the list, but it prints 15. Click the line with the bug.",
              code: "minutes_log = [30, 45, 15]\ntotal = 0\nfor minutes in minutes_log:\n    total = minutes\nprint(total)",
              answerLine: 4,
              fix: "    total += minutes",
              explain: "total = minutes replaces the running total with the current item on every iteration, so only the last item survives. total += minutes adds to it instead.",
            },
          ],
          takeaways: [
            "A for loop runs its body once per item, with the loop variable set to that item.",
            "range(start, stop, step) excludes stop, just like slicing.",
            "Accumulators are initialised before the loop, updated inside it and used after it.",
            "Trace loops by hand, writing each variable's value after every iteration.",
          ],
          resources: [
            { title: "for Statements and range()", url: "https://docs.python.org/3/tutorial/controlflow.html#for-statements", note: "Official tutorial" },
          ],
        },
        {
          id: "while-loops",
          title: "while loops, break and continue",
          objectives: [
            "Write a while loop that repeats until a condition becomes false",
            "Avoid infinite loops by making progress on every iteration",
            "Stop early with break and skip items with continue",
          ],
          body: `A \`for\` loop is ideal when you know what to loop over: these five sessions, these 10 numbers. Sometimes you don't know in advance how many repetitions you'll need, only when to stop. For that, Python has the \`while\` loop.

## while repeats while a condition is true

\`\`\`python
total = 0
day = 0
while total < 100:
    day += 1
    total += 30
print(day, total)    # 4 120
\`\`\`

Before each iteration, Python checks the condition. If it is true, the body runs and the check happens again. As soon as the condition is false, the loop ends and the program continues after it. Trace it: after day 1 the total is 30, after day 2 it is 60, then 90, then 120. At that point \`total < 100\` is false, so the loop stops with \`day\` equal to 4.

Notice that a \`while\` loop can run zero times: if \`total\` started at 150, the condition would be false immediately and the body would never run.

## Every iteration must make progress

The body of a \`while\` loop must eventually make the condition false. If nothing in the body changes the variables in the condition, the loop never ends:

\`\`\`python
count = 0
while count < 3:
    print(count)
    # forgot count += 1, so this prints 0 forever
\`\`\`

This is an **infinite loop**. In a terminal you can stop one with Ctrl+C. When you write a \`while\` loop, ask yourself two questions: "What changes on each iteration?" and "Is that change moving the condition towards false?"

:::tip for or while?
If you are processing every item of a collection, or counting a known number of times, use \`for\`. It can't loop forever by accident. Use \`while\` when the stopping point depends on what happens inside the loop.
:::

## break: stop early

\`break\` exits the loop immediately, skipping the rest of the body and any remaining iterations. It is useful for searching:

\`\`\`python
sessions = [20, 35, 70, 15, 90]
first_long = None
for minutes in sessions:
    if minutes >= 60:
        first_long = minutes
        break            # found it, so stop looking
print(first_long)        # 70
\`\`\`

\`None\` is a special value that means "no value". Starting with \`None\` lets you tell afterwards whether anything was found at all.

## continue: skip to the next item

\`continue\` abandons the *current* iteration and moves to the next one. It is handy for ignoring data you don't want:

\`\`\`python
sessions = [20, 0, 35, 0, 15]
total = 0
for minutes in sessions:
    if minutes == 0:
        continue         # skip rest days
    total += minutes
print(total)             # 70
\`\`\`

A common misconception is that \`continue\` and \`break\` mean the same thing. They don't. \`break\` leaves the loop entirely, while \`continue\` only skips the rest of this one iteration. Both affect only the innermost loop they are in.

## Worked example: a sentinel value

Older data formats sometimes mark the end of real data with a special **sentinel** value, such as \`-1\`. Here the loop must stop at the sentinel and skip zeros:

\`\`\`python
log = [25, 0, 40, -1, 70, 30]   # -1 means "end of data"
total = 0
for minutes in log:
    if minutes == -1:
        break       # nothing after the sentinel counts
    if minutes == 0:
        continue    # rest day
    total += minutes
print(total)        # 65
\`\`\`

A \`for\` loop with \`break\` is right here because the data is already in a list. Use \`while\` when each value only becomes available as you go.

The order of the two checks matters. Checking for the sentinel first means the loop stops before it can add or skip anything else. The 70 and 30 that come after the sentinel are never visited.

## Choosing a safe condition

Conditions that test for one exact value are fragile. Suppose a countdown subtracts 3 each time and the loop runs \`while x != 0\`. Starting from 10, \`x\` becomes 7, 4, 1 and then -2. It jumps straight over 0, so the condition stays true forever. Writing \`while x > 0\` describes the real intent, "keep going while there is something left", and stops even when the value overshoots. Prefer range tests such as \`<\`, \`>\`, \`<=\` and \`>=\` in loop conditions whenever the value changes in steps.`,
          keyTerms: [
            { term: "while loop", definition: "A loop that repeats its body as long as its condition stays true." },
            { term: "Infinite loop", definition: "A loop whose condition never becomes false, so it never ends." },
            { term: "break / continue", definition: "break leaves the loop entirely; continue skips to the next iteration." },
            { term: "None", definition: "A special value meaning 'no value', often used as a starting point before something is found." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Build up to a study goal",
            prompt: `**Part 1 (while).** You study 20 minutes on day 1, and each day you study 10 minutes more than the day before (20, 30, 40, ...). Use a \`while\` loop to find:

- \`days\`: how many days it takes for the running total to reach at least \`goal\` minutes
- \`total\`: the running total on that day

**Part 2 (break and continue).** \`log\` uses \`-1\` to mark the end of the data. Without counting anything after the \`-1\`, and skipping days with 0 minutes, set:

- \`logged_total\`: the sum of the counted minutes
- \`logged_days\`: the number of counted (non-zero) days`,
            starter: `goal = 500
days = 0
total = 0
minutes = 20

log = [25, 0, 40, -1, 70, 30]
logged_total = 0
logged_days = 0
`,
            solution: `goal = 500
days = 0
total = 0
minutes = 20

while total < goal:
    days += 1
    total += minutes
    minutes += 10

log = [25, 0, 40, -1, 70, 30]
logged_total = 0
logged_days = 0

for entry in log:
    if entry == -1:
        break
    if entry == 0:
        continue
    logged_total += entry
    logged_days += 1
`,
            tests: [
              { name: "days is 9", check: "days == 9" },
              { name: "total is 540", check: "total == 540" },
              { name: "logged_total stops at the sentinel and is 65", check: "logged_total == 65" },
              { name: "logged_days skips zeros and is 2", check: "logged_days == 2" },
            ],
            hints: [
              "Loop while total < goal. Inside, add 1 to days, add minutes to total, then increase minutes by 10.",
              "In part 2, check for -1 first and break, then check for 0 and continue.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A learner runs this code and the program never finishes:\n\n```python\npages_left = 20\nwhile pages_left != 0:\n    pages_left -= 6\n```",
              prompt: "Why does it never stop?",
              options: [
                "pages_left goes 20, 14, 8, 2, -4 and skips 0, so the condition stays true",
                "pages_left -= 6 doesn't change pages_left; you must write pages_left = pages_left - 6",
                "while loops always need a break statement to end",
                "The condition is only checked once, before the first pass through the loop",
              ],
              answer: 0,
              feedback: [
                "Correct: the loop makes progress, but the condition tests for an exact value it never hits. pages_left > 0 would be a safer condition.",
                "pages_left -= 6 is shorthand for pages_left = pages_left - 6; both change the variable.",
                "A while loop ends when its condition becomes false; break is optional.",
                "The condition is checked before every iteration, not just the first.",
              ],
              explain: "Conditions that test for an exact value (!= 0) are fragile. A range test such as while pages_left > 0 stops even when the value jumps past the target.",
            },
          ],
          takeaways: [
            "while repeats as long as its condition is true, and may run zero times.",
            "Every iteration must move the condition towards false, or the loop never ends.",
            "break leaves the loop; continue skips to the next iteration.",
            "Prefer for when you know what to loop over; use while when the stopping point is discovered inside the loop.",
          ],
          resources: [
            { title: "break and continue Statements", url: "https://docs.python.org/3/tutorial/controlflow.html#break-and-continue-statements", note: "Official tutorial" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What does this code print?",
            code: "score = 92\nif score >= 50:\n    print(\"pass\")\nelif score >= 90:\n    print(\"excellent\")\nelse:\n    print(\"retry\")",
            language: "python",
            options: ["pass", "excellent", "pass, then excellent on the next line", "retry"],
            answer: 0,
            feedback: [
              "Correct: 92 >= 50 is true, so the first branch runs and the rest are skipped.",
              "The elif is never checked because the first condition was already true. Put >= 90 first.",
              "Only one branch of an if/elif/else chain runs.",
              "else only runs when every condition above it is false.",
            ],
            explain: "Python runs the first true branch only. Order overlapping thresholds from highest to lowest.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the loop so it prints the numbers 1 to 5, each on its own line.",
            code: "for n in range(1, ____):\n    print(n)",
            accept: ["6"],
            explain: "range excludes its stop value, so to include 5 the stop must be 6.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This code should count the sessions longer than 30 minutes (the answer is 2), but it raises an error. Click the line with the bug.",
            code: "sessions = [20, 45, 30, 60]\nlong_count = 0\nfor minutes in sessions:\n    if minutes > 30\n        long_count += 1\nprint(long_count)",
            answerLine: 4,
            fix: "    if minutes > 30:",
            explain: "An if line must end with a colon. Without it, Python reports a SyntaxError and nothing runs.",
          },
          {
            type: "scenario",
            scenario: "You need to keep asking a simulated sensor for readings until one is above 50. You don't know how many readings that will take.",
            prompt: "Which loop fits best?",
            options: [
              "A while loop whose condition checks the latest reading",
              "A for loop over range(10), because ten readings is probably enough",
              "An if/elif/else chain with one branch per reading",
              "No loop: copy the reading code as many times as needed",
            ],
            answer: 0,
            feedback: [
              "Correct: the stopping point depends on data you discover inside the loop.",
              "Guessing a fixed count either stops too early or wastes work.",
              "An if chain runs once; it can't repeat.",
              "Copying code is error-prone and still needs a fixed number of copies.",
            ],
            explain: "Use while when the number of repetitions is unknown in advance and depends on what happens during the loop.",
          },
          {
            type: "single",
            prompt: "What does this code print?",
            code: "for n in range(1, 10):\n    if n % 4 == 0:\n        break\n    if n % 2 == 0:\n        continue\n    print(n, end=\" \")",
            language: "python",
            options: ["1 3", "1 3 5 7 9", "1 2 3", "1 3 5"],
            answer: 0,
            feedback: [
              "Correct: 1 prints, 2 is skipped by continue, 3 prints, and at 4 the break ends the loop.",
              "That would happen without the break, which stops the loop when n reaches 4.",
              "2 is even, so continue skips the print for it.",
              "The loop never reaches 5: break ends it at 4.",
            ],
            explain: "continue skips only the current iteration; break ends the whole loop. end=\" \" makes print add a space instead of a new line.",
          },
          {
            type: "multi",
            prompt: "A loop that should compute a total gives the wrong answer. Which of these could cause it? Select all that apply.",
            options: [
              "The accumulator is set to 0 inside the loop",
              "The line that adds to the total is not indented, so it runs only once after the loop",
              "The loop variable has a different name from the list",
              "range() is given a stop value one too small, so the last item is skipped",
              "The total is updated with total += minutes instead of total = total + minutes",
            ],
            answers: [0,1,3],
            feedback: [
              "Yes: resetting inside the loop throws away the running total on every iteration.",
              "Yes: indentation decides what belongs to the loop body.",
              "No: the loop variable is normally named differently from the list, such as for minutes in minutes_log.",
              "Yes: an off-by-one stop value is a classic cause of a missing item.",
              "No: total += minutes is shorthand for total = total + minutes, so both give the same result.",
            ],
            explain: "Accumulator placement, indentation and off-by-one range limits are the usual suspects. Trace the loop by hand to find which one it is.",
          },
        ],
      },
    },
    {
      id: "functions-and-errors",
      title: "Functions and errors",
      summary: "Package logic into reusable functions, control what goes in and out of them, and handle errors deliberately.",
      lessons: [
        {
          id: "defining-functions",
          title: "Writing functions: def, parameters and return",
          objectives: [
            "Define a function with parameters and call it with arguments",
            "Use return to send a value back, and explain the difference from print",
            "Test a function by calling it with several inputs",
          ],
          body: `As programs grow, you'll find yourself writing the same logic in several places, and every copy is a place where a bug can hide. A **function** is a named block of code that you write once and use as often as you like. You have been calling built-in functions such as \`print\`, \`len\` and \`round\` since the first lesson. Now you'll write your own.

## Defining and calling

\`\`\`python
def minutes_to_hours(minutes):
    hours = minutes / 60
    return round(hours, 2)

print(minutes_to_hours(90))    # 1.5
print(minutes_to_hours(200))   # 3.33
\`\`\`

\`def\` starts a **definition**: the function's name, then its **parameters** in parentheses, then a colon. The indented body is *not* run when Python reads the definition; it only runs when the function is **called**. In \`minutes_to_hours(90)\`, the value \`90\` is an **argument**. It is assigned to the parameter \`minutes\` for the duration of that call. So parameters are the names in the definition, and arguments are the values in the call.

A function can take several parameters, separated by commas, and the arguments are matched to them in order:

\`\`\`python
def pace(pages, minutes):
    return pages / minutes

print(pace(30, 60))   # 0.5 pages per minute
\`\`\`

## return sends a value back

\`return\` does two things: it ends the function immediately, and it hands a value back to the place where the function was called. That value can then be stored, printed, compared or passed to another function:

\`\`\`python
weekly = minutes_to_hours(437)
if weekly > 7:
    print("Over seven hours this week")
\`\`\`

A function that finishes without reaching a \`return\` statement returns the special value \`None\`.

## The print versus return misconception

The most common beginner mistake with functions is to \`print\` a result instead of returning it. On screen the two look identical, but they are completely different:

\`\`\`python
def double_print(n):
    print(n * 2)       # shows the value, then gives back None

def double_return(n):
    return n * 2       # gives the value back to the caller

a = double_print(3)    # displays 6
b = double_return(3)   # displays nothing
print(a, b)            # None 6
\`\`\`

\`print\` sends text to the screen for a human to read, and then the value is gone. \`return\` gives the value to your *program*, which can keep working with it. Calculations such as \`a + 1\` fail with a \`TypeError\` when \`a\` is \`None\`. The rule of thumb: functions that compute something should **return** it, and only the top level of your program, or a function whose whole job is displaying output, should print.

## Several return statements

A function can contain more than one \`return\`, but each call stops at the first one it reaches. This is a neat way to write a decision:

\`\`\`python
def label_session(minutes):
    if minutes >= 90:
        return "deep"
    if minutes >= 30:
        return "solid"
    return "short"
\`\`\`

Because \`return\` ends the function, the second \`if\` doesn't need to be an \`elif\`: it is only reached when the first condition was false.

## Testing a function

Functions are easy to test because they take inputs and return outputs. Call one with typical values, boundary values and unusual values, and compare the result with what you expect:

\`\`\`python
print(label_session(90) == "deep")    # True, boundary
print(label_session(89) == "solid")   # True, just below it
print(label_session(0) == "short")    # True, smallest value
\`\`\`

The exercises in this course grade your code in exactly this way, so writing your own checks like these is good preparation.

:::tip Name functions after what they return
A good function name describes its result or its action: \`minutes_to_hours\`, \`label_session\`, \`count_words\`. If you struggle to name a function, it may be doing more than one job, so consider splitting it.
:::`,
          keyTerms: [
            { term: "Parameter", definition: "A name in a function definition that receives a value when the function is called." },
            { term: "Argument", definition: "A value passed to a function when it is called." },
            { term: "return", definition: "Ends a function and sends a value back to the caller. Without it, a function returns None." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Write two small functions",
            prompt: `Write two functions that **return** their results (don't print inside them):

1. \`format_duration(minutes)\` returns a string such as \`"2h 05m"\`: whole hours, then the remaining minutes padded to two digits. In an f-string, \`{m:02d}\` pads a whole number with a leading zero to two digits.
2. \`weekly_status(total_minutes, goal)\` returns \`"goal met"\` if the total is at least the goal, \`"almost"\` if it is at least 80% of the goal, and \`"keep going"\` otherwise.`,
            starter: `def format_duration(minutes):
    print(minutes)


def weekly_status(total_minutes, goal):
    pass
`,
            solution: `def format_duration(minutes):
    hours = minutes // 60
    remaining = minutes % 60
    return f"{hours}h {remaining:02d}m"


def weekly_status(total_minutes, goal):
    if total_minutes >= goal:
        return "goal met"
    if total_minutes >= goal * 0.8:
        return "almost"
    return "keep going"
`,
            tests: [
              { name: "format_duration(125) returns '2h 05m'", check: "format_duration(125) == '2h 05m'" },
              { name: "format_duration(45) returns '0h 45m'", check: "format_duration(45) == '0h 45m'" },
              { name: "format_duration(600) returns '10h 00m'", check: "format_duration(600) == '10h 00m'" },
              { name: "weekly_status: exactly the goal counts as met", check: "weekly_status(300, 300) == 'goal met'" },
              { name: "weekly_status: 80% of the goal is almost", check: "weekly_status(240, 300) == 'almost'" },
              { name: "weekly_status: below 80% keeps going", check: "weekly_status(239, 300) == 'keep going'" },
            ],
            hints: [
              "Reuse // and % from Module 1 to split minutes into hours and remaining minutes.",
              "The starter prints instead of returning, so the tests receive None. Replace print with return.",
              "In weekly_status, check the highest threshold first.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What does this program print on its last line?",
              code: "def show(n):\n    print(n * 2)\n\nx = show(3)\nprint(x)",
              language: "python",
              options: ["None", "6", "3", "An error"],
              answer: 0,
              feedback: [
                "Correct: show displays 6, but it has no return statement, so it returns None, and x is None.",
                "6 is displayed by the print inside show, on the first line. x itself is None.",
                "3 is the argument; nothing returns it.",
                "Calling a function with no return statement is not an error; it simply returns None.",
              ],
              explain: "print displays a value; it doesn't give it back to the caller. A function without return gives back None.",
            },
            {
              type: "debug",
              language: "python",
              prompt: "`total = add_minutes(30, 45)` should set total to 75, but total is None. Click the line with the bug.",
              code: "def add_minutes(a, b):\n    result = a + b\n    print(result)\n\ntotal = add_minutes(30, 45)",
              answerLine: 3,
              fix: "    return result",
              explain: "The function displays the result but never returns it, so the call evaluates to None.",
            },
          ],
          takeaways: [
            "A function's body runs only when it is called; arguments are assigned to its parameters.",
            "return ends the function and hands a value back; without it the function returns None.",
            "Compute with return and display with print. Returning makes functions reusable and testable.",
          ],
          resources: [
            { title: "Defining Functions", url: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions", note: "Official tutorial" },
          ],
        },
        {
          id: "parameters-and-scope",
          title: "Defaults, keyword arguments, scope and docstrings",
          objectives: [
            "Give parameters default values and call functions with keyword arguments",
            "Explain local scope and why assigning inside a function doesn't change outside variables",
            "Document a function with a docstring",
          ],
          body: `Functions become far more useful once you can give them sensible defaults and know exactly which variables they can see and change. This lesson covers both, plus how to document a function for the next person who reads it, who is often you, three months from now.

## Default values

A parameter can have a **default value**, used when the caller doesn't supply an argument:

\`\`\`python
def reading_time(pages, pages_per_hour=20):
    return pages / pages_per_hour

print(reading_time(50))       # 2.5, uses the default of 20
print(reading_time(50, 25))   # 2.0, overrides it
\`\`\`

Parameters with defaults must come *after* those without. \`def f(a=1, b):\` is a \`SyntaxError\`, because Python couldn't tell which argument goes where.

## Keyword arguments

You can also pass arguments **by name**:

\`\`\`python
print(reading_time(pages=50, pages_per_hour=25))
print(reading_time(50, pages_per_hour=25))
\`\`\`

Keyword arguments make calls self-explanatory. \`reading_time(50, 25)\` makes the reader guess which number is which, but the keyword version says it outright. You have already used one: \`print(n, end=" ")\` passes the keyword argument \`end\`.

## Scope: what a function can see

Variables created inside a function, including its parameters, are **local**: they exist only while that call runs, and code outside the function can't see them. Each call gets a fresh set of local variables.

Here is the misconception this corrects. Many beginners expect a function to change a variable outside it just because the names match:

\`\`\`python
count = 10

def bump(count):
    count = count + 1
    return count

result = bump(count)
print(count, result)    # 10 11
\`\`\`

Inside \`bump\`, \`count\` is the parameter, a local name that only *starts* with the value 10. Assigning \`count + 1\` to it rebinds the local name, and the outer \`count\` is untouched. If you want the new value outside, return it and assign it: \`count = bump(count)\`.

A function *can* read a variable defined outside it, at the top level of the file, which is called a **global** variable. But if a function assigns to a name anywhere in its body, Python treats that name as local throughout the function. Reading it before the assignment then raises an \`UnboundLocalError\`. Python has a \`global\` keyword to work around this, but it makes code hard to follow and test. The clean habit is: **pass data in through parameters and get results out through return.**

## Docstrings

A **docstring** is a string written as the first statement of a function. It describes what the function does, what it expects and what it returns:

\`\`\`python
def reading_time(pages, pages_per_hour=20):
    """Return the hours needed to read a number of pages.

    pages_per_hour defaults to 20.
    """
    return pages / pages_per_hour
\`\`\`

Triple quotes let the docstring span several lines. Tools pick docstrings up automatically: \`help(reading_time)\` displays it, and code editors show it when you hover over a call. Write docstrings in terms of *behaviour*, not implementation details.

:::warning A trap with mutable defaults
Default values are created **once**, when the function is defined, not each time it is called. This matters when the default is a list:

\`\`\`python
def add_item(item, items=[]):
    items.append(item)
    return items

add_item("a")
print(add_item("b"))   # ['a', 'b'], the same list was reused!
\`\`\`

Use \`None\` as the default, and create a new list inside the function: \`if items is None: items = []\`. Numbers and strings can't be changed in place, so they are always safe defaults.
:::

## Putting it together

A well-behaved function has a clear name, takes everything it needs as parameters (with defaults where a common value exists), returns its result, and has a docstring. Functions like this are easy to test in isolation, because their output depends only on their input.`,
          keyTerms: [
            { term: "Default value", definition: "A value a parameter takes when the caller doesn't supply an argument for it." },
            { term: "Keyword argument", definition: "An argument passed by parameter name, such as end=\" \"." },
            { term: "Local scope", definition: "The set of names created inside a function call; they disappear when the call ends." },
            { term: "Docstring", definition: "A string literal as the first statement of a function, describing what it does." },
          ],
          exercise: {
            type: "predict",
            title: "Predict the output: scope",
            language: "python",
            code: `total = 100

def add_bonus(total, bonus=5):
    total = total + bonus
    return total

result = add_bonus(total, bonus=20)
print(total, result)`,
            prompt: "What does this program print? Type the output exactly.",
            accept: ["100 120"],
            explain: "Inside add_bonus, total is a local parameter that starts at 100. Rebinding it to 120 doesn't affect the global total, which stays 100. The keyword argument bonus=20 overrides the default of 5, and the function returns 120.",
          },
          check: [
            {
              type: "single",
              prompt: "Given `def greet(name, greeting=\"Hello\"):`, which call raises an error?",
              options: ["greet(greeting=\"Hi\")", "greet(\"Ada\")", "greet(\"Ada\", \"Hi\")", "greet(name=\"Ada\", greeting=\"Hi\")"],
              answer: 0,
              feedback: [
                "Correct: name has no default, so leaving it out raises a TypeError about a missing argument.",
                "Valid: greeting falls back to its default \"Hello\".",
                "Valid: the arguments are matched to the parameters in order.",
                "Valid: both arguments are passed by name.",
              ],
              explain: "Parameters without defaults are required. Only parameters with defaults may be left out of a call.",
            },
            {
              type: "scenario",
              scenario: "A teammate writes:\n\n```python\nscore = 0\n\ndef add_point(score):\n    score = score + 1\n\nadd_point(score)\nprint(score)\n```\n\nThey expected 1, but it prints 0.",
              prompt: "What is the best fix?",
              options: [
                "Make add_point return score + 1, and write score = add_point(score)",
                "Rename the parameter so it doesn't match the global name",
                "Call add_point(score) twice",
                "Print score inside the function",
              ],
              answer: 0,
              feedback: [
                "Correct: data comes back out through return, and the caller decides where to store it.",
                "Renaming changes nothing: assigning to any local name never affects the global score.",
                "Each call changes only its own local copy, so the global score stays 0.",
                "That would show 1 on screen but leave the global score at 0.",
              ],
              explain: "Assignments inside a function create or rebind local names. Return the new value and assign it at the call site.",
            },
          ],
          takeaways: [
            "Defaults make parameters optional; parameters with defaults go after those without.",
            "Keyword arguments make calls readable: reading_time(50, pages_per_hour=25).",
            "Assigning inside a function changes only local names; return values to get them out.",
            "Write a docstring for every function, and avoid list defaults.",
          ],
          resources: [
            { title: "More on Defining Functions", url: "https://docs.python.org/3/tutorial/controlflow.html#more-on-defining-functions", note: "Defaults, keyword arguments and docstrings" },
          ],
        },
        {
          id: "errors-and-exceptions",
          title: "Handling errors with try, except and raise",
          objectives: [
            "Read a traceback that passes through several function calls",
            "Catch specific exceptions with try/except and recover sensibly",
            "Raise ValueError with a clear message when a function gets bad input",
          ],
          body: `Errors you meet while a program runs are called **exceptions**. So far, every exception has stopped your program. That is the right behaviour for bugs, but some failures are *expected*: a user types "abc" where a number belongs, or a line in a file is damaged. This lesson shows how to read exceptions that happen inside functions, how to recover from expected ones, and how to signal problems from your own code.

## Tracebacks through functions

When an error happens inside a function, the traceback lists every call that led there:

\`\`\`python
def average(total, days):
    return total / days

def report(log):
    mean = average(sum(log), len(log))
    return f"Average: {mean:.1f} minutes"

print(report([]))
\`\`\`

\`\`\`
Traceback (most recent call last):
  File "study.py", line 8, in <module>
    print(report([]))
  File "study.py", line 5, in report
    mean = average(sum(log), len(log))
  File "study.py", line 2, in average
    return total / days
ZeroDivisionError: division by zero
\`\`\`

"Most recent call last" tells you how to read it. The **bottom** entry is where the error actually happened (line 2, inside \`average\`). Each entry above it is the call that led there: \`report\` called \`average\`, and the top level called \`report\`. The *cause* is often higher up than the crash. Here the real problem is that \`report\` was given an empty list, so \`len(log)\` was 0.

## try and except

A \`try\` block lets you attempt something that might fail and handle the failure in an \`except\` block:

\`\`\`python
text = "4five"
try:
    minutes = int(text)
except ValueError:
    print(f"Could not read {text!r} as a number")
    minutes = 0
print(minutes)   # 0
\`\`\`

If the code in \`try\` succeeds, the \`except\` block is skipped. If it raises a \`ValueError\`, Python jumps straight to the matching \`except\` block, and the program carries on afterwards instead of crashing. (\`!r\` in the f-string shows the value with its quotes, which makes stray spaces visible.) You can capture the exception object with \`except ValueError as error:\` and print \`error\` to see its message.

Two optional extras exist: an \`else\` block runs only if no exception occurred, and a \`finally\` block always runs, which is useful for clean-up work.

:::warning Don't catch everything
A bare \`except:\` or \`except Exception:\` seems "safe", but it hides bugs. If you misspell a variable inside the \`try\` block, the resulting \`NameError\` would be silently swallowed, and your program would carry on with wrong data. Catch **only the specific exceptions you expect and know how to handle**, and keep the \`try\` block small, ideally the one line that might fail.
:::

## Raising your own exceptions

Your functions can signal problems too. \`raise\` creates an exception and stops the function immediately:

\`\`\`python
def parse_minutes(text):
    """Convert text such as " 45 " to a non-negative int."""
    minutes = int(text)           # already raises ValueError for "abc"
    if minutes < 0:
        raise ValueError(f"minutes cannot be negative: {minutes}")
    return minutes
\`\`\`

Why raise instead of returning something like \`-1\` or \`None\`? A special return value is easy to forget to check, so the bad value quietly flows into later calculations. An exception can't be ignored by accident: either someone handles it deliberately, or the program stops with a clear message pointing at the problem. \`ValueError\` is the standard choice when an argument has the right type but an unacceptable value.

## Handling it at the right level

The function that *detects* a problem often isn't the right place to decide what to do about it. \`parse_minutes\` can't know whether its caller wants to skip bad entries, use zero, or stop entirely. So it raises, and the caller handles:

\`\`\`python
entries = ["30", "-5", "abc", " 45 "]
total = 0
for entry in entries:
    try:
        total += parse_minutes(entry)
    except ValueError as error:
        print("Skipping:", error)
print(total)    # 75
\`\`\`

This split between *detecting* problems (raise) and *deciding* what to do (except) is one of the most useful ideas in this course.`,
          keyTerms: [
            { term: "Exception", definition: "An error raised while the program runs. If nothing handles it, the program stops with a traceback." },
            { term: "try / except", definition: "Runs code in try; if a listed exception is raised, runs the matching except block instead of crashing." },
            { term: "raise", definition: "Creates an exception on purpose, for example raise ValueError(\"message\")." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Validate and total study entries",
            prompt: `Study times arrive as text, and some entries are bad.

1. \`parse_minutes(text)\` converts \`text\` to an \`int\` (surrounding spaces are fine, because \`int()\` ignores them). If the number is negative, **raise** a \`ValueError\`. Text such as \`"abc"\` already makes \`int()\` raise \`ValueError\`, so you don't need to check for it yourself.
2. \`total_valid(entries)\` returns the sum of all entries that parse successfully. Use \`try\`/\`except ValueError\` to skip the bad ones.

The helper at the top is used by the tests to check that your function raises. Leave it as it is.`,
            starter: `# Test helper: returns True if func(arg) raises ValueError. Do not change.
def raises_value_error(func, arg):
    try:
        func(arg)
    except ValueError:
        return True
    return False


def parse_minutes(text):
    return int(text)


def total_valid(entries):
    total = 0
    for entry in entries:
        total += parse_minutes(entry)
    return total
`,
            solution: `# Test helper: returns True if func(arg) raises ValueError. Do not change.
def raises_value_error(func, arg):
    try:
        func(arg)
    except ValueError:
        return True
    return False


def parse_minutes(text):
    minutes = int(text)
    if minutes < 0:
        raise ValueError(f"minutes cannot be negative: {minutes}")
    return minutes


def total_valid(entries):
    total = 0
    for entry in entries:
        try:
            total += parse_minutes(entry)
        except ValueError:
            continue
    return total
`,
            tests: [
              { name: "parse_minutes(' 45 ') returns 45", check: "parse_minutes(' 45 ') == 45" },
              { name: "parse_minutes('-5') raises ValueError", check: "raises_value_error(parse_minutes, '-5')" },
              { name: "parse_minutes('abc') raises ValueError", check: "raises_value_error(parse_minutes, 'abc')" },
              { name: "total_valid skips bad entries", check: "total_valid(['30', '-5', 'abc', ' 45 ']) == 75" },
              { name: "total_valid of an empty list is 0", check: "total_valid([]) == 0" },
            ],
            hints: [
              "After converting, check if minutes < 0: and raise ValueError(\"...\").",
              "In total_valid, put only the risky call inside try, and use continue (or pass) in the except block.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A function wraps its whole body in `try:` ... `except Exception: return 0`. During testing it always returns 0, even for valid input.",
              prompt: "What is the most likely explanation?",
              options: [
                "A bug in the try block raises an exception that is silently caught",
                "except Exception only catches errors raised in other files or modules",
                "Functions with try blocks always return 0",
                "Valid input can't raise exceptions, so the except block can't be the cause",
              ],
              answer: 0,
              feedback: [
                "Correct: catching every exception hides real bugs, such as a NameError from a misspelled name, behind a plausible-looking default.",
                "except Exception catches almost every exception, wherever it was raised.",
                "try has no effect on the return value unless an exception is caught.",
                "Valid input can still trigger a bug in your own code, and that bug raises an exception which is then caught.",
              ],
              explain: "Catch specific exceptions you expect, around the smallest piece of code that can raise them. Broad catches turn bugs into silent wrong answers.",
            },
            {
              type: "single",
              prompt: "In a traceback that passes through several functions, which entry shows the line where the error actually occurred?",
              options: [
                "The last entry, just above the error message",
                "The first entry, just below 'Traceback (most recent call last)'",
                "The entry for the longest function",
                "Tracebacks don't show where errors occur, only their type",
              ],
              answer: 0,
              feedback: [
                "Correct: the most recent call is listed last, and that is where the exception was raised.",
                "The first entry is the outermost call, usually at the top level of your program.",
                "Function length has nothing to do with the order of a traceback.",
                "Every entry shows a file, a line number and the code on that line.",
              ],
              explain: "\"Most recent call last\": the bottom entry is where the error happened, and the entries above show how the program got there.",
            },
          ],
          takeaways: [
            "In a traceback, the bottom entry is where the error happened; the entries above show who called it.",
            "Use try/except for expected failures, and catch specific exception types in small try blocks.",
            "raise ValueError(\"clear message\") when a function receives a value it can't accept.",
            "Detect problems where they occur; decide how to handle them where you have enough context.",
          ],
          resources: [
            { title: "Errors and Exceptions", url: "https://docs.python.org/3/tutorial/errors.html", note: "Official tutorial on try, except, else, finally and raise" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "A function that finishes without executing a return statement returns ____.",
            accept: ["None"],
            explain: "Every call produces a value. When no return is reached, that value is None.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the function so that `half(10)` evaluates to 5.0 and can be used in further calculations.",
            code: "def half(n):\n    ____ n / 2",
            accept: ["return"],
            explain: "return hands the value back to the caller. print would only display it, and the call would evaluate to None.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This function should reject negative prices by raising an error, but `check_price(-3)` returns -3 without complaint. Click the line with the bug.",
            code: "def check_price(price):\n    if price < 0:\n        ValueError(\"price cannot be negative\")\n    return price",
            answerLine: 3,
            fix: "        raise ValueError(\"price cannot be negative\")",
            explain: "Line 3 creates an exception object but never raises it, so nothing happens. The raise keyword is what actually signals the error.",
          },
          {
            type: "single",
            prompt: "What does this program print?",
            code: "def total_time(sessions, minutes_each=30):\n    return sessions * minutes_each\n\nprint(total_time(3, minutes_each=20) + total_time(2))",
            language: "python",
            options: ["120", "150", "100", "An error, because total_time(2) is missing an argument"],
            answer: 0,
            feedback: [
              "Correct: the first call uses 20 (3 * 20 = 60) and the second uses the default 30 (2 * 30 = 60).",
              "That treats both calls as using the default of 30, but the first call overrides it with minutes_each=20.",
              "That assumes the overridden value 20 sticks for the second call. Each call starts from the default again.",
              "minutes_each has a default, so it may be left out.",
            ],
            explain: "A keyword argument overrides the default for that call only. The next call without it uses the default again.",
          },
          {
            type: "multi",
            prompt: "Which of these are good practices when handling exceptions? Select all that apply.",
            options: [
              "Catch the specific exception type you expect, such as ValueError",
              "Keep the try block as small as possible",
              "Wrap the whole program in a bare except: so it never crashes",
              "Raise ValueError with a message that says what was wrong",
              "Catch Exception around the whole function so users never see a traceback",
            ],
            answers: [0,1,3],
            feedback: [
              "Yes: specific handlers don't hide unrelated bugs.",
              "Yes: a small try block makes it clear which line you expect to fail.",
              "No: this hides every bug and makes failures silent and hard to trace.",
              "Yes: a clear message tells the reader exactly what to fix.",
              "No: a broad catch around a whole function turns real bugs, such as a misspelled name, into silent wrong answers. Catch what you expect, close to where it happens.",
            ],
            explain: "Handle what you expect, as narrowly as you can, and make your own errors explicit and descriptive.",
          },
          {
            type: "order",
            prompt: "Python runs this code with `text = \"x\"`. Put the events in the order they happen.",
            code: "try:\n    n = int(text)\n    print(\"parsed\")\nexcept ValueError:\n    print(\"bad input\")\nprint(\"done\")",
            language: "python",
            items: [
              "int(text) raises ValueError",
              "The rest of the try block is skipped",
              "The except ValueError block prints \"bad input\"",
              "The program continues and prints \"done\"",
            ],
            explain: "When a line in try raises, Python abandons the rest of the try block, jumps to the matching except block, and then continues after the whole try statement. \"parsed\" is never printed.",
          },
        ],
      },
    },
    {
      id: "collections",
      title: "Collections: lists, tuples, dictionaries and sets",
      summary: "Store many values at once, look things up by key, remove duplicates, and choose the right structure for the job.",
      lessons: [
        {
          id: "lists-and-tuples",
          title: "Lists and tuples",
          objectives: [
            "Create, index, slice and modify lists with common methods",
            "Explain mutability and aliasing, and copy a list when you need to",
            "Use tuples for fixed records and unpack them into variables",
          ],
          body: `A **list** holds an ordered sequence of values in square brackets. You've already looped over lists; now you'll learn to build and change them.

\`\`\`python
sessions = [30, 45, 15]
print(sessions[0])      # 30, indexing works as it does with strings
print(sessions[-1])     # 15
print(sessions[:2])     # [30, 45], slicing too
print(len(sessions))    # 3
print(45 in sessions)   # True
\`\`\`

A list can hold any type of value, even a mix, but lists are easiest to work with when every item is the same kind of thing, such as all session lengths.

## Lists are mutable

Unlike strings, lists are **mutable**: you can change them in place.

\`\`\`python
sessions = [30, 45, 15]
sessions[1] = 50           # replace an item: [30, 50, 15]
sessions.append(60)        # add to the end: [30, 50, 15, 60]
sessions.insert(0, 10)     # insert at index 0: [10, 30, 50, 15, 60]
last = sessions.pop()      # remove and return the last item: 60
sessions.remove(50)        # remove the first 50: [10, 30, 15]
\`\`\`

The list methods \`append\`, \`insert\`, \`remove\` and \`sort\` change the list *and return \`None\`*. That is the opposite of string methods, which leave the original alone and return a new string. Mixing the two up causes a classic bug:

\`\`\`python
scores = [70, 95, 82]
scores = scores.sort()    # sorts the list, then sets scores to None!
\`\`\`

Choose one of two tools. \`scores.sort()\` on its own line sorts the list in place. \`sorted(scores)\` returns a **new** sorted list and leaves the original unchanged. Both accept \`reverse=True\` for descending order.

## Building a new list in a loop

The accumulator pattern from Module 2 works for lists too. Start with an empty list before the loop and \`append\` to it inside:

\`\`\`python
sessions = [30, 0, 45, 0, 15]
active = []
for minutes in sessions:
    if minutes > 0:
        active.append(minutes)
print(active)    # [30, 45, 15]
\`\`\`

This **filtering** pattern builds a new list and leaves the original untouched, which is usually what you want. Deleting items from a list *while looping over that same list* is a classic source of skipped items, because the positions shift underneath the loop. Building a new list avoids the problem entirely.

## Aliasing: two names, one list

Assignment never copies a list. It makes a second name refer to the *same* list object:

\`\`\`python
plan = ["read", "code"]
backup = plan            # not a copy: both names refer to one list
backup.append("rest")
print(plan)              # ['read', 'code', 'rest']
\`\`\`

This is called **aliasing**, and it surprises almost everyone the first time. Strings never show this behaviour because they can't be changed in place, so aliasing only matters for mutable values. When you need an independent list, make a copy explicitly with \`plan.copy()\` or \`list(plan)\`.

Aliasing also applies to function arguments. If you pass a list to a function and the function calls \`.append\` or \`.sort\` on it, the caller's list changes too. A well-behaved function either documents that it modifies its argument, or works on a copy, for example by using \`sorted()\`.

## Tuples: fixed records

A **tuple** is like a list that can't be changed. You write it with parentheses:

\`\`\`python
session = ("math", 45)
print(session[0])    # math
session[1] = 50      # TypeError: 'tuple' object does not support item assignment
\`\`\`

Use a tuple for a small, fixed group of related values that belong together, like one row of a table: a subject and its minutes, or a pair of coordinates. Use a list for a collection that grows, shrinks or gets sorted.

## Unpacking

You can assign a tuple's items to several names at once. This is called **unpacking**:

\`\`\`python
subject, minutes = ("math", 45)
print(subject, minutes)    # math 45
\`\`\`

Unpacking is everywhere in Python. It lets a function return several values, which are really one tuple:

\`\`\`python
def split_duration(total):
    return total // 60, total % 60   # a tuple of two values

hours, minutes = split_duration(125)
print(hours, minutes)    # 2 5
\`\`\`

It also works directly in loops over lists of tuples:

\`\`\`python
log = [("math", 45), ("art", 30)]
for subject, minutes in log:
    print(f"{subject}: {minutes} min")
\`\`\`

The number of names on the left must match the number of items, otherwise Python raises a \`ValueError\` saying there are too many or not enough values to unpack.`,
          keyTerms: [
            { term: "Mutable", definition: "Can be changed in place. Lists are mutable; strings and tuples are not." },
            { term: "Aliasing", definition: "Two names referring to the same object, so a change made through one name is visible through the other." },
            { term: "Unpacking", definition: "Assigning the items of a tuple or list to several names at once: a, b = pair." },
          ],
          exercise: {
            type: "predict",
            title: "Predict the output: aliasing and sort",
            language: "python",
            code: `plan = ["read", "code"]
backup = plan
backup.append("rest")
ordered = plan.sort()
print(len(plan), ordered, plan[0])`,
            prompt: "What does this program print? Type the output exactly as Python would show it.",
            accept: ["3 None code"],
            explain: "backup is another name for the same list, so appending through it gives plan three items. plan.sort() sorts in place to ['code', 'read', 'rest'] and returns None, so ordered is None and plan[0] is 'code'.",
          },
          check: [
            {
              type: "single",
              prompt: "You need the five highest scores from `scores`, but other code still needs `scores` in its original order. Which line is correct?",
              options: [
                "top = sorted(scores, reverse=True)[:5]",
                "top = scores.sort(reverse=True)[:5]",
                "scores.sort(reverse=True); top = scores[:5]",
                "top = scores; top.sort(reverse=True)",
              ],
              answer: 0,
              feedback: [
                "Correct: sorted returns a new list, so scores keeps its order.",
                "sort() returns None, so slicing its result raises a TypeError.",
                "This gives the right top five but reorders scores, which other code depends on.",
                "top is an alias for scores, so sorting top also sorts scores.",
              ],
              explain: "sorted() makes a new list; .sort() changes the existing one. Plain assignment never copies.",
            },
            {
              type: "fill",
              prompt: "After `hours, minutes = (3, 20)`, the value of minutes is ____.",
              accept: ["20"],
              explain: "Unpacking assigns items by position: hours gets 3 and minutes gets 20.",
            },
          ],
          takeaways: [
            "Lists are ordered and mutable; append, insert, remove and sort change them in place and return None.",
            "sorted() returns a new list; .sort() changes the original.",
            "Assignment creates an alias, not a copy. Use .copy() or list() when you need independence.",
            "Tuples are immutable records; unpack them with a, b = pair.",
          ],
          resources: [
            { title: "More on Lists", url: "https://docs.python.org/3/tutorial/datastructures.html#more-on-lists", note: "Official tutorial: list methods" },
            { title: "Tuples and Sequences", url: "https://docs.python.org/3/tutorial/datastructures.html#tuples-and-sequences", note: "Official tutorial: tuples and unpacking" },
          ],
        },
        {
          id: "dictionaries",
          title: "Dictionaries: looking things up by key",
          objectives: [
            "Create dictionaries, read values by key and add or update entries",
            "Use get() and in to handle missing keys without a KeyError",
            "Iterate over a dictionary with items() and build totals and counts",
          ],
          body: `Lists find items by *position*. But often you want to find something by *name*: the minutes for "math", the price of "coffee", the phone number for "Sam". A **dictionary** (type \`dict\`) stores **key-value pairs** and looks values up by key.

\`\`\`python
minutes = {"math": 120, "art": 45}
print(minutes["math"])     # 120
minutes["python"] = 90     # add a new pair
minutes["art"] = 60        # update an existing one
print(len(minutes))        # 3
\`\`\`

Keys are usually strings or numbers. Each key appears at most once, so assigning to an existing key replaces its value. Values can be anything, including lists or other dictionaries. Since Python 3.7, dictionaries remember the order in which keys were inserted.

## Missing keys

Asking for a key that isn't there raises a \`KeyError\`:

\`\`\`python
minutes["music"]   # KeyError: 'music'
\`\`\`

There are two safe alternatives. First, check with \`in\`, which tests the *keys*, not the values:

\`\`\`python
print("math" in minutes)   # True
print(120 in minutes)      # False, 120 is a value, not a key
\`\`\`

Second, use \`get\`, which returns a default instead of raising: \`minutes.get("music")\` gives \`None\`, and \`minutes.get("music", 0)\` gives \`0\`.

## Looping over a dictionary

Looping over a dictionary directly gives you its keys. Most of the time you want keys *and* values together, which \`items()\` provides as tuples you can unpack:

\`\`\`python
for subject, total in minutes.items():
    print(f"{subject:<8}{total:>5}")
\`\`\`

There are also \`minutes.keys()\` and \`minutes.values()\`, so the total of all values is simply \`sum(minutes.values())\`.

## The counting pattern

Dictionaries make counting easy. Here is the pattern you'll use more than any other:

\`\`\`python
words = "to be or not to be".split()
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1
print(counts)   # {'to': 2, 'be': 2, 'or': 1, 'not': 1}
\`\`\`

Read the key line from right to left: look up the current count (0 if this word is new), add 1, and store the result. The tempting shortcut \`counts[word] += 1\` raises a \`KeyError\` the first time a word appears, because there is no existing count to add to.

## The grouping pattern

A close cousin of counting is totalling values per key. Given a list of \`(subject, minutes)\` tuples:

\`\`\`python
log = [("math", 30), ("art", 20), ("math", 45)]
totals = {}
for subject, mins in log:
    totals[subject] = totals.get(subject, 0) + mins
print(totals)   # {'math': 75, 'art': 20}
\`\`\`

To find the key with the largest value, loop through \`items()\` with the "keep the best so far" pattern from the loops lesson. Alternatively, write \`max(totals, key=totals.get)\`: the \`key\` argument tells \`max\` to compare the keys by their values.

## Removing entries

\`del totals["art"]\` removes a key and its value, and raises a \`KeyError\` if the key is missing. \`totals.pop("art", None)\` removes it if present and returns its value, or \`None\` otherwise. One rule to remember: don't add or remove keys while you are looping over the same dictionary. Python stops the loop with \`RuntimeError: dictionary changed size during iteration\`. If you need to remove several entries, first collect the keys to delete in a list, then delete them in a second loop, or build a new dictionary containing only the entries you want to keep.

## What can be a key?

Keys must be values that can't change: strings, numbers and tuples of such values are fine. A list can't be a key, and trying to use one raises a \`TypeError\` saying the list is *unhashable*. The reason is that a dictionary files each pair under a fingerprint (a **hash**) of its key. If the key could change after being filed, the dictionary would never find it again.

:::tip Choosing keys
Normalise keys before you use them, for example with \`.strip().lower()\`. Otherwise \`"Math"\`, \`"math"\` and \`"math "\` become three separate entries.
:::`,
          keyTerms: [
            { term: "Dictionary", definition: "A collection of key-value pairs for looking values up by key." },
            { term: "KeyError", definition: "The error raised when you read a dictionary key that doesn't exist." },
            { term: "get()", definition: "A dictionary method that returns the value for a key, or a default if the key is missing." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Total minutes by subject",
            prompt: `Study sessions are recorded as \`(subject, minutes)\` tuples. Write two functions:

1. \`minutes_by_subject(sessions)\` returns a dictionary mapping each subject to its total minutes. Normalise subject names with \`.strip().lower()\` so that \`"Math"\` and \`" math"\` count as the same subject.
2. \`busiest_subject(totals)\` takes a dictionary like the one above and returns the subject with the most minutes. If two subjects tie, return the one that comes first in the dictionary. Return \`None\` if the dictionary is empty.`,
            starter: `def minutes_by_subject(sessions):
    totals = {}
    for subject, minutes in sessions:
        totals[subject] += minutes
    return totals


def busiest_subject(totals):
    return None
`,
            solution: `def minutes_by_subject(sessions):
    totals = {}
    for subject, minutes in sessions:
        key = subject.strip().lower()
        totals[key] = totals.get(key, 0) + minutes
    return totals


def busiest_subject(totals):
    best = None
    for subject, minutes in totals.items():
        if best is None or minutes > totals[best]:
            best = subject
    return best
`,
            tests: [
              { name: "totals per subject", check: "minutes_by_subject([('math', 30), ('art', 20), ('math', 45)]) == {'math': 75, 'art': 20}" },
              { name: "subject names are normalised", check: "minutes_by_subject([('Math', 30), (' math', 15)]) == {'math': 45}" },
              { name: "an empty log gives an empty dict", check: "minutes_by_subject([]) == {}" },
              { name: "busiest_subject finds the largest total", check: "busiest_subject({'math': 75, 'art': 20, 'python': 90}) == 'python'" },
              { name: "ties go to the first subject", check: "busiest_subject({'art': 50, 'math': 50}) == 'art'" },
              { name: "an empty dict gives None", check: "busiest_subject({}) is None" },
            ],
            hints: [
              "totals[key] += minutes fails for a new key. Use totals.get(key, 0) + minutes instead.",
              "In busiest_subject, start with best = None and replace it when you find a strictly larger total.",
              "Using > rather than >= keeps the first subject when there is a tie.",
            ],
          },
          check: [
            {
              type: "debug",
              language: "python",
              prompt: "This code raises `KeyError: 'red'` on the first loop iteration. Click the line with the bug.",
              code: "colours = [\"red\", \"blue\", \"red\"]\ncounts = {}\nfor colour in colours:\n    counts[colour] += 1\nprint(counts)",
              answerLine: 4,
              fix: "    counts[colour] = counts.get(colour, 0) + 1",
              explain: "+= reads the current value first, and a new key has none. get(colour, 0) supplies 0 for keys that don't exist yet.",
            },
            {
              type: "single",
              prompt: "Given `stock = {\"apples\": 3, \"pears\": 0}`, what does `3 in stock` evaluate to?",
              options: ["False", "True", "A KeyError", "3"],
              answer: 0,
              feedback: [
                "Correct: in checks the keys, and 3 is a value, not a key.",
                "3 is one of the values, but in looks only at keys. Use 3 in stock.values() to search values.",
                "in never raises a KeyError; it simply answers True or False.",
                "in always produces a bool.",
              ],
              explain: "For dictionaries, in tests membership among the keys only.",
            },
          ],
          takeaways: [
            "A dictionary maps unique keys to values; d[key] reads, d[key] = value adds or updates.",
            "Missing keys raise KeyError; use in or get(key, default) to handle them.",
            "counts[key] = counts.get(key, 0) + 1 is the standard counting pattern.",
            "Loop with for key, value in d.items(); keys must be unchangeable values such as strings.",
          ],
          resources: [
            { title: "Dictionaries", url: "https://docs.python.org/3/tutorial/datastructures.html#dictionaries", note: "Official tutorial" },
            { title: "Mapping Types: dict", url: "https://docs.python.org/3/library/stdtypes.html#mapping-types-dict", note: "Every dictionary method" },
          ],
        },
        {
          id: "sets-and-nested-data",
          title: "Sets, nested data and choosing a collection",
          objectives: [
            "Use sets to remove duplicates, test membership and compare groups",
            "Read and process nested data such as a list of dictionaries",
            "Choose between a list, tuple, dictionary and set for a task",
          ],
          body: `You now know three collections. This lesson adds the fourth, the **set**, then shows how collections combine to represent real data, and finishes with a guide to choosing between them.

## Sets: unique values

A **set** is an unordered collection with no duplicates:

\`\`\`python
tags = {"python", "loops", "python"}
print(len(tags))           # 2, the duplicate is dropped
print("loops" in tags)     # True
tags.add("functions")
\`\`\`

Converting a list to a set is the quickest way to remove duplicates: \`set(["math", "art", "math"])\` contains just \`"math"\` and \`"art"\`.

Sets have no positions, so \`tags[0]\` is a \`TypeError\`. They also have **no reliable order**: printing a set may show its items in any order, and that order can differ between runs. When you need a predictable order, convert the set to a sorted list with \`sorted(tags)\`.

:::warning {} is not an empty set
\`{}\` creates an empty *dictionary*, because dictionaries had curly braces first. To create an empty set, write \`set()\`.
:::

Sets shine when you compare groups:

\`\`\`python
ana = {"math", "art", "python"}
ben = {"python", "math", "music"}
print(sorted(ana & ben))   # ['math', 'python'], in both (intersection)
print(sorted(ana | ben))   # all four subjects (union)
print(sorted(ana - ben))   # ['art'], in ana but not ben (difference)
\`\`\`

Membership tests with \`in\` are also very fast on sets, even with millions of items. A list has to be checked item by item, but a set uses the same hashing idea as dictionary keys. For the same reason, set items must be unchangeable values such as strings, numbers or tuples.

Here is a small worked example. You want to know which subjects you started this week that you didn't touch last week:

\`\`\`python
last_week = ["math", "art", "math", "history"]
this_week = ["python", "math", "python"]
new_subjects = set(this_week) - set(last_week)
print(sorted(new_subjects))   # ['python']
\`\`\`

Written with lists and loops, this would need a nested loop and extra checks for duplicates. With sets, the code states the question directly: "this week's subjects, minus last week's". When a problem mentions words such as *unique*, *in both*, *in either* or *not in*, a set is usually the right tool.

## Nested data

Real data rarely fits in a single flat list. A common shape is a **list of dictionaries**, where each dictionary is one record:

\`\`\`python
records = [
    {"student": "Ana", "subject": "math", "minutes": 40},
    {"student": "Ben", "subject": "python", "minutes": 25},
    {"student": "Ana", "subject": "python", "minutes": 30},
]

ana_total = 0
for record in records:
    if record["student"] == "Ana":
        ana_total += record["minutes"]
print(ana_total)   # 70
\`\`\`

Read nested access from the outside in: \`records[0]\` is the first dictionary, and \`records[0]["subject"]\` is \`"math"\`. When nested code confuses you, print one level at a time.

The opposite shape, a **dictionary of lists**, is useful for grouping:

\`\`\`python
by_student = {}
for record in records:
    name = record["student"]
    if name not in by_student:
        by_student[name] = []
    by_student[name].append(record["subject"])
print(by_student)   # {'Ana': ['math', 'python'], 'Ben': ['python']}
\`\`\`

## Choosing a collection

| Need | Use | Why |
|---|---|---|
| An ordered sequence that changes | list | Keeps order and duplicates; supports append and sort |
| A fixed group of related values | tuple | Can't be changed by accident; unpacks neatly |
| Look up values by a name or ID | dict | Direct access by key |
| Unique values, or fast "is it in here?" | set | Removes duplicates; fast membership; set operations |

A common misconception is that one structure is "best". Each one answers a different question. Ask yourself: do I need order? Duplicates? Lookup by name? Most programs combine several, as the records example does: a list of dictionaries, summarised into a dictionary of totals, with a set of unique names on the side.`,
          keyTerms: [
            { term: "Set", definition: "An unordered collection of unique values, with fast membership tests." },
            { term: "Intersection, union, difference", definition: "Set operations written &, | and -: items in both, in either, or in the first but not the second." },
            { term: "Nested data", definition: "Collections inside collections, such as a list of dictionaries." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Query a list of study records",
            prompt: `Each record is a dictionary with the keys \`"student"\`, \`"subject"\` and \`"minutes"\`. Write three functions:

1. \`subjects_studied(records)\` returns a **sorted list** of the unique subjects in the records.
2. \`shared_subjects(records, a, b)\` returns a sorted list of the subjects that **both** student \`a\` and student \`b\` studied.
3. \`minutes_for(records, student)\` returns that student's total minutes, or 0 if they have no records.

Example data is provided for you to experiment with.`,
            starter: `records = [
    {"student": "Ana", "subject": "math", "minutes": 40},
    {"student": "Ben", "subject": "python", "minutes": 25},
    {"student": "Ana", "subject": "python", "minutes": 30},
    {"student": "Ben", "subject": "art", "minutes": 50},
    {"student": "Ana", "subject": "math", "minutes": 20},
]


def subjects_studied(records):
    subjects = []
    for record in records:
        subjects.append(record["subject"])
    return subjects


def shared_subjects(records, a, b):
    return []


def minutes_for(records, student):
    return 0
`,
            solution: `records = [
    {"student": "Ana", "subject": "math", "minutes": 40},
    {"student": "Ben", "subject": "python", "minutes": 25},
    {"student": "Ana", "subject": "python", "minutes": 30},
    {"student": "Ben", "subject": "art", "minutes": 50},
    {"student": "Ana", "subject": "math", "minutes": 20},
]


def subjects_studied(records):
    subjects = set()
    for record in records:
        subjects.add(record["subject"])
    return sorted(subjects)


def shared_subjects(records, a, b):
    subjects_a = set()
    subjects_b = set()
    for record in records:
        if record["student"] == a:
            subjects_a.add(record["subject"])
        if record["student"] == b:
            subjects_b.add(record["subject"])
    return sorted(subjects_a & subjects_b)


def minutes_for(records, student):
    total = 0
    for record in records:
        if record["student"] == student:
            total += record["minutes"]
    return total
`,
            tests: [
              { name: "unique subjects, sorted", check: "subjects_studied(records) == ['art', 'math', 'python']" },
              { name: "no records gives an empty list", check: "subjects_studied([]) == []" },
              { name: "shared subjects of Ana and Ben", check: "shared_subjects(records, 'Ana', 'Ben') == ['python']" },
              { name: "no shared subjects gives an empty list", check: "shared_subjects(records, 'Ana', 'Zoe') == []" },
              { name: "Ana's total minutes", check: "minutes_for(records, 'Ana') == 90" },
              { name: "an unknown student has 0 minutes", check: "minutes_for(records, 'Zoe') == 0" },
            ],
            hints: [
              "Collect subjects in a set to drop duplicates, then return sorted(the_set).",
              "For shared_subjects, build one set per student, then use & to find the intersection.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "You are building a feature that checks whether a username is already taken. There are 200,000 existing usernames, and the check runs every time someone signs up.",
              prompt: "Which structure should hold the existing usernames?",
              options: ["A set", "A list", "A tuple", "A string with all names joined by commas"],
              answer: 0,
              feedback: [
                "Correct: sets are designed for fast membership tests, and usernames are unique anyway.",
                "A list works, but in has to compare against items one by one, which gets slow for large lists.",
                "A tuple has the same item-by-item search as a list, and can't be updated when new users sign up.",
                "Searching a joined string could also match part of a longer name, such as 'ann' inside 'joanne'.",
              ],
              explain: "Use a set when the question is \"is this value in the collection?\" and order doesn't matter.",
            },
            {
              type: "single",
              prompt: "What is the type of `x` after `x = {}`?",
              options: ["dict", "set", "list", "tuple"],
              answer: 0,
              feedback: [
                "Correct: empty curly braces create an empty dictionary.",
                "An empty set must be created with set(), because {} was already taken by dictionaries.",
                "An empty list is written [].",
                "An empty tuple is written ().",
              ],
              explain: "{} is an empty dict. Use set() for an empty set.",
            },
          ],
          takeaways: [
            "Sets hold unique values, have no order and make membership tests fast. Use sorted() for a predictable order.",
            "{} is an empty dictionary; set() is an empty set.",
            "Read nested data from the outside in: records[0][\"subject\"].",
            "Choose by need: list for order, tuple for fixed records, dict for lookup, set for uniqueness.",
          ],
          resources: [
            { title: "Sets", url: "https://docs.python.org/3/tutorial/datastructures.html#sets", note: "Official tutorial" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A program keeps a list `queue` of support tickets. A function `next_ticket(queue)` is meant to *peek* at the first ticket, but after calling it, the caller's queue is shorter.\n\n```python\ndef next_ticket(queue):\n    return queue.pop(0)\n```",
            prompt: "Why did the caller's list change?",
            options: [
              "The function received the same list object, and pop() changed it in place",
              "Python copies lists when passing them, but pop() writes the copy back",
              "return always empties the list it returns from",
              "pop(0) only works on tuples, so Python converted the list",
            ],
            answer: 0,
            feedback: [
              "Correct: arguments are aliases for the caller's objects. Use queue[0] to look without removing.",
              "Python doesn't copy arguments. The parameter is simply another name for the same list.",
              "return has no effect on the list; pop() does.",
              "pop is a list method; tuples can't be changed at all.",
            ],
            explain: "Mutating methods called on a parameter affect the caller's object. Read with indexing if you don't mean to change the list.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the counting line so that new words start from zero.",
            code: "counts = {}\nfor word in [\"a\", \"b\", \"a\"]:\n    counts[word] = counts.get(word, ____) + 1\nprint(counts)",
            accept: ["0"],
            explain: "get(word, 0) returns 0 for a word that isn't in the dictionary yet, so the first occurrence is stored as 1.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This code should print the scores from highest to lowest, but it raises `TypeError: 'NoneType' object is not iterable`. Click the line with the bug.",
            code: "scores = [70, 95, 82]\nranked = scores.sort(reverse=True)\nfor score in ranked:\n    print(score)",
            answerLine: 2,
            fix: "ranked = sorted(scores, reverse=True)",
            explain: "list.sort() sorts in place and returns None, so ranked is None. sorted() returns a new list.",
          },
          {
            type: "multi",
            prompt: "Which of these can be changed in place after they are created? Select all that apply.",
            options: ["A list", "A dictionary", "A string", "A tuple", "A set"],
            answers: [0, 1, 4],
            feedback: [
              "Mutable: append, insert, pop, sort and item assignment all change a list.",
              "Mutable: you can add, update and delete key-value pairs.",
              "Immutable: string methods return new strings.",
              "Immutable: tuples can't be modified after creation.",
              "Mutable: add() and remove() change a set.",
            ],
            explain: "Lists, dictionaries and sets are mutable. Strings and tuples are immutable.",
          },
          {
            type: "fill",
            prompt: "To create an empty set, write ____.",
            accept: ["set()"],
            explain: "{} creates an empty dictionary, so empty sets are written set().",
          },
          {
            type: "single",
            prompt: "Which structure best represents a phone book where you look numbers up by name?",
            options: ["A dictionary with names as keys", "A list of numbers", "A set of names", "A tuple of numbers"],
            answer: 0,
            feedback: [
              "Correct: dictionaries are built for lookup by key.",
              "A list of numbers loses the link between each name and its number.",
              "A set of names can say whether someone is listed, but it stores no numbers.",
              "A tuple can't be updated and still has no names attached to the numbers.",
            ],
            explain: "When you look values up by a name or ID, use a dictionary.",
          },
          {
            type: "short",
            prompt: "Explain in two or three sentences what happens in this code and why, and how to make `copy_list` independent of `original`.",
            code: "original = [1, 2]\ncopy_list = original\ncopy_list.append(3)",
            language: "python",
            modelAnswer: "copy_list = original doesn't copy anything: both names now refer to the same list object. So append(3) changes that single list, and original also shows [1, 2, 3]. To get an independent list, write copy_list = original.copy() or copy_list = list(original).",
            keyPoints: [
              "Assignment makes a second name for the same list (aliasing); it doesn't copy",
              "The change made through copy_list is visible through original",
              "Use original.copy(), list(original) or original[:] to make an independent copy",
            ],
          },
        ],
      },
    },
    {
      id: "working-with-text",
      title: "Working with text data",
      summary: "Turn raw lines of text into structured data, count and rank words, and use tools from Python's standard library.",
      lessons: [
        {
          id: "parsing-lines",
          title: "Splitting and parsing lines of text",
          objectives: [
            "Split text into lines and lines into fields",
            "Clean, convert and validate each field",
            "Skip blank, comment and malformed lines while reporting where problems were",
          ],
          body: `Much of the data you'll meet arrives as plain text: exported spreadsheets, log files, notes, form submissions. Python sees all of it as one long string. **Parsing** means turning that string into structured values, such as lists of tuples or dictionaries, that the rest of your program can work with.

## From text to lines

Here is a small study log, written as a multi-line string. Triple quotes let a string span several lines:

\`\`\`python
text = """subject,minutes
math,30

art, 20
# planning session, not counted
python,45
"""
lines = text.splitlines()
\`\`\`

\`splitlines()\` breaks the text at each line ending and returns a list of lines. You may also see \`text.split("\\n")\`, which splits on the newline character \`\\n\`. The difference shows up at the end: because the text ends with a newline, \`split("\\n")\` produces an extra empty string as its last item, while \`splitlines()\` does not. Prefer \`splitlines()\` for line-based text.

## From lines to fields

Each line holds two **fields** separated by a comma. \`split(",")\` separates them, and unpacking names them:

\`\`\`python
subject, minutes = "art, 20".split(",")
print(repr(subject), repr(minutes))   # 'art' ' 20'
\`\`\`

\`repr\` shows a value the way you would type it in code, quotes included, so the stray space in \`' 20'\` becomes visible. Every field read from text is a string, so it needs cleaning and converting: \`int(minutes.strip())\` gives \`20\`. Unpacking also gives you free validation. A line with three fields raises \`ValueError: too many values to unpack\`, and a line with one field raises \`ValueError: not enough values to unpack\`.

:::warning split() is not split(" ")
With no argument, \`split()\` splits on any run of spaces, tabs or newlines and never returns empty strings: \`"one  two".split()\` gives \`['one', 'two']\`. With an argument, it splits on exactly that text, so \`"one  two".split(" ")\` gives \`['one', '', 'two']\`. Use \`split()\` for words and \`split(",")\` for comma-separated fields.
:::

## A complete parser

Putting it together, with the skipping and error handling from earlier modules:

\`\`\`python
def parse_log(text):
    """Return a list of (subject, minutes) tuples and a list of bad line numbers."""
    rows = []
    bad_lines = []
    for number, line in enumerate(text.splitlines(), start=1):
        line = line.strip()
        if not line or line.startswith("#") or line == "subject,minutes":
            continue                      # blank, comment or header
        try:
            subject, minutes = line.split(",")
            rows.append((subject.strip().lower(), int(minutes)))
        except ValueError:
            bad_lines.append(number)      # wrong field count or not a number
    return rows, bad_lines
\`\`\`

Several earlier ideas meet here. \`enumerate(..., start=1)\` numbers the lines the way a person counts them, so error reports make sense. Truthiness (\`not line\`) detects blank lines. A single \`except ValueError\` handles both a wrong number of fields and an unconvertible number, because both raise \`ValueError\`. And the function *returns* its results instead of printing them, so it is easy to test.

Notice that \`int(minutes)\` works without calling \`.strip()\` first: \`int()\` ignores surrounding whitespace. Being explicit with \`.strip()\` is still a good habit for fields you'll keep as text, such as \`subject\`.

## Joining is the reverse

\`separator.join(list_of_strings)\` glues strings together: \`", ".join(["math", "art"])\` gives \`"math, art"\`. It's the natural partner of \`split\` when you produce text output. Every item must already be a string, so convert numbers first.

:::note Real CSV files
This simple approach breaks if a field itself contains a comma, such as \`"Smith, Ana"\` in quotes. For real CSV files, use Python's built-in \`csv\` module, which handles quoting rules for you. The cleaning and validation habits from this lesson still apply.
:::

## Real data on your own computer

So far your text has lived in a variable. On your own computer it can come from a file. \`open\` opens the file, and the \`with\` block closes it for you when the block ends.

\`\`\`python
with open("study.txt", "w", encoding="utf-8") as f:
    f.write("math,30\\nart,20\\n")   # create a small file to read

with open("study.txt", encoding="utf-8") as f:
    text = f.read()

print(text.splitlines())   # ['math,30', 'art,20']
\`\`\`

The \`"w"\` means write: it creates the file, or replaces everything in it if it already exists. So choose a name you aren't already using. \`f.write\` puts text into the file. Without a mode such as \`"w"\`, \`open\` only reads.

To ask the person running your program for a value, use \`input("Subject: ")\`. It pauses until they type something and press Enter, and always returns a string. It doesn't work in this course's exercises.`,
          keyTerms: [
            { term: "Parsing", definition: "Turning raw text into structured values a program can work with." },
            { term: "Field", definition: "One value within a line of structured text, such as one column of a CSV row." },
            { term: "splitlines()", definition: "A string method that splits text into a list of lines without leaving a trailing empty string." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Parse a study log",
            prompt: `Write \`parse_log(text)\` that returns a list of \`(subject, minutes)\` tuples, where \`subject\` is stripped and lowercase and \`minutes\` is an \`int\`. It must skip:

- blank lines (including lines that contain only spaces)
- comment lines starting with \`#\`
- the header line \`subject,minutes\`
- malformed lines: the wrong number of fields, or minutes that aren't a whole number

Rows must stay in the order they appear in the text. Sample data is provided.`,
            starter: `sample = """subject,minutes
math,30

Art , 20
# planning session
python,forty
history,15,extra
python,45
"""


def parse_log(text):
    rows = []
    for line in text.split(","):
        rows.append(line)
    return rows
`,
            solution: `sample = """subject,minutes
math,30

Art , 20
# planning session
python,forty
history,15,extra
python,45
"""


def parse_log(text):
    rows = []
    for line in text.splitlines():
        line = line.strip()
        if not line or line.startswith("#") or line == "subject,minutes":
            continue
        try:
            subject, minutes = line.split(",")
            rows.append((subject.strip().lower(), int(minutes)))
        except ValueError:
            continue
    return rows
`,
            tests: [
              { name: "parses the sample log", check: "parse_log(sample) == [('math', 30), ('art', 20), ('python', 45)]" },
              { name: "parses two simple lines", check: "parse_log('math,30\\nart,20') == [('math', 30), ('art', 20)]" },
              { name: "minutes are ints", check: "type(parse_log('math,30')[0][1]) == int" },
              { name: "blank and whitespace-only lines are skipped", check: "parse_log('\\n   \\nmath,5\\n') == [('math', 5)]" },
              { name: "empty text gives an empty list", check: "parse_log('') == []" },
            ],
            hints: [
              "Loop over text.splitlines() and strip each line first.",
              "Skip with continue when the line is empty, starts with #, or is the header.",
              "Put the split, the unpacking and int() inside try, and continue in except ValueError.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What does `\"a,b,,c\".split(\",\")` return?",
              options: ["['a', 'b', '', 'c']", "['a', 'b', 'c']", "['a,b,,c']", "['a', 'b', ',', 'c']"],
              answer: 0,
              feedback: [
                "Correct: two commas in a row have an empty string between them, and split keeps it.",
                "split with an explicit separator keeps empty fields. Only split() with no argument drops empties, and it splits on whitespace, not commas.",
                "There are commas in the string, so it is split into several parts.",
                "The separator itself is removed; it never appears in the result.",
              ],
              explain: "With an explicit separator, split keeps empty fields, which is exactly what you want for missing values in comma-separated data.",
            },
            {
              type: "debug",
              language: "python",
              prompt: "This code should count the words in a sentence (the answer is 3), but it prints 5. Click the line with the bug.",
              code: "sentence = \"one  two  three\"\nwords = sentence.split(\" \")\nprint(len(words))",
              answerLine: 2,
              fix: "words = sentence.split()",
              explain: "Splitting on a single space produces empty strings between the double spaces. split() with no argument splits on runs of whitespace and drops empty strings.",
            },
          ],
          takeaways: [
            "Use splitlines() for lines, split(\",\") for fields, and split() for words.",
            "Every field read from text is a string: strip it, convert it, and validate it.",
            "Unpacking and int() raise ValueError on malformed lines, so one except clause can catch both.",
            "Number lines with enumerate(..., start=1) so error reports match what a person sees.",
          ],
          resources: [
            { title: "str.split and str.splitlines", url: "https://docs.python.org/3/library/stdtypes.html#str.split", note: "Exact splitting rules" },
            { title: "csv: CSV File Reading and Writing", url: "https://docs.python.org/3/library/csv.html", note: "For real CSV files with quoted fields" },
          ],
        },
        {
          id: "counting-words",
          title: "Counting words and summarising text",
          objectives: [
            "Normalise words by changing case and stripping punctuation",
            "Count word frequencies with a dictionary",
            "Sort results by count with a key function, and explain how ties are ordered",
          ],
          body: `Counting things in text, such as words, tags or error codes, is one of the most common small programs you'll ever write. It combines nearly everything from this course: strings, loops, dictionaries and functions. The hard part isn't the counting. It's deciding what counts as "the same word".

## Normalising words

Consider this sentence:

\`\`\`python
text = "Python is fun. Learning python, step by step, is fun!"
print(text.split())
# ['Python', 'is', 'fun.', 'Learning', 'python,', 'step', 'by', 'step,', 'is', 'fun!']
\`\`\`

To a human, "Python" and "python," are the same word, and so are "fun." and "fun!". To Python they are four different strings. A naive count would be wrong without raising any error, which is the worst kind of bug, because nothing tells you about it. So you must **normalise** each word before counting:

\`\`\`python
PUNCTUATION = ".,!?;:"

def normalise(word):
    return word.lower().strip(PUNCTUATION)

print(normalise("Python,"))   # python
print(normalise("fun!"))      # fun
\`\`\`

When you give \`strip\` an argument, it removes any of those characters from *both ends* of the string, but never from the middle. So \`"don't"\` keeps its apostrophe. A token made only of punctuation, such as \`"--"\` with dashes in your list, becomes the empty string \`""\`, which you should skip.

What counts as "the same word" is a decision, not a fact. Should "Step" and "steps" be one word? Is "e-mail" one word or two? Real projects write these rules down, and you should too, because they change the answer.

## Counting with a dictionary

With normalisation in place, the counting pattern from Module 4 does the rest:

\`\`\`python
def word_frequencies(text):
    counts = {}
    for raw in text.split():
        word = normalise(raw)
        if word:                         # skip tokens that were only punctuation
            counts[word] = counts.get(word, 0) + 1
    return counts

freq = word_frequencies(text)
print(freq["python"], freq["fun"])   # 2 2
\`\`\`

## Ranking: sorting with a key

To show the most common words, you need to sort the \`(word, count)\` pairs by count. \`sorted\` accepts a \`key\` argument: a function that it calls on each item to get the value to sort by.

\`\`\`python
def by_count(pair):
    return pair[1]          # pair is (word, count)

ranked = sorted(freq.items(), key=by_count, reverse=True)
print(ranked[:3])   # [('python', 2), ('is', 2), ('fun', 2)]
\`\`\`

Note that you pass \`by_count\` itself, without parentheses. \`sorted\` calls it for you on every item. Writing \`key=by_count()\` would call it once, immediately, with no argument, and fail.

Four words have a count of 2: python, is, fun and step. Why do the first three appear in that order, and why is step the one left out? Python's sorting is **stable**: items that compare equal keep the order they had before sorting. Dictionaries keep insertion order, so ties appear in the order the words first appeared in the text. step first appears after fun, so it comes fourth. That makes results predictable and testable, which matters when two words share a count.

## Other quick summaries

Not every summary needs a loop:

\`\`\`python
print(len(text))               # characters, including spaces
print(len(text.split()))       # words (tokens separated by whitespace)
print(len(freq))               # distinct words after normalising
\`\`\`

The word count from \`split()\` counts raw tokens, so it differs from the number of distinct words. Say clearly which one you report. For the example sentence, there are 10 tokens but only 6 distinct words once case and punctuation are ignored. Both numbers are correct; they simply answer different questions, and a reader can't tell which one you meant unless you label it.

:::tip Test with tiny inputs
Before running a counter on a whole book, test it on a sentence where you know the answer by heart, such as \`"a b a"\`. Include edge cases: an empty string, a string of only spaces, and words that differ only by case or punctuation. Tests like \`word_count("a b") == 2\` catch mistakes that a large text would hide.
:::`,
          keyTerms: [
            { term: "Normalise", definition: "Convert values to a standard form, such as lowercase without surrounding punctuation, before comparing or counting them." },
            { term: "Key function", definition: "A function passed to sorted, min or max that returns the value to compare each item by." },
            { term: "Stable sort", definition: "A sort that keeps equal items in their original relative order. Python's sort is stable." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Build a word counter",
            prompt: `Write three functions:

1. \`word_count(text)\` returns the number of whitespace-separated words in \`text\`.
2. \`word_frequencies(text)\` returns a dictionary of word counts. Make each word lowercase and strip the characters in \`PUNCTUATION\` from both ends. Skip any word that becomes empty.
3. \`top_words(text, n)\` returns a list of the \`n\` most frequent \`(word, count)\` pairs, highest first. Words with equal counts stay in the order they first appear in the text.`,
            starter: `PUNCTUATION = ".,!?;:"


def word_count(text):
    return len(text)


def word_frequencies(text):
    counts = {}
    return counts


def top_words(text, n):
    return []
`,
            solution: `PUNCTUATION = ".,!?;:"


def word_count(text):
    return len(text.split())


def word_frequencies(text):
    counts = {}
    for raw in text.split():
        word = raw.lower().strip(PUNCTUATION)
        if word:
            counts[word] = counts.get(word, 0) + 1
    return counts


def by_count(pair):
    return pair[1]


def top_words(text, n):
    ranked = sorted(word_frequencies(text).items(), key=by_count, reverse=True)
    return ranked[:n]
`,
            tests: [
              { name: "word_count('a b') == 2", check: "word_count('a b') == 2" },
              { name: "word_count ignores extra spaces", check: "word_count('  one   two  three ') == 3" },
              { name: "word_count('') == 0", check: "word_count('') == 0" },
              { name: "frequencies ignore case and punctuation", check: "word_frequencies('The cat. the CAT!') == {'the': 2, 'cat': 2}" },
              { name: "punctuation-only tokens are skipped", check: "word_frequencies('wait ... wait') == {'wait': 2}" },
              { name: "top_words ranks by count", check: "top_words('b a b c b a', 2) == [('b', 3), ('a', 2)]" },
              { name: "ties keep first-appearance order", check: "top_words('x y z y x', 3) == [('x', 2), ('y', 2), ('z', 1)]" },
            ],
            hints: [
              "split() with no argument handles any amount of whitespace.",
              "Normalise with raw.lower().strip(PUNCTUATION), then use if word: to skip empty results.",
              "sorted(..., key=a_function, reverse=True) is stable, so ties keep dictionary insertion order.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What does `\"--Hello, world!--\".strip(\"-!,\")` return?",
              options: ["\"Hello, world\"", "\"Hello world\"", "\"--Hello, world!--\"", "\"Hello, world!--\""],
              answer: 0,
              feedback: [
                "Correct: strip removes the listed characters from both ends only, so the comma in the middle stays.",
                "strip never removes characters from the middle of a string.",
                "The dashes and the ! at the ends are in the argument, so they are removed.",
                "strip works on both ends; lstrip and rstrip each work on one end.",
              ],
              explain: "strip(chars) removes any of the given characters from both ends, stopping at the first character that isn't in the set.",
            },
            {
              type: "scenario",
              scenario: "Your word counter reports `{'Data': 3, 'data': 2, 'data,': 1}` for a short article.",
              prompt: "What is the best fix?",
              options: [
                "Normalise each word with lower() and strip punctuation before counting",
                "Count with a list instead of a dictionary",
                "Sort the dictionary so the three entries end up next to each other",
                "Split the text with split(\" \") instead of split()",
              ],
              answer: 0,
              feedback: [
                "Correct: normalising first makes all three spellings the same key, giving {'data': 6}.",
                "A list makes counting harder and doesn't solve the problem of different spellings.",
                "Sorting changes the display order, but the counts stay split across three keys.",
                "That only changes how whitespace is handled, and it can introduce empty strings.",
              ],
              explain: "Counting is only as good as your definition of \"the same word\". Normalise before you count.",
            },
          ],
          takeaways: [
            "Normalise words (lowercase, strip punctuation from the ends) before counting, and skip empty results.",
            "Count with counts[word] = counts.get(word, 0) + 1.",
            "sorted(items, key=function, reverse=True) ranks pairs; pass the function without calling it.",
            "Python's sort is stable, so ties keep their earlier order.",
          ],
          resources: [
            { title: "Sorting Techniques", url: "https://docs.python.org/3/howto/sorting.html", note: "Official how-to: key functions and stability" },
          ],
        },
        {
          id: "standard-library",
          title: "Using modules from the standard library",
          objectives: [
            "Import a module, or names from a module, and call its functions",
            "Use math, random and collections.Counter for common tasks",
            "Make random results reproducible with random.seed, and find answers in the documentation",
          ],
          body: `Python comes with a large **standard library**: a collection of **modules** (files of ready-made Python code) for maths, dates, randomness, text, files and much more. It's included with every Python installation, so you don't need to install anything. Before writing something general-purpose yourself, it's worth checking whether the standard library already does it.

## Importing

\`\`\`python
import math
print(math.sqrt(16))     # 4.0
print(math.ceil(2.1))    # 3, round up to a whole number
print(math.floor(2.9))   # 2, round down
print(math.pi)           # 3.141592653589793
\`\`\`

\`import math\` makes the module available under the name \`math\`, and you reach its contents with a dot. You can also import specific names directly:

\`\`\`python
from collections import Counter
\`\`\`

Now you can write \`Counter(...)\` without a prefix. The first style makes it obvious where each name comes from. The second is shorter for names you use a lot. Put imports at the top of your file, so readers can see a program's dependencies at a glance.

## math: beyond the operators

Besides \`sqrt\`, \`ceil\` and \`floor\`, \`math.isclose(a, b)\` compares floats with a tolerance relative to their size: by default the two values must agree to about 9 decimal digits, so it suits large and small numbers alike. That makes it different from the fixed \`abs(a - b) < 1e-9\` check from Module 1. One catch: no nonzero number is relatively close to 0, so when comparing with zero, add an absolute tolerance, as in \`math.isclose(x, 0, abs_tol=1e-9)\`. \`math.ceil\` solves a very common "how many do I need?" question:

\`\`\`python
import math
total = 130
per_session = 45
print(math.ceil(total / per_session))   # 3 sessions, because 2 would only cover 90 minutes
\`\`\`

Floor division would give 2 here, which leaves 40 minutes uncovered. Choosing between rounding up, rounding down and rounding to the nearest value is a decision about meaning, not just arithmetic.

## random: chance, made reproducible

\`\`\`python
import random
topics = ["loops", "functions", "dictionaries"]
print(random.choice(topics))   # one topic, picked at random
print(random.randint(1, 6))    # a whole number from 1 to 6, both ends included
random.shuffle(topics)         # reorders the list in place and returns None
\`\`\`

Note that \`randint\` includes *both* ends, unlike \`range\`. Also, \`shuffle\` changes the list in place, like \`.sort()\`.

Randomness makes testing hard, because the output changes on every run. The numbers come from a **pseudo-random** generator: a formula that produces a sequence that looks random, but is completely determined by a starting value called the **seed**. Calling \`random.seed(42)\` first makes the sequence repeat exactly, so a test can check that the same seed always gives the same result. Don't use \`random\` for passwords or security tokens. The documentation points you to the \`secrets\` module for that.

## collections.Counter: counting, done for you

In the previous lesson you counted with a dictionary. \`Counter\` does the same in one step:

\`\`\`python
from collections import Counter
subjects = ["math", "art", "math", "python", "art", "math"]
counts = Counter(subjects)
print(counts["math"])          # 3
print(counts["music"])         # 0, missing items count as zero instead of raising KeyError
print(counts.most_common(2))   # [('math', 3), ('art', 2)]
\`\`\`

\`most_common(n)\` returns the \`n\` most frequent items as \`(item, count)\` pairs. Items with equal counts are listed in the order they were first encountered. Should you still learn the manual dictionary version? Yes. It is what \`Counter\` does internally, and it adapts to jobs \`Counter\` doesn't cover, such as summing minutes instead of counting occurrences.

:::warning Don't name your file after a module
If you save your own program as \`random.py\` or \`math.py\`, then \`import random\` in that folder may import *your* file instead of the standard library module. You then get confusing errors such as \`AttributeError: module 'random' has no attribute 'choice'\`. Recent Python versions add a hint to this message suggesting that you rename the file. Give your files distinctive names, such as \`study_tracker.py\`.
:::

## Finding answers yourself

You don't need to memorise modules. \`help(math.ceil)\` shows the documentation for a function in the interactive interpreter, and the Python Library Reference at docs.python.org documents every module, with examples. Get into the habit of checking the official documentation when you are unsure what a function does. It is faster than guessing and always matches the real behaviour.`,
          keyTerms: [
            { term: "Module", definition: "A file of Python code you can import, such as math or random." },
            { term: "Standard library", definition: "The collection of modules that comes with every Python installation." },
            { term: "Seed", definition: "The starting value of a pseudo-random generator; the same seed gives the same sequence." },
            { term: "Counter", definition: "A dictionary subclass from collections that counts items and offers most_common(n)." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Plan sessions with the standard library",
            prompt: `Use the standard library to write three functions:

1. \`sessions_needed(total_minutes, session_length)\` returns how many sessions of \`session_length\` minutes are needed to cover \`total_minutes\`. Round up with \`math.ceil\`.
2. \`top_subjects(subjects, n)\` takes a list of subject names and returns a list of the \`n\` most common names, without their counts, most common first. Use \`collections.Counter\`.
3. \`pick_review(topics, seed)\` calls \`random.seed(seed)\`, then returns \`random.choice(topics)\`, so the same seed always picks the same topic.

Add the imports you need at the top.`,
            starter: `def sessions_needed(total_minutes, session_length):
    return total_minutes // session_length


def top_subjects(subjects, n):
    return subjects[:n]


def pick_review(topics, seed):
    return topics[0]
`,
            solution: `import math
import random
from collections import Counter


def sessions_needed(total_minutes, session_length):
    return math.ceil(total_minutes / session_length)


def top_subjects(subjects, n):
    pairs = Counter(subjects).most_common(n)
    names = []
    for subject, count in pairs:
        names.append(subject)
    return names


def pick_review(topics, seed):
    random.seed(seed)
    return random.choice(topics)
`,
            tests: [
              { name: "130 minutes in 45-minute sessions needs 3", check: "sessions_needed(130, 45) == 3" },
              { name: "an exact fit needs no extra session", check: "sessions_needed(90, 45) == 2" },
              { name: "top_subjects returns names, most common first", check: "top_subjects(['art', 'math', 'math', 'python', 'math', 'art'], 2) == ['math', 'art']" },
              { name: "pick_review returns one of the topics", check: "pick_review(['loops', 'functions', 'sets'], 7) in ['loops', 'functions', 'sets']" },
              { name: "the same seed gives the same pick", check: "all(pick_review(['a', 'b', 'c', 'd', 'e'], s) == pick_review(['a', 'b', 'c', 'd', 'e'], s) for s in range(20))" },
              { name: "different seeds can give different picks", check: "len(set(pick_review(['a', 'b', 'c', 'd', 'e'], s) for s in range(20))) > 1" },
            ],
            hints: [
              "Floor division rounds down. math.ceil(total_minutes / session_length) rounds up.",
              "Counter(subjects).most_common(n) gives (name, count) pairs. Build a list of just the names with a loop.",
              "Call random.seed(seed) inside pick_review, before random.choice.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A learner saves their practice script as `random.py` in a folder. It starts with `import random` and calls `random.choice(names)`. Running it raises `AttributeError: module 'random' has no attribute 'choice'`.",
              prompt: "What is the most likely cause?",
              options: [
                "Python imported the learner's own random.py, not the standard module",
                "random.choice was removed from recent versions of Python, so the call fails",
                "choice only works on tuples, not lists",
                "The import must be written as import random.choice to use that function",
              ],
              answer: 0,
              feedback: [
                "Correct: a local file with the same name as a standard module can shadow it. Rename the file, for example to pick_names.py.",
                "random.choice is a long-standing part of the standard library.",
                "random.choice works on any non-empty sequence, including lists.",
                "You import modules, or names from modules, not attributes by dotted path in this way.",
              ],
              explain: "Name your files distinctively so they don't hide standard library modules.",
            },
            {
              type: "fill",
              prompt: "`random.randint(1, 6)` can return any whole number from 1 to ____ inclusive.",
              accept: ["6", "six"],
              explain: "randint includes both end points, unlike range, which excludes its stop value.",
            },
          ],
          takeaways: [
            "The standard library ships with Python; import a module with import name, or a name from it with from module import name.",
            "math.ceil rounds up; math.isclose compares floats safely.",
            "random.seed makes pseudo-random results repeatable for testing; randint includes both ends.",
            "Counter counts in one step and most_common(n) ranks the results.",
          ],
          resources: [
            { title: "Modules", url: "https://docs.python.org/3/tutorial/modules.html", note: "Official tutorial on importing" },
            { title: "math: Mathematical functions", url: "https://docs.python.org/3/library/math.html", note: "Library reference" },
            { title: "random: Generate pseudo-random numbers", url: "https://docs.python.org/3/library/random.html", note: "Library reference, including the security warning" },
            { title: "collections.Counter", url: "https://docs.python.org/3/library/collections.html#collections.Counter", note: "Library reference" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "`\"x;;y;\".split(\";\")` returns a list with ____ items.",
            accept: ["4", "four"],
            explain: "The result is ['x', '', 'y', '']. The empty strings between the two semicolons and after the last one both count as items.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the line so it prints the two most common words as (word, count) pairs.",
            code: "from collections import Counter\nwords = [\"to\", \"be\", \"or\", \"not\", \"to\", \"be\"]\nprint(Counter(words).____(2))",
            accept: ["most_common"],
            explain: "most_common(n) returns the n most frequent items, highest count first: [('to', 2), ('be', 2)].",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This code should list the words from most to least frequent, but it raises a TypeError. Click the line with the bug.",
            code: "def by_count(pair):\n    return pair[1]\n\ncounts = {\"a\": 1, \"b\": 3}\nranked = sorted(counts.items(), key=by_count(), reverse=True)\nprint(ranked)",
            answerLine: 5,
            fix: "ranked = sorted(counts.items(), key=by_count, reverse=True)",
            explain: "key=by_count() calls the function immediately with no arguments, which raises a TypeError. Pass the function itself, key=by_count, so sorted can call it on each item.",
          },
          {
            type: "single",
            prompt: "You need to know how many 50-minute sessions it takes to cover 210 minutes. Which expression gives the right answer, 5?",
            options: ["math.ceil(210 / 50)", "210 // 50", "round(210 / 50)", "int(210 / 50)"],
            answer: 0,
            feedback: [
              "Correct: 210 / 50 is 4.2, and rounding up gives 5 sessions.",
              "Floor division gives 4, which covers only 200 minutes.",
              "round(4.2) is 4, which still leaves 10 minutes uncovered.",
              "int() drops the fraction, giving 4.",
            ],
            explain: "\"How many do I need?\" questions round up. math.ceil does exactly that.",
          },
          {
            type: "multi",
            prompt: "A word counter should treat \"Python\", \"python,\" and \"PYTHON!\" as the same word, and should not count a dash that stands alone. Which steps are needed? Select all that apply.",
            options: [
              "Convert each word to lowercase",
              "Strip punctuation from the ends of each word",
              "Sort the words alphabetically before counting",
              "Skip words that become empty after stripping",
              "Remove apostrophes from the middle of words such as don't",
            ],
            answers: [0,1,3],
            feedback: [
              "Needed: case differences would otherwise create separate keys.",
              "Needed: trailing commas and exclamation marks would otherwise create separate keys.",
              "Not needed: sorting doesn't change which strings are equal.",
              "Needed: a token made only of punctuation becomes \"\", and shouldn't be counted as a word.",
              "Not needed: none of the three spellings has an apostrophe, and removing them would turn don't into the different word dont.",
            ],
            explain: "Normalising means lowercasing and stripping punctuation from the ends, then ignoring anything left empty.",
          },
          {
            type: "order",
            prompt: "Put the steps for parsing one line of a `subject,minutes` log into the correct order.",
            items: [
              "Strip whitespace from the line",
              "Skip the line if it is blank or a comment",
              "Split the line on the comma and unpack the fields",
              "Convert minutes to int, catching ValueError for bad lines",
              "Append the cleaned (subject, minutes) tuple to the results",
            ],
            explain: "Clean first, filter out lines that aren't data, split into fields, convert and validate, and only then store the result.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Study tracker summary",
    brief: `You keep a study log, one record per session, exported from a notes app as lines of text:

\`\`\`python
LOG = [
    "2026-11-02,Math,45",
    "2026-11-02,Python,30",
    "2026-11-03, python ,50",
    "2026-11-03,History,forty",
    "2026-11-04,Math,25",
    "2026-11-05,Art",
    "2026-11-05,Python,70",
]
\`\`\`

Build \`study_tracker.py\`, a program that turns this raw list into a clear weekly summary. The data is given as a Python list, so there is no file or \`input()\` handling. Your program should be organised as small functions that **return** values. Only the final step prints the report.

The summary must show the total study time in hours and minutes, the minutes per subject from most to least, the busiest day, the number of days that met a daily goal, and a list of the lines that were skipped as invalid, with their line numbers. You can run it on your own computer with \`python3 study_tracker.py\`, or develop each function in the browser exercises and assemble them at the end.

The main part of the program is the code at the bottom of the file, after all the \`def\` blocks. It is common to put it under \`if __name__ == "__main__":\` so that it runs only when you run the file, not when you import it.

A suitable report for the data above (with a daily goal of 60 minutes) looks like this. Your layout may differ, but the numbers must match:

\`\`\`
Total: 3h 40m across 4 days
By subject:
  python     150
  math        70
Busiest day: 2026-11-02 (75 min)
Days meeting the 60-minute goal: 2 of 4
Skipped lines: 4, 6
\`\`\``,
    requirements: [
      "parse_record(line) returns a dictionary with keys date, subject (stripped, lowercase) and minutes (int), and raises ValueError for lines with the wrong number of fields, non-numeric minutes or negative minutes",
      "load_records(lines) returns a list of valid records and a list of the line numbers (starting at 1) of invalid lines, using try/except around parse_record",
      "minutes_by_subject(records) returns a dictionary of total minutes per subject",
      "daily_totals(records) returns a dictionary of total minutes per date",
      "format_duration(minutes) returns text such as \"3h 40m\"",
      "build_report(records, skipped, goal=60) returns the whole report as one string, with subjects sorted from most to fewest minutes",
      "Every function has a docstring, and only the main part of the program calls print",
    ],
    milestones: [
      {
        id: "parse",
        title: "Parse and validate records",
        description: "Write parse_record and load_records. Decide on and document your rules for invalid lines.",
        checks: [
          "parse_record(\"2026-11-03, python ,50\") returns {\"date\": \"2026-11-03\", \"subject\": \"python\", \"minutes\": 50}",
          "parse_record(\"2026-11-05,Art\") and parse_record(\"2026-11-03,History,forty\") both raise ValueError",
          "load_records(LOG) returns 5 records and the skipped line numbers [4, 6]",
        ],
      },
      {
        id: "aggregate",
        title: "Aggregate the data",
        description: "Write minutes_by_subject and daily_totals using the dictionary grouping pattern, plus format_duration.",
        checks: [
          "minutes_by_subject(records) returns {\"math\": 70, \"python\": 150}",
          "daily_totals(records) returns {\"2026-11-02\": 75, \"2026-11-03\": 50, \"2026-11-04\": 25, \"2026-11-05\": 70}",
          "format_duration(220) returns \"3h 40m\" and format_duration(45) returns \"0h 45m\"",
        ],
      },
      {
        id: "report",
        title: "Build the report",
        description: "Write build_report to assemble the summary as a single string, then print it from the main part of the program.",
        checks: [
          "The report lists python before math, because it has more minutes",
          "The busiest day is 2026-11-02 with 75 minutes, and calling build_report with goal=50 reports that 3 of the 4 days meet the goal",
          "Running the program prints the report once, with no other output",
        ],
      },
      {
        id: "edge-cases",
        title: "Handle edge cases and tidy up",
        description: "Make the program behave sensibly on unusual input, and polish names, docstrings and layout.",
        checks: [
          "An empty LOG produces a report that says no sessions were recorded, without a ZeroDivisionError or ValueError",
          "A LOG where every line is invalid reports every line number as skipped",
          "Every function has a docstring, and none of them except the main section prints",
        ],
      },
    ],
    testCases: [
      {
        name: "Mixed valid and invalid lines",
        steps: "Run the program with the LOG from the brief and a daily goal of 60.",
        expected: "The total is 3h 40m across 4 days; python 150 and math 70, in that order; the busiest day is 2026-11-02 (75 min); 2 of 4 days meet the goal; lines 4 and 6 are skipped.",
      },
      {
        name: "Negative minutes are rejected",
        steps: "Add the line \"2026-11-06,Math,-20\" to the end of LOG and run the program.",
        expected: "Line 8 is listed as skipped, and the totals are unchanged from the previous test.",
      },
      {
        name: "Empty log",
        steps: "Set LOG = [] and run the program.",
        expected: "The program prints a short report saying no sessions were recorded, and does not crash.",
      },
      {
        name: "Case and spacing are normalised",
        steps: "Use LOG = [\"2026-11-01,MATH,10\", \"2026-11-01, math ,20\"] and run the program.",
        expected: "Only one subject, math, appears, with 30 minutes, and the total is 0h 30m with only 1 day counted.",
      },
    ],
    rubric: [
      {
        criterion: "Correctness",
        levels: {
          excellent: "Every number in the report matches the test cases, including the edge cases, and invalid lines are reported with the correct line numbers.",
          proficient: "The main test case is correct, with a minor slip in one edge case.",
          developing: "Totals or rankings are wrong, or the program crashes on invalid or empty input.",
        },
      },
      {
        criterion: "Program structure",
        levels: {
          excellent: "Small, single-purpose functions return values; only the main section prints; there are no global variables changed from inside functions.",
          proficient: "Mostly well-structured, with one function that both computes and prints or does too many jobs.",
          developing: "Most logic sits at the top level or in one long function, and results are printed instead of returned.",
        },
      },
      {
        criterion: "Error handling",
        levels: {
          excellent: "parse_record raises ValueError with clear messages; load_records catches only ValueError around a small try block and records line numbers.",
          proficient: "Bad lines are handled, but with a broad except or without line numbers.",
          developing: "Bad lines crash the program or are silently counted with wrong values.",
        },
      },
      {
        criterion: "Readability",
        levels: {
          excellent: "Descriptive snake_case names, a docstring on every function, and a neatly aligned report built with f-strings.",
          proficient: "Readable code with a few unclear names or missing docstrings.",
          developing: "Single-letter or misleading names, no docstrings, and hard-to-read output.",
        },
      },
    ],
    estimatedMinutes: 240,
    stretch: [
      "Add a goal parameter for each subject and report which subject goals were met",
      "Show a simple text bar chart, with one # for every 10 minutes per subject",
      "Use collections.Counter to report the subject studied on the most separate days",
      "Read the log from a text file with open() on your own computer instead of a Python list",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A program prints nothing at all and shows only this:\n\n```\n  File \"report.py\", line 12\n    print(\"Total:\", total\n         ^\nSyntaxError: '(' was never closed\n```",
        prompt: "Why did none of lines 1 to 11 run, even though the error is on line 12?",
        options: [
          "Python checks the whole file's syntax before running any of it",
          "Lines 1 to 11 also contain errors",
          "print output is held back and only shown when the whole program ends",
          "A SyntaxError clears the screen, deleting output that was already printed",
        ],
        answer: 0,
        feedback: [
          "Correct: a syntax error means the file isn't valid Python, so nothing runs.",
          "There may be no problem on lines 1 to 11; one syntax error anywhere is enough to stop everything.",
          "Output that a program prints is shown by the time it ends, so lines 1 to 11 would have printed something if they had run. They never ran.",
          "Output that has been printed stays printed. Here nothing ran in the first place.",
        ],
        explain: "Syntax errors are detected before execution. Runtime errors such as NameError let earlier lines run first.",
      },
      {
        type: "single",
        prompt: "What does `print(17 // 5, 17 % 5)` display?",
        options: ["3 2", "3.4 2", "3 3", "2 3"],
        answer: 0,
        feedback: [
          "Correct: 5 goes into 17 three whole times (15), leaving a remainder of 2.",
          "17 / 5 would be 3.4. // rounds down to a whole number.",
          "The remainder is 17 - 15 = 2.",
          "The quotient comes first, then the remainder.",
        ],
        explain: "// gives the number of whole groups and % gives what is left over.",
      },
      {
        type: "debug",
        language: "python",
        prompt: "This program should print `Finished` when the status is done, but Python refuses to run it and reports a SyntaxError. Click the line with the bug.",
        code: "status = \"done\"\nif status = \"done\":\n    print(\"Finished\")",
        answerLine: 2,
        fix: "if status == \"done\":",
        explain: "A single = assigns a value and isn't allowed in a condition. Comparing two values needs ==.",
      },
      {
        type: "code",
        language: "python",
        prompt: "Complete the loop so that `total` is the sum of the list.",
        code: "values = [4, 8, 15]\ntotal = 0\nfor v in values:\n    total ____ v\nprint(total)",
        accept: ["+="],
        explain: "total += v adds each value to the running total. The accumulator is initialised before the loop.",
      },
      {
        type: "single",
        prompt: "What does this program print?",
        code: "def add_tax(price):\n    price = price * 1.2\n\ncost = 10\nadd_tax(cost)\nprint(cost)",
        language: "python",
        options: ["10", "12.0", "None", "An error"],
        answer: 0,
        feedback: [
          "Correct: price is a local name; reassigning it doesn't change cost, and the function returns nothing anyway.",
          "That's the value price gets inside the function, but it is never returned or stored.",
          "add_tax(cost) does return None, but the program prints cost, which is still 10.",
          "The code is valid; it just doesn't do what its author intended.",
        ],
        explain: "Assigning to a parameter changes only the local name. Return the new value and assign it: cost = add_tax(cost).",
      },
      {
        type: "fill",
        prompt: "To signal that a function received an unacceptable value, you write `____ ValueError(\"message\")`.",
        accept: ["raise"],
        explain: "raise creates the exception and stops the function, so the problem can't be ignored by accident.",
      },
      {
        type: "multi",
        prompt: "Which of these lines raise an exception? Select all that apply.",
        options: ["int(\"3.5\")", "\"abc\"[5]", "\"abc\"[1:10]", "{\"a\": 1}[\"b\"]", "{\"a\": 1}.get(\"b\")"],
        answers: [0, 1, 3],
        feedback: [
          "Raises ValueError: \"3.5\" is not a whole number. Use float() first if you need it.",
          "Raises IndexError: the last index of \"abc\" is 2.",
          "No exception: slicing past the end simply returns \"bc\".",
          "Raises KeyError: \"b\" is not a key.",
          "No exception: get returns None for a missing key.",
        ],
        explain: "Indexing and key lookup are strict, while slicing and get() are forgiving. int() accepts only whole-number text.",
      },
      {
        type: "scenario",
        scenario: "You are storing the price of each product so you can look prices up by product name, and you also need to know quickly which product names are on sale this week.",
        prompt: "Which combination of collections fits best?",
        options: [
          "A dictionary from name to price, and a set of names on sale",
          "A list of prices, and a list of names on sale",
          "A tuple of names, and a dictionary from price to name",
          "A set of prices, and a tuple of names on sale",
        ],
        answer: 0,
        feedback: [
          "Correct: dictionaries look up by key, and sets answer \"is it in here?\" quickly.",
          "A list of prices loses which price belongs to which name.",
          "Prices aren't unique, so price-to-name keys would overwrite each other.",
          "A set of prices loses the link to names and removes duplicate prices.",
        ],
        explain: "Match the structure to the question: lookup by key means a dict, and membership means a set.",
      },
      {
        type: "debug",
        language: "python",
        prompt: "This code should print `['a', 'b']` and leave `original` unchanged, but `original` changes too. Click the line with the bug.",
        code: "original = [\"a\"]\nupdated = original\nupdated.append(\"b\")\nprint(updated)\nprint(original)",
        answerLine: 2,
        fix: "updated = original.copy()",
        explain: "updated = original creates an alias for the same list. original.copy() creates an independent list.",
      },
      {
        type: "single",
        prompt: "What does `\"  hi all\".split(\" \")` return?",
        options: ["['', '', 'hi', 'all']", "['hi', 'all']", "['  hi', 'all']", "['', 'hi', 'all']"],
        answer: 0,
        feedback: [
          "Correct: each of the two leading spaces is a split point, so two empty strings come first.",
          "That's the result of split() with no argument, which splits on runs of whitespace.",
          "Each space is a split point, including leading ones, so no item keeps a space.",
          "There are two leading spaces, so there are two empty strings, not one.",
        ],
        explain: "split(\" \") splits on every single space. Use split() for words.",
      },
      {
        type: "order",
        prompt: "Put the parts of a well-behaved function in the order they appear in its definition.",
        items: [
          "def line with the name and parameters, ending in a colon",
          "A docstring describing what the function returns",
          "The indented statements that compute the result",
          "A return statement that sends the result back",
        ],
        explain: "Definition line, docstring, body, return: the docstring must be the first statement to count as a docstring, and return ends the function.",
      },
      {
        type: "single",
        prompt: "Why call `random.seed(1)` before `random.choice(items)` in a function you want to test?",
        options: [
          "So every run gives the same sequence, making the result repeatable",
          "So the choice becomes truly random rather than following a fixed pattern",
          "Because random.choice raises an error unless a seed has been set first",
          "So that the first item of the list is always chosen",
        ],
        answer: 0,
        feedback: [
          "Correct: the seed fixes the starting point of the generator, so tests can rely on the result.",
          "A seed does the opposite: it makes the sequence predictable.",
          "random.choice works without a seed; Python seeds the generator automatically.",
          "A seed doesn't make choice pick the first item; it makes whichever item it picks repeatable.",
        ],
        explain: "Seeding a pseudo-random generator makes its output reproducible, which is what tests need.",
      },
      {
        type: "short",
        prompt: "A teammate's function `average_minutes(log)` prints the average instead of returning it, and wraps everything in `try: ... except: pass`. Explain two problems with this design and how you would fix them.",
        modelAnswer: "Printing instead of returning means other code can't use the result: the call evaluates to None, so it can't be stored, compared or tested. The function should return the average, and the caller should print it if needed. The bare except: pass hides every error, including real bugs such as a NameError, and silently produces no result. It should catch only the expected exception, for example ZeroDivisionError for an empty log, around the smallest possible block, or validate the input and raise a ValueError with a clear message.",
        keyPoints: [
          "print shows a value but the function returns None, so the result can't be reused or tested; use return",
          "A bare except hides unrelated bugs and makes failures silent",
          "Catch only the specific expected exception (such as ZeroDivisionError for an empty list) in a small try block, or raise a clear ValueError",
        ],
      },
    ],
  },
};
